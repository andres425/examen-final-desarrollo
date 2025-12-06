import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ProductsView from './components/ProductsView';
import RegisterProduct from './components/RegisterProduct';
import CategoriesView from './components/CategoriesView';
import UsersView from './components/UsersView';
import './style/App.css';

function App() {
  const [activeView, setActiveView] = useState('products');
  const [refreshProducts, setRefreshProducts] = useState(0);

  const handleProductAdded = () => {
    setRefreshProducts((prev) => prev + 1);
    setActiveView('products');
  };

  const renderView = () => {
    switch (activeView) {
      case 'products':
        return <ProductsView key={refreshProducts} />;
      case 'register':
        return <RegisterProduct onProductAdded={handleProductAdded} />;
      case 'categories':
        return <CategoriesView />;
      case 'users':
        return <UsersView />;
      default:
        return <ProductsView key={refreshProducts} />;
    }
  };

  return (
    <div className="app">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <Header />
      <main className="main-content">
        {renderView()}
      </main>
    </div>
  );
}

export default App;
