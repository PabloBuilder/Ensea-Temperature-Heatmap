"""Copy the official ENSEA example deck without modifying or overwriting it."""
from __future__ import annotations

import argparse
import hashlib
import json
from pathlib import Path
import shutil
import zipfile


def create_working_copy(output: Path) -> Path:
    root = Path(__file__).resolve().parent.parent
    source = root / "assets" / "template-ensea-16x9.pptx"
    output = output.expanduser().resolve()
    if output.suffix.lower() != ".pptx":
        raise ValueError("Le fichier de sortie doit avoir l'extension .pptx.")
    if output == root or root in output.parents:
        raise ValueError("Choisir un dossier de travail en dehors du skill.")
    with zipfile.ZipFile(source) as package:
        required = {"[Content_Types].xml", "ppt/presentation.xml"}
        if not required.issubset(package.namelist()) or package.testzip():
            raise ValueError("Le modèle source n'est pas un PPTX valide.")
    output.parent.mkdir(parents=True, exist_ok=True)
    # Exclusive creation: never overwrite an existing presentation, even on a race.
    with output.open("xb") as destination:
        try:
            with source.open("rb") as origin:
                shutil.copyfileobj(origin, destination)
        except BaseException:
            destination.close()
            output.unlink(missing_ok=True)
            raise
    return output


def main() -> None:
    parser = argparse.ArgumentParser(description="Copier le modèle officiel ENSEA 16:9 (8 exemples à éditer).")
    parser.add_argument("--output", type=Path, required=True, help="Nouveau fichier .pptx, hors du dossier du skill")
    args = parser.parse_args()
    try:
        output = create_working_copy(args.output)
    except (OSError, ValueError, zipfile.BadZipFile) as error:
        parser.exit(1, f"Erreur : {error}\n")
    print(json.dumps({"output": str(output), "sha256": hashlib.sha256(output.read_bytes()).hexdigest(), "status": "working_copy", "note": "Les 8 diapositives exemples restent à personnaliser ; ceci n'est pas un livrable final."}, ensure_ascii=False))


if __name__ == "__main__":
    main()
