import React from 'react'
import Bannerimg from './assets/Banner.png'

const Card = ({ item }) => {
  return (
    <div className="card bg-base-100 w-96 shadow-sm hover:scale-105 ">
      
      <figure className="px-10 pt-10">
        <img
          src={Bannerimg}
          alt={item.title}
          className="rounded-xl"
        />
      </figure>

      <div className="card-body items-center text-center">
        
        <h2 className="card-title flex gap-2">
          {item.title}
          <div className="badge badge-secondary rounded-full">
            {item.category}
          </div>
        </h2>

        <p>{item.description}</p>

        <div className="card-actions">
            <button className="btn btn-active">Rs.{item.price}</button>
          <button className="btn btn-primary">
            Buy Now
          </button >
        </div>

      </div>
    </div>
  )
}

export default Card
