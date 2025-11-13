import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import Home from './pages/Home';
import Success from './pages/Success';
import NoteFound from './pages/NoteFound';
import Aboutus from './pages/Aboutus.jsx';
import Services from './pages/Services.jsx';
import Teams from './pages/Teams.jsx';
import Reservation from './pages/Reservation.jsx';
import OurMenu from './pages/OurMenu.jsx';
import Qualities from './pages/Qualities.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />, // App contains Navbar + HeroSection + Outlet
    children: [
      { path: '/', element: <Home /> },
      { path: '/success', element: <Success /> },
      { path: '/notefound', element: <NoteFound /> },
      { path: '/about', element: <Aboutus /> },
      { path: '/services', element: <Services /> },
      { path: '/teams', element: <Teams /> },
      { path: '/reservation', element: <Reservation /> },
      { path: '/menu', element: <OurMenu/> },
      { path: '/qualities', element: <Qualities/> },

      
    ],
    
  },
  {
    path: '/success',
    element: <Success />, // maybe just Success page without HeroSection
  },
  {
    path: '/notfound',
    element: <NoteFound />,
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
