import { Hono } from "hono";

export const app = new Hono();
const kv = await Deno.openKv();

export const TypedApp = app.notFound((c) => {
    return c.json({"error": "Not Found"}, 404);
}).onError((e,c) => {
    return c.json({"error": e.message,"errorname":e.name}, 500);
}).post("/createapp", async (c) => {
    const json = await c.req.json();
    await kv.set(["app", json.appname], JSON.stringify(json));
})