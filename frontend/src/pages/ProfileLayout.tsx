import { Outlet, NavLink, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, ShoppingBag, MapPin, LogOut, Settings, MessageSquare } from 'lucide-react';

export default function ProfileLayout() {
  const { isAuthenticated, logout } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const navItems = [
    { name: 'Profile Overview', path: '/profile', icon: User, exact: true },
    { name: 'My Orders', path: '/profile/orders', icon: ShoppingBag, exact: false },
    { name: 'Saved Addresses', path: '/profile/addresses', icon: MapPin, exact: false },
    { name: 'Account Settings', path: '/profile/settings', icon: Settings, exact: false },
    { name: 'Feedback', path: '/profile/feedback', icon: MessageSquare, exact: false },
  ];

  return (
    <div className="min-h-screen bg-ivory pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl md:text-4xl font-serif text-ink-black mb-10">My Account</h1>

        <div className="flex flex-col md:flex-row gap-10">
          {/* Sidebar */}
          <div className="w-full md:w-64 shrink-0">
            <nav className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  end={item.exact}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold tracking-widest uppercase transition-colors ${
                      isActive
                        ? 'bg-ink-black text-white'
                        : 'text-ink-black/70 hover:bg-champagne/20 hover:text-ink-black'
                    }`
                  }
                >
                  <item.icon size={18} />
                  {item.name}
                </NavLink>
              ))}
              <button
                onClick={logout}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold tracking-widest uppercase text-[#A34A42] hover:bg-[#A34A42]/10 transition-colors text-left"
              >
                <LogOut size={18} />
                Log Out
              </button>
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1 bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-champagne/40">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}
