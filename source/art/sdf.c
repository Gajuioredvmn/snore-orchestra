// 曲面雕塑：一串基本形做平滑加減、刻紋、上色
#include <math.h>
#include <string.h>
typedef struct{int t,op,mir,pad;float k,ck;float m[12];float p[12];float c[3];float w;}Op;
static inline float mn(float a,float b){return a<b?a:b;} static inline float mx(float a,float b){return a>b?a:b;}
static inline float cl(float x,float a,float b){return x<a?a:x>b?b:x;}
static float hash(int x,int y,int z){unsigned h=x*374761393u+y*668265263u+z*2147483647u; h=(h^(h>>13))*1274126177u; return ((h^(h>>16))&0xffff)/65535.f;}
static float vnoise(float x,float y,float z){int X=floorf(x),Y=floorf(y),Z=floorf(z);float u=x-X,v=y-Y,w=z-Z;u=u*u*(3-2*u);v=v*v*(3-2*v);w=w*w*(3-2*w);
 #define H(a,b,c) hash(X+a,Y+b,Z+c)
 float a=H(0,0,0)*(1-u)+H(1,0,0)*u,b=H(0,1,0)*(1-u)+H(1,1,0)*u,c=H(0,0,1)*(1-u)+H(1,0,1)*u,d=H(0,1,1)*(1-u)+H(1,1,1)*u;return ((a*(1-v)+b*v)*(1-w)+(c*(1-v)+d*v)*w)*2-1;}
static float prim(const Op*o,float x,float y,float z){
 const float*p=o->p; float q0,q1,q2,d;
 switch(o->t){
 case 0:{ // 橢球
  float a=x/p[0],b=y/p[1],c=z/p[2];float k0=sqrtf(a*a+b*b+c*c),k1=sqrtf(a*a/(p[0]*p[0])+b*b/(p[1]*p[1])+c*c/(p[2]*p[2]));return k1>1e-6f?k0*(k0-1)/k1:-mn(p[0],mn(p[1],p[2]));}
 case 1:{ // 圓錐膠囊 沿 y 0..h 半徑 r1 r2
  float h=p[0],r1=p[1],r2=p[2];float qx=sqrtf(x*x+z*z),qy=y;float b=(r1-r2)/h;b=cl(b,-.999f,.999f);float a=sqrtf(1-b*b);float k=-b*qx+a*qy;if(k<0)return sqrtf(qx*qx+qy*qy)-r1;if(k>a*h)return sqrtf(qx*qx+(qy-h)*(qy-h))-r2;return qx*a+qy*b-r1;}
 case 2:{ // 圓角盒
  q0=fabsf(x)-p[0]+p[3];q1=fabsf(y)-p[1]+p[3];q2=fabsf(z)-p[2]+p[3];float a=mx(q0,0),b=mx(q1,0),c=mx(q2,0);return sqrtf(a*a+b*b+c*c)+mn(mx(q0,mx(q1,q2)),0)-p[3];}
 case 3:{ // 環（xy 平面）橢圓 主徑 p0 p1 管徑 p2（近似） p3=z 壓扁
  float a=x/p[0],b=y/p[1];float l=sqrtf(a*a+b*b)+1e-6f;float g=sqrtf(a*a/(p[0]*p[0])+b*b/(p[1]*p[1]))/l;d=(l-1)/mx(g,1e-6f);float zz=z/(p[3]>0?p[3]:1);return sqrtf(d*d+zz*zz)-p[2];}
 case 4:{ // 圓柱 沿 y 半高 p1 半徑 p0 圓角 p2
  q0=sqrtf(x*x+z*z)-p[0]+p[2];q1=fabsf(y)-p[1]+p[2];float a=mx(q0,0),b=mx(q1,0);return sqrtf(a*a+b*b)+mn(mx(q0,q1),0)-p[2];}
 case 5:{ // 二次貝茲管 A B C  r0 r1 r2
  float ax=p[0],ay=p[1],az=p[2],bx=p[3],by=p[4],bz=p[5],cx=p[6],cy=p[7],cz=p[8];float best=1e9;
  float t0=0;for(int i=0;i<=8;i++){float t=i/8.f,s=1-t;float X=s*s*ax+2*s*t*bx+t*t*cx-x,Y=s*s*ay+2*s*t*by+t*t*cy-y,Z=s*s*az+2*s*t*bz+t*t*cz-z;float e=X*X+Y*Y+Z*Z;if(e<best){best=e;t0=t;}}
  float lo=mx(t0-.125f,0),hi=mn(t0+.125f,1);for(int i=0;i<9;i++){float a=lo+(hi-lo)*.382f,b=lo+(hi-lo)*.618f;float ea,eb;{float t=a,s=1-t;float X=s*s*ax+2*s*t*bx+t*t*cx-x,Y=s*s*ay+2*s*t*by+t*t*cy-y,Z=s*s*az+2*s*t*bz+t*t*cz-z;ea=X*X+Y*Y+Z*Z;}{float t=b,s=1-t;float X=s*s*ax+2*s*t*bx+t*t*cx-x,Y=s*s*ay+2*s*t*by+t*t*cy-y,Z=s*s*az+2*s*t*bz+t*t*cz-z;eb=X*X+Y*Y+Z*Z;}if(ea<eb)hi=b;else lo=a;}
  float t=(lo+hi)*.5f,s=1-t;float X=s*s*ax+2*s*t*bx+t*t*cx-x,Y=s*s*ay+2*s*t*by+t*t*cy-y,Z=s*s*az+2*s*t*bz+t*t*cz-z;float r=s*s*p[9]+2*s*t*p[10]+t*t*p[11];return sqrtf(X*X+Y*Y+Z*Z)-r;}
 case 6: return y; // 半空間 y<0
 case 7: return p[0]*vnoise(x*p[1],y*p[1],z*p[1]); // 起伏
 case 8:{ // 橢球殼
  float a=x/p[0],b=y/p[1],c=z/p[2];float k0=sqrtf(a*a+b*b+c*c),k1=sqrtf(a*a/(p[0]*p[0])+b*b/(p[1]*p[1])+c*c/(p[2]*p[2]));d=k1>1e-6f?k0*(k0-1)/k1:-p[0];return fabsf(d)-p[3];}
 case 9:return p[0];
 }return 1e9;}
