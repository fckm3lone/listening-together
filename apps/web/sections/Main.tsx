import { Container } from '@/components/shared/Container'
import React, { FC } from 'react'

interface MainProps {
  
}

export const Main: FC<MainProps> = ({  }) => {
  return (
   
    <Container className='grid grid-cols-[2fr_1fr] grid-rows-2 w-full gap-10'>
     <div className='bg-gray-950/60 backdrop-blur-xl w-full h-full rounded-2xl p-10 shadow-lg shadow-primary/40 border border-border'>
      <div className='w-full h-full bg-accent aspect-video rounded-2xl text-center place-content-center'> Youtube Player</div>
     </div>
     <div className='bg-gray-950/60 backdrop-blur-xl w-full h-[85vh] row-span-2 sticky rounded-2xl shadow-lg shadow-primary/60 border border-border'></div>
     <div className='bg-gray-950/60 backdrop-blur-xl w-full h-full rounded-2xl shadow-lg shadow-primary/40 border border-border'></div>
    </Container>
    
  )
}