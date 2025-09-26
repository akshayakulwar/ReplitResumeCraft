import { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CaseStudyCard } from '@/components/CaseStudyCard';
import { caseStudies } from '@shared/portfolio-data';
import { useLocation } from 'wouter';

export default function CaseStudies() {
  const [, setLocation] = useLocation();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDomains, setSelectedDomains] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  // Get unique domains for filtering
  const allDomains = Array.from(new Set(caseStudies.map(study => study.domain)));

  // Filter case studies based on search and domain filters
  const filteredStudies = caseStudies.filter(study => {
    const matchesSearch = study.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         study.subtitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         study.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesDomain = selectedDomains.length === 0 || selectedDomains.includes(study.domain);
    
    return matchesSearch && matchesDomain;
  });

  const handleDomainToggle = (domain: string) => {
    setSelectedDomains(prev => 
      prev.includes(domain) 
        ? prev.filter(d => d !== domain)
        : [...prev, domain]
    );
  };

  const clearFilters = () => {
    setSelectedDomains([]);
    setSearchTerm('');
  };

  const handleCaseStudyClick = (id: string) => {
    setLocation(`/case-studies/${id}`);
  };

  return (
    <main className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center">
            <h1 className="text-4xl font-bold text-foreground mb-4">Case Studies</h1>
            <p className="text-lg text-muted-foreground">
              Real-world product management challenges and measurable results
            </p>
          </div>

          {/* Search and Filters */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search case studies..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                  data-testid="input-search-case-studies"
                />
              </div>
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                data-testid="button-toggle-filters"
              >
                <Filter className="h-4 w-4 mr-2" />
                Filters
                {selectedDomains.length > 0 && (
                  <Badge variant="secondary" className="ml-2">
                    {selectedDomains.length}
                  </Badge>
                )}
              </Button>
            </div>

            {/* Filter Options */}
            {showFilters && (
              <div className="p-4 border rounded-lg bg-card space-y-4">
                <div>
                  <h3 className="text-sm font-medium text-foreground mb-2">Domain</h3>
                  <div className="flex flex-wrap gap-2">
                    {allDomains.map(domain => (
                      <Button
                        key={domain}
                        variant={selectedDomains.includes(domain) ? "default" : "outline"}
                        size="sm"
                        onClick={() => handleDomainToggle(domain)}
                        data-testid={`filter-domain-${domain.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        {domain}
                      </Button>
                    ))}
                  </div>
                </div>
                {(selectedDomains.length > 0 || searchTerm) && (
                  <Button variant="ghost" size="sm" onClick={clearFilters} data-testid="button-clear-filters">
                    Clear all filters
                  </Button>
                )}
              </div>
            )}
          </div>

          {/* Results Count */}
          <div className="text-sm text-muted-foreground">
            Showing {filteredStudies.length} of {caseStudies.length} case studies
          </div>

          {/* Case Studies Grid */}
          {filteredStudies.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredStudies.map((study) => (
                <CaseStudyCard
                  key={study.id}
                  caseStudy={study}
                  onClick={() => handleCaseStudyClick(study.id)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground mb-4">
                No case studies found matching your criteria
              </p>
              <Button variant="outline" onClick={clearFilters} data-testid="button-clear-filters-empty">
                Clear filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}