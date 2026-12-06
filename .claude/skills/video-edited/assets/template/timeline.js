// Single source of truth: the voice-over script, split into segments (scenes) and cues (sentences).
// Until a real voice-over exists, timing is ESTIMATED (11 chars/s + pauses).
// scripts/sync_voiceover.py fills CUE_TIMES ([[start,end],...] one per cue, in order) and AUDIO_DURATION.
const SEGMENTS = [
  {id:'hook', title:'Hook', cues:[
    'عندك أداة تستخدمها كل يوم داخل Claude؟',
    'الحين تقدر تحولها لتطبيق على جهازك بضغطة وحدة!'
  ]},
  {id:'step1', title:'Step 1', cues:[
    'أول شي، افتح الـ Artifact اللي تبيه.',
    'اضغط على زر Share فوق،',
    'وبعدها اختر Install as app.'
  ]},
  {id:'benefits', title:'Benefits', cues:[
    'وكذا صار عندك تطبيق مستقل:',
    'أيقونة خاصة، نافذة لحاله، ويفتح بسرعة.'
  ]},
  {id:'outro', title:'Outro', cues:[
    'جربها وقول لي في التعليقات وش أول أداة بتحولها!',
    'تابعني عشان يوصلك كل جديد. بقلم دينا.'
  ]}
];
const CUE_TIMES = null;      // filled by sync_voiceover.py
const AUDIO_DURATION = null; // filled by sync_voiceover.py

(function build(){
  const RATE=11, PAUSE=0.35, SEG_GAP=0.5, LEAD=0.4;
  let t=LEAD, k=0;
  for(const s of SEGMENTS){
    s.start=t; s.cueT=[];
    for(const c of s.cues){
      let a,b;
      if(CUE_TIMES){[a,b]=CUE_TIMES[k];} else {a=t;b=t+c.replace(/\s+/g,' ').length/RATE;}
      s.cueT.push([a,b]); t=b+PAUSE; k++;
    }
    s.end=CUE_TIMES? s.cueT[s.cueT.length-1][1]+0.3 : t+SEG_GAP-PAUSE;
    if(!CUE_TIMES) t=s.end;
  }
  for(let i=0;i<SEGMENTS.length;i++){const s=SEGMENTS[i];s.start=i===0?0:Math.min(s.start,s.cueT[0][0]-0.25);}
  for(let i=0;i<SEGMENTS.length-1;i++) SEGMENTS[i].end=SEGMENTS[i+1].start;
  const last=SEGMENTS[SEGMENTS.length-1];
  last.end=Math.max(last.end+2.2, AUDIO_DURATION? AUDIO_DURATION+0.5 : 0);
})();
const DURATION = SEGMENTS[SEGMENTS.length-1].end;
// Subtitle cues: lines longer than 62 chars are split in two (comma/colon/space near the middle).
const SUBCUES=[];
for(const s of SEGMENTS) s.cues.forEach((c,j)=>{
  const [a,b]=s.cueT[j];
  if(c.length<=62){SUBCUES.push({a,b,text:c});return;}
  const mid=c.length/2; let best=-1,bd=1e9;
  for(let i=0;i<c.length;i++){ if(c[i]==='،'||c[i]===':'||c[i]===','){const d=Math.abs(i-mid)*0.6; if(d<bd){bd=d;best=i+1}} else if(c[i]===' '){const d=Math.abs(i-mid)+8; if(d<bd){bd=d;best=i}} }
  const x=c.slice(0,best).trim(), y=c.slice(best).trim(), m=a+(b-a)*x.length/(x.length+y.length);
  SUBCUES.push({a,b:m,text:x}); SUBCUES.push({a:m,b,text:y});
});
if(typeof module!=='undefined') module.exports={SEGMENTS,DURATION,SUBCUES};
