-- CreateEnum
CREATE TYPE "MessageType" AS ENUM ('Member', 'Reaction', 'Track', 'Join', 'Leave', 'Create');

-- AlterTable
ALTER TABLE "ChatMessage" ADD COLUMN     "meta" JSONB,
ADD COLUMN     "type" "MessageType" NOT NULL DEFAULT 'Member',
ALTER COLUMN "guestId" DROP NOT NULL;
