var e=e=>{let t=e.replace(`#`,``),n=t.length===3?t.split(``).map(e=>e+e).join(``):t;return[parseInt(n.slice(0,2),16)/255,parseInt(n.slice(2,4),16)/255,parseInt(n.slice(4,6),16)/255]};function t(t){let n=t.getContext(`webgl2`,{alpha:!0,antialias:!1,premultipliedAlpha:!0,depth:!1});if(!n||!n.getExtension(`EXT_color_buffer_float`))return;let r=Number(t.dataset.gain??.3),i=e(t.dataset.crest??`#ffffff`),a=e(t.dataset.trough??`#05123f`),o=Number(t.dataset.maxStrength??.055),s=(e,t)=>{let r=n.createShader(e);if(n.shaderSource(r,t),n.compileShader(r),!n.getShaderParameter(r,n.COMPILE_STATUS))throw Error(n.getShaderInfoLog(r)||`compile failed`);return r},c=e=>{let t=n.createProgram();if(n.attachShader(t,s(n.VERTEX_SHADER,`#version 300 es
in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`)),n.attachShader(t,s(n.FRAGMENT_SHADER,e)),n.linkProgram(t),!n.getProgramParameter(t,n.LINK_STATUS))throw Error(n.getProgramInfoLog(t)||`link failed`);return t},l=c(`#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 outColor;
uniform sampler2D u_state;
uniform vec2  u_texel;
uniform vec2  u_mouse;
uniform float u_strength;
uniform float u_radius;

void main() {
  vec2 s = texture(u_state, v_uv).rg;
  float c = s.r;
  float p = s.g;

  float l = texture(u_state, v_uv - vec2(u_texel.x, 0.0)).r;
  float r = texture(u_state, v_uv + vec2(u_texel.x, 0.0)).r;
  float u = texture(u_state, v_uv + vec2(0.0, u_texel.y)).r;
  float d = texture(u_state, v_uv - vec2(0.0, u_texel.y)).r;

  float lap = (l + r + u + d) - 4.0 * c;

  // Verlet step of the wave equation, then damping so ripples die out
  float h = (2.0 * c - p) + lap * 0.28;
  h *= 0.9825;

  float dist = distance(v_uv, u_mouse);
  h += u_strength * exp(-(dist * dist) / (u_radius * u_radius));

  outColor = vec4(h, c, 0.0, 1.0);
}`),u=c(`#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 outColor;
uniform sampler2D u_state;
uniform vec2  u_texel;
uniform float u_gain;
uniform vec3  u_crest;
uniform vec3  u_trough;

void main() {
  float l = texture(u_state, v_uv - vec2(u_texel.x, 0.0)).r;
  float r = texture(u_state, v_uv + vec2(u_texel.x, 0.0)).r;
  float u = texture(u_state, v_uv + vec2(0.0, u_texel.y)).r;
  float d = texture(u_state, v_uv - vec2(0.0, u_texel.y)).r;

  vec3 n = normalize(vec3(-(r - l) * 46.0, -(u - d) * 46.0, 1.0));
  vec3 lightDir = normalize(vec3(-0.42, 0.58, 0.70));

  float shade = dot(n, lightDir) - 0.70;   // 0 on flat water
  float v = shade * u_gain;

  float a = clamp(abs(v), 0.0, 1.0);
  vec3 col = v > 0.0 ? u_crest : u_trough;

  outColor = vec4(col * a, a);             // premultiplied
}`),d=n.createVertexArray();n.bindVertexArray(d);let f=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,f),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),n.STATIC_DRAW);for(let e of[l,u]){let t=n.getAttribLocation(e,`a_pos`);n.enableVertexAttribArray(t),n.vertexAttribPointer(t,2,n.FLOAT,!1,0,0)}let p={simState:n.getUniformLocation(l,`u_state`),simTexel:n.getUniformLocation(l,`u_texel`),simMouse:n.getUniformLocation(l,`u_mouse`),simStrength:n.getUniformLocation(l,`u_strength`),simRadius:n.getUniformLocation(l,`u_radius`),drawState:n.getUniformLocation(u,`u_state`),drawTexel:n.getUniformLocation(u,`u_texel`),drawGain:n.getUniformLocation(u,`u_gain`),drawCrest:n.getUniformLocation(u,`u_crest`),drawTrough:n.getUniformLocation(u,`u_trough`)},m=[],h=0,g=0,_=0,v=0;function y(e,t){let r=n.createTexture();n.bindTexture(n.TEXTURE_2D,r),n.texImage2D(n.TEXTURE_2D,0,n.RG16F,e,t,0,n.RG,n.HALF_FLOAT,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);let i=n.createFramebuffer();return n.bindFramebuffer(n.FRAMEBUFFER,i),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,r,0),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),{tex:r,fbo:i}}function b(){let e=t.clientWidth,r=t.clientHeight;if(!e||!r)return!1;(e!==_||r!==v)&&(_=e,v=r,t.width=Math.round(e*1),t.height=Math.round(r*1));let i=Math.max(80,Math.round(300*r/e/16)*16);if(h!==300||i!==g||!m.length){for(let e of m)n.deleteTexture(e.tex),n.deleteFramebuffer(e.fbo);h=300,g=i,m=[y(300,i),y(300,i)]}return!0}let x=.5,S=.5,C=0,w=0,T=null;function E(){if(!b()){T=null;return}let[e,o]=m;n.bindVertexArray(d),n.useProgram(l),n.bindFramebuffer(n.FRAMEBUFFER,o.fbo),n.viewport(0,0,h,g),n.disable(n.BLEND),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,e.tex),n.uniform1i(p.simState,0),n.uniform2f(p.simTexel,1/h,1/g),n.uniform2f(p.simMouse,x,S),n.uniform1f(p.simStrength,C),n.uniform1f(p.simRadius,.035),n.drawArrays(n.TRIANGLE_STRIP,0,4),C=0,m=[o,e],n.useProgram(u),n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,t.width,t.height),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,o.tex),n.uniform1i(p.drawState,0),n.uniform2f(p.drawTexel,1/h,1/g),n.uniform1f(p.drawGain,r),n.uniform3f(p.drawCrest,i[0],i[1],i[2]),n.uniform3f(p.drawTrough,a[0],a[1],a[2]),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.drawArrays(n.TRIANGLE_STRIP,0,4),--w,T=w>0?requestAnimationFrame(E):null}let D=e=>{w=Math.max(w,e),T===null&&(T=requestAnimationFrame(E))},O=0,k=0,A=!1;window.addEventListener(`pointermove`,e=>{if(e.pointerType===`touch`)return;let n=t.getBoundingClientRect();if(e.clientX<n.left||e.clientX>n.right||e.clientY<n.top||e.clientY>n.bottom)return;let r=(e.clientX-n.left)/n.width,i=1-(e.clientY-n.top)/n.height;if(A){let e=Math.hypot(r-O,i-k);C=Math.min(o,o*.11+e*.9)}x=r,S=i,O=r,k=i,A=!0,D(260)},{passive:!0}),window.addEventListener(`resize`,()=>D(60))}window.matchMedia(`(prefers-reduced-motion: reduce)`).matches||document.querySelectorAll(`canvas[data-water]`).forEach(t);