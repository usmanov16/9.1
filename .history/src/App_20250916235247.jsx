// import React from 'react'
// import { createBrowserRouter, RouterProvider } from 'react-router-dom'
// import Home from "./pages/Home"
// import About from './pages/About'
// import Contact from './pages/Contact'
// import MainLayout from './layouts/MainLayout'


// function App() {
//   const router = createBrowserRouter([
//     {
//       path: "/",
//       element: <MainLayout/>,
//       children: [
//         {
//           index: true,
//           element: <Home/>,
//         },
//         {
//           path: "/about/:id",
//           element: <About/>,
//         },
//         {
//           path: "/contact",
//           element: <Contact/>
//         }
//       ]

//     },
//     {
//       path: "/about",
//       element: <About/>
//     },
//     {
//       path: "/contact",
//       element: <Contact/>
//     }
//   ])
//  return <RouterProvider router={router}/>
// }

// export default App
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about/:id" element={<About />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
