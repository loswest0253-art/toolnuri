(()=>{'use strict';
const root=document.body, mode=root.dataset.pdfTool, ko=document.documentElement.lang==='ko';
const pick=document.getElementById('pdf-input'),list=document.getElementById('pdf-list'),run=document.getElementById('pdf-run'),status=document.getElementById('pdf-status'),downloads=document.getElementById('pdf-downloads');
let files=[], outputURLs=[], thumbnailURLs=[], dragIndex=null;
const say=(k,e)=>{status.textContent=k;status.classList.toggle('error-text',!!e)};
const words=(kr,en)=>ko?kr:en;
function clearDownloads(){for(const u of outputURLs)URL.revokeObjectURL(u);outputURLs=[];downloads.replaceChildren()}
function link(blob,name,label){let u=URL.createObjectURL(blob);outputURLs.push(u);const a=document.createElement('a');a.href=u;a.download=name;a.textContent=label;downloads.append(a)}
function clearThumbnails(){for(const url of thumbnailURLs)URL.revokeObjectURL(url);thumbnailURLs=[]}
function moveFile(from,to){if(from<0||to<0||from>=files.length||to>=files.length||from===to)return;const [item]=files.splice(from,1);files.splice(to,0,item);clearDownloads();showFiles();}
function showFiles(){
 clearThumbnails();list.replaceChildren();
 for(const [idx,f] of files.entries()){
  const div=document.createElement('div');div.className='pdf-file'+(mode==='image-to-pdf'?' pdf-file-editor':'');
  const label=document.createElement('span');label.className='pdf-file-label';label.textContent=`${idx+1}. ${f.name} (${(f.size/1024/1024).toFixed(2)} MB)`;
  if(mode==='image-to-pdf'){
   div.draggable=true;div.setAttribute('aria-label',words(`이미지 ${idx+1}: ${f.name}`,`Image ${idx+1}: ${f.name}`));
   const url=URL.createObjectURL(f);thumbnailURLs.push(url);const img=document.createElement('img');img.className='pdf-thumb';img.alt=words(`미리보기 ${idx+1}`,`Preview ${idx+1}`);img.loading='lazy';img.src=url;img.onerror=()=>{img.hidden=true};div.append(img);
   const actions=document.createElement('div');actions.className='pdf-file-actions';
   function action(text,title,handler,disabled=false){const btn=document.createElement('button');btn.type='button';btn.className='subtle-btn';btn.textContent=text;btn.title=title;btn.setAttribute('aria-label',title);btn.disabled=disabled;btn.onclick=handler;actions.append(btn)}
   action('↑',words('위로 이동','Move up'),()=>moveFile(idx,idx-1),idx===0);
   action('↓',words('아래로 이동','Move down'),()=>moveFile(idx,idx+1),idx===files.length-1);
   action('×',words('삭제','Remove'),()=>{files.splice(idx,1);clearDownloads();showFiles();run.disabled=!files.length});
   div.append(label,actions);
   div.addEventListener('dragstart',e=>{dragIndex=idx;e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',String(idx));div.classList.add('is-dragging')});
   div.addEventListener('dragover',e=>{e.preventDefault();e.dataTransfer.dropEffect='move'});
   div.addEventListener('drop',e=>{e.preventDefault();const from=dragIndex===null?Number(e.dataTransfer.getData('text/plain')):dragIndex;dragIndex=null;moveFile(from,idx)});
   div.addEventListener('dragend',()=>{dragIndex=null;div.classList.remove('is-dragging')});
  }else div.append(label);
  list.append(div)
 }
}
pick.addEventListener('change',()=>{clearDownloads();files=[...pick.files];if(mode==='image-to-pdf'){files=files.filter(f=>/^image\/(png|jpeg|webp)$/.test(f.type));if(files.length>20){files=files.slice(0,20);say(words('최대 20장까지만 처리합니다.','Maximum 20 images.'),true)}else say('');}else say('');showFiles();run.disabled=!files.length});
function bytes(text){return new TextEncoder().encode(text)}
function write32(bytesArray,n,i){bytesArray[i]=n&255;bytesArray[i+1]=(n>>>8)&255;bytesArray[i+2]=(n>>>16)&255;bytesArray[i+3]=(n>>>24)&255}
function write16(a,n,i){a[i]=n&255;a[i+1]=(n>>>8)&255}
function concat(chunks){const len=chunks.reduce((s,a)=>s+a.length,0);const out=new Uint8Array(len);let i=0;for(const a of chunks){out.set(a,i);i+=a.length}return out}
async function imageJPEG(file){return new Promise((resolve,reject)=>{const url=URL.createObjectURL(file),img=new Image();img.onload=()=>{URL.revokeObjectURL(url);try{const canvas=document.createElement('canvas');canvas.width=img.naturalWidth;canvas.height=img.naturalHeight;if(!canvas.width||!canvas.height||canvas.width*canvas.height>28000000)throw Error(words('이미지가 너무 큽니다.','Image too large.'));const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0);canvas.toBlob(async blob=>{if(!blob)return reject(Error('JPEG encoding failed'));resolve({data:new Uint8Array(await blob.arrayBuffer()),w:canvas.width,h:canvas.height})},'image/jpeg',.88)}catch(e){reject(e)}};img.onerror=()=>{URL.revokeObjectURL(url);reject(Error(words('이미지 파일을 열 수 없습니다.','Cannot read this image.')))};img.src=url})}
function buildPDF(items,paper,margin=0){const chunks=[],offsets=[0];let pos=0;function add(v){const a=typeof v==='string'?bytes(v):v;chunks.push(a);pos+=a.length}function obj(id,prefix,stream=null){offsets[id]=pos;add(`${id} 0 obj\n`);if(stream){add(`${prefix}\nstream\n`);add(stream);add('\nendstream\nendobj\n')}else add(prefix+'\nendobj\n')}
const total=2+items.length*3;add('%PDF-1.4\n');obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,`<< /Type /Pages /Kids [${items.map((_,i)=>`${3+i*3} 0 R`).join(' ')}] /Count ${items.length} >>`);
items.forEach(({data,w,h},i)=>{const pageId=3+i*3,imgId=pageId+1,contentId=pageId+2;let W,H;if(paper==='a4'){W=595.276;H=841.89}else if(paper==='letter'){W=612;H=792}else{W=Math.max(72,Math.min(w,14400));H=Math.max(72,Math.min(h,14400))}const usableW=W-2*margin,usableH=H-2*margin;
if(usableW<=0||usableH<=0)throw Error(words('여백이 페이지 크기보다 큽니다.','Margins exceed the page size.'));
const scale=Math.min(usableW/w,usableH/h,1),width=w*scale,height=h*scale,x=(W-width)/2,y=(H-height)/2;
obj(pageId,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W.toFixed(2)} ${H.toFixed(2)}] /Resources << /XObject << /Im0 ${imgId} 0 R >> >> /Contents ${contentId} 0 R >>`);
obj(imgId,`<< /Type /XObject /Subtype /Image /Width ${w} /Height ${h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${data.length} >>`,data);
const stream=bytes(`q\n${width.toFixed(3)} 0 0 ${height.toFixed(3)} ${x.toFixed(3)} ${y.toFixed(3)} cm\n/Im0 Do\nQ\n`);obj(contentId,`<< /Length ${stream.length} >>`,stream)});
const xref=pos;add(`xref\n0 ${total+1}\n0000000000 65535 f \n`);for(let i=1;i<=total;i++)add(String(offsets[i]).padStart(10,'0')+' 00000 n \n');add(`trailer\n<< /Size ${total+1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);return new Blob(chunks,{type:'application/pdf'})}
async function imageToPDF(){if(files.some(f=>f.size>15*1024*1024))throw Error(words('이미지당 15MB 이하만 가능합니다.','Each image must be 15MB or less.'));const loaded=[];for(let i=0;i<files.length;i++){say(words(`이미지 처리 중: ${i+1}/${files.length}`,`Processing image ${i+1}/${files.length}`));loaded.push(await imageJPEG(files[i]))}let blob=buildPDF(loaded,document.getElementById('paper').value,Number(document.getElementById('pdf-margin').value));link(blob,'converted-images.pdf',words('PDF 다운로드','Download PDF'));say(words(`변환 완료 · ${loaded.length}페이지`,`Done · ${loaded.length} pages`))}
function getPDFjs(){return new Promise((resolve,reject)=>{if(window.pdfjsLib)return resolve(window.pdfjsLib);let script=document.createElement('script');script.src='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';script.onload=()=>{if(!window.pdfjsLib)return reject(Error('PDF.js missing'));window.pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';resolve(window.pdfjsLib)};script.onerror=()=>reject(Error(words('PDF 렌더링 라이브러리를 불러오지 못했습니다. 인터넷 연결을 확인하세요.','Could not load PDF renderer. Check your connection.')));document.head.append(script)})}
const crcTable=(()=>{const a=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?(0xedb88320^(c>>>1)):(c>>>1);a[n]=c>>>0}return a})();
function crc32(data){let c=0xffffffff;for(const b of data)c=crcTable[(c^b)&255]^(c>>>8);return(c^0xffffffff)>>>0}
function zipFiles(entries){const chunks=[],central=[];let offset=0;for(const {name,data} of entries){const n=bytes(name),len=data.length,crc=crc32(data);const local=new Uint8Array(30+n.length);write32(local,0x04034b50,0);write16(local,20,4);write16(local,0,6);write16(local,0,8);write32(local,crc,14);write32(local,len,18);write32(local,len,22);write16(local,n.length,26);local.set(n,30);chunks.push(local,data);const rec=new Uint8Array(46+n.length);write32(rec,0x02014b50,0);write16(rec,20,4);write16(rec,20,6);write32(rec,crc,16);write32(rec,len,20);write32(rec,len,24);write16(rec,n.length,28);write32(rec,offset,42);rec.set(n,46);central.push(rec);offset+=local.length+len}const cd=concat(central);const end=new Uint8Array(22);write32(end,0x06054b50,0);write16(end,entries.length,8);write16(end,entries.length,10);write32(end,cd.length,12);write32(end,offset,16);return new Blob([...chunks,cd,end],{type:'application/zip'})}
async function pdfToImages(){const file=files[0];if(file.size>25*1024*1024)throw Error(words('PDF는 25MB 이하만 가능합니다.','PDF must be 25MB or less.'));say(words('PDF 분석 중...','Loading PDF...'));const pdfjs=await getPDFjs(),array=new Uint8Array(await file.arrayBuffer());const pdf=await pdfjs.getDocument({data:array}).promise;try{if(pdf.numPages>25)throw Error(words('25페이지 이하 PDF만 처리합니다.','Maximum 25 PDF pages.'));const scale=Number(document.getElementById('scale').value),entries=[];for(let n=1;n<=pdf.numPages;n++){say(words(`페이지 변환 중: ${n}/${pdf.numPages}`,`Rendering page ${n}/${pdf.numPages}`));const page=await pdf.getPage(n),viewport=page.getViewport({scale});if(viewport.width*viewport.height>16000000)throw Error(words('페이지 해상도가 너무 높습니다. 배율을 낮춰주세요.','Page is too large. Lower the resolution.'));const canvas=document.createElement('canvas');canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);await page.render({canvasContext:canvas.getContext('2d',{alpha:false}),viewport}).promise;const blob=await new Promise(res=>canvas.toBlob(res,'image/png'));if(!blob)throw Error('PNG error');entries.push({name:`page-${String(n).padStart(3,'0')}.png`,data:new Uint8Array(await blob.arrayBuffer())});canvas.width=canvas.height=0;page.cleanup()}
if(entries.length===1)link(new Blob([entries[0].data],{type:'image/png'}),entries[0].name,words('PNG 다운로드','Download PNG'));else link(zipFiles(entries),'pdf-pages.zip',words(`PNG ${entries.length}장 ZIP 다운로드`,`Download ${entries.length} PNGs (ZIP)`));say(words(`변환 완료 · ${entries.length}페이지`,`Done · ${entries.length} pages`))}finally{await pdf.destroy()}}
run.addEventListener('click',async()=>{clearDownloads();run.disabled=true;try{if(!files.length)return;if(mode==='image-to-pdf')await imageToPDF();else await pdfToImages()}catch(e){console.error(e);say((e?.message||words('변환에 실패했습니다.','Conversion failed.')),true)}finally{run.disabled=!files.length}})
})();
