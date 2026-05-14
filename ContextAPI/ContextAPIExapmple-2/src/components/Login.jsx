import React, { useContext } from 'react'
import UserContext from '../context/UserContext'

function Login() {
  const { count } = useContext(UserContext)
  return (
    <div>
      <h2>Copy counter is:{count}</h2>
    </div>
  )
}

export default Login
