import { Hono } from 'hono'
import {cache} from "hono/cache"

const app = new Hono()

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

Deno.serve(app.fetch)
