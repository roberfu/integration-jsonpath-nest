import { Injectable } from '@nestjs/common';

@Injectable()
export class BrandService {
  findAll(): Record<string, any>[] {
    return [{ name: 'Toyota' }, { name: 'Honda' }];
  }
}
