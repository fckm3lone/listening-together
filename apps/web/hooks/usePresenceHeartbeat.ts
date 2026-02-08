import { MarkOfflineDocument, PresenceHeartbeatDocument } from "@/graphql/generated";
import { useProfileStore } from "@/stores/profile.store";
import { useMutation } from "@apollo/client/react";
import { useEffect, useMemo } from "react";

export const usePresenceHeartbeat = (code: string) => {
  const guestId = useProfileStore((state) => state.guestId);
  const [beat] = useMutation(PresenceHeartbeatDocument);
  const [markOffline] = useMutation(MarkOfflineDocument);
  const variables = useMemo(() => ({ input: { code, guestId } }), [code, guestId]);

  useEffect(() => {
    if (!code || !guestId) return;
    let stopped = false;
    let offlineTimeout: ReturnType<typeof setTimeout> | null = null;

    const send = async () => {
      if (stopped) return;
      await beat({ variables: { input: { code, guestId } } });
    };

    send();

    const interval = setInterval(send, 15000);

    const onVis = () => {
      if (!document.hidden) {
        stopped = false;
        if (offlineTimeout) {
          clearTimeout(offlineTimeout);
          offlineTimeout = null;
        }
        send();
      } else {
        stopped = true;
        if (offlineTimeout) clearTimeout(offlineTimeout);
        offlineTimeout = setTimeout(() => {
          markOffline({ variables });
        }, 3500);
      }
    };

    document.addEventListener("visibilitychange", onVis);

    return () => {
      stopped = true;
      clearInterval(interval);
      document.removeEventListener("visibilitychange", onVis);
      if (offlineTimeout) clearTimeout(offlineTimeout);
    };
  }, [code, guestId, beat, markOffline, variables]);
};
