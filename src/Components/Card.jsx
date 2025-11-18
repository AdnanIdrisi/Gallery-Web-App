import React from 'react'

const Card = (props) => {
  return (
    <div>
        <a href={props.elem.url} target='_blank' className='flex items-center flex-col'>
          <div className='h-40 w-44 bg-white rounded-xl overflow-hidden'>
            <img className='h-full w-full object-cover' src={props.elem.download_url} alt="" />
          </div>
          <h2 className='font-bold text-lg text-black'>{props.elem.author}</h2>
        </a>
    </div>
  )
}

export default Card