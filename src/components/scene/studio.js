export default function studio(m,kind){
  const {box,bar,hoop,group,white,sky,ink,ice,blue,silver,gold,teal}=m
  if(kind==='library'){
    for(const sign of [-1,1]){
      group(sign*1.12,0,0,0,()=>{
        box(0,0,-.23,2.36,3.14,.23,blue,.1)
        box(0,0,-.04,2.21,2.96,.23,ice,.07)
        box(0,0,.13,2.18,2.94,.12,white,.06)
        bar(-.22,1.03,.215,1.18,.14,blue)
        for(let i=0;i<7;i++)bar(-.06-i%3*.06,.62-i*.24,.21,1.6-i%3*.12,.06,silver)
        if(sign===1)box(.62,.84,.28,.25,1.56,.09,gold,.03)
      },-.18,-sign*.25)
    }
  }else if(kind==='contact'){
    for(const sign of [-1,1])group(sign*.78,-sign*.6,sign*.54,sign*.045,()=>{
      const paint=sign===1?blue:white
      box(0,0,0,3.06,1.53,.29,paint,.32)
      group(sign*.95,-.66,0,.78,()=>box(0,0,0,.5,.5,.22,paint,.05))
      if(sign===1)for(let i=-1;i<=1;i++)box(.55*i,0,.2,.28,.28,.13,ice,.14)
      else {bar(0,.2,.18,2.08,.11,ink);bar(-.26,-.2,.18,1.56,.1,sky)}
    },-.08,sign*.31)
  }else if(kind==='pricing'){
    for(let i=-1;i<=1;i++)group(i*1.64,-Math.abs(i)*.16,i===0?.42:-.18,0,()=>{
      box(0,0,0,1.47,2.85,.23,i?white:blue,.14)
      bar(-.14,1,.16,.72,.16,i?ink:white)
      for(let j=0;j<4;j++)bar(-.04,.52-j*.31,.155,.97,.085,i?silver:ice)
      bar(0,-.97,.17,1.02,.31,i?blue:white)
    },-.09,i*.22)
  }else if(kind==='profile'){
    group(-.31,0,0,.06,()=>{
      box(0,0,0,3.87,2.71,.25,white,.21)
      box(-1,0,.2,1.38,1.95,.12,ice,.13)
      box(-1,.26,.29,.63,.63,.22,blue,.31)
      box(-1,-.45,.3,1.09,.59,.24,ink,.28)
      for(let i=0;i<4;i++)bar(.79,.66-.38*i,.17,i?.99:1.57,.1,i?sky:ink)
    },-.12,-.32)
  }else{
    group(-.45,.03,-.34,.06,()=>{
      box(0,0,0,3.93,3.08,.23,white,.15)
      box(0,.45,.18,3.48,1.72,.13,ice,.08)
      hoop(-.53,.46,.36,.51,.14,blue)
      box(.49,.47,.32,.88,.88,.31,gold,.42)
      for(const [i,c] of [ink,blue,teal,sky,gold].entries())box(-1.38+.64*i,-.95,.2,.5,.51,.19,c,.045)
    },-.06,-.22)
    group(1.63,-.34,.58,0,()=>{
      box(0,0,0,1.32,2.08,1.12,blue,.05)
      box(0,.12,0,1.34,.76,1.14,white,.015)
      bar(0,.11,.6,.73,.08,ink)
    },.24,.53)
  }
}
