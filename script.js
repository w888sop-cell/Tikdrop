
const videoUrl = document.getElementById("videoUrl");
const pasteButton = document.getElementById("pasteButton");
const downloadButton = document.getElementById("downloadButton");
const message = document.getElementById("message");

// Показать сообщение
function showMessage(text, type = "info") {
    message.textContent = text;
    message.className = "message show";

    if (type === "error") {
        message.style.borderColor = "#ff557755";
    } else if (type === "success") {
        message.style.borderColor = "#55e9a755";
    } else {
        message.style.borderColor = "#ffffff20";
    }
}

// Проверка ссылки TikTok
function isTikTokLink(value) {
    try {
        const url = new URL(value);

        const hostname = url.hostname.toLowerCase();

        return (
            hostname === "tiktok.com" ||
            hostname.endsWith(".tiktok.com")
        );
    } catch {
        return false;
    }
}

// Вставка ссылки из буфера
pasteButton.addEventListener("click", async () => {
    try {
        const text = await navigator.clipboard.readText();

        if (!text) {
            showMessage("Буфер обмена пуст.", "error");
            return;
        }

        videoUrl.value = text.trim();

        showMessage("Ссылка успешно вставлена.", "success");

    } catch (error) {
        videoUrl.focus();

        showMessage(
            "Разреши доступ к буферу обмена или вставь ссылку вручную."
        );
    }
});

// Проверка видео
downloadButton.addEventListener("click", async () => {

    const link = videoUrl.value.trim();

    if (!link) {
        showMessage(
            "Сначала вставь ссылку на TikTok.",
            "error"
        );
        return;
    }

    if (!isTikTokLink(link)) {
        showMessage(
            "Это не похоже на ссылку TikTok. Проверь адрес.",
            "error"
        );
        return;
    }

    downloadButton.disabled = true;

    downloadButton.innerHTML = `
        <span>ПРОВЕРЯЕМ ССЫЛКУ...</span>
        <span class="button-arrow">◌</span>
    `;

    showMessage(
        "Ссылка прошла проверку формата. Открой ролик в TikTok и используй доступное сохранение оригинала."
    );

    await new Promise(resolve => setTimeout(resolve, 900));

    downloadButton.disabled = false;

    downloadButton.innerHTML = `
        <span>ПРОВЕРИТЬ ВИДЕО</span>
        <span class="button-arrow">→</span>
    `;

});

// Enter для запуска проверки
videoUrl.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        downloadButton.click();
    }
});

// Очистка сообщения при изменении ссылки
videoUrl.addEventListener("input", () => {
    message.className = "message";
    message.textContent = "";
});

console.log("TIKDROP successfully initialized.");
