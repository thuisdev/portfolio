import { Outlet } from "react-router-dom"
import Footer from "./Footer"
import Header from "./Header"
import JsonLd from "./JsonLd"

const Layout = () => {
  return (
    <>
      <JsonLd />
      <Header />
      <main className="pt-[64px]">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default Layout