import React, { FC } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";

interface GuideModalProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export const GuideModal: FC<GuideModalProps> = ({ isOpen, setIsOpen }) => {
  return (
    <Dialog
      open={isOpen}
      onOpenChange={() => {
        setIsOpen(false);
      }}
    >
      <DialogContent className="bg-primary/10 border-border rounded-2xl backdrop-blur-xl sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="mx-auto text-xl">Guide</DialogTitle>
        </DialogHeader>
        <div className="space-y-5">
          <div className="bg-border rouned-lg mb-5 h-px w-full" />

          <div className="space-y-2">
            <p className="text-foreground font-medium">How it works</p>
            <ul className="text-foreground/80 list-disc space-y-1 pl-5 text-sm">
              <li>Create or join a room using a room code</li>
              <li>Search YouTube and add tracks to the queue</li>
              <li>Use “Play Next” to start the next track</li>
              <li>Chat while listening — messages appear instantly</li>
              <li>Presence shows who’s currently online</li>
            </ul>
          </div>

          <div className="space-y-2">
            <p className="text-foreground font-medium">Tips</p>
            <ul className="text-foreground/80 list-disc space-y-1 pl-5 text-sm">
              <li>If autoplay is blocked, tap “Click to start playback” once</li>
              <li>Headphones help keep the experience clean</li>
              <li>If something feels off, a quick seek/play usually re-aligns</li>
            </ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
