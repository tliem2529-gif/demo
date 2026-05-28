function changeColor() {
    const colors = ["red", "blue", "green", "orange", "purple", "pink", "cyan", "yellow"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor;
    const title = document.getElementById("title");
    if (title) {
        title.textContent = "Màu hiện tại là " + randomColor;
    }
}

const button = document.getElementById("changeButton");
if (button) {
    button.addEventListener("click", changeColor);
} else {
    console.error("Không tìm thấy nút đổi màu");
}
```
