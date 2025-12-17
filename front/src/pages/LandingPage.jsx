import Navbar from '../components/LP_navbar/Navbar';
import "../styles/LandingPage.css";
import '../App';

function LandingPage() {
  return (
    <div>
      <Navbar />
      <main style={{ padding: '2rem' }}>
        <h1>Welcome to Nefryx</h1>
        <p>Building the future of governance.</p>
      </main>
    </div>
  );
}

export default LandingPage;