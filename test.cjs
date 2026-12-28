const fs=require('node:fs'),assert=require('node:assert/strict');
const raw=fs.readFileSync('dist/index.html','utf8').split('<script>')[1].split('</script>')[0];
const {samples,parseDNA,scoreDNA,render,wavPCM}=new Function(raw+';return {samples,parseDNA,scoreDNA,render,wavPCM}')();
assert.equal(parseDNA('>a\n Ac tG \ntN'),'ACTGTN');
for(const bad of ['','NNN','ACTU','>a\nAA\n>b\nTT','A'.repeat(769)])assert.throws(()=>parseDNA(bad));
assert.deepEqual(samples.map(s=>s.id),["NC_012920.1","NC_001601.1","NC_000932.1","NC_060925.1"]);
assert.equal(scoreDNA(samples[0].dna).notes[0].pitch,6);
assert.equal(scoreDNA(samples[3].dna).notes[0].pitch,2);
assert.throws(()=>parseDNA('AC?'),/position 3/);
for(const s of samples){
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
