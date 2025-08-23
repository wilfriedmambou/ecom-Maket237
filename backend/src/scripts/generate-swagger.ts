import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { setupSwagger } from '../config/swagger.config';
import { writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';

async function generate() {
  // eslint-disable-next-line no-console
  console.log('[swagger-gen] Starting generation...');
  const app = await NestFactory.create(AppModule, { logger: false });
  // eslint-disable-next-line no-console
  console.log('[swagger-gen] Nest application created');
  const document = setupSwagger(app);
  // eslint-disable-next-line no-console
  console.log('[swagger-gen] Swagger document built');

  const outDir = join(process.cwd(), 'docs');
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, 'openapi.json');
  writeFileSync(outFile, JSON.stringify(document, null, 2), { encoding: 'utf-8' });
  // eslint-disable-next-line no-console
  console.log(`[swagger-gen] Swagger spec written to ${outFile}`);

  await app.close();
  // eslint-disable-next-line no-console
  console.log('[swagger-gen] Done.');
}

generate().then(() => process.exit(0)).catch((err) => {
  // eslint-disable-next-line no-console
  console.error('[swagger-gen] Error:', err);
  process.exit(1);
});