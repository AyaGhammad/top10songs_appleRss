# 🎵 Top 10 Songs – Multi-Provider Application

## 1. Présentation du projet

Ce projet consiste à développer une application permettant de récupérer et d'afficher un classement des 10 meilleures chansons à partir de plusieurs fournisseurs de données musicaux (_Music Providers_).

L'objectif principal est de mettre en place une architecture flexible permettant d'utiliser différentes sources de données tout en conservant un format commun pour les chansons.

L'application propose trois fournisseurs :

- **Apple Music RSS** : récupération des chansons depuis l'API Apple Music RSS.
- **Deezer** : récupération des chansons depuis l'API Deezer.
- **Static Provider** : utilisation d'une liste de chansons définie directement dans le projet, sans appel à une API externe.

## 2. Objectifs

- Gérer plusieurs fournisseurs de données musicaux.
- Uniformiser les données provenant de différentes sources.
- Séparer la récupération des données de leur traitement.
- Faciliter l'ajout de nouveaux fournisseurs sans modifier toute l'application.
- Conteneuriser l'application avec Docker afin de faciliter son exécution dans un environnement isolé.

## 3. Architecture du projet

L'application repose sur une architecture organisée autour d'une interface commune et de plusieurs implémentations.

### 3.1. Modèle commun : Song

La classe `Song` représente une chanson avec une structure commune, indépendamment de son fournisseur d'origine.

Les attributs principaux sont :

- `title` : titre de la chanson.
- `artist` : nom de l'artiste.
- `album` : nom de l'album.
- `position` : position dans le classement.

### 3.2. Interface commune : IMusicProvider

`IMusicProvider` définit le contrat que chaque fournisseur doit respecter.

Chaque provider doit implémenter la méthode :

```js
getTop(limit);
```

Cette méthode permet de récupérer un nombre déterminé de chansons.

### 3.3. Les fournisseurs

Chaque fournisseur possède sa propre logique de récupération et de transformation des données.

| Provider         | Source des données       |
| ---------------- | ------------------------ |
| AppleRSSProvider | Apple Music RSS          |
| DeezerProvider   | API Deezer               |
| StaticProvider   | Liste locale de chansons |

### 3.4. Les adapters

Les adapters sont responsables de la communication avec les sources de données externes et de la récupération de leurs réponses.

Les providers utilisent ensuite ces données pour construire des objets `Song` au format commun.

### 3.5. ProviderService

`ProviderService` permet de sélectionner le fournisseur souhaité à partir de son nom.

Cela centralise la gestion des différents providers.

## 4. Fonctionnement de l'application

L'utilisateur peut sélectionner un fournisseur depuis l'interface web.

L'application :

1. Récupère le fournisseur sélectionné.
2. Appelle sa méthode `getTop(limit)`.
3. Récupère les chansons.
4. Retourne les données au format JSON.
5. Affiche les chansons dans l'interface web.

## 5. Technologies utilisées

- **JavaScript / Node.js** : développement côté serveur.
- **Express.js** : création du serveur web et des routes API.
- **HTML / CSS / JavaScript** : interface utilisateur.
- **Docker** : conteneurisation de l'application.

## 6. Installation et exécution

### Prérequis

- Node.js
- npm
- Docker (pour l'exécution conteneurisée)

### Exécution locale

Cloner le dépôt :

```bash
git clone <URL_DU_DEPOT>
```

Accéder au dossier du projet :

```bash
cd <NOM_DU_DOSSIER>
```

Installer les dépendances :

```bash
npm install
```

Démarrer l'application :

```bash
npm start
```

Ouvrir ensuite :

```text
http://localhost:3000
```

### Exécution avec Docker

Construire l'image Docker :

```bash
docker build -t top10-music:v1 .
```

Lancer un conteneur :

```bash
docker run -d --name top10-music -p 3000:3000 top10-music:v1
```

Accéder à l'application :

```text
http://localhost:3000
```

## 7. Résultat attendu

L'application permet de sélectionner Apple Music RSS, Deezer ou Static Provider et d'afficher les chansons correspondantes dans une interface commune.

Les données sont présentées avec la même structure, quel que soit le fournisseur utilisé.

## 8. Évolutions possibles

Cette première version constitue une base pour une architecture plus complète.

Les évolutions envisagées dans la deuxième version comprennent :

- L'ajout d'une couche métier avec `MusicService`.
- L'ajout d'une API REST structurée autour de `MusicController`.
- La séparation du frontend et du backend.
- L'utilisation de Docker Compose pour orchestrer plusieurs conteneurs.
- La communication entre les composants à travers un réseau Docker dédié.

---

**Version :** 1.0 – Multi-Provider Management  
**Projet :** Top 10 Songs
