import { Module } from '@nestjs/common'; 
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm'; 
import { ConfigModule, ConfigService } from '@nestjs/config'; 
import { databaseConfig } from './configs/database.config'; 
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';

@Module({ 
  imports: [ ConfigModule.forRoot({ load: [databaseConfig], }), 
  TypeOrmModule.forRootAsync({ 
    imports: [ConfigModule], 
    inject:[ConfigService], 
    useFactory: (configService: ConfigService) => configService.get('database') as TypeOrmModuleOptions, }), AuthModule, UserModule, ], 
  controllers: [], 
  providers: [], 
}) 

export class AppModule {}
