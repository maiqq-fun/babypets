"""Restore the original artwork images from a local Git object store, without network access."""
from pathlib import Path
import hashlib
import subprocess
import sys
import tempfile

HERE = Path(__file__).resolve().parent
TREES = {
    "wall2": "b8e6c3ab63f960bd46248d8a496b613fb303819a",
    "rug2": "e9084c1cb1e81c1beb482b2fd373c13881af34d6",
    "toys8": "3881cd4ed298f0f1d4646032f5b3a4504dbece96",
    "bed6": "e97be43b2951ed38cb436fe69dc5ef4ab21d10c1",
    "floorfix": "070daa075ecf5af5a05dbd294710866e6eeceb9c",
    "isle5": "79a6e7927bc851f15b9344e3066f0dd7c4fca07f",
    "arcade": "b188af37ce68ac5ab9c9dc55db5ce8b9c61b0b7f",
    "catch": "062d4694ebaafdb78353c60cd96bafb4f77c0195",
    "gym": "c200ee45c093607a107d0f7764eafd0f86946bf4",
    "mole": "7dcd2fb87fd96b22191c1c1461add6e798540f47",
    "npcpet": "f8e4542c12840d7b3b40e4657959a73691fb95f7",
    "pusher": "3bd91aa245008f84ba49c8ef047a72317d5df591",
    "spa": "bc0c311ff149c67d84639cd6d0aa6f159087fa29",
    "tidy": "897b54afd52f74681c48b1b14c6c535a6777e950",
    "ui6": "99d0c3c66767749e2bb9a4c15356aebd3902daf3",
}


def restore(group, repo):
    target = HERE / group / "src"
    if target.exists() or target.is_symlink():
        raise SystemExit(f"Refusing to overwrite {target}")

    def git(*args):
        return subprocess.check_output(["git", "-C", str(repo), *args])

    try:
        entries = git("ls-tree", "--full-tree", "-z", TREES[group]).rstrip(b"\0").split(b"\0")
    except subprocess.CalledProcessError:
        raise SystemExit("Clone babypets-dev branch archive/phase2-d33c630, then run "
                         f"python tools/source_archive.py {group} /path/to/babypets-dev")
    if group in ("bed6", "toys8", "rug2", "wall2"):
        # These pinned trees also include cut.py and ar.json.
        entries = [e for e in entries if e.split(b"\t", 1)[1].startswith(b"sheet")]
        if not entries:
            raise ValueError(group)
    with tempfile.TemporaryDirectory(dir=target.parent) as tmp:
        stage = Path(tmp) / "src"
        stage.mkdir()
        for entry in entries:
            meta, name = entry.split(b"\t", 1)
            mode, kind, sha = meta.split()
            if mode != b"100644" or kind != b"blob" or not name.endswith((b".png", b".jpg")) or b"/" in name:
                raise ValueError(entry)
            data = git("cat-file", "blob", sha.decode())
            header = f"blob {len(data)}\0".encode()
            if hashlib.sha1(header + data).hexdigest().encode() != sha:
                raise ValueError(name)
            (stage / name.decode()).write_bytes(data)
        stage.rename(target)
    print(f"Restored {len(entries)} {group} sources to {target}")


def sheet_source(path):
    original = Path(path)
    if original.exists():
        return original
    group = original.parent.name
    ensure_sources(group)
    return HERE / group / "src" / original.name


def ensure_sources(group):
    if not (HERE / group / "src").exists():
        restore(group, HERE)


if __name__ == "__main__":
    import argparse
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("group", choices=TREES)
    parser.add_argument("repo", nargs="?", default=HERE)
    args = parser.parse_args()
    restore(args.group, args.repo)
