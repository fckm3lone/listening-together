// src/room/session/room-cache.ts
import type { ApolloClient, NormalizedCacheObject } from "@apollo/client";
import type { RoomStateQuery, RoomStateQueryVariables } from "@/graphql/generated";
import { RoomStateDocument } from "@/graphql/generated";

export function updateRoomStateCache(
  client: ApolloClient,
  variables: RoomStateQueryVariables,
  updater: (prev: RoomStateQuery) => RoomStateQuery,
) {
  client.cache.updateQuery<RoomStateQuery, RoomStateQueryVariables>(
    { query: RoomStateDocument, variables },
    (prev) => {
      if (!prev?.roomState) return prev;
      return updater(prev);
    },
  );
}
