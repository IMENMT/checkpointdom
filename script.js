// Sélectionner les éléments
const plusBtns = document.querySelectorAll(".fa-plus-circle");
const minusBtns = document.querySelectorAll(".fa-minus-circle");
const deleteBtns = document.querySelectorAll(".fa-trash-alt");
const heartBtns = document.querySelectorAll(".fa-heart");
const total = document.querySelector(".total");

function parsePrice(text) {
  return Number(text.replace(/[^0-9.-]/g, ""));
}

function getQuantityElement(btn) {
  const card = btn.closest(".card");
  return card ? card.querySelector(".quantity") : null;
}

// Fonction pour calculer le total
function updateTotal() {
  let sum = 0;

  const cards = document.querySelectorAll(".card");

  cards.forEach((card) => {
    const priceText = card.querySelector(".unit-price")?.textContent || "0";
    const quantityText = card.querySelector(".quantity")?.textContent || "0";
    const price = parsePrice(priceText);
    const quantity = Number(quantityText);

    sum += price * quantity;
  });

  total.textContent = `${sum} $`;
}

// Boutons +
plusBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const quantity = getQuantityElement(btn);
    if (quantity) {
      quantity.textContent = String(Number(quantity.textContent) + 1);
      updateTotal();
    }
  });
});

// Boutons -
minusBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const quantity = getQuantityElement(btn);

    if (quantity && Number(quantity.textContent) > 0) {
      quantity.textContent = String(Number(quantity.textContent) - 1);
      updateTotal();
    }
  });
});

// Boutons supprimer
deleteBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const itemToRemove = btn.closest(".product-item") || btn.closest(".card");
    itemToRemove?.remove();
    updateTotal();
  });
});

// Boutons cœur
heartBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("liked");
    btn.style.color = btn.classList.contains("liked") ? "red" : "black";
  });
});

// Calcul initial
updateTotal();