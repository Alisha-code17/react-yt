import React from 'react'
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import { faFacebook } from '@fortawesome/free-brands-svg-icons'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import { faHouse } from '@fortawesome/free-solid-svg-icons'
import { faClapperboard } from '@fortawesome/free-solid-svg-icons'
import { faUsers } from '@fortawesome/free-solid-svg-icons'
import { faGamepad } from '@fortawesome/free-solid-svg-icons'
import profileImg from "../assets/profile.jpeg";
import altprofileImg from "../assets/altProfile.jpeg";

const Navbar = () => {
  return (
    <div className='navbar relative flex items-center justify-between px-4 bg-white h-15 border-y border-gray-300 shadow-sm'>
      
      <div className='First flex items-center gap-3 px-1'>
        <FontAwesomeIcon icon={faFacebook} size='3x' style={{color: "rgb(39, 100, 225)",}} />
          <div className='bg-gray-100 py-1 px-3 flex items-center rounded-full w-fit'>
              <FontAwesomeIcon className='px-1.5' icon={faMagnifyingGlass} style={{color: "rgb(111, 118, 128)",}} />
                  <input
                type="text"
                placeholder="Search Facebook"
                className="outline-none px-1 bg-transparent c w-35 min-w-35"
              />
            </div>
      </div>
      <div className='second flex gap-18'> 
        <FontAwesomeIcon icon={faHouse} size='lg' style={{color: "rgb(39, 100, 225)",}} />
        <FontAwesomeIcon icon={faClapperboard} size='lg' style={{color: "rgb(111, 118, 128)",}} />
        <FontAwesomeIcon icon={faUsers} size='lg' style={{color: "rgb(111, 118, 128)",}} />
        <FontAwesomeIcon icon={faGamepad} size='lg' style={{color: "rgb(111, 118, 128)",}} />
      </div>
      <div className=" third flex items-center gap-2">
        <img src={profileImg} alt={altprofileImg} className="w-12 h-12 rounded-full object-cover" />
        <h3 className="text-lg font-semibold text-gray-800 px-3">
          ALISHA RAFI
        </h3>
      </div>
    </div>
  )
}

export default Navbar
