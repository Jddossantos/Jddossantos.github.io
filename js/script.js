// ==============================================================
// HOVER-TO-PLAY FOR PROJECT CLIPS (used by the Projects page)
// Desktop: a card's clip plays while the mouse is over the card
//          (or a keyboard user has tabbed into it), and pauses
//          when they leave.
// Phones/tablets (no mouse to hover with), or visitors who turned
//          off animations: show normal play/pause controls instead,
//          so they choose when a clip plays.
// Loaded with "defer", so it runs after the page's HTML is ready.
// ==============================================================

// matchMedia checks the visitor's device and settings, like @media in CSS.
// .matches is true or false.
const canHover = window.matchMedia('(hover: hover)').matches;                       // has a mouse or trackpad?
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches; // turned off animations?

// Do the following for every project card on the page
document.querySelectorAll('.project').forEach((card) => {
    const video = card.querySelector('video');   // this card's clip
    if (!video) return;                          // safety: skip a card with no clip

    // Touch screen or reduced motion: just show the video's own controls and stop here
    if (!canHover || reduceMotion) {
        video.controls = true;
        return;
    }

    // play() returns a "promise" that can fail (for example if the clip
    // can't load). .catch(() => {}) quietly ignores that, so a failed
    // clip just stays on its poster image instead of causing an error.
    const play = () => video.play().catch(() => {});
    const pause = () => video.pause();

    // Mouse enters/leaves the card
    card.addEventListener('pointerenter', play);
    card.addEventListener('pointerleave', pause);

    // Keyboard: tabbing into the card (e.g. onto a button) plays, tabbing out pauses
    card.addEventListener('focusin', play);
    card.addEventListener('focusout', pause);
});
