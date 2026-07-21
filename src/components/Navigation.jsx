import { Link } from 'react-router-dom';

const Navigation = ({ onOpenAuth }) => {
  return (
    <nav className="container">
      <Link to="/" className='logo'>
        <img src='/logo.svg' alt="STRIDE Logo" /> 
      </Link>
      <ul>
        <li><Link to="/menu">Menu</Link></li>
        <li><Link to="/location">Location</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/cart">Cart</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
      <button type="button" onClick={() => onOpenAuth('login')}>Login</button>
    </nav>
  )
}

export default Navigation