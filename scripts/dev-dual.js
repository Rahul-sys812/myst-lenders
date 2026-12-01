const { spawn } = require("child_process");
const http = require("http");
const path = require("path");

const nextBin = path.join(__dirname, "..", "node_modules", "next", "dist", "bin", "next");

// 1. Spawn Next.js dev server on port 3000
const nextProcess = spawn(process.execPath, [nextBin, "dev", "-p", "3000"], {
  cwd: path.join(__dirname, ".."),
  stdio: "inherit",
  env: process.env,
});

nextProcess.on("exit", (code) => {
  console.log(`Next.js process exited with code ${code}`);
  process.exit(code || 0);
});

// 2. Reverse proxy on port 3099 forwarding to port 3000 with full socket error guards
const proxyServer = http.createServer((clientReq, clientRes) => {
  const options = {
    hostname: "127.0.0.1",
    port: 3000,
    path: clientReq.url,
    method: clientReq.method,
    headers: {
      ...clientReq.headers,
      host: "localhost:3000",
    },
  };

  const proxyReq = http.request(options, (proxyRes) => {
    proxyRes.on("error", () => {
      if (!clientRes.destroyed) clientRes.destroy();
    });
    if (!clientRes.headersSent) {
      clientRes.writeHead(proxyRes.statusCode || 500, proxyRes.headers);
    }
    proxyRes.pipe(clientRes, { end: true });
  });

  clientReq.on("error", () => {
    proxyReq.destroy();
  });
  clientRes.on("error", () => {
    proxyReq.destroy();
  });

  proxyReq.on("error", () => {
    if (!clientRes.headersSent) {
      clientRes.writeHead(302, { Location: "http://localhost:3000" + clientReq.url });
      clientRes.end();
    } else if (!clientRes.destroyed) {
      clientRes.destroy();
    }
  });

  clientReq.pipe(proxyReq, { end: true });
});

proxyServer.on("clientError", (_err, socket) => {
  if (socket && !socket.destroyed) {
    socket.destroy();
  }
});

// Support WebSockets (Next.js HMR) on port 3099 with ECONNRESET protection
proxyServer.on("upgrade", (req, socket, head) => {
  socket.on("error", () => {
    if (!socket.destroyed) socket.destroy();
  });

  const proxyReq = http.request({
    hostname: "127.0.0.1",
    port: 3000,
    path: req.url,
    method: req.method,
    headers: {
      ...req.headers,
      host: "localhost:3000",
    },
  });

  proxyReq.on("upgrade", (res, proxySocket, proxyHead) => {
    proxySocket.on("error", () => {
      if (!socket.destroyed) socket.destroy();
    });
    socket.on("error", () => {
      if (!proxySocket.destroyed) proxySocket.destroy();
    });
    socket.on("close", () => {
      if (!proxySocket.destroyed) proxySocket.destroy();
    });
    proxySocket.on("close", () => {
      if (!socket.destroyed) socket.destroy();
    });

    if (socket.writable) {
      socket.write(
        "HTTP/1.1 101 Switching Protocols\r\n" +
          Object.entries(res.headers)
            .map(([k, v]) => `${k}: ${v}`)
            .join("\r\n") +
          "\r\n\r\n"
      );
      if (proxyHead && proxyHead.length) socket.write(proxyHead);
      if (head && head.length) proxySocket.write(head);
      proxySocket.pipe(socket);
      socket.pipe(proxySocket);
    } else {
      proxySocket.destroy();
    }
  });

  proxyReq.on("error", () => {
    if (!socket.destroyed) socket.destroy();
  });

  proxyReq.end();
});

proxyServer.listen(3099, "0.0.0.0", () => {
  console.log("Port 3099 proxy listening and forwarding to port 3000");
});

function cleanup() {
  try {
    proxyServer.close();
  } catch {}
  try {
    nextProcess.kill();
  } catch {}
  process.exit(0);
}

process.on("SIGINT", cleanup);
process.on("SIGTERM", cleanup);
