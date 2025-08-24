import { Routes, Route } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { BottomNav } from './components/layout/BottomNav';
import { Home } from './pages/Home';
import { Favorites } from './pages/Favorites';
import { Shop } from './pages/Shop';
import { Profile } from './pages/Profile';
import { Settings } from './pages/Settings';
import { CartProvider } from './context/CartContext';
import { FavoritesProvider } from './context/FavoritesContext';

function App() {
  const handleCartClick = () => {
    window.location.href = '/shop';
  };

  return (
    <CartProvider>
      <FavoritesProvider>
        <div className="min-h-screen bg-gray-50">
            {/* Mobile Header */}
            <Header onCartClick={handleCartClick} />
            
            {/* Desktop Navbar */}
            <Navbar onCartClick={handleCartClick} />
            
            {/* Desktop Sidebar */}
            <Sidebar />
            
            {/* Main Content */}
            <main className="pr-2 mt-0 md:mt-10">
              <div className="p-2 md:p-6">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/home" element={<Home />} />
                  <Route path="/favorites" element={<Favorites />} />
                  <Route path="/shop" element={<Shop />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/settings" element={<Settings />} />
                </Routes>
              </div>
            </main>
            
            {/* Mobile Bottom Navigation */}
            <BottomNav />
          </div>
      </FavoritesProvider>
    </CartProvider>
  );
}

export default App;