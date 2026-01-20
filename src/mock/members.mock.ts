export interface Member {
  id: string;
  registerNumber: string;
  name: string;
  phone: string;
  status: 'Active' | 'Expired';
  expiryDate: string;
}

export const MEMBERS_MOCK: Member[] = [
  {
    id: '1',
    registerNumber: 'REG001',
    name: 'John Doe',
    phone: '123-456-7890',
    status: 'Active',
    expiryDate: '2024-12-31',
  },
  {
    id: '2',
    registerNumber: 'REG002',
    name: 'Jane Smith',
    phone: '987-654-3210',
    status: 'Expired',
    expiryDate: '2023-11-15',
  },
  {
    id: '3',
    registerNumber: 'REG003',
    name: 'Alice Johnson',
    phone: '555-123-4567',
    status: 'Active',
    expiryDate: '2024-06-20',
  },
  {
    id: '4',
    registerNumber: 'REG004',
    name: 'Bob Brown',
    phone: '444-555-6666',
    status: 'Active',
    expiryDate: '2025-01-01',
  },
  {
    id: '5',
    registerNumber: 'REG005',
    name: 'Charlie Davis',
    phone: '777-888-9999',
    status: 'Expired',
    expiryDate: '2023-12-01',
  }
];
