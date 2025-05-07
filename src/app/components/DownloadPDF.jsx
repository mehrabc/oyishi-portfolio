'use client'

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
const DownloadPDF = () => {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    const animationRef = useRef();
    const buttonRef = useRef();

    const handleDownload = async () => {
        setLoading(true);
        setError(null);

        try {
            animationRef.current?.play();
            await new Promise(resolve => setTimeout(resolve, 1000));
            const response = await fetch('/api/pdf', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Download-PDF': 'true'
                },
            });
            if (!response.ok) {
                throw new Error(response.status === 429
                    ? 'Too many requests from this IP. Please wait.'
                    : 'Failed to download the PDF try again'
                );
            }
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);

            const link = document.createElement('a');
            link.href = url;
            link.download = 'Anika-Alam-Oyishi-CV.pdf';
            document.body.appendChild(link);
            link.click();
            window.URL.revokeObjectURL(url);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="relative inline-block">
            <motion.button
                ref={buttonRef}
                onClick={handleDownload}
                disabled={loading}
                className={`px-6 py-3.5 border border-[#FF6B35] text-[#FF6B35] rounded-sm cursor-pointer
                    relative overflow-hidden transition-all duration-500
                    hover:text-white hover:border-white
                    before:absolute before:-top-[50%] before:-left-[50%] before:w-[200%] before:h-[200%] 
                    before:bg-[conic-gradient(transparent,transparent,transparent,rgba(255,107,53,0.3))]
                    before:transition-all before:duration-700 before:opacity-0 before:rotate-[-45deg]
                    hover:before:opacity-100 hover:before:rotate-[135deg] hover:before:translate-y-[100%]
                    after:absolute after:inset-0 after:bg-[#FF6B35]/0 after:transition-all after:duration-300
                    hover:after:bg-[#FF6B35]/10
                    active:after:bg-[#FF6B35]/20
                    transform hover:scale-[1.02] hover:shadow-[0_0_15px_rgba(255,255,255,0.3)]`}
                whileTap={{ scale: 0.95 }}
            >
                <AnimatePresence mode="wait">
                    {loading ? (
                        <motion.span
                            key="loading"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex items-center justify-center gap-2"
                        >
                            <motion.span
                                animate={{ rotate: 360 }}
                                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                                className="block w-4 h-4 border-2 border-[#FF6B35] border-t-transparent rounded-full"
                            />
                            Preparing...
                        </motion.span>
                    ) : (
                        <motion.span
                            key="default"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            Download CV
                        </motion.span>
                    )}
                </AnimatePresence>
            </motion.button>

            {loading && (
                <motion.div
                    className="absolute bottom-0 left-0 h-0.5 bg-[#FF6B35]"
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 2, ease: "linear" }}
                />
            )}

            {error && (
                <motion.p
                    className="absolute top-full mt-2 text-red-400 text-sm"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                >
                    {error}
                </motion.p>
            )}
        </div>
    )
}

export default DownloadPDF