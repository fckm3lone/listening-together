"use client";
import { makeApolloClient } from "@/lib/apollo";
import { ApolloProvider } from "@apollo/client/react";
import { ReactNode, useMemo } from "react";
import { Toaster } from "react-hot-toast";

export default function Providers({ children }: { children: ReactNode }) {
  const client = useMemo(() => makeApolloClient(), []);
  return (
    <ApolloProvider client={client}>
      {children}
      <Toaster
        position="bottom-center"
        toastOptions={{
          style: {
            borderRadius: "2rem",
            fontSize: "clamp(10px, 12px, 14px)",
            color: "var(--primary-foreground)",
            padding: "4px 10px",
            backgroundColor: "color-mix(in oklch, var(--primary) 10%, transparent)",
            border: "2px",
            borderColor: "var(--border)",
          },
          iconTheme: {
            primary: "transparent)",
            secondary: "transparent",
          },
          success: {
            iconTheme: {
              primary: "color-mix(in oklch, var(--primary) 100%, transparent)",
              secondary: "white",
            },
          },
          error: {
            iconTheme: {
              primary: "color-mix(in oklch, var(--accent) 100%, transparent)",
              secondary: "white",
            },
          },
        }}
      />
    </ApolloProvider>
  );
}
