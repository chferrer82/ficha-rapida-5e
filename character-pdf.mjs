export function writeCharacterPdf(pdf, title, subtitle, sections){
 const margin=16;
 const width=pdf.internal.pageSize.getWidth();
 const height=pdf.internal.pageSize.getHeight();
 const lineWidth=width-2*margin;
 const bottom=height-19;
 let y;

 function text(value, size, style='normal', color='#292421'){
  pdf.setFont('helvetica',style);
  pdf.setFontSize(size);
  pdf.setTextColor(color);
  return pdf.splitTextToSize(value.normalize('NFC'),lineWidth);
 }

 function startPage(){
  pdf.setFillColor('#482A42');
  pdf.rect(0,0,width,5,'F');
  const [line]=text('Ficha Rápida 5e · D&D 2014',10,'bold','#482A42');
  pdf.text(line,margin,17);
  y=27;
 }

 function lines(content, size, spacing, style='normal'){
  for(const line of content){
   if(y>bottom){pdf.addPage();startPage();}
   pdf.setFont('helvetica',style);
   pdf.setFontSize(size);
   pdf.setTextColor('#292421');
   pdf.text(line,margin,y);
   y+=spacing;
  }
 }

 pdf.setProperties({title:'Ficha Rápida 5e',subject:'Ficha de personagem de D&D 5e'});
 startPage();
 lines(text(title,23,'bold'),23,9,'bold');
 lines(text(subtitle,10),10,5);
 y+=2;
 pdf.setDrawColor('#BB8650');
 pdf.line(margin,y,width-margin,y);
 y+=9;

 for(const [label,value] of sections){
  if(y+6>bottom){pdf.addPage();startPage();}
  const [heading]=text(label,10,'bold','#482A42');
  pdf.text(heading,margin,y);
  y+=5;
  lines(text(value,10),10,4.6);
  y+=3;
 }

 const pageCount=pdf.getNumberOfPages();
 for(let page=1;page<=pageCount;page++){
  pdf.setPage(page);
  pdf.setFont('helvetica','normal');
  pdf.setFontSize(9);
  pdf.setTextColor('#625752');
  pdf.text(page+' / '+pageCount,width-margin,height-10,{align:'right'});
 }
 return pdf;
}
