import SideBar from "../shared/Sidebar"
import ToolBar from "../shared/Toolbar"
import { Outlet } from "react-router-dom"
import { useState } from "react"

function MainLayout({ children, visible, setVisible }) {
  const [collapsed, setCollapsed] = useState(false)
  return (
    <>
      <div className="grid grid-cols-12 min-h-screen">
        <div
          className={`${
            collapsed ? "col-span-1" : "col-span-2"
          } transition-all duration-300`}
        >
          <SideBar collapsed={collapsed} />
        </div>
        <div
          className={`${
            collapsed ? "col-span-11" : "col-span-10"
          } bg-gray-200 transition-all duration-300`}
        >
          <ToolBar onToggleSidebar={() => setCollapsed((prev) => !prev)} />
          <div className=" px-4 py-2">
            <main>
              <Outlet />
            </main>
          </div>
        </div>
      </div>
    </>
  )
}

export default MainLayout
