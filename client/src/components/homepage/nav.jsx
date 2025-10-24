import React, { useEffect } from 'react'
import '../homepageCss/nav.css';
import Nav from 'react-bootstrap/Nav';
import Container from 'react-bootstrap/Container';
import AOS from "aos";
import "aos/dist/aos.css";
import { Link } from 'react-router-dom'
import Navbar from 'react-bootstrap/Navbar';

export default function NAV() {
 useEffect(()=>{
          AOS.init();
          AOS.refresh();
        },[]);
 
  return (
    
<>  

    <Navbar collapseOnSelect expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand href="/home"><div className="content ms-11 mt-8" data-aos='fade-up' data-aos-delay='700'>
            <h2>ORLe</h2>
            <h2 className='me-4'>ORLe</h2>
        </div></Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className=" me-auto">
           
          </Nav>
          <Nav  variant='underline'  defaultActiveKey="/home">
            <Nav.Link as={Link} to='/home' >
     Home
           </Nav.Link>

             <Nav.Link as={Link}
  to="/about" eventKey="link-1">  About</Nav.Link>
     
      
        <Nav.Link as={Link} to='/services' eventKey="link-2">Services</Nav.Link>
     
      
        <Nav.Link eventKey="link-3">Contact</Nav.Link>

        
        <Nav.Link as={Link} to="/training" eventKey="link-4">Training</Nav.Link>
     
      
        <Nav.Link eventKey="link-5">Log In | SignUp</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
      
    </Navbar>
    {/* </Col> */}
        {/* <section className=' section2 flex text-black  justify-around'>

        
        <div>
           Home 
      </div>
      <div>
           About 
      </div>
      <div>
           Services 
      </div>
      <div>
        Contact
      </div>
      <div>
        Log In|Sign Up
      </div>
      </section> */}
</>
    
  )
}
