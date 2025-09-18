
const VALID_USER = "user";
const VALID_PASS = "1234";


function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;
  if (user === VALID_USER && pass === VALID_PASS) {
    document.getElementById("login-screen").classList.add("hidden");
    document.getElementById("main-screen").classList.remove("hidden");
  } else {
    alert("Usuário ou senha incorretos!");
  }
}


let items = [];

function addItem() {
  const input = document.getElementById("itemInput");
  const important = document.getElementById("important").checked;
  const text = input.value.trim();
  if (!text) {
    alert("Digite o nome do item!");
    return;
  }
  items.push({ text, important, bought: false });
  input.value = "";
  document.getElementById("important").checked = false;
  renderList();
}

function renderList() {
  const list = document.getElementById("shoppingList");
  list.innerHTML = "";
  items.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent = item.text;
    if (item.important) li.classList.add("important");
    if (item.bought) li.classList.add("bought");
    li.onclick = () => toggleBought(index);

    const btnRemove = document.createElement("button");
    btnRemove.textContent = "Remover";
    btnRemove.onclick = (e) => {
      e.stopPropagation();
      removeItem(index);
    };

    li.appendChild(btnRemove);
    list.appendChild(li);
  });
}

function toggleBought(index) {
  items[index].bought = !items[index].bought;
  renderList();
}

function removeItem(index) {
  items.splice(index, 1);
  renderList();
}

function clearList() {
  if (confirm("Tem certeza que deseja limpar todos os itens?")) {
    items = [];
    renderList();
  }
}

function logout() {
  items = [];
  renderList();
  document.getElementById("main-screen").classList.add("hidden");
  document.getElementById("login-screen").classList.remove("hidden");
}
