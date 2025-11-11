import React from 'react'
import Header from './components/Header'
import Showcase from './components/Showcase'
import Cards from './components/Cards'
import Studies from './components/Studies'
import Services from './components/Services'
import Blog from './components/Blog'
import Faq from './components/Faq'
import About from './components/About'
import Footer from './components/Footer'
const App = () => {
  return (
    <div>
      <Header/>
      <Showcase/>
      <Cards/>
      <Studies/>
      <Services/>
      <Blog/>
      <Faq/>
      <About/>
      <Footer/>
    </div>
  )
}

export default App