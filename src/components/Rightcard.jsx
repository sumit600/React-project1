import React from 'react'

const Rightcard = (props) => {
  return (
    <div className='h-full w-76  rounded-4xl relative overflow-hidden shrink-0'>
        <img className='h-full w-full object-cover' src={props.img} alt="" />
        <div className='absolute top-0 left-0 h-full w-full  flex flex-col justify-between p-10'>
            <h2 className='bg-white h-12 w-12 text-xl font-bold rounded-full flex justify-center items-center'>{props.id+1}</h2>
            <div>
                <p className='text-lg leading-normal mb-5 font-semibold text-white '>Lorem ipsum dolor sit amet consectetur adipisicin. Lorem ipsum dolor sit amet consectetur adipisicing. Lorem, ipsum dolor.</p>
                <div className='flex justify-between text-white'>
                    <button style={{background:props.color}}className=' rounded-2xl px-4 py-1 font-medium'>{props.tag}</button>
                    <button style={{background:props.color}}className='  rounded-2xl px-2 py-1 font-bold'><i className="ri-arrow-right-line"></i></button>
                </div>

        
            </div>
        </div>

    </div>
  )
}

export default Rightcard