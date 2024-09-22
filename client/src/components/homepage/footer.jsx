import React from 'react'
import '../homepageCss/footer.css';
export default function Footer() {

 


  return (
    <div>
      
      <footer id="footer" className="footer">

<div className="footer-top fs-5 ">
  <div className="container">
    <div className="row gy-4">
    
      <div className="col-lg-6 col-md-12 footer-info">
        <h4 style={{marginLeft: '1.5rem', marginBottom: '2rem' , marginTop:'1rem'}}>
            <a href="/home" className="footerLogo d-flex align-items-center">
        <div className="content ms-11 mt-8">
            <h2>ORLe</h2>
            <h2 className='me-4'>ORLe</h2>
        </div>
        </a>
        </h4>
        
        <p style={{fontFamily:'Poppins' , fontSize:'0.8rem' ,paddingBottom:'0.8rem' ,textAlign:'start'}}>
            "ORLe is here to facilitate our clients in their aspirations to be the best by providing high-quality, industry-leading enterprise and business process solutions"
        </p>
      </div>
      
      <div className="col-lg-6 col-md-12 footer-contact text-md-start">
        <h4>Contact Us</h4>
         <p style={{fontFamily:'Poppins' , fontSize:'0.8rem' ,paddingBottom:'0.8rem', textAlign:'start'}}>
          A Wing, 72-73, KK Market,  Pune- Satara Road, Maharashtra 411043<br />
          <strong>Phone:</strong> +91 8491849707<br />
          <strong>Email:</strong> contact@orle.in<br />
        </p>
        <div className="social-links mt-3">
          <a href="https://www.facebook.com/softomatic/" target="_blank" rel='noreferrer' className="facebook me-2"  ><i className="bi bi-facebook"></i></a>
          <a href="https://api.whatsapp.com/send/?phone=918491849707&amp;text&amp;app_absent=0" target="_blank" rel='noreferrer' className="instagram me-2"><i className="bi bi-whatsapp bx bxl-instagram"></i></a>
          <a href="https://www.linkedin.com/company/softomatictech/" target="_blank" rel='noreferrer' className="linkedin me-2"><i className="bi bi-linkedin bx bxl-linkedin"></i></a>
        </div>

      </div>


    </div>
  </div>
</div>
<hr />

<div className="container">
  <div className="copyright " style={{fontFamily:'Poppins' , fontSize:'0.8rem' ,paddingBottom:'0.8rem'}}>
    © Copyright <strong><span>ORLe</span></strong>. All Rights Reserved
  </div>
</div>
</footer>




    </div>
  )
}
