
import React from "react";
import {HashRouter,Routes,Route, useLocation} from "react-router-dom";
import Header from "./component/Header";
import { CartProvider } from "./context/CartContext";

import Home from "./pages/Home";
import Footer from "./component/Footer";
import "./App.css";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import FoodCard from "./component/Foodcard";
import FoodDetails from "./pages/FoodDetails";
import Payment from "./pages/Payment";
import Search from "./pages/Search";
import Watchlist from "./pages/Watchlist";
import Admin from "./Admin/Admin";
import AdminDashboard from "./Admin/AdminDashboard";
import Myorders from "./pages/Myorders";
import Track from "./pages/Track";
import Menu from "./pages/Menu";
import Restaurants from "./pages/Restaurants";
import About from "./pages/About";
import Contact from "./pages/Contact";






function AppContent() {
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith("/admin");

  return (
    <>
      {!isAdminPage && <Header />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/restaurants" element={<Restaurants />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/cart" element={<Cart/>} />
        <Route path="/Foodcard" element={<FoodCard/>} />
        <Route path="/food/:id" element={<FoodDetails />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/search" element={<Search />} />
        <Route path="/watchlist" element={<Watchlist />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/admin/login" element={<Admin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/myorders" element={<Myorders />} />
        <Route path="/track" element={<Track/>} />
        <Route path="/track/:orderId" element={<Track/>} />





        
        
        
        
        
        
        
        
        
      </Routes>

      {!isAdminPage && <Footer />}
    </>
  );
}

function App() {
  return (
    <CartProvider>
      <HashRouter>
        <AppContent />
      </HashRouter>
    </CartProvider>
  );
}

export default App;