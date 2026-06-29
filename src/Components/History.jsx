import React from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

const History = () => {

    const history = useNavigate();

    return (
        <nav className='flex w-full h-20 items-center bg-cyan-950 space-x-2 text-white mt-2'>

            <Link onClick={() => history(-1)} className='py-3 px-8 bg-cyan-800 '>Prev</Link>

            <Link onClick={() => history(+1)} className='py-3 px-8 bg-cyan-800'>Next</Link>

            <Link to='/' className='py-3 px-8 bg-cyan-800'>Back to Home</Link>

        </nav>
    )
}

export default History