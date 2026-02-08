import { FC, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { User, Check } from "lucide-react";
import { useProfileStore } from "@/stores/profile.store";
import { useApolloClient, useMutation } from "@apollo/client/react";
import { UpdateMemberProfileDocument } from "@/graphql/generated";
import toast from "react-hot-toast";
import { updateRoomStateCache } from "@/lib/room-session/room-cache";

const defaultAvatars = ["🎵", "🎸", "🎹", "🎤", "🎧", "🎼", "🎺", "🎷", "🥁", "🎻"];

export const ProfileSettings: FC<{ code: string | null }> = ({ code }) => {
  const [open, setOpen] = useState(false);
  const client = useApolloClient();

  const {
    guestId,
    nickname,
    title,
    avatar,
    customAvatar,
    useCustomAvatar,
    setNickname,
    setTitle,
    setAvatar,
    setCustomAvatar,
    setIsCustomAvatar,
  } = useProfileStore();

  const [nickInput, setNickInput] = useState(nickname);
  const [titleInput, setTitleInput] = useState(title);
  const [avatarInput, setAvatarInput] = useState(avatar);
  const [customAvatarInput, setCustomAvatarInput] = useState(customAvatar);
  const [flagCustomAvatar, setFlagCustomAvatar] = useState(useCustomAvatar);

  const [updateMemberProfile, { loading }] = useMutation(
    UpdateMemberProfileDocument,
  );

  const handleSave = async () => {
    if (!guestId) return;

    const nextAvatar = customAvatarInput ? customAvatarInput : avatarInput;

    setNickname(nickInput);
    setTitle(titleInput);
    setAvatar(nextAvatar);
    setIsCustomAvatar(flagCustomAvatar);
    setCustomAvatar(customAvatarInput);

    if (!code) {
      setOpen(false);
      toast.success("Profile saved!");
      return;
    }

    try {
      const res = await updateMemberProfile({
        variables: {
          input: {
            code,
            guestId,
            nickname: nickInput,
            title: titleInput ?? null,
            avatar: nextAvatar,
          },
        },
      });

      const updatedRoom = res.data?.updateMemberProfile;
      if (updatedRoom) {
        updateRoomStateCache(client, { code }, (prev) => ({
          ...prev,
          roomState: {
            ...prev.roomState,
            room: prev.roomState.room
              ? {
                  ...prev.roomState.room,
                  members: updatedRoom.members ?? prev.roomState.room.members,
                }
              : prev.roomState.room,
          },
        }));
      }

      setOpen(false);
      toast.success("Profile saved!");
    } catch (e) {
      console.log(e);
      toast.error("Failed profile save");
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="border-primary hover:bg-primary/20 hover:shadow-primary/70 rounded-full border-2 transition-all duration-300 hover:shadow-lg"
        >
          <User className="h-5 w-5 text-sm" />
          {/* <span className="h-5 w-5 text-sm">{profile.avatar}</span> */}
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-primary/10 border-border rounded-2xl backdrop-blur-xl sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Profile Settings</DialogTitle>
        </DialogHeader>
        <div className="space-y-6 py-4">
          <div className="space-y-2">
            <Label htmlFor="nickname">Nickname</Label>
            <Input
              id="nickname"
              tabIndex={1}
              value={nickInput}
              required
              onChange={(e) => setNickInput(e.target.value)}
              placeholder="Enter your nickname"
              className="bg-input border-border rounded-xl"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              tabIndex={2}
              value={titleInput}
              onChange={(e) => setTitleInput(e.target.value)}
              placeholder="Enter your title"
              className="bg-input border-border rounded-xl"
            />
          </div>

          <div className="space-y-3">
            <Label>Avatar</Label>
            <div className="grid grid-cols-5 gap-2">
              {defaultAvatars.map((emoji) => (
                <button
                  key={emoji}
                  onClick={() => {
                    setAvatarInput(emoji);
                    setFlagCustomAvatar(false);
                    setCustomAvatarInput("");
                  }}
                  className={`bg-secondary hover:bg-accent flex aspect-square items-center justify-center rounded-xl text-2xl transition-colors ${
                    avatarInput === emoji && !useCustomAvatar
                      ? "ring-primary ring-2"
                      : ""
                  }`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="custom-avatar">Custom Avatar URL</Label>
            <Input
              id="custom-avatar"
              tabIndex={3}
              value={customAvatarInput}
              onChange={(e) => {
                setCustomAvatarInput(e.target.value);
                setFlagCustomAvatar(true);
              }}
              placeholder="https://..."
              className="bg-input border-border rounded-xl"
            />
          </div>

          <Button
            onClick={handleSave}
            tabIndex={4}
            className="bg-primary hover:bg-primary/90 w-full"
            disabled={loading || !guestId}
          >
            <Check className="mr-2 h-4 w-4" />
            Save Changes
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
