import { cn } from '@/lib/utils'
import React, { FC, PropsWithChildren } from 'react'

interface ContainerProps {
  className?:string,
}

export const Container: FC<PropsWithChildren<ContainerProps>> = ({children, className}) => {
  return (
    <div className={cn("max-w-320 mx-auto 2xl:px-0 lg:px-12 sm:px-8 px-4", className)}>
     {children}
    </div>
  )
}