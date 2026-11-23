/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useParams,
} from 'react-router-dom';
import { Layout } from './components/Layout';
import { BRANDS, SERVICES, getEventBySlug } from './data/site';
import { getCategory, getCategoryDisplayName, getProduct } from './lib/catalog';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProductsPage from './pages/ProductsPage';
import ProductCategoryPage from './pages/ProductCategoryPage';
import ProductDetailPage from './pages/ProductDetailPage';
import ElevatorsPage from './pages/ElevatorsPage';
import ServicesIndexPage from './pages/ServicesIndexPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import OurBrandsIndexPage from './pages/OurBrandsIndexPage';
import BrandDetailPage from './pages/BrandDetailPage';
import IndustriesPage from './pages/IndustriesPage';
import EventsPage from './pages/EventsPage';
import EventDetailPage from './pages/EventDetailPage';
import CareersPage from './pages/CareersPage';
import ContactPage from './pages/ContactPage';
import RequestQuotePage from './pages/RequestQuotePage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import NotFoundPage from './pages/NotFoundPage';

function TitleManager() {
  const { pathname } = useLocation();

  React.useEffect(() => {
    const suffix = 'Digital Instruments & Control Systems';
    let title = `DICS — ${suffix}`;

    if (pathname === '/') {
      title = `DICS — ${suffix}`;
    } else if (pathname === '/about-us') {
      title = `About Us | DICS`;
    } else if (pathname === '/products') {
      title = `Products | DICS`;
    } else if (pathname.startsWith('/product-category/')) {
      const parts = pathname.replace(/^\/product-category\//, '').split('/').filter(Boolean);
      const slug = parts[parts.length - 1] ?? '';
      const cat = getCategory(slug);
      title = cat ? `${getCategoryDisplayName(cat)} | DICS` : `Category unavailable | DICS`;
    } else if (pathname.startsWith('/product/')) {
      const slug = pathname.replace(/^\/product\//, '');
      const prod = getProduct(slug);
      title = prod ? `${prod.name} | DICS` : `Product unavailable | DICS`;
    } else if (pathname === '/elevators') {
      title = `Elevators | DICS`;
    } else if (pathname === '/services') {
      title = `Services | DICS`;
    } else if (pathname.startsWith('/services/')) {
      const slug = pathname.replace(/^\/services\//, '');
      const svc = SERVICES.find((s) => s.slug === slug);
      title = svc ? `${svc.title} | DICS` : `Service unavailable | DICS`;
    } else if (pathname === '/our-brands') {
      title = `Our Technology Partners | DICS`;
    } else if (pathname.startsWith('/our-brands/')) {
      const slug = pathname.replace(/^\/our-brands\//, '');
      const brand = BRANDS.find((b) => b.slug === slug);
      title = brand ? `${brand.name} | DICS` : `Brand unavailable | DICS`;
    } else if (pathname === '/industries') {
      title = `Industries | DICS`;
    } else if (pathname === '/events') {
      title = `Our Journey & Events | DICS`;
    } else if (pathname.startsWith('/events/')) {
      const slug = pathname.replace(/^\/events\//, '');
      const ev = getEventBySlug(slug);
      title = ev ? `${ev.title} | DICS` : `Event not found | DICS`;
    } else if (pathname === '/careers') {
      title = `Careers | DICS`;
    } else if (pathname === '/contact-us') {
      title = `Contact Us | DICS`;
    } else if (pathname === '/request-a-quote') {
      title = `Request a Quote | DICS`;
    } else if (pathname === '/privacy-policy') {
      title = `Privacy Policy | DICS`;
    } else {
      title = `Page not found | DICS`;
    }

    document.title = title;
  }, [pathname]);

  return null;
}

function LegacyServiceRedirect() {
  const { slug = '' } = useParams<{ slug: string }>();
  return <Navigate to={`/services/${slug}`} replace />;
}

class RouteErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="container-site py-20 text-center">
          <h1 className="text-2xl font-bold text-navy">Something went wrong</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Please reload the page or contact our team directly at{' '}
            <a href="mailto:dicsblr@gmail.com" className="text-primary underline">
              dicsblr@gmail.com
            </a>
            .
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Reload page
          </button>
        </section>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  return (
    <BrowserRouter>
      <TitleManager />
      <Layout>
        <RouteErrorBoundary>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about-us" element={<AboutPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/product-category/*" element={<ProductCategoryPage />} />
            <Route path="/product/:slug" element={<ProductDetailPage />} />
            <Route path="/elevators" element={<ElevatorsPage />} />
            <Route path="/services" element={<ServicesIndexPage />} />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />
            <Route path="/our-brands" element={<OurBrandsIndexPage />} />
            <Route path="/our-brands/:slug" element={<BrandDetailPage />} />
            <Route path="/industries" element={<IndustriesPage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/events/:slug" element={<EventDetailPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/contact-us" element={<ContactPage />} />
            <Route path="/request-a-quote" element={<RequestQuotePage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />

            <Route path="/shop" element={<Navigate to="/products" replace />} />
            <Route path="/our-brand" element={<Navigate to="/our-brands" replace />} />
            <Route path="/service/:slug" element={<LegacyServiceRedirect />} />

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </RouteErrorBoundary>
      </Layout>
    </BrowserRouter>
  );
}
