# Helix Echo · 碱基回响

Listen to a DNA sequence, compare the same gene across mammals, or try a blind listening test. Helix Echo turns bases into notes using two deterministic mappings. The same sequence and settings always produce the same audio.

Open [`dist/index.html`](dist/index.html) locally in a modern browser. No build, server or API key is needed. Audio is synthesized in the browser, and custom sequences stay on your device. The interface starts in English and remembers your choice of English or Chinese.

[Mapping rules](#how-dna-becomes-music) · [Sequence sources](#sequence-sources) · [Compare species](#compare-species) · [GitHub Pages](#github-pages) · [License](#license)

## How DNA becomes music

The **Sequence player** lets DNA control rhythm and articulation as well as pitch. **Compare species** keeps the beat fixed so a change at one position leaves the rest of the two melodies aligned. These are musical choices, independent of biological translation.

### Sequence player

Pick a track or paste a single FASTA record or raw sequence of up to 768 bases. The player reads left to right in non-overlapping groups of three, starting at the first base. A 192-base sample gives 64 notes. One timing unit is a sixteenth note (`15 / BPM` seconds). The default is 94 BPM.

**Pitch and articulation.** Read the first base down the left and the second across the top. The notes span two octaves of the D major pentatonic scale. A dot (•) marks a short articulation.

| First base ↓ / Second base → | A | C | T | G |
| --- | --- | --- | --- | --- |
| A | D3 | E3 | F♯3 • | A3 • |
| C | F♯3 | A3 | B3 • | D4 • |
| T | B3 | D4 | E4 • | F♯4 • |
| G | E4 | F♯4 | A4 • | B4 • |

The code assigns `A = 0`, `C = 1`, `T = 2`, `G = 3`. The zero-based scale index is `2 × first + second`. A middle A or C holds the note for 91% of the interval before release. A middle T or G releases it after 36%, with a shorter tail. This gives pairs that share a pitch different articulations.

**Rhythm and emphasis.** The third base decides when the next note starts and how strongly this one is played.

| Third base | Units until next note | Base velocity |
| --- | ---: | ---: |
| A | 2 | 0.84 |
| C | 2 | 0.59 |
| T | 1 | 0.72 |
| G | 3 | 1.00 |

Try `CAC ATC CAC ATC` with the backing switched off. All four notes are F♯3, two units apart, with the same base velocity. Listen for the alternating long and short tails. Change the first `ATC` to `ATG` for a stronger note with a longer interval. Together, pitch, articulation, interval and velocity give all 64 complete A/C/T/G triplets distinct scores.

**Accents and backing.** Within each eight-note group, the first note gets a gain multiplier of 1.13 and every even-numbered note gets 0.89. Other notes keep their base velocity. Optional backing uses the first base of the opening triplet to choose a bass note (A → D2, C → B1, T → G1, G → A1), sustained harmony and echoes. It restarts after a rest.

**Custom input.** Whitespace and case are ignored. A triplet containing `N` creates a rest in the melody. Its third base still sets the interval, with two units for an unknown third base. A final group of one or two bases uses A for missing positions during scoring only. The player rejects inputs that produce only rests.

### Compare species and Blind Test

Each base gets one sixteenth note. Every species uses the same mapping, with no backing.

| Base | A | C | T | G |
| --- | --- | --- | --- | --- |
| Pitch | D4 | E4 | A4 | B4 |

The first note of every four has velocity 0.94 and the others use 0.76, followed by the same eight-note accent pattern described above. Each 192-base excerpt forms 12 phrases of 16 notes. **Hear differences** isolates changed positions and plays each A/B pair at equal velocity (0.86), with two units per note and a two-unit gap between pairs.

Because each base has a unique pitch, the displayed percentage is exactly the fraction of matching bases at the same positions. For example, human and chimpanzee match at 174 of 192 positions (90.6%). A listener may hear a different degree of resemblance. The percentage describes this excerpt alone.

See `scoreDNA`, `compareScore`, `differenceScore`, `noteGain` and `render` in [the app source](dist/index.html).

## Sequence sources

All **32 built-in excerpts** come from [NCBI Reference Sequence (RefSeq)](https://www.ncbi.nlm.nih.gov/refseq/). Each link below specifies a versioned accession and a **1-based, inclusive** interval on the forward strand. The app embeds the 192 bases of each excerpt in [`dist/index.html`](dist/index.html). Playback needs no network connection.

| Collection | Selection rule | What you can compare |
| --- | --- | --- |
| [Sequence player](#player-records) | Bases 1–192 of 20 records from 19 species | Musical patterns across mitochondrial, plastid and chromosomal DNA. These regions can contain different genes or noncoding DNA. |
| [Compare species](#cox1-sources) | First 192 coding bases of mitochondrial COX1 in 12 mammals | Corresponding positions within the same gene. The tree and blind test use this same collection. |

**How to verify a clip.** On 2026-12-28, all 32 embedded sequences matched the FASTA returned by NCBI EFetch for their exact intervals, base for base. To repeat the check for human COX1, open [the FASTA for NC_012920.1, bases 5904–6095](https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=nuccore&id=NC_012920.1&seq_start=5904&seq_stop=6095&rettype=fasta&retmode=text). Remove the header line starting with `>` and join the sequence lines. Compare the result with the `dna` field in `species`. The player records are in `samples`. The human mitochondrial player clip uses the same accession but starts at base 1.

### Player records

| Sample | Scientific name | DNA source | RefSeq, bases 1–192 |
| --- | --- | --- | --- |
| Human mitochondria | *Homo sapiens* | Mitochondrion | [NC_012920.1](https://www.ncbi.nlm.nih.gov/nuccore/NC_012920.1?from=1&to=192&report=fasta) |
| Blue whale | *Balaenoptera musculus* | Mitochondrion | [NC_001601.1](https://www.ncbi.nlm.nih.gov/nuccore/NC_001601.1?from=1&to=192&report=fasta) |
| Thale cress | *Arabidopsis thaliana* | Chloroplast | [NC_000932.1](https://www.ncbi.nlm.nih.gov/nuccore/NC_000932.1?from=1&to=192&report=fasta) |
| Human telomere | *Homo sapiens* | Chromosome 1, T2T-CHM13v2.0 | [NC_060925.1](https://www.ncbi.nlm.nih.gov/nuccore/NC_060925.1?from=1&to=192&report=fasta) |
| Chimpanzee | *Pan troglodytes* | Mitochondrion | [NC_001643.1](https://www.ncbi.nlm.nih.gov/nuccore/NC_001643.1?from=1&to=192&report=fasta) |
| Dog | *Canis lupus familiaris* | Mitochondrion | [NC_002008.4](https://www.ncbi.nlm.nih.gov/nuccore/NC_002008.4?from=1&to=192&report=fasta) |
| Cat | *Felis catus* | Mitochondrion | [NC_001700.1](https://www.ncbi.nlm.nih.gov/nuccore/NC_001700.1?from=1&to=192&report=fasta) |
| House mouse | *Mus musculus* | Mitochondrion | [NC_005089.1](https://www.ncbi.nlm.nih.gov/nuccore/NC_005089.1?from=1&to=192&report=fasta) |
| Chicken | *Gallus gallus* | Mitochondrion | [NC_001323.1](https://www.ncbi.nlm.nih.gov/nuccore/NC_001323.1?from=1&to=192&report=fasta) |
| Zebrafish | *Danio rerio* | Mitochondrion | [NC_002333.2](https://www.ncbi.nlm.nih.gov/nuccore/NC_002333.2?from=1&to=192&report=fasta) |
| Clawed frog | *Xenopus laevis* | Mitochondrion | [NC_001573.1](https://www.ncbi.nlm.nih.gov/nuccore/NC_001573.1?from=1&to=192&report=fasta) |
| Fruit fly | *Drosophila melanogaster* | Mitochondrion | [NC_024511.2](https://www.ncbi.nlm.nih.gov/nuccore/NC_024511.2?from=1&to=192&report=fasta) |
| Honey bee | *Apis mellifera ligustica* | Mitochondrion | [NC_001566.1](https://www.ncbi.nlm.nih.gov/nuccore/NC_001566.1?from=1&to=192&report=fasta) |
| Octopus | *Octopus vulgaris* | Mitochondrion | [NC_006353.1](https://www.ncbi.nlm.nih.gov/nuccore/NC_006353.1?from=1&to=192&report=fasta) |
| Rice | *Oryza sativa* | Plastid, Japonica Group | [NC_001320.1](https://www.ncbi.nlm.nih.gov/nuccore/NC_001320.1?from=1&to=192&report=fasta) |
| Maize | *Zea mays* | Chloroplast | [NC_001666.2](https://www.ncbi.nlm.nih.gov/nuccore/NC_001666.2?from=1&to=192&report=fasta) |
| Sunflower | *Helianthus annuus* | Chloroplast | [NC_007977.1](https://www.ncbi.nlm.nih.gov/nuccore/NC_007977.1?from=1&to=192&report=fasta) |
| Ginkgo | *Ginkgo biloba* | Chloroplast | [NC_016986.1](https://www.ncbi.nlm.nih.gov/nuccore/NC_016986.1?from=1&to=192&report=fasta) |
| Korean pine | *Pinus koraiensis* | Chloroplast | [NC_004677.2](https://www.ncbi.nlm.nih.gov/nuccore/NC_004677.2?from=1&to=192&report=fasta) |
| Baker’s yeast | *Saccharomyces cerevisiae* | Mitochondrion, S288c | [NC_001224.1](https://www.ncbi.nlm.nih.gov/nuccore/NC_001224.1?from=1&to=192&report=fasta) |

## Compare species

### Evolution Tree

The interactive tree is the [Open Tree of Life](https://browse.opentreeoflife.org/about/developer-resources) induced subtree for the 12 taxa in the COX1 collection. It uses synthesis **opentree16.1**, taxonomy **3.7draft3**. The [saved response](data/opentree.json) includes the 12 taxonomy IDs in sample order, the exact Newick string, supporting study references, and the API request. The application checks the correspondence between each tip and its scientific name, including the subspecies for dog and western lowland gorilla.

Only branching order is shown. The renderer removes unary nodes, rotates siblings and spaces the tips for legibility. Branch lengths have no time or distance units. The highlighted paths meet at the pair's most recent common ancestor. No ancestral sequences or branch dates are inferred from the audio. Pick A or B, select a tip to hear it and open **Compare melodies** to keep the same pair.

### Melody Comparison

Choose two mammals. **A then B** alternates the same 16 positions for each species before moving on. The transport buttons skip by phrase. **A only** and **B only** play one species continuously. **Together** places A and B on separate stereo sides. The shared grid marks identical pitches once, with different pitches represented by a circle and a diamond. Each bar selects one of the 12 phrases. **Hear differences** plays A and B in order only at the changed positions of that phrase, with added space between pairs. Both notes in each isolated pair use equal gain, independent of playback order. **Blind listen** picks a different B and conceals its identity, scores and difference markers until you reveal it. WAV export uses the current mode and settings after reveal.

### Blind Test

Each round shows A and hides B and C. The app samples a reference, a pair that has a strictly closer relative on the displayed tree, and one of the six contiguous 32-base windows of the COX1 excerpt. The clip order B/C is randomized. The three clips use identical timing, sound and gain settings. A closer relative shares a more recent common ancestor with A. Pairs with the same common ancestor are excluded. There is no filter favoring agreement between the tree and the music.

After listening, choose the clip that sounds closer. The result separates your choice, tree proximity, and the count of equal pitches in that window, including possible ties. Only submitted choices are recorded. The history uses local browser storage when available and otherwise stays in memory. The CSV contains the three accessions, one-based COX1 window, sound settings, choice, tree result and matching pitch counts. It contains no custom DNA. These are personal listening observations, not evidence of population-level performance.

### COX1 sources

Each clip is the first 192 bases of the mitochondrial cytochrome c oxidase subunit I (COX1) coding sequence as annotated in NCBI RefSeq. Intervals are one-based and inclusive. The app compares these sequences directly, without padding, gaps or substitutions. Select **View both sequences** in the app to inspect differences.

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

Run `node test.cjs` from the project root. The tests cover input validation, deterministic audio, all 20 player samples, the 12 COX1 tracks and all ordered comparison combinations. They also check the tree snapshot, all 1,320 ordered triples of distinct taxa and every possible 32-note listening window. The tests also check the 32 README source links against the app’s accessions and coordinates. These checks run offline and do not download FASTA records. No packages are required. The Git tag `before-homologs` preserves the previous bilingual player.

## GitHub Pages

The [Pages workflow](.github/workflows/pages.yml) publishes only `dist/` from a public repository's `main` branch. It runs the tests before uploading the site.

1. Once the repository is public, open **Settings → Pages → Build and deployment** and select **GitHub Actions** as the source.
2. Open **Actions → Deploy Helix Echo to GitHub Pages → Run workflow** and choose `main`. Subsequent pushes to `main` run the workflow automatically.

The deployment summary links to the live site. The default project URL for this repository is `https://yzmblog.github.io/helix-echo/`.

## License

The Helix Echo code and original documentation are available under the [MIT License](LICENSE), copyright © 2026 Yzmblog. The sequence excerpts and the phylogenetic tree retain their original source terms. See [NCBI policies](https://www.ncbi.nlm.nih.gov/home/about/policies/) and the [Open Tree of Life source and study references](data/opentree.json).
