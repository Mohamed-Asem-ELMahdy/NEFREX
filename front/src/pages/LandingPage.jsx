import Navbar from '../components/LP_navbar/Navbar';
import "../styles/LandingPage.css";
import '../App';

function LandingPage() {
  const links = [
    { label: 'Overview', href: '#overview' },
    { label: 'Case Studies', href: '#cases' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Contact Us', href: '#contact' },
  ];

  return (
    <div>
      <Navbar links={links} />

      <main style={{ padding: '2rem' }}>
        <h1>Welcome to Nefryx</h1>
        <p>Building the future of governance.</p>
      </main>
    </div>
  );
}

export default LandingPage;