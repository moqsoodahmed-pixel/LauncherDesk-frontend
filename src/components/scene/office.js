export default function office(m,kind){
  const {box,hoop,group,white,blue,sky,ink,ice,silver,teal}=m
  group(0,-.4,0,0,()=>{
    box(0,-.53,0,4.26,.26,3.23,white,.09)
    box(0,.59,-1.46,4.19,2,.14,ice)
    box(-2,.59,0,.14,2,3.02,sky)
    for(let i=0;i<3;i++)box(-1.22+i*1.2,.73,-1.34,1.08,1.33,.08,white)
    box(-.2,.27,.06,2.98,.16,1.1,blue)
    for(const s of [-1,1])box(s*1.26-.2,-.08,.07,.14,.68,.88,ink)
    for(let i=0;i<2;i++){
      const x=-.9+i*1.4
      box(x,.74,-.2,.92,.62,.12,ink)
      box(x,.74,-.13,.83,.51,.03,sky)
      box(x,.39,-.18,.15,.23,.11,silver)
      box(x,-.07,.96,.74,.17,.61,teal,.08)
      box(x,.28,1.24,.74,.79,.14,ink,.07)
      box(x,-.29,.96,.13,.34,.12,silver)
    }
  },.48,-.56)
  if(kind==='address'){
    hoop(1.53,.96,.7,.5,.2,blue)
    group(1.53,.43,.7,.785,()=>box(0,0,0,.63,.63,.28,blue,.09))
  }
}
