import { FC } from "react";

export const PlayeremptyState: FC = ({}) => {
  return (
    <div className="bg-card/60 border-border flex h-full w-full flex-col items-center justify-center gap-4 rounded-2xl border p-6 text-center backdrop-blur-xl">
      <div className="text-lg font-semibold">No track selected</div>
      <p className="text-muted-foreground max-w-md text-sm">
        Add to queue then press <span className="text-primary">"Play Next"</span>{" "}
        button
      </p>
    </div>
  );
};
