import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { HttpAdapterHost } from "@nestjs/core";

type ErrorBody = {
  statusCode: number;
  message: string | string[];
  path: string;
  timestamp: string;
};

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  constructor(
    private readonly httpAdapterHost: HttpAdapterHost,
    private readonly config: ConfigService,
  ) {}

  catch(exception: unknown, host: ArgumentsHost): void {
    const { httpAdapter } = this.httpAdapterHost;
    const ctx = host.switchToHttp();
    const request = ctx.getRequest<unknown>();
    const path = httpAdapter.getRequestUrl(request);

    const isProduction =
      this.config.get<string>("NODE_ENV") === "production";

    let statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
    let message: string | string[] = "Internal server error";

    if (exception instanceof HttpException) {
      statusCode = exception.getStatus();
      message = this.extractMessage(exception);
    } else {
      this.logger.error(
        `Unhandled exception on ${path}`,
        exception instanceof Error ? exception.stack : String(exception),
      );

      if (!isProduction && exception instanceof Error) {
        message = exception.message || message;
      }
    }

    const body: ErrorBody = {
      statusCode,
      message,
      path,
      timestamp: new Date().toISOString(),
    };

    httpAdapter.reply(ctx.getResponse(), body, statusCode);
  }

  private extractMessage(exception: HttpException): string | string[] {
    const response = exception.getResponse();

    if (typeof response === "string") {
      return response;
    }

    if (typeof response === "object" && response !== null && "message" in response) {
      const raw = (response as { message: unknown }).message;
      if (typeof raw === "string" || Array.isArray(raw)) {
        return raw as string | string[];
      }
    }

    return exception.message;
  }
}
