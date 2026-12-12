const addBtn = document.getElementById("addBtn");
const ListContainer = document.getElementById("ListContainer");

addBtn.addEventListener("click", () => {
    const card = document.createElement("div");
    card.className = "emptyCheckBtn";

    card.innerHTML = `
        <span class="material-symbols-outlined">
            <btn class="btn">check_box_outline_blank</btn>
        </span><br>
        <input class="field"></input><br>
    `;

    ListContainer.appendChild(card);
});