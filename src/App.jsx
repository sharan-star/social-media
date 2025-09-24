import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Sidebar from "./components/Sidebar";
import { useState } from "react";
import Postlistprovider from "./store/Post-list-store";
import { Outlet } from "react-router-dom";
function App() {
  const [selectedtab, setselectedtab] = useState("Home");
  return (
    <Postlistprovider>
      <div className="app-container">
        <Sidebar
          Selectedtab={selectedtab}
          setselectedtab={setselectedtab} 
        ></Sidebar>
        <div className="content">
          <Header></Header>
          <Outlet></Outlet>

          <Footer></Footer>
        </div>
      </div>
    </Postlistprovider>
  );
}

export default App;
