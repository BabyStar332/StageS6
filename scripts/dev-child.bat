@echo off
title Dev Child App - Ultimate Clean
color 0A

echo ========================================
echo   DEV CHILD APP - ULTIMATE CLEAN
echo ========================================
echo.

cd /d "%~dp0"
cd ..\mobile\child-app

echo.
echo ========================================
echo   ARRET DU PROCESSUS GRADLE
echo ========================================
echo.
taskkill /f /im java.exe 2>nul
taskkill /f /im gradle* 2>nul
echo ✅ Processus Java/Gradle arrêtés

echo.
echo ========================================
echo   NETTOYAGE NATIVESCRIPT
echo ========================================
echo.
call ns clean

echo.
echo ========================================
echo   SUPPRESSION DES DOSSIERS GENERES
echo ========================================
echo.
if exist platforms (
    rmdir /s /q platforms
    echo ✅ platforms supprimé
)
if exist node_modules\.cache (
    rmdir /s /q node_modules\.cache
    echo ✅ node_modules/.cache supprimé
)
if exist hooks (
    rmdir /s /q hooks
    echo ✅ hooks supprimé
)

echo.
echo ========================================
echo   SUPPRESSION TOTALE CACHES GRADLE
echo ========================================
echo.
if exist "%USERPROFILE%\.gradle" (
    rmdir /s /q "%USERPROFILE%\.gradle"
    echo ✅ Dossier .gradle complet supprimé
)

echo.
echo ========================================
echo   SUPPRESSION CACHES NPM
echo ========================================
echo.
if exist "%USERPROFILE%\AppData\Local\npm-cache" (
    rmdir /s /q "%USERPROFILE%\AppData\Local\npm-cache" 2>nul
)
if exist "%USERPROFILE%\.npm" (
    rmdir /s /q "%USERPROFILE%\.npm" 2>nul
)
echo ✅ Caches npm nettoyés

echo.
echo ========================================
echo   REINSTALLATION
echo ========================================
echo.

echo 📦 Installation des dépendances...
call npm install --legacy-peer-deps

echo.
echo 📝 Création des polyfills...
if not exist src mkdir src
echo import 'core-js'; > src\polyfills.ts
echo import 'zone.js'; >> src\polyfills.ts
echo import '@nativescript/angular'; >> src\polyfills.ts
echo // Fichier requis par Angular > src\polyfills.ngtypecheck.ts

echo.
echo ========================================
echo   PREPARATION PROJET
echo ========================================
echo.
call ns prepare android

echo.
echo ========================================
echo   FORCE GRADLE VERSION 8.4
echo ========================================
echo.
if exist platforms\android\gradle\wrapper\gradle-wrapper.properties (
    echo distributionUrl=https\://services.gradle.org/distributions/gradle-8.4-bin.zip > platforms\android\gradle\wrapper\gradle-wrapper.properties
    echo ✅ Gradle mis à jour vers 8.4
) else (
    echo ❌ Fichier gradle-wrapper.properties non trouvé
)

echo.
echo ========================================
echo   SUPPRESSION CACHE TEMPORAIRE PLUGIN
echo ========================================
echo.
if exist platforms\tempPlugin (
    rmdir /s /q platforms\tempPlugin
    echo ✅ tempPlugin supprimé
)

echo.
echo ========================================
echo   LANCEMENT
echo ========================================
echo.
echo 1 - Téléphone (USB)
echo 2 - Émulateur
echo 3 - Build APK
echo.
set /p choice="Choix (1/2/3) : "

if "%choice%"=="1" (
    echo.
    echo 📱 Lancement sur téléphone...
    adb devices
    call ns run android
)
if "%choice%"=="2" (
    echo.
    echo 🖥️ Lancement sur émulateur...
    call ns run android --emulator
)
if "%choice%"=="3" (
    echo.
    echo 🔨 Build APK...
    call ns build android
    echo.
    dir platforms\android\app\build\outputs\apk\debug\*.apk 2>nul
)

echo.
pause