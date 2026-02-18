import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import useStore from '../store/useStore'; // Assuming we likely need this for standard logic later

const FeedbackModal = ({ isOpen, onClose, onSubmit }) => {
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [comment, setComment] = useState('');

    const handleSubmit = () => {
        onSubmit({ rating, comment });
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop - minimal dimming */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/40 backdrop-blur-[2px] z-[60]"
                    />

                    {/* Slide-up Panel */}
                    <motion.div
                        initial={{ y: '100%' }}
                        animate={{ y: 0 }}
                        exit={{ y: '100%' }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed bottom-0 left-0 right-0 z-[70] bg-bg-surface border-t border-border-default shadow-gold lg:w-full lg:max-w-xxl"
                    >
                        <div className="max-w-2xl mx-auto px-6 py-12 flex flex-col items-center text-center">

                            <h2 className="font-display text-3xl md:text-4xl text-white mb-2">
                                Session Complete
                            </h2>
                            <p className="font-body text-white/40 mb-10">
                                How would you rate this interaction?
                            </p>

                            {/* Ink Spread Star Rating */}
                            <div className="flex gap-4 mb-10" onMouseLeave={() => setHoverRating(0)}>
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <button
                                        key={star}
                                        onMouseEnter={() => setHoverRating(star)}
                                        onClick={() => setRating(star)}
                                        className="relative w-8 h-8 focus:outline-none group"
                                    >
                                        {/* Empty Dot */}
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <div className="w-2 h-2 rounded-full bg-white/20 transition-all duration-300 group-hover:scale-75" />
                                        </div>

                                        {/* Filled Ink Blot */}
                                        <motion.div
                                            initial={false}
                                            animate={{
                                                scale: (hoverRating || rating) >= star ? 1 : 0,
                                                opacity: (hoverRating || rating) >= star ? 1 : 0
                                            }}
                                            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                                            className="absolute inset-0 flex items-center justify-center"
                                        >
                                            {/* Using a star icon or a custom organic shape */}
                                            <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-gold-base">
                                                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                            </svg>
                                        </motion.div>
                                    </button>
                                ))}
                            </div>

                            {/* Comment Area */}
                            <div className="w-full max-w-md mb-8">
                                <textarea
                                    value={comment}
                                    onChange={(e) => setComment(e.target.value)}
                                    placeholder="What did you learn today? (Optional)"
                                    className="w-full bg-bg-void border border-border-default rounded-md p-4 text-white font-body text-sm focus:border-gold-dim focus:outline-none transition-colors min-h-[100px] resize-none placeholder:text-white/20"
                                />
                            </div>

                            {/* Actions */}
                            <div className="flex items-center gap-6">
                                <button
                                    onClick={onClose}
                                    className="text-sm font-body text-white/40 hover:text-white transition-colors"
                                >
                                    Skip
                                </button>
                                <button
                                    onClick={handleSubmit}
                                    disabled={rating === 0}
                                    className="px-8 py-3 bg-gold-base text-bg-void font-body font-medium text-sm rounded bg-hover-brightness transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 active:scale-95"
                                >
                                    Submit Feedback
                                </button>
                            </div>

                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default FeedbackModal;
