// "המטבח": Cloudflare Worker שיודע אילו מנות מכילות אגוזים.
// GET /?dish=1  ->  {"dish":"עוגת גזר","nuts":true,"answer":"..."}

const DISHES = {
  1: { dish: "עוגת גזר", nuts: true, answer: "כן, יש בה אגוזי מלך." },
  2: { dish: "סלט ירקות", nuts: false, answer: "לא, אין בו אגוזים." },
  3: { dish: "פסטה ברוטב פסטו", nuts: true, answer: "כן, יש בפסטו צנוברים וקשיו." },
};

const HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  // האתר והשרת יושבים בכתובות שונות. בלי הכותרת הזאת הדפדפן חוסם את התשובה (CORS).
  "Access-Control-Allow-Origin": "*",
  "Cache-Control": "no-store",
};

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: HEADERS });

export default {
  async fetch(request) {
    if (request.method !== "GET") {
      return json({ error: "השרת עונה רק לבקשות GET." }, 405);
    }

    const id = new URL(request.url).searchParams.get("dish");
    if (id === null) {
      return json({ error: "איזו מנה? הוסיפו לכתובת ?dish=1, ?dish=2 או ?dish=3." }, 400);
    }
    if (!Object.hasOwn(DISHES, id)) {
      return json({ error: "אין מנה כזאת בתפריט." }, 404);
    }
    return json(DISHES[id]);
  },
};
