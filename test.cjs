const fs=require('node:fs'),assert=require('node:assert/strict');
const raw=fs.readFileSync('dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const {samples,parseDNA,scoreDNA,noteGain,render,wavPCM,species,matches,compareScore,newick,treeVersion,ottIds,phylogeny,commonBranch,closer,makeTrial,clipScore,changedNotes,differenceScore,excerptMatches}=new Function(raw+';return {samples,parseDNA,scoreDNA,noteGain,render,wavPCM,species,matches,compareScore,newick,treeVersion,ottIds,phylogeny,commonBranch,closer,makeTrial,clipScore,changedNotes,differenceScore,excerptMatches}')();
assert.equal(parseDNA('>a\n Ac tG \ntN'),'ACTGTN');
for(const bad of ['','NNN','ACTU','>a\nAA\n>b\nTT','A'.repeat(769)])assert.throws(()=>parseDNA(bad));
assert.deepEqual(samples.slice(0,4).map(s=>s.id),["NC_012920.1","NC_001601.1","NC_000932.1","NC_060925.1"]);
assert.equal(scoreDNA(samples[0].dna).notes[0].pitch,6);
assert.equal(scoreDNA(samples[3].dna).notes[0].pitch,2);
assert.throws(()=>parseDNA('AC?'),/position 3/);
assert.equal(samples.length,20);
assert.equal(new Set(samples.map(s=>s.id)).size,20);
assert.equal(new Set(samples.map(s=>s.key)).size,20);
for(const s of samples){
 assert.match(s.dna,/^[ACGT]{192}$/);
 assert.equal(parseDNA(s.dna).length,192);
 const song=scoreDNA(s.dna);assert.equal(song.notes.length,64);
 const data=render(song), bytes=wavPCM(data);
 assert.deepEqual(bytes,wavPCM(render(song)));
 let peak=0, rms=0;
 for(const x of data.L){peak=Math.max(peak,Math.abs(x));rms+=x*x}
 assert.ok(peak>.3 && peak<1);
 console.log(s.key,song.duration.toFixed(2),peak.toFixed(3),Math.sqrt(rms/data.L.length).toFixed(3));
 if(process.argv[2]) fs.writeFileSync(process.argv[2]+'/'+s.key+'.wav',bytes);
}

assert.equal(species.length,12);
assert.equal(new Set(species.map(s=>s.id)).size,12);
assert.equal(matches(species[0],species[1]),174);
assert.equal(matches(species[0],species[5]),141);
assert.equal(matches(species[7],species[8]),185);
for(const a of species){
 assert.match(a.dna,/^[ACGT]{192}$/);
 assert.equal(a.to-a.from+1,192);
 for(const b of species){
   const ab=compareScore([a,b]), solo=compareScore([a,b],'aOnly');
   assert.equal(ab.notes.length,384);
   assert.equal(ab.notes.filter(n=>n.differs).length,2*(192-matches(a,b)));
   assert.equal(solo.notes.length,192);
   for(let i=0;i<192;i++){
     const j=32*Math.floor(i/16)+i%16;
     assert.equal(ab.notes[j].pitch,solo.notes[i].pitch);
     assert.equal(ab.notes[j].pos,i);
     assert.equal(ab.notes[j+16].pos,i);
     assert.equal(ab.notes[j].pitch!==ab.notes[j+16].pitch,ab.notes[j].differs);
   }
 }
 const preview=render(compareScore([a,species[0]],'aOnly'),'bell',false);
 assert.ok(preview.L.some(x=>x>.15));
}
console.log('Verified 12 species and 144 ordered playback combinations.');

const treeSource=JSON.parse(fs.readFileSync('data/opentree.json','utf8'));
assert.equal(treeVersion,treeSource.synth_id);
assert.deepEqual(ottIds,treeSource.request.ott_ids);
assert.equal(newick,treeSource.result.newick);
assert.deepEqual(treeSource.result.broken,{});
assert.deepEqual(phylogeny.ids.slice().sort((a,b)=>a-b),species.map((_,i)=>i));
assert.equal(closer(0,1,3),null); // Two Pan species have the same common ancestor with humans.
assert.equal(closer(0,1,2),1);
assert.equal(closer(7,11,8),2);
assert.equal(closer(5,6,0),1);
assert.equal(closer(9,10,11),1);
assert.deepEqual(changedNotes([species[0],species[1]],0),[6,14]);
assert.equal(differenceScore([species[0],species[1]],7,94).notes.length,8);
let resolved=0,equal=0;
for(let i=0;i<12;i++){
 for(let j=0;j<12;j++){
  if(i===j)continue;
  for(let k=0;k<12;k++){
   if(i===k||j===k)continue;
   const a=commonBranch(i,j),b=commonBranch(i,k),choice=closer(i,j,k);
   if(a===b){assert.equal(choice,null);equal++}
   else{
    const smaller=choice===1?a:b,larger=choice===1?b:a;
    assert.ok(smaller.ids.length<larger.ids.length&&smaller.ids.every(v=>larger.ids.includes(v)));
    assert.equal(closer(i,k,j),3-choice);resolved++;
   }
  }
 }
 for(let offset=0;offset<192;offset+=32){
   const score=clipScore(i,offset,94);
   assert.equal(score.notes.map(n=>n.group).join(''),species[i].dna.slice(offset,offset+32));
   assert.equal(score.notes[0].at,0);assert.equal(score.notes.length,32);
   const audio=render(score,'bell',false);
   assert.ok(audio.L.some(v=>v>.1)&&audio.R.every(Number.isFinite));
   assert.equal(excerptMatches(i,i,offset,32),32);
 }
 for(let seed=0;seed<128;seed++){
   const q=makeTrial(i,()=>seed/128);
   assert.equal(q.ids[0],i);assert.equal(new Set(q.ids).size,3);
   assert.ok(q.near===1||q.near===2);
   assert.equal(q.near,closer(...q.ids));assert.equal(q.offset%32,0);
 }
}
assert.equal(resolved+equal,1320);
console.log('Ordered triples with a closer relative:',resolved,'Excluded ties:',equal);

// The 20 unmodified reference samples collectively cover the 64 complete triplets.
const signatures=new Map(), oldSignatures=new Set();
for(const sample of samples){
 const song=scoreDNA(sample.dna);
 let nextOnset=0;
 for(const n of song.notes){
  const [a,b,c]=Array.from(n.group,base=>'ACTG'.indexOf(base));
  assert.equal(n.pitch,2*a+b);
  assert.equal(n.at,nextOnset*song.unit);
  assert.equal(n.len,[2,2,1,3][c]*song.unit);
  assert.equal(n.vel,[.84,.59,.72,1][c]);
  assert.equal(n.short,b>=2);
  nextOnset+=[2,2,1,3][c];
  oldSignatures.add([n.pitch,n.len,n.vel].join('/'));
  signatures.set(n.group,[n.pitch,n.len,n.vel,n.short].join('/'));
 }
}
assert.equal(oldSignatures.size,40);
assert.equal(signatures.size,64);
assert.equal(new Set(signatures.values()).size,64);
for(const mode of ['bell','felt','harp']){
 const [long,short]=['CAC','ATC'].map(group=>render(scoreDNA(group),mode,false).L);
 assert.equal(long.length,short.length);
 assert.deepEqual(long.slice(0,2200),short.slice(0,2200));
 const energy=wave=>wave.slice(3900,5300).reduce((total,x)=>total+x*x,0);
 assert.ok(energy(short)<.25*energy(long));
}
for(const a of species)for(const b of species)for(let i=0;i<12;i++){
 const song=differenceScore([a,b],i,94);
 for(let j=0;j<song.notes.length;j+=2){
  assert.equal(noteGain(song,song.notes[j],j),noteGain(song,song.notes[j+1],j+1));
 }
}
console.log('All 64 triplet scores are distinct. Isolated A/B notes have equal gain.');

// Check both tables in order. Several accessions occur twice at different coordinates.
const readme = fs.readFileSync('README.md', 'utf8');
const sourceLinks = [...readme.matchAll(/\]\(https:\/\/www\.ncbi\.nlm\.nih\.gov\/nuccore\/(NC_\d+\.\d+)\?from=(\d+)&to=(\d+)&report=fasta\)/g)];
assert.deepEqual(
  sourceLinks.map(([, id, start, end]) => [id, Number(start), Number(end)]),
  [...samples.map(s => [s.id, 1, s.dna.length]), ...species.map(s => [s.id, s.from, s.to])]
);
console.log('All 32 README source links match the embedded accessions and intervals.');
