# Gestion Des Formations

Une application complète et moderne pour gérer les programmes de formation professionnelle, les participants, et les ressources pédagogiques. Cette solution full-stack intègre un **backend Spring Boot 4.0.5** avec une **UI Angular 19** responsive, offrant un contrôle d'accès basé sur les rôles, une authentification JWT, et une API REST complète.

## Table des matières

- [Fonctionnalités](#fonctionnalités)
- [Stack technologique](#stack-technologique)
- [Prérequis](#prérequis)
- [Installation](#installation)
- [Configuration](#configuration)
- [Exécution](#exécution)
- [Structure du projet](#structure-du-projet)
- [Modules](#modules)
- [API REST](#api-rest)
- [Sécurité](#sécurité)
- [Tests](#tests)
- [Développement](#développement)
- [Dépannage](#dépannage)

## Fonctionnalités

- **Gestion des formations** : Créer, mettre à jour et gérer les programmes de formation
- **Gestion des utilisateurs** : Gérer les utilisateurs avec contrôle d'accès basé sur les rôles
- **Gestion des participants** : Suivre les participants et leur progression
- **Gestion des formateurs** : Gérer les formateurs et leurs qualifications
- **Classification par domaine** : Organiser les formations par domaine
- **Sécurité** : Authentification JWT avec Spring Security
- **Validation** : Validation des données avec Jakarta Bean Validation
- **API REST** : API RESTful complète pour toutes les opérations
- **Support Docker** : Docker Compose préconfigurés pour un déploiement facile

## Stack technologique

### Backend
- **Spring Boot 4.0.5** - Framework d'application rapide et conteneurisé
- **Spring Data JPA** - Accès aux données et ORM
- **Spring Security** - Authentification et autorisation
- **PostgreSQL 16** - Base de données relationnelle
- **Hibernate** - Framework ORM
- **Lombok** - Réduction du code passe-partout
- **Jakarta Bean Validation** - Validation des données
- **Java 25** - Dernières fonctionnalités Java

### Frontend
- **Angular 19.2.0** - Framework web moderne et réactif
- **TypeScript 5.7.2** - Langage typé pour JavaScript
- **RxJS 7.8.0** - Programmation réactive
- **Design Responsive** - Interface adaptée à tous les appareils

### Sécurité & Authentification
- **JWT** - Jetons d'authentification sans état
- **Spring Security** - Authentification et autorisation

### Outils & Infrastructure
- **Docker & Docker Compose** - Conteneurisation et orchestration
- **Maven** - Gestion de la construction et des dépendances (Backend)
- **npm/Angular CLI** - Gestion des dépendances (Frontend)
- **Mockito** - Tests unitaires
- **MockMvc** - Tests d'API REST

## Prérequis

Avant de commencer, assurez-vous d'avoir installé les éléments suivants :

### Pour exécution avec Docker (Recommandé)
- **Docker 20.10+** et **Docker Compose 2.0+**
- **Git** pour cloner le référentiel

### Pour exécution locale
- **Java 25** ou supérieur
- **Maven 3.8+**
- **Node.js 18+** et **npm 9+** (pour le frontend Angular)
- **PostgreSQL 16** (si non containerisé)
- **Git** pour cloner le référentiel

## Installation

### Option 1 : Utiliser Docker Compose (Recommandé)

1. **Clonez le référentiel** :
```bash
git clone <repository-url>
cd GestionDesFormations
```

2. **Démarrez l'infrastructure avec Docker Compose** :
```bash
cd GestionDesFormations
docker-compose up -d
```

Cela démarrera automatiquement :
- **PostgreSQL** sur le port 5432
- **Backend Spring Boot** sur le port 8080
- **Frontend Angular** sur le port 4200 (à démarrer manuellement)

### Option 2 : Installation locale

#### Backend

1. **Installez PostgreSQL 16** et créez la base de données :
```sql
CREATE DATABASE gestion_formation;
```

2. **Naviguez vers le backend** :
```bash
cd GestionDesFormations
```

3. **Installez les dépendances Maven** :
```bash
mvn clean install
```

#### Frontend

1. **Naviguez vers le frontend** :
```bash
cd GestionDesFormations/frontend
```

2. **Installez les dépendances npm** :
```bash
npm install
```

3. **Lancez le serveur de développement Angular** :
```bash
npm start
```

L'application frontend démarrera sur `http://localhost:4200`

## Configuration

### Configuration Backend

1. **Modifiez `src/main/resources/application.properties`** :

```properties
# Application
spring.application.name=GestionDesFormations
server.port=8080

# Base de données PostgreSQL
spring.datasource.url=jdbc:postgresql://localhost:5432/gestion_formation
spring.datasource.username=postgres
spring.datasource.password=123
spring.datasource.driver-class-name=org.postgresql.Driver

# Hibernate/JPA
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=false
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.PostgreSQLDialect

# CORS (à adapter selon votre frontend)
spring.web.cors.allowed-origins=http://localhost:4200
spring.web.cors.allowed-methods=GET,POST,PUT,DELETE,OPTIONS
spring.web.cors.allow-credentials=true
```

### Configuration Frontend Angular

1. **Créez le fichier `frontend/src/environments/environment.ts`** :

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api'
};
```

## Exécution

### Avec Docker Compose

```bash
cd GestionDesFormations
docker-compose up -d
```

Services disponibles :
- PostgreSQL : `localhost:5432`
- Backend : `http://localhost:8080`

Pour le frontend, dans un autre terminal :
```bash
cd GestionDesFormations/frontend
npm start
```
Frontend : `http://localhost:4200`

### Localement

#### Backend

```bash
cd GestionDesFormations
# Première fois : récupérer les dépendances
mvn clean install

# Lancer l'application
mvn spring-boot:run
```

L'application démarrera sur `http://localhost:8080`

#### Frontend

```bash
cd GestionDesFormations/frontend

# Première fois : installer les dépendances
npm install

# Mode développement avec hot-reload
npm start

# Build production
npm run build
```

L'application démarrera sur `http://localhost:4200`

### Accès à l'application

1. Ouvrez `http://localhost:4200` dans votre navigateur
2. Connectez-vous avec vos identifiants
3. Accédez au dashboard selon votre rôle

## Structure du projet

```
GestionDesFormations/
│
├── GestionDesFormations/                 # Backend Spring Boot
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/isi/GestionDesFormations/
│   │   │   │   ├── GestionDesFormationsApplication.java   # Point d'entrée
│   │   │   │   ├── controller/                             # Contrôleurs REST
│   │   │   │   │   ├── FormationController.java
│   │   │   │   │   ├── UtilisateurController.java
│   │   │   │   │   ├── AdminController.java
│   │   │   │   │   └── ...
│   │   │   │   ├── model/                                  # Entités JPA
│   │   │   │   │   ├── Formation.java
│   │   │   │   │   ├── Utilisateur.java
│   │   │   │   │   ├── Participant.java
│   │   │   │   │   ├── Formateur.java
│   │   │   │   │   ├── Intervenant.java
│   │   │   │   │   ├── Domaine.java
│   │   │   │   │   ├── Role.java
│   │   │   │   │   ├── Profil.java
│   │   │   │   │   ├── Structure.java
│   │   │   │   │   ├── Employeur.java
│   │   │   │   │   └── ...
│   │   │   │   ├── repository/                             # Accès aux données
│   │   │   │   │   ├── FormationRepository.java
│   │   │   │   │   ├── UtilisateurRepository.java
│   │   │   │   │   ├── ParticipantRepository.java
│   │   │   │   │   └── ...
│   │   │   │   ├── service/                                # Logique métier
│   │   │   │   │   ├── FormationService.java
│   │   │   │   │   ├── UtilisateurService.java
│   │   │   │   │   └── ...
│   │   │   │   ├── security/                               # Configuration sécurité
│   │   │   │   │   ├── SecurityConfig.java
│   │   │   │   │   ├── JwtAuthenticationConverter.java
│   │   │   │   │   └── ...
│   │   │   │   └── dto/                                    # Data Transfer Objects
│   │   │   │       ├── FormationDTO.java
│   │   │   │       └── ...
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/
│   │       └── java/com/isi/GestionDesFormations/
│   │           └── ...Tests.java
│   ├── pom.xml                           # Dépendances Maven
│   ├── mvnw, mvnw.cmd                    # Maven Wrapper
│   └── docker-compose.yml                # Configuration Docker
│
├── frontend/                             # Frontend Angular
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   │   ├── admin/                # Modules admin
│   │   │   │   ├── dashboard/            # Tableau de bord
│   │   │   │   │   ├── dashboard.component.ts
│   │   │   │   │   ├── dashboard.component.html
│   │   │   │   │   └── dashboard.component.css
│   │   │   │   ├── formations/           # Gestion formations
│   │   │   │   ├── participants/         # Gestion participants
│   │   │   │   ├── formateurs/           # Gestion formateurs
│   │   │   │   ├── utilisateurs/         # Gestion utilisateurs
│   │   │   │   ├── login/                # Authentification
│   │   │   │   ├── layout/               # Layout principal
│   │   │   │   └── ...
│   │   │   ├── services/
│   │   │   │   ├── auth.service.ts       # Service authentification
│   │   │   │   ├── formation.service.ts
│   │   │   │   ├── utilisateur.service.ts
│   │   │   │   └── ...
│   │   │   ├── models/                   # Modèles TypeScript
│   │   │   │   ├── formation.ts
│   │   │   │   ├── utilisateur.ts
│   │   │   │   └── ...
│   │   │   ├── guards/
│   │   │   │   └── auth.guard.ts
│   │   │   ├── interceptors/
│   │   │   │   └── auth.interceptor.ts
│   │   │   ├── app.routes.ts             # Routes
│   │   │   ├── app.config.ts             # Configuration
│   │   │   └── app.component.ts          # Composant racine
│   │   ├── main.ts
│   │   ├── index.html
│   │   └── styles.css
│   ├── package.json                      # Dépendances npm
│   ├── angular.json                      # Configuration Angular
│   ├── tsconfig.json                     # Configuration TypeScript
│   └── README.md                         # Documentation frontend
│
└── README.md                             # Ce fichier
```

## Modules

### Backend - Modules principales

#### 1. **Authentification & Sécurité**
- JWT Token validation
- Role-Based Access Control (RBAC)
- Request/Response interceptors

#### 2. **Gestion des Formations**
- CRUD complet des formations
- Association domaines/formations
- Gestion des budgets et durées
- Statut de progression

#### 3. **Gestion des Utilisateurs**
- Utilisateurs, Rôles, Profils
- Gestion des permissions

#### 4. **Gestion des Participants**
- Inscriptions aux formations
- Suivi de progression
- Gestion des attendances

#### 5. **Gestion des Ressources**
- Formateurs et qualifications
- Intervenants externes
- Domaines de formation
- Structures organisationnelles

### Frontend - Modules principales

#### 1. **Dashboard**
- Statistiques globales
- Formations en cours
- Participants actifs
- Graphiques et visualisations

#### 2. **Authentification**
- Login avec Spring Security
- Gestion des sessions
- Déconnexion sécurisée

#### 3. **Gestion Formations**
- Liste des formations
- Création/édition
- Filtrage et recherche
- Vue détaillée

#### 4. **Gestion Participants**
- Inscriptions
- Profils participants
- Suivi de progression
- Attestations

#### 5. **Administration**
- Gestion utilisateurs
- Attribution rôles
- Paramètres système
- Logs et audit

#### 6. **Ressources**
- Formateurs
- Intervenants
- Domaines
- Structures

## API REST

### Formations

| Méthode | Endpoint | Rôles requis | Description |
|---------|----------|-------------|-------------|
| GET | `/api/formations` | USER, ADMIN | Obtenir toutes les formations |
| POST | `/api/formations` | ADMIN | Créer une nouvelle formation |
| GET | `/api/formations/{id}` | USER, ADMIN | Obtenir formation par ID |
| PUT | `/api/formations/{id}` | ADMIN | Mettre à jour une formation |
| DELETE | `/api/formations/{id}` | ADMIN | Supprimer une formation |

### Utilisateurs

| Méthode | Endpoint | Rôles requis | Description |
|---------|----------|-------------|-------------|
| GET | `/api/utilisateurs` | ADMIN | Obtenir tous les utilisateurs |
| POST | `/api/utilisateurs` | ADMIN | Créer un nouvel utilisateur |
| GET | `/api/utilisateurs/{id}` | USER, ADMIN | Obtenir utilisateur par ID |
| PUT | `/api/utilisateurs/{id}` | ADMIN | Mettre à jour utilisateur |
| DELETE | `/api/utilisateurs/{id}` | ADMIN | Supprimer utilisateur |

### Participants

| Méthode | Endpoint | Rôles requis | Description |
|---------|----------|-------------|-------------|
| GET | `/api/participants` | USER, ADMIN | Obtenir tous les participants |
| POST | `/api/participants` | ADMIN | Créer un participant |
| GET | `/api/participants/{id}` | USER, ADMIN | Obtenir participant par ID |
| PUT | `/api/participants/{id}` | ADMIN | Mettre à jour participant |

### Formateurs

| Méthode | Endpoint | Rôles requis | Description |
|---------|----------|-------------|-------------|
| GET | `/api/formateurs` | USER, ADMIN | Obtenir tous les formateurs |
| POST | `/api/formateurs` | ADMIN | Créer un formateur |
| GET | `/api/formateurs/{id}` | USER, ADMIN | Obtenir formateur par ID |

### Administration

| Méthode | Endpoint | Rôles requis | Description |
|---------|----------|-------------|-------------|
| GET | `/api/admin/dashboard` | ADMIN | Tableau de bord administrateur |
| GET | `/api/admin/statistics` | ADMIN | Statistiques système |
| GET | `/api/admin/logs` | ADMIN | Logs audit |

### Authentification

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/auth/login` | Authentification avec Spring Security |
| POST | `/api/auth/logout` | Déconnexion |
| GET | `/api/auth/profile` | Profil utilisateur actuel |
| POST | `/api/auth/refresh-token` | Rafraîchir le JWT |

**Note** : Tous les endpoints retournent des données au format JSON. Les erreurs retournent un code HTTP approprié avec un message d'erreur.

## Sécurité

### Authentification et autorisation

- **JWT** : Jetons d'authentification sans état
- **Contrôle d'accès basé sur les rôles (RBAC)** : Différents niveaux d'accès pour USER, ADMIN, FORMATEUR, PARTICIPANT
- **Validation des tokens** : Tous les endpoints nécessitent des jetons JWT valides

### Fonctionnalités de sécurité

- Spring Security intégré
- Validation des tokens JWT
- Protection des endpoints en fonction des rôles utilisateur
- Validation des entrées avec Jakarta Bean Validation
- HTTPS/TLS en production
- Headers de sécurité (HSTS, X-Frame-Options, etc.)
- Protection CSRF
- Rate limiting sur les endpoints critiques

## Tests

### Exécuter les tests (Backend)

```bash
# Tous les tests
mvn test

# Test spécifique
mvn test -Dtest=SecurityTest

# Avec couverture
mvn test jacoco:report
```

### Exécuter les tests (Frontend)

```bash
# Tests unitaires Angular
npm test

# Build production
npm run build
```

### Couverture de test

Les tests couvrent :
- Configuration de sécurité et RBAC
- Endpoints des contrôleurs
- Logique de la couche service
- Intégration base de données

## Développement

### Construction du projet (Backend)

```bash
# Nettoyer et construire complet
mvn clean install

# Construire sans exécuter les tests
mvn clean install -DskipTests

# Construire avec option de débogage
mvn clean install -X
```

### Exécution en mode développement

```bash
# Backend - Avec rechargement à chaud
mvn spring-boot:run

# Frontend - Mode watch avec rechargement
npm start
```

### Qualité du code

- Suivez les conventions de code existantes
- Utilisez les annotations Lombok pour réduire le boilerplate
- Écrivez des tests unitaires pour les nouvelles fonctionnalités
- Assurez-vous que tous les tests réussissent avant de valider
- Exécutez des vérifications de linting
- Commentez le code complexe

### Ajouter une nouvelle entité (Backend)

1. **Créez la classe d'entité** dans `model/` avec annotations JPA
2. **Créez un Repository** dans `repository/` en étendant `JpaRepository`
3. **Créez un DTO** dans `dto/` si nécessaire
4. **Créez un Service** dans `service/` avec la logique métier
5. **Créez un Contrôleur** dans `controller/` avec les endpoints REST
6. **Écrivez des tests** dans `src/test/java`
7. **Exposez l'API** via des endpoints annotés `@RestController`

### Ajouter un nouveau composant (Frontend)

1. **Créez le composant** avec `ng generate component components/mon-composant`
2. **Définissez les modèles** TypeScript dans `models/`
3. **Créez un service** pour l'API dans `services/`
4. **Ajoutez les routes** dans `app.routes.ts`
5. **Intégrez dans le layout** principal
6. **Appliquez les styles** cohérents avec le dashboard

## Dépannage

### Erreur de connexion à la base de données
```
Solution:
- Assurez-vous que PostgreSQL est en cours d'exécution
- Vérifiez les identifiants dans application.properties
- Vérifiez que la base de données gestion_formation existe
- Testez: psql -U postgres -d gestion_formation
```

### Port déjà en cours d'utilisation
```bash
# Windows - Trouver le processus
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# Ou modifier le port
server.port=8082
```

### Erreur CORS
```
Solution:
- Vérifiez spring.web.cors.allowed-origins dans application.properties
- Assurez-vous que le frontend URL correspond à allowed-origins
- Vérifiez les allowed-methods et allow-credentials
```

### Token JWT invalide
```
Solution:
- Vérifiez que le token n'a pas expiré
- Vérifiez que les claims attendus sont présents
- Assurez-vous que le secret JWT est correct
```

### Module npm/dépendance non trouvée
```bash
# Frontend
rm -r node_modules package-lock.json
npm install

# Backend
mvn clean install -U  # Force update
```

## Ressources & Documentation

- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [Angular Documentation](https://angular.io/docs)
- [PostgreSQL Documentation](https://www.postgresql.org/docs)
- [Docker Documentation](https://docs.docker.com)

## Contribution

1. Créez une branche pour votre fonctionnalité : `git checkout -b feature/ma-fonctionnalite`
2. Validez vos modifications : `git commit -am 'Ajout de ma fonctionnalité'`
3. Poussez vers la branche : `git push origin feature/ma-fonctionnalite`
4. Créez une Pull Request

## Licence

Ce projet est sous licence [Préciser la licence].

## Support

Pour toute question ou problème :
- Créez une issue sur le repository GitHub
- Consultez la section Dépannage ci-dessus
- Contactez l'équipe de développement

---

**Dernière mise à jour** : Avril 2026  
**Version** : 0.0.1-SNAPSHOT  
**Statut** : En développement actif


