import { CartProvider } from './context/CartProvider';
import Header from './components/Header';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import OrderSummary from './components/OrderSummary';
import './App.css';

export default function App() {
  return (
    <CartProvider>
      <div className="store-app">
        <Header />
        <main className="store-layout">
          <div className="store-main-col">
            <ProductList />
          </div>
          <aside className="store-side-col" aria-label="Shopping cart and order summary">
            <Cart />
            <OrderSummary />
          </aside>
        </main>
      </div>
    </CartProvider>
  );
}
