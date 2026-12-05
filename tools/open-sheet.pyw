"""Abre o HTML offline atualizado da Ficha Rápida no Windows."""

import ctypes
import os
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from build_offline import write_versioned_bundle


def main():
    directory = Path(os.environ["LOCALAPPDATA"]) / "FichaRapida5e" / "versoes"
    page = write_versioned_bundle(directory)
    if "--check" in sys.argv:
        print(page)
    else:
        os.startfile(page)


if __name__ == "__main__":
    try:
        main()
    except Exception as error:
        if "--check" in sys.argv:
            raise
        ctypes.windll.user32.MessageBoxW(
            None, f"Não foi possível abrir a ficha.\n\n{error}", "Ficha Rápida 5e", 0x10
        )
