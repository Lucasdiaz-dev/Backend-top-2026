import {
    CallHandler,
    ExecutionContext,
    Injectable,
    Logger,
    NestInterceptor,
  } from "@nestjs/common";
  import { Request, Response } from "express";
  import { Observable, tap } from "rxjs";
  
  @Injectable()
  export class LoggingInterceptor implements NestInterceptor {
    private readonly logger = new Logger("HTTP");
  
    intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
      const http = context.switchToHttp();
      const req = http.getRequest<Request & { requestId?: string; user?: { sub: string } }>();
      const res = http.getResponse<Response>();
      const started = Date.now();
  
      const { method, originalUrl } = req;
      const requestId = req.requestId ?? "-";
      const userId = req.user?.sub ?? "-";
  
      return next.handle().pipe(
        tap({
          next: () => {
            this.logger.log(
              `${method} ${originalUrl} ${res.statusCode} ${Date.now() - started}ms requestId=${requestId} user=${userId}`,
            );
          },
          error: () => {
            // el status lo setea el filter; acá igual logueás el intento
            this.logger.warn(
              `${method} ${originalUrl} ${res.statusCode || 500} ${Date.now() - started}ms requestId=${requestId} user=${userId}`,
            );
          },
        }),
      );
    }
  }