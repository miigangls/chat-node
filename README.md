# Chat en tiempo real — Node.js + Socket.io

Chat en tiempo real con **Node.js**, **Express** y **Socket.io 1.x**: varios usuarios conectados a la vez, contador de usuarios en línea y avisos cuando alguien entra o sale.

## Stack

- **Node.js** + **Express 4.13**
- **Socket.io 1.3**
- **Bootstrap 3.3** + **jQuery 1.11** (CDN)
- **Docker** (opcional, para correrlo hoy)

## Estructura

```
├── public/
│   ├── index.html       # Pantalla de entrada y sala de chat
│   ├── js/chat.js       # Cliente Socket.io
│   └── css/style.css    # Estilos del chat
├── server.js            # Servidor Express + Socket.io
└── package.json
```

## Correr con Docker

```bash
docker compose up -d --build
```

| Servicio | URL                    |
|----------|------------------------|
| Chat     | http://localhost:8109/ |

Abre la URL en dos pestañas del navegador, entra con un nombre distinto en cada una y los mensajes llegan en tiempo real.
