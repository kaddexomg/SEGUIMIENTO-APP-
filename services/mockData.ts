
import { Client, PortabilityStatus } from '../types';

// Fix: Remove properties not present in Client interface (saleDate, riskScore, vender, commission, priority)
// and add required properties (promotion, window) to satisfy the Client type definition.
export const MOCK_CLIENTS: Client[] = [
  {
    id: '1',
    name: 'Juan Pérez',
    phone: '+525512345678',
    promotion: '$100',
    window: '48h',
    amount: 150,
    equipment: 'iPhone 15 Pro',
    branch: 'Sucursal Centro',
    deadline: '2024-05-15',
    status: PortabilityStatus.AT_RISK,
    lastContact: '2024-05-12T10:00:00Z'
  },
  {
    id: '2',
    name: 'María Gómez',
    phone: '+525587654321',
    promotion: '$50',
    window: '24h',
    amount: 200,
    equipment: 'Samsung S24 Ultra',
    branch: 'Sucursal Norte',
    deadline: '2024-05-16',
    status: PortabilityStatus.CONFIRMED,
    lastContact: '2024-05-13T14:30:00Z'
  },
  {
    id: '3',
    name: 'Carlos Ruiz',
    phone: '+525544332211',
    promotion: '$100',
    window: '72h',
    amount: 80,
    equipment: 'Motorola G84',
    branch: 'Sucursal Sur',
    deadline: '2024-05-17',
    status: PortabilityStatus.PENDING
  },
  {
    id: '4',
    name: 'Lucía Fernández',
    phone: '+525599887766',
    promotion: '$50',
    window: '48h',
    amount: 250,
    equipment: 'Google Pixel 8',
    branch: 'Sucursal Este',
    deadline: '2024-05-18',
    status: PortabilityStatus.PENDING
  }
];
