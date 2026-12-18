/* Standalone, client-side BMP and single-frame GIF exporters. */
window.ToolnuriImageFormats = (() => {
  function bmp(canvas) {
    const {width:w,height:h}=canvas;
    const pixels=canvas.getContext('2d',{willReadFrequently:true}).getImageData(0,0,w,h).data;
    const stride=(w*3+3)&~3, total=54+stride*h;
    const out=new Uint8Array(total), dv=new DataView(out.buffer);
    out[0]=66;out[1]=77;dv.setUint32(2,total,true);dv.setUint32(10,54,true);
    dv.setUint32(14,40,true);dv.setInt32(18,w,true);dv.setInt32(22,h,true);
    dv.setUint16(26,1,true);dv.setUint16(28,24,true);dv.setUint32(34,stride*h,true);
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const src=(y*w+x)*4, dst=54+(h-1-y)*stride+x*3;
      const a=pixels[src+3]/255;
      out[dst]=Math.round(pixels[src+2]*a+255*(1-a));
      out[dst+1]=Math.round(pixels[src+1]*a+255*(1-a));
      out[dst+2]=Math.round(pixels[src]*a+255*(1-a));
    }
    return new Blob([out],{type:'image/bmp'});
  }
  function gif(canvas) {
    const {width:w,height:h}=canvas;
    if(w>65535||h>65535)throw new Error('dimensions');
    const data=canvas.getContext('2d',{willReadFrequently:true}).getImageData(0,0,w,h).data;
    // 256-color 3-3-2 fixed palette; index 0 reserved for transparency.
    const palette=new Uint8Array(768);const codes=new Uint8Array(w*h);
    for(let code=0;code<255;code++){
      const i=code+1;
      palette[i*3]=Math.round(((code>>5)&7)*255/7);
      palette[i*3+1]=Math.round(((code>>2)&7)*255/7);
      palette[i*3+2]=Math.round((code&3)*255/3);
    }
    let hasAlpha=false;
    for(let i=0,p=0;i<codes.length;i++,p+=4){
      if(data[p+3]<128){codes[i]=0;hasAlpha=true;continue;}
      const q=((data[p]>>5)<<5)|((data[p+1]>>5)<<2)|(data[p+2]>>6);
      codes[i]=Math.min(255,q+1);
    }
    const out=[];const push=(...b)=>out.push(...b);
    const short=n=>push(n&255,(n>>8)&255);
    for(const c of 'GIF89a')push(c.charCodeAt(0));
    short(w);short(h);push(0xf7,0,0);for(let i=0;i<palette.length;i++)out.push(palette[i]);
    push(0x21,0xf9,4,hasAlpha?1:0,0,0,0,0); // transparency for index 0
    push(0x2c);short(0);short(0);short(w);short(h);push(0,8);
    const clear=256,end=257,maxCode=4095;
    let dict=new Map(),codeSize=9,nextCode=258,bitBuffer=0,bitCount=0;
    const bytes=[];
    const emit=(code)=>{bitBuffer|=code<<bitCount;bitCount+=codeSize;while(bitCount>=8){bytes.push(bitBuffer&255);bitBuffer>>>=8;bitCount-=8;}};
    const reset=()=>{dict=new Map();codeSize=9;nextCode=258;};
    emit(clear);
    let prefix=codes[0];
    for(let i=1;i<codes.length;i++){
      const k=codes[i], key=prefix*256+k;
      const found=dict.get(key);
      if(found!==undefined){prefix=found;continue;}
      emit(prefix);
      if(nextCode<=maxCode){
        dict.set(key,nextCode++);
        // encoder/decoder dictionary insertion is offset by one emitted code.
        if(nextCode===((1<<codeSize)+1)&&codeSize<12)codeSize++;
      } else {emit(clear);reset();}
      prefix=k;
    }
    emit(prefix);emit(end);
    if(bitCount>0)bytes.push(bitBuffer&255);
    for(let i=0;i<bytes.length;i+=255){const n=Math.min(255,bytes.length-i);push(n);for(let j=0;j<n;j++)out.push(bytes[i+j]);}
    push(0,0x3b);
    return new Blob([new Uint8Array(out)],{type:'image/gif'});
  }
  return {bmp,gif};
})();
