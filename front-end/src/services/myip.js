import os from "os"
import fs from "fs"

function getLocalIP() {
  const nets = os.networkInterfaces()

  for (const name of Object.keys(nets)) {
    for (const net of nets[name]) {
      if (net.family === "IPv4" && !net.internal) {
        return net.address
      }
    }
  }
}

const ip = getLocalIP()
console.log("ENV:", process.env.REACT_APP_API_URL)
fs.writeFileSync(
  ".env.local",
  `VITE_API_URL=http://${ip}:3000`
)

console.log("IP detectado:", ip)