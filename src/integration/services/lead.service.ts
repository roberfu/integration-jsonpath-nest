import { Injectable } from '@nestjs/common';

@Injectable()
export class LeadService {
  create(data: Record<string, any>): Record<string, any> {
    console.log('[LeadService] creando lead:', data);
    return { ...data, createdAt: new Date().toISOString() };
  }
}
