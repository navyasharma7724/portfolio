import { NavLink } from 'react-router-dom';

const linkStyle = ({ isActive }) => ({
    textDecoration: isActive ? 'underline' : 'none',
    textDecorationColor: '#d6def8',
    fontWeight: isActive ? '700' : '400',
});

export default function NavBar() {
    return (
        <nav style={{ display: 'flex', gap: '16px', padding: '16px', borderBottom: '1px solid #ccc' }}>
            <NavLink to="/" className="text-white-gradient" style={linkStyle} end>
                Home
            </NavLink>
            <NavLink to="/about" className="text-white-gradient" style={linkStyle}>
                About
            </NavLink>
            <NavLink to="/experience" className="text-white-gradient" style={linkStyle}>
                Experience
            </NavLink>
            <NavLink to="/contact" className="text-white-gradient" style={linkStyle}>
                Contact
            </NavLink>
        </nav>
    );
}
