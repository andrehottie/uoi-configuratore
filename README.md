# Forgia della Cavalcatura — Configuratore Nightmare

Configuratore per le cavalcature Nightmare di **UO Italia Reborn**. Permette di
selezionare una creatura, incastonare pietre magiche negli slot disponibili e
vedere in anteprima le statistiche risultanti, con radar di confronto base/build
e una tabella comparativa di tutte le creature.

## Avvio

Serve [Node.js](https://nodejs.org/) (versione 18 o superiore).

```bash
npm install
npm run dev
```

Poi apri l'indirizzo che Vite stampa in console (di norma http://localhost:5173).

Per una build di produzione:

```bash
npm run build      # genera la cartella dist/
npm run preview    # anteprima locale della build
```

## Struttura

```
configuratore-nightmare/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx          entry point React
    ├── App.jsx           tutto il configuratore (dati + UI)
    └── assets/           immagini creature (PNG con sfondo trasparente)
```

## Dati

Creature e pietre sono definite in cima ad `App.jsx` negli array `CREATURE` e
`PIETRE`. Sono isolati apposta: in futuro si possono sostituire con un import da
CSV senza toccare la UI.

### Creature (`CREATURE`)

Ogni creatura ha: `id`, `nome`, `tier` (Standard/Pro/Epico), `img` (chiave in
`IMG`) e le statistiche base **senza pietre** (`str`, `dex`, `int`, `hits`,
`mana`, `armatura`, `danno`, `elem`).

Per aggiungere una creatura: metti il PNG in `src/assets/`, importalo in cima ad
`App.jsx`, aggiungilo all'oggetto `IMG` e aggiungi la riga in `CREATURE`.

### Pietre (`PIETRE`)

Ogni pietra ha: `id` (prefisso famiglia + grado, es. `ame3`), `nome`, `slot`
(slot occupati: 1 Antica, 2 Leggendaria, 3 del Mito), colori e `buff` (mappa
stat → valore). Sono raggruppate automaticamente per famiglia in colonne
ordinate per potenza.

## Nota sulle statistiche del Runestag

Le stat del Runestag sono state ricavate a ritroso dalle schermate di gioco, che
mostravano la creatura **con** Ametista del Mito (+900 HP, +30 danno) e Rubino
Antico (+200 armatura) già incastonati. I valori in `CREATURE` sono quindi le
stat *nude*: incastonando quelle due pietre nel configuratore si riottengono
esattamente i numeri visti in gioco.
