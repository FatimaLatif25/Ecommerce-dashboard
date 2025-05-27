import { useNavigate } from "react-router-dom"
import { Ripple } from "primereact/ripple"
import { useState } from "react"
import logo from "../assets/images/logo.webp"
import getSidebarItems from "../constant/SidebarItems"

function SideBar({ collapsed }) {
  const [openIndexes, setOpenIndexes] = useState([])
  const navigate = useNavigate()
  const sidebarItems = getSidebarItems(navigate)

  const toggleDropdown = (index) => {
    setOpenIndexes((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    )
  }

  return (
    <div
      className={`h-screen  select-none bg-white  ${
        collapsed ? "w-[75px]" : "w-[280px]"
      }`}
    >
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between px-4 pt-3">
          <span className="inline-flex items-center gap-2">
            <img src={logo} alt="logo" className="h-[40px]" />
            {!collapsed && (
              <h1 className="font-bold text-xl text-black">Ecme</h1>
            )}
          </span>
        </div>

        {/* Sidebar items */}
        <div className="overflow-y-auto mt-4">
          {!collapsed && (
            <span className="block px-3 pb-2 text-sm text-gray-400 m-3">
              DASHBOARD
            </span>
          )}
          <ul className="list-none p-0 m-0">
            {sidebarItems.map((item, index) => (
              <li key={index} className="mb-2">
                {!item.items ? (
                  <a
                    className="flex items-center p-2 gap-2 w-full cursor-pointer hover:bg-gray-200"
                    onClick={item.command}
                  >
                    <i className={`${item.icon} text-xl text-gray-700`}></i>
                    {!collapsed && (
                      <span className="font-medium text-gray-700">
                        {item.label}
                      </span>
                    )}
                    <Ripple />
                  </a>
                ) : (
                  <>
                    <div
                      className="flex items-center p-2 gap-2 w-full cursor-pointer hover:bg-gray-200 select-none"
                      onClick={() => toggleDropdown(index)}
                    >
                      <i className={`${item.icon} text-xl text-gray-700`}></i>
                      {!collapsed && (
                        <span className="font-medium text-gray-700">
                          {item.label}
                        </span>
                      )}
                      {!collapsed && (
                        <i
                          className={`pi ml-auto text-gray-600 transition-transform duration-200 ${
                            openIndexes.includes(index)
                              ? "pi pi-sort-up"
                              : "p pi-sort-down"
                          }`}
                        ></i>
                      )}
                      <Ripple />
                    </div>
                    {!collapsed && openIndexes.includes(index) && (
                      <ul className="list-none p-0 m-0 pl-6">
                        {item.items.map((subItem, subIndex) => (
                          <li key={subIndex}>
                            <a
                              className="flex items-center p-2 gap-2 w-full cursor-pointer hover:bg-gray-100"
                              onClick={subItem.command}
                            >
                              <i className={`${subItem.icon} text-gray-600`} />
                              <span className="text-gray-700">
                                {subItem.label}
                              </span>
                              <Ripple />
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default SideBar
