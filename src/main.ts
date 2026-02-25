import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // CORS ko update karein taaki Vercel aur Local dono chalein
  app.enableCors({
    origin: [
      'http://localhost:3000',
      'https://navigation-frontend.vercel.app', // Apna Vercel link yahan add karein
      /\.vercel\.app$/ // Ye saare vercel preview links ko bhi allow kar dega
    ],
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
  });

  const PORT = process.env.PORT || 3001;
  await app.listen(PORT);

  console.log(`Server running on port ${PORT}`);
}

bootstrap().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});