static inline float evalp(const Op*O,int n,float x,float y,float z,float*C){
 float D=1e9;float cr=.8f,cg=.8f,cb=.8f;
 for(int i=0;i<n;i++){const Op*o=O+i;float X=o->mir?fabsf(x):x;const float*m=o->m;
  float a=m[0]*X+m[1]*y+m[2]*z+m[3],b=m[4]*X+m[5]*y+m[6]*z+m[7],c=m[8]*X+m[9]*y+m[10]*z+m[11];float d=prim(o,a,b,c)*o->w;float k=o->k;
  switch(o->op){
  case 0:{float D0=D;float h=k>0?cl(.5f+.5f*(D-d)/k,0,1):(d<D?1.f:0.f);float nd=D*(1-h)+d*h-(k>0?k*h*(1-h):0);if(D>1e8){nd=d;h=1;}D=nd;if(C){float hh=D0>1e8?1.f:(o->ck>0?cl(.5f+.5f*(D0-d)/o->ck,0,1):h);cr+=(o->c[0]-cr)*hh;cg+=(o->c[1]-cg)*hh;cb+=(o->c[2]-cb)*hh;}break;}
  case 1:{float D0=D;float h=k>0?cl(.5f-.5f*(D+d)/k,0,1):(-d>D?1.f:0.f);D=D*(1-h)+(-d)*h+(k>0?k*h*(1-h):0);if(C&&o->ck>=0){float hh=o->ck>0?cl(.5f-.5f*(D0+d)/o->ck,0,1):h;cr+=(o->c[0]-cr)*hh;cg+=(o->c[1]-cg)*hh;cb+=(o->c[2]-cb)*hh;}break;}
  case 2:{float h=k>0?cl(.5f-.5f*(D-d)/k,0,1):(d>D?1.f:0.f);h=k>0?cl(.5f-.5f*(D-d)/k,0,1):h;D=D*(1-h)+d*h+(k>0?k*h*(1-h):0);break;}
  case 3:{if(C){float h=cl(.5f-d/mx(o->ck,1e-4f),0,1);h=h*h*(3-2*h)*k;cr+=(o->c[0]-cr)*h;cg+=(o->c[1]-cg)*h;cb+=(o->c[2]-cb)*h;}break;}
  case 4:{float e=mx(d,0)/o->ck;float g=expf(-e*e);D+=k*g;if(C&&o->c[0]>=0){g*=o->p[11]>0&&o->t!=5?o->p[11]:.5f;cr+=(o->c[0]-cr)*g;cg+=(o->c[1]-cg)*g;cb+=(o->c[2]-cb)*g;}break;}
  case 5:{float e=mx(d,0)/o->ck;D-=k*expf(-e*e);break;}
  case 6:D+=d;break;
  }}
 if(C){C[0]=cr;C[1]=cg;C[2]=cb;}return D;}
