@echo off
echo Configuration de MySQL pour InvestFlow...

REM Vérifier si MySQL est installé
mysql --version > nul 2>&1
if errorlevel 1 (
    echo MySQL n'est pas installé ou n'est pas dans le PATH.
    echo Veuillez installer MySQL et ajouter son bin au PATH.
    pause
    exit /b 1
)

REM Exécuter les commandes SQL
mysql -u investflow_user -p"strong_password" investflow < "%~dp0db-init.sql"

if errorlevel 1 (
    echo Erreur lors de l'exécution des commandes SQL
    pause
    exit /b 1
)

echo Configuration terminée avec succès.
pause