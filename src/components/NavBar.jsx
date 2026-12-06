import { NavLink } from 'react-router-dom';

const linkStyle = ({ isActive }) => ({
    textDecoration: isActive ? 'underline' : 'none',
    textDecorationColor: '#d6def8',
    fontWeight: isActive ? '700' : '400',
});

export default function NavBar() {
    return (
        <nav
            style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '10px clamp(20px, 3vw, 28px)',
                padding: '16px',
                borderBottom: '1px solid #ccc',
            }}
        >
            <NavLink to="/" className="text-white-gradient" style={linkStyle} end>
                Home
            </NavLink>
            <NavLink to="/about" className="text-white-gradient" style={linkStyle}>
                About
            </NavLink>
            <NavLink to="/experience" className="text-white-gradient" style={linkStyle}>
                Experience
            </NavLink>
            <NavLink to="/projects" className="text-white-gradient" style={linkStyle}>
                Projects & Awards
            </NavLink>
            <NavLink to="/contact" className="text-white-gradient" style={linkStyle}>
                Contact
            </NavLink>
        </nav>
    );
}
