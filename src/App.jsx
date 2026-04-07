// amazon
import './App.css'
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import MainContent from './components/MainContent';
import { Route, Routes } from 'react-router-dom';
import Registration from './components/auth/Registration';
import OrderReturns from './components/auth/OrderReturns';
import Menubar from './components/Menubar';
import SignIn from './components/auth/SignIn';
import Electronics from './components/Electronics';



function App() {

  const Menu = [
    { id: 1, name: "All", url: "/" },
    { id: 2, name: "Sells", url: "/sells" },
    { id: 3, name: "Mobiles", url: "/mobiles" },
    { id: 4, name: "Today's Deals", url: "/today's-deals" },
    { id: 5, name: "Customer Service", url: "/cutomer-services" },
    { id: 6, name: "Users Account", url: "/user-account" },
    { id: 6, name: "Books", url: "/books" },
    { id: 6, name: "Electronics", url: "/electronics" },

  ];

  return (
    <>
      {/* Navbar start */}

      <Navbar />

      <Menubar data={Menu} />
      <Routes>
        {/* <Route path='/' element={<Dashboard num = {num} setnum = {setnum} />} /> */}
        <Route path='/' element={<MainContent />} />
        <Route path='/sign-in' element={<SignIn />} />
        <Route path='/new-registration' element={<Registration />} />
        <Route path='/order-and-returns' element={<OrderReturns />} />
        <Route path='/location' element={<Location />} />
        <Route path='/electronics' element={<Electronics />} />

      </Routes>
      

      {/* Navbar Ends */}
     
      

      {/* {Main Content Area } */}

      {/* Footer Starts */}
      <Footer />
      {/* Footer Ends */}

    </>
  )
}

export default App



