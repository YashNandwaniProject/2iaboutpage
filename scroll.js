    document.addEventListener("DOMContentLoaded", () => {
        const items = document.querySelectorAll('.gallery-item');
        const totalItems = items.length;
        
        let currentRotation = 0;
        let scrollVelocity = 0;
        
        // --- TUNED SETTINGS FOR SLOWER SPEED ---
        const baseSpeed = 0.04;           // Slower default automatic rotation
        const friction = 0.85;            // High friction (Slows down scroll bursts faster)
        const scrollSensitivity = 0.008;  // Massively reduced so mousewheels don't spin it out of control

        // --- OVAL LOGIC ---
        // We use separate X and Y radii to stretch the circle into an oval/ellipse.
        function getOvalRadii() {
            const screenW = window.innerWidth;
            
            if (screenW > 1200) {
                return { rx: 550, ry: 300 }; // Wide Oval for desktop
            } else if (screenW > 768) {
                return { rx: 380, ry: 240 }; // Medium Oval for tablets
            } else {
                return { rx: 180, ry: 220 }; // Taller Oval for mobile to fit screen
            }
        }

        function animate() {
            currentRotation += baseSpeed + scrollVelocity;
            
            // Apply friction to smoothly slow down the user's scroll input
            scrollVelocity *= friction;
            if (Math.abs(scrollVelocity) < 0.001) scrollVelocity = 0;

            const { rx, ry } = getOvalRadii();

            items.forEach((item, index) => {
                // 1. Calculate the angle in degrees, then convert to Radians for Math.sin/cos
                const angleDeg = (360 / totalItems) * index + currentRotation;
                const angleRad = angleDeg * (Math.PI / 180);
                
                // 2. Calculate explicit X and Y coordinates along the Oval path
                const x = Math.cos(angleRad) * rx;
                const y = Math.sin(angleRad) * ry;

                // 3. Move the item to the X/Y coordinate. 
                // translate(-50%, -50%) ensures the true center of the image is on the path.
                // Because we are translating and not rotating, the images naturally stay upright.
                item.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
            });

            requestAnimationFrame(animate); 
        }

        animate();

        // --- Scroll Event Listener ---
        let lastScrollY = window.scrollY;

        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY;
            const scrollDelta = currentScrollY - lastScrollY;
            
            scrollVelocity += scrollDelta * scrollSensitivity;
            lastScrollY = currentScrollY;
        }, { passive: true });
    });
