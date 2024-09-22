import React from 'react';
import '../homepageCss/orle.css';
import AOS from 'aos';
import "aos/dist/aos.css";
import { useEffect } from 'react';

   
const logo = (
    
<>
<svg className='' viewBox="0 0 960 300">
  <symbol id="s-text">
    <text textAnchor="middle" x="50%" y="80%">ORLe. </text>
    <text textAnchor="middle" x="52%" y="80%">ORLe. </text>
    
  </symbol>

  <g className = "g-ants">
    <use xlinkHref="#s-text" className="text-copy"></use>
    <use xlinkHref="#s-text" className="text-copy"></use>
    <use xlinkHref="#s-text" className="text-copy"></use>
    <use xlinkHref="#s-text" className="text-copy"></use>
    <use xlinkHref="#s-text" className="text-copy"></use>
  </g>
</svg>
</>

);
export default function Orle() {
useEffect(()=>{
AOS.init();

},[]);


  return (
    <div data-aos='fade-down' data-aos-delay='700'>{logo}</div>
  )
}
