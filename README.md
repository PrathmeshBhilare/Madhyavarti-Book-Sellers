# Madhyavarti Book Sellers — Heritage Modern Edition

**Madhyavarti Book Sellers**  
Near Dahiwadi Chowk, Pusegaon Road, Vaduj, Satara – 415506, Maharashtra, India  
Phone: `7397-860548` · Instagram: `@madhyavarti_book_sellers_vaduj`

---

## Architecture & Redesign Summary

- **Creative Direction**: **Heritage Modern** — Traditional Independent Bookstore × Contemporary Editorial Design × Modern E-Commerce.
- **Colour System**:
  - Primary: Deep Forest Green (`#263C32`)
  - Background: Warm Parchment (`#F3EFE5`)
  - Surface: Soft Ivory (`#FFFDF8`)
  - Accent: Muted Burgundy (`#75433F`)
  - Highlight: Antique Brass (`#B39465`)
  - Main Text: Soft Charcoal (`#292923`) · Secondary Text: Warm Grey (`#77716C`) · Borders: Stone (`#E6E0D4`)
- **Typography**: `Cormorant Garamond` (editorial headlines), `DM Sans` (navigation, UI, product metadata, admin), `Noto Sans Devanagari` (Marathi & Hindi).
- **Desktop & Mobile Experiences**:
  - **Desktop (`lg+`)**: 3-layer header (announcement bar, brand/search/wishlist/account/cart, category navigation with Competitive Exams dropdown), asymmetric editorial hero, restrained benefits strip, asymmetric editorial category composition, Competitive Exams filterable showcase, School & College section, dedicated Stationery cards, graded Second-hand Books showcase, Marathi Literature & New Arrivals split, Wholesale enquiry section, Vaduj physical bookstore introduction, and Forest Green footer.
  - **Mobile (`< lg`)**: Compact header with persistent cart badge, dedicated search row, horizontal scrollable category pills, purpose-built mobile hero, horizontal category rail, 2-column book grid, and fixed bottom navigation (`Home`, `Categories`, `Wishlist`, `Account`).
- **Preserved Stack**: React 19, Vite 8, TypeScript, Tailwind CSS v4, React Router v7, TanStack Query, React Hook Form, Zod, Firebase Auth & Firestore (`firestore.rules`, `firestore.indexes.json`, `firebase.json`), WishlistContext, CartContext.

---

## Local Commands

```bash
cp .env.example .env.local
npm install
npm run dev
npm run build
npm run lint
```
