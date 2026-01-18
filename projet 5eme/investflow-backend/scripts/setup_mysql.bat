@echo off
echo Configuration de MySQL pour InvestFlow...
echo.

REM Vérifier si MySQL est installé
mysql --version >nul 2>&1
if %errorlevel% neq 0 (
    echo MySQL n'est pas installé ou n'est pas dans le PATH.
    echo Veuillez installer MySQL et ajouter son bin au PATH.
    pause
    exit /b 1
)

REM Demander le mot de passe root
set /p root_password=Entrez le mot de passe root MySQL (laissez vide si aucun mot de passe): 

echo.
echo Exécution du script de configuration...
echo.

REM Exécuter le script SQL
if "%root_password%"=="" (
    mysql -u root < setup_mysql.sql
) else (
    mysql -u root -p%root_password% < setup_mysql.sql
)

if %errorlevel% neq 0 (
    echo.
    echo Erreur lors de l'exécution du script. Vérifiez le mot de passe root.
    pause
    exit /b 1
)

echo.
echo Configuration terminée avec succès!
echo Vous pouvez maintenant démarrer votre application.
echo.
pause
