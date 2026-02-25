import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // CORS ko update karein taaki Vercel aur Local dono chalein
  app.enableCors({
    origin: [
      'http://localhost:3000',  // for local development
      'https://navigation-frontend.vercel.app', // for Vercel link 
      /\.vercel\.app$/ // other all over
    ],
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
    transports: ['websocket', 'polling'] // allow both websocket and polling transports
  });

  const PORT = process.env.PORT || 3001;
  await app.listen(PORT);

  console.log(`Server running on port ${PORT}`);
}

bootstrap().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});