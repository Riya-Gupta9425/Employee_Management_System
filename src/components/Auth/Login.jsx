import React, { useState } from 'react';

function Login({handleLogin}) {
     
    

    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");

    const submitHandler=(e)=>{
        e.preventDefault();
        handleLogin(email,password);
        console.log("Form submitted");
        console.log("email is",email)
        console.log("password is",password)

        setEmail("");
        setPassword("");
    }

  return (
    <div className='bg-gradient-to-r from-indigo-400 via-indigo-50 to-indigo-300 flex items-center justify-center w-screen h-screen bg-gray-200'>
        <div className='border-2 border-red-600 rounded-lg bg-black shadow-lg'>
           <form
            onSubmit={(e)=>{
                submitHandler(e)
            }}
            className='flex flex-col m-4 p-4 items-center justify-center'>
             
             <input value={email}
             onChange={(e)=>{
                setEmail(e.target.value)
             }}
              required type="email" placeholder='Enter your email' className='border-2 border-gray-500 m-4 p-3 px-8 py-2 bg-white rounded-full'/>
             <input value={password}
             onChange={(e)=>{
                setPassword(e.target.value)
             }}
             required type="password" placeholder='Enter your password' className='border-2 border-gray-600 m-4 p-3 px-8 py-2 bg-white rounded-full'/>
             <button className='bg-blue-500 text-white m-2 p-2 rounded'>Login</button>          
           </form>
        </div>

    </div>
  );
}
export default Login;