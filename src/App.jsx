import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import AuthForm from "./pages/auth/Auth";
import Products from "./pages/Products";
import Cart from "./pages/cart/Cart";
import Home from "./pages/Home";
import MainLayout from "./pages/MainLayout";
import { useSelector } from "react-redux";

function App() {
  const cart = useSelector((state) => state.cart.cartItems);
  console.log(cart);
  
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          {/* Added the missing '/' before '>' below */}
          <Route index element={<Home />} />
          <Route path="navbar" element={<Navbar />} />
          <Route path="auth" element={<AuthForm />} />
          <Route path="products" element={<Products />} />
          <Route path="cart" element={<Cart />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
