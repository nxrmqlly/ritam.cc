document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(SplitText);

    const split = SplitText.create("span.highlight", {
        type: "chars, lines, words",
        mask: "lines",
    });

    gsap.from(split.words, {
        yPercent: 100,
        duration: 0.8,
        stagger: 0.05,
        ease: "power3.out",
    });
});
