"""Exercise the Blender pre-script in independent processes without a GPU."""
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import time
import unittest


SCRIPT = Path(__file__).resolve().parents[1] / "tools" / "gpu_lock.py"
WORKER = """
import runpy, sys
from pathlib import Path
runpy.run_path(sys.argv[1], run_name="__main__")
Path(sys.argv[2]).touch()
sys.stdin.read()
"""


class RenderQueueTests(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        self.path = self.root / "gpu.lock"

    def worker(self, name, *, default_path=False):
        log = (self.root / (name + ".log")).open("wb")
        self.addCleanup(log.close)
        proc = subprocess.Popen(
            [sys.executable, "-c", WORKER, str(SCRIPT), str(self.root / name)],
            env=dict(os.environ, HOME=str(self.root), USERPROFILE=str(self.root),
                     BANNER_LOOP_LOCK="" if default_path else str(self.path)),
            stdin=subprocess.PIPE, stdout=log, stderr=subprocess.PIPE,
        )

        def cleanup():
            if proc.poll() is None:
                proc.kill()
                proc.wait(timeout=5)
            proc.stdin.close()
            proc.stderr.close()

        self.addCleanup(cleanup)
        return proc

    def wait_for(self, name, proc, waiting=False):
        deadline = time.monotonic() + 10
        while True:
            if waiting:
                if b"Waiting" in (self.root / (name + ".log")).read_bytes():
                    return
            elif (self.root / name).exists():
                return
            if proc.poll() is not None:
                self.fail(proc.communicate()[1])
            self.assertLess(time.monotonic(), deadline, name)
            time.sleep(0.02)

    def test_default_path(self):
        proc = self.worker("scene", default_path=True)
        proc.communicate(timeout=5)
        self.assertEqual(proc.returncode, 0)
        path = self.root / ".cache" / "banner-loop" / "gpu.lock"
        self.assertEqual(path.read_bytes(), b"")
        if os.name == "posix":
            self.assertEqual(path.stat().st_mode & 0o077, 0)

    def test_queue_recovers_after_exit_and_crash(self):
        owner = self.worker("first")
        self.wait_for("first", owner)
        for name, crash in [("second", False), ("third", True)]:
            waiter = self.worker(name)
            self.wait_for(name, waiter, waiting=True)
            self.assertFalse((self.root / name).exists())
            if crash:
                owner.kill()
            owner.communicate(timeout=5)
            self.wait_for(name, waiter)
            owner = waiter
        owner.communicate(timeout=5)
        self.assertEqual(owner.returncode, 0)
        self.assertEqual(self.path.read_bytes(), b"")

    def test_legacy_directory_preserved(self):
        self.path.mkdir()
        sentinel = self.path / "pid"
        sentinel.write_bytes(b"99999999")
        proc = self.worker("scene")
        proc.communicate(timeout=5)
        self.assertNotEqual(proc.returncode, 0)
        self.assertFalse((self.root / "scene").exists())
        self.assertEqual(sentinel.read_bytes(), b"99999999")

    def test_symlink_rejected(self):
        target = self.root / "target"
        try:
            self.path.symlink_to(target)
        except OSError as exc:
            if getattr(exc, "winerror", None) == 1314:
                self.skipTest("Windows account lacks symlink privileges")
            raise
        proc = self.worker("scene")
        proc.communicate(timeout=5)
        self.assertNotEqual(proc.returncode, 0)
        self.assertFalse(target.exists())

    def test_existing_file_unchanged(self):
        self.path.write_bytes(b"leave intact")
        proc = self.worker("scene")
        proc.communicate(timeout=5)
        self.assertEqual(proc.returncode, 0)
        self.assertEqual(self.path.read_bytes(), b"leave intact")
