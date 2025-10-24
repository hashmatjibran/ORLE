import React from "react";
import Layout from "../layout";
import whyOrle from "../../Assets/why-Orle.jpg";
import CoExIcon from "../../Assets/CoExIcon.png";
import FExIcon from "../../Assets/FExIcon.png";
import ProjectsIcon from "../../Assets/ProjectsIcon.png";
import RatingsIcon from "../../Assets/RatingsIcon.png";
import "../navCompopnentsCss/About.css";
import Container from "react-bootstrap/esm/Container";

export default function About() {
  return (
    <Layout>
      <Container>
        <div style={{ fontFamily: "Poppins" }} className="aboutPage">
          <header
            className="section-header pb-0 me-3"
            style={{ fontFamily: "inherit" }}
          >
            <h2 style={{ fontFamily: "inherit" }} className="mb-3">About Us</h2>
            <h4 style={{ fontFamily: "inherit" }} className="mb-3">
              Harnessing the power of Innovation. Together.
            </h4>
            <p style={{ fontFamily: "inherit" }}>
              ORLe is an IT Solutions Provider recognized globally as a
              technology expert with a rich history of 8 year. We have offices
              all over india.
            </p>
          </header>

          <div className="row abInpage" style={{ fontFamily: "poppins" }}>
            <div className="col-sm-12" style={{ fontFamily: "inherit" }}>
              <p style={{ fontFamily: "inherit", fontSize:'1.2rem' , color:'#0000008f' }} className="text-overline">
                We offer services in key areas of mobile app development, custom
                enterprise management software, CRM and website development. We
                provide state of the art DevOps services to help businesses
                optimize their software processes. Our focus is on
                consultative-driven approach for providing end to end expertise
                in Mobile App Development, Custom Enterprise Resource Planning
                Solutions, Web Development, and other software solutions.
              </p>
            </div>
          </div>

          <header
            className="section-header mb-3"
            style={{ fontFamily: "Poppins" }}
          >
            <h2 style={{ fontFamily: "inherit" }} className="mb-3">Why ORLe?</h2>
            <h4 style={{ fontFamily: "inherit" }} className="mb-4">
              "Nurturing great ideas with <span>Passion</span>,
              <span>Pupose</span> and <span>Technology</span>."
            </h4>
          </header>

          <div className="row abInpage mb-3" style={{ fontFamily: "Poppins" }}>
            <div className="col-sm-6">
              <center>
                <img className="img-fluid" src={whyOrle} type="" alt="" />
              </center>
            </div>
            <div className="col-sm-6">
              <div className="content text-center">
                <h3 style={{ fontFamily: "Poppins" }} className="mb-3">Why Orle?</h3>
              </div>
              <p style={{ fontFamily: "Poppins", color:'#0000008f' }} className="mb-3 text-overline">
                ORLe's mindfully created software development approach
                elegantly allows us to deliver the best possible results to our
                client – faster and cheaper – while reducing the hassle for
                everybody involved.
              </p>
              <p style={{ fontFamily: "Poppins", color:'#0000008f' }} className="mb-3 text-overline">
                Not only does this ensure high quality output that wows you but
                also makes post development iterations a piece of cake. There
                are minimum communication gaps as everybody is on the same page,
                allowing us to service you delightfully.
              </p>
              <div className="content mb-5">
                <div className="row">
                  <div className="col-lg-6">
                    <div className="count-box">
                      <i className="me-3">
                        <img src={FExIcon} alt="" />
                      </i>
                      <div className="pt-4">
                        <span className="purecounter">15+ Years</span>
                        <p className="paraClass">Founders Experience</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="count-box">
                      <i className="me-3">
                        <img src={ProjectsIcon} alt="" />
                      </i>
                      <div className="pt-4">
                        <span className="purecounter">200+ Projects</span>
                        <p className="paraClass">Delivered</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="row mb-3">
                  <div className="col-lg-6">
                    <div className="count-box">
                      <i className="me-3">
                        <img src={CoExIcon} alt="" />
                      </i>
                      <div className="pt-4">
                        <span className="purecounter">8+ Years</span>
                        <p className="paraClass">Company Experience</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="count-box">
                      <i className="me-3">
                        <img src={RatingsIcon} alt="" />
                      </i>
                      <div className="pt-4">
                        <span className="purecounter">5 Stars</span>
                        <p className="paraClass">Rated Support</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Layout>
  );
}
