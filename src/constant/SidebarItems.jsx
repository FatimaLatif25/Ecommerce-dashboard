const getSidebarItems = (navigate) => [
  {
    label: "Ecommerce",
    icon: "pi pi-shopping-cart",
    command: () => navigate("/dashboard"),
  },
  {
    label: "Products",
    icon: "pi pi-briefcase",
    items: [
      {
        label: "List",
        icon: "pi pi-list",
        command: () => navigate("/dashboard/products/product-list"),
      },
      {
        label: "Add Product",
        icon: "pi pi-plus",
        command: () => navigate("/dashboard/products/add-product"),
      }
    ],
  },
  {
    label: "Marketing",
    icon: "pi pi-bell",
    command: () => navigate("/dashboard/marketing"),
  },
  {
    label: "Analytics",
    icon: "pi pi-chart-bar",
    command: () => navigate("/dashboard/analytics"),
  },
]
export default getSidebarItems
