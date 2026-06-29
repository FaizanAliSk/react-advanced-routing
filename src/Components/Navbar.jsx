import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
    return (
        <nav className='flex flex-col sm:flex-row items-center justify-between py-5 px-20 bg-cyan-950 text-white'>

            <div className='text-3xl font-bold '>F. <code> {'<Codes />'}  </code> </div>

            <div className='flex gap-3 text-md'>
                <Link to='/'> Home </Link>
                <Link to='/about'> About us </Link>
                <Link to='/courses'> Courses </Link>
                <Link to='/products'> Shop </Link>
            </div>

        </nav>
    )
}

export default Navbar