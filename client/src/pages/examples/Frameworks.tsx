import { ThemeProvider } from '@/components/ThemeProvider';
import Frameworks from '../Frameworks';

export default function FrameworksExample() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background">
        <Frameworks />
      </div>
    </ThemeProvider>
  );
}