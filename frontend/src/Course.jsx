// import React from 'react'
// import list from './assets/list.json'
// import Freebook from './Freebook';
// import Bannerimg from './assets/Banner.png'
// const Course = () => {
//       console.log(list);
//           const card=(<>
//              <div className="card bg-base-100 w-96 shadow-sm flex">
//           <figure className="px-10 pt-10">
//             <img
//               src={Bannerimg}
//               alt="Shoes"
//               className="rounded-xl" />
//           </figure>
//           <div className="card-body items-center text-center ">
            
//             <h2 className="card-title flex">Story <div className="badge badge-secondary rounded-full">free</div></h2>
            
//             <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
//             <div className="card-actions">
//               <button className="btn btn-primary">Buy Now</button>
//             </div>
//           </div>
//         </div>
//              </>)             

//   return (
//     <>
//     <div className='max-w-screen-2xl container mx-auto md:px-20 px-4 '>
//         <div className='pt-40 items-center justify-center text-center'>
      
        
//       <h1 className='text-2xl font-semibold md:text-4xl'>We're Delighted to have you 
//         <span className='text-pink-500'> Here!</span></h1>
//         <p className='mt-12'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias ipsum voluptatum eius, explicabo voluptas, quos sed possimus et numquam dicta aut veniam beatae vitae quibusdam vel ab. Possimus repellendus eligendi, accusamus, atque fugit deleniti ipsam non neque illo excepturi sed. Harum eveniet voluptate, aut laboriosam possimus est cupiditate. Velit, ipsam.</p>
//         <button className='text-white bg-pink-500 py-2 px-4 rounded-lg mt-4 hover:bg-pink-700 duration-300' >Back</button>
//       </div>
//       <div>
//         {card}
//         { 
//             list.map((item)=>{
//                 <card key={item.id} item={item}/>
//                 {card}
//             }
//         )
//         }
//       </div>
//     </div>
//     </>
//   )
// }

// export default Course
import React from 'react'
import list from './assets/list.json'
import Card from './Card'
import {Link} from 'react-router-dom'
const Course = () => {

  return (
    <div className='max-w-screen-2xl container mx-auto md:px-20 px-4'>
<div>
  <Link to='/'>
  <button className='btn btn-info mt-20'>Back</button>
  </Link>
</div>
      <div className='pt-10 text-center'>
        <h1 className='text-2xl font-semibold md:text-4xl'>
          All Available Courses
        </h1>

        <p className='mt-6'>
          Browse all our courses below.
        </p>
      </div>

      <div className='flex flex-wrap gap-6 justify-center mt-10'>
        {list.map((item) => (
          <Card key={item.id} item={item} />
        ))}
      </div>

    </div>
  )
}

export default Course
