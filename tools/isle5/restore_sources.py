"""Keep the original island CLI and imports working."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from source_archive import restore, ensure_sources as ensure_group


def ensure_sources():
    ensure_group("isle5")


if __name__ == "__main__":
    restore("isle5", sys.argv[1] if len(sys.argv) > 1 else Path(__file__).parent)
