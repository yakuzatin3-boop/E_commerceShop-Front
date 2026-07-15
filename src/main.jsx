import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

import { AuthProvider } from './context/AuthContect.jsx';
import { ProductProvider } from './context/ProductContext.jsx';
import { OrderProvider } from './context/OrderContext.jsx';
import { CategoryProvider } from './context/CategoryContext.jsx';
import { UserProvider } from './context/Usercontext.jsx';
import { CartProvider } from './context/CartContext.jsx';
import { BrandProvider } from './context/BrandContext.jsx';
import { FilterProvider } from './context/Filtercontext.jsx';

createRoot(document.getElementById('root')).render(
  <AuthProvider>
    <UserProvider>
      <CategoryProvider>
        <ProductProvider>
          <CartProvider>
            <OrderProvider>
             <BrandProvider>
              <FilterProvider>
                <App />
              </FilterProvider>
             </BrandProvider>
            </OrderProvider>
          </CartProvider>
        </ProductProvider>
      </CategoryProvider>
    </UserProvider>
  </AuthProvider>
);