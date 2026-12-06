import { BrowserRouter, Routes, Route } from 'react-router-dom';

import NavBar from './components/NavBar.jsx';
import AppGrid from './components/AppGrid.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Experience from './pages/Experience.jsx';
import Contact from './pages/Contact.jsx';
import Projects from "./pages/Projects";
import { routePaths } from "./routePaths.js";

function App() {
    return (
        <BrowserRouter basename={import.meta.env.BASE_URL}>
            <div className="app-shell">
                <AppGrid />
                <NavBar />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path={routePaths.about} element={<About />} />
                    <Route path={routePaths.experience} element={<Experience />} />
                    <Route path={routePaths.contact} element={<Contact />} />
                    <Route path={routePaths.projects} element={<Projects />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;
