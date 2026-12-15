// Keychain geometry and dynamics from pitta-dsgn/workshop, revision 2c2cd28.

import * as THREE from 'three';

import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';

import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const sberLogoPaths = [{"x":0,"y":0,"d":"M 200.0300750732422 99.9986572265625 C 200.0324298464693 93.98955202102661 199.4969848394394 87.99231147766113 198.4300994873047 82.07867431640625 L 176.9000701904297 97.93865966796875 C 176.9000701904297 98.62865966558456 176.9000701904297 99.30865722894669 176.9000701904297 99.9986572265625 C 176.917867699638 117.2028694152832 171.17349433898926 133.9174633026123 160.58335876464844 147.47601318359375 C 149.99322319030762 161.0345630645752 135.16747665405273 170.65595722198486 118.47112274169922 174.8052978515625 C 101.7747688293457 178.95463848114014 84.16972064971924 177.3928952217102 68.46453094482422 170.36920166015625 C 52.7593412399292 163.3455080986023 39.85882377624512 151.26452255249023 31.820850372314453 136.053466796875 C 23.78287696838379 120.84241104125977 21.07055640220642 103.37760543823242 24.116626739501953 86.4451904296875 C 27.162697076797485 69.51277542114258 35.79166889190674 54.08824920654297 48.6269416809082 42.6322021484375 C 61.46221446990967 31.17615509033203 77.76434707641602 24.348613142967224 94.93273162841797 23.238737106323242 C 112.10111618041992 22.12886106967926 129.14662170410156 26.80058002471924 143.35008239746094 36.5086669921875 L 162.8000946044922 22.178678512573242 C 145.1509246826172 7.936209678649902 123.18465232849121 0.11598330282140523 100.50585174560547 0.0012799754040315747 C 77.82705116271973 -0.11342335201334208 55.78280067443848 7.4842071533203125 37.9904670715332 21.547422409057617 C 20.19813346862793 35.61063766479492 7.714577913284302 55.30411911010742 2.5882456302642822 77.396240234375 C -2.5380866527557373 99.48836135864258 -0.0026798248291015625 122.66690444946289 9.778430938720703 143.12835693359375 C 19.559541702270508 163.5898094177246 36.00537300109863 180.11879062652588 56.4172248840332 190.00299072265625 C 76.82907676696777 199.88719081878662 99.99447441101074 202.53948497772217 122.11217498779297 197.524658203125 C 144.2298755645752 192.50983142852783 163.98605346679688 180.12576866149902 178.1388397216797 162.40460205078125 C 192.2916259765625 144.68343544006348 200.00034827983472 122.67774772644043 200.0000457763672 99.9986572265625 L 200.0300750732422 99.9986572265625 Z"},{"x":61.96875,"y":38.8486328125,"d":"M 117.19000244140625 0 C 121.94805479049683 6.138443946838379 125.9751718044281 12.81000804901123 129.19000244140625 19.879974365234375 L 38.07000732421875 87.03997802734375 L 0 63.16998291015625 L 0 34.4599609375 L 38.07000732421875 58.33001708984375 L 117.19000244140625 0 Z"}];

const aprilLogoPaths = [{"x":2.5213797887166343,"y":0,"d":"M 97.5173 0 C 43.66 0 0 44.775 0 100 C 0 155.225 43.66 200 97.5173 200 C 151.3773 200 194.9572 155.225 194.9572 100 C 194.9572 44.775 151.3748 0 97.5173 0 Z M 168.9172 94.9375 L 115.4772 94.9375 C 115.2422 94.9458 115.0081 94.895 114.7972 94.7908 C 114.5864 94.6867 114.4039 94.5317 114.2672 94.34 C 114.1164 94.1492 114.0214 93.92 113.9939 93.6783 C 113.9664 93.4367 114.0081 93.1925 114.1123 92.9725 L 133.4422 38.94 C 133.5039 38.6274 133.6764 38.3474 133.9272 38.1513 C 134.1781 37.9553 134.4914 37.8562 134.8097 37.8725 L 135.7197 37.8725 C 145.3097 44.1474 153.3031 52.5725 159.0656 62.4792 C 164.8272 72.3858 168.2039 83.4992 168.9172 94.9375 Z M 25.9 100 C 25.9 59.455 57.9447 26.5825 97.4872 26.5825 C 101.4747 26.5925 105.4547 26.94 109.3822 27.6225 L 61.0397 163.15 C 50.2589 156.5233 41.3657 147.2325 35.2167 136.1725 C 29.0678 125.1117 25.8704 112.6542 25.9325 100 L 25.9 100 Z M 97.5173 173.4 C 93.6523 173.4 89.7922 173.08 85.9822 172.4425 L 103.3947 122.4325 C 103.4931 122.14 103.6756 121.8833 103.9189 121.6933 C 104.1614 121.5033 104.4548 121.3892 104.7623 121.365 L 166.0547 121.365 C 157.1597 151.485 129.7973 173.4 97.5173 173.4 Z"}];

const trophyLogo = {"w":49.64795684814453,"h":45.318153381347656,"d":"M 0 0 L 0 17.215248107910156 C 2.3541183471679688 14.556900024414062 6.634300231933594 12.757728576660156 11.528152465820312 12.757728576660156 L 16.846389770507812 12.757728576660156 L 16.846389770507812 32.770263671875 C 16.846389770507812 38.09452819824219 15.399772644042969 42.754798889160156 13.25335693359375 45.318153381347656 L 36.386573791503906 45.318153381347656 C 34.244651794433594 42.752197265625 32.80133819580078 38.09783935546875 32.80133819580078 32.780426025390625 L 32.80133819580078 12.757728576660156 L 38.11981964111328 12.757728576660156 C 43.01366424560547 12.757728576660156 47.293724060058594 14.556900024414062 49.64795684814453 17.215248107910156 L 49.64795684814453 0 L 0 0 Z"};

const kartLogo = [{"x":0,"y":35,"d":"M 0 80 L 26 80 L 55.5 18.5 L 137 18.5 L 147 0 L 39 0 L 0 80 Z","color":"#f6f6f6"},{"x":31,"y":0,"d":"M 0 18.5 L 116.5 18.5 C 128.658540725708 23.351473331451416 132.0443456172943 29.702757835388184 129.9990692138672 45.5 C 123.06280565261841 62.17356491088867 116.05305767059326 66.45304894447327 100.49906921386719 69 L 33.216827392578125 69 L 24.252483367919922 87.5 L 104.49906921386719 87.5 C 127.99906921386719 82.5 140.63561916351318 75.97719383239746 152.9990692138672 45.5 C 152.57610097527504 17.32499885559082 146.12171173095703 7.367070198059082 125.99906921386719 0.5 L 9 0 L 0 18.5 Z","color":"#f6f6f6"},{"x":42,"y":99,"d":"M 7.890410958904109 0 L 0 16 L 28.109589041095887 16 L 36 0 L 7.890410958904109 0 Z","color":"#b3f562"},{"x":80,"y":99,"d":"M 7.890410958904109 0 L 0 16 L 28.109589041095887 16 L 36 0 L 7.890410958904109 0 Z","color":"#b3f562"},{"x":118,"y":99,"d":"M 7.890410958904109 0 L 0 16 L 28.109589041095887 16 L 36 0 L 7.890410958904109 0 Z","color":"#b3f562"}];

const diskRadius = .43;

const diskPitch = .64;

const aprilPrintCenters = Array.from({length:5}, (_,i) => (2-i)*diskPitch);

function buildContour(isApril) {
  if (!isApril) {
    return Array.from({length:180}, (_,i)=>{
      const angle=i/180*Math.PI*2;
      const delta=Math.atan2(Math.sin(angle-.91),Math.cos(angle-.91));
      const radius=1.04+.23*Math.exp(-Math.pow(delta/.26,4));
      return [radius*Math.cos(angle),radius*Math.sin(angle)];
    });
  }
  // Take the outer envelope of the five overlapping discs and the mounting tab.
  const circles=aprilPrintCenters.map(y=>({y,r:diskRadius}));
  circles.push({y:1.73,r:.158});
  const min=aprilPrintCenters.at(-1)-diskRadius;
  const max=1.73+.158;
  const samples=Array.from({length:321},(_,i)=>min+(max-min)*i/320);
  const half=samples.map(y=>{
    const width=Math.max(...circles.map(circle=>Math.sqrt(Math.max(0,circle.r**2-(y-circle.y)**2))));
    return [width,y];
  });
  return [...half,...half.slice(1,-1).reverse().map(([x,y])=>[-x,y])];
}



