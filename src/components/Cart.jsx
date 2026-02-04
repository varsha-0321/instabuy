import React from "react";
import { useState,useEffect } from "react";
import { Table,Row,Col, Button} from "react-bootstrap";
import CartImage from '../assets/cart.png'
import { useNavigate } from "react-router-dom";
export default function Cart({cartItems}){
    
    const[totalPrice, setTotalPrice]=useState(0);
    const[totalQuantity, setTotalQuantity] =useState(0);
    const navigate=useNavigate()
    useEffect(() =>{
    let tempPrice = 0;
    let tempQuantity = 0;
    Object.keys(cartItems).map((cartItemId) => {
    const details = cartItems[cartItemId];
    tempQuantity+= details.quantity;
    tempPrice += details.quantity * details.price;
    });
    setTotalQuantity(tempQuantity);
    setTotalPrice(tempPrice);
    }, [])
    
   
    
  return(      
    <div style={{margin:60}}>
    <Row>
      <Col style={{margin: 40}}>
        <h3>Your Cart :</h3>
        <div>
        <Table >
          <thead>
          <tr>
          <td>Name</td>
          <td>Quantity</td>
          <td>Price</td>
          </tr>
          </thead>
          <tbody>
          {Object.keys(cartItems).map((cartItemId) => {
          const itemDetails = cartItems[cartItemId];
          return (
          <tr key={cartItemId}>
          <td>{itemDetails.title}</td>
          <td>{itemDetails.quantity}</td>
          <td>{itemDetails.quantity * itemDetails.price}</td>
          </tr>
          )
          })}
          <tr>
          <th>Total</th>
          <th>{totalQuantity}</th>
          <th>{totalPrice}</th>
          </tr>
          </tbody>
          </Table>
          </div>
          <Button onClick={()=>navigate('/checkout')}>CHECK OUT</Button>
      </Col>
      <Col>
        <img src={CartImage} height={500}/>
      </Col>
    </Row>
                    
    </div>
    )
    }        