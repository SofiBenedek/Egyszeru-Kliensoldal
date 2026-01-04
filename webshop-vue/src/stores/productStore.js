import { defineStore } from "pinia";

// A feladatban megadott mock termékek (kép URL-ek javítva placeholderre)
const initialProducts = [
  {
    id: 1,
    name: "Vue.js Póló",
    price: 4500,
    image: "/images/vue-polo.jpg",
    stock: 5,
  },
  {
    id: 2,
    name: "Bootstrap Bögre",
    price: 2500,
    image: "/images/bootstrap-bogre.webp",
    stock: 2,
  },
  {
    id: 3,
    name: "Programozó Zokni",
    price: 1500,
    image: "/images/zokni.webp",
    stock: 10,
  },
  {
    id: 4,
    name: "React Matrica Csomag",
    price: 1200,
    image: "/images/matrica.jpg",
    stock: 20,
  },
  {
    id: 5,
    name: "TypeScript Sapka",
    price: 3500,
    image: "/images/sapka.jpg",
    stock: 8,
  },
  {
    id: 6,
    name: "Mechanikus Billentyűzet",
    price: 25000,
    image: "/images/billentyuzet.jpg",
    stock: 3,
  },
  {
    id: 7,
    name: "Laptop Állvány",
    price: 8000,
    image: "/images/allvany.webp",
    stock: 6,
  },
  {
    id: 8,
    name: "USB-C Hub",
    price: 12000,
    image: "/images/hub.jpg",
    stock: 4,
  },
  {
    id: 9,
    name: "Clean Code Könyv",
    price: 9000,
    image: "/images/cleancode.jpg",
    stock: 7,
  },
  {
    id: 10,
    name: "Egérpad XL",
    price: 4000,
    image: "/images/egerpad.jpg",
    stock: 15,
  },
];


export const useProductStore = defineStore("productStore", {
  state: () => ({
    products: structuredClone(initialProducts),
    cart: [], // { productId, quantity }
    lastToastMessage: "", // ToastHost ezt figyeli
  }),

  getters: {
    cartCount(state) {
      // összes darab a kosárban (badge)
      return state.cart.reduce((sum, item) => sum + item.quantity, 0);
    },

    cartItemsDetailed(state) {
      // kosár sorok összekapcsolva a termék adatokkal
      return state.cart
        .map((ci) => {
          const p = state.products.find((x) => x.id === ci.productId);
          if (!p) return null;
          return {
            productId: ci.productId,
            quantity: ci.quantity,
            name: p.name,
            price: p.price,
            image: p.image,
            subtotal: p.price * ci.quantity,
          };
        })
        .filter(Boolean);
    },

    cartTotal(state) {
      return state.cart.reduce((total, ci) => {
        const p = state.products.find((x) => x.id === ci.productId);
        return total + (p ? p.price * ci.quantity : 0);
      }, 0);
    },
  },

  actions: {
    _toast(msg) {
      this.lastToastMessage = msg;
    },

    addToCart(productId) {
      const p = this.products.find((x) => x.id === productId);
      if (!p) return;

      // Készlet sose mehet mínuszba
      if (p.stock <= 0) {
        this._toast("Nincs készleten.");
        return;
      }

      const existing = this.cart.find((x) => x.productId === productId);
      if (existing) existing.quantity += 1;
      else this.cart.push({ productId, quantity: 1 });

      p.stock -= 1;
      this._toast("A termék bekerült a kosárba!");
    },

    increaseQty(productId) {
      const p = this.products.find((x) => x.id === productId);
      const ci = this.cart.find((x) => x.productId === productId);
      if (!p || !ci) return;

      if (p.stock <= 0) {
        this._toast("Nincs több készleten ebből a termékből.");
        return;
      }

      ci.quantity += 1;
      p.stock -= 1;
    },

    decreaseQty(productId) {
      const p = this.products.find((x) => x.id === productId);
      const ci = this.cart.find((x) => x.productId === productId);
      if (!p || !ci) return;

      ci.quantity -= 1;
      p.stock += 1;

      if (ci.quantity <= 0) {
        this.cart = this.cart.filter((x) => x.productId !== productId);
      }
    },

    removeFromCart(productId) {
      const p = this.products.find((x) => x.id === productId);
      const ci = this.cart.find((x) => x.productId === productId);
      if (!ci) return;

      // visszaadjuk a teljes mennyiséget készletbe
      if (p) p.stock += ci.quantity;

      this.cart = this.cart.filter((x) => x.productId !== productId);
    },

    resetAll() {
      this.products = structuredClone(initialProducts);
      this.cart = [];
      this._toast("Kosár ürítve, készlet visszaállítva.");
    },
  },
});
