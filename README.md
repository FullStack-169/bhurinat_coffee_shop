# I don't drink coffee.

---

# 🎩☕ Mr. X-presso Coffee

A full-stack coffee shop ordering and queue management web application built with **React (Vite)** and **Node.js + Express v5**, styled with a clean **GNOME Adwaita** aesthetic (Light & Dark themes) and a *Resident Evil* "Mr. X" theme.

---

## ✨ Features

- **Interactive Beverage Menu:** Browse 6 signature beverages with images, descriptions, and Hot/Cold pricing.
- **Custom Order Form:** Select beverage, temperature (`Hot` / `Cold`), sweetness level (`0%`, `50%`, `100%`), and customer name with client-side & server-side validation.
- **Live Order Queue & Search:** View active orders, filter by customer name or drink, calculate total queue revenue in real time, and mark orders as served (`Serve ✓`).
- **Persistent JSON Storage:** Orders and auto-incrementing queue numbers are stored safely in `backend/data/orders.json`.
- **Light & Dark Mode:** Toggle between GNOME Adwaita Light and Dark themes seamlessly.
- **Store Hours Status:** Automatically displays whether the shop is currently **Open** or **Closed** based on operating hours (`Mon–Fri, 07:30–16:30`).

---

## 🗂️ Project Structure

```text
├── backend/
│   ├── data/
│   │   └── orders.json        # Persistent JSON database for order queue
│   ├── src/
│   │   └── server.js          # Express v5 REST API server
│   └── package.json
└── frontend/
    ├── public/
    │   ├── images/            # Beverage photos
    │   └── mr-x.png           # Mr. X logo, favicon, and background asset
    ├── src/
    │   ├── api/
    │   │   └── orderApi.js    # Fetch API wrapper
    │   ├── components/
    │   │   ├── DrinkCard.jsx
    │   │   ├── DrinkList.jsx
    │   │   └── OrderForm.jsx
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── index.html
    └── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18 or higher recommended)

### 1. Start the Backend Server
```bash
cd backend
npm install
npm run dev
```
The API server will start on `http://localhost:3000`.

### 2. Start the Frontend Application
Open a new terminal window:
```bash
cd frontend
npm install
npm run dev
```
The web application will be available at `http://localhost:5173`.

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/health` | Check server health status |
| `GET` | `/api/menu` | Retrieve the list of available beverages |
| `GET` | `/api/orders` | Retrieve all active orders in the queue |
| `POST` | `/api/orders` | Create a new beverage order |
| `DELETE` | `/api/orders/:id` | Complete/serve an order and remove it from the queue |
