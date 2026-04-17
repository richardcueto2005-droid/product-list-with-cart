import { cart, totalItemsEl, cartContent } from "./index.astro.0.mts";

export function renderCart() {
const keys = Object.keys(cart);

const total = keys.reduce((s, k) => s + cart[k].quantity, 0);
totalItemsEl.textContent = total.toString();

if (!total) {
cartContent.innerHTML = `
            <div class="empty-cart">
              <p>Your added items will appear here</p>
            </div>`;
return;
}

cartContent.innerHTML = keys.map(k => `
          <div class="cart-item">
            <span>${k} (${cart[k].quantity})</span>
            <button type="button" data-name="${k}" class="remove">x</button>
          </div>
        `).join('');

document.querySelectorAll('.remove').forEach(btn => {
btn.addEventListener('click', (e) => {
const name = (e.currentTarget as HTMLElement).dataset.name!;
delete cart[name];
renderCart();

const card = document.querySelector(`.product-card[data-name="\${name}"]\`) as HTMLElement;
            if (card) {
              const addBtn = card.querySelector('.add-to-cart-btn')!;
              const controls = card.querySelector('.quantity-controls')!;
              const img = card.querySelector('.product-image')!;

              addBtn.classList.remove('hidden');
              controls.classList.remove('active');
              img.classList.remove('active');
            }
          });
        });
      }

      renderCart();
    `);
});
});
}
