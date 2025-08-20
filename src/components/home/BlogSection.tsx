import React from 'react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';

// Mock data - in a real app, this would come from an API or static files
const recentPosts = [
  {
    slug: 'first-post',
    meta: {
      title: 'Getting Started with MDX',
      date: '2025-08-15',
      description: 'Learn how to use MDX in your React applications',
      tags: ['react', 'mdx', 'webdev'],
      cover: 'https://images.unsplash.com/photo-1633356122544-f134324b6cee?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
    }
  },
  {
    slug: 'second-post',
    meta: {
      title: 'Building a Modern Portfolio',
      date: '2025-08-10',
      description: 'Tips and tricks for creating an impressive developer portfolio',
      tags: ['portfolio', 'design', 'webdev'],
      cover: 'https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
    }
  }
];

export const BlogSection = () => {
  return (
    <section id="blog" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Latest Blog Posts</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Thoughts, tutorials, and insights about web development and design
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {recentPosts.map((post) => (
            <article 
              key={post.slug}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow"
            >
              <Link to={`/blog/${post.slug}`} className="block h-full">
                {post.meta.cover && (
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={post.meta.cover} 
                      alt={post.meta.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}
                
                <div className="p-6">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {post.meta.tags?.slice(0, 2).map((tag) => (
                      <span 
                        key={tag}
                        className="text-xs font-medium bg-gray-100 text-gray-700 px-2.5 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <h3 className="text-xl font-bold mb-2 hover:text-blue-600 transition-colors">
                    {post.meta.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {post.meta.description}
                  </p>
                  
                  <div className="flex items-center text-sm text-gray-500">
                    <time dateTime={post.meta.date}>
                      {format(new Date(post.meta.date), 'MMMM d, yyyy')}
                    </time>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link 
            to="/blog" 
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors"
          >
            View All Posts
            <svg className="ml-2 -mr-1 w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
