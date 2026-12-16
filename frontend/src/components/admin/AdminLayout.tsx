import { Link, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function AdminLayout() {
  const { logout, user } = useAuth();
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/admin' },
    { name: 'Products', path: '/admin/products' },
    { name: 'Collections', path: '/admin/collections' },
    { name: 'Orders', path: '/admin/orders' },
  ];

  return (
    <div className="min-h-screen bg-[#f5f5f5] flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-ink-black text-ivory flex flex-col sticky top-0 md:h-screen">
        <div className="p-6">
          <Link to="/" className="font-serif text-2xl tracking-widest text-[#cfa45d] uppercase">AURELLE</Link>
          <div className="text-[10px] text-ivory/50 tracking-widest uppercase mt-1">Admin Panel</div>
        </div>

        <nav className="flex-1 px-4 pb-4 overflow-y-auto">
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`block px-4 py-3 rounded-lg text-sm tracking-wide transition-colors ${
                    location.pathname === item.path || (item.path !== '/admin' && location.pathname.startsWith(item.path))
                      ? 'bg-[#cfa45d] text-ink-black font-medium'
                      : 'text-ivory/70 hover:bg-ivory/10 hover:text-ivory'
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-4 border-t border-ivory/10">
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="w-8 h-8 rounded-full bg-[#cfa45d] text-ink-black flex items-center justify-center font-bold">
              {user?.firstName?.[0] || 'A'}
            </div>
            <div className="overflow-hidden">
              <div className="text-sm font-medium truncate">{user?.firstName} {user?.lastName}</div>
              <div className="text-[10px] text-ivory/50 truncate">{user?.email}</div>
            </div>
          </div>
          <button
            onClick={logout}
            className="w-full text-left px-4 py-2 text-sm text-ivory/70 hover:text-white hover:bg-ivory/10 rounded-lg transition-colors"
          >
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-screen">
        {/* Topbar */}
        <header className="bg-white border-b border-ink-black/10 p-4 flex justify-between items-center sticky top-0 z-10">
          <h2 className="text-lg font-medium text-ink-black hidden md:block">
            {navItems.find(i => location.pathname === i.path || (i.path !== '/admin' && location.pathname.startsWith(i.path)))?.name || 'Dashboard'}
          </h2>
          <div className="flex items-center gap-4 ml-auto">
            <Link
              to="/"
              className="text-xs font-medium tracking-widest uppercase text-ink-black hover:text-[#cfa45d] transition-colors border border-ink-black px-4 py-2"
            >
              View Storefront
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-4 md:p-8 flex-1 overflow-x-hidden">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
