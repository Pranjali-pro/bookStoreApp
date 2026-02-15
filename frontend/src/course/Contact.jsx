import React from 'react'
import Navbar from '../Navbar'

const Contact = () => {
  return (
    
    <div>
    
    <div id="my_modal_1" className=" flex h-screen items-center justify-center">
  <div className="border-b-gray-700 shadow-md p-3">
    <h3 className="font-bold text-2xl text-center mb-3">Contact Us</h3>
    <div className=''>
        <span>Name</span><br/>
        <input  type='text' placeholder='Enter name' className='mt-2 pl-2 border rounded-md outline-none w-2xs h-8 mb-3'/><br/>
        <br/>
        <span>Email</span><br/>
        <input  type='email' placeholder='Enter Email' className='mt-2 pl-2 border rounded-md outline-none w-2xs h-8 mb-3'/><br/>
        <br/>
          <span>Message</span><br/>
        <textarea rows={4}  placeholder='Enter message' className='mt-2 pl-2 border rounded-md outline-none w-2xs'/><br/>
        
    </div>
    <div className="modal-action">
      <form  method="dialog">
        {/* if there is a button in form, it will close the modal */}
        <button className="btn btn-secondary">Submit</button>
      </form>
    </div>
    
  </div>
</div>
    </div>
  )
}

export default Contact
