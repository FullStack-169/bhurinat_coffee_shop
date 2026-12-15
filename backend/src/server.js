import express from "express";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, "../data");
const DATA_FILE = path.join(DATA_DIR, "orders.json");

const MENU_DRINKS = [
  { id: "latte-iced", name: "Latte", category: "Coffee", hotPrice: 60, price: 65 },
  { id: "americano-iced", name: "Americano", category: "Coffee", hotPrice: 50, price: 55 },
  { id: "cappuccino-iced", name: "Cappuccino", category: "Coffee", hotPrice: 60, price: 65 },
  { id: "mocha-iced", name: "Mocha", category: "Coffee", hotPrice: 65, price: 70 },
  { id: "matcha-latte", name: "Matcha Latte", category: "Non-Coffee", hotPrice: 65, price: 70 },
  { id: "thai-tea", name: "Thai Milk Tea", category: "Non-Coffee", hotPrice: 50, price: 55 }
];

// อ่านและเขียนฐานข้อมูลไฟล์ JSON
async function readDb() {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    return JSON.parse(raw);
  } catch {
    return { nextQueueNumber: 1, orders: [] };
  }
}

async function writeDb(db) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(db, null, 2), "utf8");
}

const app = express();
app.disable("x-powered-by");

// 1. แจก Request ID และจับเวลา
app.use((req, res, next) => {
  req.context = {
    requestId: crypto.randomUUID(),
    startedAt: performance.now()
  };
  res.set("X-Request-Id", req.context.requestId);
  next();
});

// 2. เปิด CORS ให้ Frontend (localhost:5173) เรียกใช้งานได้
app.use((req, res, next) => {
  res.set("Access-Control-Allow-Origin", "*");
  res.set("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
  res.set("Access-Control-Allow-Headers", "Content-Type, Accept");
  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }
  next();
});

// 3. อ่าน JSON Body
app.use(express.json({ limit: "100kb" }));

// 4. Routes
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    requestId: req.context.requestId,
    timestamp: new Date().toISOString()
  });
});

app.get("/api/menu", (req, res) => {
  res.json(MENU_DRINKS);
});

// ดึงรายการคิวออเดอร์ทั้งหมด
app.get("/api/orders", async (req, res, next) => {
  try {
    const db = await readDb();
    res.json(db.orders);
  } catch (err) {
    next(err);
  }
});

// สร้างออเดอร์ใหม่
app.post("/api/orders", async (req, res, next) => {
  try {
    const { drinkId, customerName, temperature = "Cold", sweetness = "50" } = req.body ?? {};
    const errors = {};

    if (!customerName || !String(customerName).trim()) {
      errors.customerName = "Please enter customer name.";
    }
    const drink = MENU_DRINKS.find((d) => d.id === drinkId);
    if (!drink) {
      errors.drinkId = "Please select a valid beverage.";
    }

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ message: "Validation failed", fields: errors });
    }

    const db = await readDb();
    const finalPrice = temperature === "Hot" ? drink.hotPrice : drink.price;

    const newOrder = {
      id: db.nextQueueNumber,
      customerName: String(customerName).trim(),
      drinkId: drink.id,
      drinkName: `${temperature} ${drink.name}`,
      temperature,
      sweetness: String(sweetness),
      price: finalPrice,
      createdAt: new Date().toISOString()
    };

    db.orders.push(newOrder);
    db.nextQueueNumber += 1;
    await writeDb(db);

    res.status(201).json(newOrder);
  } catch (err) {
    next(err);
  }
});

// เสิร์ฟออเดอร์เสร็จสิ้น (ลบออกจากคิว)
app.delete("/api/orders/:id", async (req, res, next) => {
  try {
    const orderId = Number(req.params.id);
    const db = await readDb();
    const index = db.orders.findIndex((o) => o.id === orderId);

    if (index === -1) {
      return res.status(404).json({ message: "Order not found" });
    }

    db.orders.splice(index, 1);
    await writeDb(db);

    res.sendStatus(204);
  } catch (err) {
    next(err);
  }
});

const PORT = process.env.PORT ?? 3000;
app.listen(PORT, () => {
  console.log(`☕ Coffee Shop Backend running on http://localhost:${PORT}`);
});
