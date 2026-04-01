# Documentation sur les APIs

---

## 1. Qu'est-ce qu'une API ?

Une **API** (Application Programming Interface) est une **interface de programmation** qui permet à deux applications de communiquer entre elles.

Elle définit un ensemble de **règles et de protocoles** qui permettent à un logiciel d'exposer ses fonctionnalités à d'autres logiciels, sans que ces derniers aient besoin de connaître les détails internes de son implémentation.

> **Analogie** : Une API est comme un serveur dans un restaurant. Vous (le client) passez une commande (requête), le serveur la transmet à la cuisine (le serveur/backend), et vous ramène le plat (la réponse). Vous n'avez pas besoin de savoir comment le plat est préparé.

**Exemple concret dans ce projet :**
```
Angular (Frontend) ──── HTTP Request ────► json-server (API)
                   ◄─── JSON Response ────
```

---

## 2. Intérêt des APIs

### a. Séparation des responsabilités
- Le **frontend** (Angular) gère l'affichage
- Le **backend** (API) gère les données et la logique métier
- Chaque partie peut évoluer indépendamment

### b. Réutilisabilité
Une même API peut être consommée par :
- Une application web (Angular, React, Vue)
- Une application mobile (iOS, Android)
- D'autres services backend

### c. Interopérabilité
Les APIs permettent à des technologies différentes de communiquer :
```
Application Angular  ──►
Application React    ──►  API REST  ──► Base de données
Application Mobile   ──►
```

### d. Sécurité
- Les données sensibles restent côté serveur
- L'accès est contrôlé via des tokens (JWT, OAuth)
- Le frontend ne touche jamais directement la base de données

### e. Scalabilité
- Le backend peut être mis à l'échelle indépendamment
- Plusieurs instances de l'API peuvent tourner en parallèle

### f. Maintenabilité
- Code plus organisé et modulaire
- Modifications backend sans impact sur le frontend (si le contrat API est respecté)

---

## 3. Types d'APIs

### a. API REST (Representational State Transfer)
- La plus utilisée sur le web
- Basée sur le protocole **HTTP**
- Échange de données en **JSON** ou XML
- **Sans état** (stateless)

```
GET    /patients        → Liste des patients
GET    /patients/1      → Un patient
POST   /patients        → Créer un patient
PUT    /patients/1      → Modifier un patient
DELETE /patients/1      → Supprimer un patient
```

### b. API SOAP (Simple Object Access Protocol)
- Protocole plus ancien et plus strict
- Utilise **XML** exclusivement
- Très utilisé dans les systèmes bancaires et d'entreprise
- Plus verbeux que REST

```xml
<soap:Envelope>
  <soap:Body>
    <GetPatient>
      <PatientId>1</PatientId>
    </GetPatient>
  </soap:Body>
</soap:Envelope>
```

### c. API GraphQL
- Développé par Facebook (2015)
- Le client demande **exactement** les données dont il a besoin
- Un seul endpoint (`/graphql`)
- Évite le sur-fetching et le sous-fetching

```graphql
query {
  patient(id: 1) {
    nom
    prenom
    email
  }
}
```

### d. API WebSocket
- Communication **bidirectionnelle** en temps réel
- Le serveur peut envoyer des données sans que le client les demande
- Utilisé pour : chat, notifications, tableaux de bord en temps réel

```
Client ◄──────────────► Serveur
       connexion ouverte
       (temps réel)
```

### e. API gRPC
- Développé par Google
- Utilise **Protocol Buffers** (binaire, plus rapide que JSON)
- Très performant pour la communication entre microservices

---

## 4. API REST

### Définition
REST est un **style d'architecture** (pas un protocole) défini par Roy Fielding en 2000. Une API qui respecte les principes REST est appelée **RESTful**.

### Principes fondamentaux

#### a. Architecture Client-Serveur
```
[Client Angular] ──── HTTP ────► [Serveur API]
```
Séparation claire entre l'interface utilisateur et le stockage des données.

#### b. Stateless (Sans état)
Chaque requête contient **toutes les informations nécessaires** pour être traitée. Le serveur ne conserve aucun état de session.

```
// Chaque requête est indépendante
GET /patients  Authorization: Bearer <token>
GET /demandes  Authorization: Bearer <token>
```

#### c. Cacheable
Les réponses peuvent être mises en cache pour améliorer les performances.

#### d. Interface uniforme
Utilisation des **méthodes HTTP standard** :

