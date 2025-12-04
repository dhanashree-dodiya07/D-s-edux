import logo from './logo.svg';
import './App.css';
import LoginPage from './Pages/LoginPage';
import { BrowserRouter, Route, Router, Routes, useNavigate} from 'react-router-dom';
import Home from './Pages/Home';
import RequireAuth from './Pages/Auth';
import Contact from './Pages/Contact';
import Register from './Pages/Register';
import StudentManager from "./Pages/Student";
import FacultyManager from './Pages/Faculty';

function App() {
 
  return (
    <div className="App">
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<LoginPage/>}/>
        <Route path='/login' element={<LoginPage/>}/>
        <Route path='/register' element={<Register/>}/>
        
        <Route element={<RequireAuth/>} />
        <Route path="/home" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/students" element={<StudentManager />} />;
        <Route path="/faculties" element={<FacultyManager />} />;
      </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
