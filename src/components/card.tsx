import React from 'react'

type Props = {
  children: React.ReactNode
}

function Card({children}: Props) {
  return (
    <div className="mt-2 sticky top-4 flex flex-col justify-center rounded border-0 lg:border lg:border-gray-300 sm:border-0 lg:bg-white sm:bg-gray-100 p-2 lg:px-3 lg:block ">
    <div className="px-2 py-1 text-gray-500">
      <h4></h4>
     {children}
    </div>
  </div>
  )
}

export default Card