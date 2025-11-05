import React from 'react'

const Cards = ({item}) => {
    // console.log(item)
  return (
   <>
   <div className='mt-4 '>
    <div className="card bg-base-100 w-100 p-3 shadow-sm hover:scale-105 duration-200 ">
  <figure>
    <img className='size-[340px] rounded-xl'
      src={item.image}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">
      {item.name}
      <div className="badge badge-secondary">{item.Category}</div>
    </h2>
    <p>{item.title}</p>
    <div className="card-actions justify-between">
      <div className="badge badge-outline px-4 py-4">$ {item.price}</div>
      <div className="badge badge-outline px-4 py-4 rounded-full  hover:bg-pink-500 text-white duration-200 cursor-pointer  ">Buy now</div>
    </div>
  </div>
</div>
   </div>
   </>
  )
}

export default Cards
