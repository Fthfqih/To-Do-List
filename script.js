const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Tambah task
addBtn.addEventListener("click", addTask);

// Bisa tekan Enter
taskInput.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        addTask();
    }
});

function addTask() {
    let taskText = taskInput.value.trim();

    if(taskText === ""){
        alert("Task tidak boleh kosong!");
        return;
    }

    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";
    
    li.innerHTML = `
        <span>${taskText}</span>
        <button class="btn btn-sm btn-danger">
            <i class="bi bi-trash"></i>
        </button>
    `;

    // Tandai selesai
    li.querySelector("span").addEventListener("click", function(){
        this.classList.toggle("completed");
    });

    // Hapus task
    li.querySelector("button").addEventListener("click", function(){
        li.remove();
    });

    taskList.appendChild(li);
    taskInput.value = "";
}
