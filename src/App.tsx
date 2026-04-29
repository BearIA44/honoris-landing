import { Toaster } from 'sonner';
import Header from './components/Header';
import ScrollProgress from './components/ScrollProgress';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import HowItWorks from './components/HowItWorks';
import Benefits from './components/Benefits';
import Confidentiality from './components/Confidentiality';
import SignupSection from './components/SignupSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-offwhite text-ink antialiased overflow-x-hidden">
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <ProblemSection />
        <HowItWorks />
        <Benefits />
        <Confidentiality />
        <SignupSection />
      </main>
      <Footer />
      <Toaster
        position="top-center"
        theme="light"
        toastOptions={{
          classNames: {
            toast:
              'border border-subtle bg-white text-ink shadow-soft-lg !font-sans rounded-sm',
            title: 'font-medium',
          },
        }}
      />
    </div>
  );
}
