function addBug() {
    let title = document.getElementById("bugTitle").value.trim();
    let desc = document.getElementById("bugDesc").value.trim();
    let priority = document.getElementById("priority").value;
    let status = document.getElementById("status").value;

    if (title === "" || desc === "") {
        alert("Please fill all fields");
        return;
    }

    let table = document.getElementById("bugList");
    let row = table.insertRow();

    // Title
    row.insertCell(0).innerText = title;

    // Description
    row.insertCell(1).innerText = desc;

    // Priority
    row.insertCell(2).innerText = priority;

    // Status (CENTER BUTTON)
    let statusCell = row.insertCell(3);
    statusCell.style.textAlign = "center";

    let statusSpan = document.createElement("span");
    statusSpan.innerText = status;

    if (status === "Open") {
        statusSpan.className = "status Open";
    } else {
        statusSpan.className = "status Closed";
    }

    statusCell.appendChild(statusSpan);

    // Action - Delete button
    row.insertCell(4).innerHTML =
        '<button onclick="deleteBug(this)">Delete</button>';

    // Clear inputs
    document.getElementById("bugTitle").value = "";
    document.getElementById("bugDesc").value = "";
}

function deleteBug(btn) {
    let row = btn.parentNode.parentNode;
    row.remove();
}
