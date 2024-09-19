

import './App.css';
import Olre from './components/orle';
import Nav from './components/nav';
import HomeText from './components/homeText.jsx';
import Page2 from './components/page2.jsx';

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
      <section className='detailSection'>
        
      </section>

      <section>
        <Page2 ></Page2>
      </section>

      
          
    </div>
  );
}

export default App;
