import React from 'react'
import Laravel from '../../Assets/laravel.png';
import ReactImg from '../../Assets/React.png';
import php from '../../Assets/php.png';
import MySQL from '../../Assets/MySQL.png';
import angular from '../../Assets/angular.png';
import javascript from '../../Assets/javascript.png';
import ionic from '../../Assets/ionic.png';
import mongodb from '../../Assets/mongodb.png';
import nodejs from '../../Assets/nodejs.jpg';

export default function CustomSoftware() {
  return (
    <div>
      <div className="tab-pane">
                  <h4 className="text-start" style={{fontWeight:'bold', textAlign:'start' ,color:'#03a9f4'}}>Custom Software</h4>
                  <hr /> 
                  <p>
                    Softomatic helps manufacturers build smarter businesses through custom software 
                    development, helping support enhanced customer interactions, while adhering to 
                    the latest trends and innovation related to customer experience. We’ll help 
                    transform your organization by allowing you to provide improved and informed 
                    response to your customer, instantly.
                  </p>
                  <p >We work on: </p>
                  <div className="row">
                    <div className="col-md-2 col-6 softlogo mb-3">
                      <center><img className="img-fluid" src={Laravel} alt='' /></center>
                    </div>
                    <div className="col-md-2 col-6 softlogo">
                      <center><img className="img-fluid" src={ReactImg} alt='' /></center>
                    </div>
                    <div className="col-md-2 col-6 softlogo">
                      <center><img className="img-fluid" src={php} alt='' /></center>
                    </div>
                    <div className="col-md-2 col-6 softlogo">
                      <center><img className="img-fluid" src={MySQL} alt='' /></center>
                    </div>
                    <div className="col-md-2 col-6 softlogo">
                      <center><img className="img-fluid" src={ionic} alt='' /></center>
                    </div>
                    <div className="col-md-2 col-6 softlogo">
                      <center><img className="img-fluid" src={angular} alt='' /></center>
                    </div>
                    <div className="col-md-2 col-6 softlogo">
                      <center><img className="img-fluid" src={javascript} alt='' /></center>
                    </div>
                    <div className="col-md-2 col-6 softlogo">
                      <center><img className="img-fluid" src={nodejs} alt='' /></center>
                    </div>
                    <div className="col-md-2 col-6 softlogo">
                      <center><img className="img-fluid" src={mongodb} alt='' /></center>
                    </div>
                  </div>
                </div>
    </div>
  )
}
