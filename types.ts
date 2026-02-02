
export type Role = 'ADMIN' | 'RESIDENT';

export interface User {
  id: string;
  name: string;
  role: Role;
  apartmentId?: string;
}

export interface Resident {
  id: string;
  firstName: string;
  lastName: string;
  apartmentNumber: string; // e.g., "B-12"
  phone: string;
  email?: string;
  block: string;
}

export interface RegistrationRequest extends Resident {
  requestDate: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
}

export interface Apartment {
  id: string;
  block: string; // A to I
  number: number;
  ownerName: string;
  status: 'PAID' | 'PENDING' | 'LATE';
  balance: number;
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: 'INCOME' | 'EXPENSE';
  category: 'SYNDIC_FEES' | 'SALARY' | 'MAINTENANCE' | 'UTILITIES';
  status: 'PENDING' | 'VALIDATED';
  apartmentId?: string;
  payerName?: string;
  paymentMethod?: string;
}

export interface Complaint {
  id: string;
  apartmentId: string;
  title: string;
  description: string;
  status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED';
  date: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
}

export interface BudgetYear {
  year: number;
  totalIncome: number;
  totalExpenses: number;
}
