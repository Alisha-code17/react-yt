import React from 'react'
import addstory from "../assets/addstory.jpeg";
import story1 from "../assets/story1.jpeg";
import story2 from "../assets/story2.jpeg";
import story3 from "../assets/story3.jpeg";
import story4 from "../assets/story4.jpeg";
import live from "../assets/live.png";
import photo from "../assets/photo.png";
import happy from "../assets/happy.png";
import post from "../assets/post.jpeg";

const Feed = () => {
  return (
    <div className='parent w-[40%] h-screen '>
        <div className='first flex gap-4 py-4'>
            <div>
                <img src={addstory}  className="w-23 h-23 rounded-full object-cover" />
                 <h3 className="text-sm font-base text-gray-900 px-3 py-2">
                              Create a Story
                 </h3>
            </div>
            <div>
                <img src={story2}  className="w-23 h-23 rounded-full object-cover" />
                 <h3 className="text-sm font-base text-gray-900  py-2">
                              Muhammad Ali
                 </h3>
            </div>
            <div>
                <img src={story1}  className="w-23 h-23 rounded-full object-cover" />
                 <h3 className="text-sm font-base text-gray-900  py-2">
                              Dr. Rida Irfan
                 </h3>
            </div>
            <div>
                <img src={story3}  className="w-23 h-23 rounded-full object-cover" />
                 <h3 className="text-sm font-base text-gray-900  py-2">
                              Aleena Iqbal
                 </h3>
            </div>
            <div>
                <img src={story4}  className="w-23 h-23 rounded-full object-cover" />
                 <h3 className="text-sm font-base text-gray-900  py-2">
                              Kamran Lodhi
                 </h3>
            </div>
        </div>
        <div className='border border-gray-100 rounded-lg shadow-md py-4 px-4'>
            <div className='bg-gray-100 py-1 px-3 flex items-center rounded-full '>
                            <input
                            type="text"
                            placeholder="What's on your mind?"
                            className="outline-none px-1 bg-transparent "
                        />
            </div>
            <div className=" felling flex items-center justify-between  py-2 px-9">
                <div className="flex items-center gap-1">
                    <img src={live} />
                    <h4 className="text-sm font-base text-gray-700 px-1">
                      Live
                    </h4>
                </div>
                <div className="flex items-center gap-1">
                    <img src={photo} />
                    <h4 className="text-sm font-base text-gray-700 px-1">
                      Photo/Vedio
                    </h4>
                </div>
                <div className="flex items-center gap-1">
                    <img src={happy} />
                    <h4 className="text-sm font-base text-gray-700 px-1">
                      Feeling/Activity
                    </h4>
                </div>
            </div>
        </div>
        <div className='border border-gray-100 rounded-lg shadow-md py-4 px-4 mt-8'>
            <div className=" flex items-center gap-2 ">
                            <img src={story3} className="w-10 h-10 rounded-full object-cover" />
                            <h3 className="text-lg font-semibold text-gray-900 px-3">
                              Aleena Iqbal
                            </h3>
            </div>
            <h4 className="text-l font-semibold text-gray-800 py-3">
                      Good Morning!
                    </h4>
            <img src={post} className="rounded-[7px] object-cover" />

        </div>
      
    </div>
  )
}

export default Feed
