const addBtn = document.getElementById("addBtn");
const ListContainer = document.getElementById("ListContainer");


function completeTask(btn){
    btn.textContent = "check_box";
}

function toggleTask(btn){
    if(btn.textContent === "check_box_outline_blank"){
        btn.textContent="check_box";
    }else if(btn.textContent==="check_box"){
        btn.textContent = "check_box_outline_blank";
    }
}


addBtn.addEventListener("click", () => {
    const card = document.createElement("div");
    card.className = "emptyCheckBtn";

    card.innerHTML = `
        <span class="material-symbols-outlined">
            <btn class="btn" onclick='toggleTask(this)'>check_box_outline_blank</btn>
        </span><br>
        <input class="field"></input><br>
    `;

    ListContainer.appendChild(card);
});