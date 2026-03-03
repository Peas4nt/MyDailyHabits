const modal = document.getElementById("habitModal");
const openBtn = document.getElementById("openHabitModal");
const closeBtn = document.getElementById("closeHabitModal");
const modalTitle = document.getElementById("habitModalTitle");

const confirmModal = document.getElementById("confirmModal");
const confirmCloseBtn = document.getElementById("confirmCloseModal");
const confirmModalTitle = document.getElementById("confirmModalTitle");

const form = document.getElementById("habitForm");
const confirmForm = document.getElementById("confirmForm");

const errorsBox = document.getElementById("habitErrors");
const confirmErrorsBox = document.getElementById("confirmErrorsBox");

let entityKey = ""; // habit, comment
let formState = ""; // ADD, EDIT, DELETE

openBtn.onclick = () => {
    form.reset();
    formState = "ADD";
    modalTitle.textContent = "Create habit";
    modal.classList.remove("hidden");
    modal.classList.add("flex");
};

closeBtn.onclick = () => {
    modal.classList.remove("flex");
    modal.classList.add("hidden");
};

confirmCloseBtn.onclick = () => {
    confirmModal.classList.remove("flex");
    confirmModal.classList.add("hidden");
};

async function habitAction(formData) {
    try {
        const data = {
            _token: formData.get("_token"),
            name: formData.get("name"),
            goal: formData.get("goal"),
        };

        if (formState === "ADD") {
            await axios.post("/habit", data);
        } else if (formState === "EDIT") {
            await axios.put(`/habit/${formData.get("habit_id")}`, data);
        } else if (formState === "DELETE") {
            await axios.delete(`/habit/${formData.get("entity_id")}`, {
                data: {
                    _token: formData.get("_token"),
                },
            });
        }

        confirmModal.classList.add("hidden");
        modal.classList.add("hidden");

        window.location.reload();
    } catch (error) {
        if (error.response && error.response.status === 422) {
            const errors = error.response.data.errors;

            Object.values(errors).forEach((messages) => {
                messages.forEach((msg) => {
                    errorsBox.innerHTML += `<p>${msg}</p>`;
                });
            });

            errorsBox.classList.remove("hidden");
        }
    }
}

// Habit creation and editing
form.addEventListener("submit", async (e) => {
    e.preventDefault();
    errorsBox.classList.add("hidden");
    errorsBox.innerHTML = "";

    const formData = new FormData(form);

    await habitAction(formData);
});

// Habit and comment deletion
confirmForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    confirmErrorsBox.classList.add("hidden");
    confirmErrorsBox.innerHTML = "";

    const formData = new FormData(confirmForm);

    if (entityKey === "habit") await habitAction(formData);
    else if (entityKey === "comment") await deleteComment(formData);
});

// Init event for edit btns
document.querySelectorAll(".edit-habit-btn").forEach((btn) => {
    btn.onclick = async () => {
        form.reset();
        formState = "EDIT";
        const habitId = btn.getAttribute("data-habit-id");

        axios
            .get(`/habit/${habitId}`)
            .then((result) => {
                console.log(result.data);

                console.log(form);
                console.log(form.querySelector('input[name="name"]'));

                form.querySelector('input[name="name"]').value =
                    result.data.habits.name;
                form.querySelector('input[name="goal"]').value =
                    result.data.habits.goal;
                form.querySelector('input[name="habit_id"]').value =
                    result.data.habits.id;

                modalTitle.textContent = "Edit habit";
                modal.classList.remove("hidden");
                modal.classList.add("flex");
            })
            .catch((err) => {
                console.log(err);
            });
    };
});

// Init event for delete btns
document.querySelectorAll(".delete-habit-btn").forEach((btn) => {
    btn.onclick = async () => {
        const habitId = btn.getAttribute("data-habit-id");
        formState = "DELETE";
        entityKey = "habit";
        confirmForm.querySelector('input[name="entity_id"]').value = habitId;

        axios
            .get(`/habit/${habitId}`)
            .then((result) => {
                console.log(result.data);

                confirmModalTitle.textContent = `Confirm deletion of ${result.data.habits.name} habit?`;
                confirmModal.classList.remove("hidden");
                confirmModal.classList.add("flex");
            })
            .catch((err) => {
                console.log(err);
            });
    };
});

