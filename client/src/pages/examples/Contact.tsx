import { ThemeProvider } from '@/components/ThemeProvider';
import Contact from '../Contact';

export default function ContactExample() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background">
        <Contact />
      </div>
    </ThemeProvider>
  );
}