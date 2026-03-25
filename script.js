// Register ScrollTrigger plugin with GSAP
gsap.registerPlugin(ScrollTrigger);

// DOM Elements
const galleryWrapper = document.querySelector('.gallery-wrapper');
const galleryInner = document.querySelector('.gallery-inner');
const galleryContainer = document.querySelector('.gallery-container');
const galleryCanvas = document.querySelector('.gallery-canvas');

// Initialize animations when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    initializeAnimations();
});

/**
 * Main animation initialization function
 * Sets up all scroll-triggered animations
 */
function initializeAnimations() {
    // Create a timeline for the initial load animation
    const loadTimeline = gsap.timeline();

    // Initial fade-in and scale-up animation
    loadTimeline.from(galleryContainer, {
        opacity: 0,
        scale: 0.8,
        duration: 1,
        ease: 'power2.out'
    }, 0);

    // Canvas entrance animation with a slight rotation
    loadTimeline.from(galleryCanvas, {
        opacity: 0,
        scale: 0.9,
        rotation: -5,
        duration: 1.2,
        ease: 'power2.out'
    }, 0.2);

    // Create scroll-based animation timeline
    const scrollTimeline = gsap.timeline({
        scrollTrigger: {
            trigger: document.body,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1, // Smooth scrubbing with 1 second lag
            markers: false, // Set to true for debugging
            onUpdate: (self) => {
                // Update canvas based on scroll progress
                updateCanvasAnimation(self.progress);
            }
        }
    });

    // Add animations to the scroll timeline
    scrollTimeline
        // Zoom effect: Scale canvas from 0.8 to 1.3 based on scroll
        .to(galleryCanvas, {
            scale: 1.3,
            duration: 1
        }, 0)
        
        // Rotation effect: Full 360 degree rotation over scroll distance
        .to(galleryCanvas, {
            rotation: 360,
            duration: 1
        }, 0)
        
        // Parallax effect on gallery inner layer
        .to(galleryInner, {
            y: -200,
            opacity: 0.8,
            duration: 1
        }, 0)
        
        // Additional subtle perspective shift
        .to(galleryContainer, {
            yPercent: -50,
            duration: 1
        }, 0);

    // Set up individual scroll triggers for spacer sections
    setupSectionAnimations();

    // Handle window resize for responsive behavior
    window.addEventListener('resize', () => {
        ScrollTrigger.refresh();
    });
}

/**
 * Update canvas animation based on scroll progress
 * @param {number} progress - Scroll progress value (0-1)
 */
function updateCanvasAnimation(progress) {
    // Optional: Add additional animation effects based on progress
    // This function can be extended for more complex animations
    
    // Example: Subtle color shift based on scroll
    const hueShift = progress * 360;
    // Could apply filters, but keeping it simple for performance
}

/**
 * Setup animations for spacer sections
 */
function setupSectionAnimations() {
    const spacers = document.querySelectorAll('.spacer');

    spacers.forEach((spacer, index) => {
        // Fade in and slide up animation for each spacer
        gsap.from(spacer, {
            opacity: 0,
            y: 50,
            duration: 0.8,
            scrollTrigger: {
                trigger: spacer,
                start: 'top 80%',
                end: 'top 50%',
                scrub: 1,
                markers: false
            }
        });

        // Add a staggered animation to headings
        const heading = spacer.querySelector('h2');
        if (heading) {
            gsap.from(heading, {
                opacity: 0,
                x: -30,
                duration: 0.6,
                scrollTrigger: {
                    trigger: spacer,
                    start: 'top 75%',
                    end: 'top 45%',
                    scrub: 1,
                    markers: false
                }
            });
        }

        // Add animation to paragraphs
        const paragraph = spacer.querySelector('p');
        if (paragraph) {
            gsap.from(paragraph, {
                opacity: 0,
                x: 30,
                duration: 0.6,
                delay: 0.1,
                scrollTrigger: {
                    trigger: spacer,
                    start: 'top 75%',
                    end: 'top 45%',
                    scrub: 1,
                    markers: false
                }
            });
        }
    });
}

/**
 * Optional: Enable debug mode
 * Set this to true to see ScrollTrigger markers for troubleshooting
 */
function enableDebugMode() {
    ScrollTrigger.getAll().forEach(trigger => {
        trigger.markers.background = 'rgba(255, 0, 0, 0.1)';
    });
}

// Optional: Listen for custom events or interactions
document.addEventListener('scroll', () => {
    // Additional scroll event handling can go here if needed
}, { passive: true });

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    ScrollTrigger.getAll().forEach(trigger => trigger.kill());
});
