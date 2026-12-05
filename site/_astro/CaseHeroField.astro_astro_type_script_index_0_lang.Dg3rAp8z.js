var e=e=>{let t=e.trim().replace(`#`,``),n=t.length===3?t.split(``).map(e=>e+e).join(``):t;return[parseInt(n.slice(0,2),16)/255,parseInt(n.slice(2,4),16)/255,parseInt(n.slice(4,6),16)/255]};document.querySelectorAll(`[data-cs-field]`).forEach(t=>{let n=t.closest(`.cs-hero`),r=t.closest(`[data-accent]`)??document.body;if(!n)return;let i=e=>t.setAttribute(`data-state`,e),a=t.getContext(`webgl`,{antialias:!1,alpha:!1});if(!a){i(`no-gl`);return}let o=(e,t)=>{let n=a.createShader(e);return a.shaderSource(n,t),a.compileShader(n),a.getShaderParameter(n,a.COMPILE_STATUS)?n:(console.warn(`[cs-field]`,a.getShaderInfoLog(n)),i(`shader-fail`),null)},s=o(a.VERTEX_SHADER,`
    attribute vec2 position;
    varying vec2 vUv;
    void main() {
      vUv = position * 0.5 + 0.5;
      gl_Position = vec4(position, 0.0, 1.0);
    }
  `),c=o(a.FRAGMENT_SHADER,`
    precision highp float;
    varying vec2 vUv;

    uniform vec2  u_resolution;
    uniform float u_time;
    uniform float u_grain;
    uniform vec3  u_colors[4];
    uniform vec3  u_bg;
    uniform float u_floor;
    uniform float u_amp;

    vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }

    float snoise(vec2 v){
      const vec4 C = vec4(0.211324865405187, 0.366025403784439,
               -0.577350269189626, 0.024390243902439);
      vec2 i  = floor(v + dot(v, C.yy) );
      vec2 x0 = v -   i + dot(i, C.xx);
      vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
      vec4 x12 = x0.xyxy + C.xxzz;
      x12.xy -= i1;
      i = mod(i, 289.0);
      vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
      + i.x + vec3(0.0, i1.x, 1.0 ));
      vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy),
        dot(x12.zw,x12.zw)), 0.0);
      m = m*m ;
      m = m*m ;
      vec3 x = 2.0 * fract(p * C.www) - 1.0;
      vec3 h = abs(x) - 0.5;
      vec3 ox = floor(x + 0.5);
      vec3 a0 = x - ox;
      m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
      vec3 g;
      g.x  = a0.x  * x0.x  + h.x  * x0.y;
      g.yz = a0.yz * x12.xz + h.yz * x12.yw;
      return 130.0 * dot(m, g);
    }

    void main() {
      vec2 uv = vUv;
      float ratio = u_resolution.x / u_resolution.y;
      vec2 p = uv - 0.5;
      p.x *= ratio;

      float t = u_time * 0.1;

      float n1 = snoise(p * 0.4 + vec2(t * 0.2, -t * 0.3));
      float n2 = snoise(p * 0.55 + vec2(-t * 0.15, t * 0.25) + n1 * 0.25);
      float n3 = snoise(p * 0.75 + vec2(t * 0.1, -t * 0.2) + n2 * 0.2);

      vec3 col = u_bg;

      float dist = length(p) * 1.5;
      float vignette = 1.0 - smoothstep(0.4, 2.0, dist);

      col = mix(col, u_colors[0], smoothstep(-0.2, 0.5, n1) * 0.85 * u_amp);
      col = mix(col, u_colors[1], smoothstep(-0.1, 0.6, n2) * 0.7 * u_amp);
      col = mix(col, u_colors[2], smoothstep(-0.3, 0.4, n3) * 0.6 * u_amp);
      col = mix(col, u_colors[3], smoothstep(0.0, 0.7, n1 * n2) * 0.5);

      float glow = smoothstep(0.8, 0.0, dist) * 0.3 * u_amp;
      col += u_colors[1] * glow;

      col = mix(col * u_floor, col, vignette);

      float grain = fract(sin(dot(uv, vec2(12.9898, 78.233))) * 43758.5453 + u_time);
      col += (grain - 0.5) * u_grain * 0.1;

      gl_FragColor = vec4(col, 1.0);
    }
  `);if(!s||!c)return;let l=a.createProgram();if(a.attachShader(l,s),a.attachShader(l,c),a.linkProgram(l),!a.getProgramParameter(l,a.LINK_STATUS)){console.warn(`[cs-field]`,a.getProgramInfoLog(l)),i(`link-fail`);return}a.useProgram(l);let u=a.createBuffer();a.bindBuffer(a.ARRAY_BUFFER,u),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),a.STATIC_DRAW);let d=a.getAttribLocation(l,`position`);a.enableVertexAttribArray(d),a.vertexAttribPointer(d,2,a.FLOAT,!1,0,0);let f=a.getUniformLocation(l,`u_resolution`),p=a.getUniformLocation(l,`u_time`),m=getComputedStyle(r),h=(e,t)=>m.getPropertyValue(e).trim()||t,g=h(`--cs-g2`,`#070709`),_=[h(`--a-hi`,`#ffd979`),h(`--a-500`,`#f6b41c`),h(`--a-deep`,`#b8820a`),h(`--cs-g3`,`#0e0b07`)],v=(r.getAttribute(`data-accent`)||`gold`)===`gold`?.5:.68;a.uniform1f(a.getUniformLocation(l,`u_grain`),.3),a.uniform1f(a.getUniformLocation(l,`u_floor`),.45),a.uniform1f(a.getUniformLocation(l,`u_amp`),v),a.uniform3f(a.getUniformLocation(l,`u_bg`),...e(g)),a.uniform3fv(a.getUniformLocation(l,`u_colors`),new Float32Array(_.flatMap(e)));let y=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,b=0,x=!1,S=!0,C=()=>{let e=Math.min(window.devicePixelRatio||1,1.25)*.8,n=Math.round(t.clientWidth*e),r=Math.round(t.clientHeight*e);!n||!r||t.width===n&&t.height===r||(t.width=n,t.height=r,a.viewport(0,0,n,r))},w=e=>{a.uniform2f(f,t.width,t.height),a.uniform1f(p,e*.001*2),a.drawArrays(a.TRIANGLE_STRIP,0,4),x||(x=!0,t.classList.add(`is-on`),i(`on`))},T=e=>{b=requestAnimationFrame(T),w(e)},E=()=>{!b&&!y&&(b=requestAnimationFrame(T))},D=()=>{b&&=(cancelAnimationFrame(b),0)};new ResizeObserver(()=>{C(),b||w(performance.now())}).observe(t),C(),w(performance.now()),E(),new IntersectionObserver(e=>{for(let t of e)S=t.isIntersecting,S?E():D()},{rootMargin:`100px`}).observe(n),document.addEventListener(`visibilitychange`,()=>{document.hidden?D():S&&E()})});