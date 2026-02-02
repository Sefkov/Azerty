
import React from 'react';
import { 
  LayoutDashboard, 
  Wallet, 
  Receipt, 
  Users, 
  MessageSquare, 
  Settings, 
  CreditCard, 
  History, 
  Bell,
  LogOut,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  ShieldCheck,
  FileText,
  Hammer,
  Upload
} from 'lucide-react';

export const BLOCKS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'];
export const TOTAL_APARTMENTS = 141;

export const ICONS = {
  Dashboard: <LayoutDashboard size={20} />,
  Accounting: <Wallet size={20} />,
  Transactions: <Receipt size={20} />,
  Residents: <Users size={20} />,
  Complaints: <MessageSquare size={20} />,
  Settings: <Settings size={20} />,
  Payment: <CreditCard size={20} />,
  History: <History size={20} />,
  Alerts: <Bell size={20} />,
  Logout: <LogOut size={20} />,
  Add: <Plus size={16} />,
  Income: <ArrowUpRight size={16} className="text-emerald-500" />,
  Expense: <ArrowDownRight size={16} className="text-rose-500" />,
  Legal: <ShieldCheck size={20} />,
  Report: <FileText size={20} />,
  Maintenance: <Hammer size={20} />,
  Upload: <Upload size={16} />
};

export const COLORS = {
  primary: '#1e40af', // Blue 800
  secondary: '#0f172a', // Slate 900
  accent: '#10b981', // Emerald 500
  danger: '#ef4444', // Red 500
};
