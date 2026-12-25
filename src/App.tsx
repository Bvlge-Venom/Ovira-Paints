/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SearchOverlay } from './components/SearchOverlay';
import { CartDrawer } from './components/CartDrawer';
import { CompareBarAndModal } from './components/CompareBar';
import { LegalModal } from './components/LegalModal';
import { FloatingUtilities } from './components/FloatingUtilities';

import { HomePage } from './pages/HomePage';
import { ColoursPage } from './pages/ColoursPage';
import { ColourDetailPage } from './pages/ColourDetailPage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { TexturesPage } from './pages/TexturesPage';
import { InspirationPage } from './pages/InspirationPage';
import { AboutPage } from './pages/AboutPage';
import { DealerLocatorPage } from './pages/DealerLocatorPage';
import { ContactPage } from './pages/ContactPage';

const AppRouter: React.FC = () => {
  const { currentPath } = useStore();

  const renderPage = () => {
    if (currentPath === '/' || currentPath === '') {
      return <HomePage />;
    }
    if (currentPath === '/colours') {
      return <ColoursPage />;
    }
    if (currentPath.startsWith('/colours/')) {
      const shadeId = currentPath.replace('/colours/', '').split('/')[0];
      return <ColourDetailPage shadeId={shadeId} />;
    }
    if (currentPath === '/products') {
      return <ProductsPage />;
    }
    if (currentPath.startsWith('/products/')) {
      const slug = currentPath.replace('/products/', '').split('/')[0];
      return <ProductDetailPage slug={slug} />;
    }
    if (currentPath === '/textures') {
      return <TexturesPage />;
    }
    if (currentPath === '/inspiration') {
      return <InspirationPage />;
    }
    if (currentPath === '/about') {
      return <AboutPage />;
    }
    if (currentPath === '/dealers') {
      return <DealerLocatorPage />;
    }
    if (currentPath === '/contact') {
      return <ContactPage />;
    }
    return <HomePage />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#181129]">
      <Header />
      <main className="flex-1">{renderPage()}</main>
      <Footer />

      {/* Global Overlays & Utilities */}
      <SearchOverlay />
      <CartDrawer />
      <CompareBarAndModal />
      <LegalModal />
      <FloatingUtilities />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <AppRouter />
    </StoreProvider>
  );
}