void sdf_pts(const Op*O,int n,const float*P,int N,float*D,float*C){for(int i=0;i<N;i++)D[i]=evalp(O,n,P[i*3],P[i*3+1],P[i*3+2],C?C+i*3:0);}
// 只在表面附近的小塊細算
void sdf_grid(const Op*O,int n,const float*o,float h,int nx,int ny,int nz,float*V){int B=6;for(int bx=0;bx<nx;bx+=B)for(int by=0;by<ny;by+=B)for(int bz=0;bz<nz;bz+=B){
  float cx=o[0]+(bx+B*.5f)*h,cy=o[1]+(by+B*.5f)*h,cz=o[2]+(bz+B*.5f)*h;float d=evalp(O,n,cx,cy,cz,0);float R=B*h*.87f*1.9f+h*2;int far=fabsf(d)>R;
  for(int x=bx;x<bx+B&&x<nx;x++)for(int y=by;y<by+B&&y<ny;y++)for(int z=bz;z<bz+B&&z<nz;z++)V[(x*(size_t)ny+y)*nz+z]=far?d:evalp(O,n,o[0]+x*h,o[1]+y*h,o[2]+z*h,0);}}
void sdf_proj(const Op*O,int n,float*P,int N,float*Nr,float e,int it){for(int i=0;i<N;i++){float*p=P+i*3;float g[3];for(int k=0;k<=it;k++){float d=evalp(O,n,p[0],p[1],p[2],0);
   g[0]=evalp(O,n,p[0]+e,p[1],p[2],0)-evalp(O,n,p[0]-e,p[1],p[2],0);g[1]=evalp(O,n,p[0],p[1]+e,p[2],0)-evalp(O,n,p[0],p[1]-e,p[2],0);g[2]=evalp(O,n,p[0],p[1],p[2]+e,0)-evalp(O,n,p[0],p[1],p[2]-e,0);
   float l=sqrtf(g[0]*g[0]+g[1]*g[1]+g[2]*g[2])+1e-9f;if(k<it){float s=cl(d/(l/(2*e)),-e*4,e*4);for(int j=0;j<3;j++)p[j]-=g[j]/l*s*.9f;}else for(int j=0;j<3;j++)Nr[i*3+j]=g[j]/l;}}}
void sdf_ao(const Op*O,int n,const float*P,const float*Nr,int N,float r,float*A){for(int i=0;i<N;i++){float s=0,w=1,t=0;for(int k=1;k<=5;k++){float h=r*k/5.f;float d=evalp(O,n,P[i*3]+Nr[i*3]*h,P[i*3+1]+Nr[i*3+1]*h,P[i*3+2]+Nr[i*3+2]*h,0);s+=w*mx(0,h-d)/h;t+=w;w*=.75f;}A[i]=cl(1-s/t*1.15f,0,1);}}
