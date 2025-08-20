import React from 'react';
import { MDXProvider } from '@mdx-js/react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';

const components = {
  // Customize markdown components here
  h1: (props: any) => <h1 className="text-4xl font-bold mb-6" {...props} />,
  h2: (props: any) => <h2 className="text-3xl font-bold mt-8 mb-4" {...props} />,
  p: (props: any) => <p className="mb-4 text-gray-700 leading-relaxed" {...props} />,
  a: (props: any) => <a className="text-blue-600 hover:underline" {...props} />,
  ul: (props: any) => <ul className="list-disc pl-6 mb-4" {...props} />,
  ol: (props: any) => <ol className="list-decimal pl-6 mb-4" {...props} />,
  code: (props: any) => (
    <code className="bg-gray-100 px-2 py-1 rounded text-sm font-mono" {...props} />
  ),
  pre: (props: any) => (
    <pre className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto my-6" {...props} />
  ),
};

interface BlogLayoutProps {
  meta: {
    title: string;
    date: string;
    description: string;
    tags?: string[];
    cover?: string;
  };
  children: React.ReactNode;
}

export const BlogLayout: React.FC<BlogLayoutProps> = ({ meta, children }) => {
  return (
    <article className="max-w-4xl mx-auto px-4 py-12">
      <header className="mb-12">
        <Link 
          to="/" 
          className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-8"
        >
          ← Back to home
        </Link>
        
        <div className="mb-6">
          {meta.tags?.map((tag) => (
            <span 
              key={tag} 
              className="inline-block bg-gray-100 text-gray-700 text-sm px-3 py-1 rounded-full mr-2 mb-2"
            >
              {tag}
            </span>
          ))}
        </div>
        
        <h1 className="text-5xl font-bold mb-4">{meta.title}</h1>
        
        <div className="flex items-center text-gray-500">
          <time dateTime={meta.date}>
            {format(new Date(meta.date), 'MMMM d, yyyy')}
          </time>
        </div>
        
        {meta.cover && (
          <div className="mt-8 rounded-xl overflow-hidden">
            <img 
              src={meta.cover} 
              alt={meta.title} 
              className="w-full h-auto object-cover"
            />
          </div>
        )}
      </header>
      
      <div className="prose lg:prose-xl max-w-none">
        <MDXProvider components={components}>
          {children}
        </MDXProvider>
      </div>
      
      <footer className="mt-16 pt-8 border-t border-gray-200">
        <p className="text-gray-600">
          Thanks for reading! If you have any questions or feedback, feel free to reach out.
        </p>
      </footer>
    </article>
  );
};

export default BlogLayout;