function createTrophy(THREE, SVGLoader, silver) {
  const trophy = new THREE.Group();
  const body = new THREE.Group();
  trophy.add(body);
  const v3 = (x,y,z)=>new THREE.Vector3(x,y,z);

  // Height, half width, and half depth. A single continuous surface runs from
  // the top of the cup through the rounded shoulders to the collar and foot.
  const profile=[
    [-1.422,0,0],[-1.4201,.26,.26],[-1.417,.403,.403],[-1.401,.450,.450],
    [-1.374,.470,.470],[-1.340,.476,.476],[-1.269,.475,.475],[-1.237,.464,.464],
    [-1.207,.428,.428],[-1.184,.394,.394],[-1.153,.368,.368],[-1.102,.317,.317],
    [-1.038,.248,.248],[-.961,.193,.193],[-.866,.163,.163],[-.773,.151,.151],
    [-.700,.158,.158],[-.656,.173,.173],[-.627,.193,.192],[-.599,.200,.197],
    [-.571,.187,.184],[-.546,.167,.165],[-.519,.176,.178],[-.478,.209,.211],
    [-.412,.275,.267],[-.322,.372,.348],[-.198,.489,.432],[-.051,.601,.505],
    [.119,.701,.568],[.300,.766,.622],[.496,.803,.657],[.688,.819,.666],
    [.879,.818,.649],[1.028,.800,.615],[1.127,.773,.577],[1.170,.744,.540],
    [1.196,.694,.495],[1.211,.610,.429],[1.222,.467,.329],[1.229,.272,.192],[1.232,0,0],
  ];
  function interpolatedRadius(y, axis) {
    const nextIndex=profile.findIndex(row=>row[0]>=y);
    const index=nextIndex<0?profile.length-2:Math.max(0,nextIndex-1);
    const a=profile[index], b=profile[index+1];
    const previous=profile[index-1],next=profile[index+2];
    const h=b[0]-a[0],t=THREE.MathUtils.clamp((y-a[0])/h,0,1);
    const secant=(b[axis]-a[axis])/h;
    const derivative=(u,v)=>u*v<=0?0:2*u*v/(u+v);
    const slopeA=previous?derivative((a[axis]-previous[axis])/(a[0]-previous[0]),secant):secant;
    const slopeB=next?derivative(secant,(next[axis]-b[axis])/(next[0]-b[0])):secant;
    const t2=t*t,t3=t2*t;
    return (2*t3-3*t2+1)*a[axis]+(t3-2*t2+t)*h*slopeA+(-2*t3+3*t2)*b[axis]+(t3-t2)*h*slopeB;
  }

  const svg='<svg xmlns="http://www.w3.org/2000/svg"><path d="'+trophyLogo.d+'" /></svg>';
  const svgPath=new SVGLoader().parse(svg).paths[0];
  const letter=SVGLoader.createShapes(svgPath)[0].getPoints(18).map(p=>{
    const scale=.62/trophyLogo.w;
    return [(p.x-trophyLogo.w/2)*scale,.53+(trophyLogo.h/2-p.y)*scale];
  });
  const minMarkY=Math.min(...letter.map(p=>p[1]))-.028;
  const maxMarkY=Math.max(...letter.map(p=>p[1]))+.028;
  function engravingDepth(x,y) {
    if(Math.abs(x)>.334||y<minMarkY||y>maxMarkY)return 0;
    let inside=false,best=Infinity;
    for(let i=0,j=letter.length-1;i<letter.length;j=i++){
      const [ax,ay]=letter[j],[bx,by]=letter[i];
      const dx=bx-ax,dy=by-ay,magnitude=dx*dx+dy*dy;
      if(magnitude<1e-14)continue;
      if((ay>y)!==(by>y)&&x<(bx-ax)*(y-ay)/(by-ay)+ax)inside=!inside;
      const t=THREE.MathUtils.clamp(((x-ax)*dx+(y-ay)*dy)/magnitude,0,1);
      best=Math.min(best,(x-ax-t*dx)**2+(y-ay-t*dy)**2);
    }
    const distance=Math.sqrt(best)*(inside?1:-1);
    return .078*THREE.MathUtils.smoothstep(distance,-.003,.022);
  }

  const positions=[],indices=[];
  const samples=(lo,hi,count)=>Array.from({length:count+1},(_,i)=>lo+(hi-lo)*i/count);
  const heights=[...new Set([...profile.map(row=>row[0]),
    ...samples(profile[0][0],minMarkY,74),...samples(minMarkY,maxMarkY,94),
    ...samples(maxMarkY,profile.at(-1)[0],26)])].sort((a,b)=>a-b);
  const azimuths=[...samples(-Math.PI,-.52,28).slice(0,-1),
    ...samples(-.52,.52,94).slice(0,-1),...samples(.52,Math.PI,28)];
  const columns=azimuths.length;
  for(let i=0;i<heights.length;i++){
    const y=heights[i];
    const width=interpolatedRadius(y,1),depth=interpolatedRadius(y,2);
    for(let j=0;j<columns;j++){
      const a=azimuths[j],sin=Math.sin(a),cos=Math.cos(a);
      const x=width*sin,z=depth*cos;
      const cut=cos>0?engravingDepth(x,y):0;
      positions.push(x-cut*sin*.48,y,z-cut*cos);
      if(i>0&&j>0){
        const bottomLeft=(i-1)*columns+j-1,bottomRight=bottomLeft+1;
        const topLeft=i*columns+j-1,topRight=topLeft+1;
        indices.push(bottomLeft,bottomRight,topLeft,bottomRight,topRight,topLeft);
      }
    }
  }
  const shell=new THREE.BufferGeometry();
  shell.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  shell.setIndex(indices);shell.computeVertexNormals();
  const normals=shell.attributes.normal;
  const average=new THREE.Vector3(),last=new THREE.Vector3();
  for(let i=0;i<heights.length;i++){
    const first=i*columns,end=first+columns-1;
    average.fromBufferAttribute(normals,first).add(last.fromBufferAttribute(normals,end)).normalize();
    normals.setXYZ(first,average.x,average.y,average.z);
    normals.setXYZ(end,average.x,average.y,average.z);
  }
  body.add(Object.assign(new THREE.Mesh(shell,silver),{name:'Continuous rounded cup, engraved letter, stem and foot'}));

  for(const sign of [-1,1]){
    const handleCenterline = new THREE.CatmullRomCurve3([
      v3(sign*.590,.982,-.013),v3(sign*.842,1.064,-.012),
      v3(sign*1.065,1.045,-.004),v3(sign*1.176,.854,.012),
      v3(sign*1.151,.590,.021),v3(sign*1.011,.347,.025),
      v3(sign*.784,.166,.024),v3(sign*.487,.063,.014),
    ],false,'centripetal');
    const handle=new THREE.Mesh(new THREE.TubeGeometry(handleCenterline,60,.089,16,false),silver);
    handle.name='Rounded handle with embedded mounts';
    body.add(handle);
  }

  function ring(radius,tube,name){
    const mesh=new THREE.Mesh(new THREE.TorusGeometry(radius,tube,14,54),silver);
    mesh.name=name;
    return mesh;
  }
  const eye=ring(.131,.043,'Trophy eyelet');
  eye.position.set(0,1.294,-.045);eye.rotation.y=.35;body.add(eye);
  const jump=ring(.165,.033,'Jump ring');
  jump.position.set(0,1.46,-.045);jump.rotation.set(.16,.93,.12);body.add(jump);
  const keyring=ring(.374,.049,'Split keyring');
  const split=ring(.368,.035,'Second turn of split ring');
  split.position.z=-.052;keyring.add(split);
  keyring.rotation.set(.25,-.25,-.10);
  return { trophy, body, keyring };
}

function createStar(THREE, acrylic, metal) {
  const shapeGroup = new THREE.Group();
  const body = new THREE.Group();
  shapeGroup.add(body);

  const outlineCorners = Array.from({length:10},(_,i)=>{
    const angle=Math.PI/2 + i*Math.PI/5;
    const radius=i%2 ? .77 : 1.29;
    return new THREE.Vector2(Math.cos(angle)*radius,Math.sin(angle)*radius);
  });
  const outline=new THREE.Path();
  for(let i=0;i<outlineCorners.length;i++){
    const current=outlineCorners[i];
    const previous=outlineCorners[(i+9)%10];
    const next=outlineCorners[(i+1)%10];
    const rounding=i%2?.28:.34;
    const entry=current.clone().lerp(previous,rounding);
    const exit=current.clone().lerp(next,rounding);
    if(i===0)outline.moveTo(entry.x,entry.y);else outline.lineTo(entry.x,entry.y);
    outline.quadraticCurveTo(current.x,current.y,exit.x,exit.y);
  }
  outline.closePath();

  const contour=outline.getSpacedPoints(140).slice(0,-1);
  const position=[],indices=[],layers=58;
  for(let row=0;row<=layers;row++){
    const angle=Math.PI*row/layers;
    const width=Math.sin(angle)**.86;
    const depth=.415*Math.cos(angle);
    for(let i=0;i<contour.length;i++){
      const p=contour[i];
      position.push(p.x*width,p.y*width,depth*(1-.09*width*p.length()));
      if(row<layers){
        const current=row*contour.length+i;
        const adjacent=row*contour.length+(i+1)%contour.length;
        const lower=current+contour.length;
        const lowerAdjacent=adjacent+contour.length;
        indices.push(current,lower,adjacent,adjacent,lower,lowerAdjacent);
      }
    }
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(position,3));
  geometry.setIndex(indices);geometry.computeVertexNormals();
  // Give the two shared tips of the thickness profile consistent pole normals.
  for(let i=0;i<contour.length;i++){
    geometry.attributes.normal.setXYZ(i,0,0,1);
    geometry.attributes.normal.setXYZ(layers*contour.length+i,0,0,-1);
  }

  const pinMaterial=metal.clone();
  pinMaterial.color.set('#b2aead');
  pinMaterial.roughness=.35;
  pinMaterial.userData.embeddedPin=true;
  const pinTip=new THREE.Vector3(.012,.769,.027);
  const pinCurve=new THREE.CatmullRomCurve3([
    new THREE.Vector3(0,1.166,-.012),
    new THREE.Vector3(.021,1.068,-.007),
    new THREE.Vector3(.054,.905,.014),
    new THREE.Vector3(.051,.801,.025),
    pinTip,
  ]);
  const fastener=new THREE.Mesh(new THREE.TubeGeometry(pinCurve,36,.036,16,false),pinMaterial);
  fastener.name='Slanted pin with a rounded hooked tip';
  const roundedTip=new THREE.Mesh(new THREE.SphereGeometry(.036,20,12),pinMaterial);
  roundedTip.position.copy(pinTip);
  roundedTip.name='Rounded end of the embedded pin';
  body.add(fastener,roundedTip);

  function loop(radius,tube,name,y,rotationY){
    const part=new THREE.Mesh(new THREE.TorusGeometry(radius,tube,14,52),metal);
    part.name=name;part.position.y=y;part.rotation.y=rotationY;
    return part;
  }
  const eye=loop(.071,.021,'Eye of the embedded pin',1.198,.25);
  const link=loop(.098,.023,'Small oval attachment link',1.32,1.02);
  link.scale.y=1.27;
  const upperLink=loop(.105,.026,'Small link to the keyring',1.47,.17);
  upperLink.scale.y=1.18;
  body.add(eye,link,upperLink);
  // Draw the shell after the fastener so the reserve renderer can blend the
  // metal seen underneath into the translucent turquoise.
  body.add(Object.assign(new THREE.Mesh(geometry,acrylic),{name:'Rounded translucent turquoise star'}));

  const keyring=loop(.374,.049,'Split keyring',0,-.25);
  const split=loop(.368,.035,'Second turn of split ring',0,0);
  split.position.z=-.052;keyring.add(split);keyring.rotation.x=.25;
  return {trophy:shapeGroup,body,keyring};
}

function createCranePixels() {
  const width=48,height=32,ink=new Uint8Array(width*height);
  const mark=(x,y)=>{if(x>=0&&x<width&&y>=0&&y<height)ink[y*width+x]=1;};
  function stroke(x0,y0,x1,y1,thickness=1) {
    const dx=Math.abs(x1-x0),sx=x0<x1?1:-1,dy=-Math.abs(y1-y0),sy=y0<y1?1:-1;
    let err=dx+dy;
    for(;;){
      for(let oy=0;oy<thickness;oy++)for(let ox=0;ox<thickness;ox++)mark(x0+ox,y0+oy);
      if(x0===x1&&y0===y1)break;
      const twice=2*err;
      if(twice>=dy){err+=dy;x0+=sx;}
      if(twice<=dx){err+=dx;y0+=sy;}
    }
  }
  function polyline(points,thickness=1){
    for(let i=1;i<points.length;i++)stroke(...points[i-1],...points[i],thickness);
  }
  // Slewing base, stepped turret and a two-line lattice boom.
  stroke(7,27,27,27,2);
  polyline([[7,27],[7,25],[11,22],[19,22],[23,25],[23,27]],2);
  stroke(11,25,20,25,2);
  lineRect(12,21,18,23);
  stroke(12,15,12,22,2);
  stroke(17,15,17,22,2);
  polyline([[17,10],[35,4]],1);
  polyline([[18,14],[36,7]],2);
  stroke(22,9,24,11);
  stroke(27,7,29,9);
  stroke(32,5,34,7);
  polyline([[12,9],[16,9],[19,11],[19,14],[16,16],[12,16],[10,14],[10,11],[12,9]]);
  lineRect(13,12,15,13);
  polyline([[35,4],[38,3],[40,4],[40,6],[38,7],[36,7],[35,4]]);
  stroke(38,7,38,16,1);
  stroke(36,16,40,16);
  polyline([[38,18],[38,20],[40,21],[40,23],[38,24],[36,23],[36,21]]);
  function lineRect(x0,y0,x1,y1){for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)mark(x,y);}
  return {width,height,ink};
}

