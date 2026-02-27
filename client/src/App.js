import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar';
import Navbar2 from './components/Navbar2';
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Homescreen from './screens/Homescreen';
import Home from './screens/Home';
import Bookingscreen from './screens/Bookingscreen';
import Loginscreen from './screens/Loginscreen';
import Registerscreen from './screens/Registerscreen';
import Profilescreen from './screens/Profilescreen';
import Adminscreen from './screens/Adminscreen';

function App() {
  return (
    <div className="App">
      <Navbar/>
      <BrowserRouter>
      <Routes>
      
      <Route exact path="/make_reservation" element={<Homescreen/>} />
      <Route exact path="/home" element={<Home/>} />
      <Route exact path='/book/:roomid/:fromdate/:todate' element={<Bookingscreen/>} />
      <Route exact path='/register' element={<Registerscreen/>} />
      <Route exact path='/login' element={<Loginscreen/>} />
      <Route exact path='/profile' element={<Profilescreen/>} />
      <Route exact path='/admin' element={<Adminscreen/>}/>
      </Routes>

      </BrowserRouter>

    </div>
  );
}

export default App;
