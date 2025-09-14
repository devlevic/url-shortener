import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import * as KeyGeneratorSchemas from '../modules/shortener/typeorm/typeorm-entities';
import * as AccountSchemas from '@account/typeorm/typeorm-entities';

export class TypeormConfigFactory {
  static forRootAsync() {
    return TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => {
        return {
          type: 'postgres',
          host: configService.get('DB_HOST'),
          port: Number(configService.get('DB_PORT')),
          username: configService.get('DB_USERNAME'),
          password: configService.get('DB_PASSWORD'),
          database: configService.get('DB_NAME'),
          entities: {
            ...KeyGeneratorSchemas,
            ...AccountSchemas,
          },
          synchronize: configService.get('NODE_ENV') === 'development',
        };
      },
      inject: [ConfigService],
    });
  }
}