function createHMI(THREE,plastic,metal) {
  const device=new THREE.Group(),body=new THREE.Group();
  device.add(body);
  const v3=(x,y,z)=>new THREE.Vector3(x,y,z);
  const cream=new THREE.MeshPhysicalMaterial({
    color:'#f0e2bd',roughness:.43,clearcoat:.10,clearcoatRoughness:.44
  });
  const gasket=new THREE.MeshStandardMaterial({color:'#34423a',roughness:.70});
  cream.userData.hmiPart='button';
  plastic.userData.hmiPart='plastic';
  gasket.userData.hmiPart='gasket';

  function contour(w,h,r,cx=0,cy=0) {
    const points=[];
    for(const [x,y,a] of [[w/2-r,h/2-r,0],[-w/2+r,h/2-r,90],[-w/2+r,-h/2+r,180],[w/2-r,-h/2+r,270]]) {
      for(let i=0;i<16;i++){
        const angle=(a+90*i/15)*Math.PI/180;
        points.push(new THREE.Vector2(cx+x+r*Math.cos(angle),cy+y+r*Math.sin(angle)));
      }
    }
    return points;
  }
  function mesh(geometry,material,name) {
    const part=new THREE.Mesh(geometry,material);
    part.name=name;body.add(part);return part;
  }
  function band(rings,material,name,reverse=false){
    const vertices=[],faces=[],n=rings[0].points.length;
    for(const {points,z} of rings)for(const p of points)vertices.push(p.x,p.y,z);
    for(let i=0;i<rings.length-1;i++)for(let j=0;j<n;j++){
      const a=i*n+j,b=i*n+(j+1)%n,c=(i+1)*n+j,d=(i+1)*n+(j+1)%n;
      if(reverse)faces.push(a,c,b,b,c,d);else faces.push(a,b,c,b,d,c);
    }
    const geometry=new THREE.BufferGeometry();
    geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
    geometry.setIndex(faces);geometry.computeVertexNormals();
    return mesh(geometry,material,name);
  }
  function cap(points,z,material,name,holes=[],back=false){
    const shape=new THREE.Shape(points);
    for(const hole of holes)shape.holes.push(new THREE.Path(hole));
    const geometry=new THREE.ShapeGeometry(shape);
    if(back)geometry.rotateY(Math.PI);
    geometry.translate(0,0,z);
    return mesh(geometry,material,name);
  }
  const screenY=.214;
  const caseWidth=2.62,caseHeight=2.04,caseCorner=.413;
  const faceInset=.157,frontZ=.297,rearZ=-.301;
  const frontSideZ=.055,rearSideZ=-.046;
  const outerProfile=[];
  // Two quarter-round shoulders meet the sidewall and face with aligned tangents.
  const profileSteps=18;
  for(let i=profileSteps;i>=0;i--){
    const angle=Math.PI*i/(2*profileSteps);
    const inset=faceInset*(1-Math.cos(angle));
    outerProfile.push({
      points:contour(caseWidth-2*inset,caseHeight-2*inset,caseCorner-inset),
      z:rearSideZ+(rearZ-rearSideZ)*Math.sin(angle)
    });
  }
  for(let i=0;i<=profileSteps;i++){
    const angle=Math.PI*i/(2*profileSteps);
    const inset=faceInset*(1-Math.cos(angle));
    outerProfile.push({
      points:contour(caseWidth-2*inset,caseHeight-2*inset,caseCorner-inset),
      z:frontSideZ+(frontZ-frontSideZ)*Math.sin(angle)
    });
  }
  const front=outerProfile.at(-1).points,rear=outerProfile[0].points;
  const recess=contour(1.84,1.19,.166,0,screenY);
  const shoulders=band(outerProfile,plastic,'Smooth front and rear case radii');
  const normals=shoulders.geometry.attributes.normal;
  const frontOffset=(outerProfile.length-1)*front.length;
  for(let i=0;i<front.length;i++){
    normals.setXYZ(i,0,0,-1);
    normals.setXYZ(frontOffset+i,0,0,1);
  }
  normals.needsUpdate=true;
  cap(rear,rearZ,plastic,'Closed back of the case',[],true);
  cap(front,frontZ,plastic,'Face of the case',[recess]);
  band([
    {points:recess,z:.297},
    {points:contour(1.803,1.153,.146,0,screenY),z:.291},
    {points:contour(1.755,1.105,.121,0,screenY),z:.262},
    {points:contour(1.727,1.077,.107,0,screenY),z:.226},
  ],plastic,'Rounded inner edge of the display recess',false);
  const screenMatte=contour(1.731,1.080,.109,0,screenY);
  cap(screenMatte,.223,gasket,'Dark LCD gasket');
  const screenWidth=1.696,screenHeight=1.043;
  const lcdPoints=contour(screenWidth,screenHeight,.097,0,screenY);
  const pixels=createCranePixels();
  const textureCanvas=document.createElement('canvas');
  textureCanvas.width=pixels.width;textureCanvas.height=pixels.height;
  const ctx=textureCanvas.getContext('2d');
  ctx.fillStyle='#b9bf9f';ctx.fillRect(0,0,pixels.width,pixels.height);
  ctx.fillStyle='#30372a';
  pixels.ink.forEach((value,i)=>{if(value)ctx.fillRect(i%pixels.width,Math.floor(i/pixels.width),1,1);});
  const texture=new THREE.CanvasTexture(textureCanvas);
  texture.colorSpace=THREE.SRGBColorSpace;
  texture.magFilter=THREE.NearestFilter;texture.minFilter=THREE.NearestFilter;
  texture.generateMipmaps=false;
  const displayMat=new THREE.MeshPhysicalMaterial({
    map:texture,roughness:.69,clearcoat:.13,clearcoatRoughness:.62,
    emissive:'#8b9873',emissiveIntensity:.09
  });
  displayMat.userData.hmiPart='screen';
  displayMat.userData.pixelScreen={...pixels,screenY,screenWidth,screenHeight};
  const display=cap(lcdPoints,.233,displayMat,'Recessed monochrome LCD and pixel crane');
  const vertices=display.geometry.attributes.position,uv=display.geometry.attributes.uv;
  for(let i=0;i<vertices.count;i++){
    uv.setXY(i,vertices.getX(i)/screenWidth+.5,(vertices.getY(i)-screenY)/screenHeight+.5);
  }
  uv.needsUpdate=true;

  for(const x of [-.831,-.277,.277,.831]){
    const y=-.658;
    const rings=[
      {points:contour(.406,.225,.084,x,y),z:.282},
      {points:contour(.416,.234,.089,x,y),z:.305},
      {points:contour(.407,.228,.088,x,y),z:.350},
      {points:contour(.369,.195,.079,x,y),z:.378},
      {points:contour(.318,.157,.068,x,y),z:.386},
    ];
    band(rings,cream,'Rounded cream button');
    cap(rings.at(-1).points,.386,cream,'Top of cream button');
  }

  function link(radius,thickness,name,position,rotation) {
    const tube=new THREE.Mesh(new THREE.TorusGeometry(radius,thickness,14,54),metal);
    tube.name=name;tube.position.set(...position);tube.rotation.set(...rotation);
    return tube;
  }
  const eye=link(.119,.038,'Side mounting eye',[-1.274,.691,-.026],[.15,.42,.26]);
  const jump=link(.144,.036,'Oval side chain link',[-1.430,.831,-.027],[.09,1.07,-.32]);
  jump.scale.y=1.15;
  const upper=link(.124,.033,'Upper attachment link',[-1.521,.982,-.025],[.15,.18,-.34]);
  body.add(eye,jump,upper);
  const keyring=link(.374,.049,'Split keyring',[0,0,0],[.25,-.25,-.10]);
  const split=link(.368,.035,'Second turn of split ring',[0,0,-.052],[0,0,0]);
  keyring.add(split);
  return {trophy:device,body,keyring};
}

