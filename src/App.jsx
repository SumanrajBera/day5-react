import React from 'react'

import Navbar from './components/Navbar'
import Mobnav from './components/Mobnav'
import Hero from './components/Hero'
import Continue from './components/Continue'
import MightLike from './components/MightLike'
import Sidebar from './components/Sidebar'


const App = () => {
  return (
    <>
      <Navbar />
      <div className="grp collapse">
        <Sidebar />
        <div className="right">
          <Mobnav />
          <Hero />
          <Continue />
          <MightLike />
          <div className='bottom'></div>
        </div>
      </div>

    </>
  )
}

export default App