import Header from './Header';
import Footer from './Footer';
import SkipLink from '../SkipLink';
import ScrollToTop from '../ScrollToTop';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <SkipLink />
      <Header />
      <main id="main-content" className="flex-grow" role="main">
        {children}
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
