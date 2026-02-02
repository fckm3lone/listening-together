// src/components/YoutubeBlockedOverlay.tsx
"use client";

import { Button } from "@/components/ui/button";

export function YoutubeBlockedOverlay(props: {
  checking?: boolean;
  onRetry?: () => void;
  onReload?: () => void;
}) {
  const { checking, onRetry, onReload } = props;

  return (
    <div className="bg-card/60 border-border flex h-full w-full flex-col items-center justify-center gap-4 rounded-2xl border p-6 text-center backdrop-blur-xl">
      <div className="text-lg font-semibold">YouTube is unavailable</div>
      <p className="text-muted-foreground max-w-md text-sm">
        It looks like YouTube is blocked or has given away the “confirm you are not a
        bot" page. Turn on the <span className="text-primary">VPN </span> and click
        <span className="text-primary"> Reload</span>. If you logged in without a
        VPN, try opening the site incognito.
      </p>

      <div className="flex gap-3">
        <Button onClick={onReload} disabled={checking}>
          Reload
        </Button>
        <Button variant="secondary" onClick={onRetry} disabled={checking}>
          {checking ? "Checking..." : "Retry check"}
        </Button>
      </div>

      <p className="text-muted-foreground text-xs">
        If it doesn't help, clear the cookies for YouTube or try another browser.
      </p>
    </div>
  );
}
