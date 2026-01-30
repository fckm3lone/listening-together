"use client";

import { useEffect, useState } from "react";
import { useLazyQuery } from "@apollo/client/react";
import { YoutubeSearchDocument } from "@/graphql/generated";

export function useYoutubeSearch() {
  const [term, setTerm] = useState("");

  const [run, q] = useLazyQuery(YoutubeSearchDocument, {
    fetchPolicy: "network-only",
  });

  const items = q.data?.youtubeSearch?.items ?? [];

  useEffect(() => {
    const t = term.trim();
    if (t.length < 2) return;

    const timer = setTimeout(() => {
      run({
        variables: {
          term: t,
          limit: 30,
          pageToken: null,
          onlyMusic: true,
        },
      });
    }, 250);

    return () => clearTimeout(timer);
  }, [term, run]);

  return {
    term,
    setTerm,
    items,
    loading: q.loading,
    error: q.error,
  };
}
