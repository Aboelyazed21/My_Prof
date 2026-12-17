import{r as L,j as ke}from"./index-L8vhfxQ_.js";const fe={low:{sim:64,dye:512,iterations:10},medium:{sim:96,dye:1024,iterations:16},high:{sim:128,dye:1440,iterations:20}},Ye=256,xt=4,me=.3,ht=.7,pt="splash-cursor",gt="splash-cursor__canvas",Tt=`#version 300 es
precision highp float;
in vec2 aPosition;
uniform vec2 texelSize;
out vec2 vUv;
out vec2 vL;
out vec2 vR;
out vec2 vT;
out vec2 vB;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  vL = vUv - vec2(texelSize.x, 0.0);
  vR = vUv + vec2(texelSize.x, 0.0);
  vT = vUv + vec2(0.0, texelSize.y);
  vB = vUv - vec2(0.0, texelSize.y);
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`,Et=`#version 300 es
precision highp float;
precision highp sampler2D;
in vec2 vUv;
in vec2 vL;
in vec2 vR;
in vec2 vT;
in vec2 vB;
out vec4 outColor;
`,Rt={copy:`uniform sampler2D uTexture;
void main() {
  outColor = texture(uTexture, vUv);
}`,clear:`uniform sampler2D uTexture;
uniform float value;
void main() {
  outColor = value * texture(uTexture, vUv);
}`,splat:`uniform sampler2D uTarget;
uniform float aspectRatio;
uniform vec3 color;
uniform vec2 pointA;
uniform vec2 pointB;
uniform float radius;
void main() {
  vec2 scale = vec2(aspectRatio, 1.0);
  vec2 pa = (vUv - pointA) * scale;
  vec2 ba = (pointB - pointA) * scale;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-9), 0.0, 1.0);
  vec2 d = pa - ba * h;
  vec3 base = texture(uTarget, vUv).xyz;
  outColor = vec4(base + exp(-dot(d, d) / radius) * color, 1.0);
}`,burst:`uniform sampler2D uTarget;
uniform float aspectRatio;
uniform vec2 point;
uniform float radius;
uniform float strength;
uniform float seed;
void main() {
  vec2 d = (vUv - point) * vec2(aspectRatio, 1.0);
  float distance = length(d);
  vec2 direction = d / max(distance, 0.00001);
  float angle = atan(d.y, d.x);
  float petals = 0.78 + 0.22 * sin(angle * 5.0 + seed) * sin(angle * 3.0 - seed * 1.7);
  vec2 twist = vec2(-direction.y, direction.x) * 0.3 * sin(angle * 4.0 + seed * 2.3);
  float falloff = exp(-dot(d, d) / radius) * distance / sqrt(radius);
  outColor = vec4(texture(uTarget, vUv).xy + (direction * petals + twist) * falloff * strength, 0.0, 1.0);
}`,crown:`uniform sampler2D uTarget;
uniform float aspectRatio;
uniform vec2 point;
uniform float radius;
uniform vec3 colorA;
uniform vec3 colorB;
uniform float seed;
void main() {
  vec2 d = (vUv - point) * vec2(aspectRatio, 1.0);
  vec3 ink = exp(-dot(d, d) / (radius * 0.45)) * colorA;
  for (int i = 0; i < 7; i++) {
    float index = float(i);
    float angle = seed + index * 0.8975979 + sin(seed * 3.0 + index * 1.9) * 0.35;
    float reach = sqrt(radius) * (0.75 + 0.45 * fract(sin(seed * 7.1 + index * 3.7) * 43.7));
    float drop = radius * (0.08 + 0.12 * fract(sin(seed * 2.9 + index * 5.3) * 31.9));
    vec2 q = d - vec2(cos(angle), sin(angle)) * reach;
    ink += exp(-dot(q, q) / drop) * mix(colorA, colorB, fract(index * 0.37 + 0.2));
  }
  outColor = vec4(texture(uTarget, vUv).xyz + ink, 1.0);
}`,advection:`uniform sampler2D uVelocity;
uniform sampler2D uSource;
uniform vec2 texelSize;
uniform float dt;
uniform float dissipation;
void main() {
  vec2 coord = vUv - dt * texture(uVelocity, vUv).xy * texelSize;
  outColor = texture(uSource, coord) / (1.0 + dissipation * dt);
}`,divergence:`uniform sampler2D uVelocity;
void main() {
  float L = texture(uVelocity, vL).x;
  float R = texture(uVelocity, vR).x;
  float T = texture(uVelocity, vT).y;
  float B = texture(uVelocity, vB).y;
  vec2 C = texture(uVelocity, vUv).xy;
  if (vL.x < 0.0) L = -C.x;
  if (vR.x > 1.0) R = -C.x;
  if (vT.y > 1.0) T = -C.y;
  if (vB.y < 0.0) B = -C.y;
  outColor = vec4(0.5 * (R - L + T - B), 0.0, 0.0, 1.0);
}`,curl:`uniform sampler2D uVelocity;
void main() {
  float L = texture(uVelocity, vL).y;
  float R = texture(uVelocity, vR).y;
  float T = texture(uVelocity, vT).x;
  float B = texture(uVelocity, vB).x;
  outColor = vec4(0.5 * (R - L - T + B), 0.0, 0.0, 1.0);
}`,vorticity:`uniform sampler2D uVelocity;
uniform sampler2D uCurl;
uniform float curl;
uniform float dt;
void main() {
  float L = texture(uCurl, vL).x;
  float R = texture(uCurl, vR).x;
  float T = texture(uCurl, vT).x;
  float B = texture(uCurl, vB).x;
  float C = texture(uCurl, vUv).x;
  vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
  force /= length(force) + 0.0001;
  force *= curl * C;
  force.y *= -1.0;
  vec2 velocity = texture(uVelocity, vUv).xy + force * dt;
  outColor = vec4(clamp(velocity, -1000.0, 1000.0), 0.0, 1.0);
}`,pressure:`uniform sampler2D uPressure;
uniform sampler2D uDivergence;
void main() {
  float L = texture(uPressure, vL).x;
  float R = texture(uPressure, vR).x;
  float T = texture(uPressure, vT).x;
  float B = texture(uPressure, vB).x;
  float divergence = texture(uDivergence, vUv).x;
  outColor = vec4((L + R + B + T - divergence) * 0.25, 0.0, 0.0, 1.0);
}`,gradient:`uniform sampler2D uPressure;
uniform sampler2D uVelocity;
void main() {
  float L = texture(uPressure, vL).x;
  float R = texture(uPressure, vR).x;
  float T = texture(uPressure, vT).x;
  float B = texture(uPressure, vB).x;
  vec2 velocity = texture(uVelocity, vUv).xy - vec2(R - L, T - B);
  outColor = vec4(velocity, 0.0, 1.0);
}`,prefilter:`uniform sampler2D uTexture;
uniform vec3 curve;
uniform float threshold;
void main() {
  vec3 c = texture(uTexture, vUv).rgb;
  float br = max(c.r, max(c.g, c.b));
  float rq = clamp(br - curve.x, 0.0, curve.y);
  rq = curve.z * rq * rq;
  c *= max(rq, br - threshold) / max(br, 0.0001);
  outColor = vec4(c, 0.0);
}`,blur:`uniform sampler2D uTexture;
uniform float intensity;
void main() {
  vec4 sum = texture(uTexture, vL) + texture(uTexture, vR) + texture(uTexture, vT) + texture(uTexture, vB);
  outColor = sum * 0.25 * intensity;
}`,display:`uniform sampler2D uTexture;
uniform sampler2D uBloom;
uniform vec2 texelSize;
uniform float shading;
uniform float bloom;
uniform float light;
float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
void main() {
  vec3 c = texture(uTexture, vUv).rgb;
  if (shading > 0.0) {
    float dx = length(texture(uTexture, vR).rgb) - length(texture(uTexture, vL).rgb);
    float dy = length(texture(uTexture, vT).rgb) - length(texture(uTexture, vB).rgb);
    vec3 n = normalize(vec3(dx, dy, length(texelSize)));
    c *= mix(1.0, clamp(n.z + 0.7, 0.7, 1.0), shading);
  }
  if (bloom > 0.0) {
    c += max(texture(uBloom, vUv).rgb, 0.0) * bloom;
  }
  c = max(c, 0.0);
  float peak = max(c.r, max(c.g, c.b));
  float grain = (hash(gl_FragCoord.xy) - 0.5) / 255.0 * smoothstep(0.0, 0.03, peak);
  if (light > 0.5) {
    vec3 transmit = exp(-2.4 * c);
    float low = min(transmit.r, min(transmit.g, transmit.b));
    float alpha = clamp(1.0 - low + grain, 0.0, 1.0);
    outColor = vec4(min(transmit - low, vec3(alpha)), alpha);
  } else {
    c = max(c + grain, 0.0);
    float alpha = clamp(max(c.r, max(c.g, c.b)), 0.0, 1.0);
    outColor = vec4(min(c, vec3(alpha)), alpha);
  }
}`},de=(T,h,l)=>Math.min(l,Math.max(h,T)),yt=T=>{let h=String(T).replace("#","").trim();h.length===3&&(h=[...h].map(B=>B+B).join(""));const l=parseInt(h.slice(0,6),16);return Number.isNaN(l)?[1,1,1]:[(l>>16&255)/255,(l>>8&255)/255,(l&255)/255]},wt=(T,h,l)=>{const B=Math.floor(T*6),V=T*6-B,w=l*(1-h),O=l*(1-V*h),N=l*(1-(1-V)*h),F=(B%6+6)%6;return F===0?[l,N,w]:F===1?[O,l,w]:F===2?[w,l,N]:F===3?[w,O,l]:F===4?[N,w,l]:[l,w,O]};function At({colors:T=["#4f8cff","#2dd4bf","#ffd166"],rainbow:h=!0,colorSpeed:l=1,intensity:B=1,size:V=1,force:w=1,swirl:O=3,trail:N=1,momentum:F=1,shading:He=1,glow:Ge=0,quality:ve="high",clickSplash:je=!0,intro:We=!0,contained:I=!1,theme:$e="dark",zIndex:Ke=50,className:Qe="",style:Je}){const xe=L.useRef(null),he=L.useRef(null),pe=L.useRef(0),[Ze,et]=L.useState(0),ge={palette:(Array.isArray(T)&&T.length?T:["#ffffff"]).map(yt),rainbow:h,colorSpeed:Math.max(0,l),intensity:Math.max(0,B),size:Math.max(.05,V),force:Math.max(0,w),swirl:Math.max(0,O),trail:Math.max(.05,N),momentum:Math.max(.05,F),shading:de(He,0,1),glow:de(Ge,0,1),quality:fe[ve]?ve:"high",clickSplash:je,contained:I,light:$e==="light"},p=L.useRef(ge);p.current=ge;const tt=L.useRef(We);return L.useEffect(()=>{var C;const c=(C=xe.current)==null?void 0:C.parentElement;if(!I||!c||getComputedStyle(c).position!=="static")return;const e=c.style.position;return c.style.position="relative",()=>{c.style.position=e}},[I]),L.useEffect(()=>{var qe;window.clearTimeout(pe.current);const c=he.current;if(!c)return;const e=c.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(!e)return;e.getExtension("EXT_color_buffer_float"),e.getExtension("EXT_color_buffer_half_float");const C=e.getExtension("KHR_parallel_shader_compile"),K=(t,r)=>{const o=e.createTexture();e.bindTexture(e.TEXTURE_2D,o),e.texImage2D(e.TEXTURE_2D,0,t,4,4,0,r,e.HALF_FLOAT,null);const i=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,i),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,o,0);const n=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;return e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(i),e.deleteTexture(o),n},M={internal:e.RGBA16F,format:e.RGBA};if(!K(M.internal,M.format))return;const Q=K(e.RG16F,e.RG)?{internal:e.RG16F,format:e.RG}:M,P=K(e.R16F,e.RED)?{internal:e.R16F,format:e.RED}:Q,Te=(t,r)=>{const o=e.createShader(t);return e.shaderSource(o,r),e.compileShader(o),o},Ee=Te(e.VERTEX_SHADER,Tt),z={};Object.entries(Rt).forEach(([t,r])=>{const o=Te(e.FRAGMENT_SHADER,Et+r),i=e.createProgram();e.attachShader(i,Ee),e.attachShader(i,o),e.bindAttribLocation(i,0,"aPosition"),e.linkProgram(i),e.deleteShader(o),z[t]={program:i,uniforms:{}}}),e.deleteShader(Ee);let q=!1,J=!1;const Re=()=>!C||Object.values(z).every(t=>e.getProgramParameter(t.program,C.COMPLETION_STATUS_KHR)),ye=()=>Re()?(Object.values(z).forEach(t=>{e.getProgramParameter(t.program,e.LINK_STATUS)||(J=!0);const r=e.getProgramParameter(t.program,e.ACTIVE_UNIFORMS);for(let o=0;o<r;o++){const i=e.getActiveUniform(t.program,o);i&&(t.uniforms[i.name]=e.getUniformLocation(t.program,i.name))}}),q=!0,!0):!1,we=e.createBuffer(),be=e.createVertexArray();e.bindVertexArray(be),e.bindBuffer(e.ARRAY_BUFFER,we),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);const k=new Set;let Y=!1,Z=!1;const Ae=()=>{if(!e.isContextLost()){if(!q&&!Re()){requestAnimationFrame(Ae);return}Object.values(z).forEach(t=>e.deleteProgram(t.program))}},Le=()=>{e.isContextLost()||(k.forEach(t=>{e.deleteFramebuffer(t.fbo),e.deleteTexture(t.texture)}),k.clear(),Ae(),e.deleteBuffer(we),e.deleteVertexArray(be))};if(C||ye(),J){Le();return}const x=t=>{const r=z[t];return e.useProgram(r.program),r.uniforms},f=t=>{t?(e.viewport(0,0,t.width,t.height),e.bindFramebuffer(e.FRAMEBUFFER,t.fbo)):(e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.bindFramebuffer(e.FRAMEBUFFER,null)),e.drawArrays(e.TRIANGLE_STRIP,0,4)},U=(t,r,o,i)=>{e.activeTexture(e.TEXTURE0);const n=e.createTexture();e.bindTexture(e.TEXTURE_2D,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,i),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,i),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,o.internal,t,r,0,o.format,e.HALF_FLOAT,null);const u=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,u),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0),e.viewport(0,0,t,r),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT);const a={texture:n,fbo:u,width:t,height:r,texelX:1/t,texelY:1/r,attach:d=>(e.activeTexture(e.TEXTURE0+d),e.bindTexture(e.TEXTURE_2D,n),d)};return k.add(a),a},ee=t=>{t&&(e.deleteFramebuffer(t.fbo),e.deleteTexture(t.texture),k.delete(t))},H=(t,r,o,i)=>{e.bindTexture(e.TEXTURE_2D,t.texture),e.texImage2D(e.TEXTURE_2D,0,i.internal,r,o,0,i.format,e.HALF_FLOAT,null),t.width=r,t.height=o,t.texelX=1/r,t.texelY=1/o},te=(t,r,o,i)=>{const n={read:U(t,r,o,i),write:U(t,r,o,i),width:t,height:r,texelX:1/t,texelY:1/r,swap:()=>{const u=n.read;n.read=n.write,n.write=u}};return n},re=(t,r,o,i,n,u)=>{if(u){const a=U(r,o,i,n),d=x("copy");e.uniform1i(d.uTexture,t.read.attach(0)),f(a),ee(t.read),t.read=a}else H(t.read,r,o,i);H(t.write,r,o,i),t.width=r,t.height=o,t.texelX=1/r,t.texelY=1/o},G=t=>{const r=e.drawingBufferWidth,o=e.drawingBufferHeight,i=Math.max(r,o)/Math.max(1,Math.min(r,o)),n=Math.round(t),u=Math.round(t*i);return r>o?{width:u,height:n}:{width:n,height:u}},Be=()=>{const t=Math.min(window.devicePixelRatio||1,2),r=Math.max(1,Math.floor(c.clientWidth*t)),o=Math.max(1,Math.floor(c.clientHeight*t));c.width===r&&c.height===o||(c.width=r,c.height=o)},Fe=()=>{const t=fe[p.current.quality],r=Math.min(e.drawingBufferWidth,e.drawingBufferHeight);return{sim:G(t.sim),ink:G(Math.max(t.sim,Math.min(t.dye,r)))}};Be();const E=Fe(),v=te(E.ink.width,E.ink.height,M,e.LINEAR),s=te(E.sim.width,E.sim.height,Q,e.LINEAR),b=te(E.sim.width,E.sim.height,P,e.NEAREST),oe=U(E.sim.width,E.sim.height,P,e.NEAREST),ie=U(E.sim.width,E.sim.height,P,e.NEAREST);let y=null,_=[];const rt=()=>{ee(y),_.forEach(ee),y=null,_=[]},ot=()=>{if(y)return y;const t=G(Ye),r=U(t.width,t.height,M,e.LINEAR);for(let o=0;o<xt;o++){const i=t.width>>o+1,n=t.height>>o+1;if(i<2||n<2)break;_.push(U(i,n,M,e.LINEAR))}return y=r,r},Me=()=>{Be();const t=Fe();(v.width!==t.ink.width||v.height!==t.ink.height)&&re(v,t.ink.width,t.ink.height,M,e.LINEAR,!0),(s.width!==t.sim.width||s.height!==t.sim.height)&&(re(s,t.sim.width,t.sim.height,Q,e.LINEAR,!0),re(b,t.sim.width,t.sim.height,P,e.NEAREST,!1),H(oe,t.sim.width,t.sim.height,P),H(ie,t.sim.width,t.sim.height,P));const r=G(Ye);y&&(y.width!==r.width||y.height!==r.height)&&rt()},ne=t=>{const r=c.width/c.height;return .2*p.current.size*t/100*(r>1?r:1)},it=(t,r,o,i,n,u,a,d)=>{const m=x("splat");e.uniform1i(m.uTarget,s.read.attach(0)),e.uniform1f(m.aspectRatio,c.width/c.height),e.uniform2f(m.pointA,t,r),e.uniform2f(m.pointB,o,i),e.uniform3f(m.color,n,u,0),e.uniform1f(m.radius,d),f(s.write),s.swap(),e.uniform1i(m.uTarget,v.read.attach(0)),e.uniform3f(m.color,a[0],a[1],a[2]),f(v.write),v.swap()},ae=(t,r)=>{const o=p.current,i=((t+r/1e3*o.colorSpeed*.6)%1+1)%1;if(o.rainbow)return wt(i,1,1);const n=o.palette;if(n.length===1)return n[0];const u=i*n.length,a=n[Math.floor(u)%n.length],d=n[(Math.floor(u)+1)%n.length],m=u-Math.floor(u),R=m*m*(3-2*m);return[a[0]+(d[0]-a[0])*R,a[1]+(d[1]-a[1])*R,a[2]+(d[2]-a[2])*R]},se=(t,r)=>t.map(o=>(p.current.light?1-o:o)*r),Ue=(t,r,o)=>{const i=p.current,n=c.width/c.height,u=Math.hypot((t.x-t.px)*n,t.y-t.py);if(u>.35){t.px=t.x,t.py=t.y;return}let a=t.x-t.px,d=t.y-t.py;n<1?a*=n:d/=n;const m=ne(1),R=1+u/(1.77*Math.sqrt(m)),X=6e3*i.force/Math.sqrt(R),dt=.15*i.intensity*Math.min(r*60,1)/Math.sqrt(R),vt=se(ae(t.offset,o),dt);it(t.px,t.py,t.x,t.y,a*X,d*X,vt,m),t.px=t.x,t.py=t.y},nt=(t,r,o)=>{const i=p.current,n=Math.random()*Math.PI*2,u=c.width/c.height;let a=x("burst");e.uniform1i(a.uTarget,s.read.attach(0)),e.uniform1f(a.aspectRatio,u),e.uniform2f(a.point,t,r),e.uniform1f(a.radius,ne(3)),e.uniform1f(a.strength,1100*i.force),e.uniform1f(a.seed,n),f(s.write),s.swap();const d=Math.random(),m=1.6*i.intensity,R=se(ae(d,o),m),X=se(ae(d+.3,o),m);a=x("crown"),e.uniform1i(a.uTarget,v.read.attach(0)),e.uniform1f(a.aspectRatio,u),e.uniform2f(a.point,t,r),e.uniform1f(a.radius,ne(1.6)),e.uniform3f(a.colorA,R[0],R[1],R[2]),e.uniform3f(a.colorB,X[0],X[1],X[2]),e.uniform1f(a.seed,n),f(v.write),v.swap()},at=t=>{const r=p.current,o=fe[r.quality].iterations;e.disable(e.BLEND);let i=x("curl");e.uniform2f(i.texelSize,s.texelX,s.texelY),e.uniform1i(i.uVelocity,s.read.attach(0)),f(ie),i=x("vorticity"),e.uniform2f(i.texelSize,s.texelX,s.texelY),e.uniform1i(i.uVelocity,s.read.attach(0)),e.uniform1i(i.uCurl,ie.attach(1)),e.uniform1f(i.curl,r.swirl),e.uniform1f(i.dt,t),f(s.write),s.swap(),i=x("divergence"),e.uniform2f(i.texelSize,s.texelX,s.texelY),e.uniform1i(i.uVelocity,s.read.attach(0)),f(oe),i=x("clear"),e.uniform1i(i.uTexture,b.read.attach(0)),e.uniform1f(i.value,.1),f(b.write),b.swap(),i=x("pressure"),e.uniform2f(i.texelSize,s.texelX,s.texelY),e.uniform1i(i.uDivergence,oe.attach(0));for(let n=0;n<o;n++)e.uniform1i(i.uPressure,b.read.attach(1)),f(b.write),b.swap();i=x("gradient"),e.uniform2f(i.texelSize,s.texelX,s.texelY),e.uniform1i(i.uPressure,b.read.attach(0)),e.uniform1i(i.uVelocity,s.read.attach(1)),f(s.write),s.swap(),i=x("advection"),e.uniform2f(i.texelSize,s.texelX,s.texelY),e.uniform1i(i.uVelocity,s.read.attach(0)),e.uniform1i(i.uSource,s.read.attach(0)),e.uniform1f(i.dt,t),e.uniform1f(i.dissipation,2/r.momentum),f(s.write),s.swap(),e.uniform1i(i.uVelocity,s.read.attach(0)),e.uniform1i(i.uSource,v.read.attach(1)),e.uniform1f(i.dissipation,3.5/r.trail),f(v.write),v.swap()},st=t=>{const r=ot();if(!_.length)return;e.disable(e.BLEND);let o=x("prefilter");const i=me*ht+1e-4;e.uniform3f(o.curve,me-i,i*2,.25/i),e.uniform1f(o.threshold,me),e.uniform1i(o.uTexture,v.read.attach(0)),f(r),o=x("blur"),e.uniform1f(o.intensity,1);let n=r;_.forEach(u=>{e.uniform2f(o.texelSize,n.texelX,n.texelY),e.uniform1i(o.uTexture,n.attach(0)),f(u),n=u}),e.blendFunc(e.ONE,e.ONE),e.enable(e.BLEND);for(let u=_.length-2;u>=0;u--){const a=_[u];e.uniform2f(o.texelSize,n.texelX,n.texelY),e.uniform1i(o.uTexture,n.attach(0)),f(a),n=a}e.disable(e.BLEND),e.uniform1f(o.intensity,t),e.uniform2f(o.texelSize,n.texelX,n.texelY),e.uniform1i(o.uTexture,n.attach(0)),f(r)},ut=()=>{const t=p.current;t.glow>0&&st(2*t.glow),e.disable(e.BLEND);const r=x("display");e.uniform2f(r.texelSize,1/e.drawingBufferWidth,1/e.drawingBufferHeight),e.uniform1i(r.uTexture,v.read.attach(0)),e.uniform1i(r.uBloom,(y??v.read).attach(1)),e.uniform1f(r.shading,t.shading),e.uniform1f(r.bloom,t.glow>0?1:0),e.uniform1f(r.light,t.light?1:0),f(null)},ct=()=>{e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,e.drawingBufferWidth,e.drawingBufferHeight),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)},S=new Map,_e=[],lt=((qe=window.matchMedia)==null?void 0:qe.call(window,"(prefers-reduced-motion: reduce)").matches)??!1,g={x:0,y:0,px:0,py:0,ready:!1,moved:!1,offset:Math.random()};let D=tt.current&&!lt?performance.now()+150:-1,A=0,j=0,W=performance.now();const ft=t=>{if(D<0)return;const r=(t-D)/1100;if(r<0)return;const o=Math.min(r,1),i=o*o*(3-2*o),n=.2+.6*i,u=.5+.12*Math.sin(i*Math.PI*2);g.ready?(g.x=n,g.y=u,g.moved=!0):(g.x=g.px=n,g.y=g.py=u,g.ready=!0),o>=1&&(D=-1),W=t},mt=()=>{const t=performance.now();D>=0&&(D=t+150),j=t,W=t,S.forEach(r=>{r.px=r.x,r.py=r.y,r.moved=!1})},ue=t=>{if(A=0,Y||Z)return;if(!q){if(e.isContextLost())return;if(!ye()){mt(),A=requestAnimationFrame(ue);return}if(J){Ie();return}}const r=p.current,o=de((t-j)/1e3,0,1/60);j=t,Me(),ft(t),g.moved&&(g.moved=!1,Ue(g,o,t)),S.forEach(n=>{n.moved&&(n.moved=!1,Ue(n,o,t))}),_e.splice(0).forEach(n=>nt(n.x,n.y,t)),at(o),ut();const i=(2.2*r.trail+.4)*1e3;D>=0||t-W<i?A=requestAnimationFrame(ue):ct()},ce=()=>{W=performance.now(),!(A||Y||Z)&&(j=performance.now(),A=requestAnimationFrame(ue))},Se=(t,r)=>{const o=c.getBoundingClientRect();if(!o.width||!o.height)return null;const i=(t-o.left)/o.width,n=1-(r-o.top)/o.height;return p.current.contained&&(i<0||i>1||n<0||n>1)?null:{x:i,y:n}},le=(t,r,o)=>{const i=Se(r,o);let n=S.get(t);if(!i){n&&(n.ready=!1);return}if(n||(n={x:0,y:0,px:0,py:0,ready:!1,moved:!1,offset:Math.random()},S.set(t,n)),!n.ready){n.x=n.px=i.x,n.y=n.py=i.y,n.ready=!0;return}n.x=i.x,n.y=i.y,n.moved=!0,ce()},De=(t,r)=>{if(!p.current.clickSplash)return;const o=Se(t,r);o&&(_e.push(o),ce())},Ce=t=>{t.pointerType!=="touch"&&le(`p${t.pointerId}`,t.clientX,t.clientY)},Pe=t=>{t.pointerType!=="touch"&&De(t.clientX,t.clientY)},Xe=t=>{Array.from(t.changedTouches).forEach(r=>{S.delete(`t${r.identifier}`),le(`t${r.identifier}`,r.clientX,r.clientY),De(r.clientX,r.clientY)})},Oe=t=>{Array.from(t.changedTouches).forEach(r=>le(`t${r.identifier}`,r.clientX,r.clientY))},$=t=>{Array.from(t.changedTouches).forEach(r=>S.delete(`t${r.identifier}`))},Ne=()=>{S.forEach(t=>{t.ready=!1})},ze=t=>{t.preventDefault(),Z=!0,cancelAnimationFrame(A),A=0},Ve=()=>et(t=>t+1);window.addEventListener("pointermove",Ce,{passive:!0}),window.addEventListener("pointerdown",Pe,{passive:!0}),window.addEventListener("touchstart",Xe,{passive:!0}),window.addEventListener("touchmove",Oe,{passive:!0}),window.addEventListener("touchend",$,{passive:!0}),window.addEventListener("touchcancel",$,{passive:!0}),document.documentElement.addEventListener("pointerleave",Ne),c.addEventListener("webglcontextlost",ze),c.addEventListener("webglcontextrestored",Ve);const Ie=()=>{Y||(Y=!0,cancelAnimationFrame(A),window.removeEventListener("pointermove",Ce),window.removeEventListener("pointerdown",Pe),window.removeEventListener("touchstart",Xe),window.removeEventListener("touchmove",Oe),window.removeEventListener("touchend",$),window.removeEventListener("touchcancel",$),document.documentElement.removeEventListener("pointerleave",Ne),c.removeEventListener("webglcontextlost",ze),c.removeEventListener("webglcontextrestored",Ve),Le())};return q&&Me(),D>=0&&ce(),()=>{Ie(),pe.current=window.setTimeout(()=>{var t;!c.isConnected&&!e.isContextLost()&&((t=e.getExtension("WEBGL_lose_context"))==null||t.loseContext())},0)}},[Ze]),ke.jsx("div",{ref:xe,className:[pt,Qe].filter(Boolean).join(" "),style:{zIndex:Ke,...Je},"data-contained":I?"":void 0,"aria-hidden":"true",children:ke.jsx("canvas",{ref:he,className:gt})})}export{At as default};
