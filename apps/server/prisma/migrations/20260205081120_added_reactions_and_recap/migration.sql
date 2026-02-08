-- CreateTable
CREATE TABLE "ReactionEvent" (
    "id" TEXT NOT NULL,
    "roomId" TEXT NOT NULL,
    "guestId" TEXT NOT NULL,
    "trackId" TEXT NOT NULL,
    "emoji" TEXT NOT NULL,
    "trackPosMs" INTEGER NOT NULL,
    "bucketMs" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ReactionEvent_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TrackPlay" (
    "id" TEXT NOT NULL,
    "roomId" TEXT NOT NULL,
    "trackId" TEXT NOT NULL,
    "addedByGuestId" TEXT,
    "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "endedAt" TIMESTAMP(3),

    CONSTRAINT "TrackPlay_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "ReactionEvent_roomId_guestId_createdAt_idx" ON "ReactionEvent"("roomId", "guestId", "createdAt");

-- CreateIndex
CREATE INDEX "ReactionEvent_roomId_trackId_createdAt_idx" ON "ReactionEvent"("roomId", "trackId", "createdAt");

-- CreateIndex
CREATE INDEX "ReactionEvent_roomId_trackId_trackPosMs_idx" ON "ReactionEvent"("roomId", "trackId", "trackPosMs");

-- CreateIndex
CREATE INDEX "ReactionEvent_roomId_trackId_bucketMs_idx" ON "ReactionEvent"("roomId", "trackId", "bucketMs");

-- CreateIndex
CREATE INDEX "TrackPlay_roomId_trackId_idx" ON "TrackPlay"("roomId", "trackId");

-- CreateIndex
CREATE INDEX "TrackPlay_roomId_startedAt_idx" ON "TrackPlay"("roomId", "startedAt");

-- AddForeignKey
ALTER TABLE "ReactionEvent" ADD CONSTRAINT "ReactionEvent_roomId_fkey" FOREIGN KEY ("roomId") REFERENCES "Room"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ReactionEvent" ADD CONSTRAINT "ReactionEvent_trackId_fkey" FOREIGN KEY ("trackId") REFERENCES "YoutubeVideo"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TrackPlay" ADD CONSTRAINT "TrackPlay_roomId_fkey" FOREIGN KEY ("roomId") REFERENCES "Room"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TrackPlay" ADD CONSTRAINT "TrackPlay_trackId_fkey" FOREIGN KEY ("trackId") REFERENCES "YoutubeVideo"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
