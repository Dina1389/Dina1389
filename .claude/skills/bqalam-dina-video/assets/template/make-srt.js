// Writes an SRT from timeline.js.  usage: node make-srt.js [output/video-ar.srt]
const {SUBCUES}=require('./timeline.js');const fs=require('fs');const path=require('path');
const out=path.resolve(process.argv[2]||path.join(__dirname,'output','video-ar.srt'));fs.mkdirSync(path.dirname(out),{recursive:true});
const f=t=>{const h=Math.floor(t/3600),m=Math.floor(t%3600/60),s=Math.floor(t%60),ms=Math.round((t%1)*1000)%1000;return [h,m,s].map(x=>String(x).padStart(2,'0')).join(':')+','+String(ms).padStart(3,'0')};
fs.writeFileSync(out,SUBCUES.map((c,i)=>{const n=SUBCUES[i+1];const e=Math.min(c.b+0.15,n?n.a-0.02:c.b+0.15);return (i+1)+'\n'+f(c.a)+' --> '+f(e)+'\n'+c.text+'\n'}).join('\n'));
console.log('wrote',out,SUBCUES.length,'cues');
