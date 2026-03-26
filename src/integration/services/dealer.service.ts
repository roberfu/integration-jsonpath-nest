import { Injectable } from '@nestjs/common';

@Injectable()
export class DealerService {
  findAll(): Record<string, any>[] {
    return [
      {
        name: 'Santiago Centro',
        address: "Av. Libertador Bernardo O'Higgins 1620",
        city: 'Santiago',
        phone: '+56 2 2345 6789',
      },
      {
        name: 'Las Condes',
        address: 'Av. Apoquindo 4501',
        city: 'Santiago',
        phone: '+56 2 2987 6543',
      },
      {
        name: 'Viña del Mar',
        address: 'Av. Libertad 1205',
        city: 'Viña del Mar',
        phone: '+56 32 234 5678',
      },
    ];
  }
}
