'use strict';
const $=q=>document.querySelector(q);
const nameField=$('#name'),engrave=$('#engrave');
const ctx=$('#sun').getContext('2d');
const gradient=ctx.createRadialGradient(420,340,50,625,600,557);
gradient.addColorStop(0,'#ffe999');gradient.addColorStop(1,'#ffca60');
ctx.fillStyle=gradient;
ctx.beginPath();ctx.ellipse(598,606,505,478,-.33,0,Math.PI*2);ctx.fill();
ctx.save();ctx.clip();
for(let j=0;j<12;j++){
 ctx.beginPath();ctx.strokeStyle='#fffae840';ctx.lineWidth=2.6;
 for(let i=0;i<=300;i++){
 const a=i/300*Math.PI*2,r=64+j*48+13*Math.cos(3*a+j*.19)+5*Math.sin(7*a+j*.6);
 ctx.lineTo(607+r*Math.cos(a),612+r*.91*Math.sin(a));
 }
 ctx.closePath();ctx.stroke();
}
for(let i=0;i<8000;i++){
 ctx.fillStyle=i%2?'#a2521118':'#fff9e833';ctx.fillRect(Math.random()*1200,Math.random()*1200,2,2);
}
ctx.restore();
function updateName(){
 const value=nameField.value.trim();
 engrave.textContent=value;
 ctx.font='800 100px "Golos Text", Arial, sans-serif';
 const scale=Math.min(5.35,2680/Math.max(1,ctx.measureText(value).width));
 engrave.style.fontSize=scale+'cqw';
}
nameField.addEventListener('input',updateName);
nameField.addEventListener('focus',()=>nameField.select());
updateName();document.fonts.ready.then(updateName);
function menu(on){
 $('#menu').classList.toggle('open',on);$('#burger').setAttribute('aria-expanded',String(on));$('#burger').textContent=on?'×':'☰';
}
$('#burger').onclick=()=>menu(!$('#menu').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#burger'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
if(motion){
 let x=0,y=0,tx=0,ty=0,frame=0;
 function move(){
 x+=(tx-x)*.12;y+=(ty-y)*.12;
 $('.product').style.setProperty('--x',x+'px');$('.product').style.setProperty('--y',y+'px');
 $('#sun').style.transform='translate('+(-x*.5)+'px,'+(-y*.5)+'px)';
 frame=Math.abs(tx-x)+Math.abs(ty-y)>.03?requestAnimationFrame(move):0;
 }
 function target(a,b){tx=a;ty=b;if(!frame)move()}
 $('.hero').onpointermove=e=>{
 if(e.pointerType!=='mouse')return;
 const r=e.currentTarget.getBoundingClientRect();
 target(((e.clientX-r.left)/r.width-.5)*25,((e.clientY-r.top)/r.height-.5)*16);
 };
 $('.hero').onpointerleave=()=>target(0,0);
}
const kind=$('#kind'),qty=$('#qty'),date=$('#date'),dialog=$('dialog'),result=$('#result');
document.querySelectorAll('[data-item]').forEach(el=>{
 el.onclick=e=>{
 e.preventDefault();kind.selectedIndex=Number(el.dataset.item);
 $('#order').scrollIntoView();kind.focus({preventScroll:true});
 };
 if(motion&&el.matches('button')){
 el.onpointermove=e=>{
 if(e.pointerType!=='mouse')return;
 const r=el.getBoundingClientRect();
 el.style.setProperty('--a',(.5-(e.clientY-r.top)/r.height)*10+'deg');
 el.style.setProperty('--b',((e.clientX-r.left)/r.width-.5)*12+'deg');
 };
 el.onpointerleave=()=>el.removeAttribute('style');
 }
});
function step(delta){qty.value=Math.min(9999,Math.max(1,Math.trunc(Number(qty.value))+delta))}
$('#less').onclick=()=>step(-1);$('#more').onclick=()=>step(1);
function updateDate(){date.min=new Date(Date.now()+7*3600000).toISOString().slice(0,10)}
updateDate();date.onfocus=updateDate;
function message(item,quantity,city,day,wish){
 return ['Здравствуйте! '+(item==='Именные карандашницы'?'Выпуск 2027. ':'')+'Интересует заказ в мастерской «Деревянный стиль».',
 item+', '+quantity+' шт.', 'Город получения — '+city+'.',
 day?'Нужно к '+day.split('-').reverse().join('.')+'.':'',wish,
 'Пришлите, пожалуйста, доступные варианты и стоимость тиража. Какие сроки изготовления и доставки?'].filter(Boolean).join('\n');
}
$('#city').oninput=e=>e.target.setCustomValidity('');
$('form').onsubmit=e=>{
 e.preventDefault();updateDate();
 const city=$('#city');
 city.setCustomValidity(city.value.trim()?'':'Укажите город');
 if(!e.target.reportValidity())return;
 result.value=message(kind.value,qty.value,city.value.trim(),date.value,$('#wish').value.trim());
 $('[role=status]').textContent='';dialog.showModal();
};
$('#close').onclick=()=>dialog.close();
$('#copy').onclick=async()=>{
 const status=$('[role=status]');
 try{await navigator.clipboard.writeText(result.value);status.textContent='Скопировано. Откройте VK и вставьте текст.'}
 catch{result.focus();result.select();status.textContent='Скопируйте выделенный текст вручную.'}
};
