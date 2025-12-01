// script.js - cart, UI and Mercado Pago preference creation
const PRODUCTS = [
  {id: 'oktober', title: 'Cesta Oktober', price: 17900, img: 'cesta_oktober.jpg', desc: 'Cerveja artesanal, pretzel, embutidos, queijo, chocolate, taça.'},
  {id: 'colonial', title: 'Cesta Colonial', price: 18900, img: 'cesta_colonial.jpg', desc: 'Cuca, geleia, pão rústico, frutas, suco, manteiga, queijo.'},
  {id: 'cucas', title: 'Cesta Vale das Cucas', price: 15900, img: 'cesta_vale_cucas.jpg', desc: 'Cuca grande, café, geleia, sachês de chá.'},
  {id: 'love', title: 'Cesta Boutique Love', price: 26900, img: 'cesta_love.jpg', desc: 'Vinho importado, chocolates, tábua de frios, vela.'},
  {id: 'sunrise', title: 'Cesta Boutique Sunrise', price: 19900, img: 'cesta_sunrise.jpg', desc: 'Pães artesanais, bolo, cappuccino, mel.'},
  {id: 'supreme', title: 'Cesta Boutique Supreme', price: 34900, img: 'cesta_supreme.jpg', desc: 'Espumante, caixa gourmet, brie, geleia.'},
  {id: 'natal', title: 'Cesta Natal Premium', price: 28900, img: 'cesta_natal.jpg', desc: 'Espumante moscatel, panettone, mix natalino.'},
  {id: 'kit', title: 'Kit Fim de Ano', price: 19900, img: 'kit_fim_ano.jpg', desc: 'Espumante baby, chocolates, mix de nuts, vela.'}
];

const cart = {};
function formatBRL(cents){ return (cents/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'}); }

function renderCatalog(){
  const catalog = document.querySelector('#catalog');
  PRODUCTS.forEach(p=>{
    const card = document.createElement('div');
    card.className = 'card fade-in';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.title}" />
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      <div class="preco">${formatBRL(p.price)}</div>
      <div class="actions">
        <button class="btn btn-outline" onclick="addToCart('${p.id}')">Adicionar</button>
        <button class="btn btn-gold" onclick="buyNow('${p.id}')">Comprar</button>
      </div>
    `;
    catalog.appendChild(card);
  });
}

function addToCart(id){
  cart[id] = (cart[id]||0)+1;
  updateCartCount();
  alert('Produto adicionado ao carrinho');
}

function updateCartCount(){
  const count = Object.values(cart).reduce((s,n)=>s+n,0);
  document.getElementById('cart-count').innerText = count;
}

function openCheckout(){
  const section = document.getElementById('checkout');
  section.classList.remove('hidden');
  renderCartItems();
}

function renderCartItems(){
  const el = document.getElementById('cart-items');
  el.innerHTML='';
  let total=0;
  for(const id in cart){
    const prod = PRODUCTS.find(p=>p.id===id);
    const qty = cart[id];
    total += prod.price*qty;
    const row = document.createElement('div');
    row.innerHTML = `<b>${prod.title}</b> x ${qty} — ${formatBRL(prod.price*qty)}`;
    el.appendChild(row);
  }
  document.getElementById('cart-total').innerText = formatBRL(total);
}

document.getElementById('cartBtn').addEventListener('click', openCheckout);
document.getElementById('payBtn').addEventListener('click', createPreference);

// BUY NOW creates cart and opens preference
function buyNow(id){
  cart[id]=1;
  openCheckout();
}

// createPreference calls backend /create_preference to get MercadoPago preference id
async function createPreference(){
  const items = [];
  for(const id in cart){
    const p = PRODUCTS.find(x=>x.id===id);
    items.push({title:p.title,quantity:cart[id],unit_price:p.price/100});
  }
  const body = {
    items,
    payer: {
      name: document.getElementById('buyer-name').value || 'Cliente',
      address: document.getElementById('buyer-address').value || '',
      note: document.getElementById('buyer-note').value || ''
    },
    delivery_date: document.getElementById('delivery-date').value || ''
  };
  try{
    const res = await fetch('/create_preference', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify(body)
    });
    const data = await res.json();
    if(data.preference_id){
      // Initialize MercadoPago and open checkout
      const mp = new window.MercadoPago('PUBLIC_KEY_HERE', {locale: 'pt-BR'});
      mp.checkout({ preference: { id: data.preference_id } }).open();
    } else {
      document.getElementById('payment-result').innerText = 'Erro ao criar preferência.';
    }
  }catch(e){
    document.getElementById('payment-result').innerText = 'Erro de conexão. Tente novamente.';
  }
}

// initialize
renderCatalog();
