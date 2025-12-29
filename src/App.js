// import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Alert from './components/Alert';
import Login from  './components/login';
import Signup from './components/signup';
import React, { useState } from 'react';

import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";
import Notestate from './context/Notestate';

function App() {
    const [alert, setAlert] = useState(null);

  const showalert = (message, type) =>{
    setAlert({
      msg: message,
      type: type
    })
    setTimeout(() => {
      setAlert(null);
    }, 3000);
  }
  return (
    <>
    <Notestate>
    <Router>
      <Navbar/>
      <Alert alert={alert}/>
      <div className="container"> 
        <Routes>
          <Route exact path="/" element={<Home  showalert={showalert}/>} />
          <Route exact path="/about" element={<About />} />
          <Route exact path="/login" element={<Login showalert={showalert}/>} />
          <Route exact path="/signup" element={<Signup showalert={showalert}/>} />
        </Routes>
      </div>
    </Router>
    </Notestate>
    </>
  );
}

export default App;
