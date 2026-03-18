import { Outlet } from "react-router-dom";
import Header from "./Header";
import "./style.css";

const Layout = () => {
  return (
    <div className="app">
      <Header />
      <main className="app__main">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
