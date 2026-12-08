@echo off
title Push HELL ESCAPE to GitHub
cd /d "%~dp0"
echo Pushing main branch to https://github.com/ayanshaikh39207/a-game-like-devils-level-.git ...
git push -u origin main
echo.
if %ERRORLEVEL% EQU 0 (
  echo Push succeeded!
  echo Next: Enable GitHub Pages in repo Settings ^> Pages ^> Source: GitHub Actions.
) else (
  echo Push did not complete. Please complete the GitHub sign-in prompt and try again.
)
pause
