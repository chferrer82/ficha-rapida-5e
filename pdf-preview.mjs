// Mirror the PDF drawing commands on canvases so the same page can be viewed
// inside the app, including on mobile browsers without an embedded PDF viewer.
export function previewPdfDocument(pdf,portrait){
 const pages=[];
 const width=pdf.internal.pageSize.getWidth(),height=pdf.internal.pageSize.getHeight();
 const scale=4.5;
 let context,fill='#000',stroke='#000',textColor='#000',fontSize=10,fontStyle='normal',lineWidth=.2;
 function addCanvas(){
  const page=document.createElement('canvas');
  page.width=Math.round(width*scale);
  page.height=Math.round(height*scale);
  page.setAttribute('role','img');
  page.setAttribute('aria-label','Ficha de personagem, página '+(pages.length+1));
  pages.push(page);
  setCanvas(pages.length);
 }
 function setCanvas(page){
  context=pages[page-1].getContext('2d');
  context.setTransform(scale,0,0,scale,0,0);
 }
 function path(mode){
  if(mode?.includes('F')){context.fillStyle=fill;context.fill();}
  if(!mode||mode.includes('D')||mode.includes('S')){context.strokeStyle=stroke;context.lineWidth=lineWidth;context.stroke();}
 }
 const commands={
  addPage(){addCanvas();},
  setPage(page){setCanvas(page);},
  setFillColor(color){fill=color;},setDrawColor(color){stroke=color;},
  setTextColor(color){textColor=color;},setLineWidth(value){lineWidth=value;},
  setFontSize(size){fontSize=size;},setFont(_,style){fontStyle=style;},
  rect(x,y,w,h,mode){context.beginPath();context.rect(x,y,w,h);path(mode);},
  circle(x,y,radius,mode){context.beginPath();context.arc(x,y,radius,0,2*Math.PI);path(mode);},
  line(x1,y1,x2,y2){context.beginPath();context.moveTo(x1,y1);context.lineTo(x2,y2);path();},
  triangle(x1,y1,x2,y2,x3,y3,mode){
   context.beginPath();context.moveTo(x1,y1);context.lineTo(x2,y2);context.lineTo(x3,y3);context.closePath();path(mode);
  },
  text(value,x,y,options){
   context.font=(fontStyle==='bold'?'bold ':fontStyle==='italic'?'italic ':'')+fontSize/2.83464567+'px "Times New Roman", serif';
   context.textAlign=options?.align??'left';
   context.fillStyle=textColor;
   context.fillText(value,x,y);
  },
  addImage(_data,_format,x,y,w,h){if(portrait)context.drawImage(portrait.canvas,x,y,w,h);}
 };
 addCanvas();
 const previewDocument=new Proxy(pdf,{get(target,key){
  const value=target[key];
  if(typeof value!=='function')return value;
  return (...args)=>{
   const result=value.apply(target,args);
   commands[key]?.(...args);
   return result;
  };
 }});
 return {document:previewDocument,pages};
}
