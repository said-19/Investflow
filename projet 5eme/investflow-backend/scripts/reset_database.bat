
@echo off
echo "Réinitialisation de la base de données InvestFlow..."

echo "1. Suppression de la base de données existante..."
mysql -u root -p -e "DROP DATABASE IF EXISTS investflow;"

echo "2. Création de la nouvelle base de données..."
mysql -u root -p < "investflow (1).sql"

echo "3. Ajout de la colonne balance à la table users..."
mysql -u investflow_user -pstrong_password investflow < add_balance_to_users.sql

echo "4. Mise à jour de la table user_portfolio..."
mysql -u investflow_user -pstrong_password investflow < update_user_portfolio.sql

echo "Réinitialisation terminée!"
pause
