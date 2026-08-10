import { useEffect, useState } from 'react';
import { CreateEventModal } from './components/CreateEventModal';
import { EventDetailsModal } from './components/EventDetailsModal';
import { Footer } from './components/Footer';
import { LoginRegisterModal } from './components/LoginRegisterModal';
import { Navbar } from './components/Navbar';
import { ToastMessage, ToastNotification } from './components/ToastNotification';
import { api, authStorage } from './services/api';
import { AdminStats, ICategory, IEvent, IRegistration, IUser, UserRole } from './types';
import { AboutView } from './views/AboutView';
import { AdminDashboard } from './views/AdminDashboard';
import { ContactView } from './views/ContactView';
import { EventsView } from './views/EventsView';
import { HomeView } from './views/HomeView';
import { OrganizerDashboard } from './views/OrganizerDashboard';
import { ParticipantDashboard } from './views/ParticipantDashboard';

export default function App() {
  // Navigation State
  const [currentView, setCurrentView] = useState<string>('home');

  // User Auth State
  const [user, setUser] = useState<IUser | null>(null);

  // Core Data
  const [events, setEvents] = useState<IEvent[]>([]);
  const [categories, setCategories] = useState<ICategory[]>([]);
  const [registrations, setRegistrations] = useState<IRegistration[]>([]);
  const [usersList, setUsersList] = useState<IUser[]>([]);
  const [adminStats, setAdminStats] = useState<AdminStats | null>(null);

  // Modals & Drawers
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');
  const [authModalRole, setAuthModalRole] = useState<UserRole>('participant');

  const [selectedEventDetails, setSelectedEventDetails] = useState<IEvent | null>(null);
  const [createEventModalOpen, setCreateEventModalOpen] = useState(false);

  // Toast Notifications
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = (text: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = `toast_${Date.now()}_${Math.random().toString(36).substring(2, 5)}`;
    setToasts(prev => [...prev, { id, text, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  const dismissToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Initial Data Fetching
  const loadPublicData = async () => {
    try {
      const [evs, cats] = await Promise.all([api.getEvents({ status: 'all' }), api.getCategories()]);
      setEvents(evs);
      setCategories(cats);
    } catch (err) {
      console.error('Failed loading public data', err);
    }
  };

  const loadUserData = async () => {
    try {
      if (authStorage.getToken()) {
        const meRes = await api.getMe();
        setUser(meRes.user);

        // Load registrations
        const regs = await api.getRegistrations();
        setRegistrations(regs);

        if (meRes.user.role === 'admin') {
          const [uList, stats] = await Promise.all([api.getUsers(), api.getAdminStats()]);
          setUsersList(uList);
          setAdminStats(stats);
        }
      }
    } catch (err) {
      console.warn('Session expired or invalid token', err);
      authStorage.clearToken();
      setUser(null);
    }
  };

  useEffect(() => {
    loadPublicData();
    loadUserData();
  }, []);

  // Auth Actions
  const handleOpenAuthModal = (mode: 'login' | 'register' = 'login', defaultRole: UserRole = 'participant') => {
    setAuthModalMode(mode);
    setAuthModalRole(defaultRole);
    setAuthModalOpen(true);
  };

  const handleLoginSubmit = async (data: { email: string; password?: string; role?: UserRole }) => {
    const res = await api.login(data);
    authStorage.setToken(res.token);
    setUser(res.user);
    showToast(`Welcome back, ${res.user.fullName}!`, 'success');

    // Route to appropriate dashboard on login
    if (res.user.role === 'admin') setCurrentView('admin-dashboard');
    else if (res.user.role === 'organizer') setCurrentView('organizer-dashboard');
    else setCurrentView('participant-dashboard');

    await loadPublicData();
    await loadUserData();
  };

  const handleRegisterSubmit = async (data: { fullName: string; email: string; phone: string; password?: string; role: UserRole }) => {
    const res = await api.register(data);
    authStorage.setToken(res.token);
    setUser(res.user);
    showToast(`Account created! Welcome to EventEase, ${res.user.fullName}.`, 'success');

    if (res.user.role === 'admin') setCurrentView('admin-dashboard');
    else if (res.user.role === 'organizer') setCurrentView('organizer-dashboard');
    else setCurrentView('participant-dashboard');

    await loadPublicData();
    await loadUserData();
  };

  const handleQuickDemoLogin = async (role: UserRole) => {
    let email = 'participant@eventease.com';
    let password = 'participant123';

    if (role === 'admin') {
      email = 'admin@eventease.com';
      password = 'admin123';
    } else if (role === 'organizer') {
      email = 'organizer@eventease.com';
      password = 'organizer123';
    }

    try {
      await handleLoginSubmit({ email, password, role });
    } catch (err: any) {
      showToast(err.message || 'Demo login failed.', 'error');
    }
  };

  const handleLogout = () => {
    authStorage.clearToken();
    setUser(null);
    setCurrentView('home');
    showToast('Signed out of EventEase successfully.', 'info');
  };

  // Event Actions
  const handleRegisterForEvent = async (event: IEvent) => {
    if (!user) {
      showToast('Please sign in or create an account to register for events.', 'info');
      handleOpenAuthModal('login', 'participant');
      return;
    }

    try {
      const res = await api.registerForEvent(event.id);
      showToast(res.message, 'success');
      await loadPublicData();
      await loadUserData();
      if (selectedEventDetails?.id === event.id) {
        setSelectedEventDetails(prev => (prev ? { ...prev, registeredCount: prev.registeredCount + 1 } : null));
      }
    } catch (err: any) {
      showToast(err.message || 'Registration failed.', 'error');
    }
  };

  const handleCancelRegistration = async (registrationId: string) => {
    try {
      const res = await api.cancelRegistration(registrationId);
      showToast(res.message, 'info');
      await loadPublicData();
      await loadUserData();
      if (selectedEventDetails) {
        setSelectedEventDetails(prev => (prev ? { ...prev, registeredCount: Math.max(0, prev.registeredCount - 1) } : null));
      }
    } catch (err: any) {
      showToast(err.message || 'Failed to cancel registration.', 'error');
    }
  };

  const handleCreateEvent = async (eventData: Partial<IEvent>) => {
    try {
      const res = await api.createEvent(eventData);
      showToast(res.message, 'success');
      await loadPublicData();
      await loadUserData();
    } catch (err: any) {
      showToast(err.message || 'Failed to create event.', 'error');
    }
  };

  const handleApproveEvent = async (eventId: string) => {
    try {
      const res = await api.updateEventStatus(eventId, 'approved');
      showToast(res.message, 'success');
      await loadPublicData();
      await loadUserData();
    } catch (err: any) {
      showToast(err.message || 'Action failed.', 'error');
    }
  };

  const handleRejectEvent = async (eventId: string) => {
    try {
      const res = await api.updateEventStatus(eventId, 'rejected');
      showToast(res.message, 'info');
      await loadPublicData();
      await loadUserData();
    } catch (err: any) {
      showToast(err.message || 'Action failed.', 'error');
    }
  };

  const handleDeleteEvent = async (eventId: string) => {
    try {
      const res = await api.deleteEvent(eventId);
      showToast(res.message, 'info');
      await loadPublicData();
      await loadUserData();
    } catch (err: any) {
      showToast(err.message || 'Failed deleting event.', 'error');
    }
  };

  const handleDeleteUser = async (userId: string) => {
    try {
      const res = await api.deleteUser(userId);
      showToast(res.message, 'info');
      await loadUserData();
    } catch (err: any) {
      showToast(err.message || 'Failed deleting user.', 'error');
    }
  };

  const handleCreateCategory = async (catData: { name: string; description: string; icon?: string }) => {
    try {
      const res = await api.createCategory(catData);
      showToast(res.message, 'success');
      await loadPublicData();
    } catch (err: any) {
      showToast(err.message || 'Failed creating category.', 'error');
    }
  };

  const userRegistrationIds = registrations.map(r => r.eventId);

  const activeUserRegistrationForModal = selectedEventDetails
    ? registrations.find(r => r.eventId === selectedEventDetails.id && r.participantId === user?.id)
    : null;

  return (
    <div className="relative min-h-screen text-slate-100 selection:bg-indigo-500 selection:text-white">
      {/* Background Animated Glass Ambient Orbs */}
      <div className="bg-ambient-glow">
        <div className="orb-1"></div>
        <div className="orb-2"></div>
        <div className="orb-3"></div>
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Navigation Bar */}
        <Navbar
          currentView={currentView}
          setCurrentView={setCurrentView}
          user={user}
          onOpenAuthModal={handleOpenAuthModal}
          onLogout={handleLogout}
          onQuickDemoLogin={handleQuickDemoLogin}
        />

        {/* Dynamic Views */}
        <main className="flex-1 pt-4">
          {currentView === 'home' && (
            <HomeView
              events={events}
              categories={categories}
              user={user}
              onViewDetails={setSelectedEventDetails}
              onRegister={handleRegisterForEvent}
              onNavigate={setCurrentView}
              onOpenCreateEvent={() => setCreateEventModalOpen(true)}
              userRegistrationIds={userRegistrationIds}
            />
          )}

          {currentView === 'events' && (
            <EventsView
              events={events}
              categories={categories}
              onViewDetails={setSelectedEventDetails}
              onRegister={handleRegisterForEvent}
              userRegistrationIds={userRegistrationIds}
            />
          )}

          {currentView === 'about' && <AboutView />}

          {currentView === 'contact' && <ContactView onShowToast={showToast} />}

          {/* Dashboards */}
          {currentView === 'admin-dashboard' && (
            <AdminDashboard
              stats={adminStats}
              events={events}
              users={usersList}
              registrations={registrations}
              categories={categories}
              onApproveEvent={handleApproveEvent}
              onRejectEvent={handleRejectEvent}
              onDeleteEvent={handleDeleteEvent}
              onDeleteUser={handleDeleteUser}
              onCreateCategory={handleCreateCategory}
              onLogout={handleLogout}
            />
          )}

          {currentView === 'organizer-dashboard' && user && (
            <OrganizerDashboard
              user={user}
              events={events}
              registrations={registrations}
              onOpenCreateEvent={() => setCreateEventModalOpen(true)}
              onEditEvent={setSelectedEventDetails}
              onDeleteEvent={handleDeleteEvent}
              onLogout={handleLogout}
            />
          )}

          {currentView === 'participant-dashboard' && user && (
            <ParticipantDashboard
              user={user}
              registrations={registrations}
              events={events}
              onCancelRegistration={handleCancelRegistration}
              onNavigate={setCurrentView}
              onLogout={handleLogout}
            />
          )}
        </main>

        {/* Footer */}
        <Footer setCurrentView={setCurrentView} />
      </div>

      {/* Global Modals */}
      <LoginRegisterModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialMode={authModalMode}
        initialRole={authModalRole}
        onLoginSubmit={handleLoginSubmit}
        onRegisterSubmit={handleRegisterSubmit}
        onQuickDemoLogin={handleQuickDemoLogin}
      />

      <EventDetailsModal
        event={selectedEventDetails}
        onClose={() => setSelectedEventDetails(null)}
        onRegister={handleRegisterForEvent}
        onCancelRegistration={handleCancelRegistration}
        userRegistration={activeUserRegistrationForModal}
      />

      <CreateEventModal
        isOpen={createEventModalOpen}
        onClose={() => setCreateEventModalOpen(false)}
        categories={categories}
        onSubmit={handleCreateEvent}
      />

      {/* Toast Notification Container */}
      <ToastNotification toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
