import React from 'react'
import Rightcard from './Rightcard'

const Rightcontent = (props) => {
  return (
    <div id="right"className='h-full w-3/3  flex rounded-4xl  flex-nowrap gap-5 overflow-auto'>
        {props.user.map(function(elem,idx){
            return <Rightcard key={idx} id={idx} img={elem.img} tag={elem.tag} color={elem.color} />
        })}
    </div>
  )
}

export default Rightcontent