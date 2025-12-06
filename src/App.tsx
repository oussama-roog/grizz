import WheelCarousel from './components/WheelCarousel';
import './App.css';

// Portfolio data - 22 cards for tighter spacing on the wheel
const portfolioCards = [
    { id: 1, title: 'zellify app', image: '/frame.png' },
    { id: 2, title: 'zellify app', image: '/frame.png' },
    { id: 3, title: 'zellify app', image: '/frame.png' },
    { id: 4, title: 'zellify app', image: '/frame.png' },
    { id: 5, title: 'zellify app', image: '/frame.png' },
    { id: 6, title: 'zellify app', image: '/frame.png' },
    { id: 7, title: 'zellify app', image: '/frame.png' },
    { id: 8, title: 'zellify app', image: '/frame.png' },
    { id: 9, title: 'zellify app', image: '/frame.png' },
    { id: 10, title: 'zellify app', image: '/frame.png' },
    { id: 11, title: 'zellify app', image: '/frame.png' },
    { id: 12, title: 'zellify app', image: '/frame.png' },
    { id: 13, title: 'zellify app', image: '/frame.png' },
    { id: 14, title: 'zellify app', image: '/frame.png' },
    { id: 15, title: 'zellify app', image: '/frame.png' },
    { id: 16, title: 'zellify app', image: '/frame.png' },
    { id: 17, title: 'zellify app', image: '/frame.png' },
    { id: 18, title: 'zellify app', image: '/frame.png' },
    { id: 19, title: 'zellify app', image: '/frame.png' },
    { id: 20, title: 'zellify app', image: '/frame.png' },
    { id: 21, title: 'zellify app', image: '/frame.png' },
    { id: 22, title: 'zellify app', image: '/frame.png' },
];

function App() {
    return (
        <div className="app-container">
            {/* Wheel Carousel */}
            <WheelCarousel cards={portfolioCards} />
        </div>
    );
}

export default App;
