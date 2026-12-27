"""Hinweis am Seitenende: «Diese Seite wurde mit Hilfe von KI erstellt. Eine wichtige
Quelle für den Inhalt ist: inf-schule.de.» (inf-schule.de verlinkt)

Nur IRN-Kurse: Der Hinweis wird beim Bauen in jede HTML-Seite der IRN-Kurse
eingefügt, als letztes Element vor </body>. Der Text steht nur hier und in
admin-worker/src/teacher.mjs (Lehrpersonenbereich der IRN-Kurse) und
shared/eliza/index.html (eigener Footer der ELIZA-Seite).
"""
from __future__ import annotations

TEXT = "Diese Seite wurde mit Hilfe von KI erstellt. Eine wichtige Quelle für den Inhalt ist:"
LINK = ' <a href="https://inf-schule.de" target="_blank" rel="noopener noreferrer" style="color:inherit">inf-schule.de</a>.'
MARKER = 'class="ki-hinweis"'
HTML = (
    '<p class="ki-hinweis" style="clear:both;margin:2.5rem auto 1.5rem;padding:0 16px;'
    'max-width:60rem;text-align:center;font:0.85rem/1.5 system-ui,sans-serif;'
    'color:#5f6b6e">' + TEXT + LINK + "</p>"
)


def add_ki_hinweis(page: str) -> str:
    """Fügt den Hinweis einmal ganz unten ein (idempotent)."""
    if MARKER in page:
        return page
    index = page.lower().rfind("</body>")
    if index < 0:
        index = page.lower().rfind("</html>")
    if index < 0:
        return page + HTML
    return page[:index] + HTML + page[index:]
