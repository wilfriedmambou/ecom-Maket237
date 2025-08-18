# Documentation Swagger - E-commerce SaaS API

## 🚀 Vue d'ensemble

Cette API utilise **Swagger/OpenAPI** pour fournir une documentation interactive et complète de tous les endpoints disponibles.

## 📍 Accès à la documentation

Une fois l'application démarrée, accédez à la documentation Swagger à l'adresse :

```
http://localhost:3000/api/docs
```

## 🔧 Configuration

### Fichiers de configuration

- **`src/config/swagger.config.ts`** : Configuration principale de Swagger
- **`src/main.ts`** : Initialisation de Swagger dans l'application

### Décorateurs utilisés

#### Contrôleurs
- `@ApiTags('Nom du groupe')` : Groupe les endpoints par catégorie
- `@ApiOperation({ summary: '...', description: '...' })` : Décrit l'opération
- `@ApiResponse({ status: 200, description: '...' })` : Documente les réponses

#### DTOs et Entités
- `@ApiProperty({ description: '...', example: '...', type: ... })` : Documente les propriétés

#### Paramètres et requêtes
- `@ApiQuery({ name: '...', required: true, description: '...' })` : Documente les paramètres de requête
- `@ApiParam({ name: '...', type: Number, description: '...' })` : Documente les paramètres de route
- `@ApiBody({ type: DtoClass, description: '...' })` : Documente le corps de la requête

#### Authentification
- `@ApiBearerAuth('bearer')` : Indique qu'un token JWT est requis

## 📚 Structure de la documentation

### Groupes d'endpoints

1. **Authentication** : Inscription, connexion, profil utilisateur
2. **Products** : CRUD des produits, recherche, pagination
3. **Chat** : Messages en temps réel
4. **Application** : Informations générales

### Exemples d'utilisation

#### Endpoint d'authentification
```typescript
@Post('login')
@ApiOperation({ summary: 'User login', description: 'Authenticate user and get JWT token' })
@ApiBody({ type: LoginDto, description: 'User login credentials' })
@ApiResponse({ status: 200, description: 'User successfully logged in' })
@ApiResponse({ status: 401, description: 'Unauthorized - invalid credentials' })
login(@Body() dto: LoginDto) {
  return this.auth.login(dto);
}
```

#### DTO avec validation
```typescript
export class CreateProductDto {
  @ApiProperty({ 
    description: 'Product name', 
    example: 'iPhone 15 Pro',
    type: String,
    minLength: 2
  })
  @IsString() 
  @MinLength(2) 
  name: string;
}
```

## 🛡️ Authentification

### Token JWT

La plupart des endpoints nécessitent un token JWT. Pour tester dans Swagger :

1. Cliquez sur le bouton **"Authorize"** (🔒) en haut de la page
2. Entrez votre token au format : `Bearer <votre_token_jwt>`
3. Cliquez sur **"Authorize"**

### Rôles utilisateur

- **USER** : Accès en lecture aux produits et chat
- **ADMIN** : Accès complet à toutes les fonctionnalités

## 🔍 Fonctionnalités Swagger

### Interface interactive
- **Try it out** : Testez les endpoints directement depuis l'interface
- **Responses** : Voir les exemples de réponses pour chaque endpoint
- **Schemas** : Documentation complète des modèles de données

### Options avancées
- **Filter** : Recherche dans les endpoints
- **Persist Authorization** : Conservation de l'authentification entre les requêtes
- **Request Duration** : Affichage du temps de réponse

## 📝 Bonnes pratiques

### 1. Documentation des endpoints
- Utilisez des descriptions claires et concises
- Documentez tous les codes de statut possibles
- Ajoutez des exemples pertinents

### 2. Validation des données
- Combinez `@ApiProperty` avec les décorateurs de validation
- Documentez les contraintes (minLength, maxLength, etc.)
- Utilisez des exemples réalistes

### 3. Gestion des erreurs
- Documentez tous les codes d'erreur possibles
- Expliquez les conditions d'erreur
- Fournissez des messages d'erreur utiles

## 🚨 Résolution des problèmes

### Erreur "UnknownElementException: ThrottlerGuard"
- Vérifiez que `ThrottlerModule` est importé dans `AppModule`
- Assurez-vous que `APP_GUARD` est configuré avec `ThrottlerGuard`

### Documentation manquante
- Vérifiez que tous les contrôleurs ont `@ApiTags`
- Assurez-vous que les DTOs ont `@ApiProperty`
- Vérifiez l'import de `@nestjs/swagger`

### Problèmes de compilation
- Exécutez `npm run build` pour vérifier les erreurs TypeScript
- Vérifiez que tous les imports sont corrects

## 🔄 Mise à jour de la documentation

Pour ajouter de nouveaux endpoints :

1. Ajoutez `@ApiTags` au contrôleur
2. Documentez chaque endpoint avec `@ApiOperation` et `@ApiResponse`
3. Documentez les DTOs avec `@ApiProperty`
4. Testez la documentation en redémarrant l'application

## 📖 Ressources supplémentaires

- [Documentation officielle NestJS Swagger](https://docs.nestjs.com/openapi/introduction)
- [Spécification OpenAPI](https://swagger.io/specification/)
- [Swagger UI](https://swagger.io/tools/swagger-ui/)

## 🤝 Contribution

Pour améliorer la documentation :

1. Suivez les conventions établies
2. Testez vos modifications
3. Mettez à jour ce README si nécessaire
4. Vérifiez que la compilation passe sans erreur
