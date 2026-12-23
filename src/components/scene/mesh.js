// All solid parts share a single interleaved buffer. Coordinates are in model space.
export const palette = { ink:0x122e54, edge:0x38587c, blue:0x135bbd, sky:0x70aeef,
  ice:0xd8e9fd, white:0xf9fcff, silver:0xb4c8df, teal:0x138b93, gold:0xe9af54 }

export function geometry(quality) {
  const vertices = []
  const {sin,cos,PI} = Math
  let transform = p => p
  function group(x,y,z,angle,draw,tilt=0,yaw=0) {
    const parent = transform
    transform = ([a,b,c]) => {
      const u = a*cos(angle)-b*sin(angle), v = a*sin(angle)+b*cos(angle)
      const w = c*cos(tilt)+v*sin(tilt)
      return parent([x+u*cos(yaw)+w*sin(yaw), y+v*cos(tilt)-c*sin(tilt), z+w*cos(yaw)-u*sin(yaw)])
    }
    draw()
    transform = parent
  }
  function face(a,b,c,d,color,gloss=.22) {
    const u=b.map((v,i)=>v-a[i]),v=c.map((n,i)=>n-a[i])
    const n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]]
    const length=Math.hypot(...n)
    if(!length)return
    const data=[...n.map(k=>k/length),(color>>16)/255,((color>>8)&255)/255,(color&255)/255,gloss]
    for(const p of d?[a,b,c,a,c,d]:[a,b,c]) vertices.push(...p,...data)
  }
  function box(x,y,z,w,h,depth,color,r=.045,gloss=.2) {
    r=Math.min(r,w*.499,h*.499)
    const bevel=Math.min(depth*.28,r*.55,.035)
    const steps=quality===0?1:quality===1?3:5
    function ring(d,inset) {
      const points=[]
      for(let i=0;i<4;i++) for(let k=0;k<=steps;k++){
        const angle=(i+k/steps)*PI/2
        points.push(transform([x+(i===0||i===3?1:-1)*(w/2-r)+(r-inset)*cos(angle),
          y+(i<2?1:-1)*(h/2-r)+(r-inset)*sin(angle),z+d]))
      }
      return points
    }
    const back=ring(-depth/2,0), rim=ring(depth/2-bevel,0), front=ring(depth/2,bevel)
    const center=transform([x,y,z+depth/2]),bottom=transform([x,y,z-depth/2])
    for(let i=0;i<front.length;i++){
      const j=(i+1)%front.length
      face(center,front[i],front[j],null,color,gloss)
      face(bottom,back[j],back[i],null,color,gloss)
      face(back[i],back[j],rim[j],rim[i],color,gloss)
      face(rim[i],rim[j],front[j],front[i],color,.65)
    }
  }
  function hoop(x,y,z,r,t,color){
    const point=(a,b)=>transform([x+(r+t*cos(b))*cos(a),y+(r+t*cos(b))*sin(a),z+t*sin(b)])
    const count=[24,40,64][quality],sides=[6,10,14][quality]
    for(let i=0;i<count;i++)for(let j=0;j<sides;j++){
      const a=2*PI*i/count,b=2*PI*j/sides,u=a+2*PI/count,v=b+2*PI/sides
      face(point(a,b),point(u,b),point(u,v),point(a,v),color,.9)
    }
  }
  function bar(x,y,z,w,h,c){box(x,y,z,w,h,.036,c,h/2)}
  return {vertices,box,group,hoop,bar,quality,...palette}
}
