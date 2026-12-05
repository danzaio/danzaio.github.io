import{c as nt}from"./chunk-IGLQS3LN.js";import{d as rt,e as it,f as G,g as st,j as lt,k as ut,l as ct,m as ft}from"./chunk-44OICZVQ.js";var W=30,At=`
attribute vec3 aStart; attribute vec3 aData; // aData: radius (px), delay, kind (1 letter, 0 field)
uniform float uT, uGrow, uSolid, uLens, uFocal, uPx, uDrift;
uniform vec2 uMouse;
varying float vR; varying float vA;
void main(){
  float t = clamp((uT - aData.y) / .62, 0., 1.);
  float e = 1. - pow(1. - t, 3.);
  vec3 p = mix(aStart, position, e);
  float letter = aData.z;
  p.y += uDrift * (1. - letter) * (.6 + .4 * fract(aData.y * 91.7));
  vec2 dv = position.xy - uMouse;
  float f = exp(-dot(dv, dv) / (125. * 125.)) * uLens * e;
  p.z += f * 240.;
  p.xy += normalize(dv + vec2(.001)) * f * 22.;
  vec4 mv = modelViewMatrix * vec4(p, 1.);
  gl_Position = projectionMatrix * mv;
  float r = aData.x * mix(1., mix(1., 2.35, uGrow), letter);
  vR = r * uFocal / max(1., -mv.z) * uPx;
  gl_PointSize = vR * 2. + 2.;
  vA = mix(.62 * (1. - uDrift / 160.), 1. - uSolid, letter) * smoothstep(0., .15, t);
}`,Dt=`
uniform vec3 uColor; varying float vR; varying float vA;
void main(){
  float d = length(gl_PointCoord - .5) * (vR * 2. + 2.);
  float a = (1. - smoothstep(vR - .6, vR + .6, d)) * vA;
  if (a <= .003) discard;
  gl_FragColor = vec4(uColor, a);
}`;function Bt(x,r,w,y,{still:M}){let b;try{b=new ft({canvas:x,antialias:!1,alpha:!0,powerPreference:"high-performance"})}catch{return null}b.setClearColor(0,0);let k=new it,l=new ct(W,1,10,2e4),o=new ut({vertexShader:At,fragmentShader:Dt,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uT:{value:M?2:0},uGrow:{value:0},uSolid:{value:0},uLens:{value:0},uFocal:{value:1},uPx:{value:1},uDrift:{value:0},uMouse:{value:{x:-9999,y:-9999,isVector2:!0}},uColor:{value:new rt("#151612")}}}),d=null,i=1,s=1,P=1,j=!1;function H(){o.uniforms.uColor.value.set(getComputedStyle(document.documentElement).getPropertyValue("--ink").trim()||"#151612")}H();function I(){let t=r.getBoundingClientRect();i=t.width,s=t.height;let A=Math.min(devicePixelRatio||1,1.5);b.setPixelRatio(A),b.setSize(i,s,!1),P=s/2/Math.tan(W/2*Math.PI/180),l.fov=W,l.aspect=i/s,l.near=10,l.far=P*20,l.position.set(0,0,P),l.updateProjectionMatrix(),o.uniforms.uFocal.value=P,o.uniforms.uPx.value=A;let v=w.getBoundingClientRect(),q=getComputedStyle(w),L=parseFloat(q.fontSize),u=.058*L,dt=.021*L,p=Math.max(1,Math.ceil(v.width)),D=Math.max(1,Math.ceil(v.height)),V=document.createElement("canvas");V.width=p,V.height=D;let c=V.getContext("2d",{willReadFrequently:!0});c.font=`800 ${L}px "Bricolage Grotesque"`,"letterSpacing"in c&&(c.letterSpacing=q.letterSpacing);let $=w.textContent,z=c.measureText($),J=z.fontBoundingBoxAscent,vt=z.fontBoundingBoxDescent,K=parseFloat(q.lineHeight)||L*.84,pt=(Math.min(D,K)-(J+vt))/2+J+Math.max(0,D-K)/2;c.setTransform(z.width>0?p/z.width:1,0,0,1,0,0),c.fillText($,0,pt);let ht=c.getImageData(0,0,p,D).data,f=nt(20907),N=[],Q=[],U=[],Z=(e,a,h,g,Rt)=>{let ot=e-i/2,at=s/2-a;N.push(ot,at,0);let St=f()<.18;Q.push(ot+(f()-.5)*i*.9,at+(f()-.5)*s*.8,St?260+f()*420:-700-f()*2600),U.push(h,g,Rt)},gt=v.left-t.left,xt=v.top-t.top;for(let e=0;(e+.5)*u<D;e++)for(let a=0;(a+.5)*u<p;a++){let h=Math.floor((a+.5)*u),g=Math.floor((e+.5)*u);ht[(g*p+h)*4+3]>110&&Z(gt+(a+.5)*u,xt+(e+.5)*u,dt,.04+.26*((a+.5)*u)/p+f()*.06,1)}let m=y.getBoundingClientRect(),wt=m.left-t.left+m.width*.18,yt=m.top-t.top+m.height*.05,F=i<700?11:14,Mt=Math.max(m.width*1.15,260),bt=m.left-t.left-120,tt=r.querySelector(".slug"),Ct=m.top>v.bottom?v.bottom-t.top+6:tt?tt.getBoundingClientRect().bottom-t.top+6:0,et=e=>Math.min(1,Math.max(0,e));for(let e=F/2;e<s*.82;e+=F)for(let a=F/2;a<i;a+=F){let h=Math.hypot((a-wt)*.8,e-yt)/Mt,g=(1-h)*F*.3*et((a-bt)/160)*et((e-Ct)/56);g>.45&&Z(a,e,g,.1+h*.3+f()*.08,0)}d&&(k.remove(d),d.geometry.dispose());let E=new st;E.setAttribute("position",new G(new Float32Array(N),3)),E.setAttribute("aStart",new G(new Float32Array(Q),3)),E.setAttribute("aData",new G(new Float32Array(U),3)),d=new lt(E,o),d.frustumCulled=!1,k.add(d),j=!0,n=!0}let n=!0,O=null,C=0,R=0,X=0,Y=!0,B=t=>{T=0,!M&&o.uniforms.uT.value<2&&(O??=t,o.uniforms.uT.value=Math.min(2,(t-O)/1400),n=!0),Math.abs(R-C)>.002&&(C+=(R-C)*.12,o.uniforms.uLens.value=C,n=!0),n&&j&&Y&&(n=!1,b.render(k,l)),!M&&(o.uniforms.uT.value<2||Math.abs(R-C)>.002)&&(T=requestAnimationFrame(B))},T=0,S=()=>{T||(T=requestAnimationFrame(B))};!M&&matchMedia("(pointer: fine)").matches&&(r.addEventListener("pointermove",t=>{let A=r.getBoundingClientRect();o.uniforms.uMouse.value.x=t.clientX-A.left-i/2,o.uniforms.uMouse.value.y=s/2-(t.clientY-A.top),R=1,n=!0,S()}),r.addEventListener("pointerleave",()=>{R=0,S()})),addEventListener("slab:theme",()=>{H(),n=!0,S()});let _={scroll(t){X=t,Y=t<1,o.uniforms.uGrow.value=mt(.04,.42,t),o.uniforms.uSolid.value=mt(.4,.5,t),o.uniforms.uDrift.value=t*160,document.documentElement.classList.toggle("dots-solid",t>=.45),n=!0,M?B(performance.now()):S()},rebuild(){I(),_.scroll(X)},flush(){n=!0,B(performance.now())}};return I(),x.classList.add("is-live"),document.documentElement.classList.add("dots-on"),new ResizeObserver(()=>_.rebuild()).observe(r),S(),_}function mt(x,r,w){let y=Math.min(1,Math.max(0,(w-x)/(r-x)));return y*y*(3-2*y)}export{Bt as createDots};
