import { useState } from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { FrameworkCard } from '@/components/FrameworkCard';
import { frameworks } from '@shared/portfolio-data';
import { useLocation } from 'wouter';

export default function Frameworks() {
  const [, setLocation] = useLocation();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');

  // Get unique categories for filtering
  const allCategories = Array.from(new Set(frameworks.map(framework => framework.category)));

  // Filter frameworks based on search and category
  const filteredFrameworks = frameworks.filter(framework => {
    const matchesSearch = framework.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         framework.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         framework.useCase.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = !selectedCategory || framework.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const clearFilters = () => {
    setSelectedCategory('');
    setSearchTerm('');
  };

  const handleFrameworkClick = (id: string) => {
    setLocation(`/frameworks/${id}`);
  };

  return (
    <main className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center">
            <h1 className="text-4xl font-bold text-foreground mb-4">Process & Frameworks</h1>
            <p className="text-lg text-muted-foreground">
              Proven methodologies and frameworks for product management success
            </p>
          </div>

          {/* Search and Category Filter */}
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search frameworks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
                data-testid="input-search-frameworks"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <Button
                variant={!selectedCategory ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory('')}
                data-testid="filter-category-all"
              >
                All Categories
              </Button>
              {allCategories.map(category => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  data-testid={`filter-category-${category.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {category}
                </Button>
              ))}
            </div>

            {(selectedCategory || searchTerm) && (
              <Button variant="ghost" size="sm" onClick={clearFilters} data-testid="button-clear-framework-filters">
                Clear filters
              </Button>
            )}
          </div>

          {/* Results Count */}
          <div className="text-sm text-muted-foreground">
            Showing {filteredFrameworks.length} of {frameworks.length} frameworks
          </div>

          {/* Frameworks Grid */}
          {filteredFrameworks.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredFrameworks.map((framework) => (
                <FrameworkCard
                  key={framework.id}
                  framework={framework}
                  onClick={() => handleFrameworkClick(framework.id)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground mb-4">
                No frameworks found matching your criteria
              </p>
              <Button variant="outline" onClick={clearFilters} data-testid="button-clear-filters-empty-frameworks">
                Clear filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}