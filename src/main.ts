import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    abortOnError: !(
      process.env.ABORT_ON_ERROR && process.env.ABORT_ON_ERROR != 'false'
    ),
  });
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
