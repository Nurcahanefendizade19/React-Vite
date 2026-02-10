import React from 'react'
import{Link} from 'react-router-dom'
import './Header.css'
const Header = () => {
  return (
    <>

    
     <header>
          <h2 id='intro'>Nunucode</h2>

    <nav className='ul'>
        <ul>
            <li><Link to = {"/"}>Home</Link></li>
               <li><Link to = {"/about"}>About</Link></li>
                  <li className='contact'><Link to = {"/contact"}>Contact</Link></li>
        </ul>
    </nav>
 </header>
    </>

  )
}

export default Header