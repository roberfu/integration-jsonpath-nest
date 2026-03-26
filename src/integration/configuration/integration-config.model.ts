export type FieldType = 'string' | 'number' | 'boolean';

export class IntegrationConfig {
  integration: string;
  verb: string;
  type?: string;
  match: string[];
  action: string;
  fields: Record<string, FieldType>;
  mapping: Record<string, string>;
}
