
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import VideoCard from './components/VideoCard';
import VideoPlayer from './components/VideoPlayer';
import VideoGenerator from './components/VideoGenerator';
import { Video, Category } from './types';
import { MOCK_VIDEOS } from './constants';
import { semanticSearch } from './services/geminiService';

const CATEGORIES: string[] = ['All', 'SSC Physics', 'SSC Math', 'HSC Physics', 'HSC Chemistry', 'ICT', 'Admission'];

const App: React.FC = () => {
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [displayedVideos, setDisplayedVideos] = useState<Video[]>(MOCK_VIDEOS);
  const [isSearching, setIsSearching] = useState(false);
  const [isGeneratorOpen, setIsGeneratorOpen] = useState(false);

  useEffect(() => {
    if (activeCategory === 'All') {
      setDisplayedVideos(MOCK_VIDEOS);
    } else {
      setDisplayedVideos(MOCK_VIDEOS.filter(v => v.category === activeCategory));
    }
  }, [activeCategory]);

  const handleSearch = async (query: string) => {
    if (!query.trim()) {
      setDisplayedVideos(MOCK_VIDEOS);
      return;
    }
    
    setIsSearching(true);
    // Semantic search using Gemini
    const videoDataForAI = JSON.stringify(MOCK_VIDEOS.map(v => ({ id: v.id, title: v.title, description: v.description })));
    const relevantIds = await semanticSearch(query, videoDataForAI);
    
    if (relevantIds && relevantIds.length > 0) {
      setDisplayedVideos(MOCK_VIDEOS.filter(v => relevantIds.includes(v.id)));
    } else {
      // Fallback to simple local keyword search
      setDisplayedVideos(MOCK_VIDEOS.filter(v => 
        v.title.toLowerCase().includes(query.toLowerCase()) || 
        v.description.toLowerCase().includes(query.toLowerCase())
      ));
    }
    setIsSearching(false);
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f]">
      <Header 
        onSearch={handleSearch} 
        onOpenGenerator={() => setIsGeneratorOpen(true)}
      />
      <Sidebar />
      
      <main className={`pt-14 ${selectedVideo ? 'lg:pl-0' : 'lg:pl-[240px]'} transition-all duration-300`}>
        {!selectedVideo ? (
          <div className="flex flex-col gap-4 p-4">
            {/* Category Chips */}
            <div className="flex gap-3 overflow-x-auto pb-2 sticky top-14 bg-[#0f0f0f] z-40 no-scrollbar">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                    activeCategory === cat ? 'bg-white text-black' : 'bg-[#272727] text-white hover:bg-[#3f3f3f]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Video Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-10 mt-2">
              {isSearching ? (
                <div className="col-span-full py-20 flex flex-col items-center justify-center gap-4 text-[#aaaaaa]">
                  <div className="w-12 h-12 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
                  <p className="text-lg font-medium">Gemini is searching for lessons...</p>
                </div>
              ) : displayedVideos.length > 0 ? (
                displayedVideos.map(video => (
                  <VideoCard 
                    key={video.id} 
                    video={video} 
                    onClick={setSelectedVideo}
                  />
                ))
              ) : (
                <div className="col-span-full py-20 text-center text-[#aaaaaa]">
                  <p className="text-xl">কোনো ভিডিও পাওয়া যায়নি।</p>
                </div>
              )}
            </div>
          </div>
        ) : (
          <VideoPlayer video={selectedVideo} onBack={() => setSelectedVideo(null)} />
        )}
      </main>

      {/* Floating Back Button for Video View */}
      {selectedVideo && (
        <button 
          onClick={() => setSelectedVideo(null)}
          className="fixed bottom-6 right-6 bg-white text-black w-14 h-14 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50 group"
        >
          <svg className="w-6 h-6 rotate-180 group-hover:-translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 24 24"><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/></svg>
        </button>
      )}

      <VideoGenerator 
        isOpen={isGeneratorOpen} 
        onClose={() => setIsGeneratorOpen(false)} 
      />
    </div>
  );
};

export default App;
