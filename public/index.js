const form = document.getElementById("studentform");

async function loadstudents() {
    try {
        const response = await fetch("/student");
        const students = await response.json();
        const list = document.getElementById("studentList");
        if (list) {
            list.innerHTML = "";
            students.forEach(student => {
                const fname = student.firstname || "";
                const lname = student.lastname || "";
                const id = student.id;
                list.innerHTML += `
                <li>
                    ${fname} ${lname}
                    <button onclick="editStudent(${id}, '${fname}', '${lname}')">แก้ไข</button>
                    <button onclick="deleteStudent(${id})">ลบ</button>
                </li>`;
            });
        }
    } catch (err) {
        console.error("Error loading students:", err);
    }
}

async function deleteStudent(id) {
    if (!confirm("คุณต้องการลบข้อมูลนี้หรือไม่?")) return;
    try {
        await fetch(`/student/${id}`, {
            method: "DELETE",
        });
        loadstudents();
    } catch (err) {
        console.error("Error deleting student:", err);
    }
}

async function editStudent(id, firstname, lastname) {
    const newFirstname = prompt("ชื่อใหม่", firstname);
    if (newFirstname === null) return;
    const newLastname = prompt("นามสกุลใหม่", lastname);
    if (newLastname === null) return;

    try {
        await fetch(`/student/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ firstname: newFirstname, lastname: newLastname }),
        });
        loadstudents();
    } catch (err) {
        console.error("Error updating student:", err);
    }
}

if (form) {
    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const firstnameInput = document.getElementById("firstname");
        const lastnameInput = document.getElementById("lastname");

        const firstname = firstnameInput.value;
        const lastname = lastnameInput.value;

        const res = await fetch("/student", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ firstname, lastname }),
        });

        if (res.ok) {
            alert("send data successfully");
            firstnameInput.value = "";
            lastnameInput.value = "";
            loadstudents();
        } else {
            alert("Error saving data to database!");
        }
    });
}

// Load student list on page load
loadstudents();