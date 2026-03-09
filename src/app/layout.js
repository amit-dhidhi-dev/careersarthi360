import './globals.css';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import MobileNav from '@/components/layout/MobileNav';
import ChatWidget from '@/components/chatbot/ChatWidget';
import AuthContext from '@/components/providers/AuthContext';
import QueryContext from '@/components/providers/QueryContext';

export const metadata = {
  title: {
    default: 'CareerSarthi360 — सरकारी से प्राइवेट तक, हर नौकरी का साथी',
    template: '%s | CareerSarthi360',
  },
  description: 'India ka sabse comprehensive career platform — Government exam updates, private job listings, AI-powered career guidance, exam preparation, aur free tools. Sarkari se Private tak.',
  keywords: ['sarkari naukri', 'government jobs', 'private jobs India', 'SSC CGL', 'UPSC', 'Railway jobs', 'banking jobs', 'career guidance', 'exam preparation'],
  openGraph: {
    title: 'CareerSarthi360 — हर नौकरी का साथी',
    description: 'Sarkari se Private tak — India ka #1 Career Platform',
    type: 'website',
    locale: 'hi_IN',
    siteName: 'CareerSarthi360',
  },
  robots: {
    index: true,
    follow: true,
  },
  manifest: '/manifest.json',
};

export const viewport = {
  themeColor: '#1A237E',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }) {
  return (
    <html lang="hi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600;700&family=Noto+Sans+Devanagari:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      </head>
      <body>
        <AuthContext>
          <QueryContext>
            <Header />
            <main className="main-content">
              {children}
            </main>
            <Footer />
            <MobileNav />
            <ChatWidget />
          </QueryContext>
        </AuthContext>
      </body>
    </html>
  );
}
