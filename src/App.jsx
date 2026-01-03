import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import Footer from "../components/Footer"
import Features from "../components/Features"
import Pricing from "../components/Pricing"
import Testimonials from "../components/Testimonials"

function App() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#1e293b', color: 'white', paddingTop: '100px' }}>
      <Navbar />
      <div style={{ padding: '50px' }}>
        <h1 style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '20px' }}>Welcome to Data Finance</h1>
        <p style={{ fontSize: '20px' }}>This is your landing page</p>
      </div>
      <Hero />
      <Features />
      <Pricing />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App
