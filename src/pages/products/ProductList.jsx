import { Button } from "primereact/button"
import { DataTable } from "primereact/datatable"
import { Column } from "primereact/column"
import { useState, useEffect } from "react"
import axios from "axios"
import { Paginator } from "primereact/paginator"
function ProductList() {
  const [products, setProducts] = useState([])
  const [first, setFirst] = useState(0)
  const [rows, setRows] = useState(10)
  const [currentPageProduct, setCurrentPageProduct] = useState([])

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

  const onPageChange = (event) => {
    setFirst(event.first)
    setRows(event.rows)
  }

  useEffect(() => {
    const productData = products.slice(first, first + rows)
    setCurrentPageProduct(productData)
  }, [first, rows, products])

  return (
    <>
      <div className="bg-white flex md:flex-col my-4 mx-4 p-4 max-w-[1100px] shadow-md rounded-lg">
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
                    "w-full !bg-white !border-gray-400 !text-gray-400 text-sm text-center !font-semibold px-4 py-4 rounded-md hover:!border-blue-400 hover:!text-blue-400",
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
                    "w-full text-sm !text-center font-semibold p-4 rounded-md !hover:border-blue-400",
                },
              }}
            />
          </div>
        </div>
        <div className="overflow-x-auto mt-6 p-4">
          <DataTable value={currentPageProduct} tableStyle={{ minWidth: "800px" }}>
            {currentPageProduct.length > 0 &&
              Object.keys(currentPageProduct[0]).map((key) => (
                <Column
                  key={key}
                  field={key}
                  header={key.charAt(0).toUpperCase() + key.slice(1)}
                />
              ))}
          </DataTable>
        </div>
      </div>
        <Paginator
          first={first}
          rows={rows}
          totalRecords={products.length}
          rowsPerPageOptions={[10, 20, 30]}
          onPageChange={onPageChange}
        />
    </>
  )
}

export default ProductList
