import express from "express";

const app = express();
app.disable("x-powered-by");

// 1. มิดเดิลแวร์แจก Request ID และจับเวลา (วางไว้บนสุดเพื่อให้คลุมทุก Request)
function requestContext(req, res, next) {
  req.context = {
    requestId: crypto.randomUUID(),
    startedAt: performance.now()
  };
  res.set("X-Request-Id", req.context.requestId);
  next();
}

app.use(requestContext);

// 2. มิดเดิลแวร์อ่าน JSON Body
app.use(express.json({ limit: "100kb" }));

// 3. เส้นทาง Route ต่างๆ
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    requestId: req.context.requestId, // ลองหยิบมาโชว์ดูได้
    timestamp: new Date().toISOString()
  });
});

app.listen(process.env.PORT ?? 3000);
