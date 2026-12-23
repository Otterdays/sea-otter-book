<div align="center">

<img src="./assets/hero-banner.png" alt="The Sea Otter — A Natural History, Reviewed: editorial illustration of a sea otter drifting through deep kelp-ink water" width="100%" />

# The Sea Otter — A Natural History, Reviewed

**A reviewed, page-turning natural-history field monograph that fact-checks a 16-point sea otter fact sheet claim by claim — with every correction left in plain sight.**

<p align="center">
  <a href="#highlights"><img src="https://img.shields.io/badge/Edition-2026_Reviewed-D9A55A?style=for-the-badge&labelColor=0B1F24" alt="Edition 2026 Reviewed" /></a>
  <a href="#chapters--fact-check-ledger"><img src="https://img.shields.io/badge/Fact--Checks-16_Audited-59387F?style=for-the-badge&labelColor=0B1F24" alt="16 Fact-Checks Audited" /></a>
  <a href="#project-structure"><img src="https://img.shields.io/badge/Stack-HTML_%7C_CSS_%7C_JS-1E5A4C?style=for-the-badge&labelColor=0B1F24" alt="Stack HTML CSS JS" /></a>
  <a href="#quick-start"><img src="https://img.shields.io/badge/Offline-Zero_Build_Step-3F5B66?style=for-the-badge&labelColor=0B1F24" alt="Offline Zero Build Step" /></a>
  <a href="https://github.com/Otterdays/sea-otter-book/commits"><img src="https://img.shields.io/github/last-commit/Otterdays/sea-otter-book?style=for-the-badge&labelColor=0B1F24&color=1E5A4C" alt="Last Commit" /></a>
  <a href="https://github.com/Otterdays/sea-otter-book/stargazers"><img src="https://img.shields.io/github/stars/Otterdays/sea-otter-book?style=for-the-badge&labelColor=0B1F24&color=D9A55A&logo=github&logoColor=white" alt="GitHub Stars" /></a>
</p>

<p align="center">
  <a href="#highlights">Highlights</a> &nbsp;·&nbsp;
  <a href="#how-it-works">How It Works</a> &nbsp;·&nbsp;
  <a href="#quick-start">Quick Start</a> &nbsp;·&nbsp;
  <a href="#chapters--fact-check-ledger">Chapters &amp; Ledger</a> &nbsp;·&nbsp;
  <a href="#controls--reading-modes">Controls</a> &nbsp;·&nbsp;
  <a href="#project-structure">Structure</a> &nbsp;·&nbsp;
  <a href="#credits--colophon">Credits</a>
</p>

</div>

---

## Highlights

Built as a plain static volume (`index.html` + CSS + vanilla JS) with self-hosted WOFF2 typography and 15 local Wikimedia Commons photographs, the book opens directly from disk with zero build step and zero external requests.

| Capability | Details |
| :--- | :--- |
| **Reviewed field monograph** | Rebuilds a popular 16-point sea otter fact sheet into 7 readable chapters, 3 appendices, and 21 designed spreads. |
| **Visible editorial corrections** | Every chapter carries rubber-stamp verdicts (`Verified`, `Nuanced`, `Corrected`, `Rebuilt`) pinned right beside the prose they qualify. |
| **Book, scroll & print modes** | Desktop two-page spreads with a sweeping turn leaf, single-column phone leaves, a continuous scroll view (no-JS default), and landscape print styling (`11in × 7.6in`). |
| **Self-contained & offline-ready** | Self-hosted Bodoni Moda, Literata, and Hanken Grotesk WOFF2 fonts plus 15 public-domain / CC-licensed photographs in `assets/img/`. |
| **Accessible reading chrome** | Keyboard navigation, jump-to `<dialog>` contents, visible focus rings, WCAG AA contrast, and `prefers-reduced-motion` support. |
| **Primary-source receipts** | Appendix A logs all 16 claims and findings; Appendix B links agency pages and peer-reviewed papers (USGS, USFWS, NOAA, IUCN, *Science*, *PNAS*). |

---

## How It Works

Each page behaves like print — running heads, folios, plates with captions, hairline rules, and a reviewer's note at the foot of the column — while the verdict layer traces every claim back to the literature.

```mermaid
flowchart LR
    A["16-Point Popular Fact Sheet"] --> B["Source Audit (Agencies & Papers)"]
    B --> C["Verdict Stamps (Verified / Nuanced / Corrected / Rebuilt)"]
    C --> D["21 Designed Spreads (Book / Scroll / Print)"]
    D --> E["Appendix A Ledger + Appendix B Sources + Appendix C Credits"]
```

