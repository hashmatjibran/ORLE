import React from 'react';
import NAV from './homepage/nav';
import Footer from './homepage/footer';

export default function Layout({children}) {
  return (
    <div>
      <NAV/>
      
      {children}
      
      <Footer/>
      
    </div>
  )
}
