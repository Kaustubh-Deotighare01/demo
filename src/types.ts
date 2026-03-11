import { 
  Home, 
  User, 
  FileText, 
  ClipboardList, 
  PlusCircle, 
  Briefcase, 
  MapPin, 
  Truck, 
  LogOut, 
  Settings,
  Calendar,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ChevronRight,
  Menu,
  X,
  Bell,
  Search,
  Filter
} from 'lucide-react';

export type Screen = 
  | 'home' 
  | 'profile' 
  | 'leave-application' 
  | 'leave-report' 
  | 'lead-generation' 
  | 'lead-report' 
  | 'service-enquiry' 
  | 'service-report' 
  | 'tour-details' 
  | 'travelling-allowance' 
  | 'travelling-report' 
  | 'settings';

export interface UserProfile {
  id: string;
  name: string;
  designation: string;
  department: string;
  email: string;
  contact: string;
  address: string;
  gender: string;
  joiningDate: string;
  avatar: string;
}

export interface LeaveRequest {
  id: string;
  type: 'Full Day' | 'Half Day';
  fromDate: string;
  toDate: string;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  appliedOn: string;
}

export interface Lead {
  id: string;
  customerName: string;
  mobile: string;
  source: string;
  model: string;
  createDate: string;
  followupDate: string;
  status: string;
}

export interface TravelAllowance {
  id: string;
  date: string;
  mode: string;
  startLocation: string;
  startKm: number;
  endLocation: string;
  endKm: number;
  totalAmount: number;
  status: 'Pending' | 'Paid';
}

export const NAVIGATION_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'leave-application', label: 'Leave Application', icon: FileText },
  { id: 'leave-report', label: 'Leave Report', icon: ClipboardList },
  { id: 'lead-generation', label: 'Lead Generation', icon: PlusCircle },
  { id: 'lead-report', label: 'Lead Report', icon: Briefcase },
  { id: 'service-enquiry', label: 'Service Enquiry', icon: AlertCircle },
  { id: 'service-report', label: 'Service Report', icon: FileText },
  { id: 'tour-details', label: 'Tour Details', icon: MapPin },
  { id: 'travelling-allowance', label: 'Travelling Allowance', icon: Truck },
  { id: 'travelling-report', label: 'Travelling Report', icon: ClipboardList },
];

export const MOCK_USER: UserProfile = {
  id: '61',
  name: 'Admin User',
  designation: 'Field Service Manager',
  department: 'Operations',
  email: 'admin@fieldsgroup.com',
  contact: '+91 2000006352',
  address: '123 Business Park, Sector 5, Mumbai, Maharashtra',
  gender: 'Male',
  joiningDate: '2023-01-15',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
};

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  isRead: boolean;
  type: 'info' | 'success' | 'warning';
}

export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: '1', title: 'Lead Approved', message: 'Your lead for Test Customer has been approved by the manager.', time: '2 hours ago', isRead: false, type: 'success' },
  { id: '2', title: 'New Service Call', message: 'A new service enquiry has been assigned to you for SK 30 model.', time: '5 hours ago', isRead: false, type: 'info' },
  { id: '3', title: 'Leave Update', message: 'Your leave application for March 11th is under review.', time: '1 day ago', isRead: true, type: 'warning' },
  { id: '4', title: 'Travel Claim Paid', message: 'Travel allowance for Nagpur trip has been processed.', time: '2 days ago', isRead: true, type: 'success' },
  { id: '5', title: 'System Update', message: 'Field Service Pro will be down for maintenance tonight at 12 AM.', time: '3 days ago', isRead: true, type: 'info' },
];

export interface ServiceReport {
  id: string;
  callId: string;
  customerName: string;
  machineSrNo: string;
  model: string;
  serviceType: string;
  date: string;
  status: string;
}

export const MOCK_SERVICE_REPORTS: ServiceReport[] = [
  { id: '1', callId: 'SR-1024', customerName: 'Apex Constructions', machineSrNo: 'EX-500-22', model: 'SK 220', serviceType: 'Warranty', date: '2026-03-05', status: 'Completed' },
  { id: '2', callId: 'SR-1025', customerName: 'BuildRight Infra', machineSrNo: 'EX-500-25', model: 'DBX 2500', serviceType: 'Paid', date: '2026-03-08', status: 'In Progress' },
];

export const MOCK_LEAVES: LeaveRequest[] = [
  { id: '1', type: 'Full Day', fromDate: '2026-02-24', toDate: '2026-02-28', reason: 'Family function', status: 'Pending', appliedOn: '2026-02-20' },
  { id: '2', type: 'Full Day', fromDate: '2026-01-16', toDate: '2026-02-06', reason: 'Medical emergency', status: 'Pending', appliedOn: '2026-01-10' },
  { id: '3', type: 'Full Day', fromDate: '2026-01-13', toDate: '2026-01-16', reason: 'Personal work', status: 'Rejected', appliedOn: '2026-01-05' },
];

export const MOCK_LEADS: Lead[] = [
  { id: '1', customerName: 'Test Customer', mobile: '3555666777', source: 'Field', model: 'SK 30', createDate: '2025-12-30', followupDate: '2026-01-17', status: 'Active' },
  { id: '2', customerName: 'Ravi Mangrulkar', mobile: '7876786786', source: 'Field', model: 'DBX 2500', createDate: '2026-01-30', followupDate: '2026-02-20', status: 'Active' },
  { id: '3', customerName: 'Dgb Enterprises', mobile: '3225899999', source: 'Field', model: 'SK 220', createDate: '2026-01-07', followupDate: '2026-01-23', status: 'Active' },
];

export const MOCK_TRAVEL: TravelAllowance[] = [
  { id: '1', date: '2025-07-15', mode: 'Bike', startLocation: 'Tulsibagh', startKm: 142, endLocation: 'Nagpur', endKm: 180, totalAmount: 450, status: 'Paid' },
  { id: '2', date: '2025-12-15', mode: 'Bike', startLocation: 'Cbch', startKm: 766, endLocation: 'Nagpur', endKm: 820, totalAmount: 600, status: 'Paid' },
  { id: '3', date: '2026-01-06', mode: 'Bus', startLocation: 'Nsvb', startKm: 0, endLocation: 'Nagpur', endKm: 0, totalAmount: 120, status: 'Paid' },
  { id: '4', date: '2026-03-10', mode: 'Car', startLocation: 'Mumbai', startKm: 1200, endLocation: 'Pune', endKm: 1350, totalAmount: 1500, status: 'Pending' },
];
