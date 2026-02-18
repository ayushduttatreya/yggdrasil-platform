import { useRef, useEffect } from 'react';

const ConstellationCanvas = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let width = window.innerWidth;
        let height = window.innerHeight;

        const resize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
        };

        window.addEventListener('resize', resize);
        resize();

        // Parametric Tree Shape
        // Nodes are distributed closer to center and bottom
        const nodes = [];
        const numNodes = 180;

        for (let i = 0; i < numNodes; i++) {
            // Random position but weighted
            // x: centered with some spread
            // y: weighted towards bottom
            const x = Math.random() * width;
            const y = Math.random() * height;

            nodes.push({
                x, y,
                vx: (Math.random() - 0.5) * 0.1, // very slow drift
                vy: (Math.random() - 0.5) * 0.1,
                radius: Math.random() < 0.15 ? Math.random() * 2 + 1.5 : Math.random() * 1.5 + 0.5, // 15% are knowledge nodes (larger)
                isGold: Math.random() < 0.15,
                pulsePhase: Math.random() * Math.PI * 2
            });
        }

        let time = 0;

        const animate = () => {
            time += 0.01;
            ctx.clearRect(0, 0, width, height);

            // Background rotation center
            const cx = width / 2;
            const cy = height / 2;

            // Draw connections first
            ctx.beginPath();
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
            ctx.lineWidth = 1;

            nodes.forEach((node, i) => {
                // Move nodes
                node.x += node.vx;
                node.y += node.vy;

                // Wrap around
                if (node.x < 0) node.x = width;
                if (node.x > width) node.x = 0;
                if (node.y < 0) node.y = height;
                if (node.y > height) node.y = 0;

                // Connect nearby nodes
                for (let j = i + 1; j < nodes.length; j++) {
                    const nodeB = nodes[j];
                    const dx = node.x - nodeB.x;
                    const dy = node.y - nodeB.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 120) {
                        ctx.moveTo(node.x, node.y);
                        ctx.lineTo(nodeB.x, nodeB.y);
                    }
                }
            });
            ctx.stroke();

            // Draw nodes
            nodes.forEach(node => {
                const pulse = Math.sin(time + node.pulsePhase) * 0.5 + 0.5; // 0 to 1
                let r = node.radius;
                let alpha = 0.3;

                if (node.isGold) {
                    alpha = 0.6 + pulse * 0.2;
                    if (Math.random() > 0.995) { // Random synapse fire
                        r = node.radius * 2.5;
                        alpha = 1;
                    }
                } else {
                    alpha = 0.3 + pulse * 0.1;
                }

                ctx.beginPath();
                ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
                ctx.fillStyle = node.isGold
                    ? `rgba(201, 151, 62, ${alpha})`
                    : `rgba(255, 255, 255, ${alpha})`;
                ctx.fill();
            });

            requestAnimationFrame(animate);
        };

        const animationId = requestAnimationFrame(animate);

        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener('resize', resize);
        };
    }, []);

    return <canvas ref={canvasRef} className="absolute inset-0 z-0 bg-bg-void pointer-events-none" />;
};

export default ConstellationCanvas;
