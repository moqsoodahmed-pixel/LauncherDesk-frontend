export default function device(m,kind){
  const {box,bar,group,white,sky,blue,ink,edge,ice,silver,teal,quality}=m
  function phone(x,y,z,angle,accent){
    group(x,y,z,angle,()=>{
      box(0,0,0,1.59,3.14,.24,edge,.25,.62)
      box(0,0,.128,1.53,3.08,.055,ink,.23)
      box(0,0,.166,1.4,2.94,.036,white,.2)
      bar(0,1.33,.2,.46,.1,ink)
      box(0,.69,.2,1.18,.85,.05,accent,.11)
      bar(-.18,.81,.24,.61,.077,white)
      bar(-.11,.58,.24,.76,.05,ice)
      for(let i=0;i<3;i++){
        box(-.4,-i*.34,.21,.25,.22,.05,i===1?teal:sky,.07)
        bar(.15,-i*.34,.2,.64,.069,silver)
      }
      bar(0,-1.14,.21,1,.18,accent)
    },-.08,angle*2)
  }
  if(kind==='mobile'){
    phone(-1.17,.03,-.6,.16,ink)
    phone(.44,.07,.36,-.09,blue)
    group(1.68,-.53,.98,.055,()=>{
      box(0,0,0,1.53,1.01,.16,white,.13)
      for(let i=0;i<3;i++)bar(-.18+i*.08,.23-.22*i,.1,.81+.16*i,.09,[blue,sky,silver][i])
    })
    return
  }
  group(-.35,.16,-.18,0,()=>{
    box(0,0,0,4.55,2.97,.19,ink,.16,.58)
    box(0,0,.1,4.32,2.72,.05,ice,.07)
    box(0,-.1,.15,4.16,2.29,.055,white,.05)
    for(let i=0;i<3;i++)box(-1.9+i*.17,1.2,.17,.09,.09,.04,[blue,sky,teal][i],.045)
    bar(.16,1.2,.16,2.54,.11,white)
    box(-1.13,.06,.23,1.54,1.5,.1,blue,.1)
    for(const s of [-1,1]) for(const d of [-1,1])
      group(-1.13+s*.37,.06+d*.12,.3,-s*d*.72,()=>bar(0,0,0,.38,.076,white))
    group(-1.13,.06,.3,-.27,()=>bar(0,0,0,.07,.78,sky))
    for(let i=0;i<3;i++)bar(.77-.08*i,.53-i*.29,.21,1.62-.16*i,.11,i?sky:ink)
    bar(.36,-.47,.22,.84,.26,blue)
    group(0,-1.49,.64,0,()=>{
      box(0,0,0,4.78,.15,1.75,silver,.064,.7)
      if(quality)for(let i=0;i<4;i++)box(0,.08,-.58+i*.2,3.95,.026,.15,edge,.01)
      box(0,.08,.52,1.32,.02,.5,ice,.01)
    })
  },.22,-.24)
  phone(1.95,-.38,.85,-.07,teal)
}
