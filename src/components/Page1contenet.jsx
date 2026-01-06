import React from 'react'
import Leftcontent from './Leftcontent'
import Rightcontent from './Rightcontent'
const Page1contenet = (props) => {
    console.log(props.user)
  return (
    <div className='flex gap-3 py-10 px-16 items-center h-[85vh] '>
        <Leftcontent/>
        <Rightcontent user={props.user}/>
    </div>
  )
}

export default Page1contenet