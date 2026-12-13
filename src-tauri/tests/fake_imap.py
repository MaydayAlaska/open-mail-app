#!/usr/bin/env python3
"""Server IMAP minimo, in memoria, per i test di sync.rs. Non è un server vero.

Uso: fake_imap.py CERT KEY [CAPACITÀ...]  — stampa la porta e resta in ascolto.
Utente mario@esempio.com, password segreta.
"""
import re
import select
import base64
import socket
import ssl
import sys
import threading

CAPS = sys.argv[3:] or ["MOVE", "UIDPLUS", "IDLE"]
LOCK = threading.Lock()


def message(n):
    return (
        f"From: Persona {n} <p{n}@esempio.it>\r\nTo: mario@esempio.com\r\n"
        f"Subject: Messaggio {n}\r\nDate: Tue, 8 Dec 2026 10:30:00 +0100\r\n\r\nCorpo {n}\r\n"
    ).encode()


class Box:
    validity = 1

    def __init__(self, special=""):
        self.special, self.next, self.messages = special, 1, {}
        Box.validity += 1
        self.validity = Box.validity

    def add(self, raw, flags=()):
        self.messages[self.next] = [set(flags), raw]
        self.next += 1


BOXES = {"INBOX": Box(), "Sent": Box("\\Sent")}
for i in range(1, 121):
    BOXES["INBOX"].add(message(i))


def args(line):
    return [re.sub(r"\\(.)", r"\1", q) if q else b for q, b in re.findall(r'"((?:\\.|[^"\\])*)"|([^\s"]+)', line)]


def uids(box, spec):
    wanted = set()
    for part in spec.split(","):
        a, _, b = part.partition(":")
        top = max(box.messages, default=0)
        lo, hi = int(a), top if b == "*" else int(b or a)
        wanted.update(u for u in box.messages if lo <= u <= hi)
    return sorted(wanted)


def serve(conn):
    stream = conn.makefile("rb")
    send = lambda s: conn.sendall(s.encode() if isinstance(s, str) else s)
    current = None
    send("* OK pronto\r\n")
    while True:
        line = stream.readline()
        if not line:
            return
        tag, _, rest = line.decode().rstrip("\r\n").partition(" ")
        command, _, rest = rest.partition(" ")
        command = command.upper()
        uid_mode = command == "UID"
        if uid_mode:
            command, _, rest = rest.partition(" ")
            command = command.upper()
        a = args(rest)
        ok = f"{tag} OK fatto\r\n"
        if command == "APPEND":
            size = int(re.search(r"\{(\d+)\}$", rest).group(1))
            if a[0] not in BOXES:
                send(f"{tag} NO [TRYCREATE] cartella assente\r\n")
                continue
            send("+ avanti\r\n")
            raw = stream.read(size)
            stream.readline()
            flags = re.search(r"\(([^)]*)\)", rest.rsplit("{", 1)[0].split('"', 2)[-1])
            with LOCK:
                BOXES[a[0]].add(raw, flags.group(1).split() if flags else ())
            send(ok)
            continue
        if command == "IDLE":
            box, seen = current, len(current.messages)
            send("+ idling\r\n")
            while not select.select([conn], [], [], 0.1)[0] and not conn.pending():
                if len(box.messages) != seen:
                    seen = len(box.messages)
                    send(f"* {seen} EXISTS\r\n")
            stream.readline()
            send(ok)
            continue
        with LOCK:
            if command == "CAPABILITY":
                send("* CAPABILITY IMAP4rev1 " + " ".join(CAPS) + " AUTH=XOAUTH2 QUOTA" + "\r\n" + ok)
            elif command == "AUTHENTICATE":
                send("+ \r\n")
                answer = base64.b64decode(stream.readline().strip()).decode()
                good = answer == "user=mario@esempio.com\x01auth=Bearer gettone\x01\x01"
                send(ok if good else f"{tag} NO no\r\n")
            elif command == "GETQUOTAROOT":
                send('* QUOTAROOT "INBOX" ""\r\n* QUOTA "" (STORAGE 2048 10240)\r\n' + ok)
            elif command == "LOGIN":
                good = a == ["mario@esempio.com", "segreta"]
                send(ok if good else f"{tag} NO credenziali\r\n")
            elif command == "LIST":
                for name, box in BOXES.items():
                    escaped = name.replace("\\", "\\\\").replace('"', '\\"')
                    send(f'* LIST ({box.special}) "/" "{escaped}"\r\n')
                send(ok)
            elif command in ("SELECT", "EXAMINE"):
                current = BOXES.get(a[0])
                if current is None:
                    send(f"{tag} NO assente\r\n")
                    continue
                send(f"* {len(current.messages)} EXISTS\r\n* OK [UIDVALIDITY {current.validity}] ok\r\n" + ok)
            elif command == "FETCH":
                order = sorted(current.messages)
                for u in uids(current, a[0]):
                    flags, raw = current.messages[u]
                    head = f"* {order.index(u) + 1} FETCH (UID {u} FLAGS ({' '.join(flags)})"
                    if "RFC822.SIZE" in rest:
                        send(head + f" RFC822.SIZE {len(raw)})\r\n")
                        continue
                    part = "HEADER" if "BODY.PEEK[HEADER]" in rest else ""
                    if part:
                        raw = raw.split(b"\r\n\r\n")[0] + b"\r\n\r\n"
                    if part or "BODY.PEEK[]" in rest:
                        send(head + f' INTERNALDATE "08-Dec-2026 10:30:00 +0100" BODY[{part}] {{{len(raw)}}}\r\n')
                        send(raw + b")\r\n")
                    else:
                        send(head + ")\r\n")
                send(ok)
            elif command == "STORE":
                sign, names = rest.split(" ")[1][0], re.search(r"\((.*)\)", rest).group(1).split()
                for u in uids(current, a[0]):
                    flags = current.messages[u][0]
                    flags.update(names) if sign == "+" else flags.difference_update(names)
                send(ok)
            elif command in ("MOVE", "COPY"):
                dest = BOXES.get(a[1])
                if dest is None:
                    send(f"{tag} NO [TRYCREATE] assente\r\n")
                    continue
                for u in uids(current, a[0]):
                    flags, raw = current.messages[u]
                    dest.add(raw, flags - {"\\Deleted"})
                    if command == "MOVE":
                        del current.messages[u]
                send(ok)
            elif command == "EXPUNGE":
                for u in uids(current, a[0]) if uid_mode else list(current.messages):
                    if "\\Deleted" in current.messages[u][0]:
                        del current.messages[u]
                send(ok)
            elif command == "CREATE":
                BOXES.setdefault(a[0], Box())
                send(ok)
            elif command == "DELETE":
                del BOXES[a[0]]
                send(ok)
            elif command == "RENAME":
                BOXES[a[1]] = BOXES.pop(a[0])
                send(ok)
            elif command == "SUBSCRIBE":
                send(ok)
            elif command == "LOGOUT":
                send("* BYE ciao\r\n" + ok)
                return
            else:
                send(f"{tag} BAD non previsto\r\n")


context = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
context.load_cert_chain(sys.argv[1], sys.argv[2])
listener = socket.create_server(("127.0.0.1", 0))
print(listener.getsockname()[1], flush=True)


def accept(raw):
    try:
        with context.wrap_socket(raw, server_side=True) as conn:
            serve(conn)
    except (OSError, ssl.SSLError):
        pass


while True:
    threading.Thread(target=accept, args=(listener.accept()[0],), daemon=True).start()
