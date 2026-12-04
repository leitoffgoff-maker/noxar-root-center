// GENESIS 0.4.0 — evidence-gated recommendation engine.
export const brands=['REDMAGIC / ZTE','Samsung','Xiaomi / Redmi / POCO','Google Pixel','OnePlus','OPPO / Realme','Vivo / iQOO','Honor / Huawei','Infinix / TECNO','Motorola','Otra','Android Emulator'];
export const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase().replace(/\s+/g,' ');
export const catalog=[
{id:'aosp-avd',name:'Android Emulator (AOSP)',icon:'AV',type:'root-temporal',environment:'virtual',description:'Entorno de desarrollo con privilegios elevados autorizados. No rootea el teléfono físico.',source:'Android Developers',url:'https://developer.android.com/studio/run/managing-avds',requirements:'Android Studio e imagen AOSP sin Google Play.',steps:['Abre Device Manager en Android Studio.','Crea un dispositivo virtual con una imagen AOSP.','Consulta el apartado oficial de privilegios elevados y sus opciones para volver al modo normal.'],risk:'Usa un dispositivo virtual de prueba; no contiene los datos de tu teléfono.',reviewed:'2026-12-04'},
{id:'kernelsu',name:'KernelSU',icon:'KS',type:'gestor',environment:'physical',description:'Gestor de privilegios integrado con el kernel; instalar el gestor no concede root por sí solo.',source:'KernelSU',url:'https://kernelsu.org/es_ES/guide/installation.html',requirements:'Kernel compatible y método de instalación autorizado; la compatibilidad depende del kernel.',steps:['Comprueba tu modelo y compilación en Ajustes.','Consulta la documentación oficial para identificar los requisitos del kernel.','No instales una imagen de otro modelo; prepara un respaldo y un método oficial de recuperación.'],risk:'Una imagen incompatible puede impedir el arranque.',reviewed:'2026-12-04'},
{id:'termux',name:'Termux',icon:'TX',type:'auxiliar',environment:'physical',description:'Terminal Linux en Android. No concede root.',source:'Termux',url:'https://github.com/termux/termux-app',requirements:'Android 7 o superior para soporte completo.',steps:['Abre el proyecto oficial.','Consulta los requisitos y las fuentes de distribución admitidas.','No mezcles paquetes de fuentes con firmas diferentes.'],risk:'No requiere root para su función principal.',reviewed:'2026-12-04'},
{id:'scrcpy',name:'scrcpy',icon:'SC',type:'auxiliar',environment:'physical',description:'Visualiza y controla Android desde un ordenador autorizado. No concede root.',source:'Genymobile',url:'https://github.com/Genymobile/scrcpy',requirements:'Android 5 o superior y conexión de depuración autorizada.',steps:['Consulta los requisitos del proyecto.','Usa la conexión autorizada a tu propio equipo.','Revoca la autorización de depuración cuando termines.'],risk:'Autoriza únicamente equipos de confianza.',reviewed:'2026-12-04'}
];
// No physical-device method is promoted without exact, independently reviewed evidence.
export const evidence=[];
export function recommend(profile,records=evidence,items=catalog){
 const brand=norm(profile.brand),model=norm(profile.model);
 if(!brand||!model)return {status:'incomplete',matches:[],related:[],missing:['brand','model']};
 if(brand===norm('Android Emulator')&&['aosp','android emulator aosp','avd aosp'].includes(model)){
 return {status:'verified-virtual',matches:items.filter(x=>x.id==='aosp-avd'),related:[],missing:[]};
 }
 const candidates=records.filter(r=>r.reviewed===true&&r.source&&norm(r.brand)===brand&&norm(r.model)===model&&r.android&&r.firmware&&r.patch&&r.architecture&&r.authorized===true&&r.temporary===true);
 const matches=candidates.filter(r=>['android','firmware','patch','architecture'].every(k=>norm(profile[k])&&norm(profile[k])===norm(r[k]))).map(r=>items.find(x=>x.id===r.toolId&&x.type==='root-temporal'&&x.environment==='physical')).filter(Boolean);
 const unique=[...new Map(matches.map(x=>[x.id,x])).values()].slice(0,3);
 const missing=candidates.length?['android','firmware','patch','architecture'].filter(k=>!norm(profile[k])):[];
 return {status:unique.length?'verified':missing.length?'needs-details':'unverified',matches:unique,missing,related:items.filter(x=>x.type==='gestor'||x.type==='auxiliar').slice(0,3)};
}
