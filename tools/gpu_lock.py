"""Run inside headless Blender before the scene. Hold one OS lock until exit."""
import errno
import os
from pathlib import Path
import stat
import time


def lock_path():
    configured = os.environ.get("BANNER_LOOP_LOCK")
    if configured:
        return Path(configured)
    folder = Path.home() / ".cache" / "banner-loop"
    folder.mkdir(mode=0o700, parents=True, exist_ok=True)
    return folder / "gpu.lock"


def try_lock(fd):
    if os.name == "nt":
        import msvcrt
        # A Windows byte-range lock can extend past the end of an empty file.
        msvcrt.locking(fd, msvcrt.LK_NBLCK, 1)
    else:
        import fcntl
        fcntl.flock(fd, fcntl.LOCK_EX | fcntl.LOCK_NB)


def acquire(path):
    if path.is_symlink():
        raise ValueError(f"GPU lock must not be a symlink: {path}")
    flags = os.O_RDWR | os.O_CREAT | getattr(os, "O_NOFOLLOW", 0) | getattr(os, "O_NONBLOCK", 0)
    fd = os.open(path, flags, 0o600)
    try:
        if not stat.S_ISREG(os.fstat(fd).st_mode):
            raise ValueError(f"GPU lock must be a regular file: {path}")
        waiting = False
        while True:
            try:
                try_lock(fd)
                return fd
            except OSError as exc:
                if exc.errno not in (errno.EACCES, errno.EAGAIN):
                    raise
                if not waiting:
                    print("Waiting for the current banner-loop render...", flush=True)
                    waiting = True
                time.sleep(0.5)
    except BaseException:
        os.close(fd)
        raise


if __name__ == "__main__":
    # Keep the raw descriptor open across Blender's separate -P scripts.
    # The OS closes it even on abnormal exit. Never unlink the shared file.
    render_fd = acquire(lock_path())
