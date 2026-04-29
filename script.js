document.querySelectorAll("[data-toggle-password]").forEach((button) => {
    const inputId = button.getAttribute("aria-controls");
    const input = inputId ? document.getElementById(inputId) : null;

    if (!input) {
        return;
    }

    const icon = button.querySelector("i");
    const text = button.querySelector("span");

    button.addEventListener("click", () => {
        const isHidden = input.type === "password";

        input.type = isHidden ? "text" : "password";

        if (icon) {
            icon.className = isHidden ? "bx bx-show" : "bx bx-hide";
        }

        if (text) {
            text.textContent = isHidden ? "ocultar" : "mostrar";
        }

        const label = isHidden ? "Ocultar senha" : "Visualizar senha";
        button.setAttribute("aria-label", label);
        button.setAttribute("title", label);
    });
});
