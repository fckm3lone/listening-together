import { AboutModal } from "@/components/modals/AboutModal";
import { DonationModal } from "@/components/modals/DonationModal";
import { GuideModal } from "@/components/modals/GuideModal";
import { Container } from "@/components/shared/Container";
import { Headphones, Heart } from "lucide-react";
import Link from "next/link";
import React, { FC, useState } from "react";

interface FooterProps {}

export const Footer: FC<FooterProps> = ({}) => {
  const [isOpenGuide, setIsOpenGuide] = useState(false);
  const [isOpenAbout, setIsOpenAbout] = useState(false);
  const [isOpenDonation, setIsOpenDonation] = useState(false);

  return (
    <div className="bg-card/80 border-border mt-20 h-fit border-t backdrop-blur-xl">
      <Container className="flex flex-col items-center justify-between gap-8 py-5 sm:flex-row sm:gap-0">
        <div className="flex flex-col items-center gap-4 sm:items-start">
          <div className="flex items-center gap-2">
            <div className="shadow-primary/15 border-primary flex h-8 w-8 items-center justify-center rounded-full border shadow-lg">
              <img
                src="/logo-primary.svg"
                alt="Stereo Tunes Logo"
                className="bg-primary-foreground text-primary-foreground h-5 w-5 bg-clip-text"
              />
            </div>
            <h1 className="from-primary to-accent text-shadow-primary/10 bg-linear-to-r bg-clip-text text-xl font-semibold text-transparent text-shadow-md">
              Stereo Tunes
            </h1>
          </div>

          <p className="text-foreground/80 flex flex-row items-center gap-1 text-sm">
            A service created with
            <span>{<Heart className="text-primary h-4 w-4" />}</span>
            by{" "}
            <Link
              target="_blank"
              href="https://www.instagram.com/hilensss/"
              className="from-primary to-accent via-primary hover:from-primary bg-linear-to-r bg-clip-text text-transparent hover:scale-105"
            >
              hilensss
            </Link>
          </p>

          <p className="text-muted-foreground flex flex-row items-center gap-1 text-xs">
            © {new Date().getFullYear()} Stereo Tunes
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row">
          <p
            className="text-foreground/80 pointer-cursor cursor-pointer text-sm hover:scale-105"
            onClick={() => {
              setIsOpenGuide(true);
            }}
          >
            Guide
          </p>
          <p
            className="text-foreground/80 cursor-pointer text-sm hover:scale-105"
            onClick={() => {
              setIsOpenAbout(true);
            }}
          >
            About
          </p>
          <p
            className="text-foreground/80 cursor-pointer text-sm hover:scale-105"
            onClick={() => {
              setIsOpenDonation(true);
            }}
          >
            Donate
          </p>
        </div>

        <GuideModal isOpen={isOpenGuide} setIsOpen={setIsOpenGuide} />
        <AboutModal isOpen={isOpenAbout} setIsOpen={setIsOpenAbout} />
        <DonationModal isOpen={isOpenDonation} setIsOpen={setIsOpenDonation} />
      </Container>
    </div>
  );
};
