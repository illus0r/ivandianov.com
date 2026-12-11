---
date: 2026-12-11
draft: false
---
Here's a trick with `sqrt(abs(x/(1.-x)))` used for ray direction

::: glsl editor collapsed
float i,d,e=1.;
vec2 uv = (FC.xy*2.-r)/r.y;
// #define F(x) pow(abs(x/(1.-x)),pow(fract(t),2.))
#define F(x) sqrt(abs(x/(1.-x)))
vec3 p,pI,rd=normalize(vec3(uv,1.-F(length(uv))));
for(;i++<99.&&e>.001;){
  pI=p=rd*d;
  p.z-=2.-t;
  float s,ss=2.,j=0.;
  p++;
  for(;j++<4.;){
    p=mod(p+1.,2.)-1.;
    p*=s=1.4/dot(p,p);
    ss*=s;
  }
  d+=e=(length(p)-1.)/ss;
}
o+=13./i;
:::
