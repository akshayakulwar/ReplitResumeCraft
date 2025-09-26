import { BlogPostCard } from '../BlogPostCard';
import { blogPosts } from '@shared/portfolio-data';

export default function BlogPostCardExample() {
  const handleClick = (title: string) => {
    console.log(`Clicked on blog post: ${title}`);
  };

  return (
    <div className="p-6 space-y-6">
      <h3 className="text-lg font-semibold">Blog Post Card Examples</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogPosts.map((post) => (
          <BlogPostCard
            key={post.id}
            post={post}
            onClick={() => handleClick(post.title)}
          />
        ))}
      </div>
    </div>
  );
}