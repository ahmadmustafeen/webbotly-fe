import Link from "next/link";

const NavItems = [
  { id: 1, label: "Features", href: "/#features", active: true },
  { id: 2, label: "Integrations", href: "/#integrations", active: true },
  { id: 3, label: "About", href: "/about", active: true },
  { id: 4, label: "Pricing", href: "/#pricing", active: true },
  { id: 5, label: "Contact", href: "/#contact", active: true },
]

interface iNavItem {
  id: number,
  label: string,
  href: string
}


const NavItem = ({ label, href }: iNavItem) => {
  return <Link href={href} className="text-gray-900 text-base font-semibold hover:text-blue-600 transition-colors">{label}</Link>
}

const Navbar = () => {
  return <div className="flex justify-between w-11/12 mx-auto py-6 px-8">
    {/* logo */}
    <Link href="/" className="flex justify-center items-center w-fit gap-x-2">
      <div className="bg-red-700 w-10 h-10 rounded-xl" />
      <h1 className="text-lg text-gray-900 font-bold">
        Webbotly
      </h1>
    </Link>

    <div className="gap-x-10 flex justify-center items-center">
      {NavItems.map((item, key) => <NavItem {...item} key={key} />)}
    </div>


    {/* theme toggle button on right */}
    <div className="flex items-center gap-x-4">
      <Link href="/sign-in" className="text-gray-900 text-base font-semibold hover:text-blue-600 transition-colors">
        Log In
      </Link>
      <Link href="/sign-up" className="w-fit px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors">
        Start Free Trial
      </Link>
    </div>
  </div>
}


export { Navbar }