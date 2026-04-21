// --- 1. Tab Navigation ---
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', function() {
        document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
        this.classList.add('active');
        
        const viewName = this.innerText.trim();
        const mainTitle = document.getElementById('view-title');
        const boardLabel = document.getElementById('board-label');
        const inputArea = document.getElementById('input-area');
        const list = document.getElementById('taskList');

        if (viewName === "Releases") {
            mainTitle.innerText = "Release Management";
            boardLabel.innerText = "Git Tag History";
            inputArea.style.display = 'none'; 
            list.innerHTML = `
                <li><div><strong>v1.3</strong><br><small>Final Integrated Update</small></div></li>
                <li><div><strong>v1.2</strong><br><small>Full-screen UI & Deletion</small></div></li>
                <li><div><strong>v1.1</strong><br><small>Style Fixes</small></div></li>
                <li><div><strong>v1.0</strong><br><small>Initial Release</small></div></li>
            `;
        } else {
            mainTitle.innerText = "Project: Collaborative Web App";
            boardLabel.innerText = "Active Issues";
            inputArea.style.display = 'flex';
            list.innerHTML = ''; // Start fresh for Dashboard/Issues
        }
    });
});

// --- 2. Task Management ---
function addTask() {
    const input = document.getElementById('taskInput');
    const priority = document.getElementById('priority');
    const list = document.getElementById('taskList');

    if (input.value.trim() === "") return;

    const li = document.createElement('li');
    const taskId = Math.floor(Math.random() * 9000) + 1000;
    
    li.innerHTML = `
        <div>
            <span style="font-weight: 600;">${input.value}</span>
            <br>
            <small style="color: #666">Status: Open • ID: #${taskId}</small>
        </div>
        <div style="display: flex; gap: 15px; align-items: center;">
            <span style="color: ${getPrioColor(priority.value)}; font-weight: bold; font-size: 0.8rem;">${priority.value.toUpperCase()}</span>
            <button class="btn-done" onclick="removeTask(this)">Close Issue</button>
        </div>
    `;

    list.prepend(li);
    input.value = "";
}

function removeTask(button) {
    const li = button.closest('li');
    li.style.opacity = '0';
    li.style.transform = 'translateX(20px)';
    setTimeout(() => li.remove(), 300);
}

function getPrioColor(val) {
    if (val === 'High') return '#d73a49';
    if (val === 'Medium') return '#ffd33d';
    return '#2ea44f';
}