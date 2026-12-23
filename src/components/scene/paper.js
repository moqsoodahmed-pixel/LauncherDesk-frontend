export default function paper(m,kind){
  const {box,bar,hoop,group,white,blue,sky,ink,ice,silver,gold,teal,quality}=m
  const folder=kind==='formation'||kind==='agreement'
  group(-.62,.08,-.28,.09,()=>{
    box(0,0,0,3.03,3.51,.18,ink,.14)
    if(folder)box(-.73,1.77,0,1.38,.31,.14,blue,.11)
    box(.04,.03,.14,2.83,3.32,.1,sky,.07)
    group(.1,.05,.27,-.11,()=>{
      box(0,0,0,2.62,3.18,.11,white,.07)
      bar(-.37,1.19,.08,1.23,.15,ink)
      bar(-.1,.87,.08,1.77,.075,sky)
      for(let i=0;i<(quality?5:3);i++){
        const y=.46-i*.36
        box(-.9,y,.085,.22,.22,.05,i<2?blue:ice,.04)
        if(i<2){
          group(-.94,y,.13,-.8,()=>bar(0,0,0,.078,.035,white))
          group(-.86,y+.019,.13,.85,()=>bar(0,0,0,.15,.035,white))
        }
        bar(.11-i%2*.16,y,.078,1.52-i%2*.32,.073,silver)
      }
    })
    if(folder){
      box(0,-.99,.47,3.04,1.38,.14,blue,.13)
      bar(-.68,-.67,.56,.85,.1,sky)
    }
  },-.14,-.28)
  if(kind==='formation'){
    group(1.34,-.33,.55,0,()=>{
      box(-.25,0,0,1.16,2.43,.92,blue,.06)
      box(.58,-.36,0,.77,1.71,.85,ink,.05)
      for(let i=0;i<4;i++)for(let j=0;j<3;j++){
        box(-.58+j*.32,.86-i*.4,.47,.16,.23,.06,ice,.02)
        if(j<2)box(.42+j*.31,.18-i*.35,.44,.16,.19,.05,sky,.02)
      }
      box(0,-1.25,0,2.48,.21,1.45,white,.07)
    },.2,.41)
  }else if(kind==='agreement'){
    group(1.04,-.1,.84,-.56,()=>{
      box(0,0,0,.29,3.12,.25,ink,.135,.76)
      for(const y of [-1.44,.58,1.49])box(0,y,0,.31,.085,.27,gold,.04,.85)
      box(.05,1,.14,.055,.78,.07,gold,.026)
      box(0,-1.66,0,.13,.33,.14,gold,.058)
    },.08,.16)
  }else if(kind==='stamp'){
    hoop(.95,.31,.64,.64,.135,silver)
    box(.95,-.59,.64,1.93,1.63,.57,blue,.18)
    hoop(.95,-.46,.94,.135,.061,white)
    bar(.95,-.71,.95,.1,.37,white)
  }else{
    group(1.12,-.33,.73,-.13,()=>{
      box(0,0,0,1.88,2.56,.28,kind==='filing'?blue:ink,.2)
      box(0,.81,.16,1.53,.5,.06,ice,.06)
      bar(.25,.8,.21,.65,.081,kind==='filing'?blue:teal)
      for(let i=0;i<4;i++)for(let j=0;j<4;j++)
        box(-.56+j*.37,.28-i*.37,.205,.29,.28,.14,j===3?gold:i===0?sky:white,.07)
    },-.17,.28)
  }
}
