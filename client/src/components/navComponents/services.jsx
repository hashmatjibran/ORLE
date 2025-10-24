import React, { useState } from "react";
import Layout from "../layout";
import Container from "react-bootstrap/esm/Container";
import '../navCompopnentsCss/services.css';
import WebDevelopment from "../serviceComponents/webDevelopment";
import MobileDevelopment from "../serviceComponents/mobileDevelopment";
import CustomSoftware from "../serviceComponents/customSoftware";
import CreativeServices from "../serviceComponents/creativeServices";
import ErpSolutions from "../serviceComponents/erpSolutions";



export default function Services() {
  let [Comp ,setComp]=useState(0);
  
  const handleClick =(compName)=>{

if (compName===0) {
  setComp(0);
}
else if(compName===1){
  setComp(1);
}
else if(compName === 2){
  setComp(2);
}
else if(compName===3){
  setComp(3);
}
else if(compName === 4){
  setComp(4);
}
}


  return (
    <Layout>
      <div>
        <Container className="mb-5">
          <section className="innerPage">
            <header className="section-header mt-3">
              <h2 className="mb-3">Services</h2>
              <h4>Taking your business from idea to growth</h4>
              <p className="text-start" style={{fontSize:'1.2rem' , fontFamily:'poppins' , color:'#0000008f'}}>
                ORLe is a leading IT solutions provider with a global presence
                and a rich history of 8 years. We specialize in mobile app
                development, custom enterprise management software, CRM, and
                website development. Our state-of-the-art DevOps services help
                businesses optimize their software processes. We take a
                consultative-driven approach to provide end-to-end expertise in
                mobile app development, custom enterprise resource planning
                solutions, web development, and other software solutions. Our
                focus is on nurturing great ideas with passion, purpose, and
                technology. We are committed to delivering high-quality
                solutions that meet the unique needs of our clients. Our team of
                experts is dedicated to providing innovative solutions that help
                businesses grow and succeed. We understand that every business is
                unique, and we work closely with our clients to develop
                customized solutions that meet their specific needs.
                Our strong technical capabilities allow us to build digital
                products that help scale your business in no time!
              </p>
            </header>
          </section>
          <section className="d-flex justify-content-around align-items-start">
            <div className="d-inline-flex flex-column  p-8" style={{width:'20%',height:'fit-content', boxShadow:'0 0 2px 2px lightgrey'}}>
              
            <li className="serviceListItems" style={{margin:'0.5rem' , marginBottom:'0.25rem'}} onClick={()=>handleClick((Number,0))}>
              Website Development
            </li>
            <li className="serviceListItems" style={{margin:'0.5rem' , marginBottom:'0.25rem'}} onClick={()=>handleClick((Number,1))}>
              Mobile Development
            </li>
            <li className="serviceListItems" style={{margin:'0.5rem' , marginBottom:'0.25rem'}} onClick={()=>handleClick((Number,2))}>
              Custom Software
            </li>
            <li className="serviceListItems" style={{margin:'0.5rem' , marginBottom:'0.25rem'}} onClick={()=>handleClick((Number,3))}>
              Erp Solutions
            </li>
            <li className="serviceListItems" style={{margin:'0.5rem' , marginBottom:'0.25rem'}} onClick={()=>handleClick((Number,4))}>
              Creative Services
            </li>





            </div>
            <div className="d-inline-flex p-2" style={{width:'70%', boxShadow:'0 0 2px 2px lightgrey'}}>
            {Comp===0 ? <WebDevelopment/> :Comp===1 ? <MobileDevelopment/>:Comp===2 ? <CustomSoftware/>: Comp===3 ? <ErpSolutions/>: Comp===4 ? <CreativeServices/>: '' }
            
            </div>
          </section>
        </Container>
      </div>
    </Layout>
  );
}
