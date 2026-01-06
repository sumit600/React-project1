import React from 'react'
import Nav from './components/Nav'
import Page1contenet from './components/Page1contenet'

const App = () => {
  const user = [{
    img:'https://images.unsplash.com/photo-1600275669439-14e40452d20b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    intro:'Lorem ipsum dolor sit amet consectetur adipisicin. Lorem ipsum dolor sit amet consectetur adipisicing. Lorem, ipsum dolor.',
    tag:'Satisfied',
    color:'blue'
  },{
     img:'https://images.unsplash.com/photo-1616769364512-1e50e8266907?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE1fHx8ZW58MHx8fHx8',
    intro:'Lorem ipsum dolor sit amet consectetur adipisicin. Lorem ipsum dolor sit amet consectetur adipisicing. Lorem, ipsum dolor.',
    tag:'underestimated',
    color:'lightseagreen'
  },{
    img:'https://images.unsplash.com/photo-1539713161238-577393fe91ea?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE5fHx8ZW58MHx8fHx8',
    intro:'Lorem ipsum dolor sit amet consectetur adipisicin. Lorem ipsum dolor sit amet consectetur adipisicing. Lorem, ipsum dolor.',
    tag:'professsional',
    color:'orange'

  },{
     img:'https://images.unsplash.com/photo-1757936613891-6295f7d8f1a4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDl8fHxlbnwwfHx8fHw%3D',
    intro:'Lorem ipsum dolor sit amet consectetur adipisicin. Lorem ipsum dolor sit amet consectetur adipisicing. Lorem, ipsum dolor.',
    tag:'professsional1',
    color:'pink'
  }]
  return (
    <div className='h-screen w-full'>
      <Nav/>
      <Page1contenet user={user}/>
    </div>
  )
}

export default App