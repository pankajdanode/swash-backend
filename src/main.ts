import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import mongoose from 'mongoose';
import { ValidationPipe } from '@nestjs/common';
import { ClassSerializerInterceptor } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
//import { ConfigModule } from '@nestjs/config';
//import { ValidationExceptionFilter } from './filters/validation-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  //app.setGlobalPrefix('api'); // This sets '/api' as the global route prefix

  // Check MongoDB connection status
  //const db = mongoose.connection;

  /* db.on('connected', () => {
    console.log('Connected to MongoDB');
  });

  db.on('error', (err) => {
    console.error('MongoDB connection error:', err);
  });

  db.on('disconnected', () => {
    console.log('Disconnected from MongoDB');
  }); */
  
  // Enable global validation
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }));
  
  // Enable global serialization
  app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));

  // Global validation exception filter
  //app.useGlobalFilters(new ValidationExceptionFilter());
  app.enableCors({
    origin: '*', // Allow all origins
  });
  /* app.enableCors({
    origin: process.env.APP_URL_FRONTEND,
    //origin: 'https://swashinfo.mydev.local', // Your frontend origin
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true, // If you need to allow cookies or authentication headers
    allowedHeaders: 'Content-Type, Authorization', // Ensure headers match your request
  });*/

  const port = process.env.APP_PORT || 3001;
  await app.listen(port);
  //await app.listen(process.env.APP_PORT);
  //await app.listen(4001, '0.0.0.0');
  //await app.listen(4001);
  //await app.listen(3001);
  //console.log('Swashinfotech API Server is running on port '+process.env.APP_PORT+': http://localhost:'+process.env.APP_PORT);
}
bootstrap();
