import React from 'react'
import { Spinner } from '@/components/ui/spinner'
import { Typograph } from '@/components/ui/Typography'
import Image from 'next/image'

export default function loading() {
    return (
        <section className='w-fulll h-[100vh] flex items-center justify-center'>
            <div className='flex flex-col items-center gap-4'>
                <Image src="/logo.svg" height={300} width={300} alt='logo' />
                <div className='flex items-center gap-2'>
                    <Spinner />
                    <Typograph varient='small'>Please wait while we are priparing your space</Typograph>
                </div>
            </div>
        </section>
    )
}
