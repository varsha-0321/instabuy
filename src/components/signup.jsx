import { Col,Row ,Form,Button} from 'react-bootstrap';
import SignupImg from '../assets/signup.png';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function Signup({setUser}){
  const navigate=useNavigate()
  const[email,setEmail]=useState('');  
return(
<div style={{backgroundColor: '#216ad9',width:'100vw',height:'90vh'}}>
<Row style={{padding:'70',width:'100vw',height:100}}>
<Col style={{padding:100}}>
  <div>
  <h1 style={{color:'white'}}>InstaBug!</h1>
  <h3 style={{color:'white'}}>One place for all your needs</h3>
  <Form>
        <div style={{display:'flex' ,justifyContent:'space-between'}}>
        <Form.Group  style={{width:'49%'}} className="mb-3" controlId="formBasicEmail">
          <Form.Control type="email" onChange={(e)=>setEmail(e.currentTarget.value)} placeholder="Enter email" /> 
        </Form.Group >
        <Form.Group  style={{width:'49%'}}className="mb-3" controlId="formBasicPassword">
          <Form.Control type="password" placeholder="Password" />
        </Form.Group>
        </div>
        <Form.Group style={{width: '70%'}} className="mb-3" controlId="formBasicText">
        <Form.Control type="text" placeholder="Enter Full name" />
        </Form.Group>
        <Button onClick={()=>{localStorage.setItem('userEmail',email);
        setUser(email);
        navigate('/')
        }} style={{width:'70%',marginBottom:26,background:'#216ad9',borderWidth:1,
        borderColor:'white',color:'white'}} type="submit">
          Jion the club
        </Button>
        <div style={{color:'white'}}>
        Already a member? <a onClick={()=>navigate('/login')} style={{color:'white'}}>click here</a>
        </div>
        </Form>
  </div>
</Col>
<Col>
<img src={SignupImg} style={{height:'87vh'}}/>
</Col>
</Row>
</div>
)
}