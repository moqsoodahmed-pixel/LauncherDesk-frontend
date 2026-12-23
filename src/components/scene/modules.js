export default function modules(m,kind){
  const {box,bar,group,white,blue,ice,sky,ink,teal,silver,quality}=m
  const ai=kind==='automation'
  group(0,0,0,0,()=>{
    box(0,0,-.5,4.81,3.17,.21,ice,.25)
    for(const i of [-1,1])for(const j of [-1,1]){
      const x=i*1.68,y=j*.9
      bar(x*.71,y,-.31,1.37,.08,sky)
      box(i*.52,y*.5,-.31,.085,1,.06,sky)
      box(x,y,-.11,1.17,.92,.39,white,.15)
      box(x-.22,y+.12,.13,.32,.32,.11,i===j?teal:blue,.08)
      bar(x+.2,y+.12,.12,.31,.09,sky)
      bar(x,y-.21,.11,.79,.071,silver)
    }
    box(0,0,.12,1.58,1.58,.62,ink,.2)
    box(0,0,.5,1.35,1.35,.23,blue,.12)
    if(ai){
      for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)
        box(i*.33,j*.33,.66,.23,.23,.11,i===j?white:sky,.06)
      if(quality)for(let i=-2;i<=2;i++)for(const s of [-1,1])
        box(s*.83,i*.23,.18,.24,.089,.08,silver,.038)
    }else{
      for(const s of [-1,1])for(const d of [-1,1])
        box(s*.26,d*.26,.68,.42,.42,.18,d===s?white:sky,.08)
    }
  },.42,-.35)
}
