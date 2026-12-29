const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const image = new Image();
image.src = "photo.jpg";

const characters = "01ABCDEFGHIJKLMNOPQRSTUVWXYZ#$@%&";
const fontSize = 8;

let pixels = [];
let progress = 0;

image.onload = function () {

    canvas.width = 540;
    canvas.height = 960;

    const scale = Math.min(
        canvas.width / image.width,
        canvas.height / image.height
    );

    const width = image.width * scale;
    const height = image.height * scale;

    ctx.drawImage(
        image,
        (canvas.width - width) / 2,
        (canvas.height - height) / 2,
        width,
        height
    );

    const imageData = ctx.getImageData(
        0, 0, canvas.width, canvas.height
    ).data;

    for (let y = 0; y < canvas.height; y += fontSize) {
        for (let x = 0; x < canvas.width; x += fontSize) {

            const index = (y * canvas.width + x) * 4;

            const r = imageData[index];
            const g = imageData[index + 1];
            const b = imageData[index + 2];

            const brightness = (r + g + b) / 3;

            pixels.push({
                x: x,
                y: y,
                brightness: brightness,
                delay: Math.random()
            });
        }
    }

    animate();
};

function animate() {

    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = fontSize + "px monospace";

    progress = Math.min(progress + 0.004, 1);

    pixels.forEach(pixel => {

        const char = characters[
            Math.floor(Math.random() * characters.length)
        ];

        if (pixel.delay < progress) {

            const green = Math.floor(pixel.brightness);

            ctx.fillStyle = `rgb(0, ${green}, 0)`;

        } else {

            ctx.fillStyle = "rgba(0, 255, 0, 0.08)";
        }

        ctx.fillText(char, pixel.x, pixel.y + fontSize);
    });

    requestAnimationFrame(animate);
}