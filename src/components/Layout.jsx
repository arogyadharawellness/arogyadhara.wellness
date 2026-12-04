import Footer from './Footer';
import Navbar from './Navbar';
import ScrollToTop from './ScrollToTop';
import WhatsAppButton from './WhatsAppButton';

export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F9FAF8] text-[#1E2420]">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppButton variant="floating" />
      <ScrollToTop />
    </div>
  );
}
