import * as T from "three";
import { specimen } from "./specimens";

function dust() {
  const geometry = new T.BufferGeometry();
  const positions = [];
  for (let i = 0; i < 2400; i++) {
    const a = i * 2.39996;
    const r = 4.36 * Math.sqrt((i + 0.5) / 2400);
    positions.push(r * Math.cos(a), r * Math.sin(a), 2.6 * Math.sin(76 * i));
  }
  geometry.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
  const material = new T.ShaderMaterial({
    uniforms: {
      clock: { value: 0 },
      color: { value: new T.Color() },
      energy: { value: 0 },
      scale: { value: 1 },
      flight: { value: 0 },
    },
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: `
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
    }`,
    fragmentShader: `
      varying float alpha;
      uniform vec3 color;
      void main(){
       float d=length(gl_PointCoord-.5);
       gl_FragColor=vec4(color,alpha*exp(-d*d*16.));
      }`,
  });
  return new T.Points(geometry, material);
}

export function createArt(host: HTMLElement, reduced: boolean) {
  const renderer = new T.WebGLRenderer({ alpha: true, antialias: true });
  const canvas = renderer.domElement;
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-4.72, 4.72, 4.72, -4.72, 0.1, 30);
  camera.position.z = 10;
  const stars = dust();
  let index = 0,
    model = specimen(0);
  scene.add(model.group, stars);
  let t = 0,
    frame = 0,
    last = 0,
    visible = false,
    paused = reduced;
  let aimX = 0,
    aimY = 0,
    x = 0,
    y = 0,
    turn = 0,
    velocity = 0,
    drag: number | null = null,
    energy = 0,
    scroll = 0;
  const { sin } = Math;
  function draw() {
    const group = model.group;
    const arc = sin(scroll * Math.PI);
    const rise = Math.sin(Math.min(1, scroll / 0.58) * Math.PI);
    model.animate(
      t + scroll * 4.2,
      Math.min(1, energy + rise * 0.74 + arc * 0.18),
    );
    group.rotation.set(
      [0.13, 0.31, 0.17][index] +
        y +
        0.11 * sin(t * 0.58) +
        0.68 * rise -
        0.32 * arc,
      [-0.24, 0.19, 0.1][index] +
        turn +
        x +
        0.18 * sin(t * 0.49) +
        rise * 1.18 -
        0.32 * arc,
      [-0.39, -0.14, 0.36][index] +
        0.085 * sin(t * 0.66) -
        scroll * 1.58 +
        arc * 0.98 +
        (index === 1 ? t * 0.098 : 0),
    );
    group.position.set(
      0.08 * sin(0.85 * t),
      0.125 * sin(t * 1.3) + rise * 0.48,
      0,
    );
    group.scale.setScalar([0.92, 1.03, 1.05][index] * (1 - 0.13 * rise));
    stars.material.uniforms.clock.value = t;
    stars.material.uniforms.flight.value = scroll;
    stars.material.uniforms.energy.value = energy;
    stars.rotation.z = 0.038 * t + 0.28 * scroll;
    renderer.render(scene, camera);
  }
  function tick(now: number) {
    if (paused || !visible) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    t += dt;
    x += (aimX - x) * (1 - Math.exp(-dt * 5));
    y += (aimY - y) * (1 - Math.exp(-dt * 5));
    if (drag === null) {
      turn += velocity * dt;
      velocity *= Math.exp(-5 * dt);
      energy *= Math.exp(-2.1 * dt);
    } else energy = Math.min(1, energy + dt * 3);
    draw();
    frame = requestAnimationFrame(tick);
  }
  function play() {
    cancelAnimationFrame(frame);
    if (!paused && visible) frame = requestAnimationFrame(tick);
  }
  function show(next: number) {
    const changing = index !== next;
    if (changing) {
      scene.remove(model.group);
      model.dispose();
      model = specimen(next);
      scene.add(model.group);
    }
    index = next;
    t = x = y = turn = velocity = energy = aimX = aimY = 0;
    stars.material.uniforms.color.value.set(
      [0xcfadff, 0x9affea, 0xffb37e][next],
    );
    draw();
    if (changing && !reduced)
      canvas.animate(
        [
          {
            opacity: 0.1,
            transform: "rotate(-16deg) scale(.64)",
            filter: "blur(12px)",
          },
          { opacity: 1, transform: "rotate(0) scale(1)", filter: "blur(0)" },
        ],
        { duration: 780, easing: "cubic-bezier(.16,.85,.25,1)" },
      );
  }
  function resize() {
    const w = host.clientWidth;
    renderer.setPixelRatio(
      Math.min(Math.max(1.35, devicePixelRatio), 2, 1600 / w),
    );
    renderer.setSize(w, w, false);
    stars.material.uniforms.scale.value = Math.max(0.86, canvas.width / 850);
    draw();
  }
  const sizing = new ResizeObserver(resize);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    play();
  });
  canvas.onpointerdown = (e) => {
    drag = e.clientX;
    velocity = 0;
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onlostpointercapture = () => {
    drag = null;
  };
  canvas.onpointerenter = () => {
    if (!paused) energy = 0.54;
  };
  function pointer(e: PointerEvent) {
    if (drag !== null) {
      const delta = (e.clientX - drag) * 0.009;
      turn += delta;
      velocity = paused ? 0 : Math.max(-3, Math.min(3, delta * 18));
      drag = e.clientX;
      if (paused) draw();
    } else if (!paused && e.pointerType === "mouse") {
      aimX = (e.clientX / innerWidth - 0.5) * 0.72;
      aimY = (e.clientY / innerHeight - 0.5) * 0.56;
    }
  }
  resize();
  show(0);
  host.append(canvas);
  sizing.observe(host);
  observer.observe(host);
  window.addEventListener("pointermove", pointer);
  return {
    show,
    seek(value: number) {
      scroll = value;
      if (paused) draw();
    },
    pause(state: boolean) {
      paused = state;
      play();
    },
    destroy() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      sizing.disconnect();
      window.removeEventListener("pointermove", pointer);
      model.dispose();
      stars.geometry.dispose();
      stars.material.dispose();
      renderer.dispose();
      canvas.remove();
    },
  };
}
