# Ridho UI Design

![Ridho UI Design](assets/banner.svg)

Skill standar desain UI untuk AI agent. Isinya aturan yang dipakai setiap kali membangun, mengubah, atau mereview tampilan web/app: landing, dashboard user/admin, katalog, checkout, undangan, company profile.

Inti standarnya:

- **Presisi dan compact** — grid rata, spacing proporsional, tidak ada elemen nubruk atau mepet.
- **Satu aksen warna** — CTA utama ikut warna brand, badge netral.
- **Hierarki jelas** — satu CTA utama per layar, kontrol header dipangkas.
- **Teks ringkas** — tidak tembok paragraf, daftar panjang diringkas dulu baru extend.
- **Design tokens konsisten** — halaman baru ikut tema yang sudah live.
- **Mobile wajib diverifikasi** — render 390×844, cek overflow pakai angka, tabel jadi kartu.
- **Klaim selesai wajib bukti** — screenshot render, bukan sekadar kode ter-serve.

## Install

Pasang ke semua target (Codex, Claude, Agents, Cursor):

```bash
npx github:rfxvsl-lab/ridho-ui-design
```

Pasang ke satu target saja:

```bash
npx github:rfxvsl-lab/ridho-ui-design codex
npx github:rfxvsl-lab/ridho-ui-design claude
npx github:rfxvsl-lab/ridho-ui-design agents
npx github:rfxvsl-lab/ridho-ui-design cursor
```

Installer menyalin skill ke folder skills agent tujuan:

| Target | Tujuan |
|---|---|
| `codex` | `~/.codex/skills/local-ridho-ui-design` |
| `claude` | `~/.claude/skills/local-ridho-ui-design` |
| `agents` | `~/.agents/skills/local-ridho-ui-design` |
| `cursor` | `~/.cursor/skills/local-ridho-ui-design` |

## Cara pakai

Panggil skill-nya di agent kamu, tergantung agent-nya pakai tag yang mana:

```text
$local-ridho-ui-design
@local-ridho-ui-design
/local-ridho-ui-design
```

Contoh:

```text
$local-ridho-ui-design bikin halaman katalog, cek mobile 390px sebelum bilang beres
@local-ridho-ui-design review website ini, urut dari yang paling berantakan
/local-ridho-ui-design rapikan dashboard admin, daftar panjang diringkas maks 10
```

## Isi

```text
skills/local-ridho-ui-design/SKILL.md   aturan lengkapnya
bin/cli.js                              installer npx
```

Aturan lengkap ada di `SKILL.md`: prinsip inti, layout, daftar & tabel, mobile, desktop, review website orang lain, dan standar klaim selesai.

## Lisensi

MIT
