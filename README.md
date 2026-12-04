# Stock Helper

Stock Helper is a simple inventory and billing management tool built for small hardware shops. It helps manage products, monitor stock levels, record sales, and track inventory.

1. Real-World Context

This project is based on observations and fieldwork conducted at a local hardware shop.

- Place:Suraj Hardware
- Person interviewed: Suraj, ShopOwner
- Date:03/12/26

During the visit, I observed that product prices and details were handwritten on product boxes. The shopkeeper referred to these notes when checking product information. This observation helped identify the need for a simple inventory management tool.

2. How to Run the Project

Requirements: Node.js, npm, and MongoDB Atlas.

Backend:-
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=8000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:-
npm start
```
Open another terminal:
Frontend:-
cd client
npm run dev
```

Open the local URL provided by Vite, usually `http://localhost:5173`.

3. Actual Output

The application currently provides:

- Dashboard with product, stock, and monthly sales summaries.
- Inventory management with add, edit, delete, search, and category filtering.
- Alerts for low-stock and out-of-stock products.
- Billing with automatic total calculation and stock reduction after a sale.
- Sales records with monthly filtering and revenue summaries.


4. What the Tool Gets Wrong / Limitations

- No GST or discount calculations.
- No supplier or purchase order management.
- No customer accounts.
- No user authentication or role-based access.
- New stock must be updated manually.
- Basic monthly sales reporting only.
- Designed for a single shop.

5. Demo Video

[Watch the 3-minute Stock Helper Demo](https://drive.google.com/file/d/1dWrG448C_xN6aK2bXckHARXHbThcfUoI/view?usp=sharing)

6. Fieldwork Photos

- [Photo 1](https://drive.google.com/file/d/1XIakQ0vDfXcY8Mv6nODzeatfCzYC8izn/view?usp=sharing)
- [Photo 2](https://drive.google.com/file/d/1voigsdkF_tsKKzBoNyVxHZTXvV7Rxx7p/view?usp=sharing)
- [Photo 3](https://drive.google.com/file/d/1szU-unqrTz1j87jhJ68uco8srN20Z8uy/view?usp=sharing)
- [Photo 4](https://drive.google.com/file/d/106GO9MR31GIN2bbxDR518XU-VSa8TWXr/view?usp=sharing)
- [Photo 5](https://drive.google.com/file/d/1x3hUgvD3eJiRwhrzv1JS52hAxsAoHNQJ/view?usp=sharing)

**GitHub Repository:** https://github.com/Jaysharma2002/Stock_Helper