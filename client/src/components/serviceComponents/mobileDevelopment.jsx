import React from "react";
import dsapp from "../../Assets/dsapp.png";
import karyarat from "../../Assets/karyarat.png";
import sona from "../../Assets/sona-agro-foods.png";
import ss from "../../Assets/ss.png";
import yuvraj from "../../Assets/yuvraj-pawar.png";
import teamlyapp from "../../Assets/teamlyapp.png";

export default function MobileDevelopment() {
  return (
    <div>
      <div
        className="tab-pane fade show active"
        id="v-pills-App"
        role="tabpanel"
        aria-labelledby="v-pills-App-tab"
      >
        <h4 className="text-start" style={{fontWeight:'bold', textAlign:'start' ,color:'#03a9f4'}}>Mobile App Development</h4>
        <hr />
        <p>
          Today, Mobile Application play a huge role in connecting your business
          to the entire world. Softomatic can help your dream app project come
          true, exactly like you imagined. Our mobile apps not only help
          increase productivity but also help you utilize your resources better
          and more efficiently.
        </p>
        <div id="testimonials" className="testimonials">
          <div
            className="testimonials-slider swiper-container swiper-container-initialized swiper-container-horizontal swiper-container-pointer-events aos-init aos-animate"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <div
              className="swiper-wrapper"
              style={{
                transform: "translate3d(-1234.67px, 0px, 0px)",
                transitionDuration: "0ms",
              }}
              id="swiper-wrapper-54b6681061c1caf98"
              aria-live="off"
            >
              <div
                className="swiper-slide srsppimg swiper-slide-duplicate"
                data-swiper-slide-index="3"
                style={{ width: "308.667px" }}
                role="group"
                aria-label="1 / 12"
              >
                <div className="testimonial-item SerApp">
                  <h4>Sona Agro Foods</h4>
                  <center>
                    <img className="img-fluid" src={sona} type="" alt="" />
                  </center>
                  <p>
                    "E-commerce application with features like integrated
                    payment gateway, customer account creation and cart system."
                  </p>
                  {/* <center><a href="#" target="_blank">Get in on Google Play</a></center>  */}
                </div>
              </div>
              <div
                className="swiper-slide srsppimg swiper-slide-duplicate"
                data-swiper-slide-index="4"
                style={{ width: "308.667px" }}
                role="group"
                aria-label="2 / 12"
              >
                <div className="testimonial-item SerApp">
                  <h4>karyarat</h4>
                  <center>
                    <img className="img-fluid" src={karyarat} alt="" type="" />
                  </center>
                  <p>
                    App for office automation, complete task management, end to
                    end client and services management.
                  </p>
                  <center>
                    <a rel="noreferrer"
                      href="https://play.google.com/store/apps/details?id=app.softomatic.karyarat&amp;hl=en-IN"
                      target="_blank"
                    >
                      Get in on Google Play
                    </a>
                  </center>
                </div>
              </div>
              <div
                className="swiper-slide srsppimg swiper-slide-duplicate"
                data-swiper-slide-index="5"
                style={{ width: "308.667px" }}
                role="group"
                aria-label="3 / 12"
              >
                <div className="testimonial-item SerApp">
                  <h4>Shree Shivam</h4>
                  <center>
                    <img className="img-fluid" src={ss} alt="" type="" />
                  </center>
                  <p>
                    Shree Shivam is one of Central India’s leading multi-brand
                    Clothing Store.
                  </p>
                  <center>
                    <a rel="noreferrer"
                      href="https://play.google.com/store/apps/details?id=com.softomatic.shreeshivam"
                      target="_blank"
                    >
                      Get in on Google Play
                    </a>
                  </center>
                </div>
              </div>
              <div
                className="swiper-slide srsppimg swiper-slide-prev"
                data-swiper-slide-index="0"
                style={{ width: "308.667px" }}
                role="group"
                aria-label="4 / 12"
              >
                <div className="testimonial-item SerApp">
                  <h4>Dear Society</h4>
                  <center>
                    <img className="img-fluid" src={dsapp} alt="" type="" />
                  </center>
                  <p>
                    A custom software created for Dear Society. Highly
                    comprehensive and function rich.
                  </p>
                  <center>
                    <a rel="noreferrer"
                      href="https://play.google.com/store/apps/details?id=app.softomatic.dearsociety"
                      target="_blank"
                    >
                      Get in on Google Play
                    </a>
                  </center>
                </div>
              </div>
              <div
                className="swiper-slide srsppimg swiper-slide-active"
                data-swiper-slide-index="1"
                style={{ width: "308.667px" }}
                role="group"
                aria-label="5 / 12"
              >
                <div className="testimonial-item SerApp">
                  <h4>Teamly</h4>
                  <center>
                    <img className="img-fluid" src={teamlyapp} alt="" type="" />
                  </center>
                  <p>A complete HRMS software for every industry. </p>
                  {/* <!-- <center><a href="#" target="_blank">Get in on Google Play</a></center> --> */}
                </div>
              </div>
              <div
                className="swiper-slide srsppimg swiper-slide-next"
                data-swiper-slide-index="2"
                style={{ width: "308.667px" }}
                role="group"
                aria-label="6 / 12"
              >
                <div className="testimonial-item SerApp">
                  <h4>Yuvraj Pawar</h4>
                  <center>
                    <img className="img-fluid" src={yuvraj} type="" alt="" />
                  </center>
                  <p>
                    "Election App with 10k downloads on day One. Can search
                    through 3lakh+ data in fraction of a second, offers in-app
                    messaging and location display for voter's data."
                  </p>
                  {/* <!-- <center><a href="#" target="_blank">Get in on Google Play</a></center> --> */}
                </div>
              </div>
              <div
                className="swiper-slide srsppimg"
                data-swiper-slide-index="3"
                style={{ width: "308.667px" }}
                role="group"
                aria-label="7 / 12"
              >
                <div className="testimonial-item SerApp">
                  <h4>Sona Agro Foods</h4>
                  <center>
                    <img
                      className="img-fluid"
                      src={sona}
                      type=""
                      alt=""
                    />
                  </center>
                  <p>
                    "E-commerce application with features like integrated
                    payment gateway, customer account creation and cart system."
                  </p>
                  {/* <!-- <center><a href="#" target="_blank">Get in on Google Play</a></center> --> */}
                </div>
              </div>
              <div
                className="swiper-slide srsppimg"
                data-swiper-slide-index="4"
                style={{ width: "308.667px" }}
                role="group"
                aria-label="8 / 12"
              >
                <div className="testimonial-item SerApp">
                  <h4>karyarat</h4>
                  <center>
                    <img
                      className="img-fluid"
                      src={karyarat}
                      type=""
                      alt=""
                    />
                  </center>
                  <p>
                    App for office automation, complete task management, end to
                    end client and services management.
                  </p>
                  <center>
                    <a rel="noreferrer"
                      href="https://play.google.com/store/apps/details?id=app.softomatic.karyarat&amp;hl=en-IN"
                      target="_blank"
                    >
                      Get in on Google Play
                    </a>
                  </center>
                </div>
              </div>
              <div
                className="swiper-slide srsppimg"
                data-swiper-slide-index="5"
                style={{ width: "308.667px" }}
                role="group"
                aria-label="9 / 12"
              >
                <div className="testimonial-item SerApp">
                  <h4>Shree Shivam</h4>
                  <center>
                    <img
                      className="img-fluid"
                      src={ss}
                      type=""
                      alt=""
                    />
                  </center>
                  <p>
                    Shree Shivam is one of Central India’s leading multi-brand
                    Clothing Store.
                  </p>
                  <center>
                    <a rel="noreferrer"
                      href="https://play.google.com/store/apps/details?id=com.softomatic.shreeshivam"
                      target="_blank"
                    >
                      Get in on Google Play
                    </a>
                  </center>
                </div>
              </div>
              <div
                className="swiper-slide srsppimg swiper-slide-duplicate swiper-slide-duplicate-prev"
                data-swiper-slide-index="0"
                style={{ width: "308.667px" }}
                role="group"
                aria-label="10 / 12"
              >
                <div className="testimonial-item SerApp">
                  <h4>Dear Society</h4>
                  <center>
                    <img
                      className="img-fluid"
                      src={dsapp}
                      type=""
                      alt=""
                    />
                  </center>
                  <p>
                    A custom software created for Dear Society. Highly
                    comprehensive and function rich.
                  </p>
                  <center>
                    <a rel="noreferrer"
                      href="https://play.google.com/store/apps/details?id=app.softomatic.dearsociety"
                      target="_blank"
                    >
                      Get in on Google Play
                    </a>
                  </center>
                </div>
              </div>
              <div
                className="swiper-slide srsppimg swiper-slide-duplicate swiper-slide-duplicate-active"
                data-swiper-slide-index="1"
                style={{ width: "308.667px" }}
                role="group"
                aria-label="11 / 12"
              >
                <div className="testimonial-item SerApp">
                  <h4>Teamly</h4>
                  <center>
                    <img
                      className="img-fluid"
                      src={teamlyapp}
                      type=""
                      alt=""
                    />
                  </center>
                  <p>A complete HRMS software for every industry. </p>
                  {/* <!-- <center><a href="#" target="_blank">Get in on Google Play</a></center> --> */}
                </div>
              </div>
              <div
                className="swiper-slide srsppimg swiper-slide-duplicate swiper-slide-duplicate-next"
                data-swiper-slide-index="2"
                style={{ width: "308.667px" }}
                role="group"
                aria-label="12 / 12"
              >
                <div className="testimonial-item SerApp">
                  <h4>Yuvraj Pawar</h4>
                  <center>
                    <img
                      className="img-fluid"
                      src={yuvraj}
                      type=""
                      alt=""
                    />
                  </center>
                  <p>
                    "Election App with 10k downloads on day One. Can search
                    through 3lakh+ data in fraction of a second, offers in-app
                    messaging and location display for voter's data."
                  </p>
                  {/* <!-- <center><a href="#" target="_blank">Get in on Google Play</a></center> --> */}
                </div>
              </div>
            </div>
            <div className="swiper-pagination swiper-pagination-clickable swiper-pagination-bullets">
              <span
                className="swiper-pagination-bullet"
                tabindex="0"
                role="button"
                aria-label="Go to slide 1"
              ></span>
              <span
                className="swiper-pagination-bullet swiper-pagination-bullet-active"
                tabindex="0"
                role="button"
                aria-label="Go to slide 2"
              ></span>
              <span
                className="swiper-pagination-bullet"
                tabindex="0"
                role="button"
                aria-label="Go to slide 3"
              ></span>
              <span
                className="swiper-pagination-bullet"
                tabindex="0"
                role="button"
                aria-label="Go to slide 4"
              ></span>
              <span
                className="swiper-pagination-bullet"
                tabindex="0"
                role="button"
                aria-label="Go to slide 5"
              ></span>
              <span
                className="swiper-pagination-bullet"
                tabindex="0"
                role="button"
                aria-label="Go to slide 6"
              ></span>
            </div>
            <span
              className="swiper-notification"
              aria-live="assertive"
              aria-atomic="true"
            ></span>
          </div>
        </div>
      </div>
    </div>
  );
}
