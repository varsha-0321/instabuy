import './App.css'
import { Routes,Route, useNavigate } from 'react-router-dom';
import { useState,useEffect } from 'react';
import Navbar from 'react-bootstrap/Navbar';
import { Button } from 'react-bootstrap';
import LOGO from './assets/logo.png';
import Home from './components/Home';
import Login from './components/Login';
import Signup from './components/signup';
import ProductGallery from './components/productgallery';
import ProductDetails from './components/productdetails';
import Cart from './components/Cart';
import {Badge} from 'react-bootstrap';
import Checkout from './components/checkout';
function App() {
const navigate=useNavigate()
const [user, setUser] = useState('');
const [cartItems,setCartItems]=useState({});
useEffect(() =>{
const userEmail=localStorage.getItem('userEmail');
if (userEmail){
setUser(userEmail)
}
},[])

const handleAddToCart=(item)=>{
  setCartItems({...cartItems,...item});
}

  return (
    <div>
      <div className='instabuy-navbar'>
      <Navbar >
        <Navbar.Brand onClick={()=>navigate('/')}>
          <img 
          alt=''
          src={LOGO}
          width='30'
          height='30'
          className='d-inline-block align-top'
          />
          {''}
          InstaBuy!
        </Navbar.Brand>
        <Navbar.Collapse className="justify-content-end" >
        
        {user && <Button onClick={()=>navigate('/cart')}>Cart &nbsp;{ Object.keys(cartItems).length > 0 &&
         (<Badge bg='success'>{Object.keys(cartItems).length}</Badge>)}</Button>}
         &nbsp;&nbsp;&nbsp;
        <Button onClick={()=>navigate('/login')}>{user? 'Logout':'Login'}</Button>
        
        </Navbar.Collapse> 
     </Navbar>
     </div>
     <Routes>
       <Route path='/' element={<Home user={user}/>}/>
       <Route path='/login' element={<Login setUser={setUser}/>}/>
       <Route path='/signup' element={<Signup setUser={setUser}/>}/>
       <Route path='/products' element={<ProductGallery/>}/>
       <Route path='/product/:id' element={<ProductDetails handleAddToCart={handleAddToCart} cartItems={cartItems}/>}/>
       <Route path='/cart' element={<Cart cartItems={cartItems}/>}/>
       <Route path='/checkout' element={<Checkout/>}/>
     </Routes>
    </div>
  )
}

export default App
