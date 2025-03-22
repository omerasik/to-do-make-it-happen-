const CATEGORY_API_URL = "/api/categories";
const TASK_API_URL = "/api/tasks";

document.addEventListener("DOMContentLoaded", () => {
  // category toevoegen
  const newCategoryForm = document.getElementById("new-category-form");
  if (newCategoryForm) {
    newCategoryForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const input = newCategoryForm.querySelector('input[name="categoryName"]');
      const catName = input.value.trim();
      if (!catName) return;
      try {
        const response = await fetch(CATEGORY_API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: catName })
        });
        if (!response.ok) throw new Error("Failed to add category");
        const newCat = await response.json();
        addCategoryToDOM(newCat.category);
        input.value = "";
      } catch (error) {
        console.error("Error adding category:", error);
      }
    });
  }

  // task toevoegen
  const taskForm = document.getElementById("task-form");
  if (taskForm) {
    taskForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const input = taskForm.querySelector('input[name="taskName"]');
      const taskName = input.value.trim();
      if (!taskName) return;

      // als er geen categorie is dan neemt die cat 1
      const categoryId = window.currentCategoryId
        ? parseInt(window.currentCategoryId)
        : 1;

        try {
          const response = await fetch(TASK_API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name: taskName, done: false, category_id: categoryId })
          });
        if (!response.ok) throw new Error("Failed to add task");
        const newTask = await response.json();
        addTaskToDOM(newTask.task);
        input.value = "";
      } catch (error) {
        console.error("Error adding task:", error);
      }
    });
  }

  // klik instellingen
  document.addEventListener("click", async (e) => {
    // hier klik je op kategorie dan zie je de taken over die kategorie
    if (e.target.matches(".category-link")) {
      e.preventDefault();
      const li = e.target.closest("li");
      if (!li) return;
      const catId = li.getAttribute("data-id");
      if (!catId) return;

      try {
        const response = await fetch(`${CATEGORY_API_URL}/${catId}`);
        if (!response.ok) throw new Error("Failed to fetch tasks for this category");
        const categoryData = await response.json();
        clearTaskLists();

        if (categoryData.tasks && Array.isArray(categoryData.tasks)) {
          categoryData.tasks.forEach((task) => {
            addTaskToDOM(task);
          });
        }
        window.currentCategoryId = catId;
      } catch (error) {
        console.error("Error fetching category tasks:", error);
      }
    }

    // cat delete
    if (e.target.matches(".delete-category")) {
      const li = e.target.closest("li");
      if (!li) return;
      const catId = li.getAttribute("data-id");
      if (!catId) return;

      try {
        const response = await fetch(`${CATEGORY_API_URL}/${catId}`, { method: "DELETE" });
        if (!response.ok) throw new Error("Failed to delete category");
        li.remove();
      } catch (error) {
        console.error("Error deleting category:", error);
      }
    }

    // task delete
    if (e.target.matches(".delete-task")) {
      const li = e.target.closest("li");
      if (!li) return;
      const taskId = li.getAttribute("data-task-id");
      if (!taskId) return;
      try {
        const response = await fetch(`${TASK_API_URL}/${taskId}`, { method: "DELETE" });
        if (!response.ok) throw new Error("Failed to delete task");
        li.parentNode.removeChild(li);
      } catch (error) {
        console.error("Error deleting task:", error);
      }
    }

    // task voltooien
    if (e.target.matches(".complete-btn")) {
      const li = e.target.closest("li");
      if (!li) return;
      const taskId = li.getAttribute("data-task-id");
      if (!taskId) return;
      // hier haalt die naam van huidige taak 
      const p = li.querySelector("p");
      const currentName = p ? p.textContent.trim() : "";
      try {
        const response = await fetch(`${TASK_API_URL}/${taskId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: currentName, done: true })
        });
        if (!response.ok) throw new Error("Failed to complete task");
        const updatedTask = await response.json();
        moveTaskToCompleted(updatedTask.task);
      } catch (error) {
        console.error("Error completing task:", error);
      }
    }

    // task edit
    if (e.target.matches(".edit-task")) {
      const li = e.target.closest("li");
      if (!li) return;
      const taskId = li.getAttribute("data-task-id");
      if (!taskId) return;
      const p = li.querySelector("p");
      if (!p) return;
      const oldName = p.textContent.trim();
      const newName = prompt("Nieuwe naam voor de taak:", oldName);
      if (!newName || newName.trim() === "") return;
      try {
        const response = await fetch(`${TASK_API_URL}/${taskId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: newName.trim() })
        });
        if (!response.ok) throw new Error("Failed to update task");
        const updatedTask = await response.json();
        p.textContent = updatedTask.task.name;
      } catch (error) {
        console.error("Error updating task:", error);
      }
    }
  });
});

// help func
function addCategoryToDOM(cat) {
  const catList = document.getElementById("category-list");
  if (!catList) return;
  const li = document.createElement("li");
  li.setAttribute("data-id", cat.id);
  li.innerHTML = `
    <a href="#" class="category-link">${cat.name}</a>
    <button type="button" class="delete-category">🗑️</button>
  `;
  catList.appendChild(li);
}

function addTaskToDOM(task) {
  if (!task.done) {
    const activeList = document.getElementById("active-tasks-list");
    if (!activeList) return;
    const li = document.createElement("li");
    li.setAttribute("data-task-id", task.id);
    li.innerHTML = `
      <article class="task">
        <button type="button" class="complete-btn">○</button>
        <p>${task.name}</p>
        <menu class="task-actions">
          <button type="button" class="edit-task">✏️</button>
          <button type="button" class="delete-task">🗑️</button>
        </menu>
      </article>
    `;
    activeList.appendChild(li);
  } else {
    moveTaskToCompleted(task);
  }
}

function moveTaskToCompleted(task) {
  const oldLi = document.querySelector(`li[data-task-id="${task.id}"]`);
  if (oldLi && oldLi.parentNode) {
    oldLi.parentNode.removeChild(oldLi);
  }
  const completedList = document.getElementById("completed-tasks-list");
  if (!completedList) return;
  const li = document.createElement("li");
  li.setAttribute("data-task-id", task.id);
  li.innerHTML = `
    <article class="task">
      <button type="button" class="complete-btn">✓</button>
      <p>${task.name}</p>
      <menu class="task-actions">
        <button type="button" class="edit-task">✏️</button>
        <button type="button" class="delete-task">🗑️</button>
      </menu>
    </article>
  `;
  completedList.appendChild(li);
}

function clearTaskLists() {
  const activeList = document.getElementById("active-tasks-list");
  const completedList = document.getElementById("completed-tasks-list");
  if (activeList) activeList.innerHTML = "";
  if (completedList) completedList.innerHTML = "";
}
