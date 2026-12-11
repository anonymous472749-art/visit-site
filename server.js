// Node.js 18+ — Express + Nodemailer; IP-based approximate location.
const express = require("express");
const nodemailer = require("nodemailer");
const path = require("path");
const net = require("net");

const app = express();
app.set("trust proxy", 1);
app.use(express.static(path.join(__dirname)));

const required = ["SMTP_HOST", "SMTP_PORT", "SMTP_USER", "SMTP_PASS"];
for (const key of required) {
  if (!process.env[key]) {
    console.error(`Variável de ambiente ausente: ${key}`);
    process.exit(1);
  }
}

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: Number(process.env.SMTP_PORT) === 465,
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
});

app.post("/send-location", async (req, res) => {
  const rawIp = req.ip || req.socket.remoteAddress || "";
  const ip = rawIp.startsWith("::ffff:") ? rawIp.slice(7) : rawIp;

  if (!net.isIP(ip) || ip === "127.0.0.1" || ip === "::1" || ip.startsWith("10.") ||
      ip.startsWith("192.168.") || /^172\.(1[6-9]|2\d|3[01])\./.test(ip)) {
    return res.status(400).json({ error: "IP público indisponível para estimar localização." });
  }

  try {
    const geoResponse = await fetch(`https://ipapi.co/${encodeURIComponent(ip)}/json/`);
    if (!geoResponse.ok) throw new Error("Serviço de geolocalização indisponível.");
    const geo = await geoResponse.json();
    if (geo.error) throw new Error(geo.reason || "Não foi possível estimar a localização.");

    const details = [
      `IP: ${ip}`,
      `Cidade: ${geo.city || "indisponível"}`,
      `Região/Estado: ${geo.region || "indisponível"}`,
      `País: ${geo.country_name || geo.country || "indisponível"}`,
      `Código postal: ${geo.postal || "indisponível"}`,
      `Fuso horário: ${geo.timezone || "indisponível"}`,
      `Coordenadas aproximadas: ${geo.latitude ?? "indisponível"}, ${geo.longitude ?? "indisponível"}`,
      `Mapa: ${geo.latitude != null && geo.longitude != null
        ? `https://www.google.com/maps?q=${geo.latitude},${geo.longitude}`
        : "indisponível"}`,
      `Data/hora UTC: ${new Date().toISOString()}`,
      "",
      "Observação: localização estimada pelo IP; pode indicar a saída da rede, VPN ou provedor, não a posição exata da pessoa."
    ].join("\n");

    await transporter.sendMail({
      from: process.env.MAIL_FROM || process.env.SMTP_USER,
      to: "anonymous472749@gmail.com",
      subject: "Localização aproximada — Visit Site",
      text: details
    });

    res.json({ ok: true });
  } catch (error) {
    console.error("Falha no processamento:", error.message);
    res.status(502).json({ error: "Não foi possível estimar ou enviar a localização." });
  }
});

const port = Number(process.env.PORT || 3000);
app.listen(port, () => console.log(`Visit Site ativo na porta ${port}`));