function createKart(THREE, RoundedBoxGeometry, graphite, steel) {
  const root=new THREE.Group(),body=new THREE.Group();root.add(body);
  const v=(x,y,z)=>new THREE.Vector3(x,y,z);
  const finish=(hex,kind,roughness,metalness=0,clearcoat=.10)=>{
    const material=new THREE.MeshPhysicalMaterial({
      color:hex,metalness,roughness,clearcoat,clearcoatRoughness:.35,side:THREE.DoubleSide,
    });
    material.userData.kartPart=kind;
    return material;
  };
  graphite.userData.kartPart='graphite';
  const rubber=finish('#292a2b','solid',.79,0,.02);
  const upholstery=finish('#303235','solid',.55,0,.07);
  const dark=finish('#242628','solid',.48);
  const hubMetal=finish('#b4b1a9','metal',.34,.9,.13);
  const insetMetal=finish('#6d6c68','metal',.39,.8,.08);
  const engine=finish('#595b5a','solid',.55,.18,.05);

  function mesh(geometry,material,name,x=0,y=0,z=0){
    const m=new THREE.Mesh(geometry,material);
    m.name=name;m.position.set(x,y,z);body.add(m);return m;
  }
  function block(w,h,d,r,material,name,x,y,z){
    return mesh(new RoundedBoxGeometry(w,h,d,4,r),material,name,x,y,z);
  }
  function pipe(points,radius,material,name,segments=40){
    const curve=new THREE.CatmullRomCurve3(points,false,'centripetal');
    return mesh(new THREE.TubeGeometry(curve,segments,radius,12,false),material,name);
  }
  function bar(a,b,r,material,name){
    const d=b.clone().sub(a);
    const m=mesh(new THREE.CylinderGeometry(r,r,d.length(),20),material,name);
    m.position.copy(a).lerp(b,.5);
    m.quaternion.setFromUnitVectors(v(0,1,0),d.normalize());
    return m;
  }
  function turned(points,material,name,position,radial=52){
    return mesh(new THREE.LatheGeometry(points.map(([r,x])=>new THREE.Vector2(r,x)),radial),material,name,...position);
  }

  block(1.43,.17,2.38,.075,dark,'Floorpan',0,-.309,.032);
  for(const sign of [-1,1]){
    pipe([v(sign*.60,-.245,1.24),v(sign*.63,-.245,.84),v(sign*.65,-.248,.14),
          v(sign*.67,-.23,-.52),v(sign*.67,-.224,-1.15)],.048,steel,'Side chassis rail');
    block(.39,.33,.79,.087,graphite,'Graphite side pod',sign*.82,-.20,-.041);
  }

  for(const [z,y,r,halfWidth] of [[.779,-.106,.446,.203],[-.862,-.081,.500,.216]]){
    bar(v(-1.04,y,z),v(1.04,y,z),.065,steel,'Steel axle');
    for(const sign of [-1,1]){
      const x=sign*.937;
      const profile=[
        [.228,-halfWidth+.036],[r*.71,-halfWidth+.018],[r*.86,-halfWidth+.017],
        [r*.94,-halfWidth+.046],[r*.988,-halfWidth+.101],[r,-halfWidth+.151],
        [r,halfWidth-.155],[r*.99,halfWidth-.092],[r*.955,halfWidth-.056],
        [r*.892,halfWidth-.021],[r*.78,halfWidth],[.221,halfWidth-.002],
        [.221,-halfWidth+.036]
      ];
      const tire=turned(profile,rubber,'Rounded black slick tire',[x,y,z]);
      tire.rotation.z=-sign*Math.PI/2;
      const hub=turned([
        [.076,halfWidth-.095],[.111,halfWidth-.112],[.156,halfWidth-.081],
        [.177,halfWidth-.054],[.191,halfWidth-.011],[.214,halfWidth+.008],
        [.228,halfWidth-.006],[.232,halfWidth-.040],[.215,halfWidth-.078],
        [.152,halfWidth-.115],[.076,halfWidth-.095]
      ],hubMetal,'Concave silver wheel rim',[x,y,z]);
      hub.rotation.z=-sign*Math.PI/2;
      const center=turned([[0,halfWidth-.055],[.080,halfWidth-.055],[.093,halfWidth-.072],[.093,halfWidth-.104],[0,halfWidth-.104]],
        insetMetal,'Inset wheel hub',[x,y,z],36);
      center.rotation.z=-sign*Math.PI/2;
      const innerPlate=mesh(new THREE.CylinderGeometry(.217,.217,.024,36),engine,
        'Inner wheel backing plate',x-sign*(halfWidth-.048),y,z);
      innerPlate.rotation.z=-sign*Math.PI/2;
    }
  }

  pipe([v(-.839,-.238,1.301),v(-.676,-.249,1.407),v(-.422,-.246,1.386),
        v(.422,-.246,1.386),v(.676,-.249,1.407),v(.839,-.238,1.301)],
        .073,steel,'Front bumper seated underneath the nose');
  // The triangular top face sits over vertical sides, with its point toward the nose.
  for(const sign of [-1,1]){
    const footprint=roundedPolygon([
      [.603,1.275],[.921,1.255],[.689,1.546],
    ].map(([x,z])=>new THREE.Vector2(sign*x,-z)));
    const tipGeometry=new THREE.ExtrudeGeometry(footprint,{
      depth:.218,bevelEnabled:true,bevelThickness:.023,bevelSize:.023,bevelSegments:6,curveSegments:10,
    });
    tipGeometry.rotateX(-Math.PI/2);
    mesh(tipGeometry,hubMetal,'Rounded triangular bumper tip',0,-.302,0);
  }
  pipe([v(-.66,-.213,-1.17),v(-.57,-.212,-1.376),v(.56,-.212,-1.376),
        v(.66,-.213,-1.17)],.056,steel,'Rear guard');

  function roundedPolygon(points){ 
    const path=new THREE.Shape();
    for(let i=0;i<points.length;i++){
      const point=points[i],previous=points[(i+points.length-1)%points.length],next=points[(i+1)%points.length];
      const approach=point.clone().lerp(previous,.075),leave=point.clone().lerp(next,.075);
      if(!i)path.moveTo(approach.x,approach.y);else path.lineTo(approach.x,approach.y);
      path.quadraticCurveTo(point.x,point.y,leave.x,leave.y);
    }
    path.closePath();return path;
  }
  const noseFront=1.477,noseRear=.226;
  const noseShape=roundedPolygon([
    [-.444,-noseFront],[.444,-noseFront],[.555,-.43],[.520,-noseRear],
    [-.520,-noseRear],[-.555,-.43],
  ].map(([x,y])=>new THREE.Vector2(x,y)));
  const panel=new THREE.ExtrudeGeometry(noseShape,{
    depth:.124,bevelEnabled:true,bevelThickness:.057,bevelSize:.047,bevelSegments:5,curveSegments:12,
  });
  const noseSlope=.52006;
  const noseBase=.40117+noseSlope*noseRear;
  panel.rotateX(-Math.PI/2);
  const panelPoints=panel.attributes.position;
  for(let i=0;i<panelPoints.count;i++){
    const z=panelPoints.getZ(i),height=panelPoints.getY(i);
    // Drop the lower edge around the bumper while keeping the sloped top face flat.
    const front=THREE.MathUtils.smoothstep(z,1.10,noseFront);
    const underside=1-THREE.MathUtils.smoothstep(height,-.035,.124);
    panelPoints.setY(i,height+noseBase-noseSlope*z-.071*front*underside);
  }
  panel.computeVertexNormals();
  mesh(panel,graphite,'Tapered graphite nose fairing');

  const decalCanvas=document.createElement('canvas');
  decalCanvas.width=368;decalCanvas.height=230;
  const ctx=decalCanvas.getContext('2d',{willReadFrequently:true});
  ctx.scale(2,2);
  for(const layer of kartLogo){
    ctx.save();ctx.translate(layer.x,layer.y);ctx.fillStyle=layer.color;
    ctx.fill(new Path2D(layer.d));ctx.restore();
  }
  const printTexture=new THREE.CanvasTexture(decalCanvas);
  printTexture.colorSpace=THREE.SRGBColorSpace;
  printTexture.anisotropy=4;
  const print=new THREE.MeshBasicMaterial({map:printTexture,transparent:true,alphaTest:.16,side:THREE.FrontSide,depthWrite:false,toneMapped:false});
  const printWidth=.825,printLength=.515,printCenter=.809;
  print.userData.kartPart='logo';
  print.userData.kartDecal={width:decalCanvas.width,height:decalCanvas.height,
    rgb:ctx.getImageData(0,0,decalCanvas.width,decalCanvas.height).data,printWidth,printLength,printCenter};
  const decal=new THREE.BufferGeometry();
  const noseSurface=z=>noseBase+.124+.057-noseSlope*z;
  const topAt=z=>noseSurface(z)+.0025;
  const rearZ=printCenter-printLength*.5,frontZ=printCenter+printLength*.5;
  decal.setAttribute('position',new THREE.Float32BufferAttribute([
    -printWidth/2,topAt(rearZ),rearZ, printWidth/2,topAt(rearZ),rearZ,
    -printWidth/2,topAt(frontZ),frontZ, printWidth/2,topAt(frontZ),frontZ,
  ],3));
  decal.setAttribute('uv',new THREE.Float32BufferAttribute([0,1,1,1,0,0,1,0],2));
  decal.setIndex([0,2,1,1,2,3]);decal.computeVertexNormals();
  mesh(decal,print,'Pitpad mark from the Figma flat vector');

  // Sweep one smooth upholstered shell from the cushion into the backrest.
  const spine=new THREE.CatmullRomCurve3([
    v(0,-.035,.307),v(0,-.076,.096),v(0,-.058,-.266),
    v(0,.042,-.499),v(0,.291,-.642),v(0,.631,-.757),v(0,.96,-.866),
  ],false,'centripetal');
  const seatPosition=[],seatIndex=[];
  const sides=96,surfaceSteps=24,bevelSteps=12,bevelRadius=.095,halfThickness=.050;
  const outline=Array.from({length:sides},(_,i)=>{
    const angle=i*2*Math.PI/sides;
    const x=Math.cos(angle),y=Math.sin(angle);
    const scale=(Math.abs(x)**7+Math.abs(y)**7)**(-1/7);
    return [x*scale,y*scale];
  });
  function addSeatVertex(across,along,depth){
    const t=.5+.5*along;
    const p=spine.getPointAt(t),tangent=spine.getTangentAt(t);
    const width=.466-.050*Math.exp(-t*9)-.047*THREE.MathUtils.smoothstep(t,.70,1);
    const bolster=.123*THREE.MathUtils.smootherstep(Math.abs(across),.49,1)
      *(.55+.45*Math.sin(Math.PI*t));
    const offset=depth+bolster;
    seatPosition.push(across*width,p.y-tangent.z*offset,p.z+tangent.y*offset);
  }
  function addSeatRing(radius,depth){
    for(const [x,y] of outline)addSeatVertex(x*radius,y*radius,depth);
  }
  addSeatVertex(0,0,halfThickness);
  for(let i=1;i<=surfaceSteps;i++)addSeatRing((1-bevelRadius)*i/surfaceSteps,halfThickness);
  for(let i=1;i<=bevelSteps;i++){
    const angle=Math.PI*i/bevelSteps;
    addSeatRing(1-bevelRadius+bevelRadius*Math.sin(angle),halfThickness*Math.cos(angle));
  }
  for(let i=surfaceSteps-1;i>0;i--)addSeatRing((1-bevelRadius)*i/surfaceSteps,-halfThickness);
  const end=seatPosition.length/3,ringCount=(end-1)/sides;
  addSeatVertex(0,0,-halfThickness);
  for(let i=0;i<sides;i++){
    const next=(i+1)%sides;
    seatIndex.push(0,1+i,1+next);
    for(let ring=0;ring<ringCount-1;ring++){
      const a=1+ring*sides,b=a+sides;
      seatIndex.push(a+i,b+i,b+next,a+i,b+next,a+next);
    }
    const last=1+(ringCount-1)*sides;
    seatIndex.push(last+i,end,last+next);
  }
  const seatGeometry=new THREE.BufferGeometry();
  seatGeometry.setAttribute('position',new THREE.Float32BufferAttribute(seatPosition,3));
  seatGeometry.setIndex(seatIndex);
  seatGeometry.computeVertexNormals();
  mesh(seatGeometry,upholstery,'Seamless rounded bucket seat');
  pipe([v(-.368,.18,-.965),v(-.375,.73,-1.026),v(-.293,1.001,-1.043),
        v(0,1.057,-1.047),v(.293,1.001,-1.043),v(.375,.73,-1.026),
        v(.368,.18,-.965)],.061,steel,'Silver loop behind the seat');

  const mountHeight=noseSurface(noseRear)-.096;
  const columnFoot=v(0,mountHeight,noseRear-.069);
  // Align the steering axis with the fairing so the wheel plane is perpendicular to it.
  const columnDirection=v(0,noseSlope,-1).normalize();
  const wheelCenter=columnFoot.clone().addScaledVector(columnDirection,.228);
  bar(v(0,mountHeight,noseRear+.023),columnFoot,.083,hubMetal,
    'Collar seated into the rear wall facing the seat');
  bar(columnFoot,wheelCenter,.050,dark,'Steering column leaving the rear wall');
  const steering=new THREE.Group();
  steering.position.copy(wheelCenter);
  steering.quaternion.setFromUnitVectors(v(0,0,1),columnDirection);
  body.add(steering);
  const wheel=new THREE.Mesh(new THREE.TorusGeometry(.299,.062,18,64),rubber);
  wheel.name='Padded steering wheel';steering.add(wheel);
  const hub=new THREE.Mesh(new THREE.SphereGeometry(.057,20,14),dark);
  hub.scale.z=.52;steering.add(hub);
  for(const angle of [7*Math.PI/6,11*Math.PI/6]){
    const spoke=new THREE.Mesh(new RoundedBoxGeometry(.050,.270,.033,3,.014),dark);
    spoke.position.set(Math.cos(angle)*.14,Math.sin(angle)*.14,0);
    spoke.rotation.z=angle-Math.PI/2;steering.add(spoke);
  }

  for(const sign of [-1,1]){
    block(.42,.32,.49,.065,engine,'Rear loop mount housing',sign*.42,-.020,-.954);
    block(.33,.145,.32,.043,dark,'Rear loop mount cover',sign*.45,.189,-.988);
    for(let i=0;i<4;i++)block(.25,.023,.032,.009,insetMetal,'Mount cover rib',sign*.45,.274,-1.111+i*.063);
  }

  function ring(radius,tube,name,position,rotation){
    const m=new THREE.Mesh(new THREE.TorusGeometry(radius,tube,14,54),steel);
    m.name=name;m.position.set(...position);m.rotation.set(...rotation);return m;
  }
  const eye=ring(.108,.029,'Attachment eye around the silver rear hoop',[0,1.115,-1.047],[.08,Math.PI/2,0]);
  const jump=ring(.125,.029,'Chain link coupled to the rear hoop eye',[0,1.281,-1.053],[.10,.14,.025]);
  jump.scale.y=1.14;body.add(eye,jump);
  const keyring=ring(.374,.049,'Split keyring',[0,0,0],[.25,-.25,-.10]);
  keyring.add(ring(.368,.035,'Second turn of split ring',[0,0,-.052],[0,0,0]));
  root.userData.hangPoint=v(0,1.337,-1.053);
  return {trophy:root,body,keyring};
}

