import "./App.css";
import Nav from "./Component/Nav";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomeLayout from "./Pages/Home/HomeLayout";
import Dining from "./Pages/Dining/Dining";
import Cart from "./Pages/Cart/Cart";
import Nav2 from "./Component/Nav2";
import EatHere from "./Component/EatHere";
import CheckOutPage from "./Component/CheckOutPage";
import CacheTest from "./CacheTest"

function App() {
  return (
    <div className="App flex flex-col ">
      <BrowserRouter>
        {/* Navigation Bar */}
        <Nav />

        {/* Routes */}
        <Routes>
          <Route path="/" element={<HomeLayout />} />
          <Route path="/dining" element={<Dining />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/eat-here" element={<EatHere />} />
          <Route path="/checkout" element={<CheckOutPage />} />
           <Route path="/cache-test" element={<CacheTest />} />
          {/* You can add more pages here */}
        </Routes>

        <Nav2/>
      </BrowserRouter>
    </div>
  );
}

export default App;
