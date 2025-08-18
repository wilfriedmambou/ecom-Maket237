import 'dotenv/config';
import { AppDataSource } from '../data-source';
import { User } from '../../users/user.entity';
import { Product } from '../../products/product.entity';
import { Message } from '../../chat/message.entity';
import { Role } from '../../auth/role.enum';
import * as bcrypt from 'bcrypt';

async function main() {
  const ds = await AppDataSource.initialize();
  const users = ds.getRepository(User);
  const products = ds.getRepository(Product);
  const messages = ds.getRepository(Message);

  const admin = await users.save(
    users.create({
      name: 'Admin',
      email: 'admin@ecom.local',
      passwordHash: await bcrypt.hash('admin123', 12),
      role: Role.ADMIN,
    }),
  );
  const user = await users.save(
    users.create({
      name: 'User',
      email: 'user@ecom.local',
      passwordHash: await bcrypt.hash('user12345', 12),
      role: Role.USER,
    }),
  );

  await products.save(
    Array.from({ length: 12 }).map((_, i) =>
      products.create({
        name: `Produit ${i + 1}`,
        description: `Description du produit ${i + 1}`,
        quantity: Math.floor(Math.random() * 50),
        price: (Math.random() * 50 + 10).toFixed(2),
        ownerId: admin.id,
      }),
    ),
  );

  await messages.save([
    messages.create({ content: 'Bienvenue dans general', room: 'general', senderId: admin.id }),
    messages.create({ content: 'Hello !', room: 'general', senderId: user.id }),
  ]);

  await ds.destroy();
  // eslint-disable-next-line no-console
  console.log('Seed OK');
}

main();

