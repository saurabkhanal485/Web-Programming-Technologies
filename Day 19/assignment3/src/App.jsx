import {BrowserRouter, Link, NavLink, Routes, Route} from 'react-router-dom';

import './App.css';


function Home() {
  return (
    <>
    <h1>This is the homepage of the website!!!</h1>
    </>
  )
}

function About() {
  return(
    <>
    <h1>This is the About Us page of the website!!!</h1>
    </>
  )

}

function ContactUs() {

  return(
    <>
    <h1>This is the contact us page of the website!!!</h1>
    </>
  )

}
function App() {


  return (
    <BrowserRouter>
    <div>
    <nav >
      
      <Link to ="/home" >Home</Link> |
      <Link to = "/aboutus">About Us</Link> |
      <Link to = "/contactus" >Contact Us</Link>
      </nav>
      </div>

    <Routes >
      
      <Route path="/home" element = {<Home/>}/>
      <Route path = "/aboutus" element={<About/>}/>
      <Route path = "/contactus" element={<ContactUs/>}/>
    
    </Routes>

    </BrowserRouter>
  )
}

export default App

