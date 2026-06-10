const countDownDate = new Date("2026-06-11T00:00:00+02:00").getTime();




const x = setInterval(function() {
    const now = new Date().getTime();
    const distance = countDownDate - now;

    const d = Math.max(0, Math.floor(distance / (1000 * 60 * 60 * 24)));
    const h = Math.max(0, Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)));
    const m = Math.max(0, Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)));
    const s = Math.max(0, Math.floor((distance % (1000 * 60)) / 1000));

    document.getElementById("days").innerHTML = d.toString().padStart(2, '0');
    document.getElementById("hours").innerHTML = h.toString().padStart(2, '0');
    document.getElementById("minutes").innerHTML = m.toString().padStart(2, '0');
    document.getElementById("seconds").innerHTML = s.toString().padStart(2, '0');

    if (distance < 0) {
        clearInterval(x);
        confetti({ particleCount: 200, spread: 70, origin: { y: 0.6 } });
        document.getElementById("timer").classList.add("hidden");
        document.getElementById("status-text").innerHTML = "It's time for your surprise! ✨";
        document.getElementById("video-container").classList.remove("hidden");
        document.getElementById("footer-msg").classList.remove("hidden");
        const video = document.getElementById("meuVideo");
        video.load();
    }
}, 1000);

function createHeart() {
    const container = document.getElementById('heart-container');
    const star = document.createElement('div');
    star.innerHTML = '✨'; // Brilhos
    star.className = 'heart';
    star.style.fontSize = (Math.random() * 20 + 15) + 'px'; 
    star.style.left = Math.random() * 100 + 'vw';
    star.style.animationDuration = (Math.random() * 3 + 4) + 's';
    container.appendChild(star);
    setTimeout(() => { star.remove(); }, 7000);
}

setInterval(createHeart, 200);
