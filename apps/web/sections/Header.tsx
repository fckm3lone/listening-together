"use client"
import { ProfileSettings } from '@/components/ProfileSettings'
import { SearchDropdown } from '@/components/SearchDropdown'
import { Container } from '@/components/shared/Container'
import { Headphones } from 'lucide-react'
import React, { FC, useEffect, useState } from 'react'

interface HeaderProps {
  
}

interface UserProfile {
  nickname:string,
  title: string,
  avatar: string
}

export const Header: FC<HeaderProps> = ({  }) => {

  const [profile, setProfile] = useState<UserProfile>(() => {
    const stored = localStorage.getItem('profile');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        console.error('Failed to parse profile:', e);
      }
    }
    return {
      nickname: 'Guest',
      title: 'Music Lover',
      avatar: '🎵'
    };
  });

  useEffect(()=>{
    localStorage.setItem("profile", JSON.stringify(profile))
  }, [profile])

  const handleProfileSave =(newProfile: UserProfile) => {setProfile(newProfile)}
  

  return (
   
   <header className="h-[10vh] bg-card/90 backdrop-blur-xl border-b border-border sticky top-0 z-20 shadow-lg shadow-primary/10 flex items-center mb-10">
    <Container className='flex w-full items-center justify-between gap-4'>
   {/* Logo */}
            <div className="flex items-center gap-3 shrink-0">
              <div className="w-10 h-10 rounded-full bg-linear-to-br from-primary to-accent flex items-center justify-center shadow-xl shadow-primary/15">
                <Headphones className="h-5 w-5 text-primary-foreground" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-semibold bg-linear-to-r from-primary to-accent bg-clip-text text-transparent text-shadow-md text-shadow-primary/10">
                  Stereo Tunes
                </h1>
                <p className="text-xs text-muted-foreground text-shadow-sm text-shadow-primary/10">Listening Together</p>
              </div>
            </div>
    {/* Search Bar */}
            <div className="flex-1 max-w-2xl">
              <SearchDropdown />
            </div>

              {/* Profile */}
              
            <div className="flex items-center gap-4 shrink-0">
              <div className="hidden md:flex items-center gap-2">
            
                <div className="text-right">
                  <p className="text-sm font-medium">{profile.nickname}</p>
                  <p className="text-xs text-muted-foreground">{profile.title}</p>
                </div>
              </div>
              <ProfileSettings profile={profile} onSave={handleProfileSave} />
            </div>
          
    </Container>
   </header>
   
  )
}