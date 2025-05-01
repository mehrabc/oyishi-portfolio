"use client"; // Add this at the top since we need client-side interactivity

import { useState, useEffect } from 'react';
import { MousePointerClick } from 'lucide-react';

const CustomCursor = () => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isVisible, setIsVisible] = useState(false);
    const [isActive, setIsActive] = useState(false);

    useEffect(() => {
        const moveCursor = (e) => {
            setPosition({ x: e.clientX, y: e.clientY });
        };

        window.addEventListener('mousemove', moveCursor);

        return () => {
            window.removeEventListener('mousemove', moveCursor);
        };
    }, []);

    return (
        <div
            className={`fixed pointer-events-none z-50 transition-opacity duration-300 ease-out ${isVisible ? 'opacity-100' : 'opacity-0'
                }`}
            style={{
                left: `${position.x}px`,
                top: `${position.y}px`,
                transform: 'translate(-50%, -50%)',
            }}
        >
            <div className="relative">
                <div
                    className={`w-16 h-16 rounded-full bg-[#FF6B35] flex items-center justify-center transition-all duration-200 ease-out ${isActive ? 'scale-90' : 'scale-100'
                        }`}
                >
                    <MousePointerClick className="text-white w-6 h-6" />
                </div>
                <span
                    className={`absolute left-full ml-2 bg-[#FF6B35] text-white text-xs font-medium px-2 py-1 rounded whitespace-nowrap transition-opacity duration-200 ${isActive ? 'opacity-100' : 'opacity-0'
                        }`}
                >
                    View case study
                </span>
            </div>
        </div>
    );
};

export default CustomCursor;