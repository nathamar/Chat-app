  // import React from 'react'
  // import assets, { imagesDummyData } from '../assets/assets'

  // const RightSidebar = ({selectedUser}) => {
  //   return selectedUser && (
  //     <div className={`bg-[#8185B2]/10 text-white w-full relative overflow-y-scroll ${selectedUser ? "max-md:hidden":""}`}>
  //       <div className='pt-16 flex flex-col items-center gap-2 text-xs font-light mx-auto'>
  //         <img src={selectedUser ?.profilepic|| assets.avatar_icon} alt='' className='w-20 aspect-[1/1] rounded-full'/>
  //         <h1 className='px-10 text-xl font-medium mx-auto flex item-center gap-2'>
  //           <p className='w-2 h-2 rounded-full bg-green-500'></p>
  //           {selectedUser.fullName} </h1>
  //           <p className=''>{selectedUser.bio}</p>
  //       </div> 
  //       <hr className="border-[#ffffff50] my-4"/>
  //       <div className='mt-2 max-h-[200px] overflow-y-scroll grid grid-cols-2 gap-4 opacity-80'>
  //         {imagesDummyData.map((url,index)=>(
  //           <div key={index}onLostPointerCapture={()=> window.open(url)} className=
  //           'cursor-pointer rounded'>
  //             <img src={url} alt="" className=''/>
              
  //             </div>
  //         ))}

  //       </div>
  //       <button className='absoult bottom-5 left-1/2 tranform-translate-x-1/2
  //       bg-gradient-to-r from-purple-400 to violet-600 text-white broder-none tetx-sm font-light py-2 px-20 rounded-full cursor-pointer'>
  //         Logout
  //       </button>
  //     </div>
  //   )
  // }
  // export default RightSidebar
  import React, { useContext, useEffect, useState } from 'react'
import assets, { imagesDummyData } from '../assets/assets'
import { AuthContext } from '../../context/AuthContext';
import { ChatContext } from '../../context/ChatContext';

const RightSidebar = () => {

  const {selectedUser,messages}=useContext(ChatContext);
  const{logout,onlineUSer}=useContext(AuthContext)
  const[msgImages,setMsgImages]=useState([])

  //get all the images from message and set them to state
  useEffect(()=>{
    setMsgImages(
      messages.filter(msg=>msg.image).map(msg=>msg.image)
    )
  },[messages])

  return selectedUser && (
    <div className={`bg-[#8185B2]/10 text-white w-full relative overflow-y-scroll ${selectedUser ? "max-md:hidden" : ""}`}>
      <div className='pt-16 flex flex-col items-center gap-2 text-xs font-light mx-auto'>
        <img src={selectedUser?.profilepic || assets.avatar_icon} alt='' className='w-20 aspect-[1/1] rounded-full' />
        <h1 className='px-10 text-xl font-medium mx-auto flex items-center gap-2'>
          {onlineUSer.includes(selectedUser._id)&& <p className='w-2 h-2 rounded-full bg-green-500'></p>}
          {selectedUser.fullName}
        </h1>
        <p className=''>{selectedUser.bio}</p>
      </div>

      <hr className="border-[#ffffff50] my-4" />

      <div className='mt-2 max-h-[200px] overflow-y-scroll grid grid-cols-2 gap-4 opacity-80 px-4'>
        {msgImages.map((url, index) => (
          <div
            key={index}
            onClick={() => window.open(url)}
            className='cursor-pointer rounded'
          >
            <img src={url} alt="" className='w-full h-auto rounded' />
          </div>
        ))}
      </div>

      <button onClick={()=>logout()} className='absolute bottom-5 left-1/2 -translate-x-1/2
        bg-gradient-to-r from-purple-400 to-violet-600 text-white border-none text-sm font-light py-2 px-20 rounded-full cursor-pointer'>
        Logout
      </button>
    </div>
  )
}

export default RightSidebar

