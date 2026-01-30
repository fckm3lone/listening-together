import React, { FC } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";

interface AboutModalProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export const AboutModal: FC<AboutModalProps> = ({ isOpen, setIsOpen }) => {
  return (
    <Dialog
      open={isOpen}
      onOpenChange={() => {
        setIsOpen(false);
      }}
    >
      <DialogContent className="bg-primary/10 border-border rounded-2xl backdrop-blur-xl sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="mx-auto text-xl">About</DialogTitle>
        </DialogHeader>
        <div className="space-y-5">
          <div className="bg-border rouned-lg mb-5 h-px w-full" />

          <p className="text-foreground text-sm">
            Stereo Tunes is a lightweight “listen together” web app. Create a room,
            queue up tracks, chat in real-time, and stay synced with your friends.
          </p>

          <p className="text-foreground text-sm">
            This project is built for fun and entertainment — focused on speed,
            simplicity, and a clean real-time experience.
          </p>

          <p className="text-foreground text-md text-center">Enjoy the app!😁</p>
        </div>
      </DialogContent>
    </Dialog>
  );
};
