@echo off
rem Lance un serveur local pour consulter "Richepin et la critique"
rem (le navigateur bloque la lecture des fichiers TEI en file://)
cd /d "%~dp0"
echo Serveur lance sur http://localhost:8000/
echo Fermez cette fenetre pour l'arreter.
start "" http://localhost:8000/
where py >nul 2>nul && (py -m http.server 8000) || (python -m http.server 8000)
pause
