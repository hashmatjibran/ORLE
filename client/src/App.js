

import './App.css';
import Olre from './components/homepage/orle';
import Nav from './components/homepage/nav';
import HomeText from './components/homepage/homeText.jsx';
import Page2 from './components/homepage/page2.jsx';
import Footer from './components/homepage/footer.jsx'

function App() {



  return (
    <div className="App bg-slate-200">
     <section className='Nav-section '>
        <Nav></Nav>
      </section> 
      <section className="App-section ">
        
         <Olre className="orle"></Olre>
         <HomeText></HomeText>
      </section>
      
      <section>
        <Page2 ></Page2>
      </section>

      <footer>
      <Footer></Footer>
      </footer>
          
    </div>
  );
}

export default App;
