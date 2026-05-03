@echo off
title Start Backend
color 0A

echo ========================================
echo   START BACKEND
echo ========================================
echo.

echo 🔄 Démarrage de PostgreSQL, Keycloak et Backend...
docker-compose up -d postgres keycloak-db keycloak backend

echo.
echo ⏳ Attente du démarrage (20 secondes)...
timeout /t 20 /nobreak

echo.
echo ✅ Backend démarré !
echo 🌐 API : http://localhost:8080
echo 🔐 Keycloak : http://localhost:8081
echo 🗄️ PostgreSQL : localhost:5432
echo.

pause