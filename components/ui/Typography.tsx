import React from 'react'
import { cn } from '@/lib/utils';
type Props = {
    varient: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'blockquote' | 'lead' | 'small' | 'large' | 'muted',
    children: React.ReactElement | string,
    className?: string
};

export const Typograph = ({ varient, children, className }: Props) => {
    switch (varient) {
        case 'h1':
            return (<h1 className={cn("scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance", className)}>
                {children}
            </h1>)
        case 'h1':
            return (
                <h2 className={cn("scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0", className)}>
                    {children}
                </h2>
            )
        case 'h1':
            return (<h1 className={cn("scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance", className)}>
                {children}
            </h1>)
        case 'h2':
            return (<h1 className={cn("scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance", className)}>
                {children}
            </h1>)
        case 'h3':
            return (
                <h3 className={cn("scroll-m-20 text-2xl font-semibold tracking-tight", className)}>
                    {children}
                </h3>
            )
        case 'h4':
            return (
                <h4 className={cn("scroll-m-20 text-xl font-semibold tracking-tight", className)}>
                    {children}
                </h4>
            )
        case 'p':
            return (
                <p className={cn("leading-7 [&:not(:first-child)]:mt-6", className)}>
                    {children}
                </p>
            )
        case 'blockquote':
            return (
                <blockquote className={cn("mt-6 border-l-2 pl-6 italic", className)}>
                    {children}
                </blockquote>
            )
        case 'lead':
            return (
                <p className={cn("text-xl text-muted-foreground", className)}>
                    {children}
                </p>
            )
        case 'small':
            return (
                <small className={cn("text-sm leading-none font-medium", className)}>{children}</small>
            )
        case 'large':
            return (<div className={cn("text-lg font-semibold", className)}>{children}</div>)
        case 'muted':
            return (
                <p className={cn("text-sm text-muted-foreground", className)}>{children}</p>
            )
        default:
            break;
    }
}
