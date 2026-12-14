import React from 'react'
import { Link } from 'react-router-dom'


function Home() {
  return (
    <div>

      <main className='mx-auto flex w-full max-w-6xl flex-l flex-col justify-center px-4 py-16'>
        <p className='text-sm font-medium text-blue-600'>My shop</p>
        <h1 className='my-3 max-w-2xl text-4xl font-bold'>This is my shop E-commerce</h1>
        <Link to='/products' className='mt-4 inline-flex  w-fit rounded-lg bg-slate-900 px-5 py-2 text-white'>Shop now</Link>

      </main>
    </div>
  )
}


export default Home