(()=>{
'use strict';
const DB={"length":{"initial":"m","units":[{"key":"mm","ko":"mm (밀리미터)","en":"mm (millimeter)","factor":0.001},{"key":"cm","ko":"cm (센티미터)","en":"cm (centimeter)","factor":0.01},{"key":"m","ko":"m (미터)","en":"m (meter)","factor":1},{"key":"km","ko":"km (킬로미터)","en":"km (kilometer)","factor":1000},{"key":"in","ko":"in (인치)","en":"in (inch)","factor":0.0254},{"key":"ft","ko":"ft (피트)","en":"ft (foot)","factor":0.3048},{"key":"yd","ko":"yd (야드)","en":"yd (yard)","factor":0.9144},{"key":"mi","ko":"mile (마일)","en":"mile","factor":1609.344}]},"weight":{"initial":"kg","units":[{"key":"mg","ko":"mg (밀리그램)","en":"mg (milligram)","factor":1e-06},{"key":"g","ko":"g (그램)","en":"g (gram)","factor":0.001},{"key":"kg","ko":"kg (킬로그램)","en":"kg (kilogram)","factor":1},{"key":"oz","ko":"oz (온스)","en":"oz (ounce)","factor":0.028349523125},{"key":"lb","ko":"lb (파운드)","en":"lb (pound)","factor":0.45359237},{"key":"t","ko":"t (미터톤)","en":"t (metric tonne)","factor":1000},{"key":"shortton","ko":"US ton (미국 단톤)","en":"US short ton","factor":907.18474}]},"volume":{"initial":"l","units":[{"key":"ml","ko":"mL (밀리리터)","en":"mL (milliliter)","factor":0.001},{"key":"l","ko":"L (리터)","en":"L (liter)","factor":1},{"key":"m3","ko":"m³ (세제곱미터)","en":"m³ (cubic meter)","factor":1000},{"key":"flozus","ko":"US fl oz (미국 액량 온스)","en":"US fl oz","factor":0.0295735295625},{"key":"cupus","ko":"US cup (미국 컵)","en":"US cup","factor":0.2365882365},{"key":"galus","ko":"US gal (미국 갤런)","en":"US gallon","factor":3.785411784},{"key":"galuk","ko":"UK gal (영국 갤런)","en":"Imperial gallon","factor":4.54609}]},"data":{"initial":"mb","units":[{"key":"bit","ko":"bit (비트)","en":"bit","factor":0.125},{"key":"b","ko":"B (바이트)","en":"B (byte)","factor":1},{"key":"kb","ko":"KB (10³ B)","en":"KB (10³ B)","factor":1000.0},{"key":"mb","ko":"MB (10⁶ B)","en":"MB (10⁶ B)","factor":1000000.0},{"key":"gb","ko":"GB (10⁹ B)","en":"GB (10⁹ B)","factor":1000000000.0},{"key":"tb","ko":"TB (10¹² B)","en":"TB (10¹² B)","factor":1000000000000.0},{"key":"kib","ko":"KiB (2¹⁰ B)","en":"KiB (2¹⁰ B)","factor":1024},{"key":"mib","ko":"MiB (2²⁰ B)","en":"MiB (2²⁰ B)","factor":1048576},{"key":"gib","ko":"GiB (2³⁰ B)","en":"GiB (2³⁰ B)","factor":1073741824}]},"pressure":{"initial":"kpa","units":[{"key":"pa","ko":"Pa (파스칼)","en":"Pa (pascal)","factor":1},{"key":"kpa","ko":"kPa (킬로파스칼)","en":"kPa","factor":1000},{"key":"mpa","ko":"MPa (메가파스칼)","en":"MPa","factor":1000000.0},{"key":"bar","ko":"bar (바)","en":"bar","factor":100000.0},{"key":"psi","ko":"psi (제곱인치당 파운드힘)","en":"psi","factor":6894.757293168},{"key":"atm","ko":"atm (표준대기압)","en":"atm (standard atmosphere)","factor":101325},{"key":"mmhg","ko":"mmHg (수은주밀리미터)","en":"mmHg","factor":133.322387415}]},"time":{"initial":"h","units":[{"key":"ms","ko":"ms (밀리초)","en":"ms (millisecond)","factor":0.001},{"key":"s","ko":"초","en":"second","factor":1},{"key":"min","ko":"분","en":"minute","factor":60},{"key":"h","ko":"시간","en":"hour","factor":3600},{"key":"day","ko":"일 (24시간)","en":"day (24 hours)","factor":86400},{"key":"week","ko":"주 (7일)","en":"week (7 days)","factor":604800}]},"energy":{"initial":"kj","units":[{"key":"j","ko":"J (줄)","en":"J (joule)","factor":1},{"key":"kj","ko":"kJ (킬로줄)","en":"kJ (kilojoule)","factor":1000},{"key":"cal","ko":"cal (열화학 칼로리)","en":"cal (thermochemical)","factor":4.184},{"key":"kcal","ko":"kcal (킬로칼로리)","en":"kcal","factor":4184},{"key":"wh","ko":"Wh (와트시)","en":"Wh (watt-hour)","factor":3600},{"key":"kwh","ko":"kWh (킬로와트시)","en":"kWh","factor":3600000},{"key":"btu","ko":"BTU (국제표준)","en":"BTU (IT)","factor":1055.05585262}]},"power":{"initial":"kw","units":[{"key":"w","ko":"W (와트)","en":"W (watt)","factor":1},{"key":"kw","ko":"kW (킬로와트)","en":"kW (kilowatt)","factor":1000},{"key":"mw","ko":"MW (메가와트)","en":"MW (megawatt)","factor":1000000.0},{"key":"hp","ko":"hp (기계식 마력)","en":"hp (mechanical)","factor":745.6998715822702},{"key":"ps","ko":"PS (미터식 마력)","en":"PS (metric horsepower)","factor":735.49875}]},"fuel":{"initial":"kml","units":[{"key":"kml","ko":"km/L (킬로미터/리터)","en":"km/L","factor":1},{"key":"l100","ko":"L/100km (100km당 리터)","en":"L/100km","factor":1},{"key":"mpgus","ko":"US MPG (미국)","en":"US MPG","factor":1},{"key":"mpguk","ko":"UK MPG (영국)","en":"UK MPG","factor":1}]},"torque":{"initial":"nm","units":[{"key":"nm","ko":"N·m (뉴턴미터)","en":"N·m (newton meter)","factor":1},{"key":"knm","ko":"kN·m (킬로뉴턴미터)","en":"kN·m","factor":1000},{"key":"kgfm","ko":"kgf·m (킬로그램힘미터)","en":"kgf·m","factor":9.80665},{"key":"lbft","ko":"lb·ft (파운드힘피트)","en":"lb·ft","factor":1.3558179483314003},{"key":"lbin","ko":"lb·in (파운드힘인치)","en":"lb·in","factor":0.1129848290276167}]},"density":{"initial":"kgm3","units":[{"key":"kgm3","ko":"kg/m³ (킬로그램/세제곱미터)","en":"kg/m³","factor":1},{"key":"gcm3","ko":"g/cm³ (그램/세제곱센티미터)","en":"g/cm³","factor":1000},{"key":"gml","ko":"g/mL (그램/밀리리터)","en":"g/mL","factor":1000},{"key":"kgl","ko":"kg/L (킬로그램/리터)","en":"kg/L","factor":1000},{"key":"lbft3","ko":"lb/ft³ (파운드/세제곱피트)","en":"lb/ft³","factor":16.01846337396014}]},"angle":{"initial":"deg","units":[{"key":"deg","ko":"° (도)","en":"° (degree)","factor":1},{"key":"rad","ko":"rad (라디안)","en":"rad (radian)","factor":57.29577951308232},{"key":"grad","ko":"gon (그라디안)","en":"gon (gradian)","factor":0.9},{"key":"turn","ko":"turn (회전)","en":"turn (revolution)","factor":360},{"key":"arcmin","ko":"′ (분각)","en":"′ (arcminute)","factor":0.016666666666666666},{"key":"arcsec","ko":"″ (초각)","en":"″ (arcsecond)","factor":0.0002777777777777778}]}};
const kind=document.body.dataset.tool;const spec=DB[kind]; if(!spec)return;
const ko=document.documentElement.lang==='ko'; const $=id=>document.getElementById(id);
const input=$('amount'),select=$('unit'),results=$('results'),error=$('input-msg');let records=[];
for(const u of spec.units){const el=document.createElement('option');el.value=u.key;el.textContent=u[ko?'ko':'en'];select.append(el)}
select.value=spec.initial;
// v24: focused pair comparison, practical presets, and swap controls.
const presets={
 length:[['100 cm','100','cm'],['6 ft','6','ft'],['13.3 in','13.3','in']],
 weight:[['1 kg','1','kg'],['10 lb','10','lb'],['500 g','500','g']],
 volume:[['1 L','1','l'],['1 US gal','1','galus'],['250 mL','250','ml']],
 data:[['1 GiB','1','gib'],['100 MB','100','mb'],['1 GB','1','gb']],
 pressure:[['1 atm','1','atm'],['32 psi','32','psi'],['100 kPa','100','kpa']],
 time:[['90 min','90','min'],['48 h','48','h'],['7 days','7','day']],
 energy:[['1 kWh','1','kwh'],['500 kcal','500','kcal'],['1000 J','1000','j']],
 power:[['100 kW','100','kw'],['150 PS','150','ps'],['1 hp','1','hp']],
 fuel:[['10 km/L','10','kml'],['30 US MPG','30','mpgus'],['7 L/100km','7','l100']],
 torque:[['200 N·m','200','nm'],['100 lb·ft','100','lbft'],['10 kgf·m','10','kgfm']],
 density:[['1 g/cm³','1','gcm3'],['1000 kg/m³','1000','kgm3'],['62.4 lb/ft³','62.4','lbft3']],
 angle:[['180°','180','deg'],['π rad','3.141592653589793','rad'],['1 turn','1','turn']]
};
const targets={length:'in',weight:'lb',volume:'galus',data:'mib',pressure:'psi',time:'min',energy:'kwh',power:'hp',fuel:'l100',torque:'lbft',density:'gcm3',angle:'rad'};
const comparison=document.createElement('section'); comparison.className='converter-comparison';comparison.setAttribute('aria-label',ko?'선택 단위 비교':'Selected unit comparison');
const compareTitle=document.createElement('h3');compareTitle.textContent=ko?'선택 단위 빠른 비교':'Quick conversion comparison';
const compareDesc=document.createElement('p');compareDesc.className='compare-help';compareDesc.textContent=ko?'변환할 단위를 선택하거나 단위를 서로 바꿔 보세요.':'Choose a target unit or swap the two units.';
const compareRow=document.createElement('div');compareRow.className='compare-controls';
const targetLabel=document.createElement('label');targetLabel.className='field';const targetText=document.createElement('span');targetText.textContent=ko?'변환할 단위':'Convert to';
const targetSelect=document.createElement('select');targetSelect.id='compare-target';targetSelect.setAttribute('aria-label',ko?'변환할 단위':'Target unit');
for(const u of spec.units){const opt=document.createElement('option');opt.value=u.key;opt.textContent=u[ko?'ko':'en'];targetSelect.append(opt)}
targetSelect.value=targets[kind];targetLabel.append(targetText,targetSelect);
const swap=document.createElement('button');swap.type='button';swap.className='subtle-btn compare-swap';swap.textContent=ko?'↔ 단위 바꾸기':'↔ Swap units';
const comparisonResult=document.createElement('div');comparisonResult.className='compare-output';comparisonResult.setAttribute('aria-live','polite');
const compareValue=document.createElement('strong');compareValue.className='compare-main';
const compareBasis=document.createElement('small');compareBasis.className='compare-basis';comparisonResult.append(compareValue,compareBasis);
compareRow.append(targetLabel,swap);comparison.append(compareTitle,compareDesc,compareRow,comparisonResult);
const presetRow=document.createElement('div');presetRow.className='converter-presets';
const presetLabel=document.createElement('span');presetLabel.textContent=ko?'자주 쓰는 값':'Try an example';presetRow.append(presetLabel);
for(const [label,value,unit] of presets[kind]){const b=document.createElement('button');b.className='subtle-btn';b.type='button';b.textContent=label;b.addEventListener('click',()=>{input.value=value;select.value=unit;show();});presetRow.append(b)}
comparison.append(presetRow);
const resultHeader=document.querySelector('.results-head');if(resultHeader)resultHeader.before(comparison);
function parsedValue(){const raw=input.value.trim().replace(/,/g,'');if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw))return NaN;return Number(raw)}
function updateCompare(){const value=parsedValue();const from=spec.units.find(u=>u.key===select.value);const to=spec.units.find(u=>u.key===targetSelect.value);
if(!from||!to||!Number.isFinite(value)||(kind==='fuel'&&value<=0)||(kind==='data'&&value<0)){
compareValue.textContent='—';compareBasis.textContent=ko?'올바른 값을 입력해 주세요.':'Enter a valid value.';return;}
const result=converted(value,from,to);compareValue.textContent=fmt(result)+' '+to.key;
compareBasis.textContent=fmt(value)+' '+from.key+' = '+fmt(result)+' '+to.key;
}
targetSelect.addEventListener('change',updateCompare);
swap.addEventListener('click',()=>{const value=parsedValue();const oldFrom=spec.units.find(u=>u.key===select.value);const oldTo=spec.units.find(u=>u.key===targetSelect.value);
if(!Number.isFinite(value)||!oldFrom||!oldTo||(kind==='fuel'&&value<=0)||(kind==='data'&&value<0))return;
const next=converted(value,oldFrom,oldTo);if(!Number.isFinite(next))return;
input.value=String(Number(next.toPrecision(13)));select.value=oldTo.key;targetSelect.value=oldFrom.key;show();});
function converted(x,src,target){
 if(kind==='fuel'){
   const kml = src.key==='kml'?x:src.key==='l100'?100/x:src.key==='mpgus'? x*1.609344/3.785411784 : x*1.609344/4.54609;
   if(target.key==='kml')return kml; if(target.key==='l100')return 100/kml;
   if(target.key==='mpgus')return kml*3.785411784/1.609344;
   return kml*4.54609/1.609344;
 }
 return x*src.factor/target.factor;
}
const fmt=v=>Number.isFinite(v)?new Intl.NumberFormat(ko?'ko-KR':'en-US',{maximumFractionDigits:10}).format(Math.abs(v)<1e-13?0:v):'—';
let timer;async function copy(txt){try{await navigator.clipboard.writeText(txt)}catch{const t=document.createElement('textarea');t.value=txt;document.body.append(t);t.select();document.execCommand('copy');t.remove()}const toast=$('toast');toast.textContent=ko?'복사했어요.':'Copied.';toast.hidden=false;clearTimeout(timer);timer=setTimeout(()=>toast.hidden=true,1600)}
function show(){updateCompare();records=[];results.replaceChildren();error.textContent='';let raw=input.value.trim().replace(/,/g,'');
 if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw)||!Number.isFinite(Number(raw))){error.textContent=ko?'올바른 숫자를 입력해 주세요.':'Enter a valid number.';return}
 const v=Number(raw);if(kind==='fuel'&&v<=0){error.textContent=ko?'연비는 0보다 커야 합니다.':'Fuel economy must be greater than zero.';return}
 if(kind==='data'&&v<0){error.textContent=ko?'용량은 0 이상이어야 합니다.':'Data size must not be negative.';return}
 const src=spec.units.find(u=>u.key===select.value);
 for(const u of spec.units){const value=converted(v,src,u);const val=fmt(value);records.push([u[ko?'ko':'en'],val]);
 const box=document.createElement('div');box.className='result'+(src.key===u.key?' primary':''); const head=document.createElement('div');head.className='result-top';
 const label=document.createElement('span');label.className='result-label';label.textContent=u[ko?'ko':'en'];
 const btn=document.createElement('button');btn.className='copy';btn.type='button';btn.textContent=ko?'복사':'Copy';btn.setAttribute('aria-label',label.textContent+' '+(ko?'결과 복사':'copy result'));btn.addEventListener('click',()=>copy(String(value)));
 const strong=document.createElement('strong');strong.textContent=val;head.append(label,btn);box.append(head,strong);results.append(box)}
}
$('copy-all').addEventListener('click',()=>{if(records.length)copy(records.map(row=>row.join(': ')).join('\n'))});
[input,select].forEach(el=>el.addEventListener('input',show));$('year').textContent=new Date().getFullYear();show();
})();