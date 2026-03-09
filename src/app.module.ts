import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'node:path';
import { PokemonModule } from './pokemon/pokemon.module';
import { MongooseModule } from '@nestjs/mongoose';
import { SeedModule } from './seed/seed.module';
import { ConfigModule } from '@nestjs/config';
import { AppConfiguration } from './config/app.config';
import { AppConfigSchema } from './config/app.config.schema';

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [AppConfiguration],
      isGlobal: true,
      validate: (config) => AppConfigSchema.parse(config),
    }),
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'public'),
      renderPath: '/',
    }),
    MongooseModule.forRoot(process.env.MONGO_DB!, {
      dbName: 'nest-pokemon',
    }),
    PokemonModule,
    SeedModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
