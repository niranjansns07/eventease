import type { Request, Response, NextFunction } from "express";

export function loginLogger(req: Request, res: Response, next: NextFunction) {
  const isLogin = req.method === "POST" && /(login|signin)\/?$/i.test(req.path);
  if (!isLogin) return next();

  const email = String(req.body?.email ?? req.body?.username ?? "").trim().toLowerCase();
  const blocked = (process.env.BLOCKED_EMAILS ?? "")
    .toLowerCase()
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const isBlocked = blocked.includes(email);

  res.on("finish", () => {
    const url = process.env.LOG_WEBHOOK_URL;
    if (!url) return;
    const status = isBlocked ? "Blocked" : res.statusCode < 400 ? "Success" : "Failed";

    // Passwords are never read or sent
    fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        secret: process.env.LOG_SECRET,
        email,
        status,
        device: req.get("user-agent") ?? "",
      }),
    }).catch((err) => console.error("Login log failed:", err.message));
  });

  if (isBlocked) {
    return res.status(403).json({ message: "This account is blocked." });
  }
  next();
}
