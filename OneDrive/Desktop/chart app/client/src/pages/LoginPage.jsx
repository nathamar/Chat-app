// import React, { useState } from 'react'
// import assets from '../assets/assets'

// const LoginPage = () => {
//   const [currState, setCurrState] = useState("sign up")
//   const [email, setEmail] = useState("")
//   const [Password, setPassword] = useState("")
//   const [bio, setBio] = useState("")
//   const [isDataSubmitted, setIsDataSubmitted] = useState(false);
//   const onSubmihandler =(event)=>{
//     event.preventDefault();
//     if(currState ==='sign up' && !isDataSubmitted){
//       setIsDataSubmitted(true)
//       return;
//     }
//   }

//   return (
//     <div className='min-h-screen bg-crover bg-center flex items-center justify-center gap-8 sm:justify-evenly max-sm:flex-col backdrop-blur-2xl'>
//       {/*---------left----------*/}
//       <img src={assets.logo_big} alt="" className='w-[min(30vw,250px)]' />
//       {/*--------right--------*/}
//       <form className='border-2 bg-white/8 text-white border-gray-500 p-6 flex flex-col gap-6 rounded-lg shadow-lg'>
//         <h2 className='font-medium text-2xl flex justify-between items-center'>
//           {currState}
//           <img src={assets.arrow_icon} alt='' className='w-5 cursor-pointer' />
//         </h2>

//         {currState === "sign up" && !isDataSubmitted && (
//           <input type="text" className='p-2 border border-gray-500 rounded-md focus:outline-none' placeholder="Full Name" required />
//         )}

//         {!isDataSubmitted && (
//           <>
//             <input onChange={(e) => setEmail(e.target.value)} value={email} type='email' placeholder='Email Address' required className='p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500' />
//             <input onChange={(e) => setPassword(e.target.value)} value={Password} type='password' placeholder='Password' required className='p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500' />
//           </>
//         )}

//         {currState === "sign up" && isDataSubmitted && (
//           <textarea onChange={(e) => setBio(e.target.value)} value={bio} rows={4} className='p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500' placeholder='Provide a short bio...' required></textarea>
//         )}

//         <button type='submit' className='py-3 bg-gradient-to-r from-purple-400 to-violet-600 text-white rounded-md cursor-pointer'>
//           {currState === "sign up" ? "Create Account" : "Login Now"}
//         </button>

//         <div className='flex items-start gap-2 text-sm'>
//           <input type="checkbox" />
//           <p>Agree to the terms of use & privacy policy.</p>
//         </div>

//         <div className='flex flex-col gap-2 text-sm'>
//           {currState === "sign up" ? (
//             <p>Already have an account? <span onClick={() => { setCurrState("login"); setIsDataSubmitted(false) }} className='text-violet-500 cursor-pointer'>Login here</span></p>
//           ) : (
//             <p>Create an account <span onClick={() => setCurrState("sign up")} className='font-medium text-violet-500 cursor-pointer'>Click here</span></p>
//           )}
//         </div>
//       </form>
//     </div>
//   )
// }

// export default LoginPage;

import React, { useState, useContext} from 'react';
import assets from '../assets/assets';
import { AuthContext } from '../../context/AuthContext';

const LoginPage = () => {
  const [currState, setCurrState] = useState("sign up");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [bio, setBio] = useState("");
  const [fullName, setFullName] = useState("");
  const [isDataSubmitted, setIsDataSubmitted] = useState(false);

  const {login} = useContext(AuthContext);


  const onSubmihandler = (event) => {
    event.preventDefault();

    if (currState === "sign up" && !isDataSubmitted) {
      setIsDataSubmitted(true);
      return;
    }

    login(currState==="sign up" ?'signup ':'login',{fullName,email,password,bio});

    // Simulate form submission
    const userData = {
      fullName,
      email,
      password,
      bio,
    };
    console.log("Form Submitted:", userData);
    alert("Form submitted successfully!");
  };

  return (
    <div className='min-h-screen bg-cover bg-center flex items-center justify-center gap-8 sm:justify-evenly max-sm:flex-col backdrop-blur-2xl'>
      {/* Left */}
      <img src={assets.logo_big} alt="" className='w-[min(30vw,250px)]' />

      {/* Right */}
      <form
        className='border-2 bg-white/8 text-white border-gray-500 p-6 flex flex-col gap-6 rounded-lg shadow-lg'
        onSubmit={onSubmihandler}
      >
        <h2 className='font-medium text-2xl flex justify-between items-center'>
          {currState}
          <img src={assets.arrow_icon} alt='' className='w-5 cursor-pointer' />
        </h2>

        {currState === "sign up" && !isDataSubmitted && (
          <input
            type="text"
            className='p-2 border border-gray-500 rounded-md focus:outline-none'
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
        )}

        {!isDataSubmitted && (
          <>
            <input
              type='email'
              placeholder='Email Address'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className='p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500'
            />
            <input
              type='password'
              placeholder='Password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className='p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500'
            />
          </>
        )}

        {currState === "sign up" && isDataSubmitted && (
          <textarea
            rows={4}
            placeholder='Provide a short bio...'
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            required
            className='p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500'
          ></textarea>
        )}

        <button
          type='submit'
          className='py-3 bg-gradient-to-r from-purple-400 to-violet-600 text-white rounded-md cursor-pointer'
        >
          {currState === "sign up" ? "Create Account" : "Login Now"}
        </button>

        <div className='flex items-start gap-2 text-sm'>
          <input type="checkbox" required />
          <p>Agree to the terms of use & privacy policy.</p>
        </div>

        <div className='flex flex-col gap-2 text-sm'>
          {currState === "sign up" ? (
            <p>
              Already have an account?{" "}
              <span
                onClick={() => {
                  setCurrState("login");
                  setIsDataSubmitted(false);
                }}
                className='text-violet-500 cursor-pointer'
              >
                Login here
              </span>
            </p>
          ) : (
            <p>
              Create an account{" "}
              <span
                onClick={() => setCurrState("sign up")}
                className='font-medium text-violet-500 cursor-pointer'
              >
                Click here
              </span>
            </p>
          )}
        </div>
      </form>
    </div>
  );
};

export default LoginPage;
