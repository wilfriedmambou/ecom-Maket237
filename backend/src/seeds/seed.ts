// src/seeds/seed.ts
import 'dotenv/config';
import { AppDataSource } from '../data-source';
import { User } from '../users/user.entity';
import { Product } from '../products/product.entity';
import { Message } from '../chat/message.entity';
import { Role } from '../auth/role.enum';
import * as bcrypt from 'bcrypt';

async function main() {
  try {
    console.log('🚀 Démarrage des seeds...');
    console.log('🔧 Configuration DB:', {
      host: process.env.DB_HOST || 'localhost',
      port: process.env.DB_PORT || '5432',
      username: process.env.DB_USERNAME || 'postgres',
      password: process.env.DB_PASSWORD ? '[SET]' : '[DEFAULT]',
      database: process.env.DB_NAME || 'ecom_sass'
    });
    
    const ds = await AppDataSource.initialize();
    console.log('✅ Connexion à la base de données établie');
  
  const users = ds.getRepository(User);
  const products = ds.getRepository(Product);
  const messages = ds.getRepository(Message);

  console.log('👤 Création des utilisateurs...');
  const admin = await users.save(users.create({
    name: 'Admin', email: 'admin@ecom.local', passwordHash: await bcrypt.hash('admin123', 12), role: Role.ADMIN,
  }));
  console.log('✅ Admin créé:', admin.email);
  
  const user = await users.save(users.create({
    name: 'User', email: 'user@ecom.local', passwordHash: await bcrypt.hash('user12345', 12), role: Role.USER,
  }));
  console.log('✅ Utilisateur créé:', user.email);

  console.log('📦 Création des produits...');
  const items = Array.from({ length: 12 }).map((_, i) => products.create({
    name: `Produit ${i + 1}`,
    description: `Description du produit ${i + 1}`,
    quantity: Math.floor(Math.random() * 50),
    price: (Math.random() * 50 + 10).toFixed(2),
    ownerId: admin.id,
  }));
  await products.save(items);
  console.log('✅ 12 produits créés');

  console.log('💬 Création des messages...');
  await messages.save([
    messages.create({ content: 'Bienvenue dans general', room: 'general', senderId: admin.id }),
    messages.create({ content: 'Hello !', room: 'general', senderId: user.id }),
  ]);
  console.log('✅ 2 messages créés');

  await ds.destroy();
  console.log('Seed OK:', { admin: admin.email, user: user.email });
  } catch (error) {
    console.error('❌ Erreur lors de l\'exécution du seed:', error);
    process.exit(1);
  }
}
main();