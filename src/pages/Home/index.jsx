import React from 'react'
import { Navbar } from './../../components/Navbar/index';
import { Sidebar } from '../../components/Sidebar';

const Home = () => {
  return (
   <>
      <Navbar/>
      <main>
        <Sidebar/>
      </main>
   </>
  )
}

export default Home