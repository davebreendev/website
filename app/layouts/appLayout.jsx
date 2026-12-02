import { Outlet } from "react-router";

import Header from "../components/header/Header";
import Footer from "../components/footer/Footer";

export default function AppLayout() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  )
}
