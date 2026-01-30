import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import 'dotenv/config';

async function bootstrap() {
  console.log('DATABASE_URL:', process.env.DATABASE_URL);
  const app = await NestFactory.create(AppModule);
  app.enableShutdownHooks();

  app.enableCors({
    origin: process.env.CLIENT_URL ?? 'http://localhost:3000',
    credentials: true,
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeader: ['Content-Type', 'Authorization'],
  });
  await app.listen(process.env.PORT ?? 4000);
  console.log(`Server is listening on port ${process.env.PORT ?? 4000}`);
}
bootstrap();
