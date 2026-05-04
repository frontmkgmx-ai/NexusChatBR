import express from "express";
import { createServer as createViteServer } from "vite";
import { createProxyMiddleware } from "http-proxy-middleware";
import path from "path";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Hardcode the target to the correct port for the Nexus API.
  const targetUrl = "https://nodejs.ironvalecraft.shop";
  const callsTargetUrl = "http://54.233.121.231:4000";

  const callsProxy = createProxyMiddleware({
    target: callsTargetUrl,
    changeOrigin: true,
    ws: true,
  });

  app.use("/nexus-calls", callsProxy);
  
  // Use a simple proxy for the Bucket API mounting at /nexus-api
  app.use("/nexus-api", createProxyMiddleware({
    target: targetUrl,
    changeOrigin: true,
    pathRewrite: {
      "^/": "/api/", 
    },
  }));

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  const server = app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Proxying /nexus-api to ${targetUrl}`);
    console.log(`Proxying /nexus-calls to ${callsTargetUrl}`);
  });

  server.on('upgrade', callsProxy.upgrade);
}

startServer();
