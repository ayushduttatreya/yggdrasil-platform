import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const LAYER_KEYWORDS = {
    1: ['Layer 1', 'Observation', 'What physically happened', 'first visible sign'],
    2: ['Layer 2', 'Mechanism', 'failure mode', 'failure category', 'fracture', 'fatigue', 'buckling', 'corrosion'],
    3: ['Layer 3', 'Theory', 'engineering principle', 'governing equation', 'design equation'],
    4: ['Layer 4', 'Root Cause', '5 Whys', 'why did this', 'decision failure', 'design error'],
    5: ['Layer 5', 'Prevention', 'redesign', 'design alternative', 'factor of safety', 'how do we prevent']
};

const FailureLayerTracker = ({ messages, agentId }) => {
    const [currentLayer, setCurrentLayer] = useState(0);

    useEffect(() => {
        if (agentId !== 'ENG-A3' || !messages || messages.length === 0) return;

        let maxLayerReached = 0;

        // Scan all assistant messages to determine highest layer reached
        messages.forEach(msg => {
            if (msg.role === 'assistant') {
                const text = msg.content;
                for (let i = 1; i <= 5; i++) {
                    const keywords = LAYER_KEYWORDS[i];
                    if (keywords.some(kw => (text || '').toLowerCase().includes(kw.toLowerCase()))) {
                        maxLayerReached = Math.max(maxLayerReached, i);
                    }
                }
            }
        });

        if (maxLayerReached > currentLayer) {
            setCurrentLayer(maxLayerReached);
        }
    }, [messages, agentId, currentLayer]);

    if (agentId !== 'ENG-A3' || !messages || messages.length === 0 || currentLayer === 0) {
        return null;
    }

    const layers = ['Observation', 'Mechanism', 'Theory', 'Root Cause', 'Prevention'];

    return (
        <div className="w-full h-[36px] bg-bg-void border-b border-border-subtle flex items-center justify-center px-6 sticky top-0 z-10">
            <div className="flex items-center gap-3 md:gap-6">
                {layers.map((layerName, index) => {
                    const layerNum = index + 1;
                    const isComplete = layerNum < currentLayer;
                    const isActive = layerNum === currentLayer;
                    const isFuture = layerNum > currentLayer;

                    return (
                        <div key={layerNum} className="flex items-center gap-3 md:gap-6">
                            <div className="flex items-center gap-2">
                                <motion.div
                                    className={`w-2 h-2 rounded-full ${isFuture ? 'border border-border-default bg-transparent' : 'bg-dept-eng'}`}
                                    animate={{
                                        backgroundColor: isFuture ? 'transparent' : 'var(--dept-eng)',
                                        boxShadow: isActive ? '0 0 0 3px rgba(74,158,187,0.2)' : 'none'
                                    }}
                                    transition={{ duration: 0.3 }}
                                />
                                <span className={`font-body text-[11px] ${isActive ? 'font-medium text-white' :
                                    isComplete ? 'font-medium text-white/75' :
                                        'font-normal text-white/25'
                                    }`}>
                                    {layerName}
                                </span>
                            </div>

                            {/* Connector Line */}
                            {layerNum < 5 && (
                                <div className={`w-4 md:w-8 h-[1px] ${isComplete ? 'bg-dept-eng opacity-40' : 'border-t border-dashed border-border-default'
                                    }`} />
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default FailureLayerTracker;
