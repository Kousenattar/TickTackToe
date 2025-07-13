import React from 'react'

const TickTackToe = () => {
  return (
    <div className='w-full h-screen bg-gray-950 '>
        <h1 className='text-white'>Tick Tack Toe</h1>
        <div className=''>
            <div className='row p-1 m-1 flex justify-center'>
                <div className='w-20 h-20 bg-gray-800  m-1'><button></button></div>
                <div className='w-20 h-20 bg-gray-800 m-1' ></div>
                <div className='w-20 h-20 bg-gray-800 m-1' ></div>
            </div>
            <div className='row p-1 m-1 flex justify-center'>
                <div className='w-20 h-20 bg-gray-800  m-1' ></div>
                <div className='w-20 h-20 bg-gray-800 m-1' ></div>
                <div className='w-20 h-20 bg-gray-800 m-1' ></div>
            </div>
            <div className='row p-1 m-1 flex justify-center'>
                <div className='w-20 h-20 bg-gray-800  m-1' ></div>
                <div className='w-20 h-20 bg-gray-800 m-1' ></div>
                <div className='w-20 h-20 bg-gray-800 m-1' ></div>
            </div>
        </div>
    </div>
  )
}

export default TickTackToe