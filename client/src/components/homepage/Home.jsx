import React from 'react';
import Olre from './orle'
import HomeText from './homeText.jsx';
import Page2 from './page2.jsx';
import Layout from '../layout.jsx';

export default function Home() {
  return (
    <div>
      <Layout>
      <section className="App-section ">
        
        <Olre className="orle"></Olre>
        <HomeText></HomeText>
     </section>
     
     <section>
       <Page2 ></Page2>
     </section>

      </Layout>
    </div>
  )
}
