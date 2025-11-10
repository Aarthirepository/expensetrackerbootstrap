const addBtn = document.getElementById("add");

window.addEventListener("DOMContentLoaded", () => {
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    const data = JSON.parse(localStorage.getItem(key));
    renderOnScreen(data);
  }
});

let editingid = null;

addBtn.addEventListener("click", () => {
  const amount = document.getElementById("amount").value;
  const description = document.getElementById("description").value;
  const category = document.getElementById("category").value;

  const info = {
    amount: amount,
    description: description,
    category: category,
    id: editingid || Date.now(),
  };

  if (!info.amount || !info.description || !info.category) {
    document.getElementById("alertBox").innerHTML = `
      <div class="alert alert-warning alert-dismissible fade show text-center w-50 shadow role="alert" >
        ⚠️ Please enter all the details!
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
      </div>`;
    return;
  }

  addToLocalStorage(info);
  renderOnScreen(info);
  
  if (editingid) {
      editingid = null;
      addBtn.textContent = "Add Expense";
    }
  form.reset();
});

function addToLocalStorage(data) {
  const strObj = JSON.stringify(data);
  localStorage.setItem(data.id, strObj);
  form.reset();
}

function renderOnScreen(data) {


  const li = document.createElement("li");

  const list = document.getElementById("list");
  list.className='d-flex align-items-center justify-content-center mt-3 fw-bold  flex-column'
  li.textContent = `RS${data.amount}-${data.description}- ${data.category} `;
  li.className ='mt-2'

  const editBtn = document.createElement("button");

  editBtn.textContent = "Edit Expense";
  editBtn.className="btn btn-info mt-2 me-2"
  editBtn.addEventListener("click", () => {
      li.remove(data.id)
    amount.value = data.amount;
    description.value = data.description;
    category.value = data.category;
    editingid = data.id;
    addBtn.textContent = "Update Expense";
  });

  deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete Expense";
  deleteBtn.className = 'btn btn-danger mt-2 '
  deleteBtn.addEventListener("click", () => {
    li.remove();
    localStorage.removeItem(data.id);
    if (editingid === data.id) {
      editingid = null;
      addBtn.textContent = "Add Expense";
      form.reset();
    }
  });

  li.appendChild(editBtn);
  li.appendChild(deleteBtn);
  list.appendChild(li);
}

// function showAlert(message, type='warning'){
//     const alertContainer = document.getElementById('alert-container')
//     const alert = document.createElement('div')
//     alert.className ='alert alert-${type} alert-dismissible fade show'
//     alert.role = 'alert'
//     alert.innerHTML = `<strong> ${message}<strong>
//     <button type='button' class="btn-close" data-bs-dismiss="alert" aria-label="close"></button>`
//     alertContainer.appendChild(alert)


// }