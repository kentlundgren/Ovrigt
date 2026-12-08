# Ovrigt – Kent Lundgrens övriga projekt

_Version 1.8, 2026-09-02_

---

## 🗂️ Lokalt repo

`C:\Users\kentl\OneDrive\AI\Claude\Ovrigt`

Notera: i Utforskaren visas mappen som `...\OneDrive\Kent – Personligt\AI\Claude\Ovrigt`.
"Kent – Personligt" är bara **visningsnamnet** på OneDrive-kontot — på disken
heter mappen `C:\Users\kentl\OneDrive\`. Det är alltså samma mapp, inte två.

Repot ligger nästlat inuti föräldramappen `...\AI\Claude\`. Fram till
2026-09-02 var **även föräldramappen ett eget git-repo**, felaktigt kopplat mot
`github.com/kentlundgren/Ovrigt` — det är nu uppstädat. Se avsnittet
[Nested Git-repo](#️-nested-git-repo) längre ner för hela historien och hur du
verifierar läget själv.

---

## Live-sida

| Sida | URL |
| ---- | --- |
| Ovrigt – startsida | [index.html – live](https://kentlundgren.github.io/Ovrigt/) |

---

## Innehåll i detta repo

| Mapp / Fil | Projekt |
| ---------- | ------- |
| [`Hemma/laddboxar/`](Hemma/laddboxar/) | Utredning av elbilsladdning – Långkatekesens Samfällighetsförening |
| [`Hemma/VM_tips/`](Hemma/VM_tips/) | VM 2026-tips (familjetips och analys) |
| [`Hemma/Matlagning/Pasta/`](Hemma/Matlagning/Pasta/) | Italienska pastarätter med historia – Prästdödaren, Carbonara, Arrabbiata |
| [`Fritid/ol_Tyskland/`](Fritid/ol_Tyskland/) | Ölkalkylen – lönar det sig att köra till Tyskland? |
| [`Claude_kostnad/`](Claude_kostnad/) | Claude-kostnad – ligger jag i fas med mitt Pro-abonnemang? |
| [`Test/`](https://kentlundgren.github.io/Ovrigt/Test/) | Försök med diagram och öppna siffror, bland annat [Sjöfarten i siffror](https://kentlundgren.github.io/Ovrigt/Test/sjofart/) |
| `main_has_no_remote_branch.html` | Biprojekt: Git & GitHub-guide – koppla Cursor till GitHub |
| `KentLundgren/` | **Gitignorerad, spåras inte i det här repot.** Se eget avsnitt nedan. |

---

## Fritid / Ölkalkylen

### Live-sidor (GitHub Pages)

| Sida | URL |
| ---- | --- |
| Fritid – översikt | [index.html – live](https://kentlundgren.github.io/Ovrigt/Fritid/index.html) |
| Ölkalkylen | [index.html – live](https://kentlundgren.github.io/Ovrigt/Fritid/ol_Tyskland/index.html) |

### Om projektet

Interaktiv kalkylator som räknar ut hur många öl du behöver köpa i Tyskland för att resan ska löna sig, givet startort, bil, bro/färja och ölpriser.

Se mer i [`Fritid/ol_Tyskland/README.md`](Fritid/ol_Tyskland/README.md).

---

## Claude-kostnad

### Live-sidor (GitHub Pages)

| Sida | URL |
| ---- | --- |
| Claude-kostnad (Kents eget verktyg) | [index.html – live](https://kentlundgren.github.io/Ovrigt/Claude_kostnad/index.html) |
| Dela — publik variant | [dela/index.html – live](https://kentlundgren.github.io/Ovrigt/Claude_kostnad/dela/index.html) |

### Om projektet

Litet, fristående verktyg som svarar på: ligger jag i fas med mitt Claude
Pro-abonnemang — just nu (session), senaste veckan, och denna månad (usage
credits)? Räknar dessutom om veckoprocenten mot den normala 100%-baslinjen
när en tillfällig gränshöjning ("boost") är aktiv, med separat hantering
per produkt (Claude Code/Cowork). Usage credits-kortet har hover/klick-
förklaringar (med källor) för begrepp som saldo, månadsgräns och
promotional credit. Data matas in manuellt; historik sparas i
[`Claude_kostnad/data.md`](Claude_kostnad/data.md), inte i webbläsaren.

**Dela-varianten** (`dela/index.html`) är en separat, publik sida där vem
som helst kan ladda upp sin egen skärmdump och få samma analys — ingen
inloggning, inget sparas, bilden analyseras lokalt i besökarens webbläsare
med OCR (Tesseract.js), skickas aldrig till någon server.

Se mer i [`Claude_kostnad/README.md`](Claude_kostnad/README.md),
[`Claude_kostnad/PRD/PRD_tokenanvandning.md`](Claude_kostnad/PRD/PRD_tokenanvandning.md)
och [`Claude_kostnad/PRD/PRD_publik_variant.md`](Claude_kostnad/PRD/PRD_publik_variant.md),
eller läs bakgrunden som blogginlägg:
[Ligger jag i fas med Claude?](https://klel.wordpress.com/2026/08/04/ligger-jag-i-fas-med-claude/)
(klel.wordpress.com, 4/8 2026).

**Claude Code-skill:** arbetssättet, mekaniken och den återkommande
veckorutinen för det här projektet är dokumenterade som en egen,
projektlokal skill —
[`Claude_kostnad/.claude/skills/claude-kostnad/SKILL.md`](Claude_kostnad/.claude/skills/claude-kostnad/SKILL.md).

---

## Hemma / Matlagning / Pasta

### Live-sidor (GitHub Pages)

| Sida | URL |
| ---- | --- |
| Pasta – översikt | [index.html – live](https://kentlundgren.github.io/Ovrigt/Hemma/Matlagning/Pasta/index.html) |
| Strozzapreti (Prästdödaren) | [index.html – live](https://kentlundgren.github.io/Ovrigt/Hemma/Matlagning/Pasta/strozzapreti/index.html) |
| Spaghetti alla Carbonara | [index.html – live](https://kentlundgren.github.io/Ovrigt/Hemma/Matlagning/Pasta/carbonara/index.html) |
| Penne all'Arrabbiata | [index.html – live](https://kentlundgren.github.io/Ovrigt/Hemma/Matlagning/Pasta/arrabbiata/index.html) |

### Om projektet

En växande samling italienska pastarätter, alla kopplade till en spännande historia
eller legend bakom rätten — precis som "Prästdödaren" (Strozzapreti). Varje receptsida
har en fyllig historia-sektion på webben, ingredienser/instruktioner, och
Harvard-formaterade källor med verifierade länkar. Bilderna är hämtade från Wikimedia
Commons med kontrollerad CC-licens och fotokreditering. Varje recept kan skrivas ut på
en enda A4-sida (`@media print` visar då en kortare version av historien, så allt
ryms på en sida).

Strozzapreti-receptet är byggt i Amatriciana-stil (guanciale, pecorino romano, tomat,
chili) efter Kents egen variant, med milda tomatbaserade alternativ länkade som
"bygg vidare"-tips.

Se mer i [`Hemma/Matlagning/Pasta/README.md`](Hemma/Matlagning/Pasta/README.md).

**Claude Code-skill:** mönstret för hur nya pastarätter byggs (filstruktur,
breadcrumb-nav, bildhämtning, print-CSS, hörn-länkar) är dokumenterat som en egen,
projektlokal skill —
[`Hemma/Matlagning/.claude/skills/pasta-recept-byggare/SKILL.md`](Hemma/Matlagning/.claude/skills/pasta-recept-byggare/SKILL.md).
Skillen är synkad så att både Claude Code och Claude Cowork kan använda den i samma
projektmapp, se [`Hemma/Matlagning/Skills/README.md`](Hemma/Matlagning/Skills/README.md).

---

## Hemma / laddboxar

### Live-sidor (GitHub Pages)

> **Obs:** GitHub Pages kan ta några minuter att aktiveras första gången.

| Sida | URL |
| ---- | --- |
| Projektöversikt – laddboxar | [index.html – live](https://kentlundgren.github.io/Ovrigt/Hemma/laddboxar/index.html) |
| Kapacitetskalkylator (63 A) | [kalkylator.html – live](https://kentlundgren.github.io/Ovrigt/Hemma/laddboxar/kalkylator.html) |

### Om projektet

Utredning av förutsättningarna för elbilsladdning i **Långkatekesens Samfällighetsförening** (23 garage).

Projektet undersöker:
- Hur stor laddeffekt varje elbil kan få när ett givet antal bilar delar på en **63 A trefassäkring** (≈ 43,5 kW totalt)
- Olika laddarmodeller och styrningssystem (statisk likadelning, dynamisk lastbalansering, V2G)
- Kostnader, tekniska krav och praktiska rekommendationer för samfälligheten

AI-verktyg (Claude/Cursor) har använts som assistent för struktur, beräkningar och dokumentation – med Kent Lundgren som ansvarig.

### Filer

| Fil | Innehåll |
| --- | -------- |
| `Hemma/laddboxar/index.html` | Projektöversikt: nyckeltal, parametrar, sammanfattning av laddarmodeller och V2G, källförteckning (Harvardstil) |
| `Hemma/laddboxar/kalkylator.html` | Interaktiv kapacitetskalkylator: visar effekt per bil beroende på antal anslutna bilar (63 A, 400 V, trefas) |

---

## Biprojekt – Git & GitHub-guide

### Live-sida (GitHub Pages)

| Sida | URL |
| ---- | --- |
| Git & GitHub – koppla Cursor till GitHub | [main_has_no_remote_branch.html – live](https://kentlundgren.github.io/Ovrigt/main_has_no_remote_branch.html) |

### Om biprojektet

Referensdokument skapat parallellt med laddboxar-projektet. Förklarar:
- Vad felmeddelandena **"main has no remote branch"** och **"Can't push refs to remote"** betyder
- Hela processen att koppla ett lokalt Cursor-projekt till GitHub och sätta upp GitHub Pages
- Problemet med `.git` på flera nivåer i mappträdet och hur man löser det i Cursor

---

## KentLundgren (gitignorerad, medvetet utanför detta repo)

**Ingen live-sida** — mappen är privat och innehållet ska aldrig publiceras.

Egen digital synlighet över tid: en daterad ögonblicksbild
(`sokresultat_ÅÅÅÅ-MM-DD.md`) per sökning på "Kent Lundgren", för att se hur
rankningen av olika sidor om honom förändras över tid. Skapad 1/8 2026.

Tre lager skydd mot att den av misstag hamnar på GitHub:
1. **`.gitignore`** i det här repot (`Ovrigt/.gitignore`) — utesluter
   `KentLundgren/` helt från detta repos versionshantering.
2. **Eget, fristående lokalt Git-repo** direkt i `KentLundgren/.git/` —
   ingen remote konfigurerad, så det finns inget att pusha till.
3. **`pre-push`-hook** i det egna repot (`KentLundgren/.git/hooks/pre-push`)
   — blockerar ovillkorligen varje push-försök, oavsett gren eller remote.
   Testat och verifierat (1/8 2026) mot en engångs-testremote.

Se `KentLundgren/README.md` för fullständig beskrivning av innehåll och metod.

---

## ⚠️ Nested Git-repo

### Först: hur hänger "lokalt git" och "GitHub" ihop?

Ett **git-repo** är en mapp med en dold undermapp `.git/`. Den `.git/`-mappen
innehåller hela historiken (alla commits) plus en adressbok över **remotes** —
namngivna länkar till kopior av samma repo någon annanstans. Standard-remoten
heter `origin`.

- **GitHub** är bara en av dessa kopior — den som råkar ligga på en server och
  som GitHub Pages publicerar från. Den är inte "sanningen", den är en peer.
- `git clone <url>` skapar en lokal kopia av GitHub-repot, med `origin` redan
  inställt på den URL:en.
- `git push` skickar dina lokala commits **upp** till `origin`. `git pull`
  hämtar andras commits **ner**. Mellan pushar lever din lokala historik och
  GitHubs historik separata liv.
- Två helt olika lokala mappar kan ha `origin` inställt på **samma**
  GitHub-URL. Git hindrar dig inte. Det är då det blir rörigt.

Kolla alltid vilket läge en mapp är i med:

```powershell
git remote -v      # vilken GitHub-URL är origin?
git status         # ligger jag i fas med origin, eller före/efter?
git log --oneline -5
```

### Vad som var fel här (upptäckt och åtgärdat 2026-09-02)

Mappträdet såg ut så här:

```
C:\Users\kentl\OneDrive\AI\Claude\        ← föräldramapp
    ├── .git/          ← ETT git-repo, origin = kentlundgren/Ovrigt   ❌ FEL
    ├── CLAUDE.md      (vaktfil: "du är på fel nivå")
    ├── .gitignore
    ├── ArbetenSokta/  └─ .git/  origin = kentlundgren/ArbetenSokta   ✅
    ├── ClaudeCowork/  └─ .git/  origin = kentlundgren/foreningar     ✅
    ├── Ekonomi/       └─ .git/  origin = kentlundgren/Ekonomi        ✅
    └── Ovrigt/        └─ .git/  origin = kentlundgren/Ovrigt         ✅  ← DETTA repo
