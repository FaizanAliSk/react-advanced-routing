import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Products = () => {
    return (
        <div>

            <div className='w-full flex gap-6 h-20 justify-center items-center font-bold text-xl'>
                <Link className='bg-cyan-800 text-white py-3 px-10 ' to='/products/mens'>Mens</Link>
                <Link className='bg-cyan-800 text-white py-3 px-10 ' to='/products/womens'>Womens</Link>
                <Link className='bg-cyan-800 text-white py-3 px-10 ' to='/products/kids'>Kids</Link>
            </div>

            {/* <h1>Products</h1> */}
            <Outlet />
        </div>

    )
}

export default Products