function createTrophyCanvas(THREE, stage, scene, camera, transparent = false) {
  const canvas=document.createElement('canvas');
  canvas.setAttribute('aria-hidden','true');
  const ctx=canvas.getContext('2d',{alpha:transparent});
  if(!ctx)throw new Error('Canvas 2D недоступен');
  let pixels,zBuffer,pinCoverage,width,height;
  const pos=new THREE.Vector3(),normal=new THREE.Vector3(),normalMatrix=new THREE.Matrix3();

  function resize(w,h){
    const scale=Math.min(1,760/w,570/h);
    width=Math.max(1,Math.round(w*scale));height=Math.max(1,Math.round(h*scale));
    canvas.width=width;canvas.height=height;
    pixels=ctx.createImageData(width,height);
    zBuffer=new Float32Array(width*height);
    pinCoverage=new Uint8Array(width*height);
  }

  function render(tint,roughness,dark,transparency) {
    const data=pixels.data;
    const bg=[255,255,255];
    zBuffer.fill(Infinity);
    pinCoverage?.fill(0);
    for(let i=0;i<data.length;i+=4){
      data[i]=bg[0];data[i+1]=bg[1];data[i+2]=bg[2];data[i+3]=transparent?0:255;
    }
    scene.updateMatrixWorld(true);
    scene.traverseVisible(mesh=>{
      if(!mesh.isMesh)return;
      const geometry=mesh.geometry, normals=geometry.attributes.normal, locations=geometry.attributes.position;
      const indices=geometry.index?.array;
      normalMatrix.getNormalMatrix(mesh.matrixWorld);
      const points=new Float32Array(locations.count*9);
      for(let i=0,j=0;i<locations.count;i++,j+=9){
        pos.fromBufferAttribute(locations,i);
        points[j+6]=pos.x;points[j+7]=pos.y;points[j+8]=pos.z;
        pos.applyMatrix4(mesh.matrixWorld).project(camera);
        normal.fromBufferAttribute(normals,i).applyMatrix3(normalMatrix).normalize();
        points[j]=(pos.x+1)*width*.5;points[j+1]=(1-pos.y)*height*.5;points[j+2]=pos.z;
        points[j+3]=normal.x;points[j+4]=normal.y;points[j+5]=normal.z;
      }
      const shade=mesh.material.userData.silverShade??1;
      const count=indices?.length??locations.count;
      const turquoise=mesh.material.userData.turquoise===true;
      const embeddedPin=mesh.material.userData.embeddedPin===true;
      const hmiPart=mesh.material.userData.hmiPart;
      const pixelScreen=mesh.material.userData.pixelScreen;
      const kartPart=mesh.material.userData.kartPart;
      const decal=mesh.material.userData.kartDecal;
      const pigment=(kartPart&&kartPart!=='logo')||turquoise
        ?[16,8,0].map(shift=>(mesh.material.color.getHex()>>shift)&255):null;
      const surfaceRoughness=mesh.material.roughness;
      const cullBack=turquoise||Boolean(hmiPart)||kartPart==='logo'||mesh.name.startsWith('Continuous rounded cup');
      for(let i=0;i<count;i+=3){
        const a=9*(indices?indices[i]:i),b=9*(indices?indices[i+1]:i+1),c=9*(indices?indices[i+2]:i+2);
        drawTriangle(points,a,b,c,shade,cullBack,turquoise,embeddedPin,hmiPart,pixelScreen,kartPart,decal,pigment,surfaceRoughness);
      }
    });
    for (let i=0; i<data.length; i+=4) {
      if (!Number.isFinite(zBuffer[i/4])) continue;
      for (let channel=0; channel<3; channel++) {
        const value=data[i+channel];
        data[i+channel]=value-.10*value*(1-value/275);
      }
    }
    ctx.putImageData(pixels,0,0);

    function drawTriangle(p,a,b,c,shade,cullBack,turquoise,embeddedPin,hmiPart,pixelScreen,kartPart,decal,pigment,surfaceRoughness){
      const ax=p[a],ay=p[a+1],bx=p[b],by=p[b+1],cx=p[c],cy=p[c+1];
      const area=(bx-ax)*(cy-ay)-(by-ay)*(cx-ax);
      if(Math.abs(area)<.0001||(cullBack&&area>0))return;
      const minX=Math.max(0,Math.floor(Math.min(ax,bx,cx))),maxX=Math.min(width-1,Math.ceil(Math.max(ax,bx,cx)));
      const minY=Math.max(0,Math.floor(Math.min(ay,by,cy))),maxY=Math.min(height-1,Math.ceil(Math.max(ay,by,cy)));
      for(let y=minY;y<=maxY;y++)for(let x=minX;x<=maxX;x++){
        const px=x+.5,py=y+.5;
        const u=((bx-px)*(cy-py)-(by-py)*(cx-px))/area;
        const v=((cx-px)*(ay-py)-(cy-py)*(ax-px))/area;
        const w=1-u-v;
        if(Math.min(u,v,w)<-.00015)continue;
        const z=u*p[a+2]+v*p[b+2]+w*p[c+2],pixel=y*width+x;
        if(z>=zBuffer[pixel])continue;
        if(kartPart==='logo'){
          const lx=u*p[a+6]+v*p[b+6]+w*p[c+6],lz=u*p[a+8]+v*p[b+8]+w*p[c+8];
          const tx=Math.min(decal.width-1,Math.max(0,Math.floor((lx/decal.printWidth+.5)*decal.width)));
          const ty=Math.min(decal.height-1,Math.max(0,Math.floor(((lz-decal.printCenter)/decal.printLength+.5)*decal.height)));
          const from=4*(ty*decal.width+tx),alpha=decal.rgb[from+3]/255;
          if(alpha>.12){
            const to=pixel*4;
            for(let channel=0;channel<3;channel++){
              data[to+channel]=data[to+channel]*(1-alpha)+decal.rgb[from+channel]*alpha;
            }
            zBuffer[pixel]=z;
          }
          continue;
        }
        const hasBacking=Number.isFinite(zBuffer[pixel]);
        zBuffer[pixel]=z;
        if(pinCoverage&&!turquoise)pinCoverage[pixel]=Number(embeddedPin);
        let nx=u*p[a+3]+v*p[b+3]+w*p[c+3],ny=u*p[a+4]+v*p[b+4]+w*p[c+4],nz=u*p[a+5]+v*p[b+5]+w*p[c+5];
        const length=Math.hypot(nx,ny,nz)||1;
        if(nz<0){nx=-nx;ny=-ny;nz=-nz;}
        nx/=length;ny/=length;nz/=length;
        const rx=2*nx*nz,ry=2*ny*nz;
        const key=Math.exp(-((rx+.26)**2/(.18+roughness*.58)+(ry-.54)**2/(.23+roughness*.40)));
        const strip=Math.exp(-((rx-.64)**2/(.018+roughness*.17)+(ry-.07)**2/.72));
        const bounce=Math.exp(-((ry+.76)**2/.16))*26;
        const shadeBand=Math.exp(-((rx+.65)**2/.13))*23;
        const gx=Math.floor(205*(u*p[a+6]+v*p[b+6]+w*p[c+6]));
        const gy=Math.floor(245*(u*p[a+7]+v*p[b+7]+w*p[c+7]));
        const gz=Math.floor(205*(u*p[a+8]+v*p[b+8]+w*p[c+8]));
        const grain=(((Math.imul(gx,73856093)^Math.imul(gy,19349663)^Math.imul(gz,83492791))>>>8)&31)-15.5;
        const value=(111+key*103+strip*62+bounce-shadeBand+(1-nz)*10+grain*.52)*shade;
        const j=pixel*4;
        data[j+3]=255;
        if(kartPart){
          const bodyColor=pigment;
          if(kartPart==='print'){
            for(let channel=0;channel<3;channel++)data[j+channel]=bodyColor[channel];
          }else if(kartPart==='acrylic'){
            const diffuse=.78+.22*nz;
            const lx=u*p[a+6]+v*p[b+6]+w*p[c+6],ly=u*p[a+7]+v*p[b+7]+w*p[c+7];
            const softReflection=Math.exp(-((lx+.36)**2/.25+(ly-.32)**2/1.35))*22;
            const gloss=key*39+strip*68+(1-nz)**2*22+softReflection;
            for(let channel=0;channel<3;channel++)data[j+channel]=bodyColor[channel]*diffuse+gloss;
          }else if(kartPart==='metal'){
            const brightness=value*.91;
            data[j]=brightness*bodyColor[0]/174;data[j+1]=brightness*bodyColor[1]/174;data[j+2]=brightness*bodyColor[2]/174;
          }else{
            const lamp=Math.max(0,.29*nx+.61*ny+.72*nz);
            const bounceLight=Math.max(0,-.64*nx+.24*ny+.39*nz);
            const diffuse=.63+.42*lamp+.12*bounceLight;
            const specular=(key*36+strip*19)*(1-surfaceRoughness*.88);
            data[j]=bodyColor[0]*diffuse+specular;
            data[j+1]=bodyColor[1]*diffuse+specular;
            data[j+2]=bodyColor[2]*diffuse+specular;
          }
        }else if(hmiPart){
          const localX=u*p[a+6]+v*p[b+6]+w*p[c+6];
          const localY=u*p[a+7]+v*p[b+7]+w*p[c+7];
          if(hmiPart==='screen'){
            const {width:cols,height:rows,screenWidth,screenHeight,screenY,ink}=pixelScreen;
            const tx=Math.min(cols-1,Math.max(0,Math.floor((localX/screenWidth+.5)*cols)));
            const ty=Math.min(rows-1,Math.max(0,Math.floor((.5-(localY-screenY)/screenHeight)*rows)));
            const pixelColor=ink[ty*cols+tx]?[42,48,36]:[185,191,156];
            const edge=Math.min(tx,cols-1-tx,ty,rows-1-ty);
            const glaze=.95+.045*nz-.07*Math.exp(-edge*.75);
            data[j]=pixelColor[0]*glaze;
            data[j+1]=pixelColor[1]*glaze;
            data[j+2]=pixelColor[2]*glaze;
          }else{
            const pigment=hmiPart==='plastic'?tint:hmiPart==='button'?[240,225,192]:[53,66,58];
            const diffuse=.63+.28* Math.max(0,.27*nx+.61*ny+.72*nz)+.11*(localY+.85);
            const gloss=(key*.17+strip*.10)*(1-roughness*.60)*(hmiPart==='plastic'?.55:1);
            data[j]=pigment[0]*diffuse+244*gloss;
            data[j+1]=pigment[1]*diffuse+250*gloss;
            data[j+2]=pigment[2]*diffuse+247*gloss;
          }
        }else if(turquoise){
          const localY=u*p[a+7]+v*p[b+7]+w*p[c+7];
          const localX=u*p[a+6]+v*p[b+6]+w*p[c+6];
          const edge=1-nz;
          const softGlow=Math.exp(-((localX+.34)**2/.75+(localY+.24)**2/.66));
          const rim=Math.exp(-((nz-.43)**2/.09));
          const highlight=key*.26+strip*.16+rim*.075;
          const shade=.82+softGlow*.21-edge**2*.19;
          const covered=pinCoverage[pixel];
          // A soft edge from light scattering through the satin acrylic.
          const neighbors=(pinCoverage[pixel-1]??0)+(pinCoverage[pixel+1]??0)
            +(pinCoverage[pixel-width]??0)+(pinCoverage[pixel+width]??0);
          const pinMix=transparency*(covered*.65+neighbors*.0875);
          const backingMix=hasBacking&&!covered?transparency*.32:0;
          const shift=(.5+.5*Math.sin(2.6*localY-1.6*nx))*11;
          const [red,green,blue]=pigment??tint;
          const faceR=red*shade+255*highlight+shift;
          const faceG=green*shade+105*highlight+shift;
          const faceB=blue*shade+124*highlight+(11-shift);
          data[j]=faceR*(1-pinMix-backingMix)+(faceR*.58+13)*pinMix+(data[j]*.35+red*.35)*backingMix;
          data[j+1]=faceG*(1-pinMix-backingMix)+(faceG*.58+32)*pinMix+(data[j+1]*.60+green*.30)*backingMix;
          data[j+2]=faceB*(1-pinMix-backingMix)+(faceB*.61+34)*pinMix+(data[j+2]*.60+blue*.32)*backingMix;
        }else{
          const silverTint=[1,1,.985];
          data[j]=value*silverTint[0]+4;data[j+1]=value*silverTint[1]+3;data[j+2]=value*silverTint[2]+1;
        }
      }
    }
  }
  return {domElement:canvas,setSize:resize,render,dispose(){}};
}



