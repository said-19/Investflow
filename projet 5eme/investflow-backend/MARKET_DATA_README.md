# Système de Prix Réels du Marché

## Vue d'ensemble

Le service de données de marché (`marketDataService.js`) a été amélioré pour récupérer et afficher les prix réels du marché pour chaque instrument financier traité dans la plateforme de trading.

## Sources de Données

Le système utilise plusieurs sources de données pour obtenir les prix en temps réel :

1. **Finnhub API** - Pour les actions, indices et ETF
2. **Alpha Vantage API** - Alternative pour les actions et autres instruments
3. **Yahoo Finance API** - Source sans clé API (utilisée comme fallback)

## Configuration

### Clés API

Pour utiliser les prix réels du marché, vous devez configurer les clés API suivantes dans votre fichier `.env` :

```bash
# Finnhub API (https://finnhub.io/)
FINNHUB_API_KEY=your_finnhub_api_key_here

# Alpha Vantage API (https://www.alphavantage.co/)
ALPHA_VANTAGE_API_KEY=your_alpha_vantage_api_key_here
```

### Mapping des Symboles

Les symboles internes sont mappés aux symboles corrects pour chaque API :

| Symbole Interne | Finnhub | Alpha Vantage | Yahoo Finance | Type d'Actif |
|-----------------|---------|---------------|---------------|--------------|
| APL             | AAPL    | AAPL          | AAPL          | Action Tech  |
| CRP             | BTC     | BTC           | BTC-USD       | Crypto       |
| OBL             | US10Y   | US10Y         | ^TNX          | Obligation   |
| ENE             | XOM     | XOM           | XOM           | Énergie      |
| FIN             | JPM     | JPM           | JPM           | Finance      |
| IDX             | SPY     | SPY           | SPY           | ETF/Indice   |

## Fonctionnalités

### Mise à jour des Prix

Les prix sont mis à jour toutes les 5 secondes par défaut. Le système tente d'abord d'obtenir les prix réels depuis les API, et utilise une simulation comme fallback si aucune API n'est disponible.

### Historique des Prix

Un historique des prix est conservé pour chaque actif (limité à 100 entrées) et peut être récupéré via l'endpoint `/api/assets/:symbol/price-history`.

### Mode Simulation

Si les clés API ne sont pas configurées ou si les API ne répondent pas, le système bascule automatiquement vers un mode de simulation qui génère des variations de prix réalistes basées sur la volatilité de chaque actif.

## Utilisation

### Récupérer le prix d'un actif

```javascript
const price = await marketDataService.getPrice('APL');
console.log(`Prix actuel d'Apple: ${price}`);
```

### Récupérer l'historique des prix

```javascript
// Via l'API REST
GET /api/assets/APL/price-history?limit=50

// Via le service
const history = marketDataService.getPriceHistory('APL', 50);
```

### Basculer entre les prix réels et simulés

```javascript
// Passer aux prix simulés
marketDataService.startPriceUpdates(false);

// Repasser aux prix réels
marketDataService.startPriceUpdates(true);

// Basculer
const useRealPrices = marketDataService.togglePriceSource();
```

## Gestion des Erreurs et Limites

Le système gère automatiquement :

- Les erreurs de connexion aux API
- Les limites de requêtes (quotas)
- Les pannes de service
- Le basculement vers les sources de données alternatives

## Recommandations

1. Configurez au moins une des clés API (Finnhub ou Alpha Vantage) pour obtenir des prix réels
2. Surveillez l'utilisation des API pour respecter les quotas gratuits
3. Utilisez l'historique des prix pour analyser les tendances
4. Le mode simulation peut être utilisé pour les tests sans consommer de quotas API
