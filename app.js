const templates=[
 {id:1,name:'New Year 2027 - 1',src:'assets/new-year-2027-1.webp',photo:{x:.5,y:.385,w:.218,h:.218,shape:'circle'}},
 {id:2,name:'New Year 2027 - 2',src:'assets/new-year-2027-2.webp',photo:{x:.5,y:.385,w:.218,h:.218,shape:'circle'}},
 {id:3,name:'New Year 2027 - 3',src:'assets/new-year-2027-3.webp',photo:{x:.5,y:.385,w:.218,h:.218,shape:'circle'}},
 {id:4,name:'New Year 2027 - 4',src:'assets/new-year-2027-4.webp',photo:{x:.5,y:.385,w:.218,h:.218,shape:'circle'}}
];
const blessingLines=[
 'សូមបួងសួងដល់គុណបុណ្យព្រះរតនត្រ័យ និងវត្ថុស័ក្តិសិទ្ធិក្នុងលោក',
 'តាមបីបាច់ ថែរក្សា និងប្រសិទ្ធពរជ័យ សិរីមង្គល បវរមហាប្រសើរ',
 'ជូនចំពោះ',
 'ក្នុងឱកាសចូលឆ្នាំថ្មី ឆ្នាំសកល ២០២៧ ព.ស ២៥៧០',
 'យើងខ្ញុំសូមបួងសួងដល់គុណបុណ្យ ព្រះរតនត្រ័យ កែវទាំងបី វត្ថុស័ក្តិសិទ្ធិក្នុងលោក',
 'និងទេវតាឆ្នាំថ្មី សូមប្រោសព្រំសព្ទសាធុការពរ សិរីសួស្តី ជ័យមង្គលវិបុលសុខ',
 'បវរមហាប្រសើរថ្លៃថ្លាជូនចំពោះ',
 'ព្រមទាំងក្រុមគ្រួសារ សូមបានប្រកបនូវពុទ្ធពរទាំងបួនប្រការគឺ អាយុ វណ្ណៈ សុខៈ ពលៈ',
 'កុំបីឃ្លៀងឃ្លាតឡើយ ។',
 'សូមគោរពជូនពរពី'
];
let lang='km',chosen=null,photoImage=null,photoFileName='';
const $=id=>document.getElementById(id); const canvas=$('previewCanvas'),ctx=canvas.getContext('2d');

