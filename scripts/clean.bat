@echo off
title SUPPRESSION MANUELLE DES CACHES
color 0C

echo ========================================
echo   SUPPRESSION MANUELLE DES CACHES
echo ========================================
echo.

:: Cache Gradle global
echo [1/7] Suppression du cache Gradle global...
if exist "%USERPROFILE%\.gradle" (
    rmdir /s /q "%USERPROFILE%\.gradle"
    echo ✅ %USERPROFILE%\.gradle supprimé
)

:: Cache Gradle du projet
echo [2/7] Suppression du cache Gradle local...
if exist "C:\Users\HP\Desktop\stage\mobile\child-app\.gradle" (
    rmdir /s /q "C:\Users\HP\Desktop\stage\mobile\child-app\.gradle"
    echo ✅ .gradle supprimé
)

:: Platforms
echo [3/7] Suppression du dossier platforms...
if exist "C:\Users\HP\Desktop\stage\mobile\child-app\platforms" (
    rmdir /s /q "C:\Users\HP\Desktop\stage\mobile\child-app\platforms"
    echo ✅ platforms supprimé
)

:: Cache node_modules
echo [4/7] Suppression du cache node_modules...
if exist "C:\Users\HP\Desktop\stage\mobile\child-app\node_modules\.cache" (
    rmdir /s /q "C:\Users\HP\Desktop\stage\mobile\child-app\node_modules\.cache"
    echo ✅ node_modules\.cache supprimé
)

:: Cache npm global
echo [5/7] Suppression du cache npm global...
if exist "%USERPROFILE%\AppData\Local\npm-cache" (
    rmdir /s /q "%USERPROFILE%\AppData\Local\npm-cache"
    echo ✅ npm-cache supprimé
)

:: Cache NativeScript
echo [6/7] Suppression du cache NativeScript...
if exist "%USERPROFILE%\.nativescript-cli" (
    rmdir /s /q "%USERPROFILE%\.nativescript-cli"
    echo ✅ .nativescript-cli supprimé
)

:: Cache temporaire
echo [7/7] Suppression des fichiers temporaires...
del /q "%TEMP%\*gradle*" 2>nul
del /q "%TEMP%\*nativescript*" 2>nul
echo ✅ fichiers temporaires supprimés

echo.
echo ========================================
echo   SUPPRESSION TERMINEE
echo ========================================
echo.
echo Il faut maintenant :
echo   1. Redemarrer l'ordinateur
echo   2. Relancer le build
echo.

pause