import * as THREE from "three";

// UV axes follow the anatomical contours. The same lighting rig illuminates
// chitin, the translucent petals and the ribbed surface of the bell.
const vertex = `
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
`;
const fragment = `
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
`;

export function finishes(index: number) {
  const colors = [
    [
      [0.32, 0.1, 1],
      [0.93, 0.65, 1],
    ],
    [
      [0.035, 0.32, 0.78],
      [0.25, 1, 0.84],
    ],
    [
      [1, 0.15, 0.075],
      [1, 0.7, 0.37],
    ],
  ][index];
  const clock = { value: 0 },
    reaction = { value: 0 };
  const shades = Array.from(
    { length: 6 },
    (_, kind) =>
      new THREE.ShaderMaterial({
        uniforms: {
          clock,
          reaction,
          kind: { value: kind },
          hue: { value: new THREE.Vector3(...colors[0]) },
          edge: { value: new THREE.Vector3(...colors[1]) },
        },
        vertexShader: vertex,
        fragmentShader: fragment,
        side: THREE.DoubleSide,
        transparent: kind === 3 || kind === 4,
        depthWrite: kind !== 3 && kind !== 4,
      }),
  );
  return { shades, clock, reaction };
}
