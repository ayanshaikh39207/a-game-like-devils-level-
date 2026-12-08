@echo off
title HELL ESCAPE - Local Game Server
cd /d "%~dp0"
echo Starting HELL ESCAPE...
start "" "http://localhost:5173/"
npm run dev -- --port 5173 --host
pause
