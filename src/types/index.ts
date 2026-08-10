export type UserRole = 'admin' | 'organizer' | 'participant';

export interface IUser {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  password?: string;
  role: UserRole;
  isApproved?: boolean;
  avatarUrl?: string;
  createdAt: string;
}

export type EventStatus = 'pending' | 'approved' | 'rejected';

export interface IEvent {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  date: string;
  time: string;
  location: string;
  organizerId: string;
  organizerName: string;
  organizerEmail?: string;
  maxParticipants: number;
  registeredCount: number;
  status: EventStatus;
  featured?: boolean;
  createdAt: string;
}

export type RegistrationStatus = 'confirmed' | 'cancelled';

export interface IRegistration {
  id: string;
  eventId: string;
  eventTitle: string;
  eventDate: string;
  eventLocation: string;
  participantId: string;
  participantName: string;
  participantEmail: string;
  participantPhone: string;
  registrationDate: string;
  status: RegistrationStatus;
  ticketCode: string;
}

export interface ICategory {
  id: string;
  name: string;
  description: string;
  icon?: string;
}

export interface AuthResponse {
  token: string;
  user: Omit<IUser, 'password'>;
}

export interface AdminStats {
  totalUsers: number;
  totalOrganizers: number;
  totalParticipants: number;
  totalEvents: number;
  pendingEvents: number;
  approvedEvents: number;
  totalRegistrations: number;
  recentUsers: IUser[];
  recentEvents: IEvent[];
  recentRegistrations: IRegistration[];
}
