import React from 'react'
import Leftside from './Leftside'
import Feed from './Feed'

const Mainbody = () => {
  return (
    <div className='main relative flex items-center justify-between'>
        <Leftside/>
        <Feed/>
        <Leftside/>
      
    </div>
  )
}

export default Mainbody
