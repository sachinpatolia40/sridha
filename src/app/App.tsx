import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from '../app/components/Header';
import { Footer } from '../app/components/Footer';
import { WhatsAppButton } from '../app/components/WhatsAppButton';
import { HomePage } from '../app/pages/HomePage';
import { AboutPage } from '../app/pages/AboutPage';
import { ProductsPage } from '../app/pages/ProductsPage';
import { ProductDetailPage } from '../app/pages/ProductDetailPage';
import { ServicesPage } from '../app/pages/ServicesPage';
import { IndustriesPage } from '../app/pages/IndustriesPage';
import { ContactPage } from '../app/pages/ContactPage';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/:id" element={<ProductDetailPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/industries" element={<IndustriesPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </Router>
  );
}

export default App;
