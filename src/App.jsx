import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Signup from "./pages/signup";
import Login from "./pages/login";
import Header from "./components/header";
import Hero from "./components/hero";
import Menu from "./components/menu";
import Footer from "./components/footer";
import Welcome from "./pages/welcome";
import Forget from "./pages/forgetpass";
import Menupage from "./pages/menupage";
import FamousPage from "./pages/famouspage";
import AboutUs from "./pages/aboutus";
import { Toaster } from "react-hot-toast";

function App() {
  // useEffect(() => {
  //   alert("Hungry? skip the que and order your favorites online now!");
  // },[]);

  return (
    <>

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: "#101827",
            color: "#d4a04d",
            border: "1px solid #d4a04d",
            borderRadius: "12px",
            padding: "16px",
          },
        }}
      />

      <Routes>
        <Route
          path="/home"
          element={
            <>
              <Header />
              <Hero />
              <Menu />
              <Footer />
            </>
          }
        />

        <Route
          path="/"
          element={
            <>
              <Header />
              <Hero />
              <Menu />
              <Footer />
            </>
          }
        />

        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/forgetpass" element={<Forget />} />
        <Route path="/menupage" element={<Menupage />} />
        <Route path="/famouspage" element={<FamousPage />} />
        <Route path="aboutus" element={<AboutUs />} />

      </Routes>


    </>
  );
}

export default App;
