import React from 'react';
import { useStore } from '../store/useStore';
import { User, Newspaper, MapPin } from 'lucide-react';

interface SearchResultsProps {
  query: string;
  onClose: () => void;
}

export default function SearchResults({ query, onClose }: SearchResultsProps) {
  const { posts } = useStore();

  const filteredPosts = posts.filter(post => 
    post.title.toLowerCase().includes(query.toLowerCase()) ||
    post.content.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-gray-200 max-h-96 overflow-y-auto">
      <div className="p-4 space-y-4">
        {filteredPosts.length > 0 ? (
          filteredPosts.map(post => (
            <div
              key={post.id}
              className="flex items-start space-x-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
            >
              <Newspaper className="w-5 h-5 text-blue-500 mt-1" />
              <div>
                <h4 className="font-medium">{post.title}</h4>
                <p className="text-sm text-gray-600 truncate">{post.content}</p>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center text-gray-500 py-4">
            No results found for "{query}"
          </div>
        )}
      </div>
    </div>
  );
}