var e={bg:`#012a86`,colors:[`#74a5ff`,`#0146c9`,`#392ffa`,`#003dae`],grain:.3,floor:.55},t={bg:`#f1f5ff`,colors:[`#ffffff`,`#e4ecff`,`#ece9ff`,`#dee8ff`],grain:.08,floor:.98},n=2,r=e=>{let t=e.replace(`#`,``);return[parseInt(t.slice(0,2),16)/255,parseInt(t.slice(2,4),16)/255,parseInt(t.slice(4,6),16)/255]};function i(t,i,a=e){let o=t.getContext(`webgl`);if(!o)return null;let s=(e,t)=>{let n=o.createShader(e);return o.shaderSource(n,t),o.compileShader(n),o.getShaderParameter(n,o.COMPILE_STATUS)?n:(console.warn(`velaris shader:`,o.getShaderInfoLog(n)),null)},c=s(o.VERTEX_SHADER,`
  attribute vec2 position;
  varying vec2 vUv;
  void main() {
    vUv = position * 0.5 + 0.5;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`),l=s(o.FRAGMENT_SHADER,`
  precision highp float;
  varying vec2 vUv;

  uniform vec2  u_resolution;
  uniform float u_time;
  uniform float u_grain;
  uniform vec3  u_colors[4];
  uniform vec3  u_bg;
  uniform float u_floor;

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

    /* The source ends its vignette at 1.2. A footer is far wider than it
       is tall, so p.x is scaled by the aspect ratio and the corners land
       past 1.5 — off the end of the ramp, fully darkened. Pushing the
       outer stop to 2.0 keeps the whole box on the curve. */
    float dist = length(p) * 1.5;
    float vignette = 1.0 - smoothstep(0.4, 2.0, dist);

    col = mix(col, u_colors[0], smoothstep(-0.2, 0.5, n1) * 0.85);
    col = mix(col, u_colors[1], smoothstep(-0.1, 0.6, n2) * 0.7);
    col = mix(col, u_colors[2], smoothstep(-0.3, 0.4, n3) * 0.6);
    col = mix(col, u_colors[3], smoothstep(0.0, 0.7, n1 * n2) * 0.5);

    float glow = smoothstep(0.8, 0.0, dist) * 0.3;
    col += u_colors[1] * glow;

    // Was a hard-coded 0.2 — an 80% crush at the edges. See u_floor.
    col = mix(col * u_floor, col, vignette);

    float grain = fract(sin(dot(uv, vec2(12.9898, 78.233))) * 43758.5453 + u_time);
    col += (grain - 0.5) * u_grain * 0.1;

    gl_FragColor = vec4(col, 1.0);
  }
`);if(!c||!l)return null;let u=o.createProgram();if(o.attachShader(u,c),o.attachShader(u,l),o.linkProgram(u),!o.getProgramParameter(u,o.LINK_STATUS))return null;o.useProgram(u);let d=o.createBuffer();o.bindBuffer(o.ARRAY_BUFFER,d),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),o.STATIC_DRAW);let f=o.getAttribLocation(u,`position`);o.enableVertexAttribArray(f),o.vertexAttribPointer(f,2,o.FLOAT,!1,0,0);let p=o.getUniformLocation(u,`u_resolution`),m=o.getUniformLocation(u,`u_time`);o.uniform1f(o.getUniformLocation(u,`u_grain`),a.grain),o.uniform1f(o.getUniformLocation(u,`u_floor`),a.floor),o.uniform3f(o.getUniformLocation(u,`u_bg`),...r(a.bg)),o.uniform3fv(o.getUniformLocation(u,`u_colors`),new Float32Array(a.colors.flatMap(r)));let h=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,g=0,_=!1,v=()=>{let e=Math.round(i.clientWidth*1),n=Math.round(i.clientHeight*1);!e||!n||t.width===e&&t.height===n||(t.width=e,t.height=n,o.viewport(0,0,e,n))},y=e=>{o.uniform2f(p,t.width,t.height),o.uniform1f(m,e*.001*n),o.drawArrays(o.TRIANGLE_STRIP,0,4),_||(_=!0,t.setAttribute(`data-live`,``))},b=e=>{g=requestAnimationFrame(b),y(e)};return new ResizeObserver(()=>{v(),!g&&i.clientWidth&&y(performance.now())}).observe(i),v(),h&&y(0),{start(){if(!g){if(v(),h)return y(0);g=requestAnimationFrame(b)}},stop(){g&&=(cancelAnimationFrame(g),0)}}}export{i as n,t};