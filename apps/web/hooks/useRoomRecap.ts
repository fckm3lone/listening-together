import { useLazyQuery, useMutation } from "@apollo/client/react";
import {
  RoomRecapDocument,
  type RoomRecapQuery,
  type RoomRecapQueryVariables,
  PlayTrackAtDocument,
} from "@/graphql/generated";
import { useProfileStore } from "@/stores/profile.store";

export function useRoomRecap(code?: string) {
  const guestId = useProfileStore((s) => s.guestId);

  const [loadRecap, recapQ] = useLazyQuery<RoomRecapQuery, RoomRecapQueryVariables>(
    RoomRecapDocument,
    {
      fetchPolicy: "cache-first", // если уже грузили — открытие мгновенное
      nextFetchPolicy: "cache-first",
      notifyOnNetworkStatusChange: true,
    },
  );

  const [playTrackAt] = useMutation(PlayTrackAtDocument);

  const playMoment = async (trackId: string, bucketStartMs: number) => {
    if (!code || !guestId) return;
    await playTrackAt({
      variables: { input: { code, guestId, trackId, positionMs: bucketStartMs } },
    });
  };

  return {
    loadRecap,
    query: recapQ,
    recap: recapQ.data?.roomRecap ?? null,
    playMoment,
  };
}
