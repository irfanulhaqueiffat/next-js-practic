import Image from 'next/image'
import React from 'react'
import pic from '../../../../public/istockphoto-2190268160-1024x1024.webp'


const page = () => {
  return (
    <div className='flex justify-center mt-20'><h1>hello </h1>
    <Image src={pic} alt='cat'/>
    
    
    
    </div>
  )
}

export default page