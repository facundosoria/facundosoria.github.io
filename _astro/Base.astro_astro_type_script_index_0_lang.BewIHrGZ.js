var e=document,t=matchMedia(`(prefers-reduced-motion: reduce)`).matches,n=(t,n=e)=>Array.from(n.querySelectorAll(t));if(n(`.diagrama svg`).forEach(e=>{Array.from(e.children).forEach((e,t)=>e.style.setProperty(`--i`,String(t))),n(`path:not([stroke-dasharray])`,e).forEach((e,t)=>{e.setAttribute(`pathLength`,`1`),e.classList.add(`tz`),e.style.setProperty(`--i`,e.parentElement.style.getPropertyValue(`--i`)),e.style.setProperty(`--j`,String(t))})}),[`.resumen .cols>div`,`.nodo`,`section>.titulo`,`.habito`,`.stack .grupo`,`.hechos li`,`.destacado-mas`].forEach(e=>n(e).forEach((t,n)=>{t.classList.add(`ap`),t.style.setProperty(`--k`,e===`.nodo`?`0`:String(Math.min(n,6)))})),`IntersectionObserver`in window&&!t){let e=new IntersectionObserver(t=>t.forEach(t=>{t.isIntersecting&&(t.target.classList.add(`visto`),e.unobserve(t.target))}),{threshold:0,rootMargin:`0px 0px -8% 0px`});n(`.ap`).forEach(t=>e.observe(t))}else n(`.ap`).forEach(e=>e.classList.add(`visto`));var r=e.querySelector(`.recorrido svg`),i=r?.querySelector(`.traza`);if(r&&i){i.setAttribute(`pathLength`,`1`);let e=n(`circle,text`,r);e.forEach(e=>{e.classList.add(`hito`),e.dataset.x=String(((e.getAttribute(`cx`)??e.getAttribute(`x`)??0)-40)/1256)});let a=()=>{let n=r.getBoundingClientRect(),a=innerHeight,o=t?1:Math.max(0,Math.min(1,(a*.92-n.top)/(a*.5)));i.style.setProperty(`--p`,String(1-o)),e.forEach(e=>e.classList.toggle(`visto`,o>=+(e.dataset.x??0)))},o=!1;addEventListener(`scroll`,()=>{o||(o=!0,requestAnimationFrame(()=>{o=!1,a()}))},{passive:!0}),addEventListener(`resize`,a),a()}n(`[data-medio]`).forEach(e=>{let r=n(`video`,e),i=e.querySelector(`[data-play]`);if(!r.length)return;let a=!1;r.forEach(e=>{if(!e.poster||!e.parentElement)return;let t=new Image;t.decoding=`async`,t.loading=`eager`,t.alt=``,t.width=e.width,t.height=e.height;let n=e.parentElement.clientWidth*(devicePixelRatio||1),r=(e.dataset.medidas??``).split(`,`).map(e=>{let t=e.indexOf(`:`);return{ancho:+e.slice(0,t),src:e.slice(t+1)}}).filter(e=>e.ancho&&e.src);t.src=n>0&&r.length?(r.find(e=>e.ancho>=n*.88)??r[r.length-1]).src:e.poster,t.className=`vposter`,t.decode?.().catch(()=>{}),e.parentElement.insertBefore(t,e),e.hidden=!0});let o=e=>{e.hidden&&(e.hidden=!1,e.parentElement?.querySelector(`.vposter`)?.remove())},s=e=>{r.forEach(t=>{e?(o(t),t.play().catch(()=>void 0)):(t.pause(),t.currentTime=0)}),i&&(i.setAttribute(`aria-pressed`,String(a)),i.textContent=(a?i.dataset.tStop:i.dataset.tPlay)??``)};i?.addEventListener(`click`,()=>{a=!a,s(a)}),r.forEach(e=>{let n=e.parentElement??e;n.addEventListener(`click`,()=>{a=!a,s(a)}),t||(n.addEventListener(`mouseenter`,()=>!a&&s(!0)),n.addEventListener(`mouseleave`,()=>!a&&s(!1)))})});var a=e.querySelector(`.avance`),o=e.querySelector(`.portada`),s=n(`.viaje a`),c=s.map(t=>e.getElementById(t.hash.slice(1))),l=-1,u=0,d=()=>{let n=e.documentElement.scrollHeight-innerHeight;a?.style.setProperty(`--av`,String(n>0?Math.min(1,scrollY/n):0)),o&&!t&&o.style.setProperty(`--sal`,Math.min(1,scrollY/(innerHeight*.55)).toFixed(3));let r=0;c.forEach((e,t)=>{e&&e.getBoundingClientRect().top<innerHeight*.45&&(r=t)}),n>0&&scrollY>=n-4&&(r=s.length-1),s.forEach((e,t)=>{e.classList.toggle(`aca`,t===r),e.classList.toggle(`hecha`,t<r)}),r!==l&&(l=r,s.forEach((e,t)=>e.classList.toggle(`recien`,t===r)),clearTimeout(u),u=window.setTimeout(()=>s.forEach(e=>e.classList.remove(`recien`)),2200))},f=!1;addEventListener(`scroll`,()=>{f||(f=!0,requestAnimationFrame(()=>{f=!1,d()}))},{passive:!0}),addEventListener(`resize`,d),d();var p=()=>{let e=document.createElement(`div`);e.setAttribute(`aria-hidden`,`true`),e.inert=!0,e.style.cssText=`position:fixed;left:0;top:0;width:1300px;max-width:100vw;height:100vh;overflow:hidden;opacity:.01;pointer-events:none;z-index:1;contain:layout`;let t=document.querySelector(`.medio img`),n=t?.currentSrc||t?.src;if(n){let t=document.createElement(`div`);t.style.cssText=`width:800px;height:600px;overflow:hidden;border-radius:200px`;let r=new Image;r.alt=``,r.src=n,r.style.cssText=`width:100%;height:100%;display:block`,t.appendChild(r),e.appendChild(t)}[`.aviso`,`.sigue a`,`.grupo`,`.nodo .caja`].forEach(t=>{let n=document.querySelector(t);if(!n)return;let r=n.cloneNode(!0);r.removeAttribute(`id`),r.querySelectorAll(`[id]`).forEach(e=>e.removeAttribute(`id`)),r.classList.remove(`ap`),e.appendChild(r)});let r=document.createElement(`div`);r.textContent=`Aa`,r.style.cssText=`font:800 64px sans-serif;filter:blur(10px);width:400px`,e.appendChild(r),Array.from(e.children).forEach(e=>{let t=e;t.style.position=`absolute`,t.style.top=`0`,t.style.left=`0`,t.style.margin=`0`,t.style.width||(t.style.width=`min(1100px,100vw)`)}),e.children.length&&(document.body.appendChild(e),setTimeout(()=>e.remove(),4e3))};document.readyState===`complete`?setTimeout(p,300):addEventListener(`load`,()=>setTimeout(p,300),{once:!0}),n(`[data-visor]`).forEach(e=>{let t=n(`.lamina`,e),r=n(`.tira button`,e);r.forEach((e,n)=>e.addEventListener(`click`,()=>{t.forEach((e,t)=>{t!==n&&e.querySelector(`[data-play][aria-pressed="true"]`)?.click(),e.classList.toggle(`activa`,t===n)}),r.forEach((e,t)=>e.setAttribute(`aria-pressed`,String(t===n)))}))});var m=`attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`,ee=`
precision highp float;
uniform vec2 uR;
uniform float uT;
uniform float uS;
uniform vec2 uM;
uniform sampler2D uDia,uNoche,uNubes;uniform float uTex; // mapas de la Tierra y cuánto se ve (0 hasta que cargan)
uniform vec4 uO[LUGARES]; // un lugar por cuerpo: x, y (px desde arriba), radio (px) y si se ve (0 = no)

// los mapas de la Tierra: con NITIDO se leen siempre en su máximo detalle
#ifdef NITIDO
#define MAPA(m,p) texture2DLodEXT(m,p,0.)
#else
#define MAPA(m,p) texture2D(m,p,-.6)
#endif

float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*ns(p);p=p*2.03+vec2(17.1,9.2);a*=.5;}return s*1.016;}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}

// densidad de los anillos según el radio: surcos finos y dos divisiones
float anillo(float a,float w){
  // w: cuánto radio entra en un pixel; el detalle más fino que eso se promedia en vez de hacer dientes
  float d=smoothstep(1.28-w,1.34+w,a)*smoothstep(2.32+w,2.22-w,a);
  float k1=1.-smoothstep(.35,1.,w*90.),k2=1.-smoothstep(.35,1.,w*260.),k3=1.-smoothstep(.35,1.,w*620.);
  float k4=1.-smoothstep(.8,2.2,w*170.),k5=1.-smoothstep(.35,1.,w*150.),k0=1.-smoothstep(.8,2.2,w*46.);
  d*=clamp(.60+.30*sin(a*46.)*sin(a*13.+1.)*k0+.16*(ns(vec2(a*28.,7.))-.5)+.20*(ns(vec2(a*90.,3.))-.5)*k1+.10
    +.22*(ns(vec2(a*260.,5.))-.5)*k2+.16*(ns(vec2(a*620.,8.))-.5)*k3+.10*sin(a*170.+2.*ns(vec2(a*40.,1.)))*k4,.10,1.);
  d*=1.-.55*smoothstep(.72,.95,ns(vec2(a*150.,11.)))*k5-.14*(1.-k5);   // huecos finos entre surcos
  d*=1.-.9*smoothstep(1.71-w,1.735+w,a)*smoothstep(1.80+w,1.775-w,a)*min(1.,.045/(.045+w));
  d*=1.-.85*smoothstep(2.02-w,2.035+w,a)*smoothstep(2.08+w,2.065-w,a)*min(1.,.030/(.030+w));
  d*=1.-.7*smoothstep(1.50-w,1.512+w,a)*smoothstep(1.545+w,1.533-w,a)*min(1.,.022/(.022+w));
  return d;
}

// una capa de estrellas: puntos nítidos medidos en pixeles (no se agrandan en pantallas grandes),
// con halo tenue, titileo y, en las más brillantes, destellos en cruz
vec3 capa(vec2 p,float dens,float cel,float tam){
  vec2 g=floor(p),f=fract(p);
  float h=h21(g);
  if(h>dens)return vec3(0.);
  vec2 c=vec2(h21(g+1.3),h21(g+7.7))*.7+.15;
  float b=h21(g+3.1);
  vec2 dp=(f-c)*cel;                       // distancia en pixeles
  float d2=dot(dp,dp);
  float rad=tam*(.55+.9*b*b);
  float tw=.70+.30*sin(uT*(1.2+b*3.4)+b*40.);
  float i=exp(-d2/(rad*rad))*(.45+.75*b)+.10*b*exp(-d2/(rad*rad*14.));
  if(b>.90&&tam>.9){
    float l=rad*(4.+14.*(b-.90)*10.);
    vec2 ad=abs(dp);
    i+=(exp(-ad.y*ad.y*1.6)*exp(-ad.x/l)+exp(-ad.x*ad.x*1.6)*exp(-ad.y/l))*.50*(b-.90)*10.;
  }
  float k=h21(g+9.9);
  vec3 col=mix(vec3(.70,.80,1.),vec3(1.,.90,.76),k);
  col=mix(col,vec3(1.,.72,.62),step(.93,k));
  return col*i*tw;
}

vec3 cielo(vec2 q){
  // q: pixeles con el desplazamiento del scroll ya aplicado por capa
  vec3 c=vec3(0.);
  vec2 a=(q+vec2(0.,uS*.10*uR.y)-uM*uR.y*.006)/uR.y;
  vec2 b=(q+vec2(0.,uS*.22*uR.y)-uM*uR.y*.014)/uR.y;
  vec2 d=(q+vec2(0.,uS*.40*uR.y)-uM*uR.y*.028)/uR.y;
  c+=capa(a*95.,.26,uR.y/95.,.62)*.55;
  c+=capa(a*46.+13.,.20,uR.y/46.,.80)*.75;
  c+=capa(b*24.+31.,.14,uR.y/24.,1.00)*.95;
  c+=capa(d*11.+77.,.08,uR.y/11.,1.30)*1.25;
  // nebulosa
  vec2 n=(q+vec2(0.,uS*.16*uR.y))/uR.y;
  float f1=fbm(n*1.25+vec2(uT*.018,uT*.006));
  float f2=fbm(n*2.6+f1*1.7+4.+vec2(-uT*.012,uT*.02));
  float f3=fbm(n*6.5+f2*2.4+9.);
  float m=smoothstep(.30,.80,f1*.6+f2*.55)*(.45+1.1*f3);
  float fase=uS*.33;
  vec3 k1=mix(vec3(.20,.12,.42),vec3(.05,.26,.36),.5+.5*sin(fase));
  vec3 k2=mix(vec3(.48,.16,.30),vec3(.42,.26,.10),.5+.5*sin(fase*.7+1.3));
  c+=mix(k1,k2,f2)*m*.74;
  c+=vec3(.30,.20,.62)*smoothstep(.50,.92,f1*.5+f3*.6)*m*.60;   // vetas violetas más finas
  // estrellas fugaces: una cada pocos segundos, cada vez por un lugar distinto
  for(int j=0;j<2;j++){
    float tt=uT*(.17+.06*float(j))+float(j)*3.7;
    float id=floor(tt),f=fract(tt)/.22;
    if(f<1.){
      vec2 ini=vec2(.15+.8*h21(vec2(id,1.+float(j))),.05+.55*h21(vec2(id,2.)))*uR;
      vec2 dir=normalize(vec2(-.9+.5*h21(vec2(id,3.)),.42));
      vec2 cab=ini+dir*f*uR.y*.55;
      vec2 pa=q-cab;
      float lar=clamp(dot(pa,-dir),0.,uR.y*.16);
      float dist=length(pa+dir*lar);
      c+=vec3(.85,.93,1.)*exp(-dist*dist/(uR.y*uR.y*.0000035))*(1.-lar/(uR.y*.16))*sin(f*3.1416)*1.4;
    }
  }
  return c;
}

#ifdef T2
void lente(inout vec2 q,inout vec3 banda,vec2 fc,vec4 o){
  if(o.w<.5)return;
  vec2 d=fc-o.xy;float r=length(d)/o.z;
  q-=normalize(d+.0001)*o.z*.16/(r*r+.12);
  // franja de polvo y estrellas detrás del agujero: al pasar por la lente se dobla y forma el anillo de Einstein
  if(r<4.2){
    vec2 e=rot(-.38)*((q-o.xy)/o.z);
    float g1=fbm(e*vec2(1.5,4.2)+vec2(uT*.012,7.));
    float g2=fbm(e*vec2(3.4,8.)+g1*2.+21.);
    float ancho=exp(-e.y*e.y*(5.5+3.*g1));
    float polvo=smoothstep(.38,.75,g2)*exp(-e.y*e.y*26.);
    vec3 kb=mix(vec3(.50,.30,.18),vec3(.98,.82,.62),smoothstep(.35,.8,g1));
    banda+=kb*ancho*(.25+.95*g1)*(1.-.8*polvo)*exp(-e.x*e.x*.075)*smoothstep(4.2,2.6,r)*.34;
  }
}
#endif

// Los cuerpos: cada uno pinta sobre col. o: x, y (px desde arriba), radio (px) y si se ve (0 = no)
#ifdef T1
void cuerpo1(inout vec3 col,vec2 fc,vec4 o){
  if(o.w<.5)return;
  float R=o.z;
  vec2 d=(fc-o.xy)/R;
  float r=length(d);
  if(r>4.2)return;
  // ---- planeta: la Tierra (mapas reales de día, de noche y de nubes) con anillos; gira sobre el eje de los anillos,
  // tormentas, relámpagos de tormenta del lado de noche, sombras entre planeta y anillos, y dos lunas
  vec2 e=rot(-.42)*d;
  vec3 Ls=normalize(vec3(rot(-.42)*vec2(-.70,-.44),.30));   // dirección del sol
  vec3 Nr=vec3(0.,-.9656,.26);                               // normal del plano de los anillos
  float gt=uT*.11;
  if(r>.98&&r<3.4){
    vec2 pv=rot(.95)*d;
    float n1=fbm(pv*vec2(.9,1.6)+vec2(uT*.01,3.));
    float n2=fbm(pv*vec2(2.4,3.6)+n1*2.2+9.);
    float nub=smoothstep(.48,.82,n1*.55+n2*.6)*exp(-pv.y*pv.y*1.1)*smoothstep(3.4,1.6,r);
    col+=mix(vec3(.10,.16,.34),vec3(.40,.55,.90),n2)*nub*.22;
  }
  float px=max(1.5/R,.003);                                  // ancho del borde: un pixel y medio
  float cob=smoothstep(1.,1.-px,r);                          // cuánto tapa el planeta
  // resplandor de la atmósfera, más fuerte del lado del sol; sigue por detrás del borde para que no quede una línea oscura
  if(r>1.-px){
    float lado=smoothstep(-.6,.7,dot(e/r,Ls.xy)),fu=max(r-1.,0.);
    col+=vec3(.30,.55,1.)*exp(-fu*10.)*.78*(.26+.74*lado)*uTex;
    col+=vec3(.45,.72,1.)*exp(-fu*70.)*.55*(.40+.60*lado)*uTex;   // capa fina y brillante pegada al borde, en toda la vuelta
  }
  if(r<1.){
    // la Tierra con mapas reales: de día continentes, mar y nubes; de noche, las luces de las ciudades
    float z=sqrt(1.-r*r);
    vec3 P=vec3(e,z);
    float lat=asin(clamp(dot(P,Nr),-1.,1.));                 // norte hacia arriba
    float lon=atan(P.x,dot(P,vec3(0.,.26,.9656)));
    float ux=lon/6.28318;
#ifdef DER
    // con mipmaps: se elige la versión de la longitud que no salta en este pixel, así no queda una costura
    float ub=fract(ux);
    ux=fwidth(ux)<=fwidth(ub)?ux:ub;
#endif
    vec2 uv=vec2(ux+fract(uT*.0065),.5-lat/3.14159);
    vec2 uvn=vec2(uv.x+fract(uT*.0016),uv.y);                 // las nubes derivan un poco más rápido
    vec3 dia3=MAPA(uDia,uv).rgb;
    vec3 noc3=MAPA(uNoche,uv).rgb;
    float nube=MAPA(uNubes,uvn).r;
    float sol=dot(P,Ls);
    float dia=smoothstep(-.10,.22,sol);
    // sombra de los anillos sobre el planeta (solo donde da el sol)
    float tq=-dot(P,Nr)/dot(Ls,Nr);
    float sombra=tq>0.?anillo(length(P+Ls*tq),.012)*.70:0.;
    float luz=pow(clamp(sol,0.,1.),.75)*(1.-sombra);
    // el mar refleja el sol; la tierra no
    float mar=smoothstep(.10,.0,dia3.r-dia3.b+.06)*step(dia3.r,.35);
    vec3 Hh=normalize(Ls+vec3(0.,0.,1.));
    float espejo=pow(max(dot(P,Hh),0.),60.)*mar*(1.-nube);
    vec3 sup=dia3*1.18+vec3(1.,.95,.85)*espejo*.9;
    sup=mix(sup,vec3(1.),nube*.92);                            // nubes
    vec3 pl=sup*(.012+1.25*luz);
    // de noche: ciudades encendidas, tapadas en parte por las nubes
    vec3 ciudades=noc3*noc3*vec3(1.,.82,.52)*3.2*(1.-nube*.75);
    pl+=ciudades*(1.-dia);
    pl+=vec3(.02,.03,.05)*nube*(1.-dia);                       // las nubes apenas se adivinan a la luz de la luna
    // atmósfera: borde azul del lado de día y una línea anaranjada en el amanecer
    float borde=pow(1.-z,2.6);
    pl+=vec3(.30,.56,1.)*borde*(.06+1.05*dia);
    pl+=vec3(.40,.68,1.)*pow(1.-z,7.)*(.50+.75*dia);          // línea azul de la atmósfera en el borde, también del lado de noche
    pl+=vec3(1.,.50,.22)*pow(1.-z,1.6)*smoothstep(.24,.0,abs(sol))*.22;
    col=mix(col,pl,cob*uTex);
  }
  // anillos
  vec2 an=vec2(e.x,e.y/.26);
  float ar=length(an);
  float dens=anillo(ar,length(vec2(an.x,an.y/.26))/(max(ar,.001)*R));
  if(dens>.002){
    vec3 Q=vec3(e,e.y*.9656/.26);                            // el punto del anillo, en 3D
    float vis=Q.z>0.?1.:1.-cob;                              // la parte de atrás se esconde tras el planeta, con el mismo borde suave
    if(vis>0.){
      float bq=dot(Q,Ls);
      float luzQ=bq<0.?smoothstep(.92,1.06,sqrt(max(dot(Q,Q)-bq*bq,0.))):1.;   // sombra del planeta
      vec3 cAn=mix(vec3(.95,.92,.86),vec3(.72,.78,.90),smoothstep(1.4,2.25,ar));
      float chispa=.94+.10*ns(vec2(atan(an.y,an.x)*6.-uT*.25,ar*40.));
      col=mix(col,cAn*(.06+.95*luzQ)*chispa,clamp(dens,0.,1.)*.88*vis*uTex);
    }
  }
}
#endif

#ifdef T2
void cuerpo2(inout vec3 col,vec2 fc,vec4 o){
  if(o.w<.5)return;
  float R=o.z;
  vec2 d=(fc-o.xy)/R;
  float r=length(d);
  if(r>4.2)return;
  // ---- agujero negro: cada rayo de luz se curva al pasar cerca (Schwarzschild aproximado)
  // y cruza el disco de acreción una o más veces; por eso el lado de atrás se ve por arriba y por abajo.
  col+=vec3(1.,.62,.30)*exp(-r*1.05)*.085;
  if(r<2.85){
    float D=30.;
    vec3 rd=normalize(vec3(d*5.2,D));
    vec3 N=vec3(0.,cos(.12),-sin(.12));N.xy=rot(.24)*N.xy;
    vec3 U=normalize(cross(N,vec3(0.,0.,1.)));vec3 V=cross(N,U);
    vec3 p=vec3(0.,0.,-D)+rd*(D-13.);vec3 v=rd;
    vec3 hc=cross(p,v);float h2=dot(hc,hc);
    vec3 acc=vec3(0.);float op=0.;float cap=0.;float minr=99.;
    float f1=fract(uT*.05),f2=fract(uT*.05+.5);
    for(int k=0;k<46;k++){
      float r2=dot(p,p);float rr=sqrt(r2);
      minr=min(minr,rr);
      if(rr<1.){cap=1.;break;}
      if(rr>15.&&dot(p,v)>0.)break;
      float dt=clamp(.17*rr,.045,1.9);
      v-=1.5*h2*p/(r2*r2*rr)*dt;
      vec3 pn=p+v*dt;
      float s0=dot(p,N),s1=dot(pn,N);
      if(s0*s1<0.&&op<.98){
        vec3 hp=mix(p,pn,s0/(s0-s1));
        float hr=length(hp);
        if(hr>2.6&&hr<14.){
          vec2 uv=vec2(dot(hp,U),dot(hp,V));
          float w=pow(hr,-1.5)*46.;                    // giro kepleriano: adentro va más rápido
          float a1=fbm(rot(f1*w)*uv*.95+3.);
          float a2=fbm(rot(f2*w)*uv*.95+3.);
          float gas=mix(a1,a2,abs(1.-2.*f1));
          float surcos=.62+.30*ns(vec2(hr*3.1,2.))+.16*ns(vec2(hr*11.,5.))+.10*sin(hr*4.5+gas*6.);
          // grumos y hebras finas que arrastra el giro
          float ang=atan(uv.y,uv.x);
          float hebra=mix(ns(vec2((ang+f1*w)*7.,hr*9.)),ns(vec2((ang+f2*w)*7.,hr*9.)),abs(1.-2.*f1));
          float grano=fbm(rot(f1*w)*uv*4.2+11.);
          surcos*=.72+.42*hebra+.30*(grano-.5);
          float dens=smoothstep(2.6,3.2,hr)*smoothstep(14.,7.5,hr)*(.42+1.15*gas)*surcos;
          float x=(hr-2.6)/11.4;
          vec3 cD=mix(vec3(1.,.97,.92),vec3(1.,.72,.40),smoothstep(0.,.34,x));
          cD=mix(cD,vec3(.86,.38,.14),smoothstep(.26,.70,x));
          cD=mix(cD,vec3(.36,.12,.05),smoothstep(.60,1.,x));
          // efecto Doppler: el lado que viene hacia la cámara brilla más y se ve más blanco
          vec3 od=normalize(cross(N,hp));
          float be=.30*sqrt(2.6/hr);
          float dop=1./(1.-be*dot(od,-normalize(v)));
          cD=mix(cD*vec3(1.,.70,.52),cD,clamp(dop,0.,1.));
          cD=mix(cD,vec3(1.,.96,.90),clamp((dop-1.)*.55,0.,.45));
          float luz=pow(3./hr,1.45)*2.1*dop*dop*dop*sqrt(max(1.-1./hr,0.));
          float a=clamp(dens,0.,1.)*.92;
          acc+=(1.-op)*a*cD*luz;
          op+=(1.-op)*a;
        }
      }
      p=pn;
    }
    // sombra y anillo de fotones calculados con el parámetro de impacto del rayo: quedan lisos, sin dientes
    float bi=sqrt(h2);
    float fuera=smoothstep(2.54,2.66,bi);
    // pegado a la sombra casi no llega luz del fondo: queda el hueco oscuro entre el anillo y el disco
    col=col*(1.-op)*fuera*mix(.10,1.,smoothstep(2.6,5.6,bi))+acc;
    float an=max(bi-2.60,0.);
    vec3 fot=vec3(1.,.95,.86)*exp(-an*13.)*1.15+vec3(1.,.66,.34)*exp(-an*3.)*.22;
    col+=fot*fuera*(1.-op*.85);
  }
}
#endif

#ifdef T3
void cuerpo3(inout vec3 col,vec2 fc,vec4 o){
  if(o.w<.5)return;
  float R=o.z;
  vec2 d=(fc-o.xy)/R;
  float r=length(d);
  if(r>4.2)return;
  // ---- estrella de neutrones (púlsar): gira sobre un eje y su eje magnético, inclinado, barre el espacio
  vec3 col0=col;
  vec3 A=normalize(vec3(.30,-.84,.45));                 // eje de rotación
  vec3 E1=normalize(cross(A,vec3(0.,0.,1.)));vec3 E2=cross(A,E1);
  float ph=uT*2.4;
  vec3 m=normalize(.78*A+.62*(cos(ph)*E1+sin(ph)*E2)); // eje magnético
  float fl=length(m.xy);vec2 u=m.xy/max(fl,.001);
  float al=dot(d,u);float pe=d.x*u.y-d.y*u.x;
  // viento del púlsar: ondas finas y fibras de gas en el plano del ecuador, y chorro con nudos por el eje de rotación
  vec2 a2=normalize(A.xy);
  float ja=dot(d,a2),jb=d.x*a2.y-d.y*a2.x;
  vec2 ec=vec2(jb,ja/abs(A.z));float er=length(ec);
  float w1=fbm(ec*2.4+uT*.04),w2=fbm(ec*6.+w1*2.+7.);
  float fibra=pow(1.-abs(2.*w2-1.),4.);
  float ondas=pow(.5+.5*sin((er+(w1-.5)*.22)*12.-uT*4.2),10.)*exp(-er*1.2)*smoothstep(.22,.5,er);
  vec3 kv=mix(vec3(.30,.62,1.),vec3(.62,.40,1.),smoothstep(.4,2.2,er));
  col+=kv*(ondas*(.35+.9*fibra)+fibra*exp(-er*1.6)*smoothstep(.2,.5,er)*.12)*.62;
  col+=vec3(.26,.50,1.)*exp(-pow((er-.75)*2.4,2.))*(.05+.10*fibra);
  float js=jb/(.030+abs(ja)*.035);
  float nudo=.45+.55*ns(vec2(abs(ja)*7.-uT*3.,1.+step(0.,ja)*5.));
  col+=vec3(.55,.75,1.)*(exp(-js*js)*.5+exp(-js*js*8.)*.6)*exp(-abs(ja)*.8)*smoothstep(.10,.3,abs(ja))*nudo*.30;
  // líneas del campo magnético (dipolo: r = L·sen²θ), girando con la estrella; el grosor se mide en pixeles
  float s2=pe*pe/(r*r+.0001);
  float Lc=r/max(s2,.02);
  float lg=log(Lc)*3.2;
  vec2 gg=3.*d/(r*r+.0001)-2.*vec2(u.y,-u.x)*sign(pe)/(abs(pe)+.002);
  float gw=length(gg)*3.2/R;
  float linea=smoothstep(gw*1.3,gw*.3,abs(fract(lg)-.5))*smoothstep(.45,.15,gw);
  col+=vec3(.45,.66,1.)*linea*exp(-r*1.35)*smoothstep(.13,.24,r)*step(Lc,3.4)*fl*.55;
  // haces de radiación por los polos magnéticos: un centro fino y hebras que corren hacia afuera
  float haciaCam=1.+.85*sign(al)*(-m.z);
  float sx=pe/(.016+abs(al)*.11);
  float hebras=(.45+.55*ns(vec2(sx*4.+sign(al)*9.,abs(al)*.9-uT*2.2)))*(.6+.4*ns(vec2(sx*11.,abs(al)*2.-uT*4.)));
  float haz=(exp(-sx*sx)*hebras+exp(-sx*sx*14.)*.55)*exp(-abs(al)*.50/max(fl,.3))*smoothstep(.0,.14,abs(al));
  col+=mix(vec3(.50,.74,1.),vec3(.9,.95,1.),exp(-abs(al)*1.5))*haz*haciaCam*fl*1.15;
  // destello cuando un haz apunta hacia acá: el "pulso"
  float pulso=pow(abs(m.z),18.);
  col+=vec3(.70,.86,1.)*pulso*(exp(-r*2.2)*1.1+exp(-abs(d.x)*60.)*exp(-abs(d.y)*2.2)*.40+exp(-abs(d.y)*60.)*exp(-abs(d.x)*2.2)*.40);
  col+=vec3(.62,.80,1.)*.030/(r*r+.010);
  // la estrella: esfera muy chica, con la superficie que gira y los dos polos calientes
  float re=.15,px=1.2/R;
  col+=vec3(.55,.78,1.)*exp(-max(r-re,0.)*16.)*.55;           // halo pegado a la estrella
  if(r<re+px){
    vec2 q=d/re;float z=sqrt(max(1.-dot(q,q),0.));
    vec3 nrm=vec3(q,-z);
    float pm=max(dot(nrm,m),0.),pn=max(dot(nrm,-m),0.);
    float polos=pow(pm,22.)+pow(pn,22.),casq=pow(pm,5.)+pow(pn,5.);
    vec2 sr=rot(ph)*vec2(dot(nrm,E1),dot(nrm,E2));
    float grano=fbm(sr*5.+dot(nrm,A)*4.);
    vec3 est=mix(vec3(.40,.60,.98),vec3(.80,.92,1.),grano)*(.36+.64*z)+vec3(.60,.80,1.)*casq*.45+vec3(1.)*polos*1.6;
    est+=vec3(.50,.75,1.)*pow(1.-z,3.)*.55;
    col=mix(col,est,smoothstep(re+px,re-px,r));               // borde de un pixel: nítido a cualquier tamaño
  }
  // se apaga antes del límite del cuerpo, para que los haces y el viento no terminen en un corte
  col=mix(col0,col,smoothstep(4.2,2.7,r));
}
#endif

#ifdef T4
void cuerpo4(inout vec3 col,vec2 fc,vec4 o){
  if(o.w<.5)return;
  float R=o.z;
  vec2 d=(fc-o.xy)/R;
  float r=length(d);
  if(r>4.2)return;
  // ---- galaxia espiral: núcleo chico y cálido, brazos que pasan de magenta a violeta, azul y cian,
  // hebras de gas enroscadas, vetas de polvo, nudos de formación de estrellas y miles de estrellas sueltas
  col+=vec3(.36,.22,.90)*exp(-r*.85)*.09;
  col+=vec3(.08,.50,.72)*exp(-r*.5)*.06*fbm(d*1.4+3.+uT*.01);
  vec2 e=rot(-.5)*d;e.y/=.52;
  float gr=length(e);
  if(gr<3.7){
    float gv=uT*.022;                               // gira muy despacio: una vuelta cada casi cinco minutos
    vec2 er=rot(gv)*e;
    float lg=log(gr+.04);
    vec2 tq=rot(1.0*lg)*er;                          // el ruido se toma en un plano a medio desenroscar: sale estirado a lo largo de los brazos
    float n1=fbm(tq*2.6+3.);
    float n2=fbm(tq*6.5+n1*1.6+11.);
    float n3=fbm(tq*15.+n2*1.2+23.);
    float hebra=pow(1.-abs(2.*n2-1.),3.),fina=pow(1.-abs(2.*n3-1.),4.);
    float fase=2.*atan(er.y,er.x)-5.*lg+(n1-.5)*2.4;
    float brazo=pow(.5+.5*cos(fase),3.);
    float entre=pow(.5+.5*cos(fase*2.+1.3),4.);
    float disco=exp(-gr*1.15);
    float luz=disco*(.035+brazo*(.30+.95*n2+.60*hebra+.45*fina)+entre*(.10*hebra+.16*fina))*mix(.40,1.,smoothstep(.05,.55,gr));
    vec3 c=mix(vec3(1.,.84,.93),vec3(.96,.36,.86),smoothstep(0.,.35,gr));
    c=mix(c,vec3(.56,.32,1.),smoothstep(.25,.8,gr));
    c=mix(c,vec3(.22,.55,1.),smoothstep(.7,1.5,gr));
    c=mix(c,vec3(.15,.86,.96),smoothstep(1.4,2.6,gr)*.6);
    c=mix(c,vec3(1.,.40,.76),smoothstep(.50,.80,n1)*.45);
    vec3 g=c*luz*1.6;
    g+=vec3(1.,.36,.62)*pow(ns(tq*13.+5.),7.)*brazo*disco*5.;       // nudos rosados: gas donde nacen estrellas
    g+=vec3(.60,.85,1.)*pow(ns(tq*24.+9.),9.)*brazo*disco*7.;       // cúmulos jóvenes, azules
    float pol=pow(.5+.5*cos(fase+1.05),4.)*smoothstep(.08,.40,gr)*smoothstep(2.8,1.,gr);
    pol*=.35+1.3*pow(1.-abs(2.*fbm(tq*9.+n1*2.+41.)-1.),2.);
    g*=1.-clamp(pol*.75,0.,.88);
    float rp=r*R;
    g+=vec3(1.,.86,.80)*exp(-gr*6.)*.70+vec3(1.,.95,.90)*(exp(-gr*20.)*.65+exp(-rp*rp/7.)*1.2);
    g+=vec3(.90,.50,1.)*exp(-gr*2.2)*.20;
    // estrellas sueltas, medidas en pixeles para que queden como puntos: más juntas donde hay brazo
    float prob=clamp((.10+.9*brazo+.3*entre)*exp(-gr*.8),0.,.85);
    for(int j=0;j<3;j++){
      float fj=float(j);
      float sc=24.+fj*22.+fj*fj*5.;
      vec2 gp=er*sc+fj*17.;
      vec2 gi=floor(gp);
      float hh=h21(gi+fj*3.1);
      if(hh<prob*(1.-fj*.2)){
        vec2 de=rot(-gv)*(fract(gp)-(vec2(h21(gi+1.7),h21(gi+5.3))*.7+.15))/sc;
        de.y*=.52;
        float b=h21(gi+2.9);
        float rad=(1.25-fj*.25)*(.6+.8*b);
        float tw=.55+.45*sin(uT*(2.+b*5.)+b*50.);
        g+=mix(vec3(.74,.90,1.),vec3(1.,.80,.95),h21(gi+9.))*exp(-dot(de,de)*R*R/(rad*rad))*tw*(.5+b)*(1.7-fj*.45);
      }
    }
    col+=g*smoothstep(3.7,1.6,gr)*1.25;
  }
  // estrellas brillantes en primer plano, con destello en cruz de un pixel de ancho
  for(int j=0;j<5;j++){
    float fj=float(j);
    vec2 sp=d-(vec2(h21(vec2(fj,4.)),h21(vec2(fj,8.)))-.5)*vec2(4.8,3.0);
    vec2 spp=abs(sp)*R;
    float tw=.6+.4*sin(uT*(1.2+fj*.37)+fj*2.);
    float cruz=exp(-spp.x*spp.x*.9)*exp(-abs(sp.y)*7.)+exp(-spp.y*spp.y*.9)*exp(-abs(sp.x)*7.);
    col+=mix(vec3(.80,.90,1.),vec3(1.,.82,.95),fract(fj*.37))*(cruz*.55+exp(-dot(spp,spp)/5.)*1.6+exp(-length(sp)*42.)*.5)*tw;
  }
  // galaxia satélite, chica y elíptica
  vec2 sd=rot(.7)*(d-vec2(1.75,-.78));sd.y/=.6;
  float sr=length(sd);
  col+=vec3(.86,.78,1.)*(exp(-sr*9.)*.8+exp(-sr*28.)*.8);
}
#endif

#ifdef T5
void cuerpo5(inout vec3 col,vec2 fc,vec4 o){
  if(o.w<.5)return;
  float R=o.z;
  vec2 d=(fc-o.xy)/R;
  float r=length(d);
  if(r>4.2)return;
  // ---- nova: una enana blanca que estalla cada tanto; la cáscara de gas se expande en filamentos finos y se apaga
  vec2 u=d/max(r,.001);
  float apaga=smoothstep(4.2,3.,r);
  for(int j=0;j<2;j++){
    float ph=uT*.045+float(j)*.5;
    float c=fract(ph),sem=floor(ph)*7.3+float(j)*13.;   // cada estallido sale distinto
    float rad=.22+c*2.4;
    vec2 dn=d/rad;                                       // la trama crece junto con la cáscara
    vec2 wv=vec2(fbm(dn*2.2+sem),fbm(dn*2.2+sem+31.))-.5;
    vec2 dw=dn+wv*.42;
    float rw=length(dw);
    float n1=fbm(dw*5.5+sem+3.),n2=fbm(dw*12.+sem+11.);
    float f1=pow(1.-abs(2.*n1-1.),5.),f2=pow(1.-abs(2.*n2-1.),7.);   // filamentos finos, como una red
    float env=exp(-pow((rw-.86)/.20,2.));
    float choque=exp(-pow((rw-1.02)/.030,2.));           // frente de choque: un borde fino y nítido
    float rayos=pow(ns(u*17.+sem),3.)*smoothstep(1.,.25,rw)*smoothstep(.08,.35,rw);
    float vida=sin(c*3.14159);
    vec3 cg=mix(vec3(1.,.34,.16),vec3(.25,.88,.98),smoothstep(.98,.55,rw)*clamp(.3+n2*1.1,0.,1.));
    cg=mix(cg,vec3(.86,.38,.98),smoothstep(.52,.80,n1)*.45);
    col+=(cg*(env*(f1*1.5+f2*1.0+.08)+rayos*.22)+vec3(1.,.70,.52)*choque*(.20+.9*f1))*vida*apaga*.95;
  }
  float fl=exp(-fract(uT*.09)*8.);                      // fogonazo al empezar cada estallido
  float rp=r*R;vec2 dp=d*R;                             // en pixeles: la estrella queda nítida a cualquier tamaño
  col+=vec3(1.,.95,.88)*(exp(-rp*rp/5.)*2.4+exp(-r*r*110.)*(1.+3.2*fl)+exp(-r*4.5)*.10*(1.+2.5*fl))*apaga;
  col+=vec3(1.,.95,.90)*(exp(-abs(dp.y)*.8)*exp(-abs(d.x)*4.5)+exp(-abs(dp.x)*.8)*exp(-abs(d.y)*4.5))*(.30+.9*fl)*apaga;
}
#endif

#ifdef T6
void cuerpo6(inout vec3 col,vec2 fc,vec4 o){
  if(o.w<.5)return;
  float R=o.z;
  vec2 d=(fc-o.xy)/R;
  float r=length(d);
  // ---- cometa: cruza toda la pantalla cada medio minuto; núcleo nítido, coma verdosa,
  // cola de polvo curvada con estrías y cola de iones recta con rayos
  float t=fract(uT*.036);
  vec2 pos=vec2(uR.x*(1.14-1.28*t),o.y+(t-.5)*uR.y*.30);
  vec2 m=normalize(vec2(-1.28*uR.x,.30*uR.y));
  vec2 q=(fc-pos)/R;
  float lq=length(q);
  if(lq<34.){
    float al=dot(q,-m);                                 // distancia hacia atrás
    float pe=q.x*m.y-q.y*m.x;
    float ve=sqrt(sin(t*3.14159));
    float rp=lq*R;
    vec3 cc=vec3(.88,.97,1.)*(exp(-rp*rp/4.5)*2.8+exp(-lq*lq*16.)*1.3+exp(-lq*3.4)*.26);
    cc+=vec3(.40,.95,.78)*exp(-lq*1.6)*.20*smoothstep(.3,-.7,pe*pe-(al+.6)*1.2);   // coma, abierta hacia atrás
    if(al>-.6){
      float a=max(al,0.);
      float pc=pe-a*a*.030;
      float w=.12+a*.20;
      float sx=pc/w;
      float estria=(.50+.50*ns(vec2(sx*7.+3.,a*.35-uT*.25)))*(.62+.38*ns(vec2(sx*21.,a*.8-uT*.5)));
      cc+=vec3(1.,.88,.70)*exp(-sx*sx*1.3)*exp(-a*.17)*estria*1.0*smoothstep(-.6,.5,al);
      vec2 q2=rot(.16)*q;float a2=dot(q2,-m),p2=q2.x*m.y-q2.y*m.x;
      float w2=.035+max(a2,0.)*.030;
      float s2=p2/w2;
      float rayo=.45+.55*ns(vec2(s2*5.,a2*.25));
      float nudo=.55+.45*ns(vec2(a2*2.2-uT*3.,s2*2.));
      cc+=vec3(.36,.66,1.)*(exp(-s2*s2)*.55+exp(-s2*s2*9.)*.75)*exp(-max(a2,0.)*.15)*rayo*nudo*.60*step(0.,a2);
    }
    col+=cc*ve;
  }
}
#endif

#ifdef T7
void cuerpo7(inout vec3 col,vec2 fc,vec4 o){
  if(o.w<.5)return;
  float R=o.z;
  vec2 d=(fc-o.xy)/R;
  float r=length(d);
  if(r>4.2)return;
  // ---- gigante gaseoso: bandas que giran, una gran mancha y una luna que lo rodea
  vec3 Ls=normalize(vec3(-.62,-.40,.44));
  float px=max(1.5/R,.003);
  float cob=smoothstep(1.,1.-px,r);
  if(r>1.-px)col+=vec3(1.,.70,.42)*(exp(-max(r-1.,0.)*10.)*.34+exp(-max(r-1.,0.)*70.)*.30)*(.22+.78*smoothstep(-.6,.7,dot(d/r,Ls.xy)));
  if(r<1.){
    float z=sqrt(1.-r*r);
    vec2 e=rot(.28)*d;
    float lat=asin(clamp(e.y,-1.,1.));
    float a=atan(e.x,z)+uT*.05;
    float tur=fbm(vec2(a*1.6,lat*7.))-.5;
    float bandas=.5+.5*sin((lat*5.5+tur*1.2+.30*sin(a*3.+lat*9.))*2.2);
    float fino=fbm(vec2(a*3.+tur*2.,lat*26.));
    vec3 sup=mix(vec3(.58,.34,.21),vec3(.88,.74,.56),smoothstep(.2,.8,bandas));
    sup=mix(sup,vec3(.97,.90,.80),smoothstep(.52,.82,fino)*.55);
    sup*=.86+.28*fbm(vec2(a*9.,lat*60.));
    float dx=atan(sin(a-1.),cos(a-1.)),dy=lat+.32;
    float man=exp(-(dx*dx*7.+dy*dy*34.)*(1.+.5*tur));
    sup=mix(sup,vec3(.80,.30,.16),man*.85);
    float luz=pow(clamp(dot(vec3(d,z),Ls),0.,1.),.8);
    vec3 pl=sup*(.015+1.25*luz)+vec3(1.,.74,.50)*pow(1.-z,5.)*(.22+.6*luz);
    col=mix(col,pl,cob);
  }
  float ma=uT*.12;
  vec2 md=(d-vec2(cos(ma)*2.3,sin(ma)*.55-.10*cos(ma)))/.11;
  float mr=length(md),mpx=px/.11;
  if(mr<1.){
    float mz=sqrt(1.-mr*mr);
    float ml=clamp(dot(vec3(md,mz),Ls),0.,1.);
    vec3 lu=vec3(.78,.75,.70)*(.80+.30*fbm(md*5.+3.))*(.02+1.1*ml);
    col=mix(col,lu,smoothstep(1.,1.-mpx,mr)*(sin(ma)>0.?1.:1.-cob));
  }
}
#endif

void main(){
  vec2 fc=vec2(gl_FragCoord.x,uR.y-gl_FragCoord.y);
  // lente del agujero negro: corre el cielo de fondo alrededor
  vec2 q=fc;vec3 banda=vec3(0.);
  LENTES
  vec3 col=vec3(.012,.016,.040)+cielo(q)+banda;
  CUERPOS

  // viñeta y un grano muy leve para que los degradados no hagan bandas
  vec2 v=fc/uR-.5;
  col*=1.-dot(v,v)*.55;
  col+=(h21(fc+fract(uT))-.5)*.012;
  gl_FragColor=vec4(pow(max(col,0.),vec3(.92)),1.);
}`,h=[{sel:`.orbita`,tipo:1,x:.75,fy:.5,r:.27,xm:.5,rm:.3,ym:.24},{sel:`#proyectos .titulo`,tipo:3,x:.84,fy:.9,r:.18,xm:.86,rm:.15},{sel:`#proyectos`,tipo:2,x:.1,fy:.24,r:.3,xm:.04,rm:.36},{sel:`#como`,tipo:5,x:.74,fy:.14,r:.12,xm:.84,rm:.15},{sel:`.claro`,tipo:7,x:.6,fy:.5,r:.13,xm:.8,rm:.1},{sel:`#stack`,tipo:6,x:.5,fy:.04,r:.065,xm:.5,rm:.06},{sel:`.contacto`,tipo:4,x:.68,fy:.46,r:.46,xm:.5,rm:.5}],g={aulaquest:2,"skill-hub":3,"codemon-tcg":1,"mu-dynasty":4,"bedu-shop":1};function _(){let e=document.querySelector(`#cosmos`);if(!e)return;let t=e.getContext(`webgl`,{antialias:!1,alpha:!1,powerPreference:`high-performance`});if(!t)return;let n=!!t.getExtension(`OES_standard_derivatives`),r=t.getExtension(`WEBGL_debug_renderer_info`),i=!!r&&/Direct3D/i.test(t.getParameter(r.UNMASKED_RENDERER_WEBGL))&&!!t.getExtension(`EXT_shader_texture_lod`),a=t.getExtension(`KHR_parallel_shader_compile`);t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0);let o=new Map,s=[],c=null,l=(e,n)=>{let r=t.createShader(e);return t.shaderSource(r,n),t.compileShader(r),r},u=l(t.VERTEX_SHADER,m),d=(e,t)=>{let n=[...e];return[...t].filter(e=>{let t=n.indexOf(e);return t>=0&&n.splice(t,1),t>=0}).length},f=(e,t)=>d(e,t)===t.length,p=e=>{if(o.has(e))return;let r=[...e],a=(i?`#extension GL_EXT_shader_texture_lod : enable
#define NITIDO
`:``)+(n?`#extension GL_OES_standard_derivatives : enable
#define DER
`:``)+`#define LUGARES `+Math.max(1,r.length)+`
`+[...new Set(r)].map(e=>`#define T`+e+`
`).join(``)+`#define LENTES `+r.map((e,t)=>e===`2`?`lente(q,banda,fc,uO[`+t+`]);`:``).join(``)+`
#define CUERPOS `+r.map((e,t)=>`cuerpo`+e+`(col,fc,uO[`+t+`]);`).join(``)+`
`,s=t.createProgram(),c=l(t.FRAGMENT_SHADER,a+ee);t.attachShader(s,u),t.attachShader(s,c),t.bindAttribLocation(s,0,`p`),t.linkProgram(s),o.set(e,{clave:e,prog:s,frag:c,desde:performance.now(),estado:`compila`,u:{}})},_=a?(navigator.hardwareConcurrency||4)>=8?3:2:1,v=!0,y=()=>{let e=!1,n=0;for(let r of o.values()){if(r.estado!==`compila`)continue;if(!(a?t.getProgramParameter(r.prog,a.COMPLETION_STATUS_KHR):performance.now()-r.desde>1200)){n++;continue}if(!t.getProgramParameter(r.prog,t.LINK_STATUS)){t.isContextLost()||console.warn(`cosmos:`,t.getShaderInfoLog(r.frag)||t.getProgramInfoLog(r.prog)),r.estado=`falla`;continue}let i=e=>t.getUniformLocation(r.prog,e);r.u={uR:i(`uR`),uT:i(`uT`),uS:i(`uS`),uO:i(`uO`),uM:i(`uM`),uTex:i(`uTex`)},t.useProgram(r.prog),c=r,[`uDia`,`uNoche`,`uNubes`].forEach((e,n)=>t.uniform1i(i(e),n)),r.estado=`lista`,e=!0}for(;n<_&&s.length;){let e=s.shift();o.has(e)||(p(e),n++)}return v=n>0,e},b=e=>{let t=null,n=-1/0,r=!1;for(let i of o.values()){if(i.estado===`falla`||(f(i.clave,e)&&(r=!0),i.estado!==`lista`))continue;let a=d(i.clave,e)*10-i.clave.length;a>n&&(t=i,n=a)}if(!r){let t=s.findIndex(t=>f(t,e));t<0?p(e):s[t].length>1&&s.splice(s.findIndex(e=>e.length>1),0,...s.splice(t,1))}return t},x=0,S=0,C=()=>{};[`dia`,`noche`,`nubes`].forEach((e,r)=>{let i=t.createTexture();t.activeTexture(t.TEXTURE0+r),t.bindTexture(t.TEXTURE_2D,i),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array([0,0,0,255]));let a=new Image;a.decoding=`async`,a.onload=()=>{t.activeTexture(t.TEXTURE0+r),t.bindTexture(t.TEXTURE_2D,i),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,a),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,n?t.LINEAR_MIPMAP_LINEAR:t.LINEAR);let e=t.getExtension(`EXT_texture_filter_anisotropic`);n&&e&&t.texParameterf(t.TEXTURE_2D,e.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,t.getParameter(e.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.REPEAT),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),++x===3&&C()},a.src=`/texturas/tierra-`+e+`.webp`});let w=document.querySelector(`[data-proyecto]`)?.dataset.proyecto,T=w?[{sel:`.proy-cab`,tipo:g[w]??1,x:.8,fy:.5,r:.24,xm:.86,rm:.26},{sel:`.contacto`,tipo:4,x:.68,fy:.46,r:.46,xm:.5,rm:.5}]:document.querySelector(`.portada`)?h:[{sel:`main`,tipo:2,x:.78,fy:.5,r:.26,xm:.8,rm:.3}],E=T.map(e=>document.querySelector(e.sel)),D=matchMedia(`(prefers-reduced-motion: reduce)`).matches,O=1,k=0,A=0,j=1,M=location.search.includes(`calidad=fija`),N=scrollY,P=0,F=0,I=0,L=0,R=()=>{O=Math.min(devicePixelRatio||1,innerWidth<720?1.5:2),O=Math.min(O,Math.sqrt(42e5/Math.max(1,innerWidth*innerHeight)))*j,k=Math.max(1,Math.round(innerWidth*O)),A=Math.max(1,Math.round(innerHeight*O)),e.width=k,e.height=A,t.viewport(0,0,k,A)};R();let z=(e,t)=>{let n=innerWidth<720,r=Math.min(innerWidth,innerHeight),i=[];return T.forEach((a,o)=>{let s=E[o];if(!s)return;let c=a.ym!==void 0&&innerWidth<=1040,l=(c?document.querySelector(`.portada`)??s:s).getBoundingClientRect(),u=(c?l.top+innerHeight*a.ym:l.top+l.height*a.fy)-e,d=n||c,f=(d?a.rm??a.r:a.r)*r*(c&&!n?.62:1),p=innerHeight/2+(u-innerHeight/2)*.72-F*f*.1+t*.72,m=a.tipo===6?9:4.3;i.length>=4||p+f*m<0||p-f*m>innerHeight||i.push([a.tipo,((d?a.xm??a.x:a.x)*innerWidth-P*f*.14)*O,p*O,f*O])}),i},B=e=>e.map(e=>e[0]).join(``),V=()=>{let e=document.documentElement.scrollHeight-innerHeight,t=new Map;for(let n=0;n<=e;n+=innerHeight/12){let e=B(z(n-scrollY,0));t.set(e,Math.min(t.get(e)??1/0,Math.abs(n-scrollY)))}let n=[...t].sort((e,t)=>e[1]-t[1]).map(e=>e[0]);s.push(...new Set(n.join(``)),...n.filter(e=>!n.some(t=>t!==e&&f(t,e))))},H=e=>{let n=z(0,scrollY-N),r=b(B(n));if(!r)return;r!==c&&(t.useProgram(r.prog),c=r);let{uR:i,uT:a,uS:o,uO:s,uM:l,uTex:u}=r.u;!S&&x===3&&r.clave.includes(`1`)&&(S=performance.now()),document.documentElement.classList.add(`cosmos-ok`),t.uniform2f(i,k,A),t.uniform1f(a,D?12:e/1e3),t.uniform1f(o,N/Math.max(1,innerHeight)),t.uniform2f(l,P,F);let d=new Float32Array(Math.max(1,r.clave.length)*4);[...r.clave].forEach((e,t)=>{let r=n.findIndex(t=>t[0]===+e);r>=0&&d.set([...n.splice(r,1)[0].slice(1),1],t*4)}),t.uniform4fv(s,d),t.uniform1f(u,S?D?1:Math.min(1,(performance.now()-S)/900):0),t.drawArrays(t.TRIANGLES,0,3)};p(``),p(B(z(0,0))),document.readyState===`complete`?V():addEventListener(`load`,V,{once:!0});let U=0,W=0,G=16.7,K=99,q=1,J=0,Y=0,X=0,Z=0,Q=()=>Z&&X/Z>24?.5:.8,$=e=>{let t=W?Math.min(100,e-W):16.7;N+=(scrollY-N)*(1-Math.exp(-t/110));let n=innerHeight*.35;if(scrollY-N>n?N=scrollY-n:N-scrollY>n&&(N=scrollY+n),Math.abs(scrollY-N)<.3&&(N=scrollY),P+=(I-P)*.06,F+=(L-F)*.06,y(),H(e),v)K=99,Y=X=Z=0;else if(W&&(X+=e-W,K=Math.min(K,e-W),e-W>G*1.45&&Y++,Z++,Z>=40)){let e=j;G=Math.min(G,K),M?j=1:Y>Z*.3&&j>Q()?(j=Math.max(Q(),j-(X/Z>28?.2:.1)),q=j,J=0):Y===0&&j<q&&++J>=6&&(j=Math.min(q,j+.05),J=0),j!==e&&R(),K=99,Y=0,X=0,Z=0}W=e,U=requestAnimationFrame($)};if(addEventListener(`pointermove`,e=>{I=e.clientX/innerWidth*2-1,L=e.clientY/innerHeight*2-1},{passive:!0}),D){let e=()=>{N=scrollY,requestAnimationFrame(H)};addEventListener(`scroll`,e,{passive:!0}),addEventListener(`resize`,()=>{R(),e()}),C=e,e(),setInterval(()=>{y()&&e()},100)}else addEventListener(`resize`,R),document.addEventListener(`visibilitychange`,()=>{cancelAnimationFrame(U),W=0,document.hidden||(U=requestAnimationFrame($))}),U=requestAnimationFrame($)}requestAnimationFrame(()=>setTimeout(_));