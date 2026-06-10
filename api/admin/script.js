async function loadMessages() {
    let res = await fetch("get_messages.php");
    let data = await res.json();

    let table = document.getElementById("tableBody");
    table.innerHTML = "";

    data.forEach(msg => {
        table.innerHTML += `
            <tr>
                <td>${msg.id}</td>
                <td>${msg.name}</td>
                <td>${msg.email}</td>
                <td>${msg.message}</td>
                <td>
                    <button onclick="deleteMsg(${msg.id})">Delete</button>
                </td>
            </tr>
        `;
    });
}

async function deleteMsg(id) {
    if (!confirm("Delete this message?")) return;

    await fetch("delete.php?id=" + id);
    loadMessages();
}

document.getElementById("search").addEventListener("keyup", function () {
    let filter = this.value.toLowerCase();
    let rows = document.querySelectorAll("#tableBody tr");

    rows.forEach(row => {
        row.style.display = row.innerText.toLowerCase().includes(filter)
            ? ""
            : "none";
    });
});

loadMessages();