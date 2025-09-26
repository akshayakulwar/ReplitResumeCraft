import { ThemeProvider } from '@/components/ThemeProvider';
import Writing from '../Writing';

export default function WritingExample() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background">
        <Writing />
      </div>
    </ThemeProvider>
  );
}