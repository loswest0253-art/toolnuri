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
  function tiff(canvas) {
    // Baseline little-endian TIFF, uncompressed 8-bit RGB, one page.
    // Alpha is flattened to white. No EXIF/animation is retained.
    const w=canvas.width,h=canvas.height;
    if(w<1||h<1||w>8192||h>8192||w*h>12000000)throw new Error('tiff-limit');
    const rgba=canvas.getContext('2d',{willReadFrequently:true}).getImageData(0,0,w,h).data;
    const pixelBytes=w*h*3;
    const entryCount=13,ifdOffset=8,entriesOffset=ifdOffset+2;
    const afterIFD=entriesOffset+entryCount*12+4;
    const bitsOffset=afterIFD, xresOffset=bitsOffset+6, yresOffset=xresOffset+8;
    const pixelsOffset=yresOffset+8;
    const buf=new ArrayBuffer(pixelsOffset+pixelBytes),dv=new DataView(buf),bytes=new Uint8Array(buf);
    bytes[0]=0x49;bytes[1]=0x49;dv.setUint16(2,42,true);dv.setUint32(4,ifdOffset,true);
    dv.setUint16(ifdOffset,entryCount,true);
    let e=entriesOffset;
    const tag=(id,type,count,val)=>{dv.setUint16(e,id,true);dv.setUint16(e+2,type,true);dv.setUint32(e+4,count,true);if(type===3&&count===1)dv.setUint16(e+8,val,true);else dv.setUint32(e+8,val,true);e+=12;};
    tag(256,4,1,w);                 // ImageWidth
    tag(257,4,1,h);                 // ImageLength
    tag(258,3,3,bitsOffset);        // BitsPerSample
    tag(259,3,1,1);                 // Compression: none
    tag(262,3,1,2);                 // PhotometricInterpretation: RGB
    tag(273,4,1,pixelsOffset);      // StripOffsets
    tag(277,3,1,3);                 // SamplesPerPixel
    tag(278,4,1,h);                 // RowsPerStrip
    tag(279,4,1,pixelBytes);        // StripByteCounts
    tag(282,5,1,xresOffset);        // XResolution
    tag(283,5,1,yresOffset);        // YResolution
    tag(284,3,1,1);                 // PlanarConfiguration: contiguous
    tag(296,3,1,2);                 // ResolutionUnit: inch
    dv.setUint32(e,0,true);         // no next IFD
    for(let i=0;i<3;i++)dv.setUint16(bitsOffset+i*2,8,true);
    dv.setUint32(xresOffset,72,true);dv.setUint32(xresOffset+4,1,true);
    dv.setUint32(yresOffset,72,true);dv.setUint32(yresOffset+4,1,true);
    for(let i=0,j=pixelsOffset;i<rgba.length;i+=4){
      const a=rgba[i+3]/255;
      bytes[j++]=Math.round(rgba[i]*a+255*(1-a));
      bytes[j++]=Math.round(rgba[i+1]*a+255*(1-a));
      bytes[j++]=Math.round(rgba[i+2]*a+255*(1-a));
    }
    return new Blob([buf],{type:'image/tiff'});
  }
  return {bmp,gif,tiff};
})();
