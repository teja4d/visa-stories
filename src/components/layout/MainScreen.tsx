import React from 'react'

type Props = {
  leftSideChildren?: React.ReactNode
  centerSideChildren: React.ReactNode
  rightSideChildren?: React.ReactNode
  children?:React.ReactNode,
  fullWidth?:boolean,
  centerLoading?:React.ReactNode,
  isLoading?:boolean
}

function MainScreen({leftSideChildren,
  centerSideChildren,
  rightSideChildren,
  children,
  centerLoading,
  isLoading=false
}: Props) {
  return (
      <main className='xs:px-0 mx-auto max-w-7xl bg-gray-100 px-0 lg:px-8'>
        <section aria-labelledby='products-heading' className='min-h-screen'>
          <div className='grid grid-cols-1 gap-x-4 lg:grid-cols-5 '>
            {/* <!-- Left --> */}
            {leftSideChildren && <div className='mt-2 hidden lg:block sm:hidden'>{leftSideChildren}</div>}
            {/* <!-- Main --> */}
             <div className='lg:col-span-3'>{isLoading? centerLoading :centerSideChildren}</div>
            {/* <!-- right --> */}
            {leftSideChildren && <div className='lg:col-span-1 hidden lg:block sm:hidden'>{rightSideChildren}</div>}
          </div>
          {children}
        </section>
      </main>
  )
}

export default MainScreen;