// Upper surface of revolution. x is radius (100 at the rim), z is height.
// Shape from the upper end of the official Glow edge view, checked on the
// ordinary pink Competition Standard. The inner wall is illustrative.
function mountK10Profile({stage, svg, read}, value) {
  const { Cam, clamp, disposer, fit, hull, mk, open, pointer, poly, proj,
    register, spring, stepS } = HL;

  const top = [[0,25.1],[38,25.1],[56,25.15],[61.6,25.15],[64.3,25.05],
    [67,24.65],[69.5,24.05],[72.1,23.15],[74.7,22.23],[77.4,21.15],
    [80,20.31],[82.6,19.66],[86.6,18.95],[89.2,18.69],[91.8,18.25],
    [94.4,17.85],[96.7,16.56],[98.4,14.94],[99.4,13.35],[100,10.75]];
  const roll = [[99.96,7.7],[99.55,5.1],[98.8,3],[97.6,1.35],
    [96.2,.48],[94.45,.12],[93.65,.22],[93.52,.72],[93.75,1.45]];
  const returnWall = [[94.8,2.55],[95.55,4.45],[95.85,7.4],[95.85,10.2],
    [95.7,12.4],[95.15,14.45],[94.1,15.55],[91.8,16.25]];
  const outer = [...top, ...roll];
  const inner = [...returnWall, ...top.filter(([r]) => r < 91.8)
    .reverse().map(([r,z]) => [r,z-1.65])];
  const angle = Math.PI / 13;
  const cos = Math.cos(angle), sin = Math.sin(angle);
  const halfProfile = [...outer, ...inner];

  const bag = disposer();
  // The cut is slightly diagonal so the visible cut surface reads apart
  // from the circular bands behind it. All section dimensions stay fixed.
  function world(x, y, z) {
    const width = x*cos-y*sin, depth = x*sin+y*cos;
    return [(depth+width)*Math.SQRT1_2,(depth-width)*Math.SQRT1_2,z];
  }
  const camera = Cam(45, .50, 1.68);
  fit(camera, [world(-100,0,0),world(100,0,0),world(0,-100,23),
    world(0,100,0)], 200, 164);
  const project = proj(camera);
  const point = (x,y,z) => project(...world(x,y,z));
  const ring = (r,z,from=-Math.PI,to=0,steps=88) => Array.from(
    {length:steps+1}, (_,i) => {
      const a = from+(to-from)*i/steps;
      return point(r*Math.cos(a),r*Math.sin(a),z);
    });
  const root = mk("g",{},svg);
  const line = (points,cls="lo nf") => mk("path",{d:open(points),class:cls},root);
  // Construction line of the removed front half; it carries no wall thickness.
  line(ring(98,1.1,0,Math.PI),"dash nf");
  const cloud = outer.flatMap(([r,z]) => ring(r,z));
  const border = hull(cloud);
  const findSide = (dir) => border.reduce((k,p,i) =>
    dir*p[0] > dir*border[k][0] ? i : k, 0);
  const left = findSide(-1), right = findSide(1);
  function walk(step) {
    const pts = [border[left]];
    for(let i=left;i!==right;) {
      i = (i+step+border.length)%border.length;
      pts.push(border[i]);
    }
    return pts;
  }
  const [upper,lower] = [walk(1),walk(-1)].sort((a,b) =>
    Math.min(...a.map(p=>p[1]))-Math.min(...b.map(p=>p[1])));
  // The convex hull's long chord is the opening under the disc. Keep its
  // other edges, including the short visible return behind the right rim.
  let chord=0;
  for(let i=1;i<lower.length-1;i++) {
    if(lower[i+1][0]-lower[i][0] > lower[chord+1][0]-lower[chord][0]) chord=i;
  }
  line([...lower.slice(0,chord+1).reverse(),...upper,...lower.slice(chord+1).reverse()],"sil nf");
  // Meridians meet the two circular boundaries of the shoulder.
  line(ring(61.6,25.15));
  line(ring(89.2,18.69));
  for(const a of [-2.78,-2.34,-1.90,-1.46,-1.02,-.58,-.25]) {
    const profile = top.filter(([r])=>r>=61.6 && r<=89.2);
    line(profile.map(([r,z])=>point(r*Math.cos(a),r*Math.sin(a),z)));
  }
  const face = [...halfProfile.map(([r,z])=>point(r,0,z)),
    ...halfProfile.slice().reverse().map(([r,z])=>point(-r,0,z))];
  mk("path",{d:poly(face),class:"sil"},root);
  for(const side of [-1,1]) {
    for(const height of [4.8,8.3,11.8]) {
      line([point(side*96.1,0,height),point(side*99.0,0,height+1.9)]);
    }
  }

  function interpolate(points, distance) {
    const i=clamp(Math.floor(distance),0,points.length-2);
    const t=clamp(distance-i,0,1);
    return points[i].map((x,j)=>x+(points[i+1][j]-x)*t);
  }
  // The bright inspection stroke runs on the stationary measured edge; the
  // slider only controls the length of stroke, never the product's curvature.
  const contour = [...outer.slice().reverse().map(([r,z])=>point(-r,0,z)),
    ...outer.slice(1).map(([r,z])=>point(r,0,z))];
  const lengths = [0];
  for(let i=1;i<contour.length;i++) {
    lengths[i]=lengths[i-1]+Math.hypot(contour[i][0]-contour[i-1][0],
      contour[i][1]-contour[i-1][1]);
  }
  const mark=mk("path",{class:"hi nf"},root);
  const rest=lengths[outer.length*2-7], travel=spring(rest,{eps:.04});
  let reach=value;
  function indexAt(distance) {
    const d=clamp(distance,0,lengths.at(-1));
    const j=lengths.findIndex(s=>s>=d);
    if(j<=0) return 0;
    return j-1+(d-lengths[j-1])/(lengths[j]-lengths[j-1]);
  }
  function draw() {
    const a=indexAt(travel.x-reach), b=indexAt(travel.x+reach);
    mark.setAttribute("d",open([interpolate(contour,a),
      ...contour.slice(Math.ceil(a),Math.ceil(b)),interpolate(contour,b)]));
  }
  function choose(p) {
    let best=Infinity, at=0;
    for(let i=1;i<contour.length;i++) {
      const [x,y]=contour[i-1], dx=contour[i][0]-x, dy=contour[i][1]-y;
      const t=clamp(((p[0]-x)*dx+(p[1]-y)*dy)/(dx*dx+dy*dy),0,1);
      const distance=Math.hypot(x+t*dx-p[0],y+t*dy-p[1]);
      if(distance<best) {
        best=distance;
        at=lengths[i-1]+(lengths[i]-lengths[i-1])*t;
      }
    }
    if(best>27) return reset();
    const half=Math.abs(indexAt(at)-(outer.length-1));
    read.textContent=half < 3.5 ? "윗면" : half < 14.5 ? "윗면 굴곡" : "림";
    travel.t=at; clock.wake();
  }
  function reset() { read.textContent="rest"; travel.t=rest; clock.wake(); }
  const clock=register(stage,dt=>{
    const active=stepS(travel,dt); draw(); return active;
  });
  bag.add(clock.unregister);
  bag.add(pointer(stage,{move:choose,down:choose,leave:reset}));
  bag.add(()=>svg.replaceChildren());
  read.textContent="rest"; draw();
  return { inspect: choose, set(v){reach=v;draw();}, destroy:bag.dispose };
}

window.mountBrandDiscProfile({
  name:"k10-profile",
  means:"K-10 Competition Standard 원반의 지름을 따라 자른 모습. 윤곽을 짚으면 림에서 윗면으로 이어지는 굴곡을 따라갑니다.",
  rules:[1,4,7,9],
  range:[8,17,34],
  tour:[[359,188],[328,172],[208,154],null],
  mount:mountK10Profile,
});
