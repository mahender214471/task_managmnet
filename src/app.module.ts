import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { JwtModule } from '@nestjs/jwt';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { TaskModule } from './task/task.module';


@Module({
  imports: [
    MongooseModule.forRoot(process.env.MONGODB_URI ?? 'mongodb+srv://dev:8PngXPpODFbvLX5X@cluster0.heypank.mongodb.net/task_manager'),
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET || 'my-secret-key',
      signOptions: {
        expiresIn: '7d',
      },
    }),
    AuthModule,
    TaskModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
