import logo from "../assets/images/logo.webp"
import { Formik, Form } from "formik"
import InputField from "../shared/InputField"
import { Button } from "primereact/button"
import authBackgroundImage from "../assets/images/auth-side-bg.png"
import * as Yup from "yup"
import { useNavigate } from "react-router-dom"
import { useContext, useEffect } from "react"
import Authcontext from "../context/Authcontext"
import { Navigate } from "react-router-dom"

function Registration() {
  const { isLoggedIn, setIsLoggedIn } = useContext(Authcontext)
  const navigate = useNavigate()

  const initialValues = {
    username: "",
    email: "",
    password: "",
  }

  //   useEffect(() => {
  //   if (isLoggedIn) {
  //     navigate("/dashboard")
  //   }
  // }, [isLoggedIn, navigate])

  const validationSchema = Yup.object({
    username: Yup.string().required("Username is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    password: Yup.string()
      .min(6, "Password must contains at least 6 words")
      .required("Password is required"),
  })

  const handleSubmit = (values) => {
    const { username, email, password } = values
    try {
      const existingUser = localStorage.getItem("user")
      if (existingUser && existingUser.email === email) {
        alert("User is already exist")
      }
      const newUser = { username, email, password }
      localStorage.setItem("user", JSON.stringify(newUser))
      navigate("/login")
    } catch (error) {
      alert(error.message)
    }
  }

  return (
    <div className="flex flex-auto flex-col h-[100vh] bg-white-300">
      <div className="flex p-6 w-full h-full bg-white-300">
        <div className="bg-white-100 flex flex-col flex-1 justify-center items-end">
          <div className="w-full px-7 lg:max-w-[450px] max-w-[350px] h-full">
            <div className="mb-8">
              <img src={logo} alt="logo" className="h-[60px]" />
            </div>
            <div className="mb-4">
              <h1 className="text-bold font-serif text-3xl mb-2">
                Welcome back!
              </h1>
              <p className="text-semibold">
                Please enter your credentials to sign in!
              </p>
            </div>
            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              <Form>
                <InputField
                  label="Username"
                  name="username"
                  type="text"
                  placeholder="Username"
                />
                <InputField
                  label="Email"
                  name="email"
                  type="text"
                  placeholder="Email"
                />
                <InputField
                  label="Password"
                  name="password"
                  type="password"
                  placeholder="Password"
                />
                <div className="mt-1 mb-4">
                  <a href="" className="font-semibold underline text-md">
                    Forget Password
                  </a>
                </div>
                <Button
                  label="Sign In"
                  type="submit"
                  pt={{
                    root: {
                      className:
                        "w-full bg-blue-400 text-white text-lg text-center text-bold px-4 py-2 rounded-md",
                    },
                  }}
                />
              </Form>
            </Formik>
            <div className="mt-7">
              <div className=" flex justify-center items-center font-semibold mb-4">
                <div className="flex-grow border-t border-gray-300"></div>
                <span className="text-gray-600 mx-3">or continue with</span>
                <div className="flex-grow border-t border-gray-300"></div>
              </div>
              <div className="flex flex-items gap-4">
                <Button
                  label="Google"
                  type="button"
                  pt={{
                    root: {
                      className:
                        "w-full bg-white-400 border border-gray-400 text-gray-400 text-base text-center font-semibold px-4 py-2 rounded-md hover:border-blue-400 hover:text-blue-400",
                    },
                  }}
                />
                <Button
                  label="Github"
                  type="button"
                  icon="pi pi-google"
                  pt={{
                    root: {
                      className:
                        "w-full bg-white-400 border border-gray-400 text-gray-400 text-base text-center font-semibold px-4 py-2 rounded-md hover:border-blue-400 hover:text-blue-400",
                    },
                  }}
                />
              </div>
              <div className="flex justify-center items-center mt-2">
                <span className="text-gray-400">
                  Don't have an account yet?
                </span>
                <a href="" className="text-sm font-bold underlined ml-1">
                  Sign up
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white-400 lg:flex flex-col justify-center items-end flex-1">
          <div className="px-10 py-6 w-full max-w-[580px] h-full">
            <img
              src={authBackgroundImage}
              alt="bg-auth-image"
              className="rounded-3xl w-full h-full object-fit"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Registration
