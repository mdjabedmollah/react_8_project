import React from 'react'

function Navbar() {
  return (
    <div>
    <nav>
        <div className='logo'>
            <img src="/images/brand_logo.png" alt="brand logo" />
        </div>
        <div className='nav-links'>
           <li href="#" >MENU</li>
           <li href="#">LOCATION</li>
           <li href="#">ABOUT</li>
           <li href="#">CONTACT</li>
        </div>
        <div className='login'>
            <button className='login-btn'>Login</button>
        </div>
    </nav>
        
    </div>
  )
}

export default Navbar
