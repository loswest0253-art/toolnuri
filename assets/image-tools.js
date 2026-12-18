/* Toolnuri image utilities — runs locally in the browser, no uploads. */
(() => {
  const root = document.querySelector('[data-image-tool]');
  if (!root) return;
  const mode = root.dataset.imageTool;
  const presetFormat = root.dataset.outputPreset || '';
  const ko = document.documentElement.lang === 'ko';
  const $ = (id) => document.getElementById(id);
  const inp = $('img-file'), status = $('img-status'), result = $('img-result'), img = $('img-preview');
  let selected = null, latestUrl = null;
  const msg = (k, e) => ko ? k : e;
  function setStatus(text, error = false){status.textContent=text; status.classList.toggle('error-text',error);}
  function fmt(n){return new Intl.NumberFormat(ko?'ko-KR':'en-US',{maximumFractionDigits:1}).format(n);}
  function readable(n){return n>=1048576?`${fmt(n/1048576)} MB`:`${fmt(n/1024)} KB`;}
  function revoke(){if(latestUrl){URL.revokeObjectURL(latestUrl);latestUrl=null;}}
  function reset(){revoke(); result.hidden=true; result.innerHTML='';}
  const cap=16000000;
  inp.addEventListener('change', async ()=>{
    reset();selected=null;
    const f=inp.files?.[0];if(!f){img.hidden=true;return;}
    if(f.size>cap){setStatus(msg('16 MB 이하 이미지를 선택하세요.','Choose an image under 16 MB.'),true);return;}
    if(!/^image\/(jpeg|png|webp|gif|bmp|x-ms-bmp)$/.test(f.type)&&!(/\.(jpe?g|png|webp|gif|bmp)$/i.test(f.name)&&(!f.type||f.type==='application/octet-stream'))){setStatus(msg('JPG, PNG, WebP, GIF, BMP 형식만 지원합니다.','Supported: JPG, PNG, WebP, GIF, BMP.'),true);return;}
    try{
      const bitmap=await decode(f); selected={file:f,bitmap,width:bitmap.width,height:bitmap.height};
      img.hidden=false; img.src=URL.createObjectURL(f); img.onload=()=>URL.revokeObjectURL(img.src);
      $('original-info').textContent=`${fmt(bitmap.width)} × ${fmt(bitmap.height)} px · ${readable(f.size)}`;
      if($('new-width')){$('new-width').value=bitmap.width;$('new-height').value=bitmap.height;updateResize();}
      setStatus(msg('파일을 불러왔습니다. 옵션을 선택하고 실행하세요.','Image loaded. Choose options and run the tool.'));
    }catch(e){setStatus(msg('이미지를 읽을 수 없습니다. 다른 파일을 선택하세요.','Could not decode this image. Try another file.'),true);}
  });
  function decode(file){return new Promise((resolve,reject)=>{const u=URL.createObjectURL(file), im=new Image();im.onload=()=>{URL.revokeObjectURL(u); resolve(im)};im.onerror=()=>{URL.revokeObjectURL(u);reject(new Error('decode'))};im.src=u;});}
  function canvas(w,h,source,background=null){
    const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});
    x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
    if(background){x.fillStyle=background;x.fillRect(0,0,w,h);}
    if(source)x.drawImage(source,0,0,w,h);
    return c;
  }
  function blob(c,type,quality){return new Promise((resolve,reject)=>c.toBlob(b=>{if(!b)return reject(new Error('encode')); if(type!=='image/png'&&b.type!==type)return reject(new Error('unsupported'));resolve(b)},type,quality));}
  async function exportBlob(c,type,q){
    if(type==='image/bmp')return window.ToolnuriImageFormats.bmp(c);
    if(type==='image/gif')return window.ToolnuriImageFormats.gif(c);
    return blob(c,type,q);
  }
  function inputMime(){
    const type=selected.file.type.toLowerCase()==='image/x-ms-bmp'?'image/bmp':selected.file.type.toLowerCase();
    if(['image/png','image/jpeg','image/webp','image/bmp','image/gif'].includes(type))return type;
    const ext=selected.file.name.split('.').pop().toLowerCase();
    return ({jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',webp:'image/webp',bmp:'image/bmp',gif:'image/gif'})[ext]||'image/png';
  }
  function outputMime(){const chosen=$('output-format').value;return chosen==='original'?inputMime():chosen;}
  function useResult(b,extension,extra=''){
    revoke();latestUrl=URL.createObjectURL(b);
    const name=selected.file.name.replace(/\.[^.]+$/,'').replace(/[<>"'&]/g,'_');
    result.hidden=false;
    const saved=selected.file.size-b.size;
    result.innerHTML=`<h3>${msg('처리 결과','Result')}</h3><p>${msg('원본','Original')}: <strong>${readable(selected.file.size)}</strong> · ${msg('출력','Output')}: <strong>${readable(b.size)}</strong>${extra?` · ${extra}`:''}</p><p>${saved>0?msg('감소','Saved'):msg('크기 변화','Size change')}: ${fmt(Math.abs(saved)/Math.max(1,selected.file.size)*100)}% ${saved<0?msg('(출력 파일이 더 큽니다)','(output is larger)'):''}</p><a class="image-download" download="${name}.${extension}" href="${latestUrl}">${msg('파일 다운로드','Download file')} ↓</a>`;
    setStatus(msg('처리 완료. 결과를 내려받아 확인하세요.','Done. Download and inspect the output.'));
  }
  function limits(w,h){if(!Number.isFinite(w)||!Number.isFinite(h)||w<1||h<1||w>8192||h>8192||w*h>30000000)throw new Error('dimensions');}
  function sharpen(c,amount){if(!amount)return; const w=c.width,h=c.height;if(w*h>12000000)throw new Error('sharpen-limit');const ctx=c.getContext('2d',{willReadFrequently:true});const orig=ctx.getImageData(0,0,w,h),out=ctx.createImageData(w,h);out.data.set(orig.data);const a=Math.min(.65,amount);
    for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const p=(y*w+x)*4;for(let k=0;k<3;k++){let v=orig.data[p+k],sum=orig.data[p-4+k]+orig.data[p+4+k]+orig.data[p-w*4+k]+orig.data[p+w*4+k];out.data[p+k]=Math.max(0,Math.min(255,v*(1+4*a)-a*sum));}}ctx.putImageData(out,0,0);
  }
  async function icoBlob(source){const sizes=[16,32,48,64,128,256];const chunks=[];for(const s of sizes){const c=document.createElement('canvas');c.width=s;c.height=s;const ctx=c.getContext('2d');ctx.imageSmoothingQuality='high';const scale=Math.min(s/source.width,s/source.height);const w=source.width*scale,h=source.height*scale;ctx.drawImage(source,(s-w)/2,(s-h)/2,w,h);const b=await blob(c,'image/png');chunks.push(new Uint8Array(await b.arrayBuffer()));}
    const header=new Uint8Array(6+16*sizes.length),view=new DataView(header.buffer);view.setUint16(2,1,true);view.setUint16(4,sizes.length,true);let offset=header.length;chunks.forEach((bytes,i)=>{let p=6+i*16;header[p]=sizes[i]===256?0:sizes[i];header[p+1]=sizes[i]===256?0:sizes[i];header[p+2]=0;header[p+3]=0;view.setUint16(p+4,1,true);view.setUint16(p+6,32,true);view.setUint32(p+8,bytes.byteLength,true);view.setUint32(p+12,offset,true);offset+=bytes.byteLength;});return new Blob([header,...chunks],{type:'image/x-icon'});
  }
  let locked=false;
  $('img-run').addEventListener('click',async()=>{
    if(locked)return;
    if(!selected){setStatus(msg('먼저 이미지를 선택하세요.','Select an image first.'),true);return;}
    locked=true;$('img-run').disabled=true;reset();setStatus(msg('처리 중…','Processing…'));
    try{
      const {bitmap,width,height}=selected;
      if(mode==='ico'){const b=await icoBlob(bitmap);useResult(b,'ico',msg('16~256px 다중 크기 아이콘','Multi-size icon (16–256px)'));}
      else{
        let w=width,h=height,type='image/webp',q=.8;
        if(mode==='compress'){const max=+$('max-edge').value||0; if(max>0&&Math.max(w,h)>max){const scale=max/Math.max(w,h);w=Math.max(1,Math.round(w*scale));h=Math.max(1,Math.round(h*scale));}q=+$('quality').value/100;type=outputMime();}
        if(mode==='convert'){type=outputMime();q=.92;}
        if(mode==='resize'){w=Number($('new-width').value);h=Number($('new-height').value);type=outputMime();}
        if(mode==='upscale'){const factor=+$('scale-factor').value;w=Math.round(width*factor);h=Math.round(height*factor);type='image/png';}
        limits(w,h);
        const c=canvas(w,h,bitmap,type==='image/jpeg'?'#ffffff':null);
        if(mode==='upscale')sharpen(c,+$('sharpness').value/100);
        const b=await exportBlob(c,type,q);
        const ext=({ 'image/jpeg':'jpg','image/webp':'webp','image/png':'png','image/gif':'gif','image/bmp':'bmp'})[type];
        const animated=inputMime()==='image/gif'&&type==='image/gif';
        useResult(b,ext,`${fmt(w)} × ${fmt(h)} px${animated?msg(' · GIF 첫 프레임만 저장',' · GIF first frame only'):''}`);
        if(mode==='compress'&&b.size>=selected.file.size)setStatus(msg('변환됐지만 용량이 줄지 않았습니다. 품질·크기를 낮추거나 다른 형식을 선택해 보세요.','Converted, but file did not shrink. Try lower quality, smaller dimensions or another format.'));

      }
    }catch(e){setStatus(e.message==='dimensions'?msg('출력 크기는 각 변 8192px 이하, 총 3천만 픽셀 이하여야 합니다.','Output must be at most 8192px per side and 30 million pixels.'):e.message==='sharpen-limit'?msg('선명도 보정은 1,200만 픽셀 이하에서만 지원합니다.','Sharpening is limited to 12 million pixels.'):e.message==='unsupported'?msg('이 브라우저는 선택한 출력 형식을 지원하지 않습니다.','This browser does not support the selected output format.'):msg('변환에 실패했습니다. 파일 또는 설정을 확인하세요.','Processing failed. Check the file and settings.'),true);}
    finally{locked=false;$('img-run').disabled=false;}
  });
  const quality=$('quality');if(quality)quality.addEventListener('input',()=>$('quality-value').textContent=quality.value+'%');
  function updateResize(){
    if(mode!=='resize'||!selected)return;
    const method=$('resize-mode').value;
    const w=Number($('new-width').value),h=Number($('new-height').value);
    const info=$('resize-info');
    if(info)info.textContent=method==='free'?msg('가로·세로를 독립적으로 입력합니다. 이미지가 늘어날 수 있습니다.','Width and height are independent; image may be distorted.'):
      method==='custom'?msg('입력한 가로:세로 비율을 기준으로 높이를 자동 계산합니다.','Height is calculated from your custom width:height ratio.'):
      msg('원본 이미지의 가로:세로 비율을 유지합니다.','Original aspect ratio is preserved.');
    const ratioInputs=$('custom-ratio-fields');if(ratioInputs)ratioInputs.hidden=method!=='custom';
  }
  if(mode==='resize'){
    $('resize-mode').addEventListener('change',()=>{updateResize();recalc('width');});
    const recalc=(side)=>{
      if(!selected)return;
      const method=$('resize-mode').value;if(method==='free')return;
      const w=Number($('new-width').value),h=Number($('new-height').value);
      const ratio=method==='custom'?(Number($('ratio-x').value)/Number($('ratio-y').value)):(selected.width/selected.height);
      if(!Number.isFinite(ratio)||ratio<=0)return;
      if(side==='width'&&Number.isFinite(w)&&w>0)$('new-height').value=Math.max(1,Math.round(w/ratio));
      if(side==='height'&&Number.isFinite(h)&&h>0)$('new-width').value=Math.max(1,Math.round(h*ratio));
    };
    for(const side of ['width','height'])$('new-'+side).addEventListener('input',()=>recalc(side));
    for(const id of ['ratio-x','ratio-y'])$(id).addEventListener('input',()=>recalc('width'));
    updateResize();
  }
  if(mode==='convert'&&presetFormat){$('output-format').value=presetFormat;}
})();
