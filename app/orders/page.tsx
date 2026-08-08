import ButtomBar from '@/components/ButtomBar'
import { Metadata } from 'next'
import Image from 'next/image'
import React from 'react'
import Form from './Form'

export const metadata : Metadata = {
    
}

function BookingsPage() {
  return (
    <>
    <section className="relative px-8 mt-28">
        <figure className="w-full h-54.75 relative">
          <Image
                fill
                src="/images/chef.png"
                alt="Chef Illustration"
                className="w-full h-full object-fill"
                sizes="(max-width:768px)100vw"
                priority
            />
        </figure>
      </section>
      <Form/>
      <div className='mt-36'></div>
      <ButtomBar/>
    </>
  )
}

export default BookingsPage