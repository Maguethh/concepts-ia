import{C as e,E as t,F as n,N as r,P as i,S as a,a as o,c as s,g as c,i as l,j as u,k as d,l as f,n as p,o as m,p as h,r as g,t as _,u as v,v as y,x as b}from"./CF1-P9Gj.js";var x=Math.PI*2,S=918273,C=()=>(S=S*16807%2147483647)/2147483647,w=(e,t)=>e+(t-e)*C(),T=(e,t,n)=>e<t?t:e>n?n:e,E=(e,t,n)=>{let r=T((n-e)/(t-e),0,1);return r*r*(3-2*r)},D=()=>new i,O=`
uniform float uVis, uFogK;
uniform float uWaterY; varying float vCWY;
`,k={uWaterY:{value:1e9}},A=e=>e.replace(`#include <common>`,`#include <common>
varying float vCWY;`).replace(`#include <project_vertex>`,`#include <project_vertex>
  { vec4 cw = vec4(transformed, 1.);
    #ifdef USE_INSTANCING
      cw = instanceMatrix * cw;
    #endif
    vCWY = (modelMatrix * cw).y; }`),j=`
if (vCWY > uWaterY) discard;
#ifdef USE_FOG
  #ifdef FOG_EXP2
    float cFogD = vFogDepth * uFogK;
    float fogFactor = 1.0 - exp( - fogDensity * fogDensity * cFogD * cFogD );
  #else
    float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
  #endif
  fogFactor = 1.0 - ( 1.0 - fogFactor ) * uVis;
  gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#else
  gl_FragColor.rgb *= uVis;
#endif
`,M=new n;function N(e){return function(t){t.getCurrentViewport(M),e.uniforms.uHalfH.value=Math.max(1,M.w*.5)}}function P(e,n,r,i){let a=new u({uniforms:{uHalfH:{value:450},...n},vertexShader:r,fragmentShader:i,transparent:!0,depthWrite:!1,blending:2,fog:!1}),o=new t(e,a);return o.frustumCulled=!1,o.renderOrder=6,o.visible=!1,o.onBeforeRender=N(a),o}var ee=-.42,F={sardine:{H:.1,W:.48,peak:1.35,blunt:.72,ped:.024,belly:1.08,seg:18,rad:10,K:6.6,bend:2,tail:[[-.42,.024],[-.6,.14],[-.535,0],[-.6,-.14],[-.42,-.024]],dorsal:[-.04,.1,-.08,.07],anal:[-.28,-.19,-.3,.035]},tuna:{H:.125,W:.8,peak:1,blunt:.62,ped:.012,belly:1,seg:26,rad:14,K:5.2,bend:3.2,tail:[[-.42,.014],[-.61,.23],[-.49,0],[-.61,-.23],[-.42,-.014]],dorsal:[.06,.2,.02,.1],dorsal2:[-.13,-.05,-.17,.075],anal:[-.13,-.05,-.17,.075]},lantern:{H:.11,W:.56,peak:1.65,blunt:.45,ped:.03,belly:1,seg:14,rad:8,K:6.3,bend:2,tail:[[-.42,.03],[-.58,.125],[-.52,0],[-.58,-.125],[-.42,-.03]],dorsal:[-.06,.12,-.05,.055],anal:[-.3,-.18,-.31,.04]}},te=(e,t)=>e.H*Math.max(Math.sin(Math.PI*t**+e.peak),0)**+e.blunt+e.ped*(1-t)*(1-t),ne=e=>T((e-ee)/.9199999999999999,0,1);function re(e){let t=[],n=[],r=[],i=e.seg,a=e.rad;for(let r=0;r<=i;r++){let o=r/i,s=ee+.9199999999999999*o,c=te(e,o),l=c*e.W;for(let r=0;r<a;r++){let i=r/a*x,u=Math.sin(i),d=Math.cos(i);t.push(s,c*u*(u<0?e.belly:1),l*d),n.push(o,u)}}let o=(e,t)=>e*a+t%a;for(let e=0;e<i;e++)for(let t=0;t<a;t++)r.push(o(e,t),o(e+1,t),o(e,t+1),o(e,t+1),o(e+1,t),o(e+1,t+1));let s=t.length/3;t.push(-.424,0,0),n.push(0,0);for(let e=0;e<a;e++)r.push(s,o(0,e),o(0,e+1));let c=(e,i,a)=>{let o=t.length/3;t.push(e[0],e[1],0,i[0],i[1],0,a[0],a[1],0),n.push(-1,0,-1,0,-1,0),r.push(o,o+1,o+2)},l=e.tail;c(l[0],l[1],l[2]),c(l[0],l[2],l[4]),c(l[4],l[2],l[3]);let u=t=>te(e,ne(t)),d=t=>-te(e,ne(t))*e.belly;for(let t of[e.dorsal,e.dorsal2])t&&c([t[0],u(t[0])*.9],[t[1],u(t[1])*.9],[t[2],u(t[2])+t[3]]);if(e.anal){let t=e.anal;c([t[1],d(t[1])*.9],[t[0],d(t[0])*.9],[t[2],d(t[2])-t[3]])}let f=new m;return f.setAttribute(`position`,new v(t,3)),f.setAttribute(`uv`,new v(n,2)),f.setIndex(r),f.computeVertexNormals(),f}var ie=`
attribute vec2 aSwim;              // x: tail-beat phase (rad), y: amplitude (body lengths)
uniform float uK, uBend;
varying vec3 vLoc; varying vec2 vFish;
`,I=`#include <beginnormal_vertex>
float fS = clamp(.5 - position.x, 0., 1.25);
float fW = pow(fS, uBend);
float fArg = position.x * uK - aSwim.x;
objectNormal = normalize(vec3(objectNormal.x - cos(fArg) * uK * aSwim.y * fW * objectNormal.z, objectNormal.y, objectNormal.z));
`,ae=`#include <begin_vertex>
vLoc = position; vFish = uv;
transformed.z += sin(fArg) * aSwim.y * fW;
`,oe={sardine:`
  float tb = smoothstep(.12, .55, yN);
  c = mix(vec3(.78, .81, .84), vec3(.02, .055, .09), tb);
  c += vec3(.03, .1, .09) * exp(-pow((yN - .16) / .08, 2.));                       // blue-green sheen on the lateral line
  float bel = 1. - smoothstep(-.85, -.3, yN);
  c = mix(c, vec3(.9, .91, .92), bel);
  float cell = fract((vLoc.x + .1) * 16.) - .5;
  float spot = (1. - smoothstep(.3, .5, length(vec2(cell, (yN - .36) * 3.)))) * step(-.14, vLoc.x) * step(vLoc.x, .3);
  c *= 1. - .55 * spot;
  float opx = vLoc.x - (.335 + .035 * yN * yN);
  c *= 1. - .3 * exp(-opx * opx / .00005) * step(-.6, yN) * step(yN, .5);           // gill cover
  float er = length(vec2(vLoc.x - .41, vLoc.y - .012));
  float eye = 1. - smoothstep(.012, .016, er), ring = (1. - smoothstep(.02, .024, er)) - eye;
  c = mix(c, vec3(.01), eye); c = mix(c, vec3(.85, .8, .6), ring * .6);
  fMetal = mix(mix(.95, .45, tb), .65, bel) * (1. - .6 * eye);
  fRough = mix(.2, .42, tb);
  if (fFin > .5) { c = vec3(.32, .37, .42); fMetal = .25; fRough = .5; }`,tuna:`
  float tb = smoothstep(.0, .45, yN);
  c = mix(vec3(.5, .55, .6), vec3(.012, .03, .06), tb);
  float bel = 1. - smoothstep(-.8, -.25, yN);
  c = mix(c, vec3(.78, .8, .82), bel);
  c *= 1. - .16 * smoothstep(.3, .9, sin(vLoc.x * 70.)) * (1. - tb) * step(-.3, yN);   // faint flank bars
  float er = length(vec2(vLoc.x - .4, vLoc.y - .01));
  float eye = 1. - smoothstep(.012, .018, er);
  c = mix(c, vec3(.01), eye);
  fMetal = mix(.85, .35, tb); fRough = mix(.28, .45, tb);
  if (fFin > .5) { c = vec3(.04, .06, .09); fMetal = .3; fRough = .5; }`,lantern:`
  float tb = smoothstep(.1, .6, yN);
  c = mix(vec3(.09, .095, .11), vec3(.012, .012, .016), tb);
  c = mix(c, vec3(.03, .03, .035), 1. - smoothstep(-.9, -.4, yN));
  float er = length(vec2(vLoc.x - .39, vLoc.y - .015));
  float eye = 1. - smoothstep(.034, .04, er), pupil = 1. - smoothstep(.02, .026, er);
  c = mix(c, vec3(.25, .3, .32), eye); c = mix(c, vec3(.005), pupil);
  fMetal = mix(.75, .3, tb); fRough = mix(.32, .5, tb);
  if (fFin > .5) { c = vec3(.03); fMetal = .1; fRough = .6; }`};function se(t){let n=F[t],r=new e({color:16777215,metalness:.9,roughness:.3,side:2}),i={uVis:{value:1},uFogK:{value:1},uGlint:{value:0},uK:{value:n.K},uBend:{value:n.bend}},a=t!==`lantern`;return r.onBeforeCompile=e=>{Object.assign(e.uniforms,i,k),e.vertexShader=A(e.vertexShader).replace(`#include <common>`,`#include <common>
`+ie).replace(`#include <beginnormal_vertex>`,I).replace(`#include <begin_vertex>`,ae),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
`+O+`uniform float uGlint;
varying vec3 vLoc; varying vec2 vFish;
`).replace(`#include <color_fragment>`,`#include <color_fragment>
        float fMetal = metalness, fRough = roughness;
        float fFin = step(vFish.x, -.5);
        #ifdef USE_MAP
          fFin = 0.; fMetal = .55; fRough = .36;               // a textured model: its own colours, the flank still flashes
        #else
        {
          float yN = vFish.y; vec3 c = vec3(1.);
          ${oe[t]}
          diffuseColor.rgb = c;
        }
        #endif`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = fRough;`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
metalnessFactor = fMetal;`).replace(`#include <emissivemap_fragment>`,a?`#include <emissivemap_fragment>
        {   // the sardine flash: the flank mirrors the bright surface when the fish rolls
          vec3 upV = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz);
          vec3 rv = reflect(-normalize(vViewPosition), normal);
          float fGl = pow(max(dot(rv, upV), 0.), 9.);
          totalEmissiveRadiance += vec3(.72, .9, 1.) * fGl * uGlint * fMetal * (1. - fFin);
        }`:`#include <emissivemap_fragment>`).replace(`#include <fog_fragment>`,j)},r.customProgramCacheKey=()=>`abysse-fish-`+t,{mat:r,u:i}}function ce(e,t){let n=re(F[e]),r=new c(new Float32Array(t*2),2);r.setUsage(f),n.setAttribute(`aSwim`,r);let{mat:i,u:a}=se(e),o=new y(n,i,t);return o.instanceMatrix.setUsage(f),o.frustumCulled=!1,o.visible=!1,o.castShadow=o.receiveShadow=!1,{mesh:o,u:a,swim:r.array,attr:r,M:o.instanceMatrix.array}}var L=new Float32Array(9);function le(e,t,n,r,i,a,o,s,c,l){let u=-s,d=a,f=Math.hypot(u,d);f<1e-5?(u=0,d=1):(u/=f,d/=f);let p=-d*o,m=d*a-u*s,h=u*o,g=Math.cos(c),_=Math.sin(c),v=p*g+u*_,y=m*g,b=h*g+d*_,x=u*g-p*_,S=-m*_,C=d*g-h*_;L[0]=a,L[1]=o,L[2]=s,L[3]=v,L[4]=y,L[5]=b,L[6]=x,L[7]=S,L[8]=C,e[t]=a*l,e[t+1]=o*l,e[t+2]=s*l,e[t+3]=0,e[t+4]=v*l,e[t+5]=y*l,e[t+6]=b*l,e[t+7]=0,e[t+8]=x*l,e[t+9]=S*l,e[t+10]=C*l,e[t+11]=0,e[t+12]=n,e[t+13]=r,e[t+14]=i,e[t+15]=1}function ue(e,t){e.metalness=0,e.roughness=.6,e.side=2,e.onBeforeCompile=e=>{Object.assign(e.uniforms,t,k),e.vertexShader=A(e.vertexShader).replace(`#include <common>`,`#include <common>
uniform float uFlap, uFlapA;`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
        float mA = clamp(abs(position.z) / .5, 0., 1.);
        float mArg = uFlap - mA * 1.7 - position.x * 2.25;
        float mW = pow(mA, 1.5);
        float mSg = position.z < 0. ? -1. : 1.;
        float mFy = uFlapA * sin(mArg) * mW;
        float mDz = uFlapA * (cos(mArg) * (-1.7 / .5) * mW + sin(mArg) * 1.5 * sqrt(mA) / .5) * mSg;
        float mDx = uFlapA * cos(mArg) * (-2.25) * mW;
        objectNormal = normalize(objectNormal + vec3(-mDx, 0., -mDz) * (objectNormal.y < 0. ? -1. : 1.));`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        transformed.y += mFy;
        transformed.z -= mSg * abs(mFy) * .22 * mA;
        float mT = 1. - smoothstep(-.9, -.3, position.x);                     // the tail lags the wave
        transformed.z += mT * mT * .05 * sin(uFlap * .5 + position.x * 5.);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
`+O).replace(`#include <fog_fragment>`,j)},e.customProgramCacheKey=()=>`abysse-ray`}var de=`
attribute float aI;        // intensity (0 = hidden)
attribute vec4 aS;         // size (mm), owner seed, index along the row, unused
uniform float uTime, uHalfH;
varying vec3 vC; varying float vA;
void main(){
  vec4 mv = modelViewMatrix * vec4(position, 1.);
  float d = max(-mv.z, 1.);
  float px = aS.x * projectionMatrix[1][1] * uHalfH / d;
  float a = aI;
  float fs = aS.y;
  float breath = .35 + .65 * pow(.5 + .5 * sin(uTime * (.5 + fs * .8) + fs * 50.), 4.);
  float ripple = pow(max(0., sin(uTime * 2.6 - aS.z * .8 + fs * 20.)), 10.) * step(.72, fract(uTime * .07 + fs * 3.));
  a *= breath + ripple * 1.2;
  vC = vec3(.22, .5, 1.) * 2.4;
  if (px < 2.) { a *= px * px * .25; px = 2.; }
  vA = a;
  gl_PointSize = aI > .0005 ? px : 0.;
  gl_Position = aI > .0005 ? projectionMatrix * mv : vec4(2., 2., 2., 1.);
}`,fe=`
varying vec3 vC; varying float vA;
void main(){
  vec2 q = gl_PointCoord - .5; float r2 = dot(q, q) * 4.;
  float g = (exp(-r2 * 9.) + .25 * exp(-r2 * 3.)) * (1. - smoothstep(.7, 1., r2));
  gl_FragColor = vec4(vC * g * vA, 1.);
}`,pe=`
attribute vec4 aK;         // size (mm), seed, hop rate (Hz), tint
uniform float uTime, uHalfH, uBox, uRise, uI, uAmb, uLume;
uniform vec3 uCenter;
varying vec3 vC; varying float vA;
void main(){
  float s = aK.y;
  vec3 hd = normalize(vec3(sin(s * 91.), sin(s * 57.) * .6, cos(s * 91.)));
  float hp = uTime * aK.z + s * 17.;
  float hops = floor(hp) + smoothstep(0., .3, fract(hp));
  vec3 p = position + hd * hops * 14. + vec3(sin(uTime * .13 + s * 40.) * 30., uRise + sin(uTime * .2 + s * 30.) * 15., cos(uTime * .11 + s * 25.) * 30.);
  p = mod(p - uCenter, uBox) - uBox * .5 + uCenter;
  vec3 rel = p - uCenter;
  float edge = max(max(abs(rel.x), abs(rel.y)), abs(rel.z)) / (uBox * .5);
  vec4 mv = modelViewMatrix * vec4(p, 1.);
  float d = max(-mv.z, 1.);
  float px = aK.x * projectionMatrix[1][1] * uHalfH / d;
  float a = (1. - smoothstep(.75, 1., edge)) * smoothstep(60., 220., d);
  float glint = pow(.5 + .5 * sin(uTime * (1.5 + s * 2.5) + s * 70.), 14.);
  float lr = length(p);
  float lume = uLume / (1. + lr * lr / 8100.);
  vec3 tint = mix(vec3(.5, .68, .75), vec3(.85, .62, .5), step(.78, aK.w));
  vC = tint * uAmb * (.35 + 1.4 * glint) + vec3(.39, 1., .89) * lume * 1.2;
  if (px < 1.5) { a *= px * px / 2.25; px = 1.5; }
  vA = a * uI;
  gl_PointSize = px;
  gl_Position = projectionMatrix * mv;
}`,me=`
varying vec3 vC; varying float vA;
void main(){
  float r = length(gl_PointCoord - .5) * 2.;
  float g = 1. - smoothstep(.15, 1., r);
  gl_FragColor = vec4(vC * g * g * vA, 1.);
}`,he=`
attribute vec4 aB;         // birth time, life (s), size (mm), seed
attribute vec3 aV;         // initial drift (mm/s), dragged by the cursor
uniform float uTime, uHalfH, uI;
varying vec3 vC; varying float vA;
void main(){
  float age = uTime - aB.x, life = aB.y, s = aB.w;
  if (age < 0. || age > life) { vA = 0.; vC = vec3(0.); gl_PointSize = 0.; gl_Position = vec4(2., 2., 2., 1.); return; }
  float u = age / life;
  vec3 p = position + aV * (1. - exp(-age * 2.5)) / 2.5
         + vec3(sin(s * 61. + age * 1.3), .5 + .5 * cos(s * 37.), cos(s * 83. + age * 1.1)) * age * 8.;
  vec4 mv = modelViewMatrix * vec4(p, 1.);
  float d = max(-mv.z, 1.);
  float px = aB.z * projectionMatrix[1][1] * uHalfH / d;
  float I = smoothstep(0., .04, age) * (.6 * exp(-age * 7.) + .4) * (1. - smoothstep(.35, 1., u));
  I *= .8 + .2 * sin(age * 30. + s * 40.);
  vC = mix(vec3(.7, 1., 1.), vec3(.08, .55, 1.), smoothstep(0., .45, age)) * 2.6;
  if (px < 1.5) { I *= px * px / 2.25; px = 1.5; }
  vA = I * uI;
  gl_PointSize = px;
  gl_Position = projectionMatrix * mv;
}`;function ge(){let e=new h;e.name=`creatures`;let t=ce(`sardine`,460);e.add(t.mesh);let n=ce(`tuna`,5);e.add(n.mesh),new _().load(`./assets/fish/tuna.glb`,e=>{let t=null;if(e.scene.traverse(e=>{!t&&e.isMesh&&(t=e)}),!t)return;let r=t.geometry;r.setAttribute(`aSwim`,n.attr),r.attributes.normal||r.computeVertexNormals();let i=n.mesh.material,a=t.material;a.map&&(i.map=a.map,i.aoMap=a.aoMap||null,i.needsUpdate=!0);let o=n.mesh.geometry;n.mesh.geometry=r,o.dispose()},void 0,()=>{});let c={u:{uVis:{value:1},uFogK:{value:1.5},uFlap:{value:0},uFlapA:{value:.05}}},u=new h;u.name=`stingray`,u.matrixAutoUpdate=!1,u.visible=!1,e.add(u),new _().load(`./assets/fish/stingray.glb`,e=>{e.scene.updateMatrixWorld(!0);let t=[];e.scene.traverse(e=>{e.isMesh&&t.push(e)});let n=new l;for(let e of t)e.geometry.applyMatrix4(e.matrixWorld),e.geometry.rotateY(Math.PI/2),e.geometry.computeBoundingBox(),n.union(e.geometry.boundingBox);let r=n.max.z-n.min.z,i=n.max.x-.42*r,a=(n.min.y+n.max.y)/2,o=(n.min.z+n.max.z)/2;for(let e of t){e.geometry.translate(-i,-a,-o),e.geometry.scale(1/r,1/r,1/r);let t=new b(e.geometry,e.material);t.frustumCulled=!1,ue(t.material,c.u),u.add(t)}},void 0,()=>{});let v=ce(`lantern`,110);e.add(v.mesh);let y=[];{let e=F.lantern;for(let t of[1,-1]){for(let n=0;n<6;n++){let r=-.28+n*.12,i=te(e,ne(r)),a=i*e.W;y.push([r,-i*.866*1.08,t*a*.5*1.08,n])}let n=.38,r=te(e,ne(n)),i=r*e.W;y.push([n,-r*.2,t*i*.95*1.1,6])}}let S=1540,O=new m,A=new Float32Array(S*3),j=new Float32Array(S),M=new Float32Array(S*4);for(let e=0;e<110;e++){let t=C();for(let n=0;n<14;n++){let r=e*14+n;M.set([w(1.3,2.1),t,y[n][3],0],r*4)}}let N=new o(A,3).setUsage(f),ee=new o(j,1).setUsage(f);O.setAttribute(`position`,N),O.setAttribute(`aI`,ee),O.setAttribute(`aS`,new o(M,4));let re=P(O,{uTime:{value:0}},de,fe);e.add(re);let ie=1400,I=2400,ae=new m,oe=new Float32Array(ie*3),se=new Float32Array(ie*4);for(let e=0;e<ie;e++)oe.set([w(0,I),w(0,I),w(0,I)],e*3),se.set([w(.7,2),C(),w(.15,.6),C()],e*4);ae.setAttribute(`position`,new o(oe,3)),ae.setAttribute(`aK`,new o(se,4));let ge=P(ae,{uTime:{value:0},uBox:{value:I},uRise:{value:0},uI:{value:0},uAmb:{value:0},uLume:{value:0},uCenter:{value:new i}},pe,me);e.add(ge);let R={n:0,hold:[],mix:[],a:new Float32Array(7),len:new Float32Array(7),prm:new Float32Array(56),scare:0,pp:new Float32Array(21),h:new Float32Array(21),fresh:!0};for(let e=0;e<7;e++){let t=R.prm,n=e*8;t[n]=w(45,85),t[n+1]=w(.8,1.2),t[n+2]=(C()<.35?-1:1)*w(.45,.75),t[n+3]=w(-25,25),t[n+4]=w(-120,-50),t[n+5]=w(28,58),t[n+6]=w(4,10),t[n+7]=w(.15,.35),R.a[e]=w(0,x),R.len[e]=w(30,42)}let _e=new h;_e.name=`guppies`,_e.visible=!1,e.add(_e),new _().load(`./assets/fish/guppy.glb`,e=>{let t=e.animations[0],n=new l().setFromObject(e.scene),i=n.getCenter(D()),o=Math.max(n.max.z-n.min.z,.001),c=null;e.scene.traverse(e=>{e.isMesh&&!c&&(c=e.material)});let u=e=>{let t=new a({map:c?.map??null,side:2,transparent:!!c?.transparent,alphaTest:c?.alphaTest??0,roughness:.42,metalness:0,specularIntensity:.7,iridescence:.3,iridescenceIOR:1.35,iridescenceThicknessRange:[260,480],sheen:.3,sheenRoughness:.4,sheenColor:new s(.62,.66,.66)}),n=Math.cos(e),i=Math.sin(e);return t.onBeforeCompile=e=>{e.uniforms.uGupHue={value:new r(n,i)},e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec2 uGupHue;`).replace(`#include <map_fragment>`,`#include <map_fragment>
          { vec3 c = diffuseColor.rgb, k = vec3(.57735);
            c = c * uGupHue.x + cross(k, c) * uGupHue.y + k * dot(k, c) * (1. - uGupHue.x);
            float l = dot(c, vec3(.2126, .7152, .0722));
            diffuseColor.rgb = clamp(mix(vec3(l), c, 1.75), 0., 1.) * .8; }`)},t.customProgramCacheKey=()=>`guppy-skin`,t},d=[u(0),u(2.75)];c?.dispose();for(let n=0;n<7;n++){let r=new h;r.matrixAutoUpdate=!1;let a=new h;a.rotation.y=-Math.PI/2,a.scale.setScalar(1/o);let s=p(e.scene);s.position.copy(i).negate(),s.traverse(e=>{e.isMesh&&(e.frustumCulled=!1,e.material=d[+(n%3==2)])}),a.add(s),r.add(a),_e.add(r);let c=null;if(t){c=new g(s);let e=c.clipAction(t);e.time=C()*t.duration,e.timeScale=w(.8,1.2),e.play()}R.hold.push(r),R.mix.push(c)}R.n=7},void 0,()=>{});let ve=new m,ye=new Float32Array(1800),z=new Float32Array(2400),be=new Float32Array(1800);for(let e=0;e<600;e++)z[e*4]=-1e4;let xe=new o(ye,3).setUsage(f),B=new o(z,4).setUsage(f),V=new o(be,3).setUsage(f);ve.setAttribute(`position`,xe),ve.setAttribute(`aB`,B),ve.setAttribute(`aV`,V);let H=P(ve,{uTime:{value:0},uI:{value:1}},he,me);e.add(H),H.renderOrder=7;let U={pos:D(),right:D(),up:D(),fwd:D(),tanH:.3,aspect:1.7},W=D(),G=D(),Se=D();function Ce(e){let t=e.matrixWorld.elements;U.right.set(t[0],t[1],t[2]).normalize(),U.up.set(t[4],t[5],t[6]).normalize(),U.fwd.set(-t[8],-t[9],-t[10]).normalize(),U.pos.set(t[12],t[13],t[14]),U.tanH=Math.tan((e.fov||30)*Math.PI/360)/(e.zoom||1),U.aspect=e.aspect||1.7}let we=1e9,K=1e9;function q(e,t=0){if(Se.subVectors(e,U.pos),Se.length()-t>we)return!1;let n=Se.dot(U.fwd);if(n<-t)return!1;let r=Math.max(n,0),i=t*Math.hypot(1,U.tanH*U.aspect)*1.1,a=t*Math.hypot(1,U.tanH)*1.1;return Math.abs(Se.dot(U.right))<r*U.tanH*U.aspect+i&&Math.abs(Se.dot(U.up))<r*U.tanH+a}function Te(){for(let e=0;e<5;e++)if(q(W.set(X.p[e*3],X.p[e*3+1],X.p[e*3+2]),X.len[e]*.6))return!0;return!1}let J=e=>{e.state=0,e.wait=e.o.delay,e.first=!0},Ee=e=>({o:e,a:D(),b:D(),bulge:D(),dir:D(),s:0,dur:1,state:0,wait:e.delay,side:e.side0,L:D(),LV:D(),Lp:D(),jump:!0,first:!0});function De(e){let t=e.o,n=t.near&&C()<t.near[2]?w(t.near[0],t.near[1]):w(t.dMin,t.dMax),r=n*U.tanH,i=r*U.aspect+t.margin;e.side=-e.side;let a=(w(-.45,.45)+t.yBias)*r,o=a+w(-.3,.3)*r;e.a.copy(U.pos).addScaledVector(U.fwd,n).addScaledVector(U.right,-e.side*i).addScaledVector(U.up,a),e.b.copy(U.pos).addScaledVector(U.fwd,n*w(.82,1.18)).addScaledVector(U.right,e.side*i).addScaledVector(U.up,o),e.bulge.copy(U.fwd).multiplyScalar(w(-.28,.22)*n).addScaledVector(U.up,w(-.12,.12)*r);let s=K-450-(t.bob||0);e.a.y=Math.min(e.a.y,s),e.b.y=Math.min(e.b.y,s-w(0,200)),e.bulge.y=Math.min(e.bulge.y,0),e.dir.subVectors(e.b,e.a).normalize(),e.dur=e.a.distanceTo(e.b)/t.speed,e.s=0,e.first=!1,e.state=1,e.jump=!0}function Oe(e,t,n){if(e.Lp.copy(e.L),e.state===1){e.s+=n/e.dur;let r=Math.min(e.s,1);e.L.lerpVectors(e.a,e.b,r).addScaledVector(e.bulge,Math.sin(Math.PI*r)),e.L.y+=Math.sin(t*.37+e.o.seed)*e.o.bob,e.s>=1&&(e.state=2,e.wait=w(e.o.wMin,e.o.wMax))}else e.L.addScaledVector(e.dir,e.o.speed*n),e.wait-=n;e.jump?(e.LV.copy(e.dir).multiplyScalar(e.o.speed),e.jump=!1):n>1e-5&&e.LV.subVectors(e.L,e.Lp).divideScalar(n)}function ke(e,t,n){let r={off:e,n:t,o:n,p:new Float32Array(t*3),v:new Float32Array(t*3),h:new Float32Array(t*3),fear:new Float32Array(t),roll:new Float32Array(t),ph:new Float32Array(t),sz:new Float32Array(t),sd:new Float32Array(t),rt:Ee(n),c:D(),threat:D(),threatT:-99,placed:!1};for(let e=0;e<t;e++)r.sz[e]=w(.82,1.18),r.sd[e]=C(),r.ph[e]=w(0,x),r.h[e*3]=1;return r}let Y=[ke(0,260,{v0:470,len:112,amp:.07,speed:520,dMin:650,dMax:2100,near:[700,950,.25],margin:850,yBias:0,bob:70,wMin:2,wMax:6,delay:0,side0:1,seed:1.3}),ke(260,200,{v0:500,len:102,amp:.07,speed:560,dMin:1500,dMax:3800,margin:900,yBias:.12,bob:90,wMin:3,wMax:8,delay:3.5,side0:-1,seed:4.1})],Ae=1/90,je=new Int32Array(4096),Me=new Int32Array(512),Ne=new Int32Array(512),Pe=new Int32Array(512),Fe=new Int32Array(512),Ie=(e,t,n)=>(Math.imul(e,73856093)^Math.imul(t,19349663)^Math.imul(n,83492791))&4095,Le=new Int32Array(5);function Re(e){let t=e.rt,n=e.p,r=e.v,i=e.o;if(!e.placed){for(let a=0;a<e.n;a++){let o=C(),s=Math.cbrt(C()),c=C()*x,l=Math.acos(2*o-1);n[a*3]=t.a.x+Math.sin(l)*Math.cos(c)*420*s,n[a*3+1]=t.a.y+Math.cos(l)*150*s,n[a*3+2]=t.a.z+Math.sin(l)*Math.sin(c)*260*s,r[a*3]=t.dir.x*i.v0,r[a*3+1]=0,r[a*3+2]=t.dir.z*i.v0,e.h[a*3]=t.dir.x,e.h[a*3+1]=0,e.h[a*3+2]=t.dir.z}e.c.copy(t.a),e.placed=!0}else if(q(e.c,520))t.a.copy(e.c),t.dir.subVectors(t.b,t.a).normalize(),t.dur=t.a.distanceTo(t.b)/i.speed,t.s=0;else{let r=t.a.x-e.c.x,i=t.a.y-e.c.y,a=t.a.z-e.c.z;for(let t=0;t<e.n;t++)n[t*3]+=r,n[t*3+1]+=i,n[t*3+2]+=a;e.c.copy(t.a)}t.L.copy(t.a),t.Lp.copy(t.a),t.jump=!0}function ze(e,n,r,i,a){let{n:o,p:s,v:c,h:l,fear:u,roll:d,ph:f,sz:p,sd:m,o:h,rt:g}=e;je.fill(-1);let _=0,v=0,y=0;for(let e=0;e<o;e++){let t=e*3,n=Math.floor(s[t]*Ae),r=Math.floor(s[t+1]*Ae),i=Math.floor(s[t+2]*Ae);Ne[e]=n,Pe[e]=r,Fe[e]=i;let a=Ie(n,r,i);Me[e]=je[a],je[a]=e,_+=s[t],v+=s[t+1],y+=s[t+2]}e.c.set(_/o,v/o,y/o),i&&(i.closestPointToPoint(e.c,W),W.distanceToSquared(e.c)<562500&&(e.threat.copy(W),e.threatT=n));let b=n-e.threatT<1.6,S=0;for(let t=0;t<5;t++){let n=t*3,r=X.p[n]-e.c.x,i=X.p[n+1]-e.c.y,a=X.p[n+2]-e.c.z;r*r+i*i+a*a<225e4&&(Le[S++]=t)}let C=Math.exp(-r/.9),w=.88**(r*60),D=g.LV.x,O=g.LV.y,k=g.LV.z,A=Math.hypot(D,O,k)||1,j=D/A,M=O/A,N=k/A,P=g.L.x,ee=g.L.y,F=g.L.z,te=U.pos.x,ne=U.pos.y,re=U.pos.z,ie=i?i.origin.x:0,I=i?i.origin.y:0,ae=i?i.origin.z:0,oe=i?i.direction.x:0,se=i?i.direction.y:0,ce=i?i.direction.z:0,L=t.M,ue=t.swim,de=e.off;for(let t=0;t<o;t++){let o=t*3,g=s[o],_=s[o+1],v=s[o+2],y=c[o],A=c[o+1],fe=c[o+2],pe=0,me=0,he=0,ge=0,R=0,_e=0,ve=0,ye=0,z=Ne[t],be=Pe[t],xe=Fe[t];for(let e=-1;e<=1;e++)for(let n=-1;n<=1;n++)for(let r=-1;r<=1;r++)for(let i=je[Ie(z+e,be+n,xe+r)];i!==-1;i=Me[i]){if(i===t)continue;let e=i*3,n=s[e]-g,r=s[e+1]-_,a=s[e+2]-v,o=n*n+r*r+a*a;if(!(o>8100)&&(ge+=c[e],R+=c[e+1],_e+=c[e+2],ve++,u[i]>ye&&(ye=u[i]),o<4624)){let e=Math.sqrt(o)+.001,t=(1-e/68)/e;pe-=n*t,me-=r*t,he-=a*t}}let B=Math.max(u[t]*C,ye*w*.92),V=pe*2600,H=me*2600,U=he*2600;ve&&(V+=(ge/ve-y)*1.6,H+=(R/ve-A)*1.6,U+=(_e/ve-fe)*1.6);let W=P-g,G=ee-_,Se=F-v,Ce=W*j+G*M+Se*N,we=.9*(1-.85*B);V+=(W-j*Ce*.6)*we,H+=(G-M*Ce*.6)*we*1.5,U+=(Se-N*Ce*.6)*we,V+=(D-y)*.7,H+=(O-A)*.7,U+=(k-fe)*.7;let K=m[t]*40;V+=Math.sin(n*1.1+K)*90,H+=Math.sin(n*.9+K*1.3)*40,U+=Math.cos(n*1.3+K*.7)*90;let q=g*g+_*_+v*v;if(q<78400){let e=Math.sqrt(q)+.001,t=Math.min((280-e)/160,1),n=5200*t*t/e;V+=g*n,H+=_*n,U+=v*n}let Te=g-te,J=_-ne,Ee=v-re;if(q=Te*Te+J*J+Ee*Ee,q<144400){let e=Math.sqrt(q)+.001,t=Math.min((380-e)/200,1),n=6e3*t*t/e;V+=Te*n,H+=J*n,U+=Ee*n}if(i){let e=(g-ie)*oe+(_-I)*se+(v-ae)*ce;if(e>50){let t=g-(ie+oe*e),n=_-(I+se*e),r=v-(ae+ce*e),i=t*t+n*n+r*r,a=110+e*.09;if(i<a*a){let e=Math.sqrt(i)+.001,o=1-e/a,s=9e3*o/e;V+=t*s,H+=n*s*.6,U+=r*s,.6+.4*o>B&&(B=.6+.4*o)}}}if(b&&B>.05){let t=g-e.threat.x,n=_-e.threat.y,r=v-e.threat.z,i=Math.hypot(t,n,r)+.001,a=2200*B/i;V+=t*a,H+=n*a*.5,U+=r*a}for(let e=0;e<S;e++){let t=Le[e]*3,n=g-X.p[t],r=_-X.p[t+1],i=v-X.p[t+2],a=n*n+r*r+i*i;if(a<230400){let e=Math.sqrt(a)+.001,t=1-e/480,o=7e3*t/e;V+=n*o,H+=r*o,U+=i*o,.5+.5*t>B&&(B=.5+.5*t)}}u[t]=B;let De=y+V*r,Oe=(A+H*r)*(1-Math.min(1,r*.9)),ke=fe+U*r,Y=Math.hypot(De,Oe,ke),Ae=h.v0*p[t]*(1.2+2.3*B),Re=h.v0*.5;if(Y<.001)De=j*Re,Oe=0,ke=N*Re,Y=Re;else if(Y>Ae){let e=Ae/Y;De*=e,Oe*=e,ke*=e,Y=Ae}else if(Y<Re){let e=Re/Y;De*=e,Oe*=e,ke*=e,Y=Re}let ze=g+De*r,Be=_+Oe*r,Ve=v+ke*r;if(q=ze*ze+Be*Be+Ve*Ve,q<15625){let e=125/(Math.sqrt(q)+.001);ze*=e,Be*=e,Ve*=e}s[o]=ze,s[o+1]=Be,s[o+2]=Ve,c[o]=De,c[o+1]=Oe,c[o+2]=ke;let Z=l[o],Q=l[o+2],He=Math.min(1,r*8),Ue=Z+(De/Y-Z)*He,$=l[o+1]+(Oe/Y-l[o+1])*He,We=Q+(ke/Y-Q)*He;$=T($,-.55,.55);let Ge=Math.hypot(Ue,$,We)||1;Ue/=Ge,$/=Ge,We/=Ge,l[o]=Ue,l[o+1]=$,l[o+2]=We;let Ke=r>1e-5?(Q*Ue-Z*We)/r:0,qe=.24*Math.sin(n*(1.3+m[t]*1.7)+K)*(.6+B);d[t]+=(T(-Ke*.3,-.9,.9)+qe-d[t])*Math.min(1,r*5);let Je=h.len*p[t],Ye=B>.3?1:.55+.45*E(-.3,.3,Math.sin(n*.8+K));f[t]=(f[t]+x*T(Y/(.75*Je),2.5,13)*r*(.6+.4*Ye))%x;let Xe=de+t;ue[Xe*2]=f[t],ue[Xe*2+1]=(h.amp+.045*B)*(.5+.5*Ye),le(L,Xe*16,ze,Be,Ve,Ue,$,We,d[t],Je*a)}}let X={p:new Float32Array(15),v:new Float32Array(15),h:new Float32Array(15),roll:new Float32Array(5),ph:new Float32Array(5),len:new Float32Array(5),off:new Float32Array(15),sd:new Float32Array(5),placed:!1,rt:Ee({speed:900,dMin:2200,dMax:5200,margin:2200,yBias:-.1,bob:120,wMin:7,wMax:15,delay:4,side0:-1,seed:2.2,firstS:.05})};for(let e=0;e<5;e++)X.len[e]=w(400,700),X.sd[e]=C(),X.ph[e]=w(0,x),X.h[e*3]=1,X.off.set([-e*520+w(-150,150),w(-260,260),w(-650,650)],e*3),X.p.set([1e6,1e6,1e6],e*3);function Be(){let e=X.rt,t=e.dir.x,n=e.dir.z,r=Math.hypot(t,n)||1;for(let i=0;i<5;i++){let a=i*3,o=X.off[a],s=X.off[a+1],c=X.off[a+2];X.placed&&q(W.set(X.p[a],X.p[a+1],X.p[a+2]),X.len[i]*.6)||(X.p[a]=e.a.x+(t*o-n*c)/r,X.p[a+1]=e.a.y+s,X.p[a+2]=e.a.z+(n*o+t*c)/r,X.v[a]=e.dir.x*e.o.speed,X.v[a+1]=0,X.v[a+2]=e.dir.z*e.o.speed,X.h[a]=t/r,X.h[a+1]=0,X.h[a+2]=n/r)}X.placed=!0,e.L.copy(e.a),e.Lp.copy(e.a)}function Ve(e,t,r){let i=X.rt,a=Math.hypot(i.LV.x,i.LV.z)||1,o=i.LV.x/a,s=i.LV.z/a;for(let a=0;a<5;a++){let c=a*3,l=X.off[c],u=X.off[c+1],d=X.off[c+2],f=X.sd[a]*30,p=i.L.x+o*l-s*d+Math.sin(e*.23+f)*200,m=i.L.y+u+Math.sin(e*.31+f)*90,h=i.L.z+s*l+o*d+Math.cos(e*.19+f)*200,g=X.v[c],_=X.v[c+1],v=X.v[c+2];g+=((p-X.p[c])*1.3-(g-i.LV.x)*1.8)*t,_+=((m-X.p[c+1])*1.3-(_-i.LV.y)*1.8)*t,v+=((h-X.p[c+2])*1.3-(v-i.LV.z)*1.8)*t;let y=Math.hypot(g,_,v);y>2200&&(g*=2200/y,_*=2200/y,v*=2200/y,y=2200),X.v[c]=g,X.v[c+1]=_,X.v[c+2]=v,X.p[c]+=g*t,X.p[c+1]+=_*t,X.p[c+2]+=v*t;let b=y||1,S=X.h[c],C=X.h[c+2],w=Math.min(1,t*2.5),E=S+(g/b-S)*w,D=X.h[c+1]+(_/b-X.h[c+1])*w,O=C+(v/b-C)*w;D=T(D,-.35,.35);let k=Math.hypot(E,D,O)||1;E/=k,D/=k,O/=k,X.h[c]=E,X.h[c+1]=D,X.h[c+2]=O;let A=t>1e-5?(C*E-S*O)/t:0;X.roll[a]+=(T(-A*.5,-.6,.6)+.06*Math.sin(e*.7+f)-X.roll[a])*Math.min(1,t*3),X.ph[a]=(X.ph[a]+x*T(y/(.8*X.len[a]),1.2,3.5)*t)%x,n.swim[a*2]=X.ph[a],n.swim[a*2+1]=.055,le(n.M,a*16,X.p[c],X.p[c+1],X.p[c+2],E,D,O,X.roll[a],X.len[a]*r)}}let Z={rt:Ee({speed:620,dMin:3e3,dMax:5200,margin:800,yBias:.32,bob:60,wMin:6,wMax:14,delay:1.5,side0:1,seed:7.7,firstS:.12}),h:new i(1,0,0),roll:0,flap:0,placed:!1},Q={p:new Float32Array(330),v:new Float32Array(330),h:new Float32Array(330),ph:new Float32Array(110),len:new Float32Array(110),sd:new Float32Array(110),dart:new Float32Array(110),fl:new Float32Array(110),placed:!1};for(let e=0;e<110;e++)Q.len[e]=w(40,80),Q.sd[e]=C(),Q.ph[e]=w(0,x),Q.h[e*3]=1;let He=1500;Q.alive=new Uint8Array(110);function Ue(e){for(let t=0;t<10;t++)if(W.set(G.x+w(-1500,He),G.y+w(-1500,He),G.z+w(-1500,He)),!(q(W,120)||W.length()<300))return Q.p[e*3]=W.x,Q.p[e*3+1]=W.y,Q.p[e*3+2]=W.z,Q.alive[e]=1,!0;return!1}let $=0,We=0,Ge=-99,Ke=!1,qe=D(),Je=D(),Ye=D(),Xe={ray:new d,s:0,on:!1},Ze=[];for(let e=0;e<4;e++)Ze.push({ray:new d,point:D(),power:0});let Qe=0;function $e(e,t){let n=t.x-e.origin.x,r=t.y-e.origin.y,i=t.z-e.origin.z,a=e.direction,o=Math.max(0,n*a.x+r*a.y+i*a.z);return $e.t=o,Math.hypot(n-a.x*o,r-a.y*o,i-a.z*o)}$e.t=0;function et(e,t,n,r){for(let i=0;i<n;i++){let n=$,i=C()*2-1,a=C()*x,o=Math.sqrt(1-i*i),s=1.5+15*Math.cbrt(C())*C()**.35;W.set(o*Math.cos(a),i*.55,o*Math.sin(a)),ye[n*3]=t.x+W.x*s,ye[n*3+1]=t.y+W.y*s,ye[n*3+2]=t.z+W.z*s;let c=w(4,16)*(.6+.4*r);be[n*3]=W.x*c,be[n*3+1]=W.y*c+w(-3,3),be[n*3+2]=W.z*c,z[n*4]=e+s/55+C()*.06,z[n*4+1]=w(.8,2),z[n*4+2]=w(.18,.65),z[n*4+3]=C(),$=($+1)%600}xe.needsUpdate=B.needsUpdate=V.needsUpdate=!0,Ge=Math.max(Ge,e+.4)}let tt=null,nt=0,rt=[Y[0].rt,Y[1].rt,X.rt,Z.rt];function it(e,r,i){let a=i.camera;if(!a)return;Ce(a),r=T(r||0,0,.1);let o=i.pointerRay||null,s=T(i.epi||0,0,1),l=T(i.meso||0,0,1),d=T(i.abyss||0,0,1),f=T(i.light??1,0,1),p=i.depth||0;tt===null&&(tt=p);let m=T((p-tt)*5,-40,40);if(tt=p,nt+=m,we=i.sceneFog>0?2.7/i.sceneFog:1e9,K=Number.isFinite(i.waterY)?i.waterY:1e9,k.uWaterY.value=i.hide?-1e9:K,i.aboveEpi){for(let e=0;e<Y.length;e++)Y[e].placed&&(Y[e].placed=!1,J(Y[e].rt));if(X.placed){X.placed=!1,J(X.rt);for(let e=0;e<5;e++)X.p.set([1e6,1e6,1e6],e*3)}Z.placed&&(Z.placed=!1,J(Z.rt))}if(i.aboveMeso&&Q.alive.fill(0),i.hide){for(let e=0;e<Y.length;e++)Y[e].placed&&(Y[e].placed=!1,J(Y[e].rt));if(X.placed){X.placed=!1,J(X.rt);for(let e=0;e<5;e++)X.p.set([1e6,1e6,1e6],e*3)}Z.placed&&(Z.placed=!1,J(Z.rt)),Q.alive.fill(0);for(let e=0;e<j.length;e++)j[e]=0;t.mesh.visible=n.mesh.visible=u.visible=v.mesh.visible=ge.visible=_e.visible=re.visible=H.visible=!1,Qe=0;return}let h=X.placed||Z.placed;for(let e=0;e<Y.length;e++)h||=Y[e].placed;let g=s>.001||h;if(t.mesh.visible=n.mesh.visible=u.visible=g,g){if(s<.05||i.goingUp&&s<.6){for(let e=0;e<Y.length;e++){let t=Y[e];t.placed&&!q(t.c,520)&&(t.placed=!1,J(t.rt))}if(X.placed&&!Te()){X.placed=!1,J(X.rt);for(let e=0;e<5;e++)X.p.set([1e6,1e6,1e6],e*3)}Z.placed&&!q(Z.rt.L,540)&&(Z.placed=!1,J(Z.rt))}for(let e=0;e<Y.length;e++){let t=Y[e];t.placed&&(t.c.y>K-100||t.c.y>K-900&&!q(t.c,520))&&(t.placed=!1,J(t.rt))}Z.placed&&(Z.rt.L.y>K-100||Z.rt.L.y>K-900&&!q(Z.rt.L,540))&&(Z.placed=!1,J(Z.rt)),t.u.uVis.value=n.u.uVis.value=c.u.uVis.value=1,t.u.uGlint.value=1.4*f*1,n.u.uGlint.value=.9*f*1;for(let t=0;t<rt.length;t++){let n=rt[t];n.state!==1&&n.wait<=0&&(s>.3?(De(n),n===X.rt?Be():n===Z.rt?(Z.placed&&q(n.L,540)&&(n.a.copy(n.L),n.dir.subVectors(n.b,n.a).normalize(),n.dur=n.a.distanceTo(n.b)/n.o.speed),n.s=0,n.L.copy(n.a),n.Lp.copy(n.L),Z.placed=!0):Re(n===Y[0].rt?Y[0]:Y[1])):n.wait=.5),n.state===0?n.wait-=r:Oe(n,e,r)}X.placed&&Ve(e,r,1),n.mesh.visible=X.placed;for(let n=0;n<Y.length;n++){let i=Y[n];for(let t=0;t<Qe&&i.placed;t++){let n=Ze[t];if(!(n.point.distanceTo(i.c)>1400)){i.threat.copy(n.point),i.threatT=e;for(let e=0;e<i.n;e++){let t=e*3,r=Math.hypot(i.p[t]-n.point.x,i.p[t+1]-n.point.y,i.p[t+2]-n.point.z);r<520&&(i.fear[e]=Math.max(i.fear[e],n.power*(1-r/520)))}}}if(i.placed)ze(i,e,r,o,1);else for(let e=0;e<i.n;e++)le(t.M,(i.off+e)*16,0,-1e6,0,1,0,0,0,0)}if(t.mesh.instanceMatrix.needsUpdate=!0,t.attr.needsUpdate=!0,n.mesh.instanceMatrix.needsUpdate=!0,n.attr.needsUpdate=!0,u.visible=Z.placed,Z.placed){let t=Z.rt,n=t.LV.length()||1,i=Z.h,a=i.x,o=i.z,s=Math.min(1,r*1.2);i.x+=(t.LV.x/n-i.x)*s,i.y+=(t.LV.y/n*.5-i.y)*s,i.z+=(t.LV.z/n-i.z)*s,i.normalize();let l=r>1e-5?(o*i.x-a*i.z)/r:0;Z.roll+=(T(-l*1.2,-.35,.35)-Z.roll)*Math.min(1,r*1.5);let d=.35+.65*E(-.2,.6,Math.sin(e*.13+1));Z.flap+=r*x/2.4*(.45+.55*d),c.u.uFlap.value=Z.flap,c.u.uFlapA.value=.055*d,le(u.matrix.elements,0,t.L.x,t.L.y-Math.cos(Z.flap)*10*d,t.L.z,i.x,i.y,i.z,Z.roll,900),u.matrixWorldNeedsUpdate=!0}}let _=!1;for(let e=0;e<110&&!_;e++)_=Q.alive[e]===1;let b=l>.001||_;v.mesh.visible=b,ge.visible=l>.001;let S=+!!b;if(b){let t=E(0,.85,l);v.u.uVis.value=1,G.copy(U.pos).addScaledVector(U.fwd,1400);let n=Q.p,a=Q.v,s=Q.h;Q.placed=!0;let c=o?o.origin.x:0,u=o?o.origin.y:0,d=o?o.origin.z:0,h=o?o.direction.x:0,g=o?o.direction.y:0,_=o?o.direction.z:0,b=F.lantern;for(let t=0;t<110;t++){let f=t*3,p=Q.sd[t]*x;if(Q.alive[t]?(l<.05||i.goingUp&&l<.6)&&!q(W.set(n[f],n[f+1],n[f+2]),120)&&(Q.alive[t]=0):l>.2&&Ue(t),Q.alive[t]&&Math.max(Math.abs(n[f]-G.x),Math.abs(n[f+1]-G.y),Math.abs(n[f+2]-G.z))>He&&!q(W.set(n[f],n[f+1],n[f+2]),120)&&Ue(t),!Q.alive[t]){le(v.M,t*16,0,-1e6,0,1,0,0,0,0);for(let e=0;e<14;e++)j[t*14+e]=0;continue}let S=n[f],D=n[f+1]+m*.7,O=n[f+2],k=p+.7*Math.sin(e*.05*(1+Q.sd[t])+p*3)+.3*Math.sin(e*.13+p*5),M=.25*Math.sin(e*.07+p*2),N=Math.cos(M)*Math.cos(k),P=Math.sin(M),ee=Math.cos(M)*Math.sin(k);if(Q.dart[t]>0?Q.dart[t]-=r:C()<r/14&&(Q.dart[t]=w(.25,.45)),Q.fl[t]*=Math.exp(-r*1.8),Xe.on){W.set(S,D,O);let e=$e(Xe.ray,W),n=60+$e.t*.1;$e.t>40&&e<n*2&&(Q.fl[t]=Math.max(Q.fl[t],Xe.s*(1-E(n*.5,n*2,e))))}for(let e=0;e<Qe;e++){let n=Ze[e],r=S-n.point.x,i=D-n.point.y,o=O-n.point.z,s=Math.hypot(r,i,o);if(s<650){let e=n.power*(1-s/650);Q.fl[t]=Math.max(Q.fl[t],e),Q.dart[t]=Math.max(Q.dart[t],.5*e),a[f]+=r/(s+.001)*380*e,a[f+1]+=i/(s+.001)*200*e,a[f+2]+=o/(s+.001)*380*e}}if(o){let e=(S-c)*h+(D-u)*g+(O-d)*_;if(e>40){let n=S-(c+h*e),r=D-(u+g*e),i=O-(d+_*e),a=Math.hypot(n,r,i);if(a<80+e*.08){Q.dart[t]=Math.max(Q.dart[t],.45);let e=1/(a+.001);N=n*e,P=r*e*.5,ee=i*e}}}let F=Math.hypot(S,D,O);F<230&&F>1&&(N+=S/F*2,P+=D/F*2,ee+=O/F*2);{let e=S-U.pos.x,t=D-U.pos.y,n=O-U.pos.z,r=Math.hypot(e,t,n);if(r<420&&r>1){let i=(420-r)/140;N+=e/r*i,P+=t/r*i,ee+=n/r*i}}let te=Math.hypot(N,P,ee)||1,ne=Q.dart[t]>0,re=ne?420:35+30*Q.sd[t],ie=Math.min(1,r*(ne?6:1.2));a[f]+=(N/te*re-a[f])*ie,a[f+1]+=(P/te*re-a[f+1])*ie,a[f+2]+=(ee/te*re-a[f+2])*ie,S+=a[f]*r,D+=a[f+1]*r,O+=a[f+2]*r,n[f]=S,n[f+1]=D,n[f+2]=O;let I=Math.hypot(a[f],a[f+1],a[f+2]);if(I>5){let e=Math.min(1,r*(ne?8:2)),t=s[f]+(a[f]/I-s[f])*e,n=s[f+1]+(a[f+1]/I-s[f+1])*e,i=s[f+2]+(a[f+2]/I-s[f+2])*e;n=T(n,-.5,.5);let o=Math.hypot(t,n,i)||1;s[f]=t/o,s[f+1]=n/o,s[f+2]=i/o}let ae=Math.hypot(S-U.pos.x,D-U.pos.y,O-U.pos.z);F=Math.hypot(S,D,O);let oe=E(60,110,ae)*E(90,125,F),se=ne?.09:.03;Q.ph[t]=(Q.ph[t]+x*(ne?9:2.2)*r)%x,v.swim[t*2]=Q.ph[t],v.swim[t*2+1]=se;let ce=Q.len[t]*oe*1;le(v.M,t*16,S,D,O,s[f],s[f+1],s[f+2],0,ce);let ue=oe*1*(1+2.6*Q.fl[t]);for(let e=0;e<14;e++){let n=y[e],r=n[0],i=.5-r,a=n[2]+Math.sin(r*b.K-Q.ph[t])*se*i*i,o=t*14+e,s=o*3;A[s]=S+(L[0]*r+L[3]*n[1]+L[6]*a)*ce,A[s+1]=D+(L[1]*r+L[4]*n[1]+L[7]*a)*ce,A[s+2]=O+(L[2]*r+L[5]*n[1]+L[8]*a)*ce,j[o]=ue}}v.mesh.instanceMatrix.needsUpdate=!0,v.attr.needsUpdate=!0;let S=ge.material.uniforms;S.uTime.value=e,S.uRise.value=nt,S.uI.value=t,S.uCenter.value.copy(U.pos).addScaledVector(U.fwd,900),S.uAmb.value=f**.35*.55+.03,S.uLume.value=E(90,260,p)}else if(Q.placed)for(let e=0;e<1540;e++)j[e]=0;let D=T(i.landed||0,0,1),O=i.floorY,M=d>.001&&D>.001&&O!==void 0&&R.n>0;if(_e.visible=M,M){for(let e=0;e<Qe;e++)Ze[e].point.lengthSq()<36e4&&(R.scare=Math.max(R.scare,Ze[e].power));R.scare*=Math.exp(-r*1.2);let t=1+3*R.scare,n=Math.sqrt(E(0,.5,D))*E(0,.3,d),i=R.prm;for(let a=0;a<R.n;a++){let o=a*8,s=i[o+2],c=i[o+1],l=e*i[o+7]+a*2.1;R.a[a]+=s*t*r;let u=R.a[a],d=i[o]*(1+.15*Math.sin(e*.09+a*1.7)),f=a*3,p=i[o+3]+d*Math.cos(u),m=i[o+4]+d*c*Math.sin(u),h=Math.hypot(p,m),g=Math.sqrt(h*h+4225)/Math.max(h,.001);p*=g,m*=g;let _=O+i[o+5]+i[o+6]*Math.sin(l),v=p-R.pp[f],y=_-O-R.pp[f+1],b=m-R.pp[f+2],x=Math.hypot(v,y,b);if(R.fresh||x<1e-4)v=-Math.sin(u)*s,y=0,b=c*Math.cos(u)*s,x=Math.hypot(v,b)||1,R.h[f]=v/x,R.h[f+1]=0,R.h[f+2]=b/x;else{let e=Math.min(1,r*5);R.h[f]+=(v/x-R.h[f])*e,R.h[f+1]+=(y/x-R.h[f+1])*e,R.h[f+2]+=(b/x-R.h[f+2])*e}R.pp[f]=p,R.pp[f+1]=_-O,R.pp[f+2]=m;let S=R.h,C=Math.hypot(S[f],S[f+1],S[f+2])||1,w=E(100,170,Math.hypot(p-U.pos.x,_-U.pos.y,m-U.pos.z));le(R.hold[a].matrix.elements,0,p,_,m,S[f]/C,S[f+1]/C,S[f+2]/C,s>0?.12:-.12,R.len[a]*n*w),R.hold[a].matrixWorldNeedsUpdate=!0,R.mix[a]&&R.mix[a].update(r*t)}R.fresh=!1}else R.fresh=!0;if(re.visible=S>0,re.visible&&(re.material.uniforms.uTime.value=e,N.needsUpdate=!0,ee.needsUpdate=!0),o&&d>.02){if(Je.copy(o.direction).normalize(),Ke){let t=Math.acos(T(Je.dot(qe),-1,1));We+=t*1100*d;let n=Math.floor(We);if(We-=n,n=Math.min(n,45),n>0){let t=r>1e-4?1/r:0;for(let r=0;r<n;r++){let i=(r+C())/n,a=250+650*C()**.8;G.copy(qe).lerp(Je,i).normalize(),Ye.subVectors(Je,qe).multiplyScalar(t*a*.18);let s=Ye.length();s>260&&Ye.multiplyScalar(260/s);let c=$,l=6+a*.02;ye[c*3]=o.origin.x+G.x*a+w(-l,l),ye[c*3+1]=o.origin.y+G.y*a+w(-l,l),ye[c*3+2]=o.origin.z+G.z*a+w(-l,l),z[c*4]=e-C()*.03,z[c*4+1]=w(1.1,1.9),z[c*4+2]=w(.8,2.2),z[c*4+3]=C(),be[c*3]=Ye.x,be[c*3+1]=Ye.y,be[c*3+2]=Ye.z,$=($+1)%600}xe.needsUpdate=B.needsUpdate=V.needsUpdate=!0,Ge=e}}qe.copy(Je),Ke=!0}else Ke=!1;let P=Math.max(d,l*.6);for(let t=0;t<Qe;t++)P>.02&&et(e,Ze[t].point,Math.round(46*Ze[t].power*(.5+.5*P)),P);Qe=0,H.visible=e-Ge<2,H.visible&&(H.material.uniforms.uTime.value=e)}function at(e,t=1){Xe.on=!!e&&t>.005,Xe.on&&(Xe.ray.copy(e),Xe.s=Math.min(t,1))}function ot(e,t,n=1){if(!e||!t||Qe>=Ze.length)return;let r=Ze[Qe++];r.ray.copy(e),r.point.copy(t),r.power=n}function st(){let e=[];Y.forEach((n,r)=>e.push({id:`school`+r,on:n.placed&&t.mesh.visible,x:n.c.x,y:n.c.y,z:n.c.z,r:420}));for(let t=0;t<5;t++)e.push({id:`tuna`+t,on:X.placed&&n.mesh.visible,x:X.p[t*3],y:X.p[t*3+1],z:X.p[t*3+2],r:X.len[t]*.6});e.push({id:`ray`,on:Z.placed&&u.visible,x:Z.rt.L.x,y:Z.rt.L.y,z:Z.rt.L.z,r:540});for(let t=0;t<110;t++)e.push({id:`lantern`+t,on:!!Q.alive[t]&&v.mesh.visible,x:Q.p[t*3],y:Q.p[t*3+1],z:Q.p[t*3+2],r:Q.len[t]});return e}return{group:e,update:it,setCursor:at,touch:ot,debugStates:st}}export{k as WATER,ge as createCreatures};