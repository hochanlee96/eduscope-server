// node_server/server.js
const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" })); // base64 이미지 때문에 body limit 크게

// 프론트에서 프레임 받는 엔드포인트
app.post("/api/frame", async (req, res) => {
  try {
    const { image } = req.body;
    if (!image) {
      return res.status(400).json({ error: "no image" });
    }

    // Flask 서버로 포워딩
    const pyRes = await axios.post("http://localhost:5000/infer", { image });
    return res.json(pyRes.data);
  } catch (err) {
    console.error("Error in /api/frame:", err.message);
    return res.status(500).json({ error: "inference failed" });
  }
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Node server listening on http://localhost:${PORT}`);
});
