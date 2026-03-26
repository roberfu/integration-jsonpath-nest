import { Injectable } from '@nestjs/common';
// eslint-disable-next-line @typescript-eslint/no-require-imports
const jsonpath = require('jsonpath') as typeof import('jsonpath');
import { FieldType } from '../configuration/integration-config.model';

@Injectable()
export class MapperService {
  apply(
    payload: Record<string, any>,
    mapping: Record<string, string>,
    fields: Record<string, FieldType>,
  ): Record<string, any> {
    return Object.fromEntries(
      Object.entries(mapping).map(([field, p]) => {
        if (!p) return [field, null];
        if (!String(p).startsWith('$'))
          return [field, this.cast(p, fields[field])];

        const raw = jsonpath.query(payload, p)[0] ?? null;
        return [field, raw !== null ? this.cast(raw, fields[field]) : null];
      }),
    );
  }

  private cast(value: any, type: FieldType): any {
    if (type === 'number') return Number(value);
    if (type === 'boolean') return value === true || value === 'true';
    return String(value);
  }
}
