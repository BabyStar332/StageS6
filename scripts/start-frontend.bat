@echo off
title Start Frontend
color 0A

echo ========================================
echo   START FRONTEND WEB
echo ========================================
echo.

echo 🔄 Démarrage du frontend Angular...
docker-compose up -d frontend

echo.
echo ✅ Frontend démarré !
echo 🌐 Application : http://localhost:4200
echo.

pause