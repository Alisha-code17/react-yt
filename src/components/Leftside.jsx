import React from 'react'
import profileImg from "../assets/profile.jpeg";
import altprofileImg from "../assets/altProfile.jpeg";
import icon1 from "../assets/icons8-facebook-logo-48.png";
import friend from "../assets/friends.png";
import market from "../assets/market.png";
import event from "../assets/event.png";
import memory from "../assets/memory.png";
import game from "../assets/game.png";
import pic1 from "../assets/pic1.jpeg";
import pic2 from "../assets/pic2.jpeg";
import pic3 from "../assets/pic3.jpeg";
import pic4 from "../assets/pic4.jpeg";

const Leftside = () => {
  return (
    <div className='first bg-gray-100 w-[20%] h-screen left-0'>
        <div className=" flex items-center gap-2 py-4 px-6">
                <img src={profileImg} alt='{altprofileImg}' className="w-12 h-12 rounded-full object-cover" />
                <h3 className="text-xl font-semibold text-gray-900 px-3">
                  Alisha Rafi
                </h3>
        </div>
      <div className="flex items-center gap-4 py-4 px-9">
        <img
          src={friend}
          alt="Facebook icon"
        />
        <h4 className="text-lg font-semibold text-gray-700 px-3">
          Friends
        </h4>
      </div>
      <div className=" third flex items-center gap-4 py-4 px-9">
        <img
          src={market}
          alt="Facebook icon"
        />
        <h4 className="text-lg font-semibold text-gray-700 px-3">
          MarketPlace
        </h4>
      </div>
      <div className=" third flex items-center gap-4 py-4 px-9">
        <img
          src={event}
          alt="Facebook icon"
        />
        <h4 className="text-lg font-semibold text-gray-700 px-3">
          Events
        </h4>
      </div>
      <div className=" third flex items-center gap-4 py-4 px-9">
        <img
          src={memory}
          alt="Facebook icon"
        />
        <h4 className="text-lg font-semibold text-gray-700 px-3">
          Memories
        </h4>
      </div>
      <div className=" third flex items-center gap-4 py-4 px-9">
        <img
          src={game}
          alt="Facebook icon"
        />
        <h4 className="text-lg font-semibold text-gray-700 px-3">
          Gaming
        </h4>
      </div>
      <div className=" third flex items-center gap-4 py-4 px-9">
        <h4 className="text-base font-bold text-gray-900 px-1">
          See More
        </h4>
      </div>
      <div className=" third flex items-center gap-4 py-1 px-9">
        <h4 className="text-base font-base text-gray-700 ">
          Shortcuts
        </h4>
      </div>
      <div className=" third flex items-center gap-4 py-4 px-9">
        <img src={pic1} alt='{altprofileImg}' className="w-8 h-8 object-cover rounded-[7px]" />
        <h4 className="text-lg font-semibold text-gray-700 px-3">
          Design Hub
        </h4>
      </div>
      <div className=" third flex items-center gap-4 py-4 px-9">
        <img src={pic2} alt='{altprofileImg}' className="w-8 h-8 object-cover rounded-[7px]" />
        <h4 className="text-lg font-semibold text-gray-700 px-3">
          Dev Notes
        </h4>
      </div>
      <div className=" third flex items-center gap-4 py-4 px-9">
        <img src={pic3} alt='{altprofileImg}' className="w-8 h-8 object-cover rounded-[7px]" />
        <h4 className="text-lg font-semibold text-gray-700 px-3">
          My Workspace
        </h4>
      </div>
      <div className=" third flex items-center gap-4 py-4 px-9">
        <img src={pic4} alt='{altprofileImg}' className="w-8 h-8 object-cover rounded-[7px]" />
        <h4 className="text-lg font-semibold text-gray-700 px-3">
          UI Practice
        </h4>
      </div>

    </div>
  )
}
export default Leftside
