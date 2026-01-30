import { cn } from "@/lib/utils";
import React, { FC, PropsWithChildren } from "react";

interface ContainerProps {
  className?: string;
}

export const Container: FC<PropsWithChildren<ContainerProps>> = ({
  children,
  className,
}) => {
  return (
    <div
      className={cn("mx-auto max-w-320 px-4 sm:px-8 lg:px-12 2xl:px-0", className)}
    >
      {children}
    </div>
  );
};
