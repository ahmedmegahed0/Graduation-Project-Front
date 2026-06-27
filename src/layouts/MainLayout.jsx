import React from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/navbar/Navbar';
import TopHeader from '../components/header/TopHeader';
import Footer from '../components/footer/Footer';

export default function MainLayout({ children }) {
    const location = useLocation();
    
    // Hide footer on specific routes where we want a full-height aesthetic
    const hideFooterRoutes = ['/login', '/register', '/forgot-password'];
    const shouldHideFooter = hideFooterRoutes.includes(location.pathname);

    return (
        <div className="relative flex min-h-screen flex-col overflow-x-hidden w-full max-w-[100vw]">
            <TopHeader />
            <Navbar />
            <main className="flex-1">
                {children}
            </main>
            {!shouldHideFooter && <Footer />}
        </div>
    );
}
