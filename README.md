# Activité Pratique Angular 19 — Gestion de Produits

- **Réalisé par :** Haress El Mostafa Amine
- **Encadrant :** Pr. Mohamed YOUSSFI

Projet réalisé d'après la vidéo du Pr. Mohamed YOUSSFI « Bases de Angular 19 - Demo et Concepts de base » et le sujet PDF.

| Dossier | Rôle | Port |
|---|---|---|
| `mundia-app/` | Frontend Angular 19 Standalone + Bootstrap 5 + Bootstrap Icons | 4200 |
| `inventory-backend/` | API REST Spring Boot 3 + Spring Data JPA + H2 + Swagger (`@CrossOrigin("*")`) | 8083 |

## 1. Lancer le backend

Prérequis : Java 17+ et Maven (ou ouvrir le dossier dans IntelliJ et lancer `InventoryBackendApplication`).

```bash
cd inventory-backend
mvn spring-boot:run
```

- Liste des produits : http://localhost:8083/products
- Un produit : http://localhost:8083/products/1
- Swagger (tester le DELETE comme dans la vidéo) : http://localhost:8083/swagger-ui/index.html
- Console H2 : http://localhost:8083/h2-console (URL JDBC `jdbc:h2:mem:products-db`)
- Tests : `mvn test`

> Sans Java : `cd mundia-app && npm run api:mock` démarre un faux backend (json-server) sur le port 8083 à partir de `db.json`.

## 2. Lancer le frontend

Prérequis : Node.js 20 ou 22.

```bash
cd mundia-app
npm install
npm start       # ou : ng serve
```

Ouvrir http://localhost:4200. Tests unitaires : `npm test`.

## 3. Correspondance avec la vidéo

| Moment de la vidéo | Contenu | Où dans le projet |
|---|---|---|
| 7:00 – 9:00 | Node, npm, Angular CLI, `ng new` | `package.json`, `angular.json` |
| 9:00 – 12:00 | Standalone (sans NgModule) | `main.ts` : `bootstrapApplication(AppComponent, appConfig)` |
| 21:00 – 33:00 | Structure : `index.html` → `main.ts` → `app.component` | `src/index.html`, `src/main.ts`, `src/app/app.component.*` |
| 47:00 – 49:00 | `app.config.ts`, `provideRouter`, `provideHttpClient` | `src/app/app.config.ts` |
| 49:00 – 52:00 | `ng g c home`, `ng g c products` | `src/app/home/`, `src/app/products/` |
| 52:00 – 53:00 | Bootstrap via `styles.css` (`@import`) | `src/styles.css` |
| 53:00 – 1:00:40 | Routes, `routerLink`, `<router-outlet>` | `app.routes.ts`, `app.component.html` |
| 1:07:00 – 1:12:00 | `@for ... track`, `@if` / `@else` (nouvelle syntaxe, vs `*ngFor`/`*ngIf`) | `products.component.html` |
| 1:12:00 – 1:19:00 | `OnInit`, `ngOnInit`, constructeur, variable non initialisée | `products.component.ts` |
| 1:19:35 – 1:23:00 | Bootstrap Icons, icône selon `selected`, bouton supprimer | `products.component.html` |
| 1:26:00 – 1:27:50 | `confirm(...)` avant suppression | `handleDelete()` |
| 1:34:00 – 1:43:00 | Service, `@Injectable({providedIn:'root'})`, injection par constructeur | `services/product.service.ts` |
| 1:43:00 – 1:55:00 | Backend Spring (H2, port 8083, Swagger), `HttpClient`, Observable | `inventory-backend/`, `product.service.ts` |
| 1:56:00 – 1:59:00 | `subscribe({ next, error })`, `getAllProducts()` réutilisée après suppression | `products.component.ts` |
| 1:59:00 – 2:08:00 | Erreur CORS, requête `OPTIONS` preflight, `@CrossOrigin("*")` | `ProductRestController.java` |

### Écarts avec la vidéo

- Le modèle `Product` est typé (`product.model.ts`), alors que la vidéo utilise `any` au début. Le professeur annonce lui-même ce passage au typage.
- Le backend a en plus `POST`, `PUT` et `PATCH` (pour les exercices). La vidéo n'utilise que `GET` et `DELETE`.
- Les produits initiaux sont ceux de la vidéo : Computer, Printer, Smartphone (champs `name`, `price`, `quantity`, `selected`).

## 4. Exercices d'approfondissement (PDF)

1. **Formulaire d'ajout** — `new-product/` (Reactive Forms + validation) → `POST /products`. Route `/new-product`.
2. **Toggle selection** — clic sur le badge Statut → `PATCH /products/{id}` avec `{ "selected": ... }`.
3. **Filtre dynamique** — barre de recherche `[(ngModel)]="keyword"` + getter `filteredProducts`, avec bloc `@empty`.

## 5. Captures d'écran

Ces captures montrent l'application Angular reliée au backend Spring Boot.

**Page d'accueil**

![Accueil](screenshots/01-accueil.png)

**Liste des produits**

![Liste](screenshots/02-liste-produits.png)

**Exercice 1 : validation du formulaire, puis produit « Clavier » ajouté**

![Validation](screenshots/05-formulaire-validation.png)
![Ajout](screenshots/06-ajout-produit.png)

**Exercice 2 : « Printer » passe à « Sélectionné » après un clic sur le badge**

![Statut](screenshots/03-changement-statut.png)

**Exercice 3 : recherche « smart »**

![Filtre](screenshots/04-filtre.png)

**Suppression de « Computer » après confirmation**

![Suppression](screenshots/07-suppression.png)

**Message affiché si le backend est arrêté**

![Erreur](screenshots/08-backend-arrete.png)

**API Spring Boot dans Swagger**

![Swagger](screenshots/09-swagger.png)

## 6. Tests

| Partie | Commande | Tests | Résultat |
|---|---|---|---|
| Angular (`mundia-app`) | `npm test` | 22 | `Executed 22 of 22 SUCCESS` |
| Spring Boot (`inventory-backend`) | `mvn test` | 4 | `Tests run: 4, Failures: 0, Errors: 0` |

## 7. CORS en bref

Le navigateur considère `localhost:4200` et `localhost:8083` comme deux origines différentes. Avant un `DELETE`, `PATCH` ou `POST` JSON, il envoie une requête *preflight* `OPTIONS`. Sans en-tête `Access-Control-Allow-Origin` renvoyé par le serveur, la requête est bloquée. `@CrossOrigin("*")` sur le contrôleur demande à Spring d'ajouter ces en-têtes.
