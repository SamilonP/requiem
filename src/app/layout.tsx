import React from 'react'
import Link from "next/link"
import "./globals.css"

export default function layout({children}: {children: React.ReactElement}) {
  return (
    <html lang="en">
      <body>
        <header className='shadow-black shadow-md w-dvw h-10 flex items-center mb-4'>
          <div className='ml-5'>
            <span className='font-bold'>webite</span>
            <Link href="/about" className='ml-2 hover:text-blue-800'>aboot</Link>
            <Link href="/" className='ml-2 hover:text-blue-800'>home</Link>
          </div>
        </header>
        <main>{children}</main>
      </body>
    </html>
  )
};