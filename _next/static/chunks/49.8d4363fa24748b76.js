"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[49],{6049:(e,t,o)=>{o.r(t),o.d(t,{createArt:()=>w});var a=o(8635),n=o(6924);let r=`
 varying vec2 st;
 varying vec3 n, world;
 uniform float clock, kind, reaction;
 void main(){
   st=uv;
   vec3 p=position;
   if(kind==4.){
     float t=uv.y;
     p.x+=t*(.44*sin(3.8*t+clock*1.35)+.18*sin(8.*t-clock*2.+p.z*3.));
     p.z+=t*.28*cos(clock*1.8+t*6.+p.x*3.);
     p.y+=.12*t*sin(clock*3.+t*8.);
   }
   n=normalMatrix*normal;
   world=(modelViewMatrix*vec4(p,1.)).xyz;
   gl_Position=projectionMatrix*vec4(world,1.);
 }
`,l=`
 varying vec2 st;
 varying vec3 n,world;
 uniform float clock,kind,reaction;
 uniform vec3 hue,edge;
 const float pi=3.14159265;
 float beam(float v,float w){return exp(-v*v/(w*w));}
 float rand(vec2 p){
   vec3 p3 = fract(vec3(p.xyx)*.1031);
   p3+=dot(p3,p3.yzx+33.33);
   return fract((p3.x+p3.y)*p3.z);
 }
 vec3 lamps(vec3 r){
   float a=r.y-.31*r.x+.46*r.z;
   float b=r.x+.6*r.z-.55*r.y;
   return vec3(.83,.88,1.)*(beam(a-.78,.14)+.7*beam(a-.56,.024))
     +vec3(1.,.81,.93)*beam(b+.83,.18)
     +edge*(.52*beam(b-.7,.19)+.92*beam(a+.47,.055))
     +hue*(.9*beam(a+.16,.34)+.75*beam(b-.49,.04));
 }
 void main(){
  vec3 N=normalize(n);
  if(N.z<0.)N=-N;
  vec3 R=reflect(vec3(0.,0.,-1.),N);
  float rim=pow(1.-clamp(N.z,0.,1.),2.);
  float u=st.x,v=st.y;
  float g=rand(floor(st*vec2(1200.,970.)));
  float speck=pow(g,26.);
  float light=beam(v-fract(clock*.12)*1.65+.25,.11);
  vec3 shine=lamps(R);
  vec3 color=shine*.91+hue*.14+edge*rim*.94+.065;
  float opacity=1.;
  if(kind<1.5){
    // Pigment bands, branching cells, sub-pixel scales and the two rows of marginal spots.
    float fore=1.-kind;
    float x=u*(10.+2.*fore);
    float cell=sin(pi*x);
    float mid=.5+.5*cos(pi*2.*x);
    float border=.78-.06*cos(u*6.28)+.024*mid;
    float central=.4+.075*cos(6.*u)+.052*mid;
    float branch=abs(sin(pi*(x*.5+v*.35)));
    float vein=min(abs(cell),mix(branch,1.,smoothstep(central-.07,central+.02,v)));
    float flare=sin(v*14.+u*5.+R.x*2.+1.1*sin(clock*.51)+mid*.26);
    float thread=sin(u*1600.+v*48.+5.*sin(u*24.));
    float silk=pow(.5+.5*cos(v*31.+u*11.+N.x*4.+mid*.45),3.);
    vec3 pigment=mix(hue*.51,edge,smoothstep(-.75,1.,flare));
    pigment=mix(pigment,vec3(.14,.77,1.),.66*beam(v-.63-.1*cos(u*9.)+.08*R.x,.107));
    pigment+=vec3(.34,.13,.33)*beam(v-central,.105);
    float interior=smoothstep(.0,.28,v)*(1.-smoothstep(border-.12,border+.025,v));
    vec3 ink=vec3(.019,.009,.052)+hue*.095;
    float lobe=smoothstep(.03,.32,vein);
    color=mix(ink,pigment*(.72+.2*silk+.13*thread),interior*(.4+.6*lobe));
    color+=shine*(.11+.41*interior)*(.45+.6*lobe);
    color+=edge*.36*beam(v-central,.013)*smoothstep(.2,.4,u);
    color+=shine*.8*beam(vein,.065);
    float w=fract(x)-.5;
    float spot1=length(vec2(w*2.7,(v-border-.048)*19.));
    float spot2=length(vec2(w*4.,(v-.952)*52.));
    color+=mix(edge,vec3(.98,.96,1.),.54)*(1.-smoothstep(.53,.91,spot1))*(.6+.39*sin(22.*u));
    color+=vec3(.85,.87,1.)*(1.-smoothstep(.53,.93,spot2));
    color+=hue*beam(v-.907,.011)*.52;
    color+=vec3(.84,.9,1.)*beam(v-.993,.004)*.97;
    color+=edge*beam(abs(cell),.12)*smoothstep(.74,.98,v)*.5;
    color+=edge*(.18+.6*reaction)*light+rim*.5;
    color*=.81+.29*g;
    color+=speck*(.43+reaction)*(.26+.47*interior)*vec3(.8,.88,1.);
  }else if(kind==2.){
    float lines=sin(u*221.+7.*sin(v*6.+u*19.));
    float center=beam(u-.5,.025);
    float strip=pow(abs(2.*u-1.),3.);
    color=mix(hue*.12,edge,.045+.42*v+.1*lines);
    color*=.36+.74*v;
    color+=shine*(.14+.30*v)+center*edge*.32+strip*edge*.41;
    color+=edge*(rim+.8*beam(v-.98,.016))+.34*speck;
    color+=vec3(.48,.81,1.)*light*(.12+reaction*.43);
    color*=.56+.37*smoothstep(-1.,1.,world.z+10.);
  }else if(kind==3.){
    float ribs=pow(.5+.5*cos(2.*pi*u*24.),8.);
    float fine=pow(.5+.5*cos(2.*pi*u*96.),6.);
    color=hue*(.17+.45*ribs)+shine*.66+edge*(rim+.26*fine+speck*.52);
    color+=edge*(beam(v-.95,.026)+beam(v-.84,.012)+light*.6);
    opacity=.44+.36*rim+.12*ribs+.23*v;
  }else if(kind==4.){
    float band=.5+.5*sin(80.*v+u*3.-clock*3.);
    color=(hue*.71+shine*.66+edge*(.29+rim+.33*band+light))*(1.-.55*v);
    opacity=.88-v*.52;
  }
  gl_FragColor=vec4(color,opacity);
 }
