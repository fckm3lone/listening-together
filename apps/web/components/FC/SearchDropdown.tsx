"use client";

import React, { FC, useEffect, useMemo, useRef, useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Popover, PopoverAnchor, PopoverContent } from "../ui/popover";
import { Plus, Search, X } from "lucide-react";
import { ScrollArea } from "../ui/scroll-area";
import { useYoutubeSearch } from "@/hooks/useYoutubeSearch";
import { useMediaQuery } from "@/hooks/useMediaQuery";

interface SearchResult {
  id: string;
  title: string;
  channelTitle: string;
  thumbnail: string;
  duration: string;
}

interface SearchDropdownProps {
  onAddToQueue: (trackId: string) => void;
  addLoading: boolean;
}

export const SearchDropdown: FC<SearchDropdownProps> = ({
  onAddToQueue,
  addLoading,
}) => {
  const { term, setTerm, items, loading } = useYoutubeSearch();
  const isDesktop = useMediaQuery("(min-width: 560px)");

  const [open, setOpen] = useState(false);
  const [termInput, setTermInput] = useState(term);

  const results: SearchResult[] = useMemo(
    () =>
      (items ?? []).map((v: any) => ({
        id: v.id,
        title: v.title,
        channelTitle: v.channelTitle,
        thumbnail: v.thumbnailUrl ?? "",
        duration:
          v.durationSec != null
            ? `${Math.floor(v.durationSec / 60)}:${String(v.durationSec % 60).padStart(2, "0")}`
            : "",
      })),
    [items],
  );

  const setQuery = setTerm;
  const isSearching = loading;

  const inputRef = useRef<HTMLInputElement>(null);

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
  };

  useEffect(() => {
    if (!term.trim()) {
      setOpen(false);
      return;
    }
    if (results.length > 0) setOpen(true);
  }, [term, results.length]);

  const handleSearch = () => {
    if (!termInput.trim()) return;
    setTerm(termInput);
    setOpen(true);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleAddTrack = (result: SearchResult) => {
    if (!onAddToQueue) return;
    onAddToQueue(result.id);
  };

  const clearSearch = () => {
    setTermInput("");
    setQuery("");
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverAnchor asChild>
        <div className="relative w-full max-w-md">
          <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
          <Input
            value={termInput}
            onChange={(e) => setTermInput(e.target.value)}
            onKeyDown={handleKeyPress}
            ref={inputRef}
            onFocus={() => termInput.trim() && setOpen(true)}
            placeholder="Search for music..."
            className="bg-input/50 border-border hover:bg-input/80 active:bg-input/90 hover:shadow-primary/30 rounded-xl pr-20 pl-10 transition-shadow duration-300 hover:shadow-md/90"
          />
          {termInput && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={clearSearch}
              className="absolute top-1/2 right-10 h-7 w-7 -translate-y-1/2 rounded-lg"
            >
              <X className="h-3 w-3" />
            </Button>
          )}
          <Button
            onClick={handleSearch}
            disabled={isSearching || !termInput.trim()}
            size="sm"
            className="bg-primary hover:bg-primary/90 absolute top-1/2 right-1 h-7 -translate-y-1/2 rounded-lg px-3"
          >
            <Search className="h-3 w-3" />
          </Button>
        </div>
      </PopoverAnchor>
      <PopoverContent
        className="bg-card/50 border-primary/50 sm:border-border lg:[55vw] shadow-primary/20 sm:shadow-card/40 w-[95vw] overflow-hidden rounded-xl border p-0 shadow-xl backdrop-blur-xl min-[540px]:w-[80vw] md:w-[60vw] xl:w-[45vw]"
        align={isDesktop ? "start" : "center"}
        sideOffset={8}
        onOpenAutoFocus={(e) => e.preventDefault()}
        onCloseAutoFocus={(e) => e.preventDefault()}
        onInteractOutside={(e) => {
          const target = e.target as HTMLElement;
          if (
            inputRef.current &&
            (target === inputRef.current || inputRef.current.contains(target))
          ) {
            e.preventDefault();
          }
        }}
      >
        <div className="border-border rounded-xl border-b p-4">
          <h4 className="text-sm font-medium">Search Results</h4>
          <p className="text-muted-foreground mt-1 text-xs">
            {results.length} {results.length === 1 ? "result" : "results"} found
          </p>
        </div>
        <ScrollArea className="sm:h-[min(420px,45vh) h-[min(600px,55vh)] w-full">
          <div className="space-y-1 p-2">
            {results.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Search className="text-muted-foreground/50 mb-3 h-12 w-12" />
                <p className="text-muted-foreground text-sm">No results</p>
                <p className="text-muted-foreground/70 mt-1 text-xs">
                  Search for music to get started
                </p>
              </div>
            ) : (
              results.map((result) => (
                <div
                  key={result.id}
                  className="hover:bg-accent/50 group flex items-center gap-3 rounded-xl p-3 transition-colors"
                >
                  {result.thumbnail ? (
                    <img
                      src={result.thumbnail}
                      alt={result.title}
                      className="h-16 w-24 shrink-0 rounded-md object-cover"
                    />
                  ) : (
                    <div className="bg-muted h-16 w-24 shrink-0 rounded-md" />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-1 text-sm font-medium">
                      {result.title}
                    </p>
                    <p className="text-muted-foreground mt-1 text-xs">
                      {result.channelTitle}
                    </p>
                    <p className="text-muted-foreground mt-1 text-xs">
                      {result.duration}
                    </p>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => onAddToQueue(result.id)}
                    disabled={addLoading}
                    className="bg-primary hover:bg-primary/50 rounded-lg transition-all group-hover:opacity-100 disabled:opacity-0 group-hover:disabled:opacity-100 xl:opacity-0"
                  >
                    <Plus className="h-4 w-4 lg:mr-1" />
                    <div className="hidden lg:block">Add</div>
                  </Button>
                </div>
              ))
            )}
          </div>
        </ScrollArea>
      </PopoverContent>
    </Popover>
  );
};
