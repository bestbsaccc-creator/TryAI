
function togglePassword() {
    const input = document.getElementById("password");
    const button = document.querySelector(".show");

    if (input.type === "password") {
        input.type = "text";
        button.textContent = "GİZLƏ";
    } else {
        input.type = "password";
        button.textContent = "GÖSTƏR";
    }
}

function checkPassword() {
    const password = document.getElementById("password").value;

    const result = document.getElementById("result");
    const message = document.getElementById("message");
    const bar = document.getElementById("bar");

    if (password.length === 0) {
        result.textContent = "Şifrə daxil edilməyib!";
        message.textContent = "Əvvəlcə test şifrəsi daxil edin.";
        bar.style.width = "0%";
        return;
    }

    const checks = {
        length: password.length >= 12,
        upper: /[A-Z]/.test(password),
        lower: /[a-z]/.test(password),
        number: /[0-9]/.test(password),
        symbol: /[^A-Za-z0-9]/.test(password)
    };

    for (const key in checks) {
        const element = document.getElementById(key);
        element.textContent =
            (checks[key] ? "✓ " : "○ ") +
            {
                length: "Ən azı 12 simvol",
                upper: "Böyük hərf",
                lower: "Kiçik hərf",
                number: "Rəqəm",
                symbol: "Xüsusi simvol"
            }[key];

        element.style.color = checks[key] ? "#00e5a0" : "#a8b5c8";
    }

    const score = Object.values(checks).filter(Boolean).length;

    bar.style.width = (score * 20) + "%";

    if (score <= 2) {
        result.textContent = "Zəif şifrə";
        message.textContent = "Şifrənizi gücləndirmək lazımdır.";
        bar.style.background = "#ff4d5a";
    } else if (score <= 4) {
        result.textContent = "Orta şifrə";
        message.textContent = "Bir az daha gücləndirin.";
        bar.style.background = "#ffbd45";
    } else {
        result.textContent = "Güclü şifrə!";
        message.textContent = "Bütün yoxlamalardan keçdi.";
        bar.style.background = "#00e5a0";
    }
}
