import React from 'react'
import list from './assets/list.json'
import Card from './Card'

const Freebook = () => {

  const freeBooks = list.filter(
    (item) => item.category === "free"
  );

  return (
    <div className='max-w-screen-2xl container mx-auto md:px-20 px-4 '>

      <h1 className='text-2xl font-bold text-center mt-10'>
        Free Courses
      </h1>

      <div className='flex flex-wrap gap-6 justify-center mt-8'>
        {freeBooks.map((item) => (
          <Card key={item.id} item={item} />
        ))}
      </div>

    </div>
  )
}

export default Freebook
