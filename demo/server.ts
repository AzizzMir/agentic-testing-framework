import http, { type IncomingMessage, type ServerResponse } from "node:http";

const host = "127.0.0.1";
const port = 4173;
const registeredEmails = new Set<string>();

interface RegistrationRequest {
  email?: unknown;
  password?: unknown;
}

function sendJson(response: ServerResponse, status: number, body: object): void {
  response.writeHead(status, { "Content-Type": "application/json" });
  response.end(JSON.stringify(body));
}

function validatePassword(password: string): string | undefined {
  if (password.length < 12) {
    return "Password must contain at least 12 characters";
  }

  const characterGroups = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((pattern) =>
    pattern.test(password),
  ).length;

  if (characterGroups < 3) {
    return "Password must contain at least three character groups";
  }
  return undefined;
}

async function readJson(request: IncomingMessage): Promise<RegistrationRequest> {
  let body = "";
  for await (const chunk of request) body += String(chunk);
  if (!body) return {};
  return JSON.parse(body) as RegistrationRequest;
}

const registrationPage = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Create account</title>
  <style>
    body { font-family: sans-serif; max-width: 32rem; margin: 3rem auto; padding: 0 1rem; }
    label { display: block; margin-top: 1rem; }
    input { box-sizing: border-box; display: block; width: 100%; margin-top: 0.25rem; padding: 0.65rem; }
    button { margin-top: 1rem; padding: 0.65rem 1rem; }
    [role="alert"] { margin-top: 1rem; }
  </style>
</head>
<body>
  <main>
    <h1>Create account</h1>
    <form id="registration">
      <label for="email">Email</label>
      <input id="email" name="email" type="email" autocomplete="email">
      <span id="email-error"></span>
      <label for="password">Password</label>
      <input id="password" name="password" type="password" autocomplete="new-password">
      <span id="password-error"></span>
      <button type="submit">Create account</button>
    </form>
    <div role="alert" id="result"></div>
  </main>
  <script>
    document.querySelector("#registration").addEventListener("submit", async (event) => {
      event.preventDefault();
      document.querySelector("#email-error").textContent = "";
      document.querySelector("#password-error").textContent = "";
      document.querySelector("#result").textContent = "";

      const email = document.querySelector("#email").value.trim();
      const password = document.querySelector("#password").value;

      if (!email) document.querySelector("#email-error").textContent = "Email is required";
      if (!password) document.querySelector("#password-error").textContent = "Password is required";
      if (!email || !password) return;

      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const body = await response.json();
      document.querySelector("#result").textContent = body.success
        ? "Account created. Verification pending."
        : body.error;
      if (!body.success && body.error?.startsWith("Password")) {
        document.querySelector("#password-error").textContent = body.error;
      }
    });
  </script>
</body>
</html>`;

const server = http.createServer(async (request, response) => {
  const method = request.method ?? "GET";
  const url = new URL(request.url ?? "/", `http://${host}:${port}`);

  if (method === "GET" && (url.pathname === "/" || url.pathname === "/register")) {
    response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    response.end(registrationPage);
    return;
  }

  if (method === "POST" && url.pathname === "/api/register") {
    try {
      const body = await readJson(request);
      const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
      const password = typeof body.password === "string" ? body.password : "";

      if (!email || !password) {
        sendJson(response, 400, {
          success: false,
          error: "Email and password are required",
        });
        return;
      }

      const passwordError = validatePassword(password);
      if (passwordError) {
        sendJson(response, 400, { success: false, error: passwordError });
        return;
      }

      if (registeredEmails.has(email)) {
        sendJson(response, 409, {
          success: false,
          error: "Email is already registered",
        });
        return;
      }

      registeredEmails.add(email);
      sendJson(response, 201, {
        success: true,
        status: "pending_verification",
      });
    } catch {
      sendJson(response, 400, { success: false, error: "Invalid JSON payload" });
    }
    return;
  }

  sendJson(response, 404, { success: false, error: "Not found" });
});

server.listen(port, host);
