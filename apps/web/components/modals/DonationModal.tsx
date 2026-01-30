"use client";

import { FC, useMemo } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Button } from "../ui/button";

interface DonationModalProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export const DonationModal: FC<DonationModalProps> = ({ isOpen, setIsOpen }) => {
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="bg-primary/10 border-border rounded-2xl backdrop-blur-xl sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="mx-auto text-xl">Donation</DialogTitle>
        </DialogHeader>
        <DonationBody />
      </DialogContent>
    </Dialog>
  );
};

function DonationBody() {
  const donateUrl = useMemo(() => process.env.NEXT_PUBLIC_DONATE_URL || "", []);

  const open = (url: string) => {
    if (!url) return;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="space-y-5">
      <p className="text-foreground text-sm">
        If you enjoy the project and want to support development:
      </p>

      <ul className="text-foreground/80 space-y-2 text-sm">
        <li>⭐ Share it with a friend</li>
        <li>🐛 Report bugs / suggest features</li>
        <li>💸 Donate to keep the server running</li>
      </ul>

      <div className="border-border bg-card/40 hidden flex-col items-center gap-2 rounded-2xl border p-4 backdrop-blur-xl md:flex">
        <p className="text-foreground/80 text-center text-xs">
          Scan the QR code with your banking app
        </p>

        <button
          type="button"
          onClick={() => open(donateUrl)}
          disabled={!donateUrl}
          className="border-border bg-background/40 hover:bg-background/60 rounded-xl border p-2 transition disabled:opacity-50"
          title={donateUrl ? "Open donation link" : "Set NEXT_PUBLIC_DONATE_URL"}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/qrCode.png"
            alt="Donation QR"
            className="h-44 w-44 rounded-lg object-contain"
          />
        </button>
      </div>

      <div className="bg-border rouned-lg h-px w-full" />

      <div className="flex flex-col gap-2">
        <Button
          variant="default"
          className="hover:bg-primary/60 w-full rounded-lg"
          onClick={() => open(donateUrl)}
          disabled={!donateUrl}
        >
          Support Stereo Tunes
        </Button>
      </div>
    </div>
  );
}
