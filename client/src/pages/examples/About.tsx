import { ThemeProvider } from '@/components/ThemeProvider';
import About from '../About';

export default function AboutExample() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background">
        <About />
      </div>
    </ThemeProvider>
  );
}