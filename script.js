const status = document.getElementById("status");
const chat = document.getElementById("chat");

status.textContent = "🟢 Online";

window.login = function () {
    const email = document.getElementById("email").value;

    if (!email) {
        alert("ایمیل را وارد کنید");
        return;
    }

    status.textContent = "✅ Logged in";
};

window.send = function () {
    const msg = document.getElementById("msg");

    if (msg.value.trim() === "") return;

    chat.innerHTML += `
        <div style="
            background:rgba(255,255,255,0.2);
            margin:10px;
            padding:10px;
            border-radius:10px;
        ">
            ${msg.value}
        </div>
    `;

    msg.value = "";
    chat.scrollTop = chat.scrollHeight;
};

document.getElementById("msg").addEventListener("keypress", e => {
    if (e.key === "Enter") send();
});