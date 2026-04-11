# Gestion Des Formations

Une application complète Spring Boot pour gérer les programmes de formation professionnelle et les participants. Ce système fournit un contrôle d'accès basé sur les rôles, une authentification JWT via Keycloak, et une API REST complète pour gérer les formations, formateurs, participants et autres entités connexes.

## Table des matières

- [Fonctionnalités](#fonctionnalités)
- [Prérequis](#prérequis)
- [Installation](#installation)
- [Configuration](#configuration)
- [Exécution de l'application](#exécution-de-lapplication)
- [Structure du projet](#structure-du-projet)
- [Points d'accès de l'API](#points-daccès-de-lapi)
- [Schéma de la base de données](#schéma-de-la-base-de-données)
- [Sécurité](#sécurité)
- [Tests](#tests)
- [Technologies](#technologies)
- [Développement](#développement)

## Fonctionnalités

- **Gestion des formations** : Créer, mettre à jour et gérer les programmes de formation
- **Gestion des utilisateurs** : Gérer les utilisateurs avec contrôle d'accès basé sur les rôles
- **Gestion des participants** : Suivre les participants et leur progression
- **Gestion des formateurs** : Gérer les formateurs et leurs qualifications
- **Classification par domaine** : Organiser les formations par domaine
- **Sécurité** : Authentification OAuth2/JWT via Keycloak
- **Validation** : Validation des données avec Jakarta Bean Validation
- **API REST** : API RESTful complète pour toutes les opérations
- **Support Docker** : Docker Compose préconfigurés pour un déploiement facile

## Prérequis

Avant de commencer, assurez-vous d'avoir les éléments suivants installés :

- **Java 25** ou supérieur
- **Maven 3.6+**
- **Docker & Docker Compose** (pour l'environnement conteneurisé)
- **PostgreSQL 16** (si vous l'exécutez localement sans Docker)

## Installation

### Option 1 : Utiliser Docker Compose (Recommandé)

1. Clonez le référentiel :
```bash
git clone <repository-url>
cd GestionDesFormations/GestionDesFormations
```

2. Démarrez les conteneurs Docker :
```bash
docker-compose up -d
```

Cela démarrera :
- Base de données PostgreSQL sur le port 5432
- Keycloak sur le port 8081

### Option 2 : Installation locale

1. Installez PostgreSQL 16
2. Créez la base de données :
```sql
CREATE DATABASE gestion_formation;
```

3. Installez Keycloak ou configurez l'authentification JWT

## Configuration

### Propriétés de l'application

Modifiez `src/main/resources/application.properties` pour configurer :

```properties
# Application Spring
spring.application.name=GestionDesFormations

# Configuration de la base de données
spring.datasource.url=jdbc:postgresql://localhost:5432/gestion_formation
spring.datasource.username=postgres
spring.datasource.password=123
spring.datasource.driver-class-name=org.postgresql.Driver

# Configuration JPA/Hibernate
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.PostgreSQLDialect

# Sécurité OAuth2
spring.security.oauth2.resourceserver.jwt.issuer-uri=http://localhost:8080/realms/gestion-formation
```

### Configuration de Keycloak

1. Accédez à Keycloak via `http://localhost:8081`
2. Connectez-vous avec :
   - Nom d'utilisateur : `admin`
   - Mot de passe : `admin`

3. Créez un nouveau domaine : `gestion-formation`
4. Créez un client pour votre application
5. Configurez les rôles (USER, ADMIN, etc.)

## Exécution de l'application

### Utiliser Maven

```bash
cd GestionDesFormations
mvn clean install
mvn spring-boot:run
```

### Utiliser Docker

```bash
docker-compose up
```

L'application démarrera sur `http://localhost:8080`

## Structure du projet

```
GestionDesFormations/
├── src/
│   ├── main/
│   │   ├── java/com/isi/GestionDesFormations/
│   │   │   ├── GestionDesFormationsApplication.java  # Point d'entrée principal
│   │   │   ├── controller/                            # Contrôleurs REST
│   │   │   ├── DTO/                                   # Objets de transfert de données
│   │   │   │   ├── FormationDTO.java
│   │   │   │   └── UtilisateurDTO.java
│   │   │   ├── model/                                 # Classes d'entités
│   │   │   │   ├── Formation.java
│   │   │   │   ├── Utilisateur.java
│   │   │   │   ├── Formateur.java
│   │   │   │   ├── Participant.java
│   │   │   │   ├── Intervenant.java
│   │   │   │   ├── Domaine.java
│   │   │   │   ├── Role.java
│   │   │   │   ├── Profil.java
│   │   │   │   ├── Etat.java
│   │   │   │   ├── Type.java
│   │   │   │   ├── Structure.java
│   │   │   │   ├── Employeur.java
│   │   │   │   └── Type.java
│   │   │   ├── repository/                            # Couche d'accès aux données
│   │   │   │   ├── FormationRepository.java
│   │   │   │   ├── UtilisateurRepository.java
│   │   │   │   ├── FormateurRepository.java
│   │   │   │   ├── ParticipantRepository.java
│   │   │   │   └── ...
│   │   │   └── security/                              # Configuration de sécurité
│   │   │       └── SecurityConfig.java
│   │   └── resources/
│   │       └── application.properties
│   └── test/
│       └── java/com/isi/GestionDesFormations/
│           ├── GestionDesFormationsApplicationTests.java
│           ├── controller/
│           └── security/
│               └── SecurityTest.java
├── docker-compose.yml                                 # Configuration Docker
├── pom.xml                                             # Configuration Maven
└── README.md                                           # Ce fichier
```

## Points d'accès de l'API

### Formations
- `GET /api/formations` - Obtenir toutes les formations (nécessite le rôle USER)
- `POST /api/formations` - Créer une nouvelle formation (nécessite le rôle ADMIN)
- `GET /api/formations/{id}` - Obtenir la formation par ID
- `PUT /api/formations/{id}` - Mettre à jour une formation
- `DELETE /api/formations/{id}` - Supprimer une formation

### Utilisateurs
- `GET /api/utilisateurs` - Obtenir tous les utilisateurs
- `POST /api/utilisateurs` - Créer un nouvel utilisateur
- `GET /api/utilisateurs/{id}` - Obtenir l'utilisateur par ID
- `PUT /api/utilisateurs/{id}` - Mettre à jour l'utilisateur
- `DELETE /api/utilisateurs/{id}` - Supprimer l'utilisateur

### Admin
- `GET /api/admin` - Tableau de bord administrateur (nécessite le rôle ADMIN)

*Remarque : Ajoutez les points d'accès spécifiques au fur et à mesure de leur implémentation dans vos contrôleurs.*

## Schéma de la base de données

### Entités principales

- **Formation** : Programmes de formation avec titre, année, durée, budget et statut
- **Utilisateur** : Utilisateurs du système avec intégration Keycloak
- **Formateur** : Formateurs/instructeurs
- **Participant** : Participants aux formations
- **Intervenant** : Intervenants/conférenciers
- **Domaine** : Domaines/catégories de formation
- **Rôle** : Rôles utilisateur (USER, ADMIN, etc.)
- **Profil** : Profils utilisateur
- **Employeur** : Employeurs
- **Structure** : Structures organisationnelles
- **Type** : Types de classification
- **Etat** : Énumérations d'état/statut

## Sécurité

### Authentification et autorisation

- **OAuth2/JWT** : Sécurisé via Keycloak
- **Contrôle d'accès basé sur les rôles (RBAC)** : Différents niveaux d'accès pour USER et ADMIN
- **Validation des tokens** : Tous les points d'accès nécessitent des jetons JWT valides de Keycloak

### Fonctionnalités de sécurité

- Spring Security intégré avec OAuth2 Resource Server
- Validation des tokens JWT du distributeur Keycloak
- Protection des points d'accès en fonction des rôles utilisateur
- Validation des entrées avec Jakarta Bean Validation

### Test de sécurité

Exécutez les tests de sécurité avec :
```bash
mvn test -Dtest=SecurityTest
```

## Tests

### Exécuter tous les tests
```bash
mvn test
```

### Exécuter une classe de test spécifique
```bash
mvn test -Dtest=SecurityTest
```

### Couverture de test
Les tests se trouvent dans `src/test/java` et couvrent :
- Configuration de sécurité et accès basé sur les rôles
- Points d'accès des contrôleurs
- Logique de la couche de service

## Technologies

### Framework principal
- **Spring Boot 4.0.5** - Framework d'application rapide et conteneurisé
- **Spring Data JPA** - Accès aux données et ORM
- **Spring Security** - Authentification et autorisation
- **Spring OAuth2 Resource Server** - Validation des tokens OAuth2

### Base de données
- **PostgreSQL 16** - Base de données relationnelle
- **Hibernate** - Framework ORM

### Authentification
- **Keycloak 24.0** - Gestion de l'identité et des accès
- **JWT** - Jetons d'authentification sans état

### Outils et bibliothèques
- **Lombok** - Réduire le code passe-partout
- **Jakarta Bean Validation** - Validation des entrées
- **Mockito** - Tests unitaires
- **MockMvc** - Tests d'API REST
- **Maven** - Gestion de la construction et des dépendances

### Version Java
- **Java 25** - Dernières fonctionnalités Java

## Développement

### Construction du projet

```bash
# Nettoyer et construire
mvn clean install

# Construire sans exécuter les tests
mvn clean install -DskipTests
```

### Exécution en mode développement

```bash
# Avec rechargement à chaud (nécessite spring-boot-devtools)
mvn spring-boot:run

# Ou utiliser la configuration d'exécution IDE
```

### Qualité du code

- Suivez le style de code existant et les conventions
- Utilisez les annotations Lombok pour réduire le code passe-partout
- Écrivez des tests unitaires pour les nouvelles fonctionnalités
- Assurez-vous que tous les tests réussissent avant de valider

### Ajouter une nouvelle entité

1. Créez la classe d'entité dans `model/` avec les annotations JPA appropriées
2. Créez un référentiel dans `repository/` en étendant `JpaRepository`
3. Créez un DTO dans `DTO/` si nécessaire pour les requêtes/réponses API
4. Créez un contrôleur dans `controller/` avec les points d'accès REST
5. Ajoutez des tests complets dans `src/test/`

## Dépannage

### Erreur de connexion à la base de données
- Assurez-vous que PostgreSQL est en cours d'exécution
- Vérifiez les identifiants de connexion dans `application.properties`
- Vérifiez que la base de données `gestion_formation` existe

### Erreur de connexion à Keycloak
- Assurez-vous que Keycloak s'exécute sur le port 8081
- Vérifiez la configuration du domaine et du client Keycloak
- Vérifiez l'URI du distributeur dans `application.properties`

### Port déjà en cours d'utilisation
```bash
# Terminer le processus utilisant le port 8080 (Windows)
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# Ou modifier le port dans application.properties
server.port=8082
```

---

**Dernière mise à jour** : Avril 2026
**Version** : 0.0.1-SNAPSHOT


