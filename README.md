# Helix Echo · 碱基回响

Open `dist/index.html` in a modern browser. The standalone page generates stereo audio locally, with no build step or required server. English is the default. The language switch remembers your preference. User input stays in the browser.

## Sequence player

The default player contains 20 clips from 19 species. Click the track title to switch samples, or select a card below the player. Each clip uses positions 1–192 of its own NCBI record. These positions can belong to different genomic regions across species. Use **Compare species** for the matched COX1 excerpts.

Each note comes from three bases. The first two select pitch and the third sets timing and emphasis. With A, C, T, G mapped to 0, 1, 2, 3, the scale index is twice the first value plus the second. A middle T or G shortens the sounding note (•), while A or C lets it ring. This separates all 64 complete triplets by pitch, articulation, time interval and emphasis without changing the beat grid. The three-base grouping is musical and independent of a biological reading frame. Custom input accepts one FASTA record or raw DNA up to 768 bases.

| Sample | NCBI RefSeq, bases 1–192 |
| --- | --- |
| Human mitochondria | [NC_012920.1](https://www.ncbi.nlm.nih.gov/nuccore/NC_012920.1?from=1&to=192&report=fasta) |
| Blue whale | [NC_001601.1](https://www.ncbi.nlm.nih.gov/nuccore/NC_001601.1?from=1&to=192&report=fasta) |
| Thale cress | [NC_000932.1](https://www.ncbi.nlm.nih.gov/nuccore/NC_000932.1?from=1&to=192&report=fasta) |
| Human telomere | [NC_060925.1](https://www.ncbi.nlm.nih.gov/nuccore/NC_060925.1?from=1&to=192&report=fasta) |
| Chimpanzee | [NC_001643.1](https://www.ncbi.nlm.nih.gov/nuccore/NC_001643.1?from=1&to=192&report=fasta) |
| Dog | [NC_002008.4](https://www.ncbi.nlm.nih.gov/nuccore/NC_002008.4?from=1&to=192&report=fasta) |
| Cat | [NC_001700.1](https://www.ncbi.nlm.nih.gov/nuccore/NC_001700.1?from=1&to=192&report=fasta) |
| House mouse | [NC_005089.1](https://www.ncbi.nlm.nih.gov/nuccore/NC_005089.1?from=1&to=192&report=fasta) |
| Chicken | [NC_001323.1](https://www.ncbi.nlm.nih.gov/nuccore/NC_001323.1?from=1&to=192&report=fasta) |
| Zebrafish | [NC_002333.2](https://www.ncbi.nlm.nih.gov/nuccore/NC_002333.2?from=1&to=192&report=fasta) |
| Clawed frog | [NC_001573.1](https://www.ncbi.nlm.nih.gov/nuccore/NC_001573.1?from=1&to=192&report=fasta) |
| Fruit fly | [NC_024511.2](https://www.ncbi.nlm.nih.gov/nuccore/NC_024511.2?from=1&to=192&report=fasta) |
| Honey bee | [NC_001566.1](https://www.ncbi.nlm.nih.gov/nuccore/NC_001566.1?from=1&to=192&report=fasta) |
| Octopus | [NC_006353.1](https://www.ncbi.nlm.nih.gov/nuccore/NC_006353.1?from=1&to=192&report=fasta) |
| Rice | [NC_001320.1](https://www.ncbi.nlm.nih.gov/nuccore/NC_001320.1?from=1&to=192&report=fasta) |
| Maize | [NC_001666.2](https://www.ncbi.nlm.nih.gov/nuccore/NC_001666.2?from=1&to=192&report=fasta) |
| Sunflower | [NC_007977.1](https://www.ncbi.nlm.nih.gov/nuccore/NC_007977.1?from=1&to=192&report=fasta) |
| Ginkgo | [NC_016986.1](https://www.ncbi.nlm.nih.gov/nuccore/NC_016986.1?from=1&to=192&report=fasta) |
| Korean pine | [NC_004677.2](https://www.ncbi.nlm.nih.gov/nuccore/NC_004677.2?from=1&to=192&report=fasta) |
| Baker’s yeast | [NC_001224.1](https://www.ncbi.nlm.nih.gov/nuccore/NC_001224.1?from=1&to=192&report=fasta) |

## Compare species

### Evolution Tree

The interactive tree is the [Open Tree of Life](https://browse.opentreeoflife.org/about/developer-resources) induced subtree for the 12 taxa in the COX1 collection. It uses synthesis **opentree16.1**, taxonomy **3.7draft3**. The [saved response](data/opentree.json) includes the 12 taxonomy IDs in sample order, the exact Newick string, supporting study references, and the API request. The application checks the correspondence between each tip and its scientific name, including the subspecies for dog and western lowland gorilla.

Only branching order is shown. The renderer removes unary nodes, rotates siblings and spaces the tips for legibility. Branch lengths have no time or distance units. The highlighted paths meet at the pair's most recent common ancestor. No ancestral sequences or branch dates are inferred from the audio. Pick A or B, select a tip to hear it and open **Compare melodies** to keep the same pair.

### Melody Comparison

Choose two mammals. **A then B** alternates the same 16 positions for each species before moving on. The transport buttons skip by phrase. **A only** and **B only** play one species continuously. **Together** places A and B on separate stereo sides. The shared grid marks identical pitches once, with different pitches represented by a circle and a diamond. Each bar selects one of the 12 phrases. **Hear differences** plays A and B in order only at the changed positions of that phrase, with added space between pairs. Both notes in each isolated pair use equal gain, independent of playback order. **Blind listen** picks a different B and conceals its identity, scores and difference markers until you reveal it. WAV export uses the current mode and settings after reveal.

Every A, C, T or G plays D4, E4, A4 or B4 respectively. Timing, accents and gain use the same rules for all species. No accompaniment is added in this mode. The percentage is the number of matching pitches at corresponding positions divided by 192. This is also the fraction of matching bases by construction. Perceived resemblance can differ. A short mitochondrial segment alone cannot establish evolutionary relationships.

### Blind Test

Each round shows A and hides B and C. The app samples a reference, a pair that has a strictly closer relative on the displayed tree, and one of the six contiguous 32-base windows of the COX1 excerpt. The clip order B/C is randomized. The three clips use identical timing, sound and gain settings. A closer relative shares a more recent common ancestor with A. Pairs with the same common ancestor are excluded. There is no filter favoring agreement between the tree and the music.

After listening, choose the clip that sounds closer. The result separates your choice, tree proximity, and the count of equal pitches in that window, including possible ties. Only submitted choices are recorded. The history uses local browser storage when available and otherwise stays in memory. The CSV contains the three accessions, one-based COX1 window, sound settings, choice, tree result and matching pitch counts. It contains no custom DNA. These are personal listening observations, not evidence of population-level performance.

### COX1 sources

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

## Checks

Run `node test.cjs` from the project root. The tests cover input validation, deterministic audio, all 20 player samples, the 12 COX1 tracks and all ordered comparison combinations. They also check the tree snapshot, all 1,320 ordered triples of distinct taxa and every possible 32-note listening window. No packages are required. The Git tag `before-homologs` preserves the previous bilingual player.
