@echo off
title Dev Parent App
color 0A

echo ========================================
echo   DEV PARENT APP (Mode Développement)
echo ========================================
echo.

cd /d "%~dp0"

echo 📂 Dossier courant : %CD%
echo.

if not exist "mobile\parent-app" (
    echo ❌ Dossier mobile\parent-app non trouvé !
    echo 📍 Vérifiez que vous êtes à la racine du projet
    pause
    exit /b 1
)

cd mobile\parent-app

echo 📦 Installation des dépendances...
call npm install --legacy-peer-deps

echo.
echo 📝 Création des fichiers polyfills...
if not exist src mkdir src

if not exist src\polyfills.ts (
    echo import 'core-js'; > src\polyfills.ts
    echo import 'zone.js'; >> src\polyfills.ts
    echo import '@nativescript/angular'; >> src\polyfills.ts
    echo ✅ polyfills.ts créé
) else (
    echo ✅ polyfills.ts existe déjà
)

if not exist src\polyfills.ngtypecheck.ts (
    echo // Fichier requis par Angular > src\polyfills.ngtypecheck.ts
    echo ✅ polyfills.ngtypecheck.ts créé
) else (
    echo ✅ polyfills.ngtypecheck.ts existe déjà
)

echo.
echo 🚀 Lancement de l'application...

echo.
echo ========================================
echo   COMMANDES DISPONIBLES :
echo ========================================
echo.
echo   1 - Lancer sur le téléphone (USB)
echo   2 - Lancer sur l'émulateur
echo   3 - Build l'APK seulement
echo.
set /p choice="Votre choix (1/2/3) : "

if "%choice%"=="3" goto build
if "%choice%"=="2" goto emulator
if "%choice%"=="1" goto phone

goto end

:phone
echo.
echo 📱 Lancement sur téléphone...
echo Vérification du téléphone...
adb devices
echo.
echo 🔄 Exécution sur téléphone...
call ns run android
goto end

:emulator
echo.
echo 🖥️ Lancement sur émulateur...
call ns run android --emulator
goto end

:build
echo.
echo 🔨 Build de l'APK...
call ns build android
echo.
echo ✅ APK généré dans : platforms\android\app\build\outputs\apk\debug\
dir platforms\android\app\build\outputs\apk\debug\*.apk 2>nul
goto end

:end
cd /d "%~dp0"
echo.
pause