document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(SplitText);

    document.fonts.ready.then(() => {
        const split = SplitText.create("span.highlight", {
            type: "words, lines",
            mask: "lines",
        });

        gsap.from(".line-clip > img", {
            yPercent: 100,
            duration: 0.8,
            ease: "power3.out",
        });

        gsap.from(split.words, {
            yPercent: 100,
            duration: 0.8,
            stagger: 0.05,
            ease: "power3.out",
        });
    });
});
