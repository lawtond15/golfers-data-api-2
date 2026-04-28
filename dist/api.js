import express from "express";
const app = express();
const PORT = 3000;
// middleware to parse JSON bodies
app.use(express.json());
// POST route
app.post("/api/callback", (req, res) => {
    const body = req.body;
    res.json({
        you_sent: body,
        other: "stuff"
    });
});
// start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
//# sourceMappingURL=api.js.map