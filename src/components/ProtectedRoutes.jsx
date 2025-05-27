import { useContext } from "react"
import { Navigate } from "react-router-dom"
import Authcontext from "../context/Authcontext"

function ProtectedRoutes({ children }) {
  const { isLoggedIn } = useContext(Authcontext)

  return isLoggedIn ? children : <Navigate to="/login" />
}

export default ProtectedRoutes
