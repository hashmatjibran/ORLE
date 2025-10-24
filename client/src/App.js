
import { BrowserRouter ,Routes ,Route } from 'react-router-dom';
import './App.css';

import Services from './components/navComponents/services.jsx';
import Layout from './components/layout.jsx';
import Home from './components/homepage/Home.jsx';
import About from './components/navComponents/About.jsx';
import Training from './components/navComponents/Training.jsx';

function App() {



  return (
    
    <div className="App bg-slate-200">
      <BrowserRouter>
    <Routes>
      <Route path='/' element={<Layout/>}/>
      <Route index element={<Home/>}/>
        <Route path='/home' element={<Home/>}/>
        <Route path='/services' element={<Services/>}/>
        <Route path='/about' element={<About/>} />
        <Route path='/training' element={<Training/>} />
      </Routes>
      </BrowserRouter>
    
          
    </div>
  );
}

export default App;
