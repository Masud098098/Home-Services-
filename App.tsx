
import React, { useState, useMemo } from 'react';
import HomeScreen from './screens/HomeScreen';
import ServiceListScreen from './screens/ServiceListScreen';
import ServiceDetailScreen from './screens/ServiceDetailScreen';
import BookingScreen from './screens/BookingScreen';
import DashboardScreen from './screens/DashboardScreen';
import AuthScreen from './screens/AuthScreen';
import ProviderScreen from './screens/ProviderScreen';
import AdminScreen from './screens/AdminScreen';
import Header from './components/Header';
import { User, Category, Service, Booking } from './types';
import { mockUser, mockBookings } from './constants';
import { Theme, View } from './types';

export const ThemeContext = React.createContext<{ theme: Theme; toggleTheme: () => void; }>({
  theme: 'light',
  toggleTheme: () => {},
});

const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>('light');
  const [view, setView] = useState<View>('home');
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [bookings, setBookings] = useState<Booking[]>(mockBookings);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };
  
  const themeValue = useMemo(() => ({ theme, toggleTheme }), [theme]);

  const navigate = (newView: View, data?: any) => {
    if (newView === 'serviceList') setSelectedCategory(data);
    if (newView === 'serviceDetail') setSelectedService(data);
    if (newView === 'booking') setSelectedService(data);
    setView(newView);
    window.scrollTo(0, 0);
  };
  
  const handleLogin = () => {
    setUser(mockUser);
    setView('home');
  };

  const handleLogout = () => {
    setUser(null);
    setView('home');
  };

  const addBooking = (booking: Booking) => {
    setBookings(prev => [booking, ...prev]);
    navigate('dashboard');
  };

  const cancelBooking = (bookingId: string) => {
    setBookings(prev => prev.map(b => b.id === bookingId ? {...b, status: 'Cancelled'} : b));
  };
  
  const handleUpdateProfile = (updatedUser: User) => {
    setUser(updatedUser);
  };

  const renderContent = () => {
    if (!user) {
        return <AuthScreen onLogin={handleLogin} />;
    }
    switch (view) {
      case 'home':
        return <HomeScreen onSelectCategory={(category) => navigate('serviceList', category)} />;
      case 'serviceList':
        return selectedCategory && <ServiceListScreen category={selectedCategory} onSelectService={(service) => navigate('serviceDetail', service)} onBack={() => navigate('home')} />;
      case 'serviceDetail':
        return selectedService && <ServiceDetailScreen service={selectedService} onBookNow={(service) => navigate('booking', service)} onBack={() => navigate('serviceList', selectedCategory)} />;
      case 'booking':
        return selectedService && <BookingScreen service={selectedService} user={user} onBookingConfirmed={addBooking} onBack={() => navigate('serviceDetail', selectedService)} />;
      case 'dashboard':
        return <DashboardScreen user={user} bookings={bookings} onCancelBooking={cancelBooking} onUpdateProfile={handleUpdateProfile} />;
      case 'providerDashboard':
        return <ProviderScreen onBack={() => navigate('home')} />;
      case 'adminDashboard':
        return <AdminScreen onBack={() => navigate('home')} />;
      default:
        return <HomeScreen onSelectCategory={(category) => navigate('serviceList', category)} />;
    }
  };

  return (
    <ThemeContext.Provider value={themeValue}>
      <div className="min-h-screen text-gray-800 dark:text-gray-200 transition-colors duration-300">
        <Header user={user} onNavigate={navigate} onLogout={handleLogout} />
        <main className="max-w-4xl mx-auto p-4 md:p-6">
          {renderContent()}
        </main>
      </div>
    </ThemeContext.Provider>
  );
};

export default App;
