document.addEventListener("DOMContentLoaded", () => {


    gsap.registerPlugin(ScrollTrigger);
    gsap.registerPlugin(SplitText);


    // // timeline for clean sequencing
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: ".featured-section",
            start: "top 90%", // works even if first section
        }
    });

    // section reveal
    tl.from(".featured-section", {
        opacity: 0,
        y: 60,
        duration: 2,
        ease: "power3.out"
    }, "<");

    // section title
    const splittedTitle = new SplitText(".stagger-text", { type: "words, chars" });
    tl.from(splittedTitle.chars, {
        opacity: 0,
        y: 30,
        duration: 0.5,
        ease: "power3.out",
        stagger: 0.05
    }, "<");


    // center card (main focus)
    tl.from(".card-center", {
        scale: 1.1,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    }, "<");

    // left card
    tl.from(".card-left", {
        x: -120,
        opacity: 0,
        duration: 1.5,
        ease: "power3.out"
    }, "<");

    // right card
    tl.from(".card-right", {
        x: 120,
        opacity: 0,
        duration: 1.5,
        ease: "power3.out"
    }, "<");



    // offer section animations 
    const offerTl = gsap.timeline({
        scrollTrigger: {
            trigger: ".what-we-offer",
            start: "top 90%",
        }
    });
    offerTl.from(".what-we-offer-left-img", {
        clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0% 100%)",
        duration: 1.5,
        ease: "power3.out"
    });

    offerTl.from(".what-we-offer-left-bottom .tags>*", {
        scale: 0.85,
        opacity: 0,
        duration: 0.5,
        ease: "back.out(1.7)",
        stagger: 0.18
    }, "<");


    offerTl.from(".def-btn-2", {
        scale: 1.02,
        opacity: 0,
        duration: 0.2,
        ease: "power1.inOut",
        repeat: 3
    }, "<");

    const splittedOfferTitle = new SplitText(".what-we-offer-right-title", { type: "words, chars" });
    offerTl.from(splittedOfferTitle.chars, {
        opacity: 0,
        y: 30,
        duration: 0.5,
        ease: "power3.out",
        stagger: 0.05
    }, "<");

    const splittedOfferText = new SplitText(".what-we-offer-right-descr", { type: "words, chars" });
    offerTl.from(splittedOfferText.chars, {
        opacity: 0,
        y: 10,
        duration: 0.5,
        ease: "power3.out",
        stagger: 0.01
    }, "<");

    offerTl.from(".what-we-offer-right-imgs img", {
        opacity: 0,
        scale: 0.8,
        stagger: 0.2,
        duration: 1.5,
        ease: "power3.out"
    }, "<");


    // cta section animation
    const ctaTl = gsap.timeline({
        scrollTrigger: {
            trigger: ".cta",
            start: "top 80%",
        }
    });

    ctaTl.from(".cta", {
        opacity: 0,
        filter: "blur(10px)",
        y: 30,
        duration: 1,
        ease: "power3.out",
    });

    const splittedCtaTitle = new SplitText(".cta .section-title", { type: "words, chars" });
    ctaTl.from(splittedCtaTitle.chars, {
        opacity: 0,
        y: 30,
        duration: 0.5,
        ease: "power3.out",
        stagger: 0.05
    }, "<");

    ctaTl.to(".cta-imgs img", {
        y: "+=15",
        duration: 2,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1
    }, "<");

    ctaTl.to(".glow", {
        x: "+=50",
        y: "+=30",
        duration: 1,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1
    });

    const ctaBtn = document.querySelector(".cta-btn .text");

    ctaBtn.addEventListener("mouseenter", () => {
        gsap.to(ctaBtn, {
            scale: 1.08,
            boxShadow: "0 0 25px rgba(255,255,255,0.6)",
            duration: 0.3,
            ease: "power2.out"
        });
    });

    ctaBtn.addEventListener("mouseleave", () => {
        gsap.to(ctaBtn, {
            scale: 1,
            boxShadow: "0 0 0 rgba(255,255,255,0)",
            duration: 0.3,
            ease: "power2.out"
        });
    });
});