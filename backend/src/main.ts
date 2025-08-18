import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';
import helmet from 'helmet';
import { ValidationPipe } from '@nestjs/common';
import { setupSwagger } from './config/swagger.config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  
  app.setGlobalPrefix('api');
  app.use(helmet());
  app.enableCors({ origin: [configService.get('frontend.origin')] });
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true, forbidNonWhitelisted: true }));
  // ThrottlerGuard is configured globally via ThrottlerModule in AppModule

  // Setup Swagger documentation
  setupSwagger(app);

  await app.listen(configService.get('port') || 3000);
}
bootstrap();
