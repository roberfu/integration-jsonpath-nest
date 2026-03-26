import { Injectable } from '@nestjs/common';
import { LeadService } from './lead.service';
import { BrandService } from './brand.service';
import { DealerService } from './dealer.service';

export type ActionHandler = (data: Record<string, any>) => any;

@Injectable()
export class ActionRegistryService {
  private readonly registry: Record<string, ActionHandler>;

  constructor(
    private readonly leadService: LeadService,
    private readonly brandService: BrandService,
    private readonly dealerService: DealerService,
  ) {
    this.registry = {
      'lead.create': (data) => this.leadService.create(data),
      'brand.findAll': () => this.brandService.findAll(),
      'dealer.findAll': () => this.dealerService.findAll(),
    };
  }

  resolve(action: string): ActionHandler {
    const handler = this.registry[action];
    if (!handler) throw new Error(`Acción '${action}' no registrada`);
    return handler;
  }
}
