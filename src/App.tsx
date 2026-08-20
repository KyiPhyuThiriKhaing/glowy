import { BrowserRouter, Routes, Route } from "react-router-dom";

import { GameProvider } from "./context/GameContext";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Salon from "./pages/Salon";
import Shop from "./pages/Shop";
import Customize from "./pages/Customize";
import Profile from "./pages/Profile";

function App() {
  return (
    <GameProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/salon" element={<Salon />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/customize" element={<Customize />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </BrowserRouter>
    </GameProvider>
  );
}

export default App;