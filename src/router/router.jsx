import { BrowserRouter, Router, Routes, Route } from "react-router-dom"
import Login from "../pages/Login"
import ProtectedRoutes from "../components/ProtectedRoutes"
import MainLayout from "../layout/MainLayout"
import Dashboard from "../pages/Dashboard"
import ProductList from "../pages/products/ProductList"
import Registration from "../pages/Registration"
import Marketing from "../pages/Marketing"
import Analytics from "../pages/Analytics"
import AddEditProduct from "../pages/products/AddEditProduct"

function router() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/Registration" element={<Registration />} />
          <Route path="/login" element={<Login />} />
          <Route
            element={
              <ProtectedRoutes>
                <MainLayout></MainLayout>
              </ProtectedRoutes>
            }
          >
            <Route path="/dashboard" element={<Dashboard />} />
            <Route
              path="/dashboard/products/product-list"
              element={<ProductList />}
            />
             <Route
              path="/dashboard/products/add-product"
              element={<AddEditProduct />}
            />
            <Route path="/dashboard/marketing" element={<Marketing />} />
            <Route path="/dashboard/analytics" element={<Analytics />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default router
