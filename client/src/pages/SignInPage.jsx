import React from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const SignInPage = () => {
  const navigate = useNavigate()
const {register, handleSubmit, watch, formState: {errors, isSubmitting}} = useForm()

async function onsubmit(data){
console.log('this is data', data);

try{
let response = await fetch('http://localhost:2020/api/user', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify(data)
})
let deta = await response.json();
if(!response.ok){ 
  console.log(deta.message);
  toast.error(deta.message);
  return
 } else {
  navigate('/login')
  toast.success(deta.message)

 }



} catch(err){
  console.log(err.message);
  
}

}
  return (
    <div className='w-full'>
     
      <form onSubmit={handleSubmit(onsubmit)} className='shadow-2xl mt-8 flex flex-col gap-2  w-1/2 mx-auto p-8 ' >
       <h1 className='text-4xl font-extrabold font-mono'>Register</h1>
        <input className='outline-none border-1 border-gray-500 p-3 text-2xl rounded-lg w-full ' type="text" placeholder='name' name='username' {...register('username', {required:{value: true, message: 'username required'}})} />
        {errors.username ? <p className='text-red-600 mb-4' >{errors.username.message}</p> : '' }
        <input className='outline-none border-1 border-gray-500 p-3 text-2xl rounded-lg w-full' type="email" placeholder='email' name='email'  {...register('email', {required:{value: true, message: 'email required'}})} />
        {errors.email ? <p className='text-red-600 mb-4' >{errors.email.message}</p> : '' }
        <input className='outline-none border-1 border-gray-500 p-3 text-2xl rounded-lg w-full' type="text" placeholder='password' name='password' {...register('password', {required:{value: true, message: 'password required'}, pattern:{value: /[!@#$%^&*(),.?":{}|<>]/, message: 'Atlease one special character'} })}   />
        {errors.password ? <p className='text-red-600 mb-4' >{errors.password.message}</p> : '' }
          <input className='outline-none border-1 border-gray-500 p-3 text-2xl rounded-lg w-full' type="text" placeholder='Confirm password' name='confirmpassword' {...register('confirmpassword', {required:{value: true, message: 'Confirm password required'}, validate:(value) => value === watch('password') || 'password do not match'})} />
           {errors.confirmpassword ? <p className='text-red-600 mb-4' >{errors.confirmpassword.message}</p> : '' }
        <Link to='/login'>Already have an account <span className='text-blue-950 text-bold' >Login here</span></Link>
           <input className=' outline-none border-1 border-gray-500 p-3 w-[200px] text-2xl rounded-lg  bg-blue-900 text-white ' type="submit"/>

        
      </form>
    </div>
  )
}

export default SignInPage
