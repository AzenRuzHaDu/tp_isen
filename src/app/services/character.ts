import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CharacterService {

}

/*
# Exercice : Service d'hydratation des données

## Objectif
Créer un service qui sert d'interface entre les données (JSON) et les composants.
Le composant ne doit plus importer directement le fichier JSON.

## Commande utilisée
ng generate service services/character --skip-tests

## Composants concernés
- card-grid.ts : importe actuellement characters.json directement
- card.ts : reçoit un Character en @Input (pas de modification nécessaire)

## Où utiliser le service ?
Dans CardGrid (card-grid.ts) : remplacer l'import du JSON par l'injection du service.

## Étapes

### Étape 1 : Déplacer l'import du JSON dans le service
- Supprimer l'import de characters.json dans card-grid.ts
- Ajouter l'import de characters.json dans ce service

### Étape 2 : Créer une propriété privée pour stocker les données
- Créer une propriété privée qui contient le tableau de characters
- Typer cette propriété avec Character[]

### Étape 3 : Créer une méthode getAll()
- Cette méthode retourne tous les characters
- Elle doit retourner un tableau typé Character[]

### Étape 4 : Injecter le service dans CardGrid
- Utiliser inject() pour injecter le service

### Étape 5 : Charger les données dans ngOnInit
- Implémenter l'interface OnInit
- Créer la méthode ngOnInit()
- Appeler la méthode getAll() du service dans ngOnInit()
- Assigner le résultat à la propriété characters

Pourquoi ngOnInit ?
- Le constructeur sert uniquement à l'injection de dépendances
- ngOnInit est le bon endroit pour la logique d'initialisation
- Prépare au passage vers les appels HTTP (Observable)

### Étape 6 : Vérifier que l'application fonctionne
- Les cartes doivent s'afficher comme avant
- Le composant CardGrid ne doit plus importer le JSON directement
*/