```

Alltså: **två** lokala repon (`AI\Claude\` och `AI\Claude\Ovrigt\`) pekade
båda på `github.com/kentlundgren/Ovrigt`. Men de delade ingen historik alls:

- **`Ovrigt/` (denna mapp)** var — och är — den friska klonen. `git status`
  sa "i fas med origin/main", arbetsträdet rent.
- **`AI\Claude\` (föräldern)** var ett vilset, felkonfigurerat repo med en helt
  egen historik (egen rot-commit, 9 commits) som **aldrig hade pushats någonstans**
  och inte *kunde* pushas till Ovrigt-repot (icke-fast-forward, ingen gemensam
  commit). Dess spårade filer var gamla, ofullständiga kopior av saker som redan
  fanns färdiga och nyare här i `Ovrigt/`. Den enda synliga effekten var att
  `git status` i föräldern felaktigt visade en massa av `Ovrigt/`s filer som
  "modified".

### Vad som gjordes

Förälderns `.git/`-mapp **flyttades ut** ur mappträdet (inte raderad) till:

```
C:\Users\kentl\OneDrive\AI\_arkiv_stray_git_AI-Claude_2026-09-02\
    ├── .git-fran-AI-Claude\           ← hela den flyttade .git-mappen
    ├── stray-repo-komplett.bundle     ← samma historik som en enda fil (git bundle)
    └── refs-i-stray-repot.txt
