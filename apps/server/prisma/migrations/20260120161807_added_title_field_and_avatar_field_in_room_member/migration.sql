-- AlterTable
ALTER TABLE "RoomMember" ADD COLUMN     "avatar" TEXT DEFAULT '🎧',
ADD COLUMN     "title" TEXT,
ALTER COLUMN "nickname" SET DEFAULT 'Guest';
