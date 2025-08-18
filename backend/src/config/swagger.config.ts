import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { INestApplication } from '@nestjs/common';

export function setupSwagger(app: INestApplication) {
  const config = new DocumentBuilder()
    .setTitle('E-commerce SaaS API')
    .setDescription(`
      ## Description
      API complète pour une plateforme e-commerce SaaS avec authentification, gestion des produits, et chat en temps réel.
      
      ## Fonctionnalités
      - **Authentification** : Inscription, connexion et gestion des rôles utilisateur
      - **Produits** : CRUD complet avec pagination et recherche
      - **Chat** : Messages en temps réel par salle
      - **Sécurité** : JWT, throttling, et gestion des rôles
      
      ## Authentification
      La plupart des endpoints nécessitent un token JWT dans l'en-tête Authorization.
      Format : \`Bearer <token>\`
      
      ## Rôles
      - **USER** : Accès en lecture aux produits et chat
      - **ADMIN** : Accès complet à toutes les fonctionnalités
      
      ## Codes de statut
      - **200** : Succès
      - **201** : Créé avec succès
      - **400** : Erreur de validation
      - **401** : Non authentifié
      - **403** : Accès interdit
      - **404** : Ressource non trouvée
      - **429** : Trop de requêtes (throttling)
    `)
    .setVersion('1.0.0')
    .setContact('E-commerce Team', 'https://example.com', 'support@example.com')
    .setLicense('MIT', 'https://opensource.org/licenses/MIT')
    .addServer('http://localhost:3000', 'Serveur de développement')
    .addServer('https://api.example.com', 'Serveur de production')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'Authorization',
        description: 'Entrez votre token JWT ici',
        in: 'header',
      },
      'bearer',
    )
    .addTag('Authentication', 'Endpoints pour l\'authentification des utilisateurs')
    .addTag('Products', 'Gestion des produits (CRUD, recherche, pagination)')
    .addTag('Chat', 'Système de chat en temps réel')
    .addTag('Application', 'Informations générales sur l\'API')
    .build();

  const document = SwaggerModule.createDocument(app, config, {
    extraModels: [],
    deepScanRoutes: true,
  });

  SwaggerModule.setup('api/docs', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
      docExpansion: 'list',
      filter: true,
      showRequestDuration: true,
      tryItOutEnabled: true,
      requestInterceptor: (req: any) => {
        // Log des requêtes pour le débogage
        console.log('Swagger request:', req);
        return req;
      },
    },
    customCss: `
      .swagger-ui .topbar { display: none }
      .swagger-ui .info .title { color: #2c3e50; }
      .swagger-ui .scheme-container { background: #f8f9fa; }
    `,
    customSiteTitle: 'E-commerce API Documentation',
  });

  return document;
}
