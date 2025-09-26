import { ArrowRight, Lightbulb } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Framework } from '@shared/portfolio-schema';

interface FrameworkCardProps {
  framework: Framework;
  onClick?: () => void;
}

export function FrameworkCard({ framework, onClick }: FrameworkCardProps) {
  return (
    <Card className="h-full hover-elevate transition-all duration-200 cursor-pointer" onClick={onClick} data-testid={`framework-card-${framework.id}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Lightbulb className="h-5 w-5 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-foreground mb-1">
              {framework.name}
            </h3>
            <Badge variant="outline" className="text-xs">
              {framework.category}
            </Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0 space-y-4">
        <p className="text-sm text-muted-foreground leading-relaxed">
          {framework.description}
        </p>

        <div className="space-y-2">
          <h4 className="text-sm font-medium text-foreground">Use Case:</h4>
          <p className="text-sm text-muted-foreground">
            {framework.useCase}
          </p>
        </div>

        {framework.example && (
          <div className="space-y-2">
            <h4 className="text-sm font-medium text-foreground">Example:</h4>
            <p className="text-xs text-muted-foreground bg-muted/50 p-2 rounded-md">
              {framework.example}
            </p>
          </div>
        )}

        <Button 
          variant="ghost" 
          className="w-full justify-between group mt-4"
          data-testid={`button-view-framework-${framework.id}`}
        >
          <span>Learn More</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Button>
      </CardContent>
    </Card>
  );
}