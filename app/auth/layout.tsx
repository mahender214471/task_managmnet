import React from 'react'
import { Typograph } from '@/components/ui/Typography';
import Image from 'next/image';
type Props = {
    children: React.ReactElement
}
export default function layout({ children }: Props) {
    return (
        <section className='w-full h-[100vh] flex items-center justify-center' style={{ backgroundImage: "url('/authbg2.jpg')", backgroundRepeat: "no-repeat", backgroundSize: "100% , 80%" }}>
            <div className='w-1/2 h-full flex flex-col items-center justify-center gap-4'>
                <Image src={'/logo.svg'} width={200} height={200} alt='logo' />
                {/* <Typograph varient='h1' className='text-white'>
                    Manage your daily task
                </Typograph> */}
                {children}
            </div>
        </section>
    )
}
