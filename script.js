const menuItems = [
  {
    name: 'Classic Smash Burger',
    description: 'Two juicy beef patties, cheddar, pickles and house sauce on a toasted bun.',
    price: '৳320',
    category: 'burger',
    image: 'images/burger-classic.jpg',
    tag: 'Best Seller'
  },
  {
    name: 'Double Chicken Deluxe',
    description: 'Crispy chicken fillets, lettuce, tomato and smoky mayo for a bold bite.',
    price: '৳360',
    category: 'burger',
    image: 'images/burger-chicken.jpg',
    tag: 'Hot Pick'
  },
  {
    name: 'Veggie Glow Burger',
    description: 'Grilled veggie patty, melted cheese and fresh greens with special sauce.',
    price: '৳280',
    category: 'burger',
    image: 'images/burger-veggie.jpg',
    tag: 'Plant-based'
  },
  {
    name: 'Double Stack Burger',
    description: 'A stacked burger packed with beef, cheese, onions and our signature glaze.',
    price: '৳390',
    category: 'burger',
    image: 'images/burger-double.jpg',
    tag: 'Crowd Favorite'
  },
  {
    name: 'Pepperoni Pizza',
    description: 'Classic pepperoni with mozzarella and a crisp, golden crust.',
    price: '৳450',
    category: 'pizza',
    image: 'images/pizza-pepperoni.jpg',
    tag: 'Cheesy'
  },
  {
    name: 'Margherita Pizza',
    description: 'Fresh tomato, basil and mozzarella baked to a perfect golden finish.',
    price: '৳380',
    category: 'pizza',
    image: 'images/pizza-margherita.jpg',
    tag: 'Fresh'
  },
  {
    name: 'Cheese Burst Pizza',
    description: 'Extra cheesy slices with a gooey center and crunchy edge.',
    price: '৳420',
    category: 'pizza',
    image: 'images/pizza-cheese.jpg',
    tag: 'Loaded'
  },
  {
    name: 'BBQ Chicken Pizza',
    description: 'Smoky chicken, onions and barbecue sauce with melted cheese.',
    price: '৳480',
    category: 'pizza',
    image: 'images/pizza-bbq.jpg',
    tag: 'Smoky'
  },
  {
    name: 'Crispy Fries',
    description: 'Golden fries with sea salt and a side of tangy dipping sauce.',
    price: '৳120',
    category: 'sides',
    image: 'images/fries.jpg',
    tag: 'Crunchy'
  },
  {
    name: 'Cheesy Bites',
    description: 'Hot cheese bites with a crispy crust and a rich, melty center.',
    price: '৳150',
    category: 'sides',
    image: 'images/cheesebites.jpg',
    tag: 'Snack Time'
  },
  {
    name: 'Chicken Nuggets',
    description: 'Tender nuggets served with ketchup and your favorite dip.',
    price: '৳170',
    category: 'sides',
    image: 'images/nuggets.jpg',
    tag: 'Kid Favorite'
  },
  {
    name: 'Buffalo Wings',
    description: 'Spicy wings tossed in house sauce and served hot.',
    price: '৳190',
    category: 'sides',
    image: 'images/wings.jpg',
    tag: 'Spicy'
  },
  {
    name: 'Classic Cola',
    description: 'Chilled cola served ice cold with every combo meal.',
    price: '৳70',
    category: 'drinks',
    image: 'images/cola.jpg',
    tag: 'Cold'
  },
  {
    name: 'Iced Tea',
    description: 'Refreshing iced tea with a citrus twist and a cool finish.',
    price: '৳90',
    category: 'drinks',
    image: 'images/icedtea.jpg',
    tag: 'Fresh'
  },
  {
    name: 'Signature Shake',
    description: 'Creamy vanilla shake blended thick and served frosty.',
    price: '৳160',
    category: 'drinks',
    image: 'images/shake.jpg',
    tag: 'Creamy'
  },
  {
    name: 'Berry Smoothie',
    description: 'A fruity smoothie with a smooth, sweet finish for a lighter sip.',
    price: '৳180',
    category: 'drinks',
    image: 'images/smoothie.jpg',
    tag: 'Refreshing'
  }
];

function renderMenu(filter = 'all') {
  const menuGrid = document.getElementById('menuGrid');
  if (!menuGrid) return;

  const filteredItems = filter === 'all'
    ? menuItems
    : menuItems.filter(item => item.category === filter);

  menuGrid.innerHTML = filteredItems.map((item) => `
    <article class="menu-card">
      <div class="food-art">
        <img src="${item.image}" alt="${item.name}" loading="lazy" />
      </div>
      <div class="menu-body">
        <span class="menu-tag">${item.tag}</span>
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <div class="menu-footer">
          <span class="price">${item.price}</span>
          <button class="add-btn" type="button" aria-label="Add ${item.name}">+</button>
        </div>
      </div>
    </article>
  `).join('');
}

function populateOrderOptions() {
  const itemSelect = document.getElementById('item');
  if (!itemSelect) return;

  itemSelect.innerHTML = '<option value="" disabled selected>Choose an item…</option>' + menuItems
    .map((item) => `<option value="${item.name}">${item.name}</option>`)
    .join('');
}

function initMenu() {
  renderMenu();
  populateOrderOptions();

  document.querySelectorAll('.menu-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.menu-tab').forEach((btn) => btn.classList.remove('active'));
      tab.classList.add('active');
      renderMenu(tab.dataset.filter || 'all');
    });
  });
}

document.addEventListener('DOMContentLoaded', initMenu);
