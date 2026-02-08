import React, { FC } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";

interface UpdateModalProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export const UpdateModal: FC<UpdateModalProps> = ({ isOpen, setIsOpen }) => {
  return (
    <Dialog open={isOpen} onOpenChange={() => setIsOpen(false)}>
      <DialogContent className="bg-primary/10 border-border rounded-2xl backdrop-blur-xl sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="mx-auto text-xl">Update</DialogTitle>
        </DialogHeader>

        <div className="space-y-5">
          <div className="bg-border rouned-lg mb-5 h-px w-full" />

          <div className="space-y-2">
            <p className="text-foreground font-medium">What’s new</p>
            <ul className="text-foreground/80 list-disc space-y-1 pl-5 text-sm">
              <li>
                <span className="font-medium">Reactions:</span> React live — moments
                instantly appear on timeline
              </li>
              <li>
                <span className="font-medium">Timeline moments:</span> Click any
                moment to jump to that time
              </li>
              <li>
                <span className="font-medium">Room Recap:</span> Highlights, best
                tracks, and top members
              </li>
              <li>
                <span className="font-medium">Live chat:</span> Now shows reactions,
                track events, joins & leaves
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <p className="text-foreground font-medium">How it works</p>
            <ul className="text-foreground/80 list-disc space-y-1 pl-5 text-sm">
              <li>Add a track to the queue and start playback</li>
              <li>Tap a reaction while listening — it appears instantly</li>
              <li>Your reactions get saved as clickable timeline moments</li>
              <li>Open Room Recap to replay the best highlights</li>
            </ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
