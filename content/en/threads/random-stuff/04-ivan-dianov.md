---
date: 2026-12-12
draft: false
---

::: glsl editor collapsed

#define col(c) (cos((c+vec3(1,2,3)))*.5+.5)
vec2 uv=(FC.xy)/r+m*2.-1.,U=uv,r2,sz;
uv.x=fract(uv.x*1.5+floor(uv.y*1.5)/12.);
uv.y=fract(uv.y*1.5);
// uv-=.5;
// uv*=2.;
// uv+=.5;
// if(fract(uv)!=uv)discard;
int id=int(uv.x*12.);
uv.x=fract(uv.x*12.);

uv=uv*2.-1.;

float sd;
switch(id){
  case 0: // I
    sd=abs(uv.x+uv.y*.5);
    break;
  case 1: // V
    sd=abs(abs(uv.x)-uv.y*.5-.5);
    break;
  case 2: // A
    sd=abs(abs(uv.x)+uv.y*.5-.5);
    break;
  case 3: // N
    sd=abs(uv.x+uv.y);
    sd = min(sd, abs(abs(uv.x)-1.));
    break;
  case 4: // SPACE
    sd = abs(abs(uv.x)-1.);
    break;
    
  case 5: // D
    // sd=(length(vec2(uv.x*.5+.5,uv.y)))-1.;
    // sd=(length(vec2(uv.x+1.,uv.y)))-1.;
    // sd=(length(vec2(uv.x+.5,uv.y)))-1.;
    // sd = max(sd, -(uv.x+.5));
    // sd=abs(sd);
    
    // r2 = r;
    // r2.x/=10.;
    // vec2 uv2=uv;
    // if(r2.x<r2.y){
    //   uv*=r2/min(r2.x,r2.y);
    //   uv.x+=1.;
    //   sz = vec2(0,(r2.y-r2.x*2.)/r2.x);//max(vec2(0),vec2(1,-1)*(1.-r2.y/r2.x));
    //   uv-=clamp(uv,-sz,sz);
    //   uv.x=max(uv.x,0.);
    //   sd = abs(length(uv)-2.);
    //   sd = min(sd, uv.x);
    //   uv=uv2;
    // }
    r2 = r;
    r2.x/=10.;
    vec2 uv2=uv;
    if(r2.x<r2.y){
      uv*=r2/min(r2.x,r2.y);
      sz = vec2(0,(r2.y-r2.x)/r2.x);
      uv-=clamp(uv,-sz,sz);
      uv.x=max(uv.x,0.);
      sd = abs(length(uv)-1.);
      uv=uv2;
      sd = min(sd, abs(uv.x+1.));
    }
    else{
      uv*=r2/min(r2.x,r2.y);
      sz = vec2((r2.x-r2.y)/r2.y,0);
      uv-=clamp(uv,-sz,sz);
      uv.x=max(uv.x,0.);
      sd = abs(length(uv)-1.);
      uv=uv2;
      sd = min(sd, abs(uv.x+1.));
    }
    uv=uv2;
    
    
    break;
  case 6: // I
    sd=abs(uv.x+uv.y*.5);
    break;
  case 7: // A
    sd=abs(abs(uv.x)+uv.y*.5-.5);
    break;
  case 8: // N
    sd=abs(uv.x+uv.y);
    sd = min(sd, abs(abs(uv.x)-1.));
    break;
  case 9: // O
    // sd=abs(length(vec2(uv.x,uv.y))-1.);
    r2 = r;
    r2.x/=10.;
    // uv=uv*2.-1.;
    uv*=r2/min(r2.x,r2.y);
    sz = max(vec2(0),vec2(1,-1)*(r2.x-r2.y)/min(r2.x,r2.y));
    uv-=clamp(uv,-sz,sz);
    sd = abs(length(uv)-1.);

    
    break;
  case 10: // V
    sd=abs(abs(uv.x)-uv.y*.5-.5);
    break;
  case 11: // SPACE
    sd=abs((uv.x)-uv.y*.5+1.5);
    sd = min(sd, abs(uv.x-2.+uv.y/2.));
    break;
}

// float v=1.+sin(t*100.);
// v*=.1*pow(.5+.5*sin(t*4.-U.x),20.);
// o+=fract(sd-t);
o.rgb+=(col(sd*3.-t+U.x*8.));


// float i,d,e=1.;
// uv = vec2(U.x,sd/20.);
// vec3 p,pI,rd=normalize(vec3(uv,1));
// for(;i++<99.&&e>.0001;){
//   pI=p=rd*d;
//   p.z-=2.-t;
//   float s,ss=2.,j=0.;
//   p++;
//   for(;j++<16.;){
//     p=mod(p+1.,2.)-1.;
//     p*=s=1.4/dot(p,p);
//     ss*=s;
//   }
//   d+=e=(length(p)-1.)/ss;
// }
// o*=13./i/sd;


:::
