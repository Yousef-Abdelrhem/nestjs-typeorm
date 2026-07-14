import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
    imports: [
        TypeOrmModule.forRootAsync({
            useFactory: (configService: ConfigService) => ({
                type: 'postgres',
                host: configService.getOrThrow('DB_HOST'),
                port: parseInt(configService.getOrThrow('DB_PORT')),
                database: configService.getOrThrow('POSTGRES_DB'),
                username: configService.getOrThrow('POSTGRES_USER'),
                password: configService.getOrThrow('POSTGRES_PASSWORD'),
                autoLoadEntities: true,
                synchronize: configService.getOrThrow('DB_SYNCHRONIZE') === 'true',
                logging: configService.get('DB_LOGGING') === 'true',
            }),
            inject: [ConfigService],
        }),
    ],
})
export class DatabaseModule {}
