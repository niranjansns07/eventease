import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { ICategory, IEvent, IRegistration, IUser } from '../types';

// In-Memory / File Persistent Fallback Database Store
class EventEaseDatabase {
  public users: IUser[] = [];
  public events: IEvent[] = [];
  public registrations: IRegistration[] = [];
  public categories: ICategory[] = [];
  public isMongoConnected = false;

  constructor() {
    this.seedInitialData();
  }

  public async init() {
    const mongoUri = process.env.MONGO_URI || process.env.MONGODB_URI;
    if (mongoUri) {
      try {
        await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 2000 });
        this.isMongoConnected = true;
        console.log('Successfully connected to MongoDB via Mongoose!');
      } catch (err) {
        console.warn('MongoDB connection unavailable. Using built-in persistent EventEase store.', err);
        this.isMongoConnected = false;
      }
    } else {
      console.log('No MONGO_URI provided. Running with built-in EventEase persistent store.');
    }
  }

  private seedInitialData() {
    const defaultPassword = bcrypt.hashSync('admin123', 10);
    const orgPassword = bcrypt.hashSync('organizer123', 10);
    const partPassword = bcrypt.hashSync('participant123', 10);

    // Initial Users
    this.users = [
      {
        id: 'u_admin_1',
        fullName: 'Alexander Vance (System Admin)',
        email: 'admin@eventease.com',
        phone: '+1 (555) 019-2831',
        password: defaultPassword,
        role: 'admin',
        isApproved: true,
        createdAt: new Date('2026-01-01').toISOString(),
      },
      {
        id: 'u_org_1',
        fullName: 'Sarah Jenkins',
        email: 'organizer@eventease.com',
        phone: '+1 (555) 014-9982',
        password: orgPassword,
        role: 'organizer',
        isApproved: true,
        createdAt: new Date('2026-01-15').toISOString(),
      },
      {
        id: 'u_org_2',
        fullName: 'Devon Rivera',
        email: 'devon.organizer@eventease.com',
        phone: '+1 (555) 018-3321',
        password: orgPassword,
        role: 'organizer',
        isApproved: true,
        createdAt: new Date('2026-02-01').toISOString(),
      },
      {
        id: 'u_part_1',
        fullName: 'Alex Morgan',
        email: 'participant@eventease.com',
        phone: '+1 (555) 012-4455',
        password: partPassword,
        role: 'participant',
        isApproved: true,
        createdAt: new Date('2026-02-10').toISOString(),
      },
      {
        id: 'u_part_2',
        fullName: 'Elena Rostova',
        email: 'elena@example.com',
        phone: '+1 (555) 017-8822',
        password: partPassword,
        role: 'participant',
        isApproved: true,
        createdAt: new Date('2026-02-12').toISOString(),
      },
    ];

    // Initial Categories
    this.categories = [
      { id: 'cat_tech', name: 'Tech & AI', description: 'Developer summits, hackathons, AI showcases & tech meetups', icon: 'Cpu' },
      { id: 'cat_music', name: 'Music & Festivals', description: 'Live concerts, acoustic sets & electronic music festivals', icon: 'Music' },
      { id: 'cat_biz', name: 'Business & Networking', description: 'Executive roundtables, startup pitches & leadership forums', icon: 'Briefcase' },
      { id: 'cat_arts', name: 'Arts & Culture', description: 'Gallery previews, theater performances & creative design expos', icon: 'Palette' },
      { id: 'cat_health', name: 'Health & Wellness', description: 'Yoga retreats, mindfulness workshops & fitness summits', icon: 'Heart' },
      { id: 'cat_edu', name: 'Education & Workshops', description: 'Skill bootcamps, coding masterclasses & academic lectures', icon: 'GraduationCap' },
    ];

    // Initial Events
    this.events = [
      {
        id: 'evt_1',
        title: 'Global AI & Future Tech Summit 2026',
        description: 'Join industry pioneers, AI researchers, and startup founders for a two-day immersive conference exploring neural networks, generative AI, and quantum computing innovations.',
        image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
        category: 'Tech & AI',
        date: '2026-09-15',
        time: '09:00 AM - 05:00 PM',
        location: 'Silicon Valley Convention Center, San Jose, CA',
        organizerId: 'u_org_1',
        organizerName: 'Sarah Jenkins',
        organizerEmail: 'organizer@eventease.com',
        maxParticipants: 350,
        registeredCount: 184,
        status: 'approved',
        featured: true,
        createdAt: new Date('2026-02-01').toISOString(),
      },
      {
        id: 'evt_2',
        title: 'Neon Horizon Acoustic & Electronic Night',
        description: 'An open-air musical evening under the stars featuring top indie acoustic songwriters and atmospheric synthwave producers.',
        image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=80',
        category: 'Music & Festivals',
        date: '2026-09-22',
        time: '07:00 PM - 11:30 PM',
        location: 'Skyline Amphitheater, Austin, TX',
        organizerId: 'u_org_2',
        organizerName: 'Devon Rivera',
        organizerEmail: 'devon.organizer@eventease.com',
        maxParticipants: 500,
        registeredCount: 420,
        status: 'approved',
        featured: true,
        createdAt: new Date('2026-02-05').toISOString(),
      },
      {
        id: 'evt_3',
        title: 'Venture Capital & Founders Pitch Expo',
        description: 'Connect directly with angel investors, VC firms, and growth mentors. Features live elevator pitches, panel discussions, and speed networking sessions.',
        image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
        category: 'Business & Networking',
        date: '2026-10-05',
        time: '10:00 AM - 04:00 PM',
        location: 'Grand Hyatt Financial Center, New York, NY',
        organizerId: 'u_org_1',
        organizerName: 'Sarah Jenkins',
        organizerEmail: 'organizer@eventease.com',
        maxParticipants: 200,
        registeredCount: 142,
        status: 'approved',
        featured: true,
        createdAt: new Date('2026-02-10').toISOString(),
      },
      {
        id: 'evt_4',
        title: 'Lumina Digital Art & Immersive Light Design',
        description: 'A glass-sculpted gallery exhibition featuring 3D holographic installations, interactive projection mapping, and soundscapes.',
        image: 'https://images.unsplash.com/photo-1508997449629-303059a039c0?auto=format&fit=crop&w=1200&q=80',
        category: 'Arts & Culture',
        date: '2026-10-18',
        time: '02:00 PM - 09:00 PM',
        location: 'Metropolitan Design Pavilion, Chicago, IL',
        organizerId: 'u_org_2',
        organizerName: 'Devon Rivera',
        organizerEmail: 'devon.organizer@eventease.com',
        maxParticipants: 150,
        registeredCount: 89,
        status: 'approved',
        featured: false,
        createdAt: new Date('2026-02-15').toISOString(),
      },
      {
        id: 'evt_5',
        title: 'Mindful Horizon Yoga & Sound Bath Retreat',
        description: 'Recharge your mind and body with guided meditation, breathwork workshops, organic refreshments, and sound bowl therapy.',
        image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80',
        category: 'Health & Wellness',
        date: '2026-11-02',
        time: '08:00 AM - 01:00 PM',
        location: 'Pacific Eco Sanctuary, Santa Monica, CA',
        organizerId: 'u_org_1',
        organizerName: 'Sarah Jenkins',
        organizerEmail: 'organizer@eventease.com',
        maxParticipants: 80,
        registeredCount: 45,
        status: 'approved',
        featured: false,
        createdAt: new Date('2026-02-18').toISOString(),
      },
      {
        id: 'evt_6',
        title: 'Fullstack Web & TypeScript Masterclass',
        description: 'Hands-on intensive coding session building scalable microservices, REST APIs, and glassmorphic user interfaces using TypeScript.',
        image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80',
        category: 'Education & Workshops',
        date: '2026-11-12',
        time: '11:00 AM - 03:00 PM',
        location: 'TechHub Innovation Center, Seattle, WA',
        organizerId: 'u_org_1',
        organizerName: 'Sarah Jenkins',
        organizerEmail: 'organizer@eventease.com',
        maxParticipants: 100,
        registeredCount: 30,
        status: 'pending',
        featured: false,
        createdAt: new Date('2026-02-20').toISOString(),
      },
    ];

    // Initial Registrations
    this.registrations = [
      {
        id: 'reg_1',
        eventId: 'evt_1',
        eventTitle: 'Global AI & Future Tech Summit 2026',
        eventDate: '2026-09-15',
        eventLocation: 'Silicon Valley Convention Center, San Jose, CA',
        participantId: 'u_part_1',
        participantName: 'Alex Morgan',
        participantEmail: 'participant@eventease.com',
        participantPhone: '+1 (555) 012-4455',
        registrationDate: new Date('2026-02-12').toISOString(),
        status: 'confirmed',
        ticketCode: 'EE-AI2026-90412',
      },
      {
        id: 'reg_2',
        eventId: 'evt_2',
        eventTitle: 'Neon Horizon Acoustic & Electronic Night',
        eventDate: '2026-09-22',
        eventLocation: 'Skyline Amphitheater, Austin, TX',
        participantId: 'u_part_1',
        participantName: 'Alex Morgan',
        participantEmail: 'participant@eventease.com',
        participantPhone: '+1 (555) 012-4455',
        registrationDate: new Date('2026-02-14').toISOString(),
        status: 'confirmed',
        ticketCode: 'EE-NEON-44189',
      },
      {
        id: 'reg_3',
        eventId: 'evt_3',
        eventTitle: 'Venture Capital & Founders Pitch Expo',
        eventDate: '2026-10-05',
        eventLocation: 'Grand Hyatt Financial Center, New York, NY',
        participantId: 'u_part_2',
        participantName: 'Elena Rostova',
        participantEmail: 'elena@example.com',
        participantPhone: '+1 (555) 017-8822',
        registrationDate: new Date('2026-02-15').toISOString(),
        status: 'confirmed',
        ticketCode: 'EE-VCEXPO-88123',
      },
    ];
  }
}

export const db = new EventEaseDatabase();