---

## Quick Start

No package manager, bundler, or backend server is required.

```bash
git clone https://github.com/Otterdays/sea-otter-book.git
cd sea-otter-book
```

Open `index.html` directly in any modern browser — all fonts, styles, scripts, and images resolve via relative local paths.

<details>
<summary><strong>Optional: Serve Locally Over HTTP</strong></summary>

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.

</details>

---

## Chapters & Fact-Check Ledger

The volume spans **21 spreads** from front cover to back cover:

| Part | Title | Focus |
| :--- | :--- | :--- |
| Front Matter | **Cover, Half-Title & Contents** | *Life* magazine 1938 epigraph, Editor's Note, and verdict-stamp reading guide |
| Chapter One | **A Portrait in Fur** | *Enhydra lutris* taxonomy, size, coat density, armpit pockets, and senses |
| Chapter Two | **The Tool-Using Forager** | Rock tools, hard-shelled prey, and daily metabolic appetite |
| Chapter Three | **Mothers, Pups & Rafts** | Delayed implantation, rare twin pups, rafts, and the paw-holding question |
| Chapter Four | **The Keystone Question** | Sea urchins, kelp forests, Elkhorn Slough, and Otter 841 |
| Chapter Five | **Predators & Perils** | Great white sharks, orcas, human hazards, and Morro Bay plate |
| Chapter Six | **The Road Back** | Maritime fur trade, 1911 treaty, 1938 "rediscovery," and recovery status |
| Chapter Seven | **The Otter at a Glance** | Twenty verified quick facts and a verdict on the "psychopath" title |
| Appendix A | **Fact-Check Ledger** | Full 16-claim audit table with verdicts, findings, and citations |
| Appendix B | **Selected Sources** | Agency pages, stock assessments, papers, and reference works |
| Appendix C | **Image Credits & Colophon** | Photographers, licences, self-hosted typefaces, and production notes |

### Ledger Summary

| Verdict | Count | Meaning |
| :--- | :---: | :--- |
| **Verified** | 10 | Fact sheet matches the evidence; added detail is context, not a fix. |
| **Nuanced** | 3 | True under specific conditions; overstated without the caveat. |
| **Corrected** | 2 | Popular claim drifts from the evidence; margin note supplies the accurate version. |
| **Rebuilt** | 1 | Not checkable as written; reconstructed from verified components. |

**Total:** 16 claims — `10 verified · 3 nuanced · 2 corrected · 1 rebuilt`.

---

## Controls & Reading Modes

| Input | Action |
| :--- | :--- |
| `←` / `→` | Turn to the previous or next spread |
| `C` | Open or close the **Jump to…** contents dialog |
| `S` | Toggle between **Book view** (two-page spreads) and **Scroll view** |
| `Home` / `End` | Jump to the front or back cover |
| `Esc` | Close the contents dialog |
| **Print button** | Print each spread as a clean landscape sheet (`11in × 7.6in`) |

> [!TIP]
> Without JavaScript enabled, the page falls back cleanly to **Scroll view**, keeping all 21 spreads readable top to bottom.

---

## Project Structure

```text
sea-otter-book/
├── assets/                   # Self-hosted media and typography
│   ├── fonts/                # Bodoni Moda, Literata & Hanken Grotesk WOFF2 files
│   ├── img/                  # 15 Wikimedia Commons photographs (PD / CC-licensed)
│   └── hero-banner.png       # Widescreen README hero artwork
├── css/                      # Stylesheets
│   └── book.css              # Spread grid, typography scale, verdict stamps & print rules
├── js/                       # Client-side reading behavior
│   └── book.js               # Spread navigation, view toggle, jump-to dialog & HUD
├── DESIGN.md                 # Visual design system & component specification
├── PRODUCT.md                # Product scope, audience & editorial principles
├── README.md                 # Repository overview and quick start
└── index.html                # Complete 21-spread static volume
```

---

## Credits & Colophon

- **Edition:** *The Sea Otter: A Natural History, Reviewed* — First edition, December 2026.
- **Typography:** Bodoni Moda, Literata, and Hanken Grotesk, self-hosted locally as WOFF2.
- **Photography:** 15 public-domain and Creative Commons photographs sourced from Wikimedia Commons. Full photographer, licence, and source attributions are listed inside the book in **Appendix C**.
- **Design & Product Notes:** See [DESIGN.md](./DESIGN.md) and [PRODUCT.md](./PRODUCT.md).

<div align="center">
  <sub><a href="#the-sea-otter--a-natural-history-reviewed">Back to top ↑</a></sub>
</div>