// Habit status toggling
document.querySelectorAll(".status-form").forEach((form) => {
    const row = form.closest("tr");

    const achieviedCell = row.querySelector('[data-cell="achieved"]');

    const habit_id = form.querySelector('input[name="habit_id"]');
    const _token = form.querySelector('input[name="_token"]');
    const date = form.querySelector('input[name="date"]');

    const statusInput = form.querySelector('input[name="status"]');
    const plannedIcon = form.querySelector('[data-icon="planned"]');
    const doneIcon = form.querySelector('[data-icon="done"]');

    // init icons
    if (statusInput.value == 1) plannedIcon.classList.remove("hidden");
    if (statusInput.value == 2) {
        achieviedCell.textContent = Number(achieviedCell.textContent) + 1;
        doneIcon.classList.remove("hidden");
    }
    form.parentNode.onclick = async (e) => {
        e.preventDefault();

        const oldStatus = Number(statusInput.value);
        let newStatus;

        if (oldStatus === 0) newStatus = 1;
        else if (oldStatus === 1) newStatus = 2;
        else newStatus = 0;

        if (oldStatus !== 2 && newStatus === 2) {
            achieviedCell.textContent = Number(achieviedCell.textContent) + 1;
        }

        if (oldStatus === 2 && newStatus !== 2) {
            achieviedCell.textContent = Number(achieviedCell.textContent) - 1;
        }

        plannedIcon.classList.toggle("hidden", newStatus !== 1);
        doneIcon.classList.toggle("hidden", newStatus !== 2);

        statusInput.value = newStatus;

        try {
            await axios.post("/habit/status", {
                _token: _token.value,
                habit_id: habit_id.value,
                date: date.value,
                status: statusInput.value,
            });
        } catch (error) {
            if (error.response && error.response.status === 422) {
                console.log(error.response);
            }
        }
    };
});

// Highlight today's date
document.addEventListener("DOMContentLoaded", () => {
    const today = new Date().toISOString().split("T")[0];

    document.querySelectorAll(`[data-cell-date="${today}"]`).forEach((cell) => {
        console.log(cell);
        cell.classList.add("bg-indigo-200/75", "dark:bg-indigo-800/75");
    });
});

// Comments creation logic
document.querySelector("#comment-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    if (formData.get("comment").trim() === "") return;

    const content = {
        text: formData.get("comment").trim(),
        _token: formData.get("_token"),
        date: formData.get("date"),
    };

    axios
        .post("/comment", content)
        .then((result) => {
            console.log(result.data);
            e.target.reset();
            window.location.reload();
        })
        .catch((err) => {
            console.log(err);
        });
});

// Comments editing logic
document.querySelectorAll(".comment-item").forEach((comment) => {
    const editBtn = comment.querySelector(".edit-comment-btn");
    const content = comment.querySelector(".comment-content");
    const editBlock = comment.querySelector(".comment-edit");
    const textarea = comment.querySelector(".edit-textarea");
    const cancelBtn = comment.querySelector(".cancel-edit");
    const editForm = comment.querySelector(".comment-edit-form");
    const deleteForm = comment.querySelector(".delete-comment-form");

    editBtn.addEventListener("click", () => {
        textarea.value = content.textContent.trim();

        content.classList.add("hidden");
        editBlock.classList.remove("hidden");
    });

    cancelBtn.addEventListener("click", () => {
        editBlock.classList.add("hidden");
        content.classList.remove("hidden");
    });

    editForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const formData = new FormData(e.target);
        const newText = formData.get("text").trim();
        const commentId = formData.get("comment_id");
        if (!newText) return;

        content.textContent = newText;

        editBlock.classList.add("hidden");
        content.classList.remove("hidden");

        const data = {
            _token: formData.get("_token"),
            text: newText,
        };

        axios
            .put(`/comment/${commentId}`, data)
            .then((result) => {
                console.log(result.data);
                window.location.reload();
            })
            .catch((err) => {
                console.log(err);
            });
    });

    deleteForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const formData = new FormData(e.target);
        const commentId = formData.get("comment_id");

        entityKey = "comment";
        confirmForm.querySelector('input[name="entity_id"]').value = commentId;

        axios
            .get(`/comment/${commentId}`)
            .then((result) => {
                console.log(result.data);

                confirmModalTitle.textContent = `Confirm deletion of ${result.data.comment.text.slice(0, 10)}... comment?`;
                confirmModal.classList.remove("hidden");
                confirmModal.classList.add("flex");
            })
            .catch((err) => {
                console.log(err);
            });
    });
});

async function deleteComment(formData) {
    try {
        await axios.delete(`/comment/${formData.get("entity_id")}`, {
            _token: formData.get("_token"),
        });

        confirmModal.classList.add("hidden");

        window.location.reload();
    } catch (err) {
        console.log(err);
    }
}
