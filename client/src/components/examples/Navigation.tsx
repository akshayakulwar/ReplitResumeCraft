import { ThemeProvider } from '../ThemeProvider';
import { Navigation } from '../Navigation';

export default function NavigationExample() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <p className="text-muted-foreground">
            This is a demo of the navigation component. Try clicking the theme toggle and menu items.
          </p>
        </div>
      </div>
    </ThemeProvider>
  );
}