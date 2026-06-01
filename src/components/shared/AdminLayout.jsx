import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { logoutAdmin } from '../../services/supabase/auth';
import { supabase } from '../../services/supabase/supabaseClient';

const AdminLayout = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isAuthChecking, setIsAuthChecking] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate('/admin/login', { replace: true });
      } else {
        setIsAuthChecking(false);
      }
    };
    checkUser();

    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT' || !session) {
        navigate('/admin/login', { replace: true });
      }
    });

    return () => authListener.subscription.unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await logoutAdmin();
      navigate('/admin/logged-out', { replace: true }); 
    } catch (err) {
      console.error('Logout failed:', err.message);
    }
  };

  if (isAuthChecking) {
    return (
      <div className="min-h-screen bg-[#F9F7F2] flex items-center justify-center">
        <p className="text-[#3E2723] font-semibold animate-pulse">Verifying access...</p>
      </div>
    );
  }

  const menuItems = [
    {
      name: 'Dashboard',
      path: '/admin/dashboard',
      icon: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4zM14 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2v-4z' 
    }
  ];

  return (
    <div className="min-h-screen bg-[#F9F7F2] flex relative">
      
      {/* OVERLAY UNTUK MOBILE */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside className={`w-64 bg-[#F4F1EA] border-r border-gray-200/60 flex flex-col justify-between p-6 fixed h-full z-50 transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div>
          <div className="mb-10 px-2 flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-serif font-bold text-[#3E2723] tracking-tight">Dadap</h1>
              <h1 className="text-3xl font-serif font-bold text-[#3E2723] tracking-tight">Batik</h1>
            </div>
            {/* Tombol Close Sidebar (Hanya Mobile) */}
            <button onClick={() => setIsMobileMenuOpen(false)} className="lg:hidden text-gray-500 hover:text-gray-800 mt-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <button
                  key={item.name}
                  onClick={() => {
                    navigate(item.path);
                    setIsMobileMenuOpen(false); // Menutup sidebar setelah diklik di mobile
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${
                    isActive 
                      ? 'bg-[#EBE7DD] text-[#3E2723] shadow-sm' 
                      : 'text-gray-600 hover:bg-[#EBE7DD]/50 hover:text-[#3E2723]'
                  }`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon} />
                  </svg>
                  {item.name}
                </button>
              );
            })}
          </nav>
        </div>

        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-600 hover:bg-red-50 hover:text-red-700 rounded-xl transition-colors border-t border-gray-200/60 pt-4"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Logout
        </button>
      </aside>

      {/* CONTENT AREA RIGHT */}
      <div className="flex-1 flex flex-col w-full lg:pl-64 min-h-screen">
        {/* TOPBAR */}
        <header className="h-16 lg:h-20 border-b border-gray-200/60 flex items-center justify-between lg:justify-end px-4 lg:px-12 bg-[#F9F7F2] sticky top-0 z-30">
          
          {/* Hamburger Menu (Hanya Mobile) */}
          <button onClick={() => setIsMobileMenuOpen(true)} className="lg:hidden p-2 text-[#3E2723] hover:bg-gray-200/50 rounded-lg">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <div className="flex items-center gap-4 lg:gap-6">
            <button className="text-gray-500 hover:text-[#3E2723] transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>
            <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-gray-300 overflow-hidden border border-gray-200">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" alt="Admin" className="w-full h-full object-cover" />
            </div>
          </div>
        </header>

        {/* PAGE DYNAMIC CONTENT */}
        <main className="p-4 lg:p-12 flex-1 overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;