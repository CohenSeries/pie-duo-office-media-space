var Vl="180";var Wl=0,Ka=1,Xl=2;var Qa=1,ql=2,qi=3,G=0,Pi=1,x=2,ds=0,fr=1,ja=2,to=3,eo=4,Yl=5,Zs=100,Zl=101,Jl=102,$l=103,Kl=104,Ql=200,jl=201,tc=202,ec=203,nc=204,ic=205,sc=206,rc=207,ac=208,oc=209,lc=210,cc=211,hc=212,uc=213,dc=214,Qr=0,jr=1,ta=2,pr=3,ea=4,na=5,ia=6,sa=7,fc=0,pc=1,mc=2,ss=0,gc=1,_c=2,xc=3,ze=4,vc=5,yc=6,Mc=7;var Js=301,bs=302,j=303,ra=304,mr=306,fe=1000,Ve=1001,We=1002,C=1003,ee=1004;var te=1005;var f=1006,Ae=1007;var w=1008;var o=1009,Sc=1010,bc=1011,gr=1012,no=1013,$s=1014,y=1015,_=1016,io=1017,so=1018,Ks=1020,Me=35902,Ie=35899,Ec=1021,me=1022,v=1023,aa=1026,_r=1027,Q=1028,ro=1029,H=1030,ao=1031;var oo=1033,ne=33776,z=33777,ie=33778,ge=33779,Te=35840,lo=35841,se=35842,ye=35843,Re=36196,_e=37492,Ee=37496,V=37808,co=37809,ho=37810,uo=37811,re=37812,fo=37813,po=37814,mo=37815,go=37816,_o=37817,xo=37818,vo=37819,yo=37820,Mo=37821,oe=36492,So=36494,Be=36495,De=36283,Le=36284,Pe=36285,Fe=36286;var ot=2300,qe=2301;var at=0,ke=1,xe=2;var Tc=3201;var Ac=0,wc=1,F="",h="srgb",A="srgb-linear",bo="linear",si="srgb";var Rc=512,Cc=513,Ic=514,Eo=515,Pc=516,Lc=517,Dc=518,Uc=519;var To="300 es",Ao=2000;class fs{addEventListener(ht,ut){if(this._listeners===void 0)this._listeners={};let dt=this._listeners;if(dt[ht]===void 0)dt[ht]=[];if(dt[ht].indexOf(ut)===-1)dt[ht].push(ut)}hasEventListener(ht,ut){let dt=this._listeners;if(dt===void 0)return!1;return dt[ht]!==void 0&&dt[ht].indexOf(ut)!==-1}removeEventListener(ht,ut){let dt=this._listeners;if(dt===void 0)return;let ft=dt[ht];if(ft!==void 0){let pt=ft.indexOf(ut);if(pt!==-1)ft.splice(pt,1)}}dispatchEvent(ht){let ut=this._listeners;if(ut===void 0)return;let dt=ut[ht.type];if(dt!==void 0){ht.target=this;let ft=dt.slice(0);for(let pt=0,mt=ft.length;pt<mt;pt++)ft[pt].call(this,ht);ht.target=null}}}var Mi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rl=1234567,ur=Math.PI/180,Ss=180/Math.PI;function Hi(){let ht=Math.random()*4294967295|0,ut=Math.random()*4294967295|0,dt=Math.random()*4294967295|0,ft=Math.random()*4294967295|0;return(Mi[ht&255]+Mi[ht>>8&255]+Mi[ht>>16&255]+Mi[ht>>24&255]+"-"+Mi[ut&255]+Mi[ut>>8&255]+"-"+Mi[ut>>16&15|64]+Mi[ut>>24&255]+"-"+Mi[dt&63|128]+Mi[dt>>8&255]+"-"+Mi[dt>>16&255]+Mi[dt>>24&255]+Mi[ft&255]+Mi[ft>>8&255]+Mi[ft>>16&255]+Mi[ft>>24&255]).toLowerCase()}function Yn(ht,ut,dt){return Math.max(ut,Math.min(dt,ht))}function wo(ht,ut){return(ht%ut+ut)%ut}function Dh(ht,ut,dt,ft,pt){return ft+(ht-ut)*(pt-ft)/(dt-ut)}function Uh(ht,ut,dt){if(ht!==ut)return(dt-ht)/(ut-ht);else return 0}function dr(ht,ut,dt){return(1-dt)*ht+dt*ut}function Nh(ht,ut,dt,ft){return dr(ht,ut,1-Math.exp(-dt*ft))}function Fh(ht,ut=1){return ut-Math.abs(wo(ht,ut*2)-ut)}function Oh(ht,ut,dt){if(ht<=ut)return 0;if(ht>=dt)return 1;return ht=(ht-ut)/(dt-ut),ht*ht*(3-2*ht)}function Bh(ht,ut,dt){if(ht<=ut)return 0;if(ht>=dt)return 1;return ht=(ht-ut)/(dt-ut),ht*ht*ht*(ht*(ht*6-15)+10)}function zh(ht,ut){return ht+Math.floor(Math.random()*(ut-ht+1))}function kh(ht,ut){return ht+Math.random()*(ut-ht)}function Hh(ht){return ht*(0.5-Math.random())}function Gh(ht){if(ht!==void 0)rl=ht;let ut=rl+=1831565813;return ut=Math.imul(ut^ut>>>15,ut|1),ut^=ut+Math.imul(ut^ut>>>7,ut|61),((ut^ut>>>14)>>>0)/4294967296}function Vh(ht){return ht*ur}function Wh(ht){return ht*Ss}function Xh(ht){return(ht&ht-1)===0&&ht!==0}function qh(ht){return Math.pow(2,Math.ceil(Math.log(ht)/Math.LN2))}function Yh(ht){return Math.pow(2,Math.floor(Math.log(ht)/Math.LN2))}function Zh(ht,ut,dt,ft,pt){let{cos:mt,sin:gt}=Math,_t=mt(dt/2),xt=gt(dt/2),vt=mt((ut+ft)/2),yt=gt((ut+ft)/2),Mt=mt((ut-ft)/2),St=gt((ut-ft)/2),Tt=mt((ft-ut)/2),Rt=gt((ft-ut)/2);switch(pt){case"XYX":ht.set(_t*yt,xt*Mt,xt*St,_t*vt);break;case"YZY":ht.set(xt*St,_t*yt,xt*Mt,_t*vt);break;case"ZXZ":ht.set(xt*Mt,xt*St,_t*yt,_t*vt);break;case"XZX":ht.set(_t*yt,xt*Rt,xt*Tt,_t*vt);break;case"YXY":ht.set(xt*Tt,_t*yt,xt*Rt,_t*vt);break;case"ZYZ":ht.set(xt*Rt,xt*Tt,_t*yt,_t*vt);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+pt)}}function ki(ht,ut){switch(ut.constructor){case Float32Array:return ht;case Uint32Array:return ht/4294967295;case Uint16Array:return ht/65535;case Uint8Array:return ht/255;case Int32Array:return Math.max(ht/2147483647,-1);case Int16Array:return Math.max(ht/32767,-1);case Int8Array:return Math.max(ht/127,-1);default:throw Error("Invalid component type.")}}function jn(ht,ut){switch(ut.constructor){case Float32Array:return ht;case Uint32Array:return Math.round(ht*4294967295);case Uint16Array:return Math.round(ht*65535);case Uint8Array:return Math.round(ht*255);case Int32Array:return Math.round(ht*2147483647);case Int16Array:return Math.round(ht*32767);case Int8Array:return Math.round(ht*127);default:throw Error("Invalid component type.")}}var lt={DEG2RAD:ur,RAD2DEG:Ss,generateUUID:Hi,clamp:Yn,euclideanModulo:wo,mapLinear:Dh,inverseLerp:Uh,lerp:dr,damp:Nh,pingpong:Fh,smoothstep:Oh,smootherstep:Bh,randInt:zh,randFloat:kh,randFloatSpread:Hh,seededRandom:Gh,degToRad:Vh,radToDeg:Wh,isPowerOfTwo:Xh,ceilPowerOfTwo:qh,floorPowerOfTwo:Yh,setQuaternionFromProperEuler:Zh,normalize:jn,denormalize:ki};class s{constructor(ht=0,ut=0){s.prototype.isVector2=!0,this.x=ht,this.y=ut}get width(){return this.x}set width(ht){this.x=ht}get height(){return this.y}set height(ht){this.y=ht}set(ht,ut){return this.x=ht,this.y=ut,this}setScalar(ht){return this.x=ht,this.y=ht,this}setX(ht){return this.x=ht,this}setY(ht){return this.y=ht,this}setComponent(ht,ut){switch(ht){case 0:this.x=ut;break;case 1:this.y=ut;break;default:throw Error("index is out of range: "+ht)}return this}getComponent(ht){switch(ht){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+ht)}}clone(){return new this.constructor(this.x,this.y)}copy(ht){return this.x=ht.x,this.y=ht.y,this}add(ht){return this.x+=ht.x,this.y+=ht.y,this}addScalar(ht){return this.x+=ht,this.y+=ht,this}addVectors(ht,ut){return this.x=ht.x+ut.x,this.y=ht.y+ut.y,this}addScaledVector(ht,ut){return this.x+=ht.x*ut,this.y+=ht.y*ut,this}sub(ht){return this.x-=ht.x,this.y-=ht.y,this}subScalar(ht){return this.x-=ht,this.y-=ht,this}subVectors(ht,ut){return this.x=ht.x-ut.x,this.y=ht.y-ut.y,this}multiply(ht){return this.x*=ht.x,this.y*=ht.y,this}multiplyScalar(ht){return this.x*=ht,this.y*=ht,this}divide(ht){return this.x/=ht.x,this.y/=ht.y,this}divideScalar(ht){return this.multiplyScalar(1/ht)}applyMatrix3(ht){let ut=this.x,dt=this.y,ft=ht.elements;return this.x=ft[0]*ut+ft[3]*dt+ft[6],this.y=ft[1]*ut+ft[4]*dt+ft[7],this}min(ht){return this.x=Math.min(this.x,ht.x),this.y=Math.min(this.y,ht.y),this}max(ht){return this.x=Math.max(this.x,ht.x),this.y=Math.max(this.y,ht.y),this}clamp(ht,ut){return this.x=Yn(this.x,ht.x,ut.x),this.y=Yn(this.y,ht.y,ut.y),this}clampScalar(ht,ut){return this.x=Yn(this.x,ht,ut),this.y=Yn(this.y,ht,ut),this}clampLength(ht,ut){let dt=this.length();return this.divideScalar(dt||1).multiplyScalar(Yn(dt,ht,ut))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(ht){return this.x*ht.x+this.y*ht.y}cross(ht){return this.x*ht.y-this.y*ht.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(ht){let ut=Math.sqrt(this.lengthSq()*ht.lengthSq());if(ut===0)return Math.PI/2;let dt=this.dot(ht)/ut;return Math.acos(Yn(dt,-1,1))}distanceTo(ht){return Math.sqrt(this.distanceToSquared(ht))}distanceToSquared(ht){let ut=this.x-ht.x,dt=this.y-ht.y;return ut*ut+dt*dt}manhattanDistanceTo(ht){return Math.abs(this.x-ht.x)+Math.abs(this.y-ht.y)}setLength(ht){return this.normalize().multiplyScalar(ht)}lerp(ht,ut){return this.x+=(ht.x-this.x)*ut,this.y+=(ht.y-this.y)*ut,this}lerpVectors(ht,ut,dt){return this.x=ht.x+(ut.x-ht.x)*dt,this.y=ht.y+(ut.y-ht.y)*dt,this}equals(ht){return ht.x===this.x&&ht.y===this.y}fromArray(ht,ut=0){return this.x=ht[ut],this.y=ht[ut+1],this}toArray(ht=[],ut=0){return ht[ut]=this.x,ht[ut+1]=this.y,ht}fromBufferAttribute(ht,ut){return this.x=ht.getX(ut),this.y=ht.getY(ut),this}rotateAround(ht,ut){let dt=Math.cos(ut),ft=Math.sin(ut),pt=this.x-ht.x,mt=this.y-ht.y;return this.x=pt*dt-mt*ft+ht.x,this.y=pt*ft+mt*dt+ht.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class L{constructor(ht=0,ut=0,dt=0,ft=1){this.isQuaternion=!0,this._x=ht,this._y=ut,this._z=dt,this._w=ft}static slerpFlat(ht,ut,dt,ft,pt,mt,gt){let _t=dt[ft+0],xt=dt[ft+1],vt=dt[ft+2],yt=dt[ft+3],Mt=pt[mt+0],St=pt[mt+1],Tt=pt[mt+2],Rt=pt[mt+3];if(gt===0){ht[ut+0]=_t,ht[ut+1]=xt,ht[ut+2]=vt,ht[ut+3]=yt;return}if(gt===1){ht[ut+0]=Mt,ht[ut+1]=St,ht[ut+2]=Tt,ht[ut+3]=Rt;return}if(yt!==Rt||_t!==Mt||xt!==St||vt!==Tt){let Ct=1-gt,bt=_t*Mt+xt*St+vt*Tt+yt*Rt,Et=bt>=0?1:-1,Ot=1-bt*bt;if(Ot>Number.EPSILON){let Ut=Math.sqrt(Ot),Ht=Math.atan2(Ut,bt*Et);Ct=Math.sin(Ct*Ht)/Ut,gt=Math.sin(gt*Ht)/Ut}let It=gt*Et;if(_t=_t*Ct+Mt*It,xt=xt*Ct+St*It,vt=vt*Ct+Tt*It,yt=yt*Ct+Rt*It,Ct===1-gt){let Ut=1/Math.sqrt(_t*_t+xt*xt+vt*vt+yt*yt);_t*=Ut,xt*=Ut,vt*=Ut,yt*=Ut}}ht[ut]=_t,ht[ut+1]=xt,ht[ut+2]=vt,ht[ut+3]=yt}static multiplyQuaternionsFlat(ht,ut,dt,ft,pt,mt){let gt=dt[ft],_t=dt[ft+1],xt=dt[ft+2],vt=dt[ft+3],yt=pt[mt],Mt=pt[mt+1],St=pt[mt+2],Tt=pt[mt+3];return ht[ut]=gt*Tt+vt*yt+_t*St-xt*Mt,ht[ut+1]=_t*Tt+vt*Mt+xt*yt-gt*St,ht[ut+2]=xt*Tt+vt*St+gt*Mt-_t*yt,ht[ut+3]=vt*Tt-gt*yt-_t*Mt-xt*St,ht}get x(){return this._x}set x(ht){this._x=ht,this._onChangeCallback()}get y(){return this._y}set y(ht){this._y=ht,this._onChangeCallback()}get z(){return this._z}set z(ht){this._z=ht,this._onChangeCallback()}get w(){return this._w}set w(ht){this._w=ht,this._onChangeCallback()}set(ht,ut,dt,ft){return this._x=ht,this._y=ut,this._z=dt,this._w=ft,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(ht){return this._x=ht.x,this._y=ht.y,this._z=ht.z,this._w=ht.w,this._onChangeCallback(),this}setFromEuler(ht,ut=!0){let{_x:dt,_y:ft,_z:pt,_order:mt}=ht,{cos:gt,sin:_t}=Math,xt=gt(dt/2),vt=gt(ft/2),yt=gt(pt/2),Mt=_t(dt/2),St=_t(ft/2),Tt=_t(pt/2);switch(mt){case"XYZ":this._x=Mt*vt*yt+xt*St*Tt,this._y=xt*St*yt-Mt*vt*Tt,this._z=xt*vt*Tt+Mt*St*yt,this._w=xt*vt*yt-Mt*St*Tt;break;case"YXZ":this._x=Mt*vt*yt+xt*St*Tt,this._y=xt*St*yt-Mt*vt*Tt,this._z=xt*vt*Tt-Mt*St*yt,this._w=xt*vt*yt+Mt*St*Tt;break;case"ZXY":this._x=Mt*vt*yt-xt*St*Tt,this._y=xt*St*yt+Mt*vt*Tt,this._z=xt*vt*Tt+Mt*St*yt,this._w=xt*vt*yt-Mt*St*Tt;break;case"ZYX":this._x=Mt*vt*yt-xt*St*Tt,this._y=xt*St*yt+Mt*vt*Tt,this._z=xt*vt*Tt-Mt*St*yt,this._w=xt*vt*yt+Mt*St*Tt;break;case"YZX":this._x=Mt*vt*yt+xt*St*Tt,this._y=xt*St*yt+Mt*vt*Tt,this._z=xt*vt*Tt-Mt*St*yt,this._w=xt*vt*yt-Mt*St*Tt;break;case"XZY":this._x=Mt*vt*yt-xt*St*Tt,this._y=xt*St*yt-Mt*vt*Tt,this._z=xt*vt*Tt+Mt*St*yt,this._w=xt*vt*yt+Mt*St*Tt;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+mt)}if(ut===!0)this._onChangeCallback();return this}setFromAxisAngle(ht,ut){let dt=ut/2,ft=Math.sin(dt);return this._x=ht.x*ft,this._y=ht.y*ft,this._z=ht.z*ft,this._w=Math.cos(dt),this._onChangeCallback(),this}setFromRotationMatrix(ht){let ut=ht.elements,dt=ut[0],ft=ut[4],pt=ut[8],mt=ut[1],gt=ut[5],_t=ut[9],xt=ut[2],vt=ut[6],yt=ut[10],Mt=dt+gt+yt;if(Mt>0){let St=0.5/Math.sqrt(Mt+1);this._w=0.25/St,this._x=(vt-_t)*St,this._y=(pt-xt)*St,this._z=(mt-ft)*St}else if(dt>gt&&dt>yt){let St=2*Math.sqrt(1+dt-gt-yt);this._w=(vt-_t)/St,this._x=0.25*St,this._y=(ft+mt)/St,this._z=(pt+xt)/St}else if(gt>yt){let St=2*Math.sqrt(1+gt-dt-yt);this._w=(pt-xt)/St,this._x=(ft+mt)/St,this._y=0.25*St,this._z=(_t+vt)/St}else{let St=2*Math.sqrt(1+yt-dt-gt);this._w=(mt-ft)/St,this._x=(pt+xt)/St,this._y=(_t+vt)/St,this._z=0.25*St}return this._onChangeCallback(),this}setFromUnitVectors(ht,ut){let dt=ht.dot(ut)+1;if(dt<0.00000001)if(dt=0,Math.abs(ht.x)>Math.abs(ht.z))this._x=-ht.y,this._y=ht.x,this._z=0,this._w=dt;else this._x=0,this._y=-ht.z,this._z=ht.y,this._w=dt;else this._x=ht.y*ut.z-ht.z*ut.y,this._y=ht.z*ut.x-ht.x*ut.z,this._z=ht.x*ut.y-ht.y*ut.x,this._w=dt;return this.normalize()}angleTo(ht){return 2*Math.acos(Math.abs(Yn(this.dot(ht),-1,1)))}rotateTowards(ht,ut){let dt=this.angleTo(ht);if(dt===0)return this;let ft=Math.min(1,ut/dt);return this.slerp(ht,ft),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(ht){return this._x*ht._x+this._y*ht._y+this._z*ht._z+this._w*ht._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let ht=this.length();if(ht===0)this._x=0,this._y=0,this._z=0,this._w=1;else ht=1/ht,this._x=this._x*ht,this._y=this._y*ht,this._z=this._z*ht,this._w=this._w*ht;return this._onChangeCallback(),this}multiply(ht){return this.multiplyQuaternions(this,ht)}premultiply(ht){return this.multiplyQuaternions(ht,this)}multiplyQuaternions(ht,ut){let{_x:dt,_y:ft,_z:pt,_w:mt}=ht,{_x:gt,_y:_t,_z:xt,_w:vt}=ut;return this._x=dt*vt+mt*gt+ft*xt-pt*_t,this._y=ft*vt+mt*_t+pt*gt-dt*xt,this._z=pt*vt+mt*xt+dt*_t-ft*gt,this._w=mt*vt-dt*gt-ft*_t-pt*xt,this._onChangeCallback(),this}slerp(ht,ut){if(ut===0)return this;if(ut===1)return this.copy(ht);let dt=this._x,ft=this._y,pt=this._z,mt=this._w,gt=mt*ht._w+dt*ht._x+ft*ht._y+pt*ht._z;if(gt<0)this._w=-ht._w,this._x=-ht._x,this._y=-ht._y,this._z=-ht._z,gt=-gt;else this.copy(ht);if(gt>=1)return this._w=mt,this._x=dt,this._y=ft,this._z=pt,this;let _t=1-gt*gt;if(_t<=Number.EPSILON){let St=1-ut;return this._w=St*mt+ut*this._w,this._x=St*dt+ut*this._x,this._y=St*ft+ut*this._y,this._z=St*pt+ut*this._z,this.normalize(),this}let xt=Math.sqrt(_t),vt=Math.atan2(xt,gt),yt=Math.sin((1-ut)*vt)/xt,Mt=Math.sin(ut*vt)/xt;return this._w=mt*yt+this._w*Mt,this._x=dt*yt+this._x*Mt,this._y=ft*yt+this._y*Mt,this._z=pt*yt+this._z*Mt,this._onChangeCallback(),this}slerpQuaternions(ht,ut,dt){return this.copy(ht).slerp(ut,dt)}random(){let ht=2*Math.PI*Math.random(),ut=2*Math.PI*Math.random(),dt=Math.random(),ft=Math.sqrt(1-dt),pt=Math.sqrt(dt);return this.set(ft*Math.sin(ht),ft*Math.cos(ht),pt*Math.sin(ut),pt*Math.cos(ut))}equals(ht){return ht._x===this._x&&ht._y===this._y&&ht._z===this._z&&ht._w===this._w}fromArray(ht,ut=0){return this._x=ht[ut],this._y=ht[ut+1],this._z=ht[ut+2],this._w=ht[ut+3],this._onChangeCallback(),this}toArray(ht=[],ut=0){return ht[ut]=this._x,ht[ut+1]=this._y,ht[ut+2]=this._z,ht[ut+3]=this._w,ht}fromBufferAttribute(ht,ut){return this._x=ht.getX(ut),this._y=ht.getY(ut),this._z=ht.getZ(ut),this._w=ht.getW(ut),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(ht){return this._onChangeCallback=ht,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class e{constructor(ht=0,ut=0,dt=0){e.prototype.isVector3=!0,this.x=ht,this.y=ut,this.z=dt}set(ht,ut,dt){if(dt===void 0)dt=this.z;return this.x=ht,this.y=ut,this.z=dt,this}setScalar(ht){return this.x=ht,this.y=ht,this.z=ht,this}setX(ht){return this.x=ht,this}setY(ht){return this.y=ht,this}setZ(ht){return this.z=ht,this}setComponent(ht,ut){switch(ht){case 0:this.x=ut;break;case 1:this.y=ut;break;case 2:this.z=ut;break;default:throw Error("index is out of range: "+ht)}return this}getComponent(ht){switch(ht){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+ht)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(ht){return this.x=ht.x,this.y=ht.y,this.z=ht.z,this}add(ht){return this.x+=ht.x,this.y+=ht.y,this.z+=ht.z,this}addScalar(ht){return this.x+=ht,this.y+=ht,this.z+=ht,this}addVectors(ht,ut){return this.x=ht.x+ut.x,this.y=ht.y+ut.y,this.z=ht.z+ut.z,this}addScaledVector(ht,ut){return this.x+=ht.x*ut,this.y+=ht.y*ut,this.z+=ht.z*ut,this}sub(ht){return this.x-=ht.x,this.y-=ht.y,this.z-=ht.z,this}subScalar(ht){return this.x-=ht,this.y-=ht,this.z-=ht,this}subVectors(ht,ut){return this.x=ht.x-ut.x,this.y=ht.y-ut.y,this.z=ht.z-ut.z,this}multiply(ht){return this.x*=ht.x,this.y*=ht.y,this.z*=ht.z,this}multiplyScalar(ht){return this.x*=ht,this.y*=ht,this.z*=ht,this}multiplyVectors(ht,ut){return this.x=ht.x*ut.x,this.y=ht.y*ut.y,this.z=ht.z*ut.z,this}applyEuler(ht){return this.applyQuaternion(al.setFromEuler(ht))}applyAxisAngle(ht,ut){return this.applyQuaternion(al.setFromAxisAngle(ht,ut))}applyMatrix3(ht){let ut=this.x,dt=this.y,ft=this.z,pt=ht.elements;return this.x=pt[0]*ut+pt[3]*dt+pt[6]*ft,this.y=pt[1]*ut+pt[4]*dt+pt[7]*ft,this.z=pt[2]*ut+pt[5]*dt+pt[8]*ft,this}applyNormalMatrix(ht){return this.applyMatrix3(ht).normalize()}applyMatrix4(ht){let ut=this.x,dt=this.y,ft=this.z,pt=ht.elements,mt=1/(pt[3]*ut+pt[7]*dt+pt[11]*ft+pt[15]);return this.x=(pt[0]*ut+pt[4]*dt+pt[8]*ft+pt[12])*mt,this.y=(pt[1]*ut+pt[5]*dt+pt[9]*ft+pt[13])*mt,this.z=(pt[2]*ut+pt[6]*dt+pt[10]*ft+pt[14])*mt,this}applyQuaternion(ht){let ut=this.x,dt=this.y,ft=this.z,{x:pt,y:mt,z:gt,w:_t}=ht,xt=2*(mt*ft-gt*dt),vt=2*(gt*ut-pt*ft),yt=2*(pt*dt-mt*ut);return this.x=ut+_t*xt+mt*yt-gt*vt,this.y=dt+_t*vt+gt*xt-pt*yt,this.z=ft+_t*yt+pt*vt-mt*xt,this}project(ht){return this.applyMatrix4(ht.matrixWorldInverse).applyMatrix4(ht.projectionMatrix)}unproject(ht){return this.applyMatrix4(ht.projectionMatrixInverse).applyMatrix4(ht.matrixWorld)}transformDirection(ht){let ut=this.x,dt=this.y,ft=this.z,pt=ht.elements;return this.x=pt[0]*ut+pt[4]*dt+pt[8]*ft,this.y=pt[1]*ut+pt[5]*dt+pt[9]*ft,this.z=pt[2]*ut+pt[6]*dt+pt[10]*ft,this.normalize()}divide(ht){return this.x/=ht.x,this.y/=ht.y,this.z/=ht.z,this}divideScalar(ht){return this.multiplyScalar(1/ht)}min(ht){return this.x=Math.min(this.x,ht.x),this.y=Math.min(this.y,ht.y),this.z=Math.min(this.z,ht.z),this}max(ht){return this.x=Math.max(this.x,ht.x),this.y=Math.max(this.y,ht.y),this.z=Math.max(this.z,ht.z),this}clamp(ht,ut){return this.x=Yn(this.x,ht.x,ut.x),this.y=Yn(this.y,ht.y,ut.y),this.z=Yn(this.z,ht.z,ut.z),this}clampScalar(ht,ut){return this.x=Yn(this.x,ht,ut),this.y=Yn(this.y,ht,ut),this.z=Yn(this.z,ht,ut),this}clampLength(ht,ut){let dt=this.length();return this.divideScalar(dt||1).multiplyScalar(Yn(dt,ht,ut))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(ht){return this.x*ht.x+this.y*ht.y+this.z*ht.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(ht){return this.normalize().multiplyScalar(ht)}lerp(ht,ut){return this.x+=(ht.x-this.x)*ut,this.y+=(ht.y-this.y)*ut,this.z+=(ht.z-this.z)*ut,this}lerpVectors(ht,ut,dt){return this.x=ht.x+(ut.x-ht.x)*dt,this.y=ht.y+(ut.y-ht.y)*dt,this.z=ht.z+(ut.z-ht.z)*dt,this}cross(ht){return this.crossVectors(this,ht)}crossVectors(ht,ut){let{x:dt,y:ft,z:pt}=ht,{x:mt,y:gt,z:_t}=ut;return this.x=ft*_t-pt*gt,this.y=pt*mt-dt*_t,this.z=dt*gt-ft*mt,this}projectOnVector(ht){let ut=ht.lengthSq();if(ut===0)return this.set(0,0,0);let dt=ht.dot(this)/ut;return this.copy(ht).multiplyScalar(dt)}projectOnPlane(ht){return Sa.copy(this).projectOnVector(ht),this.sub(Sa)}reflect(ht){return this.sub(Sa.copy(ht).multiplyScalar(2*this.dot(ht)))}angleTo(ht){let ut=Math.sqrt(this.lengthSq()*ht.lengthSq());if(ut===0)return Math.PI/2;let dt=this.dot(ht)/ut;return Math.acos(Yn(dt,-1,1))}distanceTo(ht){return Math.sqrt(this.distanceToSquared(ht))}distanceToSquared(ht){let ut=this.x-ht.x,dt=this.y-ht.y,ft=this.z-ht.z;return ut*ut+dt*dt+ft*ft}manhattanDistanceTo(ht){return Math.abs(this.x-ht.x)+Math.abs(this.y-ht.y)+Math.abs(this.z-ht.z)}setFromSpherical(ht){return this.setFromSphericalCoords(ht.radius,ht.phi,ht.theta)}setFromSphericalCoords(ht,ut,dt){let ft=Math.sin(ut)*ht;return this.x=ft*Math.sin(dt),this.y=Math.cos(ut)*ht,this.z=ft*Math.cos(dt),this}setFromCylindrical(ht){return this.setFromCylindricalCoords(ht.radius,ht.theta,ht.y)}setFromCylindricalCoords(ht,ut,dt){return this.x=ht*Math.sin(ut),this.y=dt,this.z=ht*Math.cos(ut),this}setFromMatrixPosition(ht){let ut=ht.elements;return this.x=ut[12],this.y=ut[13],this.z=ut[14],this}setFromMatrixScale(ht){let ut=this.setFromMatrixColumn(ht,0).length(),dt=this.setFromMatrixColumn(ht,1).length(),ft=this.setFromMatrixColumn(ht,2).length();return this.x=ut,this.y=dt,this.z=ft,this}setFromMatrixColumn(ht,ut){return this.fromArray(ht.elements,ut*4)}setFromMatrix3Column(ht,ut){return this.fromArray(ht.elements,ut*3)}setFromEuler(ht){return this.x=ht._x,this.y=ht._y,this.z=ht._z,this}setFromColor(ht){return this.x=ht.r,this.y=ht.g,this.z=ht.b,this}equals(ht){return ht.x===this.x&&ht.y===this.y&&ht.z===this.z}fromArray(ht,ut=0){return this.x=ht[ut],this.y=ht[ut+1],this.z=ht[ut+2],this}toArray(ht=[],ut=0){return ht[ut]=this.x,ht[ut+1]=this.y,ht[ut+2]=this.z,ht}fromBufferAttribute(ht,ut){return this.x=ht.getX(ut),this.y=ht.getY(ut),this.z=ht.getZ(ut),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let ht=Math.random()*Math.PI*2,ut=Math.random()*2-1,dt=Math.sqrt(1-ut*ut);return this.x=dt*Math.cos(ht),this.y=ut,this.z=dt*Math.sin(ht),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Sa=new e,al=new L;class Wn{constructor(ht,ut,dt,ft,pt,mt,gt,_t,xt){if(Wn.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],ht!==void 0)this.set(ht,ut,dt,ft,pt,mt,gt,_t,xt)}set(ht,ut,dt,ft,pt,mt,gt,_t,xt){let vt=this.elements;return vt[0]=ht,vt[1]=ft,vt[2]=gt,vt[3]=ut,vt[4]=pt,vt[5]=_t,vt[6]=dt,vt[7]=mt,vt[8]=xt,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(ht){let ut=this.elements,dt=ht.elements;return ut[0]=dt[0],ut[1]=dt[1],ut[2]=dt[2],ut[3]=dt[3],ut[4]=dt[4],ut[5]=dt[5],ut[6]=dt[6],ut[7]=dt[7],ut[8]=dt[8],this}extractBasis(ht,ut,dt){return ht.setFromMatrix3Column(this,0),ut.setFromMatrix3Column(this,1),dt.setFromMatrix3Column(this,2),this}setFromMatrix4(ht){let ut=ht.elements;return this.set(ut[0],ut[4],ut[8],ut[1],ut[5],ut[9],ut[2],ut[6],ut[10]),this}multiply(ht){return this.multiplyMatrices(this,ht)}premultiply(ht){return this.multiplyMatrices(ht,this)}multiplyMatrices(ht,ut){let dt=ht.elements,ft=ut.elements,pt=this.elements,mt=dt[0],gt=dt[3],_t=dt[6],xt=dt[1],vt=dt[4],yt=dt[7],Mt=dt[2],St=dt[5],Tt=dt[8],Rt=ft[0],Ct=ft[3],bt=ft[6],Et=ft[1],Ot=ft[4],It=ft[7],Ut=ft[2],Ht=ft[5],Ft=ft[8];return pt[0]=mt*Rt+gt*Et+_t*Ut,pt[3]=mt*Ct+gt*Ot+_t*Ht,pt[6]=mt*bt+gt*It+_t*Ft,pt[1]=xt*Rt+vt*Et+yt*Ut,pt[4]=xt*Ct+vt*Ot+yt*Ht,pt[7]=xt*bt+vt*It+yt*Ft,pt[2]=Mt*Rt+St*Et+Tt*Ut,pt[5]=Mt*Ct+St*Ot+Tt*Ht,pt[8]=Mt*bt+St*It+Tt*Ft,this}multiplyScalar(ht){let ut=this.elements;return ut[0]*=ht,ut[3]*=ht,ut[6]*=ht,ut[1]*=ht,ut[4]*=ht,ut[7]*=ht,ut[2]*=ht,ut[5]*=ht,ut[8]*=ht,this}determinant(){let ht=this.elements,ut=ht[0],dt=ht[1],ft=ht[2],pt=ht[3],mt=ht[4],gt=ht[5],_t=ht[6],xt=ht[7],vt=ht[8];return ut*mt*vt-ut*gt*xt-dt*pt*vt+dt*gt*_t+ft*pt*xt-ft*mt*_t}invert(){let ht=this.elements,ut=ht[0],dt=ht[1],ft=ht[2],pt=ht[3],mt=ht[4],gt=ht[5],_t=ht[6],xt=ht[7],vt=ht[8],yt=vt*mt-gt*xt,Mt=gt*_t-vt*pt,St=xt*pt-mt*_t,Tt=ut*yt+dt*Mt+ft*St;if(Tt===0)return this.set(0,0,0,0,0,0,0,0,0);let Rt=1/Tt;return ht[0]=yt*Rt,ht[1]=(ft*xt-vt*dt)*Rt,ht[2]=(gt*dt-ft*mt)*Rt,ht[3]=Mt*Rt,ht[4]=(vt*ut-ft*_t)*Rt,ht[5]=(ft*pt-gt*ut)*Rt,ht[6]=St*Rt,ht[7]=(dt*_t-xt*ut)*Rt,ht[8]=(mt*ut-dt*pt)*Rt,this}transpose(){let ht,ut=this.elements;return ht=ut[1],ut[1]=ut[3],ut[3]=ht,ht=ut[2],ut[2]=ut[6],ut[6]=ht,ht=ut[5],ut[5]=ut[7],ut[7]=ht,this}getNormalMatrix(ht){return this.setFromMatrix4(ht).invert().transpose()}transposeIntoArray(ht){let ut=this.elements;return ht[0]=ut[0],ht[1]=ut[3],ht[2]=ut[6],ht[3]=ut[1],ht[4]=ut[4],ht[5]=ut[7],ht[6]=ut[2],ht[7]=ut[5],ht[8]=ut[8],this}setUvTransform(ht,ut,dt,ft,pt,mt,gt){let _t=Math.cos(pt),xt=Math.sin(pt);return this.set(dt*_t,dt*xt,-dt*(_t*mt+xt*gt)+mt+ht,-ft*xt,ft*_t,-ft*(-xt*mt+_t*gt)+gt+ut,0,0,1),this}scale(ht,ut){return this.premultiply(ba.makeScale(ht,ut)),this}rotate(ht){return this.premultiply(ba.makeRotation(-ht)),this}translate(ht,ut){return this.premultiply(ba.makeTranslation(ht,ut)),this}makeTranslation(ht,ut){if(ht.isVector2)this.set(1,0,ht.x,0,1,ht.y,0,0,1);else this.set(1,0,ht,0,1,ut,0,0,1);return this}makeRotation(ht){let ut=Math.cos(ht),dt=Math.sin(ht);return this.set(ut,-dt,0,dt,ut,0,0,0,1),this}makeScale(ht,ut){return this.set(ht,0,0,0,ut,0,0,0,1),this}equals(ht){let ut=this.elements,dt=ht.elements;for(let ft=0;ft<9;ft++)if(ut[ft]!==dt[ft])return!1;return!0}fromArray(ht,ut=0){for(let dt=0;dt<9;dt++)this.elements[dt]=ht[dt+ut];return this}toArray(ht=[],ut=0){let dt=this.elements;return ht[ut]=dt[0],ht[ut+1]=dt[1],ht[ut+2]=dt[2],ht[ut+3]=dt[3],ht[ut+4]=dt[4],ht[ut+5]=dt[5],ht[ut+6]=dt[6],ht[ut+7]=dt[7],ht[ut+8]=dt[8],ht}clone(){return new this.constructor().fromArray(this.elements)}}var ba=new Wn;function Ro(ht){for(let ut=ht.length-1;ut>=0;--ut)if(ht[ut]>=65535)return!0;return!1}function qs(ht){return document.createElementNS("http://www.w3.org/1999/xhtml",ht)}function Nc(){let ht=qs("canvas");return ht.style.display="block",ht}var ol={};function Ys(ht){if(ht in ol)return;ol[ht]=!0,console.warn(ht)}function Fc(ht,ut,dt){return new Promise(function(ft,pt){function mt(){switch(ht.clientWaitSync(ut,ht.SYNC_FLUSH_COMMANDS_BIT,0)){case ht.WAIT_FAILED:pt();break;case ht.TIMEOUT_EXPIRED:setTimeout(mt,dt);break;default:ft()}}setTimeout(mt,dt)})}var ll=new Wn().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),cl=new Wn().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function Jh(){let ht={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(pt,mt,gt){if(this.enabled===!1||mt===gt||!mt||!gt)return pt;if(this.spaces[mt].transfer==="srgb")pt.r=is(pt.r),pt.g=is(pt.g),pt.b=is(pt.b);if(this.spaces[mt].primaries!==this.spaces[gt].primaries)pt.applyMatrix3(this.spaces[mt].toXYZ),pt.applyMatrix3(this.spaces[gt].fromXYZ);if(this.spaces[gt].transfer==="srgb")pt.r=Xs(pt.r),pt.g=Xs(pt.g),pt.b=Xs(pt.b);return pt},workingToColorSpace:function(pt,mt){return this.convert(pt,this.workingColorSpace,mt)},colorSpaceToWorking:function(pt,mt){return this.convert(pt,mt,this.workingColorSpace)},getPrimaries:function(pt){return this.spaces[pt].primaries},getTransfer:function(pt){if(pt==="")return"linear";return this.spaces[pt].transfer},getToneMappingMode:function(pt){return this.spaces[pt].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(pt,mt=this.workingColorSpace){return pt.fromArray(this.spaces[mt].luminanceCoefficients)},define:function(pt){Object.assign(this.spaces,pt)},_getMatrix:function(pt,mt,gt){return pt.copy(this.spaces[mt].toXYZ).multiply(this.spaces[gt].fromXYZ)},_getDrawingBufferColorSpace:function(pt){return this.spaces[pt].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(pt=this.workingColorSpace){return this.spaces[pt].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(pt,mt){return Ys("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),ht.workingToColorSpace(pt,mt)},toWorkingColorSpace:function(pt,mt){return Ys("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),ht.colorSpaceToWorking(pt,mt)}},ut=[0.64,0.33,0.3,0.6,0.15,0.06],dt=[0.2126,0.7152,0.0722],ft=[0.3127,0.329];return ht.define({["srgb-linear"]:{primaries:ut,whitePoint:ft,transfer:"linear",toXYZ:ll,fromXYZ:cl,luminanceCoefficients:dt,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:ut,whitePoint:ft,transfer:"srgb",toXYZ:ll,fromXYZ:cl,luminanceCoefficients:dt,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),ht}var r=Jh();function is(ht){return ht<0.04045?ht*0.0773993808:Math.pow(ht*0.9478672986+0.0521327014,2.4)}function Xs(ht){return ht<0.0031308?ht*12.92:1.055*Math.pow(ht,0.41666)-0.055}var Ps;class Co{static getDataURL(ht,ut="image/png"){if(/^data:/i.test(ht.src))return ht.src;if(typeof HTMLCanvasElement>"u")return ht.src;let dt;if(ht instanceof HTMLCanvasElement)dt=ht;else{if(Ps===void 0)Ps=qs("canvas");Ps.width=ht.width,Ps.height=ht.height;let ft=Ps.getContext("2d");if(ht instanceof ImageData)ft.putImageData(ht,0,0);else ft.drawImage(ht,0,0,ht.width,ht.height);dt=Ps}return dt.toDataURL(ut)}static sRGBToLinear(ht){if(typeof HTMLImageElement<"u"&&ht instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&ht instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&ht instanceof ImageBitmap){let ut=qs("canvas");ut.width=ht.width,ut.height=ht.height;let dt=ut.getContext("2d");dt.drawImage(ht,0,0,ht.width,ht.height);let ft=dt.getImageData(0,0,ht.width,ht.height),pt=ft.data;for(let mt=0;mt<pt.length;mt++)pt[mt]=is(pt[mt]/255)*255;return dt.putImageData(ft,0,0),ut}else if(ht.data){let ut=ht.data.slice(0);for(let dt=0;dt<ut.length;dt++)if(ut instanceof Uint8Array||ut instanceof Uint8ClampedArray)ut[dt]=Math.floor(is(ut[dt]/255)*255);else ut[dt]=is(ut[dt]);return{data:ut,width:ht.width,height:ht.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),ht}}var $h=0;class xr{constructor(ht=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$h++}),this.uuid=Hi(),this.data=ht,this.dataReady=!0,this.version=0}getSize(ht){let ut=this.data;if(typeof HTMLVideoElement<"u"&&ut instanceof HTMLVideoElement)ht.set(ut.videoWidth,ut.videoHeight,0);else if(ut instanceof VideoFrame)ht.set(ut.displayHeight,ut.displayWidth,0);else if(ut!==null)ht.set(ut.width,ut.height,ut.depth||0);else ht.set(0,0,0);return ht}set needsUpdate(ht){if(ht===!0)this.version++}toJSON(ht){let ut=ht===void 0||typeof ht==="string";if(!ut&&ht.images[this.uuid]!==void 0)return ht.images[this.uuid];let dt={uuid:this.uuid,url:""},ft=this.data;if(ft!==null){let pt;if(Array.isArray(ft)){pt=[];for(let mt=0,gt=ft.length;mt<gt;mt++)if(ft[mt].isDataTexture)pt.push(Ea(ft[mt].image));else pt.push(Ea(ft[mt]))}else pt=Ea(ft);dt.url=pt}if(!ut)ht.images[this.uuid]=dt;return dt}}function Ea(ht){if(typeof HTMLImageElement<"u"&&ht instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&ht instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&ht instanceof ImageBitmap)return Co.getDataURL(ht);else if(ht.data)return{data:Array.from(ht.data),width:ht.width,height:ht.height,type:ht.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var Kh=0,Ta=new e;class u extends fs{constructor(ht=u.DEFAULT_IMAGE,ut=u.DEFAULT_MAPPING,dt=1001,ft=1001,pt=1006,mt=1008,gt=1023,_t=1009,xt=u.DEFAULT_ANISOTROPY,vt=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Kh++}),this.uuid=Hi(),this.name="",this.source=new xr(ht),this.mipmaps=[],this.mapping=ut,this.channel=0,this.wrapS=dt,this.wrapT=ft,this.magFilter=pt,this.minFilter=mt,this.anisotropy=xt,this.format=gt,this.internalFormat=null,this.type=_t,this.offset=new s(0,0),this.repeat=new s(1,1),this.center=new s(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=vt,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=ht&&ht.depth&&ht.depth>1?!0:!1,this.pmremVersion=0}get width(){return this.source.getSize(Ta).x}get height(){return this.source.getSize(Ta).y}get depth(){return this.source.getSize(Ta).z}get image(){return this.source.data}set image(ht=null){this.source.data=ht}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(ht,ut){this.updateRanges.push({start:ht,count:ut})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(ht){return this.name=ht.name,this.source=ht.source,this.mipmaps=ht.mipmaps.slice(0),this.mapping=ht.mapping,this.channel=ht.channel,this.wrapS=ht.wrapS,this.wrapT=ht.wrapT,this.magFilter=ht.magFilter,this.minFilter=ht.minFilter,this.anisotropy=ht.anisotropy,this.format=ht.format,this.internalFormat=ht.internalFormat,this.type=ht.type,this.offset.copy(ht.offset),this.repeat.copy(ht.repeat),this.center.copy(ht.center),this.rotation=ht.rotation,this.matrixAutoUpdate=ht.matrixAutoUpdate,this.matrix.copy(ht.matrix),this.generateMipmaps=ht.generateMipmaps,this.premultiplyAlpha=ht.premultiplyAlpha,this.flipY=ht.flipY,this.unpackAlignment=ht.unpackAlignment,this.colorSpace=ht.colorSpace,this.renderTarget=ht.renderTarget,this.isRenderTargetTexture=ht.isRenderTargetTexture,this.isArrayTexture=ht.isArrayTexture,this.userData=JSON.parse(JSON.stringify(ht.userData)),this.needsUpdate=!0,this}setValues(ht){for(let ut in ht){let dt=ht[ut];if(dt===void 0){console.warn(`THREE.Texture.setValues(): parameter '${ut}' has value of undefined.`);continue}let ft=this[ut];if(ft===void 0){console.warn(`THREE.Texture.setValues(): property '${ut}' does not exist.`);continue}if(ft&&dt&&(ft.isVector2&&dt.isVector2))ft.copy(dt);else if(ft&&dt&&(ft.isVector3&&dt.isVector3))ft.copy(dt);else if(ft&&dt&&(ft.isMatrix3&&dt.isMatrix3))ft.copy(dt);else this[ut]=dt}}toJSON(ht){let ut=ht===void 0||typeof ht==="string";if(!ut&&ht.textures[this.uuid]!==void 0)return ht.textures[this.uuid];let dt={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(ht).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)dt.userData=this.userData;if(!ut)ht.textures[this.uuid]=dt;return dt}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(ht){if(this.mapping!==300)return ht;if(ht.applyMatrix3(this.matrix),ht.x<0||ht.x>1)switch(this.wrapS){case 1000:ht.x=ht.x-Math.floor(ht.x);break;case 1001:ht.x=ht.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(ht.x)%2)===1)ht.x=Math.ceil(ht.x)-ht.x;else ht.x=ht.x-Math.floor(ht.x);break}if(ht.y<0||ht.y>1)switch(this.wrapT){case 1000:ht.y=ht.y-Math.floor(ht.y);break;case 1001:ht.y=ht.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(ht.y)%2)===1)ht.y=Math.ceil(ht.y)-ht.y;else ht.y=ht.y-Math.floor(ht.y);break}if(this.flipY)ht.y=1-ht.y;return ht}set needsUpdate(ht){if(ht===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(ht){if(ht===!0)this.pmremVersion++}}u.DEFAULT_IMAGE=null;u.DEFAULT_MAPPING=300;u.DEFAULT_ANISOTROPY=1;class Qn{constructor(ht=0,ut=0,dt=0,ft=1){Qn.prototype.isVector4=!0,this.x=ht,this.y=ut,this.z=dt,this.w=ft}get width(){return this.z}set width(ht){this.z=ht}get height(){return this.w}set height(ht){this.w=ht}set(ht,ut,dt,ft){return this.x=ht,this.y=ut,this.z=dt,this.w=ft,this}setScalar(ht){return this.x=ht,this.y=ht,this.z=ht,this.w=ht,this}setX(ht){return this.x=ht,this}setY(ht){return this.y=ht,this}setZ(ht){return this.z=ht,this}setW(ht){return this.w=ht,this}setComponent(ht,ut){switch(ht){case 0:this.x=ut;break;case 1:this.y=ut;break;case 2:this.z=ut;break;case 3:this.w=ut;break;default:throw Error("index is out of range: "+ht)}return this}getComponent(ht){switch(ht){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+ht)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(ht){return this.x=ht.x,this.y=ht.y,this.z=ht.z,this.w=ht.w!==void 0?ht.w:1,this}add(ht){return this.x+=ht.x,this.y+=ht.y,this.z+=ht.z,this.w+=ht.w,this}addScalar(ht){return this.x+=ht,this.y+=ht,this.z+=ht,this.w+=ht,this}addVectors(ht,ut){return this.x=ht.x+ut.x,this.y=ht.y+ut.y,this.z=ht.z+ut.z,this.w=ht.w+ut.w,this}addScaledVector(ht,ut){return this.x+=ht.x*ut,this.y+=ht.y*ut,this.z+=ht.z*ut,this.w+=ht.w*ut,this}sub(ht){return this.x-=ht.x,this.y-=ht.y,this.z-=ht.z,this.w-=ht.w,this}subScalar(ht){return this.x-=ht,this.y-=ht,this.z-=ht,this.w-=ht,this}subVectors(ht,ut){return this.x=ht.x-ut.x,this.y=ht.y-ut.y,this.z=ht.z-ut.z,this.w=ht.w-ut.w,this}multiply(ht){return this.x*=ht.x,this.y*=ht.y,this.z*=ht.z,this.w*=ht.w,this}multiplyScalar(ht){return this.x*=ht,this.y*=ht,this.z*=ht,this.w*=ht,this}applyMatrix4(ht){let ut=this.x,dt=this.y,ft=this.z,pt=this.w,mt=ht.elements;return this.x=mt[0]*ut+mt[4]*dt+mt[8]*ft+mt[12]*pt,this.y=mt[1]*ut+mt[5]*dt+mt[9]*ft+mt[13]*pt,this.z=mt[2]*ut+mt[6]*dt+mt[10]*ft+mt[14]*pt,this.w=mt[3]*ut+mt[7]*dt+mt[11]*ft+mt[15]*pt,this}divide(ht){return this.x/=ht.x,this.y/=ht.y,this.z/=ht.z,this.w/=ht.w,this}divideScalar(ht){return this.multiplyScalar(1/ht)}setAxisAngleFromQuaternion(ht){this.w=2*Math.acos(ht.w);let ut=Math.sqrt(1-ht.w*ht.w);if(ut<0.0001)this.x=1,this.y=0,this.z=0;else this.x=ht.x/ut,this.y=ht.y/ut,this.z=ht.z/ut;return this}setAxisAngleFromRotationMatrix(ht){let ut,dt,ft,pt,mt=0.01,gt=0.1,_t=ht.elements,xt=_t[0],vt=_t[4],yt=_t[8],Mt=_t[1],St=_t[5],Tt=_t[9],Rt=_t[2],Ct=_t[6],bt=_t[10];if(Math.abs(vt-Mt)<0.01&&Math.abs(yt-Rt)<0.01&&Math.abs(Tt-Ct)<0.01){if(Math.abs(vt+Mt)<0.1&&Math.abs(yt+Rt)<0.1&&Math.abs(Tt+Ct)<0.1&&Math.abs(xt+St+bt-3)<0.1)return this.set(1,0,0,0),this;ut=Math.PI;let Ot=(xt+1)/2,It=(St+1)/2,Ut=(bt+1)/2,Ht=(vt+Mt)/4,Ft=(yt+Rt)/4,kt=(Tt+Ct)/4;if(Ot>It&&Ot>Ut)if(Ot<0.01)dt=0,ft=0.707106781,pt=0.707106781;else dt=Math.sqrt(Ot),ft=Ht/dt,pt=Ft/dt;else if(It>Ut)if(It<0.01)dt=0.707106781,ft=0,pt=0.707106781;else ft=Math.sqrt(It),dt=Ht/ft,pt=kt/ft;else if(Ut<0.01)dt=0.707106781,ft=0.707106781,pt=0;else pt=Math.sqrt(Ut),dt=Ft/pt,ft=kt/pt;return this.set(dt,ft,pt,ut),this}let Et=Math.sqrt((Ct-Tt)*(Ct-Tt)+(yt-Rt)*(yt-Rt)+(Mt-vt)*(Mt-vt));if(Math.abs(Et)<0.001)Et=1;return this.x=(Ct-Tt)/Et,this.y=(yt-Rt)/Et,this.z=(Mt-vt)/Et,this.w=Math.acos((xt+St+bt-1)/2),this}setFromMatrixPosition(ht){let ut=ht.elements;return this.x=ut[12],this.y=ut[13],this.z=ut[14],this.w=ut[15],this}min(ht){return this.x=Math.min(this.x,ht.x),this.y=Math.min(this.y,ht.y),this.z=Math.min(this.z,ht.z),this.w=Math.min(this.w,ht.w),this}max(ht){return this.x=Math.max(this.x,ht.x),this.y=Math.max(this.y,ht.y),this.z=Math.max(this.z,ht.z),this.w=Math.max(this.w,ht.w),this}clamp(ht,ut){return this.x=Yn(this.x,ht.x,ut.x),this.y=Yn(this.y,ht.y,ut.y),this.z=Yn(this.z,ht.z,ut.z),this.w=Yn(this.w,ht.w,ut.w),this}clampScalar(ht,ut){return this.x=Yn(this.x,ht,ut),this.y=Yn(this.y,ht,ut),this.z=Yn(this.z,ht,ut),this.w=Yn(this.w,ht,ut),this}clampLength(ht,ut){let dt=this.length();return this.divideScalar(dt||1).multiplyScalar(Yn(dt,ht,ut))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(ht){return this.x*ht.x+this.y*ht.y+this.z*ht.z+this.w*ht.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(ht){return this.normalize().multiplyScalar(ht)}lerp(ht,ut){return this.x+=(ht.x-this.x)*ut,this.y+=(ht.y-this.y)*ut,this.z+=(ht.z-this.z)*ut,this.w+=(ht.w-this.w)*ut,this}lerpVectors(ht,ut,dt){return this.x=ht.x+(ut.x-ht.x)*dt,this.y=ht.y+(ut.y-ht.y)*dt,this.z=ht.z+(ut.z-ht.z)*dt,this.w=ht.w+(ut.w-ht.w)*dt,this}equals(ht){return ht.x===this.x&&ht.y===this.y&&ht.z===this.z&&ht.w===this.w}fromArray(ht,ut=0){return this.x=ht[ut],this.y=ht[ut+1],this.z=ht[ut+2],this.w=ht[ut+3],this}toArray(ht=[],ut=0){return ht[ut]=this.x,ht[ut+1]=this.y,ht[ut+2]=this.z,ht[ut+3]=this.w,ht}fromBufferAttribute(ht,ut){return this.x=ht.getX(ut),this.y=ht.getY(ut),this.z=ht.getZ(ut),this.w=ht.getW(ut),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Io extends fs{constructor(ht=1,ut=1,dt={}){super();dt=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},dt),this.isRenderTarget=!0,this.width=ht,this.height=ut,this.depth=dt.depth,this.scissor=new Qn(0,0,ht,ut),this.scissorTest=!1,this.viewport=new Qn(0,0,ht,ut);let ft={width:ht,height:ut,depth:dt.depth},pt=new u(ft);this.textures=[];let mt=dt.count;for(let gt=0;gt<mt;gt++)this.textures[gt]=pt.clone(),this.textures[gt].isRenderTargetTexture=!0,this.textures[gt].renderTarget=this;this._setTextureOptions(dt),this.depthBuffer=dt.depthBuffer,this.stencilBuffer=dt.stencilBuffer,this.resolveDepthBuffer=dt.resolveDepthBuffer,this.resolveStencilBuffer=dt.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=dt.depthTexture,this.samples=dt.samples,this.multiview=dt.multiview}_setTextureOptions(ht={}){let ut={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(ht.mapping!==void 0)ut.mapping=ht.mapping;if(ht.wrapS!==void 0)ut.wrapS=ht.wrapS;if(ht.wrapT!==void 0)ut.wrapT=ht.wrapT;if(ht.wrapR!==void 0)ut.wrapR=ht.wrapR;if(ht.magFilter!==void 0)ut.magFilter=ht.magFilter;if(ht.minFilter!==void 0)ut.minFilter=ht.minFilter;if(ht.format!==void 0)ut.format=ht.format;if(ht.type!==void 0)ut.type=ht.type;if(ht.anisotropy!==void 0)ut.anisotropy=ht.anisotropy;if(ht.colorSpace!==void 0)ut.colorSpace=ht.colorSpace;if(ht.flipY!==void 0)ut.flipY=ht.flipY;if(ht.generateMipmaps!==void 0)ut.generateMipmaps=ht.generateMipmaps;if(ht.internalFormat!==void 0)ut.internalFormat=ht.internalFormat;for(let dt=0;dt<this.textures.length;dt++)this.textures[dt].setValues(ut)}get texture(){return this.textures[0]}set texture(ht){this.textures[0]=ht}set depthTexture(ht){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(ht!==null)ht.renderTarget=this;this._depthTexture=ht}get depthTexture(){return this._depthTexture}setSize(ht,ut,dt=1){if(this.width!==ht||this.height!==ut||this.depth!==dt){this.width=ht,this.height=ut,this.depth=dt;for(let ft=0,pt=this.textures.length;ft<pt;ft++)this.textures[ft].image.width=ht,this.textures[ft].image.height=ut,this.textures[ft].image.depth=dt,this.textures[ft].isArrayTexture=this.textures[ft].image.depth>1;this.dispose()}this.viewport.set(0,0,ht,ut),this.scissor.set(0,0,ht,ut)}clone(){return new this.constructor().copy(this)}copy(ht){this.width=ht.width,this.height=ht.height,this.depth=ht.depth,this.scissor.copy(ht.scissor),this.scissorTest=ht.scissorTest,this.viewport.copy(ht.viewport),this.textures.length=0;for(let ut=0,dt=ht.textures.length;ut<dt;ut++){this.textures[ut]=ht.textures[ut].clone(),this.textures[ut].isRenderTargetTexture=!0,this.textures[ut].renderTarget=this;let ft=Object.assign({},ht.textures[ut].image);this.textures[ut].source=new xr(ft)}if(this.depthBuffer=ht.depthBuffer,this.stencilBuffer=ht.stencilBuffer,this.resolveDepthBuffer=ht.resolveDepthBuffer,this.resolveStencilBuffer=ht.resolveStencilBuffer,ht.depthTexture!==null)this.depthTexture=ht.depthTexture.clone();return this.samples=ht.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rs extends Io{constructor(ht=1,ut=1,dt={}){super(ht,ut,dt);this.isWebGLRenderTarget=!0}}class oa extends u{constructor(ht=null,ut=1,dt=1,ft=1){super(null);this.isDataArrayTexture=!0,this.image={data:ht,width:ut,height:dt,depth:ft},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(ht){this.layerUpdates.add(ht)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ne extends u{constructor(ht=null,ut=1,dt=1,ft=1){super(null);this.isData3DTexture=!0,this.image={data:ht,width:ut,height:dt,depth:ft},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class D{constructor(ht=new e(1/0,1/0,1/0),ut=new e(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=ht,this.max=ut}set(ht,ut){return this.min.copy(ht),this.max.copy(ut),this}setFromArray(ht){this.makeEmpty();for(let ut=0,dt=ht.length;ut<dt;ut+=3)this.expandByPoint(Oi.fromArray(ht,ut));return this}setFromBufferAttribute(ht){this.makeEmpty();for(let ut=0,dt=ht.count;ut<dt;ut++)this.expandByPoint(Oi.fromBufferAttribute(ht,ut));return this}setFromPoints(ht){this.makeEmpty();for(let ut=0,dt=ht.length;ut<dt;ut++)this.expandByPoint(ht[ut]);return this}setFromCenterAndSize(ht,ut){let dt=Oi.copy(ut).multiplyScalar(0.5);return this.min.copy(ht).sub(dt),this.max.copy(ht).add(dt),this}setFromObject(ht,ut=!1){return this.makeEmpty(),this.expandByObject(ht,ut)}clone(){return new this.constructor().copy(this)}copy(ht){return this.min.copy(ht.min),this.max.copy(ht.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(ht){return this.isEmpty()?ht.set(0,0,0):ht.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(ht){return this.isEmpty()?ht.set(0,0,0):ht.subVectors(this.max,this.min)}expandByPoint(ht){return this.min.min(ht),this.max.max(ht),this}expandByVector(ht){return this.min.sub(ht),this.max.add(ht),this}expandByScalar(ht){return this.min.addScalar(-ht),this.max.addScalar(ht),this}expandByObject(ht,ut=!1){ht.updateWorldMatrix(!1,!1);let dt=ht.geometry;if(dt!==void 0){let pt=dt.getAttribute("position");if(ut===!0&&pt!==void 0&&ht.isInstancedMesh!==!0)for(let mt=0,gt=pt.count;mt<gt;mt++){if(ht.isMesh===!0)ht.getVertexPosition(mt,Oi);else Oi.fromBufferAttribute(pt,mt);Oi.applyMatrix4(ht.matrixWorld),this.expandByPoint(Oi)}else{if(ht.boundingBox!==void 0){if(ht.boundingBox===null)ht.computeBoundingBox();Ar.copy(ht.boundingBox)}else{if(dt.boundingBox===null)dt.computeBoundingBox();Ar.copy(dt.boundingBox)}Ar.applyMatrix4(ht.matrixWorld),this.union(Ar)}}let ft=ht.children;for(let pt=0,mt=ft.length;pt<mt;pt++)this.expandByObject(ft[pt],ut);return this}containsPoint(ht){return ht.x>=this.min.x&&ht.x<=this.max.x&&ht.y>=this.min.y&&ht.y<=this.max.y&&ht.z>=this.min.z&&ht.z<=this.max.z}containsBox(ht){return this.min.x<=ht.min.x&&ht.max.x<=this.max.x&&this.min.y<=ht.min.y&&ht.max.y<=this.max.y&&this.min.z<=ht.min.z&&ht.max.z<=this.max.z}getParameter(ht,ut){return ut.set((ht.x-this.min.x)/(this.max.x-this.min.x),(ht.y-this.min.y)/(this.max.y-this.min.y),(ht.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(ht){return ht.max.x>=this.min.x&&ht.min.x<=this.max.x&&ht.max.y>=this.min.y&&ht.min.y<=this.max.y&&ht.max.z>=this.min.z&&ht.min.z<=this.max.z}intersectsSphere(ht){return this.clampPoint(ht.center,Oi),Oi.distanceToSquared(ht.center)<=ht.radius*ht.radius}intersectsPlane(ht){let ut,dt;if(ht.normal.x>0)ut=ht.normal.x*this.min.x,dt=ht.normal.x*this.max.x;else ut=ht.normal.x*this.max.x,dt=ht.normal.x*this.min.x;if(ht.normal.y>0)ut+=ht.normal.y*this.min.y,dt+=ht.normal.y*this.max.y;else ut+=ht.normal.y*this.max.y,dt+=ht.normal.y*this.min.y;if(ht.normal.z>0)ut+=ht.normal.z*this.min.z,dt+=ht.normal.z*this.max.z;else ut+=ht.normal.z*this.max.z,dt+=ht.normal.z*this.min.z;return ut<=-ht.constant&&dt>=-ht.constant}intersectsTriangle(ht){if(this.isEmpty())return!1;this.getCenter(ir),wr.subVectors(this.max,ir),Ls.subVectors(ht.a,ir),Ds.subVectors(ht.b,ir),Us.subVectors(ht.c,ir),as.subVectors(Ds,Ls),os.subVectors(Us,Ds),xs.subVectors(Ls,Us);let ut=[0,-as.z,as.y,0,-os.z,os.y,0,-xs.z,xs.y,as.z,0,-as.x,os.z,0,-os.x,xs.z,0,-xs.x,-as.y,as.x,0,-os.y,os.x,0,-xs.y,xs.x,0];if(!Aa(ut,Ls,Ds,Us,wr))return!1;if(ut=[1,0,0,0,1,0,0,0,1],!Aa(ut,Ls,Ds,Us,wr))return!1;return Rr.crossVectors(as,os),ut=[Rr.x,Rr.y,Rr.z],Aa(ut,Ls,Ds,Us,wr)}clampPoint(ht,ut){return ut.copy(ht).clamp(this.min,this.max)}distanceToPoint(ht){return this.clampPoint(ht,Oi).distanceTo(ht)}getBoundingSphere(ht){if(this.isEmpty())ht.makeEmpty();else this.getCenter(ht.center),ht.radius=this.getSize(Oi).length()*0.5;return ht}intersect(ht){if(this.min.max(ht.min),this.max.min(ht.max),this.isEmpty())this.makeEmpty();return this}union(ht){return this.min.min(ht.min),this.max.max(ht.max),this}applyMatrix4(ht){if(this.isEmpty())return this;return Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(ht),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(ht),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(ht),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(ht),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(ht),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(ht),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(ht),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(ht),this.setFromPoints(Ji),this}translate(ht){return this.min.add(ht),this.max.add(ht),this}equals(ht){return ht.min.equals(this.min)&&ht.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(ht){return this.min.fromArray(ht.min),this.max.fromArray(ht.max),this}}var Ji=[new e,new e,new e,new e,new e,new e,new e,new e],Oi=new e,Ar=new D,Ls=new e,Ds=new e,Us=new e,as=new e,os=new e,xs=new e,ir=new e,wr=new e,Rr=new e,vs=new e;function Aa(ht,ut,dt,ft,pt){for(let mt=0,gt=ht.length-3;mt<=gt;mt+=3){vs.fromArray(ht,mt);let _t=pt.x*Math.abs(vs.x)+pt.y*Math.abs(vs.y)+pt.z*Math.abs(vs.z),xt=ut.dot(vs),vt=dt.dot(vs),yt=ft.dot(vs);if(Math.max(-Math.max(xt,vt,yt),Math.min(xt,vt,yt))>_t)return!1}return!0}var Qh=new D,sr=new e,wa=new e;class M{constructor(ht=new e,ut=-1){this.isSphere=!0,this.center=ht,this.radius=ut}set(ht,ut){return this.center.copy(ht),this.radius=ut,this}setFromPoints(ht,ut){let dt=this.center;if(ut!==void 0)dt.copy(ut);else Qh.setFromPoints(ht).getCenter(dt);let ft=0;for(let pt=0,mt=ht.length;pt<mt;pt++)ft=Math.max(ft,dt.distanceToSquared(ht[pt]));return this.radius=Math.sqrt(ft),this}copy(ht){return this.center.copy(ht.center),this.radius=ht.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(ht){return ht.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(ht){return ht.distanceTo(this.center)-this.radius}intersectsSphere(ht){let ut=this.radius+ht.radius;return ht.center.distanceToSquared(this.center)<=ut*ut}intersectsBox(ht){return ht.intersectsSphere(this)}intersectsPlane(ht){return Math.abs(ht.distanceToPoint(this.center))<=this.radius}clampPoint(ht,ut){let dt=this.center.distanceToSquared(ht);if(ut.copy(ht),dt>this.radius*this.radius)ut.sub(this.center).normalize(),ut.multiplyScalar(this.radius).add(this.center);return ut}getBoundingBox(ht){if(this.isEmpty())return ht.makeEmpty(),ht;return ht.set(this.center,this.center),ht.expandByScalar(this.radius),ht}applyMatrix4(ht){return this.center.applyMatrix4(ht),this.radius=this.radius*ht.getMaxScaleOnAxis(),this}translate(ht){return this.center.add(ht),this}expandByPoint(ht){if(this.isEmpty())return this.center.copy(ht),this.radius=0,this;sr.subVectors(ht,this.center);let ut=sr.lengthSq();if(ut>this.radius*this.radius){let dt=Math.sqrt(ut),ft=(dt-this.radius)*0.5;this.center.addScaledVector(sr,ft/dt),this.radius+=ft}return this}union(ht){if(ht.isEmpty())return this;if(this.isEmpty())return this.copy(ht),this;if(this.center.equals(ht.center)===!0)this.radius=Math.max(this.radius,ht.radius);else wa.subVectors(ht.center,this.center).setLength(ht.radius),this.expandByPoint(sr.copy(ht.center).add(wa)),this.expandByPoint(sr.copy(ht.center).sub(wa));return this}equals(ht){return ht.center.equals(this.center)&&ht.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(ht){return this.radius=ht.radius,this.center.fromArray(ht.center),this}}var $i=new e,Ra=new e,Cr=new e,ls=new e,Ca=new e,Ir=new e,Ia=new e;class Es{constructor(ht=new e,ut=new e(0,0,-1)){this.origin=ht,this.direction=ut}set(ht,ut){return this.origin.copy(ht),this.direction.copy(ut),this}copy(ht){return this.origin.copy(ht.origin),this.direction.copy(ht.direction),this}at(ht,ut){return ut.copy(this.origin).addScaledVector(this.direction,ht)}lookAt(ht){return this.direction.copy(ht).sub(this.origin).normalize(),this}recast(ht){return this.origin.copy(this.at(ht,$i)),this}closestPointToPoint(ht,ut){ut.subVectors(ht,this.origin);let dt=ut.dot(this.direction);if(dt<0)return ut.copy(this.origin);return ut.copy(this.origin).addScaledVector(this.direction,dt)}distanceToPoint(ht){return Math.sqrt(this.distanceSqToPoint(ht))}distanceSqToPoint(ht){let ut=$i.subVectors(ht,this.origin).dot(this.direction);if(ut<0)return this.origin.distanceToSquared(ht);return $i.copy(this.origin).addScaledVector(this.direction,ut),$i.distanceToSquared(ht)}distanceSqToSegment(ht,ut,dt,ft){Ra.copy(ht).add(ut).multiplyScalar(0.5),Cr.copy(ut).sub(ht).normalize(),ls.copy(this.origin).sub(Ra);let pt=ht.distanceTo(ut)*0.5,mt=-this.direction.dot(Cr),gt=ls.dot(this.direction),_t=-ls.dot(Cr),xt=ls.lengthSq(),vt=Math.abs(1-mt*mt),yt,Mt,St,Tt;if(vt>0)if(yt=mt*_t-gt,Mt=mt*gt-_t,Tt=pt*vt,yt>=0)if(Mt>=-Tt)if(Mt<=Tt){let Rt=1/vt;yt*=Rt,Mt*=Rt,St=yt*(yt+mt*Mt+2*gt)+Mt*(mt*yt+Mt+2*_t)+xt}else Mt=pt,yt=Math.max(0,-(mt*Mt+gt)),St=-yt*yt+Mt*(Mt+2*_t)+xt;else Mt=-pt,yt=Math.max(0,-(mt*Mt+gt)),St=-yt*yt+Mt*(Mt+2*_t)+xt;else if(Mt<=-Tt)yt=Math.max(0,-(-mt*pt+gt)),Mt=yt>0?-pt:Math.min(Math.max(-pt,-_t),pt),St=-yt*yt+Mt*(Mt+2*_t)+xt;else if(Mt<=Tt)yt=0,Mt=Math.min(Math.max(-pt,-_t),pt),St=Mt*(Mt+2*_t)+xt;else yt=Math.max(0,-(mt*pt+gt)),Mt=yt>0?pt:Math.min(Math.max(-pt,-_t),pt),St=-yt*yt+Mt*(Mt+2*_t)+xt;else Mt=mt>0?-pt:pt,yt=Math.max(0,-(mt*Mt+gt)),St=-yt*yt+Mt*(Mt+2*_t)+xt;if(dt)dt.copy(this.origin).addScaledVector(this.direction,yt);if(ft)ft.copy(Ra).addScaledVector(Cr,Mt);return St}intersectSphere(ht,ut){$i.subVectors(ht.center,this.origin);let dt=$i.dot(this.direction),ft=$i.dot($i)-dt*dt,pt=ht.radius*ht.radius;if(ft>pt)return null;let mt=Math.sqrt(pt-ft),gt=dt-mt,_t=dt+mt;if(_t<0)return null;if(gt<0)return this.at(_t,ut);return this.at(gt,ut)}intersectsSphere(ht){if(ht.radius<0)return!1;return this.distanceSqToPoint(ht.center)<=ht.radius*ht.radius}distanceToPlane(ht){let ut=ht.normal.dot(this.direction);if(ut===0){if(ht.distanceToPoint(this.origin)===0)return 0;return null}let dt=-(this.origin.dot(ht.normal)+ht.constant)/ut;return dt>=0?dt:null}intersectPlane(ht,ut){let dt=this.distanceToPlane(ht);if(dt===null)return null;return this.at(dt,ut)}intersectsPlane(ht){let ut=ht.distanceToPoint(this.origin);if(ut===0)return!0;if(ht.normal.dot(this.direction)*ut<0)return!0;return!1}intersectBox(ht,ut){let dt,ft,pt,mt,gt,_t,xt=1/this.direction.x,vt=1/this.direction.y,yt=1/this.direction.z,Mt=this.origin;if(xt>=0)dt=(ht.min.x-Mt.x)*xt,ft=(ht.max.x-Mt.x)*xt;else dt=(ht.max.x-Mt.x)*xt,ft=(ht.min.x-Mt.x)*xt;if(vt>=0)pt=(ht.min.y-Mt.y)*vt,mt=(ht.max.y-Mt.y)*vt;else pt=(ht.max.y-Mt.y)*vt,mt=(ht.min.y-Mt.y)*vt;if(dt>mt||pt>ft)return null;if(pt>dt||isNaN(dt))dt=pt;if(mt<ft||isNaN(ft))ft=mt;if(yt>=0)gt=(ht.min.z-Mt.z)*yt,_t=(ht.max.z-Mt.z)*yt;else gt=(ht.max.z-Mt.z)*yt,_t=(ht.min.z-Mt.z)*yt;if(dt>_t||gt>ft)return null;if(gt>dt||dt!==dt)dt=gt;if(_t<ft||ft!==ft)ft=_t;if(ft<0)return null;return this.at(dt>=0?dt:ft,ut)}intersectsBox(ht){return this.intersectBox(ht,$i)!==null}intersectTriangle(ht,ut,dt,ft,pt){Ca.subVectors(ut,ht),Ir.subVectors(dt,ht),Ia.crossVectors(Ca,Ir);let mt=this.direction.dot(Ia),gt;if(mt>0){if(ft)return null;gt=1}else if(mt<0)gt=-1,mt=-mt;else return null;ls.subVectors(this.origin,ht);let _t=gt*this.direction.dot(Ir.crossVectors(ls,Ir));if(_t<0)return null;let xt=gt*this.direction.dot(Ca.cross(ls));if(xt<0)return null;if(_t+xt>mt)return null;let vt=-gt*ls.dot(Ia);if(vt<0)return null;return this.at(vt/mt,pt)}applyMatrix4(ht){return this.origin.applyMatrix4(ht),this.direction.transformDirection(ht),this}equals(ht){return ht.origin.equals(this.origin)&&ht.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class i{constructor(ht,ut,dt,ft,pt,mt,gt,_t,xt,vt,yt,Mt,St,Tt,Rt,Ct){if(i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],ht!==void 0)this.set(ht,ut,dt,ft,pt,mt,gt,_t,xt,vt,yt,Mt,St,Tt,Rt,Ct)}set(ht,ut,dt,ft,pt,mt,gt,_t,xt,vt,yt,Mt,St,Tt,Rt,Ct){let bt=this.elements;return bt[0]=ht,bt[4]=ut,bt[8]=dt,bt[12]=ft,bt[1]=pt,bt[5]=mt,bt[9]=gt,bt[13]=_t,bt[2]=xt,bt[6]=vt,bt[10]=yt,bt[14]=Mt,bt[3]=St,bt[7]=Tt,bt[11]=Rt,bt[15]=Ct,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(ht){let ut=this.elements,dt=ht.elements;return ut[0]=dt[0],ut[1]=dt[1],ut[2]=dt[2],ut[3]=dt[3],ut[4]=dt[4],ut[5]=dt[5],ut[6]=dt[6],ut[7]=dt[7],ut[8]=dt[8],ut[9]=dt[9],ut[10]=dt[10],ut[11]=dt[11],ut[12]=dt[12],ut[13]=dt[13],ut[14]=dt[14],ut[15]=dt[15],this}copyPosition(ht){let ut=this.elements,dt=ht.elements;return ut[12]=dt[12],ut[13]=dt[13],ut[14]=dt[14],this}setFromMatrix3(ht){let ut=ht.elements;return this.set(ut[0],ut[3],ut[6],0,ut[1],ut[4],ut[7],0,ut[2],ut[5],ut[8],0,0,0,0,1),this}extractBasis(ht,ut,dt){return ht.setFromMatrixColumn(this,0),ut.setFromMatrixColumn(this,1),dt.setFromMatrixColumn(this,2),this}makeBasis(ht,ut,dt){return this.set(ht.x,ut.x,dt.x,0,ht.y,ut.y,dt.y,0,ht.z,ut.z,dt.z,0,0,0,0,1),this}extractRotation(ht){let ut=this.elements,dt=ht.elements,ft=1/Ns.setFromMatrixColumn(ht,0).length(),pt=1/Ns.setFromMatrixColumn(ht,1).length(),mt=1/Ns.setFromMatrixColumn(ht,2).length();return ut[0]=dt[0]*ft,ut[1]=dt[1]*ft,ut[2]=dt[2]*ft,ut[3]=0,ut[4]=dt[4]*pt,ut[5]=dt[5]*pt,ut[6]=dt[6]*pt,ut[7]=0,ut[8]=dt[8]*mt,ut[9]=dt[9]*mt,ut[10]=dt[10]*mt,ut[11]=0,ut[12]=0,ut[13]=0,ut[14]=0,ut[15]=1,this}makeRotationFromEuler(ht){let ut=this.elements,{x:dt,y:ft,z:pt}=ht,mt=Math.cos(dt),gt=Math.sin(dt),_t=Math.cos(ft),xt=Math.sin(ft),vt=Math.cos(pt),yt=Math.sin(pt);if(ht.order==="XYZ"){let Mt=mt*vt,St=mt*yt,Tt=gt*vt,Rt=gt*yt;ut[0]=_t*vt,ut[4]=-_t*yt,ut[8]=xt,ut[1]=St+Tt*xt,ut[5]=Mt-Rt*xt,ut[9]=-gt*_t,ut[2]=Rt-Mt*xt,ut[6]=Tt+St*xt,ut[10]=mt*_t}else if(ht.order==="YXZ"){let Mt=_t*vt,St=_t*yt,Tt=xt*vt,Rt=xt*yt;ut[0]=Mt+Rt*gt,ut[4]=Tt*gt-St,ut[8]=mt*xt,ut[1]=mt*yt,ut[5]=mt*vt,ut[9]=-gt,ut[2]=St*gt-Tt,ut[6]=Rt+Mt*gt,ut[10]=mt*_t}else if(ht.order==="ZXY"){let Mt=_t*vt,St=_t*yt,Tt=xt*vt,Rt=xt*yt;ut[0]=Mt-Rt*gt,ut[4]=-mt*yt,ut[8]=Tt+St*gt,ut[1]=St+Tt*gt,ut[5]=mt*vt,ut[9]=Rt-Mt*gt,ut[2]=-mt*xt,ut[6]=gt,ut[10]=mt*_t}else if(ht.order==="ZYX"){let Mt=mt*vt,St=mt*yt,Tt=gt*vt,Rt=gt*yt;ut[0]=_t*vt,ut[4]=Tt*xt-St,ut[8]=Mt*xt+Rt,ut[1]=_t*yt,ut[5]=Rt*xt+Mt,ut[9]=St*xt-Tt,ut[2]=-xt,ut[6]=gt*_t,ut[10]=mt*_t}else if(ht.order==="YZX"){let Mt=mt*_t,St=mt*xt,Tt=gt*_t,Rt=gt*xt;ut[0]=_t*vt,ut[4]=Rt-Mt*yt,ut[8]=Tt*yt+St,ut[1]=yt,ut[5]=mt*vt,ut[9]=-gt*vt,ut[2]=-xt*vt,ut[6]=St*yt+Tt,ut[10]=Mt-Rt*yt}else if(ht.order==="XZY"){let Mt=mt*_t,St=mt*xt,Tt=gt*_t,Rt=gt*xt;ut[0]=_t*vt,ut[4]=-yt,ut[8]=xt*vt,ut[1]=Mt*yt+Rt,ut[5]=mt*vt,ut[9]=St*yt-Tt,ut[2]=Tt*yt-St,ut[6]=gt*vt,ut[10]=Rt*yt+Mt}return ut[3]=0,ut[7]=0,ut[11]=0,ut[12]=0,ut[13]=0,ut[14]=0,ut[15]=1,this}makeRotationFromQuaternion(ht){return this.compose(jh,ht,tu)}lookAt(ht,ut,dt){let ft=this.elements;if(Ci.subVectors(ht,ut),Ci.lengthSq()===0)Ci.z=1;if(Ci.normalize(),cs.crossVectors(dt,Ci),cs.lengthSq()===0){if(Math.abs(dt.z)===1)Ci.x+=0.0001;else Ci.z+=0.0001;Ci.normalize(),cs.crossVectors(dt,Ci)}return cs.normalize(),Pr.crossVectors(Ci,cs),ft[0]=cs.x,ft[4]=Pr.x,ft[8]=Ci.x,ft[1]=cs.y,ft[5]=Pr.y,ft[9]=Ci.y,ft[2]=cs.z,ft[6]=Pr.z,ft[10]=Ci.z,this}multiply(ht){return this.multiplyMatrices(this,ht)}premultiply(ht){return this.multiplyMatrices(ht,this)}multiplyMatrices(ht,ut){let dt=ht.elements,ft=ut.elements,pt=this.elements,mt=dt[0],gt=dt[4],_t=dt[8],xt=dt[12],vt=dt[1],yt=dt[5],Mt=dt[9],St=dt[13],Tt=dt[2],Rt=dt[6],Ct=dt[10],bt=dt[14],Et=dt[3],Ot=dt[7],It=dt[11],Ut=dt[15],Ht=ft[0],Ft=ft[4],kt=ft[8],Yt=ft[12],Lt=ft[1],Pt=ft[5],Bt=ft[9],Jt=ft[13],Qt=ft[2],Zt=ft[6],sn=ft[10],jt=ft[14],on=ft[3],$t=ft[7],mn=ft[11],yn=ft[15];return pt[0]=mt*Ht+gt*Lt+_t*Qt+xt*on,pt[4]=mt*Ft+gt*Pt+_t*Zt+xt*$t,pt[8]=mt*kt+gt*Bt+_t*sn+xt*mn,pt[12]=mt*Yt+gt*Jt+_t*jt+xt*yn,pt[1]=vt*Ht+yt*Lt+Mt*Qt+St*on,pt[5]=vt*Ft+yt*Pt+Mt*Zt+St*$t,pt[9]=vt*kt+yt*Bt+Mt*sn+St*mn,pt[13]=vt*Yt+yt*Jt+Mt*jt+St*yn,pt[2]=Tt*Ht+Rt*Lt+Ct*Qt+bt*on,pt[6]=Tt*Ft+Rt*Pt+Ct*Zt+bt*$t,pt[10]=Tt*kt+Rt*Bt+Ct*sn+bt*mn,pt[14]=Tt*Yt+Rt*Jt+Ct*jt+bt*yn,pt[3]=Et*Ht+Ot*Lt+It*Qt+Ut*on,pt[7]=Et*Ft+Ot*Pt+It*Zt+Ut*$t,pt[11]=Et*kt+Ot*Bt+It*sn+Ut*mn,pt[15]=Et*Yt+Ot*Jt+It*jt+Ut*yn,this}multiplyScalar(ht){let ut=this.elements;return ut[0]*=ht,ut[4]*=ht,ut[8]*=ht,ut[12]*=ht,ut[1]*=ht,ut[5]*=ht,ut[9]*=ht,ut[13]*=ht,ut[2]*=ht,ut[6]*=ht,ut[10]*=ht,ut[14]*=ht,ut[3]*=ht,ut[7]*=ht,ut[11]*=ht,ut[15]*=ht,this}determinant(){let ht=this.elements,ut=ht[0],dt=ht[4],ft=ht[8],pt=ht[12],mt=ht[1],gt=ht[5],_t=ht[9],xt=ht[13],vt=ht[2],yt=ht[6],Mt=ht[10],St=ht[14],Tt=ht[3],Rt=ht[7],Ct=ht[11],bt=ht[15];return Tt*(+pt*_t*yt-ft*xt*yt-pt*gt*Mt+dt*xt*Mt+ft*gt*St-dt*_t*St)+Rt*(+ut*_t*St-ut*xt*Mt+pt*mt*Mt-ft*mt*St+ft*xt*vt-pt*_t*vt)+Ct*(+ut*xt*yt-ut*gt*St-pt*mt*yt+dt*mt*St+pt*gt*vt-dt*xt*vt)+bt*(-ft*gt*vt-ut*_t*yt+ut*gt*Mt+ft*mt*yt-dt*mt*Mt+dt*_t*vt)}transpose(){let ht=this.elements,ut;return ut=ht[1],ht[1]=ht[4],ht[4]=ut,ut=ht[2],ht[2]=ht[8],ht[8]=ut,ut=ht[6],ht[6]=ht[9],ht[9]=ut,ut=ht[3],ht[3]=ht[12],ht[12]=ut,ut=ht[7],ht[7]=ht[13],ht[13]=ut,ut=ht[11],ht[11]=ht[14],ht[14]=ut,this}setPosition(ht,ut,dt){let ft=this.elements;if(ht.isVector3)ft[12]=ht.x,ft[13]=ht.y,ft[14]=ht.z;else ft[12]=ht,ft[13]=ut,ft[14]=dt;return this}invert(){let ht=this.elements,ut=ht[0],dt=ht[1],ft=ht[2],pt=ht[3],mt=ht[4],gt=ht[5],_t=ht[6],xt=ht[7],vt=ht[8],yt=ht[9],Mt=ht[10],St=ht[11],Tt=ht[12],Rt=ht[13],Ct=ht[14],bt=ht[15],Et=yt*Ct*xt-Rt*Mt*xt+Rt*_t*St-gt*Ct*St-yt*_t*bt+gt*Mt*bt,Ot=Tt*Mt*xt-vt*Ct*xt-Tt*_t*St+mt*Ct*St+vt*_t*bt-mt*Mt*bt,It=vt*Rt*xt-Tt*yt*xt+Tt*gt*St-mt*Rt*St-vt*gt*bt+mt*yt*bt,Ut=Tt*yt*_t-vt*Rt*_t-Tt*gt*Mt+mt*Rt*Mt+vt*gt*Ct-mt*yt*Ct,Ht=ut*Et+dt*Ot+ft*It+pt*Ut;if(Ht===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Ft=1/Ht;return ht[0]=Et*Ft,ht[1]=(Rt*Mt*pt-yt*Ct*pt-Rt*ft*St+dt*Ct*St+yt*ft*bt-dt*Mt*bt)*Ft,ht[2]=(gt*Ct*pt-Rt*_t*pt+Rt*ft*xt-dt*Ct*xt-gt*ft*bt+dt*_t*bt)*Ft,ht[3]=(yt*_t*pt-gt*Mt*pt-yt*ft*xt+dt*Mt*xt+gt*ft*St-dt*_t*St)*Ft,ht[4]=Ot*Ft,ht[5]=(vt*Ct*pt-Tt*Mt*pt+Tt*ft*St-ut*Ct*St-vt*ft*bt+ut*Mt*bt)*Ft,ht[6]=(Tt*_t*pt-mt*Ct*pt-Tt*ft*xt+ut*Ct*xt+mt*ft*bt-ut*_t*bt)*Ft,ht[7]=(mt*Mt*pt-vt*_t*pt+vt*ft*xt-ut*Mt*xt-mt*ft*St+ut*_t*St)*Ft,ht[8]=It*Ft,ht[9]=(Tt*yt*pt-vt*Rt*pt-Tt*dt*St+ut*Rt*St+vt*dt*bt-ut*yt*bt)*Ft,ht[10]=(mt*Rt*pt-Tt*gt*pt+Tt*dt*xt-ut*Rt*xt-mt*dt*bt+ut*gt*bt)*Ft,ht[11]=(vt*gt*pt-mt*yt*pt-vt*dt*xt+ut*yt*xt+mt*dt*St-ut*gt*St)*Ft,ht[12]=Ut*Ft,ht[13]=(vt*Rt*ft-Tt*yt*ft+Tt*dt*Mt-ut*Rt*Mt-vt*dt*Ct+ut*yt*Ct)*Ft,ht[14]=(Tt*gt*ft-mt*Rt*ft-Tt*dt*_t+ut*Rt*_t+mt*dt*Ct-ut*gt*Ct)*Ft,ht[15]=(mt*yt*ft-vt*gt*ft+vt*dt*_t-ut*yt*_t-mt*dt*Mt+ut*gt*Mt)*Ft,this}scale(ht){let ut=this.elements,{x:dt,y:ft,z:pt}=ht;return ut[0]*=dt,ut[4]*=ft,ut[8]*=pt,ut[1]*=dt,ut[5]*=ft,ut[9]*=pt,ut[2]*=dt,ut[6]*=ft,ut[10]*=pt,ut[3]*=dt,ut[7]*=ft,ut[11]*=pt,this}getMaxScaleOnAxis(){let ht=this.elements,ut=ht[0]*ht[0]+ht[1]*ht[1]+ht[2]*ht[2],dt=ht[4]*ht[4]+ht[5]*ht[5]+ht[6]*ht[6],ft=ht[8]*ht[8]+ht[9]*ht[9]+ht[10]*ht[10];return Math.sqrt(Math.max(ut,dt,ft))}makeTranslation(ht,ut,dt){if(ht.isVector3)this.set(1,0,0,ht.x,0,1,0,ht.y,0,0,1,ht.z,0,0,0,1);else this.set(1,0,0,ht,0,1,0,ut,0,0,1,dt,0,0,0,1);return this}makeRotationX(ht){let ut=Math.cos(ht),dt=Math.sin(ht);return this.set(1,0,0,0,0,ut,-dt,0,0,dt,ut,0,0,0,0,1),this}makeRotationY(ht){let ut=Math.cos(ht),dt=Math.sin(ht);return this.set(ut,0,dt,0,0,1,0,0,-dt,0,ut,0,0,0,0,1),this}makeRotationZ(ht){let ut=Math.cos(ht),dt=Math.sin(ht);return this.set(ut,-dt,0,0,dt,ut,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(ht,ut){let dt=Math.cos(ut),ft=Math.sin(ut),pt=1-dt,{x:mt,y:gt,z:_t}=ht,xt=pt*mt,vt=pt*gt;return this.set(xt*mt+dt,xt*gt-ft*_t,xt*_t+ft*gt,0,xt*gt+ft*_t,vt*gt+dt,vt*_t-ft*mt,0,xt*_t-ft*gt,vt*_t+ft*mt,pt*_t*_t+dt,0,0,0,0,1),this}makeScale(ht,ut,dt){return this.set(ht,0,0,0,0,ut,0,0,0,0,dt,0,0,0,0,1),this}makeShear(ht,ut,dt,ft,pt,mt){return this.set(1,dt,pt,0,ht,1,mt,0,ut,ft,1,0,0,0,0,1),this}compose(ht,ut,dt){let ft=this.elements,{_x:pt,_y:mt,_z:gt,_w:_t}=ut,xt=pt+pt,vt=mt+mt,yt=gt+gt,Mt=pt*xt,St=pt*vt,Tt=pt*yt,Rt=mt*vt,Ct=mt*yt,bt=gt*yt,Et=_t*xt,Ot=_t*vt,It=_t*yt,{x:Ut,y:Ht,z:Ft}=dt;return ft[0]=(1-(Rt+bt))*Ut,ft[1]=(St+It)*Ut,ft[2]=(Tt-Ot)*Ut,ft[3]=0,ft[4]=(St-It)*Ht,ft[5]=(1-(Mt+bt))*Ht,ft[6]=(Ct+Et)*Ht,ft[7]=0,ft[8]=(Tt+Ot)*Ft,ft[9]=(Ct-Et)*Ft,ft[10]=(1-(Mt+Rt))*Ft,ft[11]=0,ft[12]=ht.x,ft[13]=ht.y,ft[14]=ht.z,ft[15]=1,this}decompose(ht,ut,dt){let ft=this.elements,pt=Ns.set(ft[0],ft[1],ft[2]).length(),mt=Ns.set(ft[4],ft[5],ft[6]).length(),gt=Ns.set(ft[8],ft[9],ft[10]).length();if(this.determinant()<0)pt=-pt;ht.x=ft[12],ht.y=ft[13],ht.z=ft[14],Bi.copy(this);let xt=1/pt,vt=1/mt,yt=1/gt;return Bi.elements[0]*=xt,Bi.elements[1]*=xt,Bi.elements[2]*=xt,Bi.elements[4]*=vt,Bi.elements[5]*=vt,Bi.elements[6]*=vt,Bi.elements[8]*=yt,Bi.elements[9]*=yt,Bi.elements[10]*=yt,ut.setFromRotationMatrix(Bi),dt.x=pt,dt.y=mt,dt.z=gt,this}makePerspective(ht,ut,dt,ft,pt,mt,gt=2000,_t=!1){let xt=this.elements,vt=2*pt/(ut-ht),yt=2*pt/(dt-ft),Mt=(ut+ht)/(ut-ht),St=(dt+ft)/(dt-ft),Tt,Rt;if(_t)Tt=pt/(mt-pt),Rt=mt*pt/(mt-pt);else if(gt===2000)Tt=-(mt+pt)/(mt-pt),Rt=-2*mt*pt/(mt-pt);else if(gt===2001)Tt=-mt/(mt-pt),Rt=-mt*pt/(mt-pt);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+gt);return xt[0]=vt,xt[4]=0,xt[8]=Mt,xt[12]=0,xt[1]=0,xt[5]=yt,xt[9]=St,xt[13]=0,xt[2]=0,xt[6]=0,xt[10]=Tt,xt[14]=Rt,xt[3]=0,xt[7]=0,xt[11]=-1,xt[15]=0,this}makeOrthographic(ht,ut,dt,ft,pt,mt,gt=2000,_t=!1){let xt=this.elements,vt=2/(ut-ht),yt=2/(dt-ft),Mt=-(ut+ht)/(ut-ht),St=-(dt+ft)/(dt-ft),Tt,Rt;if(_t)Tt=1/(mt-pt),Rt=mt/(mt-pt);else if(gt===2000)Tt=-2/(mt-pt),Rt=-(mt+pt)/(mt-pt);else if(gt===2001)Tt=-1/(mt-pt),Rt=-pt/(mt-pt);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+gt);return xt[0]=vt,xt[4]=0,xt[8]=0,xt[12]=Mt,xt[1]=0,xt[5]=yt,xt[9]=0,xt[13]=St,xt[2]=0,xt[6]=0,xt[10]=Tt,xt[14]=Rt,xt[3]=0,xt[7]=0,xt[11]=0,xt[15]=1,this}equals(ht){let ut=this.elements,dt=ht.elements;for(let ft=0;ft<16;ft++)if(ut[ft]!==dt[ft])return!1;return!0}fromArray(ht,ut=0){for(let dt=0;dt<16;dt++)this.elements[dt]=ht[dt+ut];return this}toArray(ht=[],ut=0){let dt=this.elements;return ht[ut]=dt[0],ht[ut+1]=dt[1],ht[ut+2]=dt[2],ht[ut+3]=dt[3],ht[ut+4]=dt[4],ht[ut+5]=dt[5],ht[ut+6]=dt[6],ht[ut+7]=dt[7],ht[ut+8]=dt[8],ht[ut+9]=dt[9],ht[ut+10]=dt[10],ht[ut+11]=dt[11],ht[ut+12]=dt[12],ht[ut+13]=dt[13],ht[ut+14]=dt[14],ht[ut+15]=dt[15],ht}}var Ns=new e,Bi=new i,jh=new e(0,0,0),tu=new e(1,1,1),cs=new e,Pr=new e,Ci=new e,hl=new i,ul=new L;class Gi{constructor(ht=0,ut=0,dt=0,ft=Gi.DEFAULT_ORDER){this.isEuler=!0,this._x=ht,this._y=ut,this._z=dt,this._order=ft}get x(){return this._x}set x(ht){this._x=ht,this._onChangeCallback()}get y(){return this._y}set y(ht){this._y=ht,this._onChangeCallback()}get z(){return this._z}set z(ht){this._z=ht,this._onChangeCallback()}get order(){return this._order}set order(ht){this._order=ht,this._onChangeCallback()}set(ht,ut,dt,ft=this._order){return this._x=ht,this._y=ut,this._z=dt,this._order=ft,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(ht){return this._x=ht._x,this._y=ht._y,this._z=ht._z,this._order=ht._order,this._onChangeCallback(),this}setFromRotationMatrix(ht,ut=this._order,dt=!0){let ft=ht.elements,pt=ft[0],mt=ft[4],gt=ft[8],_t=ft[1],xt=ft[5],vt=ft[9],yt=ft[2],Mt=ft[6],St=ft[10];switch(ut){case"XYZ":if(this._y=Math.asin(Yn(gt,-1,1)),Math.abs(gt)<0.9999999)this._x=Math.atan2(-vt,St),this._z=Math.atan2(-mt,pt);else this._x=Math.atan2(Mt,xt),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Yn(vt,-1,1)),Math.abs(vt)<0.9999999)this._y=Math.atan2(gt,St),this._z=Math.atan2(_t,xt);else this._y=Math.atan2(-yt,pt),this._z=0;break;case"ZXY":if(this._x=Math.asin(Yn(Mt,-1,1)),Math.abs(Mt)<0.9999999)this._y=Math.atan2(-yt,St),this._z=Math.atan2(-mt,xt);else this._y=0,this._z=Math.atan2(_t,pt);break;case"ZYX":if(this._y=Math.asin(-Yn(yt,-1,1)),Math.abs(yt)<0.9999999)this._x=Math.atan2(Mt,St),this._z=Math.atan2(_t,pt);else this._x=0,this._z=Math.atan2(-mt,xt);break;case"YZX":if(this._z=Math.asin(Yn(_t,-1,1)),Math.abs(_t)<0.9999999)this._x=Math.atan2(-vt,xt),this._y=Math.atan2(-yt,pt);else this._x=0,this._y=Math.atan2(gt,St);break;case"XZY":if(this._z=Math.asin(-Yn(mt,-1,1)),Math.abs(mt)<0.9999999)this._x=Math.atan2(Mt,xt),this._y=Math.atan2(gt,pt);else this._x=Math.atan2(-vt,St),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+ut)}if(this._order=ut,dt===!0)this._onChangeCallback();return this}setFromQuaternion(ht,ut,dt){return hl.makeRotationFromQuaternion(ht),this.setFromRotationMatrix(hl,ut,dt)}setFromVector3(ht,ut=this._order){return this.set(ht.x,ht.y,ht.z,ut)}reorder(ht){return ul.setFromEuler(this),this.setFromQuaternion(ul,ht)}equals(ht){return ht._x===this._x&&ht._y===this._y&&ht._z===this._z&&ht._order===this._order}fromArray(ht){if(this._x=ht[0],this._y=ht[1],this._z=ht[2],ht[3]!==void 0)this._order=ht[3];return this._onChangeCallback(),this}toArray(ht=[],ut=0){return ht[ut]=this._x,ht[ut+1]=this._y,ht[ut+2]=this._z,ht[ut+3]=this._order,ht}_onChange(ht){return this._onChangeCallback=ht,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gi.DEFAULT_ORDER="XYZ";class vr{constructor(){this.mask=1}set(ht){this.mask=(1<<ht|0)>>>0}enable(ht){this.mask|=1<<ht|0}enableAll(){this.mask=-1}toggle(ht){this.mask^=1<<ht|0}disable(ht){this.mask&=~(1<<ht|0)}disableAll(){this.mask=0}test(ht){return(this.mask&ht.mask)!==0}isEnabled(ht){return(this.mask&(1<<ht|0))!==0}}var eu=0,dl=new e,Fs=new L,Ki=new i,Lr=new e,rr=new e,nu=new e,iu=new L,fl=new e(1,0,0),pl=new e(0,1,0),ml=new e(0,0,1),gl={type:"added"},su={type:"removed"},Os={type:"childadded",child:null},Pa={type:"childremoved",child:null};class c extends fs{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=c.DEFAULT_UP.clone();let ht=new e,ut=new Gi,dt=new L,ft=new e(1,1,1);function pt(){dt.setFromEuler(ut,!1)}function mt(){ut.setFromQuaternion(dt,void 0,!1)}ut._onChange(pt),dt._onChange(mt),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:ht},rotation:{configurable:!0,enumerable:!0,value:ut},quaternion:{configurable:!0,enumerable:!0,value:dt},scale:{configurable:!0,enumerable:!0,value:ft},modelViewMatrix:{value:new i},normalMatrix:{value:new Wn}}),this.matrix=new i,this.matrixWorld=new i,this.matrixAutoUpdate=c.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=c.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(ht){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(ht),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(ht){return this.quaternion.premultiply(ht),this}setRotationFromAxisAngle(ht,ut){this.quaternion.setFromAxisAngle(ht,ut)}setRotationFromEuler(ht){this.quaternion.setFromEuler(ht,!0)}setRotationFromMatrix(ht){this.quaternion.setFromRotationMatrix(ht)}setRotationFromQuaternion(ht){this.quaternion.copy(ht)}rotateOnAxis(ht,ut){return Fs.setFromAxisAngle(ht,ut),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(ht,ut){return Fs.setFromAxisAngle(ht,ut),this.quaternion.premultiply(Fs),this}rotateX(ht){return this.rotateOnAxis(fl,ht)}rotateY(ht){return this.rotateOnAxis(pl,ht)}rotateZ(ht){return this.rotateOnAxis(ml,ht)}translateOnAxis(ht,ut){return dl.copy(ht).applyQuaternion(this.quaternion),this.position.add(dl.multiplyScalar(ut)),this}translateX(ht){return this.translateOnAxis(fl,ht)}translateY(ht){return this.translateOnAxis(pl,ht)}translateZ(ht){return this.translateOnAxis(ml,ht)}localToWorld(ht){return this.updateWorldMatrix(!0,!1),ht.applyMatrix4(this.matrixWorld)}worldToLocal(ht){return this.updateWorldMatrix(!0,!1),ht.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(ht,ut,dt){if(ht.isVector3)Lr.copy(ht);else Lr.set(ht,ut,dt);let ft=this.parent;if(this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Ki.lookAt(rr,Lr,this.up);else Ki.lookAt(Lr,rr,this.up);if(this.quaternion.setFromRotationMatrix(Ki),ft)Ki.extractRotation(ft.matrixWorld),Fs.setFromRotationMatrix(Ki),this.quaternion.premultiply(Fs.invert())}add(ht){if(arguments.length>1){for(let ut=0;ut<arguments.length;ut++)this.add(arguments[ut]);return this}if(ht===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",ht),this;if(ht&&ht.isObject3D)ht.removeFromParent(),ht.parent=this,this.children.push(ht),ht.dispatchEvent(gl),Os.child=ht,this.dispatchEvent(Os),Os.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",ht);return this}remove(ht){if(arguments.length>1){for(let dt=0;dt<arguments.length;dt++)this.remove(arguments[dt]);return this}let ut=this.children.indexOf(ht);if(ut!==-1)ht.parent=null,this.children.splice(ut,1),ht.dispatchEvent(su),Pa.child=ht,this.dispatchEvent(Pa),Pa.child=null;return this}removeFromParent(){let ht=this.parent;if(ht!==null)ht.remove(this);return this}clear(){return this.remove(...this.children)}attach(ht){if(this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),ht.parent!==null)ht.parent.updateWorldMatrix(!0,!1),Ki.multiply(ht.parent.matrixWorld);return ht.applyMatrix4(Ki),ht.removeFromParent(),ht.parent=this,this.children.push(ht),ht.updateWorldMatrix(!1,!0),ht.dispatchEvent(gl),Os.child=ht,this.dispatchEvent(Os),Os.child=null,this}getObjectById(ht){return this.getObjectByProperty("id",ht)}getObjectByName(ht){return this.getObjectByProperty("name",ht)}getObjectByProperty(ht,ut){if(this[ht]===ut)return this;for(let dt=0,ft=this.children.length;dt<ft;dt++){let mt=this.children[dt].getObjectByProperty(ht,ut);if(mt!==void 0)return mt}return}getObjectsByProperty(ht,ut,dt=[]){if(this[ht]===ut)dt.push(this);let ft=this.children;for(let pt=0,mt=ft.length;pt<mt;pt++)ft[pt].getObjectsByProperty(ht,ut,dt);return dt}getWorldPosition(ht){return this.updateWorldMatrix(!0,!1),ht.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(ht){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,ht,nu),ht}getWorldScale(ht){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,iu,ht),ht}getWorldDirection(ht){this.updateWorldMatrix(!0,!1);let ut=this.matrixWorld.elements;return ht.set(ut[8],ut[9],ut[10]).normalize()}raycast(){}traverse(ht){ht(this);let ut=this.children;for(let dt=0,ft=ut.length;dt<ft;dt++)ut[dt].traverse(ht)}traverseVisible(ht){if(this.visible===!1)return;ht(this);let ut=this.children;for(let dt=0,ft=ut.length;dt<ft;dt++)ut[dt].traverseVisible(ht)}traverseAncestors(ht){let ut=this.parent;if(ut!==null)ht(ut),ut.traverseAncestors(ht)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(ht){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||ht){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,ht=!0}let ut=this.children;for(let dt=0,ft=ut.length;dt<ft;dt++)ut[dt].updateMatrixWorld(ht)}updateWorldMatrix(ht,ut){let dt=this.parent;if(ht===!0&&dt!==null)dt.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(ut===!0){let ft=this.children;for(let pt=0,mt=ft.length;pt<mt;pt++)ft[pt].updateWorldMatrix(!1,!0)}}toJSON(ht){let ut=ht===void 0||typeof ht==="string",dt={};if(ut)ht={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},dt.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let ft={};if(ft.uuid=this.uuid,ft.type=this.type,this.name!=="")ft.name=this.name;if(this.castShadow===!0)ft.castShadow=!0;if(this.receiveShadow===!0)ft.receiveShadow=!0;if(this.visible===!1)ft.visible=!1;if(this.frustumCulled===!1)ft.frustumCulled=!1;if(this.renderOrder!==0)ft.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)ft.userData=this.userData;if(ft.layers=this.layers.mask,ft.matrix=this.matrix.toArray(),ft.up=this.up.toArray(),this.matrixAutoUpdate===!1)ft.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(ft.type="InstancedMesh",ft.count=this.count,ft.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)ft.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(ft.type="BatchedMesh",ft.perObjectFrustumCulled=this.perObjectFrustumCulled,ft.sortObjects=this.sortObjects,ft.drawRanges=this._drawRanges,ft.reservedRanges=this._reservedRanges,ft.geometryInfo=this._geometryInfo.map((gt)=>({...gt,boundingBox:gt.boundingBox?gt.boundingBox.toJSON():void 0,boundingSphere:gt.boundingSphere?gt.boundingSphere.toJSON():void 0})),ft.instanceInfo=this._instanceInfo.map((gt)=>({...gt})),ft.availableInstanceIds=this._availableInstanceIds.slice(),ft.availableGeometryIds=this._availableGeometryIds.slice(),ft.nextIndexStart=this._nextIndexStart,ft.nextVertexStart=this._nextVertexStart,ft.geometryCount=this._geometryCount,ft.maxInstanceCount=this._maxInstanceCount,ft.maxVertexCount=this._maxVertexCount,ft.maxIndexCount=this._maxIndexCount,ft.geometryInitialized=this._geometryInitialized,ft.matricesTexture=this._matricesTexture.toJSON(ht),ft.indirectTexture=this._indirectTexture.toJSON(ht),this._colorsTexture!==null)ft.colorsTexture=this._colorsTexture.toJSON(ht);if(this.boundingSphere!==null)ft.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)ft.boundingBox=this.boundingBox.toJSON()}function pt(gt,_t){if(gt[_t.uuid]===void 0)gt[_t.uuid]=_t.toJSON(ht);return _t.uuid}if(this.isScene){if(this.background){if(this.background.isColor)ft.background=this.background.toJSON();else if(this.background.isTexture)ft.background=this.background.toJSON(ht).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)ft.environment=this.environment.toJSON(ht).uuid}else if(this.isMesh||this.isLine||this.isPoints){ft.geometry=pt(ht.geometries,this.geometry);let gt=this.geometry.parameters;if(gt!==void 0&&gt.shapes!==void 0){let _t=gt.shapes;if(Array.isArray(_t))for(let xt=0,vt=_t.length;xt<vt;xt++){let yt=_t[xt];pt(ht.shapes,yt)}else pt(ht.shapes,_t)}}if(this.isSkinnedMesh){if(ft.bindMode=this.bindMode,ft.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)pt(ht.skeletons,this.skeleton),ft.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let gt=[];for(let _t=0,xt=this.material.length;_t<xt;_t++)gt.push(pt(ht.materials,this.material[_t]));ft.material=gt}else ft.material=pt(ht.materials,this.material);if(this.children.length>0){ft.children=[];for(let gt=0;gt<this.children.length;gt++)ft.children.push(this.children[gt].toJSON(ht).object)}if(this.animations.length>0){ft.animations=[];for(let gt=0;gt<this.animations.length;gt++){let _t=this.animations[gt];ft.animations.push(pt(ht.animations,_t))}}if(ut){let gt=mt(ht.geometries),_t=mt(ht.materials),xt=mt(ht.textures),vt=mt(ht.images),yt=mt(ht.shapes),Mt=mt(ht.skeletons),St=mt(ht.animations),Tt=mt(ht.nodes);if(gt.length>0)dt.geometries=gt;if(_t.length>0)dt.materials=_t;if(xt.length>0)dt.textures=xt;if(vt.length>0)dt.images=vt;if(yt.length>0)dt.shapes=yt;if(Mt.length>0)dt.skeletons=Mt;if(St.length>0)dt.animations=St;if(Tt.length>0)dt.nodes=Tt}return dt.object=ft,dt;function mt(gt){let _t=[];for(let xt in gt){let vt=gt[xt];delete vt.metadata,_t.push(vt)}return _t}}clone(ht){return new this.constructor().copy(this,ht)}copy(ht,ut=!0){if(this.name=ht.name,this.up.copy(ht.up),this.position.copy(ht.position),this.rotation.order=ht.rotation.order,this.quaternion.copy(ht.quaternion),this.scale.copy(ht.scale),this.matrix.copy(ht.matrix),this.matrixWorld.copy(ht.matrixWorld),this.matrixAutoUpdate=ht.matrixAutoUpdate,this.matrixWorldAutoUpdate=ht.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=ht.matrixWorldNeedsUpdate,this.layers.mask=ht.layers.mask,this.visible=ht.visible,this.castShadow=ht.castShadow,this.receiveShadow=ht.receiveShadow,this.frustumCulled=ht.frustumCulled,this.renderOrder=ht.renderOrder,this.animations=ht.animations.slice(),this.userData=JSON.parse(JSON.stringify(ht.userData)),ut===!0)for(let dt=0;dt<ht.children.length;dt++){let ft=ht.children[dt];this.add(ft.clone())}return this}}c.DEFAULT_UP=new e(0,1,0);c.DEFAULT_MATRIX_AUTO_UPDATE=!0;c.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zi=new e,Qi=new e,La=new e,ji=new e,Bs=new e,zs=new e,_l=new e,Da=new e,Ua=new e,Na=new e,Fa=new Qn,Oa=new Qn,Ba=new Qn;class Fi{constructor(ht=new e,ut=new e,dt=new e){this.a=ht,this.b=ut,this.c=dt}static getNormal(ht,ut,dt,ft){ft.subVectors(dt,ut),zi.subVectors(ht,ut),ft.cross(zi);let pt=ft.lengthSq();if(pt>0)return ft.multiplyScalar(1/Math.sqrt(pt));return ft.set(0,0,0)}static getBarycoord(ht,ut,dt,ft,pt){zi.subVectors(ft,ut),Qi.subVectors(dt,ut),La.subVectors(ht,ut);let mt=zi.dot(zi),gt=zi.dot(Qi),_t=zi.dot(La),xt=Qi.dot(Qi),vt=Qi.dot(La),yt=mt*xt-gt*gt;if(yt===0)return pt.set(0,0,0),null;let Mt=1/yt,St=(xt*_t-gt*vt)*Mt,Tt=(mt*vt-gt*_t)*Mt;return pt.set(1-St-Tt,Tt,St)}static containsPoint(ht,ut,dt,ft){if(this.getBarycoord(ht,ut,dt,ft,ji)===null)return!1;return ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(ht,ut,dt,ft,pt,mt,gt,_t){if(this.getBarycoord(ht,ut,dt,ft,ji)===null){if(_t.x=0,_t.y=0,"z"in _t)_t.z=0;if("w"in _t)_t.w=0;return null}return _t.setScalar(0),_t.addScaledVector(pt,ji.x),_t.addScaledVector(mt,ji.y),_t.addScaledVector(gt,ji.z),_t}static getInterpolatedAttribute(ht,ut,dt,ft,pt,mt){return Fa.setScalar(0),Oa.setScalar(0),Ba.setScalar(0),Fa.fromBufferAttribute(ht,ut),Oa.fromBufferAttribute(ht,dt),Ba.fromBufferAttribute(ht,ft),mt.setScalar(0),mt.addScaledVector(Fa,pt.x),mt.addScaledVector(Oa,pt.y),mt.addScaledVector(Ba,pt.z),mt}static isFrontFacing(ht,ut,dt,ft){return zi.subVectors(dt,ut),Qi.subVectors(ht,ut),zi.cross(Qi).dot(ft)<0?!0:!1}set(ht,ut,dt){return this.a.copy(ht),this.b.copy(ut),this.c.copy(dt),this}setFromPointsAndIndices(ht,ut,dt,ft){return this.a.copy(ht[ut]),this.b.copy(ht[dt]),this.c.copy(ht[ft]),this}setFromAttributeAndIndices(ht,ut,dt,ft){return this.a.fromBufferAttribute(ht,ut),this.b.fromBufferAttribute(ht,dt),this.c.fromBufferAttribute(ht,ft),this}clone(){return new this.constructor().copy(this)}copy(ht){return this.a.copy(ht.a),this.b.copy(ht.b),this.c.copy(ht.c),this}getArea(){return zi.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),zi.cross(Qi).length()*0.5}getMidpoint(ht){return ht.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(ht){return Fi.getNormal(this.a,this.b,this.c,ht)}getPlane(ht){return ht.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(ht,ut){return Fi.getBarycoord(ht,this.a,this.b,this.c,ut)}getInterpolation(ht,ut,dt,ft,pt){return Fi.getInterpolation(ht,this.a,this.b,this.c,ut,dt,ft,pt)}containsPoint(ht){return Fi.containsPoint(ht,this.a,this.b,this.c)}isFrontFacing(ht){return Fi.isFrontFacing(this.a,this.b,this.c,ht)}intersectsBox(ht){return ht.intersectsTriangle(this)}closestPointToPoint(ht,ut){let dt=this.a,ft=this.b,pt=this.c,mt,gt;Bs.subVectors(ft,dt),zs.subVectors(pt,dt),Da.subVectors(ht,dt);let _t=Bs.dot(Da),xt=zs.dot(Da);if(_t<=0&&xt<=0)return ut.copy(dt);Ua.subVectors(ht,ft);let vt=Bs.dot(Ua),yt=zs.dot(Ua);if(vt>=0&&yt<=vt)return ut.copy(ft);let Mt=_t*yt-vt*xt;if(Mt<=0&&_t>=0&&vt<=0)return mt=_t/(_t-vt),ut.copy(dt).addScaledVector(Bs,mt);Na.subVectors(ht,pt);let St=Bs.dot(Na),Tt=zs.dot(Na);if(Tt>=0&&St<=Tt)return ut.copy(pt);let Rt=St*xt-_t*Tt;if(Rt<=0&&xt>=0&&Tt<=0)return gt=xt/(xt-Tt),ut.copy(dt).addScaledVector(zs,gt);let Ct=vt*Tt-St*yt;if(Ct<=0&&yt-vt>=0&&St-Tt>=0)return _l.subVectors(pt,ft),gt=(yt-vt)/(yt-vt+(St-Tt)),ut.copy(ft).addScaledVector(_l,gt);let bt=1/(Ct+Rt+Mt);return mt=Rt*bt,gt=Mt*bt,ut.copy(dt).addScaledVector(Bs,mt).addScaledVector(zs,gt)}equals(ht){return ht.a.equals(this.a)&&ht.b.equals(this.b)&&ht.c.equals(this.c)}}var Oc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function za(ht,ut,dt){if(dt<0)dt+=1;if(dt>1)dt-=1;if(dt<0.16666666666666666)return ht+(ut-ht)*6*dt;if(dt<0.5)return ut;if(dt<0.6666666666666666)return ht+(ut-ht)*6*(0.6666666666666666-dt);return ht}class n{constructor(ht,ut,dt){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(ht,ut,dt)}set(ht,ut,dt){if(ut===void 0&&dt===void 0){let ft=ht;if(ft&&ft.isColor)this.copy(ft);else if(typeof ft==="number")this.setHex(ft);else if(typeof ft==="string")this.setStyle(ft)}else this.setRGB(ht,ut,dt);return this}setScalar(ht){return this.r=ht,this.g=ht,this.b=ht,this}setHex(ht,ut="srgb"){return ht=Math.floor(ht),this.r=(ht>>16&255)/255,this.g=(ht>>8&255)/255,this.b=(ht&255)/255,r.colorSpaceToWorking(this,ut),this}setRGB(ht,ut,dt,ft=r.workingColorSpace){return this.r=ht,this.g=ut,this.b=dt,r.colorSpaceToWorking(this,ft),this}setHSL(ht,ut,dt,ft=r.workingColorSpace){if(ht=wo(ht,1),ut=Yn(ut,0,1),dt=Yn(dt,0,1),ut===0)this.r=this.g=this.b=dt;else{let pt=dt<=0.5?dt*(1+ut):dt+ut-dt*ut,mt=2*dt-pt;this.r=za(mt,pt,ht+0.3333333333333333),this.g=za(mt,pt,ht),this.b=za(mt,pt,ht-0.3333333333333333)}return r.colorSpaceToWorking(this,ft),this}setStyle(ht,ut="srgb"){function dt(pt){if(pt===void 0)return;if(parseFloat(pt)<1)console.warn("THREE.Color: Alpha component of "+ht+" will be ignored.")}let ft;if(ft=/^(\w+)\(([^\)]*)\)/.exec(ht)){let pt,mt=ft[1],gt=ft[2];switch(mt){case"rgb":case"rgba":if(pt=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(gt))return dt(pt[4]),this.setRGB(Math.min(255,parseInt(pt[1],10))/255,Math.min(255,parseInt(pt[2],10))/255,Math.min(255,parseInt(pt[3],10))/255,ut);if(pt=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(gt))return dt(pt[4]),this.setRGB(Math.min(100,parseInt(pt[1],10))/100,Math.min(100,parseInt(pt[2],10))/100,Math.min(100,parseInt(pt[3],10))/100,ut);break;case"hsl":case"hsla":if(pt=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(gt))return dt(pt[4]),this.setHSL(parseFloat(pt[1])/360,parseFloat(pt[2])/100,parseFloat(pt[3])/100,ut);break;default:console.warn("THREE.Color: Unknown color model "+ht)}}else if(ft=/^\#([A-Fa-f\d]+)$/.exec(ht)){let pt=ft[1],mt=pt.length;if(mt===3)return this.setRGB(parseInt(pt.charAt(0),16)/15,parseInt(pt.charAt(1),16)/15,parseInt(pt.charAt(2),16)/15,ut);else if(mt===6)return this.setHex(parseInt(pt,16),ut);else console.warn("THREE.Color: Invalid hex color "+ht)}else if(ht&&ht.length>0)return this.setColorName(ht,ut);return this}setColorName(ht,ut="srgb"){let dt=Oc[ht.toLowerCase()];if(dt!==void 0)this.setHex(dt,ut);else console.warn("THREE.Color: Unknown color "+ht);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(ht){return this.r=ht.r,this.g=ht.g,this.b=ht.b,this}copySRGBToLinear(ht){return this.r=is(ht.r),this.g=is(ht.g),this.b=is(ht.b),this}copyLinearToSRGB(ht){return this.r=Xs(ht.r),this.g=Xs(ht.g),this.b=Xs(ht.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(ht="srgb"){return r.workingToColorSpace(Si.copy(this),ht),Math.round(Yn(Si.r*255,0,255))*65536+Math.round(Yn(Si.g*255,0,255))*256+Math.round(Yn(Si.b*255,0,255))}getHexString(ht="srgb"){return("000000"+this.getHex(ht).toString(16)).slice(-6)}getHSL(ht,ut=r.workingColorSpace){r.workingToColorSpace(Si.copy(this),ut);let{r:dt,g:ft,b:pt}=Si,mt=Math.max(dt,ft,pt),gt=Math.min(dt,ft,pt),_t,xt,vt=(gt+mt)/2;if(gt===mt)_t=0,xt=0;else{let yt=mt-gt;switch(xt=vt<=0.5?yt/(mt+gt):yt/(2-mt-gt),mt){case dt:_t=(ft-pt)/yt+(ft<pt?6:0);break;case ft:_t=(pt-dt)/yt+2;break;case pt:_t=(dt-ft)/yt+4;break}_t/=6}return ht.h=_t,ht.s=xt,ht.l=vt,ht}getRGB(ht,ut=r.workingColorSpace){return r.workingToColorSpace(Si.copy(this),ut),ht.r=Si.r,ht.g=Si.g,ht.b=Si.b,ht}getStyle(ht="srgb"){r.workingToColorSpace(Si.copy(this),ht);let{r:ut,g:dt,b:ft}=Si;if(ht!=="srgb")return`color(${ht} ${ut.toFixed(3)} ${dt.toFixed(3)} ${ft.toFixed(3)})`;return`rgb(${Math.round(ut*255)},${Math.round(dt*255)},${Math.round(ft*255)})`}offsetHSL(ht,ut,dt){return this.getHSL(hs),this.setHSL(hs.h+ht,hs.s+ut,hs.l+dt)}add(ht){return this.r+=ht.r,this.g+=ht.g,this.b+=ht.b,this}addColors(ht,ut){return this.r=ht.r+ut.r,this.g=ht.g+ut.g,this.b=ht.b+ut.b,this}addScalar(ht){return this.r+=ht,this.g+=ht,this.b+=ht,this}sub(ht){return this.r=Math.max(0,this.r-ht.r),this.g=Math.max(0,this.g-ht.g),this.b=Math.max(0,this.b-ht.b),this}multiply(ht){return this.r*=ht.r,this.g*=ht.g,this.b*=ht.b,this}multiplyScalar(ht){return this.r*=ht,this.g*=ht,this.b*=ht,this}lerp(ht,ut){return this.r+=(ht.r-this.r)*ut,this.g+=(ht.g-this.g)*ut,this.b+=(ht.b-this.b)*ut,this}lerpColors(ht,ut,dt){return this.r=ht.r+(ut.r-ht.r)*dt,this.g=ht.g+(ut.g-ht.g)*dt,this.b=ht.b+(ut.b-ht.b)*dt,this}lerpHSL(ht,ut){this.getHSL(hs),ht.getHSL(Dr);let dt=dr(hs.h,Dr.h,ut),ft=dr(hs.s,Dr.s,ut),pt=dr(hs.l,Dr.l,ut);return this.setHSL(dt,ft,pt),this}setFromVector3(ht){return this.r=ht.x,this.g=ht.y,this.b=ht.z,this}applyMatrix3(ht){let ut=this.r,dt=this.g,ft=this.b,pt=ht.elements;return this.r=pt[0]*ut+pt[3]*dt+pt[6]*ft,this.g=pt[1]*ut+pt[4]*dt+pt[7]*ft,this.b=pt[2]*ut+pt[5]*dt+pt[8]*ft,this}equals(ht){return ht.r===this.r&&ht.g===this.g&&ht.b===this.b}fromArray(ht,ut=0){return this.r=ht[ut],this.g=ht[ut+1],this.b=ht[ut+2],this}toArray(ht=[],ut=0){return ht[ut]=this.r,ht[ut+1]=this.g,ht[ut+2]=this.b,ht}fromBufferAttribute(ht,ut){return this.r=ht.getX(ut),this.g=ht.getY(ut),this.b=ht.getZ(ut),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Si=new n;n.NAMES=Oc;var ru=0;class I extends fs{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=Hi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new n(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(ht){if(this._alphaTest>0!==ht>0)this.version++;this._alphaTest=ht}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(ht){if(ht===void 0)return;for(let ut in ht){let dt=ht[ut];if(dt===void 0){console.warn(`THREE.Material: parameter '${ut}' has value of undefined.`);continue}let ft=this[ut];if(ft===void 0){console.warn(`THREE.Material: '${ut}' is not a property of THREE.${this.type}.`);continue}if(ft&&ft.isColor)ft.set(dt);else if(ft&&ft.isVector3&&(dt&&dt.isVector3))ft.copy(dt);else this[ut]=dt}}toJSON(ht){let ut=ht===void 0||typeof ht==="string";if(ut)ht={textures:{},images:{}};let dt={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(dt.uuid=this.uuid,dt.type=this.type,this.name!=="")dt.name=this.name;if(this.color&&this.color.isColor)dt.color=this.color.getHex();if(this.roughness!==void 0)dt.roughness=this.roughness;if(this.metalness!==void 0)dt.metalness=this.metalness;if(this.sheen!==void 0)dt.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)dt.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)dt.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)dt.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)dt.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)dt.specular=this.specular.getHex();if(this.specularIntensity!==void 0)dt.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)dt.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)dt.shininess=this.shininess;if(this.clearcoat!==void 0)dt.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)dt.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)dt.clearcoatMap=this.clearcoatMap.toJSON(ht).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)dt.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(ht).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)dt.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(ht).uuid,dt.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)dt.sheenColorMap=this.sheenColorMap.toJSON(ht).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)dt.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(ht).uuid;if(this.dispersion!==void 0)dt.dispersion=this.dispersion;if(this.iridescence!==void 0)dt.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)dt.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)dt.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)dt.iridescenceMap=this.iridescenceMap.toJSON(ht).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)dt.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(ht).uuid;if(this.anisotropy!==void 0)dt.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)dt.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)dt.anisotropyMap=this.anisotropyMap.toJSON(ht).uuid;if(this.map&&this.map.isTexture)dt.map=this.map.toJSON(ht).uuid;if(this.matcap&&this.matcap.isTexture)dt.matcap=this.matcap.toJSON(ht).uuid;if(this.alphaMap&&this.alphaMap.isTexture)dt.alphaMap=this.alphaMap.toJSON(ht).uuid;if(this.lightMap&&this.lightMap.isTexture)dt.lightMap=this.lightMap.toJSON(ht).uuid,dt.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)dt.aoMap=this.aoMap.toJSON(ht).uuid,dt.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)dt.bumpMap=this.bumpMap.toJSON(ht).uuid,dt.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)dt.normalMap=this.normalMap.toJSON(ht).uuid,dt.normalMapType=this.normalMapType,dt.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)dt.displacementMap=this.displacementMap.toJSON(ht).uuid,dt.displacementScale=this.displacementScale,dt.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)dt.roughnessMap=this.roughnessMap.toJSON(ht).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)dt.metalnessMap=this.metalnessMap.toJSON(ht).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)dt.emissiveMap=this.emissiveMap.toJSON(ht).uuid;if(this.specularMap&&this.specularMap.isTexture)dt.specularMap=this.specularMap.toJSON(ht).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)dt.specularIntensityMap=this.specularIntensityMap.toJSON(ht).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)dt.specularColorMap=this.specularColorMap.toJSON(ht).uuid;if(this.envMap&&this.envMap.isTexture){if(dt.envMap=this.envMap.toJSON(ht).uuid,this.combine!==void 0)dt.combine=this.combine}if(this.envMapRotation!==void 0)dt.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)dt.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)dt.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)dt.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)dt.gradientMap=this.gradientMap.toJSON(ht).uuid;if(this.transmission!==void 0)dt.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)dt.transmissionMap=this.transmissionMap.toJSON(ht).uuid;if(this.thickness!==void 0)dt.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)dt.thicknessMap=this.thicknessMap.toJSON(ht).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)dt.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)dt.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)dt.size=this.size;if(this.shadowSide!==null)dt.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)dt.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)dt.blending=this.blending;if(this.side!==0)dt.side=this.side;if(this.vertexColors===!0)dt.vertexColors=!0;if(this.opacity<1)dt.opacity=this.opacity;if(this.transparent===!0)dt.transparent=!0;if(this.blendSrc!==204)dt.blendSrc=this.blendSrc;if(this.blendDst!==205)dt.blendDst=this.blendDst;if(this.blendEquation!==100)dt.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)dt.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)dt.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)dt.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)dt.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)dt.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)dt.depthFunc=this.depthFunc;if(this.depthTest===!1)dt.depthTest=this.depthTest;if(this.depthWrite===!1)dt.depthWrite=this.depthWrite;if(this.colorWrite===!1)dt.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)dt.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)dt.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)dt.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)dt.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)dt.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)dt.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)dt.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)dt.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)dt.rotation=this.rotation;if(this.polygonOffset===!0)dt.polygonOffset=!0;if(this.polygonOffsetFactor!==0)dt.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)dt.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)dt.linewidth=this.linewidth;if(this.dashSize!==void 0)dt.dashSize=this.dashSize;if(this.gapSize!==void 0)dt.gapSize=this.gapSize;if(this.scale!==void 0)dt.scale=this.scale;if(this.dithering===!0)dt.dithering=!0;if(this.alphaTest>0)dt.alphaTest=this.alphaTest;if(this.alphaHash===!0)dt.alphaHash=!0;if(this.alphaToCoverage===!0)dt.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)dt.premultipliedAlpha=!0;if(this.forceSinglePass===!0)dt.forceSinglePass=!0;if(this.wireframe===!0)dt.wireframe=!0;if(this.wireframeLinewidth>1)dt.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")dt.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")dt.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)dt.flatShading=!0;if(this.visible===!1)dt.visible=!1;if(this.toneMapped===!1)dt.toneMapped=!1;if(this.fog===!1)dt.fog=!1;if(Object.keys(this.userData).length>0)dt.userData=this.userData;function ft(pt){let mt=[];for(let gt in pt){let _t=pt[gt];delete _t.metadata,mt.push(_t)}return mt}if(ut){let pt=ft(ht.textures),mt=ft(ht.images);if(pt.length>0)dt.textures=pt;if(mt.length>0)dt.images=mt}return dt}clone(){return new this.constructor().copy(this)}copy(ht){this.name=ht.name,this.blending=ht.blending,this.side=ht.side,this.vertexColors=ht.vertexColors,this.opacity=ht.opacity,this.transparent=ht.transparent,this.blendSrc=ht.blendSrc,this.blendDst=ht.blendDst,this.blendEquation=ht.blendEquation,this.blendSrcAlpha=ht.blendSrcAlpha,this.blendDstAlpha=ht.blendDstAlpha,this.blendEquationAlpha=ht.blendEquationAlpha,this.blendColor.copy(ht.blendColor),this.blendAlpha=ht.blendAlpha,this.depthFunc=ht.depthFunc,this.depthTest=ht.depthTest,this.depthWrite=ht.depthWrite,this.stencilWriteMask=ht.stencilWriteMask,this.stencilFunc=ht.stencilFunc,this.stencilRef=ht.stencilRef,this.stencilFuncMask=ht.stencilFuncMask,this.stencilFail=ht.stencilFail,this.stencilZFail=ht.stencilZFail,this.stencilZPass=ht.stencilZPass,this.stencilWrite=ht.stencilWrite;let ut=ht.clippingPlanes,dt=null;if(ut!==null){let ft=ut.length;dt=Array(ft);for(let pt=0;pt!==ft;++pt)dt[pt]=ut[pt].clone()}return this.clippingPlanes=dt,this.clipIntersection=ht.clipIntersection,this.clipShadows=ht.clipShadows,this.shadowSide=ht.shadowSide,this.colorWrite=ht.colorWrite,this.precision=ht.precision,this.polygonOffset=ht.polygonOffset,this.polygonOffsetFactor=ht.polygonOffsetFactor,this.polygonOffsetUnits=ht.polygonOffsetUnits,this.dithering=ht.dithering,this.alphaTest=ht.alphaTest,this.alphaHash=ht.alphaHash,this.alphaToCoverage=ht.alphaToCoverage,this.premultipliedAlpha=ht.premultipliedAlpha,this.forceSinglePass=ht.forceSinglePass,this.visible=ht.visible,this.toneMapped=ht.toneMapped,this.userData=JSON.parse(JSON.stringify(ht.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(ht){if(ht===!0)this.version++}}class a extends I{constructor(ht){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new n(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(ht)}copy(ht){return super.copy(ht),this.color.copy(ht.color),this.map=ht.map,this.lightMap=ht.lightMap,this.lightMapIntensity=ht.lightMapIntensity,this.aoMap=ht.aoMap,this.aoMapIntensity=ht.aoMapIntensity,this.specularMap=ht.specularMap,this.alphaMap=ht.alphaMap,this.envMap=ht.envMap,this.envMapRotation.copy(ht.envMapRotation),this.combine=ht.combine,this.reflectivity=ht.reflectivity,this.refractionRatio=ht.refractionRatio,this.wireframe=ht.wireframe,this.wireframeLinewidth=ht.wireframeLinewidth,this.wireframeLinecap=ht.wireframeLinecap,this.wireframeLinejoin=ht.wireframeLinejoin,this.fog=ht.fog,this}}var ns=au();function au(){let ht=new ArrayBuffer(4),ut=new Float32Array(ht),dt=new Uint32Array(ht),ft=new Uint32Array(512),pt=new Uint32Array(512);for(let xt=0;xt<256;++xt){let vt=xt-127;if(vt<-27)ft[xt]=0,ft[xt|256]=32768,pt[xt]=24,pt[xt|256]=24;else if(vt<-14)ft[xt]=1024>>-vt-14,ft[xt|256]=1024>>-vt-14|32768,pt[xt]=-vt-1,pt[xt|256]=-vt-1;else if(vt<=15)ft[xt]=vt+15<<10,ft[xt|256]=vt+15<<10|32768,pt[xt]=13,pt[xt|256]=13;else if(vt<128)ft[xt]=31744,ft[xt|256]=64512,pt[xt]=24,pt[xt|256]=24;else ft[xt]=31744,ft[xt|256]=64512,pt[xt]=13,pt[xt|256]=13}let mt=new Uint32Array(2048),gt=new Uint32Array(64),_t=new Uint32Array(64);for(let xt=1;xt<1024;++xt){let vt=xt<<13,yt=0;while((vt&8388608)===0)vt<<=1,yt-=8388608;vt&=-8388609,yt+=947912704,mt[xt]=vt|yt}for(let xt=1024;xt<2048;++xt)mt[xt]=939524096+(xt-1024<<13);for(let xt=1;xt<31;++xt)gt[xt]=xt<<23;gt[31]=1199570944,gt[32]=2147483648;for(let xt=33;xt<63;++xt)gt[xt]=2147483648+(xt-32<<23);gt[63]=3347054592;for(let xt=1;xt<64;++xt)if(xt!==32)_t[xt]=1024;return{floatView:ut,uint32View:dt,baseTable:ft,shiftTable:pt,mantissaTable:mt,exponentTable:gt,offsetTable:_t}}function ou(ht){if(Math.abs(ht)>65504)console.warn("THREE.DataUtils.toHalfFloat(): Value out of range.");ht=Yn(ht,-65504,65504),ns.floatView[0]=ht;let ut=ns.uint32View[0],dt=ut>>23&511;return ns.baseTable[dt]+((ut&8388607)>>ns.shiftTable[dt])}function lu(ht){let ut=ht>>10;return ns.uint32View[0]=ns.mantissaTable[ns.offsetTable[ut]+(ht&1023)]+ns.exponentTable[ut],ns.floatView[0]}class ae{static toHalfFloat(ht){return ou(ht)}static fromHalfFloat(ht){return lu(ht)}}var pi=new e,Ur=new s,cu=0;class p{constructor(ht,ut,dt=!1){if(Array.isArray(ht))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cu++}),this.name="",this.array=ht,this.itemSize=ut,this.count=ht!==void 0?ht.length/ut:0,this.normalized=dt,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(ht){if(ht===!0)this.version++}setUsage(ht){return this.usage=ht,this}addUpdateRange(ht,ut){this.updateRanges.push({start:ht,count:ut})}clearUpdateRanges(){this.updateRanges.length=0}copy(ht){return this.name=ht.name,this.array=new ht.array.constructor(ht.array),this.itemSize=ht.itemSize,this.count=ht.count,this.normalized=ht.normalized,this.usage=ht.usage,this.gpuType=ht.gpuType,this}copyAt(ht,ut,dt){ht*=this.itemSize,dt*=ut.itemSize;for(let ft=0,pt=this.itemSize;ft<pt;ft++)this.array[ht+ft]=ut.array[dt+ft];return this}copyArray(ht){return this.array.set(ht),this}applyMatrix3(ht){if(this.itemSize===2)for(let ut=0,dt=this.count;ut<dt;ut++)Ur.fromBufferAttribute(this,ut),Ur.applyMatrix3(ht),this.setXY(ut,Ur.x,Ur.y);else if(this.itemSize===3)for(let ut=0,dt=this.count;ut<dt;ut++)pi.fromBufferAttribute(this,ut),pi.applyMatrix3(ht),this.setXYZ(ut,pi.x,pi.y,pi.z);return this}applyMatrix4(ht){for(let ut=0,dt=this.count;ut<dt;ut++)pi.fromBufferAttribute(this,ut),pi.applyMatrix4(ht),this.setXYZ(ut,pi.x,pi.y,pi.z);return this}applyNormalMatrix(ht){for(let ut=0,dt=this.count;ut<dt;ut++)pi.fromBufferAttribute(this,ut),pi.applyNormalMatrix(ht),this.setXYZ(ut,pi.x,pi.y,pi.z);return this}transformDirection(ht){for(let ut=0,dt=this.count;ut<dt;ut++)pi.fromBufferAttribute(this,ut),pi.transformDirection(ht),this.setXYZ(ut,pi.x,pi.y,pi.z);return this}set(ht,ut=0){return this.array.set(ht,ut),this}getComponent(ht,ut){let dt=this.array[ht*this.itemSize+ut];if(this.normalized)dt=ki(dt,this.array);return dt}setComponent(ht,ut,dt){if(this.normalized)dt=jn(dt,this.array);return this.array[ht*this.itemSize+ut]=dt,this}getX(ht){let ut=this.array[ht*this.itemSize];if(this.normalized)ut=ki(ut,this.array);return ut}setX(ht,ut){if(this.normalized)ut=jn(ut,this.array);return this.array[ht*this.itemSize]=ut,this}getY(ht){let ut=this.array[ht*this.itemSize+1];if(this.normalized)ut=ki(ut,this.array);return ut}setY(ht,ut){if(this.normalized)ut=jn(ut,this.array);return this.array[ht*this.itemSize+1]=ut,this}getZ(ht){let ut=this.array[ht*this.itemSize+2];if(this.normalized)ut=ki(ut,this.array);return ut}setZ(ht,ut){if(this.normalized)ut=jn(ut,this.array);return this.array[ht*this.itemSize+2]=ut,this}getW(ht){let ut=this.array[ht*this.itemSize+3];if(this.normalized)ut=ki(ut,this.array);return ut}setW(ht,ut){if(this.normalized)ut=jn(ut,this.array);return this.array[ht*this.itemSize+3]=ut,this}setXY(ht,ut,dt){if(ht*=this.itemSize,this.normalized)ut=jn(ut,this.array),dt=jn(dt,this.array);return this.array[ht+0]=ut,this.array[ht+1]=dt,this}setXYZ(ht,ut,dt,ft){if(ht*=this.itemSize,this.normalized)ut=jn(ut,this.array),dt=jn(dt,this.array),ft=jn(ft,this.array);return this.array[ht+0]=ut,this.array[ht+1]=dt,this.array[ht+2]=ft,this}setXYZW(ht,ut,dt,ft,pt){if(ht*=this.itemSize,this.normalized)ut=jn(ut,this.array),dt=jn(dt,this.array),ft=jn(ft,this.array),pt=jn(pt,this.array);return this.array[ht+0]=ut,this.array[ht+1]=dt,this.array[ht+2]=ft,this.array[ht+3]=pt,this}onUpload(ht){return this.onUploadCallback=ht,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let ht={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")ht.name=this.name;if(this.usage!==35044)ht.usage=this.usage;return ht}}class la extends p{constructor(ht,ut,dt){super(new Uint16Array(ht),ut,dt)}}class ca extends p{constructor(ht,ut,dt){super(new Uint32Array(ht),ut,dt)}}class hi extends p{constructor(ht,ut,dt){super(new Float32Array(ht),ut,dt)}}var hu=0,Ni=new i,ka=new c,ks=new e,Ii=new D,ar=new D,vi=new e;class m extends fs{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hu++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(ht){if(Array.isArray(ht))this.index=new((Ro(ht))?ca:la)(ht,1);else this.index=ht;return this}setIndirect(ht){return this.indirect=ht,this}getIndirect(){return this.indirect}getAttribute(ht){return this.attributes[ht]}setAttribute(ht,ut){return this.attributes[ht]=ut,this}deleteAttribute(ht){return delete this.attributes[ht],this}hasAttribute(ht){return this.attributes[ht]!==void 0}addGroup(ht,ut,dt=0){this.groups.push({start:ht,count:ut,materialIndex:dt})}clearGroups(){this.groups=[]}setDrawRange(ht,ut){this.drawRange.start=ht,this.drawRange.count=ut}applyMatrix4(ht){let ut=this.attributes.position;if(ut!==void 0)ut.applyMatrix4(ht),ut.needsUpdate=!0;let dt=this.attributes.normal;if(dt!==void 0){let pt=new Wn().getNormalMatrix(ht);dt.applyNormalMatrix(pt),dt.needsUpdate=!0}let ft=this.attributes.tangent;if(ft!==void 0)ft.transformDirection(ht),ft.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(ht){return Ni.makeRotationFromQuaternion(ht),this.applyMatrix4(Ni),this}rotateX(ht){return Ni.makeRotationX(ht),this.applyMatrix4(Ni),this}rotateY(ht){return Ni.makeRotationY(ht),this.applyMatrix4(Ni),this}rotateZ(ht){return Ni.makeRotationZ(ht),this.applyMatrix4(Ni),this}translate(ht,ut,dt){return Ni.makeTranslation(ht,ut,dt),this.applyMatrix4(Ni),this}scale(ht,ut,dt){return Ni.makeScale(ht,ut,dt),this.applyMatrix4(Ni),this}lookAt(ht){return ka.lookAt(ht),ka.updateMatrix(),this.applyMatrix4(ka.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(ht){let ut=this.getAttribute("position");if(ut===void 0){let dt=[];for(let ft=0,pt=ht.length;ft<pt;ft++){let mt=ht[ft];dt.push(mt.x,mt.y,mt.z||0)}this.setAttribute("position",new hi(dt,3))}else{let dt=Math.min(ht.length,ut.count);for(let ft=0;ft<dt;ft++){let pt=ht[ft];ut.setXYZ(ft,pt.x,pt.y,pt.z||0)}if(ht.length>ut.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");ut.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new D;let ht=this.attributes.position,ut=this.morphAttributes.position;if(ht&&ht.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new e(-1/0,-1/0,-1/0),new e(1/0,1/0,1/0));return}if(ht!==void 0){if(this.boundingBox.setFromBufferAttribute(ht),ut)for(let dt=0,ft=ut.length;dt<ft;dt++){let pt=ut[dt];if(Ii.setFromBufferAttribute(pt),this.morphTargetsRelative)vi.addVectors(this.boundingBox.min,Ii.min),this.boundingBox.expandByPoint(vi),vi.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint(vi);else this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new M;let ht=this.attributes.position,ut=this.morphAttributes.position;if(ht&&ht.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new e,1/0);return}if(ht){let dt=this.boundingSphere.center;if(Ii.setFromBufferAttribute(ht),ut)for(let pt=0,mt=ut.length;pt<mt;pt++){let gt=ut[pt];if(ar.setFromBufferAttribute(gt),this.morphTargetsRelative)vi.addVectors(Ii.min,ar.min),Ii.expandByPoint(vi),vi.addVectors(Ii.max,ar.max),Ii.expandByPoint(vi);else Ii.expandByPoint(ar.min),Ii.expandByPoint(ar.max)}Ii.getCenter(dt);let ft=0;for(let pt=0,mt=ht.count;pt<mt;pt++)vi.fromBufferAttribute(ht,pt),ft=Math.max(ft,dt.distanceToSquared(vi));if(ut)for(let pt=0,mt=ut.length;pt<mt;pt++){let gt=ut[pt],_t=this.morphTargetsRelative;for(let xt=0,vt=gt.count;xt<vt;xt++){if(vi.fromBufferAttribute(gt,xt),_t)ks.fromBufferAttribute(ht,xt),vi.add(ks);ft=Math.max(ft,dt.distanceToSquared(vi))}}if(this.boundingSphere.radius=Math.sqrt(ft),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let ht=this.index,ut=this.attributes;if(ht===null||ut.position===void 0||ut.normal===void 0||ut.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:dt,normal:ft,uv:pt}=ut;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new p(new Float32Array(4*dt.count),4));let mt=this.getAttribute("tangent"),gt=[],_t=[];for(let kt=0;kt<dt.count;kt++)gt[kt]=new e,_t[kt]=new e;let xt=new e,vt=new e,yt=new e,Mt=new s,St=new s,Tt=new s,Rt=new e,Ct=new e;function bt(kt,Yt,Lt){xt.fromBufferAttribute(dt,kt),vt.fromBufferAttribute(dt,Yt),yt.fromBufferAttribute(dt,Lt),Mt.fromBufferAttribute(pt,kt),St.fromBufferAttribute(pt,Yt),Tt.fromBufferAttribute(pt,Lt),vt.sub(xt),yt.sub(xt),St.sub(Mt),Tt.sub(Mt);let Pt=1/(St.x*Tt.y-Tt.x*St.y);if(!isFinite(Pt))return;Rt.copy(vt).multiplyScalar(Tt.y).addScaledVector(yt,-St.y).multiplyScalar(Pt),Ct.copy(yt).multiplyScalar(St.x).addScaledVector(vt,-Tt.x).multiplyScalar(Pt),gt[kt].add(Rt),gt[Yt].add(Rt),gt[Lt].add(Rt),_t[kt].add(Ct),_t[Yt].add(Ct),_t[Lt].add(Ct)}let Et=this.groups;if(Et.length===0)Et=[{start:0,count:ht.count}];for(let kt=0,Yt=Et.length;kt<Yt;++kt){let Lt=Et[kt],{start:Pt,count:Bt}=Lt;for(let Jt=Pt,Qt=Pt+Bt;Jt<Qt;Jt+=3)bt(ht.getX(Jt+0),ht.getX(Jt+1),ht.getX(Jt+2))}let Ot=new e,It=new e,Ut=new e,Ht=new e;function Ft(kt){Ut.fromBufferAttribute(ft,kt),Ht.copy(Ut);let Yt=gt[kt];Ot.copy(Yt),Ot.sub(Ut.multiplyScalar(Ut.dot(Yt))).normalize(),It.crossVectors(Ht,Yt);let Pt=It.dot(_t[kt])<0?-1:1;mt.setXYZW(kt,Ot.x,Ot.y,Ot.z,Pt)}for(let kt=0,Yt=Et.length;kt<Yt;++kt){let Lt=Et[kt],{start:Pt,count:Bt}=Lt;for(let Jt=Pt,Qt=Pt+Bt;Jt<Qt;Jt+=3)Ft(ht.getX(Jt+0)),Ft(ht.getX(Jt+1)),Ft(ht.getX(Jt+2))}}computeVertexNormals(){let ht=this.index,ut=this.getAttribute("position");if(ut!==void 0){let dt=this.getAttribute("normal");if(dt===void 0)dt=new p(new Float32Array(ut.count*3),3),this.setAttribute("normal",dt);else for(let Mt=0,St=dt.count;Mt<St;Mt++)dt.setXYZ(Mt,0,0,0);let ft=new e,pt=new e,mt=new e,gt=new e,_t=new e,xt=new e,vt=new e,yt=new e;if(ht)for(let Mt=0,St=ht.count;Mt<St;Mt+=3){let Tt=ht.getX(Mt+0),Rt=ht.getX(Mt+1),Ct=ht.getX(Mt+2);ft.fromBufferAttribute(ut,Tt),pt.fromBufferAttribute(ut,Rt),mt.fromBufferAttribute(ut,Ct),vt.subVectors(mt,pt),yt.subVectors(ft,pt),vt.cross(yt),gt.fromBufferAttribute(dt,Tt),_t.fromBufferAttribute(dt,Rt),xt.fromBufferAttribute(dt,Ct),gt.add(vt),_t.add(vt),xt.add(vt),dt.setXYZ(Tt,gt.x,gt.y,gt.z),dt.setXYZ(Rt,_t.x,_t.y,_t.z),dt.setXYZ(Ct,xt.x,xt.y,xt.z)}else for(let Mt=0,St=ut.count;Mt<St;Mt+=3)ft.fromBufferAttribute(ut,Mt+0),pt.fromBufferAttribute(ut,Mt+1),mt.fromBufferAttribute(ut,Mt+2),vt.subVectors(mt,pt),yt.subVectors(ft,pt),vt.cross(yt),dt.setXYZ(Mt+0,vt.x,vt.y,vt.z),dt.setXYZ(Mt+1,vt.x,vt.y,vt.z),dt.setXYZ(Mt+2,vt.x,vt.y,vt.z);this.normalizeNormals(),dt.needsUpdate=!0}}normalizeNormals(){let ht=this.attributes.normal;for(let ut=0,dt=ht.count;ut<dt;ut++)vi.fromBufferAttribute(ht,ut),vi.normalize(),ht.setXYZ(ut,vi.x,vi.y,vi.z)}toNonIndexed(){function ht(gt,_t){let{array:xt,itemSize:vt,normalized:yt}=gt,Mt=new xt.constructor(_t.length*vt),St=0,Tt=0;for(let Rt=0,Ct=_t.length;Rt<Ct;Rt++){if(gt.isInterleavedBufferAttribute)St=_t[Rt]*gt.data.stride+gt.offset;else St=_t[Rt]*vt;for(let bt=0;bt<vt;bt++)Mt[Tt++]=xt[St++]}return new p(Mt,vt,yt)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let ut=new m,dt=this.index.array,ft=this.attributes;for(let gt in ft){let _t=ft[gt],xt=ht(_t,dt);ut.setAttribute(gt,xt)}let pt=this.morphAttributes;for(let gt in pt){let _t=[],xt=pt[gt];for(let vt=0,yt=xt.length;vt<yt;vt++){let Mt=xt[vt],St=ht(Mt,dt);_t.push(St)}ut.morphAttributes[gt]=_t}ut.morphTargetsRelative=this.morphTargetsRelative;let mt=this.groups;for(let gt=0,_t=mt.length;gt<_t;gt++){let xt=mt[gt];ut.addGroup(xt.start,xt.count,xt.materialIndex)}return ut}toJSON(){let ht={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(ht.uuid=this.uuid,ht.type=this.type,this.name!=="")ht.name=this.name;if(Object.keys(this.userData).length>0)ht.userData=this.userData;if(this.parameters!==void 0){let _t=this.parameters;for(let xt in _t)if(_t[xt]!==void 0)ht[xt]=_t[xt];return ht}ht.data={attributes:{}};let ut=this.index;if(ut!==null)ht.data.index={type:ut.array.constructor.name,array:Array.prototype.slice.call(ut.array)};let dt=this.attributes;for(let _t in dt){let xt=dt[_t];ht.data.attributes[_t]=xt.toJSON(ht.data)}let ft={},pt=!1;for(let _t in this.morphAttributes){let xt=this.morphAttributes[_t],vt=[];for(let yt=0,Mt=xt.length;yt<Mt;yt++){let St=xt[yt];vt.push(St.toJSON(ht.data))}if(vt.length>0)ft[_t]=vt,pt=!0}if(pt)ht.data.morphAttributes=ft,ht.data.morphTargetsRelative=this.morphTargetsRelative;let mt=this.groups;if(mt.length>0)ht.data.groups=JSON.parse(JSON.stringify(mt));let gt=this.boundingSphere;if(gt!==null)ht.data.boundingSphere=gt.toJSON();return ht}clone(){return new this.constructor().copy(this)}copy(ht){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let ut={};this.name=ht.name;let dt=ht.index;if(dt!==null)this.setIndex(dt.clone());let ft=ht.attributes;for(let xt in ft){let vt=ft[xt];this.setAttribute(xt,vt.clone(ut))}let pt=ht.morphAttributes;for(let xt in pt){let vt=[],yt=pt[xt];for(let Mt=0,St=yt.length;Mt<St;Mt++)vt.push(yt[Mt].clone(ut));this.morphAttributes[xt]=vt}this.morphTargetsRelative=ht.morphTargetsRelative;let mt=ht.groups;for(let xt=0,vt=mt.length;xt<vt;xt++){let yt=mt[xt];this.addGroup(yt.start,yt.count,yt.materialIndex)}let gt=ht.boundingBox;if(gt!==null)this.boundingBox=gt.clone();let _t=ht.boundingSphere;if(_t!==null)this.boundingSphere=_t.clone();return this.drawRange.start=ht.drawRange.start,this.drawRange.count=ht.drawRange.count,this.userData=ht.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var xl=new i,ys=new Es,Nr=new M,vl=new e,Fr=new e,Or=new e,Br=new e,Ha=new e,zr=new e,yl=new e,kr=new e;class t extends c{constructor(ht=new m,ut=new a){super();this.isMesh=!0,this.type="Mesh",this.geometry=ht,this.material=ut,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(ht,ut){if(super.copy(ht,ut),ht.morphTargetInfluences!==void 0)this.morphTargetInfluences=ht.morphTargetInfluences.slice();if(ht.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},ht.morphTargetDictionary);return this.material=Array.isArray(ht.material)?ht.material.slice():ht.material,this.geometry=ht.geometry,this}updateMorphTargets(){let ut=this.geometry.morphAttributes,dt=Object.keys(ut);if(dt.length>0){let ft=ut[dt[0]];if(ft!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let pt=0,mt=ft.length;pt<mt;pt++){let gt=ft[pt].name||String(pt);this.morphTargetInfluences.push(0),this.morphTargetDictionary[gt]=pt}}}}getVertexPosition(ht,ut){let dt=this.geometry,ft=dt.attributes.position,pt=dt.morphAttributes.position,mt=dt.morphTargetsRelative;ut.fromBufferAttribute(ft,ht);let gt=this.morphTargetInfluences;if(pt&&gt){zr.set(0,0,0);for(let _t=0,xt=pt.length;_t<xt;_t++){let vt=gt[_t],yt=pt[_t];if(vt===0)continue;if(Ha.fromBufferAttribute(yt,ht),mt)zr.addScaledVector(Ha,vt);else zr.addScaledVector(Ha.sub(ut),vt)}ut.add(zr)}return ut}raycast(ht,ut){let dt=this.geometry,ft=this.material,pt=this.matrixWorld;if(ft===void 0)return;if(dt.boundingSphere===null)dt.computeBoundingSphere();if(Nr.copy(dt.boundingSphere),Nr.applyMatrix4(pt),ys.copy(ht.ray).recast(ht.near),Nr.containsPoint(ys.origin)===!1){if(ys.intersectSphere(Nr,vl)===null)return;if(ys.origin.distanceToSquared(vl)>(ht.far-ht.near)**2)return}if(xl.copy(pt).invert(),ys.copy(ht.ray).applyMatrix4(xl),dt.boundingBox!==null){if(ys.intersectsBox(dt.boundingBox)===!1)return}this._computeIntersections(ht,ut,ys)}_computeIntersections(ht,ut,dt){let ft,pt=this.geometry,mt=this.material,gt=pt.index,_t=pt.attributes.position,xt=pt.attributes.uv,vt=pt.attributes.uv1,yt=pt.attributes.normal,{groups:Mt,drawRange:St}=pt;if(gt!==null)if(Array.isArray(mt))for(let Tt=0,Rt=Mt.length;Tt<Rt;Tt++){let Ct=Mt[Tt],bt=mt[Ct.materialIndex],Et=Math.max(Ct.start,St.start),Ot=Math.min(gt.count,Math.min(Ct.start+Ct.count,St.start+St.count));for(let It=Et,Ut=Ot;It<Ut;It+=3){let Ht=gt.getX(It),Ft=gt.getX(It+1),kt=gt.getX(It+2);if(ft=Hr(this,bt,ht,dt,xt,vt,yt,Ht,Ft,kt),ft)ft.faceIndex=Math.floor(It/3),ft.face.materialIndex=Ct.materialIndex,ut.push(ft)}}else{let Tt=Math.max(0,St.start),Rt=Math.min(gt.count,St.start+St.count);for(let Ct=Tt,bt=Rt;Ct<bt;Ct+=3){let Et=gt.getX(Ct),Ot=gt.getX(Ct+1),It=gt.getX(Ct+2);if(ft=Hr(this,mt,ht,dt,xt,vt,yt,Et,Ot,It),ft)ft.faceIndex=Math.floor(Ct/3),ut.push(ft)}}else if(_t!==void 0)if(Array.isArray(mt))for(let Tt=0,Rt=Mt.length;Tt<Rt;Tt++){let Ct=Mt[Tt],bt=mt[Ct.materialIndex],Et=Math.max(Ct.start,St.start),Ot=Math.min(_t.count,Math.min(Ct.start+Ct.count,St.start+St.count));for(let It=Et,Ut=Ot;It<Ut;It+=3){let Ht=It,Ft=It+1,kt=It+2;if(ft=Hr(this,bt,ht,dt,xt,vt,yt,Ht,Ft,kt),ft)ft.faceIndex=Math.floor(It/3),ft.face.materialIndex=Ct.materialIndex,ut.push(ft)}}else{let Tt=Math.max(0,St.start),Rt=Math.min(_t.count,St.start+St.count);for(let Ct=Tt,bt=Rt;Ct<bt;Ct+=3){let Et=Ct,Ot=Ct+1,It=Ct+2;if(ft=Hr(this,mt,ht,dt,xt,vt,yt,Et,Ot,It),ft)ft.faceIndex=Math.floor(Ct/3),ut.push(ft)}}}}function uu(ht,ut,dt,ft,pt,mt,gt,_t){let xt;if(ut.side===1)xt=ft.intersectTriangle(gt,mt,pt,!0,_t);else xt=ft.intersectTriangle(pt,mt,gt,ut.side===0,_t);if(xt===null)return null;kr.copy(_t),kr.applyMatrix4(ht.matrixWorld);let vt=dt.ray.origin.distanceTo(kr);if(vt<dt.near||vt>dt.far)return null;return{distance:vt,point:kr.clone(),object:ht}}function Hr(ht,ut,dt,ft,pt,mt,gt,_t,xt,vt){ht.getVertexPosition(_t,Fr),ht.getVertexPosition(xt,Or),ht.getVertexPosition(vt,Br);let yt=uu(ht,ut,dt,ft,Fr,Or,Br,yl);if(yt){let Mt=new e;if(Fi.getBarycoord(yl,Fr,Or,Br,Mt),pt)yt.uv=Fi.getInterpolatedAttribute(pt,_t,xt,vt,Mt,new s);if(mt)yt.uv1=Fi.getInterpolatedAttribute(mt,_t,xt,vt,Mt,new s);if(gt){if(yt.normal=Fi.getInterpolatedAttribute(gt,_t,xt,vt,Mt,new e),yt.normal.dot(ft.direction)>0)yt.normal.multiplyScalar(-1)}let St={a:_t,b:xt,c:vt,normal:new e,materialIndex:0};Fi.getNormal(Fr,Or,Br,St.normal),yt.face=St,yt.barycoord=Mt}return yt}class k extends m{constructor(ht=1,ut=1,dt=1,ft=1,pt=1,mt=1){super();this.type="BoxGeometry",this.parameters={width:ht,height:ut,depth:dt,widthSegments:ft,heightSegments:pt,depthSegments:mt};let gt=this;ft=Math.floor(ft),pt=Math.floor(pt),mt=Math.floor(mt);let _t=[],xt=[],vt=[],yt=[],Mt=0,St=0;Tt("z","y","x",-1,-1,dt,ut,ht,mt,pt,0),Tt("z","y","x",1,-1,dt,ut,-ht,mt,pt,1),Tt("x","z","y",1,1,ht,dt,ut,ft,mt,2),Tt("x","z","y",1,-1,ht,dt,-ut,ft,mt,3),Tt("x","y","z",1,-1,ht,ut,dt,ft,pt,4),Tt("x","y","z",-1,-1,ht,ut,-dt,ft,pt,5),this.setIndex(_t),this.setAttribute("position",new hi(xt,3)),this.setAttribute("normal",new hi(vt,3)),this.setAttribute("uv",new hi(yt,2));function Tt(Rt,Ct,bt,Et,Ot,It,Ut,Ht,Ft,kt,Yt){let Lt=It/Ft,Pt=Ut/kt,Bt=It/2,Jt=Ut/2,Qt=Ht/2,Zt=Ft+1,sn=kt+1,jt=0,on=0,$t=new e;for(let mn=0;mn<sn;mn++){let yn=mn*Pt-Jt;for(let Bn=0;Bn<Zt;Bn++){let Jn=Bn*Lt-Bt;$t[Rt]=Jn*Et,$t[Ct]=yn*Ot,$t[bt]=Qt,xt.push($t.x,$t.y,$t.z),$t[Rt]=0,$t[Ct]=0,$t[bt]=Ht>0?1:-1,vt.push($t.x,$t.y,$t.z),yt.push(Bn/Ft),yt.push(1-mn/kt),jt+=1}}for(let mn=0;mn<kt;mn++)for(let yn=0;yn<Ft;yn++){let Bn=Mt+yn+Zt*mn,Jn=Mt+yn+Zt*(mn+1),di=Mt+(yn+1)+Zt*(mn+1),$n=Mt+(yn+1)+Zt*mn;_t.push(Bn,Jn,$n),_t.push(Jn,di,$n),on+=6}gt.addGroup(St,on,Yt),St+=on,Mt+=jt}}copy(ht){return super.copy(ht),this.parameters=Object.assign({},ht.parameters),this}static fromJSON(ht){return new k(ht.width,ht.height,ht.depth,ht.widthSegments,ht.heightSegments,ht.depthSegments)}}function Ts(ht){let ut={};for(let dt in ht){ut[dt]={};for(let ft in ht[dt]){let pt=ht[dt][ft];if(pt&&(pt.isColor||pt.isMatrix3||pt.isMatrix4||pt.isVector2||pt.isVector3||pt.isVector4||pt.isTexture||pt.isQuaternion))if(pt.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),ut[dt][ft]=null;else ut[dt][ft]=pt.clone();else if(Array.isArray(pt))ut[dt][ft]=pt.slice();else ut[dt][ft]=pt}}return ut}function bi(ht){let ut={};for(let dt=0;dt<ht.length;dt++){let ft=Ts(ht[dt]);for(let pt in ft)ut[pt]=ft[pt]}return ut}function du(ht){let ut=[];for(let dt=0;dt<ht.length;dt++)ut.push(ht[dt].clone());return ut}function Po(ht){let ut=ht.getRenderTarget();if(ut===null)return ht.outputColorSpace;if(ut.isXRRenderTarget===!0)return ut.texture.colorSpace;return r.workingColorSpace}var Bc={clone:Ts,merge:bi},fu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Yi extends I{constructor(ht){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fu,this.fragmentShader=pu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,ht!==void 0)this.setValues(ht)}copy(ht){return super.copy(ht),this.fragmentShader=ht.fragmentShader,this.vertexShader=ht.vertexShader,this.uniforms=Ts(ht.uniforms),this.uniformsGroups=du(ht.uniformsGroups),this.defines=Object.assign({},ht.defines),this.wireframe=ht.wireframe,this.wireframeLinewidth=ht.wireframeLinewidth,this.fog=ht.fog,this.lights=ht.lights,this.clipping=ht.clipping,this.extensions=Object.assign({},ht.extensions),this.glslVersion=ht.glslVersion,this}toJSON(ht){let ut=super.toJSON(ht);ut.glslVersion=this.glslVersion,ut.uniforms={};for(let ft in this.uniforms){let mt=this.uniforms[ft].value;if(mt&&mt.isTexture)ut.uniforms[ft]={type:"t",value:mt.toJSON(ht).uuid};else if(mt&&mt.isColor)ut.uniforms[ft]={type:"c",value:mt.getHex()};else if(mt&&mt.isVector2)ut.uniforms[ft]={type:"v2",value:mt.toArray()};else if(mt&&mt.isVector3)ut.uniforms[ft]={type:"v3",value:mt.toArray()};else if(mt&&mt.isVector4)ut.uniforms[ft]={type:"v4",value:mt.toArray()};else if(mt&&mt.isMatrix3)ut.uniforms[ft]={type:"m3",value:mt.toArray()};else if(mt&&mt.isMatrix4)ut.uniforms[ft]={type:"m4",value:mt.toArray()};else ut.uniforms[ft]={value:mt}}if(Object.keys(this.defines).length>0)ut.defines=this.defines;ut.vertexShader=this.vertexShader,ut.fragmentShader=this.fragmentShader,ut.lights=this.lights,ut.clipping=this.clipping;let dt={};for(let ft in this.extensions)if(this.extensions[ft]===!0)dt[ft]=!0;if(Object.keys(dt).length>0)ut.extensions=dt;return ut}}class ha extends c{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new i,this.projectionMatrix=new i,this.projectionMatrixInverse=new i,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(ht,ut){return super.copy(ht,ut),this.matrixWorldInverse.copy(ht.matrixWorldInverse),this.projectionMatrix.copy(ht.projectionMatrix),this.projectionMatrixInverse.copy(ht.projectionMatrixInverse),this.coordinateSystem=ht.coordinateSystem,this}getWorldDirection(ht){return super.getWorldDirection(ht).negate()}updateMatrixWorld(ht){super.updateMatrixWorld(ht),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(ht,ut){super.updateWorldMatrix(ht,ut),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var us=new e,Ml=new s,Sl=new s;class g extends ha{constructor(ht=50,ut=1,dt=0.1,ft=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=ht,this.zoom=1,this.near=dt,this.far=ft,this.focus=10,this.aspect=ut,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(ht,ut){return super.copy(ht,ut),this.fov=ht.fov,this.zoom=ht.zoom,this.near=ht.near,this.far=ht.far,this.focus=ht.focus,this.aspect=ht.aspect,this.view=ht.view===null?null:Object.assign({},ht.view),this.filmGauge=ht.filmGauge,this.filmOffset=ht.filmOffset,this}setFocalLength(ht){let ut=0.5*this.getFilmHeight()/ht;this.fov=Ss*2*Math.atan(ut),this.updateProjectionMatrix()}getFocalLength(){let ht=Math.tan(ur*0.5*this.fov);return 0.5*this.getFilmHeight()/ht}getEffectiveFOV(){return Ss*2*Math.atan(Math.tan(ur*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(ht,ut,dt){us.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),ut.set(us.x,us.y).multiplyScalar(-ht/us.z),us.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),dt.set(us.x,us.y).multiplyScalar(-ht/us.z)}getViewSize(ht,ut){return this.getViewBounds(ht,Ml,Sl),ut.subVectors(Sl,Ml)}setViewOffset(ht,ut,dt,ft,pt,mt){if(this.aspect=ht/ut,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=ht,this.view.fullHeight=ut,this.view.offsetX=dt,this.view.offsetY=ft,this.view.width=pt,this.view.height=mt,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let ht=this.near,ut=ht*Math.tan(ur*0.5*this.fov)/this.zoom,dt=2*ut,ft=this.aspect*dt,pt=-0.5*ft,mt=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:_t,fullHeight:xt}=mt;pt+=mt.offsetX*ft/_t,ut-=mt.offsetY*dt/xt,ft*=mt.width/_t,dt*=mt.height/xt}let gt=this.filmOffset;if(gt!==0)pt+=ht*gt/this.getFilmWidth();this.projectionMatrix.makePerspective(pt,pt+ft,ut,ut-dt,ht,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(ht){let ut=super.toJSON(ht);if(ut.object.fov=this.fov,ut.object.zoom=this.zoom,ut.object.near=this.near,ut.object.far=this.far,ut.object.focus=this.focus,ut.object.aspect=this.aspect,this.view!==null)ut.object.view=Object.assign({},this.view);return ut.object.filmGauge=this.filmGauge,ut.object.filmOffset=this.filmOffset,ut}}var Hs=-90,Gs=1;class Lo extends c{constructor(ht,ut,dt){super();this.type="CubeCamera",this.renderTarget=dt,this.coordinateSystem=null,this.activeMipmapLevel=0;let ft=new g(Hs,Gs,ht,ut);ft.layers=this.layers,this.add(ft);let pt=new g(Hs,Gs,ht,ut);pt.layers=this.layers,this.add(pt);let mt=new g(Hs,Gs,ht,ut);mt.layers=this.layers,this.add(mt);let gt=new g(Hs,Gs,ht,ut);gt.layers=this.layers,this.add(gt);let _t=new g(Hs,Gs,ht,ut);_t.layers=this.layers,this.add(_t);let xt=new g(Hs,Gs,ht,ut);xt.layers=this.layers,this.add(xt)}updateCoordinateSystem(){let ht=this.coordinateSystem,ut=this.children.concat(),[dt,ft,pt,mt,gt,_t]=ut;for(let xt of ut)this.remove(xt);if(ht===2000)dt.up.set(0,1,0),dt.lookAt(1,0,0),ft.up.set(0,1,0),ft.lookAt(-1,0,0),pt.up.set(0,0,-1),pt.lookAt(0,1,0),mt.up.set(0,0,1),mt.lookAt(0,-1,0),gt.up.set(0,1,0),gt.lookAt(0,0,1),_t.up.set(0,1,0),_t.lookAt(0,0,-1);else if(ht===2001)dt.up.set(0,-1,0),dt.lookAt(-1,0,0),ft.up.set(0,-1,0),ft.lookAt(1,0,0),pt.up.set(0,0,1),pt.lookAt(0,1,0),mt.up.set(0,0,-1),mt.lookAt(0,-1,0),gt.up.set(0,-1,0),gt.lookAt(0,0,1),_t.up.set(0,-1,0),_t.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+ht);for(let xt of ut)this.add(xt),xt.updateMatrixWorld()}update(ht,ut){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:dt,activeMipmapLevel:ft}=this;if(this.coordinateSystem!==ht.coordinateSystem)this.coordinateSystem=ht.coordinateSystem,this.updateCoordinateSystem();let[pt,mt,gt,_t,xt,vt]=this.children,yt=ht.getRenderTarget(),Mt=ht.getActiveCubeFace(),St=ht.getActiveMipmapLevel(),Tt=ht.xr.enabled;ht.xr.enabled=!1;let Rt=dt.texture.generateMipmaps;dt.texture.generateMipmaps=!1,ht.setRenderTarget(dt,0,ft),ht.render(ut,pt),ht.setRenderTarget(dt,1,ft),ht.render(ut,mt),ht.setRenderTarget(dt,2,ft),ht.render(ut,gt),ht.setRenderTarget(dt,3,ft),ht.render(ut,_t),ht.setRenderTarget(dt,4,ft),ht.render(ut,xt),dt.texture.generateMipmaps=Rt,ht.setRenderTarget(dt,5,ft),ht.render(ut,vt),ht.setRenderTarget(yt,Mt,St),ht.xr.enabled=Tt,dt.texture.needsPMREMUpdate=!0}}class ua extends u{constructor(ht=[],ut=301,dt,ft,pt,mt,gt,_t,xt,vt){super(ht,ut,dt,ft,pt,mt,gt,_t,xt,vt);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(ht){this.image=ht}}class Do extends rs{constructor(ht=1,ut={}){super(ht,ht,ut);this.isWebGLCubeRenderTarget=!0;let dt={width:ht,height:ht,depth:1},ft=[dt,dt,dt,dt,dt,dt];this.texture=new ua(ft),this._setTextureOptions(ut),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(ht,ut){this.texture.type=ut.type,this.texture.colorSpace=ut.colorSpace,this.texture.generateMipmaps=ut.generateMipmaps,this.texture.minFilter=ut.minFilter,this.texture.magFilter=ut.magFilter;let dt={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},ft=new k(5,5,5),pt=new Yi({name:"CubemapFromEquirect",uniforms:Ts(dt.uniforms),vertexShader:dt.vertexShader,fragmentShader:dt.fragmentShader,side:1,blending:0});pt.uniforms.tEquirect.value=ut;let mt=new t(ft,pt),gt=ut.minFilter;if(ut.minFilter===1008)ut.minFilter=1006;return new Lo(1,10,this).update(ht,mt),ut.minFilter=gt,mt.geometry.dispose(),mt.material.dispose(),this}clear(ht,ut=!0,dt=!0,ft=!0){let pt=ht.getRenderTarget();for(let mt=0;mt<6;mt++)ht.setRenderTarget(this,mt),ht.clear(ut,dt,ft);ht.setRenderTarget(pt)}}class d extends c{constructor(){super();this.isGroup=!0,this.type="Group"}}var mu={type:"move"};class yr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new d,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new d,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new e,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new e;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new d,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new e,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new e;return this._grip}dispatchEvent(ht){if(this._targetRay!==null)this._targetRay.dispatchEvent(ht);if(this._grip!==null)this._grip.dispatchEvent(ht);if(this._hand!==null)this._hand.dispatchEvent(ht);return this}connect(ht){if(ht&&ht.hand){let ut=this._hand;if(ut)for(let dt of ht.hand.values())this._getHandJoint(ut,dt)}return this.dispatchEvent({type:"connected",data:ht}),this}disconnect(ht){if(this.dispatchEvent({type:"disconnected",data:ht}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(ht,ut,dt){let ft=null,pt=null,mt=null,gt=this._targetRay,_t=this._grip,xt=this._hand;if(ht&&ut.session.visibilityState!=="visible-blurred"){if(xt&&ht.hand){mt=!0;for(let Rt of ht.hand.values()){let Ct=ut.getJointPose(Rt,dt),bt=this._getHandJoint(xt,Rt);if(Ct!==null)bt.matrix.fromArray(Ct.transform.matrix),bt.matrix.decompose(bt.position,bt.rotation,bt.scale),bt.matrixWorldNeedsUpdate=!0,bt.jointRadius=Ct.radius;bt.visible=Ct!==null}let vt=xt.joints["index-finger-tip"],yt=xt.joints["thumb-tip"],Mt=vt.position.distanceTo(yt.position),St=0.02,Tt=0.005;if(xt.inputState.pinching&&Mt>St+Tt)xt.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:ht.handedness,target:this});else if(!xt.inputState.pinching&&Mt<=St-Tt)xt.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:ht.handedness,target:this})}else if(_t!==null&&ht.gripSpace){if(pt=ut.getPose(ht.gripSpace,dt),pt!==null){if(_t.matrix.fromArray(pt.transform.matrix),_t.matrix.decompose(_t.position,_t.rotation,_t.scale),_t.matrixWorldNeedsUpdate=!0,pt.linearVelocity)_t.hasLinearVelocity=!0,_t.linearVelocity.copy(pt.linearVelocity);else _t.hasLinearVelocity=!1;if(pt.angularVelocity)_t.hasAngularVelocity=!0,_t.angularVelocity.copy(pt.angularVelocity);else _t.hasAngularVelocity=!1}}if(gt!==null){if(ft=ut.getPose(ht.targetRaySpace,dt),ft===null&&pt!==null)ft=pt;if(ft!==null){if(gt.matrix.fromArray(ft.transform.matrix),gt.matrix.decompose(gt.position,gt.rotation,gt.scale),gt.matrixWorldNeedsUpdate=!0,ft.linearVelocity)gt.hasLinearVelocity=!0,gt.linearVelocity.copy(ft.linearVelocity);else gt.hasLinearVelocity=!1;if(ft.angularVelocity)gt.hasAngularVelocity=!0,gt.angularVelocity.copy(ft.angularVelocity);else gt.hasAngularVelocity=!1;this.dispatchEvent(mu)}}}if(gt!==null)gt.visible=ft!==null;if(_t!==null)_t.visible=pt!==null;if(xt!==null)xt.visible=mt!==null;return this}_getHandJoint(ht,ut){if(ht.joints[ut.jointName]===void 0){let dt=new d;dt.matrixAutoUpdate=!1,dt.visible=!1,ht.joints[ut.jointName]=dt,ht.add(dt)}return ht.joints[ut.jointName]}}class Ue{constructor(ht,ut=1,dt=1000){this.isFog=!0,this.name="",this.color=new n(ht),this.near=ut,this.far=dt}clone(){return new Ue(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ke extends c{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(ht,ut){if(super.copy(ht,ut),ht.background!==null)this.background=ht.background.clone();if(ht.environment!==null)this.environment=ht.environment.clone();if(ht.fog!==null)this.fog=ht.fog.clone();if(this.backgroundBlurriness=ht.backgroundBlurriness,this.backgroundIntensity=ht.backgroundIntensity,this.backgroundRotation.copy(ht.backgroundRotation),this.environmentIntensity=ht.environmentIntensity,this.environmentRotation.copy(ht.environmentRotation),ht.overrideMaterial!==null)this.overrideMaterial=ht.overrideMaterial.clone();return this.matrixAutoUpdate=ht.matrixAutoUpdate,this}toJSON(ht){let ut=super.toJSON(ht);if(this.fog!==null)ut.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)ut.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)ut.object.backgroundIntensity=this.backgroundIntensity;if(ut.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)ut.object.environmentIntensity=this.environmentIntensity;return ut.object.environmentRotation=this.environmentRotation.toArray(),ut}}class Oe{constructor(ht,ut){this.isInterleavedBuffer=!0,this.array=ht,this.stride=ut,this.count=ht!==void 0?ht.length/ut:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Hi()}onUploadCallback(){}set needsUpdate(ht){if(ht===!0)this.version++}setUsage(ht){return this.usage=ht,this}addUpdateRange(ht,ut){this.updateRanges.push({start:ht,count:ut})}clearUpdateRanges(){this.updateRanges.length=0}copy(ht){return this.array=new ht.array.constructor(ht.array),this.count=ht.count,this.stride=ht.stride,this.usage=ht.usage,this}copyAt(ht,ut,dt){ht*=this.stride,dt*=ut.stride;for(let ft=0,pt=this.stride;ft<pt;ft++)this.array[ht+ft]=ut.array[dt+ft];return this}set(ht,ut=0){return this.array.set(ht,ut),this}clone(ht){if(ht.arrayBuffers===void 0)ht.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=Hi();if(ht.arrayBuffers[this.array.buffer._uuid]===void 0)ht.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let ut=new this.array.constructor(ht.arrayBuffers[this.array.buffer._uuid]),dt=new this.constructor(ut,this.stride);return dt.setUsage(this.usage),dt}onUpload(ht){return this.onUploadCallback=ht,this}toJSON(ht){if(ht.arrayBuffers===void 0)ht.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=Hi();if(ht.arrayBuffers[this.array.buffer._uuid]===void 0)ht.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var Ti=new e;class ve{constructor(ht,ut,dt,ft=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=ht,this.itemSize=ut,this.offset=dt,this.normalized=ft}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(ht){this.data.needsUpdate=ht}applyMatrix4(ht){for(let ut=0,dt=this.data.count;ut<dt;ut++)Ti.fromBufferAttribute(this,ut),Ti.applyMatrix4(ht),this.setXYZ(ut,Ti.x,Ti.y,Ti.z);return this}applyNormalMatrix(ht){for(let ut=0,dt=this.count;ut<dt;ut++)Ti.fromBufferAttribute(this,ut),Ti.applyNormalMatrix(ht),this.setXYZ(ut,Ti.x,Ti.y,Ti.z);return this}transformDirection(ht){for(let ut=0,dt=this.count;ut<dt;ut++)Ti.fromBufferAttribute(this,ut),Ti.transformDirection(ht),this.setXYZ(ut,Ti.x,Ti.y,Ti.z);return this}getComponent(ht,ut){let dt=this.array[ht*this.data.stride+this.offset+ut];if(this.normalized)dt=ki(dt,this.array);return dt}setComponent(ht,ut,dt){if(this.normalized)dt=jn(dt,this.array);return this.data.array[ht*this.data.stride+this.offset+ut]=dt,this}setX(ht,ut){if(this.normalized)ut=jn(ut,this.array);return this.data.array[ht*this.data.stride+this.offset]=ut,this}setY(ht,ut){if(this.normalized)ut=jn(ut,this.array);return this.data.array[ht*this.data.stride+this.offset+1]=ut,this}setZ(ht,ut){if(this.normalized)ut=jn(ut,this.array);return this.data.array[ht*this.data.stride+this.offset+2]=ut,this}setW(ht,ut){if(this.normalized)ut=jn(ut,this.array);return this.data.array[ht*this.data.stride+this.offset+3]=ut,this}getX(ht){let ut=this.data.array[ht*this.data.stride+this.offset];if(this.normalized)ut=ki(ut,this.array);return ut}getY(ht){let ut=this.data.array[ht*this.data.stride+this.offset+1];if(this.normalized)ut=ki(ut,this.array);return ut}getZ(ht){let ut=this.data.array[ht*this.data.stride+this.offset+2];if(this.normalized)ut=ki(ut,this.array);return ut}getW(ht){let ut=this.data.array[ht*this.data.stride+this.offset+3];if(this.normalized)ut=ki(ut,this.array);return ut}setXY(ht,ut,dt){if(ht=ht*this.data.stride+this.offset,this.normalized)ut=jn(ut,this.array),dt=jn(dt,this.array);return this.data.array[ht+0]=ut,this.data.array[ht+1]=dt,this}setXYZ(ht,ut,dt,ft){if(ht=ht*this.data.stride+this.offset,this.normalized)ut=jn(ut,this.array),dt=jn(dt,this.array),ft=jn(ft,this.array);return this.data.array[ht+0]=ut,this.data.array[ht+1]=dt,this.data.array[ht+2]=ft,this}setXYZW(ht,ut,dt,ft,pt){if(ht=ht*this.data.stride+this.offset,this.normalized)ut=jn(ut,this.array),dt=jn(dt,this.array),ft=jn(ft,this.array),pt=jn(pt,this.array);return this.data.array[ht+0]=ut,this.data.array[ht+1]=dt,this.data.array[ht+2]=ft,this.data.array[ht+3]=pt,this}clone(ht){if(ht===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let ut=[];for(let dt=0;dt<this.count;dt++){let ft=dt*this.data.stride+this.offset;for(let pt=0;pt<this.itemSize;pt++)ut.push(this.data.array[ft+pt])}return new p(new this.array.constructor(ut),this.itemSize,this.normalized)}else{if(ht.interleavedBuffers===void 0)ht.interleavedBuffers={};if(ht.interleavedBuffers[this.data.uuid]===void 0)ht.interleavedBuffers[this.data.uuid]=this.data.clone(ht);return new ve(ht.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(ht){if(ht===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let ut=[];for(let dt=0;dt<this.count;dt++){let ft=dt*this.data.stride+this.offset;for(let pt=0;pt<this.itemSize;pt++)ut.push(this.data.array[ft+pt])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:ut,normalized:this.normalized}}else{if(ht.interleavedBuffers===void 0)ht.interleavedBuffers={};if(ht.interleavedBuffers[this.data.uuid]===void 0)ht.interleavedBuffers[this.data.uuid]=this.data.toJSON(ht);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}var bl=new e,El=new Qn,Tl=new Qn,gu=new e,Al=new i,Gr=new e,Ga=new M,wl=new i,Va=new Es;class Xe extends t{constructor(ht,ut){super(ht,ut);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new i,this.bindMatrixInverse=new i,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let ht=this.geometry;if(this.boundingBox===null)this.boundingBox=new D;this.boundingBox.makeEmpty();let ut=ht.getAttribute("position");for(let dt=0;dt<ut.count;dt++)this.getVertexPosition(dt,Gr),this.boundingBox.expandByPoint(Gr)}computeBoundingSphere(){let ht=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new M;this.boundingSphere.makeEmpty();let ut=ht.getAttribute("position");for(let dt=0;dt<ut.count;dt++)this.getVertexPosition(dt,Gr),this.boundingSphere.expandByPoint(Gr)}copy(ht,ut){if(super.copy(ht,ut),this.bindMode=ht.bindMode,this.bindMatrix.copy(ht.bindMatrix),this.bindMatrixInverse.copy(ht.bindMatrixInverse),this.skeleton=ht.skeleton,ht.boundingBox!==null)this.boundingBox=ht.boundingBox.clone();if(ht.boundingSphere!==null)this.boundingSphere=ht.boundingSphere.clone();return this}raycast(ht,ut){let dt=this.material,ft=this.matrixWorld;if(dt===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Ga.copy(this.boundingSphere),Ga.applyMatrix4(ft),ht.ray.intersectsSphere(Ga)===!1)return;if(wl.copy(ft).invert(),Va.copy(ht.ray).applyMatrix4(wl),this.boundingBox!==null){if(Va.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(ht,ut,Va)}getVertexPosition(ht,ut){return super.getVertexPosition(ht,ut),this.applyBoneTransform(ht,ut),ut}bind(ht,ut){if(this.skeleton=ht,ut===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),ut=this.matrixWorld;this.bindMatrix.copy(ut),this.bindMatrixInverse.copy(ut).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let ht=new Qn,ut=this.geometry.attributes.skinWeight;for(let dt=0,ft=ut.count;dt<ft;dt++){ht.fromBufferAttribute(ut,dt);let pt=1/ht.manhattanLength();if(pt!==1/0)ht.multiplyScalar(pt);else ht.set(1,0,0,0);ut.setXYZW(dt,ht.x,ht.y,ht.z,ht.w)}}updateMatrixWorld(ht){if(super.updateMatrixWorld(ht),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(ht,ut){let dt=this.skeleton,ft=this.geometry;El.fromBufferAttribute(ft.attributes.skinIndex,ht),Tl.fromBufferAttribute(ft.attributes.skinWeight,ht),bl.copy(ut).applyMatrix4(this.bindMatrix),ut.set(0,0,0);for(let pt=0;pt<4;pt++){let mt=Tl.getComponent(pt);if(mt!==0){let gt=El.getComponent(pt);Al.multiplyMatrices(dt.bones[gt].matrixWorld,dt.boneInverses[gt]),ut.addScaledVector(gu.copy(bl).applyMatrix4(Al),mt)}}return ut.applyMatrix4(this.bindMatrixInverse)}}class Ge extends c{constructor(){super();this.isBone=!0,this.type="Bone"}}class le extends u{constructor(ht=null,ut=1,dt=1,ft,pt,mt,gt,_t,xt=1003,vt=1003,yt,Mt){super(null,mt,gt,_t,xt,vt,ft,pt,yt,Mt);this.isDataTexture=!0,this.image={data:ht,width:ut,height:dt},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var Rl=new i,_u=new i;class Qe{constructor(ht=[],ut=[]){this.uuid=Hi(),this.bones=ht.slice(0),this.boneInverses=ut,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let ht=this.bones,ut=this.boneInverses;if(this.boneMatrices=new Float32Array(ht.length*16),ut.length===0)this.calculateInverses();else if(ht.length!==ut.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let dt=0,ft=this.bones.length;dt<ft;dt++)this.boneInverses.push(new i)}}calculateInverses(){this.boneInverses.length=0;for(let ht=0,ut=this.bones.length;ht<ut;ht++){let dt=new i;if(this.bones[ht])dt.copy(this.bones[ht].matrixWorld).invert();this.boneInverses.push(dt)}}pose(){for(let ht=0,ut=this.bones.length;ht<ut;ht++){let dt=this.bones[ht];if(dt)dt.matrixWorld.copy(this.boneInverses[ht]).invert()}for(let ht=0,ut=this.bones.length;ht<ut;ht++){let dt=this.bones[ht];if(dt){if(dt.parent&&dt.parent.isBone)dt.matrix.copy(dt.parent.matrixWorld).invert(),dt.matrix.multiply(dt.matrixWorld);else dt.matrix.copy(dt.matrixWorld);dt.matrix.decompose(dt.position,dt.quaternion,dt.scale)}}}update(){let ht=this.bones,ut=this.boneInverses,dt=this.boneMatrices,ft=this.boneTexture;for(let pt=0,mt=ht.length;pt<mt;pt++){let gt=ht[pt]?ht[pt].matrixWorld:_u;Rl.multiplyMatrices(gt,ut[pt]),Rl.toArray(dt,pt*16)}if(ft!==null)ft.needsUpdate=!0}clone(){return new Qe(this.bones,this.boneInverses)}computeBoneTexture(){let ht=Math.sqrt(this.bones.length*4);ht=Math.ceil(ht/4)*4,ht=Math.max(ht,4);let ut=new Float32Array(ht*ht*4);ut.set(this.boneMatrices);let dt=new le(ut,ht,ht,1023,1015);return dt.needsUpdate=!0,this.boneMatrices=ut,this.boneTexture=dt,this}getBoneByName(ht){for(let ut=0,dt=this.bones.length;ut<dt;ut++){let ft=this.bones[ut];if(ft.name===ht)return ft}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null}fromJSON(ht,ut){this.uuid=ht.uuid;for(let dt=0,ft=ht.bones.length;dt<ft;dt++){let pt=ht.bones[dt],mt=ut[pt];if(mt===void 0)console.warn("THREE.Skeleton: No bone found with UUID:",pt),mt=new Ge;this.bones.push(mt),this.boneInverses.push(new i().fromArray(ht.boneInverses[dt]))}return this.init(),this}toJSON(){let ht={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};ht.uuid=this.uuid;let ut=this.bones,dt=this.boneInverses;for(let ft=0,pt=ut.length;ft<pt;ft++){let mt=ut[ft];ht.bones.push(mt.uuid);let gt=dt[ft];ht.boneInverses.push(gt.toArray())}return ht}}class ce extends p{constructor(ht,ut,dt,ft=1){super(ht,ut,dt);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=ft}copy(ht){return super.copy(ht),this.meshPerAttribute=ht.meshPerAttribute,this}toJSON(){let ht=super.toJSON();return ht.meshPerAttribute=this.meshPerAttribute,ht.isInstancedBufferAttribute=!0,ht}}var Vs=new i,Cl=new i,Vr=[],Il=new D,xu=new i,or=new t,lr=new M;class Ye extends t{constructor(ht,ut,dt){super(ht,ut);this.isInstancedMesh=!0,this.instanceMatrix=new ce(new Float32Array(dt*16),16),this.instanceColor=null,this.morphTexture=null,this.count=dt,this.boundingBox=null,this.boundingSphere=null;for(let ft=0;ft<dt;ft++)this.setMatrixAt(ft,xu)}computeBoundingBox(){let ht=this.geometry,ut=this.count;if(this.boundingBox===null)this.boundingBox=new D;if(ht.boundingBox===null)ht.computeBoundingBox();this.boundingBox.makeEmpty();for(let dt=0;dt<ut;dt++)this.getMatrixAt(dt,Vs),Il.copy(ht.boundingBox).applyMatrix4(Vs),this.boundingBox.union(Il)}computeBoundingSphere(){let ht=this.geometry,ut=this.count;if(this.boundingSphere===null)this.boundingSphere=new M;if(ht.boundingSphere===null)ht.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let dt=0;dt<ut;dt++)this.getMatrixAt(dt,Vs),lr.copy(ht.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(lr)}copy(ht,ut){if(super.copy(ht,ut),this.instanceMatrix.copy(ht.instanceMatrix),ht.morphTexture!==null)this.morphTexture=ht.morphTexture.clone();if(ht.instanceColor!==null)this.instanceColor=ht.instanceColor.clone();if(this.count=ht.count,ht.boundingBox!==null)this.boundingBox=ht.boundingBox.clone();if(ht.boundingSphere!==null)this.boundingSphere=ht.boundingSphere.clone();return this}getColorAt(ht,ut){ut.fromArray(this.instanceColor.array,ht*3)}getMatrixAt(ht,ut){ut.fromArray(this.instanceMatrix.array,ht*16)}getMorphAt(ht,ut){let dt=ut.morphTargetInfluences,ft=this.morphTexture.source.data.data,pt=dt.length+1,mt=ht*pt+1;for(let gt=0;gt<dt.length;gt++)dt[gt]=ft[mt+gt]}raycast(ht,ut){let dt=this.matrixWorld,ft=this.count;if(or.geometry=this.geometry,or.material=this.material,or.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(lr.copy(this.boundingSphere),lr.applyMatrix4(dt),ht.ray.intersectsSphere(lr)===!1)return;for(let pt=0;pt<ft;pt++){this.getMatrixAt(pt,Vs),Cl.multiplyMatrices(dt,Vs),or.matrixWorld=Cl,or.raycast(ht,Vr);for(let mt=0,gt=Vr.length;mt<gt;mt++){let _t=Vr[mt];_t.instanceId=pt,_t.object=this,ut.push(_t)}Vr.length=0}}setColorAt(ht,ut){if(this.instanceColor===null)this.instanceColor=new ce(new Float32Array(this.instanceMatrix.count*3).fill(1),3);ut.toArray(this.instanceColor.array,ht*3)}setMatrixAt(ht,ut){ut.toArray(this.instanceMatrix.array,ht*16)}setMorphAt(ht,ut){let dt=ut.morphTargetInfluences,ft=dt.length+1;if(this.morphTexture===null)this.morphTexture=new le(new Float32Array(ft*this.count),ft,this.count,1028,1015);let pt=this.morphTexture.source.data.data,mt=0;for(let xt=0;xt<dt.length;xt++)mt+=dt[xt];let gt=this.geometry.morphTargetsRelative?1:1-mt,_t=ft*ht;pt[_t]=gt,pt.set(dt,_t+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var Wa=new e,vu=new e,yu=new Wn;class es{constructor(ht=new e(1,0,0),ut=0){this.isPlane=!0,this.normal=ht,this.constant=ut}set(ht,ut){return this.normal.copy(ht),this.constant=ut,this}setComponents(ht,ut,dt,ft){return this.normal.set(ht,ut,dt),this.constant=ft,this}setFromNormalAndCoplanarPoint(ht,ut){return this.normal.copy(ht),this.constant=-ut.dot(this.normal),this}setFromCoplanarPoints(ht,ut,dt){let ft=Wa.subVectors(dt,ut).cross(vu.subVectors(ht,ut)).normalize();return this.setFromNormalAndCoplanarPoint(ft,ht),this}copy(ht){return this.normal.copy(ht.normal),this.constant=ht.constant,this}normalize(){let ht=1/this.normal.length();return this.normal.multiplyScalar(ht),this.constant*=ht,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(ht){return this.normal.dot(ht)+this.constant}distanceToSphere(ht){return this.distanceToPoint(ht.center)-ht.radius}projectPoint(ht,ut){return ut.copy(ht).addScaledVector(this.normal,-this.distanceToPoint(ht))}intersectLine(ht,ut){let dt=ht.delta(Wa),ft=this.normal.dot(dt);if(ft===0){if(this.distanceToPoint(ht.start)===0)return ut.copy(ht.start);return null}let pt=-(ht.start.dot(this.normal)+this.constant)/ft;if(pt<0||pt>1)return null;return ut.copy(ht.start).addScaledVector(dt,pt)}intersectsLine(ht){let ut=this.distanceToPoint(ht.start),dt=this.distanceToPoint(ht.end);return ut<0&&dt>0||dt<0&&ut>0}intersectsBox(ht){return ht.intersectsPlane(this)}intersectsSphere(ht){return ht.intersectsPlane(this)}coplanarPoint(ht){return ht.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(ht,ut){let dt=ut||yu.getNormalMatrix(ht),ft=this.coplanarPoint(Wa).applyMatrix4(ht),pt=this.normal.applyMatrix3(dt).normalize();return this.constant=-ft.dot(pt),this}translate(ht){return this.constant-=ht.dot(this.normal),this}equals(ht){return ht.normal.equals(this.normal)&&ht.constant===this.constant}clone(){return new this.constructor().copy(this)}}var Ms=new M,Mu=new s(0.5,0.5),Wr=new e;class Mr{constructor(ht=new es,ut=new es,dt=new es,ft=new es,pt=new es,mt=new es){this.planes=[ht,ut,dt,ft,pt,mt]}set(ht,ut,dt,ft,pt,mt){let gt=this.planes;return gt[0].copy(ht),gt[1].copy(ut),gt[2].copy(dt),gt[3].copy(ft),gt[4].copy(pt),gt[5].copy(mt),this}copy(ht){let ut=this.planes;for(let dt=0;dt<6;dt++)ut[dt].copy(ht.planes[dt]);return this}setFromProjectionMatrix(ht,ut=2000,dt=!1){let ft=this.planes,pt=ht.elements,mt=pt[0],gt=pt[1],_t=pt[2],xt=pt[3],vt=pt[4],yt=pt[5],Mt=pt[6],St=pt[7],Tt=pt[8],Rt=pt[9],Ct=pt[10],bt=pt[11],Et=pt[12],Ot=pt[13],It=pt[14],Ut=pt[15];if(ft[0].setComponents(xt-mt,St-vt,bt-Tt,Ut-Et).normalize(),ft[1].setComponents(xt+mt,St+vt,bt+Tt,Ut+Et).normalize(),ft[2].setComponents(xt+gt,St+yt,bt+Rt,Ut+Ot).normalize(),ft[3].setComponents(xt-gt,St-yt,bt-Rt,Ut-Ot).normalize(),dt)ft[4].setComponents(_t,Mt,Ct,It).normalize(),ft[5].setComponents(xt-_t,St-Mt,bt-Ct,Ut-It).normalize();else if(ft[4].setComponents(xt-_t,St-Mt,bt-Ct,Ut-It).normalize(),ut===2000)ft[5].setComponents(xt+_t,St+Mt,bt+Ct,Ut+It).normalize();else if(ut===2001)ft[5].setComponents(_t,Mt,Ct,It).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+ut);return this}intersectsObject(ht){if(ht.boundingSphere!==void 0){if(ht.boundingSphere===null)ht.computeBoundingSphere();Ms.copy(ht.boundingSphere).applyMatrix4(ht.matrixWorld)}else{let ut=ht.geometry;if(ut.boundingSphere===null)ut.computeBoundingSphere();Ms.copy(ut.boundingSphere).applyMatrix4(ht.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(ht){Ms.center.set(0,0,0);let ut=Mu.distanceTo(ht.center);return Ms.radius=0.7071067811865476+ut,Ms.applyMatrix4(ht.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(ht){let ut=this.planes,dt=ht.center,ft=-ht.radius;for(let pt=0;pt<6;pt++)if(ut[pt].distanceToPoint(dt)<ft)return!1;return!0}intersectsBox(ht){let ut=this.planes;for(let dt=0;dt<6;dt++){let ft=ut[dt];if(Wr.x=ft.normal.x>0?ht.max.x:ht.min.x,Wr.y=ft.normal.y>0?ht.max.y:ht.min.y,Wr.z=ft.normal.z>0?ht.max.z:ht.min.z,ft.distanceToPoint(Wr)<0)return!1}return!0}containsPoint(ht){let ut=this.planes;for(let dt=0;dt<6;dt++)if(ut[dt].distanceToPoint(ht)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class He extends I{constructor(ht){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new n(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(ht)}copy(ht){return super.copy(ht),this.color.copy(ht.color),this.map=ht.map,this.linewidth=ht.linewidth,this.linecap=ht.linecap,this.linejoin=ht.linejoin,this.fog=ht.fog,this}}var $r=new e,Kr=new e,Pl=new i,cr=new Es,Xr=new M,Xa=new e,Ll=new e;class Se extends c{constructor(ht=new m,ut=new He){super();this.isLine=!0,this.type="Line",this.geometry=ht,this.material=ut,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(ht,ut){return super.copy(ht,ut),this.material=Array.isArray(ht.material)?ht.material.slice():ht.material,this.geometry=ht.geometry,this}computeLineDistances(){let ht=this.geometry;if(ht.index===null){let ut=ht.attributes.position,dt=[0];for(let ft=1,pt=ut.count;ft<pt;ft++)$r.fromBufferAttribute(ut,ft-1),Kr.fromBufferAttribute(ut,ft),dt[ft]=dt[ft-1],dt[ft]+=$r.distanceTo(Kr);ht.setAttribute("lineDistance",new hi(dt,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(ht,ut){let dt=this.geometry,ft=this.matrixWorld,pt=ht.params.Line.threshold,mt=dt.drawRange;if(dt.boundingSphere===null)dt.computeBoundingSphere();if(Xr.copy(dt.boundingSphere),Xr.applyMatrix4(ft),Xr.radius+=pt,ht.ray.intersectsSphere(Xr)===!1)return;Pl.copy(ft).invert(),cr.copy(ht.ray).applyMatrix4(Pl);let gt=pt/((this.scale.x+this.scale.y+this.scale.z)/3),_t=gt*gt,xt=this.isLineSegments?2:1,vt=dt.index,Mt=dt.attributes.position;if(vt!==null){let St=Math.max(0,mt.start),Tt=Math.min(vt.count,mt.start+mt.count);for(let Rt=St,Ct=Tt-1;Rt<Ct;Rt+=xt){let bt=vt.getX(Rt),Et=vt.getX(Rt+1),Ot=qr(this,ht,cr,_t,bt,Et,Rt);if(Ot)ut.push(Ot)}if(this.isLineLoop){let Rt=vt.getX(Tt-1),Ct=vt.getX(St),bt=qr(this,ht,cr,_t,Rt,Ct,Tt-1);if(bt)ut.push(bt)}}else{let St=Math.max(0,mt.start),Tt=Math.min(Mt.count,mt.start+mt.count);for(let Rt=St,Ct=Tt-1;Rt<Ct;Rt+=xt){let bt=qr(this,ht,cr,_t,Rt,Rt+1,Rt);if(bt)ut.push(bt)}if(this.isLineLoop){let Rt=qr(this,ht,cr,_t,Tt-1,St,Tt-1);if(Rt)ut.push(Rt)}}}updateMorphTargets(){let ut=this.geometry.morphAttributes,dt=Object.keys(ut);if(dt.length>0){let ft=ut[dt[0]];if(ft!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let pt=0,mt=ft.length;pt<mt;pt++){let gt=ft[pt].name||String(pt);this.morphTargetInfluences.push(0),this.morphTargetDictionary[gt]=pt}}}}}function qr(ht,ut,dt,ft,pt,mt,gt){let _t=ht.geometry.attributes.position;if($r.fromBufferAttribute(_t,pt),Kr.fromBufferAttribute(_t,mt),dt.distanceSqToSegment($r,Kr,Xa,Ll)>ft)return;Xa.applyMatrix4(ht.matrixWorld);let vt=ut.ray.origin.distanceTo(Xa);if(vt<ut.near||vt>ut.far)return;return{distance:vt,point:Ll.clone().applyMatrix4(ht.matrixWorld),index:gt,face:null,faceIndex:null,barycoord:null,object:ht}}var Dl=new e,Ul=new e;class $e extends Se{constructor(ht,ut){super(ht,ut);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let ht=this.geometry;if(ht.index===null){let ut=ht.attributes.position,dt=[];for(let ft=0,pt=ut.count;ft<pt;ft+=2)Dl.fromBufferAttribute(ut,ft),Ul.fromBufferAttribute(ut,ft+1),dt[ft]=ft===0?0:dt[ft-1],dt[ft+1]=dt[ft]+Dl.distanceTo(Ul);ht.setAttribute("lineDistance",new hi(dt,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Je extends Se{constructor(ht,ut){super(ht,ut);this.isLineLoop=!0,this.type="LineLoop"}}class W extends I{constructor(ht){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new n(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(ht)}copy(ht){return super.copy(ht),this.color.copy(ht.color),this.map=ht.map,this.alphaMap=ht.alphaMap,this.size=ht.size,this.sizeAttenuation=ht.sizeAttenuation,this.fog=ht.fog,this}}var Nl=new i,Ja=new Es,Yr=new M,Zr=new e;class de extends c{constructor(ht=new m,ut=new W){super();this.isPoints=!0,this.type="Points",this.geometry=ht,this.material=ut,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(ht,ut){return super.copy(ht,ut),this.material=Array.isArray(ht.material)?ht.material.slice():ht.material,this.geometry=ht.geometry,this}raycast(ht,ut){let dt=this.geometry,ft=this.matrixWorld,pt=ht.params.Points.threshold,mt=dt.drawRange;if(dt.boundingSphere===null)dt.computeBoundingSphere();if(Yr.copy(dt.boundingSphere),Yr.applyMatrix4(ft),Yr.radius+=pt,ht.ray.intersectsSphere(Yr)===!1)return;Nl.copy(ft).invert(),Ja.copy(ht.ray).applyMatrix4(Nl);let gt=pt/((this.scale.x+this.scale.y+this.scale.z)/3),_t=gt*gt,xt=dt.index,yt=dt.attributes.position;if(xt!==null){let Mt=Math.max(0,mt.start),St=Math.min(xt.count,mt.start+mt.count);for(let Tt=Mt,Rt=St;Tt<Rt;Tt++){let Ct=xt.getX(Tt);Zr.fromBufferAttribute(yt,Ct),Fl(Zr,Ct,_t,ft,ht,ut,this)}}else{let Mt=Math.max(0,mt.start),St=Math.min(yt.count,mt.start+mt.count);for(let Tt=Mt,Rt=St;Tt<Rt;Tt++)Zr.fromBufferAttribute(yt,Tt),Fl(Zr,Tt,_t,ft,ht,ut,this)}}updateMorphTargets(){let ut=this.geometry.morphAttributes,dt=Object.keys(ut);if(dt.length>0){let ft=ut[dt[0]];if(ft!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let pt=0,mt=ft.length;pt<mt;pt++){let gt=ft[pt].name||String(pt);this.morphTargetInfluences.push(0),this.morphTargetDictionary[gt]=pt}}}}}function Fl(ht,ut,dt,ft,pt,mt,gt){let _t=Ja.distanceSqToPoint(ht);if(_t<dt){let xt=new e;Ja.closestPointToPoint(ht,xt),xt.applyMatrix4(ft);let vt=pt.ray.origin.distanceTo(xt);if(vt<pt.near||vt>pt.far)return;mt.push({distance:vt,distanceToRay:Math.sqrt(_t),point:xt,index:ut,face:null,faceIndex:null,barycoord:null,object:gt})}}class he extends u{constructor(ht,ut,dt,ft,pt,mt,gt,_t,xt,vt,yt,Mt){super(null,mt,gt,_t,xt,vt,ft,pt,yt,Mt);this.isCompressedTexture=!0,this.image={width:ut,height:dt},this.mipmaps=ht,this.flipY=!1,this.generateMipmaps=!1}}class Ze extends he{constructor(ht,ut,dt,ft,pt,mt){super(ht,ut,dt,pt,mt);this.isCompressedArrayTexture=!0,this.image.depth=ft,this.wrapR=1001,this.layerUpdates=new Set}addLayerUpdate(ht){this.layerUpdates.add(ht)}clearLayerUpdates(){this.layerUpdates.clear()}}class je extends he{constructor(ht,ut,dt){super(void 0,ht[0].width,ht[0].height,ut,dt,301);this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=ht}}class q extends u{constructor(ht,ut,dt,ft,pt,mt,gt,_t,xt){super(ht,ut,dt,ft,pt,mt,gt,_t,xt);this.isCanvasTexture=!0,this.needsUpdate=!0}}class da extends u{constructor(ht,ut,dt=1014,ft,pt,mt,gt=1003,_t=1003,xt,vt=1026,yt=1){if(vt!==1026&&vt!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let Mt={width:ht,height:ut,depth:yt};super(Mt,ft,pt,mt,gt,_t,vt,dt,xt);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(ht){return super.copy(ht),this.source=new xr(Object.assign({},ht.image)),this.compareFunction=ht.compareFunction,this}toJSON(ht){let ut=super.toJSON(ht);if(this.compareFunction!==null)ut.compareFunction=this.compareFunction;return ut}}class fa extends u{constructor(ht=null){super();this.sourceTexture=ht,this.isExternalTexture=!0}copy(ht){return super.copy(ht),this.sourceTexture=ht.sourceTexture,this}}class be extends m{constructor(ht=1,ut=32,dt=0,ft=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:ht,segments:ut,thetaStart:dt,thetaLength:ft},ut=Math.max(3,ut);let pt=[],mt=[],gt=[],_t=[],xt=new e,vt=new s;mt.push(0,0,0),gt.push(0,0,1),_t.push(0.5,0.5);for(let yt=0,Mt=3;yt<=ut;yt++,Mt+=3){let St=dt+yt/ut*ft;xt.x=ht*Math.cos(St),xt.y=ht*Math.sin(St),mt.push(xt.x,xt.y,xt.z),gt.push(0,0,1),vt.x=(mt[Mt]/ht+1)/2,vt.y=(mt[Mt+1]/ht+1)/2,_t.push(vt.x,vt.y)}for(let yt=1;yt<=ut;yt++)pt.push(yt,yt+1,0);this.setIndex(pt),this.setAttribute("position",new hi(mt,3)),this.setAttribute("normal",new hi(gt,3)),this.setAttribute("uv",new hi(_t,2))}copy(ht){return super.copy(ht),this.parameters=Object.assign({},ht.parameters),this}static fromJSON(ht){return new be(ht.radius,ht.segments,ht.thetaStart,ht.thetaLength)}}class E extends m{constructor(ht=1,ut=1,dt=1,ft=32,pt=1,mt=!1,gt=0,_t=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:ht,radiusBottom:ut,height:dt,radialSegments:ft,heightSegments:pt,openEnded:mt,thetaStart:gt,thetaLength:_t};let xt=this;ft=Math.floor(ft),pt=Math.floor(pt);let vt=[],yt=[],Mt=[],St=[],Tt=0,Rt=[],Ct=dt/2,bt=0;if(Et(),mt===!1){if(ht>0)Ot(!0);if(ut>0)Ot(!1)}this.setIndex(vt),this.setAttribute("position",new hi(yt,3)),this.setAttribute("normal",new hi(Mt,3)),this.setAttribute("uv",new hi(St,2));function Et(){let It=new e,Ut=new e,Ht=0,Ft=(ut-ht)/dt;for(let kt=0;kt<=pt;kt++){let Yt=[],Lt=kt/pt,Pt=Lt*(ut-ht)+ht;for(let Bt=0;Bt<=ft;Bt++){let Jt=Bt/ft,Qt=Jt*_t+gt,Zt=Math.sin(Qt),sn=Math.cos(Qt);Ut.x=Pt*Zt,Ut.y=-Lt*dt+Ct,Ut.z=Pt*sn,yt.push(Ut.x,Ut.y,Ut.z),It.set(Zt,Ft,sn).normalize(),Mt.push(It.x,It.y,It.z),St.push(Jt,1-Lt),Yt.push(Tt++)}Rt.push(Yt)}for(let kt=0;kt<ft;kt++)for(let Yt=0;Yt<pt;Yt++){let Lt=Rt[Yt][kt],Pt=Rt[Yt+1][kt],Bt=Rt[Yt+1][kt+1],Jt=Rt[Yt][kt+1];if(ht>0||Yt!==0)vt.push(Lt,Pt,Jt),Ht+=3;if(ut>0||Yt!==pt-1)vt.push(Pt,Bt,Jt),Ht+=3}xt.addGroup(bt,Ht,0),bt+=Ht}function Ot(It){let Ut=Tt,Ht=new s,Ft=new e,kt=0,Yt=It===!0?ht:ut,Lt=It===!0?1:-1;for(let Bt=1;Bt<=ft;Bt++)yt.push(0,Ct*Lt,0),Mt.push(0,Lt,0),St.push(0.5,0.5),Tt++;let Pt=Tt;for(let Bt=0;Bt<=ft;Bt++){let Qt=Bt/ft*_t+gt,Zt=Math.cos(Qt),sn=Math.sin(Qt);Ft.x=Yt*sn,Ft.y=Ct*Lt,Ft.z=Yt*Zt,yt.push(Ft.x,Ft.y,Ft.z),Mt.push(0,Lt,0),Ht.x=Zt*0.5+0.5,Ht.y=sn*0.5*Lt+0.5,St.push(Ht.x,Ht.y),Tt++}for(let Bt=0;Bt<ft;Bt++){let Jt=Ut+Bt,Qt=Pt+Bt;if(It===!0)vt.push(Qt,Qt+1,Jt);else vt.push(Qt+1,Qt,Jt);kt+=3}xt.addGroup(bt,kt,It===!0?1:2),bt+=kt}}copy(ht){return super.copy(ht),this.parameters=Object.assign({},ht.parameters),this}static fromJSON(ht){return new E(ht.radiusTop,ht.radiusBottom,ht.height,ht.radialSegments,ht.heightSegments,ht.openEnded,ht.thetaStart,ht.thetaLength)}}class ue extends E{constructor(ht=1,ut=1,dt=32,ft=1,pt=!1,mt=0,gt=Math.PI*2){super(0,ht,ut,dt,ft,pt,mt,gt);this.type="ConeGeometry",this.parameters={radius:ht,height:ut,radialSegments:dt,heightSegments:ft,openEnded:pt,thetaStart:mt,thetaLength:gt}}static fromJSON(ht){return new ue(ht.radius,ht.height,ht.radialSegments,ht.heightSegments,ht.openEnded,ht.thetaStart,ht.thetaLength)}}class S extends m{constructor(ht=1,ut=1,dt=1,ft=1){super();this.type="PlaneGeometry",this.parameters={width:ht,height:ut,widthSegments:dt,heightSegments:ft};let pt=ht/2,mt=ut/2,gt=Math.floor(dt),_t=Math.floor(ft),xt=gt+1,vt=_t+1,yt=ht/gt,Mt=ut/_t,St=[],Tt=[],Rt=[],Ct=[];for(let bt=0;bt<vt;bt++){let Et=bt*Mt-mt;for(let Ot=0;Ot<xt;Ot++){let It=Ot*yt-pt;Tt.push(It,-Et,0),Rt.push(0,0,1),Ct.push(Ot/gt),Ct.push(1-bt/_t)}}for(let bt=0;bt<_t;bt++)for(let Et=0;Et<gt;Et++){let Ot=Et+xt*bt,It=Et+xt*(bt+1),Ut=Et+1+xt*(bt+1),Ht=Et+1+xt*bt;St.push(Ot,It,Ht),St.push(It,Ut,Ht)}this.setIndex(St),this.setAttribute("position",new hi(Tt,3)),this.setAttribute("normal",new hi(Rt,3)),this.setAttribute("uv",new hi(Ct,2))}copy(ht){return super.copy(ht),this.parameters=Object.assign({},ht.parameters),this}static fromJSON(ht){return new S(ht.width,ht.height,ht.widthSegments,ht.heightSegments)}}class K extends m{constructor(ht=1,ut=32,dt=16,ft=0,pt=Math.PI*2,mt=0,gt=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:ht,widthSegments:ut,heightSegments:dt,phiStart:ft,phiLength:pt,thetaStart:mt,thetaLength:gt},ut=Math.max(3,Math.floor(ut)),dt=Math.max(2,Math.floor(dt));let _t=Math.min(mt+gt,Math.PI),xt=0,vt=[],yt=new e,Mt=new e,St=[],Tt=[],Rt=[],Ct=[];for(let bt=0;bt<=dt;bt++){let Et=[],Ot=bt/dt,It=0;if(bt===0&&mt===0)It=0.5/ut;else if(bt===dt&&_t===Math.PI)It=-0.5/ut;for(let Ut=0;Ut<=ut;Ut++){let Ht=Ut/ut;yt.x=-ht*Math.cos(ft+Ht*pt)*Math.sin(mt+Ot*gt),yt.y=ht*Math.cos(mt+Ot*gt),yt.z=ht*Math.sin(ft+Ht*pt)*Math.sin(mt+Ot*gt),Tt.push(yt.x,yt.y,yt.z),Mt.copy(yt).normalize(),Rt.push(Mt.x,Mt.y,Mt.z),Ct.push(Ht+It,1-Ot),Et.push(xt++)}vt.push(Et)}for(let bt=0;bt<dt;bt++)for(let Et=0;Et<ut;Et++){let Ot=vt[bt][Et+1],It=vt[bt][Et],Ut=vt[bt+1][Et],Ht=vt[bt+1][Et+1];if(bt!==0||mt>0)St.push(Ot,It,Ht);if(bt!==dt-1||_t<Math.PI)St.push(It,Ut,Ht)}this.setIndex(St),this.setAttribute("position",new hi(Tt,3)),this.setAttribute("normal",new hi(Rt,3)),this.setAttribute("uv",new hi(Ct,2))}copy(ht){return super.copy(ht),this.parameters=Object.assign({},ht.parameters),this}static fromJSON(ht){return new K(ht.radius,ht.widthSegments,ht.heightSegments,ht.phiStart,ht.phiLength,ht.thetaStart,ht.thetaLength)}}class T extends m{constructor(ht=1,ut=0.4,dt=12,ft=48,pt=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:ht,tube:ut,radialSegments:dt,tubularSegments:ft,arc:pt},dt=Math.floor(dt),ft=Math.floor(ft);let mt=[],gt=[],_t=[],xt=[],vt=new e,yt=new e,Mt=new e;for(let St=0;St<=dt;St++)for(let Tt=0;Tt<=ft;Tt++){let Rt=Tt/ft*pt,Ct=St/dt*Math.PI*2;yt.x=(ht+ut*Math.cos(Ct))*Math.cos(Rt),yt.y=(ht+ut*Math.cos(Ct))*Math.sin(Rt),yt.z=ut*Math.sin(Ct),gt.push(yt.x,yt.y,yt.z),vt.x=ht*Math.cos(Rt),vt.y=ht*Math.sin(Rt),Mt.subVectors(yt,vt).normalize(),_t.push(Mt.x,Mt.y,Mt.z),xt.push(Tt/ft),xt.push(St/dt)}for(let St=1;St<=dt;St++)for(let Tt=1;Tt<=ft;Tt++){let Rt=(ft+1)*St+Tt-1,Ct=(ft+1)*(St-1)+Tt-1,bt=(ft+1)*(St-1)+Tt,Et=(ft+1)*St+Tt;mt.push(Rt,Ct,Et),mt.push(Ct,bt,Et)}this.setIndex(mt),this.setAttribute("position",new hi(gt,3)),this.setAttribute("normal",new hi(_t,3)),this.setAttribute("uv",new hi(xt,2))}copy(ht){return super.copy(ht),this.parameters=Object.assign({},ht.parameters),this}static fromJSON(ht){return new T(ht.radius,ht.tube,ht.radialSegments,ht.tubularSegments,ht.arc)}}class b extends I{constructor(ht){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new n(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new n(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new s(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(ht)}copy(ht){return super.copy(ht),this.defines={STANDARD:""},this.color.copy(ht.color),this.roughness=ht.roughness,this.metalness=ht.metalness,this.map=ht.map,this.lightMap=ht.lightMap,this.lightMapIntensity=ht.lightMapIntensity,this.aoMap=ht.aoMap,this.aoMapIntensity=ht.aoMapIntensity,this.emissive.copy(ht.emissive),this.emissiveMap=ht.emissiveMap,this.emissiveIntensity=ht.emissiveIntensity,this.bumpMap=ht.bumpMap,this.bumpScale=ht.bumpScale,this.normalMap=ht.normalMap,this.normalMapType=ht.normalMapType,this.normalScale.copy(ht.normalScale),this.displacementMap=ht.displacementMap,this.displacementScale=ht.displacementScale,this.displacementBias=ht.displacementBias,this.roughnessMap=ht.roughnessMap,this.metalnessMap=ht.metalnessMap,this.alphaMap=ht.alphaMap,this.envMap=ht.envMap,this.envMapRotation.copy(ht.envMapRotation),this.envMapIntensity=ht.envMapIntensity,this.wireframe=ht.wireframe,this.wireframeLinewidth=ht.wireframeLinewidth,this.wireframeLinecap=ht.wireframeLinecap,this.wireframeLinejoin=ht.wireframeLinejoin,this.flatShading=ht.flatShading,this.fog=ht.fog,this}}class R extends b{constructor(ht){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new s(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Yn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(ut){this.ior=(1+0.4*ut)/(1-0.4*ut)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new n(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new n(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new n(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(ht)}get anisotropy(){return this._anisotropy}set anisotropy(ht){if(this._anisotropy>0!==ht>0)this.version++;this._anisotropy=ht}get clearcoat(){return this._clearcoat}set clearcoat(ht){if(this._clearcoat>0!==ht>0)this.version++;this._clearcoat=ht}get iridescence(){return this._iridescence}set iridescence(ht){if(this._iridescence>0!==ht>0)this.version++;this._iridescence=ht}get dispersion(){return this._dispersion}set dispersion(ht){if(this._dispersion>0!==ht>0)this.version++;this._dispersion=ht}get sheen(){return this._sheen}set sheen(ht){if(this._sheen>0!==ht>0)this.version++;this._sheen=ht}get transmission(){return this._transmission}set transmission(ht){if(this._transmission>0!==ht>0)this.version++;this._transmission=ht}copy(ht){return super.copy(ht),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=ht.anisotropy,this.anisotropyRotation=ht.anisotropyRotation,this.anisotropyMap=ht.anisotropyMap,this.clearcoat=ht.clearcoat,this.clearcoatMap=ht.clearcoatMap,this.clearcoatRoughness=ht.clearcoatRoughness,this.clearcoatRoughnessMap=ht.clearcoatRoughnessMap,this.clearcoatNormalMap=ht.clearcoatNormalMap,this.clearcoatNormalScale.copy(ht.clearcoatNormalScale),this.dispersion=ht.dispersion,this.ior=ht.ior,this.iridescence=ht.iridescence,this.iridescenceMap=ht.iridescenceMap,this.iridescenceIOR=ht.iridescenceIOR,this.iridescenceThicknessRange=[...ht.iridescenceThicknessRange],this.iridescenceThicknessMap=ht.iridescenceThicknessMap,this.sheen=ht.sheen,this.sheenColor.copy(ht.sheenColor),this.sheenColorMap=ht.sheenColorMap,this.sheenRoughness=ht.sheenRoughness,this.sheenRoughnessMap=ht.sheenRoughnessMap,this.transmission=ht.transmission,this.transmissionMap=ht.transmissionMap,this.thickness=ht.thickness,this.thicknessMap=ht.thicknessMap,this.attenuationDistance=ht.attenuationDistance,this.attenuationColor.copy(ht.attenuationColor),this.specularIntensity=ht.specularIntensity,this.specularIntensityMap=ht.specularIntensityMap,this.specularColor.copy(ht.specularColor),this.specularColorMap=ht.specularColorMap,this}}class Uo extends I{constructor(ht){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(ht)}copy(ht){return super.copy(ht),this.depthPacking=ht.depthPacking,this.map=ht.map,this.alphaMap=ht.alphaMap,this.displacementMap=ht.displacementMap,this.displacementScale=ht.displacementScale,this.displacementBias=ht.displacementBias,this.wireframe=ht.wireframe,this.wireframeLinewidth=ht.wireframeLinewidth,this}}class No extends I{constructor(ht){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(ht)}copy(ht){return super.copy(ht),this.map=ht.map,this.alphaMap=ht.alphaMap,this.displacementMap=ht.displacementMap,this.displacementScale=ht.displacementScale,this.displacementBias=ht.displacementBias,this}}function Jr(ht,ut){if(!ht||ht.constructor===ut)return ht;if(typeof ut.BYTES_PER_ELEMENT==="number")return new ut(ht);return Array.prototype.slice.call(ht)}function Su(ht){return ArrayBuffer.isView(ht)&&!(ht instanceof DataView)}function bu(ht){function ut(pt,mt){return ht[pt]-ht[mt]}let dt=ht.length,ft=Array(dt);for(let pt=0;pt!==dt;++pt)ft[pt]=pt;return ft.sort(ut),ft}function Ol(ht,ut,dt){let ft=ht.length,pt=new ht.constructor(ft);for(let mt=0,gt=0;gt!==ft;++mt){let _t=dt[mt]*ut;for(let xt=0;xt!==ut;++xt)pt[gt++]=ht[_t+xt]}return pt}function zc(ht,ut,dt,ft){let pt=1,mt=ht[0];while(mt!==void 0&&mt[ft]===void 0)mt=ht[pt++];if(mt===void 0)return;let gt=mt[ft];if(gt===void 0)return;if(Array.isArray(gt))do{if(gt=mt[ft],gt!==void 0)ut.push(mt.time),dt.push(...gt);mt=ht[pt++]}while(mt!==void 0);else if(gt.toArray!==void 0)do{if(gt=mt[ft],gt!==void 0)ut.push(mt.time),gt.toArray(dt,dt.length);mt=ht[pt++]}while(mt!==void 0);else do{if(gt=mt[ft],gt!==void 0)ut.push(mt.time),dt.push(gt);mt=ht[pt++]}while(mt!==void 0)}class X{constructor(ht,ut,dt,ft){this.parameterPositions=ht,this._cachedIndex=0,this.resultBuffer=ft!==void 0?ft:new ut.constructor(dt),this.sampleValues=ut,this.valueSize=dt,this.settings=null,this.DefaultSettings_={}}evaluate(ht){let ut=this.parameterPositions,dt=this._cachedIndex,ft=ut[dt],pt=ut[dt-1];n:{t:{let mt;e:{i:if(!(ht<ft)){for(let gt=dt+2;;){if(ft===void 0){if(ht<pt)break i;return dt=ut.length,this._cachedIndex=dt,this.copySampleValue_(dt-1)}if(dt===gt)break;if(pt=ft,ft=ut[++dt],ht<ft)break t}mt=ut.length;break e}if(!(ht>=pt)){let gt=ut[1];if(ht<gt)dt=2,pt=gt;for(let _t=dt-2;;){if(pt===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(dt===_t)break;if(ft=pt,pt=ut[--dt-1],ht>=pt)break t}mt=dt,dt=0;break e}break n}while(dt<mt){let gt=dt+mt>>>1;if(ht<ut[gt])mt=gt;else dt=gt+1}if(ft=ut[dt],pt=ut[dt-1],pt===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(ft===void 0)return dt=ut.length,this._cachedIndex=dt,this.copySampleValue_(dt-1)}this._cachedIndex=dt,this.intervalChanged_(dt,pt,ft)}return this.interpolate_(dt,pt,ht,ft)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(ht){let ut=this.resultBuffer,dt=this.sampleValues,ft=this.valueSize,pt=ht*ft;for(let mt=0;mt!==ft;++mt)ut[mt]=dt[pt+mt];return ut}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class Fo extends X{constructor(ht,ut,dt,ft){super(ht,ut,dt,ft);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(ht,ut,dt){let ft=this.parameterPositions,pt=ht-2,mt=ht+1,gt=ft[pt],_t=ft[mt];if(gt===void 0)switch(this.getSettings_().endingStart){case 2401:pt=ht,gt=2*ut-dt;break;case 2402:pt=ft.length-2,gt=ut+ft[pt]-ft[pt+1];break;default:pt=ht,gt=dt}if(_t===void 0)switch(this.getSettings_().endingEnd){case 2401:mt=ht,_t=2*dt-ut;break;case 2402:mt=1,_t=dt+ft[1]-ft[0];break;default:mt=ht-1,_t=ut}let xt=(dt-ut)*0.5,vt=this.valueSize;this._weightPrev=xt/(ut-gt),this._weightNext=xt/(_t-dt),this._offsetPrev=pt*vt,this._offsetNext=mt*vt}interpolate_(ht,ut,dt,ft){let pt=this.resultBuffer,mt=this.sampleValues,gt=this.valueSize,_t=ht*gt,xt=_t-gt,vt=this._offsetPrev,yt=this._offsetNext,Mt=this._weightPrev,St=this._weightNext,Tt=(dt-ut)/(ft-ut),Rt=Tt*Tt,Ct=Rt*Tt,bt=-Mt*Ct+2*Mt*Rt-Mt*Tt,Et=(1+Mt)*Ct+(-1.5-2*Mt)*Rt+(-0.5+Mt)*Tt+1,Ot=(-1-St)*Ct+(1.5+St)*Rt+0.5*Tt,It=St*Ct-St*Rt;for(let Ut=0;Ut!==gt;++Ut)pt[Ut]=bt*mt[vt+Ut]+Et*mt[xt+Ut]+Ot*mt[_t+Ut]+It*mt[yt+Ut];return pt}}class Oo extends X{constructor(ht,ut,dt,ft){super(ht,ut,dt,ft)}interpolate_(ht,ut,dt,ft){let pt=this.resultBuffer,mt=this.sampleValues,gt=this.valueSize,_t=ht*gt,xt=_t-gt,vt=(dt-ut)/(ft-ut),yt=1-vt;for(let Mt=0;Mt!==gt;++Mt)pt[Mt]=mt[xt+Mt]*yt+mt[_t+Mt]*vt;return pt}}class Bo extends X{constructor(ht,ut,dt,ft){super(ht,ut,dt,ft)}interpolate_(ht){return this.copySampleValue_(ht-1)}}class Li{constructor(ht,ut,dt,ft){if(ht===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(ut===void 0||ut.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+ht);this.name=ht,this.times=Jr(ut,this.TimeBufferType),this.values=Jr(dt,this.ValueBufferType),this.setInterpolation(ft||this.DefaultInterpolation)}static toJSON(ht){let ut=ht.constructor,dt;if(ut.toJSON!==this.toJSON)dt=ut.toJSON(ht);else{dt={name:ht.name,times:Jr(ht.times,Array),values:Jr(ht.values,Array)};let ft=ht.getInterpolation();if(ft!==ht.DefaultInterpolation)dt.interpolation=ft}return dt.type=ht.ValueTypeName,dt}InterpolantFactoryMethodDiscrete(ht){return new Bo(this.times,this.values,this.getValueSize(),ht)}InterpolantFactoryMethodLinear(ht){return new Oo(this.times,this.values,this.getValueSize(),ht)}InterpolantFactoryMethodSmooth(ht){return new Fo(this.times,this.values,this.getValueSize(),ht)}setInterpolation(ht){let ut;switch(ht){case 2300:ut=this.InterpolantFactoryMethodDiscrete;break;case 2301:ut=this.InterpolantFactoryMethodLinear;break;case 2302:ut=this.InterpolantFactoryMethodSmooth;break}if(ut===void 0){let dt="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(ht!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(dt);return console.warn("THREE.KeyframeTrack:",dt),this}return this.createInterpolant=ut,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(ht){if(ht!==0){let ut=this.times;for(let dt=0,ft=ut.length;dt!==ft;++dt)ut[dt]+=ht}return this}scale(ht){if(ht!==1){let ut=this.times;for(let dt=0,ft=ut.length;dt!==ft;++dt)ut[dt]*=ht}return this}trim(ht,ut){let dt=this.times,ft=dt.length,pt=0,mt=ft-1;while(pt!==ft&&dt[pt]<ht)++pt;while(mt!==-1&&dt[mt]>ut)--mt;if(++mt,pt!==0||mt!==ft){if(pt>=mt)mt=Math.max(mt,1),pt=mt-1;let gt=this.getValueSize();this.times=dt.slice(pt,mt),this.values=this.values.slice(pt*gt,mt*gt)}return this}validate(){let ht=!0,ut=this.getValueSize();if(ut-Math.floor(ut)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),ht=!1;let dt=this.times,ft=this.values,pt=dt.length;if(pt===0)console.error("THREE.KeyframeTrack: Track is empty.",this),ht=!1;let mt=null;for(let gt=0;gt!==pt;gt++){let _t=dt[gt];if(typeof _t==="number"&&isNaN(_t)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,gt,_t),ht=!1;break}if(mt!==null&&mt>_t){console.error("THREE.KeyframeTrack: Out of order keys.",this,gt,_t,mt),ht=!1;break}mt=_t}if(ft!==void 0){if(Su(ft))for(let gt=0,_t=ft.length;gt!==_t;++gt){let xt=ft[gt];if(isNaN(xt)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,gt,xt),ht=!1;break}}}return ht}optimize(){let ht=this.times.slice(),ut=this.values.slice(),dt=this.getValueSize(),ft=this.getInterpolation()===2302,pt=ht.length-1,mt=1;for(let gt=1;gt<pt;++gt){let _t=!1,xt=ht[gt],vt=ht[gt+1];if(xt!==vt&&(gt!==1||xt!==ht[0]))if(!ft){let yt=gt*dt,Mt=yt-dt,St=yt+dt;for(let Tt=0;Tt!==dt;++Tt){let Rt=ut[yt+Tt];if(Rt!==ut[Mt+Tt]||Rt!==ut[St+Tt]){_t=!0;break}}}else _t=!0;if(_t){if(gt!==mt){ht[mt]=ht[gt];let yt=gt*dt,Mt=mt*dt;for(let St=0;St!==dt;++St)ut[Mt+St]=ut[yt+St]}++mt}}if(pt>0){ht[mt]=ht[pt];for(let gt=pt*dt,_t=mt*dt,xt=0;xt!==dt;++xt)ut[_t+xt]=ut[gt+xt];++mt}if(mt!==ht.length)this.times=ht.slice(0,mt),this.values=ut.slice(0,mt*dt);else this.times=ht,this.values=ut;return this}clone(){let ht=this.times.slice(),ut=this.values.slice(),ft=new this.constructor(this.name,ht,ut);return ft.createInterpolant=this.createInterpolant,ft}}Li.prototype.ValueTypeName="";Li.prototype.TimeBufferType=Float32Array;Li.prototype.ValueBufferType=Float32Array;Li.prototype.DefaultInterpolation=2301;class ps extends Li{constructor(ht,ut,dt){super(ht,ut,dt)}}ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=2300;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;class pa extends Li{constructor(ht,ut,dt,ft){super(ht,ut,dt,ft)}}pa.prototype.ValueTypeName="color";class N extends Li{constructor(ht,ut,dt,ft){super(ht,ut,dt,ft)}}N.prototype.ValueTypeName="number";class zo extends X{constructor(ht,ut,dt,ft){super(ht,ut,dt,ft)}interpolate_(ht,ut,dt,ft){let pt=this.resultBuffer,mt=this.sampleValues,gt=this.valueSize,_t=(dt-ut)/(ft-ut),xt=ht*gt;for(let vt=xt+gt;xt!==vt;xt+=4)L.slerpFlat(pt,0,mt,xt-gt,mt,xt,_t);return pt}}class U extends Li{constructor(ht,ut,dt,ft){super(ht,ut,dt,ft)}InterpolantFactoryMethodLinear(ht){return new zo(this.times,this.values,this.getValueSize(),ht)}}U.prototype.ValueTypeName="quaternion";U.prototype.InterpolantFactoryMethodSmooth=void 0;class ms extends Li{constructor(ht,ut,dt){super(ht,ut,dt)}}ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=2300;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;class O extends Li{constructor(ht,ut,dt,ft){super(ht,ut,dt,ft)}}O.prototype.ValueTypeName="vector";class et{constructor(ht="",ut=-1,dt=[],ft=2500){if(this.name=ht,this.tracks=dt,this.duration=ut,this.blendMode=ft,this.uuid=Hi(),this.userData={},this.duration<0)this.resetDuration()}static parse(ht){let ut=[],dt=ht.tracks,ft=1/(ht.fps||1);for(let mt=0,gt=dt.length;mt!==gt;++mt)ut.push(Tu(dt[mt]).scale(ft));let pt=new this(ht.name,ht.duration,ut,ht.blendMode);return pt.uuid=ht.uuid,pt.userData=JSON.parse(ht.userData||"{}"),pt}static toJSON(ht){let ut=[],dt=ht.tracks,ft={name:ht.name,duration:ht.duration,tracks:ut,uuid:ht.uuid,blendMode:ht.blendMode,userData:JSON.stringify(ht.userData)};for(let pt=0,mt=dt.length;pt!==mt;++pt)ut.push(Li.toJSON(dt[pt]));return ft}static CreateFromMorphTargetSequence(ht,ut,dt,ft){let pt=ut.length,mt=[];for(let gt=0;gt<pt;gt++){let _t=[],xt=[];_t.push((gt+pt-1)%pt,gt,(gt+1)%pt),xt.push(0,1,0);let vt=bu(_t);if(_t=Ol(_t,1,vt),xt=Ol(xt,1,vt),!ft&&_t[0]===0)_t.push(pt),xt.push(xt[0]);mt.push(new N(".morphTargetInfluences["+ut[gt].name+"]",_t,xt).scale(1/dt))}return new this(ht,-1,mt)}static findByName(ht,ut){let dt=ht;if(!Array.isArray(ht)){let ft=ht;dt=ft.geometry&&ft.geometry.animations||ft.animations}for(let ft=0;ft<dt.length;ft++)if(dt[ft].name===ut)return dt[ft];return null}static CreateClipsFromMorphTargetSequences(ht,ut,dt){let ft={},pt=/^([\w-]*?)([\d]+)$/;for(let gt=0,_t=ht.length;gt<_t;gt++){let xt=ht[gt],vt=xt.name.match(pt);if(vt&&vt.length>1){let yt=vt[1],Mt=ft[yt];if(!Mt)ft[yt]=Mt=[];Mt.push(xt)}}let mt=[];for(let gt in ft)mt.push(this.CreateFromMorphTargetSequence(gt,ft[gt],ut,dt));return mt}static parseAnimation(ht,ut){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!ht)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let dt=function(yt,Mt,St,Tt,Rt){if(St.length!==0){let Ct=[],bt=[];if(zc(St,Ct,bt,Tt),Ct.length!==0)Rt.push(new yt(Mt,Ct,bt))}},ft=[],pt=ht.name||"default",mt=ht.fps||30,gt=ht.blendMode,_t=ht.length||-1,xt=ht.hierarchy||[];for(let yt=0;yt<xt.length;yt++){let Mt=xt[yt].keys;if(!Mt||Mt.length===0)continue;if(Mt[0].morphTargets){let St={},Tt;for(Tt=0;Tt<Mt.length;Tt++)if(Mt[Tt].morphTargets)for(let Rt=0;Rt<Mt[Tt].morphTargets.length;Rt++)St[Mt[Tt].morphTargets[Rt]]=-1;for(let Rt in St){let Ct=[],bt=[];for(let Et=0;Et!==Mt[Tt].morphTargets.length;++Et){let Ot=Mt[Tt];Ct.push(Ot.time),bt.push(Ot.morphTarget===Rt?1:0)}ft.push(new N(".morphTargetInfluence["+Rt+"]",Ct,bt))}_t=St.length*mt}else{let St=".bones["+ut[yt].name+"]";dt(O,St+".position",Mt,"pos",ft),dt(U,St+".quaternion",Mt,"rot",ft),dt(O,St+".scale",Mt,"scl",ft)}}if(ft.length===0)return null;return new this(pt,_t,ft,gt)}resetDuration(){let ht=this.tracks,ut=0;for(let dt=0,ft=ht.length;dt!==ft;++dt){let pt=this.tracks[dt];ut=Math.max(ut,pt.times[pt.times.length-1])}return this.duration=ut,this}trim(){for(let ht=0;ht<this.tracks.length;ht++)this.tracks[ht].trim(0,this.duration);return this}validate(){let ht=!0;for(let ut=0;ut<this.tracks.length;ut++)ht=ht&&this.tracks[ut].validate();return ht}optimize(){for(let ht=0;ht<this.tracks.length;ht++)this.tracks[ht].optimize();return this}clone(){let ht=[];for(let dt=0;dt<this.tracks.length;dt++)ht.push(this.tracks[dt].clone());let ut=new this.constructor(this.name,this.duration,ht,this.blendMode);return ut.userData=JSON.parse(JSON.stringify(this.userData)),ut}toJSON(){return this.constructor.toJSON(this)}}function Eu(ht){switch(ht.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return N;case"vector":case"vector2":case"vector3":case"vector4":return O;case"color":return pa;case"quaternion":return U;case"bool":case"boolean":return ps;case"string":return ms}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+ht)}function Tu(ht){if(ht.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let ut=Eu(ht.type);if(ht.times===void 0){let dt=[],ft=[];zc(ht.keys,dt,ft,"value"),ht.times=dt,ht.values=ft}if(ut.parse!==void 0)return ut.parse(ht);else return new ut(ht.name,ht.times,ht.values,ht.interpolation)}var Xi={enabled:!1,files:{},add:function(ht,ut){if(this.enabled===!1)return;this.files[ht]=ut},get:function(ht){if(this.enabled===!1)return;return this.files[ht]},remove:function(ht){delete this.files[ht]},clear:function(){this.files={}}};class ko{constructor(ht,ut,dt){let ft=this,pt=!1,mt=0,gt=0,_t=void 0,xt=[];this.onStart=void 0,this.onLoad=ht,this.onProgress=ut,this.onError=dt,this.abortController=new AbortController,this.itemStart=function(vt){if(gt++,pt===!1){if(ft.onStart!==void 0)ft.onStart(vt,mt,gt)}pt=!0},this.itemEnd=function(vt){if(mt++,ft.onProgress!==void 0)ft.onProgress(vt,mt,gt);if(mt===gt){if(pt=!1,ft.onLoad!==void 0)ft.onLoad()}},this.itemError=function(vt){if(ft.onError!==void 0)ft.onError(vt)},this.resolveURL=function(vt){if(_t)return _t(vt);return vt},this.setURLModifier=function(vt){return _t=vt,this},this.addHandler=function(vt,yt){return xt.push(vt,yt),this},this.removeHandler=function(vt){let yt=xt.indexOf(vt);if(yt!==-1)xt.splice(yt,2);return this},this.getHandler=function(vt){for(let yt=0,Mt=xt.length;yt<Mt;yt+=2){let St=xt[yt],Tt=xt[yt+1];if(St.global)St.lastIndex=0;if(St.test(vt))return Tt}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}var kc=new ko;class B{constructor(ht){this.manager=ht!==void 0?ht:kc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(ht,ut){let dt=this;return new Promise(function(ft,pt){dt.load(ht,ft,ut,pt)})}parse(){}setCrossOrigin(ht){return this.crossOrigin=ht,this}setWithCredentials(ht){return this.withCredentials=ht,this}setPath(ht){return this.path=ht,this}setResourcePath(ht){return this.resourcePath=ht,this}setRequestHeader(ht){return this.requestHeader=ht,this}abort(){return this}}B.DEFAULT_MATERIAL_NAME="__DEFAULT";var ts={};class Hc extends Error{constructor(ht,ut){super(ht);this.response=ut}}class P extends B{constructor(ht){super(ht);this.mimeType="",this.responseType="",this._abortController=new AbortController}load(ht,ut,dt,ft){if(ht===void 0)ht="";if(this.path!==void 0)ht=this.path+ht;ht=this.manager.resolveURL(ht);let pt=Xi.get(`file:${ht}`);if(pt!==void 0)return this.manager.itemStart(ht),setTimeout(()=>{if(ut)ut(pt);this.manager.itemEnd(ht)},0),pt;if(ts[ht]!==void 0){ts[ht].push({onLoad:ut,onProgress:dt,onError:ft});return}ts[ht]=[],ts[ht].push({onLoad:ut,onProgress:dt,onError:ft});let mt=new Request(ht,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),gt=this.mimeType,_t=this.responseType;fetch(mt).then((xt)=>{if(xt.status===200||xt.status===0){if(xt.status===0)console.warn("THREE.FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||xt.body===void 0||xt.body.getReader===void 0)return xt;let vt=ts[ht],yt=xt.body.getReader(),Mt=xt.headers.get("X-File-Size")||xt.headers.get("Content-Length"),St=Mt?parseInt(Mt):0,Tt=St!==0,Rt=0,Ct=new ReadableStream({start(bt){Et();function Et(){yt.read().then(({done:Ot,value:It})=>{if(Ot)bt.close();else{Rt+=It.byteLength;let Ut=new ProgressEvent("progress",{lengthComputable:Tt,loaded:Rt,total:St});for(let Ht=0,Ft=vt.length;Ht<Ft;Ht++){let kt=vt[Ht];if(kt.onProgress)kt.onProgress(Ut)}bt.enqueue(It),Et()}},(Ot)=>{bt.error(Ot)})}}});return new Response(Ct)}else throw new Hc(`fetch for "${xt.url}" responded with ${xt.status}: ${xt.statusText}`,xt)}).then((xt)=>{switch(_t){case"arraybuffer":return xt.arrayBuffer();case"blob":return xt.blob();case"document":return xt.text().then((vt)=>new DOMParser().parseFromString(vt,gt));case"json":return xt.json();default:if(gt==="")return xt.text();else{let yt=/charset="?([^;"\s]*)"?/i.exec(gt),Mt=yt&&yt[1]?yt[1].toLowerCase():void 0,St=new TextDecoder(Mt);return xt.arrayBuffer().then((Tt)=>St.decode(Tt))}}}).then((xt)=>{Xi.add(`file:${ht}`,xt);let vt=ts[ht];delete ts[ht];for(let yt=0,Mt=vt.length;yt<Mt;yt++){let St=vt[yt];if(St.onLoad)St.onLoad(xt)}}).catch((xt)=>{let vt=ts[ht];if(vt===void 0)throw this.manager.itemError(ht),xt;delete ts[ht];for(let yt=0,Mt=vt.length;yt<Mt;yt++){let St=vt[yt];if(St.onError)St.onError(xt)}this.manager.itemError(ht)}).finally(()=>{this.manager.itemEnd(ht)}),this.manager.itemStart(ht)}setResponseType(ht){return this.responseType=ht,this}setMimeType(ht){return this.mimeType=ht,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var Ws=new WeakMap;class Ho extends B{constructor(ht){super(ht)}load(ht,ut,dt,ft){if(this.path!==void 0)ht=this.path+ht;ht=this.manager.resolveURL(ht);let pt=this,mt=Xi.get(`image:${ht}`);if(mt!==void 0){if(mt.complete===!0)pt.manager.itemStart(ht),setTimeout(function(){if(ut)ut(mt);pt.manager.itemEnd(ht)},0);else{let yt=Ws.get(mt);if(yt===void 0)yt=[],Ws.set(mt,yt);yt.push({onLoad:ut,onError:ft})}return mt}let gt=qs("img");function _t(){if(vt(),ut)ut(this);let yt=Ws.get(this)||[];for(let Mt=0;Mt<yt.length;Mt++){let St=yt[Mt];if(St.onLoad)St.onLoad(this)}Ws.delete(this),pt.manager.itemEnd(ht)}function xt(yt){if(vt(),ft)ft(yt);Xi.remove(`image:${ht}`);let Mt=Ws.get(this)||[];for(let St=0;St<Mt.length;St++){let Tt=Mt[St];if(Tt.onError)Tt.onError(yt)}Ws.delete(this),pt.manager.itemError(ht),pt.manager.itemEnd(ht)}function vt(){gt.removeEventListener("load",_t,!1),gt.removeEventListener("error",xt,!1)}if(gt.addEventListener("load",_t,!1),gt.addEventListener("error",xt,!1),ht.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)gt.crossOrigin=this.crossOrigin}return Xi.add(`image:${ht}`,gt),pt.manager.itemStart(ht),gt.src=ht,gt}}class tt extends B{constructor(ht){super(ht)}load(ht,ut,dt,ft){let pt=this,mt=new le,gt=new P(this.manager);return gt.setResponseType("arraybuffer"),gt.setRequestHeader(this.requestHeader),gt.setPath(this.path),gt.setWithCredentials(pt.withCredentials),gt.load(ht,function(_t){let xt;try{xt=pt.parse(_t)}catch(vt){if(ft!==void 0)ft(vt);else{console.error(vt);return}}if(xt.image!==void 0)mt.image=xt.image;else if(xt.data!==void 0)mt.image.width=xt.width,mt.image.height=xt.height,mt.image.data=xt.data;if(mt.wrapS=xt.wrapS!==void 0?xt.wrapS:1001,mt.wrapT=xt.wrapT!==void 0?xt.wrapT:1001,mt.magFilter=xt.magFilter!==void 0?xt.magFilter:1006,mt.minFilter=xt.minFilter!==void 0?xt.minFilter:1006,mt.anisotropy=xt.anisotropy!==void 0?xt.anisotropy:1,xt.colorSpace!==void 0)mt.colorSpace=xt.colorSpace;if(xt.flipY!==void 0)mt.flipY=xt.flipY;if(xt.format!==void 0)mt.format=xt.format;if(xt.type!==void 0)mt.type=xt.type;if(xt.mipmaps!==void 0)mt.mipmaps=xt.mipmaps,mt.minFilter=1008;if(xt.mipmapCount===1)mt.minFilter=1006;if(xt.generateMipmaps!==void 0)mt.generateMipmaps=xt.generateMipmaps;if(mt.needsUpdate=!0,ut)ut(mt,xt)},dt,ft),mt}}class pe extends B{constructor(ht){super(ht)}load(ht,ut,dt,ft){let pt=new u,mt=new Ho(this.manager);return mt.setCrossOrigin(this.crossOrigin),mt.setPath(this.path),mt.load(ht,function(gt){if(pt.image=gt,pt.needsUpdate=!0,ut!==void 0)ut(pt)},dt,ft),pt}}class Qs extends c{constructor(ht,ut=1){super();this.isLight=!0,this.type="Light",this.color=new n(ht),this.intensity=ut}dispose(){}copy(ht,ut){return super.copy(ht,ut),this.color.copy(ht.color),this.intensity=ht.intensity,this}toJSON(ht){let ut=super.toJSON(ht);if(ut.object.color=this.color.getHex(),ut.object.intensity=this.intensity,this.groundColor!==void 0)ut.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)ut.object.distance=this.distance;if(this.angle!==void 0)ut.object.angle=this.angle;if(this.decay!==void 0)ut.object.decay=this.decay;if(this.penumbra!==void 0)ut.object.penumbra=this.penumbra;if(this.shadow!==void 0)ut.object.shadow=this.shadow.toJSON();if(this.target!==void 0)ut.object.target=this.target.uuid;return ut}}var qa=new i,Bl=new e,zl=new e;class ma{constructor(ht){this.camera=ht,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new s(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new i,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mr,this._frameExtents=new s(1,1),this._viewportCount=1,this._viewports=[new Qn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(ht){let ut=this.camera,dt=this.matrix;if(Bl.setFromMatrixPosition(ht.matrixWorld),ut.position.copy(Bl),zl.setFromMatrixPosition(ht.target.matrixWorld),ut.lookAt(zl),ut.updateMatrixWorld(),qa.multiplyMatrices(ut.projectionMatrix,ut.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qa,ut.coordinateSystem,ut.reversedDepth),ut.reversedDepth)dt.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,1,0,0,0,0,1);else dt.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1);dt.multiply(qa)}getViewport(ht){return this._viewports[ht]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(ht){return this.camera=ht.camera.clone(),this.intensity=ht.intensity,this.bias=ht.bias,this.radius=ht.radius,this.autoUpdate=ht.autoUpdate,this.needsUpdate=ht.needsUpdate,this.normalBias=ht.normalBias,this.blurSamples=ht.blurSamples,this.mapSize.copy(ht.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let ht={};if(this.intensity!==1)ht.intensity=this.intensity;if(this.bias!==0)ht.bias=this.bias;if(this.normalBias!==0)ht.normalBias=this.normalBias;if(this.radius!==1)ht.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)ht.mapSize=this.mapSize.toArray();return ht.camera=this.camera.toJSON(!1).object,delete ht.camera.matrix,ht}}class Gc extends ma{constructor(){super(new g(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(ht){let ut=this.camera,dt=Ss*2*ht.angle*this.focus,ft=this.mapSize.width/this.mapSize.height*this.aspect,pt=ht.distance||ut.far;if(dt!==ut.fov||ft!==ut.aspect||pt!==ut.far)ut.fov=dt,ut.aspect=ft,ut.far=pt,ut.updateProjectionMatrix();super.updateMatrices(ht)}copy(ht){return super.copy(ht),this.focus=ht.focus,this}}class nt extends Qs{constructor(ht,ut,dt=0,ft=Math.PI/3,pt=0,mt=2){super(ht,ut);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(c.DEFAULT_UP),this.updateMatrix(),this.target=new c,this.distance=dt,this.angle=ft,this.penumbra=pt,this.decay=mt,this.map=null,this.shadow=new Gc}get power(){return this.intensity*Math.PI}set power(ht){this.intensity=ht/Math.PI}dispose(){this.shadow.dispose()}copy(ht,ut){return super.copy(ht,ut),this.distance=ht.distance,this.angle=ht.angle,this.penumbra=ht.penumbra,this.decay=ht.decay,this.target=ht.target.clone(),this.shadow=ht.shadow.clone(),this}}var kl=new i,hr=new e,Ya=new e;class Vc extends ma{constructor(){super(new g(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new s(4,2),this._viewportCount=6,this._viewports=[new Qn(2,1,1,1),new Qn(0,1,1,1),new Qn(3,1,1,1),new Qn(1,1,1,1),new Qn(3,0,1,1),new Qn(1,0,1,1)],this._cubeDirections=[new e(1,0,0),new e(-1,0,0),new e(0,0,1),new e(0,0,-1),new e(0,1,0),new e(0,-1,0)],this._cubeUps=[new e(0,1,0),new e(0,1,0),new e(0,1,0),new e(0,1,0),new e(0,0,1),new e(0,0,-1)]}updateMatrices(ht,ut=0){let dt=this.camera,ft=this.matrix,pt=ht.distance||dt.far;if(pt!==dt.far)dt.far=pt,dt.updateProjectionMatrix();hr.setFromMatrixPosition(ht.matrixWorld),dt.position.copy(hr),Ya.copy(dt.position),Ya.add(this._cubeDirections[ut]),dt.up.copy(this._cubeUps[ut]),dt.lookAt(Ya),dt.updateMatrixWorld(),ft.makeTranslation(-hr.x,-hr.y,-hr.z),kl.multiplyMatrices(dt.projectionMatrix,dt.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kl,dt.coordinateSystem,dt.reversedDepth)}}class Y extends Qs{constructor(ht,ut,dt=0,ft=2){super(ht,ut);this.isPointLight=!0,this.type="PointLight",this.distance=dt,this.decay=ft,this.shadow=new Vc}get power(){return this.intensity*4*Math.PI}set power(ht){this.intensity=ht/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(ht,ut){return super.copy(ht,ut),this.distance=ht.distance,this.decay=ht.decay,this.shadow=ht.shadow.clone(),this}}class Ce extends ha{constructor(ht=-1,ut=1,dt=1,ft=-1,pt=0.1,mt=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=ht,this.right=ut,this.top=dt,this.bottom=ft,this.near=pt,this.far=mt,this.updateProjectionMatrix()}copy(ht,ut){return super.copy(ht,ut),this.left=ht.left,this.right=ht.right,this.top=ht.top,this.bottom=ht.bottom,this.near=ht.near,this.far=ht.far,this.zoom=ht.zoom,this.view=ht.view===null?null:Object.assign({},ht.view),this}setViewOffset(ht,ut,dt,ft,pt,mt){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=ht,this.view.fullHeight=ut,this.view.offsetX=dt,this.view.offsetY=ft,this.view.width=pt,this.view.height=mt,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let ht=(this.right-this.left)/(2*this.zoom),ut=(this.top-this.bottom)/(2*this.zoom),dt=(this.right+this.left)/2,ft=(this.top+this.bottom)/2,pt=dt-ht,mt=dt+ht,gt=ft+ut,_t=ft-ut;if(this.view!==null&&this.view.enabled){let xt=(this.right-this.left)/this.view.fullWidth/this.zoom,vt=(this.top-this.bottom)/this.view.fullHeight/this.zoom;pt+=xt*this.view.offsetX,mt=pt+xt*this.view.width,gt-=vt*this.view.offsetY,_t=gt-vt*this.view.height}this.projectionMatrix.makeOrthographic(pt,mt,gt,_t,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(ht){let ut=super.toJSON(ht);if(ut.object.zoom=this.zoom,ut.object.left=this.left,ut.object.right=this.right,ut.object.top=this.top,ut.object.bottom=this.bottom,ut.object.near=this.near,ut.object.far=this.far,this.view!==null)ut.object.view=Object.assign({},this.view);return ut}}class Wc extends ma{constructor(){super(new Ce(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class J extends Qs{constructor(ht,ut){super(ht,ut);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(c.DEFAULT_UP),this.updateMatrix(),this.target=new c,this.shadow=new Wc}dispose(){this.shadow.dispose()}copy(ht){return super.copy(ht),this.target=ht.target.clone(),this.shadow=ht.shadow.clone(),this}}class it extends Qs{constructor(ht,ut){super(ht,ut);this.isAmbientLight=!0,this.type="AmbientLight"}}class Z{static extractUrlBase(ht){let ut=ht.lastIndexOf("/");if(ut===-1)return"./";return ht.slice(0,ut+1)}static resolveURL(ht,ut){if(typeof ht!=="string"||ht==="")return"";if(/^https?:\/\//i.test(ut)&&/^\//.test(ht))ut=ut.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(ht))return ht;if(/^data:.*,.*$/i.test(ht))return ht;if(/^blob:.*$/i.test(ht))return ht;return ut+ht}}var Za=new WeakMap;class st extends B{constructor(ht){super(ht);if(this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")console.warn("THREE.ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(ht){return this.options=ht,this}load(ht,ut,dt,ft){if(ht===void 0)ht="";if(this.path!==void 0)ht=this.path+ht;ht=this.manager.resolveURL(ht);let pt=this,mt=Xi.get(`image-bitmap:${ht}`);if(mt!==void 0){if(pt.manager.itemStart(ht),mt.then){mt.then((xt)=>{if(Za.has(mt)===!0){if(ft)ft(Za.get(mt));pt.manager.itemError(ht),pt.manager.itemEnd(ht)}else{if(ut)ut(xt);return pt.manager.itemEnd(ht),xt}});return}return setTimeout(function(){if(ut)ut(mt);pt.manager.itemEnd(ht)},0),mt}let gt={};gt.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",gt.headers=this.requestHeader,gt.signal=typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let _t=fetch(ht,gt).then(function(xt){return xt.blob()}).then(function(xt){return createImageBitmap(xt,Object.assign(pt.options,{colorSpaceConversion:"none"}))}).then(function(xt){if(Xi.add(`image-bitmap:${ht}`,xt),ut)ut(xt);return pt.manager.itemEnd(ht),xt}).catch(function(xt){if(ft)ft(xt);Za.set(_t,xt),Xi.remove(`image-bitmap:${ht}`),pt.manager.itemError(ht),pt.manager.itemEnd(ht)});Xi.add(`image-bitmap:${ht}`,_t),pt.manager.itemStart(ht)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Go extends g{constructor(ht=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=ht}}var Vo="\\[\\]\\.:\\/",Au=new RegExp("["+Vo+"]","g"),Wo="[^"+Vo+"]",wu="[^"+Vo.replace("\\.","")+"]",Ru=/((?:WC+[\/:])*)/.source.replace("WC",Wo),Cu=/(WCOD+)?/.source.replace("WCOD",wu),Iu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wo),Pu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wo),Lu=new RegExp("^"+Ru+Cu+Iu+Pu+"$"),Du=["material","materials","bones","map"];class Xc{constructor(ht,ut,dt){let ft=dt||l.parseTrackName(ut);this._targetGroup=ht,this._bindings=ht.subscribe_(ut,ft)}getValue(ht,ut){this.bind();let dt=this._targetGroup.nCachedObjects_,ft=this._bindings[dt];if(ft!==void 0)ft.getValue(ht,ut)}setValue(ht,ut){let dt=this._bindings;for(let ft=this._targetGroup.nCachedObjects_,pt=dt.length;ft!==pt;++ft)dt[ft].setValue(ht,ut)}bind(){let ht=this._bindings;for(let ut=this._targetGroup.nCachedObjects_,dt=ht.length;ut!==dt;++ut)ht[ut].bind()}unbind(){let ht=this._bindings;for(let ut=this._targetGroup.nCachedObjects_,dt=ht.length;ut!==dt;++ut)ht[ut].unbind()}}class l{constructor(ht,ut,dt){this.path=ut,this.parsedPath=dt||l.parseTrackName(ut),this.node=l.findNode(ht,this.parsedPath.nodeName),this.rootNode=ht,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(ht,ut,dt){if(!(ht&&ht.isAnimationObjectGroup))return new l(ht,ut,dt);else return new l.Composite(ht,ut,dt)}static sanitizeNodeName(ht){return ht.replace(/\s/g,"_").replace(Au,"")}static parseTrackName(ht){let ut=Lu.exec(ht);if(ut===null)throw Error("PropertyBinding: Cannot parse trackName: "+ht);let dt={nodeName:ut[2],objectName:ut[3],objectIndex:ut[4],propertyName:ut[5],propertyIndex:ut[6]},ft=dt.nodeName&&dt.nodeName.lastIndexOf(".");if(ft!==void 0&&ft!==-1){let pt=dt.nodeName.substring(ft+1);if(Du.indexOf(pt)!==-1)dt.nodeName=dt.nodeName.substring(0,ft),dt.objectName=pt}if(dt.propertyName===null||dt.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+ht);return dt}static findNode(ht,ut){if(ut===void 0||ut===""||ut==="."||ut===-1||ut===ht.name||ut===ht.uuid)return ht;if(ht.skeleton){let dt=ht.skeleton.getBoneByName(ut);if(dt!==void 0)return dt}if(ht.children){let dt=function(pt){for(let mt=0;mt<pt.length;mt++){let gt=pt[mt];if(gt.name===ut||gt.uuid===ut)return gt;let _t=dt(gt.children);if(_t)return _t}return null},ft=dt(ht.children);if(ft)return ft}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(ht,ut){ht[ut]=this.targetObject[this.propertyName]}_getValue_array(ht,ut){let dt=this.resolvedProperty;for(let ft=0,pt=dt.length;ft!==pt;++ft)ht[ut++]=dt[ft]}_getValue_arrayElement(ht,ut){ht[ut]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(ht,ut){this.resolvedProperty.toArray(ht,ut)}_setValue_direct(ht,ut){this.targetObject[this.propertyName]=ht[ut]}_setValue_direct_setNeedsUpdate(ht,ut){this.targetObject[this.propertyName]=ht[ut],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(ht,ut){this.targetObject[this.propertyName]=ht[ut],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(ht,ut){let dt=this.resolvedProperty;for(let ft=0,pt=dt.length;ft!==pt;++ft)dt[ft]=ht[ut++]}_setValue_array_setNeedsUpdate(ht,ut){let dt=this.resolvedProperty;for(let ft=0,pt=dt.length;ft!==pt;++ft)dt[ft]=ht[ut++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(ht,ut){let dt=this.resolvedProperty;for(let ft=0,pt=dt.length;ft!==pt;++ft)dt[ft]=ht[ut++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(ht,ut){this.resolvedProperty[this.propertyIndex]=ht[ut]}_setValue_arrayElement_setNeedsUpdate(ht,ut){this.resolvedProperty[this.propertyIndex]=ht[ut],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(ht,ut){this.resolvedProperty[this.propertyIndex]=ht[ut],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(ht,ut){this.resolvedProperty.fromArray(ht,ut)}_setValue_fromArray_setNeedsUpdate(ht,ut){this.resolvedProperty.fromArray(ht,ut),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(ht,ut){this.resolvedProperty.fromArray(ht,ut),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(ht,ut){this.bind(),this.getValue(ht,ut)}_setValue_unbound(ht,ut){this.bind(),this.setValue(ht,ut)}bind(){let ht=this.node,ut=this.parsedPath,{objectName:dt,propertyName:ft,propertyIndex:pt}=ut;if(!ht)ht=l.findNode(this.rootNode,ut.nodeName),this.node=ht;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!ht){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(dt){let xt=ut.objectIndex;switch(dt){case"materials":if(!ht.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!ht.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}ht=ht.material.materials;break;case"bones":if(!ht.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}ht=ht.skeleton.bones;for(let vt=0;vt<ht.length;vt++)if(ht[vt].name===xt){xt=vt;break}break;case"map":if("map"in ht){ht=ht.map;break}if(!ht.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!ht.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}ht=ht.material.map;break;default:if(ht[dt]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}ht=ht[dt]}if(xt!==void 0){if(ht[xt]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,ht);return}ht=ht[xt]}}let mt=ht[ft];if(mt===void 0){let xt=ut.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+xt+"."+ft+" but it wasn't found.",ht);return}let gt=this.Versioning.None;if(this.targetObject=ht,ht.isMaterial===!0)gt=this.Versioning.NeedsUpdate;else if(ht.isObject3D===!0)gt=this.Versioning.MatrixWorldNeedsUpdate;let _t=this.BindingType.Direct;if(pt!==void 0){if(ft==="morphTargetInfluences"){if(!ht.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!ht.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(ht.morphTargetDictionary[pt]!==void 0)pt=ht.morphTargetDictionary[pt]}_t=this.BindingType.ArrayElement,this.resolvedProperty=mt,this.propertyIndex=pt}else if(mt.fromArray!==void 0&&mt.toArray!==void 0)_t=this.BindingType.HasFromToArray,this.resolvedProperty=mt;else if(Array.isArray(mt))_t=this.BindingType.EntireArray,this.resolvedProperty=mt;else this.propertyName=ft;this.getValue=this.GetterByBindingType[_t],this.setValue=this.SetterByBindingTypeAndVersioning[_t][gt]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}l.Composite=Xc;l.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};l.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};l.prototype.GetterByBindingType=[l.prototype._getValue_direct,l.prototype._getValue_array,l.prototype._getValue_arrayElement,l.prototype._getValue_toArray];l.prototype.SetterByBindingTypeAndVersioning=[[l.prototype._setValue_direct,l.prototype._setValue_direct_setNeedsUpdate,l.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[l.prototype._setValue_array,l.prototype._setValue_array_setNeedsUpdate,l.prototype._setValue_array_setMatrixWorldNeedsUpdate],[l.prototype._setValue_arrayElement,l.prototype._setValue_arrayElement_setNeedsUpdate,l.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[l.prototype._setValue_fromArray,l.prototype._setValue_fromArray_setNeedsUpdate,l.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hg=new Float32Array(1);var Hl=new i;class rt{constructor(ht,ut,dt=0,ft=1/0){this.ray=new Es(ht,ut),this.near=dt,this.far=ft,this.camera=null,this.layers=new vr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(ht,ut){this.ray.set(ht,ut)}setFromCamera(ht,ut){if(ut.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(ut.matrixWorld),this.ray.direction.set(ht.x,ht.y,0.5).unproject(ut).sub(this.ray.origin).normalize(),this.camera=ut;else if(ut.isOrthographicCamera)this.ray.origin.set(ht.x,ht.y,(ut.near+ut.far)/(ut.near-ut.far)).unproject(ut),this.ray.direction.set(0,0,-1).transformDirection(ut.matrixWorld),this.camera=ut;else console.error("THREE.Raycaster: Unsupported camera type: "+ut.type)}setFromXRController(ht){return Hl.identity().extractRotation(ht.matrixWorld),this.ray.origin.setFromMatrixPosition(ht.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hl),this}intersectObject(ht,ut=!0,dt=[]){return $a(ht,this,dt,ut),dt.sort(Gl),dt}intersectObjects(ht,ut=!0,dt=[]){for(let ft=0,pt=ht.length;ft<pt;ft++)$a(ht[ft],this,dt,ut);return dt.sort(Gl),dt}}function Gl(ht,ut){return ht.distance-ut.distance}function $a(ht,ut,dt,ft){let pt=!0;if(ht.layers.test(ut.layers)){if(ht.raycast(ut,dt)===!1)pt=!1}if(pt===!0&&ft===!0){let mt=ht.children;for(let gt=0,_t=mt.length;gt<_t;gt++)$a(mt[gt],ut,dt,!0)}}function Xo(ht,ut,dt,ft){let pt=Uu(ft);switch(dt){case 1021:return ht*ut;case 1028:return ht*ut/pt.components*pt.byteLength;case 1029:return ht*ut/pt.components*pt.byteLength;case 1030:return ht*ut*2/pt.components*pt.byteLength;case 1031:return ht*ut*2/pt.components*pt.byteLength;case 1022:return ht*ut*3/pt.components*pt.byteLength;case 1023:return ht*ut*4/pt.components*pt.byteLength;case 1033:return ht*ut*4/pt.components*pt.byteLength;case 33776:case 33777:return Math.floor((ht+3)/4)*Math.floor((ut+3)/4)*8;case 33778:case 33779:return Math.floor((ht+3)/4)*Math.floor((ut+3)/4)*16;case 35841:case 35843:return Math.max(ht,16)*Math.max(ut,8)/4;case 35840:case 35842:return Math.max(ht,8)*Math.max(ut,8)/2;case 36196:case 37492:return Math.floor((ht+3)/4)*Math.floor((ut+3)/4)*8;case 37496:return Math.floor((ht+3)/4)*Math.floor((ut+3)/4)*16;case 37808:return Math.floor((ht+3)/4)*Math.floor((ut+3)/4)*16;case 37809:return Math.floor((ht+4)/5)*Math.floor((ut+3)/4)*16;case 37810:return Math.floor((ht+4)/5)*Math.floor((ut+4)/5)*16;case 37811:return Math.floor((ht+5)/6)*Math.floor((ut+4)/5)*16;case 37812:return Math.floor((ht+5)/6)*Math.floor((ut+5)/6)*16;case 37813:return Math.floor((ht+7)/8)*Math.floor((ut+4)/5)*16;case 37814:return Math.floor((ht+7)/8)*Math.floor((ut+5)/6)*16;case 37815:return Math.floor((ht+7)/8)*Math.floor((ut+7)/8)*16;case 37816:return Math.floor((ht+9)/10)*Math.floor((ut+4)/5)*16;case 37817:return Math.floor((ht+9)/10)*Math.floor((ut+5)/6)*16;case 37818:return Math.floor((ht+9)/10)*Math.floor((ut+7)/8)*16;case 37819:return Math.floor((ht+9)/10)*Math.floor((ut+9)/10)*16;case 37820:return Math.floor((ht+11)/12)*Math.floor((ut+9)/10)*16;case 37821:return Math.floor((ht+11)/12)*Math.floor((ut+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(ht/4)*Math.ceil(ut/4)*16;case 36283:case 36284:return Math.ceil(ht/4)*Math.ceil(ut/4)*8;case 36285:case 36286:return Math.ceil(ht/4)*Math.ceil(ut/4)*16}throw Error(`Unable to determine texture byte length for ${dt} format.`)}function Uu(ht){switch(ht){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${ht}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="180";function mh(){let ht=null,ut=!1,dt=null,ft=null;function pt(mt,gt){dt(mt,gt),ft=ht.requestAnimationFrame(pt)}return{start:function(){if(ut===!0)return;if(dt===null)return;ft=ht.requestAnimationFrame(pt),ut=!0},stop:function(){ht.cancelAnimationFrame(ft),ut=!1},setAnimationLoop:function(mt){dt=mt},setContext:function(mt){ht=mt}}}function Nu(ht){let ut=new WeakMap;function dt(_t,xt){let{array:vt,usage:yt}=_t,Mt=vt.byteLength,St=ht.createBuffer();ht.bindBuffer(xt,St),ht.bufferData(xt,vt,yt),_t.onUploadCallback();let Tt;if(vt instanceof Float32Array)Tt=ht.FLOAT;else if(typeof Float16Array<"u"&&vt instanceof Float16Array)Tt=ht.HALF_FLOAT;else if(vt instanceof Uint16Array)if(_t.isFloat16BufferAttribute)Tt=ht.HALF_FLOAT;else Tt=ht.UNSIGNED_SHORT;else if(vt instanceof Int16Array)Tt=ht.SHORT;else if(vt instanceof Uint32Array)Tt=ht.UNSIGNED_INT;else if(vt instanceof Int32Array)Tt=ht.INT;else if(vt instanceof Int8Array)Tt=ht.BYTE;else if(vt instanceof Uint8Array)Tt=ht.UNSIGNED_BYTE;else if(vt instanceof Uint8ClampedArray)Tt=ht.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+vt);return{buffer:St,type:Tt,bytesPerElement:vt.BYTES_PER_ELEMENT,version:_t.version,size:Mt}}function ft(_t,xt,vt){let{array:yt,updateRanges:Mt}=xt;if(ht.bindBuffer(vt,_t),Mt.length===0)ht.bufferSubData(vt,0,yt);else{Mt.sort((Tt,Rt)=>Tt.start-Rt.start);let St=0;for(let Tt=1;Tt<Mt.length;Tt++){let Rt=Mt[St],Ct=Mt[Tt];if(Ct.start<=Rt.start+Rt.count+1)Rt.count=Math.max(Rt.count,Ct.start+Ct.count-Rt.start);else++St,Mt[St]=Ct}Mt.length=St+1;for(let Tt=0,Rt=Mt.length;Tt<Rt;Tt++){let Ct=Mt[Tt];ht.bufferSubData(vt,Ct.start*yt.BYTES_PER_ELEMENT,yt,Ct.start,Ct.count)}xt.clearUpdateRanges()}xt.onUploadCallback()}function pt(_t){if(_t.isInterleavedBufferAttribute)_t=_t.data;return ut.get(_t)}function mt(_t){if(_t.isInterleavedBufferAttribute)_t=_t.data;let xt=ut.get(_t);if(xt)ht.deleteBuffer(xt.buffer),ut.delete(_t)}function gt(_t,xt){if(_t.isInterleavedBufferAttribute)_t=_t.data;if(_t.isGLBufferAttribute){let yt=ut.get(_t);if(!yt||yt.version<_t.version)ut.set(_t,{buffer:_t.buffer,type:_t.type,bytesPerElement:_t.elementSize,version:_t.version});return}let vt=ut.get(_t);if(vt===void 0)ut.set(_t,dt(_t,xt));else if(vt.version<_t.version){if(vt.size!==_t.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");ft(vt.buffer,_t,xt),vt.version=_t.version}}return{get:pt,remove:mt,update:gt}}var Fu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ou=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Bu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ku=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Vu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wu=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Xu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zu=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ju=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,$u=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ku=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Qu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ju=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,td=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ed=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,id=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,rd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,ad=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,od=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ld=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ud=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dd="gl_FragColor = linearToOutputTexel( gl_FragColor );",fd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,md=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gd=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,_d=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,vd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Md=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ed=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Td=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ad=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Rd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Cd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Id=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ld=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ud=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Nd=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Fd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Od=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Xd=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$d=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kd=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Qd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,tf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ef=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,af=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,of=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,df=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ff=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_f=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,vf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,yf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Mf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Sf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bf=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ef=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tf=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Af=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cf=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,If=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Pf=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Lf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Df=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Uf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Nf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ff=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Of=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zf=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Vf=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Wf=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Xf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zf=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Jf=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$f=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Kf=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qf=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`;var jf=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tp=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ep=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,np=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ip=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,sp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ap=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,op=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,up=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,pp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,mp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Xn={alphahash_fragment:Fu,alphahash_pars_fragment:Ou,alphamap_fragment:Bu,alphamap_pars_fragment:zu,alphatest_fragment:ku,alphatest_pars_fragment:Hu,aomap_fragment:Gu,aomap_pars_fragment:Vu,batching_pars_vertex:Wu,batching_vertex:Xu,begin_vertex:qu,beginnormal_vertex:Yu,bsdfs:Zu,iridescence_fragment:Ju,bumpmap_pars_fragment:$u,clipping_planes_fragment:Ku,clipping_planes_pars_fragment:Qu,clipping_planes_pars_vertex:ju,clipping_planes_vertex:td,color_fragment:ed,color_pars_fragment:nd,color_pars_vertex:id,color_vertex:sd,common:rd,cube_uv_reflection_fragment:ad,defaultnormal_vertex:od,displacementmap_pars_vertex:ld,displacementmap_vertex:cd,emissivemap_fragment:hd,emissivemap_pars_fragment:ud,colorspace_fragment:dd,colorspace_pars_fragment:fd,envmap_fragment:pd,envmap_common_pars_fragment:md,envmap_pars_fragment:gd,envmap_pars_vertex:_d,envmap_physical_pars_fragment:Rd,envmap_vertex:xd,fog_vertex:vd,fog_pars_vertex:yd,fog_fragment:Md,fog_pars_fragment:Sd,gradientmap_pars_fragment:bd,lightmap_pars_fragment:Ed,lights_lambert_fragment:Td,lights_lambert_pars_fragment:Ad,lights_pars_begin:wd,lights_toon_fragment:Cd,lights_toon_pars_fragment:Id,lights_phong_fragment:Pd,lights_phong_pars_fragment:Ld,lights_physical_fragment:Dd,lights_physical_pars_fragment:Ud,lights_fragment_begin:Nd,lights_fragment_maps:Fd,lights_fragment_end:Od,logdepthbuf_fragment:Bd,logdepthbuf_pars_fragment:zd,logdepthbuf_pars_vertex:kd,logdepthbuf_vertex:Hd,map_fragment:Gd,map_pars_fragment:Vd,map_particle_fragment:Wd,map_particle_pars_fragment:Xd,metalnessmap_fragment:qd,metalnessmap_pars_fragment:Yd,morphinstance_vertex:Zd,morphcolor_vertex:Jd,morphnormal_vertex:$d,morphtarget_pars_vertex:Kd,morphtarget_vertex:Qd,normal_fragment_begin:jd,normal_fragment_maps:tf,normal_pars_fragment:ef,normal_pars_vertex:nf,normal_vertex:sf,normalmap_pars_fragment:rf,clearcoat_normal_fragment_begin:af,clearcoat_normal_fragment_maps:of,clearcoat_pars_fragment:lf,iridescence_pars_fragment:cf,opaque_fragment:hf,packing:uf,premultiplied_alpha_fragment:df,project_vertex:ff,dithering_fragment:pf,dithering_pars_fragment:mf,roughnessmap_fragment:gf,roughnessmap_pars_fragment:_f,shadowmap_pars_fragment:xf,shadowmap_pars_vertex:vf,shadowmap_vertex:yf,shadowmask_pars_fragment:Mf,skinbase_vertex:Sf,skinning_pars_vertex:bf,skinning_vertex:Ef,skinnormal_vertex:Tf,specularmap_fragment:Af,specularmap_pars_fragment:wf,tonemapping_fragment:Rf,tonemapping_pars_fragment:Cf,transmission_fragment:If,transmission_pars_fragment:Pf,uv_pars_fragment:Lf,uv_pars_vertex:Df,uv_vertex:Uf,worldpos_vertex:Nf,background_vert:Ff,background_frag:Of,backgroundCube_vert:Bf,backgroundCube_frag:zf,cube_vert:kf,cube_frag:Hf,depth_vert:Gf,depth_frag:Vf,distanceRGBA_vert:Wf,distanceRGBA_frag:Xf,equirect_vert:qf,equirect_frag:Yf,linedashed_vert:Zf,linedashed_frag:Jf,meshbasic_vert:$f,meshbasic_frag:Kf,meshlambert_vert:Qf,meshlambert_frag:jf,meshmatcap_vert:tp,meshmatcap_frag:ep,meshnormal_vert:np,meshnormal_frag:ip,meshphong_vert:sp,meshphong_frag:rp,meshphysical_vert:ap,meshphysical_frag:op,meshtoon_vert:lp,meshtoon_frag:cp,points_vert:hp,points_frag:up,shadow_vert:dp,shadow_frag:fp,sprite_vert:pp,sprite_frag:mp},fn={common:{diffuse:{value:new n(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wn},alphaMap:{value:null},alphaMapTransform:{value:new Wn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wn}},envmap:{envMap:{value:null},envMapRotation:{value:new Wn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wn},normalScale:{value:new s(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new n(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new n(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wn},alphaTest:{value:0},uvTransform:{value:new Wn}},sprite:{diffuse:{value:new n(16777215)},opacity:{value:1},center:{value:new s(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wn},alphaMap:{value:null},alphaMapTransform:{value:new Wn},alphaTest:{value:0}}},Zi={basic:{uniforms:bi([fn.common,fn.specularmap,fn.envmap,fn.aomap,fn.lightmap,fn.fog]),vertexShader:Xn.meshbasic_vert,fragmentShader:Xn.meshbasic_frag},lambert:{uniforms:bi([fn.common,fn.specularmap,fn.envmap,fn.aomap,fn.lightmap,fn.emissivemap,fn.bumpmap,fn.normalmap,fn.displacementmap,fn.fog,fn.lights,{emissive:{value:new n(0)}}]),vertexShader:Xn.meshlambert_vert,fragmentShader:Xn.meshlambert_frag},phong:{uniforms:bi([fn.common,fn.specularmap,fn.envmap,fn.aomap,fn.lightmap,fn.emissivemap,fn.bumpmap,fn.normalmap,fn.displacementmap,fn.fog,fn.lights,{emissive:{value:new n(0)},specular:{value:new n(1118481)},shininess:{value:30}}]),vertexShader:Xn.meshphong_vert,fragmentShader:Xn.meshphong_frag},standard:{uniforms:bi([fn.common,fn.envmap,fn.aomap,fn.lightmap,fn.emissivemap,fn.bumpmap,fn.normalmap,fn.displacementmap,fn.roughnessmap,fn.metalnessmap,fn.fog,fn.lights,{emissive:{value:new n(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xn.meshphysical_vert,fragmentShader:Xn.meshphysical_frag},toon:{uniforms:bi([fn.common,fn.aomap,fn.lightmap,fn.emissivemap,fn.bumpmap,fn.normalmap,fn.displacementmap,fn.gradientmap,fn.fog,fn.lights,{emissive:{value:new n(0)}}]),vertexShader:Xn.meshtoon_vert,fragmentShader:Xn.meshtoon_frag},matcap:{uniforms:bi([fn.common,fn.bumpmap,fn.normalmap,fn.displacementmap,fn.fog,{matcap:{value:null}}]),vertexShader:Xn.meshmatcap_vert,fragmentShader:Xn.meshmatcap_frag},points:{uniforms:bi([fn.points,fn.fog]),vertexShader:Xn.points_vert,fragmentShader:Xn.points_frag},dashed:{uniforms:bi([fn.common,fn.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xn.linedashed_vert,fragmentShader:Xn.linedashed_frag},depth:{uniforms:bi([fn.common,fn.displacementmap]),vertexShader:Xn.depth_vert,fragmentShader:Xn.depth_frag},normal:{uniforms:bi([fn.common,fn.bumpmap,fn.normalmap,fn.displacementmap,{opacity:{value:1}}]),vertexShader:Xn.meshnormal_vert,fragmentShader:Xn.meshnormal_frag},sprite:{uniforms:bi([fn.sprite,fn.fog]),vertexShader:Xn.sprite_vert,fragmentShader:Xn.sprite_frag},background:{uniforms:{uvTransform:{value:new Wn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xn.background_vert,fragmentShader:Xn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wn}},vertexShader:Xn.backgroundCube_vert,fragmentShader:Xn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xn.cube_vert,fragmentShader:Xn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xn.equirect_vert,fragmentShader:Xn.equirect_frag},distanceRGBA:{uniforms:bi([fn.common,fn.displacementmap,{referencePosition:{value:new e},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Xn.distanceRGBA_vert,fragmentShader:Xn.distanceRGBA_frag},shadow:{uniforms:bi([fn.lights,fn.fog,{color:{value:new n(0)},opacity:{value:1}}]),vertexShader:Xn.shadow_vert,fragmentShader:Xn.shadow_frag}};Zi.physical={uniforms:bi([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wn},clearcoatNormalScale:{value:new s(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wn},sheen:{value:0},sheenColor:{value:new n(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wn},transmissionSamplerSize:{value:new s},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wn},attenuationDistance:{value:0},attenuationColor:{value:new n(0)},specularColor:{value:new n(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wn},anisotropyVector:{value:new s},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wn}}]),vertexShader:Xn.meshphysical_vert,fragmentShader:Xn.meshphysical_frag};var ga={r:0,b:0,g:0},As=new Gi,gp=new i;function _p(ht,ut,dt,ft,pt,mt,gt){let _t=new n(0),xt=mt===!0?0:1,vt,yt,Mt=null,St=0,Tt=null;function Rt(It){let Ut=It.isScene===!0?It.background:null;if(Ut&&Ut.isTexture)Ut=(It.backgroundBlurriness>0?dt:ut).get(Ut);return Ut}function Ct(It){let Ut=!1,Ht=Rt(It);if(Ht===null)Et(_t,xt);else if(Ht&&Ht.isColor)Et(Ht,1),Ut=!0;let Ft=ht.xr.getEnvironmentBlendMode();if(Ft==="additive")ft.buffers.color.setClear(0,0,0,1,gt);else if(Ft==="alpha-blend")ft.buffers.color.setClear(0,0,0,0,gt);if(ht.autoClear||Ut)ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ht.clear(ht.autoClearColor,ht.autoClearDepth,ht.autoClearStencil)}function bt(It,Ut){let Ht=Rt(Ut);if(Ht&&(Ht.isCubeTexture||Ht.mapping===mr)){if(yt===void 0)yt=new t(new k(1,1,1),new Yi({name:"BackgroundCubeMaterial",uniforms:Ts(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),yt.geometry.deleteAttribute("normal"),yt.geometry.deleteAttribute("uv"),yt.onBeforeRender=function(Ft,kt,Yt){this.matrixWorld.copyPosition(Yt.matrixWorld)},Object.defineProperty(yt.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),pt.update(yt);if(As.copy(Ut.backgroundRotation),As.x*=-1,As.y*=-1,As.z*=-1,Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1)As.y*=-1,As.z*=-1;if(yt.material.uniforms.envMap.value=Ht,yt.material.uniforms.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1,yt.material.uniforms.backgroundBlurriness.value=Ut.backgroundBlurriness,yt.material.uniforms.backgroundIntensity.value=Ut.backgroundIntensity,yt.material.uniforms.backgroundRotation.value.setFromMatrix4(gp.makeRotationFromEuler(As)),yt.material.toneMapped=r.getTransfer(Ht.colorSpace)!==si,Mt!==Ht||St!==Ht.version||Tt!==ht.toneMapping)yt.material.needsUpdate=!0,Mt=Ht,St=Ht.version,Tt=ht.toneMapping;yt.layers.enableAll(),It.unshift(yt,yt.geometry,yt.material,0,0,null)}else if(Ht&&Ht.isTexture){if(vt===void 0)vt=new t(new S(2,2),new Yi({name:"BackgroundMaterial",uniforms:Ts(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:G,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),vt.geometry.deleteAttribute("normal"),Object.defineProperty(vt.material,"map",{get:function(){return this.uniforms.t2D.value}}),pt.update(vt);if(vt.material.uniforms.t2D.value=Ht,vt.material.uniforms.backgroundIntensity.value=Ut.backgroundIntensity,vt.material.toneMapped=r.getTransfer(Ht.colorSpace)!==si,Ht.matrixAutoUpdate===!0)Ht.updateMatrix();if(vt.material.uniforms.uvTransform.value.copy(Ht.matrix),Mt!==Ht||St!==Ht.version||Tt!==ht.toneMapping)vt.material.needsUpdate=!0,Mt=Ht,St=Ht.version,Tt=ht.toneMapping;vt.layers.enableAll(),It.unshift(vt,vt.geometry,vt.material,0,0,null)}}function Et(It,Ut){It.getRGB(ga,Po(ht)),ft.buffers.color.setClear(ga.r,ga.g,ga.b,Ut,gt)}function Ot(){if(yt!==void 0)yt.geometry.dispose(),yt.material.dispose(),yt=void 0;if(vt!==void 0)vt.geometry.dispose(),vt.material.dispose(),vt=void 0}return{getClearColor:function(){return _t},setClearColor:function(It,Ut=1){_t.set(It),xt=Ut,Et(_t,xt)},getClearAlpha:function(){return xt},setClearAlpha:function(It){xt=It,Et(_t,xt)},render:Ct,addToRenderList:bt,dispose:Ot}}function xp(ht,ut){let dt=ht.getParameter(ht.MAX_VERTEX_ATTRIBS),ft={},pt=St(null),mt=pt,gt=!1;function _t(Pt,Bt,Jt,Qt,Zt){let sn=!1,jt=Mt(Qt,Jt,Bt);if(mt!==jt)mt=jt,vt(mt.object);if(sn=Tt(Pt,Qt,Jt,Zt),sn)Rt(Pt,Qt,Jt,Zt);if(Zt!==null)ut.update(Zt,ht.ELEMENT_ARRAY_BUFFER);if(sn||gt){if(gt=!1,Ut(Pt,Bt,Jt,Qt),Zt!==null)ht.bindBuffer(ht.ELEMENT_ARRAY_BUFFER,ut.get(Zt).buffer)}}function xt(){return ht.createVertexArray()}function vt(Pt){return ht.bindVertexArray(Pt)}function yt(Pt){return ht.deleteVertexArray(Pt)}function Mt(Pt,Bt,Jt){let Qt=Jt.wireframe===!0,Zt=ft[Pt.id];if(Zt===void 0)Zt={},ft[Pt.id]=Zt;let sn=Zt[Bt.id];if(sn===void 0)sn={},Zt[Bt.id]=sn;let jt=sn[Qt];if(jt===void 0)jt=St(xt()),sn[Qt]=jt;return jt}function St(Pt){let Bt=[],Jt=[],Qt=[];for(let Zt=0;Zt<dt;Zt++)Bt[Zt]=0,Jt[Zt]=0,Qt[Zt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Bt,enabledAttributes:Jt,attributeDivisors:Qt,object:Pt,attributes:{},index:null}}function Tt(Pt,Bt,Jt,Qt){let Zt=mt.attributes,sn=Bt.attributes,jt=0,on=Jt.getAttributes();for(let $t in on)if(on[$t].location>=0){let yn=Zt[$t],Bn=sn[$t];if(Bn===void 0){if($t==="instanceMatrix"&&Pt.instanceMatrix)Bn=Pt.instanceMatrix;if($t==="instanceColor"&&Pt.instanceColor)Bn=Pt.instanceColor}if(yn===void 0)return!0;if(yn.attribute!==Bn)return!0;if(Bn&&yn.data!==Bn.data)return!0;jt++}if(mt.attributesNum!==jt)return!0;if(mt.index!==Qt)return!0;return!1}function Rt(Pt,Bt,Jt,Qt){let Zt={},sn=Bt.attributes,jt=0,on=Jt.getAttributes();for(let $t in on)if(on[$t].location>=0){let yn=sn[$t];if(yn===void 0){if($t==="instanceMatrix"&&Pt.instanceMatrix)yn=Pt.instanceMatrix;if($t==="instanceColor"&&Pt.instanceColor)yn=Pt.instanceColor}let Bn={};if(Bn.attribute=yn,yn&&yn.data)Bn.data=yn.data;Zt[$t]=Bn,jt++}mt.attributes=Zt,mt.attributesNum=jt,mt.index=Qt}function Ct(){let Pt=mt.newAttributes;for(let Bt=0,Jt=Pt.length;Bt<Jt;Bt++)Pt[Bt]=0}function bt(Pt){Et(Pt,0)}function Et(Pt,Bt){let Jt=mt.newAttributes,Qt=mt.enabledAttributes,Zt=mt.attributeDivisors;if(Jt[Pt]=1,Qt[Pt]===0)ht.enableVertexAttribArray(Pt),Qt[Pt]=1;if(Zt[Pt]!==Bt)ht.vertexAttribDivisor(Pt,Bt),Zt[Pt]=Bt}function Ot(){let Pt=mt.newAttributes,Bt=mt.enabledAttributes;for(let Jt=0,Qt=Bt.length;Jt<Qt;Jt++)if(Bt[Jt]!==Pt[Jt])ht.disableVertexAttribArray(Jt),Bt[Jt]=0}function It(Pt,Bt,Jt,Qt,Zt,sn,jt){if(jt===!0)ht.vertexAttribIPointer(Pt,Bt,Jt,Zt,sn);else ht.vertexAttribPointer(Pt,Bt,Jt,Qt,Zt,sn)}function Ut(Pt,Bt,Jt,Qt){Ct();let Zt=Qt.attributes,sn=Jt.getAttributes(),jt=Bt.defaultAttributeValues;for(let on in sn){let $t=sn[on];if($t.location>=0){let mn=Zt[on];if(mn===void 0){if(on==="instanceMatrix"&&Pt.instanceMatrix)mn=Pt.instanceMatrix;if(on==="instanceColor"&&Pt.instanceColor)mn=Pt.instanceColor}if(mn!==void 0){let yn=mn.normalized,Bn=mn.itemSize,Jn=ut.get(mn);if(Jn===void 0)continue;let{buffer:di,type:$n,bytesPerElement:en}=Jn,pn=$n===ht.INT||$n===ht.UNSIGNED_INT||mn.gpuType===no;if(mn.isInterleavedBufferAttribute){let un=mn.data,Rn=un.stride,kn=mn.offset;if(un.isInstancedInterleavedBuffer){for(let Hn=0;Hn<$t.locationSize;Hn++)Et($t.location+Hn,un.meshPerAttribute);if(Pt.isInstancedMesh!==!0&&Qt._maxInstanceCount===void 0)Qt._maxInstanceCount=un.meshPerAttribute*un.count}else for(let Hn=0;Hn<$t.locationSize;Hn++)bt($t.location+Hn);ht.bindBuffer(ht.ARRAY_BUFFER,di);for(let Hn=0;Hn<$t.locationSize;Hn++)It($t.location+Hn,Bn/$t.locationSize,$n,yn,Rn*en,(kn+Bn/$t.locationSize*Hn)*en,pn)}else{if(mn.isInstancedBufferAttribute){for(let un=0;un<$t.locationSize;un++)Et($t.location+un,mn.meshPerAttribute);if(Pt.isInstancedMesh!==!0&&Qt._maxInstanceCount===void 0)Qt._maxInstanceCount=mn.meshPerAttribute*mn.count}else for(let un=0;un<$t.locationSize;un++)bt($t.location+un);ht.bindBuffer(ht.ARRAY_BUFFER,di);for(let un=0;un<$t.locationSize;un++)It($t.location+un,Bn/$t.locationSize,$n,yn,Bn*en,Bn/$t.locationSize*un*en,pn)}}else if(jt!==void 0){let yn=jt[on];if(yn!==void 0)switch(yn.length){case 2:ht.vertexAttrib2fv($t.location,yn);break;case 3:ht.vertexAttrib3fv($t.location,yn);break;case 4:ht.vertexAttrib4fv($t.location,yn);break;default:ht.vertexAttrib1fv($t.location,yn)}}}}Ot()}function Ht(){Yt();for(let Pt in ft){let Bt=ft[Pt];for(let Jt in Bt){let Qt=Bt[Jt];for(let Zt in Qt)yt(Qt[Zt].object),delete Qt[Zt];delete Bt[Jt]}delete ft[Pt]}}function Ft(Pt){if(ft[Pt.id]===void 0)return;let Bt=ft[Pt.id];for(let Jt in Bt){let Qt=Bt[Jt];for(let Zt in Qt)yt(Qt[Zt].object),delete Qt[Zt];delete Bt[Jt]}delete ft[Pt.id]}function kt(Pt){for(let Bt in ft){let Jt=ft[Bt];if(Jt[Pt.id]===void 0)continue;let Qt=Jt[Pt.id];for(let Zt in Qt)yt(Qt[Zt].object),delete Qt[Zt];delete Jt[Pt.id]}}function Yt(){if(Lt(),gt=!0,mt===pt)return;mt=pt,vt(mt.object)}function Lt(){pt.geometry=null,pt.program=null,pt.wireframe=!1}return{setup:_t,reset:Yt,resetDefaultState:Lt,dispose:Ht,releaseStatesOfGeometry:Ft,releaseStatesOfProgram:kt,initAttributes:Ct,enableAttribute:bt,disableUnusedAttributes:Ot}}function vp(ht,ut,dt){let ft;function pt(vt){ft=vt}function mt(vt,yt){ht.drawArrays(ft,vt,yt),dt.update(yt,ft,1)}function gt(vt,yt,Mt){if(Mt===0)return;ht.drawArraysInstanced(ft,vt,yt,Mt),dt.update(yt,ft,Mt)}function _t(vt,yt,Mt){if(Mt===0)return;ut.get("WEBGL_multi_draw").multiDrawArraysWEBGL(ft,vt,0,yt,0,Mt);let Tt=0;for(let Rt=0;Rt<Mt;Rt++)Tt+=yt[Rt];dt.update(Tt,ft,1)}function xt(vt,yt,Mt,St){if(Mt===0)return;let Tt=ut.get("WEBGL_multi_draw");if(Tt===null)for(let Rt=0;Rt<vt.length;Rt++)gt(vt[Rt],yt[Rt],St[Rt]);else{Tt.multiDrawArraysInstancedWEBGL(ft,vt,0,yt,0,St,0,Mt);let Rt=0;for(let Ct=0;Ct<Mt;Ct++)Rt+=yt[Ct]*St[Ct];dt.update(Rt,ft,1)}}this.setMode=pt,this.render=mt,this.renderInstances=gt,this.renderMultiDraw=_t,this.renderMultiDrawInstances=xt}function yp(ht,ut,dt,ft){let pt;function mt(){if(pt!==void 0)return pt;if(ut.has("EXT_texture_filter_anisotropic")===!0){let kt=ut.get("EXT_texture_filter_anisotropic");pt=ht.getParameter(kt.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else pt=0;return pt}function gt(kt){if(kt!==v&&ft.convert(kt)!==ht.getParameter(ht.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function _t(kt){let Yt=kt===_&&(ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float"));if(kt!==o&&ft.convert(kt)!==ht.getParameter(ht.IMPLEMENTATION_COLOR_READ_TYPE)&&kt!==y&&!Yt)return!1;return!0}function xt(kt){if(kt==="highp"){if(ht.getShaderPrecisionFormat(ht.VERTEX_SHADER,ht.HIGH_FLOAT).precision>0&&ht.getShaderPrecisionFormat(ht.FRAGMENT_SHADER,ht.HIGH_FLOAT).precision>0)return"highp";kt="mediump"}if(kt==="mediump"){if(ht.getShaderPrecisionFormat(ht.VERTEX_SHADER,ht.MEDIUM_FLOAT).precision>0&&ht.getShaderPrecisionFormat(ht.FRAGMENT_SHADER,ht.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let vt=dt.precision!==void 0?dt.precision:"highp",yt=xt(vt);if(yt!==vt)console.warn("THREE.WebGLRenderer:",vt,"not supported, using",yt,"instead."),vt=yt;let Mt=dt.logarithmicDepthBuffer===!0,St=dt.reversedDepthBuffer===!0&&ut.has("EXT_clip_control"),Tt=ht.getParameter(ht.MAX_TEXTURE_IMAGE_UNITS),Rt=ht.getParameter(ht.MAX_VERTEX_TEXTURE_IMAGE_UNITS),Ct=ht.getParameter(ht.MAX_TEXTURE_SIZE),bt=ht.getParameter(ht.MAX_CUBE_MAP_TEXTURE_SIZE),Et=ht.getParameter(ht.MAX_VERTEX_ATTRIBS),Ot=ht.getParameter(ht.MAX_VERTEX_UNIFORM_VECTORS),It=ht.getParameter(ht.MAX_VARYING_VECTORS),Ut=ht.getParameter(ht.MAX_FRAGMENT_UNIFORM_VECTORS),Ht=Rt>0,Ft=ht.getParameter(ht.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:mt,getMaxPrecision:xt,textureFormatReadable:gt,textureTypeReadable:_t,precision:vt,logarithmicDepthBuffer:Mt,reversedDepthBuffer:St,maxTextures:Tt,maxVertexTextures:Rt,maxTextureSize:Ct,maxCubemapSize:bt,maxAttributes:Et,maxVertexUniforms:Ot,maxVaryings:It,maxFragmentUniforms:Ut,vertexTextures:Ht,maxSamples:Ft}}function Mp(ht){let ut=this,dt=null,ft=0,pt=!1,mt=!1,gt=new es,_t=new Wn,xt={value:null,needsUpdate:!1};this.uniform=xt,this.numPlanes=0,this.numIntersection=0,this.init=function(Mt,St){let Tt=Mt.length!==0||St||ft!==0||pt;return pt=St,ft=Mt.length,Tt},this.beginShadows=function(){mt=!0,yt(null)},this.endShadows=function(){mt=!1},this.setGlobalState=function(Mt,St){dt=yt(Mt,St,0)},this.setState=function(Mt,St,Tt){let{clippingPlanes:Rt,clipIntersection:Ct,clipShadows:bt}=Mt,Et=ht.get(Mt);if(!pt||Rt===null||Rt.length===0||mt&&!bt)if(mt)yt(null);else vt();else{let Ot=mt?0:ft,It=Ot*4,Ut=Et.clippingState||null;xt.value=Ut,Ut=yt(Rt,St,It,Tt);for(let Ht=0;Ht!==It;++Ht)Ut[Ht]=dt[Ht];Et.clippingState=Ut,this.numIntersection=Ct?this.numPlanes:0,this.numPlanes+=Ot}};function vt(){if(xt.value!==dt)xt.value=dt,xt.needsUpdate=ft>0;ut.numPlanes=ft,ut.numIntersection=0}function yt(Mt,St,Tt,Rt){let Ct=Mt!==null?Mt.length:0,bt=null;if(Ct!==0){if(bt=xt.value,Rt!==!0||bt===null){let Et=Tt+Ct*4,Ot=St.matrixWorldInverse;if(_t.getNormalMatrix(Ot),bt===null||bt.length<Et)bt=new Float32Array(Et);for(let It=0,Ut=Tt;It!==Ct;++It,Ut+=4)gt.copy(Mt[It]).applyMatrix4(Ot,_t),gt.normal.toArray(bt,Ut),bt[Ut+3]=gt.constant}xt.value=bt,xt.needsUpdate=!0}return ut.numPlanes=Ct,ut.numIntersection=0,bt}}function Sp(ht){let ut=new WeakMap;function dt(gt,_t){if(_t===j)gt.mapping=Js;else if(_t===ra)gt.mapping=bs;return gt}function ft(gt){if(gt&&gt.isTexture){let _t=gt.mapping;if(_t===j||_t===ra)if(ut.has(gt)){let xt=ut.get(gt).texture;return dt(xt,gt.mapping)}else{let xt=gt.image;if(xt&&xt.height>0){let vt=new Do(xt.height);return vt.fromEquirectangularTexture(ht,gt),ut.set(gt,vt),gt.addEventListener("dispose",pt),dt(vt.texture,gt.mapping)}else return null}}return gt}function pt(gt){let _t=gt.target;_t.removeEventListener("dispose",pt);let xt=ut.get(_t);if(xt!==void 0)ut.delete(_t),xt.dispose()}function mt(){ut=new WeakMap}return{get:ft,dispose:mt}}var tr=4,qc=[0.125,0.215,0.35,0.446,0.526,0.582],Cs=20,qo=new Ce,Yc=new n,Yo=null,Zo=0,Jo=0,$o=!1,Rs=(1+Math.sqrt(5))/2,js=1/Rs,Zc=[new e(-Rs,js,0),new e(Rs,js,0),new e(-js,0,Rs),new e(js,0,Rs),new e(0,Rs,-js),new e(0,Rs,js),new e(-1,1,-1),new e(1,1,-1),new e(-1,1,1),new e(1,1,1)],bp=new e;class we{constructor(ht){this._renderer=ht,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(ht,ut=0,dt=0.1,ft=100,pt={}){let{size:mt=256,position:gt=bp}=pt;Yo=this._renderer.getRenderTarget(),Zo=this._renderer.getActiveCubeFace(),Jo=this._renderer.getActiveMipmapLevel(),$o=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(mt);let _t=this._allocateTargets();if(_t.depthBuffer=!0,this._sceneToCubeUV(ht,dt,ft,_t,gt),ut>0)this._blur(_t,0,0,ut);return this._applyPMREM(_t),this._cleanup(_t),_t}fromEquirectangular(ht,ut=null){return this._fromTexture(ht,ut)}fromCubemap(ht,ut=null){return this._fromTexture(ht,ut)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Kc(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=$c(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(ht){this._lodMax=Math.floor(Math.log2(ht)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let ht=0;ht<this._lodPlanes.length;ht++)this._lodPlanes[ht].dispose()}_cleanup(ht){this._renderer.setRenderTarget(Yo,Zo,Jo),this._renderer.xr.enabled=$o,ht.scissorTest=!1,_a(ht,0,0,ht.width,ht.height)}_fromTexture(ht,ut){if(ht.mapping===Js||ht.mapping===bs)this._setSize(ht.image.length===0?16:ht.image[0].width||ht.image[0].image.width);else this._setSize(ht.image.width/4);Yo=this._renderer.getRenderTarget(),Zo=this._renderer.getActiveCubeFace(),Jo=this._renderer.getActiveMipmapLevel(),$o=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let dt=ut||this._allocateTargets();return this._textureToCubeUV(ht,dt),this._applyPMREM(dt),this._cleanup(dt),dt}_allocateTargets(){let ht=3*Math.max(this._cubeSize,112),ut=4*this._cubeSize,dt={magFilter:f,minFilter:f,generateMipmaps:!1,type:_,format:v,colorSpace:A,depthBuffer:!1},ft=Jc(ht,ut,dt);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==ht||this._pingPongRenderTarget.height!==ut){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=Jc(ht,ut,dt);let{_lodMax:pt}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ep(pt)),this._blurMaterial=Tp(pt,ht,ut)}return ft}_compileMaterial(ht){let ut=new t(this._lodPlanes[0],ht);this._renderer.compile(ut,qo)}_sceneToCubeUV(ht,ut,dt,ft,pt){let _t=new g(90,1,ut,dt),xt=[1,-1,1,1,1,1],vt=[1,1,1,-1,-1,-1],yt=this._renderer,{autoClear:Mt,toneMapping:St}=yt;if(yt.getClearColor(Yc),yt.toneMapping=ss,yt.autoClear=!1,yt.state.buffers.depth.getReversed())yt.setRenderTarget(ft),yt.clearDepth(),yt.setRenderTarget(null);let Rt=new a({name:"PMREM.Background",side:Pi,depthWrite:!1,depthTest:!1}),Ct=new t(new k,Rt),bt=!1,Et=ht.background;if(Et){if(Et.isColor)Rt.color.copy(Et),ht.background=null,bt=!0}else Rt.color.copy(Yc),bt=!0;for(let Ot=0;Ot<6;Ot++){let It=Ot%3;if(It===0)_t.up.set(0,xt[Ot],0),_t.position.set(pt.x,pt.y,pt.z),_t.lookAt(pt.x+vt[Ot],pt.y,pt.z);else if(It===1)_t.up.set(0,0,xt[Ot]),_t.position.set(pt.x,pt.y,pt.z),_t.lookAt(pt.x,pt.y+vt[Ot],pt.z);else _t.up.set(0,xt[Ot],0),_t.position.set(pt.x,pt.y,pt.z),_t.lookAt(pt.x,pt.y,pt.z+vt[Ot]);let Ut=this._cubeSize;if(_a(ft,It*Ut,Ot>2?Ut:0,Ut,Ut),yt.setRenderTarget(ft),bt)yt.render(Ct,_t);yt.render(ht,_t)}Ct.geometry.dispose(),Ct.material.dispose(),yt.toneMapping=St,yt.autoClear=Mt,ht.background=Et}_textureToCubeUV(ht,ut){let dt=this._renderer,ft=ht.mapping===Js||ht.mapping===bs;if(ft){if(this._cubemapMaterial===null)this._cubemapMaterial=Kc();this._cubemapMaterial.uniforms.flipEnvMap.value=ht.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=$c();let pt=ft?this._cubemapMaterial:this._equirectMaterial,mt=new t(this._lodPlanes[0],pt),gt=pt.uniforms;gt.envMap.value=ht;let _t=this._cubeSize;_a(ut,0,0,3*_t,2*_t),dt.setRenderTarget(ut),dt.render(mt,qo)}_applyPMREM(ht){let ut=this._renderer,dt=ut.autoClear;ut.autoClear=!1;let ft=this._lodPlanes.length;for(let pt=1;pt<ft;pt++){let mt=Math.sqrt(this._sigmas[pt]*this._sigmas[pt]-this._sigmas[pt-1]*this._sigmas[pt-1]),gt=Zc[(ft-pt-1)%Zc.length];this._blur(ht,pt-1,pt,mt,gt)}ut.autoClear=dt}_blur(ht,ut,dt,ft,pt){let mt=this._pingPongRenderTarget;this._halfBlur(ht,mt,ut,dt,ft,"latitudinal",pt),this._halfBlur(mt,ht,dt,dt,ft,"longitudinal",pt)}_halfBlur(ht,ut,dt,ft,pt,mt,gt){let _t=this._renderer,xt=this._blurMaterial;if(mt!=="latitudinal"&&mt!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let vt=3,yt=new t(this._lodPlanes[ft],xt),Mt=xt.uniforms,St=this._sizeLods[dt]-1,Tt=isFinite(pt)?Math.PI/(2*St):2*Math.PI/(2*Cs-1),Rt=pt/Tt,Ct=isFinite(pt)?1+Math.floor(vt*Rt):Cs;if(Ct>Cs)console.warn(`sigmaRadians, ${pt}, is too large and will clip, as it requested ${Ct} samples when the maximum is set to ${Cs}`);let bt=[],Et=0;for(let Ft=0;Ft<Cs;++Ft){let kt=Ft/Rt,Yt=Math.exp(-kt*kt/2);if(bt.push(Yt),Ft===0)Et+=Yt;else if(Ft<Ct)Et+=2*Yt}for(let Ft=0;Ft<bt.length;Ft++)bt[Ft]=bt[Ft]/Et;if(Mt.envMap.value=ht.texture,Mt.samples.value=Ct,Mt.weights.value=bt,Mt.latitudinal.value=mt==="latitudinal",gt)Mt.poleAxis.value=gt;let{_lodMax:Ot}=this;Mt.dTheta.value=Tt,Mt.mipInt.value=Ot-dt;let It=this._sizeLods[ft],Ut=3*It*(ft>Ot-tr?ft-Ot+tr:0),Ht=4*(this._cubeSize-It);_a(ut,Ut,Ht,3*It,2*It),_t.setRenderTarget(ut),_t.render(yt,qo)}}function Ep(ht){let ut=[],dt=[],ft=[],pt=ht,mt=ht-tr+1+qc.length;for(let gt=0;gt<mt;gt++){let _t=Math.pow(2,pt);dt.push(_t);let xt=1/_t;if(gt>ht-tr)xt=qc[gt-ht+tr-1];else if(gt===0)xt=0;ft.push(xt);let vt=1/(_t-2),yt=-vt,Mt=1+vt,St=[yt,yt,Mt,yt,Mt,Mt,yt,yt,Mt,Mt,yt,Mt],Tt=6,Rt=6,Ct=3,bt=2,Et=1,Ot=new Float32Array(Ct*Rt*Tt),It=new Float32Array(bt*Rt*Tt),Ut=new Float32Array(Et*Rt*Tt);for(let Ft=0;Ft<Tt;Ft++){let kt=Ft%3*2/3-1,Yt=Ft>2?0:-1,Lt=[kt,Yt,0,kt+0.6666666666666666,Yt,0,kt+0.6666666666666666,Yt+1,0,kt,Yt,0,kt+0.6666666666666666,Yt+1,0,kt,Yt+1,0];Ot.set(Lt,Ct*Rt*Ft),It.set(St,bt*Rt*Ft);let Pt=[Ft,Ft,Ft,Ft,Ft,Ft];Ut.set(Pt,Et*Rt*Ft)}let Ht=new m;if(Ht.setAttribute("position",new p(Ot,Ct)),Ht.setAttribute("uv",new p(It,bt)),Ht.setAttribute("faceIndex",new p(Ut,Et)),ut.push(Ht),pt>tr)pt--}return{lodPlanes:ut,sizeLods:dt,sigmas:ft}}function Jc(ht,ut,dt){let ft=new rs(ht,ut,dt);return ft.texture.mapping=mr,ft.texture.name="PMREM.cubeUv",ft.scissorTest=!0,ft}function _a(ht,ut,dt,ft,pt){ht.viewport.set(ut,dt,ft,pt),ht.scissor.set(ut,dt,ft,pt)}function Tp(ht,ut,dt){let ft=new Float32Array(Cs),pt=new e(0,1,0);return new Yi({name:"SphericalGaussianBlur",defines:{n:Cs,CUBEUV_TEXEL_WIDTH:1/ut,CUBEUV_TEXEL_HEIGHT:1/dt,CUBEUV_MAX_MIP:`${ht}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:ft},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:pt}},vertexShader:jo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ds,depthTest:!1,depthWrite:!1})}function $c(){return new Yi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ds,depthTest:!1,depthWrite:!1})}function Kc(){return new Yi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ds,depthTest:!1,depthWrite:!1})}function jo(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Ap(ht){let ut=new WeakMap,dt=null;function ft(_t){if(_t&&_t.isTexture){let xt=_t.mapping,vt=xt===j||xt===ra,yt=xt===Js||xt===bs;if(vt||yt){let Mt=ut.get(_t),St=Mt!==void 0?Mt.texture.pmremVersion:0;if(_t.isRenderTargetTexture&&_t.pmremVersion!==St){if(dt===null)dt=new we(ht);return Mt=vt?dt.fromEquirectangular(_t,Mt):dt.fromCubemap(_t,Mt),Mt.texture.pmremVersion=_t.pmremVersion,ut.set(_t,Mt),Mt.texture}else if(Mt!==void 0)return Mt.texture;else{let Tt=_t.image;if(vt&&Tt&&Tt.height>0||yt&&Tt&&pt(Tt)){if(dt===null)dt=new we(ht);return Mt=vt?dt.fromEquirectangular(_t):dt.fromCubemap(_t),Mt.texture.pmremVersion=_t.pmremVersion,ut.set(_t,Mt),_t.addEventListener("dispose",mt),Mt.texture}else return null}}}return _t}function pt(_t){let xt=0,vt=6;for(let yt=0;yt<vt;yt++)if(_t[yt]!==void 0)xt++;return xt===vt}function mt(_t){let xt=_t.target;xt.removeEventListener("dispose",mt);let vt=ut.get(xt);if(vt!==void 0)ut.delete(xt),vt.dispose()}function gt(){if(ut=new WeakMap,dt!==null)dt.dispose(),dt=null}return{get:ft,dispose:gt}}function wp(ht){let ut={};function dt(ft){if(ut[ft]!==void 0)return ut[ft];let pt;switch(ft){case"WEBGL_depth_texture":pt=ht.getExtension("WEBGL_depth_texture")||ht.getExtension("MOZ_WEBGL_depth_texture")||ht.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":pt=ht.getExtension("EXT_texture_filter_anisotropic")||ht.getExtension("MOZ_EXT_texture_filter_anisotropic")||ht.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":pt=ht.getExtension("WEBGL_compressed_texture_s3tc")||ht.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||ht.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":pt=ht.getExtension("WEBGL_compressed_texture_pvrtc")||ht.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:pt=ht.getExtension(ft)}return ut[ft]=pt,pt}return{has:function(ft){return dt(ft)!==null},init:function(){dt("EXT_color_buffer_float"),dt("WEBGL_clip_cull_distance"),dt("OES_texture_float_linear"),dt("EXT_color_buffer_half_float"),dt("WEBGL_multisampled_render_to_texture"),dt("WEBGL_render_shared_exponent")},get:function(ft){let pt=dt(ft);if(pt===null)Ys("THREE.WebGLRenderer: "+ft+" extension not supported.");return pt}}}function Rp(ht,ut,dt,ft){let pt={},mt=new WeakMap;function gt(Mt){let St=Mt.target;if(St.index!==null)ut.remove(St.index);for(let Rt in St.attributes)ut.remove(St.attributes[Rt]);St.removeEventListener("dispose",gt),delete pt[St.id];let Tt=mt.get(St);if(Tt)ut.remove(Tt),mt.delete(St);if(ft.releaseStatesOfGeometry(St),St.isInstancedBufferGeometry===!0)delete St._maxInstanceCount;dt.memory.geometries--}function _t(Mt,St){if(pt[St.id]===!0)return St;return St.addEventListener("dispose",gt),pt[St.id]=!0,dt.memory.geometries++,St}function xt(Mt){let St=Mt.attributes;for(let Tt in St)ut.update(St[Tt],ht.ARRAY_BUFFER)}function vt(Mt){let St=[],Tt=Mt.index,Rt=Mt.attributes.position,Ct=0;if(Tt!==null){let Ot=Tt.array;Ct=Tt.version;for(let It=0,Ut=Ot.length;It<Ut;It+=3){let Ht=Ot[It+0],Ft=Ot[It+1],kt=Ot[It+2];St.push(Ht,Ft,Ft,kt,kt,Ht)}}else if(Rt!==void 0){let Ot=Rt.array;Ct=Rt.version;for(let It=0,Ut=Ot.length/3-1;It<Ut;It+=3){let Ht=It+0,Ft=It+1,kt=It+2;St.push(Ht,Ft,Ft,kt,kt,Ht)}}else return;let bt=new((Ro(St))?ca:la)(St,1);bt.version=Ct;let Et=mt.get(Mt);if(Et)ut.remove(Et);mt.set(Mt,bt)}function yt(Mt){let St=mt.get(Mt);if(St){let Tt=Mt.index;if(Tt!==null){if(St.version<Tt.version)vt(Mt)}}else vt(Mt);return mt.get(Mt)}return{get:_t,update:xt,getWireframeAttribute:yt}}function Cp(ht,ut,dt){let ft;function pt(St){ft=St}let mt,gt;function _t(St){mt=St.type,gt=St.bytesPerElement}function xt(St,Tt){ht.drawElements(ft,Tt,mt,St*gt),dt.update(Tt,ft,1)}function vt(St,Tt,Rt){if(Rt===0)return;ht.drawElementsInstanced(ft,Tt,mt,St*gt,Rt),dt.update(Tt,ft,Rt)}function yt(St,Tt,Rt){if(Rt===0)return;ut.get("WEBGL_multi_draw").multiDrawElementsWEBGL(ft,Tt,0,mt,St,0,Rt);let bt=0;for(let Et=0;Et<Rt;Et++)bt+=Tt[Et];dt.update(bt,ft,1)}function Mt(St,Tt,Rt,Ct){if(Rt===0)return;let bt=ut.get("WEBGL_multi_draw");if(bt===null)for(let Et=0;Et<St.length;Et++)vt(St[Et]/gt,Tt[Et],Ct[Et]);else{bt.multiDrawElementsInstancedWEBGL(ft,Tt,0,mt,St,0,Ct,0,Rt);let Et=0;for(let Ot=0;Ot<Rt;Ot++)Et+=Tt[Ot]*Ct[Ot];dt.update(Et,ft,1)}}this.setMode=pt,this.setIndex=_t,this.render=xt,this.renderInstances=vt,this.renderMultiDraw=yt,this.renderMultiDrawInstances=Mt}function Ip(ht){let ut={geometries:0,textures:0},dt={frame:0,calls:0,triangles:0,points:0,lines:0};function ft(mt,gt,_t){switch(dt.calls++,gt){case ht.TRIANGLES:dt.triangles+=_t*(mt/3);break;case ht.LINES:dt.lines+=_t*(mt/2);break;case ht.LINE_STRIP:dt.lines+=_t*(mt-1);break;case ht.LINE_LOOP:dt.lines+=_t*mt;break;case ht.POINTS:dt.points+=_t*mt;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",gt);break}}function pt(){dt.calls=0,dt.triangles=0,dt.points=0,dt.lines=0}return{memory:ut,render:dt,programs:null,autoReset:!0,reset:pt,update:ft}}function Pp(ht,ut,dt){let ft=new WeakMap,pt=new Qn;function mt(gt,_t,xt){let vt=gt.morphTargetInfluences,yt=_t.morphAttributes.position||_t.morphAttributes.normal||_t.morphAttributes.color,Mt=yt!==void 0?yt.length:0,St=ft.get(_t);if(St===void 0||St.count!==Mt){let Lt=function(){kt.dispose(),ft.delete(_t),_t.removeEventListener("dispose",Lt)};if(St!==void 0)St.texture.dispose();let Tt=_t.morphAttributes.position!==void 0,Rt=_t.morphAttributes.normal!==void 0,Ct=_t.morphAttributes.color!==void 0,bt=_t.morphAttributes.position||[],Et=_t.morphAttributes.normal||[],Ot=_t.morphAttributes.color||[],It=0;if(Tt===!0)It=1;if(Rt===!0)It=2;if(Ct===!0)It=3;let Ut=_t.attributes.position.count*It,Ht=1;if(Ut>ut.maxTextureSize)Ht=Math.ceil(Ut/ut.maxTextureSize),Ut=ut.maxTextureSize;let Ft=new Float32Array(Ut*Ht*4*Mt),kt=new oa(Ft,Ut,Ht,Mt);kt.type=y,kt.needsUpdate=!0;let Yt=It*4;for(let Pt=0;Pt<Mt;Pt++){let Bt=bt[Pt],Jt=Et[Pt],Qt=Ot[Pt],Zt=Ut*Ht*4*Pt;for(let sn=0;sn<Bt.count;sn++){let jt=sn*Yt;if(Tt===!0)pt.fromBufferAttribute(Bt,sn),Ft[Zt+jt+0]=pt.x,Ft[Zt+jt+1]=pt.y,Ft[Zt+jt+2]=pt.z,Ft[Zt+jt+3]=0;if(Rt===!0)pt.fromBufferAttribute(Jt,sn),Ft[Zt+jt+4]=pt.x,Ft[Zt+jt+5]=pt.y,Ft[Zt+jt+6]=pt.z,Ft[Zt+jt+7]=0;if(Ct===!0)pt.fromBufferAttribute(Qt,sn),Ft[Zt+jt+8]=pt.x,Ft[Zt+jt+9]=pt.y,Ft[Zt+jt+10]=pt.z,Ft[Zt+jt+11]=Qt.itemSize===4?pt.w:1}}St={count:Mt,texture:kt,size:new s(Ut,Ht)},ft.set(_t,St),_t.addEventListener("dispose",Lt)}if(gt.isInstancedMesh===!0&&gt.morphTexture!==null)xt.getUniforms().setValue(ht,"morphTexture",gt.morphTexture,dt);else{let Tt=0;for(let Ct=0;Ct<vt.length;Ct++)Tt+=vt[Ct];let Rt=_t.morphTargetsRelative?1:1-Tt;xt.getUniforms().setValue(ht,"morphTargetBaseInfluence",Rt),xt.getUniforms().setValue(ht,"morphTargetInfluences",vt)}xt.getUniforms().setValue(ht,"morphTargetsTexture",St.texture,dt),xt.getUniforms().setValue(ht,"morphTargetsTextureSize",St.size)}return{update:mt}}function Lp(ht,ut,dt,ft){let pt=new WeakMap;function mt(xt){let vt=ft.render.frame,yt=xt.geometry,Mt=ut.get(xt,yt);if(pt.get(Mt)!==vt)ut.update(Mt),pt.set(Mt,vt);if(xt.isInstancedMesh){if(xt.hasEventListener("dispose",_t)===!1)xt.addEventListener("dispose",_t);if(pt.get(xt)!==vt){if(dt.update(xt.instanceMatrix,ht.ARRAY_BUFFER),xt.instanceColor!==null)dt.update(xt.instanceColor,ht.ARRAY_BUFFER);pt.set(xt,vt)}}if(xt.isSkinnedMesh){let St=xt.skeleton;if(pt.get(St)!==vt)St.update(),pt.set(St,vt)}return Mt}function gt(){pt=new WeakMap}function _t(xt){let vt=xt.target;if(vt.removeEventListener("dispose",_t),dt.remove(vt.instanceMatrix),vt.instanceColor!==null)dt.remove(vt.instanceColor)}return{update:mt,dispose:gt}}var gh=new u,Qc=new da(1,1),_h=new oa,xh=new Ne,vh=new ua,jc=[],th=[],eh=new Float32Array(16),nh=new Float32Array(9),ih=new Float32Array(4);function er(ht,ut,dt){let ft=ht[0];if(ft<=0||ft>0)return ht;let pt=ut*dt,mt=jc[pt];if(mt===void 0)mt=new Float32Array(pt),jc[pt]=mt;if(ut!==0){ft.toArray(mt,0);for(let gt=1,_t=0;gt!==ut;++gt)_t+=dt,ht[gt].toArray(mt,_t)}return mt}function mi(ht,ut){if(ht.length!==ut.length)return!1;for(let dt=0,ft=ht.length;dt<ft;dt++)if(ht[dt]!==ut[dt])return!1;return!0}function gi(ht,ut){for(let dt=0,ft=ut.length;dt<ft;dt++)ht[dt]=ut[dt]}function va(ht,ut){let dt=th[ut];if(dt===void 0)dt=new Int32Array(ut),th[ut]=dt;for(let ft=0;ft!==ut;++ft)dt[ft]=ht.allocateTextureUnit();return dt}function Dp(ht,ut){let dt=this.cache;if(dt[0]===ut)return;ht.uniform1f(this.addr,ut),dt[0]=ut}function Up(ht,ut){let dt=this.cache;if(ut.x!==void 0){if(dt[0]!==ut.x||dt[1]!==ut.y)ht.uniform2f(this.addr,ut.x,ut.y),dt[0]=ut.x,dt[1]=ut.y}else{if(mi(dt,ut))return;ht.uniform2fv(this.addr,ut),gi(dt,ut)}}function Np(ht,ut){let dt=this.cache;if(ut.x!==void 0){if(dt[0]!==ut.x||dt[1]!==ut.y||dt[2]!==ut.z)ht.uniform3f(this.addr,ut.x,ut.y,ut.z),dt[0]=ut.x,dt[1]=ut.y,dt[2]=ut.z}else if(ut.r!==void 0){if(dt[0]!==ut.r||dt[1]!==ut.g||dt[2]!==ut.b)ht.uniform3f(this.addr,ut.r,ut.g,ut.b),dt[0]=ut.r,dt[1]=ut.g,dt[2]=ut.b}else{if(mi(dt,ut))return;ht.uniform3fv(this.addr,ut),gi(dt,ut)}}function Fp(ht,ut){let dt=this.cache;if(ut.x!==void 0){if(dt[0]!==ut.x||dt[1]!==ut.y||dt[2]!==ut.z||dt[3]!==ut.w)ht.uniform4f(this.addr,ut.x,ut.y,ut.z,ut.w),dt[0]=ut.x,dt[1]=ut.y,dt[2]=ut.z,dt[3]=ut.w}else{if(mi(dt,ut))return;ht.uniform4fv(this.addr,ut),gi(dt,ut)}}function Op(ht,ut){let dt=this.cache,ft=ut.elements;if(ft===void 0){if(mi(dt,ut))return;ht.uniformMatrix2fv(this.addr,!1,ut),gi(dt,ut)}else{if(mi(dt,ft))return;ih.set(ft),ht.uniformMatrix2fv(this.addr,!1,ih),gi(dt,ft)}}function Bp(ht,ut){let dt=this.cache,ft=ut.elements;if(ft===void 0){if(mi(dt,ut))return;ht.uniformMatrix3fv(this.addr,!1,ut),gi(dt,ut)}else{if(mi(dt,ft))return;nh.set(ft),ht.uniformMatrix3fv(this.addr,!1,nh),gi(dt,ft)}}function zp(ht,ut){let dt=this.cache,ft=ut.elements;if(ft===void 0){if(mi(dt,ut))return;ht.uniformMatrix4fv(this.addr,!1,ut),gi(dt,ut)}else{if(mi(dt,ft))return;eh.set(ft),ht.uniformMatrix4fv(this.addr,!1,eh),gi(dt,ft)}}function kp(ht,ut){let dt=this.cache;if(dt[0]===ut)return;ht.uniform1i(this.addr,ut),dt[0]=ut}function Hp(ht,ut){let dt=this.cache;if(ut.x!==void 0){if(dt[0]!==ut.x||dt[1]!==ut.y)ht.uniform2i(this.addr,ut.x,ut.y),dt[0]=ut.x,dt[1]=ut.y}else{if(mi(dt,ut))return;ht.uniform2iv(this.addr,ut),gi(dt,ut)}}function Gp(ht,ut){let dt=this.cache;if(ut.x!==void 0){if(dt[0]!==ut.x||dt[1]!==ut.y||dt[2]!==ut.z)ht.uniform3i(this.addr,ut.x,ut.y,ut.z),dt[0]=ut.x,dt[1]=ut.y,dt[2]=ut.z}else{if(mi(dt,ut))return;ht.uniform3iv(this.addr,ut),gi(dt,ut)}}function Vp(ht,ut){let dt=this.cache;if(ut.x!==void 0){if(dt[0]!==ut.x||dt[1]!==ut.y||dt[2]!==ut.z||dt[3]!==ut.w)ht.uniform4i(this.addr,ut.x,ut.y,ut.z,ut.w),dt[0]=ut.x,dt[1]=ut.y,dt[2]=ut.z,dt[3]=ut.w}else{if(mi(dt,ut))return;ht.uniform4iv(this.addr,ut),gi(dt,ut)}}function Wp(ht,ut){let dt=this.cache;if(dt[0]===ut)return;ht.uniform1ui(this.addr,ut),dt[0]=ut}function Xp(ht,ut){let dt=this.cache;if(ut.x!==void 0){if(dt[0]!==ut.x||dt[1]!==ut.y)ht.uniform2ui(this.addr,ut.x,ut.y),dt[0]=ut.x,dt[1]=ut.y}else{if(mi(dt,ut))return;ht.uniform2uiv(this.addr,ut),gi(dt,ut)}}function qp(ht,ut){let dt=this.cache;if(ut.x!==void 0){if(dt[0]!==ut.x||dt[1]!==ut.y||dt[2]!==ut.z)ht.uniform3ui(this.addr,ut.x,ut.y,ut.z),dt[0]=ut.x,dt[1]=ut.y,dt[2]=ut.z}else{if(mi(dt,ut))return;ht.uniform3uiv(this.addr,ut),gi(dt,ut)}}function Yp(ht,ut){let dt=this.cache;if(ut.x!==void 0){if(dt[0]!==ut.x||dt[1]!==ut.y||dt[2]!==ut.z||dt[3]!==ut.w)ht.uniform4ui(this.addr,ut.x,ut.y,ut.z,ut.w),dt[0]=ut.x,dt[1]=ut.y,dt[2]=ut.z,dt[3]=ut.w}else{if(mi(dt,ut))return;ht.uniform4uiv(this.addr,ut),gi(dt,ut)}}function Zp(ht,ut,dt){let ft=this.cache,pt=dt.allocateTextureUnit();if(ft[0]!==pt)ht.uniform1i(this.addr,pt),ft[0]=pt;let mt;if(this.type===ht.SAMPLER_2D_SHADOW)Qc.compareFunction=Eo,mt=Qc;else mt=gh;dt.setTexture2D(ut||mt,pt)}function Jp(ht,ut,dt){let ft=this.cache,pt=dt.allocateTextureUnit();if(ft[0]!==pt)ht.uniform1i(this.addr,pt),ft[0]=pt;dt.setTexture3D(ut||xh,pt)}function $p(ht,ut,dt){let ft=this.cache,pt=dt.allocateTextureUnit();if(ft[0]!==pt)ht.uniform1i(this.addr,pt),ft[0]=pt;dt.setTextureCube(ut||vh,pt)}function Kp(ht,ut,dt){let ft=this.cache,pt=dt.allocateTextureUnit();if(ft[0]!==pt)ht.uniform1i(this.addr,pt),ft[0]=pt;dt.setTexture2DArray(ut||_h,pt)}function Qp(ht){switch(ht){case 5126:return Dp;case 35664:return Up;case 35665:return Np;case 35666:return Fp;case 35674:return Op;case 35675:return Bp;case 35676:return zp;case 5124:case 35670:return kp;case 35667:case 35671:return Hp;case 35668:case 35672:return Gp;case 35669:case 35673:return Vp;case 5125:return Wp;case 36294:return Xp;case 36295:return qp;case 36296:return Yp;case 35678:case 36198:case 36298:case 36306:case 35682:return Zp;case 35679:case 36299:case 36307:return Jp;case 35680:case 36300:case 36308:case 36293:return $p;case 36289:case 36303:case 36311:case 36292:return Kp}}function jp(ht,ut){ht.uniform1fv(this.addr,ut)}function tm(ht,ut){let dt=er(ut,this.size,2);ht.uniform2fv(this.addr,dt)}function em(ht,ut){let dt=er(ut,this.size,3);ht.uniform3fv(this.addr,dt)}function nm(ht,ut){let dt=er(ut,this.size,4);ht.uniform4fv(this.addr,dt)}function im(ht,ut){let dt=er(ut,this.size,4);ht.uniformMatrix2fv(this.addr,!1,dt)}function sm(ht,ut){let dt=er(ut,this.size,9);ht.uniformMatrix3fv(this.addr,!1,dt)}function rm(ht,ut){let dt=er(ut,this.size,16);ht.uniformMatrix4fv(this.addr,!1,dt)}function am(ht,ut){ht.uniform1iv(this.addr,ut)}function om(ht,ut){ht.uniform2iv(this.addr,ut)}function lm(ht,ut){ht.uniform3iv(this.addr,ut)}function cm(ht,ut){ht.uniform4iv(this.addr,ut)}function hm(ht,ut){ht.uniform1uiv(this.addr,ut)}function um(ht,ut){ht.uniform2uiv(this.addr,ut)}function dm(ht,ut){ht.uniform3uiv(this.addr,ut)}function fm(ht,ut){ht.uniform4uiv(this.addr,ut)}function pm(ht,ut,dt){let ft=this.cache,pt=ut.length,mt=va(dt,pt);if(!mi(ft,mt))ht.uniform1iv(this.addr,mt),gi(ft,mt);for(let gt=0;gt!==pt;++gt)dt.setTexture2D(ut[gt]||gh,mt[gt])}function mm(ht,ut,dt){let ft=this.cache,pt=ut.length,mt=va(dt,pt);if(!mi(ft,mt))ht.uniform1iv(this.addr,mt),gi(ft,mt);for(let gt=0;gt!==pt;++gt)dt.setTexture3D(ut[gt]||xh,mt[gt])}function gm(ht,ut,dt){let ft=this.cache,pt=ut.length,mt=va(dt,pt);if(!mi(ft,mt))ht.uniform1iv(this.addr,mt),gi(ft,mt);for(let gt=0;gt!==pt;++gt)dt.setTextureCube(ut[gt]||vh,mt[gt])}function _m(ht,ut,dt){let ft=this.cache,pt=ut.length,mt=va(dt,pt);if(!mi(ft,mt))ht.uniform1iv(this.addr,mt),gi(ft,mt);for(let gt=0;gt!==pt;++gt)dt.setTexture2DArray(ut[gt]||_h,mt[gt])}function xm(ht){switch(ht){case 5126:return jp;case 35664:return tm;case 35665:return em;case 35666:return nm;case 35674:return im;case 35675:return sm;case 35676:return rm;case 5124:case 35670:return am;case 35667:case 35671:return om;case 35668:case 35672:return lm;case 35669:case 35673:return cm;case 5125:return hm;case 36294:return um;case 36295:return dm;case 36296:return fm;case 35678:case 36198:case 36298:case 36306:case 35682:return pm;case 35679:case 36299:case 36307:return mm;case 35680:case 36300:case 36308:case 36293:return gm;case 36289:case 36303:case 36311:case 36292:return _m}}class yh{constructor(ht,ut,dt){this.id=ht,this.addr=dt,this.cache=[],this.type=ut.type,this.setValue=Qp(ut.type)}}class Mh{constructor(ht,ut,dt){this.id=ht,this.addr=dt,this.cache=[],this.type=ut.type,this.size=ut.size,this.setValue=xm(ut.type)}}class Sh{constructor(ht){this.id=ht,this.seq=[],this.map={}}setValue(ht,ut,dt){let ft=this.seq;for(let pt=0,mt=ft.length;pt!==mt;++pt){let gt=ft[pt];gt.setValue(ht,ut[gt.id],dt)}}}var Ko=/(\w+)(\])?(\[|\.)?/g;function sh(ht,ut){ht.seq.push(ut),ht.map[ut.id]=ut}function vm(ht,ut,dt){let ft=ht.name,pt=ft.length;Ko.lastIndex=0;while(!0){let mt=Ko.exec(ft),gt=Ko.lastIndex,_t=mt[1],xt=mt[2]==="]",vt=mt[3];if(xt)_t=_t|0;if(vt===void 0||vt==="["&&gt+2===pt){sh(dt,vt===void 0?new yh(_t,ht,ut):new Mh(_t,ht,ut));break}else{let Mt=dt.map[_t];if(Mt===void 0)Mt=new Sh(_t),sh(dt,Mt);dt=Mt}}}class br{constructor(ht,ut){this.seq=[],this.map={};let dt=ht.getProgramParameter(ut,ht.ACTIVE_UNIFORMS);for(let ft=0;ft<dt;++ft){let pt=ht.getActiveUniform(ut,ft),mt=ht.getUniformLocation(ut,pt.name);vm(pt,mt,this)}}setValue(ht,ut,dt,ft){let pt=this.map[ut];if(pt!==void 0)pt.setValue(ht,dt,ft)}setOptional(ht,ut,dt){let ft=ut[dt];if(ft!==void 0)this.setValue(ht,dt,ft)}static upload(ht,ut,dt,ft){for(let pt=0,mt=ut.length;pt!==mt;++pt){let gt=ut[pt],_t=dt[gt.id];if(_t.needsUpdate!==!1)gt.setValue(ht,_t.value,ft)}}static seqWithValue(ht,ut){let dt=[];for(let ft=0,pt=ht.length;ft!==pt;++ft){let mt=ht[ft];if(mt.id in ut)dt.push(mt)}return dt}}function rh(ht,ut,dt){let ft=ht.createShader(ut);return ht.shaderSource(ft,dt),ht.compileShader(ft),ft}var ym=37297,Mm=0;function Sm(ht,ut){let dt=ht.split(`
`),ft=[],pt=Math.max(ut-6,0),mt=Math.min(ut+6,dt.length);for(let gt=pt;gt<mt;gt++){let _t=gt+1;ft.push(`${_t===ut?">":" "} ${_t}: ${dt[gt]}`)}return ft.join(`
`)}var ah=new Wn;function bm(ht){r._getMatrix(ah,r.workingColorSpace,ht);let ut=`mat3( ${ah.elements.map((dt)=>dt.toFixed(4))} )`;switch(r.getTransfer(ht)){case bo:return[ut,"LinearTransferOETF"];case si:return[ut,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",ht),[ut,"LinearTransferOETF"]}}function oh(ht,ut,dt){let ft=ht.getShaderParameter(ut,ht.COMPILE_STATUS),mt=(ht.getShaderInfoLog(ut)||"").trim();if(ft&&mt==="")return"";let gt=/ERROR: 0:(\d+)/.exec(mt);if(gt){let _t=parseInt(gt[1]);return dt.toUpperCase()+`

`+mt+`

`+Sm(ht.getShaderSource(ut),_t)}else return mt}function Em(ht,ut){let dt=bm(ut);return[`vec4 ${ht}( vec4 value ) {`,`	return ${dt[1]}( vec4( value.rgb * ${dt[0]}, value.a ) );`,"}"].join(`
`)}function Tm(ht,ut){let dt;switch(ut){case gc:dt="Linear";break;case _c:dt="Reinhard";break;case xc:dt="Cineon";break;case ze:dt="ACESFilmic";break;case yc:dt="AgX";break;case Mc:dt="Neutral";break;case vc:dt="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",ut),dt="Linear"}return"vec3 "+ht+"( vec3 color ) { return "+dt+"ToneMapping( color ); }"}var xa=new e;function Am(){r.getLuminanceCoefficients(xa);let ht=xa.x.toFixed(4),ut=xa.y.toFixed(4),dt=xa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${ht}, ${ut}, ${dt} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function wm(ht){return[ht.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",ht.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sr).join(`
`)}function Rm(ht){let ut=[];for(let dt in ht){let ft=ht[dt];if(ft===!1)continue;ut.push("#define "+dt+" "+ft)}return ut.join(`
`)}function Cm(ht,ut){let dt={},ft=ht.getProgramParameter(ut,ht.ACTIVE_ATTRIBUTES);for(let pt=0;pt<ft;pt++){let mt=ht.getActiveAttrib(ut,pt),gt=mt.name,_t=1;if(mt.type===ht.FLOAT_MAT2)_t=2;if(mt.type===ht.FLOAT_MAT3)_t=3;if(mt.type===ht.FLOAT_MAT4)_t=4;dt[gt]={type:mt.type,location:ht.getAttribLocation(ut,gt),locationSize:_t}}return dt}function Sr(ht){return ht!==""}function lh(ht,ut){let dt=ut.numSpotLightShadows+ut.numSpotLightMaps-ut.numSpotLightShadowsWithMaps;return ht.replace(/NUM_DIR_LIGHTS/g,ut.numDirLights).replace(/NUM_SPOT_LIGHTS/g,ut.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,ut.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,dt).replace(/NUM_RECT_AREA_LIGHTS/g,ut.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,ut.numPointLights).replace(/NUM_HEMI_LIGHTS/g,ut.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,ut.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,ut.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,ut.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,ut.numPointLightShadows)}function ch(ht,ut){return ht.replace(/NUM_CLIPPING_PLANES/g,ut.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,ut.numClippingPlanes-ut.numClipIntersection)}var Im=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qo(ht){return ht.replace(Im,Lm)}var Pm=new Map;function Lm(ht,ut){let dt=Xn[ut];if(dt===void 0){let ft=Pm.get(ut);if(ft!==void 0)dt=Xn[ft],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',ut,ft);else throw Error("Can not resolve #include <"+ut+">")}return Qo(dt)}var Dm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hh(ht){return ht.replace(Dm,Um)}function Um(ht,ut,dt,ft){let pt="";for(let mt=parseInt(ut);mt<parseInt(dt);mt++)pt+=ft.replace(/\[\s*i\s*\]/g,"[ "+mt+" ]").replace(/UNROLLED_LOOP_INDEX/g,mt);return pt}function uh(ht){let ut=`precision ${ht.precision} float;
	precision ${ht.precision} int;
	precision ${ht.precision} sampler2D;
	precision ${ht.precision} samplerCube;
	precision ${ht.precision} sampler3D;
	precision ${ht.precision} sampler2DArray;
	precision ${ht.precision} sampler2DShadow;
	precision ${ht.precision} samplerCubeShadow;
	precision ${ht.precision} sampler2DArrayShadow;
	precision ${ht.precision} isampler2D;
	precision ${ht.precision} isampler3D;
	precision ${ht.precision} isamplerCube;
	precision ${ht.precision} isampler2DArray;
	precision ${ht.precision} usampler2D;
	precision ${ht.precision} usampler3D;
	precision ${ht.precision} usamplerCube;
	precision ${ht.precision} usampler2DArray;
	`;if(ht.precision==="highp")ut+=`
#define HIGH_PRECISION`;else if(ht.precision==="mediump")ut+=`
#define MEDIUM_PRECISION`;else if(ht.precision==="lowp")ut+=`
#define LOW_PRECISION`;return ut}function Nm(ht){let ut="SHADOWMAP_TYPE_BASIC";if(ht.shadowMapType===Qa)ut="SHADOWMAP_TYPE_PCF";else if(ht.shadowMapType===ql)ut="SHADOWMAP_TYPE_PCF_SOFT";else if(ht.shadowMapType===qi)ut="SHADOWMAP_TYPE_VSM";return ut}function Fm(ht){let ut="ENVMAP_TYPE_CUBE";if(ht.envMap)switch(ht.envMapMode){case Js:case bs:ut="ENVMAP_TYPE_CUBE";break;case mr:ut="ENVMAP_TYPE_CUBE_UV";break}return ut}function Om(ht){let ut="ENVMAP_MODE_REFLECTION";if(ht.envMap)switch(ht.envMapMode){case bs:ut="ENVMAP_MODE_REFRACTION";break}return ut}function Bm(ht){let ut="ENVMAP_BLENDING_NONE";if(ht.envMap)switch(ht.combine){case fc:ut="ENVMAP_BLENDING_MULTIPLY";break;case pc:ut="ENVMAP_BLENDING_MIX";break;case mc:ut="ENVMAP_BLENDING_ADD";break}return ut}function zm(ht){let ut=ht.envMapCubeUVHeight;if(ut===null)return null;let dt=Math.log2(ut)-2,ft=1/ut;return{texelWidth:1/(3*Math.max(Math.pow(2,dt),112)),texelHeight:ft,maxMip:dt}}function km(ht,ut,dt,ft){let pt=ht.getContext(),{defines:mt,vertexShader:gt,fragmentShader:_t}=dt,xt=Nm(dt),vt=Fm(dt),yt=Om(dt),Mt=Bm(dt),St=zm(dt),Tt=wm(dt),Rt=Rm(mt),Ct=pt.createProgram(),bt,Et,Ot=dt.glslVersion?"#version "+dt.glslVersion+`
`:"";if(dt.isRawShaderMaterial){if(bt=["#define SHADER_TYPE "+dt.shaderType,"#define SHADER_NAME "+dt.shaderName,Rt].filter(Sr).join(`
`),bt.length>0)bt+=`
`;if(Et=["#define SHADER_TYPE "+dt.shaderType,"#define SHADER_NAME "+dt.shaderName,Rt].filter(Sr).join(`
`),Et.length>0)Et+=`
`}else bt=[uh(dt),"#define SHADER_TYPE "+dt.shaderType,"#define SHADER_NAME "+dt.shaderName,Rt,dt.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",dt.batching?"#define USE_BATCHING":"",dt.batchingColor?"#define USE_BATCHING_COLOR":"",dt.instancing?"#define USE_INSTANCING":"",dt.instancingColor?"#define USE_INSTANCING_COLOR":"",dt.instancingMorph?"#define USE_INSTANCING_MORPH":"",dt.useFog&&dt.fog?"#define USE_FOG":"",dt.useFog&&dt.fogExp2?"#define FOG_EXP2":"",dt.map?"#define USE_MAP":"",dt.envMap?"#define USE_ENVMAP":"",dt.envMap?"#define "+yt:"",dt.lightMap?"#define USE_LIGHTMAP":"",dt.aoMap?"#define USE_AOMAP":"",dt.bumpMap?"#define USE_BUMPMAP":"",dt.normalMap?"#define USE_NORMALMAP":"",dt.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",dt.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",dt.displacementMap?"#define USE_DISPLACEMENTMAP":"",dt.emissiveMap?"#define USE_EMISSIVEMAP":"",dt.anisotropy?"#define USE_ANISOTROPY":"",dt.anisotropyMap?"#define USE_ANISOTROPYMAP":"",dt.clearcoatMap?"#define USE_CLEARCOATMAP":"",dt.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",dt.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",dt.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",dt.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",dt.specularMap?"#define USE_SPECULARMAP":"",dt.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",dt.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",dt.roughnessMap?"#define USE_ROUGHNESSMAP":"",dt.metalnessMap?"#define USE_METALNESSMAP":"",dt.alphaMap?"#define USE_ALPHAMAP":"",dt.alphaHash?"#define USE_ALPHAHASH":"",dt.transmission?"#define USE_TRANSMISSION":"",dt.transmissionMap?"#define USE_TRANSMISSIONMAP":"",dt.thicknessMap?"#define USE_THICKNESSMAP":"",dt.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",dt.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",dt.mapUv?"#define MAP_UV "+dt.mapUv:"",dt.alphaMapUv?"#define ALPHAMAP_UV "+dt.alphaMapUv:"",dt.lightMapUv?"#define LIGHTMAP_UV "+dt.lightMapUv:"",dt.aoMapUv?"#define AOMAP_UV "+dt.aoMapUv:"",dt.emissiveMapUv?"#define EMISSIVEMAP_UV "+dt.emissiveMapUv:"",dt.bumpMapUv?"#define BUMPMAP_UV "+dt.bumpMapUv:"",dt.normalMapUv?"#define NORMALMAP_UV "+dt.normalMapUv:"",dt.displacementMapUv?"#define DISPLACEMENTMAP_UV "+dt.displacementMapUv:"",dt.metalnessMapUv?"#define METALNESSMAP_UV "+dt.metalnessMapUv:"",dt.roughnessMapUv?"#define ROUGHNESSMAP_UV "+dt.roughnessMapUv:"",dt.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+dt.anisotropyMapUv:"",dt.clearcoatMapUv?"#define CLEARCOATMAP_UV "+dt.clearcoatMapUv:"",dt.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+dt.clearcoatNormalMapUv:"",dt.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+dt.clearcoatRoughnessMapUv:"",dt.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+dt.iridescenceMapUv:"",dt.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+dt.iridescenceThicknessMapUv:"",dt.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+dt.sheenColorMapUv:"",dt.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+dt.sheenRoughnessMapUv:"",dt.specularMapUv?"#define SPECULARMAP_UV "+dt.specularMapUv:"",dt.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+dt.specularColorMapUv:"",dt.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+dt.specularIntensityMapUv:"",dt.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+dt.transmissionMapUv:"",dt.thicknessMapUv?"#define THICKNESSMAP_UV "+dt.thicknessMapUv:"",dt.vertexTangents&&dt.flatShading===!1?"#define USE_TANGENT":"",dt.vertexColors?"#define USE_COLOR":"",dt.vertexAlphas?"#define USE_COLOR_ALPHA":"",dt.vertexUv1s?"#define USE_UV1":"",dt.vertexUv2s?"#define USE_UV2":"",dt.vertexUv3s?"#define USE_UV3":"",dt.pointsUvs?"#define USE_POINTS_UV":"",dt.flatShading?"#define FLAT_SHADED":"",dt.skinning?"#define USE_SKINNING":"",dt.morphTargets?"#define USE_MORPHTARGETS":"",dt.morphNormals&&dt.flatShading===!1?"#define USE_MORPHNORMALS":"",dt.morphColors?"#define USE_MORPHCOLORS":"",dt.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+dt.morphTextureStride:"",dt.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+dt.morphTargetsCount:"",dt.doubleSided?"#define DOUBLE_SIDED":"",dt.flipSided?"#define FLIP_SIDED":"",dt.shadowMapEnabled?"#define USE_SHADOWMAP":"",dt.shadowMapEnabled?"#define "+xt:"",dt.sizeAttenuation?"#define USE_SIZEATTENUATION":"",dt.numLightProbes>0?"#define USE_LIGHT_PROBES":"",dt.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",dt.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Sr).join(`
`),Et=[uh(dt),"#define SHADER_TYPE "+dt.shaderType,"#define SHADER_NAME "+dt.shaderName,Rt,dt.useFog&&dt.fog?"#define USE_FOG":"",dt.useFog&&dt.fogExp2?"#define FOG_EXP2":"",dt.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",dt.map?"#define USE_MAP":"",dt.matcap?"#define USE_MATCAP":"",dt.envMap?"#define USE_ENVMAP":"",dt.envMap?"#define "+vt:"",dt.envMap?"#define "+yt:"",dt.envMap?"#define "+Mt:"",St?"#define CUBEUV_TEXEL_WIDTH "+St.texelWidth:"",St?"#define CUBEUV_TEXEL_HEIGHT "+St.texelHeight:"",St?"#define CUBEUV_MAX_MIP "+St.maxMip+".0":"",dt.lightMap?"#define USE_LIGHTMAP":"",dt.aoMap?"#define USE_AOMAP":"",dt.bumpMap?"#define USE_BUMPMAP":"",dt.normalMap?"#define USE_NORMALMAP":"",dt.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",dt.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",dt.emissiveMap?"#define USE_EMISSIVEMAP":"",dt.anisotropy?"#define USE_ANISOTROPY":"",dt.anisotropyMap?"#define USE_ANISOTROPYMAP":"",dt.clearcoat?"#define USE_CLEARCOAT":"",dt.clearcoatMap?"#define USE_CLEARCOATMAP":"",dt.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",dt.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",dt.dispersion?"#define USE_DISPERSION":"",dt.iridescence?"#define USE_IRIDESCENCE":"",dt.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",dt.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",dt.specularMap?"#define USE_SPECULARMAP":"",dt.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",dt.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",dt.roughnessMap?"#define USE_ROUGHNESSMAP":"",dt.metalnessMap?"#define USE_METALNESSMAP":"",dt.alphaMap?"#define USE_ALPHAMAP":"",dt.alphaTest?"#define USE_ALPHATEST":"",dt.alphaHash?"#define USE_ALPHAHASH":"",dt.sheen?"#define USE_SHEEN":"",dt.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",dt.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",dt.transmission?"#define USE_TRANSMISSION":"",dt.transmissionMap?"#define USE_TRANSMISSIONMAP":"",dt.thicknessMap?"#define USE_THICKNESSMAP":"",dt.vertexTangents&&dt.flatShading===!1?"#define USE_TANGENT":"",dt.vertexColors||dt.instancingColor||dt.batchingColor?"#define USE_COLOR":"",dt.vertexAlphas?"#define USE_COLOR_ALPHA":"",dt.vertexUv1s?"#define USE_UV1":"",dt.vertexUv2s?"#define USE_UV2":"",dt.vertexUv3s?"#define USE_UV3":"",dt.pointsUvs?"#define USE_POINTS_UV":"",dt.gradientMap?"#define USE_GRADIENTMAP":"",dt.flatShading?"#define FLAT_SHADED":"",dt.doubleSided?"#define DOUBLE_SIDED":"",dt.flipSided?"#define FLIP_SIDED":"",dt.shadowMapEnabled?"#define USE_SHADOWMAP":"",dt.shadowMapEnabled?"#define "+xt:"",dt.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",dt.numLightProbes>0?"#define USE_LIGHT_PROBES":"",dt.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",dt.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",dt.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",dt.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",dt.toneMapping!==ss?"#define TONE_MAPPING":"",dt.toneMapping!==ss?Xn.tonemapping_pars_fragment:"",dt.toneMapping!==ss?Tm("toneMapping",dt.toneMapping):"",dt.dithering?"#define DITHERING":"",dt.opaque?"#define OPAQUE":"",Xn.colorspace_pars_fragment,Em("linearToOutputTexel",dt.outputColorSpace),Am(),dt.useDepthPacking?"#define DEPTH_PACKING "+dt.depthPacking:"",`
`].filter(Sr).join(`
`);if(gt=Qo(gt),gt=lh(gt,dt),gt=ch(gt,dt),_t=Qo(_t),_t=lh(_t,dt),_t=ch(_t,dt),gt=hh(gt),_t=hh(_t),dt.isRawShaderMaterial!==!0)Ot=`#version 300 es
`,bt=[Tt,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+bt,Et=["#define varying in",dt.glslVersion===To?"":"layout(location = 0) out highp vec4 pc_fragColor;",dt.glslVersion===To?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+Et;let It=Ot+bt+gt,Ut=Ot+Et+_t,Ht=rh(pt,pt.VERTEX_SHADER,It),Ft=rh(pt,pt.FRAGMENT_SHADER,Ut);if(pt.attachShader(Ct,Ht),pt.attachShader(Ct,Ft),dt.index0AttributeName!==void 0)pt.bindAttribLocation(Ct,0,dt.index0AttributeName);else if(dt.morphTargets===!0)pt.bindAttribLocation(Ct,0,"position");pt.linkProgram(Ct);function kt(Bt){if(ht.debug.checkShaderErrors){let Jt=pt.getProgramInfoLog(Ct)||"",Qt=pt.getShaderInfoLog(Ht)||"",Zt=pt.getShaderInfoLog(Ft)||"",sn=Jt.trim(),jt=Qt.trim(),on=Zt.trim(),$t=!0,mn=!0;if(pt.getProgramParameter(Ct,pt.LINK_STATUS)===!1)if($t=!1,typeof ht.debug.onShaderError==="function")ht.debug.onShaderError(pt,Ct,Ht,Ft);else{let yn=oh(pt,Ht,"vertex"),Bn=oh(pt,Ft,"fragment");console.error("THREE.WebGLProgram: Shader Error "+pt.getError()+" - VALIDATE_STATUS "+pt.getProgramParameter(Ct,pt.VALIDATE_STATUS)+`

Material Name: `+Bt.name+`
Material Type: `+Bt.type+`

Program Info Log: `+sn+`
`+yn+`
`+Bn)}else if(sn!=="")console.warn("THREE.WebGLProgram: Program Info Log:",sn);else if(jt===""||on==="")mn=!1;if(mn)Bt.diagnostics={runnable:$t,programLog:sn,vertexShader:{log:jt,prefix:bt},fragmentShader:{log:on,prefix:Et}}}pt.deleteShader(Ht),pt.deleteShader(Ft),Yt=new br(pt,Ct),Lt=Cm(pt,Ct)}let Yt;this.getUniforms=function(){if(Yt===void 0)kt(this);return Yt};let Lt;this.getAttributes=function(){if(Lt===void 0)kt(this);return Lt};let Pt=dt.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(Pt===!1)Pt=pt.getProgramParameter(Ct,ym);return Pt},this.destroy=function(){ft.releaseStatesOfProgram(this),pt.deleteProgram(Ct),this.program=void 0},this.type=dt.shaderType,this.name=dt.shaderName,this.id=Mm++,this.cacheKey=ut,this.usedTimes=1,this.program=Ct,this.vertexShader=Ht,this.fragmentShader=Ft,this}var Hm=0;class bh{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(ht){let{vertexShader:ut,fragmentShader:dt}=ht,ft=this._getShaderStage(ut),pt=this._getShaderStage(dt),mt=this._getShaderCacheForMaterial(ht);if(mt.has(ft)===!1)mt.add(ft),ft.usedTimes++;if(mt.has(pt)===!1)mt.add(pt),pt.usedTimes++;return this}remove(ht){let ut=this.materialCache.get(ht);for(let dt of ut)if(dt.usedTimes--,dt.usedTimes===0)this.shaderCache.delete(dt.code);return this.materialCache.delete(ht),this}getVertexShaderID(ht){return this._getShaderStage(ht.vertexShader).id}getFragmentShaderID(ht){return this._getShaderStage(ht.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(ht){let ut=this.materialCache,dt=ut.get(ht);if(dt===void 0)dt=new Set,ut.set(ht,dt);return dt}_getShaderStage(ht){let ut=this.shaderCache,dt=ut.get(ht);if(dt===void 0)dt=new Eh(ht),ut.set(ht,dt);return dt}}class Eh{constructor(ht){this.id=Hm++,this.code=ht,this.usedTimes=0}}function Gm(ht,ut,dt,ft,pt,mt,gt){let _t=new vr,xt=new bh,vt=new Set,yt=[],{logarithmicDepthBuffer:Mt,vertexTextures:St,precision:Tt}=pt,Rt={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function Ct(Lt){if(vt.add(Lt),Lt===0)return"uv";return`uv${Lt}`}function bt(Lt,Pt,Bt,Jt,Qt){let Zt=Jt.fog,sn=Qt.geometry,jt=Lt.isMeshStandardMaterial?Jt.environment:null,on=(Lt.isMeshStandardMaterial?dt:ut).get(Lt.envMap||jt),$t=!!on&&on.mapping===mr?on.image.height:null,mn=Rt[Lt.type];if(Lt.precision!==null){if(Tt=pt.getMaxPrecision(Lt.precision),Tt!==Lt.precision)console.warn("THREE.WebGLProgram.getParameters:",Lt.precision,"not supported, using",Tt,"instead.")}let yn=sn.morphAttributes.position||sn.morphAttributes.normal||sn.morphAttributes.color,Bn=yn!==void 0?yn.length:0,Jn=0;if(sn.morphAttributes.position!==void 0)Jn=1;if(sn.morphAttributes.normal!==void 0)Jn=2;if(sn.morphAttributes.color!==void 0)Jn=3;let di,$n,en,pn;if(mn){let ti=Zi[mn];di=ti.vertexShader,$n=ti.fragmentShader}else di=Lt.vertexShader,$n=Lt.fragmentShader,xt.update(Lt),en=xt.getVertexShaderID(Lt),pn=xt.getFragmentShaderID(Lt);let un=ht.getRenderTarget(),Rn=ht.state.buffers.depth.getReversed(),kn=Qt.isInstancedMesh===!0,Hn=Qt.isBatchedMesh===!0,_i=!!Lt.map,Nt=!!Lt.matcap,ai=!!on,Vn=!!Lt.aoMap,zn=!!Lt.lightMap,An=!!Lt.bumpMap,oi=!!Lt.normalMap,Pn=!!Lt.displacementMap,Un=!!Lt.emissiveMap,yi=!!Lt.metalnessMap,xi=!!Lt.roughnessMap,fi=Lt.anisotropy>0,Dt=Lt.clearcoat>0,At=Lt.dispersion>0,Wt=Lt.iridescence>0,tn=Lt.sheen>0,rn=Lt.transmission>0,Kt=fi&&!!Lt.anisotropyMap,Sn=Dt&&!!Lt.clearcoatMap,hn=Dt&&!!Lt.clearcoatNormalMap,wn=Dt&&!!Lt.clearcoatRoughnessMap,Fn=Wt&&!!Lt.iridescenceMap,cn=Wt&&!!Lt.iridescenceThicknessMap,xn=tn&&!!Lt.sheenColorMap,Cn=tn&&!!Lt.sheenRoughnessMap,In=!!Lt.specularMap,vn=!!Lt.specularColorMap,qn=!!Lt.specularIntensityMap,zt=rn&&!!Lt.transmissionMap,gn=rn&&!!Lt.thicknessMap,dn=!!Lt.gradientMap,bn=!!Lt.alphaMap,an=Lt.alphaTest>0,nn=!!Lt.alphaHash,Tn=!!Lt.extensions,Gn=ss;if(Lt.toneMapped){if(un===null||un.isXRRenderTarget===!0)Gn=ht.toneMapping}let ni={shaderID:mn,shaderType:Lt.type,shaderName:Lt.name,vertexShader:di,fragmentShader:$n,defines:Lt.defines,customVertexShaderID:en,customFragmentShaderID:pn,isRawShaderMaterial:Lt.isRawShaderMaterial===!0,glslVersion:Lt.glslVersion,precision:Tt,batching:Hn,batchingColor:Hn&&Qt._colorsTexture!==null,instancing:kn,instancingColor:kn&&Qt.instanceColor!==null,instancingMorph:kn&&Qt.morphTexture!==null,supportsVertexTextures:St,outputColorSpace:un===null?ht.outputColorSpace:un.isXRRenderTarget===!0?un.texture.colorSpace:A,alphaToCoverage:!!Lt.alphaToCoverage,map:_i,matcap:Nt,envMap:ai,envMapMode:ai&&on.mapping,envMapCubeUVHeight:$t,aoMap:Vn,lightMap:zn,bumpMap:An,normalMap:oi,displacementMap:St&&Pn,emissiveMap:Un,normalMapObjectSpace:oi&&Lt.normalMapType===wc,normalMapTangentSpace:oi&&Lt.normalMapType===Ac,metalnessMap:yi,roughnessMap:xi,anisotropy:fi,anisotropyMap:Kt,clearcoat:Dt,clearcoatMap:Sn,clearcoatNormalMap:hn,clearcoatRoughnessMap:wn,dispersion:At,iridescence:Wt,iridescenceMap:Fn,iridescenceThicknessMap:cn,sheen:tn,sheenColorMap:xn,sheenRoughnessMap:Cn,specularMap:In,specularColorMap:vn,specularIntensityMap:qn,transmission:rn,transmissionMap:zt,thicknessMap:gn,gradientMap:dn,opaque:Lt.transparent===!1&&Lt.blending===fr&&Lt.alphaToCoverage===!1,alphaMap:bn,alphaTest:an,alphaHash:nn,combine:Lt.combine,mapUv:_i&&Ct(Lt.map.channel),aoMapUv:Vn&&Ct(Lt.aoMap.channel),lightMapUv:zn&&Ct(Lt.lightMap.channel),bumpMapUv:An&&Ct(Lt.bumpMap.channel),normalMapUv:oi&&Ct(Lt.normalMap.channel),displacementMapUv:Pn&&Ct(Lt.displacementMap.channel),emissiveMapUv:Un&&Ct(Lt.emissiveMap.channel),metalnessMapUv:yi&&Ct(Lt.metalnessMap.channel),roughnessMapUv:xi&&Ct(Lt.roughnessMap.channel),anisotropyMapUv:Kt&&Ct(Lt.anisotropyMap.channel),clearcoatMapUv:Sn&&Ct(Lt.clearcoatMap.channel),clearcoatNormalMapUv:hn&&Ct(Lt.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wn&&Ct(Lt.clearcoatRoughnessMap.channel),iridescenceMapUv:Fn&&Ct(Lt.iridescenceMap.channel),iridescenceThicknessMapUv:cn&&Ct(Lt.iridescenceThicknessMap.channel),sheenColorMapUv:xn&&Ct(Lt.sheenColorMap.channel),sheenRoughnessMapUv:Cn&&Ct(Lt.sheenRoughnessMap.channel),specularMapUv:In&&Ct(Lt.specularMap.channel),specularColorMapUv:vn&&Ct(Lt.specularColorMap.channel),specularIntensityMapUv:qn&&Ct(Lt.specularIntensityMap.channel),transmissionMapUv:zt&&Ct(Lt.transmissionMap.channel),thicknessMapUv:gn&&Ct(Lt.thicknessMap.channel),alphaMapUv:bn&&Ct(Lt.alphaMap.channel),vertexTangents:!!sn.attributes.tangent&&(oi||fi),vertexColors:Lt.vertexColors,vertexAlphas:Lt.vertexColors===!0&&!!sn.attributes.color&&sn.attributes.color.itemSize===4,pointsUvs:Qt.isPoints===!0&&!!sn.attributes.uv&&(_i||bn),fog:!!Zt,useFog:Lt.fog===!0,fogExp2:!!Zt&&Zt.isFogExp2,flatShading:Lt.flatShading===!0&&Lt.wireframe===!1,sizeAttenuation:Lt.sizeAttenuation===!0,logarithmicDepthBuffer:Mt,reversedDepthBuffer:Rn,skinning:Qt.isSkinnedMesh===!0,morphTargets:sn.morphAttributes.position!==void 0,morphNormals:sn.morphAttributes.normal!==void 0,morphColors:sn.morphAttributes.color!==void 0,morphTargetsCount:Bn,morphTextureStride:Jn,numDirLights:Pt.directional.length,numPointLights:Pt.point.length,numSpotLights:Pt.spot.length,numSpotLightMaps:Pt.spotLightMap.length,numRectAreaLights:Pt.rectArea.length,numHemiLights:Pt.hemi.length,numDirLightShadows:Pt.directionalShadowMap.length,numPointLightShadows:Pt.pointShadowMap.length,numSpotLightShadows:Pt.spotShadowMap.length,numSpotLightShadowsWithMaps:Pt.numSpotLightShadowsWithMaps,numLightProbes:Pt.numLightProbes,numClippingPlanes:gt.numPlanes,numClipIntersection:gt.numIntersection,dithering:Lt.dithering,shadowMapEnabled:ht.shadowMap.enabled&&Bt.length>0,shadowMapType:ht.shadowMap.type,toneMapping:Gn,decodeVideoTexture:_i&&Lt.map.isVideoTexture===!0&&r.getTransfer(Lt.map.colorSpace)===si,decodeVideoTextureEmissive:Un&&Lt.emissiveMap.isVideoTexture===!0&&r.getTransfer(Lt.emissiveMap.colorSpace)===si,premultipliedAlpha:Lt.premultipliedAlpha,doubleSided:Lt.side===x,flipSided:Lt.side===Pi,useDepthPacking:Lt.depthPacking>=0,depthPacking:Lt.depthPacking||0,index0AttributeName:Lt.index0AttributeName,extensionClipCullDistance:Tn&&Lt.extensions.clipCullDistance===!0&&ft.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tn&&Lt.extensions.multiDraw===!0||Hn)&&ft.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:ft.has("KHR_parallel_shader_compile"),customProgramCacheKey:Lt.customProgramCacheKey()};return ni.vertexUv1s=vt.has(1),ni.vertexUv2s=vt.has(2),ni.vertexUv3s=vt.has(3),vt.clear(),ni}function Et(Lt){let Pt=[];if(Lt.shaderID)Pt.push(Lt.shaderID);else Pt.push(Lt.customVertexShaderID),Pt.push(Lt.customFragmentShaderID);if(Lt.defines!==void 0)for(let Bt in Lt.defines)Pt.push(Bt),Pt.push(Lt.defines[Bt]);if(Lt.isRawShaderMaterial===!1)Ot(Pt,Lt),It(Pt,Lt),Pt.push(ht.outputColorSpace);return Pt.push(Lt.customProgramCacheKey),Pt.join()}function Ot(Lt,Pt){Lt.push(Pt.precision),Lt.push(Pt.outputColorSpace),Lt.push(Pt.envMapMode),Lt.push(Pt.envMapCubeUVHeight),Lt.push(Pt.mapUv),Lt.push(Pt.alphaMapUv),Lt.push(Pt.lightMapUv),Lt.push(Pt.aoMapUv),Lt.push(Pt.bumpMapUv),Lt.push(Pt.normalMapUv),Lt.push(Pt.displacementMapUv),Lt.push(Pt.emissiveMapUv),Lt.push(Pt.metalnessMapUv),Lt.push(Pt.roughnessMapUv),Lt.push(Pt.anisotropyMapUv),Lt.push(Pt.clearcoatMapUv),Lt.push(Pt.clearcoatNormalMapUv),Lt.push(Pt.clearcoatRoughnessMapUv),Lt.push(Pt.iridescenceMapUv),Lt.push(Pt.iridescenceThicknessMapUv),Lt.push(Pt.sheenColorMapUv),Lt.push(Pt.sheenRoughnessMapUv),Lt.push(Pt.specularMapUv),Lt.push(Pt.specularColorMapUv),Lt.push(Pt.specularIntensityMapUv),Lt.push(Pt.transmissionMapUv),Lt.push(Pt.thicknessMapUv),Lt.push(Pt.combine),Lt.push(Pt.fogExp2),Lt.push(Pt.sizeAttenuation),Lt.push(Pt.morphTargetsCount),Lt.push(Pt.morphAttributeCount),Lt.push(Pt.numDirLights),Lt.push(Pt.numPointLights),Lt.push(Pt.numSpotLights),Lt.push(Pt.numSpotLightMaps),Lt.push(Pt.numHemiLights),Lt.push(Pt.numRectAreaLights),Lt.push(Pt.numDirLightShadows),Lt.push(Pt.numPointLightShadows),Lt.push(Pt.numSpotLightShadows),Lt.push(Pt.numSpotLightShadowsWithMaps),Lt.push(Pt.numLightProbes),Lt.push(Pt.shadowMapType),Lt.push(Pt.toneMapping),Lt.push(Pt.numClippingPlanes),Lt.push(Pt.numClipIntersection),Lt.push(Pt.depthPacking)}function It(Lt,Pt){if(_t.disableAll(),Pt.supportsVertexTextures)_t.enable(0);if(Pt.instancing)_t.enable(1);if(Pt.instancingColor)_t.enable(2);if(Pt.instancingMorph)_t.enable(3);if(Pt.matcap)_t.enable(4);if(Pt.envMap)_t.enable(5);if(Pt.normalMapObjectSpace)_t.enable(6);if(Pt.normalMapTangentSpace)_t.enable(7);if(Pt.clearcoat)_t.enable(8);if(Pt.iridescence)_t.enable(9);if(Pt.alphaTest)_t.enable(10);if(Pt.vertexColors)_t.enable(11);if(Pt.vertexAlphas)_t.enable(12);if(Pt.vertexUv1s)_t.enable(13);if(Pt.vertexUv2s)_t.enable(14);if(Pt.vertexUv3s)_t.enable(15);if(Pt.vertexTangents)_t.enable(16);if(Pt.anisotropy)_t.enable(17);if(Pt.alphaHash)_t.enable(18);if(Pt.batching)_t.enable(19);if(Pt.dispersion)_t.enable(20);if(Pt.batchingColor)_t.enable(21);if(Pt.gradientMap)_t.enable(22);if(Lt.push(_t.mask),_t.disableAll(),Pt.fog)_t.enable(0);if(Pt.useFog)_t.enable(1);if(Pt.flatShading)_t.enable(2);if(Pt.logarithmicDepthBuffer)_t.enable(3);if(Pt.reversedDepthBuffer)_t.enable(4);if(Pt.skinning)_t.enable(5);if(Pt.morphTargets)_t.enable(6);if(Pt.morphNormals)_t.enable(7);if(Pt.morphColors)_t.enable(8);if(Pt.premultipliedAlpha)_t.enable(9);if(Pt.shadowMapEnabled)_t.enable(10);if(Pt.doubleSided)_t.enable(11);if(Pt.flipSided)_t.enable(12);if(Pt.useDepthPacking)_t.enable(13);if(Pt.dithering)_t.enable(14);if(Pt.transmission)_t.enable(15);if(Pt.sheen)_t.enable(16);if(Pt.opaque)_t.enable(17);if(Pt.pointsUvs)_t.enable(18);if(Pt.decodeVideoTexture)_t.enable(19);if(Pt.decodeVideoTextureEmissive)_t.enable(20);if(Pt.alphaToCoverage)_t.enable(21);Lt.push(_t.mask)}function Ut(Lt){let Pt=Rt[Lt.type],Bt;if(Pt){let Jt=Zi[Pt];Bt=Bc.clone(Jt.uniforms)}else Bt=Lt.uniforms;return Bt}function Ht(Lt,Pt){let Bt;for(let Jt=0,Qt=yt.length;Jt<Qt;Jt++){let Zt=yt[Jt];if(Zt.cacheKey===Pt){Bt=Zt,++Bt.usedTimes;break}}if(Bt===void 0)Bt=new km(ht,Pt,Lt,mt),yt.push(Bt);return Bt}function Ft(Lt){if(--Lt.usedTimes===0){let Pt=yt.indexOf(Lt);yt[Pt]=yt[yt.length-1],yt.pop(),Lt.destroy()}}function kt(Lt){xt.remove(Lt)}function Yt(){xt.dispose()}return{getParameters:bt,getProgramCacheKey:Et,getUniforms:Ut,acquireProgram:Ht,releaseProgram:Ft,releaseShaderCache:kt,programs:yt,dispose:Yt}}function Vm(){let ht=new WeakMap;function ut(gt){return ht.has(gt)}function dt(gt){let _t=ht.get(gt);if(_t===void 0)_t={},ht.set(gt,_t);return _t}function ft(gt){ht.delete(gt)}function pt(gt,_t,xt){ht.get(gt)[_t]=xt}function mt(){ht=new WeakMap}return{has:ut,get:dt,remove:ft,update:pt,dispose:mt}}function Wm(ht,ut){if(ht.groupOrder!==ut.groupOrder)return ht.groupOrder-ut.groupOrder;else if(ht.renderOrder!==ut.renderOrder)return ht.renderOrder-ut.renderOrder;else if(ht.material.id!==ut.material.id)return ht.material.id-ut.material.id;else if(ht.z!==ut.z)return ht.z-ut.z;else return ht.id-ut.id}function dh(ht,ut){if(ht.groupOrder!==ut.groupOrder)return ht.groupOrder-ut.groupOrder;else if(ht.renderOrder!==ut.renderOrder)return ht.renderOrder-ut.renderOrder;else if(ht.z!==ut.z)return ut.z-ht.z;else return ht.id-ut.id}function fh(){let ht=[],ut=0,dt=[],ft=[],pt=[];function mt(){ut=0,dt.length=0,ft.length=0,pt.length=0}function gt(Mt,St,Tt,Rt,Ct,bt){let Et=ht[ut];if(Et===void 0)Et={id:Mt.id,object:Mt,geometry:St,material:Tt,groupOrder:Rt,renderOrder:Mt.renderOrder,z:Ct,group:bt},ht[ut]=Et;else Et.id=Mt.id,Et.object=Mt,Et.geometry=St,Et.material=Tt,Et.groupOrder=Rt,Et.renderOrder=Mt.renderOrder,Et.z=Ct,Et.group=bt;return ut++,Et}function _t(Mt,St,Tt,Rt,Ct,bt){let Et=gt(Mt,St,Tt,Rt,Ct,bt);if(Tt.transmission>0)ft.push(Et);else if(Tt.transparent===!0)pt.push(Et);else dt.push(Et)}function xt(Mt,St,Tt,Rt,Ct,bt){let Et=gt(Mt,St,Tt,Rt,Ct,bt);if(Tt.transmission>0)ft.unshift(Et);else if(Tt.transparent===!0)pt.unshift(Et);else dt.unshift(Et)}function vt(Mt,St){if(dt.length>1)dt.sort(Mt||Wm);if(ft.length>1)ft.sort(St||dh);if(pt.length>1)pt.sort(St||dh)}function yt(){for(let Mt=ut,St=ht.length;Mt<St;Mt++){let Tt=ht[Mt];if(Tt.id===null)break;Tt.id=null,Tt.object=null,Tt.geometry=null,Tt.material=null,Tt.group=null}}return{opaque:dt,transmissive:ft,transparent:pt,init:mt,push:_t,unshift:xt,finish:yt,sort:vt}}function Xm(){let ht=new WeakMap;function ut(ft,pt){let mt=ht.get(ft),gt;if(mt===void 0)gt=new fh,ht.set(ft,[gt]);else if(pt>=mt.length)gt=new fh,mt.push(gt);else gt=mt[pt];return gt}function dt(){ht=new WeakMap}return{get:ut,dispose:dt}}function qm(){let ht={};return{get:function(ut){if(ht[ut.id]!==void 0)return ht[ut.id];let dt;switch(ut.type){case"DirectionalLight":dt={direction:new e,color:new n};break;case"SpotLight":dt={position:new e,direction:new e,color:new n,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":dt={position:new e,color:new n,distance:0,decay:0};break;case"HemisphereLight":dt={direction:new e,skyColor:new n,groundColor:new n};break;case"RectAreaLight":dt={color:new n,position:new e,halfWidth:new e,halfHeight:new e};break}return ht[ut.id]=dt,dt}}}function Ym(){let ht={};return{get:function(ut){if(ht[ut.id]!==void 0)return ht[ut.id];let dt;switch(ut.type){case"DirectionalLight":dt={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new s};break;case"SpotLight":dt={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new s};break;case"PointLight":dt={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new s,shadowCameraNear:1,shadowCameraFar:1000};break}return ht[ut.id]=dt,dt}}}var Zm=0;function Jm(ht,ut){return(ut.castShadow?2:0)-(ht.castShadow?2:0)+(ut.map?1:0)-(ht.map?1:0)}function $m(ht){let ut=new qm,dt=Ym(),ft={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let vt=0;vt<9;vt++)ft.probe.push(new e);let pt=new e,mt=new i,gt=new i;function _t(vt){let yt=0,Mt=0,St=0;for(let Lt=0;Lt<9;Lt++)ft.probe[Lt].set(0,0,0);let Tt=0,Rt=0,Ct=0,bt=0,Et=0,Ot=0,It=0,Ut=0,Ht=0,Ft=0,kt=0;vt.sort(Jm);for(let Lt=0,Pt=vt.length;Lt<Pt;Lt++){let Bt=vt[Lt],{color:Jt,intensity:Qt,distance:Zt}=Bt,sn=Bt.shadow&&Bt.shadow.map?Bt.shadow.map.texture:null;if(Bt.isAmbientLight)yt+=Jt.r*Qt,Mt+=Jt.g*Qt,St+=Jt.b*Qt;else if(Bt.isLightProbe){for(let jt=0;jt<9;jt++)ft.probe[jt].addScaledVector(Bt.sh.coefficients[jt],Qt);kt++}else if(Bt.isDirectionalLight){let jt=ut.get(Bt);if(jt.color.copy(Bt.color).multiplyScalar(Bt.intensity),Bt.castShadow){let on=Bt.shadow,$t=dt.get(Bt);$t.shadowIntensity=on.intensity,$t.shadowBias=on.bias,$t.shadowNormalBias=on.normalBias,$t.shadowRadius=on.radius,$t.shadowMapSize=on.mapSize,ft.directionalShadow[Tt]=$t,ft.directionalShadowMap[Tt]=sn,ft.directionalShadowMatrix[Tt]=Bt.shadow.matrix,Ot++}ft.directional[Tt]=jt,Tt++}else if(Bt.isSpotLight){let jt=ut.get(Bt);jt.position.setFromMatrixPosition(Bt.matrixWorld),jt.color.copy(Jt).multiplyScalar(Qt),jt.distance=Zt,jt.coneCos=Math.cos(Bt.angle),jt.penumbraCos=Math.cos(Bt.angle*(1-Bt.penumbra)),jt.decay=Bt.decay,ft.spot[Ct]=jt;let on=Bt.shadow;if(Bt.map){if(ft.spotLightMap[Ht]=Bt.map,Ht++,on.updateMatrices(Bt),Bt.castShadow)Ft++}if(ft.spotLightMatrix[Ct]=on.matrix,Bt.castShadow){let $t=dt.get(Bt);$t.shadowIntensity=on.intensity,$t.shadowBias=on.bias,$t.shadowNormalBias=on.normalBias,$t.shadowRadius=on.radius,$t.shadowMapSize=on.mapSize,ft.spotShadow[Ct]=$t,ft.spotShadowMap[Ct]=sn,Ut++}Ct++}else if(Bt.isRectAreaLight){let jt=ut.get(Bt);jt.color.copy(Jt).multiplyScalar(Qt),jt.halfWidth.set(Bt.width*0.5,0,0),jt.halfHeight.set(0,Bt.height*0.5,0),ft.rectArea[bt]=jt,bt++}else if(Bt.isPointLight){let jt=ut.get(Bt);if(jt.color.copy(Bt.color).multiplyScalar(Bt.intensity),jt.distance=Bt.distance,jt.decay=Bt.decay,Bt.castShadow){let on=Bt.shadow,$t=dt.get(Bt);$t.shadowIntensity=on.intensity,$t.shadowBias=on.bias,$t.shadowNormalBias=on.normalBias,$t.shadowRadius=on.radius,$t.shadowMapSize=on.mapSize,$t.shadowCameraNear=on.camera.near,$t.shadowCameraFar=on.camera.far,ft.pointShadow[Rt]=$t,ft.pointShadowMap[Rt]=sn,ft.pointShadowMatrix[Rt]=Bt.shadow.matrix,It++}ft.point[Rt]=jt,Rt++}else if(Bt.isHemisphereLight){let jt=ut.get(Bt);jt.skyColor.copy(Bt.color).multiplyScalar(Qt),jt.groundColor.copy(Bt.groundColor).multiplyScalar(Qt),ft.hemi[Et]=jt,Et++}}if(bt>0)if(ht.has("OES_texture_float_linear")===!0)ft.rectAreaLTC1=fn.LTC_FLOAT_1,ft.rectAreaLTC2=fn.LTC_FLOAT_2;else ft.rectAreaLTC1=fn.LTC_HALF_1,ft.rectAreaLTC2=fn.LTC_HALF_2;ft.ambient[0]=yt,ft.ambient[1]=Mt,ft.ambient[2]=St;let Yt=ft.hash;if(Yt.directionalLength!==Tt||Yt.pointLength!==Rt||Yt.spotLength!==Ct||Yt.rectAreaLength!==bt||Yt.hemiLength!==Et||Yt.numDirectionalShadows!==Ot||Yt.numPointShadows!==It||Yt.numSpotShadows!==Ut||Yt.numSpotMaps!==Ht||Yt.numLightProbes!==kt)ft.directional.length=Tt,ft.spot.length=Ct,ft.rectArea.length=bt,ft.point.length=Rt,ft.hemi.length=Et,ft.directionalShadow.length=Ot,ft.directionalShadowMap.length=Ot,ft.pointShadow.length=It,ft.pointShadowMap.length=It,ft.spotShadow.length=Ut,ft.spotShadowMap.length=Ut,ft.directionalShadowMatrix.length=Ot,ft.pointShadowMatrix.length=It,ft.spotLightMatrix.length=Ut+Ht-Ft,ft.spotLightMap.length=Ht,ft.numSpotLightShadowsWithMaps=Ft,ft.numLightProbes=kt,Yt.directionalLength=Tt,Yt.pointLength=Rt,Yt.spotLength=Ct,Yt.rectAreaLength=bt,Yt.hemiLength=Et,Yt.numDirectionalShadows=Ot,Yt.numPointShadows=It,Yt.numSpotShadows=Ut,Yt.numSpotMaps=Ht,Yt.numLightProbes=kt,ft.version=Zm++}function xt(vt,yt){let Mt=0,St=0,Tt=0,Rt=0,Ct=0,bt=yt.matrixWorldInverse;for(let Et=0,Ot=vt.length;Et<Ot;Et++){let It=vt[Et];if(It.isDirectionalLight){let Ut=ft.directional[Mt];Ut.direction.setFromMatrixPosition(It.matrixWorld),pt.setFromMatrixPosition(It.target.matrixWorld),Ut.direction.sub(pt),Ut.direction.transformDirection(bt),Mt++}else if(It.isSpotLight){let Ut=ft.spot[Tt];Ut.position.setFromMatrixPosition(It.matrixWorld),Ut.position.applyMatrix4(bt),Ut.direction.setFromMatrixPosition(It.matrixWorld),pt.setFromMatrixPosition(It.target.matrixWorld),Ut.direction.sub(pt),Ut.direction.transformDirection(bt),Tt++}else if(It.isRectAreaLight){let Ut=ft.rectArea[Rt];Ut.position.setFromMatrixPosition(It.matrixWorld),Ut.position.applyMatrix4(bt),gt.identity(),mt.copy(It.matrixWorld),mt.premultiply(bt),gt.extractRotation(mt),Ut.halfWidth.set(It.width*0.5,0,0),Ut.halfHeight.set(0,It.height*0.5,0),Ut.halfWidth.applyMatrix4(gt),Ut.halfHeight.applyMatrix4(gt),Rt++}else if(It.isPointLight){let Ut=ft.point[St];Ut.position.setFromMatrixPosition(It.matrixWorld),Ut.position.applyMatrix4(bt),St++}else if(It.isHemisphereLight){let Ut=ft.hemi[Ct];Ut.direction.setFromMatrixPosition(It.matrixWorld),Ut.direction.transformDirection(bt),Ct++}}}return{setup:_t,setupView:xt,state:ft}}function ph(ht){let ut=new $m(ht),dt=[],ft=[];function pt(yt){vt.camera=yt,dt.length=0,ft.length=0}function mt(yt){dt.push(yt)}function gt(yt){ft.push(yt)}function _t(){ut.setup(dt)}function xt(yt){ut.setupView(dt,yt)}let vt={lightsArray:dt,shadowsArray:ft,camera:null,lights:ut,transmissionRenderTarget:{}};return{init:pt,state:vt,setupLights:_t,setupLightsView:xt,pushLight:mt,pushShadow:gt}}function Km(ht){let ut=new WeakMap;function dt(pt,mt=0){let gt=ut.get(pt),_t;if(gt===void 0)_t=new ph(ht),ut.set(pt,[_t]);else if(mt>=gt.length)_t=new ph(ht),gt.push(_t);else _t=gt[mt];return _t}function ft(){ut=new WeakMap}return{get:dt,dispose:ft}}var Qm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function tg(ht,ut,dt){let ft=new Mr,pt=new s,mt=new s,gt=new Qn,_t=new Uo({depthPacking:Tc}),xt=new No,vt={},yt=dt.maxTextureSize,Mt={[G]:Pi,[Pi]:G,[x]:x},St=new Yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new s},radius:{value:4}},vertexShader:Qm,fragmentShader:jm}),Tt=St.clone();Tt.defines.HORIZONTAL_PASS=1;let Rt=new m;Rt.setAttribute("position",new p(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let Ct=new t(Rt,St),bt=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qa;let Et=this.type;this.render=function(Ft,kt,Yt){if(bt.enabled===!1)return;if(bt.autoUpdate===!1&&bt.needsUpdate===!1)return;if(Ft.length===0)return;let Lt=ht.getRenderTarget(),Pt=ht.getActiveCubeFace(),Bt=ht.getActiveMipmapLevel(),Jt=ht.state;if(Jt.setBlending(ds),Jt.buffers.depth.getReversed()===!0)Jt.buffers.color.setClear(0,0,0,0);else Jt.buffers.color.setClear(1,1,1,1);Jt.buffers.depth.setTest(!0),Jt.setScissorTest(!1);let Qt=Et!==qi&&this.type===qi,Zt=Et===qi&&this.type!==qi;for(let sn=0,jt=Ft.length;sn<jt;sn++){let on=Ft[sn],$t=on.shadow;if($t===void 0){console.warn("THREE.WebGLShadowMap:",on,"has no shadow.");continue}if($t.autoUpdate===!1&&$t.needsUpdate===!1)continue;pt.copy($t.mapSize);let mn=$t.getFrameExtents();if(pt.multiply(mn),mt.copy($t.mapSize),pt.x>yt||pt.y>yt){if(pt.x>yt)mt.x=Math.floor(yt/mn.x),pt.x=mt.x*mn.x,$t.mapSize.x=mt.x;if(pt.y>yt)mt.y=Math.floor(yt/mn.y),pt.y=mt.y*mn.y,$t.mapSize.y=mt.y}if($t.map===null||Qt===!0||Zt===!0){let Bn=this.type!==qi?{minFilter:C,magFilter:C}:{};if($t.map!==null)$t.map.dispose();$t.map=new rs(pt.x,pt.y,Bn),$t.map.texture.name=on.name+".shadowMap",$t.camera.updateProjectionMatrix()}ht.setRenderTarget($t.map),ht.clear();let yn=$t.getViewportCount();for(let Bn=0;Bn<yn;Bn++){let Jn=$t.getViewport(Bn);gt.set(mt.x*Jn.x,mt.y*Jn.y,mt.x*Jn.z,mt.y*Jn.w),Jt.viewport(gt),$t.updateMatrices(on,Bn),ft=$t.getFrustum(),Ut(kt,Yt,$t.camera,on,this.type)}if($t.isPointLightShadow!==!0&&this.type===qi)Ot($t,Yt);$t.needsUpdate=!1}Et=this.type,bt.needsUpdate=!1,ht.setRenderTarget(Lt,Pt,Bt)};function Ot(Ft,kt){let Yt=ut.update(Ct);if(St.defines.VSM_SAMPLES!==Ft.blurSamples)St.defines.VSM_SAMPLES=Ft.blurSamples,Tt.defines.VSM_SAMPLES=Ft.blurSamples,St.needsUpdate=!0,Tt.needsUpdate=!0;if(Ft.mapPass===null)Ft.mapPass=new rs(pt.x,pt.y);St.uniforms.shadow_pass.value=Ft.map.texture,St.uniforms.resolution.value=Ft.mapSize,St.uniforms.radius.value=Ft.radius,ht.setRenderTarget(Ft.mapPass),ht.clear(),ht.renderBufferDirect(kt,null,Yt,St,Ct,null),Tt.uniforms.shadow_pass.value=Ft.mapPass.texture,Tt.uniforms.resolution.value=Ft.mapSize,Tt.uniforms.radius.value=Ft.radius,ht.setRenderTarget(Ft.map),ht.clear(),ht.renderBufferDirect(kt,null,Yt,Tt,Ct,null)}function It(Ft,kt,Yt,Lt){let Pt=null,Bt=Yt.isPointLight===!0?Ft.customDistanceMaterial:Ft.customDepthMaterial;if(Bt!==void 0)Pt=Bt;else if(Pt=Yt.isPointLight===!0?xt:_t,ht.localClippingEnabled&&kt.clipShadows===!0&&Array.isArray(kt.clippingPlanes)&&kt.clippingPlanes.length!==0||kt.displacementMap&&kt.displacementScale!==0||kt.alphaMap&&kt.alphaTest>0||kt.map&&kt.alphaTest>0||kt.alphaToCoverage===!0){let Jt=Pt.uuid,Qt=kt.uuid,Zt=vt[Jt];if(Zt===void 0)Zt={},vt[Jt]=Zt;let sn=Zt[Qt];if(sn===void 0)sn=Pt.clone(),Zt[Qt]=sn,kt.addEventListener("dispose",Ht);Pt=sn}if(Pt.visible=kt.visible,Pt.wireframe=kt.wireframe,Lt===qi)Pt.side=kt.shadowSide!==null?kt.shadowSide:kt.side;else Pt.side=kt.shadowSide!==null?kt.shadowSide:Mt[kt.side];if(Pt.alphaMap=kt.alphaMap,Pt.alphaTest=kt.alphaToCoverage===!0?0.5:kt.alphaTest,Pt.map=kt.map,Pt.clipShadows=kt.clipShadows,Pt.clippingPlanes=kt.clippingPlanes,Pt.clipIntersection=kt.clipIntersection,Pt.displacementMap=kt.displacementMap,Pt.displacementScale=kt.displacementScale,Pt.displacementBias=kt.displacementBias,Pt.wireframeLinewidth=kt.wireframeLinewidth,Pt.linewidth=kt.linewidth,Yt.isPointLight===!0&&Pt.isMeshDistanceMaterial===!0){let Jt=ht.properties.get(Pt);Jt.light=Yt}return Pt}function Ut(Ft,kt,Yt,Lt,Pt){if(Ft.visible===!1)return;if(Ft.layers.test(kt.layers)&&(Ft.isMesh||Ft.isLine||Ft.isPoints)){if((Ft.castShadow||Ft.receiveShadow&&Pt===qi)&&(!Ft.frustumCulled||ft.intersectsObject(Ft))){Ft.modelViewMatrix.multiplyMatrices(Yt.matrixWorldInverse,Ft.matrixWorld);let Qt=ut.update(Ft),Zt=Ft.material;if(Array.isArray(Zt)){let sn=Qt.groups;for(let jt=0,on=sn.length;jt<on;jt++){let $t=sn[jt],mn=Zt[$t.materialIndex];if(mn&&mn.visible){let yn=It(Ft,mn,Lt,Pt);Ft.onBeforeShadow(ht,Ft,kt,Yt,Qt,yn,$t),ht.renderBufferDirect(Yt,null,Qt,yn,Ft,$t),Ft.onAfterShadow(ht,Ft,kt,Yt,Qt,yn,$t)}}}else if(Zt.visible){let sn=It(Ft,Zt,Lt,Pt);Ft.onBeforeShadow(ht,Ft,kt,Yt,Qt,sn,null),ht.renderBufferDirect(Yt,null,Qt,sn,Ft,null),Ft.onAfterShadow(ht,Ft,kt,Yt,Qt,sn,null)}}}let Jt=Ft.children;for(let Qt=0,Zt=Jt.length;Qt<Zt;Qt++)Ut(Jt[Qt],kt,Yt,Lt,Pt)}function Ht(Ft){Ft.target.removeEventListener("dispose",Ht);for(let Yt in vt){let Lt=vt[Yt],Pt=Ft.target.uuid;if(Pt in Lt)Lt[Pt].dispose(),delete Lt[Pt]}}}var eg={[Qr]:jr,[ta]:ia,[ea]:sa,[pr]:na,[jr]:Qr,[ia]:ta,[sa]:ea,[na]:pr};function ng(ht,ut){function dt(){let zt=!1,gn=new Qn,dn=null,bn=new Qn(0,0,0,0);return{setMask:function(an){if(dn!==an&&!zt)ht.colorMask(an,an,an,an),dn=an},setLocked:function(an){zt=an},setClear:function(an,nn,Tn,Gn,ni){if(ni===!0)an*=Gn,nn*=Gn,Tn*=Gn;if(gn.set(an,nn,Tn,Gn),bn.equals(gn)===!1)ht.clearColor(an,nn,Tn,Gn),bn.copy(gn)},reset:function(){zt=!1,dn=null,bn.set(-1,0,0,0)}}}function ft(){let zt=!1,gn=!1,dn=null,bn=null,an=null;return{setReversed:function(nn){if(gn!==nn){let Tn=ut.get("EXT_clip_control");if(nn)Tn.clipControlEXT(Tn.LOWER_LEFT_EXT,Tn.ZERO_TO_ONE_EXT);else Tn.clipControlEXT(Tn.LOWER_LEFT_EXT,Tn.NEGATIVE_ONE_TO_ONE_EXT);gn=nn;let Gn=an;an=null,this.setClear(Gn)}},getReversed:function(){return gn},setTest:function(nn){if(nn)un(ht.DEPTH_TEST);else Rn(ht.DEPTH_TEST)},setMask:function(nn){if(dn!==nn&&!zt)ht.depthMask(nn),dn=nn},setFunc:function(nn){if(gn)nn=eg[nn];if(bn!==nn){switch(nn){case Qr:ht.depthFunc(ht.NEVER);break;case jr:ht.depthFunc(ht.ALWAYS);break;case ta:ht.depthFunc(ht.LESS);break;case pr:ht.depthFunc(ht.LEQUAL);break;case ea:ht.depthFunc(ht.EQUAL);break;case na:ht.depthFunc(ht.GEQUAL);break;case ia:ht.depthFunc(ht.GREATER);break;case sa:ht.depthFunc(ht.NOTEQUAL);break;default:ht.depthFunc(ht.LEQUAL)}bn=nn}},setLocked:function(nn){zt=nn},setClear:function(nn){if(an!==nn){if(gn)nn=1-nn;ht.clearDepth(nn),an=nn}},reset:function(){zt=!1,dn=null,bn=null,an=null,gn=!1}}}function pt(){let zt=!1,gn=null,dn=null,bn=null,an=null,nn=null,Tn=null,Gn=null,ni=null;return{setTest:function(ti){if(!zt)if(ti)un(ht.STENCIL_TEST);else Rn(ht.STENCIL_TEST)},setMask:function(ti){if(gn!==ti&&!zt)ht.stencilMask(ti),gn=ti},setFunc:function(ti,Vi,Wi){if(dn!==ti||bn!==Vi||an!==Wi)ht.stencilFunc(ti,Vi,Wi),dn=ti,bn=Vi,an=Wi},setOp:function(ti,Vi,Wi){if(nn!==ti||Tn!==Vi||Gn!==Wi)ht.stencilOp(ti,Vi,Wi),nn=ti,Tn=Vi,Gn=Wi},setLocked:function(ti){zt=ti},setClear:function(ti){if(ni!==ti)ht.clearStencil(ti),ni=ti},reset:function(){zt=!1,gn=null,dn=null,bn=null,an=null,nn=null,Tn=null,Gn=null,ni=null}}}let mt=new dt,gt=new ft,_t=new pt,xt=new WeakMap,vt=new WeakMap,yt={},Mt={},St=new WeakMap,Tt=[],Rt=null,Ct=!1,bt=null,Et=null,Ot=null,It=null,Ut=null,Ht=null,Ft=null,kt=new n(0,0,0),Yt=0,Lt=!1,Pt=null,Bt=null,Jt=null,Qt=null,Zt=null,sn=ht.getParameter(ht.MAX_COMBINED_TEXTURE_IMAGE_UNITS),jt=!1,on=0,$t=ht.getParameter(ht.VERSION);if($t.indexOf("WebGL")!==-1)on=parseFloat(/^WebGL (\d)/.exec($t)[1]),jt=on>=1;else if($t.indexOf("OpenGL ES")!==-1)on=parseFloat(/^OpenGL ES (\d)/.exec($t)[1]),jt=on>=2;let mn=null,yn={},Bn=ht.getParameter(ht.SCISSOR_BOX),Jn=ht.getParameter(ht.VIEWPORT),di=new Qn().fromArray(Bn),$n=new Qn().fromArray(Jn);function en(zt,gn,dn,bn){let an=new Uint8Array(4),nn=ht.createTexture();ht.bindTexture(zt,nn),ht.texParameteri(zt,ht.TEXTURE_MIN_FILTER,ht.NEAREST),ht.texParameteri(zt,ht.TEXTURE_MAG_FILTER,ht.NEAREST);for(let Tn=0;Tn<dn;Tn++)if(zt===ht.TEXTURE_3D||zt===ht.TEXTURE_2D_ARRAY)ht.texImage3D(gn,0,ht.RGBA,1,1,bn,0,ht.RGBA,ht.UNSIGNED_BYTE,an);else ht.texImage2D(gn+Tn,0,ht.RGBA,1,1,0,ht.RGBA,ht.UNSIGNED_BYTE,an);return nn}let pn={};pn[ht.TEXTURE_2D]=en(ht.TEXTURE_2D,ht.TEXTURE_2D,1),pn[ht.TEXTURE_CUBE_MAP]=en(ht.TEXTURE_CUBE_MAP,ht.TEXTURE_CUBE_MAP_POSITIVE_X,6),pn[ht.TEXTURE_2D_ARRAY]=en(ht.TEXTURE_2D_ARRAY,ht.TEXTURE_2D_ARRAY,1,1),pn[ht.TEXTURE_3D]=en(ht.TEXTURE_3D,ht.TEXTURE_3D,1,1),mt.setClear(0,0,0,1),gt.setClear(1),_t.setClear(0),un(ht.DEPTH_TEST),gt.setFunc(pr),An(!1),oi(Ka),un(ht.CULL_FACE),Vn(ds);function un(zt){if(yt[zt]!==!0)ht.enable(zt),yt[zt]=!0}function Rn(zt){if(yt[zt]!==!1)ht.disable(zt),yt[zt]=!1}function kn(zt,gn){if(Mt[zt]!==gn){if(ht.bindFramebuffer(zt,gn),Mt[zt]=gn,zt===ht.DRAW_FRAMEBUFFER)Mt[ht.FRAMEBUFFER]=gn;if(zt===ht.FRAMEBUFFER)Mt[ht.DRAW_FRAMEBUFFER]=gn;return!0}return!1}function Hn(zt,gn){let dn=Tt,bn=!1;if(zt){if(dn=St.get(gn),dn===void 0)dn=[],St.set(gn,dn);let an=zt.textures;if(dn.length!==an.length||dn[0]!==ht.COLOR_ATTACHMENT0){for(let nn=0,Tn=an.length;nn<Tn;nn++)dn[nn]=ht.COLOR_ATTACHMENT0+nn;dn.length=an.length,bn=!0}}else if(dn[0]!==ht.BACK)dn[0]=ht.BACK,bn=!0;if(bn)ht.drawBuffers(dn)}function _i(zt){if(Rt!==zt)return ht.useProgram(zt),Rt=zt,!0;return!1}let Nt={[Zs]:ht.FUNC_ADD,[Zl]:ht.FUNC_SUBTRACT,[Jl]:ht.FUNC_REVERSE_SUBTRACT};Nt[$l]=ht.MIN,Nt[Kl]=ht.MAX;let ai={[Ql]:ht.ZERO,[jl]:ht.ONE,[tc]:ht.SRC_COLOR,[nc]:ht.SRC_ALPHA,[lc]:ht.SRC_ALPHA_SATURATE,[ac]:ht.DST_COLOR,[sc]:ht.DST_ALPHA,[ec]:ht.ONE_MINUS_SRC_COLOR,[ic]:ht.ONE_MINUS_SRC_ALPHA,[oc]:ht.ONE_MINUS_DST_COLOR,[rc]:ht.ONE_MINUS_DST_ALPHA,[cc]:ht.CONSTANT_COLOR,[hc]:ht.ONE_MINUS_CONSTANT_COLOR,[uc]:ht.CONSTANT_ALPHA,[dc]:ht.ONE_MINUS_CONSTANT_ALPHA};function Vn(zt,gn,dn,bn,an,nn,Tn,Gn,ni,ti){if(zt===ds){if(Ct===!0)Rn(ht.BLEND),Ct=!1;return}if(Ct===!1)un(ht.BLEND),Ct=!0;if(zt!==Yl){if(zt!==bt||ti!==Lt){if(Et!==Zs||Ut!==Zs)ht.blendEquation(ht.FUNC_ADD),Et=Zs,Ut=Zs;if(ti)switch(zt){case fr:ht.blendFuncSeparate(ht.ONE,ht.ONE_MINUS_SRC_ALPHA,ht.ONE,ht.ONE_MINUS_SRC_ALPHA);break;case ja:ht.blendFunc(ht.ONE,ht.ONE);break;case to:ht.blendFuncSeparate(ht.ZERO,ht.ONE_MINUS_SRC_COLOR,ht.ZERO,ht.ONE);break;case eo:ht.blendFuncSeparate(ht.DST_COLOR,ht.ONE_MINUS_SRC_ALPHA,ht.ZERO,ht.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",zt);break}else switch(zt){case fr:ht.blendFuncSeparate(ht.SRC_ALPHA,ht.ONE_MINUS_SRC_ALPHA,ht.ONE,ht.ONE_MINUS_SRC_ALPHA);break;case ja:ht.blendFuncSeparate(ht.SRC_ALPHA,ht.ONE,ht.ONE,ht.ONE);break;case to:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eo:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",zt);break}Ot=null,It=null,Ht=null,Ft=null,kt.set(0,0,0),Yt=0,bt=zt,Lt=ti}return}if(an=an||gn,nn=nn||dn,Tn=Tn||bn,gn!==Et||an!==Ut)ht.blendEquationSeparate(Nt[gn],Nt[an]),Et=gn,Ut=an;if(dn!==Ot||bn!==It||nn!==Ht||Tn!==Ft)ht.blendFuncSeparate(ai[dn],ai[bn],ai[nn],ai[Tn]),Ot=dn,It=bn,Ht=nn,Ft=Tn;if(Gn.equals(kt)===!1||ni!==Yt)ht.blendColor(Gn.r,Gn.g,Gn.b,ni),kt.copy(Gn),Yt=ni;bt=zt,Lt=!1}function zn(zt,gn){zt.side===x?Rn(ht.CULL_FACE):un(ht.CULL_FACE);let dn=zt.side===Pi;if(gn)dn=!dn;An(dn),zt.blending===fr&&zt.transparent===!1?Vn(ds):Vn(zt.blending,zt.blendEquation,zt.blendSrc,zt.blendDst,zt.blendEquationAlpha,zt.blendSrcAlpha,zt.blendDstAlpha,zt.blendColor,zt.blendAlpha,zt.premultipliedAlpha),gt.setFunc(zt.depthFunc),gt.setTest(zt.depthTest),gt.setMask(zt.depthWrite),mt.setMask(zt.colorWrite);let bn=zt.stencilWrite;if(_t.setTest(bn),bn)_t.setMask(zt.stencilWriteMask),_t.setFunc(zt.stencilFunc,zt.stencilRef,zt.stencilFuncMask),_t.setOp(zt.stencilFail,zt.stencilZFail,zt.stencilZPass);Un(zt.polygonOffset,zt.polygonOffsetFactor,zt.polygonOffsetUnits),zt.alphaToCoverage===!0?un(ht.SAMPLE_ALPHA_TO_COVERAGE):Rn(ht.SAMPLE_ALPHA_TO_COVERAGE)}function An(zt){if(Pt!==zt){if(zt)ht.frontFace(ht.CW);else ht.frontFace(ht.CCW);Pt=zt}}function oi(zt){if(zt!==Wl){if(un(ht.CULL_FACE),zt!==Bt)if(zt===Ka)ht.cullFace(ht.BACK);else if(zt===Xl)ht.cullFace(ht.FRONT);else ht.cullFace(ht.FRONT_AND_BACK)}else Rn(ht.CULL_FACE);Bt=zt}function Pn(zt){if(zt!==Jt){if(jt)ht.lineWidth(zt);Jt=zt}}function Un(zt,gn,dn){if(zt){if(un(ht.POLYGON_OFFSET_FILL),Qt!==gn||Zt!==dn)ht.polygonOffset(gn,dn),Qt=gn,Zt=dn}else Rn(ht.POLYGON_OFFSET_FILL)}function yi(zt){if(zt)un(ht.SCISSOR_TEST);else Rn(ht.SCISSOR_TEST)}function xi(zt){if(zt===void 0)zt=ht.TEXTURE0+sn-1;if(mn!==zt)ht.activeTexture(zt),mn=zt}function fi(zt,gn,dn){if(dn===void 0)if(mn===null)dn=ht.TEXTURE0+sn-1;else dn=mn;let bn=yn[dn];if(bn===void 0)bn={type:void 0,texture:void 0},yn[dn]=bn;if(bn.type!==zt||bn.texture!==gn){if(mn!==dn)ht.activeTexture(dn),mn=dn;ht.bindTexture(zt,gn||pn[zt]),bn.type=zt,bn.texture=gn}}function Dt(){let zt=yn[mn];if(zt!==void 0&&zt.type!==void 0)ht.bindTexture(zt.type,null),zt.type=void 0,zt.texture=void 0}function At(){try{ht.compressedTexImage2D(...arguments)}catch(zt){console.error("THREE.WebGLState:",zt)}}function Wt(){try{ht.compressedTexImage3D(...arguments)}catch(zt){console.error("THREE.WebGLState:",zt)}}function tn(){try{ht.texSubImage2D(...arguments)}catch(zt){console.error("THREE.WebGLState:",zt)}}function rn(){try{ht.texSubImage3D(...arguments)}catch(zt){console.error("THREE.WebGLState:",zt)}}function Kt(){try{ht.compressedTexSubImage2D(...arguments)}catch(zt){console.error("THREE.WebGLState:",zt)}}function Sn(){try{ht.compressedTexSubImage3D(...arguments)}catch(zt){console.error("THREE.WebGLState:",zt)}}function hn(){try{ht.texStorage2D(...arguments)}catch(zt){console.error("THREE.WebGLState:",zt)}}function wn(){try{ht.texStorage3D(...arguments)}catch(zt){console.error("THREE.WebGLState:",zt)}}function Fn(){try{ht.texImage2D(...arguments)}catch(zt){console.error("THREE.WebGLState:",zt)}}function cn(){try{ht.texImage3D(...arguments)}catch(zt){console.error("THREE.WebGLState:",zt)}}function xn(zt){if(di.equals(zt)===!1)ht.scissor(zt.x,zt.y,zt.z,zt.w),di.copy(zt)}function Cn(zt){if($n.equals(zt)===!1)ht.viewport(zt.x,zt.y,zt.z,zt.w),$n.copy(zt)}function In(zt,gn){let dn=vt.get(gn);if(dn===void 0)dn=new WeakMap,vt.set(gn,dn);let bn=dn.get(zt);if(bn===void 0)bn=ht.getUniformBlockIndex(gn,zt.name),dn.set(zt,bn)}function vn(zt,gn){let bn=vt.get(gn).get(zt);if(xt.get(gn)!==bn)ht.uniformBlockBinding(gn,bn,zt.__bindingPointIndex),xt.set(gn,bn)}function qn(){ht.disable(ht.BLEND),ht.disable(ht.CULL_FACE),ht.disable(ht.DEPTH_TEST),ht.disable(ht.POLYGON_OFFSET_FILL),ht.disable(ht.SCISSOR_TEST),ht.disable(ht.STENCIL_TEST),ht.disable(ht.SAMPLE_ALPHA_TO_COVERAGE),ht.blendEquation(ht.FUNC_ADD),ht.blendFunc(ht.ONE,ht.ZERO),ht.blendFuncSeparate(ht.ONE,ht.ZERO,ht.ONE,ht.ZERO),ht.blendColor(0,0,0,0),ht.colorMask(!0,!0,!0,!0),ht.clearColor(0,0,0,0),ht.depthMask(!0),ht.depthFunc(ht.LESS),gt.setReversed(!1),ht.clearDepth(1),ht.stencilMask(4294967295),ht.stencilFunc(ht.ALWAYS,0,4294967295),ht.stencilOp(ht.KEEP,ht.KEEP,ht.KEEP),ht.clearStencil(0),ht.cullFace(ht.BACK),ht.frontFace(ht.CCW),ht.polygonOffset(0,0),ht.activeTexture(ht.TEXTURE0),ht.bindFramebuffer(ht.FRAMEBUFFER,null),ht.bindFramebuffer(ht.DRAW_FRAMEBUFFER,null),ht.bindFramebuffer(ht.READ_FRAMEBUFFER,null),ht.useProgram(null),ht.lineWidth(1),ht.scissor(0,0,ht.canvas.width,ht.canvas.height),ht.viewport(0,0,ht.canvas.width,ht.canvas.height),yt={},mn=null,yn={},Mt={},St=new WeakMap,Tt=[],Rt=null,Ct=!1,bt=null,Et=null,Ot=null,It=null,Ut=null,Ht=null,Ft=null,kt=new n(0,0,0),Yt=0,Lt=!1,Pt=null,Bt=null,Jt=null,Qt=null,Zt=null,di.set(0,0,ht.canvas.width,ht.canvas.height),$n.set(0,0,ht.canvas.width,ht.canvas.height),mt.reset(),gt.reset(),_t.reset()}return{buffers:{color:mt,depth:gt,stencil:_t},enable:un,disable:Rn,bindFramebuffer:kn,drawBuffers:Hn,useProgram:_i,setBlending:Vn,setMaterial:zn,setFlipSided:An,setCullFace:oi,setLineWidth:Pn,setPolygonOffset:Un,setScissorTest:yi,activeTexture:xi,bindTexture:fi,unbindTexture:Dt,compressedTexImage2D:At,compressedTexImage3D:Wt,texImage2D:Fn,texImage3D:cn,updateUBOMapping:In,uniformBlockBinding:vn,texStorage2D:hn,texStorage3D:wn,texSubImage2D:tn,texSubImage3D:rn,compressedTexSubImage2D:Kt,compressedTexSubImage3D:Sn,scissor:xn,viewport:Cn,reset:qn}}function ig(ht,ut,dt,ft,pt,mt,gt){let _t=ut.has("WEBGL_multisampled_render_to_texture")?ut.get("WEBGL_multisampled_render_to_texture"):null,xt=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),vt=new s,yt=new WeakMap,Mt,St=new WeakMap,Tt=!1;try{Tt=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(Dt){}function Rt(Dt,At){return Tt?new OffscreenCanvas(Dt,At):qs("canvas")}function Ct(Dt,At,Wt){let tn=1,rn=fi(Dt);if(rn.width>Wt||rn.height>Wt)tn=Wt/Math.max(rn.width,rn.height);if(tn<1)if(typeof HTMLImageElement<"u"&&Dt instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Dt instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Dt instanceof ImageBitmap||typeof VideoFrame<"u"&&Dt instanceof VideoFrame){let Kt=Math.floor(tn*rn.width),Sn=Math.floor(tn*rn.height);if(Mt===void 0)Mt=Rt(Kt,Sn);let hn=At?Rt(Kt,Sn):Mt;return hn.width=Kt,hn.height=Sn,hn.getContext("2d").drawImage(Dt,0,0,Kt,Sn),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rn.width+"x"+rn.height+") to ("+Kt+"x"+Sn+")."),hn}else{if("data"in Dt)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rn.width+"x"+rn.height+").");return Dt}return Dt}function bt(Dt){return Dt.generateMipmaps}function Et(Dt){ht.generateMipmap(Dt)}function Ot(Dt){if(Dt.isWebGLCubeRenderTarget)return ht.TEXTURE_CUBE_MAP;if(Dt.isWebGL3DRenderTarget)return ht.TEXTURE_3D;if(Dt.isWebGLArrayRenderTarget||Dt.isCompressedArrayTexture)return ht.TEXTURE_2D_ARRAY;return ht.TEXTURE_2D}function It(Dt,At,Wt,tn,rn=!1){if(Dt!==null){if(ht[Dt]!==void 0)return ht[Dt];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Dt+"'")}let Kt=At;if(At===ht.RED){if(Wt===ht.FLOAT)Kt=ht.R32F;if(Wt===ht.HALF_FLOAT)Kt=ht.R16F;if(Wt===ht.UNSIGNED_BYTE)Kt=ht.R8}if(At===ht.RED_INTEGER){if(Wt===ht.UNSIGNED_BYTE)Kt=ht.R8UI;if(Wt===ht.UNSIGNED_SHORT)Kt=ht.R16UI;if(Wt===ht.UNSIGNED_INT)Kt=ht.R32UI;if(Wt===ht.BYTE)Kt=ht.R8I;if(Wt===ht.SHORT)Kt=ht.R16I;if(Wt===ht.INT)Kt=ht.R32I}if(At===ht.RG){if(Wt===ht.FLOAT)Kt=ht.RG32F;if(Wt===ht.HALF_FLOAT)Kt=ht.RG16F;if(Wt===ht.UNSIGNED_BYTE)Kt=ht.RG8}if(At===ht.RG_INTEGER){if(Wt===ht.UNSIGNED_BYTE)Kt=ht.RG8UI;if(Wt===ht.UNSIGNED_SHORT)Kt=ht.RG16UI;if(Wt===ht.UNSIGNED_INT)Kt=ht.RG32UI;if(Wt===ht.BYTE)Kt=ht.RG8I;if(Wt===ht.SHORT)Kt=ht.RG16I;if(Wt===ht.INT)Kt=ht.RG32I}if(At===ht.RGB_INTEGER){if(Wt===ht.UNSIGNED_BYTE)Kt=ht.RGB8UI;if(Wt===ht.UNSIGNED_SHORT)Kt=ht.RGB16UI;if(Wt===ht.UNSIGNED_INT)Kt=ht.RGB32UI;if(Wt===ht.BYTE)Kt=ht.RGB8I;if(Wt===ht.SHORT)Kt=ht.RGB16I;if(Wt===ht.INT)Kt=ht.RGB32I}if(At===ht.RGBA_INTEGER){if(Wt===ht.UNSIGNED_BYTE)Kt=ht.RGBA8UI;if(Wt===ht.UNSIGNED_SHORT)Kt=ht.RGBA16UI;if(Wt===ht.UNSIGNED_INT)Kt=ht.RGBA32UI;if(Wt===ht.BYTE)Kt=ht.RGBA8I;if(Wt===ht.SHORT)Kt=ht.RGBA16I;if(Wt===ht.INT)Kt=ht.RGBA32I}if(At===ht.RGB){if(Wt===ht.UNSIGNED_INT_5_9_9_9_REV)Kt=ht.RGB9_E5;if(Wt===ht.UNSIGNED_INT_10F_11F_11F_REV)Kt=ht.R11F_G11F_B10F}if(At===ht.RGBA){let Sn=rn?bo:r.getTransfer(tn);if(Wt===ht.FLOAT)Kt=ht.RGBA32F;if(Wt===ht.HALF_FLOAT)Kt=ht.RGBA16F;if(Wt===ht.UNSIGNED_BYTE)Kt=Sn===si?ht.SRGB8_ALPHA8:ht.RGBA8;if(Wt===ht.UNSIGNED_SHORT_4_4_4_4)Kt=ht.RGBA4;if(Wt===ht.UNSIGNED_SHORT_5_5_5_1)Kt=ht.RGB5_A1}if(Kt===ht.R16F||Kt===ht.R32F||Kt===ht.RG16F||Kt===ht.RG32F||Kt===ht.RGBA16F||Kt===ht.RGBA32F)ut.get("EXT_color_buffer_float");return Kt}function Ut(Dt,At){let Wt;if(Dt){if(At===null||At===$s||At===Ks)Wt=ht.DEPTH24_STENCIL8;else if(At===y)Wt=ht.DEPTH32F_STENCIL8;else if(At===gr)Wt=ht.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(At===null||At===$s||At===Ks)Wt=ht.DEPTH_COMPONENT24;else if(At===y)Wt=ht.DEPTH_COMPONENT32F;else if(At===gr)Wt=ht.DEPTH_COMPONENT16;return Wt}function Ht(Dt,At){if(bt(Dt)===!0||Dt.isFramebufferTexture&&Dt.minFilter!==C&&Dt.minFilter!==f)return Math.log2(Math.max(At.width,At.height))+1;else if(Dt.mipmaps!==void 0&&Dt.mipmaps.length>0)return Dt.mipmaps.length;else if(Dt.isCompressedTexture&&Array.isArray(Dt.image))return At.mipmaps.length;else return 1}function Ft(Dt){let At=Dt.target;if(At.removeEventListener("dispose",Ft),Yt(At),At.isVideoTexture)yt.delete(At)}function kt(Dt){let At=Dt.target;At.removeEventListener("dispose",kt),Pt(At)}function Yt(Dt){let At=ft.get(Dt);if(At.__webglInit===void 0)return;let Wt=Dt.source,tn=St.get(Wt);if(tn){let rn=tn[At.__cacheKey];if(rn.usedTimes--,rn.usedTimes===0)Lt(Dt);if(Object.keys(tn).length===0)St.delete(Wt)}ft.remove(Dt)}function Lt(Dt){let At=ft.get(Dt);ht.deleteTexture(At.__webglTexture);let Wt=Dt.source,tn=St.get(Wt);delete tn[At.__cacheKey],gt.memory.textures--}function Pt(Dt){let At=ft.get(Dt);if(Dt.depthTexture)Dt.depthTexture.dispose(),ft.remove(Dt.depthTexture);if(Dt.isWebGLCubeRenderTarget)for(let tn=0;tn<6;tn++){if(Array.isArray(At.__webglFramebuffer[tn]))for(let rn=0;rn<At.__webglFramebuffer[tn].length;rn++)ht.deleteFramebuffer(At.__webglFramebuffer[tn][rn]);else ht.deleteFramebuffer(At.__webglFramebuffer[tn]);if(At.__webglDepthbuffer)ht.deleteRenderbuffer(At.__webglDepthbuffer[tn])}else{if(Array.isArray(At.__webglFramebuffer))for(let tn=0;tn<At.__webglFramebuffer.length;tn++)ht.deleteFramebuffer(At.__webglFramebuffer[tn]);else ht.deleteFramebuffer(At.__webglFramebuffer);if(At.__webglDepthbuffer)ht.deleteRenderbuffer(At.__webglDepthbuffer);if(At.__webglMultisampledFramebuffer)ht.deleteFramebuffer(At.__webglMultisampledFramebuffer);if(At.__webglColorRenderbuffer){for(let tn=0;tn<At.__webglColorRenderbuffer.length;tn++)if(At.__webglColorRenderbuffer[tn])ht.deleteRenderbuffer(At.__webglColorRenderbuffer[tn])}if(At.__webglDepthRenderbuffer)ht.deleteRenderbuffer(At.__webglDepthRenderbuffer)}let Wt=Dt.textures;for(let tn=0,rn=Wt.length;tn<rn;tn++){let Kt=ft.get(Wt[tn]);if(Kt.__webglTexture)ht.deleteTexture(Kt.__webglTexture),gt.memory.textures--;ft.remove(Wt[tn])}ft.remove(Dt)}let Bt=0;function Jt(){Bt=0}function Qt(){let Dt=Bt;if(Dt>=pt.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+Dt+" texture units while this GPU supports only "+pt.maxTextures);return Bt+=1,Dt}function Zt(Dt){let At=[];return At.push(Dt.wrapS),At.push(Dt.wrapT),At.push(Dt.wrapR||0),At.push(Dt.magFilter),At.push(Dt.minFilter),At.push(Dt.anisotropy),At.push(Dt.internalFormat),At.push(Dt.format),At.push(Dt.type),At.push(Dt.generateMipmaps),At.push(Dt.premultiplyAlpha),At.push(Dt.flipY),At.push(Dt.unpackAlignment),At.push(Dt.colorSpace),At.join()}function sn(Dt,At){let Wt=ft.get(Dt);if(Dt.isVideoTexture)yi(Dt);if(Dt.isRenderTargetTexture===!1&&Dt.isExternalTexture!==!0&&Dt.version>0&&Wt.__version!==Dt.version){let tn=Dt.image;if(tn===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tn.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{pn(Wt,Dt,At);return}}else if(Dt.isExternalTexture)Wt.__webglTexture=Dt.sourceTexture?Dt.sourceTexture:null;dt.bindTexture(ht.TEXTURE_2D,Wt.__webglTexture,ht.TEXTURE0+At)}function jt(Dt,At){let Wt=ft.get(Dt);if(Dt.isRenderTargetTexture===!1&&Dt.version>0&&Wt.__version!==Dt.version){pn(Wt,Dt,At);return}dt.bindTexture(ht.TEXTURE_2D_ARRAY,Wt.__webglTexture,ht.TEXTURE0+At)}function on(Dt,At){let Wt=ft.get(Dt);if(Dt.isRenderTargetTexture===!1&&Dt.version>0&&Wt.__version!==Dt.version){pn(Wt,Dt,At);return}dt.bindTexture(ht.TEXTURE_3D,Wt.__webglTexture,ht.TEXTURE0+At)}function $t(Dt,At){let Wt=ft.get(Dt);if(Dt.version>0&&Wt.__version!==Dt.version){un(Wt,Dt,At);return}dt.bindTexture(ht.TEXTURE_CUBE_MAP,Wt.__webglTexture,ht.TEXTURE0+At)}let mn={[fe]:ht.REPEAT,[Ve]:ht.CLAMP_TO_EDGE,[We]:ht.MIRRORED_REPEAT},yn={[C]:ht.NEAREST,[ee]:ht.NEAREST_MIPMAP_NEAREST,[te]:ht.NEAREST_MIPMAP_LINEAR,[f]:ht.LINEAR,[Ae]:ht.LINEAR_MIPMAP_NEAREST,[w]:ht.LINEAR_MIPMAP_LINEAR},Bn={[Rc]:ht.NEVER,[Uc]:ht.ALWAYS,[Cc]:ht.LESS,[Eo]:ht.LEQUAL,[Ic]:ht.EQUAL,[Dc]:ht.GEQUAL,[Pc]:ht.GREATER,[Lc]:ht.NOTEQUAL};function Jn(Dt,At){if(At.type===y&&ut.has("OES_texture_float_linear")===!1&&(At.magFilter===f||At.magFilter===Ae||At.magFilter===te||At.magFilter===w||At.minFilter===f||At.minFilter===Ae||At.minFilter===te||At.minFilter===w))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(ht.texParameteri(Dt,ht.TEXTURE_WRAP_S,mn[At.wrapS]),ht.texParameteri(Dt,ht.TEXTURE_WRAP_T,mn[At.wrapT]),Dt===ht.TEXTURE_3D||Dt===ht.TEXTURE_2D_ARRAY)ht.texParameteri(Dt,ht.TEXTURE_WRAP_R,mn[At.wrapR]);if(ht.texParameteri(Dt,ht.TEXTURE_MAG_FILTER,yn[At.magFilter]),ht.texParameteri(Dt,ht.TEXTURE_MIN_FILTER,yn[At.minFilter]),At.compareFunction)ht.texParameteri(Dt,ht.TEXTURE_COMPARE_MODE,ht.COMPARE_REF_TO_TEXTURE),ht.texParameteri(Dt,ht.TEXTURE_COMPARE_FUNC,Bn[At.compareFunction]);if(ut.has("EXT_texture_filter_anisotropic")===!0){if(At.magFilter===C)return;if(At.minFilter!==te&&At.minFilter!==w)return;if(At.type===y&&ut.has("OES_texture_float_linear")===!1)return;if(At.anisotropy>1||ft.get(At).__currentAnisotropy){let Wt=ut.get("EXT_texture_filter_anisotropic");ht.texParameterf(Dt,Wt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(At.anisotropy,pt.getMaxAnisotropy())),ft.get(At).__currentAnisotropy=At.anisotropy}}}function di(Dt,At){let Wt=!1;if(Dt.__webglInit===void 0)Dt.__webglInit=!0,At.addEventListener("dispose",Ft);let tn=At.source,rn=St.get(tn);if(rn===void 0)rn={},St.set(tn,rn);let Kt=Zt(At);if(Kt!==Dt.__cacheKey){if(rn[Kt]===void 0)rn[Kt]={texture:ht.createTexture(),usedTimes:0},gt.memory.textures++,Wt=!0;rn[Kt].usedTimes++;let Sn=rn[Dt.__cacheKey];if(Sn!==void 0){if(rn[Dt.__cacheKey].usedTimes--,Sn.usedTimes===0)Lt(At)}Dt.__cacheKey=Kt,Dt.__webglTexture=rn[Kt].texture}return Wt}function $n(Dt,At,Wt){return Math.floor(Math.floor(Dt/Wt)/At)}function en(Dt,At,Wt,tn){let Kt=Dt.updateRanges;if(Kt.length===0)dt.texSubImage2D(ht.TEXTURE_2D,0,0,0,At.width,At.height,Wt,tn,At.data);else{Kt.sort((cn,xn)=>cn.start-xn.start);let Sn=0;for(let cn=1;cn<Kt.length;cn++){let xn=Kt[Sn],Cn=Kt[cn],In=xn.start+xn.count,vn=$n(Cn.start,At.width,4),qn=$n(xn.start,At.width,4);if(Cn.start<=In+1&&vn===qn&&$n(Cn.start+Cn.count-1,At.width,4)===vn)xn.count=Math.max(xn.count,Cn.start+Cn.count-xn.start);else++Sn,Kt[Sn]=Cn}Kt.length=Sn+1;let hn=ht.getParameter(ht.UNPACK_ROW_LENGTH),wn=ht.getParameter(ht.UNPACK_SKIP_PIXELS),Fn=ht.getParameter(ht.UNPACK_SKIP_ROWS);ht.pixelStorei(ht.UNPACK_ROW_LENGTH,At.width);for(let cn=0,xn=Kt.length;cn<xn;cn++){let Cn=Kt[cn],In=Math.floor(Cn.start/4),vn=Math.ceil(Cn.count/4),qn=In%At.width,zt=Math.floor(In/At.width),gn=vn,dn=1;ht.pixelStorei(ht.UNPACK_SKIP_PIXELS,qn),ht.pixelStorei(ht.UNPACK_SKIP_ROWS,zt),dt.texSubImage2D(ht.TEXTURE_2D,0,qn,zt,gn,1,Wt,tn,At.data)}Dt.clearUpdateRanges(),ht.pixelStorei(ht.UNPACK_ROW_LENGTH,hn),ht.pixelStorei(ht.UNPACK_SKIP_PIXELS,wn),ht.pixelStorei(ht.UNPACK_SKIP_ROWS,Fn)}}function pn(Dt,At,Wt){let tn=ht.TEXTURE_2D;if(At.isDataArrayTexture||At.isCompressedArrayTexture)tn=ht.TEXTURE_2D_ARRAY;if(At.isData3DTexture)tn=ht.TEXTURE_3D;let rn=di(Dt,At),Kt=At.source;dt.bindTexture(tn,Dt.__webglTexture,ht.TEXTURE0+Wt);let Sn=ft.get(Kt);if(Kt.version!==Sn.__version||rn===!0){dt.activeTexture(ht.TEXTURE0+Wt);let hn=r.getPrimaries(r.workingColorSpace),wn=At.colorSpace===F?null:r.getPrimaries(At.colorSpace),Fn=At.colorSpace===F||hn===wn?ht.NONE:ht.BROWSER_DEFAULT_WEBGL;ht.pixelStorei(ht.UNPACK_FLIP_Y_WEBGL,At.flipY),ht.pixelStorei(ht.UNPACK_PREMULTIPLY_ALPHA_WEBGL,At.premultiplyAlpha),ht.pixelStorei(ht.UNPACK_ALIGNMENT,At.unpackAlignment),ht.pixelStorei(ht.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fn);let cn=Ct(At.image,!1,pt.maxTextureSize);cn=xi(At,cn);let xn=mt.convert(At.format,At.colorSpace),Cn=mt.convert(At.type),In=It(At.internalFormat,xn,Cn,At.colorSpace,At.isVideoTexture);Jn(tn,At);let vn,qn=At.mipmaps,zt=At.isVideoTexture!==!0,gn=Sn.__version===void 0||rn===!0,dn=Kt.dataReady,bn=Ht(At,cn);if(At.isDepthTexture){if(In=Ut(At.format===_r,At.type),gn)if(zt)dt.texStorage2D(ht.TEXTURE_2D,1,In,cn.width,cn.height);else dt.texImage2D(ht.TEXTURE_2D,0,In,cn.width,cn.height,0,xn,Cn,null)}else if(At.isDataTexture)if(qn.length>0){if(zt&&gn)dt.texStorage2D(ht.TEXTURE_2D,bn,In,qn[0].width,qn[0].height);for(let an=0,nn=qn.length;an<nn;an++)if(vn=qn[an],zt){if(dn)dt.texSubImage2D(ht.TEXTURE_2D,an,0,0,vn.width,vn.height,xn,Cn,vn.data)}else dt.texImage2D(ht.TEXTURE_2D,an,In,vn.width,vn.height,0,xn,Cn,vn.data);At.generateMipmaps=!1}else if(zt){if(gn)dt.texStorage2D(ht.TEXTURE_2D,bn,In,cn.width,cn.height);if(dn)en(At,cn,xn,Cn)}else dt.texImage2D(ht.TEXTURE_2D,0,In,cn.width,cn.height,0,xn,Cn,cn.data);else if(At.isCompressedTexture)if(At.isCompressedArrayTexture){if(zt&&gn)dt.texStorage3D(ht.TEXTURE_2D_ARRAY,bn,In,qn[0].width,qn[0].height,cn.depth);for(let an=0,nn=qn.length;an<nn;an++)if(vn=qn[an],At.format!==v)if(xn!==null)if(zt){if(dn)if(At.layerUpdates.size>0){let Tn=Xo(vn.width,vn.height,At.format,At.type);for(let Gn of At.layerUpdates){let ni=vn.data.subarray(Gn*Tn/vn.data.BYTES_PER_ELEMENT,(Gn+1)*Tn/vn.data.BYTES_PER_ELEMENT);dt.compressedTexSubImage3D(ht.TEXTURE_2D_ARRAY,an,0,0,Gn,vn.width,vn.height,1,xn,ni)}At.clearLayerUpdates()}else dt.compressedTexSubImage3D(ht.TEXTURE_2D_ARRAY,an,0,0,0,vn.width,vn.height,cn.depth,xn,vn.data)}else dt.compressedTexImage3D(ht.TEXTURE_2D_ARRAY,an,In,vn.width,vn.height,cn.depth,0,vn.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(zt){if(dn)dt.texSubImage3D(ht.TEXTURE_2D_ARRAY,an,0,0,0,vn.width,vn.height,cn.depth,xn,Cn,vn.data)}else dt.texImage3D(ht.TEXTURE_2D_ARRAY,an,In,vn.width,vn.height,cn.depth,0,xn,Cn,vn.data)}else{if(zt&&gn)dt.texStorage2D(ht.TEXTURE_2D,bn,In,qn[0].width,qn[0].height);for(let an=0,nn=qn.length;an<nn;an++)if(vn=qn[an],At.format!==v)if(xn!==null)if(zt){if(dn)dt.compressedTexSubImage2D(ht.TEXTURE_2D,an,0,0,vn.width,vn.height,xn,vn.data)}else dt.compressedTexImage2D(ht.TEXTURE_2D,an,In,vn.width,vn.height,0,vn.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(zt){if(dn)dt.texSubImage2D(ht.TEXTURE_2D,an,0,0,vn.width,vn.height,xn,Cn,vn.data)}else dt.texImage2D(ht.TEXTURE_2D,an,In,vn.width,vn.height,0,xn,Cn,vn.data)}else if(At.isDataArrayTexture)if(zt){if(gn)dt.texStorage3D(ht.TEXTURE_2D_ARRAY,bn,In,cn.width,cn.height,cn.depth);if(dn)if(At.layerUpdates.size>0){let an=Xo(cn.width,cn.height,At.format,At.type);for(let nn of At.layerUpdates){let Tn=cn.data.subarray(nn*an/cn.data.BYTES_PER_ELEMENT,(nn+1)*an/cn.data.BYTES_PER_ELEMENT);dt.texSubImage3D(ht.TEXTURE_2D_ARRAY,0,0,0,nn,cn.width,cn.height,1,xn,Cn,Tn)}At.clearLayerUpdates()}else dt.texSubImage3D(ht.TEXTURE_2D_ARRAY,0,0,0,0,cn.width,cn.height,cn.depth,xn,Cn,cn.data)}else dt.texImage3D(ht.TEXTURE_2D_ARRAY,0,In,cn.width,cn.height,cn.depth,0,xn,Cn,cn.data);else if(At.isData3DTexture)if(zt){if(gn)dt.texStorage3D(ht.TEXTURE_3D,bn,In,cn.width,cn.height,cn.depth);if(dn)dt.texSubImage3D(ht.TEXTURE_3D,0,0,0,0,cn.width,cn.height,cn.depth,xn,Cn,cn.data)}else dt.texImage3D(ht.TEXTURE_3D,0,In,cn.width,cn.height,cn.depth,0,xn,Cn,cn.data);else if(At.isFramebufferTexture){if(gn)if(zt)dt.texStorage2D(ht.TEXTURE_2D,bn,In,cn.width,cn.height);else{let an=cn.width,nn=cn.height;for(let Tn=0;Tn<bn;Tn++)dt.texImage2D(ht.TEXTURE_2D,Tn,In,an,nn,0,xn,Cn,null),an>>=1,nn>>=1}}else if(qn.length>0){if(zt&&gn){let an=fi(qn[0]);dt.texStorage2D(ht.TEXTURE_2D,bn,In,an.width,an.height)}for(let an=0,nn=qn.length;an<nn;an++)if(vn=qn[an],zt){if(dn)dt.texSubImage2D(ht.TEXTURE_2D,an,0,0,xn,Cn,vn)}else dt.texImage2D(ht.TEXTURE_2D,an,In,xn,Cn,vn);At.generateMipmaps=!1}else if(zt){if(gn){let an=fi(cn);dt.texStorage2D(ht.TEXTURE_2D,bn,In,an.width,an.height)}if(dn)dt.texSubImage2D(ht.TEXTURE_2D,0,0,0,xn,Cn,cn)}else dt.texImage2D(ht.TEXTURE_2D,0,In,xn,Cn,cn);if(bt(At))Et(tn);if(Sn.__version=Kt.version,At.onUpdate)At.onUpdate(At)}Dt.__version=At.version}function un(Dt,At,Wt){if(At.image.length!==6)return;let tn=di(Dt,At),rn=At.source;dt.bindTexture(ht.TEXTURE_CUBE_MAP,Dt.__webglTexture,ht.TEXTURE0+Wt);let Kt=ft.get(rn);if(rn.version!==Kt.__version||tn===!0){dt.activeTexture(ht.TEXTURE0+Wt);let Sn=r.getPrimaries(r.workingColorSpace),hn=At.colorSpace===F?null:r.getPrimaries(At.colorSpace),wn=At.colorSpace===F||Sn===hn?ht.NONE:ht.BROWSER_DEFAULT_WEBGL;ht.pixelStorei(ht.UNPACK_FLIP_Y_WEBGL,At.flipY),ht.pixelStorei(ht.UNPACK_PREMULTIPLY_ALPHA_WEBGL,At.premultiplyAlpha),ht.pixelStorei(ht.UNPACK_ALIGNMENT,At.unpackAlignment),ht.pixelStorei(ht.UNPACK_COLORSPACE_CONVERSION_WEBGL,wn);let Fn=At.isCompressedTexture||At.image[0].isCompressedTexture,cn=At.image[0]&&At.image[0].isDataTexture,xn=[];for(let nn=0;nn<6;nn++){if(!Fn&&!cn)xn[nn]=Ct(At.image[nn],!0,pt.maxCubemapSize);else xn[nn]=cn?At.image[nn].image:At.image[nn];xn[nn]=xi(At,xn[nn])}let Cn=xn[0],In=mt.convert(At.format,At.colorSpace),vn=mt.convert(At.type),qn=It(At.internalFormat,In,vn,At.colorSpace),zt=At.isVideoTexture!==!0,gn=Kt.__version===void 0||tn===!0,dn=rn.dataReady,bn=Ht(At,Cn);Jn(ht.TEXTURE_CUBE_MAP,At);let an;if(Fn){if(zt&&gn)dt.texStorage2D(ht.TEXTURE_CUBE_MAP,bn,qn,Cn.width,Cn.height);for(let nn=0;nn<6;nn++){an=xn[nn].mipmaps;for(let Tn=0;Tn<an.length;Tn++){let Gn=an[Tn];if(At.format!==v)if(In!==null)if(zt){if(dn)dt.compressedTexSubImage2D(ht.TEXTURE_CUBE_MAP_POSITIVE_X+nn,Tn,0,0,Gn.width,Gn.height,In,Gn.data)}else dt.compressedTexImage2D(ht.TEXTURE_CUBE_MAP_POSITIVE_X+nn,Tn,qn,Gn.width,Gn.height,0,Gn.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(zt){if(dn)dt.texSubImage2D(ht.TEXTURE_CUBE_MAP_POSITIVE_X+nn,Tn,0,0,Gn.width,Gn.height,In,vn,Gn.data)}else dt.texImage2D(ht.TEXTURE_CUBE_MAP_POSITIVE_X+nn,Tn,qn,Gn.width,Gn.height,0,In,vn,Gn.data)}}}else{if(an=At.mipmaps,zt&&gn){if(an.length>0)bn++;let nn=fi(xn[0]);dt.texStorage2D(ht.TEXTURE_CUBE_MAP,bn,qn,nn.width,nn.height)}for(let nn=0;nn<6;nn++)if(cn){if(zt){if(dn)dt.texSubImage2D(ht.TEXTURE_CUBE_MAP_POSITIVE_X+nn,0,0,0,xn[nn].width,xn[nn].height,In,vn,xn[nn].data)}else dt.texImage2D(ht.TEXTURE_CUBE_MAP_POSITIVE_X+nn,0,qn,xn[nn].width,xn[nn].height,0,In,vn,xn[nn].data);for(let Tn=0;Tn<an.length;Tn++){let ni=an[Tn].image[nn].image;if(zt){if(dn)dt.texSubImage2D(ht.TEXTURE_CUBE_MAP_POSITIVE_X+nn,Tn+1,0,0,ni.width,ni.height,In,vn,ni.data)}else dt.texImage2D(ht.TEXTURE_CUBE_MAP_POSITIVE_X+nn,Tn+1,qn,ni.width,ni.height,0,In,vn,ni.data)}}else{if(zt){if(dn)dt.texSubImage2D(ht.TEXTURE_CUBE_MAP_POSITIVE_X+nn,0,0,0,In,vn,xn[nn])}else dt.texImage2D(ht.TEXTURE_CUBE_MAP_POSITIVE_X+nn,0,qn,In,vn,xn[nn]);for(let Tn=0;Tn<an.length;Tn++){let Gn=an[Tn];if(zt){if(dn)dt.texSubImage2D(ht.TEXTURE_CUBE_MAP_POSITIVE_X+nn,Tn+1,0,0,In,vn,Gn.image[nn])}else dt.texImage2D(ht.TEXTURE_CUBE_MAP_POSITIVE_X+nn,Tn+1,qn,In,vn,Gn.image[nn])}}}if(bt(At))Et(ht.TEXTURE_CUBE_MAP);if(Kt.__version=rn.version,At.onUpdate)At.onUpdate(At)}Dt.__version=At.version}function Rn(Dt,At,Wt,tn,rn,Kt){let Sn=mt.convert(Wt.format,Wt.colorSpace),hn=mt.convert(Wt.type),wn=It(Wt.internalFormat,Sn,hn,Wt.colorSpace),Fn=ft.get(At),cn=ft.get(Wt);if(cn.__renderTarget=At,!Fn.__hasExternalTextures){let xn=Math.max(1,At.width>>Kt),Cn=Math.max(1,At.height>>Kt);if(rn===ht.TEXTURE_3D||rn===ht.TEXTURE_2D_ARRAY)dt.texImage3D(rn,Kt,wn,xn,Cn,At.depth,0,Sn,hn,null);else dt.texImage2D(rn,Kt,wn,xn,Cn,0,Sn,hn,null)}if(dt.bindFramebuffer(ht.FRAMEBUFFER,Dt),Un(At))_t.framebufferTexture2DMultisampleEXT(ht.FRAMEBUFFER,tn,rn,cn.__webglTexture,0,Pn(At));else if(rn===ht.TEXTURE_2D||rn>=ht.TEXTURE_CUBE_MAP_POSITIVE_X&&rn<=ht.TEXTURE_CUBE_MAP_NEGATIVE_Z)ht.framebufferTexture2D(ht.FRAMEBUFFER,tn,rn,cn.__webglTexture,Kt);dt.bindFramebuffer(ht.FRAMEBUFFER,null)}function kn(Dt,At,Wt){if(ht.bindRenderbuffer(ht.RENDERBUFFER,Dt),At.depthBuffer){let tn=At.depthTexture,rn=tn&&tn.isDepthTexture?tn.type:null,Kt=Ut(At.stencilBuffer,rn),Sn=At.stencilBuffer?ht.DEPTH_STENCIL_ATTACHMENT:ht.DEPTH_ATTACHMENT,hn=Pn(At);if(Un(At))_t.renderbufferStorageMultisampleEXT(ht.RENDERBUFFER,hn,Kt,At.width,At.height);else if(Wt)ht.renderbufferStorageMultisample(ht.RENDERBUFFER,hn,Kt,At.width,At.height);else ht.renderbufferStorage(ht.RENDERBUFFER,Kt,At.width,At.height);ht.framebufferRenderbuffer(ht.FRAMEBUFFER,Sn,ht.RENDERBUFFER,Dt)}else{let tn=At.textures;for(let rn=0;rn<tn.length;rn++){let Kt=tn[rn],Sn=mt.convert(Kt.format,Kt.colorSpace),hn=mt.convert(Kt.type),wn=It(Kt.internalFormat,Sn,hn,Kt.colorSpace),Fn=Pn(At);if(Wt&&Un(At)===!1)ht.renderbufferStorageMultisample(ht.RENDERBUFFER,Fn,wn,At.width,At.height);else if(Un(At))_t.renderbufferStorageMultisampleEXT(ht.RENDERBUFFER,Fn,wn,At.width,At.height);else ht.renderbufferStorage(ht.RENDERBUFFER,wn,At.width,At.height)}}ht.bindRenderbuffer(ht.RENDERBUFFER,null)}function Hn(Dt,At){if(At&&At.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(dt.bindFramebuffer(ht.FRAMEBUFFER,Dt),!(At.depthTexture&&At.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tn=ft.get(At.depthTexture);if(tn.__renderTarget=At,!tn.__webglTexture||At.depthTexture.image.width!==At.width||At.depthTexture.image.height!==At.height)At.depthTexture.image.width=At.width,At.depthTexture.image.height=At.height,At.depthTexture.needsUpdate=!0;sn(At.depthTexture,0);let rn=tn.__webglTexture,Kt=Pn(At);if(At.depthTexture.format===aa)if(Un(At))_t.framebufferTexture2DMultisampleEXT(ht.FRAMEBUFFER,ht.DEPTH_ATTACHMENT,ht.TEXTURE_2D,rn,0,Kt);else ht.framebufferTexture2D(ht.FRAMEBUFFER,ht.DEPTH_ATTACHMENT,ht.TEXTURE_2D,rn,0);else if(At.depthTexture.format===_r)if(Un(At))_t.framebufferTexture2DMultisampleEXT(ht.FRAMEBUFFER,ht.DEPTH_STENCIL_ATTACHMENT,ht.TEXTURE_2D,rn,0,Kt);else ht.framebufferTexture2D(ht.FRAMEBUFFER,ht.DEPTH_STENCIL_ATTACHMENT,ht.TEXTURE_2D,rn,0);else throw Error("Unknown depthTexture format")}function _i(Dt){let At=ft.get(Dt),Wt=Dt.isWebGLCubeRenderTarget===!0;if(At.__boundDepthTexture!==Dt.depthTexture){let tn=Dt.depthTexture;if(At.__depthDisposeCallback)At.__depthDisposeCallback();if(tn){let rn=()=>{delete At.__boundDepthTexture,delete At.__depthDisposeCallback,tn.removeEventListener("dispose",rn)};tn.addEventListener("dispose",rn),At.__depthDisposeCallback=rn}At.__boundDepthTexture=tn}if(Dt.depthTexture&&!At.__autoAllocateDepthBuffer){if(Wt)throw Error("target.depthTexture not supported in Cube render targets");let tn=Dt.texture.mipmaps;if(tn&&tn.length>0)Hn(At.__webglFramebuffer[0],Dt);else Hn(At.__webglFramebuffer,Dt)}else if(Wt){At.__webglDepthbuffer=[];for(let tn=0;tn<6;tn++)if(dt.bindFramebuffer(ht.FRAMEBUFFER,At.__webglFramebuffer[tn]),At.__webglDepthbuffer[tn]===void 0)At.__webglDepthbuffer[tn]=ht.createRenderbuffer(),kn(At.__webglDepthbuffer[tn],Dt,!1);else{let rn=Dt.stencilBuffer?ht.DEPTH_STENCIL_ATTACHMENT:ht.DEPTH_ATTACHMENT,Kt=At.__webglDepthbuffer[tn];ht.bindRenderbuffer(ht.RENDERBUFFER,Kt),ht.framebufferRenderbuffer(ht.FRAMEBUFFER,rn,ht.RENDERBUFFER,Kt)}}else{let tn=Dt.texture.mipmaps;if(tn&&tn.length>0)dt.bindFramebuffer(ht.FRAMEBUFFER,At.__webglFramebuffer[0]);else dt.bindFramebuffer(ht.FRAMEBUFFER,At.__webglFramebuffer);if(At.__webglDepthbuffer===void 0)At.__webglDepthbuffer=ht.createRenderbuffer(),kn(At.__webglDepthbuffer,Dt,!1);else{let rn=Dt.stencilBuffer?ht.DEPTH_STENCIL_ATTACHMENT:ht.DEPTH_ATTACHMENT,Kt=At.__webglDepthbuffer;ht.bindRenderbuffer(ht.RENDERBUFFER,Kt),ht.framebufferRenderbuffer(ht.FRAMEBUFFER,rn,ht.RENDERBUFFER,Kt)}}dt.bindFramebuffer(ht.FRAMEBUFFER,null)}function Nt(Dt,At,Wt){let tn=ft.get(Dt);if(At!==void 0)Rn(tn.__webglFramebuffer,Dt,Dt.texture,ht.COLOR_ATTACHMENT0,ht.TEXTURE_2D,0);if(Wt!==void 0)_i(Dt)}function ai(Dt){let At=Dt.texture,Wt=ft.get(Dt),tn=ft.get(At);Dt.addEventListener("dispose",kt);let rn=Dt.textures,Kt=Dt.isWebGLCubeRenderTarget===!0,Sn=rn.length>1;if(!Sn){if(tn.__webglTexture===void 0)tn.__webglTexture=ht.createTexture();tn.__version=At.version,gt.memory.textures++}if(Kt){Wt.__webglFramebuffer=[];for(let hn=0;hn<6;hn++)if(At.mipmaps&&At.mipmaps.length>0){Wt.__webglFramebuffer[hn]=[];for(let wn=0;wn<At.mipmaps.length;wn++)Wt.__webglFramebuffer[hn][wn]=ht.createFramebuffer()}else Wt.__webglFramebuffer[hn]=ht.createFramebuffer()}else{if(At.mipmaps&&At.mipmaps.length>0){Wt.__webglFramebuffer=[];for(let hn=0;hn<At.mipmaps.length;hn++)Wt.__webglFramebuffer[hn]=ht.createFramebuffer()}else Wt.__webglFramebuffer=ht.createFramebuffer();if(Sn)for(let hn=0,wn=rn.length;hn<wn;hn++){let Fn=ft.get(rn[hn]);if(Fn.__webglTexture===void 0)Fn.__webglTexture=ht.createTexture(),gt.memory.textures++}if(Dt.samples>0&&Un(Dt)===!1){Wt.__webglMultisampledFramebuffer=ht.createFramebuffer(),Wt.__webglColorRenderbuffer=[],dt.bindFramebuffer(ht.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer);for(let hn=0;hn<rn.length;hn++){let wn=rn[hn];Wt.__webglColorRenderbuffer[hn]=ht.createRenderbuffer(),ht.bindRenderbuffer(ht.RENDERBUFFER,Wt.__webglColorRenderbuffer[hn]);let Fn=mt.convert(wn.format,wn.colorSpace),cn=mt.convert(wn.type),xn=It(wn.internalFormat,Fn,cn,wn.colorSpace,Dt.isXRRenderTarget===!0),Cn=Pn(Dt);ht.renderbufferStorageMultisample(ht.RENDERBUFFER,Cn,xn,Dt.width,Dt.height),ht.framebufferRenderbuffer(ht.FRAMEBUFFER,ht.COLOR_ATTACHMENT0+hn,ht.RENDERBUFFER,Wt.__webglColorRenderbuffer[hn])}if(ht.bindRenderbuffer(ht.RENDERBUFFER,null),Dt.depthBuffer)Wt.__webglDepthRenderbuffer=ht.createRenderbuffer(),kn(Wt.__webglDepthRenderbuffer,Dt,!0);dt.bindFramebuffer(ht.FRAMEBUFFER,null)}}if(Kt){dt.bindTexture(ht.TEXTURE_CUBE_MAP,tn.__webglTexture),Jn(ht.TEXTURE_CUBE_MAP,At);for(let hn=0;hn<6;hn++)if(At.mipmaps&&At.mipmaps.length>0)for(let wn=0;wn<At.mipmaps.length;wn++)Rn(Wt.__webglFramebuffer[hn][wn],Dt,At,ht.COLOR_ATTACHMENT0,ht.TEXTURE_CUBE_MAP_POSITIVE_X+hn,wn);else Rn(Wt.__webglFramebuffer[hn],Dt,At,ht.COLOR_ATTACHMENT0,ht.TEXTURE_CUBE_MAP_POSITIVE_X+hn,0);if(bt(At))Et(ht.TEXTURE_CUBE_MAP);dt.unbindTexture()}else if(Sn){for(let hn=0,wn=rn.length;hn<wn;hn++){let Fn=rn[hn],cn=ft.get(Fn),xn=ht.TEXTURE_2D;if(Dt.isWebGL3DRenderTarget||Dt.isWebGLArrayRenderTarget)xn=Dt.isWebGL3DRenderTarget?ht.TEXTURE_3D:ht.TEXTURE_2D_ARRAY;if(dt.bindTexture(xn,cn.__webglTexture),Jn(xn,Fn),Rn(Wt.__webglFramebuffer,Dt,Fn,ht.COLOR_ATTACHMENT0+hn,xn,0),bt(Fn))Et(xn)}dt.unbindTexture()}else{let hn=ht.TEXTURE_2D;if(Dt.isWebGL3DRenderTarget||Dt.isWebGLArrayRenderTarget)hn=Dt.isWebGL3DRenderTarget?ht.TEXTURE_3D:ht.TEXTURE_2D_ARRAY;if(dt.bindTexture(hn,tn.__webglTexture),Jn(hn,At),At.mipmaps&&At.mipmaps.length>0)for(let wn=0;wn<At.mipmaps.length;wn++)Rn(Wt.__webglFramebuffer[wn],Dt,At,ht.COLOR_ATTACHMENT0,hn,wn);else Rn(Wt.__webglFramebuffer,Dt,At,ht.COLOR_ATTACHMENT0,hn,0);if(bt(At))Et(hn);dt.unbindTexture()}if(Dt.depthBuffer)_i(Dt)}function Vn(Dt){let At=Dt.textures;for(let Wt=0,tn=At.length;Wt<tn;Wt++){let rn=At[Wt];if(bt(rn)){let Kt=Ot(Dt),Sn=ft.get(rn).__webglTexture;dt.bindTexture(Kt,Sn),Et(Kt),dt.unbindTexture()}}}let zn=[],An=[];function oi(Dt){if(Dt.samples>0){if(Un(Dt)===!1){let{textures:At,width:Wt,height:tn}=Dt,rn=ht.COLOR_BUFFER_BIT,Kt=Dt.stencilBuffer?ht.DEPTH_STENCIL_ATTACHMENT:ht.DEPTH_ATTACHMENT,Sn=ft.get(Dt),hn=At.length>1;if(hn)for(let Fn=0;Fn<At.length;Fn++)dt.bindFramebuffer(ht.FRAMEBUFFER,Sn.__webglMultisampledFramebuffer),ht.framebufferRenderbuffer(ht.FRAMEBUFFER,ht.COLOR_ATTACHMENT0+Fn,ht.RENDERBUFFER,null),dt.bindFramebuffer(ht.FRAMEBUFFER,Sn.__webglFramebuffer),ht.framebufferTexture2D(ht.DRAW_FRAMEBUFFER,ht.COLOR_ATTACHMENT0+Fn,ht.TEXTURE_2D,null,0);dt.bindFramebuffer(ht.READ_FRAMEBUFFER,Sn.__webglMultisampledFramebuffer);let wn=Dt.texture.mipmaps;if(wn&&wn.length>0)dt.bindFramebuffer(ht.DRAW_FRAMEBUFFER,Sn.__webglFramebuffer[0]);else dt.bindFramebuffer(ht.DRAW_FRAMEBUFFER,Sn.__webglFramebuffer);for(let Fn=0;Fn<At.length;Fn++){if(Dt.resolveDepthBuffer){if(Dt.depthBuffer)rn|=ht.DEPTH_BUFFER_BIT;if(Dt.stencilBuffer&&Dt.resolveStencilBuffer)rn|=ht.STENCIL_BUFFER_BIT}if(hn){ht.framebufferRenderbuffer(ht.READ_FRAMEBUFFER,ht.COLOR_ATTACHMENT0,ht.RENDERBUFFER,Sn.__webglColorRenderbuffer[Fn]);let cn=ft.get(At[Fn]).__webglTexture;ht.framebufferTexture2D(ht.DRAW_FRAMEBUFFER,ht.COLOR_ATTACHMENT0,ht.TEXTURE_2D,cn,0)}if(ht.blitFramebuffer(0,0,Wt,tn,0,0,Wt,tn,rn,ht.NEAREST),xt===!0){if(zn.length=0,An.length=0,zn.push(ht.COLOR_ATTACHMENT0+Fn),Dt.depthBuffer&&Dt.resolveDepthBuffer===!1)zn.push(Kt),An.push(Kt),ht.invalidateFramebuffer(ht.DRAW_FRAMEBUFFER,An);ht.invalidateFramebuffer(ht.READ_FRAMEBUFFER,zn)}}if(dt.bindFramebuffer(ht.READ_FRAMEBUFFER,null),dt.bindFramebuffer(ht.DRAW_FRAMEBUFFER,null),hn)for(let Fn=0;Fn<At.length;Fn++){dt.bindFramebuffer(ht.FRAMEBUFFER,Sn.__webglMultisampledFramebuffer),ht.framebufferRenderbuffer(ht.FRAMEBUFFER,ht.COLOR_ATTACHMENT0+Fn,ht.RENDERBUFFER,Sn.__webglColorRenderbuffer[Fn]);let cn=ft.get(At[Fn]).__webglTexture;dt.bindFramebuffer(ht.FRAMEBUFFER,Sn.__webglFramebuffer),ht.framebufferTexture2D(ht.DRAW_FRAMEBUFFER,ht.COLOR_ATTACHMENT0+Fn,ht.TEXTURE_2D,cn,0)}dt.bindFramebuffer(ht.DRAW_FRAMEBUFFER,Sn.__webglMultisampledFramebuffer)}else if(Dt.depthBuffer&&Dt.resolveDepthBuffer===!1&&xt){let At=Dt.stencilBuffer?ht.DEPTH_STENCIL_ATTACHMENT:ht.DEPTH_ATTACHMENT;ht.invalidateFramebuffer(ht.DRAW_FRAMEBUFFER,[At])}}}function Pn(Dt){return Math.min(pt.maxSamples,Dt.samples)}function Un(Dt){let At=ft.get(Dt);return Dt.samples>0&&ut.has("WEBGL_multisampled_render_to_texture")===!0&&At.__useRenderToTexture!==!1}function yi(Dt){let At=gt.render.frame;if(yt.get(Dt)!==At)yt.set(Dt,At),Dt.update()}function xi(Dt,At){let{colorSpace:Wt,format:tn,type:rn}=Dt;if(Dt.isCompressedTexture===!0||Dt.isVideoTexture===!0)return At;if(Wt!==A&&Wt!==F)if(r.getTransfer(Wt)===si){if(tn!==v||rn!==o)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",Wt);return At}function fi(Dt){if(typeof HTMLImageElement<"u"&&Dt instanceof HTMLImageElement)vt.width=Dt.naturalWidth||Dt.width,vt.height=Dt.naturalHeight||Dt.height;else if(typeof VideoFrame<"u"&&Dt instanceof VideoFrame)vt.width=Dt.displayWidth,vt.height=Dt.displayHeight;else vt.width=Dt.width,vt.height=Dt.height;return vt}this.allocateTextureUnit=Qt,this.resetTextureUnits=Jt,this.setTexture2D=sn,this.setTexture2DArray=jt,this.setTexture3D=on,this.setTextureCube=$t,this.rebindTextures=Nt,this.setupRenderTarget=ai,this.updateRenderTargetMipmap=Vn,this.updateMultisampleRenderTarget=oi,this.setupDepthRenderbuffer=_i,this.setupFrameBufferTexture=Rn,this.useMultisampledRTT=Un}function sg(ht,ut){function dt(ft,pt=F){let mt,gt=r.getTransfer(pt);if(ft===o)return ht.UNSIGNED_BYTE;if(ft===io)return ht.UNSIGNED_SHORT_4_4_4_4;if(ft===so)return ht.UNSIGNED_SHORT_5_5_5_1;if(ft===Me)return ht.UNSIGNED_INT_5_9_9_9_REV;if(ft===Ie)return ht.UNSIGNED_INT_10F_11F_11F_REV;if(ft===Sc)return ht.BYTE;if(ft===bc)return ht.SHORT;if(ft===gr)return ht.UNSIGNED_SHORT;if(ft===no)return ht.INT;if(ft===$s)return ht.UNSIGNED_INT;if(ft===y)return ht.FLOAT;if(ft===_)return ht.HALF_FLOAT;if(ft===Ec)return ht.ALPHA;if(ft===me)return ht.RGB;if(ft===v)return ht.RGBA;if(ft===aa)return ht.DEPTH_COMPONENT;if(ft===_r)return ht.DEPTH_STENCIL;if(ft===Q)return ht.RED;if(ft===ro)return ht.RED_INTEGER;if(ft===H)return ht.RG;if(ft===ao)return ht.RG_INTEGER;if(ft===oo)return ht.RGBA_INTEGER;if(ft===ne||ft===z||ft===ie||ft===ge)if(gt===si)if(mt=ut.get("WEBGL_compressed_texture_s3tc_srgb"),mt!==null){if(ft===ne)return mt.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(ft===z)return mt.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(ft===ie)return mt.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(ft===ge)return mt.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(mt=ut.get("WEBGL_compressed_texture_s3tc"),mt!==null){if(ft===ne)return mt.COMPRESSED_RGB_S3TC_DXT1_EXT;if(ft===z)return mt.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(ft===ie)return mt.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(ft===ge)return mt.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(ft===Te||ft===lo||ft===se||ft===ye)if(mt=ut.get("WEBGL_compressed_texture_pvrtc"),mt!==null){if(ft===Te)return mt.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(ft===lo)return mt.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(ft===se)return mt.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(ft===ye)return mt.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(ft===Re||ft===_e||ft===Ee)if(mt=ut.get("WEBGL_compressed_texture_etc"),mt!==null){if(ft===Re||ft===_e)return gt===si?mt.COMPRESSED_SRGB8_ETC2:mt.COMPRESSED_RGB8_ETC2;if(ft===Ee)return gt===si?mt.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:mt.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(ft===V||ft===co||ft===ho||ft===uo||ft===re||ft===fo||ft===po||ft===mo||ft===go||ft===_o||ft===xo||ft===vo||ft===yo||ft===Mo)if(mt=ut.get("WEBGL_compressed_texture_astc"),mt!==null){if(ft===V)return gt===si?mt.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:mt.COMPRESSED_RGBA_ASTC_4x4_KHR;if(ft===co)return gt===si?mt.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:mt.COMPRESSED_RGBA_ASTC_5x4_KHR;if(ft===ho)return gt===si?mt.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:mt.COMPRESSED_RGBA_ASTC_5x5_KHR;if(ft===uo)return gt===si?mt.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:mt.COMPRESSED_RGBA_ASTC_6x5_KHR;if(ft===re)return gt===si?mt.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:mt.COMPRESSED_RGBA_ASTC_6x6_KHR;if(ft===fo)return gt===si?mt.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:mt.COMPRESSED_RGBA_ASTC_8x5_KHR;if(ft===po)return gt===si?mt.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:mt.COMPRESSED_RGBA_ASTC_8x6_KHR;if(ft===mo)return gt===si?mt.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:mt.COMPRESSED_RGBA_ASTC_8x8_KHR;if(ft===go)return gt===si?mt.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:mt.COMPRESSED_RGBA_ASTC_10x5_KHR;if(ft===_o)return gt===si?mt.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:mt.COMPRESSED_RGBA_ASTC_10x6_KHR;if(ft===xo)return gt===si?mt.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:mt.COMPRESSED_RGBA_ASTC_10x8_KHR;if(ft===vo)return gt===si?mt.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:mt.COMPRESSED_RGBA_ASTC_10x10_KHR;if(ft===yo)return gt===si?mt.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:mt.COMPRESSED_RGBA_ASTC_12x10_KHR;if(ft===Mo)return gt===si?mt.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:mt.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(ft===oe||ft===So||ft===Be)if(mt=ut.get("EXT_texture_compression_bptc"),mt!==null){if(ft===oe)return gt===si?mt.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:mt.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(ft===So)return mt.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(ft===Be)return mt.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(ft===De||ft===Le||ft===Pe||ft===Fe)if(mt=ut.get("EXT_texture_compression_rgtc"),mt!==null){if(ft===De)return mt.COMPRESSED_RED_RGTC1_EXT;if(ft===Le)return mt.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(ft===Pe)return mt.COMPRESSED_RED_GREEN_RGTC2_EXT;if(ft===Fe)return mt.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(ft===Ks)return ht.UNSIGNED_INT_24_8;return ht[ft]!==void 0?ht[ft]:null}return{convert:dt}}var rg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ag=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Th{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(ht,ut){if(this.texture===null){let dt=new fa(ht.texture);if(ht.depthNear!==ut.depthNear||ht.depthFar!==ut.depthFar)this.depthNear=ht.depthNear,this.depthFar=ht.depthFar;this.texture=dt}}getMesh(ht){if(this.texture!==null){if(this.mesh===null){let ut=ht.cameras[0].viewport,dt=new Yi({vertexShader:rg,fragmentShader:ag,uniforms:{depthColor:{value:this.texture},depthWidth:{value:ut.z},depthHeight:{value:ut.w}}});this.mesh=new t(new S(20,20),dt)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ah extends fs{constructor(ht,ut){super();let dt=this,ft=null,pt=1,mt=null,gt="local-floor",_t=1,xt=null,vt=null,yt=null,Mt=null,St=null,Tt=null,Rt=typeof XRWebGLBinding<"u",Ct=new Th,bt={},Et=ut.getContextAttributes(),Ot=null,It=null,Ut=[],Ht=[],Ft=new s,kt=null,Yt=new g;Yt.viewport=new Qn;let Lt=new g;Lt.viewport=new Qn;let Pt=[Yt,Lt],Bt=new Go,Jt=null,Qt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(en){let pn=Ut[en];if(pn===void 0)pn=new yr,Ut[en]=pn;return pn.getTargetRaySpace()},this.getControllerGrip=function(en){let pn=Ut[en];if(pn===void 0)pn=new yr,Ut[en]=pn;return pn.getGripSpace()},this.getHand=function(en){let pn=Ut[en];if(pn===void 0)pn=new yr,Ut[en]=pn;return pn.getHandSpace()};function Zt(en){let pn=Ht.indexOf(en.inputSource);if(pn===-1)return;let un=Ut[pn];if(un!==void 0)un.update(en.inputSource,en.frame,xt||mt),un.dispatchEvent({type:en.type,data:en.inputSource})}function sn(){ft.removeEventListener("select",Zt),ft.removeEventListener("selectstart",Zt),ft.removeEventListener("selectend",Zt),ft.removeEventListener("squeeze",Zt),ft.removeEventListener("squeezestart",Zt),ft.removeEventListener("squeezeend",Zt),ft.removeEventListener("end",sn),ft.removeEventListener("inputsourceschange",jt);for(let en=0;en<Ut.length;en++){let pn=Ht[en];if(pn===null)continue;Ht[en]=null,Ut[en].disconnect(pn)}Jt=null,Qt=null,Ct.reset();for(let en in bt)delete bt[en];ht.setRenderTarget(Ot),St=null,Mt=null,yt=null,ft=null,It=null,$n.stop(),dt.isPresenting=!1,ht.setPixelRatio(kt),ht.setSize(Ft.width,Ft.height,!1),dt.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(en){if(pt=en,dt.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(en){if(gt=en,dt.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return xt||mt},this.setReferenceSpace=function(en){xt=en},this.getBaseLayer=function(){return Mt!==null?Mt:St},this.getBinding=function(){if(yt===null&&Rt)yt=new XRWebGLBinding(ft,ut);return yt},this.getFrame=function(){return Tt},this.getSession=function(){return ft},this.setSession=async function(en){if(ft=en,ft!==null){if(Ot=ht.getRenderTarget(),ft.addEventListener("select",Zt),ft.addEventListener("selectstart",Zt),ft.addEventListener("selectend",Zt),ft.addEventListener("squeeze",Zt),ft.addEventListener("squeezestart",Zt),ft.addEventListener("squeezeend",Zt),ft.addEventListener("end",sn),ft.addEventListener("inputsourceschange",jt),Et.xrCompatible!==!0)await ut.makeXRCompatible();if(kt=ht.getPixelRatio(),ht.getSize(Ft),!(Rt&&("createProjectionLayer"in XRWebGLBinding.prototype))){let un={antialias:Et.antialias,alpha:!0,depth:Et.depth,stencil:Et.stencil,framebufferScaleFactor:pt};St=new XRWebGLLayer(ft,ut,un),ft.updateRenderState({baseLayer:St}),ht.setPixelRatio(1),ht.setSize(St.framebufferWidth,St.framebufferHeight,!1),It=new rs(St.framebufferWidth,St.framebufferHeight,{format:v,type:o,colorSpace:ht.outputColorSpace,stencilBuffer:Et.stencil,resolveDepthBuffer:St.ignoreDepthValues===!1,resolveStencilBuffer:St.ignoreDepthValues===!1})}else{let un=null,Rn=null,kn=null;if(Et.depth)kn=Et.stencil?ut.DEPTH24_STENCIL8:ut.DEPTH_COMPONENT24,un=Et.stencil?_r:aa,Rn=Et.stencil?Ks:$s;let Hn={colorFormat:ut.RGBA8,depthFormat:kn,scaleFactor:pt};yt=this.getBinding(),Mt=yt.createProjectionLayer(Hn),ft.updateRenderState({layers:[Mt]}),ht.setPixelRatio(1),ht.setSize(Mt.textureWidth,Mt.textureHeight,!1),It=new rs(Mt.textureWidth,Mt.textureHeight,{format:v,type:o,depthTexture:new da(Mt.textureWidth,Mt.textureHeight,Rn,void 0,void 0,void 0,void 0,void 0,void 0,un),stencilBuffer:Et.stencil,colorSpace:ht.outputColorSpace,samples:Et.antialias?4:0,resolveDepthBuffer:Mt.ignoreDepthValues===!1,resolveStencilBuffer:Mt.ignoreDepthValues===!1})}It.isXRRenderTarget=!0,this.setFoveation(_t),xt=null,mt=await ft.requestReferenceSpace(gt),$n.setContext(ft),$n.start(),dt.isPresenting=!0,dt.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(ft!==null)return ft.environmentBlendMode},this.getDepthTexture=function(){return Ct.getDepthTexture()};function jt(en){for(let pn=0;pn<en.removed.length;pn++){let un=en.removed[pn],Rn=Ht.indexOf(un);if(Rn>=0)Ht[Rn]=null,Ut[Rn].disconnect(un)}for(let pn=0;pn<en.added.length;pn++){let un=en.added[pn],Rn=Ht.indexOf(un);if(Rn===-1){for(let Hn=0;Hn<Ut.length;Hn++)if(Hn>=Ht.length){Ht.push(un),Rn=Hn;break}else if(Ht[Hn]===null){Ht[Hn]=un,Rn=Hn;break}if(Rn===-1)break}let kn=Ut[Rn];if(kn)kn.connect(un)}}let on=new e,$t=new e;function mn(en,pn,un){on.setFromMatrixPosition(pn.matrixWorld),$t.setFromMatrixPosition(un.matrixWorld);let Rn=on.distanceTo($t),kn=pn.projectionMatrix.elements,Hn=un.projectionMatrix.elements,_i=kn[14]/(kn[10]-1),Nt=kn[14]/(kn[10]+1),ai=(kn[9]+1)/kn[5],Vn=(kn[9]-1)/kn[5],zn=(kn[8]-1)/kn[0],An=(Hn[8]+1)/Hn[0],oi=_i*zn,Pn=_i*An,Un=Rn/(-zn+An),yi=Un*-zn;if(pn.matrixWorld.decompose(en.position,en.quaternion,en.scale),en.translateX(yi),en.translateZ(Un),en.matrixWorld.compose(en.position,en.quaternion,en.scale),en.matrixWorldInverse.copy(en.matrixWorld).invert(),kn[10]===-1)en.projectionMatrix.copy(pn.projectionMatrix),en.projectionMatrixInverse.copy(pn.projectionMatrixInverse);else{let xi=_i+Un,fi=Nt+Un,Dt=oi-yi,At=Pn+(Rn-yi),Wt=ai*Nt/fi*xi,tn=Vn*Nt/fi*xi;en.projectionMatrix.makePerspective(Dt,At,Wt,tn,xi,fi),en.projectionMatrixInverse.copy(en.projectionMatrix).invert()}}function yn(en,pn){if(pn===null)en.matrixWorld.copy(en.matrix);else en.matrixWorld.multiplyMatrices(pn.matrixWorld,en.matrix);en.matrixWorldInverse.copy(en.matrixWorld).invert()}this.updateCamera=function(en){if(ft===null)return;let{near:pn,far:un}=en;if(Ct.texture!==null){if(Ct.depthNear>0)pn=Ct.depthNear;if(Ct.depthFar>0)un=Ct.depthFar}if(Bt.near=Lt.near=Yt.near=pn,Bt.far=Lt.far=Yt.far=un,Jt!==Bt.near||Qt!==Bt.far)ft.updateRenderState({depthNear:Bt.near,depthFar:Bt.far}),Jt=Bt.near,Qt=Bt.far;Bt.layers.mask=en.layers.mask|6,Yt.layers.mask=Bt.layers.mask&3,Lt.layers.mask=Bt.layers.mask&5;let Rn=en.parent,kn=Bt.cameras;yn(Bt,Rn);for(let Hn=0;Hn<kn.length;Hn++)yn(kn[Hn],Rn);if(kn.length===2)mn(Bt,Yt,Lt);else Bt.projectionMatrix.copy(Yt.projectionMatrix);Bn(en,Bt,Rn)};function Bn(en,pn,un){if(un===null)en.matrix.copy(pn.matrixWorld);else en.matrix.copy(un.matrixWorld),en.matrix.invert(),en.matrix.multiply(pn.matrixWorld);if(en.matrix.decompose(en.position,en.quaternion,en.scale),en.updateMatrixWorld(!0),en.projectionMatrix.copy(pn.projectionMatrix),en.projectionMatrixInverse.copy(pn.projectionMatrixInverse),en.isPerspectiveCamera)en.fov=Ss*2*Math.atan(1/en.projectionMatrix.elements[5]),en.zoom=1}this.getCamera=function(){return Bt},this.getFoveation=function(){if(Mt===null&&St===null)return;return _t},this.setFoveation=function(en){if(_t=en,Mt!==null)Mt.fixedFoveation=en;if(St!==null&&St.fixedFoveation!==void 0)St.fixedFoveation=en},this.hasDepthSensing=function(){return Ct.texture!==null},this.getDepthSensingMesh=function(){return Ct.getMesh(Bt)},this.getCameraTexture=function(en){return bt[en]};let Jn=null;function di(en,pn){if(vt=pn.getViewerPose(xt||mt),Tt=pn,vt!==null){let un=vt.views;if(St!==null)ht.setRenderTargetFramebuffer(It,St.framebuffer),ht.setRenderTarget(It);let Rn=!1;if(un.length!==Bt.cameras.length)Bt.cameras.length=0,Rn=!0;for(let Nt=0;Nt<un.length;Nt++){let ai=un[Nt],Vn=null;if(St!==null)Vn=St.getViewport(ai);else{let An=yt.getViewSubImage(Mt,ai);if(Vn=An.viewport,Nt===0)ht.setRenderTargetTextures(It,An.colorTexture,An.depthStencilTexture),ht.setRenderTarget(It)}let zn=Pt[Nt];if(zn===void 0)zn=new g,zn.layers.enable(Nt),zn.viewport=new Qn,Pt[Nt]=zn;if(zn.matrix.fromArray(ai.transform.matrix),zn.matrix.decompose(zn.position,zn.quaternion,zn.scale),zn.projectionMatrix.fromArray(ai.projectionMatrix),zn.projectionMatrixInverse.copy(zn.projectionMatrix).invert(),zn.viewport.set(Vn.x,Vn.y,Vn.width,Vn.height),Nt===0)Bt.matrix.copy(zn.matrix),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale);if(Rn===!0)Bt.cameras.push(zn)}let kn=ft.enabledFeatures;if(kn&&kn.includes("depth-sensing")&&ft.depthUsage=="gpu-optimized"&&Rt){yt=dt.getBinding();let Nt=yt.getDepthInformation(un[0]);if(Nt&&Nt.isValid&&Nt.texture)Ct.init(Nt,ft.renderState)}if(kn&&kn.includes("camera-access")&&Rt){ht.state.unbindTexture(),yt=dt.getBinding();for(let Nt=0;Nt<un.length;Nt++){let ai=un[Nt].camera;if(ai){let Vn=bt[ai];if(!Vn)Vn=new fa,bt[ai]=Vn;let zn=yt.getCameraImage(ai);Vn.sourceTexture=zn}}}}for(let un=0;un<Ut.length;un++){let Rn=Ht[un],kn=Ut[un];if(Rn!==null&&kn!==void 0)kn.update(Rn,pn,xt||mt)}if(Jn)Jn(en,pn);if(pn.detectedPlanes)dt.dispatchEvent({type:"planesdetected",data:pn});Tt=null}let $n=new mh;$n.setAnimationLoop(di),this.setAnimationLoop=function(en){Jn=en},this.dispose=function(){}}}var ws=new Gi,og=new i;function lg(ht,ut){function dt(bt,Et){if(bt.matrixAutoUpdate===!0)bt.updateMatrix();Et.value.copy(bt.matrix)}function ft(bt,Et){if(Et.color.getRGB(bt.fogColor.value,Po(ht)),Et.isFog)bt.fogNear.value=Et.near,bt.fogFar.value=Et.far;else if(Et.isFogExp2)bt.fogDensity.value=Et.density}function pt(bt,Et,Ot,It,Ut){if(Et.isMeshBasicMaterial)mt(bt,Et);else if(Et.isMeshLambertMaterial)mt(bt,Et);else if(Et.isMeshToonMaterial)mt(bt,Et),Mt(bt,Et);else if(Et.isMeshPhongMaterial)mt(bt,Et),yt(bt,Et);else if(Et.isMeshStandardMaterial){if(mt(bt,Et),St(bt,Et),Et.isMeshPhysicalMaterial)Tt(bt,Et,Ut)}else if(Et.isMeshMatcapMaterial)mt(bt,Et),Rt(bt,Et);else if(Et.isMeshDepthMaterial)mt(bt,Et);else if(Et.isMeshDistanceMaterial)mt(bt,Et),Ct(bt,Et);else if(Et.isMeshNormalMaterial)mt(bt,Et);else if(Et.isLineBasicMaterial){if(gt(bt,Et),Et.isLineDashedMaterial)_t(bt,Et)}else if(Et.isPointsMaterial)xt(bt,Et,Ot,It);else if(Et.isSpriteMaterial)vt(bt,Et);else if(Et.isShadowMaterial)bt.color.value.copy(Et.color),bt.opacity.value=Et.opacity;else if(Et.isShaderMaterial)Et.uniformsNeedUpdate=!1}function mt(bt,Et){if(bt.opacity.value=Et.opacity,Et.color)bt.diffuse.value.copy(Et.color);if(Et.emissive)bt.emissive.value.copy(Et.emissive).multiplyScalar(Et.emissiveIntensity);if(Et.map)bt.map.value=Et.map,dt(Et.map,bt.mapTransform);if(Et.alphaMap)bt.alphaMap.value=Et.alphaMap,dt(Et.alphaMap,bt.alphaMapTransform);if(Et.bumpMap){if(bt.bumpMap.value=Et.bumpMap,dt(Et.bumpMap,bt.bumpMapTransform),bt.bumpScale.value=Et.bumpScale,Et.side===Pi)bt.bumpScale.value*=-1}if(Et.normalMap){if(bt.normalMap.value=Et.normalMap,dt(Et.normalMap,bt.normalMapTransform),bt.normalScale.value.copy(Et.normalScale),Et.side===Pi)bt.normalScale.value.negate()}if(Et.displacementMap)bt.displacementMap.value=Et.displacementMap,dt(Et.displacementMap,bt.displacementMapTransform),bt.displacementScale.value=Et.displacementScale,bt.displacementBias.value=Et.displacementBias;if(Et.emissiveMap)bt.emissiveMap.value=Et.emissiveMap,dt(Et.emissiveMap,bt.emissiveMapTransform);if(Et.specularMap)bt.specularMap.value=Et.specularMap,dt(Et.specularMap,bt.specularMapTransform);if(Et.alphaTest>0)bt.alphaTest.value=Et.alphaTest;let Ot=ut.get(Et),{envMap:It,envMapRotation:Ut}=Ot;if(It){if(bt.envMap.value=It,ws.copy(Ut),ws.x*=-1,ws.y*=-1,ws.z*=-1,It.isCubeTexture&&It.isRenderTargetTexture===!1)ws.y*=-1,ws.z*=-1;bt.envMapRotation.value.setFromMatrix4(og.makeRotationFromEuler(ws)),bt.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1,bt.reflectivity.value=Et.reflectivity,bt.ior.value=Et.ior,bt.refractionRatio.value=Et.refractionRatio}if(Et.lightMap)bt.lightMap.value=Et.lightMap,bt.lightMapIntensity.value=Et.lightMapIntensity,dt(Et.lightMap,bt.lightMapTransform);if(Et.aoMap)bt.aoMap.value=Et.aoMap,bt.aoMapIntensity.value=Et.aoMapIntensity,dt(Et.aoMap,bt.aoMapTransform)}function gt(bt,Et){if(bt.diffuse.value.copy(Et.color),bt.opacity.value=Et.opacity,Et.map)bt.map.value=Et.map,dt(Et.map,bt.mapTransform)}function _t(bt,Et){bt.dashSize.value=Et.dashSize,bt.totalSize.value=Et.dashSize+Et.gapSize,bt.scale.value=Et.scale}function xt(bt,Et,Ot,It){if(bt.diffuse.value.copy(Et.color),bt.opacity.value=Et.opacity,bt.size.value=Et.size*Ot,bt.scale.value=It*0.5,Et.map)bt.map.value=Et.map,dt(Et.map,bt.uvTransform);if(Et.alphaMap)bt.alphaMap.value=Et.alphaMap,dt(Et.alphaMap,bt.alphaMapTransform);if(Et.alphaTest>0)bt.alphaTest.value=Et.alphaTest}function vt(bt,Et){if(bt.diffuse.value.copy(Et.color),bt.opacity.value=Et.opacity,bt.rotation.value=Et.rotation,Et.map)bt.map.value=Et.map,dt(Et.map,bt.mapTransform);if(Et.alphaMap)bt.alphaMap.value=Et.alphaMap,dt(Et.alphaMap,bt.alphaMapTransform);if(Et.alphaTest>0)bt.alphaTest.value=Et.alphaTest}function yt(bt,Et){bt.specular.value.copy(Et.specular),bt.shininess.value=Math.max(Et.shininess,0.0001)}function Mt(bt,Et){if(Et.gradientMap)bt.gradientMap.value=Et.gradientMap}function St(bt,Et){if(bt.metalness.value=Et.metalness,Et.metalnessMap)bt.metalnessMap.value=Et.metalnessMap,dt(Et.metalnessMap,bt.metalnessMapTransform);if(bt.roughness.value=Et.roughness,Et.roughnessMap)bt.roughnessMap.value=Et.roughnessMap,dt(Et.roughnessMap,bt.roughnessMapTransform);if(Et.envMap)bt.envMapIntensity.value=Et.envMapIntensity}function Tt(bt,Et,Ot){if(bt.ior.value=Et.ior,Et.sheen>0){if(bt.sheenColor.value.copy(Et.sheenColor).multiplyScalar(Et.sheen),bt.sheenRoughness.value=Et.sheenRoughness,Et.sheenColorMap)bt.sheenColorMap.value=Et.sheenColorMap,dt(Et.sheenColorMap,bt.sheenColorMapTransform);if(Et.sheenRoughnessMap)bt.sheenRoughnessMap.value=Et.sheenRoughnessMap,dt(Et.sheenRoughnessMap,bt.sheenRoughnessMapTransform)}if(Et.clearcoat>0){if(bt.clearcoat.value=Et.clearcoat,bt.clearcoatRoughness.value=Et.clearcoatRoughness,Et.clearcoatMap)bt.clearcoatMap.value=Et.clearcoatMap,dt(Et.clearcoatMap,bt.clearcoatMapTransform);if(Et.clearcoatRoughnessMap)bt.clearcoatRoughnessMap.value=Et.clearcoatRoughnessMap,dt(Et.clearcoatRoughnessMap,bt.clearcoatRoughnessMapTransform);if(Et.clearcoatNormalMap){if(bt.clearcoatNormalMap.value=Et.clearcoatNormalMap,dt(Et.clearcoatNormalMap,bt.clearcoatNormalMapTransform),bt.clearcoatNormalScale.value.copy(Et.clearcoatNormalScale),Et.side===Pi)bt.clearcoatNormalScale.value.negate()}}if(Et.dispersion>0)bt.dispersion.value=Et.dispersion;if(Et.iridescence>0){if(bt.iridescence.value=Et.iridescence,bt.iridescenceIOR.value=Et.iridescenceIOR,bt.iridescenceThicknessMinimum.value=Et.iridescenceThicknessRange[0],bt.iridescenceThicknessMaximum.value=Et.iridescenceThicknessRange[1],Et.iridescenceMap)bt.iridescenceMap.value=Et.iridescenceMap,dt(Et.iridescenceMap,bt.iridescenceMapTransform);if(Et.iridescenceThicknessMap)bt.iridescenceThicknessMap.value=Et.iridescenceThicknessMap,dt(Et.iridescenceThicknessMap,bt.iridescenceThicknessMapTransform)}if(Et.transmission>0){if(bt.transmission.value=Et.transmission,bt.transmissionSamplerMap.value=Ot.texture,bt.transmissionSamplerSize.value.set(Ot.width,Ot.height),Et.transmissionMap)bt.transmissionMap.value=Et.transmissionMap,dt(Et.transmissionMap,bt.transmissionMapTransform);if(bt.thickness.value=Et.thickness,Et.thicknessMap)bt.thicknessMap.value=Et.thicknessMap,dt(Et.thicknessMap,bt.thicknessMapTransform);bt.attenuationDistance.value=Et.attenuationDistance,bt.attenuationColor.value.copy(Et.attenuationColor)}if(Et.anisotropy>0){if(bt.anisotropyVector.value.set(Et.anisotropy*Math.cos(Et.anisotropyRotation),Et.anisotropy*Math.sin(Et.anisotropyRotation)),Et.anisotropyMap)bt.anisotropyMap.value=Et.anisotropyMap,dt(Et.anisotropyMap,bt.anisotropyMapTransform)}if(bt.specularIntensity.value=Et.specularIntensity,bt.specularColor.value.copy(Et.specularColor),Et.specularColorMap)bt.specularColorMap.value=Et.specularColorMap,dt(Et.specularColorMap,bt.specularColorMapTransform);if(Et.specularIntensityMap)bt.specularIntensityMap.value=Et.specularIntensityMap,dt(Et.specularIntensityMap,bt.specularIntensityMapTransform)}function Rt(bt,Et){if(Et.matcap)bt.matcap.value=Et.matcap}function Ct(bt,Et){let Ot=ut.get(Et).light;bt.referencePosition.value.setFromMatrixPosition(Ot.matrixWorld),bt.nearDistance.value=Ot.shadow.camera.near,bt.farDistance.value=Ot.shadow.camera.far}return{refreshFogUniforms:ft,refreshMaterialUniforms:pt}}function cg(ht,ut,dt,ft){let pt={},mt={},gt=[],_t=ht.getParameter(ht.MAX_UNIFORM_BUFFER_BINDINGS);function xt(Ot,It){let Ut=It.program;ft.uniformBlockBinding(Ot,Ut)}function vt(Ot,It){let Ut=pt[Ot.id];if(Ut===void 0)Rt(Ot),Ut=yt(Ot),pt[Ot.id]=Ut,Ot.addEventListener("dispose",bt);let Ht=It.program;ft.updateUBOMapping(Ot,Ht);let Ft=ut.render.frame;if(mt[Ot.id]!==Ft)St(Ot),mt[Ot.id]=Ft}function yt(Ot){let It=Mt();Ot.__bindingPointIndex=It;let Ut=ht.createBuffer(),{__size:Ht,usage:Ft}=Ot;return ht.bindBuffer(ht.UNIFORM_BUFFER,Ut),ht.bufferData(ht.UNIFORM_BUFFER,Ht,Ft),ht.bindBuffer(ht.UNIFORM_BUFFER,null),ht.bindBufferBase(ht.UNIFORM_BUFFER,It,Ut),Ut}function Mt(){for(let Ot=0;Ot<_t;Ot++)if(gt.indexOf(Ot)===-1)return gt.push(Ot),Ot;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function St(Ot){let It=pt[Ot.id],{uniforms:Ut,__cache:Ht}=Ot;ht.bindBuffer(ht.UNIFORM_BUFFER,It);for(let Ft=0,kt=Ut.length;Ft<kt;Ft++){let Yt=Array.isArray(Ut[Ft])?Ut[Ft]:[Ut[Ft]];for(let Lt=0,Pt=Yt.length;Lt<Pt;Lt++){let Bt=Yt[Lt];if(Tt(Bt,Ft,Lt,Ht)===!0){let Jt=Bt.__offset,Qt=Array.isArray(Bt.value)?Bt.value:[Bt.value],Zt=0;for(let sn=0;sn<Qt.length;sn++){let jt=Qt[sn],on=Ct(jt);if(typeof jt==="number"||typeof jt==="boolean")Bt.__data[0]=jt,ht.bufferSubData(ht.UNIFORM_BUFFER,Jt+Zt,Bt.__data);else if(jt.isMatrix3)Bt.__data[0]=jt.elements[0],Bt.__data[1]=jt.elements[1],Bt.__data[2]=jt.elements[2],Bt.__data[3]=0,Bt.__data[4]=jt.elements[3],Bt.__data[5]=jt.elements[4],Bt.__data[6]=jt.elements[5],Bt.__data[7]=0,Bt.__data[8]=jt.elements[6],Bt.__data[9]=jt.elements[7],Bt.__data[10]=jt.elements[8],Bt.__data[11]=0;else jt.toArray(Bt.__data,Zt),Zt+=on.storage/Float32Array.BYTES_PER_ELEMENT}ht.bufferSubData(ht.UNIFORM_BUFFER,Jt,Bt.__data)}}}ht.bindBuffer(ht.UNIFORM_BUFFER,null)}function Tt(Ot,It,Ut,Ht){let Ft=Ot.value,kt=It+"_"+Ut;if(Ht[kt]===void 0){if(typeof Ft==="number"||typeof Ft==="boolean")Ht[kt]=Ft;else Ht[kt]=Ft.clone();return!0}else{let Yt=Ht[kt];if(typeof Ft==="number"||typeof Ft==="boolean"){if(Yt!==Ft)return Ht[kt]=Ft,!0}else if(Yt.equals(Ft)===!1)return Yt.copy(Ft),!0}return!1}function Rt(Ot){let It=Ot.uniforms,Ut=0,Ht=16;for(let kt=0,Yt=It.length;kt<Yt;kt++){let Lt=Array.isArray(It[kt])?It[kt]:[It[kt]];for(let Pt=0,Bt=Lt.length;Pt<Bt;Pt++){let Jt=Lt[Pt],Qt=Array.isArray(Jt.value)?Jt.value:[Jt.value];for(let Zt=0,sn=Qt.length;Zt<sn;Zt++){let jt=Qt[Zt],on=Ct(jt),$t=Ut%Ht,mn=$t%on.boundary,yn=$t+mn;if(Ut+=mn,yn!==0&&Ht-yn<on.storage)Ut+=Ht-yn;Jt.__data=new Float32Array(on.storage/Float32Array.BYTES_PER_ELEMENT),Jt.__offset=Ut,Ut+=on.storage}}}let Ft=Ut%Ht;if(Ft>0)Ut+=Ht-Ft;return Ot.__size=Ut,Ot.__cache={},this}function Ct(Ot){let It={boundary:0,storage:0};if(typeof Ot==="number"||typeof Ot==="boolean")It.boundary=4,It.storage=4;else if(Ot.isVector2)It.boundary=8,It.storage=8;else if(Ot.isVector3||Ot.isColor)It.boundary=16,It.storage=12;else if(Ot.isVector4)It.boundary=16,It.storage=16;else if(Ot.isMatrix3)It.boundary=48,It.storage=48;else if(Ot.isMatrix4)It.boundary=64,It.storage=64;else if(Ot.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",Ot);return It}function bt(Ot){let It=Ot.target;It.removeEventListener("dispose",bt);let Ut=gt.indexOf(It.__bindingPointIndex);gt.splice(Ut,1),ht.deleteBuffer(pt[It.id]),delete pt[It.id],delete mt[It.id]}function Et(){for(let Ot in pt)ht.deleteBuffer(pt[Ot]);gt=[],pt={},mt={}}return{bind:xt,update:vt,dispose:Et}}class ct{constructor(ht={}){let{canvas:ut=Nc(),context:dt=null,depth:ft=!0,stencil:pt=!1,alpha:mt=!1,antialias:gt=!1,premultipliedAlpha:_t=!0,preserveDrawingBuffer:xt=!1,powerPreference:vt="default",failIfMajorPerformanceCaveat:yt=!1,reversedDepthBuffer:Mt=!1}=ht;this.isWebGLRenderer=!0;let St;if(dt!==null){if(typeof WebGLRenderingContext<"u"&&dt instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");St=dt.getContextAttributes().alpha}else St=mt;let Tt=new Uint32Array(4),Rt=new Int32Array(4),Ct=null,bt=null,Et=[],Ot=[];this.domElement=ut,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ss,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let It=this,Ut=!1;this._outputColorSpace=h;let Ht=0,Ft=0,kt=null,Yt=-1,Lt=null,Pt=new Qn,Bt=new Qn,Jt=null,Qt=new n(0),Zt=0,{width:sn,height:jt}=ut,on=1,$t=null,mn=null,yn=new Qn(0,0,sn,jt),Bn=new Qn(0,0,sn,jt),Jn=!1,di=new Mr,$n=!1,en=!1,pn=new i,un=new e,Rn=new Qn,kn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Hn=!1;function _i(){return kt===null?on:1}let Nt=dt;function ai(wt,Gt){return ut.getContext(wt,Gt)}try{let wt={alpha:!0,depth:ft,stencil:pt,antialias:gt,premultipliedAlpha:_t,preserveDrawingBuffer:xt,powerPreference:vt,failIfMajorPerformanceCaveat:yt};if("setAttribute"in ut)ut.setAttribute("data-engine",`three.js r${Vl}`);if(ut.addEventListener("webglcontextlost",gn,!1),ut.addEventListener("webglcontextrestored",dn,!1),ut.addEventListener("webglcontextcreationerror",bn,!1),Nt===null){if(Nt=ai("webgl2",wt),Nt===null)if(ai("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(wt){throw console.error("THREE.WebGLRenderer: "+wt.message),wt}let Vn,zn,An,oi,Pn,Un,yi,xi,fi,Dt,At,Wt,tn,rn,Kt,Sn,hn,wn,Fn,cn,xn,Cn,In,vn;function qn(){if(Vn=new wp(Nt),Vn.init(),Cn=new sg(Nt,Vn),zn=new yp(Nt,Vn,ht,Cn),An=new ng(Nt,Vn),zn.reversedDepthBuffer&&Mt)An.buffers.depth.setReversed(!0);oi=new Ip(Nt),Pn=new Vm,Un=new ig(Nt,Vn,An,Pn,zn,Cn,oi),yi=new Sp(It),xi=new Ap(It),fi=new Nu(Nt),In=new xp(Nt,fi),Dt=new Rp(Nt,fi,oi,In),At=new Lp(Nt,Dt,fi,oi),Fn=new Pp(Nt,zn,Un),Sn=new Mp(Pn),Wt=new Gm(It,yi,xi,Vn,zn,In,Sn),tn=new lg(It,Pn),rn=new Xm,Kt=new Km(Vn),wn=new _p(It,yi,xi,An,At,St,_t),hn=new tg(It,At,zn),vn=new cg(Nt,oi,zn,An),cn=new vp(Nt,Vn,oi),xn=new Cp(Nt,Vn,oi),oi.programs=Wt.programs,It.capabilities=zn,It.extensions=Vn,It.properties=Pn,It.renderLists=rn,It.shadowMap=hn,It.state=An,It.info=oi}qn();let zt=new Ah(It,Nt);this.xr=zt,this.getContext=function(){return Nt},this.getContextAttributes=function(){return Nt.getContextAttributes()},this.forceContextLoss=function(){let wt=Vn.get("WEBGL_lose_context");if(wt)wt.loseContext()},this.forceContextRestore=function(){let wt=Vn.get("WEBGL_lose_context");if(wt)wt.restoreContext()},this.getPixelRatio=function(){return on},this.setPixelRatio=function(wt){if(wt===void 0)return;on=wt,this.setSize(sn,jt,!1)},this.getSize=function(wt){return wt.set(sn,jt)},this.setSize=function(wt,Gt,Xt=!0){if(zt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(sn=wt,jt=Gt,ut.width=Math.floor(wt*on),ut.height=Math.floor(Gt*on),Xt===!0)ut.style.width=wt+"px",ut.style.height=Gt+"px";this.setViewport(0,0,wt,Gt)},this.getDrawingBufferSize=function(wt){return wt.set(sn*on,jt*on).floor()},this.setDrawingBufferSize=function(wt,Gt,Xt){sn=wt,jt=Gt,on=Xt,ut.width=Math.floor(wt*Xt),ut.height=Math.floor(Gt*Xt),this.setViewport(0,0,wt,Gt)},this.getCurrentViewport=function(wt){return wt.copy(Pt)},this.getViewport=function(wt){return wt.copy(yn)},this.setViewport=function(wt,Gt,Xt,qt){if(wt.isVector4)yn.set(wt.x,wt.y,wt.z,wt.w);else yn.set(wt,Gt,Xt,qt);An.viewport(Pt.copy(yn).multiplyScalar(on).round())},this.getScissor=function(wt){return wt.copy(Bn)},this.setScissor=function(wt,Gt,Xt,qt){if(wt.isVector4)Bn.set(wt.x,wt.y,wt.z,wt.w);else Bn.set(wt,Gt,Xt,qt);An.scissor(Bt.copy(Bn).multiplyScalar(on).round())},this.getScissorTest=function(){return Jn},this.setScissorTest=function(wt){An.setScissorTest(Jn=wt)},this.setOpaqueSort=function(wt){$t=wt},this.setTransparentSort=function(wt){mn=wt},this.getClearColor=function(wt){return wt.copy(wn.getClearColor())},this.setClearColor=function(){wn.setClearColor(...arguments)},this.getClearAlpha=function(){return wn.getClearAlpha()},this.setClearAlpha=function(){wn.setClearAlpha(...arguments)},this.clear=function(wt=!0,Gt=!0,Xt=!0){let qt=0;if(wt){let Vt=!1;if(kt!==null){let ln=kt.texture.format;Vt=ln===oo||ln===ao||ln===ro}if(Vt){let ln=kt.texture.type,_n=ln===o||ln===$s||ln===gr||ln===Ks||ln===io||ln===so,En=wn.getClearColor(),Mn=wn.getClearAlpha(),{r:Nn,g:On,b:Ln}=En;if(_n)Tt[0]=Nn,Tt[1]=On,Tt[2]=Ln,Tt[3]=Mn,Nt.clearBufferuiv(Nt.COLOR,0,Tt);else Rt[0]=Nn,Rt[1]=On,Rt[2]=Ln,Rt[3]=Mn,Nt.clearBufferiv(Nt.COLOR,0,Rt)}else qt|=Nt.COLOR_BUFFER_BIT}if(Gt)qt|=Nt.DEPTH_BUFFER_BIT;if(Xt)qt|=Nt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);Nt.clear(qt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){ut.removeEventListener("webglcontextlost",gn,!1),ut.removeEventListener("webglcontextrestored",dn,!1),ut.removeEventListener("webglcontextcreationerror",bn,!1),wn.dispose(),rn.dispose(),Kt.dispose(),Pn.dispose(),yi.dispose(),xi.dispose(),At.dispose(),In.dispose(),vn.dispose(),Wt.dispose(),zt.dispose(),zt.removeEventListener("sessionstart",Vi),zt.removeEventListener("sessionend",Wi),gs.stop()};function gn(wt){wt.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),Ut=!0}function dn(){console.log("THREE.WebGLRenderer: Context Restored."),Ut=!1;let wt=oi.autoReset,Gt=hn.enabled,Xt=hn.autoUpdate,qt=hn.needsUpdate,Vt=hn.type;qn(),oi.autoReset=wt,hn.enabled=Gt,hn.autoUpdate=Xt,hn.needsUpdate=qt,hn.type=Vt}function bn(wt){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",wt.statusMessage)}function an(wt){let Gt=wt.target;Gt.removeEventListener("dispose",an),nn(Gt)}function nn(wt){Tn(wt),Pn.remove(wt)}function Tn(wt){let Gt=Pn.get(wt).programs;if(Gt!==void 0){if(Gt.forEach(function(Xt){Wt.releaseProgram(Xt)}),wt.isShaderMaterial)Wt.releaseShaderCache(wt)}}this.renderBufferDirect=function(wt,Gt,Xt,qt,Vt,ln){if(Gt===null)Gt=kn;let _n=Vt.isMesh&&Vt.matrixWorld.determinant()<0,En=wh(wt,Gt,Xt,qt,Vt);An.setMaterial(qt,_n);let Mn=Xt.index,Nn=1;if(qt.wireframe===!0){if(Mn=Dt.getWireframeAttribute(Xt),Mn===void 0)return;Nn=2}let On=Xt.drawRange,Ln=Xt.attributes.position,Zn=On.start*Nn,ei=(On.start+On.count)*Nn;if(ln!==null)Zn=Math.max(Zn,ln.start*Nn),ei=Math.min(ei,(ln.start+ln.count)*Nn);if(Mn!==null)Zn=Math.max(Zn,0),ei=Math.min(ei,Mn.count);else if(Ln!==void 0&&Ln!==null)Zn=Math.max(Zn,0),ei=Math.min(ei,Ln.count);let ui=ei-Zn;if(ui<0||ui===1/0)return;In.setup(Vt,qt,En,Xt,Mn);let ri,ii=cn;if(Mn!==null)ri=fi.get(Mn),ii=xn,ii.setIndex(ri);if(Vt.isMesh)if(qt.wireframe===!0)An.setLineWidth(qt.wireframeLinewidth*_i()),ii.setMode(Nt.LINES);else ii.setMode(Nt.TRIANGLES);else if(Vt.isLine){let Dn=qt.linewidth;if(Dn===void 0)Dn=1;if(An.setLineWidth(Dn*_i()),Vt.isLineSegments)ii.setMode(Nt.LINES);else if(Vt.isLineLoop)ii.setMode(Nt.LINE_LOOP);else ii.setMode(Nt.LINE_STRIP)}else if(Vt.isPoints)ii.setMode(Nt.POINTS);else if(Vt.isSprite)ii.setMode(Nt.TRIANGLES);if(Vt.isBatchedMesh)if(Vt._multiDrawInstances!==null)Ys("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ii.renderMultiDrawInstances(Vt._multiDrawStarts,Vt._multiDrawCounts,Vt._multiDrawCount,Vt._multiDrawInstances);else if(!Vn.get("WEBGL_multi_draw")){let{_multiDrawStarts:Dn,_multiDrawCounts:li,_multiDrawCount:Kn}=Vt,wi=Mn?fi.get(Mn).bytesPerElement:1,Is=Pn.get(qt).currentProgram.getUniforms();for(let Ri=0;Ri<Kn;Ri++)Is.setValue(Nt,"_gl_DrawID",Ri),ii.render(Dn[Ri]/wi,li[Ri])}else ii.renderMultiDraw(Vt._multiDrawStarts,Vt._multiDrawCounts,Vt._multiDrawCount);else if(Vt.isInstancedMesh)ii.renderInstances(Zn,ui,Vt.count);else if(Xt.isInstancedBufferGeometry){let Dn=Xt._maxInstanceCount!==void 0?Xt._maxInstanceCount:1/0,li=Math.min(Xt.instanceCount,Dn);ii.renderInstances(Zn,ui,li)}else ii.render(Zn,ui)};function Gn(wt,Gt,Xt){if(wt.transparent===!0&&wt.side===x&&wt.forceSinglePass===!1)wt.side=Pi,wt.needsUpdate=!0,Tr(wt,Gt,Xt),wt.side=G,wt.needsUpdate=!0,Tr(wt,Gt,Xt),wt.side=x;else Tr(wt,Gt,Xt)}this.compile=function(wt,Gt,Xt=null){if(Xt===null)Xt=wt;if(bt=Kt.get(Xt),bt.init(Gt),Ot.push(bt),Xt.traverseVisible(function(Vt){if(Vt.isLight&&Vt.layers.test(Gt.layers)){if(bt.pushLight(Vt),Vt.castShadow)bt.pushShadow(Vt)}}),wt!==Xt)wt.traverseVisible(function(Vt){if(Vt.isLight&&Vt.layers.test(Gt.layers)){if(bt.pushLight(Vt),Vt.castShadow)bt.pushShadow(Vt)}});bt.setupLights();let qt=new Set;return wt.traverse(function(Vt){if(!(Vt.isMesh||Vt.isPoints||Vt.isLine||Vt.isSprite))return;let ln=Vt.material;if(ln)if(Array.isArray(ln))for(let _n=0;_n<ln.length;_n++){let En=ln[_n];Gn(En,Xt,Vt),qt.add(En)}else Gn(ln,Xt,Vt),qt.add(ln)}),bt=Ot.pop(),qt},this.compileAsync=function(wt,Gt,Xt=null){let qt=this.compile(wt,Gt,Xt);return new Promise((Vt)=>{function ln(){if(qt.forEach(function(_n){if(Pn.get(_n).currentProgram.isReady())qt.delete(_n)}),qt.size===0){Vt(wt);return}setTimeout(ln,10)}if(Vn.get("KHR_parallel_shader_compile")!==null)ln();else setTimeout(ln,10)})};let ni=null;function ti(wt){if(ni)ni(wt)}function Vi(){gs.stop()}function Wi(){gs.start()}let gs=new mh;if(gs.setAnimationLoop(ti),typeof self<"u")gs.setContext(self);this.setAnimationLoop=function(wt){ni=wt,zt.setAnimationLoop(wt),wt===null?gs.stop():gs.start()},zt.addEventListener("sessionstart",Vi),zt.addEventListener("sessionend",Wi),this.render=function(wt,Gt){if(Gt!==void 0&&Gt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Ut===!0)return;if(wt.matrixWorldAutoUpdate===!0)wt.updateMatrixWorld();if(Gt.parent===null&&Gt.matrixWorldAutoUpdate===!0)Gt.updateMatrixWorld();if(zt.enabled===!0&&zt.isPresenting===!0){if(zt.cameraAutoUpdate===!0)zt.updateCamera(Gt);Gt=zt.getCamera()}if(wt.isScene===!0)wt.onBeforeRender(It,wt,Gt,kt);if(bt=Kt.get(wt,Ot.length),bt.init(Gt),Ot.push(bt),pn.multiplyMatrices(Gt.projectionMatrix,Gt.matrixWorldInverse),di.setFromProjectionMatrix(pn,Ao,Gt.reversedDepth),en=this.localClippingEnabled,$n=Sn.init(this.clippingPlanes,en),Ct=rn.get(wt,Et.length),Ct.init(),Et.push(Ct),zt.enabled===!0&&zt.isPresenting===!0){let ln=It.xr.getDepthSensingMesh();if(ln!==null)ya(ln,Gt,-1/0,It.sortObjects)}if(ya(wt,Gt,0,It.sortObjects),Ct.finish(),It.sortObjects===!0)Ct.sort($t,mn);if(Hn=zt.enabled===!1||zt.isPresenting===!1||zt.hasDepthSensing()===!1,Hn)wn.addToRenderList(Ct,wt);if(this.info.render.frame++,$n===!0)Sn.beginShadows();let Xt=bt.state.shadowsArray;if(hn.render(Xt,wt,Gt),$n===!0)Sn.endShadows();if(this.info.autoReset===!0)this.info.reset();let qt=Ct.opaque,Vt=Ct.transmissive;if(bt.setupLights(),Gt.isArrayCamera){let ln=Gt.cameras;if(Vt.length>0)for(let _n=0,En=ln.length;_n<En;_n++){let Mn=ln[_n];el(qt,Vt,wt,Mn)}if(Hn)wn.render(wt);for(let _n=0,En=ln.length;_n<En;_n++){let Mn=ln[_n];tl(Ct,wt,Mn,Mn.viewport)}}else{if(Vt.length>0)el(qt,Vt,wt,Gt);if(Hn)wn.render(wt);tl(Ct,wt,Gt)}if(kt!==null&&Ft===0)Un.updateMultisampleRenderTarget(kt),Un.updateRenderTargetMipmap(kt);if(wt.isScene===!0)wt.onAfterRender(It,wt,Gt);if(In.resetDefaultState(),Yt=-1,Lt=null,Ot.pop(),Ot.length>0){if(bt=Ot[Ot.length-1],$n===!0)Sn.setGlobalState(It.clippingPlanes,bt.state.camera)}else bt=null;if(Et.pop(),Et.length>0)Ct=Et[Et.length-1];else Ct=null};function ya(wt,Gt,Xt,qt){if(wt.visible===!1)return;if(wt.layers.test(Gt.layers)){if(wt.isGroup)Xt=wt.renderOrder;else if(wt.isLOD){if(wt.autoUpdate===!0)wt.update(Gt)}else if(wt.isLight){if(bt.pushLight(wt),wt.castShadow)bt.pushShadow(wt)}else if(wt.isSprite){if(!wt.frustumCulled||di.intersectsSprite(wt)){if(qt)Rn.setFromMatrixPosition(wt.matrixWorld).applyMatrix4(pn);let _n=At.update(wt),En=wt.material;if(En.visible)Ct.push(wt,_n,En,Xt,Rn.z,null)}}else if(wt.isMesh||wt.isLine||wt.isPoints){if(!wt.frustumCulled||di.intersectsObject(wt)){let _n=At.update(wt),En=wt.material;if(qt){if(wt.boundingSphere!==void 0){if(wt.boundingSphere===null)wt.computeBoundingSphere();Rn.copy(wt.boundingSphere.center)}else{if(_n.boundingSphere===null)_n.computeBoundingSphere();Rn.copy(_n.boundingSphere.center)}Rn.applyMatrix4(wt.matrixWorld).applyMatrix4(pn)}if(Array.isArray(En)){let Mn=_n.groups;for(let Nn=0,On=Mn.length;Nn<On;Nn++){let Ln=Mn[Nn],Zn=En[Ln.materialIndex];if(Zn&&Zn.visible)Ct.push(wt,_n,Zn,Xt,Rn.z,Ln)}}else if(En.visible)Ct.push(wt,_n,En,Xt,Rn.z,null)}}}let ln=wt.children;for(let _n=0,En=ln.length;_n<En;_n++)ya(ln[_n],Gt,Xt,qt)}function tl(wt,Gt,Xt,qt){let{opaque:Vt,transmissive:ln,transparent:_n}=wt;if(bt.setupLightsView(Xt),$n===!0)Sn.setGlobalState(It.clippingPlanes,Xt);if(qt)An.viewport(Pt.copy(qt));if(Vt.length>0)Er(Vt,Gt,Xt);if(ln.length>0)Er(ln,Gt,Xt);if(_n.length>0)Er(_n,Gt,Xt);An.buffers.depth.setTest(!0),An.buffers.depth.setMask(!0),An.buffers.color.setMask(!0),An.setPolygonOffset(!1)}function el(wt,Gt,Xt,qt){if((Xt.isScene===!0?Xt.overrideMaterial:null)!==null)return;if(bt.state.transmissionRenderTarget[qt.id]===void 0)bt.state.transmissionRenderTarget[qt.id]=new rs(1,1,{generateMipmaps:!0,type:Vn.has("EXT_color_buffer_half_float")||Vn.has("EXT_color_buffer_float")?_:o,minFilter:w,samples:4,stencilBuffer:pt,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:r.workingColorSpace});let ln=bt.state.transmissionRenderTarget[qt.id],_n=qt.viewport||Pt;ln.setSize(_n.z*It.transmissionResolutionScale,_n.w*It.transmissionResolutionScale);let En=It.getRenderTarget(),Mn=It.getActiveCubeFace(),Nn=It.getActiveMipmapLevel();if(It.setRenderTarget(ln),It.getClearColor(Qt),Zt=It.getClearAlpha(),Zt<1)It.setClearColor(16777215,0.5);if(It.clear(),Hn)wn.render(Xt);let On=It.toneMapping;It.toneMapping=ss;let Ln=qt.viewport;if(qt.viewport!==void 0)qt.viewport=void 0;if(bt.setupLightsView(qt),$n===!0)Sn.setGlobalState(It.clippingPlanes,qt);if(Er(wt,Xt,qt),Un.updateMultisampleRenderTarget(ln),Un.updateRenderTargetMipmap(ln),Vn.has("WEBGL_multisampled_render_to_texture")===!1){let Zn=!1;for(let ei=0,ui=Gt.length;ei<ui;ei++){let ri=Gt[ei],{object:ii,geometry:Dn,material:li,group:Kn}=ri;if(li.side===x&&ii.layers.test(qt.layers)){let wi=li.side;li.side=Pi,li.needsUpdate=!0,nl(ii,Xt,qt,Dn,li,Kn),li.side=wi,li.needsUpdate=!0,Zn=!0}}if(Zn===!0)Un.updateMultisampleRenderTarget(ln),Un.updateRenderTargetMipmap(ln)}if(It.setRenderTarget(En,Mn,Nn),It.setClearColor(Qt,Zt),Ln!==void 0)qt.viewport=Ln;It.toneMapping=On}function Er(wt,Gt,Xt){let qt=Gt.isScene===!0?Gt.overrideMaterial:null;for(let Vt=0,ln=wt.length;Vt<ln;Vt++){let _n=wt[Vt],{object:En,geometry:Mn,group:Nn,material:On}=_n;if(On.allowOverride===!0&&qt!==null)On=qt;if(En.layers.test(Xt.layers))nl(En,Gt,Xt,Mn,On,Nn)}}function nl(wt,Gt,Xt,qt,Vt,ln){if(wt.onBeforeRender(It,Gt,Xt,qt,Vt,ln),wt.modelViewMatrix.multiplyMatrices(Xt.matrixWorldInverse,wt.matrixWorld),wt.normalMatrix.getNormalMatrix(wt.modelViewMatrix),Vt.onBeforeRender(It,Gt,Xt,qt,wt,ln),Vt.transparent===!0&&Vt.side===x&&Vt.forceSinglePass===!1)Vt.side=Pi,Vt.needsUpdate=!0,It.renderBufferDirect(Xt,Gt,qt,Vt,wt,ln),Vt.side=G,Vt.needsUpdate=!0,It.renderBufferDirect(Xt,Gt,qt,Vt,wt,ln),Vt.side=x;else It.renderBufferDirect(Xt,Gt,qt,Vt,wt,ln);wt.onAfterRender(It,Gt,Xt,qt,Vt,ln)}function Tr(wt,Gt,Xt){if(Gt.isScene!==!0)Gt=kn;let qt=Pn.get(wt),Vt=bt.state.lights,ln=bt.state.shadowsArray,_n=Vt.state.version,En=Wt.getParameters(wt,Vt.state,ln,Gt,Xt),Mn=Wt.getProgramCacheKey(En),Nn=qt.programs;if(qt.environment=wt.isMeshStandardMaterial?Gt.environment:null,qt.fog=Gt.fog,qt.envMap=(wt.isMeshStandardMaterial?xi:yi).get(wt.envMap||qt.environment),qt.envMapRotation=qt.environment!==null&&wt.envMap===null?Gt.environmentRotation:wt.envMapRotation,Nn===void 0)wt.addEventListener("dispose",an),Nn=new Map,qt.programs=Nn;let On=Nn.get(Mn);if(On!==void 0){if(qt.currentProgram===On&&qt.lightsStateVersion===_n)return sl(wt,En),On}else En.uniforms=Wt.getUniforms(wt),wt.onBeforeCompile(En,It),On=Wt.acquireProgram(En,Mn),Nn.set(Mn,On),qt.uniforms=En.uniforms;let Ln=qt.uniforms;if(!wt.isShaderMaterial&&!wt.isRawShaderMaterial||wt.clipping===!0)Ln.clippingPlanes=Sn.uniform;if(sl(wt,En),qt.needsLights=Ch(wt),qt.lightsStateVersion=_n,qt.needsLights)Ln.ambientLightColor.value=Vt.state.ambient,Ln.lightProbe.value=Vt.state.probe,Ln.directionalLights.value=Vt.state.directional,Ln.directionalLightShadows.value=Vt.state.directionalShadow,Ln.spotLights.value=Vt.state.spot,Ln.spotLightShadows.value=Vt.state.spotShadow,Ln.rectAreaLights.value=Vt.state.rectArea,Ln.ltc_1.value=Vt.state.rectAreaLTC1,Ln.ltc_2.value=Vt.state.rectAreaLTC2,Ln.pointLights.value=Vt.state.point,Ln.pointLightShadows.value=Vt.state.pointShadow,Ln.hemisphereLights.value=Vt.state.hemi,Ln.directionalShadowMap.value=Vt.state.directionalShadowMap,Ln.directionalShadowMatrix.value=Vt.state.directionalShadowMatrix,Ln.spotShadowMap.value=Vt.state.spotShadowMap,Ln.spotLightMatrix.value=Vt.state.spotLightMatrix,Ln.spotLightMap.value=Vt.state.spotLightMap,Ln.pointShadowMap.value=Vt.state.pointShadowMap,Ln.pointShadowMatrix.value=Vt.state.pointShadowMatrix;return qt.currentProgram=On,qt.uniformsList=null,On}function il(wt){if(wt.uniformsList===null){let Gt=wt.currentProgram.getUniforms();wt.uniformsList=br.seqWithValue(Gt.seq,wt.uniforms)}return wt.uniformsList}function sl(wt,Gt){let Xt=Pn.get(wt);Xt.outputColorSpace=Gt.outputColorSpace,Xt.batching=Gt.batching,Xt.batchingColor=Gt.batchingColor,Xt.instancing=Gt.instancing,Xt.instancingColor=Gt.instancingColor,Xt.instancingMorph=Gt.instancingMorph,Xt.skinning=Gt.skinning,Xt.morphTargets=Gt.morphTargets,Xt.morphNormals=Gt.morphNormals,Xt.morphColors=Gt.morphColors,Xt.morphTargetsCount=Gt.morphTargetsCount,Xt.numClippingPlanes=Gt.numClippingPlanes,Xt.numIntersection=Gt.numClipIntersection,Xt.vertexAlphas=Gt.vertexAlphas,Xt.vertexTangents=Gt.vertexTangents,Xt.toneMapping=Gt.toneMapping}function wh(wt,Gt,Xt,qt,Vt){if(Gt.isScene!==!0)Gt=kn;Un.resetTextureUnits();let ln=Gt.fog,_n=qt.isMeshStandardMaterial?Gt.environment:null,En=kt===null?It.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:A,Mn=(qt.isMeshStandardMaterial?xi:yi).get(qt.envMap||_n),Nn=qt.vertexColors===!0&&!!Xt.attributes.color&&Xt.attributes.color.itemSize===4,On=!!Xt.attributes.tangent&&(!!qt.normalMap||qt.anisotropy>0),Ln=!!Xt.morphAttributes.position,Zn=!!Xt.morphAttributes.normal,ei=!!Xt.morphAttributes.color,ui=ss;if(qt.toneMapped){if(kt===null||kt.isXRRenderTarget===!0)ui=It.toneMapping}let ri=Xt.morphAttributes.position||Xt.morphAttributes.normal||Xt.morphAttributes.color,ii=ri!==void 0?ri.length:0,Dn=Pn.get(qt),li=bt.state.lights;if($n===!0){if(en===!0||wt!==Lt){let Ei=wt===Lt&&qt.id===Yt;Sn.setState(qt,wt,Ei)}}let Kn=!1;if(qt.version===Dn.__version){if(Dn.needsLights&&Dn.lightsStateVersion!==li.state.version)Kn=!0;else if(Dn.outputColorSpace!==En)Kn=!0;else if(Vt.isBatchedMesh&&Dn.batching===!1)Kn=!0;else if(!Vt.isBatchedMesh&&Dn.batching===!0)Kn=!0;else if(Vt.isBatchedMesh&&Dn.batchingColor===!0&&Vt.colorTexture===null)Kn=!0;else if(Vt.isBatchedMesh&&Dn.batchingColor===!1&&Vt.colorTexture!==null)Kn=!0;else if(Vt.isInstancedMesh&&Dn.instancing===!1)Kn=!0;else if(!Vt.isInstancedMesh&&Dn.instancing===!0)Kn=!0;else if(Vt.isSkinnedMesh&&Dn.skinning===!1)Kn=!0;else if(!Vt.isSkinnedMesh&&Dn.skinning===!0)Kn=!0;else if(Vt.isInstancedMesh&&Dn.instancingColor===!0&&Vt.instanceColor===null)Kn=!0;else if(Vt.isInstancedMesh&&Dn.instancingColor===!1&&Vt.instanceColor!==null)Kn=!0;else if(Vt.isInstancedMesh&&Dn.instancingMorph===!0&&Vt.morphTexture===null)Kn=!0;else if(Vt.isInstancedMesh&&Dn.instancingMorph===!1&&Vt.morphTexture!==null)Kn=!0;else if(Dn.envMap!==Mn)Kn=!0;else if(qt.fog===!0&&Dn.fog!==ln)Kn=!0;else if(Dn.numClippingPlanes!==void 0&&(Dn.numClippingPlanes!==Sn.numPlanes||Dn.numIntersection!==Sn.numIntersection))Kn=!0;else if(Dn.vertexAlphas!==Nn)Kn=!0;else if(Dn.vertexTangents!==On)Kn=!0;else if(Dn.morphTargets!==Ln)Kn=!0;else if(Dn.morphNormals!==Zn)Kn=!0;else if(Dn.morphColors!==ei)Kn=!0;else if(Dn.toneMapping!==ui)Kn=!0;else if(Dn.morphTargetsCount!==ii)Kn=!0}else Kn=!0,Dn.__version=qt.version;let wi=Dn.currentProgram;if(Kn===!0)wi=Tr(qt,Gt,Vt);let Is=!1,Ri=!1,nr=!1,ci=wi.getUniforms(),Di=Dn.uniforms;if(An.useProgram(wi.program))Is=!0,Ri=!0,nr=!0;if(qt.id!==Yt)Yt=qt.id,Ri=!0;if(Is||Lt!==wt){if(An.buffers.depth.getReversed()&&wt.reversedDepth!==!0)wt._reversedDepth=!0,wt.updateProjectionMatrix();ci.setValue(Nt,"projectionMatrix",wt.projectionMatrix),ci.setValue(Nt,"viewMatrix",wt.matrixWorldInverse);let Ai=ci.map.cameraPosition;if(Ai!==void 0)Ai.setValue(Nt,un.setFromMatrixPosition(wt.matrixWorld));if(zn.logarithmicDepthBuffer)ci.setValue(Nt,"logDepthBufFC",2/(Math.log(wt.far+1)/Math.LN2));if(qt.isMeshPhongMaterial||qt.isMeshToonMaterial||qt.isMeshLambertMaterial||qt.isMeshBasicMaterial||qt.isMeshStandardMaterial||qt.isShaderMaterial)ci.setValue(Nt,"isOrthographic",wt.isOrthographicCamera===!0);if(Lt!==wt)Lt=wt,Ri=!0,nr=!0}if(Vt.isSkinnedMesh){ci.setOptional(Nt,Vt,"bindMatrix"),ci.setOptional(Nt,Vt,"bindMatrixInverse");let Ei=Vt.skeleton;if(Ei){if(Ei.boneTexture===null)Ei.computeBoneTexture();ci.setValue(Nt,"boneTexture",Ei.boneTexture,Un)}}if(Vt.isBatchedMesh){if(ci.setOptional(Nt,Vt,"batchingTexture"),ci.setValue(Nt,"batchingTexture",Vt._matricesTexture,Un),ci.setOptional(Nt,Vt,"batchingIdTexture"),ci.setValue(Nt,"batchingIdTexture",Vt._indirectTexture,Un),ci.setOptional(Nt,Vt,"batchingColorTexture"),Vt._colorsTexture!==null)ci.setValue(Nt,"batchingColorTexture",Vt._colorsTexture,Un)}let Ui=Xt.morphAttributes;if(Ui.position!==void 0||Ui.normal!==void 0||Ui.color!==void 0)Fn.update(Vt,Xt,wi);if(Ri||Dn.receiveShadow!==Vt.receiveShadow)Dn.receiveShadow=Vt.receiveShadow,ci.setValue(Nt,"receiveShadow",Vt.receiveShadow);if(qt.isMeshGouraudMaterial&&qt.envMap!==null)Di.envMap.value=Mn,Di.flipEnvMap.value=Mn.isCubeTexture&&Mn.isRenderTargetTexture===!1?-1:1;if(qt.isMeshStandardMaterial&&qt.envMap===null&&Gt.environment!==null)Di.envMapIntensity.value=Gt.environmentIntensity;if(Ri){if(ci.setValue(Nt,"toneMappingExposure",It.toneMappingExposure),Dn.needsLights)Rh(Di,nr);if(ln&&qt.fog===!0)tn.refreshFogUniforms(Di,ln);tn.refreshMaterialUniforms(Di,qt,on,jt,bt.state.transmissionRenderTarget[wt.id]),br.upload(Nt,il(Dn),Di,Un)}if(qt.isShaderMaterial&&qt.uniformsNeedUpdate===!0)br.upload(Nt,il(Dn),Di,Un),qt.uniformsNeedUpdate=!1;if(qt.isSpriteMaterial)ci.setValue(Nt,"center",Vt.center);if(ci.setValue(Nt,"modelViewMatrix",Vt.modelViewMatrix),ci.setValue(Nt,"normalMatrix",Vt.normalMatrix),ci.setValue(Nt,"modelMatrix",Vt.matrixWorld),qt.isShaderMaterial||qt.isRawShaderMaterial){let Ei=qt.uniformsGroups;for(let Ai=0,Ma=Ei.length;Ai<Ma;Ai++){let _s=Ei[Ai];vn.update(_s,wi),vn.bind(_s,wi)}}return wi}function Rh(wt,Gt){wt.ambientLightColor.needsUpdate=Gt,wt.lightProbe.needsUpdate=Gt,wt.directionalLights.needsUpdate=Gt,wt.directionalLightShadows.needsUpdate=Gt,wt.pointLights.needsUpdate=Gt,wt.pointLightShadows.needsUpdate=Gt,wt.spotLights.needsUpdate=Gt,wt.spotLightShadows.needsUpdate=Gt,wt.rectAreaLights.needsUpdate=Gt,wt.hemisphereLights.needsUpdate=Gt}function Ch(wt){return wt.isMeshLambertMaterial||wt.isMeshToonMaterial||wt.isMeshPhongMaterial||wt.isMeshStandardMaterial||wt.isShadowMaterial||wt.isShaderMaterial&&wt.lights===!0}this.getActiveCubeFace=function(){return Ht},this.getActiveMipmapLevel=function(){return Ft},this.getRenderTarget=function(){return kt},this.setRenderTargetTextures=function(wt,Gt,Xt){let qt=Pn.get(wt);if(qt.__autoAllocateDepthBuffer=wt.resolveDepthBuffer===!1,qt.__autoAllocateDepthBuffer===!1)qt.__useRenderToTexture=!1;Pn.get(wt.texture).__webglTexture=Gt,Pn.get(wt.depthTexture).__webglTexture=qt.__autoAllocateDepthBuffer?void 0:Xt,qt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(wt,Gt){let Xt=Pn.get(wt);Xt.__webglFramebuffer=Gt,Xt.__useDefaultFramebuffer=Gt===void 0};let Ih=Nt.createFramebuffer();this.setRenderTarget=function(wt,Gt=0,Xt=0){kt=wt,Ht=Gt,Ft=Xt;let qt=!0,Vt=null,ln=!1,_n=!1;if(wt){let Mn=Pn.get(wt);if(Mn.__useDefaultFramebuffer!==void 0)An.bindFramebuffer(Nt.FRAMEBUFFER,null),qt=!1;else if(Mn.__webglFramebuffer===void 0)Un.setupRenderTarget(wt);else if(Mn.__hasExternalTextures)Un.rebindTextures(wt,Pn.get(wt.texture).__webglTexture,Pn.get(wt.depthTexture).__webglTexture);else if(wt.depthBuffer){let Ln=wt.depthTexture;if(Mn.__boundDepthTexture!==Ln){if(Ln!==null&&Pn.has(Ln)&&(wt.width!==Ln.image.width||wt.height!==Ln.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Un.setupDepthRenderbuffer(wt)}}let Nn=wt.texture;if(Nn.isData3DTexture||Nn.isDataArrayTexture||Nn.isCompressedArrayTexture)_n=!0;let On=Pn.get(wt).__webglFramebuffer;if(wt.isWebGLCubeRenderTarget){if(Array.isArray(On[Gt]))Vt=On[Gt][Xt];else Vt=On[Gt];ln=!0}else if(wt.samples>0&&Un.useMultisampledRTT(wt)===!1)Vt=Pn.get(wt).__webglMultisampledFramebuffer;else if(Array.isArray(On))Vt=On[Xt];else Vt=On;Pt.copy(wt.viewport),Bt.copy(wt.scissor),Jt=wt.scissorTest}else Pt.copy(yn).multiplyScalar(on).floor(),Bt.copy(Bn).multiplyScalar(on).floor(),Jt=Jn;if(Xt!==0)Vt=Ih;if(An.bindFramebuffer(Nt.FRAMEBUFFER,Vt)&&qt)An.drawBuffers(wt,Vt);if(An.viewport(Pt),An.scissor(Bt),An.setScissorTest(Jt),ln){let Mn=Pn.get(wt.texture);Nt.framebufferTexture2D(Nt.FRAMEBUFFER,Nt.COLOR_ATTACHMENT0,Nt.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Mn.__webglTexture,Xt)}else if(_n){let Mn=Gt;for(let Nn=0;Nn<wt.textures.length;Nn++){let On=Pn.get(wt.textures[Nn]);Nt.framebufferTextureLayer(Nt.FRAMEBUFFER,Nt.COLOR_ATTACHMENT0+Nn,On.__webglTexture,Xt,Mn)}}else if(wt!==null&&Xt!==0){let Mn=Pn.get(wt.texture);Nt.framebufferTexture2D(Nt.FRAMEBUFFER,Nt.COLOR_ATTACHMENT0,Nt.TEXTURE_2D,Mn.__webglTexture,Xt)}Yt=-1},this.readRenderTargetPixels=function(wt,Gt,Xt,qt,Vt,ln,_n,En=0){if(!(wt&&wt.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mn=Pn.get(wt).__webglFramebuffer;if(wt.isWebGLCubeRenderTarget&&_n!==void 0)Mn=Mn[_n];if(Mn){An.bindFramebuffer(Nt.FRAMEBUFFER,Mn);try{let Nn=wt.textures[En],{format:On,type:Ln}=Nn;if(!zn.textureFormatReadable(On)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!zn.textureTypeReadable(Ln)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(Gt>=0&&Gt<=wt.width-qt&&(Xt>=0&&Xt<=wt.height-Vt)){if(wt.textures.length>1)Nt.readBuffer(Nt.COLOR_ATTACHMENT0+En);Nt.readPixels(Gt,Xt,qt,Vt,Cn.convert(On),Cn.convert(Ln),ln)}}finally{let Nn=kt!==null?Pn.get(kt).__webglFramebuffer:null;An.bindFramebuffer(Nt.FRAMEBUFFER,Nn)}}},this.readRenderTargetPixelsAsync=async function(wt,Gt,Xt,qt,Vt,ln,_n,En=0){if(!(wt&&wt.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mn=Pn.get(wt).__webglFramebuffer;if(wt.isWebGLCubeRenderTarget&&_n!==void 0)Mn=Mn[_n];if(Mn)if(Gt>=0&&Gt<=wt.width-qt&&(Xt>=0&&Xt<=wt.height-Vt)){An.bindFramebuffer(Nt.FRAMEBUFFER,Mn);let Nn=wt.textures[En],{format:On,type:Ln}=Nn;if(!zn.textureFormatReadable(On))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!zn.textureTypeReadable(Ln))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zn=Nt.createBuffer();if(Nt.bindBuffer(Nt.PIXEL_PACK_BUFFER,Zn),Nt.bufferData(Nt.PIXEL_PACK_BUFFER,ln.byteLength,Nt.STREAM_READ),wt.textures.length>1)Nt.readBuffer(Nt.COLOR_ATTACHMENT0+En);Nt.readPixels(Gt,Xt,qt,Vt,Cn.convert(On),Cn.convert(Ln),0);let ei=kt!==null?Pn.get(kt).__webglFramebuffer:null;An.bindFramebuffer(Nt.FRAMEBUFFER,ei);let ui=Nt.fenceSync(Nt.SYNC_GPU_COMMANDS_COMPLETE,0);return Nt.flush(),await Fc(Nt,ui,4),Nt.bindBuffer(Nt.PIXEL_PACK_BUFFER,Zn),Nt.getBufferSubData(Nt.PIXEL_PACK_BUFFER,0,ln),Nt.deleteBuffer(Zn),Nt.deleteSync(ui),ln}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(wt,Gt=null,Xt=0){let qt=Math.pow(2,-Xt),Vt=Math.floor(wt.image.width*qt),ln=Math.floor(wt.image.height*qt),_n=Gt!==null?Gt.x:0,En=Gt!==null?Gt.y:0;Un.setTexture2D(wt,0),Nt.copyTexSubImage2D(Nt.TEXTURE_2D,Xt,0,0,_n,En,Vt,ln),An.unbindTexture()};let Ph=Nt.createFramebuffer(),Lh=Nt.createFramebuffer();if(this.copyTextureToTexture=function(wt,Gt,Xt=null,qt=null,Vt=0,ln=null){if(ln===null)if(Vt!==0)Ys("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ln=Vt,Vt=0;else ln=0;let _n,En,Mn,Nn,On,Ln,Zn,ei,ui,ri=wt.isCompressedTexture?wt.mipmaps[ln]:wt.image;if(Xt!==null)_n=Xt.max.x-Xt.min.x,En=Xt.max.y-Xt.min.y,Mn=Xt.isBox3?Xt.max.z-Xt.min.z:1,Nn=Xt.min.x,On=Xt.min.y,Ln=Xt.isBox3?Xt.min.z:0;else{let Ui=Math.pow(2,-Vt);if(_n=Math.floor(ri.width*Ui),En=Math.floor(ri.height*Ui),wt.isDataArrayTexture)Mn=ri.depth;else if(wt.isData3DTexture)Mn=Math.floor(ri.depth*Ui);else Mn=1;Nn=0,On=0,Ln=0}if(qt!==null)Zn=qt.x,ei=qt.y,ui=qt.z;else Zn=0,ei=0,ui=0;let ii=Cn.convert(Gt.format),Dn=Cn.convert(Gt.type),li;if(Gt.isData3DTexture)Un.setTexture3D(Gt,0),li=Nt.TEXTURE_3D;else if(Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)Un.setTexture2DArray(Gt,0),li=Nt.TEXTURE_2D_ARRAY;else Un.setTexture2D(Gt,0),li=Nt.TEXTURE_2D;Nt.pixelStorei(Nt.UNPACK_FLIP_Y_WEBGL,Gt.flipY),Nt.pixelStorei(Nt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Gt.premultiplyAlpha),Nt.pixelStorei(Nt.UNPACK_ALIGNMENT,Gt.unpackAlignment);let Kn=Nt.getParameter(Nt.UNPACK_ROW_LENGTH),wi=Nt.getParameter(Nt.UNPACK_IMAGE_HEIGHT),Is=Nt.getParameter(Nt.UNPACK_SKIP_PIXELS),Ri=Nt.getParameter(Nt.UNPACK_SKIP_ROWS),nr=Nt.getParameter(Nt.UNPACK_SKIP_IMAGES);Nt.pixelStorei(Nt.UNPACK_ROW_LENGTH,ri.width),Nt.pixelStorei(Nt.UNPACK_IMAGE_HEIGHT,ri.height),Nt.pixelStorei(Nt.UNPACK_SKIP_PIXELS,Nn),Nt.pixelStorei(Nt.UNPACK_SKIP_ROWS,On),Nt.pixelStorei(Nt.UNPACK_SKIP_IMAGES,Ln);let ci=wt.isDataArrayTexture||wt.isData3DTexture,Di=Gt.isDataArrayTexture||Gt.isData3DTexture;if(wt.isDepthTexture){let Ui=Pn.get(wt),Ei=Pn.get(Gt),Ai=Pn.get(Ui.__renderTarget),Ma=Pn.get(Ei.__renderTarget);An.bindFramebuffer(Nt.READ_FRAMEBUFFER,Ai.__webglFramebuffer),An.bindFramebuffer(Nt.DRAW_FRAMEBUFFER,Ma.__webglFramebuffer);for(let _s=0;_s<Mn;_s++){if(ci)Nt.framebufferTextureLayer(Nt.READ_FRAMEBUFFER,Nt.COLOR_ATTACHMENT0,Pn.get(wt).__webglTexture,Vt,Ln+_s),Nt.framebufferTextureLayer(Nt.DRAW_FRAMEBUFFER,Nt.COLOR_ATTACHMENT0,Pn.get(Gt).__webglTexture,ln,ui+_s);Nt.blitFramebuffer(Nn,On,_n,En,Zn,ei,_n,En,Nt.DEPTH_BUFFER_BIT,Nt.NEAREST)}An.bindFramebuffer(Nt.READ_FRAMEBUFFER,null),An.bindFramebuffer(Nt.DRAW_FRAMEBUFFER,null)}else if(Vt!==0||wt.isRenderTargetTexture||Pn.has(wt)){let Ui=Pn.get(wt),Ei=Pn.get(Gt);An.bindFramebuffer(Nt.READ_FRAMEBUFFER,Ph),An.bindFramebuffer(Nt.DRAW_FRAMEBUFFER,Lh);for(let Ai=0;Ai<Mn;Ai++){if(ci)Nt.framebufferTextureLayer(Nt.READ_FRAMEBUFFER,Nt.COLOR_ATTACHMENT0,Ui.__webglTexture,Vt,Ln+Ai);else Nt.framebufferTexture2D(Nt.READ_FRAMEBUFFER,Nt.COLOR_ATTACHMENT0,Nt.TEXTURE_2D,Ui.__webglTexture,Vt);if(Di)Nt.framebufferTextureLayer(Nt.DRAW_FRAMEBUFFER,Nt.COLOR_ATTACHMENT0,Ei.__webglTexture,ln,ui+Ai);else Nt.framebufferTexture2D(Nt.DRAW_FRAMEBUFFER,Nt.COLOR_ATTACHMENT0,Nt.TEXTURE_2D,Ei.__webglTexture,ln);if(Vt!==0)Nt.blitFramebuffer(Nn,On,_n,En,Zn,ei,_n,En,Nt.COLOR_BUFFER_BIT,Nt.NEAREST);else if(Di)Nt.copyTexSubImage3D(li,ln,Zn,ei,ui+Ai,Nn,On,_n,En);else Nt.copyTexSubImage2D(li,ln,Zn,ei,Nn,On,_n,En)}An.bindFramebuffer(Nt.READ_FRAMEBUFFER,null),An.bindFramebuffer(Nt.DRAW_FRAMEBUFFER,null)}else if(Di)if(wt.isDataTexture||wt.isData3DTexture)Nt.texSubImage3D(li,ln,Zn,ei,ui,_n,En,Mn,ii,Dn,ri.data);else if(Gt.isCompressedArrayTexture)Nt.compressedTexSubImage3D(li,ln,Zn,ei,ui,_n,En,Mn,ii,ri.data);else Nt.texSubImage3D(li,ln,Zn,ei,ui,_n,En,Mn,ii,Dn,ri);else if(wt.isDataTexture)Nt.texSubImage2D(Nt.TEXTURE_2D,ln,Zn,ei,_n,En,ii,Dn,ri.data);else if(wt.isCompressedTexture)Nt.compressedTexSubImage2D(Nt.TEXTURE_2D,ln,Zn,ei,ri.width,ri.height,ii,ri.data);else Nt.texSubImage2D(Nt.TEXTURE_2D,ln,Zn,ei,_n,En,ii,Dn,ri);if(Nt.pixelStorei(Nt.UNPACK_ROW_LENGTH,Kn),Nt.pixelStorei(Nt.UNPACK_IMAGE_HEIGHT,wi),Nt.pixelStorei(Nt.UNPACK_SKIP_PIXELS,Is),Nt.pixelStorei(Nt.UNPACK_SKIP_ROWS,Ri),Nt.pixelStorei(Nt.UNPACK_SKIP_IMAGES,nr),ln===0&&Gt.generateMipmaps)Nt.generateMipmap(li);An.unbindTexture()},this.initRenderTarget=function(wt){if(Pn.get(wt).__webglFramebuffer===void 0)Un.setupRenderTarget(wt)},this.initTexture=function(wt){if(wt.isCubeTexture)Un.setTextureCube(wt,0);else if(wt.isData3DTexture)Un.setTexture3D(wt,0);else if(wt.isDataArrayTexture||wt.isCompressedArrayTexture)Un.setTexture2DArray(wt,0);else Un.setTexture2D(wt,0);An.unbindTexture()},this.resetState=function(){Ht=0,Ft=0,kt=null,An.reset(),In.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ao}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(ht){this._outputColorSpace=ht;let ut=this.getContext();ut.drawingBufferColorSpace=r._getDrawingBufferColorSpace(ht),ut.unpackColorSpace=r._getUnpackColorSpace()}}
export{G,x,ze,j,fe,Ve,We,C,ee,te,f,Ae,w,o,y,_,Me,Ie,me,v,Q,H,ne,z,ie,ge,Te,se,ye,Re,_e,Ee,V,re,oe,Be,De,Le,Pe,Fe,ot,qe,at,ke,xe,F,h,A,lt,s,L,e,r,u,Ne,D,M,i,c,n,I,a,ae,p,m,t,k,g,d,Ue,Ke,Oe,ve,Xe,Ge,le,Qe,ce,Ye,He,Se,$e,Je,W,de,he,Ze,je,q,be,E,ue,S,K,T,b,R,X,N,U,O,et,B,P,tt,pe,nt,Y,Ce,J,it,Z,st,l,rt,we,ct};
