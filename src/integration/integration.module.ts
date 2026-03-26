import { Module } from '@nestjs/common';
import { IntegrationRulesService } from './configuration/integration-rules.service';
import { MapperService } from './services/mapper.service';
import { LeadService } from './services/lead.service';
import { BrandService } from './services/brand.service';
import { DealerService } from './services/dealer.service';
import { ActionRegistryService } from './services/action-registry.service';
import { DispatcherService } from './services/dispatcher.service';
import { IntegrationController } from './controller/integration.controller';

@Module({
  controllers: [IntegrationController],
  providers: [
    IntegrationRulesService,
    MapperService,
    LeadService,
    BrandService,
    DealerService,
    ActionRegistryService,
    DispatcherService,
  ],
})
export class IntegrationModule {}
