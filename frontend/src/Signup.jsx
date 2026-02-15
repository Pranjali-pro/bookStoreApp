import React from 'react'
import { useForm} from "react-hook-form"
const Signup = () => {
  const {
      register,
      handleSubmit,
      watch,
      formState: { errors },
    } = useForm()
     const onSubmit = (data) => console.log(data)
  return (
    
      <div id="my_modal_1" className=" flex h-screen items-center justify-center">
  <div className="border-b-gray-700 shadow-md p-5">
    <h3 className="font-bold text-2xl text-center mb-3">Sign Up</h3>
    <div className=''>
        <span>Name</span><br/>
        <input {...register("name", { required: true })} type='text' placeholder='Enter name' className='mt-2 pl-2 border rounded-md outline-none w-2xs h-8 mb-3'/><br/>
        {errors.name && <span className='text-sm text-red-600'>*This field is required</span>}
        <br/>
        <span>Email</span><br/>
        <input {...register("email", { required: true })} type='email' placeholder='Enter Email' className='mt-2 pl-2 border rounded-md outline-none w-2xs h-8 mb-3'/><br/>
        {errors.email && <span className='text-sm text-red-600'>*This field is required</span>}
        <br/>
          <span>Password</span><br/>
        <input  {...register("password", { required: true })} type='password' placeholder='Enter password' className='mt-2 pl-2 border rounded-md outline-none w-2xs h-8'/><br/>
        {errors.password && <span className='text-sm text-red-600'>*This field is required</span>}
    </div>
    <div className="modal-action">
      <form onSubmit={handleSubmit(onSubmit)} method="dialog">
        {/* if there is a button in form, it will close the modal */}
        <button className="btn btn-secondary">Sign Up</button>
      </form>
    </div>
    
  </div>
</div>
    
  )
}

export default Signup
