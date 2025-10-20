import React from 'react';
import { JobListing, User, SavedSearch, JobSearchQuery } from '../types';

interface MyCareerPageProps {
  user: User;
  favorites: JobListing[];
  onToggleFavorite: (job: JobListing) => void;
  savedSearches: SavedSearch[];
  onRerunSearch: (query: JobSearchQuery) => void;
  onDeleteSearch: (id: string) => void;
}

const MyCareerPage: React.FC<MyCareerPageProps> = ({ 
    user, favorites, onToggleFavorite, 
    savedSearches, onRerunSearch, onDeleteSearch 
}) => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white">Welcome, {user.fullName}!</h1>
        <p className="text-lg text-gray-400 mt-1">This is your personal career hub. Track your saved jobs and searches here.</p>
      </div>
      
      {/* Saved Searches Section */}
      <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700">
        <h2 className="text-2xl font-bold text-white mb-4">Your Saved Searches ({savedSearches.length})</h2>
        {savedSearches.length > 0 ? (
          <div className="space-y-3">
            {savedSearches.map((search) => (
              <div key={search.id} className="bg-gray-800 p-3 rounded-lg border border-gray-700 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white">{search.query.careerField}</p>
                  <p className="text-sm text-gray-400">{search.query.location}</p>
                </div>
                <div className="flex items-center space-x-3">
                   <button
                      onClick={() => onRerunSearch(search.query)}
                      className="px-3 py-2 bg-lime-700/80 text-white rounded-lg hover:bg-lime-600 transition-colors text-sm"
                   >
                      Run Search
                   </button>
                   <button
                      onClick={() => onDeleteSearch(search.id)}
                      className="px-3 py-2 bg-red-800/50 text-red-300 border border-red-700 rounded-lg hover:bg-red-700/50 hover:text-white transition-colors text-sm"
                   >
                      Delete
                   </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-400">You haven't saved any searches yet. Perform a search and click "Save This Search" to add one.</p>
        )}
      </div>

      {/* Saved Jobs Section */}
      <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700">
        <h2 className="text-2xl font-bold text-white mb-4">Your Saved Jobs ({favorites.length})</h2>
        {favorites.length > 0 ? (
          <div className="space-y-4">
            {favorites.map((job) => (
              <div key={job.url} className="bg-gray-800 p-4 rounded-lg border border-gray-700 flex items-center justify-between hover:border-lime-500 transition-colors">
                <div>
                  <h3 className="font-bold text-lg text-white">{job.jobTitle}</h3>
                  <p className="text-md text-gray-400">{job.company} - {job.location}</p>
                </div>
                <div className="flex items-center space-x-3">
                   <a
                      href={job.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors text-sm"
                   >
                      View
                   </a>
                   <button
                      onClick={() => onToggleFavorite(job)}
                      className="px-4 py-2 bg-red-800/50 text-red-300 border border-red-700 rounded-lg hover:bg-red-700/50 hover:text-white transition-colors text-sm"
                   >
                      Remove
                   </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-400">You haven't saved any jobs yet. Start searching and click the star icon to add jobs here!</p>
        )}
      </div>
    </div>
  );
};

export default MyCareerPage;