```

Efter det:

- `AI\Claude\` är **inte längre ett git-repo** — bara en vanlig containermapp med
  fyra projektmappar plus vaktfilen `CLAUDE.md` och `.gitignore`. Det är det
  önskade läget (se `AI\Claude\CLAUDE.md`: "arbete sker aldrig direkt i denna mapp").
- `AI\Claude\Ovrigt\` är nu **entydigt den enda lokala klonen** av
  `kentlundgren/Ovrigt`.
- Inget rördes på GitHub. Inget av värde gick förlorat (verifierat: alla filer i
  stray-historiken fanns nyare här). Arkivet kan raderas när Kent känner sig trygg.

### Verifiera själv

```powershell
cd "C:\Users\kentl\OneDrive\AI\Claude"
git status
#  → "fatal: not a git repository"  ✅ (så ska det vara nu)

cd "C:\Users\kentl\OneDrive\AI\Claude\Ovrigt"
git remote -v
#  → origin  https://github.com/kentlundgren/Ovrigt.git   ✅
git status
#  → "Your branch is up to date with 'origin/main'"        ✅
```

### Regel framåt

Öppna alltid **`Ovrigt`-mappen direkt** i Cursor — aldrig föräldern `AI\Claude\`.
Om något känns fel: `git remote -v` + `git status` i den mapp du står i, innan
du redigerar.

---

## 🌿 Grenar (branches) – vad är det, och varför finns de?

En **branch** (gren) är en separat, parallell version av koden i samma repo –
en kopia där ändringar kan göras utan att påverka `main` (huvudgrenen, den
som GitHub Pages faktiskt publicerar från). Man kan ha hur många grenar som
helst samtidigt; de slås ihop (**mergas**) till `main` när innehållet är klart
och godkänt, eller så öppnas en **pull request (PR)** – ett förslag till
sammanslagning som går att granska diff-rad-för-rad innan den mergas.

**En feature-branch** är specifikt en gren skapad för *en avgränsad uppgift
eller ett tema* (t.ex. "lägg till kalenderhändelse", en bugfix, en ny sida) –
namnet syftar på att den bär en enskild "feature" (funktion/ändring), till
skillnad från `main` som ska hålla den färdiga, driftsatta koden.

### Grenen `claude/lagg-in-i-kalendern-9aipez` i det här repot

- **Vem skapade den:** Claude (den här AI-sessionen), inte Kent manuellt.
- **Varför:** När en Claude Code-session på webben/molnet ("Claude Code on the
  web") kopplas till ett repo, tilldelar systemet automatiskt en egen
  feature-branch för just den sessionen – namnet genereras av plattformen
  utifrån sessionens första uppgift (här: "lägg in i kalendern", plus en
  slumpad kod `9aipez` för att göra namnet unikt). Claude pushar sina commits
  dit istället för direkt till `main`, så att ändringarna kan granskas innan
  de blir en del av den publicerade sidan.
- **Vad som ligger på den just nu:** regeln om initialer för personnamn,
  Lokalt repo-/Nested Git-repo-sektionerna i den här README:n, samt
  dokumentationen av att förälder-repot städats bort 2026-09-02 (se
  `git log` eller PR:en för fullständig historik).

### Var du ser alla grenar

- **Alla grenar i repot:** [github.com/kentlundgren/Ovrigt/branches](https://github.com/kentlundgren/Ovrigt/branches)
- **Öppna pull requests:** [github.com/kentlundgren/Ovrigt/pulls](https://github.com/kentlundgren/Ovrigt/pulls)

---

## GitHub

Repo: [kentlundgren/Ovrigt](https://github.com/kentlundgren/Ovrigt)

Commit och push är alltid användarens (Kents) ansvar.

---

_README v1.8, 2026-09-02_
