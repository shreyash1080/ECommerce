import Navbar from './Components/navbar';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '../src/App.css'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ApolloProvider } from '@apollo/client';
import { apolloClient } from './API/Client';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import SignUp from './Components/Login/SignUp';
import SignIn from './Components/Login/SignIn';
import ProtectedRoutes from './ProtectedRoutes';
import { useEffect, useState } from 'react';
import { Dashboard } from './Dashboard';
import ProductDetailPage from './Product';
import ViewProduct from './Product/ViewProduct';
import ViewCart from './Product/Cart';
import { persistor } from './ReduxStore/store';
import CheckoutPage from './Product/Checkout';
import ProfileScreen from './Product/Profile';
function App() {
  return (
    <ApolloProvider client={apolloClient}>
      <BrowserRouter>
          <ToastContainer />
          <Routes>
            <Route path="*" element={<AuthWrapper />} />
          </Routes>
      </BrowserRouter>
    </ApolloProvider>
  );
}

function AuthWrapper() {
  const [authChecked, setAuthChecked] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // Immediate check for token presence
    const token = localStorage.getItem("token");
    if (!token && !['/login', '/signup'].includes(location.pathname)) {
      window.location.href = '/login';
       // 1. Clear persisted state
       persistor.purge();
    } else {
      setAuthChecked(true);
    }
  }, [location]);

  if (!authChecked) return null;

  return (
    <>
      <RouteWithNavBar />
      <Routes>
        <Route path="/login" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
      </Routes>
    </>
  );
}

function RouteWithNavBar() {
  const location = useLocation();
  const showNavBar = !['/login', '/signup'].includes(location.pathname);

  return (
    <div >

      {showNavBar && <Navbar />}
      <div className='App'>

      <Routes>
        <Route element={<ProtectedRoutes />}>
         <Route path='/' element={ <Dashboard />} />
          <Route path='/product/:category' element={<ProductDetailPage />} />
          <Route path='/viewProduct/:productId' element={<ViewProduct />} />
          <Route path='/Cart' element={<ViewCart />} />
          <Route path='/Checkout' element={ <CheckoutPage />} />
          <Route path='/Profile' element={<ProfileScreen />} />
         
        </Route>
      </Routes></div>
    </div>
  );
}

export default App;