import { ArrowRight, Clock, Tag } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MetricCard } from './MetricCard';
import type { CaseStudy } from '@shared/portfolio-schema';

interface CaseStudyCardProps {
  caseStudy: CaseStudy;
  onClick?: () => void;
}

export function CaseStudyCard({ caseStudy, onClick }: CaseStudyCardProps) {
  return (
    <Card className="h-full hover-elevate transition-all duration-200 cursor-pointer" onClick={onClick} data-testid={`case-study-card-${caseStudy.id}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-foreground mb-1">
              {caseStudy.title}
            </h3>
            <p className="text-sm text-muted-foreground mb-3">
              {caseStudy.subtitle}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Tag className="h-3 w-3" />
            <span>{caseStudy.domain}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>{caseStudy.duration}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1 mt-3">
          {caseStudy.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
          {caseStudy.tags.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{caseStudy.tags.length - 3}
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        {/* Key Metrics */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          {caseStudy.kpis.slice(0, 4).map((kpi) => (
            <MetricCard
              key={kpi.label}
              label={kpi.label}
              value={kpi.value}
              trend={kpi.trend}
              size="sm"
            />
          ))}
        </div>

        {/* Action Button */}
        <Button 
          variant="ghost" 
          className="w-full justify-between group"
          data-testid={`button-view-case-study-${caseStudy.id}`}
        >
          <span>View Case Study</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Button>
      </CardContent>
    </Card>
  );
}