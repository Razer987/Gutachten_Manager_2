import { Injectable, LoggerService } from '@nestjs/common';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { createLogger, format, transports, Logger } from 'winston';
import 'winston-daily-rotate-file';

import { appConfig } from '../config/app.config';

type Meta = Record<string, unknown>;

@Injectable()
export class AppLogger implements LoggerService {
  private readonly logger: Logger;

  constructor() {
    const config = appConfig();
    mkdirSync(config.logDir, { recursive: true });

    const fileTransport = new transports.DailyRotateFile({
      dirname: config.logDir,
      filename: 'application-%DATE%.log',
      datePattern: 'YYYY-MM-DD',
      maxFiles: '30d',
      level: config.logLevel,
      zippedArchive: true,
    });

    this.logger = createLogger({
      level: config.logLevel,
      format: format.combine(
        format.timestamp(),
        format.errors({ stack: true }),
        format.json(),
      ),
      transports: [
        new transports.Console({
          format: format.combine(
            format.colorize(),
            format.timestamp(),
            format.printf(
              ({ level, message, timestamp, context, ...meta }) =>
                `${timestamp} [${level}]${context ? ` [${context}]` : ''} ${message} ${Object.keys(meta).length > 0 ? JSON.stringify(meta) : ''}`,
            ),
          ),
        }),
        fileTransport,
      ],
    });
  }

  log(message: string, context?: string, meta?: Meta): void {
    this.logger.info(message, { context, ...meta });
  }

  error(message: string, trace?: string, context?: string, meta?: Meta): void {
    this.logger.error(message, { context, trace, ...meta });
  }

  warn(message: string, context?: string, meta?: Meta): void {
    this.logger.warn(message, { context, ...meta });
  }

  debug(message: string, context?: string, meta?: Meta): void {
    this.logger.debug(message, { context, ...meta });
  }

  verbose(message: string, context?: string, meta?: Meta): void {
    this.logger.verbose(message, { context, ...meta });
  }
}
