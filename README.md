# Crimson Moon

绯月纪行 · An unofficial Lord of Mysteries life simulator with 22 pathways, seasonal choices, potion crafting, rituals and automatic play.

Open `index.html` to play offline. English is the default. Use the language button to switch to Simplified Chinese. Saves stay in the current browser and are separate for each site and account.

## Development

Run `npm ci`, then `npm test` and `npm run build`. The build copies the client into `public/`. To simulate 100 lives per pathway, run `node balance.cjs 100`.

## Deployment

Import the repository root into Vercel. See [部署与 Google 登录](DEPLOY.md) for optional Google sign-in and server configuration. Guest mode works without credentials.
