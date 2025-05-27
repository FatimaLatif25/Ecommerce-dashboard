import { Toolbar } from "primereact/toolbar"
import { Button } from "primereact/button"

function ToolBar({ onToggleSidebar }) {
  const startContent = (
    <div className="flex justify-center items-center gap-3">
      <Button
        icon="pi pi-bars"
        rounded
        aria-label="bar"
        onClick={onToggleSidebar}
        pt={{
          root: {
            className:
              "!bg-white !text-gray-500 border !border-none hover:!bg-gray-200 ",
          },
          icon: { className: "!text-xl" },
        }}
      />

      <Button
        icon="pi pi-search"
        rounded
        aria-label="search"
        pt={{
          root: {
            className:
              "!bg-white !text-gray-500 border !border-none hover:!bg-gray-200 ",
          },
          icon: { className: "!text-xl" },
        }}
      />
    </div>
  )

  const endContent = (
    <div className="flex justify-center items-center gap-2">
      <Button
        icon="pi pi-bell"
        rounded
        aria-label="notification"
        pt={{
          root: {
            className:
              "!bg-white !text-gray-500 border !border-none hover:!bg-gray-200 ",
          },
          icon: { className: "!text-xl" },
        }}
      />

      <Button
        icon="pi pi-cog"
        rounded
        aria-label="setting"
        pt={{
          root: {
            className:
              "!bg-white !text-gray-500 border !border-none hover:!bg-gray-200 ",
          },
          icon: { className: "!text-xl" },
        }}
      />
      <Button
        icon="pi pi-user"
        rounded
        aria-label="user"
        pt={{
          root: {
            className:
              "!bg-white !text-gray-500 border !border-none hover:!bg-gray-200 ",
          },
          icon: { className: "!text-xl" },
        }}
      />
    </div>
  )
  return (
    <>
      <div className="">
        <Toolbar
          start={startContent}
          end={endContent}
          pt={{
            root: {
              className: "!bg-white shadow-lg",
            },
          }}
        />
      </div>
    </>
  )
}

export default ToolBar
