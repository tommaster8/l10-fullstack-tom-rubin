# המסלול של לחיצה אחת

```mermaid
sequenceDiagram
    participant P as טלפון (דפדפן)
    participant S as האתר (Cloudflare Pages)
    participant W as השרת (Cloudflare Worker)
    P->>S: מבקש את הדף
    S-->>P: index.html
    Note over P: לחיצה על "יש בזה אגוזים?"
    P->>W: GET /?dish=1
    W-->>P: JSON + כותרת CORS
    Note over P: התשובה מופיעה ליד המנה
```

הבקשה לשרת יוצאת מהדפדפן בטלפון, לא מ-Pages. האתר והשרת נמצאים בכתובות שונות, ולכן השרת חייב להחזיר `Access-Control-Allow-Origin`.

## המנהרה

```mermaid
flowchart LR
    P[טלפון] --> C[Cloudflare<br/>trycloudflare.com]
    C <-->|חיבור שנפתח מהמחשב החוצה| D[cloudflared]
    D --> L[שרת מקומי<br/>127.0.0.1:8080]
```
