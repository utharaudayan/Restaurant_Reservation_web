import './App.css';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import { Outlet, useLocation } from 'react-router-dom';
import Aboutus from './pages/Aboutus';
import Qualities from './pages/Qualities';
import OurMenu from './pages/OurMenu';
import Services from './pages/Services';
import Teams from './pages/Teams';
import Reservation from './pages/Reservation';
import { ToastContainer } from 'react-toastify';
import Footer from './pages/Footer';


function App() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  return (
    <>
      <Navbar />

      {isHome && <HeroSection />}

      {/* <Aboutus/>
    
    <Qualities/>
    <OurMenu/>
    <Services/>
    <Teams/>
    <ToastContainer position="top-right" autoClose={3000} />
    <Reservation/>
    <Footer/> */}

      {<Outlet />}
      <Footer />

    </>
  );
}

export default App;
