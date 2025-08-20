import React from 'react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';

interface BlogPost {
  slug: string;
  meta: {
    title: string;
    date: string;
    description: string;
    tags?: string[];
    cover?: string;
  };
}

interface BlogListProps {
  posts: BlogPost[];
}

export const BlogList: React.FC<BlogListProps> = ({ posts }) => {
  if (posts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No blog posts found.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 bg-gray-900 min-h-screen">
      <h1 className="text-5xl font-bold mb-12 text-center text-red-600 font-serif tracking-tight">MINISTRY OF TRUTH</h1>
      <h2 className="text-2xl text-center text-gray-300 mb-8 font-mono">DAILY PROCLAMATIONS</h2>
      
      <div className="space-y-8 border-t-2 border-red-800 pt-8">
        {posts.map((post) => (
          <article 
            key={post.slug}
            className="bg-gray-800 hover:bg-gray-750 transition-colors duration-300 border-l-4 border-red-700 p-6 shadow-inner"
          >
            <Link to={`/blog/${post.slug}`} className="block group">
              {post.meta.cover && (
                <div className="mb-6 overflow-hidden border-2 border-gray-700 hover:border-red-600 transition-colors duration-300">
                  <img 
                    src={post.meta.cover} 
                    alt={post.meta.title}
                    className="w-full h-64 object-cover transform group-hover:scale-105 transition-transform duration-500"
                    style={{filter: 'sepia(50%) saturate(1.2) contrast(1.1)'}}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              )}
              
              <div className="flex flex-wrap gap-2 mb-4">
                {post.meta.tags?.map((tag) => (
                  <span 
                    key={tag}
                    className="text-xs font-bold uppercase tracking-wider bg-red-900/50 text-red-300 px-3 py-1 border border-red-800 hover:bg-red-800/70 transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              
              <h2 className="text-2xl font-bold text-gray-100 mb-3 font-serif group-hover:text-red-400 transition-colors">
                <span className="bg-black/30 px-1">{post.meta.title.toUpperCase()}</span>
              </h2>
              <p className="text-gray-300 mb-4 leading-relaxed font-mono text-sm">
                {post.meta.description}
              </p>
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-gray-400 border-l-2 border-red-700 pl-2">
                  {format(new Date(post.meta.date), 'dd.MM.yyyy')}
                </span>
                <span className="text-xs font-bold text-red-400 bg-black/30 px-2 py-1">
                  READ FULL REPORT →
                </span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
};

export default BlogList;
