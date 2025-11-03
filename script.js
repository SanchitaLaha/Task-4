// ======== TO-DO LIST APP ========
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function renderTasks() {
  taskList.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.textContent = task.text;
    li.classList.toggle('done', task.done);

    li.addEventListener('click', () => {
      tasks[index].done = !tasks[index].done;
      saveTasks();
    });

    const del = document.createElement('button');
    del.textContent = '✖';
    del.addEventListener('click', (e) => {
      e.stopPropagation();
      tasks.splice(index, 1);
      saveTasks();
    });

    li.appendChild(del);
    taskList.appendChild(li);
  });
}

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
  renderTasks();
}

addBtn.addEventListener('click', () => {
  if (taskInput.value.trim()) {
    tasks.push({ text: taskInput.value.trim(), done: false });
    saveTasks();
    taskInput.value = '';
  }
});

renderTasks();

// ======== PRODUCT FILTER & SORT ========
const products = [
  { name: 'Laptop', category: 'electronics', price: 1000, rating: 4.5 },
  { name: 'T-Shirt', category: 'clothing', price: 20, rating: 4.0 },
  { name: 'Coffee Maker', category: 'home', price: 80, rating: 4.8 },
  { name: 'Smartphone', category: 'electronics', price: 700, rating: 4.3 },
  { name: 'Jacket', category: 'clothing', price: 50, rating: 4.6 },
];

const categoryFilter = document.getElementById('categoryFilter');
const sortOption = document.getElementById('sortOption');
const productList = document.getElementById('productList');

function renderProducts(items) {
  productList.innerHTML = items.map(p => `
    <div class="product">
      <h3>${p.name}</h3>
      <p>Category: ${p.category}</p>
      <p>Price: $${p.price}</p>
      <p>Rating: ⭐${p.rating}</p>
    </div>
  `).join('');
}

function applyFilters() {
  let filtered = [...products];
  const category = categoryFilter.value;
  const sort = sortOption.value;

  if (category !== 'all') {
    filtered = filtered.filter(p => p.category === category);
  }

  if (sort === 'priceLowHigh') filtered.sort((a, b) => a.price - b.price);
  if (sort === 'priceHighLow') filtered.sort((a, b) => b.price - a.price);
  if (sort === 'ratingHighLow') filtered.sort((a, b) => b.rating - a.rating);

  renderProducts(filtered);
}

categoryFilter.addEventListener('change', applyFilters);
sortOption.addEventListener('change', applyFilters);
renderProducts(products);

// ======== CONTACT FORM (Demo Only) ========
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Thank you! Your message has been sent.');
  e.target.reset();
});
