import { Formik, Form } from "formik"
import InputField from "../../shared/InputField"
import ImageUploadField from "../../shared/ImageUploadField"
import { Button } from "primereact/button"
import * as Yup from "yup"
import axios from "axios"

function AddEditProduct() {
  const initialValues = {
    product_name: "",
    product_code: "",
    description: "",
    image: "", //we  will store image file as an object
    product_price: "",
    cost_price: "",
  }

  const validationSchema = Yup.object({
    product_name: Yup.string().required("Product name is required"),
    product_code: Yup.number().required("Product code is required"),
    description: Yup.string().required("Description is required"),
    product_price: Yup.number().required("Product price is required"),
    cost_price: Yup.number().required("Cost price is required"),
    image: Yup.mixed().test("required", "Image is required", (value) => value instanceof File)
  })

  const handleSubmit = async(data) => {
    console.log(data)
    //Here we post the product form data into json-server
    try {
      await axios.post("http://localhost:4000/products", data)
      alert("Product added successfully")
    } catch (error) {
      console.error(error)
    }
  }
  return (
    <>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        <Form>
          <div className="grid grid-cols-2 gap-4 m-4 w-full">
            <div className="bg-white rounded-lg shadow-lg">
              <h1 className="text-xl font-bold p-4">Basic Information</h1>
              <div className="p-4">
                <InputField
                  label="Product Name"
                  name="product_name"
                  type="text"
                  placeholder="Product Name"
                />
                <InputField
                  label="Producct Code"
                  name="product_code"
                  type="number"
                  placeholder="Product Code"
                />
                <InputField
                  label="Description"
                  name="description"
                  type="text"
                  placeholder="Product description"
                />
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg">
              <h1 className="text-xl font-bold p-4">Pricing</h1>
              <div className="p-4">
                <ImageUploadField name="image" label="Upload Product Image" />
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg">
              <h1 className="text-xl font-bold p-4">Pricing</h1>
              <div className="p-4">
                <InputField
                  label="Product price"
                  name="product_price"
                  type="number"
                  placeholder="$0.00"
                />
                <InputField
                  label="Cost price"
                  name="cost_price"
                  type="number"
                  placeholder="$0.00"
                />
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-4 m-4">
            <Button
              label="Cancel"
              type="button"
              pt={{
                root: {
                  className:
                    "!bg-white !text-gray-500 !border-none text-lg text-center text-bold px-4 py-2 rounded-md",
                },
              }}
            />
            <Button
              label="Save"
              type="submit"
              pt={{
                root: {
                  className:
                    "bg-blue-400 text-white text-lg text-center text-bold px-4 py-2 rounded-md",
                },
              }}
            />
          </div>
        </Form>
      </Formik>
    </>
  )
}

export default AddEditProduct