function createBundleAcrylic(isApril) {
  const body=new THREE.Group();
  const color=isApril?'#f90068':'#519f09';
  const face=new THREE.MeshPhysicalMaterial({
    color,roughness:.22,transmission:.51,thickness:.20,ior:1.48,
    attenuationColor:color,attenuationDistance:.58,clearcoat:.32,side:THREE.FrontSide,
  });
  face.userData.kartPart='acrylic';
  const shape=new THREE.Shape(buildContour(isApril).map(([x,y])=>new THREE.Vector2(x,y)));
  const hole=new THREE.Path();
  hole.absarc(isApril?0:.673,isApril?1.75:.866,isApril?.087:.107,0,Math.PI*2,true);
  shape.holes.push(hole);
  const thickness=.138,bevel=.020;
  const geometry=new THREE.ExtrudeGeometry(shape,{
    depth:thickness,bevelEnabled:true,bevelThickness:bevel,bevelSize:bevel,bevelSegments:4,curveSegments:28,
  });
  geometry.translate(0,0,-thickness/2);
  body.add(new THREE.Mesh(geometry,face));

  const paths=isApril?aprilLogoPaths:sberLogoPaths;
  const svg='<svg xmlns="http://www.w3.org/2000/svg">'+paths.map(({x,y,d})=>
    '<path transform="translate('+x+' '+y+')" d="'+d+'"/>').join('')+'</svg>';
  const prints=new SVGLoader().parse(svg).paths.flatMap(path=>SVGLoader.createShapes(path));
  const white=new THREE.MeshBasicMaterial({color:'#fffdf8',side:THREE.DoubleSide});
  white.userData.kartPart='print';
  const logoWidth=isApril?.49:1.47;
  const print=new THREE.ShapeGeometry(prints,12);
  print.translate(-100,-100,0);
  print.scale(logoWidth/200,-logoWidth/200,1);
  const centers=isApril?aprilPrintCenters:[0];
  const printClearance = .008;
  for(const y of centers)for(const side of [1,-1]){
    const logo=new THREE.Mesh(print,white);
    logo.position.set(0,y,side*(thickness/2+bevel+printClearance));
    logo.rotation.set(0,side<0?Math.PI:0,isApril?0:side*.42);
    logo.userData.ignoreBundleHit=true;
    body.add(logo);
  }
  return body;
}

