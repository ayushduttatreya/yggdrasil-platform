import { useState, useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import { motion } from 'framer-motion';

const StreamingText = ({ content, isComplete }) => {
    const [displayedContent, setDisplayedContent] = useState('');
    const indexRef = useRef(0);

    useEffect(() => {
        // Reset if content changes drastically (new message)
        if (!content) {
            setDisplayedContent('');
            indexRef.current = 0;
            return;
        }

        // If content is shorter than what we displayed (e.g. error correction), reset
        if (content.length < displayedContent.length) {
            setDisplayedContent(content);
            indexRef.current = content.length;
            return;
        }

        const stream = () => {
            const fullText = content;
            const currentLength = indexRef.current;

            if (currentLength < fullText.length) {
                // Calculate chunk to add - 1-3 chars for natural feel
                const chunk = fullText.slice(currentLength, currentLength + 3);
                setDisplayedContent(prev => prev + chunk);
                indexRef.current += chunk.length;

                // Random delay between 10ms and 30ms
                setTimeout(stream, Math.random() * 20 + 10);
            }
        };

        stream();

    }, [content]);

    return (
        <div className="relative font-display text-lg text-white/90 leading-relaxed max-w-prose">
            <ReactMarkdown
                components={{
                    code: ({ node, inline, className, children, ...props }) => {
                        return inline ? (
                            <code className="bg-bg-surface border border-border-default rounded px-1.5 py-0.5 font-mono text-sm text-gold-shine" {...props}>
                                {children}
                            </code>
                        ) : (
                            <div className="my-4 rounded border border-border-subtle bg-bg-surface p-4 overflow-x-auto">
                                <code className="font-mono text-sm text-gray-300 block whitespace-pre" {...props}>
                                    {children}
                                </code>
                            </div>
                        )
                    }
                }}
            >
                {displayedContent}
            </ReactMarkdown>
            {!isComplete && (
                <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.6, repeat: Infinity }}
                    className="inline-block w-[2px] h-[1em] bg-gold-base ml-1 align-middle"
                />
            )}
        </div>
    );
};

export default StreamingText;
