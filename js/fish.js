const fishes = document.querySelectorAll(".fish");

fishes.forEach((fish) => {

    let x = fish.offsetLeft;
    let baseY = fish.offsetTop;

    let speed = Math.random() * 2 + 1;

    if (Math.random() < 0.5) {
        speed *= -1;
        fish.style.transform = "scaleX(-1)";
    }

    // 揺れ方もランダム
    const amplitude = Math.random() * 15 + 5;
    const frequency = Math.random() * 0.02 + 0.01;

    function swim() {

        x += speed;

        fish.style.left = x + "px";
        fish.style.top = baseY + Math.sin(x * frequency) * amplitude + "px";

        if (x > window.innerWidth + fish.offsetWidth) {
            speed *= -1;
            fish.style.transform = "scaleX(-1)";
        }

        if (x < -fish.offsetWidth) {
            speed *= -1;
            fish.style.transform = "scaleX(1)";
        }

        requestAnimationFrame(swim);
    }

    swim();

});