import { NavLink } from 'react-router-dom';

const linkStyle = ({ isActive }) => ({
    textDecoration: isActive ? 'underline' : 'none',
    fontWeight: isActive ? '700' : '400',
});

export default function NavBar() {
    return (
        <nav style={{ display: 'flex', gap: '16px', padding: '16px', borderBottom: '1px solid #ccc' }}>
            <NavLink to="/" style={linkStyle} end>
                Home
            </NavLink>
            <NavLink to="/about" style={linkStyle}>
                About
            </NavLink>
            <NavLink to="/experience" style={linkStyle}>
                Experience
            </NavLink>
            <NavLink to="/contact" style={linkStyle}>
                Contact
            </NavLink>
        </nav>
    );
}