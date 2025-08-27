"use client"
import React from 'react'
import { useState } from 'react';


function Counter() {
  let [numbr, setNumb] = useState(0)
  
  function Click() {
    setNumb(numbr++)
  }

  return (
    <div onClick={Click} className='select-none font-extralight'>{numbr}</div>
  )
}

export default Counter