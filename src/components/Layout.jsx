import Header from './Header';
import Footer from './Footer';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const Layout = ({ children }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // Check if current route is admin
  const isAdminRoute = pathname.startsWith('/admin');

  if (isAdminRoute) {
    return children;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-32 md:pt-36">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
