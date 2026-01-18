# Configuration de MySQL pour InvestFlow

Ce dossier contient les scripts nécessaires pour configurer MySQL pour votre application InvestFlow.

## Instructions

1. Assurez-vous que MySQL est installé sur votre système et que le service est en cours d'exécution.
2. Exécutez le script `setup_mysql.bat` en tant qu'administrateur.
3. Entrez le mot de passe root MySQL lorsque vous y êtes invité.
4. Une fois le script terminé, vous pouvez démarrer votre application avec `npm run dev`.

## Fichiers

- `setup_mysql.sql`: Script SQL qui crée la base de données et l'utilisateur nécessaires.
- `setup_mysql.bat`: Script batch qui exécute automatiquement le script SQL.

## Dépannage

- Si vous obtenez une erreur "MySQL n'est pas installé", assurez-vous que MySQL est installé et que son dossier bin est ajouté à votre PATH.
- Si vous obtenez une erreur d'accès refusé, vérifiez que vous avez entré le bon mot de passe root MySQL.
- Si vous rencontrez d'autres problèmes, vérifiez que le service MySQL est en cours d'exécution.
