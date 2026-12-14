import React from 'react'

function Products() {
    const products = [
        {
            id: 1,
            title: 'Iphone',
            description: 'iphone 18 pro max',
            price: 1000.99,
            image: 'https://picsum.photos/seed/picsum/200/300',
        },
             {
            id: 2,
            title: 'Iphone',
            description: 'iphone 18 pro max',
            price: 1000.99,
            image: 'https://picsum.photos/seed/picsum/200/300',
        },
             {
            id: 3,
            title: 'Iphone',
            description: 'iphone 18 pro max',
            price: 1000.99,
            image: 'https://picsum.photos/seed/picsum/200/300',
        },
        
         
    ]
  return (
    <div className='mx-auto w-full max-w-6xl flex-l px-4 py-8'>
        <h1 className='text-3xl font-bold'>Products</h1>
    
        {
            products.map((product) => (
                <div key={product.id}>
                    <h1>{product.title}</h1>
                    <p>{product.description}</p>
                    <p>{product.price}</p>
                    <img src={product.image} alt="" className='h-64 w-full rounded-lg object-cover' />
                </div>
            ))
        }

    </div>
  )
}

export default Products