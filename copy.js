(function () {
    var button = document.getElementById("copy");
    var address = document.getElementById("address");
    var feedback = document.getElementById("feedback");

    if (!navigator.clipboard || typeof navigator.clipboard.writeText !== "function") {
        return;
    }

    var timer;
    var heading = address.parentNode;
    button.setAttribute("aria-label", "Скопировать адрес " + address.textContent);
    button.insertBefore(address, button.firstChild);

    button.addEventListener("click", function () {
        navigator.clipboard.writeText(address.textContent).then(function () {
            clearTimeout(timer);
            button.className = "copied";
            feedback.className = "success";
            feedback.textContent = "Адрес скопирован.";
            timer = setTimeout(function () {
                button.className = "";
                feedback.textContent = "";
            }, 1800);
        }, function () {
            clearTimeout(timer);
            heading.insertBefore(address, button);
            button.hidden = true;
            feedback.className = "";
            feedback.textContent = "Выделите адрес выше и скопируйте вручную.";
        });
    });
    button.removeAttribute("hidden");
}());
