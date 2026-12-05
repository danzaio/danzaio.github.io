import{a as O,b as q,c as H,d as h,e as K,f as R,g as C,h as J,i as Q,j as L,k as T,l as X,m as Y}from"./chunk-44OICZVQ.js";var k=1600,d=16,b=6,S=42,Z=16,ee=48,oe=`
uniform float uFloor, uPx, uO;
uniform vec2 uC, uE;
uniform vec4 uFoot[${d}];
uniform float uFootA[${d}];
uniform vec4 uRip[${b}];
uniform vec3 uColor, uOrange, uLime;
varying float vA; varying float vR; varying float vF; varying vec4 vRc;
void main(){
  vec2 wp = position.xz + uC; // world x, z of this dot
  vec3 p = vec3(wp.x, -uFloor, wp.y);
  vec4 mv = modelViewMatrix * vec4(p, 1.);
  gl_Position = projectionMatrix * mv;
  // how flat the floor is seen here; the fragment squashes the dot by it so dots lie on the floor, not face the camera
  float fl = abs(dot(normalize(normalMatrix * vec3(0., 1., 0.)), normalize(-mv.xyz)));
  vF = clamp(fl, .3, 1.);
  float sh = 0.;
  for (int i = 0; i < ${d}; i++) {
    vec2 d = abs(wp - uFoot[i].xy) / max(uFoot[i].zw, vec2(1.));
    sh = max(sh, (1. - smoothstep(.45, 1., max(d.x, d.y))) * uFootA[i]);
  }
  // ripples: a ring of swollen, coloured dots running out from (x, z); p = progress, w = 0 orange / 1 lime
  float rk = 0.; vec3 rc = uColor;
  for (int i = 0; i < ${b}; i++) {
    float p = uRip[i].z;
    if (p <= 0. || p >= 1.) continue;
    float ring = (1. - smoothstep(0., 110., abs(length(wp - uRip[i].xy) - p * 950.))) * (1. - p * p);
    if (ring > rk) { rk = ring; rc = mix(uOrange, uLime, uRip[i].w); }
  }
  vRc = vec4(rc, rk);
  float r = mix(1.7, 4.4, sh) + 4.2 * rk;
  vR = r * ${k}.0 / max(1., -mv.z) * uPx;
  gl_PointSize = vR * 2. + 2.;
  float edge = 1. - smoothstep(520., 1050., length((wp - uE) * vec2(1., 1.25)));
  // a floor seen almost edge-on would read as streaks: it fades out instead
  vA = uO * edge * mix(.34, 1., max(sh, rk)) * smoothstep(.012, .05, fl);
}`,re=`
uniform vec3 uColor; varying float vA; varying float vR; varying float vF; varying vec4 vRc;
void main(){
  float d = length((gl_PointCoord - .5) * vec2(1., 1. / vF)) * (vR * 2. + 2.);
  float a = 1. - smoothstep(vR - .6, vR + .6, d);
  if (a <= 0.) discard;
  gl_FragColor = vec4(mix(uColor, vRc.rgb, vRc.a), a * vA);
}`,ae=`
uniform float uPx, uS;
void main(){
  vec4 mv = modelViewMatrix * vec4(position, 1.);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uS * ${k}.0 / max(1., -mv.z) * uPx;
}`,ne="uniform vec3 uColor; void main(){ gl_FragColor = vec4(uColor, 1.); }";function se(te){let g;try{g=new Y({canvas:te,antialias:!1,alpha:!0,powerPreference:"high-performance"})}catch{return null}g.setClearColor(0,0);let V=new K,x=new X(30,1,10,12e3);x.position.set(0,0,k);let f=new H;f.matrixAutoUpdate=!1,V.add(f);let _=[];for(let t=-980;t<=700;t+=S)for(let o=-1150;o<=1150;o+=S)_.push(o,0,t);let $=new C;$.setAttribute("position",new R(new Float32Array(_),3));let u=new T({vertexShader:oe,fragmentShader:re,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uFloor:{value:300},uPx:{value:1},uO:{value:1},uC:{value:[0,0]},uE:{value:[0,0]},uColor:{value:new h("#151612")},uFoot:{value:Array.from({length:d},()=>new O(0,0,1,1))},uFootA:{value:new Float32Array(d)},uRip:{value:Array.from({length:b},()=>new O)},uOrange:{value:new h("#ff5d2c")},uLime:{value:new h("#c9ff2f")}}}),j=new L($,u);j.frustumCulled=!1,f.add(j);let D=t=>{let o=new C;o.setAttribute("position",new R(new Float32Array(Z*6),3));let n=new Q(o,new J({color:t,transparent:!0,depthTest:!1}));n.frustumCulled=!1;let r=new C;r.setAttribute("position",new R(new Float32Array(ee*3),3));let s=new T({vertexShader:ae,fragmentShader:ne,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uPx:{value:1},uS:{value:9},uColor:{value:new h(t)}}}),l=new L(r,s);return l.frustumCulled=!1,f.add(n,l),{lines:n,packets:l}},y={ink:D("#151612"),orange:D("#ff5d2c")},G=new DOMMatrix().scaleSelf(1,-1,1),W=new q,w=null;function U(){let t=getComputedStyle(document.documentElement),o=t.getPropertyValue("--ink").trim()||"#151612",n=t.getPropertyValue("--orange").trim()||"#ff5d2c";u.uniforms.uColor.value.set(o),u.uniforms.uOrange.value.set(n),u.uniforms.uLime.value.set(t.getPropertyValue("--lime").trim()||"#c9ff2f");for(let[r,s]of[["ink",o],["orange",n]])y[r].lines.material.color.set(s),y[r].packets.material.uniforms.uColor.value.set(s)}U(),addEventListener("slab:theme",()=>{U(),z&&I.draw(z)});let B=t=>Math.round(t/S)*S,z=null,I={resize(t,o){w=t;let n=o*Math.min(devicePixelRatio||1,1.5),r=w.w*1.6,s=w.h*1.7;g.setPixelRatio(n),g.setSize(r,s,!1),x.fov=2*Math.atan(s/2/k)*180/Math.PI,x.aspect=r/s,x.updateProjectionMatrix(),u.uniforms.uPx.value=n;for(let l of Object.values(y))l.packets.material.uniforms.uPx.value=n;u.uniforms.uFloor.value=w.floor},draw(t){if(z=t,!w)return;let{cam:o}=t,n=new DOMMatrix().translateSelf(0,0,o.z).rotateAxisAngleSelf(1,0,0,o.rx).rotateAxisAngleSelf(0,1,0,o.ry).translateSelf(-o.tx,-o.ty,-(o.tz??0));W.fromArray(G.multiply(n).multiply(G).toFloat32Array()),f.matrix.copy(W),f.matrixWorldNeedsUpdate=!0;let r=u.uniforms;r.uO.value=t.floorO;let[s,l]=t.centre||[0,0];r.uE.value=[s,l],r.uC.value=[B(s),B(l)];for(let i=0;i<d;i++){let e=t.feet[i];e&&r.uFoot.value[i].set(e.x,e.z,e.hw,e.hd),r.uFootA.value[i]=e?e.a:0}for(let i=0;i<b;i++){let e=t.ripples[i];r.uRip.value[i].set(e?e.x:0,e?e.z:0,e?e.p:0,e?e.kind:0)}for(let[i,e]of Object.entries(y)){let m=e.lines.geometry.attributes.position.array,M=e.packets.geometry.attributes.position.array,F=0,c=0,N=!1;for(let E of t.lines){if(E.set!==i||F>=Z)continue;let{a,b:v,t:P}=E,p=F*6;m[p]=a[0],m[p+1]=-a[1],m[p+2]=a[2],m[p+3]=a[0]+(v[0]-a[0])*P,m[p+4]=-(a[1]+(v[1]-a[1])*P),m[p+5]=a[2]+(v[2]-a[2])*P,F++,P>0&&(N=!0);for(let A of E.pk||[])A<0||c>=ee||(M[c*3]=a[0]+(v[0]-a[0])*A,M[c*3+1]=-(a[1]+(v[1]-a[1])*A),M[c*3+2]=a[2]+(v[2]-a[2])*A,c++)}e.lines.geometry.attributes.position.needsUpdate=!0,e.lines.geometry.setDrawRange(0,F*2),e.lines.visible=N,e.packets.geometry.attributes.position.needsUpdate=!0,e.packets.geometry.setDrawRange(0,c),e.packets.visible=c>0}g.render(V,x)}};return I}export{se as createFloor};
