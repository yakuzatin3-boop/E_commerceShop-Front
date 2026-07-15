import { BrowserRouter, Routes, Route } from "react-router-dom";

import Mainlayout from "./component/layout/Mainlayout";
import Home from "./pages/Home";
import ProductDetail from "./component/product/ProductDetails";
import Cart from "./pages/Cart";
import { Toaster } from "react-hot-toast";
import Checkout from "./pages/Checkout";
import Register from "./pages/Register";
import Login from "./pages/Login";
import KHQRPayment from "./pages/KHQRPayment";
import About from "./pages/About";
import Products from "./pages/Products";
import OrderSuccess from "./pages/OrderSuccess";
import Profile from "./pages/Profile";
import Contact from "./pages/Contact";
import AdminLayout from "./pages/admin/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";
import ProductManagement from "./pages/admin/ProductManagement";
import CategoryManagement from "./pages/admin/CategoryManagement";
import BrandManagement from "./pages/admin/BrandManagement";
import OrderManagement from "./pages/admin/OrderManagement";
import UserManagement from "./pages/admin/UserManagement";
import AdminRoute from "./pages/admin/AdminRoute";

function App() {
  return (
    <BrowserRouter>
    <Toaster position="top-right" />
      <Routes>
         
        <Route path="/" element={<Mainlayout />}>

          <Route
            index
            element={<Home />}
          />

          <Route
            path="/product/:id"
            element={<ProductDetail />}
          />
          <Route path="/khqr/:orderId" element={<KHQRPayment/>}/>
          <Route path="/shop" element={<Products />} />
          <Route path="/products" element={<Products />} />
          <Route
            path="cart"
            element={<Cart />}
          />

          <Route path="/checkout" element={<Checkout/>}/>
          <Route path="/success" element={<OrderSuccess/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/contact" element={<Contact/>}/>
          <Route path="/profile" element={<Profile/>}/>
        </Route>
        <Route path="/register" element={<Register/>}/>
        <Route path="/login" element={<Login/>}/>

        <Route path="/admin" element={<AdminRoute><AdminLayout/></AdminRoute>}>
          <Route index element={<Dashboard/>} />
          <Route path="products" element={<ProductManagement/>} />
          <Route path="categories" element={<CategoryManagement/>} />
          <Route path="brands" element={<BrandManagement/>} />
          <Route path="orders" element={<OrderManagement/>} />
          <Route path="users" element={<UserManagement/>} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;