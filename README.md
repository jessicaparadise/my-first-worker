# My First Cloudflare Worker

A Cloudflare Worker that counts visits using KV and shows you which visitor number you are.

**Live:** https://my-first-worker.jessicaparadise.workers.dev/

## Built with
- Cloudflare Workers
- Workers KV
- Wrangler
- JavaScript

## How it works
Request comes in → read count from KV → add 1 → save → respond

## Run it
```
npm run dev      # local test at http://localhost:8787
npm run deploy   # publish to Cloudflare
```

## What I learned
- How bindings connect code to resources (`env.MY_KV`)
- Local vs remote KV: dev uses a practice copy
- Live logs with `wrangler tail`
- Debugging an Error 1101 I caused on purpose: a binding name mismatch
