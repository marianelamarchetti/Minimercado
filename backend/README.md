# Minimercado Backend

Instrucciones rápidas:
1. Copia `.env.example` a `.env` y completa los datos.
2. `npm install`.
3. `npm run dev` (si usas nodemon) o `npm start`.
4. Las imágenes subidas quedan en `/uploads` y se sirven en `/uploads/<filename>`.


Rutas principales:
- POST /api/auth/register { name, email, password, address }
- POST /api/auth/login { email, password }
- GET /api/products
- GET /api/products/:id
- POST /api/products (admin, multipart form-data image)
- PUT /api/products/:id (admin)
- DELETE /api/products/:id (admin)
- POST /api/orders (auth) { items: [{productId, quantity, price}], total }
- GET /api/orders (auth) - cliente ve sus pedidos; admin ve todos
- PUT /api/orders/:id/status (admin) { status }