export function mountKeychain(stage, { onActivate, onReady }) {
  const scene=new THREE.Scene();
  scene.background=new THREE.Color('#ffffff');
  const camera=new THREE.PerspectiveCamera(33,1,.1,45);
  const assembly=new THREE.Group();
  scene.add(assembly);
  const point=(x,y,z=0)=>new THREE.Vector3((x-246)/72,(250-y)/72,z);
  const metal=new THREE.MeshPhysicalMaterial({
    color:'#b6b4af',metalness:1,roughness:.29,clearcoat:.13,side:THREE.DoubleSide,
  });
  const graphite=new THREE.MeshPhysicalMaterial({color:'#3e4144',roughness:.48,clearcoat:.08});
  const hmiPlastic=new THREE.MeshPhysicalMaterial({color:'#009f96',roughness:.43,clearcoat:.13});
  const turquoise=new THREE.MeshPhysicalMaterial({
    color:'#32cbc5',roughness:.27,transmission:.72,ior:1.47,thickness:.84,
    attenuationColor:'#2ac9c3',attenuationDistance:1.25,clearcoat:.30,iridescence:.14,
  });
  turquoise.userData.turquoise=true;

  const ringCenter=point(245,112);
  const ringRadius=.768;
  const ring=new THREE.Mesh(new THREE.TorusGeometry(ringRadius,.065,14,100),metal);
  ring.position.copy(ringCenter);
  assembly.add(ring);
  const upperWrap=new THREE.Mesh(new THREE.TorusGeometry(ringRadius,.075,14,36,Math.PI*.65),metal);
  upperWrap.rotation.z=.87;
  upperWrap.position.copy(ringCenter).add(new THREE.Vector3(0,0,.033));
  assembly.add(upperWrap);

  const pickables=[];
  function mount(id,label,body,anchor,eye,scale,angles,center) {
    const pivot=new THREE.Group();
    pivot.position.copy(anchor);
    pivot.rotation.set(...angles);
    body.position.copy(eye).multiplyScalar(-scale);
    body.scale.setScalar(scale);
    pivot.add(body);
    assembly.add(pivot);
    body.traverse(mesh=>{
      if(!mesh.isMesh||mesh.userData.ignoreBundleHit||mesh.material.userData.kartPart==='logo')return;
      mesh.userData.bundleId=id;
      pickables.push(mesh);
    });
    const upright=new THREE.Quaternion().setFromEuler(new THREE.Euler(angles[0],angles[1],0));
    return {id,label,body,pivot,anchor,center,upright,restTilt:angles[2]};
  }
  const v=(x,y,z)=>new THREE.Vector3(x,y,z);
  const sber=mount('sber','Сбер',createBundleAcrylic(false),point(184,137,.055),
    v(.673,.866,0),.57,[.04,.15,-.54],point(140,154));
  const april=mount('april','Аптека «Апрель»',createBundleAcrylic(true),point(200,165,.15),
    v(0,1.75,0),.67,[.10,-.13,-.62],point(153,231));
  const trophyBody=createTrophy(THREE,SVGLoader,metal).body;
  trophyBody.children.find(part=>part.name==='Jump ring')?.removeFromParent();
  const trophy=mount('trophy','Кубок Т-Банка',trophyBody,point(297,171,-.02),
    v(0,1.294,-.045),.59,[.12,.14,.32],point(319,227));
  const hmiBody=createHMI(THREE,hmiPlastic,metal).body;
  hmiBody.children.find(part=>part.name==='Upper attachment link')?.removeFromParent();
  const hmiCharm=mount('hmi','ТКЗ — HMI',hmiBody,point(322,118,-.10),
    v(-1.430,.831,-.027),.67,[.07,-.15,.62],point(402,100));
  const kartCharm=mount('kart','Карт Pitpad',createKart(THREE,RoundedBoxGeometry,graphite,metal).body,
    point(230,232,.02),v(0,1.281,-1.053),.86,[.29,-.29,-.055],point(209,309));
  const starBody=createStar(THREE,turquoise,metal).body;
  starBody.children.find(part=>part.name==='Small link to the keyring')?.removeFromParent();
  const starCharm=mount('star','Звезда',starBody,point(229,428,-.62),
    v(0,1.32,0),.50,[.11,.16,-.10],point(228,462,-.62));
  const charms=[sber,april,hmiCharm,trophy,kartCharm,starCharm];

  const linkMesh=new THREE.TorusGeometry(1,.24,10,26);
  const yAxis=v(0,1,0),linkDirection=v(0,0,0),spin=new THREE.Quaternion();
  function chain(charm,hinge,count,width,depth,twist,bow=0) {
    charm.hinge=hinge;
    charm.bow=bow;
    const curve=new THREE.QuadraticBezierCurve3(hinge,v(0,0,0),charm.pivot.position);
    curve.arcLengthDivisions=24;
    const links=Array.from({length:count},()=>{
      const link=new THREE.Mesh(linkMesh,metal);
      assembly.add(link);
      return link;
    });
    return ()=>{
      const end=charm.pivot.position;
      curve.v1.lerpVectors(hinge,end,.5);
      curve.v1.x+=charm.bow;
      curve.updateArcLengths();
      const pitch=charm.chainLength/links.length;
      for(let i=0;i<links.length;i++){
        const link=links[i],along=(i+.5)/links.length;
        curve.getPointAt(along,link.position);
        curve.getTangentAt(along,linkDirection);
        link.scale.set(width,pitch*.68,depth);
        spin.setFromAxisAngle(yAxis,twist+i*Math.PI*.51);
        link.quaternion.setFromUnitVectors(yAxis,linkDirection).multiply(spin);
      }
    };
  }
  const chains=[
    chain(sber,point(196,137,.025),1,.100,.105,.76),
    chain(april,point(212,156,.025),1,.095,.102,1.08),
    chain(hmiCharm,point(300,115,.025),2,.102,.105,.32),
    chain(trophy,point(280,153,.025),2,.088,.093,.25),
    chain(kartCharm,point(233,165,.025),5,.091,.100,.30,-.14),
    chain(starCharm,point(259,166,-.04),18,.075,.082,.79,.27),
  ];

  // The chains keep their length while the top links slide along the ring.
  const forward=v(0,0,1),vertical=v(0,1,0);
  const axialCorrection=new THREE.Quaternion();
  function railLean(angle){
    return Math.sin(angle)*THREE.MathUtils.smoothstep(Math.abs(angle),.045,.22);
  }
  const reach={sber:.61,april:.67,hmi:.88,trophy:.64,kart:.94,star:.56};
  for(const [index,charm] of charms.entries()){
    charm.arm=charm.center.clone().sub(charm.hinge);
    charm.length=charm.arm.length();
    charm.chainVector=charm.anchor.clone().sub(charm.hinge);
    charm.chainLength=charm.chainVector.length();
    const offset=charm.hinge.clone().sub(ringCenter);
    charm.attachmentZ=charm.hinge.z;
    charm.railRadius=Math.hypot(offset.x,offset.y);
    charm.railRest=charm.railAngle=charm.railTarget=Math.atan2(offset.x,-offset.y);
    // Keep the oblique resting pose, but remove its lean at the bottom of the ring.
    const lean=railLean(charm.railRest);
    charm.rollStrength=charm.restTilt*lean>0?charm.restTilt/lean:.20;
    charm.restRoll=charm.rollStrength*lean;
    const screenUp=vertical.clone().applyQuaternion(charm.upright);
    axialCorrection.setFromAxisAngle(forward,Math.atan2(screenUp.x,screenUp.y));
    charm.upright.premultiply(axialCorrection);
    charm.railSpeed=0;
    charm.railForce=0;
    charm.actualCenter=charm.center.clone();
    charm.velocity=v(0,0,0);
    charm.angle=(index%2?1:-1)*.024;
    charm.grabLimit=Math.min(.94,1.42/charm.chainLength);
    charm.speed=0;
    charm.coast=0;
    charm.emphasis=0;
    charm.weight=charm.arm.clone();
    charm.torque=0;
  }
  const chainEnd=v(0,0,0),depthDirection=v(0,0,0);

  // Mounts slide around the lower arc and retain their order when they touch.
  const railGap=.195,railEdge=1.70;
  const railOrder=[...charms].sort((a,b)=>a.railRest-b.railRest);
  for(const [index,charm] of railOrder.entries()){
    charm.railMin=-railEdge+index*railGap;
    charm.railMax=railEdge-(railOrder.length-1-index)*railGap;
  }

  // Small groups of contact volumes follow the visible silhouettes, including the long April strip.
  const contactShapes={
    sber:[[0,0,0,.49]],
    april:[[-.54,-.74,0,.26],[-.25,-.36,0,.28],[.045,.04,0,.28],[.34,.44,0,.28],[.62,.82,0,.26]],
    hmi:[[0,0,0,.63],[.42,.09,0,.40],[-.40,-.14,0,.38]],
    trophy:[[0,.32,0,.53],[.19,-.37,0,.29]],
    kart:[[-.33,-.36,.74,.58],[.28,-.04,.43,.58],[.28,.49,.20,.53]],
    star:[[0,0,0,.49]],
  };
  const collisionPairs=[];
  for(let i=0;i<charms.length-1;i++)for(let j=i+1;j<charms.length;j++){
    const a=charms[i],b=charms[j],probes=[];
    for(const [ax,ay,az,ar] of contactShapes[a.id])for(const [bx,by,bz,br] of contactShapes[b.id]){
      const dx=b.center.x+bx-a.center.x-ax,dy=b.center.y+by-a.center.y-ay;
      const dz=(b.center.z+bz-a.center.z-az)*.72;
      probes.push({ax,ay,az,bx,by,bz,reach:Math.min(ar+br,Math.max(0,Math.hypot(dx,dy,dz)-.018))});
    }
    collisionPairs.push({a,b,probes});
  }
  const linkTangent=v(0,0,0),railTangent=v(0,0,0);

  function contactForce(charm,fx,fy,held){
    if(charm===held)return;
    linkTangent.subVectors(charm.pivot.position,charm.hinge);
    const arm=Math.max(charm.chainLength,.39);
    charm.torque+=(-linkTangent.y*fx+linkTangent.x*fy)/(arm*arm+.3);
    railTangent.subVectors(charm.hinge,ringCenter);
    charm.railForce+=(-railTangent.y*fx+railTangent.x*fy)*.76;
  }

  function transferContacts(held){
    for(const {a,b,probes} of collisionPairs){
      let overlap=0,nx=0,ny=0;
      for(const probe of probes){
        const ax=probe.ax*a.rollCos-probe.ay*a.rollSin;
        const ay=probe.ax*a.rollSin+probe.ay*a.rollCos;
        const bx=probe.bx*b.rollCos-probe.by*b.rollSin;
        const by=probe.bx*b.rollSin+probe.by*b.rollCos;
        const dx=b.actualCenter.x+bx-a.actualCenter.x-ax;
        const dy=b.actualCenter.y+by-a.actualCenter.y-ay;
        const dz=(b.actualCenter.z+probe.bz-a.actualCenter.z-probe.az)*.72;
        const distance=Math.hypot(dx,dy,dz),depth=probe.reach-distance;
        if(depth<=overlap||distance<.001)continue;
        overlap=depth;
        nx=dx/distance;
        ny=dy/distance;
      }
      if(overlap<=0)continue;
      const approaching=(a.velocity.x-b.velocity.x)*nx+(a.velocity.y-b.velocity.y)*ny;
      const force=Math.min(32,Math.max(0,overlap*97+approaching*5.8));
      contactForce(a,-nx*force,-ny*force,held);
      contactForce(b,nx*force,ny*force,held);
    }
  }

  function advanceRail(dt,held){
    const shift=held?held.railTarget-held.railRest:0;
    for(const charm of railOrder){
      const target=charm===held?charm.railTarget:charm.railRest+shift*.41;
      const old=charm.railAngle;
      if(charm===held){
        const follow=1-Math.exp(-29*dt);
        charm.railAngle=THREE.MathUtils.lerp(old,target,follow);
        charm.railSpeed=(charm.railAngle-old)/dt;
      }else{
        const acceleration=(target-old)*13-5.8*charm.railSpeed+charm.railForce;
        charm.railSpeed=THREE.MathUtils.clamp(charm.railSpeed+acceleration*dt,-5,5);
        charm.railAngle+=charm.railSpeed*dt;
      }
      charm.railAngle=THREE.MathUtils.clamp(charm.railAngle,charm.railMin,charm.railMax);
    }
    // Push through the stack instead of letting the attachment loops cross each other.
    for(let pass=0;pass<railOrder.length;pass++)for(let i=1;i<railOrder.length;i++){
      const left=railOrder[i-1],right=railOrder[i];
      const overlap=railGap-(right.railAngle-left.railAngle);
      if(overlap<=0)continue;
      const leftShare=left===held?0:right===held?1:.5;
      const speed=(left.railSpeed+right.railSpeed)*.47;
      left.railAngle=Math.max(left.railMin,left.railAngle-overlap*leftShare);
      right.railAngle=Math.min(right.railMax,right.railAngle+overlap*(1-leftShare));
      if(left!==held)left.railSpeed=right===held?Math.min(speed,right.railSpeed):speed;
      if(right!==held)right.railSpeed=left===held?Math.max(speed,left.railSpeed):speed;
    }
  }

  function addTorque(charm,fx,fy,focus){
    if(charm===focus)return;
    charm.torque+=(charm.weight.x*fy-charm.weight.y*fx)/(charm.length**2);
  }

  function stepPendulums(dt,focus,held){
    for(const charm of charms){
      poseCharm(charm);
      charm.weight.copy(charm.arm).applyAxisAngle(forward,charm.angle);
      const dx=charm.pivot.position.x-charm.hinge.x,dy=charm.pivot.position.y-charm.hinge.y;
      const rx=charm.hinge.x-ringCenter.x,ry=charm.hinge.y-ringCenter.y;
      charm.velocity.set(-dy*charm.speed-ry*charm.railSpeed,dx*charm.speed+rx*charm.railSpeed,0);
      charm.torque=0;
      charm.railForce=0;
    }
    if(focus&&!held){
      for(let i=0;i<charms.length-1;i++)for(let j=i+1;j<charms.length;j++){
        const a=charms[i],b=charms[j],direct=a===focus||b===focus;
        const dx=b.hinge.x+b.weight.x-a.hinge.x-a.weight.x;
        const dy=b.hinge.y+b.weight.y-a.hinge.y-a.weight.y;
        const dz=(b.hinge.z+b.weight.z-a.hinge.z-a.weight.z)*.36;
        const distance=Math.hypot(dx,dy,dz);
        const overlap=reach[a.id]+reach[b.id]+(direct?1.13:.08)-distance;
        if(overlap<=0||distance<.001)continue;
        const pressure=(direct?30:8)*overlap/distance;
        addTorque(a,-dx*pressure,-dy*pressure,focus);
        addTorque(b,dx*pressure,dy*pressure,focus);
      }
      for(const charm of charms)charm.railForce=charm.torque*.25/(.55+charm.chainLength);
    }
    transferContacts(held);
    advanceRail(dt,held);
    for(const charm of charms){
      if(charm===held)continue;
      const stiffness=11.5+3.8/Math.max(.76,charm.length);
      const damping=THREE.MathUtils.lerp(focus?7.8:7.25,2.4,charm.coast);
      const restoring=-stiffness*Math.sin(charm.angle);
      charm.speed+=(restoring+charm.torque-damping*charm.speed)*dt;
      charm.angle+=charm.speed*dt;
      const limit=charm.coast>0?charm.grabLimit:Math.min(.44,.80/charm.length);
      charm.coast=Math.max(0,charm.coast-dt*.44);
      if(Math.abs(charm.angle)>limit){
        charm.angle=Math.sign(charm.angle)*limit;
        charm.speed=0;
      }
    }
  }

  function poseCharm(charm){
    charm.hinge.set(
      ringCenter.x+Math.sin(charm.railAngle)*charm.railRadius,
      ringCenter.y-Math.cos(charm.railAngle)*charm.railRadius,
      charm.attachmentZ,
    );
    const lift=charm.emphasis*.29;
    chainEnd.copy(charm.chainVector).applyAxisAngle(forward,charm.angle);
    depthDirection.copy(forward).addScaledVector(chainEnd,-chainEnd.z/(charm.chainLength**2)).normalize();
    chainEnd.multiplyScalar(Math.cos(lift)).addScaledVector(depthDirection,charm.chainLength*Math.sin(lift));
    // Reserve the extra length of the bowed path in the two long chains.
    const slack=2*charm.bow**2/(3*charm.chainLength);
    charm.pivot.position.copy(charm.hinge).add(chainEnd.setLength(charm.chainLength-slack));
    const roll=charm.rollStrength*railLean(charm.railAngle);
    axialCorrection.setFromAxisAngle(forward,roll);
    charm.pivot.quaternion.copy(charm.upright).premultiply(axialCorrection);

    const change=roll-charm.restRoll;
    charm.rollCos=Math.cos(change);
    charm.rollSin=Math.sin(change);
    charm.actualCenter.copy(charm.center).sub(charm.anchor)
      .applyAxisAngle(forward,change).add(charm.pivot.position);
  }

  let renderer,environment,software=false;
  try {
    renderer=new THREE.WebGLRenderer({antialias:true});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
    renderer.toneMapping=THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure=.92;
    const pmrem=new THREE.PMREMGenerator(renderer),room=new RoomEnvironment();
    environment=pmrem.fromScene(room,.05);
    scene.environment=environment.texture;
    scene.environmentIntensity=1.05;
    pmrem.dispose();room.dispose();
    const key=new THREE.DirectionalLight('#fffaf3',1.32);
    key.position.set(-4,5,6);
    const fill=new THREE.DirectionalLight('#effcff',.49);
    fill.position.set(3,0,5);
    scene.add(key,fill);
  } catch(error) {
    renderer?.dispose();
    software=true;
    renderer=createTrophyCanvas(THREE,stage,scene,camera);
  }

  const canvas=renderer.domElement;
  canvas.setAttribute('aria-hidden','true');
  stage.prepend(canvas);
  let active=null,frame=0,last=0,painted=0,grab=null;
  let settleWithoutMotion=true;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const ray=new THREE.Raycaster(),pointer=new THREE.Vector2();
  const grabPlane=new THREE.Plane(forward),grabPoint=v(0,0,0);
  function requestRender(){
    if(!frame&&!document.hidden)frame=requestAnimationFrame(draw);
  }
  function select(id){
    if(id===active)return;
    active=id;
    settleWithoutMotion=true;
    canvas.style.cursor=id?'grab':'default';
    requestRender();
  }
  function aim(event){
    const rect=canvas.getBoundingClientRect();
    pointer.set((event.clientX-rect.left)/rect.width*2-1,-(event.clientY-rect.top)/rect.height*2+1);
    ray.setFromCamera(pointer,camera);
  }
  function hit(event){
    aim(event);
    return ray.intersectObjects(pickables,false)[0]??null;
  }
  function hitId(event){return hit(event)?.object.userData.bundleId??null;}
  function handAngle(event,origin){
    aim(event);
    if(!ray.ray.intersectPlane(grabPlane,grabPoint))return null;
    return Math.atan2(grabPoint.x-origin.x,origin.y-grabPoint.y);
  }
  function draw(now){
    frame=0;
    if(software&&now-painted<35){requestRender();return;}
    const dt=Math.min(.055,last?(now-last)/1000:.016);
    const amount=reduced.matches?1:1-Math.exp(-8*dt);
    last=painted=now;
    const held=grab?.moved?grab.charm:null;
    const focus=held??charms.find(charm=>charm.id===active);
    if(reduced.matches){
      if(settleWithoutMotion){
        for(const charm of charms)if(charm!==held){
          charm.angle=charm.speed=charm.coast=charm.railSpeed=0;
          charm.railAngle=charm.railRest;
        }
        for(let i=0;i<110;i++)stepPendulums(1/120,focus,held);
        for(const charm of charms)if(charm!==held)charm.speed=0;
        settleWithoutMotion=false;
      }
    }else{
      const iterations=Math.ceil(dt*120);
      for(let i=0;i<iterations;i++)stepPendulums(dt/iterations,focus,held);
    }
    let moving=false;
    for(const charm of charms){
      const target=charm===held?.32:Number(charm===focus);
      charm.emphasis=THREE.MathUtils.lerp(charm.emphasis,target,amount);
      poseCharm(charm);
      if(!reduced.matches){
        moving ||= (charm!==held&&(Math.abs(charm.speed)>.004||(charm.coast>0&&Math.abs(charm.angle)>.003)))
          ||Math.abs(charm.emphasis-target)>.004||(!focus&&Math.abs(charm.angle)>.003)
          ||Math.abs(charm.railSpeed)>.006||(!held&&!focus&&Math.abs(charm.railRest-charm.railAngle)>.006)
          ||(charm===held&&Math.abs(charm.railTarget-charm.railAngle)>.004);
      }
    }
    chains.forEach(update=>update());
    if(software)renderer.render([0,159,150],.31,false,.72);
    else renderer.render(scene,camera);
    if(moving)requestRender();
    else last=0;
  }
  function resize(){
    const w=stage.clientWidth,h=stage.clientHeight;
    camera.aspect=w/h;
    camera.position.set(.13,-.22,Math.max(12.35,9.9/camera.aspect));
    camera.lookAt(.13,-.22,0);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld(true);
    renderer.setSize(w,h,false);
    requestRender();
  }

  canvas.style.cursor='default';
  function followPointer(event){
    if(event.pointerType!=='touch')select(hitId(event));
  }
  canvas.addEventListener('pointerenter',followPointer);
  canvas.addEventListener('pointerleave',()=>{if(!grab)select(null);});
  canvas.addEventListener('pointerdown',event=>{
    if(grab||event.button!==0)return;
    const picked=hit(event);
    if(!picked)return;
    const charm=charms.find(item=>item.id===picked.object.userData.bundleId);
    const origin=charm.hinge.clone();
    grabPlane.constant=-picked.point.z;
    const angle=handAngle(event,origin);
    if(angle===null)return;
    grab={
      charm,origin,angle,initialAngle:charm.angle,initialRail:charm.railAngle,worldX:grabPoint.x,
      id:event.pointerId,x:event.clientX,y:event.clientY,time:event.timeStamp,moved:false,
    };
    select(charm.id);
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove',event=>{
    if(!grab){followPointer(event);return;}
    if(event.pointerId!==grab.id)return;
    if(!grab.moved&&Math.hypot(event.clientX-grab.x,event.clientY-grab.y)<5)return;
    const pointerAngle=handAngle(event,grab.origin);
    if(pointerAngle===null)return;
    grab.moved=true;
    const {charm}=grab;
    const slide=(grabPoint.x-grab.worldX)*.90/charm.railRadius;
    charm.railTarget=THREE.MathUtils.clamp(grab.initialRail+slide,charm.railMin,charm.railMax);
    const difference=pointerAngle-grab.angle;
    const desired=grab.initialAngle+Math.atan2(Math.sin(difference),Math.cos(difference))
      -(charm.railAngle-grab.initialRail)*.42;
    const next=THREE.MathUtils.clamp(desired,-charm.grabLimit,charm.grabLimit);
    const elapsed=Math.max(.012,(event.timeStamp-grab.time)/1000);
    const velocity=THREE.MathUtils.clamp((next-charm.angle)/elapsed,-4.8,4.8);
    charm.angle=next;
    charm.speed=THREE.MathUtils.lerp(charm.speed,velocity,.64);
    grab.time=event.timeStamp;
    poseCharm(charm);
    settleWithoutMotion=true;
    canvas.style.cursor='grabbing';
    requestRender();
  });
  function drop(event){
    if(!grab||event.pointerId!==grab.id)return;
    const {charm,moved,time,id}=grab;
    grab=null;
    canvas.style.cursor=active?'grab':'default';
    if(canvas.hasPointerCapture(id))canvas.releasePointerCapture(id);
    const released=event.type==='pointerup';
    if(moved){
      const delay=Math.max(0,(event.timeStamp-time)/1000);
      charm.speed=released&&!reduced.matches?charm.speed*Math.exp(-14*delay):0;
      charm.coast=reduced.matches?0:1;
      settleWithoutMotion=true;
    }
    const next=released&&event.pointerType!=='touch'?hitId(event):null;
    select(next);
    if(released&&!moved)onActivate(charm.id);
    requestRender();
  }
  canvas.addEventListener('pointerup',drop);
  canvas.addEventListener('pointercancel',drop);
  canvas.addEventListener('lostpointercapture',drop);

  const observer=new ResizeObserver(resize);
  observer.observe(stage);
  resize();
  onReady();
  document.addEventListener('visibilitychange',()=>{
    if(!document.hidden){last=0;requestRender();}
  });
  window.addEventListener('pagehide',()=>{
    cancelAnimationFrame(frame);
    observer.disconnect();
    renderer.dispose();
    environment?.dispose();
  });

  return (previewStage, buttons, options) => mountPreviewCharms(previewStage, buttons, charms, options);
}


