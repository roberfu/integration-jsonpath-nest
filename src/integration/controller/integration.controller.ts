import { Controller, All, Req, Body, Query } from '@nestjs/common';
import type { Request } from 'express';
import { DispatcherService } from '../services/dispatcher.service';

@Controller('integrations')
export class IntegrationController {
  constructor(private readonly dispatcher: DispatcherService) {}

  @All()
  receive(
    @Req() req: Request,
    @Body() body: Record<string, any>,
    @Query('type') type?: string,
  ) {
    return this.dispatcher.dispatch(req.method, body, type);
  }
}
