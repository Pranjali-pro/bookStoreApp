import React from 'react'
import { Link } from 'react-router-dom'
import { useForm} from "react-hook-form"

const Login = () => {
   const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm()
   const onSubmit = (data) => console.log(data)
  return (
    <div>
      {/* Open the modal using document.getElementById('ID').showModal() method */}

<dialog id="my_modal_1" className="modal">
  
  <div className="modal-box text-center">
    
    <h3 className="font-bold text-2xl text-pink-500 text-center mb-3">Login</h3>
    <div>
        <span>Email</span><br/>
        <input 
         {...register("email", { required: true })}
        type='email' placeholder='Enter Email' className='mt-2  border rounded-md outline-none w-2xs h-8 mb-3'/><br/>
        {errors.email && <span className='text-sm text-red-600'>*This field is required</span>}
        <br/>
          <span>Password</span><br/>
        <input
         {...register("password", { required: true })}
        type='password' placeholder='Enter password' className='mt-2 border rounded-md outline-none w-2xs h-8'/>
        <br/>
        {errors.password && <span className='text-sm text-red-600'>*This field is required</span>}
    </div>
    <div className="modal-action mr-48">
      <form onSubmit={handleSubmit(onSubmit)} method="dialog">
        {/* if there is a button in form, it will close the modal */}
        <button className="btn bg-pink-300">Log In</button>
      </form>
    </div>
    <p>Not Register? <Link to="/signup" className='text-pink-500 underline cursor-pointer'>Sign up</Link></p>
  </div>
</dialog>
    </div>
  )
}

export default Login
