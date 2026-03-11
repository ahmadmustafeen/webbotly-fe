
const NavItems = [
  { id: 1, label: "Features", active: true },
  { id: 2, label: "Integrations", active: true },
  { id: 3, label: "About", active: true },
  { id: 4, label: "Pricing", active: true },
  { id: 4, label: "Contact", active: true },
]

interface iNavItem {
  id: number,
  label: string
}


const NavItem = ({ id, label }: iNavItem) => {
  return <p className="text-gray-900 text-base font-semibold">{label}</p>
}

const Navbar = () => {
  return <div className="flex justify-between w-11/12 mx-auto py-6 px-8">
    {/* logo */}
    <div className="flex justify-center items-center w-fit gap-x-2">
      <div className="bg-red-700 w-10 h-10 rounded-xl" />
      <h1 className="text-lg text-gray-900 font-bold">
        Webbotly
      </h1>
    </div>

    <div className="gap-x-10 flex justify-center items-center">
      {NavItems.map((item, key) => <NavItem {...item} key={key} />)}
    </div>

    {/* theme toggle button on right */}
    <div className="flex items-center gap-x-4">
      <p className="text-gray-900 text-base font-semibold">Log In</p>
      <button className="w-fit px-4 py-2 bg-gray-900 text-white rounded-lg">
        Start Free Trial
      </button>
    </div>
  </div>
}


export { Navbar }