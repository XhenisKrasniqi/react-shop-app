import React from 'react'

function Button({children,type='button' ,onClick}) {
  return (
    <button type={type} onClick={onClick} className='w-full rounded-lg 
    bg-slate-900 px-5 py-2 text-sm font-semibold text-white hover:bg-slate-700'>
      {children}
    </button>
  )
}

export default Button