const templates=[
 {id:1,name:'New Year 2027 - 1',src:'assets/new-year-2027-1.webp',photo:{x:.5,y:.385,w:.245,h:.245,shape:'circle'}},
 {id:2,name:'New Year 2027 - 2',src:'assets/new-year-2027-2.webp',photo:{x:.5,y:.385,w:.245,h:.245,shape:'circle'}}
];
const blessingLines=[
 'សូមបួងសួងដល់គុណបុណ្យព្រះរតនត្រ័យ និងវត្ថុស័ក្តិសិទ្ធិក្នុងលោក',
 'តាមបីបាច់ ថែរក្សា និងប្រសិទ្ធពរជ័យ សិរីមង្គល បវរមហាប្រសើរ',
 'ជូនចំពោះ',
 'ក្នុងឱកាសចូលឆ្នាំថ្មី ឆ្នាំសកល ២០២៧ ព.ស ២៥៧០',
 'យើងខ្ញុំសូមបួងសួងដល់គុណបុណ្យ ព្រះរតនត្រ័យ កែវទាំងបី វត្ថុស័ក្តិសិទ្ធិក្នុងលោក',
 'និងទេវតាឆ្នាំថ្មី សូមប្រោសព្រំសព្ទសាធុការពរ សិរីសួស្តី ជ័យមង្គលវិបុលសុខ',
 'បវរមហាប្រសើរថ្លៃថ្លាជូនចំពោះ',
 'ព្រមទាំងបុត្រាបុត្រី សូមបានប្រកបនូវពុទ្ធពរទាំងបួនប្រការគឺ អាយុ វណ្ណៈ សុខៈ ពលៈ',
 'កុំបីឃ្លៀងឃ្លាតឡើយ ។',
 'សូមគោរពជូនពរពី'
];
let lang='km',chosen=null,photoImage=null,photoFileName='';
const $=id=>document.getElementById(id); const canvas=$('previewCanvas'),ctx=canvas.getContext('2d');

const words={
 km:{choose:'ជ្រើសរើសម៉ូដ',supportNav:'គាំទ្រ',tag:'សារជូនពរផ្ទាល់ខ្លួន · 2027',title:'បង្កើតសារជូនពរឆ្នាំថ្មីរបស់អ្នក។',sub:'ជ្រើសរើសម៉ូដ បន្ថែមរូបថត និងឈ្មោះ រួចទាញយកជារូបភាព។',edit:'កែសម្រួលលិខិតជូនពរ',empty:'សូមជ្រើសរើសម៉ូដដើម្បីចាប់ផ្តើម',step:'បំពេញព័ត៌មានងាយៗ',photo:'រូបថតអ្នកដែលត្រូវជូនពរ',upload:'បញ្ចូលរូបថត',recipient:'នាម និងគោត្តនាមអ្នកទទួលពរ',recipientPosition:'មុខតំណែងអ្នកទទួលពរ (ជាជម្រើស)',sender:'នាម និងគោត្តនាមអ្នកជូនពរ',senderPosition:'មុខតំណែងអ្នកជូនពរ (ជាជម្រើស)',note:'🔒 រូបថតរបស់អ្នកត្រូវបានដំណើរការនៅក្នុងកម្មវិធីរុករករបស់អ្នក ហើយមិនត្រូវបានផ្ញើទៅម៉ាស៊ីនមេទេ។',download:'ទាញយក JPG',change:'ប្តូរម៉ូដ',preview:'មើលជាមុន',supportTitle:'ពេញចិត្តនឹង KHWishing មែនទេ?',supportText:'អ្នកអាចជួយគាំទ្រសេវាឥតគិតថ្លៃនេះដោយទិញកាហ្វេមួយកែវ។',coffee:'គាំទ្រ KHWishing',qrTitle:'ទិញកាហ្វេមួយកែវជួយគាំទ្រ KHWishing',qrText:'ស្កេន KHQR ខាងក្រោម ប្រសិនបើអ្នកចង់គាំទ្រសេវានេះ។ ការគាំទ្រគឺស្ម័គ្រចិត្តទាំងស្រុង។',qrNote:'ការបរិច្ចាគជាជម្រើស មិនចាំបាច់បង់ប្រាក់ដើម្បីប្រើ KHWishing ទេ。'},
 en:{choose:'Choose a template',supportNav:'Support',tag:'PERSONALIZED WISHING PAPERS · 2027',title:'Create your New Year wishes.',sub:'Choose a design, add a photo and names, then download your image.',edit:'Customize your wishing paper',empty:'Choose a template to get started',step:'Fill in a few details',photo:'Photo of the person receiving wishes',upload:'Upload a photo',recipient:'Recipient full name',recipientPosition:'Recipient position (optional)',sender:'Your full name',senderPosition:'Your position (optional)',note:'🔒 Your photo is processed in your browser and is never uploaded.',download:'Download JPG',change:'Change template',preview:'Live preview',supportTitle:'Enjoying KHWishing?',supportText:'You can support this free service by buying me a coffee.',coffee:'Support KHWishing',qrTitle:'Buy KHWishing a coffee',qrText:'Scan the KHQR code below if you would like to support this service. Support is completely optional.',qrNote:'Support is optional. You never need to pay to use KHWishing.'}
};

