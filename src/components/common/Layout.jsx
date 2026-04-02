import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import AnnouncementBar from './AnnouncementBar';
import CartDrawer from '../ui/CartDrawer';
import { Toaster } from 'react-hot-toast';

const ScrollToTop = () => {
    const { pathname } = useLocation();
    
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    
    return null;
};

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen flex flex-col font-body selection:bg-gold/30 selection:text-charcoal bg-ivory">
            <ScrollToTop />
            <AnnouncementBar />
            <Navbar />
            <CartDrawer />
            <main className="flex-grow pt-24">
                {children}
            </main>
            <Footer />
            <Toaster 
              position="bottom-right"
              toastOptions={{
                style: {
                  background: '#1A1A1A',
                  color: '#FFFFFF',
                  borderRadius: '12px',
                  padding: '16px 24px',
                  fontSize: '14px',
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: '500',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
                },
                success: {
                  iconTheme: {
                    primary: '#C9A84C',
                    secondary: '#FFFFFF',
                  },
                },
              }}
            />
        </div>
    );
};

export default Layout;
