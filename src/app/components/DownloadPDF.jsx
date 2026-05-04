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

    const closeModal = () => {
        setError(null);
    };;

    return (
        <div className="relative inline-block ">
            {/* Button Container - now separate from popup */}
            <div className="relative">
                <motion.button
                    ref={buttonRef}
                    onClick={handleDownload}
                    disabled={loading}
                    className={`px-6 py-3.5 border border-[#FF6B35]  text-[#FF6B35] rounded-full cursor-pointer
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
            </div>
            <AnimatePresence>
                {error && (
                    <motion.div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4 min-w-72"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <motion.div
                            className="relative bg-white dark:bg-gray-900 rounded-xl max-w-md w-full p-6 shadow-xl border dark:border-gray-700 text-center"
                            initial={{ scale: 0.9, y: 40, opacity: 0 }}
                            animate={{ scale: 1, y: 0, opacity: 1 }}
                            exit={{ scale: 0.9, y: 40, opacity: 0 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        >
                            {/* Close Button */}
                            <button
                                onClick={closeModal}
                                className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 dark:hover:text-white"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none"
                                    viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                        d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>

                            {/* Error Content */}
                            <div className="flex flex-col items-center gap-4">
                                <div className="w-14 h-14 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center">
                                    <svg className="w-7 h-7 text-red-500 dark:text-red-400" fill="none"
                                        viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                            d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Oops!</h2>
                                <p className="text-gray-600 dark:text-gray-300 text-sm">
                                    {error}
                                </p>
                                <button
                                    onClick={closeModal}
                                    className="mt-3 px-4 py-2 bg-[#FF6B35] text-white rounded-md hover:bg-[#e85c28] transition"
                                >
                                    Close
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}

export default DownloadPDF