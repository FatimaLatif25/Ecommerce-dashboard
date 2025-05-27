import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import "primereact/resources/themes/bootstrap4-light-blue/theme.css"; 
import "primereact/resources/primereact.min.css"
import "primeicons/primeicons.css"
import App from "./App.jsx"
import  { AuthProvider }  from "./context/Authcontext.jsx"

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>
)
