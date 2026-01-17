"use client"

import React, { FC, useRef, useState } from 'react'
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Popover, PopoverAnchor, PopoverContent } from './ui/popover';
import { Plus, Search, X } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';


interface SearchResult {
  id: string;
  title: string;
  channelTitle: string;
  thumbnail: string;
  duration: string;
}

interface SearchDropdownProps {
  onAddToQueue?: (video:SearchResult)=>void
}

export const SearchDropdown: FC<SearchDropdownProps> = ({ onAddToQueue }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [open, setOpen] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
  };

  const handleSearch = async () => {
    if (!query.trim()) return;
    
    setIsSearching(true);
    
    // Mock search results - replace with actual YouTube API call
    setTimeout(() => {
      const mockResults: SearchResult[] = [
        {
          id: 'dQw4w9WgXcQ',
          title: 'Rick Astley - Never Gonna Give You Up (Official Video)',
          channelTitle: 'Rick Astley',
          thumbnail: 'https://i.ytimg.com/vi/dQw4w9WgXcQ/mqdefault.jpg',
          duration: '3:33'
        },
        {
          id: '9bZkp7q19f0',
          title: 'PSY - GANGNAM STYLE(강남스타일) M/V',
          channelTitle: 'officialpsy',
          thumbnail: 'https://i.ytimg.com/vi/9bZkp7q19f0/mqdefault.jpg',
          duration: '4:13'
        },
        {
          id: 'kJQP7kiw5Fk',
          title: 'Luis Fonsi - Despacito ft. Daddy Yankee',
          channelTitle: 'Luis Fonsi',
          thumbnail: 'https://i.ytimg.com/vi/kJQP7kiw5Fk/mqdefault.jpg',
          duration: '4:42'
        },
        {
          id: 'JGwWNGJdvx8',
          title: 'Ed Sheeran - Shape of You (Official Video)',
          channelTitle: 'Ed Sheeran',
          thumbnail: 'https://i.ytimg.com/vi/JGwWNGJdvx8/mqdefault.jpg',
          duration: '3:53'
        }
      ];
      setResults(mockResults);
      setIsSearching(false);
      setOpen(true);
    }, 500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleAddTrack = (result: SearchResult) => {
    if (!onAddToQueue) return
    onAddToQueue(result);
    
  };

  const clearSearch = () => {
    setQuery('');
    setResults([]);
  };

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverAnchor asChild>
        <div className="relative w-full max-w-md ">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyPress}
            ref={inputRef}
            onFocus={() => setOpen(true)}
            placeholder="Search for music..."
            className="pl-10 pr-20 bg-input/50 border-border hover:bg-input/80 active:bg-input/90 transition-shadow duration-300 rounded-xl hover:shadow-md/90 hover:shadow-primary/30"
          />
          {query && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={clearSearch}
              className="absolute right-10 top-1/2 -translate-y-1/2 h-7 w-7 rounded-lg"
            >
              <X className="h-3 w-3" />
            </Button>
          )}
          <Button
            onClick={handleSearch}
            disabled={isSearching || !query.trim()}
            size="sm"
            className="absolute right-1 top-1/2 -translate-y-1/2 h-7 px-3 bg-primary hover:bg-primary/90 rounded-lg"
          >
            <Search className="h-3 w-3" />
          </Button>
        </div>
      </PopoverAnchor>
      <PopoverContent 
        className="w-150 p-0 bg-card/50 backdrop-blur-xl border-border shadow-2xl rounded-xl" 
        align="start"
        sideOffset={8}
        onOpenAutoFocus={(e)=>e.preventDefault()}
        onCloseAutoFocus={(e) => e.preventDefault()}
        onInteractOutside={(e) => {
          const target = e.target as HTMLElement;
          if (inputRef.current && (target === inputRef.current || inputRef.current.contains(target))) {
            e.preventDefault();
          }
        }}
      >
        <div className="p-4 border-b border-border rounded-xl">
          <h4 className="font-medium text-sm">Search Results</h4>
          <p className="text-xs text-muted-foreground mt-1">
            {results.length} {results.length === 1 ? 'result' : 'results'} found
          </p>
        </div>
        <ScrollArea className="max-h-100">
          <div className="p-2 space-y-1">
            {results.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Search className="h-12 w-12 text-muted-foreground/50 mb-3" />
                <p className="text-sm text-muted-foreground">No results yet</p>
                <p className="text-xs text-muted-foreground/70 mt-1">
                  Search for music to get started
                </p>
              </div>
            ) : (
              results.map((result:any) => (
                <div
                  key={result.id}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-accent/50 transition-colors group"
                >
                  <img 
                    src={result.thumbnail} 
                    alt={result.title}
                    className="w-24 h-16 rounded-md object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm line-clamp-1">{result.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{result.channelTitle}</p>
                    <p className="text-xs text-muted-foreground mt-1">{result.duration}</p>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => handleAddTrack(result)}
                    className="rounded-lg opacity-0 group-hover:opacity-100 transition-opacity bg-primary hover:bg-primary/90"
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    Add
                  </Button>
                </div>
              ))
            )}
          </div>
        </ScrollArea>
      </PopoverContent>
    </Popover>
  );
}