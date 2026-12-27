# Top 10 Songs

## Présentation

Top 10 Songs est une application Web permettant de récupérer et d'afficher les dix meilleures chansons provenant de plusieurs fournisseurs musicaux.

Ce projet a été réalisé dans le cadre du module **Virtualisation** et développé progressivement en deux versions.

## Versions du projet

### Version 1 — Gestion de plusieurs fournisseurs musicaux

Cette première version introduit une architecture permettant de récupérer les chansons depuis plusieurs sources :

- Apple RSS
- Deezer
- Static Provider

Elle utilise une organisation basée sur les providers, les adapters et les services afin de faciliter l'intégration de nouvelles sources musicales.

**Branche Git :** `feature/multiple-providers`

**Rapport :** [`Rapport Version 1`](docs/version1/rapport_version1.pdf)

### Version 2 — Architecture séparée avec Docker

La deuxième version fait évoluer l'architecture de l'application avec :

- Séparation du Frontend et du Backend.
- Ajout de Nginx comme reverse proxy.
- Création de deux conteneurs Docker indépendants.
- Utilisation de Docker Compose pour orchestrer les services.
- Mise en place d'un réseau Docker commun.
- Ajout d'un healthcheck pour vérifier l'état du Backend.

**Branche Git :** `feature/complete-architecture`

**Rapport :** [`Rapport Version 2`](docs/version2/rapport_version2.pdf)

## Technologies utilisées

- Node.js
- Express.js
- JavaScript
- HTML / CSS
- Docker
- Docker Compose
- Nginx
- Git / GitHub

## Exécution de la version 2

Cloner le dépôt :

```bash
git clone <URL_DU_DEPOT>
```

Se placer sur la branche de la version 2 :

```bash
git checkout feature/complete-architecture
```

Démarrer l'application :

```bash
docker compose up --build -d
```

Accéder à l'application :

http://localhost:8080

Arrêter les conteneurs :

```bash
docker compose down
```

## Auteure

**GHAMMAD AYA**

FSTM — ILISI2  
Année universitaire 2026–2027
