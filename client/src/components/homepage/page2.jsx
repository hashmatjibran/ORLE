import React from "react";
import Container from "react-bootstrap/Container";
import erpIcon from "../../Assets/erpIcon.png";
import features from "../../Assets/features-3.png";
import webdevIcon from "../../Assets/webdevIcon.png";
import cussoftIcon from "../../Assets/cussoftIcon.png";
import creativeIcon from "../../Assets/creativeIcon.png";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import "../homepageCss/page2.css";
import Page3 from "./page3";

export default function Page2() {
  useEffect(() => {
    AOS.init();
    AOS.refresh();
  }, []);
  return (
    <div className="bg-slate-200">
      <Container>
        <header className="mb-5">
          <h2>Service</h2>
          <h4 className="">
            Every company is unique, so should be their software solutions.
          </h4>

          <p>
            Our proven development approach coupled with extensive founder’s
            experience allows us to build custom software solutions that go
            above and beyond your expectations!
          </p>
        </header>
      </Container>

      <Container>
        <Row>
          <Col xl={4} className="col-xl-4 content srOrder">
            <Row className="flex-column">
              <Col>
                <div
                  className="col-md-12 icon-box Box1 aos-init aos-animate"
                  data-aos="fade-up"
                  data-aos-delay="300"
                >
                  <i className="position-absolute " style={{left:"1rem"}}>
                    <img
                      src={webdevIcon}
                      alt=""
                    />
                  </i>
                  <div>
                    <h4>Web Development</h4>
                    <p>
                      Website is the backbone of digital presence for any
                      company. Whether you sell online or not is up to you but
                      having a website allows your customers to know your
                      existence.
                    </p>
                    <div className="srlink">
                      <a href="services.php">
                        view more <i className="bi bi-caret-right-fill"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </Col>
              <Col>
                <div
                  className="col-md-12 icon-box Box1 aos-init aos-animate"
                  data-aos="fade-up"
                  data-aos-delay="300"
                >
                  <i className="position-absolute " style={{left:"1rem"}}>
                    <img  src={erpIcon} alt="" />
                  </i>
                  <div>
                    <h4>Web Development</h4>
                    <p>
                      Website is the backbone of digital presence for any
                      company. Whether you sell online or not is up to you but
                      having a website allows your customers to know your
                      existence.
                    </p>
                    <div className="srlink">
                      <a href="services.php">
                        view more <i className="bi bi-caret-right-fill"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </Col>
            </Row>
          </Col>

          <Col
            xl={4}
            className=" text-center aos-init aos-animate"
            data-aos="fade-right"
            data-aos-delay="100"
          >
            <a href="services.php" className="text-decoration-none">
              <center>
                <div className="HmobileApp">
                  <h4>Mobile App Development</h4>
                  <p>
                    Today, <b>Android Applications</b> play a huge role in
                    connecting your business to the entire world.{" "}
                    <b>Softomatic</b> can help your dream app project come true,
                    exactly like you imagined. Our mobile apps not only help
                    increase productivity but also help you utilize your
                    resources better and more efficiently.
                  </p>
                  <img src={features} fluid="true" alt="" />
                </div>
              </center>
            </a>
          </Col>

          <Col className="col-xl-4 content srOrder">
            <Row className="flex-column">
              <Col>
                <div
                  className="col-md-12 icon-box Box1 aos-init aos-animate"
                  data-aos="fade-up"
                  data-aos-delay="300"
                >
                  <i className="position-absolute " style={{left:"1rem"}}>
                    <img
                      src={cussoftIcon}
                      alt=""
                    />
                  </i>
                  <div>
                    <h4>Web Development</h4>
                    <p>
                      Website is the backbone of digital presence for any
                      company. Whether you sell online or not is up to you but
                      having a website allows your customers to know your
                      existence.
                    </p>
                    <div className="srlink">
                      <a href="services.php">
                        view more <i className="bi bi-caret-right-fill"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </Col>

              <Col className="">
                <div
                  className="col-md-12 icon-box Box1 aos-init aos-animate"
                  data-aos="fade-up"
                  data-aos-delay="300"
                >
                  <i className="position-absolute " style={{left:"1rem"}}>
                    <img
                     src={creativeIcon}
                      alt=""
                    />
                  </i>
                  <div>
                    <h4>Web Development</h4>
                    <p>
                      Website is the backbone of digital presence for any
                      company. Whether you sell online or not is up to you but
                      having a website allows your customers to know your
                      existence.
                    </p>
                    <div className="srlink">
                      <a href="services.php">
                        view more <i className="bi bi-caret-right-fill"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>

      {/* bootstrap code */}
      {/* <Container>
        <div className="d-flex justify-content-between">
          <div className="d-flex flex-column me-3">
            <div className="child1 d-flex">
              <div className="child1Img me-3">
                <img src={webdevIcon} alt="" srcset="" />
              </div>
              <div className="child1Desc">
                <h4>Web Development</h4>
                <p>
                  Website is the backbone of digital presence for any company.
                  Whether you sell online or not is up to you but having a
                  website allows your customers to know your existence.
                </p>
              </div>
            </div>
            <div className="child2 d-flex">
              <div className="child2Img me-3">
                <img src={erpIcon} alt="" srcset="" />
              </div>
              <div className="child2Desc">
                <h4>Erp Solution</h4>
                <p>
                  Growing businesses need smart ERP software’s that help
                  organisations manage their day-to-day business activities.
                  Softomatic’s comprehensive ERP software.
                </p>
              </div>
            </div>
          </div>

          <div className="d-flex position-relative border">
            qwe
            <img src={features} alt="" srcset="" />
            <p className="position-absolute"><b>Android Applications</b> play a huge role in connecting your business to the entire world. <b>Softomatic</b> can help your dream app project come true, exactly like you imagined. Our mobile apps not only help increase productivity but also help you utilize your resources better and more efficiently. 
                    
                      Today, </p>
          </div>

          <div className="d-flex flex-column me-3">
            <div className="child1 d-flex">
              <div className="child1Img me-3">
                <img src={cussoftIcon} alt="" srcset="" />
              </div>
              <div className="child1Desc">
                <h4>Custom Software</h4>
                <p>
                  Softomatic helps manufacturers build smarter businesses
                  through custom software development, helping support enhanced
                  customer interactions, while adhering to the.
                </p>
              </div>
            </div>
            <div className="child2 d-flex">
              <div className="child2Img me-3">
                <img src={creativeIcon} alt="" srcset="" />
              </div>
              <div className="child2Desc">
                <h4>Creative Services</h4>
                <p>
                  We’ve come a long way. Stumbling, learning, and winning has
                  taught us a lot more that we can now offer you. Our creative
                  services include.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container> */}
      {/* bootstrap code */}
      <Page3></Page3>
    </div>
  
  );
}
