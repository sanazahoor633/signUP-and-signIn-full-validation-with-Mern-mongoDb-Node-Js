import React, { useState } from 'react'
import { toast } from 'react-toastify';

const Login = () => {
const [formData, setformData] = useState({email: '', password: '', confirmpassword: ''});


const handleChange = (e) => {
    const {name, value} = e.target
setformData({...formData, [name]: value})
}

// console.log(formData);


const submitHandler = async (e) => {
    e.preventDefault();
    try{
const response =  await fetch('http://localhost:2020/api/login', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
   
    body: JSON.stringify(formData)
})

let data = await response.json()
if(response.ok){
   toast.success(data.message)
  return  console.log(data.message); 

} else {
    toast.error(data.message)
    
}


    } catch(err){
        console.log('soomethig went wrong', err.message);
        
    }

}

  
  return (
    <div className="bg-gray-100 flex items-center justify-center min-h-screen">
      <form onSubmit={submitHandler} className="bg-white shadow-md rounded px-8 pt-6 pb-8 w-1/2  ">
        <h2 className="text-2xl font-bold text-center mb-6">Sign In</h2>


        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-2 text-3xl" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            name="email"
            value={formData.email}
             onChange={handleChange}
            type="email"
            placeholder="Enter your email"
            className=" text-3xl shadow appearance-none border rounded w-full p-3 text-gray-700 leading-tight focus:outline-none focus:ring focus:border-blue-300"
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 font-semibold mb-2 text-3xl" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            name="password"
            value={formData.password}
             onChange={handleChange}
            type="password"
            placeholder="Enter your password"
            className="text-3xl shadow appearance-none border rounded w-full p-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:ring focus:border-blue-300"
          />
        </div>


        
      
        {/* <p>{seterrors(errors.confirmpassword)}</p> */}

        <div className="flex items-center justify-between">
          <button
            type="submit"
            className="text-3xl bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded focus:outline-none focus:ring"
          >
            Login
          </button>
        </div>
      </form>
    </div>

  )
}

export default Login
