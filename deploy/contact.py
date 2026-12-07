"""Contact form API for mqstudio.co: POST /api/contact (JSON) -> reCAPTCHA check -> email through Microsoft 365.

Python standard library only. Runs as mqstudio-contact.service behind nginx; settings: /etc/mqstudio/contact.env.
`contact.py --test` sends one test email and exits.
"""
import json
import os
import re
import smtplib
import sys
import urllib.parse
import urllib.request
from email.headerregistry import Address
from email.message import EmailMessage
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

PORT = 5011
MAX_BODY = 64 * 1024
LIMITS = {"name": 200, "email": 254, "company": 200, "phone": 50, "services": 1000, "language": 10, "message": 10000}
REQUIRED = ("name", "email", "services", "message")
EMAIL = re.compile(r"[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}")


def post_form(url, fields):
    data = urllib.parse.urlencode(fields).encode()
    with urllib.request.urlopen(url, data, timeout=10) as res:
        return json.load(res)


def captcha_ok(token):
    if not isinstance(token, str) or not token:
        return False
    secret = os.environ["RECAPTCHA_SECRET"]
    if not secret:
        raise RuntimeError("RECAPTCHA_SECRET is empty")
    result = post_form(
        "https://www.google.com/recaptcha/api/siteverify", {"secret": secret, "response": token}
    )
    return result.get("success") is True


def clean(data):
    """Validated fields, or None when the submission is not acceptable."""
    out = {}
    for key, limit in LIMITS.items():
        value = data.get(key, "")
        if not isinstance(value, str) or len(value) > limit:
            return None
        # Everything but the message is one line; this also rules out email header injection.
        out[key] = value.strip() if key == "message" else " ".join(value.split())
    if not all(out[k] for k in REQUIRED) or not EMAIL.fullmatch(out["email"]):
        return None
    return out


def build_message(d):
    msg = EmailMessage()
    sender = os.environ["MAIL_FROM"]
    msg["From"] = Address("MQ Studio website", addr_spec=sender)
    msg["To"] = os.environ["MAIL_TO"]
    msg["Reply-To"] = d["email"]
    msg["Subject"] = f"MQ Studio - novi upit: {d['name']}"
    labels = ("name", "email", "phone", "company", "services", "language")
    lines = [f"{k.capitalize()}: {d[k] or '-'}" for k in labels]
    msg.set_content("\n".join(lines) + "\n\n" + d["message"] + "\n", cte="quoted-printable")
    return msg


def send(msg):
    env = os.environ
    token = post_form(
        f"https://login.microsoftonline.com/{env['MS_TENANT_ID']}/oauth2/v2.0/token",
        {
            "grant_type": "client_credentials",
            "client_id": env["MS_CLIENT_ID"],
            "client_secret": env["MS_CLIENT_SECRET"],
            "scope": "https://outlook.office365.com/.default",
        },
    )["access_token"]
    auth = f"user={env['MAIL_FROM']}\x01auth=Bearer {token}\x01\x01"
    with smtplib.SMTP("smtp.office365.com", 587, timeout=20) as smtp:
        smtp.starttls()
        smtp.ehlo()
        # A challenge means the login failed; an empty answer makes the server return the error.
        smtp.auth("XOAUTH2", lambda challenge=None: auth if challenge is None else "")
        smtp.send_message(msg)


class Handler(BaseHTTPRequestHandler):
    timeout = 15

    def reply(self, status):
        body = json.dumps({"ok": status == 200}).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_POST(self):
        if self.path != "/api/contact":
            return self.reply(404)
        # JSON only: a form on another website cannot send this without a CORS preflight.
        if self.headers.get_content_type() != "application/json":
            return self.reply(415)
        try:
            length = int(self.headers.get("Content-Length", ""))
        except ValueError:
            return self.reply(411)
        if not 0 < length <= MAX_BODY:
            return self.reply(413)
        try:
            data = json.loads(self.rfile.read(length))
        except ValueError:
            return self.reply(400)
        fields = clean(data) if isinstance(data, dict) else None
        if fields is None:
            return self.reply(400)
        try:
            if not captcha_ok(data.get("recaptchaToken")):
                return self.reply(400)
            send(build_message(fields))
        except Exception as ex:  # never report success for a message that was not sent
            print(f"Contact message NOT sent: {type(ex).__name__}: {ex}", file=sys.stderr, flush=True)
            return self.reply(502)
        self.reply(200)


if __name__ == "__main__":
    if "--test" in sys.argv:
        send(build_message({**dict.fromkeys(LIMITS, ""), "name": "Test", "email": os.environ["MAIL_FROM"],
                            "message": "Test email from the MQ Studio server."}))
        print("Test email sent to", os.environ["MAIL_TO"])
    else:
        ThreadingHTTPServer(("127.0.0.1", PORT), Handler).serve_forever()
