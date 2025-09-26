import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

// Pages
import Home from "@/pages/Home";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import CaseStudies from "@/pages/CaseStudies";
import Frameworks from "@/pages/Frameworks";
import Writing from "@/pages/Writing";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <div className="flex-1">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/about" component={About} />
          <Route path="/contact" component={Contact} />
          <Route path="/case-studies" component={CaseStudies} />
          <Route path="/frameworks" component={Frameworks} />
          <Route path="/writing" component={Writing} />
          {/* TODO: Add detailed case study, framework, and blog post pages */}
          <Route path="/case-studies/:id">
            {(params) => (
              <div className="container mx-auto px-4 py-12">
                <div className="max-w-4xl mx-auto text-center">
                  <h1 className="text-3xl font-bold mb-4">Case Study Details</h1>
                  <p className="text-muted-foreground">
                    Detailed case study page for "{params.id}" coming soon...
                  </p>
                </div>
              </div>
            )}
          </Route>
          <Route path="/frameworks/:id">
            {(params) => (
              <div className="container mx-auto px-4 py-12">
                <div className="max-w-4xl mx-auto text-center">
                  <h1 className="text-3xl font-bold mb-4">Framework Details</h1>
                  <p className="text-muted-foreground">
                    Detailed framework page for "{params.id}" coming soon...
                  </p>
                </div>
              </div>
            )}
          </Route>
          <Route path="/writing/:id">
            {(params) => (
              <div className="container mx-auto px-4 py-12">
                <div className="max-w-4xl mx-auto text-center">
                  <h1 className="text-3xl font-bold mb-4">Article</h1>
                  <p className="text-muted-foreground">
                    Full article for "{params.id}" coming soon...
                  </p>
                </div>
              </div>
            )}
          </Route>
          <Route component={NotFound} />
        </Switch>
      </div>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <Router />
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;