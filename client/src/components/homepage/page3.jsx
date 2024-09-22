import React from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import "../homepageCss/page3.css";
import CoExIcon from '../../Assets/CoExIcon.png';
import FExIcon from '../../Assets/FExIcon.png';
import ProjectsIcon from '../../Assets/ProjectsIcon.png';
import RatingsIcon from '../../Assets/RatingsIcon.png';

export default function Page3() {
  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <section id="about" className="about">
      <div className="container aos-init aos-animate" data-aos="fade-up">
        <div className="row gx-0">
          <div
            className="col-lg-6 flex-column justify-content-center aos-init aos-animate"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <div className="content1">
              <h3>Who are we?</h3>
              <h2>
                The future is digital, and we can help
                you shape yours.
              </h2>
              <p className="paraClass"> 
                We are a team of innovative software enthusiast who help lead
                their clients through all the stages of development,
                implementation, and launch. See how softomatic can engineer your
                dreams to reality.
              </p>
              <div className="text-lg-start">
                <a
                  href="about-us.php"
                  className="btn-read-more d-inline-flex align-items-center justify-content-center align-self-center"
                >
                  <span>Read More</span>
                </a>
              </div>
            </div>
          </div>

          <div
            className="col-lg-6 counts flex-column justify-content-center aos-init aos-animate"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <div className="content">
              <h3>Why Orle?</h3>
              <div className="row">
                <div className="col-lg-6">
                  <div className="count-box">
                    <i className="me-3">
                      <img src={FExIcon} alt="" />
                    </i>
                    <div className="pt-4">
                      <span
                       
                        className="purecounter"
                      >
                        15+ Years
                      </span>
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
                      <span
                        
                        className="purecounter"
                      >
                        200+ Projects
                      </span>
                      <p className="paraClass">Delivered</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-lg-6">
                  <div className="count-box">
                    <i className="me-3">
                      <img src={CoExIcon} alt="" />
                    </i>
                    <div className="pt-4">
                      <span
                       
                        className="purecounter"
                      >
                        8+ Years
                      </span>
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
                      <span
                        
                        className="purecounter"
                      >
                        5 Stars
                      </span>
                      <p className="paraClass">Rated Support</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
