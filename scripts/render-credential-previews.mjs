// Build-time only: render original PDFs to static images; no PDF engine in the browser.
import {execFileSync} from 'node:child_process';
import {mkdtempSync,readFileSync,writeFileSync,mkdirSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,basename} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createRequire} from 'node:module';
const temp=mkdtempSync(join(tmpdir(),'credential-render-'));
try {
 execFileSync(process.platform==='win32'?'npm.cmd':'npm',['install','--prefix',temp,'--no-package-lock','--no-audit','--no-fund','pdfjs-dist@4.10.38','@napi-rs/canvas@0.1.80','pdf-lib@1.17.1'],{stdio:'inherit',shell:process.platform==='win32'});
 const require=createRequire(join(temp,'package.json'));
 const {createCanvas,loadImage,DOMMatrix,ImageData,Path2D}=require('@napi-rs/canvas');
 Object.assign(globalThis,{DOMMatrix,ImageData,Path2D});
 const pdfjs=await import(pathToFileURL(join(temp,'node_modules/pdfjs-dist/legacy/build/pdf.mjs')).href);
 const {PDFDocument,degrees}=require('pdf-lib');
 const dir='public/credential-previews';mkdirSync(dir,{recursive:true});
 const raw=readFileSync('src/app/data/royalCredentials.ts','utf8');
 const catalogue=JSON.parse(raw.slice(raw.indexOf('= {',raw.indexOf('export const certifications'))+2,raw.indexOf('\n};')+2));
 const records=Object.values(catalogue).flat();
 function output(canvas,filename,box=[0,0,1,1]){
  const [x,y,w,h]=box;const sx=Math.floor(canvas.width*x),sy=Math.floor(canvas.height*y),sw=Math.floor(canvas.width*w),sh=Math.floor(canvas.height*h);
  const scale=Math.min(1,1900/Math.max(sw,sh));const target=createCanvas(Math.round(sw*scale),Math.round(sh*scale));
  const ctx=target.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,target.width,target.height);ctx.drawImage(canvas,sx,sy,sw,sh,0,0,target.width,target.height);
  writeFileSync(join(dir,filename),target.toBuffer('image/jpeg',94));
 }
 for(const c of records){
  const source=c.document||c.image;
  const stem=basename(source).replace(/\.[^.]+$/,'');
  if(c.document){
   let bytes=new Uint8Array(readFileSync('public'+c.document));
   if(c.name==='Stanford Code in Place 2026'){
    const pdf=await PDFDocument.load(bytes);for(const p of pdf.getPages())p.setRotation(degrees((p.getRotation().angle+90)%360));
    bytes=await pdf.save();writeFileSync(join(dir,'stanford-upright.pdf'),bytes);
   }
   const task=pdfjs.getDocument({data:bytes,standardFontDataUrl:join(temp,'node_modules/pdfjs-dist/standard_fonts')+'/',useSystemFonts:true});
   const doc=await task.promise;const page=await doc.getPage(1);
   const base=page.getViewport({scale:1});const viewport=page.getViewport({scale:1900/Math.max(base.width,base.height)});
   const canvas=createCanvas(Math.ceil(viewport.width),Math.ceil(viewport.height));const context=canvas.getContext('2d');
   await page.render({canvasContext:context,viewport,background:'#ffffff'}).promise;
   let crop=[0,0,1,1];
   if(c.name.startsWith('Introduction to Critical Infrastructure Protection'))crop=[.045,.085,.94,.57];
   if(c.name.includes('(SC-200)'))crop=[.07,.31,.65,.63];
   if(c.name.startsWith('Oracle '))crop=[.025,.055,.95,.91];
   output(canvas,stem+'.jpg',crop);await doc.destroy();
  }else{
   const im=await loadImage('public'+c.image);const canvas=createCanvas(im.width,im.height);canvas.getContext('2d').drawImage(im,0,0);
   // Issuer landing-page captures have wide blank side gutters; leave a safe margin around all text.
   const crop=im.width/im.height>1.85&&im.width>=1700?[.17,0,.68,1]:[0,0,1,1];
   output(canvas,stem+'.jpg',crop);
  }
 }
 console.log('Generated '+records.length+' static credential previews and corrected Stanford PDF.');
}finally{rmSync(temp,{recursive:true,force:true});}
