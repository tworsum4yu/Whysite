import { BrowserRouter, Route, Routes /*useLocation*/ } from 'react-router-dom'
import LoginPage from './pages/Login/LoginPage';
import SignupPage from './pages/Login/SignupPage';
import HomePage from './pages/Home/HomePage';
// import { useEffect } from 'react';

function App() {

  // const currLoc = useLocation();

  // useEffect(() => {
  //   if(currLoc.pathname === "/login" || currLoc.pathname === "/signup") {
  //     document.body.className = "login";
  //   }
  //   else {
  //     document.body.className = "";
  //   }

  // }, [currLoc.pathname])

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/home" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