const words={
 km:{termsLink:'លក្ខខណ្ឌប្រើប្រាស់',termsEyebrow:'KHWISHING · គោលការណ៍ប្រើប្រាស់',termsTitle:'លក្ខខណ្ឌប្រើប្រាស់',choose:'ជ្រើសរើសម៉ូដ',supportNav:'គាំទ្រ',tag:'សារជូនពរផ្ទាល់ខ្លួន · 2027',title:'បង្កើត​លិខិត​ជូនពរឆ្នាំថ្មីរបស់​អ្នក​ដោយ​ឥត​គិតថ្លៃ',sub:'ជ្រើសរើសម៉ូដ បន្ថែមរូបថត និងឈ្មោះ រួចទាញយកជារូបភាព។',edit:'កែសម្រួលលិខិតជូនពរ',empty:'សូមជ្រើសរើសម៉ូដដើម្បីចាប់ផ្តើម',step:'បំពេញព័ត៌មានងាយៗ',photo:'រូបថតអ្នកដែលត្រូវជូនពរ',upload:'បញ្ចូលរូបថត',recipient:'នាម និងគោត្តនាមអ្នកទទួលពរ',recipientPosition:'មុខតំណែងអ្នកទទួលពរ (ជាជម្រើស)',sender:'នាម និងគោត្តនាមអ្នកជូនពរ',senderPosition:'មុខតំណែងអ្នកជូនពរ (ជាជម្រើស)',note:'🔒 រូបថតរបស់អ្នកត្រូវបានដំណើរការនៅក្នុងកម្មវិធីរុករករបស់អ្នក ហើយមិនត្រូវបានផ្ញើទៅម៉ាស៊ីនមេទេ។',download:'ទាញយក PNG',change:'ប្តូរម៉ូដ',preview:'មើលជាមុន',supportTitle:'សម្រាប់​បងប្អូន​ចង់​ប៉ាវ​កាហ្វេខ្ញុំ!',supportText:'សម្រាប់​បងប្អូន​ចង់​ប៉ាវ​កាហ្វេខ្ញុំ!',coffee:'គាំទ្រ KHWishing',qrTitle:'សម្រាប់​បងប្អូន​ចង់​ប៉ាវ​កាហ្វេខ្ញុំ!',qrText:'ស្កេន KHQR ខាងក្រោម ប្រសិនបើបងប្អូនចង់ប៉ាវកាហ្វេខ្ញុំ។',qrNote:'អរគុណសម្រាប់ការគាំទ្ររបស់បងប្អូន។'},
 en:{termsLink:'Terms of Use',termsEyebrow:'KHWISHING · TERMS & GUIDELINES',termsTitle:'Terms of Use',choose:'Choose a template',supportNav:'Support',tag:'PERSONALIZED WISHING PAPERS · 2027',title:'Create your New Year wishes.',sub:'Choose a design, add a photo and names, then download your image.',edit:'Customize your wishing paper',empty:'Choose a template to get started',step:'Fill in a few details',photo:'Photo of the person receiving wishes',upload:'Upload a photo',recipient:'Recipient full name',recipientPosition:'Recipient position (optional)',sender:'Your full name',senderPosition:'Your position (optional)',note:'🔒 Your photo is processed in your browser and is never uploaded.',download:'Download PNG',change:'Change template',preview:'Live preview',supportTitle:'Want to buy me a coffee?',supportText:'Tap the KHWishing coffee button to open the KHQR payment code.',coffee:'Support KHWishing',qrTitle:'Want to buy me a coffee?',qrText:'Scan the KHQR code below if you would like to buy me a coffee.',qrNote:'Thank you for your support.'}
};

