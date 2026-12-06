// Render index.html frame-by-frame to MP4 (deterministic: setTime(t) per frame), add SFX, mix voice-over.
// usage: node render.js <out.mp4> [--subs=0|1] [--audio=voiceover.mp3] [--workers=4] [--fps=30]
// preview one frame: open index.html?t=12.5  (add &subs=1 to see burned subtitles)
const {chromium}=require('playwright');const {spawn,execFileSync}=require('child_process');const path=require('path');const fs=require('fs');
const args=Object.fromEntries(process.argv.slice(3).map(a=>a.replace(/^--/,'').split('=')));
const OUT=path.resolve(process.argv[2]),SUBS=args.subs??'1',W=+(args.workers||4),FPS=+(args.fps||30);
fs.mkdirSync(path.dirname(OUT),{recursive:true});
const dir=path.join(__dirname,'build',path.basename(OUT,'.mp4'));fs.mkdirSync(dir,{recursive:true});
const URL='file://'+path.join(__dirname,'index.html')+'?subs='+SUBS;
(async()=>{
  const b=await chromium.launch({args:['--allow-file-access-from-files']});
  const p0=await b.newPage({viewport:{width:1080,height:1920}});await p0.goto(URL);
  const info=await p0.evaluate(()=>({D:window.DURATION,clicks:window.CLICKS,segs:window.SEGSTARTS}));await p0.close();
  const N=Math.ceil(info.D*FPS);
  await Promise.all([...Array(W)].map(async(_,i)=>{
    const a=Math.floor(N*i/W),e=Math.floor(N*(i+1)/W);
    const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',FPS,'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p','-r',FPS,`${dir}/seg${i}.mp4`],{stdio:['pipe','inherit','inherit']});
    const p=await b.newPage({viewport:{width:1080,height:1920}});await p.goto(URL);await p.evaluate(()=>document.fonts.ready);
    for(let f=a;f<e;f++){await p.evaluate(t=>setTime(t),f/FPS);const buf=await p.screenshot({type:'jpeg',quality:94});
      if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));
      if(i===0&&(f-a)%300===0)console.log(`frame ${f-a}/${e-a}`);}
    ff.stdin.end();await new Promise(r=>ff.on('close',r));
  }));
  await b.close();
  fs.writeFileSync(`${dir}/list.txt`,[...Array(W)].map((_,i)=>`file 'seg${i}.mp4'`).join('\n'));
  execFileSync('ffmpeg',['-v','error','-y','-f','concat','-safe','0','-i',`${dir}/list.txt`,'-c','copy',`${dir}/video.mp4`]);
  // SFX track
  const ev=[...info.segs.slice(1).map(t=>['whoosh',t-0.25]),...info.clicks.map(t=>['click',t])];
  const inputs=[],fl=[];ev.forEach(([n,t],k)=>{inputs.push('-i',path.join(__dirname,'assets/sfx',n+'.wav'));fl.push(`[${k}]adelay=${Math.max(0,Math.round(t*1000))}:all=1[a${k}]`)});
  fl.push(ev.map((_,k)=>`[a${k}]`).join('')+`amix=inputs=${ev.length}:normalize=0,apad=whole_dur=${info.D.toFixed(2)}[sfx]`);
  execFileSync('ffmpeg',['-v','error','-y',...inputs,'-filter_complex',fl.join(';'),'-map','[sfx]','-ar','48000',`${dir}/sfx.wav`]);
  const am=args.audio?['-i',path.resolve(args.audio),'-filter_complex','[1]volume=0.35[s];[2]volume=1[v];[s][v]amix=inputs=2:normalize=0:duration=longest[a]','-map','0:v','-map','[a]']:['-map','0:v','-map','1:a'];
  execFileSync('ffmpeg',['-v','error','-y','-i',`${dir}/video.mp4`,'-i',`${dir}/sfx.wav`,...(args.audio?['-i',path.resolve(args.audio)]:[]),...(args.audio?am.slice(2):am),'-c:v','copy','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',OUT]);
  console.log('done',OUT);
})();