`,{sin:i,cos:s,PI:c,pow:f}=Math,p=2*c,d=(e,t,o=0)=>new a.Pq0(e,t,o);function m(e,t,o){let n=new a.bdM(1,1,e,t),{position:r,uv:l}=n.attributes;for(let e=0;e<r.count;e++){let t=o(l.getX(e),l.getY(e));r.setXYZ(e,t.x,t.y,t.z)}return n.computeVertexNormals(),n}function v(e,t,o){let n=[];for(let[o,l]of[[[.28,1.03],[.94,1.94],[1.88,2.61],[2.94,3.03],[3.72,3.19],[4.07,2.97],[3.94,2.35],[3.66,1.61],[3.32,.9],[2.86,.29],[2.2,-.12],[1.23,-.33],[.36,-.34]],[[.43,.26],[1.56,.47],[2.48,.38],[2.92,-.08],[2.95,-.86],[2.62,-1.56],[2.24,-2.14],[2.26,-2.88],[2.37,-3.42],[2.03,-3.22],[1.61,-2.52],[1.05,-2.2],[.57,-1.63],[.24,-.79]]].entries()){let p=o?10:12,v=new a.B6O(l.map(([e,t])=>d(e,t))),u=(e,t)=>{let a=v.getPointAt(e),n=i(e*c*p)**2,r=t*(1+.029*n*f(t,4));return d(.09+(a.x-.09)*r,(o?-.15:.29)*(1-t)+a.y*r+.15*i(c*t)*s(e*c),(o?-.24:.08)+(.22+.28*i(5*e))*i(c*t)+.063*n*i(2.65*t)+.14*t*i(14*e)*t)},h=m(228,62,u),g=new a.YJl;function r(e,o,n){let r=new a.B6O(Array.from({length:e+1},(t,o)=>n(o/e)));g.add(new a.eaF(new a.j6(r,e,o,5,!1),t[5]))}g.add(new a.eaF(h,t[o])),r(220,.018,e=>u(e,1));for(let e=0;e<=p;e++)r(24,0===e?.023:.009,t=>u(e/p,t));for(let t of[-1,1]){let o=g.clone();o.scale.x=t,n.push(o),e.add(o)}}o(0,.19,.06,.205,.52,.23),o(0,.77,.08,.185,.19,.18);for(let e=0;e<11;e++){let t=.157-.008*e+.026*i(.45*e);o(0,-.32-.153*e,-.045*e,t,.153,t)}for(let n of[-1,1]){o(.125*n,.795,.165,.085,.115,.09);let r=new a.B6O([d(.065*n,.88,.14),d(.18*n,1.36,.25),d(.61*n,1.93,.29),d(.77*n,2.32,.2)]);e.add(new a.eaF(new a.j6(r,40,.022,7,!1),t[5])),o(.77*n,2.32,.2,.049,.124,.045);for(let o=0;o<3;o++){let r=new a.B6O([d(.1*n,.43-.22*o,-.04),d(n*(.4+.11*o),.48-.32*o,-.44),d(n*(.64+.09*o),.88-.62*o,-.6),d(n*(.8+.12*o),.91-.66*o,-.77)]);e.add(new a.eaF(new a.j6(r,20,.018,6,!1),t[5]))}}return(e,t)=>{let o=i(2.1*e+.45*i(3*e))+.15*i(4.2*e);n.forEach((a,n)=>{let r=n>1,l=(r?.1:.23)+.18*o+t*(.45+.4*i(9*e))+(r?.09*i(2.1*e-1):0);a.rotation.y=n%2?-l:l,a.rotation.z=(n%2?1:-1)*(r?-.04:.04)*o})}}function u(e,t,o){let n=[];for(let o=0;o<5;o++){let r=11-o,l=3.88-.55*o,v=m(34,52,(e,t)=>{let a=2*e-1,n=f(Math.max(0,i(c*t)),.66)*(1+.54*t);return d(a*n*l*.234,.23+l*t,.48*a*a*n+.17*t*i(9*e)+.7*i(t*c)-.56*f(t,5)+.04*o)});for(let l=0;l<r;l++){let i=new a.eaF(v,t[2]),c=p*l/r+2.4*o;i.rotation.order="ZXY",i.rotation.z=c,i.rotation.y=.19+.07*s(9*l),i.position.z=.077*o,n.push({mesh:i,level:o,a:c}),e.add(i)}}for(let n=0;n<64;n++){let r=2.39996*n,l=.62*Math.sqrt(n/64),c=d(l*s(r),l*i(r),1.6-.89*l+.1*i(8*n)),f=new a.VnP(d(.2*c.x,.2*c.y,.42),c);e.add(new a.eaF(new a.j6(f,2,.011,4),t[5])),o(c.x,c.y,c.z,.054,.054,.1)}return(e,t)=>{for(let{mesh:o,level:a,a:r}of n)o.rotation.x=.065+.135*a+.095*i(1.5*e+.6*r+.3*a)+.68*t}}function h(e,t,o){let n=new a.YJl;e.add(n);for(let e=0;e<2;e++){let o=m(240,72,(t,o)=>{let a=t*p,n=(2.5-.45*e)*i(1.83*o)*(.99+.027*s(24*a)+.018*s(12*a));return d(n*s(a),1.15+(2.01-.32*e)*s(1.83*o)+.126*i(24*a)*f(o,8),n*i(a))});n.add(new a.eaF(o,t[3]))}for(let n=0;n<48;n++){let r=n*p/48;o(2.28*s(r),.7,2.28*i(r),.055,.067,.055);let l=n%6==0,f=l?.83:1.6+.56*s(13*r),v=l?4.5+.36*s(n):2.32+1.53*(.5+.5*i(43.52*n)),u=m(l?10:4,84,(e,t)=>{let o=e*p,a=(1-.94*t)*(l?.21+.052*i(49*t):.028),m=r+.22*i(7*r+6*t)+.19*i(10*t+n),u=f*(1-.72*t)+.13*t*i(3*r+9*t);return d(u*s(m)+a*s(o+29*t),1.04-t*v+(l?.15*s(o+50*t)*i(t*c):0),u*i(m)+a*i(o+29*t))});e.add(new a.eaF(u,t[4]))}return(e,t)=>{let o=i(2.64*e+.27*i(e));n.scale.set(1-.067*o-.12*t,1+.076*o+.11*t,1-.067*o-.12*t)}}function g(e){var t;let o,n,i,s,c=new a.YJl,f=(o=[[[.32,.1,1],[.93,.65,1]],[[.035,.32,.78],[.25,1,.84]],[[1,.15,.075],[1,.7,.37]]][e],n={value:0},i={value:0},{shades:Array.from({length:6},(e,t)=>new a.BKk({uniforms:{clock:n,reaction:i,kind:{value:t},hue:{value:new a.Pq0(...o[0])},edge:{value:new a.Pq0(...o[1])}},vertexShader:r,fragmentShader:l,side:a.$EB,transparent:3===t||4===t,depthWrite:3!==t&&4!==t})),clock:n,reaction:i}),p=[v,u,h][e](c,f.shades,(t=f.shades[5],s=new a.Gu$(1,24,16),(e,o,n,r,l,i)=>{let f=new a.eaF(s,t);f.position.set(e,o,n),f.scale.set(r,l,i),c.add(f)}));return{group:c,animate(e,t){f.clock.value=e,f.reaction.value=t,p(e,t)},dispose(){let e=new Set;c.traverse(t=>{t instanceof a.eaF&&e.add(t.geometry)}),e.forEach(e=>e.dispose()),f.shades.forEach(e=>e.dispose())}}}function w(e,t){let o=new n.JeP({alpha:!0,antialias:!0}),r=o.domElement,l=new a.Z58,i=new a.qUd(-4.72,4.72,4.72,-4.72,.1,30);i.position.z=10;let s=function(){let e=new a.LoY,t=[];for(let e=0;e<2400;e++){let o=2.39996*e,a=4.36*Math.sqrt((e+.5)/2400);t.push(a*Math.cos(o),a*Math.sin(o),2.6*Math.sin(76*e))}e.setAttribute("position",new a.qtW(t,3));let o=new a.BKk({uniforms:{clock:{value:0},color:{value:new a.Q1f},energy:{value:0},scale:{value:1},flight:{value:0}},transparent:!0,depthWrite:!1,blending:a.EZo,vertexShader:`
    varying float alpha;
    uniform float clock,energy,scale,flight;
    void main(){
      vec3 p=position;
      float glow=.5+.5*sin(25.*p.x+clock*1.8);
      p.xy+=.13*vec2(sin(p.z+clock*.43),cos(p.x+clock*.58));
      // Spiral the dust into six curved streams before the camera dives in.
      float r=length(p.xy);
      float wave=sin(flight*3.141593);
      float angle=atan(p.y,p.x)+3.6*flight+wave*(r*.95+p.z*.12);
      float stream=pow(.5+.5*cos(6.*(angle-r*.91-flight*3.6-clock*.12)),5.);
      p.xy=vec2(cos(angle),sin(angle))*r*(1.+energy*.22-wave*.10);
      alpha=(.048+.19*pow(glow,4.)+energy*.15+wave*(.08+stream*1.2))*(1.-smoothstep(3.55,4.48,length(p.xy)));
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      gl_PointSize=scale*(1.4+3.*glow+energy*5.+wave*(1.5+4.*stream));
    }`,fragmentShader:`
      varying float alpha;
      uniform vec3 color;
      void main(){
       float d=length(gl_PointCoord-.5);
       gl_FragColor=vec4(color,alpha*exp(-d*d*16.));
      }`});return new a.ONl(e,o)}(),c=0,f=g(0);l.add(f.group,s);let p=0,d=0,m=0,v=!1,u=t,h=0,w=0,x=0,b=0,y=0,k=0,M=null,z=0,F=0,{sin:P}=Math;function N(){let e=f.group,t=P(F*Math.PI),a=Math.sin(Math.min(1,F/.58)*Math.PI);f.animate(p+4.2*F,Math.min(1,z+.74*a+.18*t)),e.rotation.set([.13,.31,.17][c]+b+.11*P(.58*p)+.68*a-.32*t,[-.24,.19,.1][c]+y+x+.18*P(.49*p)+1.18*a-.32*t,[-.39,-.14,.36][c]+.085*P(.66*p)-1.58*F+.98*t+(1===c?.098*p:0)),e.position.set(.08*P(.85*p),.125*P(1.3*p)+.48*a,0),e.scale.setScalar([.92,1.03,1.05][c]*(1-.13*a)),s.material.uniforms.clock.value=p,s.material.uniforms.flight.value=F,s.material.uniforms.energy.value=z,s.rotation.z=.038*p+.28*F,o.render(l,i)}function E(e){if(u||!v)return;let t=Math.min(.05,(e-m)/1e3);m=e,p+=t,x+=(h-x)*(1-Math.exp(-(5*t))),b+=(w-b)*(1-Math.exp(-(5*t))),null===M?(y+=k*t,k*=Math.exp(-5*t),z*=Math.exp(-2.1*t)):z=Math.min(1,z+3*t),N(),d=requestAnimationFrame(E)}function _(){cancelAnimationFrame(d),!u&&v&&(d=requestAnimationFrame(E))}function q(e){let o=c!==e;o&&(l.remove(f.group),f.dispose(),f=g(e),l.add(f.group)),c=e,p=x=b=y=k=z=h=w=0,s.material.uniforms.color.value.set([0xcfadff,0x9affea,0xffb37e][e]),N(),o&&!t&&r.animate([{opacity:.1,transform:"rotate(-16deg) scale(.64)",filter:"blur(12px)"},{opacity:1,transform:"rotate(0) scale(1)",filter:"blur(0)"}],{duration:780,easing:"cubic-bezier(.16,.85,.25,1)"})}function A(){let t=e.clientWidth;o.setPixelRatio(Math.min(Math.max(1.35,devicePixelRatio),2,1600/t)),o.setSize(t,t,!1),s.material.uniforms.scale.value=Math.max(.86,r.width/850),N()}let S=new ResizeObserver(A),Y=new IntersectionObserver(([e])=>{v=e.isIntersecting,_()});function B(e){if(null!==M){let t=(e.clientX-M)*.009;y+=t,k=u?0:Math.max(-3,Math.min(3,18*t)),M=e.clientX,u&&N()}else u||"mouse"!==e.pointerType||(h=(e.clientX/innerWidth-.5)*.72,w=(e.clientY/innerHeight-.5)*.56)}return r.onpointerdown=e=>{M=e.clientX,k=0,r.setPointerCapture(e.pointerId)},r.onlostpointercapture=()=>{M=null},r.onpointerenter=()=>{u||(z=.54)},A(),q(0),e.append(r),S.observe(e),Y.observe(e),window.addEventListener("pointermove",B),{show:q,seek(e){F=e,u&&N()},pause(e){u=e,_()},destroy(){cancelAnimationFrame(d),Y.disconnect(),S.disconnect(),window.removeEventListener("pointermove",B),f.dispose(),s.geometry.dispose(),s.material.dispose(),o.dispose(),r.remove()}}}}}]);