| Méthode | Action          | Exemple                    |
|---------|-----------------|----------------------------|
| GET     | Lire            | `GET /patients`            |
| POST    | Créer           | `POST /patients`           |
| PUT     | Modifier (tout) | `PUT /patients/1`          |
| PATCH   | Modifier (partiel) | `PATCH /patients/1`     |
| DELETE  | Supprimer       | `DELETE /patients/1`       |

#### e. Codes de statut HTTP

| Code | Signification           |
|------|-------------------------|
| 200  | OK (succès)             |
| 201  | Created (créé)          |
| 204  | No Content (supprimé)   |
| 400  | Bad Request             |
| 401  | Unauthorized            |
| 403  | Forbidden               |
| 404  | Not Found               |
| 500  | Internal Server Error   |

### Exemple dans ce projet (json-server)

```typescript
// GET - Récupérer tous les rendez-vous
this.http.get<RendezVous[]>('http://localhost:3000/rendezVous')

// GET - Récupérer un rendez-vous par ID
this.http.get<RendezVous>('http://localhost:3000/rendezVous/1')

// POST - Créer un patient
this.http.post<Patient>('http://localhost:3000/patients', patientData)

// DELETE - Supprimer une demande
this.http.delete('http://localhost:3000/demandes/1')
```

---

## 5. Règles d'implémentation d'une API REST

### Règle 1 : Nommer les ressources avec des noms (pas des verbes)

```
✅ Correct          ❌ Incorrect
/patients           /getPatients
/demandes           /createDemande
/rendezVous         /deleteRendezVous
```

### Règle 2 : Utiliser le pluriel pour les collections

```
✅ Correct          ❌ Incorrect
/patients           /patient
/demandes           /demande
/rendezVous         /rendezVou
```

### Règle 3 : Hiérarchiser les ressources liées

```
GET /patients/1/demandes        → Demandes du patient 1
GET /patients/1/rendezVous      → RV du patient 1
GET /patients/1/dossier-medical → Dossier du patient 1
```

### Règle 4 : Utiliser les bons codes HTTP

```typescript
// Création → 201 Created
POST /patients → 201 { id: 2, nom: "Ndiaye", ... }

// Lecture → 200 OK
GET /patients  → 200 [{ id: 1, ... }, { id: 2, ... }]

// Suppression → 204 No Content
DELETE /patients/1 → 204

// Non trouvé → 404 Not Found
GET /patients/999  → 404 { message: "Patient non trouvé" }
```

### Règle 5 : Versionner l'API

```
/api/v1/patients
/api/v2/patients
```
Permet de faire évoluer l'API sans casser les clients existants.

### Règle 6 : Filtrage, tri et pagination via query params

```
GET /patients?nom=Diallo              → Filtre par nom
GET /demandes?statut=En attente       → Filtre par statut
GET /rendezVous?_page=1&_limit=5      → Pagination
GET /patients?_sort=nom&_order=asc    → Tri
```

### Règle 7 : Sécuriser avec des tokens

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Règle 8 : Retourner des messages d'erreur clairs

```json
// ✅ Bon message d'erreur
{
  "status": 400,
  "message": "Le champ email est invalide",
  "field": "email"
}

// ❌ Mauvais message d'erreur
{
  "error": "Bad Request"
}
```

### Règle 9 : Utiliser HTTPS en production

```
✅ https://api.medicare.com/patients
❌ http://api.medicare.com/patients
```

### Règle 10 : Documenter l'API (Swagger/OpenAPI)

```yaml
# Exemple OpenAPI
paths:
  /patients:
    get:
      summary: Liste tous les patients
      responses:
        '200':
          description: Succès
    post:
      summary: Créer un patient
      responses:
        '201':
          description: Patient créé
```

---

## Récapitulatif — Notre Fake API (json-server)

| Ressource        | Endpoint                          | Méthodes       |
|------------------|-----------------------------------|----------------|
| Patients         | `http://localhost:3000/patients`  | GET, POST      |
| Demandes RV      | `http://localhost:3000/demandes`  | GET, POST, DELETE |
| Rendez-vous      | `http://localhost:3000/rendezVous`| GET            |
| Dossiers médicaux| `http://localhost:3000/dossiersMedicaux` | GET    |

**Lancer la fake API :**
```bash
npm run api
# → json-server running at http://localhost:3000
```

**Lancer l'application Angular :**
```bash
npm start
# → Angular running at http://localhost:4200
```
