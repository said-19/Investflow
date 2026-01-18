
@echo off
echo "Mise à jour de la base de données InvestFlow..."

echo "1. Ajout de la colonne balance à la table users..."
mysql -u investflow_user -pstrong_password investflow < add_balance_to_users.sql

echo "2. Mise à jour de la table user_portfolio..."
mysql -u investflow_user -pstrong_password investflow < update_user_portfolio.sql

echo "Mise à jour terminée!"
pause
