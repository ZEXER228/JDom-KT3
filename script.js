let menu = document.getElementById("menu");

menu.addEventListener("click", function (e) {
    let li = e.target.closest("li");

    if (!li) return;

    let subMenu = null;

    for (let i = 0; i < li.children.length; i++) {
        if (li.children[i].tagName === "UL") {
            subMenu = li.children[i];
        }
    }

    if (subMenu) {
        if (subMenu.style.display === "block") {
            subMenu.style.display = "none";
            changeBtn(li, "+");
        } else {
            subMenu.style.display = "block";
            changeBtn(li, "-");
        }
    } else {
        alert("Переход: " + li.firstChild.textContent.trim());
    }

    e.stopPropagation();
});

function changeBtn(li, symbol) {
    let btn = li.querySelector(".toggle");
    if (btn) {
        btn.textContent = symbol;
    }
}