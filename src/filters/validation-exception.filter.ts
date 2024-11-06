import { ExceptionFilter, Catch, ArgumentsHost, BadRequestException } from '@nestjs/common';
import { Response } from 'express';

@Catch(BadRequestException)
export class ValidationExceptionFilter implements ExceptionFilter {
  catch(exception: BadRequestException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const status = exception.getStatus();

    const exceptionResponse = exception.getResponse();
    const validationErrors = exceptionResponse['message'];

    // Check if validationErrors exist and format them
    const formattedErrors = validationErrors.map((error) => ({
      field: error.property,
      // Only process constraints if they exist
      issues: error.constraints ? Object.values(error.constraints) : ['Unknown validation error'],
    }));

    response.status(status).json({
      statusCode: status,
      message: 'Validation failed',
      errors: formattedErrors,
    });
  }
}
