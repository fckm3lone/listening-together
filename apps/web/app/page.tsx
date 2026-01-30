"use client";

import { Footer, Header, RoomRoot, RoomStart } from "@/sections";
import Silk from "@/components/decor/Silk";
import { useRoomSessionStore } from "@/stores/roomSession.store";
import { useQueueActions } from "@/hooks/useQueueActions";

export default function Home() {
  const hydrated = useRoomSessionStore((s) => s.hydrated);
  const roomCode = useRoomSessionStore((s) => s.roomCode);

  if (!hydrated) return null;

  return (
    <div className="relative grid min-h-screen grid-rows-[auto_1fr_auto]">
      <div className="absolute -z-10 h-full w-screen">
        <Silk
          speed={4}
          scale={0.4}
          color="#401ECF"
          noiseIntensity={2}
          rotation={0}
        />
      </div>
      <div className="absolute -z-10 h-full w-screen">
        <Silk
          speed={4}
          scale={0.4}
          color="#401ECF"
          noiseIntensity={2}
          rotation={0}
        />
      </div>

      <Header />
      {!roomCode ? <RoomStart /> : <RoomRoot code={roomCode} />}

      <Footer />
    </div>
  );
}
