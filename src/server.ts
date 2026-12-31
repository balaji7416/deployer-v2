import app from "./api/app.js";

const PORT = Number(process.env.PORT ?? 3000);

const server = app.listen(PORT, () => {
  console.log(`Deployer API is listening on port ${PORT}`);
});

const shutdown = () => {
  console.log("Shutting down Deployer API...");
  server.close(() => {
    process.exit(0);
  });
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
