import { useState } from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { BlogPostCard } from '@/components/BlogPostCard';
import { blogPosts } from '@shared/portfolio-data';
import { useLocation } from 'wouter';

export default function Writing() {
  const [, setLocation] = useLocation();
  const [searchTerm, setSearchTerm] = useState('');

  // Filter blog posts based on search
  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return matchesSearch;
  });

  const handleBlogPostClick = (id: string) => {
    setLocation(`/writing/${id}`);
  };

  return (
    <main className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center">
            <h1 className="text-4xl font-bold text-foreground mb-4">Writing</h1>
            <p className="text-lg text-muted-foreground">
              Insights and lessons learned from product management experiences
            </p>
          </div>

          {/* Search */}
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
              data-testid="input-search-writing"
            />
          </div>

          {/* Results Count */}
          <div className="text-sm text-muted-foreground text-center">
            {filteredPosts.length} article{filteredPosts.length !== 1 ? 's' : ''} found
          </div>

          {/* Blog Posts Grid */}
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post) => (
                <BlogPostCard
                  key={post.id}
                  post={post}
                  onClick={() => handleBlogPostClick(post.id)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground mb-4">
                No articles found matching your search
              </p>
              <Button 
                variant="outline" 
                onClick={() => setSearchTerm('')} 
                data-testid="button-clear-search-writing"
              >
                Clear search
              </Button>
            </div>
          )}

          {/* Coming Soon Notice */}
          <div className="text-center p-6 bg-muted/30 rounded-lg border">
            <h3 className="text-lg font-semibold text-foreground mb-2">More Articles Coming Soon</h3>
            <p className="text-muted-foreground">
              I'm actively working on new articles about AI in product management, 
              supply chain optimization, and lessons from scaling ERP systems.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}