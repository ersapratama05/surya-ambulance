## Aturan Wajib Anti-Slop & UI Engineering

- Sebelum membangun, mengubah, atau mengaudit UI, **wajib membaca**:
  1. `DESIGN.md` di root repo untuk arah visual, palet biru medis, tipografi, dan dial (`ENERGY / RHYTHM / MOTION`).
  2. `.agents/skills/antislop/SKILL.md` serta skill pendukungnya (`antislop-ui`, `antislop-copywriting`, `antislop-layoutmobile`, `antislop-human`, `antislop-code`).
  3. `.agents/rules/surya-ambulance-rules.md` untuk aturan teknis khusus Surya Ambulance.
- Seluruh komponen UI wajib lulus **Delivery Gate** di `antislop` sebelum dinyatakan selesai (tanpa teks placeholder tersisa, tanpa em dash di copy UI, semua kontrol interaktif diuji klik, dan layout mobile bebas tabrakan).

## Aturan Wajib Workflow & Deployment (Test Lokal Dulu)

- **DILARANG langsung deploy ke produksi / Netlify** (termasuk `git push` yang memicu live deploy) setelah selesai mengedit kode, **kecuali** user secara eksplisit memerintahkan deploy.
- Setelah coding serta verifikasi `npm run lint`, `npx tsc --noEmit`, dan `npm run build` selesai di lokal, **berhenti sebelum deploy** agar user dapat menguji tampilan dan fitur rating di `localhost` terlebih dahulu.

## Aturan Wajib Versioning Rilis

- Setiap rilis ke produksi setelah mendapat persetujuan user, naikkan versi di `package.json` dan `package-lock.json` (`npm version patch --no-git-tag-version` atau `minor`), buat tag `vX.Y.Z`, lalu push dengan `--follow-tags`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
