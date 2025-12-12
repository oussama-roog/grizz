import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import WheelCarousel from './components/WheelCarousel';
import BottomNav from './components/BottomNav';
import ProjectModal from './components/ProjectModal';
import { portfolioCards, type PortfolioProject } from './data/portfolioData';
import './App.css';


function App() {
    const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
    return (
        <div className="app-container">
            {/* Copyright */}
            <div className="copyright">©2025</div>

            {/* Wheel Carousel */}
            <WheelCarousel
                cards={portfolioCards}
                onProjectClick={(project) => setSelectedProject(project)}
            />

            {/* Bottom Navigation */}
            <BottomNav />

            {/* Project Details Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <ProjectModal
                        project={selectedProject}
                        onClose={() => setSelectedProject(null)}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}

export default App;
