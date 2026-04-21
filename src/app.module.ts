import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { appConfig } from './common/config/app.config';
import { validateEnv } from './common/config/env.validation';
import { LoggingModule } from './common/logging/logging.module';
import { HealthModule } from './health/health.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate: validateEnv,
      load: [appConfig],
    }),
    LoggingModule,
    PrismaModule,
    HealthModule,
  ],
})
export class AppModule {}
