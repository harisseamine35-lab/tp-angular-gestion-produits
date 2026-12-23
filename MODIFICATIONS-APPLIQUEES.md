# Modifications appliquées au TP Angular – Gestion de Produits

## Backend Spring Boot

- Les trois produits de démonstration sont insérés uniquement lorsque la table est vide. Cela évite de dupliquer les données si la base est conservée entre deux démarrages.
- Les tests d'intégration sont transactionnels : chaque test annule ses changements à la fin.
- Le test de création/suppression récupère l'identifiant réellement renvoyé par l'API au lieu de supposer que le produit créé possède l'identifiant 2.
- Le test CORS et le test PATCH sont conservés.

## Frontend Angular

- Le service précise que DELETE renvoie `Observable<void>` et utilise `http.delete<void>()`.
- Les erreurs de suppression et de changement de statut sont affichées à l'utilisateur.
- Une erreur lors d'une action ne masque plus la liste des produits déjà chargée.
- Les badges de statut interactifs sont devenus des boutons accessibles au clavier.
- Une route de secours redirige les URL inconnues vers la page d'accueil.

## Configuration conservée

- Angular 19 Standalone, Bootstrap 5 et Bootstrap Icons.
- Backend Spring Boot sur `http://localhost:8083`.
- Frontend Angular sur `http://localhost:4200`.
- Base H2 en mémoire.

## Dernières corrections

- `products.component.spec.ts` : `of({})` remplacé par `of(undefined)`. `deleteProduct()` renvoie `Observable<void>`, donc l'ancienne valeur empêchait la compilation de tous les tests.
- `products.component.ts` : le message d'erreur disparaît après un changement de statut réussi.
- `application.properties` : la base H2 est conservée après une mise en veille du PC.

## Vérifications

- Frontend : compilation réussie, 22 tests sur 22 réussis.
- Backend : 4 tests sur 4 réussis.
- Application complète testée dans Chrome avec Spring Boot.