function setLanguage(){document.documentElement.lang=lang;document.querySelectorAll('[data-i]').forEach(el=>{const key=el.dataset.i;if(words[lang][key])el.textContent=words[lang][key]});$('language').textContent=lang==='km'?'🇬🇧 English':'🇰🇭 ខ្មែរ';$('recipient').placeholder=lang==='km'?'បញ្ចូលនាម និងគោត្តនាម...':'Enter recipient full name...';$('recipientPosition').placeholder=lang==='km'?'បញ្ចូលមុខតំណែង...':'Enter recipient position...';$('sender').placeholder=lang==='km'?'បញ្ចូលនាម និងគោត្តនាម...':'Enter your full name...';$('senderPosition').placeholder=lang==='km'?'បញ្ចូលមុខតំណែង...':'Enter your position...';}
$('language').addEventListener('click',()=>{lang=lang==='km'?'en':'km';setLanguage()});
function renderTemplates(){const grid=$('templateGrid');grid.innerHTML='';templates.forEach(t=>{const b=document.createElement('button');b.className='template-card'+(chosen?.id===t.id?' active':'');b.innerHTML=`<div class="template-image"><img src="${t.src}" alt="${t.name}"><span class="select-mark">${chosen?.id===t.id?'✓':'↗'}</span></div><div class="template-meta"><strong>${t.name}</strong><span>${chosen?.id===t.id?'Selected':'2027 Edition'}</span></div>`;b.addEventListener('click',()=>selectTemplate(t));grid.appendChild(b)})}
function selectTemplate(t){chosen=t;$('empty').hidden=true;$('editorLayout').hidden=false;$('selectedName').textContent=t.name;renderTemplates();drawPreview();$('editor').scrollIntoView({behavior:'smooth',block:'start'})}
function drawCentered(text,y,size,color='#ffe0a0',weight=500){
 if(!text)return;
 ctx.save();
 ctx.direction='ltr';
 ctx.textAlign='left';
 ctx.textBaseline='middle';
 ctx.font=`${weight} ${size}px "Kantumruy Pro", sans-serif`;
 ctx.fillStyle=color;ctx.shadowColor='rgba(0,0,0,.20)';ctx.shadowBlur=1.5;
 // Calculate the left edge explicitly. This avoids browser-specific canvas
 // textAlign behavior with Khmer shaping and keeps every title centered.
 const measured=ctx.measureText(text).width;
 ctx.fillText(text,(canvas.width-measured)/2,y);ctx.restore();
}
function wrapKhmer(text,maxWidth,font){
 ctx.save();ctx.font=font;
 const source=String(text??'').replace(/\s+/g,' ').trim();
 if(!source){ctx.restore();return [];}
 const graphemeSegmenter=typeof Intl!=='undefined'&&Intl.Segmenter
  ?new Intl.Segmenter('km',{granularity:'grapheme'}):null;
 const wordSegmenter=typeof Intl!=='undefined'&&Intl.Segmenter
  ?new Intl.Segmenter('km',{granularity:'word'}):null;
 const splitGraphemes=value=>graphemeSegmenter
  ?Array.from(graphemeSegmenter.segment(value),part=>part.segment)
  :Array.from(value);
 const tokens=wordSegmenter
  ?Array.from(wordSegmenter.segment(source),part=>part.segment)
  :source.split(/(\s+)/).filter(Boolean);
 const lines=[];
 let line='';
 const pushLongToken=(token)=>{
  let fragment='';
  for(const grapheme of splitGraphemes(token)){
   const candidate=fragment+grapheme;
   if(fragment&&ctx.measureText(candidate).width>maxWidth){
    lines.push(fragment.trimEnd());
    fragment=grapheme.trimStart();
   }else fragment=candidate;
  }
  return fragment;
 };
 for(const token of tokens){
  const candidate=line+token;
  if(!line||ctx.measureText(candidate).width<=maxWidth){
   line=candidate;
   continue;
  }
  if(line.trim())lines.push(line.trimEnd());
  line='';
  const cleanToken=token.trimStart();
  if(ctx.measureText(cleanToken).width<=maxWidth){
   line=cleanToken;
  }else{
   line=pushLongToken(cleanToken);
  }
 }
 if(line.trim())lines.push(line.trimEnd());
 // Final safety check: no rendered line may exceed the canvas text column.
 const safeLines=[];
 for(const item of lines){
  if(ctx.measureText(item).width<=maxWidth){safeLines.push(item);continue;}
  let fragment='';
  for(const grapheme of splitGraphemes(item)){
   if(fragment&&ctx.measureText(fragment+grapheme).width>maxWidth){
    safeLines.push(fragment.trimEnd());fragment=grapheme.trimStart();
   }else fragment+=grapheme;
  }
  if(fragment.trim())safeLines.push(fragment.trimEnd());
 }
 ctx.restore();
 return safeLines;
}
function drawParagraph(text,y,size,maxWidth,lineHeight,color='#f7e6c5',weight=400){
 const font=`${weight} ${size}px "Kantumruy Pro", sans-serif`;
 const lines=wrapKhmer(text,maxWidth,font);
 ctx.save();
 ctx.direction='ltr';
 ctx.textAlign='left';
 ctx.textBaseline='middle';
 ctx.font=font;
 ctx.fillStyle=color;ctx.shadowColor='rgba(0,0,0,.18)';ctx.shadowBlur=1;
 // Explicit per-line centering: measure each Khmer line and calculate its x.
 // Do not depend on ctx.textAlign='center', which was rendering as left aligned
 // in the affected desktop browsers.
 lines.forEach((line,i)=>{
  const lineWidth=ctx.measureText(line).width;
  const x=(canvas.width-lineWidth)/2;
  ctx.fillText(line,x,y+i*lineHeight);
 });
 ctx.restore();return y+lines.length*lineHeight;
}
function drawWishingText(){
 // Reset all canvas drawing state before laying out text. This prevents a stale
 // alignment/direction/transform from a prior draw affecting the preview or PNG.
 ctx.setTransform(1,0,0,1,0,0);
 ctx.globalAlpha=1;
 ctx.shadowBlur=0;
 ctx.shadowColor='transparent';
 ctx.direction='ltr';
 ctx.textAlign='left';
 ctx.textBaseline='middle';
 const w=canvas.width,h=canvas.height,max=w*.76;
 const titleSize=52, headerSize=34, headerLine=46;
 const recipientSize=39;

 // A shared headline position across all four designs, in the clear space above the portrait.
 drawParagraph('សួស្ដី​ឆ្នាំ​ថ្មី​ ឆ្នាំ​សកល​ ២០២៧',h*.112, titleSize,max,62,'#ffd27a',700);

 // Keep the original formal blessing below the new headline and above the photo frame.
 let hy=h*.165;
 hy=drawParagraph(blessingLines[0],hy,headerSize,max,headerLine,'#ffe0a0',600);
 hy=drawParagraph(blessingLines[1],hy+3,headerSize,max,headerLine,'#ffe0a0',600);
 drawCentered(blessingLines[2],hy+headerLine*.10,headerSize*1.04,'#ffd27a',700);

 // Recipient name and position share the same centered text area and consistent spacing.
 let y=h*.565;
 const recipient=$('recipient').value.trim()||'នាម និងគោត្តនាម';
 drawParagraph(recipient,y,recipientSize,max,48,'#ffd27a',700);
 y+=60;
 const recipientPosition=$('recipientPosition').value.trim();
 if(recipientPosition)drawParagraph(recipientPosition,y,31,max,43,'#f7e6c5',500);
 // Reserve the same row whether a position is entered or not, so later text never jumps.
 y+=52;

 const recipientText=$('recipient').value.trim()||'នាម និងគោត្តនាម';
 const paragraphs=[
  blessingLines[3],
  blessingLines[4],
  blessingLines[5],
  blessingLines[6]+' '+recipientText,
  blessingLines[7],
  blessingLines[8]
 ];
 const senderName=$('sender').value.trim()||'នាម និងគោត្តនាម';
 const senderPosition=$('senderPosition').value.trim();
 const senderBlockHeight=senderPosition?116:72;
 const bottom=h*.925;
 let bodySize=32, bodyLine=bodySize*1.52, linesByParagraph=[];
 for(let attempt=0;attempt<7;attempt++){
  bodyLine=bodySize*1.52;
  linesByParagraph=paragraphs.map(p=>wrapKhmer(p,max,`400 ${bodySize}px "Kantumruy Pro", sans-serif`));
  const lines=linesByParagraph.reduce((n,a)=>n+a.length,0);
  const contentHeight=lines*bodyLine;
  const remaining=bottom-(y+contentHeight+senderBlockHeight);
  if(remaining>=0 && bodySize>=25)break;
  bodySize-=1;
 }
 bodyLine=bodySize*1.52;
 const totalLines=linesByParagraph.reduce((n,a)=>n+a.length,0);
 const textHeight=totalLines*bodyLine;
 const gapCount=paragraphs.length;
 const availableGap=Math.max(9,(bottom-(y+textHeight+senderBlockHeight))/gapCount);
 paragraphs.forEach(paragraph=>{
  y=drawParagraph(paragraph,y,bodySize,max,bodyLine,'#f7e6c5',400);
  y+=availableGap;
 });
 y+=4;
 drawParagraph(blessingLines[9],y,bodySize,max,bodyLine,'#f7e6c5',500);
 y+=bodyLine*1.02;
 drawParagraph(senderName,y,bodySize+4,max,bodyLine,'#ffd27a',700);
 y+=bodyLine*.98;
 if(senderPosition)drawParagraph(senderPosition,y,bodySize,max,bodyLine,'#f7e6c5',500);

 // Subtle attribution embedded in every exported artwork.
 ctx.save();
 ctx.globalAlpha=0.48;
 ctx.font='400 18px "DM Sans", sans-serif';
 ctx.textAlign='left';
 ctx.textBaseline='bottom';
 ctx.fillStyle='#d9e4ef';
 const mark='Made on khwishing.vercel.app';
 ctx.fillText(mark,(w-ctx.measureText(mark).width)/2,h-18);
 ctx.restore();
}
async function drawPreview(){if(!chosen)return;$('download').disabled=true;await document.fonts.ready;const bg=new Image();bg.src=chosen.src;await new Promise((res,rej)=>{bg.onload=res;bg.onerror=rej});const scale=1400/bg.width;canvas.width=Math.round(bg.width*scale);canvas.height=Math.round(bg.height*scale);ctx.clearRect(0,0,canvas.width,canvas.height);ctx.drawImage(bg,0,0,canvas.width,canvas.height);if(photoImage){const p=chosen.photo,cx=p.x*canvas.width,cy=p.y*canvas.height,d=p.w*canvas.width;ctx.save();ctx.beginPath();ctx.arc(cx,cy,d/2,0,Math.PI*2);ctx.clip();const side=Math.min(photoImage.width,photoImage.height);const sx=(photoImage.width-side)/2,sy=(photoImage.height-side)/2;ctx.drawImage(photoImage,sx,sy,side,side,cx-d/2,cy-d/2,d,d);ctx.restore()}drawWishingText();$('download').disabled=false}
$('photo').addEventListener('change',e=>{const f=e.target.files?.[0];if(!f||!f.type.startsWith('image/'))return;photoFileName=f.name;$('uploadName').textContent=f.name;const url=URL.createObjectURL(f);const im=new Image();im.onload=()=>{photoImage=im;drawPreview();URL.revokeObjectURL(url)};im.src=url});
['recipient','recipientPosition','sender','senderPosition'].forEach(id=>$(id).addEventListener('input',drawPreview));
$('download').addEventListener('click',async()=>{
 if(!chosen||!canvas.width||!canvas.height)return;
 const button=$('download');
 const originalLabel=button.innerHTML;
 const filename=`KHWishing-New-Year-2027-${chosen.id}.png`;
 const isMobile=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
 // Open a fallback tab during the tap itself. Some Android browsers block
 // downloads triggered later by an async Blob callback.
 const fallbackTab=isMobile?window.open('about:blank','_blank'):null;
 button.disabled=true;
 button.innerHTML='<span>Preparing PNG…</span>';
 let objectUrl=null;
 try{
  await drawPreview();
  const blob=await new Promise((resolve,reject)=>{
   if(!canvas.toBlob){reject(new Error('Canvas PNG export is unavailable'));return;}
   canvas.toBlob(result=>result?resolve(result):reject(new Error('PNG export failed')),'image/png');
  });
  objectUrl=URL.createObjectURL(blob);
  const file=new File([blob],filename,{type:'image/png'});

  // Android Chrome and many mobile browsers support native file sharing.
  // The share sheet lets users choose Files, Downloads, Drive, etc.
  if(isMobile&&navigator.share&&navigator.canShare&&navigator.canShare({files:[file]})){
   try{
    await navigator.share({files:[file],title:'KHWishing – New Year 2027'});
    if(fallbackTab&&!fallbackTab.closed)fallbackTab.close();
    button.innerHTML='<span>PNG Ready ✓</span>';
   }catch(shareError){
    if(fallbackTab&&!fallbackTab.closed)fallbackTab.close();
    if(shareError&&shareError.name==='AbortError'){
     button.innerHTML='<span>Sharing cancelled</span>';
    }else{
     // If the share sheet is unavailable, show the PNG directly so the
     // user can open the browser menu and choose Download/Save image.
     if(fallbackTab&&!fallbackTab.closed)fallbackTab.location.href=objectUrl;
     else{
      const a=document.createElement('a');a.href=objectUrl;a.download=filename;
      document.body.appendChild(a);a.click();a.remove();
     }
     button.innerHTML='<span>PNG Ready ✓</span>';
    }
   }
  }else if(isMobile&&fallbackTab&&!fallbackTab.closed){
   // Android browsers that ignore the download attribute can still display
   // the image in a tab; users can then use ⋮ > Download or Save image.
   fallbackTab.location.href=objectUrl;
   button.innerHTML='<span>PNG Ready ✓</span>';
  }else{
   const link=document.createElement('a');
   link.href=objectUrl;link.download=filename;link.style.display='none';
   document.body.appendChild(link);link.click();link.remove();
   button.innerHTML='<span>PNG Ready ✓</span>';
  }
 }catch(error){
  console.error('KHWishing PNG download failed:',error);
  if(fallbackTab&&!fallbackTab.closed){
   try{fallbackTab.location.href=objectUrl||canvas.toDataURL('image/png');}catch(e){fallbackTab.close();}
  }else{
   try{
    const dataUrl=canvas.toDataURL('image/png');
    const a=document.createElement('a');a.href=dataUrl;a.download=filename;
    document.body.appendChild(a);a.click();a.remove();
   }catch(fallbackError){console.error('PNG fallback failed:',fallbackError);}
  }
  button.innerHTML='<span>PNG Ready ✓</span>';
 }finally{
  if(objectUrl)setTimeout(()=>URL.revokeObjectURL(objectUrl),120000);
  setTimeout(()=>{button.disabled=false;button.innerHTML=originalLabel;},2200);
 }
});
$('changeTemplate').addEventListener('click',()=>{chosen=null;photoImage=null;$('photo').value='';$('uploadName').textContent=words[lang].upload;$('recipient').value='';$('recipientPosition').value='';$('sender').value='';$('senderPosition').value='';$('editorLayout').hidden=true;$('empty').hidden=false;renderTemplates();$('templates').scrollIntoView({behavior:'smooth'})});

