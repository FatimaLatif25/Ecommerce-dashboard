import { Button } from "primereact/button"
import { DataTable } from "primereact/datatable"
import { Column } from "primereact/column"
import { useState, useEffect } from "react"
import axios from "axios"
function ProductList() {
  const [products, setProducts] = useState([])

  const getAllProducts = async () => {
    try {
      const response = await axios.get("http://localhost:4000/products")
      setProducts(response.data)
    } catch (error) {
      console.log("Error", error)
    }
  }

  useEffect(() => {
    getAllProducts()
  }, [])

  return (
    <div className="bg-white flex w-2/3 lg:flex-col mt-4 mx-4 p-4 w-full rounded-lg">
      <div className="flex justify-between items-center px-3 py-2">
        <h1 className="font-bold text-lg">Product List</h1>
        <div className="flex justify-center items-center gap-4">
          <Button
            label="Export"
            icon="pi pi-upload"
            type="button"
            pt={{
              root: {
                className:
                  "w-full !bg-white border border-gray-400 !text-gray-400 text-base text-center font-semibold px-4 py-4 !rounded-lg !hover:border-blue-400 !hover:text-blue-400",
              },
            }}
          />
          <Button
            label="Product"
            type="button"
            icon="pi pi-plus"
            pt={{
              root: {
                className:
                  "w-full text-gray-400 text-lg !text-center font-semibold p-3 !rounded-lg hover:border-blue-400 hover:text-blue-400",
              },
            }}
          />
        </div>
      </div>
      <div className="overflow-x-auto mt-6 p-4">
        <DataTable value={products} tableStyle={{ minWidth: "800px" }}>
          {products.length > 0 &&
            Object.keys(products[0]).map((key) => (
              <Column
                key={key}
                field={key}
                header={key.charAt(0).toUpperCase() + key.slice(1)}
              />
            ))}
        </DataTable>
      </div>
    </div>
  )
}

export default ProductList
