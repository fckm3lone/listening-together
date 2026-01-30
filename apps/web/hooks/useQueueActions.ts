import {
  AddToQueueDocument,
  NextAndSetTrackDocument,
  RemoveFromQueueDocument,
  SetCurrentTrackDocument,
  type RoomStateQueryVariables,
} from "@/graphql/generated";
import { updateRoomStateCache } from "@/lib/room-session/room-cache";
import { useProfileStore } from "@/stores/profile.store";
import { useApolloClient, useMutation } from "@apollo/client/react";

export const useQueueActions = (code?: string) => {
  const guestId = useProfileStore((s) => s.guestId);
  const client = useApolloClient();

  const [addToQueueMut, addState] = useMutation(AddToQueueDocument);
  const [removeFromQueueMut, removeState] = useMutation(RemoveFromQueueDocument);
  const [nextAndSetTrackMut, nextState] = useMutation(NextAndSetTrackDocument);
  const [setCurrentTrackMut, setTrackSatte] = useMutation(SetCurrentTrackDocument);

  const disabled = !code || !guestId;

  const add = async (trackId: string) => {
    if (disabled) return;
    await addToQueueMut({
      variables: {
        input: { code, guestId, trackId },
      },
    });
  };

  const remove = async (queueItemId: string) => {
    if (disabled) return;
    await removeFromQueueMut({
      variables: {
        input: { code, guestId, queueItemId },
      },
    });
  };

  const playTrack = async (
    trackId: string,
    queueItemId?: string,
    positionMs = 0,
  ) => {
    if (disabled) return;
    await setCurrentTrackMut({
      variables: {
        input: { code, guestId, trackId, positionMs },
      },
    });
    if (queueItemId) {
      await removeFromQueueMut({
        variables: {
          input: { code, guestId, queueItemId },
        },
      });
    }
  };

  const playNext = async (autoPlay = true) => {
    if (disabled) return;
    const res = await nextAndSetTrackMut({
      variables: {
        input: { code, guestId, autoPlay },
      },
    });
    const payload = res.data?.nextAndSetTrack;
    if (!payload) return;
    const variables = { code } as RoomStateQueryVariables;
    updateRoomStateCache(client, variables, (prev) => ({
      ...prev,
      roomState: {
        ...prev.roomState,
        playback: payload.playback ?? prev.roomState.playback,
        room: payload.room
          ? { ...prev.roomState.room, ...payload.room }
          : prev.roomState.room,
      },
    }));
  };

  return {
    add,
    remove,
    playNext,
    playTrack,
    playTrackLoading: setTrackSatte.loading,
    loading: addState.loading || removeState.loading || nextState.loading,
    addLoading: addState.loading,
    removeLoading: removeState.loading,
    nextState: nextState.loading,
    error: addState.error ?? removeState.error ?? nextState.error,
  };
};
