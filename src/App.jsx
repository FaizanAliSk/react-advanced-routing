import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import About from './Pages/About'
import Courses from './Pages/Courses'
import Products from './Pages/Products'
import NotFound from './Pages/NotFound'
import Men from './Pages/Men'
import Women from './Pages/Women'
import Kids from './Pages/Kids'
import History from './Components/History'
import CourseDetailed from './Pages/CourseDetailed'

const App = () => {
  return (
    <>
      <Navbar />
      <History />


      <Routes>

        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/courses' element={<Courses />} />

        
        {/* Id child route */}
        <Route path='/products' element={<Products />}>
          <Route path='mens' element={<Men />} />/
          <Route path='womens' element={<Women />} />
          <Route path='kids' element={<Kids />} />
        </Route>

        {/* id route */}
        <Route path='/courses/:id' element={<CourseDetailed />} />


        {/* 404 route */}
        <Route path='*' element={<NotFound />} />

      </Routes >

      <Footer />
    </>
  )
}

export default App