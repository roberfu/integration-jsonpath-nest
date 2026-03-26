import { Injectable, BadRequestException } from '@nestjs/common';
// eslint-disable-next-line @typescript-eslint/no-require-imports
const jsonpath = require('jsonpath') as typeof import('jsonpath');
import { IntegrationRulesService } from '../configuration/integration-rules.service';
import { ActionRegistryService } from './action-registry.service';
import { MapperService } from './mapper.service';

@Injectable()
export class DispatcherService {
  constructor(
    private readonly rulesService: IntegrationRulesService,
    private readonly actionRegistry: ActionRegistryService,
    private readonly mapperService: MapperService,
  ) {}

  async dispatch(
    verb: string,
    payload: Record<string, any>,
    type?: string,
  ): Promise<any> {
    const config = this.rulesService.getAll().find((cfg) => {
      if (cfg.verb.toUpperCase() !== verb.toUpperCase()) return false;
      if (cfg.type && cfg.type !== type) return false;
      return (cfg.match ?? []).every(
        (rule) => jsonpath.query(payload, rule).length > 0,
      );
    });

    if (!config) throw new BadRequestException('Payload o verbo no reconocido');

    const mapped = this.mapperService.apply(
      payload,
      config.mapping ?? {},
      config.fields ?? {},
    );
    const handler = this.actionRegistry.resolve(config.action);
    return handler(mapped);
  }
}
