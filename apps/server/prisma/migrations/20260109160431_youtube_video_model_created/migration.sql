/*
  Warnings:

  - You are about to drop the column `channelTitle` on the `QueueItem` table. All the data in the column will be lost.
  - You are about to drop the column `durationSec` on the `QueueItem` table. All the data in the column will be lost.
  - You are about to drop the column `thumbnailUrl` on the `QueueItem` table. All the data in the column will be lost.
  - You are about to drop the column `title` on the `QueueItem` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "QueueItem_roomId_order_idx";

-- AlterTable
ALTER TABLE "QueueItem" DROP COLUMN "channelTitle",
DROP COLUMN "durationSec",
DROP COLUMN "thumbnailUrl",
DROP COLUMN "title";

-- CreateTable
CREATE TABLE "YoutubeVideo" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "channelTitle" TEXT NOT NULL,
    "thumbnailUrl" TEXT,
    "durationSec" INTEGER,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "YoutubeVideo_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "QueueItem_trackId_idx" ON "QueueItem"("trackId");

-- AddForeignKey
ALTER TABLE "QueueItem" ADD CONSTRAINT "QueueItem_trackId_fkey" FOREIGN KEY ("trackId") REFERENCES "YoutubeVideo"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
