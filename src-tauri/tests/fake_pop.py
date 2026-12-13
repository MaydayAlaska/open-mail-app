#!/usr/bin/env python3
"""Server POP3 minimo per i test. Uso: fake_pop.py CERT KEY  — stampa la porta."""
import socket
import ssl
import sys
import threading

# Il punto a inizio riga controlla il "dot-stuffing".
MAILS = {
    f"uid{i}": f"From: p{i}@esempio.it\r\nSubject: Posta {i}\r\n\r\nCorpo {i}\r\n.punto\r\n".encode()
    for i in (1, 2, 3)
}


def serve(conn):
    stream = conn.makefile("rb")
    send = lambda s: conn.sendall(s.encode() if isinstance(s, str) else s)
    send("+OK pronto\r\n")
    listing, doomed = list(MAILS), set()
    while True:
        line = stream.readline()
        if not line:
            return
        command, *args = line.decode().split()
        if command == "USER":
            send("+OK\r\n")
        elif command == "PASS":
            send("+OK\r\n" if args == ["segreta"] else "-ERR no\r\n")
        elif command == "UIDL":
            send("+OK\r\n" + "".join(f"{i} {u}\r\n" for i, u in enumerate(listing, 1)) + ".\r\n")
        elif command == "LIST":
            send("+OK\r\n" + "".join(f"{i} {len(MAILS[u])}\r\n" for i, u in enumerate(listing, 1)) + ".\r\n")
        elif command == "RETR":
            body = MAILS[listing[int(args[0]) - 1]]
            send(b"+OK\r\n" + body.replace(b"\r\n.", b"\r\n..") + b".\r\n")
        elif command == "DELE":
            doomed.add(listing[int(args[0]) - 1])
            send("+OK\r\n")
        elif command == "QUIT":
            for u in doomed:
                MAILS.pop(u, None)
            send("+OK ciao\r\n")
            return
        else:
            send("-ERR\r\n")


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
