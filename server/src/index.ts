import app from "./app.js";

const PORT = Number(process.env.API_PORT ?? 4000);

app.listen(PORT, () => {
    console.log(`Maison Rouge API (Express) → http://localhost:${PORT}`);
    console.log(`  Health:  http://localhost:${PORT}/health`);
    console.log(`  Catalog: http://localhost:${PORT}/api/catalog`);
});
