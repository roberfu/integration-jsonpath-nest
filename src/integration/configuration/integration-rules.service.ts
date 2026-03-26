import { Injectable, OnModuleInit } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import * as yaml from 'js-yaml';
import { IntegrationConfig } from './integration-config.model';

@Injectable()
export class IntegrationRulesService implements OnModuleInit {
  private configs: IntegrationConfig[] = [];

  onModuleInit() {
    const dir = path.resolve(process.cwd(), 'integrations');
    this.configs = fs
      .readdirSync(dir)
      .filter((f) => f.endsWith('.yaml') || f.endsWith('.yml'))
      .flatMap((f) => {
        const content = fs.readFileSync(path.join(dir, f), 'utf8');
        return yaml.loadAll(content) as IntegrationConfig[];
      })
      .filter(Boolean);
  }

  getAll(): IntegrationConfig[] {
    return this.configs;
  }
}
