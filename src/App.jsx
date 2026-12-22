import { useLayoutEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useNavigationType } from 'react-router-dom';

import NavBar from './components/NavBar.jsx';
import AppGrid from './components/AppGrid.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Experience from './pages/Experience.jsx';
import Contact from './pages/Contact.jsx';
import Projects from "./pages/Projects";
import { routePaths } from "./routePaths.js";

function PortfolioRoutes() {
    const { pathname, hash } = useLocation();
    const navigationType = useNavigationType();

    useLayoutEffect(() => {
        // Keep native anchor and back/forward behavior intact.
        if (hash || navigationType === 'POP') return;
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }, [pathname, hash, navigationType]);

    // A different pathname mounts a fresh page and restarts its CSS entrance.
    // Hash navigation within the same page does not remount its content.
    return (
        <Routes key={pathname}>
            <Route path="/" element={<Home />} />
            <Route path={routePaths.about} element={<About />} />
            <Route path={routePaths.experience} element={<Experience />} />
            <Route path={routePaths.contact} element={<Contact />} />
            <Route path={routePaths.projects} element={<Projects />} />
        </Routes>
    );
}

function App() {
    return (
        <BrowserRouter basename={import.meta.env.BASE_URL}>
            <div className="app-shell">
                <AppGrid />
                <NavBar />
                <PortfolioRoutes />
            </div>
        </BrowserRouter>
    );
}

export default App;
