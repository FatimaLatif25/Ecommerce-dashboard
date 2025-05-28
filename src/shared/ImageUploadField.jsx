import { FileUpload } from "primereact/fileupload"
import { ErrorMessage, useFormikContext } from "formik"

function ImageUploadField({ label, name }) {
  const { setFieldValue, setFieldTouched, touched, errors } = useFormikContext()
  const hasError = touched[name] && errors[name]

  const handleUpload = (event) => {
    const file = event?.files?.[0]
    if (file) {
      setFieldValue(name, file)
      setFieldTouched(name, true)
    }
  }
  return (
    <div>
      <div className="mb-4">
        <label className="text-base font-semibold text-center text-gray-500 block mb-2">
          {label}
        </label>
        <FileUpload
          name={name}
          accept="image/*"
          customUpload
          mode="basic"
          onSelect={handleUpload}
          onClear={() => setFieldValue(name, null)}
          pt={{
            root: {
              className: hasError
                ? "border border-red-500 placeholder-red-500"
                : "bg-gray-100 flex justify-center items-center focus:bg-white focus:outline-blue-400 focus:ring-0",
            },
          }}
        />
        <ErrorMessage
          name={name}
          component="div"
          className="text-red-500 mt-1"
        />
      </div>
    </div>
  )
}

export default ImageUploadField
