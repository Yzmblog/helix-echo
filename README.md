# Helix Echo · 碱基回响

Open `dist/index.html` in a modern browser. The standalone page generates stereo audio locally, with no build step or required server. English is the default. The language switch remembers your preference. User input stays in the browser.

## Compare species

Choose two mammals. **A then B** alternates the same 16 positions for each species before moving on. The transport buttons skip by phrase. **A only** and **B only** play one species continuously. **Blind listen** picks a different B and conceals its identity, scores and difference markers until you reveal it. WAV export uses the current mode and settings after reveal.

Every A, C, T or G plays D4, E4, A4 or B4 respectively. Timing, accents and gain use the same rules for all species. No accompaniment is added in this mode. The percentage is the number of matching pitches at corresponding positions divided by 192. This is also the fraction of matching bases by construction. Perceived resemblance can differ. A short mitochondrial segment alone cannot establish evolutionary relationships.

## Sources

Each clip is the first 192 bases of the mitochondrial cytochrome c oxidase subunit I (COX1) coding sequence as annotated in NCBI RefSeq. Intervals are one-based and inclusive. Each embedded string was checked against a separate FASTA request for its exact interval. No padding or substitutions were made. Select **View both sequences** in the app to inspect differences.

| Species | Scientific name | RefSeq interval |
| --- | --- | --- |
| Human | *Homo sapiens* | [NC_012920.1 5904–6095](https://www.ncbi.nlm.nih.gov/nuccore/NC_012920.1?from=5904&to=6095&report=fasta) |
| Chimpanzee | *Pan troglodytes* | [NC_001643.1 5321–5512](https://www.ncbi.nlm.nih.gov/nuccore/NC_001643.1?from=5321&to=5512&report=fasta) |
| Western gorilla | *Gorilla gorilla gorilla* | [NC_011120.1 5326–5517](https://www.ncbi.nlm.nih.gov/nuccore/NC_011120.1?from=5326&to=5517&report=fasta) |
| Bonobo | *Pan paniscus* | [NC_001644.1 5322–5513](https://www.ncbi.nlm.nih.gov/nuccore/NC_001644.1?from=5322&to=5513&report=fasta) |
| Sumatran orangutan | *Pongo abelii* | [NC_002083.1 5342–5533](https://www.ncbi.nlm.nih.gov/nuccore/NC_002083.1?from=5342&to=5533&report=fasta) |
| House mouse | *Mus musculus* | [NC_005089.1 5328–5519](https://www.ncbi.nlm.nih.gov/nuccore/NC_005089.1?from=5328&to=5519&report=fasta) |
| Brown rat | *Rattus norvegicus* | [NC_001665.2 5323–5514](https://www.ncbi.nlm.nih.gov/nuccore/NC_001665.2?from=5323&to=5514&report=fasta) |
| Blue whale | *Balaenoptera musculus* | [NC_001601.1 5779–5970](https://www.ncbi.nlm.nih.gov/nuccore/NC_001601.1?from=5779&to=5970&report=fasta) |
| Fin whale | *Balaenoptera physalus* | [NC_001321.1 5782–5973](https://www.ncbi.nlm.nih.gov/nuccore/NC_001321.1?from=5782&to=5973&report=fasta) |
| Dog | *Canis lupus familiaris* | [NC_002008.4 5349–5540](https://www.ncbi.nlm.nih.gov/nuccore/NC_002008.4?from=5349&to=5540&report=fasta) |
| Cat | *Felis catus* | [NC_001700.1 6216–6407](https://www.ncbi.nlm.nih.gov/nuccore/NC_001700.1?from=6216&to=6407&report=fasta) |
| Cattle | *Bos taurus* | [NC_006853.1 5687–5878](https://www.ncbi.nlm.nih.gov/nuccore/NC_006853.1?from=5687&to=5878&report=fasta) |

## Sequence player

The four original reference excerpts and custom DNA use a separate mapping with three bases per note. Custom input accepts a single FASTA record or raw DNA up to 768 bases. The help dialog explains rests, pitch and timing.

## Checks

Run `node test.cjs` from the project root. The tests cover input validation, deterministic audio, the original samples, the 12 COX1 tracks and all ordered comparison combinations. No packages are required. The Git tag `before-homologs` preserves the previous bilingual player.
