import { Outlet } from "react-router-dom";
import Navbar from "../components/NavBar.jsx";
import Footer from "../components/Footer.jsx";


export default function MainLayout() {

  
  return (
    <>
    
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 p-4">
        <Outlet /> {/* Where child pages render */}
      </main>
      <Footer />
    </div>
    </>
  );
}
