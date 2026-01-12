

gsap.registerPlugin(ScrollTrigger);

window.addEventListener("DOMContentLoaded", () => {
    
    console.log("Script loaded!"); // Debug message
    
    // Fade out the scroll indicator
    gsap.to('.scroll', {
        opacity: 0,
        duration: 0.2,
        scrollTrigger: {
            trigger: '.mwg_effect005',
            start: 'top top',
            end: 'top top-=1',
            toggleActions: "play none reverse none"
        }
    });
    
    // Wrap words in spans
    const paragraph = document.querySelector(".mwg_effect005 .paragraph");
    
    if (paragraph) {
        wrapWordsInSpan(paragraph);
        
        const pinHeight = document.querySelector(".mwg_effect005 .pin-height");
        const container = document.querySelector(".mwg_effect005 .container");
        const words = document.querySelectorAll(".mwg_effect005 .word");
        
        console.log("Words found:", words.length); // Should show 31
        
        // Animate the words
        gsap.to(words, {
            x: 0,
            stagger: 0.02,
            ease: 'power4.inOut',
            scrollTrigger: {
                trigger: pinHeight,
                start: 'top top',
                end: 'bottom bottom',
                scrub: true,
                pin: container,
                markers: false // Set to true if you want to see scroll trigger zones
            }
        });
        
        console.log("Animation set up successfully!");
    } else {
        console.error("Paragraph not found!");
    }
});

// UTIL METHOD - Wraps each word in a span
function wrapWordsInSpan(element) {
    const text = element.textContent;
    element.innerHTML = text
        .split(' ')
        .map(word => `<span class="word">${word}</span>`)
        .join(' ');
}