function setLanguage(){document.documentElement.lang=lang;document.querySelectorAll('[data-i]').forEach(el=>{const key=el.dataset.i;if(words[lang][key])el.textContent=words[lang][key]});$('language').textContent=lang==='km'?'🇬🇧 English':'🇰🇭 ខ្មែរ';$('recipient').placeholder=lang==='km'?'បញ្ចូលនាម និងគោត្តនាម...':'Enter recipient full name...';$('recipientPosition').placeholder=lang==='km'?'បញ្ចូលមុខតំណែង...':'Enter recipient position...';$('sender').placeholder=lang==='km'?'បញ្ចូលនាម និងគោត្តនាម...':'Enter your full name...';$('senderPosition').placeholder=lang==='km'?'បញ្ចូលមុខតំណែង...':'Enter your position...';}
$('language').addEventListener('click',()=>{lang=lang==='km'?'en':'km';setLanguage()});
function renderTemplates(){const grid=$('templateGrid');grid.innerHTML='';templates.forEach(t=>{const b=document.createElement('button');b.className='template-card'+(chosen?.id===t.id?' active':'');b.innerHTML=`<div class="template-image"><img src="${t.src}" alt="${t.name}"><span class="select-mark">${chosen?.id===t.id?'✓':'↗'}</span></div><div class="template-meta"><strong>${t.name}</strong><span>${chosen?.id===t.id?'Selected':'2027 Edition'}</span></div>`;b.addEventListener('click',()=>selectTemplate(t));grid.appendChild(b)})}
function selectTemplate(t){chosen=t;$('empty').hidden=true;$('editorLayout').hidden=false;$('selectedName').textContent=t.name;renderTemplates();drawPreview();$('editor').scrollIntoView({behavior:'smooth',block:'start'})}
function drawCentered(text,y,size,color='#ffe0a0',weight=500){
 if(!text)return;
 ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.font=`${weight} ${size}px "Kantumruy Pro", sans-serif`;
 ctx.fillStyle=color;ctx.shadowColor='rgba(0,0,0,.20)';ctx.shadowBlur=1.5;
 ctx.fillText(text,canvas.width/2,y);ctx.restore();
}
function wrapKhmer(text,maxWidth,font){
 ctx.save();ctx.font=font;
 const words=String(text).trim().split(/\s+/).filter(Boolean),lines=[];
 let line='';
 for(const word of words){
  const test=line?line+' '+word:word;
  if(ctx.measureText(test).width>maxWidth&&line){lines.push(line);line=word;}
  else line=test;
 }
 if(line)lines.push(line);
 ctx.restore();return lines;
}
function drawParagraph(text,y,size,maxWidth,lineHeight,color='#f7e6c5',weight=400){
 const font=`${weight} ${size}px "Kantumruy Pro", sans-serif`;
 const lines=wrapKhmer(text,maxWidth,font);
 ctx.save();ctx.font=font;ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.fillStyle=color;ctx.shadowColor='rgba(0,0,0,.18)';ctx.shadowBlur=1;
 lines.forEach((line,i)=>ctx.fillText(line,canvas.width/2,y+i*lineHeight));
 ctx.restore();return y+lines.length*lineHeight;
}
function drawWishingText(){
 const w=canvas.width,h=canvas.height,max=w*.88;
 // Canvas is exported at 1400px wide and displayed at roughly 590px on mobile.
 // These sizes intentionally render substantially larger than the previous build.
 const headerSize=38, headerLine=53;
 const recipientSize=38, bodyLineFactor=1.48;
 let hy=h*.145;
 hy=drawParagraph(blessingLines[0],hy,headerSize,max,headerLine,'#ffe0a0',600);
 hy=drawParagraph(blessingLines[1],hy+4,headerSize,max,headerLine,'#ffe0a0',600);
 drawCentered(blessingLines[2],hy+headerLine*.12,headerSize*1.05,'#ffd27a',700);

 // Recipient details begin below the complete circular portrait frame.
 let y=h*.555;
 const recipient=$('recipient').value.trim()||'នាម និងគោត្តនាម';
 drawCentered(recipient,y,recipientSize,'#ffd27a',700);
 y+=recipientSize*1.55;
 const recipientPosition=$('recipientPosition').value.trim();
 if(recipientPosition){drawCentered(recipientPosition,y,30,'#f7e6c5',500);y+=42;}

 // Main blessing is wrapped without horizontal squeezing. Calculate its
 // required height first, then use a consistent readable size for the block.
 const recipientText=$('recipient').value.trim()||'នាម និងគោត្តនាម';
 const paragraphs=[
  blessingLines[3],
  blessingLines[4],
  blessingLines[5],
  blessingLines[6]+' '+recipientText,
  blessingLines[7],
  blessingLines[8]
 ];
 const availableBottom=h*.925;
 let bodySize=29, bodyLine=bodySize*bodyLineFactor, gap=12;
 let measured;
 for(let attempt=0;attempt<4;attempt++){
  bodyLine=bodySize*bodyLineFactor;
  measured=paragraphs.map(p=>wrapKhmer(p,max,`400 ${bodySize}px "Kantumruy Pro", sans-serif`));
  const count=measured.reduce((n,lines)=>n+lines.length,0);
  const estimated=count*bodyLine+(paragraphs.length-1)*gap+110;
  if(y+estimated<=availableBottom)break;
  bodySize-=2;gap=Math.max(7,gap-1);
 }
 bodyLine=bodySize*bodyLineFactor;
 paragraphs.forEach((paragraph,i)=>{
  y=drawParagraph(paragraph,y,bodySize,max,bodyLine,'#f7e6c5',400);
  y+=gap;
 });
 y+=5;
 drawCentered(blessingLines[9],y,bodySize,'#f7e6c5',500);
 y+=bodyLine*1.05;
 drawCentered($('sender').value.trim()||'នាម និងគោត្តនាម',y,bodySize+3,'#ffd27a',700);
 y+=bodyLine*.95;
 const senderPosition=$('senderPosition').value.trim();
 if(senderPosition)drawCentered(senderPosition,y,bodySize,'#f7e6c5',500);
}
async function drawPreview(){if(!chosen)return;$('download').disabled=true;await document.fonts.ready;const bg=new Image();bg.src=chosen.src;await new Promise((res,rej)=>{bg.onload=res;bg.onerror=rej});const scale=1400/bg.width;canvas.width=Math.round(bg.width*scale);canvas.height=Math.round(bg.height*scale);ctx.clearRect(0,0,canvas.width,canvas.height);ctx.drawImage(bg,0,0,canvas.width,canvas.height);if(photoImage){const p=chosen.photo,x=p.x*canvas.width,y=p.y*canvas.height,w=p.w*canvas.width,h=p.h*canvas.height;ctx.save();if(p.shape==='circle'){ctx.beginPath();ctx.ellipse(x,y,w/2,h/2,0,0,Math.PI*2);ctx.clip()}else{ctx.beginPath();ctx.roundRect(x-w/2,y-h/2,w,h,12);ctx.clip()}const ar=photoImage.width/photoImage.height;let sw=photoImage.width,sh=photoImage.height;if(ar>w/h)sw=photoImage.height*w/h;else sh=photoImage.width/(w/h);ctx.drawImage(photoImage,(photoImage.width-sw)/2,(photoImage.height-sh)/2,sw,sh,x-w/2,y-h/2,w,h);ctx.restore()}drawWishingText();$('download').disabled=false}
$('photo').addEventListener('change',e=>{const f=e.target.files?.[0];if(!f||!f.type.startsWith('image/'))return;photoFileName=f.name;$('uploadName').textContent=f.name;const url=URL.createObjectURL(f);const im=new Image();im.onload=()=>{photoImage=im;drawPreview();URL.revokeObjectURL(url)};im.src=url});['recipient','recipientPosition','sender','senderPosition'].forEach(id=>$(id).addEventListener('input',drawPreview));
$('download').addEventListener('click',()=>{if(!chosen)return;const out=document.createElement('canvas');out.width=canvas.width*1.5;out.height=canvas.height*1.5;const c=out.getContext('2d');c.imageSmoothingQuality='high';c.drawImage(canvas,0,0,out.width,out.height);const a=document.createElement('a');a.download=`KHWishing-New-Year-2027-${chosen.id}.jpg`;a.href=out.toDataURL('image/jpeg',.94);a.click()});
$('changeTemplate').addEventListener('click',()=>{chosen=null;photoImage=null;$('photo').value='';$('uploadName').textContent=words[lang].upload;$('recipient').value='';$('recipientPosition').value='';$('sender').value='';$('senderPosition').value='';$('editorLayout').hidden=true;$('empty').hidden=false;renderTemplates();$('templates').scrollIntoView({behavior:'smooth'})});

const supportDialog=$('supportDialog');
$('openSupport').addEventListener('click',()=>{supportDialog.hidden=false;$('closeSupport').focus();});
$('closeSupport').addEventListener('click',()=>{supportDialog.hidden=true;$('openSupport').focus();});
supportDialog.addEventListener('click',e=>{if(e.target===supportDialog){supportDialog.hidden=true;$('openSupport').focus();}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!supportDialog.hidden){supportDialog.hidden=true;$('openSupport').focus();}});
setLanguage();renderTemplates();
