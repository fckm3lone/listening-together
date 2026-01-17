import { FC, useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { User, Check } from 'lucide-react';

interface ProfileSettingsProps {
  profile: {
    nickname: string;
    title: string;
    avatar: string;
  };
  onSave: (profile: { nickname: string; title: string; avatar: string }) => void;
}

const defaultAvatars = [
  '🎵', '🎸', '🎹', '🎤', '🎧', '🎼', '🎺', '🎷', '🥁', '🎻'
];

export const ProfileSettings: FC<ProfileSettingsProps> = ({ profile, onSave }) => {
  const [open, setOpen] = useState(false);
  const [nickname, setNickname] = useState(profile.nickname);
  const [title, setTitle] = useState(profile.title);
  const [avatar, setAvatar] = useState(profile.avatar);
  const [customAvatar, setCustomAvatar] = useState('');
  const [useCustom, setUseCustom] = useState(false);

  const handleSave = () => {
    onSave({
      nickname,
      title,
      avatar: useCustom && customAvatar ? customAvatar : avatar
    });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="rounded-full border-2 border-primary hover:bg-primary/80 hover:shadow-lg hover:shadow-primary/70">
          <User  className="h-5 w-5 text-sm"/>
          {/* <span className="h-5 w-5 text-sm">{profile.avatar}</span> */}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md bg-primary/10 border-border backdrop-blur-xl rounded-2xl">
        <DialogHeader>
          <DialogTitle>Profile Settings</DialogTitle>
        </DialogHeader>
        <div className="space-y-6 py-4">
          <div className="space-y-2">
            <Label htmlFor="nickname">Nickname</Label>
            <Input
              id="nickname"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder="Enter your nickname"
              className="bg-input border-border rounded-xl"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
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
                    setAvatar(emoji);
                    setUseCustom(false);
                  }}
                  className={`aspect-square flex items-center justify-center text-2xl rounded-xl bg-secondary hover:bg-accent transition-colors ${
                    avatar === emoji && !useCustom ? 'ring-2 ring-primary' : ''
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
              value={customAvatar}
              onChange={(e) => {
                setCustomAvatar(e.target.value);
                setUseCustom(true);
              }}
              placeholder="https://..."
              className="bg-input border-border rounded-xl"
            />
          </div>
          
          <Button onClick={handleSave} className="w-full bg-primary hover:bg-primary/90">
            <Check className="mr-2 h-4 w-4" />
            Save Changes
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
