import { useLocation } from 'wouter';
import { HeroSection } from '@/components/HeroSection';
import { CaseStudyCard } from '@/components/CaseStudyCard';
import { FrameworkCard } from '@/components/FrameworkCard';
import { BlogPostCard } from '@/components/BlogPostCard';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { caseStudies, frameworks, blogPosts } from '@shared/portfolio-data';

export default function Home() {
  const [, setLocation] = useLocation();

  const handleViewCaseStudies = () => {
    setLocation('/case-studies');
  };

  const handleContact = () => {
    setLocation('/contact');
  };

  const handleViewAllCaseStudies = () => {
    setLocation('/case-studies');
  };

  const handleViewAllFrameworks = () => {
    setLocation('/frameworks');
  };

  const handleViewAllWriting = () => {
    setLocation('/writing');
  };

  const handleCaseStudyClick = (id: string) => {
    setLocation(`/case-studies/${id}`);
  };

  const handleFrameworkClick = (id: string) => {
    setLocation(`/frameworks/${id}`);
  };

  const handleBlogPostClick = (id: string) => {
    setLocation(`/writing/${id}`);
  };

  return (
    <main id="main-content" className="min-h-screen">
      {/* Hero Section */}
      <HeroSection 
        onViewCaseStudies={handleViewCaseStudies}
        onContact={handleContact}
      />

      {/* Featured Case Studies */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Featured Case Studies
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Real-world product management challenges and the measurable results achieved
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {caseStudies.slice(0, 3).map((study) => (
                <CaseStudyCard
                  key={study.id}
                  caseStudy={study}
                  onClick={() => handleCaseStudyClick(study.id)}
                />
              ))}
            </div>

            <div className="text-center">
              <Button 
                variant="outline" 
                onClick={handleViewAllCaseStudies}
                data-testid="button-view-all-case-studies"
              >
                View All Case Studies
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Process & Frameworks */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Process & Frameworks
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Proven methodologies and frameworks used to drive product decisions
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {frameworks.slice(0, 3).map((framework) => (
                <FrameworkCard
                  key={framework.id}
                  framework={framework}
                  onClick={() => handleFrameworkClick(framework.id)}
                />
              ))}
            </div>

            <div className="text-center">
              <Button 
                variant="outline" 
                onClick={handleViewAllFrameworks}
                data-testid="button-view-all-frameworks"
              >
                Explore All Frameworks
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Writing */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Latest Writing
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Insights and lessons learned from product management experiences
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {blogPosts.map((post) => (
                <BlogPostCard
                  key={post.id}
                  post={post}
                  onClick={() => handleBlogPostClick(post.id)}
                />
              ))}
            </div>

            <div className="text-center">
              <Button 
                variant="outline" 
                onClick={handleViewAllWriting}
                data-testid="button-view-all-writing"
              >
                Read All Articles
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}