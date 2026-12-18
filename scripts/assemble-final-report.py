#!/usr/bin/env python3
"""Assemble the report's Markdown sources and check the resulting links."""

import argparse
import os
import re
from pathlib import Path
from urllib.parse import quote, unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1] / 'rendu' / 'rapport-final'
OUTPUT = ROOT / 'rapport-final.md'
COMMENT = re.compile(r'<!--.*?-->\s*', re.DOTALL)
MODULE_LINK = re.compile(r'^- \[[^\n]+?\]\(([^\s()]+\.md)\)', re.MULTILINE)
LINK = re.compile(r'\]\(([^\s()]+)\)')
ID = re.compile(r'<a id="([\w-]+)"></a>')
FIGURE = re.compile(r'^!\[(.*?)\](\([^\n]+?\))\{#([\w-]+)\}$', re.MULTILINE)
TABLE = re.compile(r'(^\|[^\n]*\|\n(?:\|[^\n]*\|\n)+\n?: )([^\n]+) \{#([\w-]+)\}$', re.MULTILINE)


def assemble():
    outline = (ROOT / 'SOMMAIRE.md').read_text(encoding='utf-8')
    chapters = [(title, [ROOT / unquote(path) for path in MODULE_LINK.findall(body)])
                for title, body in re.findall(r'^## (\d+\. [^\n]+)\n(.*?)(?=^## |\Z)', outline, re.MULTILINE | re.DOTALL)]
    if not chapters or any(not modules for _, modules in chapters):
        raise ValueError('Le sommaire doit associer chaque chapitre à ses modules.')
    annex_path = ROOT / 'annexes' / 'SOMMAIRE-ANNEXES.md'
    annexes = [annex_path.parent / unquote(path) for path in MODULE_LINK.findall(annex_path.read_text(encoding='utf-8'))]
    bibliography = ROOT / 'bibliographie' / 'REFERENCES.md'
    prelim = ROOT / '00-pages-preliminaires' / 'PAGES-PRELIMINAIRES.md'
    ordered = [prelim, *(p for _, modules in chapters for p in modules), bibliography, *annexes]
    if len(set(ordered)) != len(ordered):
        raise ValueError('Un module apparaît plusieurs fois dans le sommaire.')
    included = {p.resolve(): p.stem.lower() for p in ordered if p != prelim}

    def compile_module(path):
        def rebase(match):
            target = match.group(1)
            parsed = urlsplit(target)
            if parsed.scheme or parsed.netloc or not parsed.path:
                return match.group(0)
            resolved = (path.parent / unquote(parsed.path)).resolve()
            if not resolved.is_file():
                raise ValueError(f'Lien local introuvable dans {path.name} : {target}')
            if resolved in included:
                return f'](#{parsed.fragment or included[resolved]})'
            relative = quote(Path(os.path.relpath(resolved, ROOT)).as_posix(), safe='/')
            return f']({relative}{"#" + parsed.fragment if parsed.fragment else ""})'

        return LINK.sub(rebase, COMMENT.sub('', path.read_text(encoding='utf-8')).strip())

    def anchor(name):
        return f'<a id="{name}"></a>'

    # Keep headings and cross-references useful in a plain Markdown preview.
    def module(path):
        return f'{anchor(included[path.resolve()])}\n\n{compile_module(path)}'

    toc = ['## Sommaire', '', *(f'- [{title}](#chapitre-{i})' for i, (title, _) in enumerate(chapters, 1)),
           '- [Bibliographie](#references)', '- [Annexes](#annexes)']
    parts = [compile_module(prelim), '\n'.join(toc)]
    for i, (title, modules) in enumerate(chapters, 1):
        parts += [f'{anchor(f"chapitre-{i}")}\n\n# {title}', *(module(path) for path in modules)]
    parts += [module(bibliography), f'{anchor("annexes")}\n\n# Annexes', *(module(path) for path in annexes)]
    report = '\n\n'.join(parts) + '\n'

    for kind, pattern in [('Figure', FIGURE), ('Tableau', TABLE)]:
        for n, match in reversed(list(enumerate(pattern.finditer(report), 1))):
            a, b, label = match.groups()
            if kind == 'Figure':
                entry = f'{anchor(label)}\n\n![{a}]{b}\n\n**{kind} {n}.** {a}'
            else:
                entry = f'{anchor(label)}\n\n{a.removesuffix(": ").rstrip()}\n\n**{kind} {n}.** {b}'
            report = report[:match.start()] + entry + report[match.end():]

    anchors = ID.findall(report)
    if len(anchors) != len(set(anchors)):
        raise ValueError('Ancres dupliquées dans le rapport.')
    unresolved = {target for target in LINK.findall(report) if target.startswith('#') and target[1:] not in anchors}
    if unresolved:
        raise ValueError(f'Renvois sans cible : {", ".join(sorted(unresolved))}')
    return report, len(chapters), len(annexes)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='Vérifier sans réécrire le rapport')
    options = parser.parse_args()
    document, chapters, annexes = assemble()
    if options.check:
        if not OUTPUT.is_file() or OUTPUT.read_text(encoding='utf-8') != document:
            parser.exit(1, 'Rapport absent ou à régénérer.\n')
    else:
        OUTPUT.write_text(document, encoding='utf-8', newline='\n')
    print(f'{OUTPUT.name} : {chapters} chapitres, {annexes} annexes, liens locaux et renvois valides.')
