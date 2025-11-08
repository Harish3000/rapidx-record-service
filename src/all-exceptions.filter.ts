import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';


@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  constructor(private readonly httpAdapterHost: HttpAdapterHost) {}

  catch(exception: unknown, host: ArgumentsHost): void {
    const contextType = host.getType() as string;

    this.logger.error(
      `Exception caught in context '${contextType}':`,
      exception,
      (exception as Error).stack,
    );
    

    if (contextType === 'http') {
      this.handleHttpException(exception, host);
    } else if (contextType === 'ws') {
      this.handleWsException(exception, host);
    } else if (contextType === 'graphql') {

      throw exception;
    }
  }

  private handleHttpException(exception: unknown, host: ArgumentsHost): void {
    const { httpAdapter } = this.httpAdapterHost;
    const ctx = host.switchToHttp();

    const httpStatus =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const responseBody = {
      statusCode: httpStatus,
      timestamp: new Date().toISOString(),
      path: httpAdapter.getRequestUrl(ctx.getRequest()),
      message: exception instanceof HttpException ? exception.message : 'Internal Server Error',
    };

    this.logger.error(`[HTTP] Responding with error: ${JSON.stringify(responseBody)}`);
    httpAdapter.reply(ctx.getResponse(), responseBody, httpStatus);
  }

  private handleWsException(exception: unknown, host: ArgumentsHost): void {
    const client = host.switchToWs().getClient();
    let errorPayload: object;


    if (exception && typeof (exception as any).getError === 'function') {
      errorPayload = (exception as any).getError();
    } else if (exception instanceof Error) {
      errorPayload = { message: exception.message };
    } else {
      errorPayload = { message: 'Internal WebSocket error' };
    }

    const finalPayload = {
      status: 'error',
      ...(typeof errorPayload === 'object' ? errorPayload : { message: errorPayload }),
    };

    this.logger.error(`[WS] Emitting exception to client: ${JSON.stringify(finalPayload)}`);
    
    client.emit('exception', finalPayload);
  }
}