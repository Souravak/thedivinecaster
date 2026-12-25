# Store product images

The Store does not use Firebase Storage. Photos are served from GitHub Pages.

## Adding a product

1. Put a compressed `.webp`, `.jpg` or `.png` photo in `public/products/`, for example `helmet.webp`.
2. Run `npm run deploy`.
3. Sign in at `/admin` and use **Add a product**. Enter the same file name, `helmet.webp`.

A product with no matching photo or no purchase link is left out of the Store. The Admin page lists those products and the file name each one needs.

Older photos are in `src/assets/products/` as `.webp` files. They are matched by name without the ending, so `rog-strix-g15.jpg` in Firestore uses `rog-strix-g15.webp`.

Do not put GitHub access tokens in frontend code.
