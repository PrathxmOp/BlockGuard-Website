# BlockGuard Website

Landing page for [BlockGuard](https://github.com/PrathxmOp/BlockGuard) — a system-wide, privacy-first DNS ad blocker for Linux.

**Live:** [prathxmop.github.io/BlockGuard-Website](https://prathxmop.github.io/BlockGuard-Website/)

---

## Stack

- [Preact](https://preactjs.com/) — lightweight React-compatible UI
- [Vite](https://vite.dev/) — build tool
- [Tailwind CSS v4](https://tailwindcss.com/) — utility-first styling
- [Bun](https://bun.sh/) — package manager & runtime
- GitHub Actions — CI/CD → GitHub Pages

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero, features overview, pricing |
| `/#features` | Full feature breakdown |
| `/#comparison` | BlockGuard vs alternatives |
| `/#support` | Contact channels + FAQ |
| `/#privacy` | Privacy policy |

## Local Development

```bash
bun install
bun run dev
```

## Deployment

Any push to `main` automatically builds and deploys to GitHub Pages via the workflow in `.github/workflows/deploy.yml`.

```bash
git add .
git commit -m "your message"
git push
```

## Contact

- Email: [PrathxmOp@proton.me](mailto:PrathxmOp@proton.me)
- Signal: [Message on Signal](https://signal.me/#eu/5hn89XV1PsUQlPRc0WhEoUEh197WioxzFJj-CTXOGe1Boymy0-FCub3zwWXa_L3a)
- Telegram: [@PrathxmOp](https://telegram.me/PrathxmOp)
