import { createContext, useEffect, useState } from "react"

const Authcontext = createContext()
export const AuthProvider = ( {children} ) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

 useEffect(() => {
    const user = localStorage.getItem("user")
    if (user) {
      setIsLoggedIn(true)
    }
  }, [])


  return (
    <Authcontext.Provider value={{ isLoggedIn, setIsLoggedIn }}>{children}</Authcontext.Provider>
  )
}

export default Authcontext