function previewSilhouettePoints(model) {
  // Support vertices are enough to track the visible bounds when a charm rolls.
  const directions = [];
  for (const x of [-1, 0, 1]) for (const y of [-1, 0, 1]) for (const z of [-1, 0, 1]) {
    if (x || y || z) directions.push(new THREE.Vector3(x, y, z));
  }
  const scores = new Float64Array(directions.length).fill(-Infinity);
  const points = directions.map(() => new THREE.Vector3());
  const vertex = new THREE.Vector3();
  model.updateMatrixWorld(true);
  model.traverseVisible(mesh => {
    if (!mesh.isMesh) return;
    const positions = mesh.geometry.attributes.position;
    for (let i = 0; i < positions.count; i++) {
      vertex.fromBufferAttribute(positions, i).applyMatrix4(mesh.matrixWorld);
      for (let j = 0; j < directions.length; j++) {
        const score = vertex.dot(directions[j]);
        if (score <= scores[j]) continue;
        scores[j] = score;
        points[j].copy(vertex);
      }
    }
  });
  return points;
}

function mountPreviewCharms(stage, buttons, charms, { solo = false } = {}) {
  const scene = new THREE.Scene();
  const fieldOfView = 42;
  const camera = new THREE.PerspectiveCamera(fieldOfView, 1, .1, 2000);
  let cameraDistance;
  let renderer;
  let environment;
  let software = false;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0xffffff, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = .92;
    const generator = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    environment = generator.fromScene(room, .05);
    scene.environment = environment.texture;
    scene.environmentIntensity = 1.04;
    room.dispose();
    generator.dispose();
    const light = new THREE.DirectionalLight('#fffaf3', 1.42);
    light.position.set(-80, 110, 150);
    scene.add(light);
  } catch {
    renderer?.dispose();
    software = true;
    renderer = createTrophyCanvas(THREE, stage, scene, camera, true);
  }
  renderer.domElement.setAttribute('aria-hidden', 'true');
  stage.append(renderer.domElement);
  stage.parentElement.classList.add(solo ? 'has-hero-model' : 'models-ready');

  const tilt = {
    sber: [.03, .17, -.22], april: [.08, -.12, -.77], kart: [.50, -.53, -.13],
    hmi: [.13, -.15, .55], trophy: [.09, -.12, .23], star: [.12, .15, -.15],
  };
  const views = buttons.map(button => {
    const id = button.dataset.charm;
    const original = charms.find(charm => charm.id === id);
    const model = original.body.clone(true);
    model.position.set(0, 0, 0);
    model.scale.setScalar(1);
    model.rotation.set(...tilt[id]);
    const bounds = new THREE.Box3().setFromObject(model, !solo);
    const size = bounds.getSize(new THREE.Vector3());
    model.position.copy(bounds.getCenter(new THREE.Vector3()).negate());
    const silhouette = solo ? null : previewSilhouettePoints(model);
    const anchor = solo ? null : document.createElement('span');
    if (anchor) {
      anchor.className = 'preview-charm-center';
      anchor.setAttribute('aria-hidden', 'true');
      Object.assign(anchor.style, { position:'absolute', left:'50%', top:'50%', pointerEvents:'none' });
      button.append(anchor);
    }
    const holder = new THREE.Group();
    holder.add(model);
    scene.add(holder);
    button.addEventListener('pointerenter', () => { hovered = id; requestPaint(); });
    button.addEventListener('pointerleave', () => { hovered = null; requestPaint(); });
    button.addEventListener('focus', () => { hovered = id; requestPaint(); });
    button.addEventListener('blur', () => { hovered = null; requestPaint(); });
    return { id, button, holder, size, silhouette, anchor };
  });

  let active;
  let hovered;
  let frame = 0;
  let paintUntil = 0;
  let lastPaint = -Infinity;
  let lastWidth = 0;
  let lastHeight = 0;
  const observer = new ResizeObserver(requestPaint);
  observer.observe(stage);

  function requestPaint() {
    if (!frame) frame = requestAnimationFrame(paint);
  }
  const projected = new THREE.Vector3();
  function centerSilhouette(holder, points, projection, targetX, targetY, areaWidth, areaHeight, width, height) {
    for (let pass = 0; pass < 2; pass++) {
      holder.updateMatrixWorld(true);
      let left = Infinity, right = -Infinity, top = Infinity, bottom = -Infinity;
      for (const point of points) {
        projected.copy(point).applyMatrix4(holder.matrixWorld).project(camera);
        const x = (1 + projected.x) * width / 2;
        const y = (1 - projected.y) * height / 2;
        left = Math.min(left, x); right = Math.max(right, x);
        top = Math.min(top, y); bottom = Math.max(bottom, y);
      }
      if (pass === 0) {
        const fit = Math.min(1, areaWidth * .72 / (right - left), areaHeight * .74 / (bottom - top));
        if (fit < .995) {
          holder.scale.multiplyScalar(fit);
          continue;
        }
      }
      holder.position.x += (targetX - (left + right) / 2) * projection;
      holder.position.y -= (targetY - (top + bottom) / 2) * projection;
      if (pass === 0 && Math.max(Math.abs(targetX - (left + right) / 2), Math.abs(targetY - (top + bottom) / 2)) < .65) break;
    }
  }

  function paint(now) {
    frame = 0;
    if (software && now - lastPaint < 32 && now < paintUntil) {
      requestPaint();
      return;
    }
    lastPaint = now;
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    if (!width || !height) return;
    if (width !== lastWidth || height !== lastHeight) {
      lastWidth = width;
      lastHeight = height;
      cameraDistance = height / (2 * Math.tan(THREE.MathUtils.degToRad(fieldOfView / 2)));
      camera.aspect = width / height;
      // The preview has a shallow scene. Tight clipping planes preserve depth
      // precision for the print on the acrylic, even at desktop sizes.
      camera.near = cameraDistance * .15;
      camera.far = cameraDistance * 3;
      camera.position.set(width / 2, -height / 2, cameraDistance);
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld(true);
      renderer.setSize(width, height, false);
    }
    const stageBounds = stage.getBoundingClientRect();
    const scaleX = width / stageBounds.width;
    const scaleY = height / stageBounds.height;
    for (const { id, button, holder, size, silhouette, anchor } of views) {
      holder.visible = !solo || id === active;
      if (!holder.visible) continue;
      const bounds = button.getBoundingClientRect();
      const areaWidth = bounds.width * scaleX;
      const areaHeight = bounds.height * scaleY;
      const center = anchor?.getBoundingClientRect();
      const x = ((center?.left ?? bounds.left + bounds.width / 2) - stageBounds.left) * scaleX;
      const y = ((center?.top ?? bounds.top + bounds.height / 2) - stageBounds.top) * scaleY;

      // The DOM handles the projected hit areas. The meshes have real camera depth.
      const prominence = solo ? 1 : THREE.MathUtils.clamp((button.offsetWidth / width - .17) / .22, 0, 1);
      const planeZ = (button.offsetTop + button.offsetHeight / 2 + height * .023) *
        Math.sin(THREE.MathUtils.degToRad(26)) - width * .126;
      const depth = solo ? 0 : planeZ + width * (.09 * prominence - .08 * (1 - prominence));
      const projection = (cameraDistance - depth) / cameraDistance;
      const isHovered = id === hovered;
      const norm = Math.min(areaWidth * (solo ? .82 : .64) / size.x, areaHeight * (solo ? .85 : .66) / size.y);
      const wrapProgress = button.classList.contains('wheel-jump') ? Number(getComputedStyle(button).opacity) : 1;
      holder.visible = wrapProgress > .04;
      const emphasis = 1 + .10 * prominence + (isHovered ? .11 : 0);
      holder.scale.setScalar(norm * projection * emphasis * Math.max(.18, wrapProgress));
      holder.position.set(width / 2 + (x - width / 2) * projection,
        -height / 2 - (y - height / 2) * projection, depth);
      holder.rotation.x = solo ? 0 : .27 * (1 - prominence);
      holder.rotation.y = (solo ? 0 : (x / width - .42) * .32 * (1 - prominence)) + (isHovered ? .20 : 0);
      const roll = solo ? 0 : (x / width - .37) * .46;
      holder.rotation.z = roll + (isHovered ? .05 : 0);
      if (silhouette && holder.visible) centerSilhouette(holder, silhouette, projection, x, y, areaWidth, areaHeight, width, height);
    }
    if (software) renderer.render([0, 159, 150], .31, false, .72);
    else renderer.render(scene, camera);
    if (now < paintUntil) requestPaint();
  }

  window.addEventListener('pagehide', () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    renderer.dispose();
    environment?.dispose();
  }, { once: true });
  return (id, duration = 0) => {
    active = id;
    paintUntil = performance.now() + duration + 45;
    requestPaint();
  };
}
