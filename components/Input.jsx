import React from 'react'

const Input = ({type,name,data}) => {
  return (
    <input type={type} name={name} id={id} value={data[name] || ' '}/>
  )
}

export default Input 