import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Bouquets from './pages/Bouquets';
import Subscription from './pages/Subscription';
import Builder3D from './pages/Builder3D';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function Layout({ children, noFooter }) {
  return (
    <>
      <Navbar />
      <main className="page-enter">{children}</main>
      {!noFooter && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/bouquets" element={<Layout><Bouquets /></Layout>} />
        <Route path="/subscription" element={<Layout><Subscription /></Layout>} />
        <Route path="/builder" element={<Layout noFooter><Builder3D /></Layout>} />
      </Routes>
    </BrowserRouter>
  );
}