const supportDialog=$('supportDialog');
$('openSupport').addEventListener('click',()=>{supportDialog.hidden=false;$('closeSupport').focus();});
$('closeSupport').addEventListener('click',()=>{supportDialog.hidden=true;$('openSupport').focus();});
supportDialog.addEventListener('click',e=>{if(e.target===supportDialog){supportDialog.hidden=true;$('openSupport').focus();}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!supportDialog.hidden){supportDialog.hidden=true;$('openSupport').focus();}});
setLanguage();renderTemplates();


// Terms of Use dialog: language follows the site's Khmer/English switch.
const termsDialog=$('termsDialog');
function openTerms(){if(!termsDialog)return;termsDialog.hidden=false;document.body.classList.add('dialog-open');$('closeTerms')?.focus();}
function closeTerms(){if(!termsDialog)return;termsDialog.hidden=true;document.body.classList.remove('dialog-open');$('openTerms')?.focus();}
$('openTerms')?.addEventListener('click',openTerms);
$('closeTerms')?.addEventListener('click',closeTerms);
termsDialog?.addEventListener('click',e=>{if(e.target===termsDialog)closeTerms()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&termsDialog&&!termsDialog.hidden)closeTerms()});
function syncTermsLanguage(){if(!termsDialog)return;termsDialog.querySelectorAll('.km-copy').forEach(el=>el.hidden=lang!=='km');termsDialog.querySelectorAll('.en-copy').forEach(el=>el.hidden=lang!=='en');}
const originalSetLanguage=setLanguage;
setLanguage=function(){originalSetLanguage();syncTermsLanguage();};
syncTermsLanguage();
