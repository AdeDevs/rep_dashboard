import BeansBoy from "./components/Beans";
import BreadMan from "./components/Bread";
import EggMan from "./components/Egg";
import HomePage from "./components/Home"
import { NavLink, Route, Routes } from "react-router-dom";

function App() {
  return (
    <div>
      <div className="parent">
        <div className="template">
          <div className="menu top">
            <h1>course rep dashboard</h1>
            <section className="top-extra">
              <input type="text" placeholder="Search"/>
              <button>P</button>
            </section>
          </div>
          <div className="menu side">
            <ul>
              <li><NavLink to="/">Dashboard</NavLink></li>
              <li><NavLink to="/egg">Payment</NavLink></li>
              <li><NavLink to="/bread">Course Material</NavLink></li>
              <li><NavLink to="beans">Announcement</NavLink></li>
            </ul>
            <button>Logout</button>
          </div>
          <div className="crate">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/egg" element={<EggMan />} />
              <Route path="/bread" element={<BreadMan />} />
              <Route path="/beans" element={<BeansBoy />} />
            </Routes>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
