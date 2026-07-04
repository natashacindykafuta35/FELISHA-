window.onload = function () {

    // typing animation (your original code)
    setTimeout(() => {
        document.getElementById("title").style.opacity = "1";
    }, 500);

    setTimeout(() => {
        document.getElementById("line1").style.opacity = "1";
    }, 2000);

    setTimeout(() => {
        document.getElementById("line2").style.opacity = "1";
    }, 4000);

    setTimeout(() => {
        document.getElementById("line3").style.opacity = "1";
    }, 6000);

    setTimeout(() => {
        document.getElementById("line4").style.opacity = "1";
    }, 8000);

    setTimeout(() => {
        document.getElementById("continueBtn").style.opacity = "1";
    }, 11000);

    // video caption system (SAFE)
    const video = document.getElementById("myVideo");
    const caption = document.getElementById("caption");

    if (video && caption) {
        caption.style.opacity = "0";

        video.addEventListener("ended", function () {
            caption.style.transition = "opacity 1.5s ease";
            caption.style.opacity = "1";
        });
    }

};
function playVoice() {
    const audio = document.getElementById("voiceMessage");
    const button = document.getElementById("playVoiceBtn");

    audio.style.display = "block";
    button.style.display = "none";

    audio.play();
}
