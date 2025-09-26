import { Github, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { 
      href: 'mailto:akshay.akulwar4@gmail.com', 
      icon: Mail, 
      label: 'Email',
      testId: 'link-email'
    },
    { 
      href: 'https://linkedin.com/in/akshay-akulwar', 
      icon: Linkedin, 
      label: 'LinkedIn',
      testId: 'link-linkedin'
    },
    { 
      href: 'https://github.com/akshayakulwar', 
      icon: Github, 
      label: 'GitHub',
      testId: 'link-github'
    }
  ];

  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center space-y-6">
          {/* Social Links */}
          <div className="flex items-center space-x-4">
            {socialLinks.map((link) => (
              <Button
                key={link.label}
                variant="ghost"
                size="icon"
                asChild
                data-testid={link.testId}
                aria-label={link.label}
              >
                <a 
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-elevate"
                >
                  <link.icon className="h-5 w-5" />
                </a>
              </Button>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-center text-sm text-muted-foreground">
            <p>© {currentYear} Akshay Akulwar. All rights reserved.</p>
            <p className="mt-1">
              Product Manager • B2B SaaS • Mobile Commerce • FinTech
            </p>
          </div>

          {/* Skip to top link for accessibility */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            data-testid="button-scroll-top"
            className="text-muted-foreground hover:text-foreground"
          >
            Back to top
          </Button>
        </div>
      </div>
    </footer>
  );
}