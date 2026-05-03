function moveButton() {
    const btn = document.getElementById("moveBtn");
    const container = document.querySelector(".box");

    btn.style.position = "absolute";

    const maxX = container.clientWidth - btn.offsetWidth - 20;
    const maxY = container.clientHeight - btn.offsetHeight - 20;

    const x = Math.floor(Math.random() * maxX);
    const y = Math.floor(Math.random() * maxY);

    btn.style.left = x + "px";
    btn.style.top = y + "px";
}