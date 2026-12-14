"""Compatibility command for maintainers using the original refresh workflow."""
from pathlib import Path
import subprocess

if __name__ == "__main__":
    subprocess.run(["npm", "run", "build"], cwd=Path(__file__).resolve().parents[1], check=True)
