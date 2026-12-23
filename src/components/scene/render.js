import { geometry } from './mesh'

const vertex = `
attribute vec3 point, normal, paint;
attribute float gloss;
uniform vec4 camera;
varying vec3 surface;
void main(){
  float x=camera.x,y=camera.y;
  mat3 rotation=mat3(cos(x),0.,-sin(x),0.,1.,0.,sin(x),0.,cos(x))
    *mat3(1.,0.,0.,0.,cos(y),sin(y),0.,-sin(y),cos(y));
  vec3 p=rotation*point;
  vec3 n=rotation*normal;
  vec3 sun=normalize(vec3(-.38,.72,.64));
  vec3 eye=normalize(vec3(0.,0.,11.)-p);
  float light=.71+.38*max(dot(n,sun),0.)+.10*n.y;
  float spec=pow(max(dot(n,normalize(sun+eye)),0.),32.)*gloss;
  float rim=pow(1.-max(0.,dot(n,eye)),4.)*.12;
  surface=paint*light+vec3(spec)+vec3(.60,.82,1.)*rim;
  gl_Position=vec4(p.x*camera.z,p.y*camera.w,-p.z,11.-p.z);
}`
const fragment = `
precision mediump float;
varying vec3 surface;
void main(){gl_FragColor=vec4(surface,1.);}`

export function mount(canvas, model, kind, fallback) {
  const gl=canvas.getContext('webgl',{alpha:true,antialias:true,powerPreference:'low-power'})
  if(!gl) return fallback()
  const program=gl.createProgram(),buffer=gl.createBuffer()
  const host=canvas.parentElement
  const limited=navigator.connection?.saveData || navigator.hardwareConcurrency<=2 || navigator.deviceMemory<=2
  let level=limited?0:gl.getParameter(gl.MAX_TEXTURE_SIZE)>=8192 && navigator.hardwareConcurrency>=6?2:1
  let size=0, frame=0, visible=false, stopped=false, last=0, slow=0
  let x=-.24,y=.17,tx=0,ty=0, start=0
  const camera={location:null,sx:1,sy:1}
  function resize(){
    const w=host.clientWidth,h=host.clientHeight
    if(!w||!h)return
    const ratio=Math.min(devicePixelRatio,[.85,1.25,1.75][level],1100/w)
    canvas.width=Math.round(w*ratio)
    canvas.height=Math.round(h*ratio)
    gl.viewport(0,0,canvas.width,canvas.height)
    camera.sy=Math.min(5.0,3.22*w/h)
    camera.sx=camera.sy*h/w
    schedule()
  }
  function upload(){
    const mesh=geometry(level)
    model(mesh,kind)
    size=mesh.vertices.length/10
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(mesh.vertices),gl.STATIC_DRAW)
    host.dataset.quality=['low','standard','high'][level]
    canvas.dataset.triangles=String(size/3)
    resize()
  }
  function schedule(){
    if(!stopped && visible && !document.hidden && !frame)frame=requestAnimationFrame(draw)
  }
  function draw(time){
    frame=0
    if(stopped||!visible||document.hidden)return
    if(!start)start=time
    const delta=last?time-last:16
    last=time
    if(delta>48)slow++
    else slow=Math.max(0,slow-1)
    if(slow>=6){
      if(level===0){fail();return}
      level--
      slow=0
      upload()
    }
    const ease=1-Math.exp(-Math.min(64,delta)/95)
    x+=(tx-x)*ease
    y+=(ty-y)*ease
    const entrance=level===0?0:Math.max(0,1-(time-start)/650)**3
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
    gl.uniform4f(camera.location,x-entrance*.13,y,camera.sx,camera.sy)
    gl.drawArrays(gl.TRIANGLES,0,size)
    host.dataset.ready='true'
    if(entrance||Math.abs(x-tx)+Math.abs(y-ty)>.001)schedule()
    else last=0
  }
  function move(e){
    if(level===0||e.pointerType==='touch')return
    const r=host.getBoundingClientRect()
    tx=((e.clientX-r.left)/r.width-.5)*.36
    ty=((e.clientY-r.top)/r.height-.5)*.24
    schedule()
  }
  function reset(){tx=ty=0;schedule()}
  function visibility(){
    if(visible&&!document.hidden)schedule()
    else {cancelAnimationFrame(frame);frame=last=0}
  }
  const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;visibility()})
  const ro=new ResizeObserver(resize)
  function dispose(){
    if(stopped)return
    stopped=true
    cancelAnimationFrame(frame)
    io.disconnect()
    ro.disconnect()
    host.removeEventListener('pointermove',move)
    host.removeEventListener('pointerleave',reset)
    document.removeEventListener('visibilitychange',visibility)
    canvas.removeEventListener('webglcontextlost',fail)
    gl.deleteBuffer(buffer)
    gl.deleteProgram(program)
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    delete host.dataset.ready
    delete host.dataset.quality
  }
  function fail(){dispose();fallback()}
  try {
    for(const [type,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
      const shader=gl.createShader(type)
      gl.shaderSource(shader,src)
      gl.compileShader(shader)
      gl.attachShader(program,shader)
      gl.deleteShader(shader)
    }
    gl.linkProgram(program)
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Shader unavailable')
    gl.useProgram(program)
    gl.enable(gl.DEPTH_TEST)
    gl.enable(gl.CULL_FACE)
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer)
    for(const [name,count,offset] of [['point',3,0],['normal',3,12],['paint',3,24],['gloss',1,36]]){
      const index=gl.getAttribLocation(program,name)
      gl.enableVertexAttribArray(index)
      gl.vertexAttribPointer(index,count,gl.FLOAT,false,40,offset)
    }
    camera.location=gl.getUniformLocation(program,'camera')
    if(!level)x=y=0
    upload()
    io.observe(host)
    ro.observe(host)
    document.addEventListener('visibilitychange',visibility)
    canvas.addEventListener('webglcontextlost',fail)
    host.addEventListener('pointermove',move)
    host.addEventListener('pointerleave',reset)
    return dispose
  } catch {fail()}
}
