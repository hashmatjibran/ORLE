import React from "react";
import Layout from "../layout";
import "../navCompopnentsCss/About.css";
import Container from "react-bootstrap/esm/Container";
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';

export default function Training() {
  return (
    <Layout>
      <Container>
        <div style={{ fontFamily: "Poppins" }} className="aboutPage">
          <header
            className="section-header pb-0 me-3"
            style={{ fontFamily: "inherit" }}
          >
            <h2 style={{ fontFamily: "inherit" }} className="mb-3">Training Cell</h2>
            <h4 style={{ fontFamily: "inherit" }} className="mb-3">
              "Empower Your Skills. Elevate Your Career"
            </h4 >
            <h5 style={{ fontFamily: "inherit" }} className="mb-3">"Explore our hands-on training programs designed by industry experts"</h5>
           
          </header>

          <div className="row abInpage" style={{ fontFamily: "poppins" }}>
            <div className="col-sm-12" style={{ fontFamily: "inherit" }}>
              <h3 style={{ fontFamily: "inherit", fontSize:'1.2rem' , color:'#0000008f' }} className="text-overline">

                We offer Courses in the following areas:
                </h3>
                <ul className="couseList d-flex flex-wrap justify-content-center align-items-center"> 
                  <li className=" list-item card shadow-lg p-2 m-2">Web Development</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Mobile App Development</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Data Science</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Machine Learning</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Artificial Intelligence</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Cloud Computing</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Cyber Security</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Digital Marketing</li>
                  <li className=" list-item card shadow-lg p-2 m-2">UI/UX Design</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Software Testing</li>
                  <li className=" list-item card shadow-lg p-2 m-2">DevOps</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Project Management</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Agile Methodologies</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Business Analysis</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Database Management</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Networking</li>
                  <li className=" list-item card shadow-lg p-2 m-2">ITIL</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Scrum</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Blockchain</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Internet of Things (IoT)</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Game Development</li>
                  <li className=" list-item card shadow-lg p-2 m-2">AR/VR Development</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Robotics</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Ethical Hacking</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Penetration Testing</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Data Visualization</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Big Data</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Data Analytics</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Business Intelligence</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Data Warehousing</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Data Mining</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Data Engineering</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Data Governance</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Data Privacy</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Data Security</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Data Quality</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Data Architecture</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Data Modeling</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Data Integration</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Data Migration</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Data Management</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Data Strategy</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Data Science for Business</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Data Science for Non-Programmers</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Data Science for Managers</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Data Science for Executives</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Data Science for Decision Making</li>
                  <li className=" list-item card shadow-lg p-2 m-2">Data Science for Marketing</li>
                  </ul>
            </div>
          </div>

          <header
            className="section-header mb-3"
            style={{ fontFamily: "Poppins" }}
          >
            <h2 style={{ fontFamily: "inherit" }} className="mb-3">Upcomming course's</h2>
            <h4 style={{ fontFamily: "inherit" }} className="mb-4">
              "Nurturing great ideas with <span>Passion</span>,
              <span>Pupose</span> and <span>Technology</span>."
            </h4>
            
          </header>


    <Swiper
      spaceBetween={50}
      slidesPerView={4}
      onSlideChange={() => console.log('slide change')}
      onSwiper={(swiper) => console.log(swiper)}
    >
      <SwiperSlide><Card style={{ width: '18rem' }} className=" col-md-4 col-lg-4 col-xl-4 shadow-lg p-3 mb-5 bg-body rounded ">
      <Card.Img variant="top" src="https://images.shiksha.com/mediadata/ugcDocuments/images/wordpressImages/2022_08_MicrosoftTeams-image-13-2-1.jpg" />
      <Card.Body>
        <Card.Title>Networking</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card></SwiperSlide>
      <SwiperSlide><Card style={{ width: '18rem' }} className=" col-md-4 col-lg-4 col-xl-4 shadow-lg p-3 mb-5 bg-body rounded ">
      <Card.Img variant="top" src="https://images.shiksha.com/mediadata/ugcDocuments/images/wordpressImages/2022_08_MicrosoftTeams-image-13-2-1.jpg" />
      <Card.Body>
        <Card.Title>Networking</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card></SwiperSlide>
      <SwiperSlide><Card style={{ width: '18rem' }} className=" col-md-4 col-lg-4 col-xl-4 shadow-lg p-3 mb-5 bg-body rounded ">
      <Card.Img variant="top" src="https://images.shiksha.com/mediadata/ugcDocuments/images/wordpressImages/2022_08_MicrosoftTeams-image-13-2-1.jpg" />
      <Card.Body>
        <Card.Title>Networking</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card></SwiperSlide>
      <SwiperSlide><Card style={{ width: '18rem' }} className=" col-md-4 col-lg-4 col-xl-4 shadow-lg p-3 mb-5 bg-body rounded ">
      <Card.Img variant="top" src="https://images.shiksha.com/mediadata/ugcDocuments/images/wordpressImages/2022_08_MicrosoftTeams-image-13-2-1.jpg" />
      <Card.Body>
        <Card.Title>Networking</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card></SwiperSlide>
      <SwiperSlide><Card style={{ width: '18rem' }} className=" col-md-4 col-lg-4 col-xl-4 shadow-lg p-3 mb-5 bg-body rounded ">
      <Card.Img variant="top" src="https://images.shiksha.com/mediadata/ugcDocuments/images/wordpressImages/2022_08_MicrosoftTeams-image-13-2-1.jpg" />
      <Card.Body>
        <Card.Title>Networking</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card></SwiperSlide>
      <SwiperSlide><Card style={{ width: '18rem' }} className=" col-md-4 col-lg-4 col-xl-4 shadow-lg p-3 mb-5 bg-body rounded ">
      <Card.Img variant="top" src="https://images.shiksha.com/mediadata/ugcDocuments/images/wordpressImages/2022_08_MicrosoftTeams-image-13-2-1.jpg" />
      <Card.Body>
        <Card.Title>Networking</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card></SwiperSlide>
      ...
    </Swiper>

    {/* <div className="d-flex row w-100 align-items-center justify-content-around">

    <Card style={{ width: '18rem' }} className=" col-md-4 col-lg-4 col-xl-4 shadow-lg p-3 mb-5 bg-body rounded ">
      <Card.Img variant="top" src="https://images.shiksha.com/mediadata/ugcDocuments/images/wordpressImages/2022_08_MicrosoftTeams-image-13-2-1.jpg" />
      <Card.Body>
        <Card.Title>Networking</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card>
        <Card style={{ width: '18rem' }} className="col-md-4 col-lg-4 col-xl-4  shadow-lg p-3 mb-5 bg-body rounded ">
      <Card.Img variant="top" src="https://images.shiksha.com/mediadata/ugcDocuments/images/wordpressImages/2022_08_MicrosoftTeams-image-13-2-1.jpg" />
      <Card.Body>
        <Card.Title>Networking</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card>
        <Card style={{ width: '18rem' }} className="col-md-4 col-lg-4 col-xl-4  shadow-lg p-3 mb-5 bg-body rounded ">
      <Card.Img variant="top" src="https://images.shiksha.com/mediadata/ugcDocuments/images/wordpressImages/2022_08_MicrosoftTeams-image-13-2-1.jpg" />
      <Card.Body>
        <Card.Title>Networking</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card>
    </div> */}


          {/* <div className="row abInpage mb-3" style={{ fontFamily: "Poppins" }}>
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
          </div> */}
        </div>
      </Container>
    </Layout>
  );
}
