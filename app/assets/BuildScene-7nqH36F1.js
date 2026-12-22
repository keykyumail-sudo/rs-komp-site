import{a as e,i as t,n,r,t as i}from"./index-BCc9gqpE.js";var a=e(),o=[`fill`,`board`,`gold`,`dark`,`shell`,`ink`,`accent`,`danger`],s=[`plain`,`fan`,`ribsUp`,`ribsAlong`,`holes`,`stripes`],c=[`case`,`psu`,`board`,`cpu`,`ram`,`m2`,`drive`,`cooler`,`gpu`,`sizes`],l={ATX:[244,305],mATX:[244,244],ITX:[170,170]},u=[140,86,150],d=133.35,f=8,p=10,m=18,h=104,g=5,_={wide:{cpu:[102,80],ram:163,slot:170,m2:[56,143]},ITX:{cpu:[84,72],ram:148,slot:156,m2:[44,130]}};function v(e){let t=e.motherboard?.specs,n=e.case?.specs,r=t?.form_factor??`mATX`,[a,o]=l[r],s=n?!!n.supported_form_factors?.includes(`ATX`):r===`ATX`,c=[n?.max_gpu_mm??330,s?450:385,m+(n?.max_cooler_mm??165)],v=c[1]-34,T=r===`ITX`?_.ITX:_.wide,E=(e,t,n,r,i,a={})=>{let{up:o=0,...s}=a;return{at:[g+e,v-t-r,p+o],size:[n,r,i],...s}},[D,O]=T.cpu,k=t?.ram_slots??4,A=Math.min(e.ram?.specs.ram_modules??2,k),j=e=>T.ram+e*10,M=k===4&&A<=2?[1,3].slice(0,A):Array.from({length:A},(e,t)=>t),N=[{at:[g,v-o,f],size:[a,o,2],tone:`board`},E(-3,12,26,r===`ITX`?118:148,34),E(D-68,O-46,17,92,26,{marks:{x:`ribsAlong`,y:`ribsUp`,z:`ribsAlong`}}),E(D-45,7,92,16,26,{marks:{x:`ribsAlong`,y:`ribsUp`,z:`ribsUp`}}),E(D-28,O-29,56,58,4,{marks:{z:`holes`}}),...Array.from({length:k},(e,t)=>E(j(t),13,7,141,8,{tone:`dark`})),E(48,T.slot,89,7,11,{tone:`dark`}),E(T.m2[0]+80,T.m2[1]-1,7,24,5,{tone:`dark`}),...r===`ITX`?[]:[E(232,58,9,52,12,{tone:`dark`}),E(182,182,46,46,11),E(48,T.slot+40,26,7,11,{tone:`dark`}),...r===`ATX`?[E(48,T.slot+80,89,7,11,{tone:`dark`})]:[]]],P=[E(D-19,O-22.5,38,45,2,{up:4,tone:`board`}),E(D-15,O-18,30,36,2,{up:6})],F=M.flatMap(e=>[E(j(e)+.8,16.8,5.4,d,4,{up:4,tone:`gold`,marks:{x:`stripes`}}),E(j(e),16.8,7,d,28,{up:8})]),[I,L]=T.m2,R=e.storage?.specs.storage_interface===`SATA`,z=[E(I,L,80,22,1.2,{up:4,tone:`board`}),E(I+8,L+3,24,16,1.6,{up:5.2}),E(I+38,L+3,24,16,1.6,{up:5.2}),E(I+76,L,5,22,1.4,{up:4,tone:`gold`,marks:{z:`stripes`}})],B=[{at:[Math.max(150,c[0]-130),h,44],size:[100,7,70]},{at:[Math.max(150,c[0]-130)+100,105.5,56],size:[3,4,40],tone:`gold`,marks:{x:`stripes`}}],V=e.cooler?.specs.cooler_height_mm,H=b(V??150,g+D,v-O),U=e.gpu?.specs.gpu_length_mm,W=v-T.slot+4,G=!!(U&&n?.max_gpu_mm&&U>n.max_gpu_mm),K=C(U??245,W,i(e),G),q=[{at:[2,8,16],size:u,marks:{x:`holes`,y:`fan`}},{at:[u[0]+2,34,40],size:[4,34,100],tone:`dark`,marks:{x:`holes`}}],J=22+x,Y=W-S-16,X=[],Z=[];function Q(e,t,n){let r=e===`size`?`ink`:`accent`;Z.push({at:[t,Y-.7,J-.7],size:[n-t,1.4,1.4],tone:r},{at:[t-.7,Y-6,J-.7],size:[1.4,12,1.4],tone:r},{at:[n-.7,Y-6,J-.7],size:[1.4,12,1.4],tone:r}),X.push({kind:e,mm:n-t,ends:[[t,Y,J],[n,Y,J]]})}U&&Q(`size`,0,U),U&&n?.max_gpu_mm&&n.max_gpu_mm>U&&Q(`spare`,U,n.max_gpu_mm);let $=(e,t,n)=>({boxes:e?t:n,ghost:!e});return{pieces:{case:$(n,w(c),[{at:[-4,-2,-2],size:[c[0]+36,c[1]+4,c[2]+2]}]),psu:$(e.psu,q,q.slice(0,1)),board:$(t,N,N.slice(0,1)),cpu:$(e.cpu,P,P.slice(0,1)),ram:$(e.ram,F,F.filter((e,t)=>t%2==1)),m2:$(e.storage,R?[]:z,z.slice(0,1)),drive:{boxes:R?B:[],ghost:!1},cooler:$(V,H,[y(H)]),gpu:$(U,K,[y(K.slice(1,4))]),sizes:{boxes:Z,ghost:!1}},room:c,whole:{at:[-4,-14,-2],size:[c[0]+36,c[1]+16,c[2]+2]},bench:{at:[0,v-o,0],size:[a+10,o+6,m+(V??60)]},lines:X}}function y(e){let t=[0,1,2].map(t=>Math.min(...e.map(e=>e.at[t])));return{at:t,size:[0,1,2].map(t=>Math.max(...e.map(e=>e.at[t]+e.size[t]))).map((e,n)=>e-t[n])}}function b(e,t,n){let r=m;if(e<90){let i=e<60?92:105;return[{at:[t-i/2,n-i/2,r],size:[i,i,e-26],marks:{x:`ribsAlong`,y:`ribsUp`}},{at:[t-i/2,n-i/2,r+e-25],size:[i,i,25],marks:{z:`fan`}}]}let i=e>=145?120:92,a=e-i,o=e>=145?50:42,s=t-o/2-10;return[{at:[t-20,n-20,r],size:[40,40,10]},...[-24,-8,8,24].map(e=>({at:[t-13,n+e-3,28],size:[6,6,a-8]})),{at:[s,n-i/2,r+a+2],size:[o,i,i-4],marks:{x:`ribsUp`,y:`ribsAlong`}},{at:[s-1,n-i/2-1,r+e-2],size:[o+2,i+2,2]},{at:[s+o,n-i/2,r+a],size:[25,i,i],marks:{x:`fan`}}]}var x=116,S=44;function C(e,t,n,r){let i=r?`danger`:`fill`,a=e>290?3:e>190?2:1,o=Math.min(100,(e-14)/a-4),s=(e-6)/a;return[{at:[53,t-5.5,13],size:[84,1.6,10],tone:`gold`,marks:{y:`stripes`}},{at:[0,t-2,22],size:[e,2,x],tone:i},{at:[4,t-15,25],size:[e-8,13,110],marks:{x:`ribsUp`,z:`ribsUp`}},{at:[0,t-S+2,22],size:[e,27,x],tone:i},...Array.from({length:a},(e,n)=>({at:[3+s*n+(s-o)/2,t-S,22+(x-o)/2],size:[o,2,o],marks:{y:`fan`}})),{at:[-2,t-S+1,6],size:[2,46,130]},...[0,1,2,3].map(e=>({at:[-4,t-32,30+e*25],size:[2,7,17],tone:`dark`})),...Array.from({length:n},(n,r)=>({at:[e-62-r*24,t-13,135],size:[19,9,5],tone:`dark`}))]}function w([e,t,n]){let r=e+30,i=(e,t,n)=>({at:e,size:t,tone:`shell`,marks:n});return[i([-4,0,-2],[r+6,t,2]),i([-4,0,0],[2,t,n]),i([-4,t,-2],[r+6,2,n+2],{y:`holes`}),i([-4,-2,-2],[r+6,2,n+2]),i([r,0,0],[2,t,n],{x:`holes`}),i([-2,102,0],[e-24,2,n-4]),...[8,r-40].flatMap(e=>[6,n-30].map(t=>({at:[e,-14,t],size:[32,12,22],tone:`dark`})))]}var T=`#version 300 es
layout(location=0) in vec3 corner;
layout(location=1) in vec3 facing;
layout(location=2) in vec3 at;
layout(location=3) in vec3 size;
layout(location=4) in vec4 look;
uniform mat4 camera;
uniform mat4 piece;
out vec2 place;
out vec3 normal;
flat out vec2 span;
flat out int mark;
flat out int tone;
void main() {
  vec3 p = corner * size;
  vec3 axis = abs(facing);
  bool sideways = axis.x > .5, lying = axis.y > .5;
  place = sideways ? p.zy : lying ? p.xz : p.xy;
  span = sideways ? size.zy : lying ? size.xz : size.xy;
  mark = int(dot(axis, look.yzw) + .5);
  tone = int(look.x + .5);
  normal = mat3(piece) * facing;
  gl_Position = camera * piece * vec4(at + p, 1);
}`,E=`#version 300 es
precision highp float;
in vec2 place;
in vec3 normal;
flat in vec2 span;
flat in int mark;
flat in int tone;
uniform vec3 fills[${o.length}];
uniform vec3 ink, muted, accent, accentSoft;
uniform float thick, shade, lit, ghost, alpha;
out vec4 color;

/* Length of one pixel in the units of v */
float grain(float v) { return max(length(vec2(dFdx(v), dFdy(v))), 1e-5); }
float stroke(float gap, float unit, float w) { return 1. - smoothstep(w - .5, w + .5, gap / unit); }
/* Lines closer than a couple of pixels turn into an even tone instead of a flicker */
float seen(float unit, float pitch) { return 1. - smoothstep(.22, .5, unit / pitch); }

void main() {
  vec2 unit = vec2(grain(place.x), grain(place.y));
  vec2 rim = min(place, span - place) / unit;
  float edge = 1. - smoothstep(thick - .5, thick + .5, min(rim.x, rim.y));

  if (ghost > .5) {
    float along = rim.x < rim.y ? place.y / unit.y : place.x / unit.x;
    if (edge < .5 || fract(along / (thick * 9.)) > .55) discard;
    color = vec4(muted, 1) * alpha;
    return;
  }

  vec3 light = normalize(vec3(.35, .75, .85));
  float k = .5 + .5 * dot(normalize(normal), light);
  vec3 base = mix(fills[tone], accentSoft, lit * .75);
  bool plain = tone == ${o.indexOf(`ink`)} || tone == ${o.indexOf(`accent`)};
  vec3 c = plain ? fills[tone] : base * mix(1. - shade, 1., smoothstep(.1, .95, k));
  float drawn = 0.;
  float dim = 0.;

  if (mark == ${s.indexOf(`fan`)}) {
    vec2 p = (place - span * .5) / (min(span.x, span.y) * .5);
    float r = length(p);
    float u = grain(r);
    float turn = atan(p.y, p.x) + 1.5 * r;
    float blade = fract(turn * 7. / 6.2832);
    float side = min(blade, 1. - blade) * 6.2832 / 7. * r;
    float open = smoothstep(.34, .36, r) * (1. - smoothstep(.92, .94, r));
    dim = open * (blade > .64 ? .2 : .04);
    drawn = max(stroke(abs(r - .94), u, thick * .8), stroke(abs(r - .35), u, thick * .8));
    drawn = max(drawn, open * max(stroke(side, u, thick * .6), stroke(abs(blade - .64) * .9 * r, u, thick * .6)));
    drawn = max(drawn, stroke(abs(length(abs(p) - .87) - .045), u, thick * .6));
    drawn *= seen(u, .22);
  } else if (mark == ${s.indexOf(`ribsUp`)} || mark == ${s.indexOf(`ribsAlong`)}) {
    bool up = mark == ${s.indexOf(`ribsUp`)};
    float v = up ? place.x : place.y;
    float u = up ? unit.x : unit.y;
    float pitch = 5.;
    float near = abs(fract(v / pitch) - .5) * pitch;
    float ok = seen(u, pitch);
    drawn = stroke(pitch * .5 - near, u, thick * .45) * ok * .75;
    dim = .12 + (1. - ok) * .1;
  } else if (mark == ${s.indexOf(`holes`)}) {
    float pitch = 7.;
    float u = max(unit.x, unit.y);
    float d = length((fract(place / pitch) - .5) * pitch);
    float ok = seen(u, pitch);
    dim = mix(.07, (1. - smoothstep(1.7 - u, 1.7 + u, d)) * .28, ok);
  } else if (mark == ${s.indexOf(`stripes`)}) {
    bool wide = span.x > span.y;
    float v = wide ? place.x : place.y;
    float u = wide ? unit.x : unit.y;
    dim = mix(.2, step(.6, fract(v / 2.6)) * .55, seen(u, 2.6));
  }

  c *= 1. - dim;
  vec3 pen = mix(ink, accent, lit);
  if (tone == ${o.indexOf(`shell`)}) {
    float a = max(edge * .8, .2 + dim * 1.4);
    color = vec4(mix(c, pen, edge), 1) * a * alpha;
    return;
  }
  if (!plain) c = mix(c, pen, max(edge, drawn));
  color = vec4(c, 1) * alpha;
}`,D=(()=>{let e=[];for(let t of[0,1,2])for(let n of[0,1]){let[r,i]=[(t+1)%3,(t+2)%3],a=[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]];for(let[o,s]of n?a:a.map(([e,t])=>[t,e])){let a=[0,0,0],c=[0,0,0];a[t]=n,a[r]=o,a[i]=s,c[t]=n?1:-1,e.push(...a,...c)}}return new Float32Array(e)})();function O(e){return new Float32Array(e.flatMap(({at:e,size:t,tone:n=`fill`,marks:r={}})=>[...e,...t,o.indexOf(n),...[`x`,`y`,`z`].map(e=>s.indexOf(r[e]??`plain`))]))}var k=e=>e*Math.PI/180;function A(e,t){let n=new Float32Array(16);for(let r=0;r<4;r++)for(let i=0;i<4;i++)for(let a=0;a<4;a++)n[r*4+i]+=e[a*4+i]*t[r*4+a];return n}function j(e,t,n){let[r,i]=[Math.cos(k(t)),Math.sin(k(t))],[,a,o]=n;return new Float32Array([1,0,0,0,0,r,i,0,0,-i,r,0,e[0],e[1]+a-(r*a-i*o),e[2]+o-(i*a+r*o),1])}var M=Math.tan(k(13));function N({yaw:e,pitch:t,frame:n},r){let[i,a,o,s]=[Math.cos(k(e)),Math.sin(k(e)),Math.cos(k(t)),Math.sin(k(t))],c=[i,0,-a],l=[-a*s,o,-i*s],u=[a*o,s,i*o],d=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],f=n.at.map((e,t)=>e+n.size[t]/2),p=Array.from({length:8},(e,t)=>{let r=n.size.map((e,n)=>(t>>n&1?e:-e)/2);return[d(r,c),d(r,l),d(r,u)]}),m=Math.max(...p.map(([e,t,n])=>n+Math.max(Math.abs(e)/r,Math.abs(t))/M)),[h,g]=[Math.max(20,m-1200),m+1600],_=p.map(([e,,t])=>e/((m-t)*M*r)),v=p.map(([,e,t])=>e/((m-t)*M)),[y,b]=[Math.min(..._),Math.max(..._)-Math.min(..._)],[x,S]=[Math.min(...v),Math.max(...v)-Math.min(...v)],C=1.9/Math.max(b,S),w=new Float32Array([c[0],l[0],u[0],0,c[1],l[1],u[1],0,c[2],l[2],u[2],0,-d(c,f),-d(l,f),-d(u,f)-m,1]);return A(new Float32Array([C/(M*r),0,0,0,0,C/M,0,0,(y+b/2)*C,(x+S/2)*C,(g+h)/(h-g),-1,0,0,2*g*h/(h-g),0]),w)}function P(e){let[,t]=/^#([0-9a-f]{6})/i.exec(e.trim())??[];if(!t)throw Error(`Not a colour: ${e}`);return[0,2,4].map(e=>parseInt(t.slice(e,e+2),16)/255)}function F(e){let t=e.getContext(`webgl2`,{antialias:!0,alpha:!0,premultipliedAlpha:!0});if(!t)return null;let n=t.createProgram();for(let[e,r]of[[t.VERTEX_SHADER,T],[t.FRAGMENT_SHADER,E]]){let i=t.createShader(e);t.shaderSource(i,r),t.compileShader(i),!t.getShaderParameter(i,t.COMPILE_STATUS)&&!t.isContextLost()&&console.warn(`[RS Komp] 3D:`,t.getShaderInfoLog(i)),t.attachShader(n,i)}if(t.linkProgram(n),!t.getProgramParameter(n,t.LINK_STATUS))return null;t.useProgram(n);let r=e=>t.getUniformLocation(n,e),i={camera:r(`camera`),piece:r(`piece`),fills:r(`fills`),ink:r(`ink`),muted:r(`muted`),accent:r(`accent`),accentSoft:r(`accentSoft`),thick:r(`thick`),shade:r(`shade`),lit:r(`lit`),ghost:r(`ghost`),alpha:r(`alpha`)},a=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,a),t.bufferData(t.ARRAY_BUFFER,D,t.STATIC_DRAW),t.enable(t.DEPTH_TEST),t.enable(t.CULL_FACE),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA);let s=new Map,l=null,u=new Float32Array(16);function d(){for(let{vao:e,buffer:n}of s.values())t.deleteVertexArray(e),t.deleteBuffer(n);s.clear()}return{setModel(e){l=e,d();for(let n of c){let{boxes:r}=e.pieces[n];if(r.length===0)continue;let i=t.createVertexArray(),o=t.createBuffer();t.bindVertexArray(i),t.bindBuffer(t.ARRAY_BUFFER,a);for(let[e,n]of[[0,0],[1,12]])t.enableVertexAttribArray(e),t.vertexAttribPointer(e,3,t.FLOAT,!1,24,n);t.bindBuffer(t.ARRAY_BUFFER,o),t.bufferData(t.ARRAY_BUFFER,O(r),t.STATIC_DRAW);for(let[e,n,r]of[[2,3,0],[3,3,12],[4,4,24]])t.enableVertexAttribArray(e),t.vertexAttribPointer(e,n,t.FLOAT,!1,40,r),t.vertexAttribDivisor(e,1);s.set(n,{vao:i,buffer:o,count:r.length})}},setPalette(e){t.uniform3fv(i.fills,o.flatMap(t=>P(e.fills[t]))),t.uniform3fv(i.ink,P(e.line)),t.uniform3fv(i.muted,P(e.muted)),t.uniform3fv(i.accent,P(e.accent)),t.uniform3fv(i.accentSoft,P(e.accentSoft)),t.uniform1f(i.shade,e.shade)},draw(n,r){if(!l||t.isContextLost())return;let a=Math.min(window.devicePixelRatio||1,2),[o,d]=[Math.round(e.clientWidth*a),Math.round(e.clientHeight*a)];if(o===0||d===0)return;(e.width!==o||e.height!==d)&&(e.width=o,e.height=d),t.viewport(0,0,o,d),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),u=N(n,o/d),t.uniformMatrix4fv(i.camera,!1,u),t.uniform1f(i.thick,1.05*a);let f=e=>Math.min(1,(r[e]?.seated??0)*4),p=e=>e===`case`?1:f(e)<1?2:0;for(let e of[...c].sort((e,t)=>p(e)-p(t))){let n=s.get(e),a=r[e];if(!n||!a||a.seated<=0)continue;let{boxes:o,ghost:c}=l.pieces[e],u=1-a.seated,d=o[0].at.map((e,t)=>e+o[0].size[t]/2);t.uniformMatrix4fv(i.piece,!1,j(a.from.map(e=>e*u),(a.tilt??0)*u,d)),t.uniform1f(i.ghost,+!!c),t.uniform1f(i.lit,a.lit??0),t.uniform1f(i.alpha,f(e)),t.depthMask(p(e)===0),e===`case`?t.disable(t.CULL_FACE):t.enable(t.CULL_FACE),t.bindVertexArray(n.vao),t.drawArraysInstanced(t.TRIANGLES,0,36,n.count)}t.depthMask(!0)},toScreen([t,n,r]){let[i,a,,o]=[0,1,2,3].map(e=>u[e]*t+u[4+e]*n+u[8+e]*r+u[12+e]);return[(i/o+1)/2*e.clientWidth,(1-a/o)/2*e.clientHeight]},dispose(){d(),t.deleteBuffer(a),t.deleteProgram(n),t.getExtension(`WEBGL_lose_context`)?.loseContext()}}}var I=[`board`,`cpu`,`ram`,`m2`,`cooler`],L=[0,0,320],R={cpu:[0,0,90],ram:[0,0,120],m2:[0,0,80],cooler:[0,0,150],psu:[0,0,260],drive:[0,0,200],gpu:[0,0,230]},z=[0,0,0],B=750,V={start:28,max:80},H={min:-25,max:60},U={light:{line:`#2a303a`,muted:`#9aa1ab`,accent:`#0757c6`,accentSoft:`#bcd5f8`,shade:.2,fills:{fill:`#ffffff`,board:`#d6e4f7`,gold:`#d9ab4c`,dark:`#59616e`,shell:`#dfe5ec`,ink:`#2a303a`,accent:`#0757c6`,danger:`#f6c9c6`}},dark:{line:`#c5ccd6`,muted:`#6d7683`,accent:`#83c6ff`,accentSoft:`#24507f`,shade:.4,fills:{fill:`#29313d`,board:`#1e3f6b`,gold:`#d6a545`,dark:`#0f141b`,shell:`#2b3543`,ink:`#c5ccd6`,accent:`#83c6ff`,danger:`#7a2f2c`}}};function W(e,t,n){let r=n===null||n===`done`,i=n?t.slice(0,t.indexOf(n)+1):[],a=r||i.includes(`psu`)||i.includes(`board`),o=t=>n===null?!0:t===`case`?a:t===`sizes`?r||i.includes(`gpu`):e.pieces[t].ghost||I.includes(t)&&a&&!i.includes(`board`)?!1:t===`board`||r||i.includes(t),s=e=>Object.fromEntries(c.map(t=>[t,+!!e(t)]));return{yaw:V.start,pitch:a?14:24,frame:a?e.whole:e.bench,seated:s(o),lit:s(e=>e===n)}}function G(e,{still:t,onDrawn:n}){let r=F(e);if(!r)return null;let i=null,a=null,o=null,s=null,l=!1,u=0,d=(e,t,n)=>e+(t-e)*n,f=(e,t,n)=>Object.fromEntries(Object.entries(e).map(([e,r])=>[e,d(r,t[e],n)])),p=(e,t,n)=>e.map((e,r)=>d(e,t[r],n));function m(){if(u=0,!o||!i)return;if(s){let e=Math.min(1,(performance.now()-s.since)/B),t=1-(1-e)**3,{from:n,to:r}=s;o={yaw:d(n.yaw,r.yaw,t),pitch:d(n.pitch,r.pitch,t),frame:{at:p(n.frame.at,r.frame.at,t),size:p(n.frame.size,r.frame.size,t)},seated:f(n.seated,r.seated,t),lit:f(n.lit,r.lit,t)},e===1?s=null:h()}let{yaw:e,pitch:t,seated:a,lit:m}=o;r.draw({yaw:e,pitch:t,frame:o.frame},Object.fromEntries(c.map(e=>[e,{seated:a[e],lit:m[e],from:l&&I.includes(e)?L:R[e]??z,tilt:e===`gpu`?-55:0}]))),n(e,r.toScreen,a.sizes===1)}function h(){u||=requestAnimationFrame(m)}function g(){s&&(o=s.to),s=null}return{show(e,n,c,u=[]){g();let d=W(e,n,c);o&&(c===a&&Object.assign(d,{yaw:o.yaw,pitch:o.pitch}),o={...o,seated:{...o.seated,...Object.fromEntries(u.map(e=>[e,0]))}},l=o.seated.board!==d.seated.board),e!==i&&r.setModel(e),i=e,a=c,o&&!t?s={from:o,to:d,since:performance.now()}:o=d,h()},turn(e){if(g(),!o)return;let{yaw:t,pitch:n}=e(o);o={...o,yaw:Math.max(-V.max,Math.min(V.max,t)),pitch:Math.max(H.min,Math.min(H.max,n))},h()},setDark(e){r.setPalette(U[e?`dark`:`light`]),h()},redraw:h,dispose(){cancelAnimationFrame(u),r.dispose()}}}var K=r(),q=()=>document.documentElement.dataset.theme===`dark`,J={motherboard:[`board`,`cpu`,`ram`,`m2`,`cooler`],cpu:[`cpu`,`cooler`],ram:[`ram`],storage:[`m2`,`drive`],cooler:[`cooler`],gpu:[`gpu`,`sizes`],psu:[`psu`]};function Y({parts:e,step:r,lang:i,label:o,onBroken:s}){let c=t[i].scheme,l=a.useRef(null),u=a.useRef(null),d=a.useRef([]),f=a.useRef(null),p=a.useRef(null),m=a.useRef(null),h=a.useMemo(()=>v(e),[e]),g=a.useRef(h.lines);a.useEffect(()=>{let e=l.current,t=document.createElement(`canvas`);e.prepend(t);let n=G(t,{still:window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,onDrawn(e,t,n){u.current&&(u.current.value=String(e)),g.current.forEach(({ends:e},r)=>{let i=d.current[r];if(!i)return;let[a,o]=e.map(t),s=Math.hypot(a[0]-o[0],a[1]-o[1]),c=Math.abs(a[1]-o[1])/s;i.style.visibility=n&&s>i.offsetWidth*.7?`visible`:`hidden`,i.style.translate=`calc(${(a[0]+o[0])/2}px - 50%) ${(a[1]+o[1])/2+6+c*i.offsetWidth/2}px`})}});if(!n){t.remove(),s();return}f.current=n,n.setDark(q()),t.addEventListener(`webglcontextlost`,s);let r=new ResizeObserver(()=>n.redraw());r.observe(e);let i=new MutationObserver(()=>n.setDark(q()));return i.observe(document.documentElement,{attributeFilter:[`data-theme`]}),()=>{t.removeEventListener(`webglcontextlost`,s),r.disconnect(),i.disconnect(),n.dispose(),t.remove(),f.current=null,p.current=null}},[]),a.useEffect(()=>{let t=p.current,i=t?Object.keys(J).flatMap(n=>e[n]&&e[n]?.id!==t[n]?.id?J[n]:[]):[];g.current=h.lines,p.current=e,f.current?.show(h,n(e),r,i)},[h,e,r]);let _=()=>{m.current=null};return K.jsxs(K.Fragment,{children:[K.jsx(`div`,{ref:l,className:`scheme-stage`,role:`img`,"aria-label":o,"data-testid":`scheme-3d`,onPointerDown:function(e){e.button===0&&(m.current={x:e.clientX,y:e.clientY},e.currentTarget.setPointerCapture(e.pointerId))},onPointerMove:function(e){if(!m.current)return;let[t,n]=[e.clientX-m.current.x,e.clientY-m.current.y];m.current={x:e.clientX,y:e.clientY},f.current?.turn(({yaw:e,pitch:r})=>({yaw:e-t*.4,pitch:r+n*.3}))},onPointerUp:_,onPointerCancel:_,children:h.lines.map(({kind:e,mm:t},n)=>K.jsx(`span`,{ref:e=>{d.current[n]=e},className:`scheme-word`,"data-kind":e,children:e===`size`?c.mm(t):c.spare(t)},e))}),K.jsx(`input`,{ref:u,type:`range`,className:`scheme-turn`,"aria-label":c.turn,min:-V.max,max:V.max,step:`any`,defaultValue:V.start,onInput:e=>{let t=Number(e.currentTarget.value);f.current?.turn(({pitch:e})=>({yaw:t,pitch:e}))}})]})}export{Y as BuildScene};