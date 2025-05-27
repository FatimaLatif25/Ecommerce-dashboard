import { InputText } from "primereact/inputtext"
import { Field, useFormikContext } from "formik"
import { ErrorMessage } from "formik"

function InputField({ label, name, type, placeholder }) {
  const { touched, errors } = useFormikContext()
  const hasError = touched[name] && errors[name]
  return (
    <div className="mb-4">
      <label htmlFor={name} className="text-base font-semibold text-gray-500">
        {label}
      </label>
      <div className="mt-2">
        <Field name={name}>
          {({ field }) => (
            <InputText
              label={label}
              name={name}
              type={type}
              placeholder={placeholder}
              {...field}
              pt={{
                root: {
                  className: `w-full px-4 py-3 rounded-md ${
                    hasError
                      ? "border border-red-500 placeholder-red-500"
                      : "bg-gray-100 focus:bg-white focus:outline-blue-400 focus:ring-0"
                  }`,
                },
              }}
            />
          )}
        </Field>
        <ErrorMessage name={name} component="div" className="text-red-500 " />
      </div>
    </div>
  )
}

export default InputField
