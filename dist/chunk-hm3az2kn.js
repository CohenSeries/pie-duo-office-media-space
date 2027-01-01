var uc="180";var dc=0,vo=1,fc=2;var yo=1,$e=2,rs=3,oe=0,P=1,E=2,Ms=0,Cr=1,_e=2,Mo=3,So=4,pc=5,lr=100,mc=101,gc=102,_c=103,xc=104,vc=200,yc=201,Mc=202,Sc=203,bc=204,Ec=205,Tc=206,Ac=207,wc=208,Rc=209,Cc=210,Ic=211,Pc=212,Lc=213,Dc=214,xa=0,va=1,ya=2,Ir=3,Ma=4,Sa=5,ba=6,Ea=7,Uc=0,Nc=1,Fc=2,q=0,Oc=1,Bc=2,zc=3,Me=4,kc=5,Hc=6,Gc=7;var cr=301,Ls=302,ae=303,Ta=304,Pr=306,Y=1000,rt=1001,lt=1002,N=1003,pe=1004;var fe=1005;var C=1006,Te=1007;var F=1008;var c=1009,Vc=1010,Wc=1011,Lr=1012,bo=1013,hr=1014,T=1015,x=1016,Eo=1017,To=1018,ur=1020,ze=35902,Qe=35899,Xc=1021,Ie=1022,k=1023,Aa=1026,Dr=1027,se=1028,Ao=1029,re=1030,wo=1031;var Ro=1033,me=33776,le=33777,ge=33778,Re=33779,Ve=35840,Co=35841,Ae=35842,ke=35843,We=36196,Be=37492,Pe=37496,ce=37808,Io=37809,Po=37810,Lo=37811,ye=37812,Do=37813,Uo=37814,No=37815,Fo=37816,Oo=37817,Bo=37818,zo=37819,ko=37820,Ho=37821,be=36492,Go=36494,qe=36495,Ye=36283,Xe=36284,Ke=36285,je=36286;var St=2300,ct=2301;var Et=0,Je=1,De=2;var qc=3201;var Yc=0,Zc=1,Z="",p="srgb",_="srgb-linear",Vo="linear",vi="srgb";var Jc=512,$c=513,Kc=514,Wo=515,Qc=516,jc=517,th=518,eh=519;var Xo="300 es",qo=2000;class Ss{addEventListener(_t,Mt){if(this._listeners===void 0)this._listeners={};let Tt=this._listeners;if(Tt[_t]===void 0)Tt[_t]=[];if(Tt[_t].indexOf(Mt)===-1)Tt[_t].push(Mt)}hasEventListener(_t,Mt){let Tt=this._listeners;if(Tt===void 0)return!1;return Tt[_t]!==void 0&&Tt[_t].indexOf(Mt)!==-1}removeEventListener(_t,Mt){let Tt=this._listeners;if(Tt===void 0)return;let Rt=Tt[_t];if(Rt!==void 0){let It=Rt.indexOf(Mt);if(It!==-1)Rt.splice(It,1)}}dispatchEvent(_t){let Mt=this._listeners;if(Mt===void 0)return;let Tt=Mt[_t.type];if(Tt!==void 0){_t.target=this;let Rt=Tt.slice(0);for(let It=0,Pt=Rt.length;It<Pt;It++)Rt[It].call(this,_t);_t.target=null}}}var Ni=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tl=1234567,wr=Math.PI/180,Ps=180/Math.PI;function ts(){let _t=Math.random()*4294967295|0,Mt=Math.random()*4294967295|0,Tt=Math.random()*4294967295|0,Rt=Math.random()*4294967295|0;return(Ni[_t&255]+Ni[_t>>8&255]+Ni[_t>>16&255]+Ni[_t>>24&255]+"-"+Ni[Mt&255]+Ni[Mt>>8&255]+"-"+Ni[Mt>>16&15|64]+Ni[Mt>>24&255]+"-"+Ni[Tt&63|128]+Ni[Tt>>8&255]+"-"+Ni[Tt>>16&255]+Ni[Tt>>24&255]+Ni[Rt&255]+Ni[Rt>>8&255]+Ni[Rt>>16&255]+Ni[Rt>>24&255]).toLowerCase()}function ci(_t,Mt,Tt){return Math.max(Mt,Math.min(Tt,_t))}function Yo(_t,Mt){return(_t%Mt+Mt)%Mt}function tu(_t,Mt,Tt,Rt,It){return Rt+(_t-Mt)*(It-Rt)/(Tt-Mt)}function eu(_t,Mt,Tt){if(_t!==Mt)return(Tt-_t)/(Mt-_t);else return 0}function Rr(_t,Mt,Tt){return(1-Tt)*_t+Tt*Mt}function nu(_t,Mt,Tt,Rt){return Rr(_t,Mt,1-Math.exp(-Tt*Rt))}function iu(_t,Mt=1){return Mt-Math.abs(Yo(_t,Mt*2)-Mt)}function su(_t,Mt,Tt){if(_t<=Mt)return 0;if(_t>=Tt)return 1;return _t=(_t-Mt)/(Tt-Mt),_t*_t*(3-2*_t)}function ru(_t,Mt,Tt){if(_t<=Mt)return 0;if(_t>=Tt)return 1;return _t=(_t-Mt)/(Tt-Mt),_t*_t*_t*(_t*(_t*6-15)+10)}function au(_t,Mt){return _t+Math.floor(Math.random()*(Mt-_t+1))}function ou(_t,Mt){return _t+Math.random()*(Mt-_t)}function lu(_t){return _t*(0.5-Math.random())}function cu(_t){if(_t!==void 0)Tl=_t;let Mt=Tl+=1831565813;return Mt=Math.imul(Mt^Mt>>>15,Mt|1),Mt^=Mt+Math.imul(Mt^Mt>>>7,Mt|61),((Mt^Mt>>>14)>>>0)/4294967296}function hu(_t){return _t*wr}function uu(_t){return _t*Ps}function du(_t){return(_t&_t-1)===0&&_t!==0}function fu(_t){return Math.pow(2,Math.ceil(Math.log(_t)/Math.LN2))}function pu(_t){return Math.pow(2,Math.floor(Math.log(_t)/Math.LN2))}function mu(_t,Mt,Tt,Rt,It){let{cos:Pt,sin:Lt}=Math,Dt=Pt(Tt/2),Ut=Lt(Tt/2),Nt=Pt((Mt+Rt)/2),Ft=Lt((Mt+Rt)/2),Ot=Pt((Mt-Rt)/2),zt=Lt((Mt-Rt)/2),Ht=Pt((Rt-Mt)/2),Vt=Lt((Rt-Mt)/2);switch(It){case"XYX":_t.set(Dt*Ft,Ut*Ot,Ut*zt,Dt*Nt);break;case"YZY":_t.set(Ut*zt,Dt*Ft,Ut*Ot,Dt*Nt);break;case"ZXZ":_t.set(Ut*Ot,Ut*zt,Dt*Ft,Dt*Nt);break;case"XZX":_t.set(Dt*Ft,Ut*Vt,Ut*Ht,Dt*Nt);break;case"YXY":_t.set(Ut*Ht,Dt*Ft,Ut*Vt,Dt*Nt);break;case"ZYZ":_t.set(Ut*Vt,Ut*Ht,Dt*Ft,Dt*Nt);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+It)}}function ji(_t,Mt){switch(Mt.constructor){case Float32Array:return _t;case Uint32Array:return _t/4294967295;case Uint16Array:return _t/65535;case Uint8Array:return _t/255;case Int32Array:return Math.max(_t/2147483647,-1);case Int16Array:return Math.max(_t/32767,-1);case Int8Array:return Math.max(_t/127,-1);default:throw Error("Invalid component type.")}}function pi(_t,Mt){switch(Mt.constructor){case Float32Array:return _t;case Uint32Array:return Math.round(_t*4294967295);case Uint16Array:return Math.round(_t*65535);case Uint8Array:return Math.round(_t*255);case Int32Array:return Math.round(_t*2147483647);case Int16Array:return Math.round(_t*32767);case Int8Array:return Math.round(_t*127);default:throw Error("Invalid component type.")}}var Ct={DEG2RAD:wr,RAD2DEG:Ps,generateUUID:ts,clamp:ci,euclideanModulo:Yo,mapLinear:tu,inverseLerp:eu,lerp:Rr,damp:nu,pingpong:iu,smoothstep:su,smootherstep:ru,randInt:au,randFloat:ou,randFloatSpread:lu,seededRandom:cu,degToRad:hu,radToDeg:uu,isPowerOfTwo:du,ceilPowerOfTwo:fu,floorPowerOfTwo:pu,setQuaternionFromProperEuler:mu,normalize:pi,denormalize:ji};class o{constructor(_t=0,Mt=0){o.prototype.isVector2=!0,this.x=_t,this.y=Mt}get width(){return this.x}set width(_t){this.x=_t}get height(){return this.y}set height(_t){this.y=_t}set(_t,Mt){return this.x=_t,this.y=Mt,this}setScalar(_t){return this.x=_t,this.y=_t,this}setX(_t){return this.x=_t,this}setY(_t){return this.y=_t,this}setComponent(_t,Mt){switch(_t){case 0:this.x=Mt;break;case 1:this.y=Mt;break;default:throw Error("index is out of range: "+_t)}return this}getComponent(_t){switch(_t){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+_t)}}clone(){return new this.constructor(this.x,this.y)}copy(_t){return this.x=_t.x,this.y=_t.y,this}add(_t){return this.x+=_t.x,this.y+=_t.y,this}addScalar(_t){return this.x+=_t,this.y+=_t,this}addVectors(_t,Mt){return this.x=_t.x+Mt.x,this.y=_t.y+Mt.y,this}addScaledVector(_t,Mt){return this.x+=_t.x*Mt,this.y+=_t.y*Mt,this}sub(_t){return this.x-=_t.x,this.y-=_t.y,this}subScalar(_t){return this.x-=_t,this.y-=_t,this}subVectors(_t,Mt){return this.x=_t.x-Mt.x,this.y=_t.y-Mt.y,this}multiply(_t){return this.x*=_t.x,this.y*=_t.y,this}multiplyScalar(_t){return this.x*=_t,this.y*=_t,this}divide(_t){return this.x/=_t.x,this.y/=_t.y,this}divideScalar(_t){return this.multiplyScalar(1/_t)}applyMatrix3(_t){let Mt=this.x,Tt=this.y,Rt=_t.elements;return this.x=Rt[0]*Mt+Rt[3]*Tt+Rt[6],this.y=Rt[1]*Mt+Rt[4]*Tt+Rt[7],this}min(_t){return this.x=Math.min(this.x,_t.x),this.y=Math.min(this.y,_t.y),this}max(_t){return this.x=Math.max(this.x,_t.x),this.y=Math.max(this.y,_t.y),this}clamp(_t,Mt){return this.x=ci(this.x,_t.x,Mt.x),this.y=ci(this.y,_t.y,Mt.y),this}clampScalar(_t,Mt){return this.x=ci(this.x,_t,Mt),this.y=ci(this.y,_t,Mt),this}clampLength(_t,Mt){let Tt=this.length();return this.divideScalar(Tt||1).multiplyScalar(ci(Tt,_t,Mt))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(_t){return this.x*_t.x+this.y*_t.y}cross(_t){return this.x*_t.y-this.y*_t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(_t){let Mt=Math.sqrt(this.lengthSq()*_t.lengthSq());if(Mt===0)return Math.PI/2;let Tt=this.dot(_t)/Mt;return Math.acos(ci(Tt,-1,1))}distanceTo(_t){return Math.sqrt(this.distanceToSquared(_t))}distanceToSquared(_t){let Mt=this.x-_t.x,Tt=this.y-_t.y;return Mt*Mt+Tt*Tt}manhattanDistanceTo(_t){return Math.abs(this.x-_t.x)+Math.abs(this.y-_t.y)}setLength(_t){return this.normalize().multiplyScalar(_t)}lerp(_t,Mt){return this.x+=(_t.x-this.x)*Mt,this.y+=(_t.y-this.y)*Mt,this}lerpVectors(_t,Mt,Tt){return this.x=_t.x+(Mt.x-_t.x)*Tt,this.y=_t.y+(Mt.y-_t.y)*Tt,this}equals(_t){return _t.x===this.x&&_t.y===this.y}fromArray(_t,Mt=0){return this.x=_t[Mt],this.y=_t[Mt+1],this}toArray(_t=[],Mt=0){return _t[Mt]=this.x,_t[Mt+1]=this.y,_t}fromBufferAttribute(_t,Mt){return this.x=_t.getX(Mt),this.y=_t.getY(Mt),this}rotateAround(_t,Mt){let Tt=Math.cos(Mt),Rt=Math.sin(Mt),It=this.x-_t.x,Pt=this.y-_t.y;return this.x=It*Tt-Pt*Rt+_t.x,this.y=It*Rt+Pt*Tt+_t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class X{constructor(_t=0,Mt=0,Tt=0,Rt=1){this.isQuaternion=!0,this._x=_t,this._y=Mt,this._z=Tt,this._w=Rt}static slerpFlat(_t,Mt,Tt,Rt,It,Pt,Lt){let Dt=Tt[Rt+0],Ut=Tt[Rt+1],Nt=Tt[Rt+2],Ft=Tt[Rt+3],Ot=It[Pt+0],zt=It[Pt+1],Ht=It[Pt+2],Vt=It[Pt+3];if(Lt===0){_t[Mt+0]=Dt,_t[Mt+1]=Ut,_t[Mt+2]=Nt,_t[Mt+3]=Ft;return}if(Lt===1){_t[Mt+0]=Ot,_t[Mt+1]=zt,_t[Mt+2]=Ht,_t[Mt+3]=Vt;return}if(Ft!==Vt||Dt!==Ot||Ut!==zt||Nt!==Ht){let qt=1-Lt,kt=Dt*Ot+Ut*zt+Nt*Ht+Ft*Vt,Bt=kt>=0?1:-1,Jt=1-kt*kt;if(Jt>Number.EPSILON){let $t=Math.sqrt(Jt),sn=Math.atan2($t,kt*Bt);qt=Math.sin(qt*sn)/$t,Lt=Math.sin(Lt*sn)/$t}let Wt=Lt*Bt;if(Dt=Dt*qt+Ot*Wt,Ut=Ut*qt+zt*Wt,Nt=Nt*qt+Ht*Wt,Ft=Ft*qt+Vt*Wt,qt===1-Lt){let $t=1/Math.sqrt(Dt*Dt+Ut*Ut+Nt*Nt+Ft*Ft);Dt*=$t,Ut*=$t,Nt*=$t,Ft*=$t}}_t[Mt]=Dt,_t[Mt+1]=Ut,_t[Mt+2]=Nt,_t[Mt+3]=Ft}static multiplyQuaternionsFlat(_t,Mt,Tt,Rt,It,Pt){let Lt=Tt[Rt],Dt=Tt[Rt+1],Ut=Tt[Rt+2],Nt=Tt[Rt+3],Ft=It[Pt],Ot=It[Pt+1],zt=It[Pt+2],Ht=It[Pt+3];return _t[Mt]=Lt*Ht+Nt*Ft+Dt*zt-Ut*Ot,_t[Mt+1]=Dt*Ht+Nt*Ot+Ut*Ft-Lt*zt,_t[Mt+2]=Ut*Ht+Nt*zt+Lt*Ot-Dt*Ft,_t[Mt+3]=Nt*Ht-Lt*Ft-Dt*Ot-Ut*zt,_t}get x(){return this._x}set x(_t){this._x=_t,this._onChangeCallback()}get y(){return this._y}set y(_t){this._y=_t,this._onChangeCallback()}get z(){return this._z}set z(_t){this._z=_t,this._onChangeCallback()}get w(){return this._w}set w(_t){this._w=_t,this._onChangeCallback()}set(_t,Mt,Tt,Rt){return this._x=_t,this._y=Mt,this._z=Tt,this._w=Rt,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(_t){return this._x=_t.x,this._y=_t.y,this._z=_t.z,this._w=_t.w,this._onChangeCallback(),this}setFromEuler(_t,Mt=!0){let{_x:Tt,_y:Rt,_z:It,_order:Pt}=_t,{cos:Lt,sin:Dt}=Math,Ut=Lt(Tt/2),Nt=Lt(Rt/2),Ft=Lt(It/2),Ot=Dt(Tt/2),zt=Dt(Rt/2),Ht=Dt(It/2);switch(Pt){case"XYZ":this._x=Ot*Nt*Ft+Ut*zt*Ht,this._y=Ut*zt*Ft-Ot*Nt*Ht,this._z=Ut*Nt*Ht+Ot*zt*Ft,this._w=Ut*Nt*Ft-Ot*zt*Ht;break;case"YXZ":this._x=Ot*Nt*Ft+Ut*zt*Ht,this._y=Ut*zt*Ft-Ot*Nt*Ht,this._z=Ut*Nt*Ht-Ot*zt*Ft,this._w=Ut*Nt*Ft+Ot*zt*Ht;break;case"ZXY":this._x=Ot*Nt*Ft-Ut*zt*Ht,this._y=Ut*zt*Ft+Ot*Nt*Ht,this._z=Ut*Nt*Ht+Ot*zt*Ft,this._w=Ut*Nt*Ft-Ot*zt*Ht;break;case"ZYX":this._x=Ot*Nt*Ft-Ut*zt*Ht,this._y=Ut*zt*Ft+Ot*Nt*Ht,this._z=Ut*Nt*Ht-Ot*zt*Ft,this._w=Ut*Nt*Ft+Ot*zt*Ht;break;case"YZX":this._x=Ot*Nt*Ft+Ut*zt*Ht,this._y=Ut*zt*Ft+Ot*Nt*Ht,this._z=Ut*Nt*Ht-Ot*zt*Ft,this._w=Ut*Nt*Ft-Ot*zt*Ht;break;case"XZY":this._x=Ot*Nt*Ft-Ut*zt*Ht,this._y=Ut*zt*Ft-Ot*Nt*Ht,this._z=Ut*Nt*Ht+Ot*zt*Ft,this._w=Ut*Nt*Ft+Ot*zt*Ht;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+Pt)}if(Mt===!0)this._onChangeCallback();return this}setFromAxisAngle(_t,Mt){let Tt=Mt/2,Rt=Math.sin(Tt);return this._x=_t.x*Rt,this._y=_t.y*Rt,this._z=_t.z*Rt,this._w=Math.cos(Tt),this._onChangeCallback(),this}setFromRotationMatrix(_t){let Mt=_t.elements,Tt=Mt[0],Rt=Mt[4],It=Mt[8],Pt=Mt[1],Lt=Mt[5],Dt=Mt[9],Ut=Mt[2],Nt=Mt[6],Ft=Mt[10],Ot=Tt+Lt+Ft;if(Ot>0){let zt=0.5/Math.sqrt(Ot+1);this._w=0.25/zt,this._x=(Nt-Dt)*zt,this._y=(It-Ut)*zt,this._z=(Pt-Rt)*zt}else if(Tt>Lt&&Tt>Ft){let zt=2*Math.sqrt(1+Tt-Lt-Ft);this._w=(Nt-Dt)/zt,this._x=0.25*zt,this._y=(Rt+Pt)/zt,this._z=(It+Ut)/zt}else if(Lt>Ft){let zt=2*Math.sqrt(1+Lt-Tt-Ft);this._w=(It-Ut)/zt,this._x=(Rt+Pt)/zt,this._y=0.25*zt,this._z=(Dt+Nt)/zt}else{let zt=2*Math.sqrt(1+Ft-Tt-Lt);this._w=(Pt-Rt)/zt,this._x=(It+Ut)/zt,this._y=(Dt+Nt)/zt,this._z=0.25*zt}return this._onChangeCallback(),this}setFromUnitVectors(_t,Mt){let Tt=_t.dot(Mt)+1;if(Tt<0.00000001)if(Tt=0,Math.abs(_t.x)>Math.abs(_t.z))this._x=-_t.y,this._y=_t.x,this._z=0,this._w=Tt;else this._x=0,this._y=-_t.z,this._z=_t.y,this._w=Tt;else this._x=_t.y*Mt.z-_t.z*Mt.y,this._y=_t.z*Mt.x-_t.x*Mt.z,this._z=_t.x*Mt.y-_t.y*Mt.x,this._w=Tt;return this.normalize()}angleTo(_t){return 2*Math.acos(Math.abs(ci(this.dot(_t),-1,1)))}rotateTowards(_t,Mt){let Tt=this.angleTo(_t);if(Tt===0)return this;let Rt=Math.min(1,Mt/Tt);return this.slerp(_t,Rt),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(_t){return this._x*_t._x+this._y*_t._y+this._z*_t._z+this._w*_t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let _t=this.length();if(_t===0)this._x=0,this._y=0,this._z=0,this._w=1;else _t=1/_t,this._x=this._x*_t,this._y=this._y*_t,this._z=this._z*_t,this._w=this._w*_t;return this._onChangeCallback(),this}multiply(_t){return this.multiplyQuaternions(this,_t)}premultiply(_t){return this.multiplyQuaternions(_t,this)}multiplyQuaternions(_t,Mt){let{_x:Tt,_y:Rt,_z:It,_w:Pt}=_t,{_x:Lt,_y:Dt,_z:Ut,_w:Nt}=Mt;return this._x=Tt*Nt+Pt*Lt+Rt*Ut-It*Dt,this._y=Rt*Nt+Pt*Dt+It*Lt-Tt*Ut,this._z=It*Nt+Pt*Ut+Tt*Dt-Rt*Lt,this._w=Pt*Nt-Tt*Lt-Rt*Dt-It*Ut,this._onChangeCallback(),this}slerp(_t,Mt){if(Mt===0)return this;if(Mt===1)return this.copy(_t);let Tt=this._x,Rt=this._y,It=this._z,Pt=this._w,Lt=Pt*_t._w+Tt*_t._x+Rt*_t._y+It*_t._z;if(Lt<0)this._w=-_t._w,this._x=-_t._x,this._y=-_t._y,this._z=-_t._z,Lt=-Lt;else this.copy(_t);if(Lt>=1)return this._w=Pt,this._x=Tt,this._y=Rt,this._z=It,this;let Dt=1-Lt*Lt;if(Dt<=Number.EPSILON){let zt=1-Mt;return this._w=zt*Pt+Mt*this._w,this._x=zt*Tt+Mt*this._x,this._y=zt*Rt+Mt*this._y,this._z=zt*It+Mt*this._z,this.normalize(),this}let Ut=Math.sqrt(Dt),Nt=Math.atan2(Ut,Lt),Ft=Math.sin((1-Mt)*Nt)/Ut,Ot=Math.sin(Mt*Nt)/Ut;return this._w=Pt*Ft+this._w*Ot,this._x=Tt*Ft+this._x*Ot,this._y=Rt*Ft+this._y*Ot,this._z=It*Ft+this._z*Ot,this._onChangeCallback(),this}slerpQuaternions(_t,Mt,Tt){return this.copy(_t).slerp(Mt,Tt)}random(){let _t=2*Math.PI*Math.random(),Mt=2*Math.PI*Math.random(),Tt=Math.random(),Rt=Math.sqrt(1-Tt),It=Math.sqrt(Tt);return this.set(Rt*Math.sin(_t),Rt*Math.cos(_t),It*Math.sin(Mt),It*Math.cos(Mt))}equals(_t){return _t._x===this._x&&_t._y===this._y&&_t._z===this._z&&_t._w===this._w}fromArray(_t,Mt=0){return this._x=_t[Mt],this._y=_t[Mt+1],this._z=_t[Mt+2],this._w=_t[Mt+3],this._onChangeCallback(),this}toArray(_t=[],Mt=0){return _t[Mt]=this._x,_t[Mt+1]=this._y,_t[Mt+2]=this._z,_t[Mt+3]=this._w,_t}fromBufferAttribute(_t,Mt){return this._x=_t.getX(Mt),this._y=_t.getY(Mt),this._z=_t.getZ(Mt),this._w=_t.getW(Mt),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(_t){return this._onChangeCallback=_t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class e{constructor(_t=0,Mt=0,Tt=0){e.prototype.isVector3=!0,this.x=_t,this.y=Mt,this.z=Tt}set(_t,Mt,Tt){if(Tt===void 0)Tt=this.z;return this.x=_t,this.y=Mt,this.z=Tt,this}setScalar(_t){return this.x=_t,this.y=_t,this.z=_t,this}setX(_t){return this.x=_t,this}setY(_t){return this.y=_t,this}setZ(_t){return this.z=_t,this}setComponent(_t,Mt){switch(_t){case 0:this.x=Mt;break;case 1:this.y=Mt;break;case 2:this.z=Mt;break;default:throw Error("index is out of range: "+_t)}return this}getComponent(_t){switch(_t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+_t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(_t){return this.x=_t.x,this.y=_t.y,this.z=_t.z,this}add(_t){return this.x+=_t.x,this.y+=_t.y,this.z+=_t.z,this}addScalar(_t){return this.x+=_t,this.y+=_t,this.z+=_t,this}addVectors(_t,Mt){return this.x=_t.x+Mt.x,this.y=_t.y+Mt.y,this.z=_t.z+Mt.z,this}addScaledVector(_t,Mt){return this.x+=_t.x*Mt,this.y+=_t.y*Mt,this.z+=_t.z*Mt,this}sub(_t){return this.x-=_t.x,this.y-=_t.y,this.z-=_t.z,this}subScalar(_t){return this.x-=_t,this.y-=_t,this.z-=_t,this}subVectors(_t,Mt){return this.x=_t.x-Mt.x,this.y=_t.y-Mt.y,this.z=_t.z-Mt.z,this}multiply(_t){return this.x*=_t.x,this.y*=_t.y,this.z*=_t.z,this}multiplyScalar(_t){return this.x*=_t,this.y*=_t,this.z*=_t,this}multiplyVectors(_t,Mt){return this.x=_t.x*Mt.x,this.y=_t.y*Mt.y,this.z=_t.z*Mt.z,this}applyEuler(_t){return this.applyQuaternion(Al.setFromEuler(_t))}applyAxisAngle(_t,Mt){return this.applyQuaternion(Al.setFromAxisAngle(_t,Mt))}applyMatrix3(_t){let Mt=this.x,Tt=this.y,Rt=this.z,It=_t.elements;return this.x=It[0]*Mt+It[3]*Tt+It[6]*Rt,this.y=It[1]*Mt+It[4]*Tt+It[7]*Rt,this.z=It[2]*Mt+It[5]*Tt+It[8]*Rt,this}applyNormalMatrix(_t){return this.applyMatrix3(_t).normalize()}applyMatrix4(_t){let Mt=this.x,Tt=this.y,Rt=this.z,It=_t.elements,Pt=1/(It[3]*Mt+It[7]*Tt+It[11]*Rt+It[15]);return this.x=(It[0]*Mt+It[4]*Tt+It[8]*Rt+It[12])*Pt,this.y=(It[1]*Mt+It[5]*Tt+It[9]*Rt+It[13])*Pt,this.z=(It[2]*Mt+It[6]*Tt+It[10]*Rt+It[14])*Pt,this}applyQuaternion(_t){let Mt=this.x,Tt=this.y,Rt=this.z,{x:It,y:Pt,z:Lt,w:Dt}=_t,Ut=2*(Pt*Rt-Lt*Tt),Nt=2*(Lt*Mt-It*Rt),Ft=2*(It*Tt-Pt*Mt);return this.x=Mt+Dt*Ut+Pt*Ft-Lt*Nt,this.y=Tt+Dt*Nt+Lt*Ut-It*Ft,this.z=Rt+Dt*Ft+It*Nt-Pt*Ut,this}project(_t){return this.applyMatrix4(_t.matrixWorldInverse).applyMatrix4(_t.projectionMatrix)}unproject(_t){return this.applyMatrix4(_t.projectionMatrixInverse).applyMatrix4(_t.matrixWorld)}transformDirection(_t){let Mt=this.x,Tt=this.y,Rt=this.z,It=_t.elements;return this.x=It[0]*Mt+It[4]*Tt+It[8]*Rt,this.y=It[1]*Mt+It[5]*Tt+It[9]*Rt,this.z=It[2]*Mt+It[6]*Tt+It[10]*Rt,this.normalize()}divide(_t){return this.x/=_t.x,this.y/=_t.y,this.z/=_t.z,this}divideScalar(_t){return this.multiplyScalar(1/_t)}min(_t){return this.x=Math.min(this.x,_t.x),this.y=Math.min(this.y,_t.y),this.z=Math.min(this.z,_t.z),this}max(_t){return this.x=Math.max(this.x,_t.x),this.y=Math.max(this.y,_t.y),this.z=Math.max(this.z,_t.z),this}clamp(_t,Mt){return this.x=ci(this.x,_t.x,Mt.x),this.y=ci(this.y,_t.y,Mt.y),this.z=ci(this.z,_t.z,Mt.z),this}clampScalar(_t,Mt){return this.x=ci(this.x,_t,Mt),this.y=ci(this.y,_t,Mt),this.z=ci(this.z,_t,Mt),this}clampLength(_t,Mt){let Tt=this.length();return this.divideScalar(Tt||1).multiplyScalar(ci(Tt,_t,Mt))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(_t){return this.x*_t.x+this.y*_t.y+this.z*_t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(_t){return this.normalize().multiplyScalar(_t)}lerp(_t,Mt){return this.x+=(_t.x-this.x)*Mt,this.y+=(_t.y-this.y)*Mt,this.z+=(_t.z-this.z)*Mt,this}lerpVectors(_t,Mt,Tt){return this.x=_t.x+(Mt.x-_t.x)*Tt,this.y=_t.y+(Mt.y-_t.y)*Tt,this.z=_t.z+(Mt.z-_t.z)*Tt,this}cross(_t){return this.crossVectors(this,_t)}crossVectors(_t,Mt){let{x:Tt,y:Rt,z:It}=_t,{x:Pt,y:Lt,z:Dt}=Mt;return this.x=Rt*Dt-It*Lt,this.y=It*Pt-Tt*Dt,this.z=Tt*Lt-Rt*Pt,this}projectOnVector(_t){let Mt=_t.lengthSq();if(Mt===0)return this.set(0,0,0);let Tt=_t.dot(this)/Mt;return this.copy(_t).multiplyScalar(Tt)}projectOnPlane(_t){return Ga.copy(this).projectOnVector(_t),this.sub(Ga)}reflect(_t){return this.sub(Ga.copy(_t).multiplyScalar(2*this.dot(_t)))}angleTo(_t){let Mt=Math.sqrt(this.lengthSq()*_t.lengthSq());if(Mt===0)return Math.PI/2;let Tt=this.dot(_t)/Mt;return Math.acos(ci(Tt,-1,1))}distanceTo(_t){return Math.sqrt(this.distanceToSquared(_t))}distanceToSquared(_t){let Mt=this.x-_t.x,Tt=this.y-_t.y,Rt=this.z-_t.z;return Mt*Mt+Tt*Tt+Rt*Rt}manhattanDistanceTo(_t){return Math.abs(this.x-_t.x)+Math.abs(this.y-_t.y)+Math.abs(this.z-_t.z)}setFromSpherical(_t){return this.setFromSphericalCoords(_t.radius,_t.phi,_t.theta)}setFromSphericalCoords(_t,Mt,Tt){let Rt=Math.sin(Mt)*_t;return this.x=Rt*Math.sin(Tt),this.y=Math.cos(Mt)*_t,this.z=Rt*Math.cos(Tt),this}setFromCylindrical(_t){return this.setFromCylindricalCoords(_t.radius,_t.theta,_t.y)}setFromCylindricalCoords(_t,Mt,Tt){return this.x=_t*Math.sin(Mt),this.y=Tt,this.z=_t*Math.cos(Mt),this}setFromMatrixPosition(_t){let Mt=_t.elements;return this.x=Mt[12],this.y=Mt[13],this.z=Mt[14],this}setFromMatrixScale(_t){let Mt=this.setFromMatrixColumn(_t,0).length(),Tt=this.setFromMatrixColumn(_t,1).length(),Rt=this.setFromMatrixColumn(_t,2).length();return this.x=Mt,this.y=Tt,this.z=Rt,this}setFromMatrixColumn(_t,Mt){return this.fromArray(_t.elements,Mt*4)}setFromMatrix3Column(_t,Mt){return this.fromArray(_t.elements,Mt*3)}setFromEuler(_t){return this.x=_t._x,this.y=_t._y,this.z=_t._z,this}setFromColor(_t){return this.x=_t.r,this.y=_t.g,this.z=_t.b,this}equals(_t){return _t.x===this.x&&_t.y===this.y&&_t.z===this.z}fromArray(_t,Mt=0){return this.x=_t[Mt],this.y=_t[Mt+1],this.z=_t[Mt+2],this}toArray(_t=[],Mt=0){return _t[Mt]=this.x,_t[Mt+1]=this.y,_t[Mt+2]=this.z,_t}fromBufferAttribute(_t,Mt){return this.x=_t.getX(Mt),this.y=_t.getY(Mt),this.z=_t.getZ(Mt),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let _t=Math.random()*Math.PI*2,Mt=Math.random()*2-1,Tt=Math.sqrt(1-Mt*Mt);return this.x=Tt*Math.cos(_t),this.y=Mt,this.z=Tt*Math.sin(_t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Ga=new e,Al=new X;class ai{constructor(_t,Mt,Tt,Rt,It,Pt,Lt,Dt,Ut){if(ai.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],_t!==void 0)this.set(_t,Mt,Tt,Rt,It,Pt,Lt,Dt,Ut)}set(_t,Mt,Tt,Rt,It,Pt,Lt,Dt,Ut){let Nt=this.elements;return Nt[0]=_t,Nt[1]=Rt,Nt[2]=Lt,Nt[3]=Mt,Nt[4]=It,Nt[5]=Dt,Nt[6]=Tt,Nt[7]=Pt,Nt[8]=Ut,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(_t){let Mt=this.elements,Tt=_t.elements;return Mt[0]=Tt[0],Mt[1]=Tt[1],Mt[2]=Tt[2],Mt[3]=Tt[3],Mt[4]=Tt[4],Mt[5]=Tt[5],Mt[6]=Tt[6],Mt[7]=Tt[7],Mt[8]=Tt[8],this}extractBasis(_t,Mt,Tt){return _t.setFromMatrix3Column(this,0),Mt.setFromMatrix3Column(this,1),Tt.setFromMatrix3Column(this,2),this}setFromMatrix4(_t){let Mt=_t.elements;return this.set(Mt[0],Mt[4],Mt[8],Mt[1],Mt[5],Mt[9],Mt[2],Mt[6],Mt[10]),this}multiply(_t){return this.multiplyMatrices(this,_t)}premultiply(_t){return this.multiplyMatrices(_t,this)}multiplyMatrices(_t,Mt){let Tt=_t.elements,Rt=Mt.elements,It=this.elements,Pt=Tt[0],Lt=Tt[3],Dt=Tt[6],Ut=Tt[1],Nt=Tt[4],Ft=Tt[7],Ot=Tt[2],zt=Tt[5],Ht=Tt[8],Vt=Rt[0],qt=Rt[3],kt=Rt[6],Bt=Rt[1],Jt=Rt[4],Wt=Rt[7],$t=Rt[2],sn=Rt[5],Qt=Rt[8];return It[0]=Pt*Vt+Lt*Bt+Dt*$t,It[3]=Pt*qt+Lt*Jt+Dt*sn,It[6]=Pt*kt+Lt*Wt+Dt*Qt,It[1]=Ut*Vt+Nt*Bt+Ft*$t,It[4]=Ut*qt+Nt*Jt+Ft*sn,It[7]=Ut*kt+Nt*Wt+Ft*Qt,It[2]=Ot*Vt+zt*Bt+Ht*$t,It[5]=Ot*qt+zt*Jt+Ht*sn,It[8]=Ot*kt+zt*Wt+Ht*Qt,this}multiplyScalar(_t){let Mt=this.elements;return Mt[0]*=_t,Mt[3]*=_t,Mt[6]*=_t,Mt[1]*=_t,Mt[4]*=_t,Mt[7]*=_t,Mt[2]*=_t,Mt[5]*=_t,Mt[8]*=_t,this}determinant(){let _t=this.elements,Mt=_t[0],Tt=_t[1],Rt=_t[2],It=_t[3],Pt=_t[4],Lt=_t[5],Dt=_t[6],Ut=_t[7],Nt=_t[8];return Mt*Pt*Nt-Mt*Lt*Ut-Tt*It*Nt+Tt*Lt*Dt+Rt*It*Ut-Rt*Pt*Dt}invert(){let _t=this.elements,Mt=_t[0],Tt=_t[1],Rt=_t[2],It=_t[3],Pt=_t[4],Lt=_t[5],Dt=_t[6],Ut=_t[7],Nt=_t[8],Ft=Nt*Pt-Lt*Ut,Ot=Lt*Dt-Nt*It,zt=Ut*It-Pt*Dt,Ht=Mt*Ft+Tt*Ot+Rt*zt;if(Ht===0)return this.set(0,0,0,0,0,0,0,0,0);let Vt=1/Ht;return _t[0]=Ft*Vt,_t[1]=(Rt*Ut-Nt*Tt)*Vt,_t[2]=(Lt*Tt-Rt*Pt)*Vt,_t[3]=Ot*Vt,_t[4]=(Nt*Mt-Rt*Dt)*Vt,_t[5]=(Rt*It-Lt*Mt)*Vt,_t[6]=zt*Vt,_t[7]=(Tt*Dt-Ut*Mt)*Vt,_t[8]=(Pt*Mt-Tt*It)*Vt,this}transpose(){let _t,Mt=this.elements;return _t=Mt[1],Mt[1]=Mt[3],Mt[3]=_t,_t=Mt[2],Mt[2]=Mt[6],Mt[6]=_t,_t=Mt[5],Mt[5]=Mt[7],Mt[7]=_t,this}getNormalMatrix(_t){return this.setFromMatrix4(_t).invert().transpose()}transposeIntoArray(_t){let Mt=this.elements;return _t[0]=Mt[0],_t[1]=Mt[3],_t[2]=Mt[6],_t[3]=Mt[1],_t[4]=Mt[4],_t[5]=Mt[7],_t[6]=Mt[2],_t[7]=Mt[5],_t[8]=Mt[8],this}setUvTransform(_t,Mt,Tt,Rt,It,Pt,Lt){let Dt=Math.cos(It),Ut=Math.sin(It);return this.set(Tt*Dt,Tt*Ut,-Tt*(Dt*Pt+Ut*Lt)+Pt+_t,-Rt*Ut,Rt*Dt,-Rt*(-Ut*Pt+Dt*Lt)+Lt+Mt,0,0,1),this}scale(_t,Mt){return this.premultiply(Va.makeScale(_t,Mt)),this}rotate(_t){return this.premultiply(Va.makeRotation(-_t)),this}translate(_t,Mt){return this.premultiply(Va.makeTranslation(_t,Mt)),this}makeTranslation(_t,Mt){if(_t.isVector2)this.set(1,0,_t.x,0,1,_t.y,0,0,1);else this.set(1,0,_t,0,1,Mt,0,0,1);return this}makeRotation(_t){let Mt=Math.cos(_t),Tt=Math.sin(_t);return this.set(Mt,-Tt,0,Tt,Mt,0,0,0,1),this}makeScale(_t,Mt){return this.set(_t,0,0,0,Mt,0,0,0,1),this}equals(_t){let Mt=this.elements,Tt=_t.elements;for(let Rt=0;Rt<9;Rt++)if(Mt[Rt]!==Tt[Rt])return!1;return!0}fromArray(_t,Mt=0){for(let Tt=0;Tt<9;Tt++)this.elements[Tt]=_t[Tt+Mt];return this}toArray(_t=[],Mt=0){let Tt=this.elements;return _t[Mt]=Tt[0],_t[Mt+1]=Tt[1],_t[Mt+2]=Tt[2],_t[Mt+3]=Tt[3],_t[Mt+4]=Tt[4],_t[Mt+5]=Tt[5],_t[Mt+6]=Tt[6],_t[Mt+7]=Tt[7],_t[Mt+8]=Tt[8],_t}clone(){return new this.constructor().fromArray(this.elements)}}var Va=new ai;function Zo(_t){for(let Mt=_t.length-1;Mt>=0;--Mt)if(_t[Mt]>=65535)return!0;return!1}function ar(_t){return document.createElementNS("http://www.w3.org/1999/xhtml",_t)}function nh(){let _t=ar("canvas");return _t.style.display="block",_t}var wl={};function or(_t){if(_t in wl)return;wl[_t]=!0,console.warn(_t)}function ih(_t,Mt,Tt){return new Promise(function(Rt,It){function Pt(){switch(_t.clientWaitSync(Mt,_t.SYNC_FLUSH_COMMANDS_BIT,0)){case _t.WAIT_FAILED:It();break;case _t.TIMEOUT_EXPIRED:setTimeout(Pt,Tt);break;default:Rt()}}setTimeout(Pt,Tt)})}var Rl=new ai().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Cl=new ai().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function gu(){let _t={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(It,Pt,Lt){if(this.enabled===!1||Pt===Lt||!Pt||!Lt)return It;if(this.spaces[Pt].transfer==="srgb")It.r=ps(It.r),It.g=ps(It.g),It.b=ps(It.b);if(this.spaces[Pt].primaries!==this.spaces[Lt].primaries)It.applyMatrix3(this.spaces[Pt].toXYZ),It.applyMatrix3(this.spaces[Lt].fromXYZ);if(this.spaces[Lt].transfer==="srgb")It.r=rr(It.r),It.g=rr(It.g),It.b=rr(It.b);return It},workingToColorSpace:function(It,Pt){return this.convert(It,this.workingColorSpace,Pt)},colorSpaceToWorking:function(It,Pt){return this.convert(It,Pt,this.workingColorSpace)},getPrimaries:function(It){return this.spaces[It].primaries},getTransfer:function(It){if(It==="")return"linear";return this.spaces[It].transfer},getToneMappingMode:function(It){return this.spaces[It].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(It,Pt=this.workingColorSpace){return It.fromArray(this.spaces[Pt].luminanceCoefficients)},define:function(It){Object.assign(this.spaces,It)},_getMatrix:function(It,Pt,Lt){return It.copy(this.spaces[Pt].toXYZ).multiply(this.spaces[Lt].fromXYZ)},_getDrawingBufferColorSpace:function(It){return this.spaces[It].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(It=this.workingColorSpace){return this.spaces[It].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(It,Pt){return or("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),_t.workingToColorSpace(It,Pt)},toWorkingColorSpace:function(It,Pt){return or("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),_t.colorSpaceToWorking(It,Pt)}},Mt=[0.64,0.33,0.3,0.6,0.15,0.06],Tt=[0.2126,0.7152,0.0722],Rt=[0.3127,0.329];return _t.define({["srgb-linear"]:{primaries:Mt,whitePoint:Rt,transfer:"linear",toXYZ:Rl,fromXYZ:Cl,luminanceCoefficients:Tt,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Mt,whitePoint:Rt,transfer:"srgb",toXYZ:Rl,fromXYZ:Cl,luminanceCoefficients:Tt,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),_t}var l=gu();function ps(_t){return _t<0.04045?_t*0.0773993808:Math.pow(_t*0.9478672986+0.0521327014,2.4)}function rr(_t){return _t<0.0031308?_t*12.92:1.055*Math.pow(_t,0.41666)-0.055}var Hs;class Jo{static getDataURL(_t,Mt="image/png"){if(/^data:/i.test(_t.src))return _t.src;if(typeof HTMLCanvasElement>"u")return _t.src;let Tt;if(_t instanceof HTMLCanvasElement)Tt=_t;else{if(Hs===void 0)Hs=ar("canvas");Hs.width=_t.width,Hs.height=_t.height;let Rt=Hs.getContext("2d");if(_t instanceof ImageData)Rt.putImageData(_t,0,0);else Rt.drawImage(_t,0,0,_t.width,_t.height);Tt=Hs}return Tt.toDataURL(Mt)}static sRGBToLinear(_t){if(typeof HTMLImageElement<"u"&&_t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_t instanceof ImageBitmap){let Mt=ar("canvas");Mt.width=_t.width,Mt.height=_t.height;let Tt=Mt.getContext("2d");Tt.drawImage(_t,0,0,_t.width,_t.height);let Rt=Tt.getImageData(0,0,_t.width,_t.height),It=Rt.data;for(let Pt=0;Pt<It.length;Pt++)It[Pt]=ps(It[Pt]/255)*255;return Tt.putImageData(Rt,0,0),Mt}else if(_t.data){let Mt=_t.data.slice(0);for(let Tt=0;Tt<Mt.length;Tt++)if(Mt instanceof Uint8Array||Mt instanceof Uint8ClampedArray)Mt[Tt]=Math.floor(ps(Mt[Tt]/255)*255);else Mt[Tt]=ps(Mt[Tt]);return{data:Mt,width:_t.width,height:_t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),_t}}var _u=0;class Ur{constructor(_t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=ts(),this.data=_t,this.dataReady=!0,this.version=0}getSize(_t){let Mt=this.data;if(typeof HTMLVideoElement<"u"&&Mt instanceof HTMLVideoElement)_t.set(Mt.videoWidth,Mt.videoHeight,0);else if(Mt instanceof VideoFrame)_t.set(Mt.displayHeight,Mt.displayWidth,0);else if(Mt!==null)_t.set(Mt.width,Mt.height,Mt.depth||0);else _t.set(0,0,0);return _t}set needsUpdate(_t){if(_t===!0)this.version++}toJSON(_t){let Mt=_t===void 0||typeof _t==="string";if(!Mt&&_t.images[this.uuid]!==void 0)return _t.images[this.uuid];let Tt={uuid:this.uuid,url:""},Rt=this.data;if(Rt!==null){let It;if(Array.isArray(Rt)){It=[];for(let Pt=0,Lt=Rt.length;Pt<Lt;Pt++)if(Rt[Pt].isDataTexture)It.push(Wa(Rt[Pt].image));else It.push(Wa(Rt[Pt]))}else It=Wa(Rt);Tt.url=It}if(!Mt)_t.images[this.uuid]=Tt;return Tt}}function Wa(_t){if(typeof HTMLImageElement<"u"&&_t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_t instanceof ImageBitmap)return Jo.getDataURL(_t);else if(_t.data)return{data:Array.from(_t.data),width:_t.width,height:_t.height,type:_t.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var xu=0,Xa=new e;class S extends Ss{constructor(_t=S.DEFAULT_IMAGE,Mt=S.DEFAULT_MAPPING,Tt=1001,Rt=1001,It=1006,Pt=1008,Lt=1023,Dt=1009,Ut=S.DEFAULT_ANISOTROPY,Nt=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=ts(),this.name="",this.source=new Ur(_t),this.mipmaps=[],this.mapping=Mt,this.channel=0,this.wrapS=Tt,this.wrapT=Rt,this.magFilter=It,this.minFilter=Pt,this.anisotropy=Ut,this.format=Lt,this.internalFormat=null,this.type=Dt,this.offset=new o(0,0),this.repeat=new o(1,1),this.center=new o(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ai,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=Nt,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=_t&&_t.depth&&_t.depth>1?!0:!1,this.pmremVersion=0}get width(){return this.source.getSize(Xa).x}get height(){return this.source.getSize(Xa).y}get depth(){return this.source.getSize(Xa).z}get image(){return this.source.data}set image(_t=null){this.source.data=_t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(_t,Mt){this.updateRanges.push({start:_t,count:Mt})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(_t){return this.name=_t.name,this.source=_t.source,this.mipmaps=_t.mipmaps.slice(0),this.mapping=_t.mapping,this.channel=_t.channel,this.wrapS=_t.wrapS,this.wrapT=_t.wrapT,this.magFilter=_t.magFilter,this.minFilter=_t.minFilter,this.anisotropy=_t.anisotropy,this.format=_t.format,this.internalFormat=_t.internalFormat,this.type=_t.type,this.offset.copy(_t.offset),this.repeat.copy(_t.repeat),this.center.copy(_t.center),this.rotation=_t.rotation,this.matrixAutoUpdate=_t.matrixAutoUpdate,this.matrix.copy(_t.matrix),this.generateMipmaps=_t.generateMipmaps,this.premultiplyAlpha=_t.premultiplyAlpha,this.flipY=_t.flipY,this.unpackAlignment=_t.unpackAlignment,this.colorSpace=_t.colorSpace,this.renderTarget=_t.renderTarget,this.isRenderTargetTexture=_t.isRenderTargetTexture,this.isArrayTexture=_t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(_t.userData)),this.needsUpdate=!0,this}setValues(_t){for(let Mt in _t){let Tt=_t[Mt];if(Tt===void 0){console.warn(`THREE.Texture.setValues(): parameter '${Mt}' has value of undefined.`);continue}let Rt=this[Mt];if(Rt===void 0){console.warn(`THREE.Texture.setValues(): property '${Mt}' does not exist.`);continue}if(Rt&&Tt&&(Rt.isVector2&&Tt.isVector2))Rt.copy(Tt);else if(Rt&&Tt&&(Rt.isVector3&&Tt.isVector3))Rt.copy(Tt);else if(Rt&&Tt&&(Rt.isMatrix3&&Tt.isMatrix3))Rt.copy(Tt);else this[Mt]=Tt}}toJSON(_t){let Mt=_t===void 0||typeof _t==="string";if(!Mt&&_t.textures[this.uuid]!==void 0)return _t.textures[this.uuid];let Tt={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(_t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)Tt.userData=this.userData;if(!Mt)_t.textures[this.uuid]=Tt;return Tt}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(_t){if(this.mapping!==300)return _t;if(_t.applyMatrix3(this.matrix),_t.x<0||_t.x>1)switch(this.wrapS){case 1000:_t.x=_t.x-Math.floor(_t.x);break;case 1001:_t.x=_t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(_t.x)%2)===1)_t.x=Math.ceil(_t.x)-_t.x;else _t.x=_t.x-Math.floor(_t.x);break}if(_t.y<0||_t.y>1)switch(this.wrapT){case 1000:_t.y=_t.y-Math.floor(_t.y);break;case 1001:_t.y=_t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(_t.y)%2)===1)_t.y=Math.ceil(_t.y)-_t.y;else _t.y=_t.y-Math.floor(_t.y);break}if(this.flipY)_t.y=1-_t.y;return _t}set needsUpdate(_t){if(_t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(_t){if(_t===!0)this.pmremVersion++}}S.DEFAULT_IMAGE=null;S.DEFAULT_MAPPING=300;S.DEFAULT_ANISOTROPY=1;class d{constructor(_t=0,Mt=0,Tt=0,Rt=1){d.prototype.isVector4=!0,this.x=_t,this.y=Mt,this.z=Tt,this.w=Rt}get width(){return this.z}set width(_t){this.z=_t}get height(){return this.w}set height(_t){this.w=_t}set(_t,Mt,Tt,Rt){return this.x=_t,this.y=Mt,this.z=Tt,this.w=Rt,this}setScalar(_t){return this.x=_t,this.y=_t,this.z=_t,this.w=_t,this}setX(_t){return this.x=_t,this}setY(_t){return this.y=_t,this}setZ(_t){return this.z=_t,this}setW(_t){return this.w=_t,this}setComponent(_t,Mt){switch(_t){case 0:this.x=Mt;break;case 1:this.y=Mt;break;case 2:this.z=Mt;break;case 3:this.w=Mt;break;default:throw Error("index is out of range: "+_t)}return this}getComponent(_t){switch(_t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+_t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(_t){return this.x=_t.x,this.y=_t.y,this.z=_t.z,this.w=_t.w!==void 0?_t.w:1,this}add(_t){return this.x+=_t.x,this.y+=_t.y,this.z+=_t.z,this.w+=_t.w,this}addScalar(_t){return this.x+=_t,this.y+=_t,this.z+=_t,this.w+=_t,this}addVectors(_t,Mt){return this.x=_t.x+Mt.x,this.y=_t.y+Mt.y,this.z=_t.z+Mt.z,this.w=_t.w+Mt.w,this}addScaledVector(_t,Mt){return this.x+=_t.x*Mt,this.y+=_t.y*Mt,this.z+=_t.z*Mt,this.w+=_t.w*Mt,this}sub(_t){return this.x-=_t.x,this.y-=_t.y,this.z-=_t.z,this.w-=_t.w,this}subScalar(_t){return this.x-=_t,this.y-=_t,this.z-=_t,this.w-=_t,this}subVectors(_t,Mt){return this.x=_t.x-Mt.x,this.y=_t.y-Mt.y,this.z=_t.z-Mt.z,this.w=_t.w-Mt.w,this}multiply(_t){return this.x*=_t.x,this.y*=_t.y,this.z*=_t.z,this.w*=_t.w,this}multiplyScalar(_t){return this.x*=_t,this.y*=_t,this.z*=_t,this.w*=_t,this}applyMatrix4(_t){let Mt=this.x,Tt=this.y,Rt=this.z,It=this.w,Pt=_t.elements;return this.x=Pt[0]*Mt+Pt[4]*Tt+Pt[8]*Rt+Pt[12]*It,this.y=Pt[1]*Mt+Pt[5]*Tt+Pt[9]*Rt+Pt[13]*It,this.z=Pt[2]*Mt+Pt[6]*Tt+Pt[10]*Rt+Pt[14]*It,this.w=Pt[3]*Mt+Pt[7]*Tt+Pt[11]*Rt+Pt[15]*It,this}divide(_t){return this.x/=_t.x,this.y/=_t.y,this.z/=_t.z,this.w/=_t.w,this}divideScalar(_t){return this.multiplyScalar(1/_t)}setAxisAngleFromQuaternion(_t){this.w=2*Math.acos(_t.w);let Mt=Math.sqrt(1-_t.w*_t.w);if(Mt<0.0001)this.x=1,this.y=0,this.z=0;else this.x=_t.x/Mt,this.y=_t.y/Mt,this.z=_t.z/Mt;return this}setAxisAngleFromRotationMatrix(_t){let Mt,Tt,Rt,It,Pt=0.01,Lt=0.1,Dt=_t.elements,Ut=Dt[0],Nt=Dt[4],Ft=Dt[8],Ot=Dt[1],zt=Dt[5],Ht=Dt[9],Vt=Dt[2],qt=Dt[6],kt=Dt[10];if(Math.abs(Nt-Ot)<0.01&&Math.abs(Ft-Vt)<0.01&&Math.abs(Ht-qt)<0.01){if(Math.abs(Nt+Ot)<0.1&&Math.abs(Ft+Vt)<0.1&&Math.abs(Ht+qt)<0.1&&Math.abs(Ut+zt+kt-3)<0.1)return this.set(1,0,0,0),this;Mt=Math.PI;let Jt=(Ut+1)/2,Wt=(zt+1)/2,$t=(kt+1)/2,sn=(Nt+Ot)/4,Qt=(Ft+Vt)/4,tn=(Ht+qt)/4;if(Jt>Wt&&Jt>$t)if(Jt<0.01)Tt=0,Rt=0.707106781,It=0.707106781;else Tt=Math.sqrt(Jt),Rt=sn/Tt,It=Qt/Tt;else if(Wt>$t)if(Wt<0.01)Tt=0.707106781,Rt=0,It=0.707106781;else Rt=Math.sqrt(Wt),Tt=sn/Rt,It=tn/Rt;else if($t<0.01)Tt=0.707106781,Rt=0.707106781,It=0;else It=Math.sqrt($t),Tt=Qt/It,Rt=tn/It;return this.set(Tt,Rt,It,Mt),this}let Bt=Math.sqrt((qt-Ht)*(qt-Ht)+(Ft-Vt)*(Ft-Vt)+(Ot-Nt)*(Ot-Nt));if(Math.abs(Bt)<0.001)Bt=1;return this.x=(qt-Ht)/Bt,this.y=(Ft-Vt)/Bt,this.z=(Ot-Nt)/Bt,this.w=Math.acos((Ut+zt+kt-1)/2),this}setFromMatrixPosition(_t){let Mt=_t.elements;return this.x=Mt[12],this.y=Mt[13],this.z=Mt[14],this.w=Mt[15],this}min(_t){return this.x=Math.min(this.x,_t.x),this.y=Math.min(this.y,_t.y),this.z=Math.min(this.z,_t.z),this.w=Math.min(this.w,_t.w),this}max(_t){return this.x=Math.max(this.x,_t.x),this.y=Math.max(this.y,_t.y),this.z=Math.max(this.z,_t.z),this.w=Math.max(this.w,_t.w),this}clamp(_t,Mt){return this.x=ci(this.x,_t.x,Mt.x),this.y=ci(this.y,_t.y,Mt.y),this.z=ci(this.z,_t.z,Mt.z),this.w=ci(this.w,_t.w,Mt.w),this}clampScalar(_t,Mt){return this.x=ci(this.x,_t,Mt),this.y=ci(this.y,_t,Mt),this.z=ci(this.z,_t,Mt),this.w=ci(this.w,_t,Mt),this}clampLength(_t,Mt){let Tt=this.length();return this.divideScalar(Tt||1).multiplyScalar(ci(Tt,_t,Mt))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(_t){return this.x*_t.x+this.y*_t.y+this.z*_t.z+this.w*_t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(_t){return this.normalize().multiplyScalar(_t)}lerp(_t,Mt){return this.x+=(_t.x-this.x)*Mt,this.y+=(_t.y-this.y)*Mt,this.z+=(_t.z-this.z)*Mt,this.w+=(_t.w-this.w)*Mt,this}lerpVectors(_t,Mt,Tt){return this.x=_t.x+(Mt.x-_t.x)*Tt,this.y=_t.y+(Mt.y-_t.y)*Tt,this.z=_t.z+(Mt.z-_t.z)*Tt,this.w=_t.w+(Mt.w-_t.w)*Tt,this}equals(_t){return _t.x===this.x&&_t.y===this.y&&_t.z===this.z&&_t.w===this.w}fromArray(_t,Mt=0){return this.x=_t[Mt],this.y=_t[Mt+1],this.z=_t[Mt+2],this.w=_t[Mt+3],this}toArray(_t=[],Mt=0){return _t[Mt]=this.x,_t[Mt+1]=this.y,_t[Mt+2]=this.z,_t[Mt+3]=this.w,_t}fromBufferAttribute(_t,Mt){return this.x=_t.getX(Mt),this.y=_t.getY(Mt),this.z=_t.getZ(Mt),this.w=_t.getW(Mt),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $o extends Ss{constructor(_t=1,Mt=1,Tt={}){super();Tt=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},Tt),this.isRenderTarget=!0,this.width=_t,this.height=Mt,this.depth=Tt.depth,this.scissor=new d(0,0,_t,Mt),this.scissorTest=!1,this.viewport=new d(0,0,_t,Mt);let Rt={width:_t,height:Mt,depth:Tt.depth},It=new S(Rt);this.textures=[];let Pt=Tt.count;for(let Lt=0;Lt<Pt;Lt++)this.textures[Lt]=It.clone(),this.textures[Lt].isRenderTargetTexture=!0,this.textures[Lt].renderTarget=this;this._setTextureOptions(Tt),this.depthBuffer=Tt.depthBuffer,this.stencilBuffer=Tt.stencilBuffer,this.resolveDepthBuffer=Tt.resolveDepthBuffer,this.resolveStencilBuffer=Tt.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=Tt.depthTexture,this.samples=Tt.samples,this.multiview=Tt.multiview}_setTextureOptions(_t={}){let Mt={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(_t.mapping!==void 0)Mt.mapping=_t.mapping;if(_t.wrapS!==void 0)Mt.wrapS=_t.wrapS;if(_t.wrapT!==void 0)Mt.wrapT=_t.wrapT;if(_t.wrapR!==void 0)Mt.wrapR=_t.wrapR;if(_t.magFilter!==void 0)Mt.magFilter=_t.magFilter;if(_t.minFilter!==void 0)Mt.minFilter=_t.minFilter;if(_t.format!==void 0)Mt.format=_t.format;if(_t.type!==void 0)Mt.type=_t.type;if(_t.anisotropy!==void 0)Mt.anisotropy=_t.anisotropy;if(_t.colorSpace!==void 0)Mt.colorSpace=_t.colorSpace;if(_t.flipY!==void 0)Mt.flipY=_t.flipY;if(_t.generateMipmaps!==void 0)Mt.generateMipmaps=_t.generateMipmaps;if(_t.internalFormat!==void 0)Mt.internalFormat=_t.internalFormat;for(let Tt=0;Tt<this.textures.length;Tt++)this.textures[Tt].setValues(Mt)}get texture(){return this.textures[0]}set texture(_t){this.textures[0]=_t}set depthTexture(_t){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(_t!==null)_t.renderTarget=this;this._depthTexture=_t}get depthTexture(){return this._depthTexture}setSize(_t,Mt,Tt=1){if(this.width!==_t||this.height!==Mt||this.depth!==Tt){this.width=_t,this.height=Mt,this.depth=Tt;for(let Rt=0,It=this.textures.length;Rt<It;Rt++)this.textures[Rt].image.width=_t,this.textures[Rt].image.height=Mt,this.textures[Rt].image.depth=Tt,this.textures[Rt].isArrayTexture=this.textures[Rt].image.depth>1;this.dispose()}this.viewport.set(0,0,_t,Mt),this.scissor.set(0,0,_t,Mt)}clone(){return new this.constructor().copy(this)}copy(_t){this.width=_t.width,this.height=_t.height,this.depth=_t.depth,this.scissor.copy(_t.scissor),this.scissorTest=_t.scissorTest,this.viewport.copy(_t.viewport),this.textures.length=0;for(let Mt=0,Tt=_t.textures.length;Mt<Tt;Mt++){this.textures[Mt]=_t.textures[Mt].clone(),this.textures[Mt].isRenderTargetTexture=!0,this.textures[Mt].renderTarget=this;let Rt=Object.assign({},_t.textures[Mt].image);this.textures[Mt].source=new Ur(Rt)}if(this.depthBuffer=_t.depthBuffer,this.stencilBuffer=_t.stencilBuffer,this.resolveDepthBuffer=_t.resolveDepthBuffer,this.resolveStencilBuffer=_t.resolveStencilBuffer,_t.depthTexture!==null)this.depthTexture=_t.depthTexture.clone();return this.samples=_t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class K extends $o{constructor(_t=1,Mt=1,Tt={}){super(_t,Mt,Tt);this.isWebGLRenderTarget=!0}}class wa extends S{constructor(_t=null,Mt=1,Tt=1,Rt=1){super(null);this.isDataArrayTexture=!0,this.image={data:_t,width:Mt,height:Tt,depth:Rt},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(_t){this.layerUpdates.add(_t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ze extends S{constructor(_t=null,Mt=1,Tt=1,Rt=1){super(null);this.isData3DTexture=!0,this.image={data:_t,width:Mt,height:Tt,depth:Rt},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class z{constructor(_t=new e(1/0,1/0,1/0),Mt=new e(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=_t,this.max=Mt}set(_t,Mt){return this.min.copy(_t),this.max.copy(Mt),this}setFromArray(_t){this.makeEmpty();for(let Mt=0,Tt=_t.length;Mt<Tt;Mt+=3)this.expandByPoint($i.fromArray(_t,Mt));return this}setFromBufferAttribute(_t){this.makeEmpty();for(let Mt=0,Tt=_t.count;Mt<Tt;Mt++)this.expandByPoint($i.fromBufferAttribute(_t,Mt));return this}setFromPoints(_t){this.makeEmpty();for(let Mt=0,Tt=_t.length;Mt<Tt;Mt++)this.expandByPoint(_t[Mt]);return this}setFromCenterAndSize(_t,Mt){let Tt=$i.copy(Mt).multiplyScalar(0.5);return this.min.copy(_t).sub(Tt),this.max.copy(_t).add(Tt),this}setFromObject(_t,Mt=!1){return this.makeEmpty(),this.expandByObject(_t,Mt)}clone(){return new this.constructor().copy(this)}copy(_t){return this.min.copy(_t.min),this.max.copy(_t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(_t){return this.isEmpty()?_t.set(0,0,0):_t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(_t){return this.isEmpty()?_t.set(0,0,0):_t.subVectors(this.max,this.min)}expandByPoint(_t){return this.min.min(_t),this.max.max(_t),this}expandByVector(_t){return this.min.sub(_t),this.max.add(_t),this}expandByScalar(_t){return this.min.addScalar(-_t),this.max.addScalar(_t),this}expandByObject(_t,Mt=!1){_t.updateWorldMatrix(!1,!1);let Tt=_t.geometry;if(Tt!==void 0){let It=Tt.getAttribute("position");if(Mt===!0&&It!==void 0&&_t.isInstancedMesh!==!0)for(let Pt=0,Lt=It.count;Pt<Lt;Pt++){if(_t.isMesh===!0)_t.getVertexPosition(Pt,$i);else $i.fromBufferAttribute(It,Pt);$i.applyMatrix4(_t.matrixWorld),this.expandByPoint($i)}else{if(_t.boundingBox!==void 0){if(_t.boundingBox===null)_t.computeBoundingBox();Vr.copy(_t.boundingBox)}else{if(Tt.boundingBox===null)Tt.computeBoundingBox();Vr.copy(Tt.boundingBox)}Vr.applyMatrix4(_t.matrixWorld),this.union(Vr)}}let Rt=_t.children;for(let It=0,Pt=Rt.length;It<Pt;It++)this.expandByObject(Rt[It],Mt);return this}containsPoint(_t){return _t.x>=this.min.x&&_t.x<=this.max.x&&_t.y>=this.min.y&&_t.y<=this.max.y&&_t.z>=this.min.z&&_t.z<=this.max.z}containsBox(_t){return this.min.x<=_t.min.x&&_t.max.x<=this.max.x&&this.min.y<=_t.min.y&&_t.max.y<=this.max.y&&this.min.z<=_t.min.z&&_t.max.z<=this.max.z}getParameter(_t,Mt){return Mt.set((_t.x-this.min.x)/(this.max.x-this.min.x),(_t.y-this.min.y)/(this.max.y-this.min.y),(_t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(_t){return _t.max.x>=this.min.x&&_t.min.x<=this.max.x&&_t.max.y>=this.min.y&&_t.min.y<=this.max.y&&_t.max.z>=this.min.z&&_t.min.z<=this.max.z}intersectsSphere(_t){return this.clampPoint(_t.center,$i),$i.distanceToSquared(_t.center)<=_t.radius*_t.radius}intersectsPlane(_t){let Mt,Tt;if(_t.normal.x>0)Mt=_t.normal.x*this.min.x,Tt=_t.normal.x*this.max.x;else Mt=_t.normal.x*this.max.x,Tt=_t.normal.x*this.min.x;if(_t.normal.y>0)Mt+=_t.normal.y*this.min.y,Tt+=_t.normal.y*this.max.y;else Mt+=_t.normal.y*this.max.y,Tt+=_t.normal.y*this.min.y;if(_t.normal.z>0)Mt+=_t.normal.z*this.min.z,Tt+=_t.normal.z*this.max.z;else Mt+=_t.normal.z*this.max.z,Tt+=_t.normal.z*this.min.z;return Mt<=-_t.constant&&Tt>=-_t.constant}intersectsTriangle(_t){if(this.isEmpty())return!1;this.getCenter(gr),Wr.subVectors(this.max,gr),Gs.subVectors(_t.a,gr),Vs.subVectors(_t.b,gr),Ws.subVectors(_t.c,gr),ms.subVectors(Vs,Gs),gs.subVectors(Ws,Vs),ws.subVectors(Gs,Ws);let Mt=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-ws.z,ws.y,ms.z,0,-ms.x,gs.z,0,-gs.x,ws.z,0,-ws.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-ws.y,ws.x,0];if(!qa(Mt,Gs,Vs,Ws,Wr))return!1;if(Mt=[1,0,0,0,1,0,0,0,1],!qa(Mt,Gs,Vs,Ws,Wr))return!1;return Xr.crossVectors(ms,gs),Mt=[Xr.x,Xr.y,Xr.z],qa(Mt,Gs,Vs,Ws,Wr)}clampPoint(_t,Mt){return Mt.copy(_t).clamp(this.min,this.max)}distanceToPoint(_t){return this.clampPoint(_t,$i).distanceTo(_t)}getBoundingSphere(_t){if(this.isEmpty())_t.makeEmpty();else this.getCenter(_t.center),_t.radius=this.getSize($i).length()*0.5;return _t}intersect(_t){if(this.min.max(_t.min),this.max.min(_t.max),this.isEmpty())this.makeEmpty();return this}union(_t){return this.min.min(_t.min),this.max.max(_t.max),this}applyMatrix4(_t){if(this.isEmpty())return this;return os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(_t),os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(_t),os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(_t),os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(_t),os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(_t),os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(_t),os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(_t),os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(_t),this.setFromPoints(os),this}translate(_t){return this.min.add(_t),this.max.add(_t),this}equals(_t){return _t.min.equals(this.min)&&_t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(_t){return this.min.fromArray(_t.min),this.max.fromArray(_t.max),this}}var os=[new e,new e,new e,new e,new e,new e,new e,new e],$i=new e,Vr=new z,Gs=new e,Vs=new e,Ws=new e,ms=new e,gs=new e,ws=new e,gr=new e,Wr=new e,Xr=new e,Rs=new e;function qa(_t,Mt,Tt,Rt,It){for(let Pt=0,Lt=_t.length-3;Pt<=Lt;Pt+=3){Rs.fromArray(_t,Pt);let Dt=It.x*Math.abs(Rs.x)+It.y*Math.abs(Rs.y)+It.z*Math.abs(Rs.z),Ut=Mt.dot(Rs),Nt=Tt.dot(Rs),Ft=Rt.dot(Rs);if(Math.max(-Math.max(Ut,Nt,Ft),Math.min(Ut,Nt,Ft))>Dt)return!1}return!0}var vu=new z,_r=new e,Ya=new e;class O{constructor(_t=new e,Mt=-1){this.isSphere=!0,this.center=_t,this.radius=Mt}set(_t,Mt){return this.center.copy(_t),this.radius=Mt,this}setFromPoints(_t,Mt){let Tt=this.center;if(Mt!==void 0)Tt.copy(Mt);else vu.setFromPoints(_t).getCenter(Tt);let Rt=0;for(let It=0,Pt=_t.length;It<Pt;It++)Rt=Math.max(Rt,Tt.distanceToSquared(_t[It]));return this.radius=Math.sqrt(Rt),this}copy(_t){return this.center.copy(_t.center),this.radius=_t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(_t){return _t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(_t){return _t.distanceTo(this.center)-this.radius}intersectsSphere(_t){let Mt=this.radius+_t.radius;return _t.center.distanceToSquared(this.center)<=Mt*Mt}intersectsBox(_t){return _t.intersectsSphere(this)}intersectsPlane(_t){return Math.abs(_t.distanceToPoint(this.center))<=this.radius}clampPoint(_t,Mt){let Tt=this.center.distanceToSquared(_t);if(Mt.copy(_t),Tt>this.radius*this.radius)Mt.sub(this.center).normalize(),Mt.multiplyScalar(this.radius).add(this.center);return Mt}getBoundingBox(_t){if(this.isEmpty())return _t.makeEmpty(),_t;return _t.set(this.center,this.center),_t.expandByScalar(this.radius),_t}applyMatrix4(_t){return this.center.applyMatrix4(_t),this.radius=this.radius*_t.getMaxScaleOnAxis(),this}translate(_t){return this.center.add(_t),this}expandByPoint(_t){if(this.isEmpty())return this.center.copy(_t),this.radius=0,this;_r.subVectors(_t,this.center);let Mt=_r.lengthSq();if(Mt>this.radius*this.radius){let Tt=Math.sqrt(Mt),Rt=(Tt-this.radius)*0.5;this.center.addScaledVector(_r,Rt/Tt),this.radius+=Rt}return this}union(_t){if(_t.isEmpty())return this;if(this.isEmpty())return this.copy(_t),this;if(this.center.equals(_t.center)===!0)this.radius=Math.max(this.radius,_t.radius);else Ya.subVectors(_t.center,this.center).setLength(_t.radius),this.expandByPoint(_r.copy(_t.center).add(Ya)),this.expandByPoint(_r.copy(_t.center).sub(Ya));return this}equals(_t){return _t.center.equals(this.center)&&_t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(_t){return this.radius=_t.radius,this.center.fromArray(_t.center),this}}var ls=new e,Za=new e,qr=new e,_s=new e,Ja=new e,Yr=new e,$a=new e;class Ds{constructor(_t=new e,Mt=new e(0,0,-1)){this.origin=_t,this.direction=Mt}set(_t,Mt){return this.origin.copy(_t),this.direction.copy(Mt),this}copy(_t){return this.origin.copy(_t.origin),this.direction.copy(_t.direction),this}at(_t,Mt){return Mt.copy(this.origin).addScaledVector(this.direction,_t)}lookAt(_t){return this.direction.copy(_t).sub(this.origin).normalize(),this}recast(_t){return this.origin.copy(this.at(_t,ls)),this}closestPointToPoint(_t,Mt){Mt.subVectors(_t,this.origin);let Tt=Mt.dot(this.direction);if(Tt<0)return Mt.copy(this.origin);return Mt.copy(this.origin).addScaledVector(this.direction,Tt)}distanceToPoint(_t){return Math.sqrt(this.distanceSqToPoint(_t))}distanceSqToPoint(_t){let Mt=ls.subVectors(_t,this.origin).dot(this.direction);if(Mt<0)return this.origin.distanceToSquared(_t);return ls.copy(this.origin).addScaledVector(this.direction,Mt),ls.distanceToSquared(_t)}distanceSqToSegment(_t,Mt,Tt,Rt){Za.copy(_t).add(Mt).multiplyScalar(0.5),qr.copy(Mt).sub(_t).normalize(),_s.copy(this.origin).sub(Za);let It=_t.distanceTo(Mt)*0.5,Pt=-this.direction.dot(qr),Lt=_s.dot(this.direction),Dt=-_s.dot(qr),Ut=_s.lengthSq(),Nt=Math.abs(1-Pt*Pt),Ft,Ot,zt,Ht;if(Nt>0)if(Ft=Pt*Dt-Lt,Ot=Pt*Lt-Dt,Ht=It*Nt,Ft>=0)if(Ot>=-Ht)if(Ot<=Ht){let Vt=1/Nt;Ft*=Vt,Ot*=Vt,zt=Ft*(Ft+Pt*Ot+2*Lt)+Ot*(Pt*Ft+Ot+2*Dt)+Ut}else Ot=It,Ft=Math.max(0,-(Pt*Ot+Lt)),zt=-Ft*Ft+Ot*(Ot+2*Dt)+Ut;else Ot=-It,Ft=Math.max(0,-(Pt*Ot+Lt)),zt=-Ft*Ft+Ot*(Ot+2*Dt)+Ut;else if(Ot<=-Ht)Ft=Math.max(0,-(-Pt*It+Lt)),Ot=Ft>0?-It:Math.min(Math.max(-It,-Dt),It),zt=-Ft*Ft+Ot*(Ot+2*Dt)+Ut;else if(Ot<=Ht)Ft=0,Ot=Math.min(Math.max(-It,-Dt),It),zt=Ot*(Ot+2*Dt)+Ut;else Ft=Math.max(0,-(Pt*It+Lt)),Ot=Ft>0?It:Math.min(Math.max(-It,-Dt),It),zt=-Ft*Ft+Ot*(Ot+2*Dt)+Ut;else Ot=Pt>0?-It:It,Ft=Math.max(0,-(Pt*Ot+Lt)),zt=-Ft*Ft+Ot*(Ot+2*Dt)+Ut;if(Tt)Tt.copy(this.origin).addScaledVector(this.direction,Ft);if(Rt)Rt.copy(Za).addScaledVector(qr,Ot);return zt}intersectSphere(_t,Mt){ls.subVectors(_t.center,this.origin);let Tt=ls.dot(this.direction),Rt=ls.dot(ls)-Tt*Tt,It=_t.radius*_t.radius;if(Rt>It)return null;let Pt=Math.sqrt(It-Rt),Lt=Tt-Pt,Dt=Tt+Pt;if(Dt<0)return null;if(Lt<0)return this.at(Dt,Mt);return this.at(Lt,Mt)}intersectsSphere(_t){if(_t.radius<0)return!1;return this.distanceSqToPoint(_t.center)<=_t.radius*_t.radius}distanceToPlane(_t){let Mt=_t.normal.dot(this.direction);if(Mt===0){if(_t.distanceToPoint(this.origin)===0)return 0;return null}let Tt=-(this.origin.dot(_t.normal)+_t.constant)/Mt;return Tt>=0?Tt:null}intersectPlane(_t,Mt){let Tt=this.distanceToPlane(_t);if(Tt===null)return null;return this.at(Tt,Mt)}intersectsPlane(_t){let Mt=_t.distanceToPoint(this.origin);if(Mt===0)return!0;if(_t.normal.dot(this.direction)*Mt<0)return!0;return!1}intersectBox(_t,Mt){let Tt,Rt,It,Pt,Lt,Dt,Ut=1/this.direction.x,Nt=1/this.direction.y,Ft=1/this.direction.z,Ot=this.origin;if(Ut>=0)Tt=(_t.min.x-Ot.x)*Ut,Rt=(_t.max.x-Ot.x)*Ut;else Tt=(_t.max.x-Ot.x)*Ut,Rt=(_t.min.x-Ot.x)*Ut;if(Nt>=0)It=(_t.min.y-Ot.y)*Nt,Pt=(_t.max.y-Ot.y)*Nt;else It=(_t.max.y-Ot.y)*Nt,Pt=(_t.min.y-Ot.y)*Nt;if(Tt>Pt||It>Rt)return null;if(It>Tt||isNaN(Tt))Tt=It;if(Pt<Rt||isNaN(Rt))Rt=Pt;if(Ft>=0)Lt=(_t.min.z-Ot.z)*Ft,Dt=(_t.max.z-Ot.z)*Ft;else Lt=(_t.max.z-Ot.z)*Ft,Dt=(_t.min.z-Ot.z)*Ft;if(Tt>Dt||Lt>Rt)return null;if(Lt>Tt||Tt!==Tt)Tt=Lt;if(Dt<Rt||Rt!==Rt)Rt=Dt;if(Rt<0)return null;return this.at(Tt>=0?Tt:Rt,Mt)}intersectsBox(_t){return this.intersectBox(_t,ls)!==null}intersectTriangle(_t,Mt,Tt,Rt,It){Ja.subVectors(Mt,_t),Yr.subVectors(Tt,_t),$a.crossVectors(Ja,Yr);let Pt=this.direction.dot($a),Lt;if(Pt>0){if(Rt)return null;Lt=1}else if(Pt<0)Lt=-1,Pt=-Pt;else return null;_s.subVectors(this.origin,_t);let Dt=Lt*this.direction.dot(Yr.crossVectors(_s,Yr));if(Dt<0)return null;let Ut=Lt*this.direction.dot(Ja.cross(_s));if(Ut<0)return null;if(Dt+Ut>Pt)return null;let Nt=-Lt*_s.dot($a);if(Nt<0)return null;return this.at(Nt/Pt,It)}applyMatrix4(_t){return this.origin.applyMatrix4(_t),this.direction.transformDirection(_t),this}equals(_t){return _t.origin.equals(this.origin)&&_t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class r{constructor(_t,Mt,Tt,Rt,It,Pt,Lt,Dt,Ut,Nt,Ft,Ot,zt,Ht,Vt,qt){if(r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],_t!==void 0)this.set(_t,Mt,Tt,Rt,It,Pt,Lt,Dt,Ut,Nt,Ft,Ot,zt,Ht,Vt,qt)}set(_t,Mt,Tt,Rt,It,Pt,Lt,Dt,Ut,Nt,Ft,Ot,zt,Ht,Vt,qt){let kt=this.elements;return kt[0]=_t,kt[4]=Mt,kt[8]=Tt,kt[12]=Rt,kt[1]=It,kt[5]=Pt,kt[9]=Lt,kt[13]=Dt,kt[2]=Ut,kt[6]=Nt,kt[10]=Ft,kt[14]=Ot,kt[3]=zt,kt[7]=Ht,kt[11]=Vt,kt[15]=qt,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(_t){let Mt=this.elements,Tt=_t.elements;return Mt[0]=Tt[0],Mt[1]=Tt[1],Mt[2]=Tt[2],Mt[3]=Tt[3],Mt[4]=Tt[4],Mt[5]=Tt[5],Mt[6]=Tt[6],Mt[7]=Tt[7],Mt[8]=Tt[8],Mt[9]=Tt[9],Mt[10]=Tt[10],Mt[11]=Tt[11],Mt[12]=Tt[12],Mt[13]=Tt[13],Mt[14]=Tt[14],Mt[15]=Tt[15],this}copyPosition(_t){let Mt=this.elements,Tt=_t.elements;return Mt[12]=Tt[12],Mt[13]=Tt[13],Mt[14]=Tt[14],this}setFromMatrix3(_t){let Mt=_t.elements;return this.set(Mt[0],Mt[3],Mt[6],0,Mt[1],Mt[4],Mt[7],0,Mt[2],Mt[5],Mt[8],0,0,0,0,1),this}extractBasis(_t,Mt,Tt){return _t.setFromMatrixColumn(this,0),Mt.setFromMatrixColumn(this,1),Tt.setFromMatrixColumn(this,2),this}makeBasis(_t,Mt,Tt){return this.set(_t.x,Mt.x,Tt.x,0,_t.y,Mt.y,Tt.y,0,_t.z,Mt.z,Tt.z,0,0,0,0,1),this}extractRotation(_t){let Mt=this.elements,Tt=_t.elements,Rt=1/Xs.setFromMatrixColumn(_t,0).length(),It=1/Xs.setFromMatrixColumn(_t,1).length(),Pt=1/Xs.setFromMatrixColumn(_t,2).length();return Mt[0]=Tt[0]*Rt,Mt[1]=Tt[1]*Rt,Mt[2]=Tt[2]*Rt,Mt[3]=0,Mt[4]=Tt[4]*It,Mt[5]=Tt[5]*It,Mt[6]=Tt[6]*It,Mt[7]=0,Mt[8]=Tt[8]*Pt,Mt[9]=Tt[9]*Pt,Mt[10]=Tt[10]*Pt,Mt[11]=0,Mt[12]=0,Mt[13]=0,Mt[14]=0,Mt[15]=1,this}makeRotationFromEuler(_t){let Mt=this.elements,{x:Tt,y:Rt,z:It}=_t,Pt=Math.cos(Tt),Lt=Math.sin(Tt),Dt=Math.cos(Rt),Ut=Math.sin(Rt),Nt=Math.cos(It),Ft=Math.sin(It);if(_t.order==="XYZ"){let Ot=Pt*Nt,zt=Pt*Ft,Ht=Lt*Nt,Vt=Lt*Ft;Mt[0]=Dt*Nt,Mt[4]=-Dt*Ft,Mt[8]=Ut,Mt[1]=zt+Ht*Ut,Mt[5]=Ot-Vt*Ut,Mt[9]=-Lt*Dt,Mt[2]=Vt-Ot*Ut,Mt[6]=Ht+zt*Ut,Mt[10]=Pt*Dt}else if(_t.order==="YXZ"){let Ot=Dt*Nt,zt=Dt*Ft,Ht=Ut*Nt,Vt=Ut*Ft;Mt[0]=Ot+Vt*Lt,Mt[4]=Ht*Lt-zt,Mt[8]=Pt*Ut,Mt[1]=Pt*Ft,Mt[5]=Pt*Nt,Mt[9]=-Lt,Mt[2]=zt*Lt-Ht,Mt[6]=Vt+Ot*Lt,Mt[10]=Pt*Dt}else if(_t.order==="ZXY"){let Ot=Dt*Nt,zt=Dt*Ft,Ht=Ut*Nt,Vt=Ut*Ft;Mt[0]=Ot-Vt*Lt,Mt[4]=-Pt*Ft,Mt[8]=Ht+zt*Lt,Mt[1]=zt+Ht*Lt,Mt[5]=Pt*Nt,Mt[9]=Vt-Ot*Lt,Mt[2]=-Pt*Ut,Mt[6]=Lt,Mt[10]=Pt*Dt}else if(_t.order==="ZYX"){let Ot=Pt*Nt,zt=Pt*Ft,Ht=Lt*Nt,Vt=Lt*Ft;Mt[0]=Dt*Nt,Mt[4]=Ht*Ut-zt,Mt[8]=Ot*Ut+Vt,Mt[1]=Dt*Ft,Mt[5]=Vt*Ut+Ot,Mt[9]=zt*Ut-Ht,Mt[2]=-Ut,Mt[6]=Lt*Dt,Mt[10]=Pt*Dt}else if(_t.order==="YZX"){let Ot=Pt*Dt,zt=Pt*Ut,Ht=Lt*Dt,Vt=Lt*Ut;Mt[0]=Dt*Nt,Mt[4]=Vt-Ot*Ft,Mt[8]=Ht*Ft+zt,Mt[1]=Ft,Mt[5]=Pt*Nt,Mt[9]=-Lt*Nt,Mt[2]=-Ut*Nt,Mt[6]=zt*Ft+Ht,Mt[10]=Ot-Vt*Ft}else if(_t.order==="XZY"){let Ot=Pt*Dt,zt=Pt*Ut,Ht=Lt*Dt,Vt=Lt*Ut;Mt[0]=Dt*Nt,Mt[4]=-Ft,Mt[8]=Ut*Nt,Mt[1]=Ot*Ft+Vt,Mt[5]=Pt*Nt,Mt[9]=zt*Ft-Ht,Mt[2]=Ht*Ft-zt,Mt[6]=Lt*Nt,Mt[10]=Vt*Ft+Ot}return Mt[3]=0,Mt[7]=0,Mt[11]=0,Mt[12]=0,Mt[13]=0,Mt[14]=0,Mt[15]=1,this}makeRotationFromQuaternion(_t){return this.compose(yu,_t,Mu)}lookAt(_t,Mt,Tt){let Rt=this.elements;if(Vi.subVectors(_t,Mt),Vi.lengthSq()===0)Vi.z=1;if(Vi.normalize(),xs.crossVectors(Tt,Vi),xs.lengthSq()===0){if(Math.abs(Tt.z)===1)Vi.x+=0.0001;else Vi.z+=0.0001;Vi.normalize(),xs.crossVectors(Tt,Vi)}return xs.normalize(),Zr.crossVectors(Vi,xs),Rt[0]=xs.x,Rt[4]=Zr.x,Rt[8]=Vi.x,Rt[1]=xs.y,Rt[5]=Zr.y,Rt[9]=Vi.y,Rt[2]=xs.z,Rt[6]=Zr.z,Rt[10]=Vi.z,this}multiply(_t){return this.multiplyMatrices(this,_t)}premultiply(_t){return this.multiplyMatrices(_t,this)}multiplyMatrices(_t,Mt){let Tt=_t.elements,Rt=Mt.elements,It=this.elements,Pt=Tt[0],Lt=Tt[4],Dt=Tt[8],Ut=Tt[12],Nt=Tt[1],Ft=Tt[5],Ot=Tt[9],zt=Tt[13],Ht=Tt[2],Vt=Tt[6],qt=Tt[10],kt=Tt[14],Bt=Tt[3],Jt=Tt[7],Wt=Tt[11],$t=Tt[15],sn=Rt[0],Qt=Rt[4],tn=Rt[8],an=Rt[12],Yt=Rt[1],Zt=Rt[5],jt=Rt[9],un=Rt[13],fn=Rt[2],dn=Rt[6],yn=Rt[10],gn=Rt[14],bn=Rt[3],pn=Rt[7],Pn=Rt[11],Fn=Rt[15];return It[0]=Pt*sn+Lt*Yt+Dt*fn+Ut*bn,It[4]=Pt*Qt+Lt*Zt+Dt*dn+Ut*pn,It[8]=Pt*tn+Lt*jt+Dt*yn+Ut*Pn,It[12]=Pt*an+Lt*un+Dt*gn+Ut*Fn,It[1]=Nt*sn+Ft*Yt+Ot*fn+zt*bn,It[5]=Nt*Qt+Ft*Zt+Ot*dn+zt*pn,It[9]=Nt*tn+Ft*jt+Ot*yn+zt*Pn,It[13]=Nt*an+Ft*un+Ot*gn+zt*Fn,It[2]=Ht*sn+Vt*Yt+qt*fn+kt*bn,It[6]=Ht*Qt+Vt*Zt+qt*dn+kt*pn,It[10]=Ht*tn+Vt*jt+qt*yn+kt*Pn,It[14]=Ht*an+Vt*un+qt*gn+kt*Fn,It[3]=Bt*sn+Jt*Yt+Wt*fn+$t*bn,It[7]=Bt*Qt+Jt*Zt+Wt*dn+$t*pn,It[11]=Bt*tn+Jt*jt+Wt*yn+$t*Pn,It[15]=Bt*an+Jt*un+Wt*gn+$t*Fn,this}multiplyScalar(_t){let Mt=this.elements;return Mt[0]*=_t,Mt[4]*=_t,Mt[8]*=_t,Mt[12]*=_t,Mt[1]*=_t,Mt[5]*=_t,Mt[9]*=_t,Mt[13]*=_t,Mt[2]*=_t,Mt[6]*=_t,Mt[10]*=_t,Mt[14]*=_t,Mt[3]*=_t,Mt[7]*=_t,Mt[11]*=_t,Mt[15]*=_t,this}determinant(){let _t=this.elements,Mt=_t[0],Tt=_t[4],Rt=_t[8],It=_t[12],Pt=_t[1],Lt=_t[5],Dt=_t[9],Ut=_t[13],Nt=_t[2],Ft=_t[6],Ot=_t[10],zt=_t[14],Ht=_t[3],Vt=_t[7],qt=_t[11],kt=_t[15];return Ht*(+It*Dt*Ft-Rt*Ut*Ft-It*Lt*Ot+Tt*Ut*Ot+Rt*Lt*zt-Tt*Dt*zt)+Vt*(+Mt*Dt*zt-Mt*Ut*Ot+It*Pt*Ot-Rt*Pt*zt+Rt*Ut*Nt-It*Dt*Nt)+qt*(+Mt*Ut*Ft-Mt*Lt*zt-It*Pt*Ft+Tt*Pt*zt+It*Lt*Nt-Tt*Ut*Nt)+kt*(-Rt*Lt*Nt-Mt*Dt*Ft+Mt*Lt*Ot+Rt*Pt*Ft-Tt*Pt*Ot+Tt*Dt*Nt)}transpose(){let _t=this.elements,Mt;return Mt=_t[1],_t[1]=_t[4],_t[4]=Mt,Mt=_t[2],_t[2]=_t[8],_t[8]=Mt,Mt=_t[6],_t[6]=_t[9],_t[9]=Mt,Mt=_t[3],_t[3]=_t[12],_t[12]=Mt,Mt=_t[7],_t[7]=_t[13],_t[13]=Mt,Mt=_t[11],_t[11]=_t[14],_t[14]=Mt,this}setPosition(_t,Mt,Tt){let Rt=this.elements;if(_t.isVector3)Rt[12]=_t.x,Rt[13]=_t.y,Rt[14]=_t.z;else Rt[12]=_t,Rt[13]=Mt,Rt[14]=Tt;return this}invert(){let _t=this.elements,Mt=_t[0],Tt=_t[1],Rt=_t[2],It=_t[3],Pt=_t[4],Lt=_t[5],Dt=_t[6],Ut=_t[7],Nt=_t[8],Ft=_t[9],Ot=_t[10],zt=_t[11],Ht=_t[12],Vt=_t[13],qt=_t[14],kt=_t[15],Bt=Ft*qt*Ut-Vt*Ot*Ut+Vt*Dt*zt-Lt*qt*zt-Ft*Dt*kt+Lt*Ot*kt,Jt=Ht*Ot*Ut-Nt*qt*Ut-Ht*Dt*zt+Pt*qt*zt+Nt*Dt*kt-Pt*Ot*kt,Wt=Nt*Vt*Ut-Ht*Ft*Ut+Ht*Lt*zt-Pt*Vt*zt-Nt*Lt*kt+Pt*Ft*kt,$t=Ht*Ft*Dt-Nt*Vt*Dt-Ht*Lt*Ot+Pt*Vt*Ot+Nt*Lt*qt-Pt*Ft*qt,sn=Mt*Bt+Tt*Jt+Rt*Wt+It*$t;if(sn===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Qt=1/sn;return _t[0]=Bt*Qt,_t[1]=(Vt*Ot*It-Ft*qt*It-Vt*Rt*zt+Tt*qt*zt+Ft*Rt*kt-Tt*Ot*kt)*Qt,_t[2]=(Lt*qt*It-Vt*Dt*It+Vt*Rt*Ut-Tt*qt*Ut-Lt*Rt*kt+Tt*Dt*kt)*Qt,_t[3]=(Ft*Dt*It-Lt*Ot*It-Ft*Rt*Ut+Tt*Ot*Ut+Lt*Rt*zt-Tt*Dt*zt)*Qt,_t[4]=Jt*Qt,_t[5]=(Nt*qt*It-Ht*Ot*It+Ht*Rt*zt-Mt*qt*zt-Nt*Rt*kt+Mt*Ot*kt)*Qt,_t[6]=(Ht*Dt*It-Pt*qt*It-Ht*Rt*Ut+Mt*qt*Ut+Pt*Rt*kt-Mt*Dt*kt)*Qt,_t[7]=(Pt*Ot*It-Nt*Dt*It+Nt*Rt*Ut-Mt*Ot*Ut-Pt*Rt*zt+Mt*Dt*zt)*Qt,_t[8]=Wt*Qt,_t[9]=(Ht*Ft*It-Nt*Vt*It-Ht*Tt*zt+Mt*Vt*zt+Nt*Tt*kt-Mt*Ft*kt)*Qt,_t[10]=(Pt*Vt*It-Ht*Lt*It+Ht*Tt*Ut-Mt*Vt*Ut-Pt*Tt*kt+Mt*Lt*kt)*Qt,_t[11]=(Nt*Lt*It-Pt*Ft*It-Nt*Tt*Ut+Mt*Ft*Ut+Pt*Tt*zt-Mt*Lt*zt)*Qt,_t[12]=$t*Qt,_t[13]=(Nt*Vt*Rt-Ht*Ft*Rt+Ht*Tt*Ot-Mt*Vt*Ot-Nt*Tt*qt+Mt*Ft*qt)*Qt,_t[14]=(Ht*Lt*Rt-Pt*Vt*Rt-Ht*Tt*Dt+Mt*Vt*Dt+Pt*Tt*qt-Mt*Lt*qt)*Qt,_t[15]=(Pt*Ft*Rt-Nt*Lt*Rt+Nt*Tt*Dt-Mt*Ft*Dt-Pt*Tt*Ot+Mt*Lt*Ot)*Qt,this}scale(_t){let Mt=this.elements,{x:Tt,y:Rt,z:It}=_t;return Mt[0]*=Tt,Mt[4]*=Rt,Mt[8]*=It,Mt[1]*=Tt,Mt[5]*=Rt,Mt[9]*=It,Mt[2]*=Tt,Mt[6]*=Rt,Mt[10]*=It,Mt[3]*=Tt,Mt[7]*=Rt,Mt[11]*=It,this}getMaxScaleOnAxis(){let _t=this.elements,Mt=_t[0]*_t[0]+_t[1]*_t[1]+_t[2]*_t[2],Tt=_t[4]*_t[4]+_t[5]*_t[5]+_t[6]*_t[6],Rt=_t[8]*_t[8]+_t[9]*_t[9]+_t[10]*_t[10];return Math.sqrt(Math.max(Mt,Tt,Rt))}makeTranslation(_t,Mt,Tt){if(_t.isVector3)this.set(1,0,0,_t.x,0,1,0,_t.y,0,0,1,_t.z,0,0,0,1);else this.set(1,0,0,_t,0,1,0,Mt,0,0,1,Tt,0,0,0,1);return this}makeRotationX(_t){let Mt=Math.cos(_t),Tt=Math.sin(_t);return this.set(1,0,0,0,0,Mt,-Tt,0,0,Tt,Mt,0,0,0,0,1),this}makeRotationY(_t){let Mt=Math.cos(_t),Tt=Math.sin(_t);return this.set(Mt,0,Tt,0,0,1,0,0,-Tt,0,Mt,0,0,0,0,1),this}makeRotationZ(_t){let Mt=Math.cos(_t),Tt=Math.sin(_t);return this.set(Mt,-Tt,0,0,Tt,Mt,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(_t,Mt){let Tt=Math.cos(Mt),Rt=Math.sin(Mt),It=1-Tt,{x:Pt,y:Lt,z:Dt}=_t,Ut=It*Pt,Nt=It*Lt;return this.set(Ut*Pt+Tt,Ut*Lt-Rt*Dt,Ut*Dt+Rt*Lt,0,Ut*Lt+Rt*Dt,Nt*Lt+Tt,Nt*Dt-Rt*Pt,0,Ut*Dt-Rt*Lt,Nt*Dt+Rt*Pt,It*Dt*Dt+Tt,0,0,0,0,1),this}makeScale(_t,Mt,Tt){return this.set(_t,0,0,0,0,Mt,0,0,0,0,Tt,0,0,0,0,1),this}makeShear(_t,Mt,Tt,Rt,It,Pt){return this.set(1,Tt,It,0,_t,1,Pt,0,Mt,Rt,1,0,0,0,0,1),this}compose(_t,Mt,Tt){let Rt=this.elements,{_x:It,_y:Pt,_z:Lt,_w:Dt}=Mt,Ut=It+It,Nt=Pt+Pt,Ft=Lt+Lt,Ot=It*Ut,zt=It*Nt,Ht=It*Ft,Vt=Pt*Nt,qt=Pt*Ft,kt=Lt*Ft,Bt=Dt*Ut,Jt=Dt*Nt,Wt=Dt*Ft,{x:$t,y:sn,z:Qt}=Tt;return Rt[0]=(1-(Vt+kt))*$t,Rt[1]=(zt+Wt)*$t,Rt[2]=(Ht-Jt)*$t,Rt[3]=0,Rt[4]=(zt-Wt)*sn,Rt[5]=(1-(Ot+kt))*sn,Rt[6]=(qt+Bt)*sn,Rt[7]=0,Rt[8]=(Ht+Jt)*Qt,Rt[9]=(qt-Bt)*Qt,Rt[10]=(1-(Ot+Vt))*Qt,Rt[11]=0,Rt[12]=_t.x,Rt[13]=_t.y,Rt[14]=_t.z,Rt[15]=1,this}decompose(_t,Mt,Tt){let Rt=this.elements,It=Xs.set(Rt[0],Rt[1],Rt[2]).length(),Pt=Xs.set(Rt[4],Rt[5],Rt[6]).length(),Lt=Xs.set(Rt[8],Rt[9],Rt[10]).length();if(this.determinant()<0)It=-It;_t.x=Rt[12],_t.y=Rt[13],_t.z=Rt[14],Ki.copy(this);let Ut=1/It,Nt=1/Pt,Ft=1/Lt;return Ki.elements[0]*=Ut,Ki.elements[1]*=Ut,Ki.elements[2]*=Ut,Ki.elements[4]*=Nt,Ki.elements[5]*=Nt,Ki.elements[6]*=Nt,Ki.elements[8]*=Ft,Ki.elements[9]*=Ft,Ki.elements[10]*=Ft,Mt.setFromRotationMatrix(Ki),Tt.x=It,Tt.y=Pt,Tt.z=Lt,this}makePerspective(_t,Mt,Tt,Rt,It,Pt,Lt=2000,Dt=!1){let Ut=this.elements,Nt=2*It/(Mt-_t),Ft=2*It/(Tt-Rt),Ot=(Mt+_t)/(Mt-_t),zt=(Tt+Rt)/(Tt-Rt),Ht,Vt;if(Dt)Ht=It/(Pt-It),Vt=Pt*It/(Pt-It);else if(Lt===2000)Ht=-(Pt+It)/(Pt-It),Vt=-2*Pt*It/(Pt-It);else if(Lt===2001)Ht=-Pt/(Pt-It),Vt=-Pt*It/(Pt-It);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+Lt);return Ut[0]=Nt,Ut[4]=0,Ut[8]=Ot,Ut[12]=0,Ut[1]=0,Ut[5]=Ft,Ut[9]=zt,Ut[13]=0,Ut[2]=0,Ut[6]=0,Ut[10]=Ht,Ut[14]=Vt,Ut[3]=0,Ut[7]=0,Ut[11]=-1,Ut[15]=0,this}makeOrthographic(_t,Mt,Tt,Rt,It,Pt,Lt=2000,Dt=!1){let Ut=this.elements,Nt=2/(Mt-_t),Ft=2/(Tt-Rt),Ot=-(Mt+_t)/(Mt-_t),zt=-(Tt+Rt)/(Tt-Rt),Ht,Vt;if(Dt)Ht=1/(Pt-It),Vt=Pt/(Pt-It);else if(Lt===2000)Ht=-2/(Pt-It),Vt=-(Pt+It)/(Pt-It);else if(Lt===2001)Ht=-1/(Pt-It),Vt=-It/(Pt-It);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+Lt);return Ut[0]=Nt,Ut[4]=0,Ut[8]=0,Ut[12]=Ot,Ut[1]=0,Ut[5]=Ft,Ut[9]=0,Ut[13]=zt,Ut[2]=0,Ut[6]=0,Ut[10]=Ht,Ut[14]=Vt,Ut[3]=0,Ut[7]=0,Ut[11]=0,Ut[15]=1,this}equals(_t){let Mt=this.elements,Tt=_t.elements;for(let Rt=0;Rt<16;Rt++)if(Mt[Rt]!==Tt[Rt])return!1;return!0}fromArray(_t,Mt=0){for(let Tt=0;Tt<16;Tt++)this.elements[Tt]=_t[Tt+Mt];return this}toArray(_t=[],Mt=0){let Tt=this.elements;return _t[Mt]=Tt[0],_t[Mt+1]=Tt[1],_t[Mt+2]=Tt[2],_t[Mt+3]=Tt[3],_t[Mt+4]=Tt[4],_t[Mt+5]=Tt[5],_t[Mt+6]=Tt[6],_t[Mt+7]=Tt[7],_t[Mt+8]=Tt[8],_t[Mt+9]=Tt[9],_t[Mt+10]=Tt[10],_t[Mt+11]=Tt[11],_t[Mt+12]=Tt[12],_t[Mt+13]=Tt[13],_t[Mt+14]=Tt[14],_t[Mt+15]=Tt[15],_t}}var Xs=new e,Ki=new r,yu=new e(0,0,0),Mu=new e(1,1,1),xs=new e,Zr=new e,Vi=new e,Il=new r,Pl=new X;class es{constructor(_t=0,Mt=0,Tt=0,Rt=es.DEFAULT_ORDER){this.isEuler=!0,this._x=_t,this._y=Mt,this._z=Tt,this._order=Rt}get x(){return this._x}set x(_t){this._x=_t,this._onChangeCallback()}get y(){return this._y}set y(_t){this._y=_t,this._onChangeCallback()}get z(){return this._z}set z(_t){this._z=_t,this._onChangeCallback()}get order(){return this._order}set order(_t){this._order=_t,this._onChangeCallback()}set(_t,Mt,Tt,Rt=this._order){return this._x=_t,this._y=Mt,this._z=Tt,this._order=Rt,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(_t){return this._x=_t._x,this._y=_t._y,this._z=_t._z,this._order=_t._order,this._onChangeCallback(),this}setFromRotationMatrix(_t,Mt=this._order,Tt=!0){let Rt=_t.elements,It=Rt[0],Pt=Rt[4],Lt=Rt[8],Dt=Rt[1],Ut=Rt[5],Nt=Rt[9],Ft=Rt[2],Ot=Rt[6],zt=Rt[10];switch(Mt){case"XYZ":if(this._y=Math.asin(ci(Lt,-1,1)),Math.abs(Lt)<0.9999999)this._x=Math.atan2(-Nt,zt),this._z=Math.atan2(-Pt,It);else this._x=Math.atan2(Ot,Ut),this._z=0;break;case"YXZ":if(this._x=Math.asin(-ci(Nt,-1,1)),Math.abs(Nt)<0.9999999)this._y=Math.atan2(Lt,zt),this._z=Math.atan2(Dt,Ut);else this._y=Math.atan2(-Ft,It),this._z=0;break;case"ZXY":if(this._x=Math.asin(ci(Ot,-1,1)),Math.abs(Ot)<0.9999999)this._y=Math.atan2(-Ft,zt),this._z=Math.atan2(-Pt,Ut);else this._y=0,this._z=Math.atan2(Dt,It);break;case"ZYX":if(this._y=Math.asin(-ci(Ft,-1,1)),Math.abs(Ft)<0.9999999)this._x=Math.atan2(Ot,zt),this._z=Math.atan2(Dt,It);else this._x=0,this._z=Math.atan2(-Pt,Ut);break;case"YZX":if(this._z=Math.asin(ci(Dt,-1,1)),Math.abs(Dt)<0.9999999)this._x=Math.atan2(-Nt,Ut),this._y=Math.atan2(-Ft,It);else this._x=0,this._y=Math.atan2(Lt,zt);break;case"XZY":if(this._z=Math.asin(-ci(Pt,-1,1)),Math.abs(Pt)<0.9999999)this._x=Math.atan2(Ot,Ut),this._y=Math.atan2(Lt,It);else this._x=Math.atan2(-Nt,zt),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+Mt)}if(this._order=Mt,Tt===!0)this._onChangeCallback();return this}setFromQuaternion(_t,Mt,Tt){return Il.makeRotationFromQuaternion(_t),this.setFromRotationMatrix(Il,Mt,Tt)}setFromVector3(_t,Mt=this._order){return this.set(_t.x,_t.y,_t.z,Mt)}reorder(_t){return Pl.setFromEuler(this),this.setFromQuaternion(Pl,_t)}equals(_t){return _t._x===this._x&&_t._y===this._y&&_t._z===this._z&&_t._order===this._order}fromArray(_t){if(this._x=_t[0],this._y=_t[1],this._z=_t[2],_t[3]!==void 0)this._order=_t[3];return this._onChangeCallback(),this}toArray(_t=[],Mt=0){return _t[Mt]=this._x,_t[Mt+1]=this._y,_t[Mt+2]=this._z,_t[Mt+3]=this._order,_t}_onChange(_t){return this._onChangeCallback=_t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}es.DEFAULT_ORDER="XYZ";class Nr{constructor(){this.mask=1}set(_t){this.mask=(1<<_t|0)>>>0}enable(_t){this.mask|=1<<_t|0}enableAll(){this.mask=-1}toggle(_t){this.mask^=1<<_t|0}disable(_t){this.mask&=~(1<<_t|0)}disableAll(){this.mask=0}test(_t){return(this.mask&_t.mask)!==0}isEnabled(_t){return(this.mask&(1<<_t|0))!==0}}var Su=0,Ll=new e,qs=new X,cs=new r,Jr=new e,xr=new e,bu=new e,Eu=new X,Dl=new e(1,0,0),Ul=new e(0,1,0),Nl=new e(0,0,1),Fl={type:"added"},Tu={type:"removed"},Ys={type:"childadded",child:null},Ka={type:"childremoved",child:null};class g extends Ss{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=g.DEFAULT_UP.clone();let _t=new e,Mt=new es,Tt=new X,Rt=new e(1,1,1);function It(){Tt.setFromEuler(Mt,!1)}function Pt(){Mt.setFromQuaternion(Tt,void 0,!1)}Mt._onChange(It),Tt._onChange(Pt),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:_t},rotation:{configurable:!0,enumerable:!0,value:Mt},quaternion:{configurable:!0,enumerable:!0,value:Tt},scale:{configurable:!0,enumerable:!0,value:Rt},modelViewMatrix:{value:new r},normalMatrix:{value:new ai}}),this.matrix=new r,this.matrixWorld=new r,this.matrixAutoUpdate=g.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=g.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(_t){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(_t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(_t){return this.quaternion.premultiply(_t),this}setRotationFromAxisAngle(_t,Mt){this.quaternion.setFromAxisAngle(_t,Mt)}setRotationFromEuler(_t){this.quaternion.setFromEuler(_t,!0)}setRotationFromMatrix(_t){this.quaternion.setFromRotationMatrix(_t)}setRotationFromQuaternion(_t){this.quaternion.copy(_t)}rotateOnAxis(_t,Mt){return qs.setFromAxisAngle(_t,Mt),this.quaternion.multiply(qs),this}rotateOnWorldAxis(_t,Mt){return qs.setFromAxisAngle(_t,Mt),this.quaternion.premultiply(qs),this}rotateX(_t){return this.rotateOnAxis(Dl,_t)}rotateY(_t){return this.rotateOnAxis(Ul,_t)}rotateZ(_t){return this.rotateOnAxis(Nl,_t)}translateOnAxis(_t,Mt){return Ll.copy(_t).applyQuaternion(this.quaternion),this.position.add(Ll.multiplyScalar(Mt)),this}translateX(_t){return this.translateOnAxis(Dl,_t)}translateY(_t){return this.translateOnAxis(Ul,_t)}translateZ(_t){return this.translateOnAxis(Nl,_t)}localToWorld(_t){return this.updateWorldMatrix(!0,!1),_t.applyMatrix4(this.matrixWorld)}worldToLocal(_t){return this.updateWorldMatrix(!0,!1),_t.applyMatrix4(cs.copy(this.matrixWorld).invert())}lookAt(_t,Mt,Tt){if(_t.isVector3)Jr.copy(_t);else Jr.set(_t,Mt,Tt);let Rt=this.parent;if(this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)cs.lookAt(xr,Jr,this.up);else cs.lookAt(Jr,xr,this.up);if(this.quaternion.setFromRotationMatrix(cs),Rt)cs.extractRotation(Rt.matrixWorld),qs.setFromRotationMatrix(cs),this.quaternion.premultiply(qs.invert())}add(_t){if(arguments.length>1){for(let Mt=0;Mt<arguments.length;Mt++)this.add(arguments[Mt]);return this}if(_t===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",_t),this;if(_t&&_t.isObject3D)_t.removeFromParent(),_t.parent=this,this.children.push(_t),_t.dispatchEvent(Fl),Ys.child=_t,this.dispatchEvent(Ys),Ys.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",_t);return this}remove(_t){if(arguments.length>1){for(let Tt=0;Tt<arguments.length;Tt++)this.remove(arguments[Tt]);return this}let Mt=this.children.indexOf(_t);if(Mt!==-1)_t.parent=null,this.children.splice(Mt,1),_t.dispatchEvent(Tu),Ka.child=_t,this.dispatchEvent(Ka),Ka.child=null;return this}removeFromParent(){let _t=this.parent;if(_t!==null)_t.remove(this);return this}clear(){return this.remove(...this.children)}attach(_t){if(this.updateWorldMatrix(!0,!1),cs.copy(this.matrixWorld).invert(),_t.parent!==null)_t.parent.updateWorldMatrix(!0,!1),cs.multiply(_t.parent.matrixWorld);return _t.applyMatrix4(cs),_t.removeFromParent(),_t.parent=this,this.children.push(_t),_t.updateWorldMatrix(!1,!0),_t.dispatchEvent(Fl),Ys.child=_t,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(_t){return this.getObjectByProperty("id",_t)}getObjectByName(_t){return this.getObjectByProperty("name",_t)}getObjectByProperty(_t,Mt){if(this[_t]===Mt)return this;for(let Tt=0,Rt=this.children.length;Tt<Rt;Tt++){let Pt=this.children[Tt].getObjectByProperty(_t,Mt);if(Pt!==void 0)return Pt}return}getObjectsByProperty(_t,Mt,Tt=[]){if(this[_t]===Mt)Tt.push(this);let Rt=this.children;for(let It=0,Pt=Rt.length;It<Pt;It++)Rt[It].getObjectsByProperty(_t,Mt,Tt);return Tt}getWorldPosition(_t){return this.updateWorldMatrix(!0,!1),_t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(_t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,_t,bu),_t}getWorldScale(_t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,Eu,_t),_t}getWorldDirection(_t){this.updateWorldMatrix(!0,!1);let Mt=this.matrixWorld.elements;return _t.set(Mt[8],Mt[9],Mt[10]).normalize()}raycast(){}traverse(_t){_t(this);let Mt=this.children;for(let Tt=0,Rt=Mt.length;Tt<Rt;Tt++)Mt[Tt].traverse(_t)}traverseVisible(_t){if(this.visible===!1)return;_t(this);let Mt=this.children;for(let Tt=0,Rt=Mt.length;Tt<Rt;Tt++)Mt[Tt].traverseVisible(_t)}traverseAncestors(_t){let Mt=this.parent;if(Mt!==null)_t(Mt),Mt.traverseAncestors(_t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(_t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||_t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,_t=!0}let Mt=this.children;for(let Tt=0,Rt=Mt.length;Tt<Rt;Tt++)Mt[Tt].updateMatrixWorld(_t)}updateWorldMatrix(_t,Mt){let Tt=this.parent;if(_t===!0&&Tt!==null)Tt.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(Mt===!0){let Rt=this.children;for(let It=0,Pt=Rt.length;It<Pt;It++)Rt[It].updateWorldMatrix(!1,!0)}}toJSON(_t){let Mt=_t===void 0||typeof _t==="string",Tt={};if(Mt)_t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},Tt.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let Rt={};if(Rt.uuid=this.uuid,Rt.type=this.type,this.name!=="")Rt.name=this.name;if(this.castShadow===!0)Rt.castShadow=!0;if(this.receiveShadow===!0)Rt.receiveShadow=!0;if(this.visible===!1)Rt.visible=!1;if(this.frustumCulled===!1)Rt.frustumCulled=!1;if(this.renderOrder!==0)Rt.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)Rt.userData=this.userData;if(Rt.layers=this.layers.mask,Rt.matrix=this.matrix.toArray(),Rt.up=this.up.toArray(),this.matrixAutoUpdate===!1)Rt.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(Rt.type="InstancedMesh",Rt.count=this.count,Rt.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Rt.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(Rt.type="BatchedMesh",Rt.perObjectFrustumCulled=this.perObjectFrustumCulled,Rt.sortObjects=this.sortObjects,Rt.drawRanges=this._drawRanges,Rt.reservedRanges=this._reservedRanges,Rt.geometryInfo=this._geometryInfo.map((Lt)=>({...Lt,boundingBox:Lt.boundingBox?Lt.boundingBox.toJSON():void 0,boundingSphere:Lt.boundingSphere?Lt.boundingSphere.toJSON():void 0})),Rt.instanceInfo=this._instanceInfo.map((Lt)=>({...Lt})),Rt.availableInstanceIds=this._availableInstanceIds.slice(),Rt.availableGeometryIds=this._availableGeometryIds.slice(),Rt.nextIndexStart=this._nextIndexStart,Rt.nextVertexStart=this._nextVertexStart,Rt.geometryCount=this._geometryCount,Rt.maxInstanceCount=this._maxInstanceCount,Rt.maxVertexCount=this._maxVertexCount,Rt.maxIndexCount=this._maxIndexCount,Rt.geometryInitialized=this._geometryInitialized,Rt.matricesTexture=this._matricesTexture.toJSON(_t),Rt.indirectTexture=this._indirectTexture.toJSON(_t),this._colorsTexture!==null)Rt.colorsTexture=this._colorsTexture.toJSON(_t);if(this.boundingSphere!==null)Rt.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)Rt.boundingBox=this.boundingBox.toJSON()}function It(Lt,Dt){if(Lt[Dt.uuid]===void 0)Lt[Dt.uuid]=Dt.toJSON(_t);return Dt.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Rt.background=this.background.toJSON();else if(this.background.isTexture)Rt.background=this.background.toJSON(_t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Rt.environment=this.environment.toJSON(_t).uuid}else if(this.isMesh||this.isLine||this.isPoints){Rt.geometry=It(_t.geometries,this.geometry);let Lt=this.geometry.parameters;if(Lt!==void 0&&Lt.shapes!==void 0){let Dt=Lt.shapes;if(Array.isArray(Dt))for(let Ut=0,Nt=Dt.length;Ut<Nt;Ut++){let Ft=Dt[Ut];It(_t.shapes,Ft)}else It(_t.shapes,Dt)}}if(this.isSkinnedMesh){if(Rt.bindMode=this.bindMode,Rt.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)It(_t.skeletons,this.skeleton),Rt.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let Lt=[];for(let Dt=0,Ut=this.material.length;Dt<Ut;Dt++)Lt.push(It(_t.materials,this.material[Dt]));Rt.material=Lt}else Rt.material=It(_t.materials,this.material);if(this.children.length>0){Rt.children=[];for(let Lt=0;Lt<this.children.length;Lt++)Rt.children.push(this.children[Lt].toJSON(_t).object)}if(this.animations.length>0){Rt.animations=[];for(let Lt=0;Lt<this.animations.length;Lt++){let Dt=this.animations[Lt];Rt.animations.push(It(_t.animations,Dt))}}if(Mt){let Lt=Pt(_t.geometries),Dt=Pt(_t.materials),Ut=Pt(_t.textures),Nt=Pt(_t.images),Ft=Pt(_t.shapes),Ot=Pt(_t.skeletons),zt=Pt(_t.animations),Ht=Pt(_t.nodes);if(Lt.length>0)Tt.geometries=Lt;if(Dt.length>0)Tt.materials=Dt;if(Ut.length>0)Tt.textures=Ut;if(Nt.length>0)Tt.images=Nt;if(Ft.length>0)Tt.shapes=Ft;if(Ot.length>0)Tt.skeletons=Ot;if(zt.length>0)Tt.animations=zt;if(Ht.length>0)Tt.nodes=Ht}return Tt.object=Rt,Tt;function Pt(Lt){let Dt=[];for(let Ut in Lt){let Nt=Lt[Ut];delete Nt.metadata,Dt.push(Nt)}return Dt}}clone(_t){return new this.constructor().copy(this,_t)}copy(_t,Mt=!0){if(this.name=_t.name,this.up.copy(_t.up),this.position.copy(_t.position),this.rotation.order=_t.rotation.order,this.quaternion.copy(_t.quaternion),this.scale.copy(_t.scale),this.matrix.copy(_t.matrix),this.matrixWorld.copy(_t.matrixWorld),this.matrixAutoUpdate=_t.matrixAutoUpdate,this.matrixWorldAutoUpdate=_t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=_t.matrixWorldNeedsUpdate,this.layers.mask=_t.layers.mask,this.visible=_t.visible,this.castShadow=_t.castShadow,this.receiveShadow=_t.receiveShadow,this.frustumCulled=_t.frustumCulled,this.renderOrder=_t.renderOrder,this.animations=_t.animations.slice(),this.userData=JSON.parse(JSON.stringify(_t.userData)),Mt===!0)for(let Tt=0;Tt<_t.children.length;Tt++){let Rt=_t.children[Tt];this.add(Rt.clone())}return this}}g.DEFAULT_UP=new e(0,1,0);g.DEFAULT_MATRIX_AUTO_UPDATE=!0;g.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qi=new e,hs=new e,Qa=new e,us=new e,Zs=new e,Js=new e,Ol=new e,ja=new e,to=new e,eo=new e,no=new d,io=new d,so=new d;class Xi{constructor(_t=new e,Mt=new e,Tt=new e){this.a=_t,this.b=Mt,this.c=Tt}static getNormal(_t,Mt,Tt,Rt){Rt.subVectors(Tt,Mt),Qi.subVectors(_t,Mt),Rt.cross(Qi);let It=Rt.lengthSq();if(It>0)return Rt.multiplyScalar(1/Math.sqrt(It));return Rt.set(0,0,0)}static getBarycoord(_t,Mt,Tt,Rt,It){Qi.subVectors(Rt,Mt),hs.subVectors(Tt,Mt),Qa.subVectors(_t,Mt);let Pt=Qi.dot(Qi),Lt=Qi.dot(hs),Dt=Qi.dot(Qa),Ut=hs.dot(hs),Nt=hs.dot(Qa),Ft=Pt*Ut-Lt*Lt;if(Ft===0)return It.set(0,0,0),null;let Ot=1/Ft,zt=(Ut*Dt-Lt*Nt)*Ot,Ht=(Pt*Nt-Lt*Dt)*Ot;return It.set(1-zt-Ht,Ht,zt)}static containsPoint(_t,Mt,Tt,Rt){if(this.getBarycoord(_t,Mt,Tt,Rt,us)===null)return!1;return us.x>=0&&us.y>=0&&us.x+us.y<=1}static getInterpolation(_t,Mt,Tt,Rt,It,Pt,Lt,Dt){if(this.getBarycoord(_t,Mt,Tt,Rt,us)===null){if(Dt.x=0,Dt.y=0,"z"in Dt)Dt.z=0;if("w"in Dt)Dt.w=0;return null}return Dt.setScalar(0),Dt.addScaledVector(It,us.x),Dt.addScaledVector(Pt,us.y),Dt.addScaledVector(Lt,us.z),Dt}static getInterpolatedAttribute(_t,Mt,Tt,Rt,It,Pt){return no.setScalar(0),io.setScalar(0),so.setScalar(0),no.fromBufferAttribute(_t,Mt),io.fromBufferAttribute(_t,Tt),so.fromBufferAttribute(_t,Rt),Pt.setScalar(0),Pt.addScaledVector(no,It.x),Pt.addScaledVector(io,It.y),Pt.addScaledVector(so,It.z),Pt}static isFrontFacing(_t,Mt,Tt,Rt){return Qi.subVectors(Tt,Mt),hs.subVectors(_t,Mt),Qi.cross(hs).dot(Rt)<0?!0:!1}set(_t,Mt,Tt){return this.a.copy(_t),this.b.copy(Mt),this.c.copy(Tt),this}setFromPointsAndIndices(_t,Mt,Tt,Rt){return this.a.copy(_t[Mt]),this.b.copy(_t[Tt]),this.c.copy(_t[Rt]),this}setFromAttributeAndIndices(_t,Mt,Tt,Rt){return this.a.fromBufferAttribute(_t,Mt),this.b.fromBufferAttribute(_t,Tt),this.c.fromBufferAttribute(_t,Rt),this}clone(){return new this.constructor().copy(this)}copy(_t){return this.a.copy(_t.a),this.b.copy(_t.b),this.c.copy(_t.c),this}getArea(){return Qi.subVectors(this.c,this.b),hs.subVectors(this.a,this.b),Qi.cross(hs).length()*0.5}getMidpoint(_t){return _t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(_t){return Xi.getNormal(this.a,this.b,this.c,_t)}getPlane(_t){return _t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(_t,Mt){return Xi.getBarycoord(_t,this.a,this.b,this.c,Mt)}getInterpolation(_t,Mt,Tt,Rt,It){return Xi.getInterpolation(_t,this.a,this.b,this.c,Mt,Tt,Rt,It)}containsPoint(_t){return Xi.containsPoint(_t,this.a,this.b,this.c)}isFrontFacing(_t){return Xi.isFrontFacing(this.a,this.b,this.c,_t)}intersectsBox(_t){return _t.intersectsTriangle(this)}closestPointToPoint(_t,Mt){let Tt=this.a,Rt=this.b,It=this.c,Pt,Lt;Zs.subVectors(Rt,Tt),Js.subVectors(It,Tt),ja.subVectors(_t,Tt);let Dt=Zs.dot(ja),Ut=Js.dot(ja);if(Dt<=0&&Ut<=0)return Mt.copy(Tt);to.subVectors(_t,Rt);let Nt=Zs.dot(to),Ft=Js.dot(to);if(Nt>=0&&Ft<=Nt)return Mt.copy(Rt);let Ot=Dt*Ft-Nt*Ut;if(Ot<=0&&Dt>=0&&Nt<=0)return Pt=Dt/(Dt-Nt),Mt.copy(Tt).addScaledVector(Zs,Pt);eo.subVectors(_t,It);let zt=Zs.dot(eo),Ht=Js.dot(eo);if(Ht>=0&&zt<=Ht)return Mt.copy(It);let Vt=zt*Ut-Dt*Ht;if(Vt<=0&&Ut>=0&&Ht<=0)return Lt=Ut/(Ut-Ht),Mt.copy(Tt).addScaledVector(Js,Lt);let qt=Nt*Ht-zt*Ft;if(qt<=0&&Ft-Nt>=0&&zt-Ht>=0)return Ol.subVectors(It,Rt),Lt=(Ft-Nt)/(Ft-Nt+(zt-Ht)),Mt.copy(Rt).addScaledVector(Ol,Lt);let kt=1/(qt+Vt+Ot);return Pt=Vt*kt,Lt=Ot*kt,Mt.copy(Tt).addScaledVector(Zs,Pt).addScaledVector(Js,Lt)}equals(_t){return _t.a.equals(this.a)&&_t.b.equals(this.b)&&_t.c.equals(this.c)}}var sh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vs={h:0,s:0,l:0},$r={h:0,s:0,l:0};function ro(_t,Mt,Tt){if(Tt<0)Tt+=1;if(Tt>1)Tt-=1;if(Tt<0.16666666666666666)return _t+(Mt-_t)*6*Tt;if(Tt<0.5)return Mt;if(Tt<0.6666666666666666)return _t+(Mt-_t)*6*(0.6666666666666666-Tt);return _t}class n{constructor(_t,Mt,Tt){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(_t,Mt,Tt)}set(_t,Mt,Tt){if(Mt===void 0&&Tt===void 0){let Rt=_t;if(Rt&&Rt.isColor)this.copy(Rt);else if(typeof Rt==="number")this.setHex(Rt);else if(typeof Rt==="string")this.setStyle(Rt)}else this.setRGB(_t,Mt,Tt);return this}setScalar(_t){return this.r=_t,this.g=_t,this.b=_t,this}setHex(_t,Mt="srgb"){return _t=Math.floor(_t),this.r=(_t>>16&255)/255,this.g=(_t>>8&255)/255,this.b=(_t&255)/255,l.colorSpaceToWorking(this,Mt),this}setRGB(_t,Mt,Tt,Rt=l.workingColorSpace){return this.r=_t,this.g=Mt,this.b=Tt,l.colorSpaceToWorking(this,Rt),this}setHSL(_t,Mt,Tt,Rt=l.workingColorSpace){if(_t=Yo(_t,1),Mt=ci(Mt,0,1),Tt=ci(Tt,0,1),Mt===0)this.r=this.g=this.b=Tt;else{let It=Tt<=0.5?Tt*(1+Mt):Tt+Mt-Tt*Mt,Pt=2*Tt-It;this.r=ro(Pt,It,_t+0.3333333333333333),this.g=ro(Pt,It,_t),this.b=ro(Pt,It,_t-0.3333333333333333)}return l.colorSpaceToWorking(this,Rt),this}setStyle(_t,Mt="srgb"){function Tt(It){if(It===void 0)return;if(parseFloat(It)<1)console.warn("THREE.Color: Alpha component of "+_t+" will be ignored.")}let Rt;if(Rt=/^(\w+)\(([^\)]*)\)/.exec(_t)){let It,Pt=Rt[1],Lt=Rt[2];switch(Pt){case"rgb":case"rgba":if(It=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Lt))return Tt(It[4]),this.setRGB(Math.min(255,parseInt(It[1],10))/255,Math.min(255,parseInt(It[2],10))/255,Math.min(255,parseInt(It[3],10))/255,Mt);if(It=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Lt))return Tt(It[4]),this.setRGB(Math.min(100,parseInt(It[1],10))/100,Math.min(100,parseInt(It[2],10))/100,Math.min(100,parseInt(It[3],10))/100,Mt);break;case"hsl":case"hsla":if(It=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Lt))return Tt(It[4]),this.setHSL(parseFloat(It[1])/360,parseFloat(It[2])/100,parseFloat(It[3])/100,Mt);break;default:console.warn("THREE.Color: Unknown color model "+_t)}}else if(Rt=/^\#([A-Fa-f\d]+)$/.exec(_t)){let It=Rt[1],Pt=It.length;if(Pt===3)return this.setRGB(parseInt(It.charAt(0),16)/15,parseInt(It.charAt(1),16)/15,parseInt(It.charAt(2),16)/15,Mt);else if(Pt===6)return this.setHex(parseInt(It,16),Mt);else console.warn("THREE.Color: Invalid hex color "+_t)}else if(_t&&_t.length>0)return this.setColorName(_t,Mt);return this}setColorName(_t,Mt="srgb"){let Tt=sh[_t.toLowerCase()];if(Tt!==void 0)this.setHex(Tt,Mt);else console.warn("THREE.Color: Unknown color "+_t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(_t){return this.r=_t.r,this.g=_t.g,this.b=_t.b,this}copySRGBToLinear(_t){return this.r=ps(_t.r),this.g=ps(_t.g),this.b=ps(_t.b),this}copyLinearToSRGB(_t){return this.r=rr(_t.r),this.g=rr(_t.g),this.b=rr(_t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(_t="srgb"){return l.workingToColorSpace(Fi.copy(this),_t),Math.round(ci(Fi.r*255,0,255))*65536+Math.round(ci(Fi.g*255,0,255))*256+Math.round(ci(Fi.b*255,0,255))}getHexString(_t="srgb"){return("000000"+this.getHex(_t).toString(16)).slice(-6)}getHSL(_t,Mt=l.workingColorSpace){l.workingToColorSpace(Fi.copy(this),Mt);let{r:Tt,g:Rt,b:It}=Fi,Pt=Math.max(Tt,Rt,It),Lt=Math.min(Tt,Rt,It),Dt,Ut,Nt=(Lt+Pt)/2;if(Lt===Pt)Dt=0,Ut=0;else{let Ft=Pt-Lt;switch(Ut=Nt<=0.5?Ft/(Pt+Lt):Ft/(2-Pt-Lt),Pt){case Tt:Dt=(Rt-It)/Ft+(Rt<It?6:0);break;case Rt:Dt=(It-Tt)/Ft+2;break;case It:Dt=(Tt-Rt)/Ft+4;break}Dt/=6}return _t.h=Dt,_t.s=Ut,_t.l=Nt,_t}getRGB(_t,Mt=l.workingColorSpace){return l.workingToColorSpace(Fi.copy(this),Mt),_t.r=Fi.r,_t.g=Fi.g,_t.b=Fi.b,_t}getStyle(_t="srgb"){l.workingToColorSpace(Fi.copy(this),_t);let{r:Mt,g:Tt,b:Rt}=Fi;if(_t!=="srgb")return`color(${_t} ${Mt.toFixed(3)} ${Tt.toFixed(3)} ${Rt.toFixed(3)})`;return`rgb(${Math.round(Mt*255)},${Math.round(Tt*255)},${Math.round(Rt*255)})`}offsetHSL(_t,Mt,Tt){return this.getHSL(vs),this.setHSL(vs.h+_t,vs.s+Mt,vs.l+Tt)}add(_t){return this.r+=_t.r,this.g+=_t.g,this.b+=_t.b,this}addColors(_t,Mt){return this.r=_t.r+Mt.r,this.g=_t.g+Mt.g,this.b=_t.b+Mt.b,this}addScalar(_t){return this.r+=_t,this.g+=_t,this.b+=_t,this}sub(_t){return this.r=Math.max(0,this.r-_t.r),this.g=Math.max(0,this.g-_t.g),this.b=Math.max(0,this.b-_t.b),this}multiply(_t){return this.r*=_t.r,this.g*=_t.g,this.b*=_t.b,this}multiplyScalar(_t){return this.r*=_t,this.g*=_t,this.b*=_t,this}lerp(_t,Mt){return this.r+=(_t.r-this.r)*Mt,this.g+=(_t.g-this.g)*Mt,this.b+=(_t.b-this.b)*Mt,this}lerpColors(_t,Mt,Tt){return this.r=_t.r+(Mt.r-_t.r)*Tt,this.g=_t.g+(Mt.g-_t.g)*Tt,this.b=_t.b+(Mt.b-_t.b)*Tt,this}lerpHSL(_t,Mt){this.getHSL(vs),_t.getHSL($r);let Tt=Rr(vs.h,$r.h,Mt),Rt=Rr(vs.s,$r.s,Mt),It=Rr(vs.l,$r.l,Mt);return this.setHSL(Tt,Rt,It),this}setFromVector3(_t){return this.r=_t.x,this.g=_t.y,this.b=_t.z,this}applyMatrix3(_t){let Mt=this.r,Tt=this.g,Rt=this.b,It=_t.elements;return this.r=It[0]*Mt+It[3]*Tt+It[6]*Rt,this.g=It[1]*Mt+It[4]*Tt+It[7]*Rt,this.b=It[2]*Mt+It[5]*Tt+It[8]*Rt,this}equals(_t){return _t.r===this.r&&_t.g===this.g&&_t.b===this.b}fromArray(_t,Mt=0){return this.r=_t[Mt],this.g=_t[Mt+1],this.b=_t[Mt+2],this}toArray(_t=[],Mt=0){return _t[Mt]=this.r,_t[Mt+1]=this.g,_t[Mt+2]=this.b,_t}fromBufferAttribute(_t,Mt){return this.r=_t.getX(Mt),this.g=_t.getY(Mt),this.b=_t.getZ(Mt),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Fi=new n;n.NAMES=sh;var Au=0;class L extends Ss{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=ts(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new n(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(_t){if(this._alphaTest>0!==_t>0)this.version++;this._alphaTest=_t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(_t){if(_t===void 0)return;for(let Mt in _t){let Tt=_t[Mt];if(Tt===void 0){console.warn(`THREE.Material: parameter '${Mt}' has value of undefined.`);continue}let Rt=this[Mt];if(Rt===void 0){console.warn(`THREE.Material: '${Mt}' is not a property of THREE.${this.type}.`);continue}if(Rt&&Rt.isColor)Rt.set(Tt);else if(Rt&&Rt.isVector3&&(Tt&&Tt.isVector3))Rt.copy(Tt);else this[Mt]=Tt}}toJSON(_t){let Mt=_t===void 0||typeof _t==="string";if(Mt)_t={textures:{},images:{}};let Tt={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(Tt.uuid=this.uuid,Tt.type=this.type,this.name!=="")Tt.name=this.name;if(this.color&&this.color.isColor)Tt.color=this.color.getHex();if(this.roughness!==void 0)Tt.roughness=this.roughness;if(this.metalness!==void 0)Tt.metalness=this.metalness;if(this.sheen!==void 0)Tt.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)Tt.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)Tt.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)Tt.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)Tt.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)Tt.specular=this.specular.getHex();if(this.specularIntensity!==void 0)Tt.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)Tt.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)Tt.shininess=this.shininess;if(this.clearcoat!==void 0)Tt.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)Tt.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)Tt.clearcoatMap=this.clearcoatMap.toJSON(_t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)Tt.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(_t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)Tt.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(_t).uuid,Tt.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)Tt.sheenColorMap=this.sheenColorMap.toJSON(_t).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)Tt.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(_t).uuid;if(this.dispersion!==void 0)Tt.dispersion=this.dispersion;if(this.iridescence!==void 0)Tt.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)Tt.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)Tt.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)Tt.iridescenceMap=this.iridescenceMap.toJSON(_t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)Tt.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(_t).uuid;if(this.anisotropy!==void 0)Tt.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)Tt.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)Tt.anisotropyMap=this.anisotropyMap.toJSON(_t).uuid;if(this.map&&this.map.isTexture)Tt.map=this.map.toJSON(_t).uuid;if(this.matcap&&this.matcap.isTexture)Tt.matcap=this.matcap.toJSON(_t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)Tt.alphaMap=this.alphaMap.toJSON(_t).uuid;if(this.lightMap&&this.lightMap.isTexture)Tt.lightMap=this.lightMap.toJSON(_t).uuid,Tt.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)Tt.aoMap=this.aoMap.toJSON(_t).uuid,Tt.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)Tt.bumpMap=this.bumpMap.toJSON(_t).uuid,Tt.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)Tt.normalMap=this.normalMap.toJSON(_t).uuid,Tt.normalMapType=this.normalMapType,Tt.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)Tt.displacementMap=this.displacementMap.toJSON(_t).uuid,Tt.displacementScale=this.displacementScale,Tt.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)Tt.roughnessMap=this.roughnessMap.toJSON(_t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)Tt.metalnessMap=this.metalnessMap.toJSON(_t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)Tt.emissiveMap=this.emissiveMap.toJSON(_t).uuid;if(this.specularMap&&this.specularMap.isTexture)Tt.specularMap=this.specularMap.toJSON(_t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)Tt.specularIntensityMap=this.specularIntensityMap.toJSON(_t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)Tt.specularColorMap=this.specularColorMap.toJSON(_t).uuid;if(this.envMap&&this.envMap.isTexture){if(Tt.envMap=this.envMap.toJSON(_t).uuid,this.combine!==void 0)Tt.combine=this.combine}if(this.envMapRotation!==void 0)Tt.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)Tt.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)Tt.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)Tt.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)Tt.gradientMap=this.gradientMap.toJSON(_t).uuid;if(this.transmission!==void 0)Tt.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)Tt.transmissionMap=this.transmissionMap.toJSON(_t).uuid;if(this.thickness!==void 0)Tt.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)Tt.thicknessMap=this.thicknessMap.toJSON(_t).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)Tt.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)Tt.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)Tt.size=this.size;if(this.shadowSide!==null)Tt.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)Tt.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)Tt.blending=this.blending;if(this.side!==0)Tt.side=this.side;if(this.vertexColors===!0)Tt.vertexColors=!0;if(this.opacity<1)Tt.opacity=this.opacity;if(this.transparent===!0)Tt.transparent=!0;if(this.blendSrc!==204)Tt.blendSrc=this.blendSrc;if(this.blendDst!==205)Tt.blendDst=this.blendDst;if(this.blendEquation!==100)Tt.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)Tt.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)Tt.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)Tt.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)Tt.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)Tt.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)Tt.depthFunc=this.depthFunc;if(this.depthTest===!1)Tt.depthTest=this.depthTest;if(this.depthWrite===!1)Tt.depthWrite=this.depthWrite;if(this.colorWrite===!1)Tt.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)Tt.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)Tt.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)Tt.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)Tt.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)Tt.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)Tt.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)Tt.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)Tt.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)Tt.rotation=this.rotation;if(this.polygonOffset===!0)Tt.polygonOffset=!0;if(this.polygonOffsetFactor!==0)Tt.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)Tt.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)Tt.linewidth=this.linewidth;if(this.dashSize!==void 0)Tt.dashSize=this.dashSize;if(this.gapSize!==void 0)Tt.gapSize=this.gapSize;if(this.scale!==void 0)Tt.scale=this.scale;if(this.dithering===!0)Tt.dithering=!0;if(this.alphaTest>0)Tt.alphaTest=this.alphaTest;if(this.alphaHash===!0)Tt.alphaHash=!0;if(this.alphaToCoverage===!0)Tt.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)Tt.premultipliedAlpha=!0;if(this.forceSinglePass===!0)Tt.forceSinglePass=!0;if(this.wireframe===!0)Tt.wireframe=!0;if(this.wireframeLinewidth>1)Tt.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")Tt.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")Tt.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)Tt.flatShading=!0;if(this.visible===!1)Tt.visible=!1;if(this.toneMapped===!1)Tt.toneMapped=!1;if(this.fog===!1)Tt.fog=!1;if(Object.keys(this.userData).length>0)Tt.userData=this.userData;function Rt(It){let Pt=[];for(let Lt in It){let Dt=It[Lt];delete Dt.metadata,Pt.push(Dt)}return Pt}if(Mt){let It=Rt(_t.textures),Pt=Rt(_t.images);if(It.length>0)Tt.textures=It;if(Pt.length>0)Tt.images=Pt}return Tt}clone(){return new this.constructor().copy(this)}copy(_t){this.name=_t.name,this.blending=_t.blending,this.side=_t.side,this.vertexColors=_t.vertexColors,this.opacity=_t.opacity,this.transparent=_t.transparent,this.blendSrc=_t.blendSrc,this.blendDst=_t.blendDst,this.blendEquation=_t.blendEquation,this.blendSrcAlpha=_t.blendSrcAlpha,this.blendDstAlpha=_t.blendDstAlpha,this.blendEquationAlpha=_t.blendEquationAlpha,this.blendColor.copy(_t.blendColor),this.blendAlpha=_t.blendAlpha,this.depthFunc=_t.depthFunc,this.depthTest=_t.depthTest,this.depthWrite=_t.depthWrite,this.stencilWriteMask=_t.stencilWriteMask,this.stencilFunc=_t.stencilFunc,this.stencilRef=_t.stencilRef,this.stencilFuncMask=_t.stencilFuncMask,this.stencilFail=_t.stencilFail,this.stencilZFail=_t.stencilZFail,this.stencilZPass=_t.stencilZPass,this.stencilWrite=_t.stencilWrite;let Mt=_t.clippingPlanes,Tt=null;if(Mt!==null){let Rt=Mt.length;Tt=Array(Rt);for(let It=0;It!==Rt;++It)Tt[It]=Mt[It].clone()}return this.clippingPlanes=Tt,this.clipIntersection=_t.clipIntersection,this.clipShadows=_t.clipShadows,this.shadowSide=_t.shadowSide,this.colorWrite=_t.colorWrite,this.precision=_t.precision,this.polygonOffset=_t.polygonOffset,this.polygonOffsetFactor=_t.polygonOffsetFactor,this.polygonOffsetUnits=_t.polygonOffsetUnits,this.dithering=_t.dithering,this.alphaTest=_t.alphaTest,this.alphaHash=_t.alphaHash,this.alphaToCoverage=_t.alphaToCoverage,this.premultipliedAlpha=_t.premultipliedAlpha,this.forceSinglePass=_t.forceSinglePass,this.visible=_t.visible,this.toneMapped=_t.toneMapped,this.userData=JSON.parse(JSON.stringify(_t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(_t){if(_t===!0)this.version++}}class i extends L{constructor(_t){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new n(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new es,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(_t)}copy(_t){return super.copy(_t),this.color.copy(_t.color),this.map=_t.map,this.lightMap=_t.lightMap,this.lightMapIntensity=_t.lightMapIntensity,this.aoMap=_t.aoMap,this.aoMapIntensity=_t.aoMapIntensity,this.specularMap=_t.specularMap,this.alphaMap=_t.alphaMap,this.envMap=_t.envMap,this.envMapRotation.copy(_t.envMapRotation),this.combine=_t.combine,this.reflectivity=_t.reflectivity,this.refractionRatio=_t.refractionRatio,this.wireframe=_t.wireframe,this.wireframeLinewidth=_t.wireframeLinewidth,this.wireframeLinecap=_t.wireframeLinecap,this.wireframeLinejoin=_t.wireframeLinejoin,this.fog=_t.fog,this}}var fs=wu();function wu(){let _t=new ArrayBuffer(4),Mt=new Float32Array(_t),Tt=new Uint32Array(_t),Rt=new Uint32Array(512),It=new Uint32Array(512);for(let Ut=0;Ut<256;++Ut){let Nt=Ut-127;if(Nt<-27)Rt[Ut]=0,Rt[Ut|256]=32768,It[Ut]=24,It[Ut|256]=24;else if(Nt<-14)Rt[Ut]=1024>>-Nt-14,Rt[Ut|256]=1024>>-Nt-14|32768,It[Ut]=-Nt-1,It[Ut|256]=-Nt-1;else if(Nt<=15)Rt[Ut]=Nt+15<<10,Rt[Ut|256]=Nt+15<<10|32768,It[Ut]=13,It[Ut|256]=13;else if(Nt<128)Rt[Ut]=31744,Rt[Ut|256]=64512,It[Ut]=24,It[Ut|256]=24;else Rt[Ut]=31744,Rt[Ut|256]=64512,It[Ut]=13,It[Ut|256]=13}let Pt=new Uint32Array(2048),Lt=new Uint32Array(64),Dt=new Uint32Array(64);for(let Ut=1;Ut<1024;++Ut){let Nt=Ut<<13,Ft=0;while((Nt&8388608)===0)Nt<<=1,Ft-=8388608;Nt&=-8388609,Ft+=947912704,Pt[Ut]=Nt|Ft}for(let Ut=1024;Ut<2048;++Ut)Pt[Ut]=939524096+(Ut-1024<<13);for(let Ut=1;Ut<31;++Ut)Lt[Ut]=Ut<<23;Lt[31]=1199570944,Lt[32]=2147483648;for(let Ut=33;Ut<63;++Ut)Lt[Ut]=2147483648+(Ut-32<<23);Lt[63]=3347054592;for(let Ut=1;Ut<64;++Ut)if(Ut!==32)Dt[Ut]=1024;return{floatView:Mt,uint32View:Tt,baseTable:Rt,shiftTable:It,mantissaTable:Pt,exponentTable:Lt,offsetTable:Dt}}function Ru(_t){if(Math.abs(_t)>65504)console.warn("THREE.DataUtils.toHalfFloat(): Value out of range.");_t=ci(_t,-65504,65504),fs.floatView[0]=_t;let Mt=fs.uint32View[0],Tt=Mt>>23&511;return fs.baseTable[Tt]+((Mt&8388607)>>fs.shiftTable[Tt])}function Cu(_t){let Mt=_t>>10;return fs.uint32View[0]=fs.mantissaTable[fs.offsetTable[Mt]+(_t&1023)]+fs.exponentTable[Mt],fs.floatView[0]}class ve{static toHalfFloat(_t){return Ru(_t)}static fromHalfFloat(_t){return Cu(_t)}}var Ri=new e,Kr=new o,Iu=0;class b{constructor(_t,Mt,Tt=!1){if(Array.isArray(_t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Iu++}),this.name="",this.array=_t,this.itemSize=Mt,this.count=_t!==void 0?_t.length/Mt:0,this.normalized=Tt,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(_t){if(_t===!0)this.version++}setUsage(_t){return this.usage=_t,this}addUpdateRange(_t,Mt){this.updateRanges.push({start:_t,count:Mt})}clearUpdateRanges(){this.updateRanges.length=0}copy(_t){return this.name=_t.name,this.array=new _t.array.constructor(_t.array),this.itemSize=_t.itemSize,this.count=_t.count,this.normalized=_t.normalized,this.usage=_t.usage,this.gpuType=_t.gpuType,this}copyAt(_t,Mt,Tt){_t*=this.itemSize,Tt*=Mt.itemSize;for(let Rt=0,It=this.itemSize;Rt<It;Rt++)this.array[_t+Rt]=Mt.array[Tt+Rt];return this}copyArray(_t){return this.array.set(_t),this}applyMatrix3(_t){if(this.itemSize===2)for(let Mt=0,Tt=this.count;Mt<Tt;Mt++)Kr.fromBufferAttribute(this,Mt),Kr.applyMatrix3(_t),this.setXY(Mt,Kr.x,Kr.y);else if(this.itemSize===3)for(let Mt=0,Tt=this.count;Mt<Tt;Mt++)Ri.fromBufferAttribute(this,Mt),Ri.applyMatrix3(_t),this.setXYZ(Mt,Ri.x,Ri.y,Ri.z);return this}applyMatrix4(_t){for(let Mt=0,Tt=this.count;Mt<Tt;Mt++)Ri.fromBufferAttribute(this,Mt),Ri.applyMatrix4(_t),this.setXYZ(Mt,Ri.x,Ri.y,Ri.z);return this}applyNormalMatrix(_t){for(let Mt=0,Tt=this.count;Mt<Tt;Mt++)Ri.fromBufferAttribute(this,Mt),Ri.applyNormalMatrix(_t),this.setXYZ(Mt,Ri.x,Ri.y,Ri.z);return this}transformDirection(_t){for(let Mt=0,Tt=this.count;Mt<Tt;Mt++)Ri.fromBufferAttribute(this,Mt),Ri.transformDirection(_t),this.setXYZ(Mt,Ri.x,Ri.y,Ri.z);return this}set(_t,Mt=0){return this.array.set(_t,Mt),this}getComponent(_t,Mt){let Tt=this.array[_t*this.itemSize+Mt];if(this.normalized)Tt=ji(Tt,this.array);return Tt}setComponent(_t,Mt,Tt){if(this.normalized)Tt=pi(Tt,this.array);return this.array[_t*this.itemSize+Mt]=Tt,this}getX(_t){let Mt=this.array[_t*this.itemSize];if(this.normalized)Mt=ji(Mt,this.array);return Mt}setX(_t,Mt){if(this.normalized)Mt=pi(Mt,this.array);return this.array[_t*this.itemSize]=Mt,this}getY(_t){let Mt=this.array[_t*this.itemSize+1];if(this.normalized)Mt=ji(Mt,this.array);return Mt}setY(_t,Mt){if(this.normalized)Mt=pi(Mt,this.array);return this.array[_t*this.itemSize+1]=Mt,this}getZ(_t){let Mt=this.array[_t*this.itemSize+2];if(this.normalized)Mt=ji(Mt,this.array);return Mt}setZ(_t,Mt){if(this.normalized)Mt=pi(Mt,this.array);return this.array[_t*this.itemSize+2]=Mt,this}getW(_t){let Mt=this.array[_t*this.itemSize+3];if(this.normalized)Mt=ji(Mt,this.array);return Mt}setW(_t,Mt){if(this.normalized)Mt=pi(Mt,this.array);return this.array[_t*this.itemSize+3]=Mt,this}setXY(_t,Mt,Tt){if(_t*=this.itemSize,this.normalized)Mt=pi(Mt,this.array),Tt=pi(Tt,this.array);return this.array[_t+0]=Mt,this.array[_t+1]=Tt,this}setXYZ(_t,Mt,Tt,Rt){if(_t*=this.itemSize,this.normalized)Mt=pi(Mt,this.array),Tt=pi(Tt,this.array),Rt=pi(Rt,this.array);return this.array[_t+0]=Mt,this.array[_t+1]=Tt,this.array[_t+2]=Rt,this}setXYZW(_t,Mt,Tt,Rt,It){if(_t*=this.itemSize,this.normalized)Mt=pi(Mt,this.array),Tt=pi(Tt,this.array),Rt=pi(Rt,this.array),It=pi(It,this.array);return this.array[_t+0]=Mt,this.array[_t+1]=Tt,this.array[_t+2]=Rt,this.array[_t+3]=It,this}onUpload(_t){return this.onUploadCallback=_t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let _t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")_t.name=this.name;if(this.usage!==35044)_t.usage=this.usage;return _t}}class Ra extends b{constructor(_t,Mt,Tt){super(new Uint16Array(_t),Mt,Tt)}}class Ca extends b{constructor(_t,Mt,Tt){super(new Uint32Array(_t),Mt,Tt)}}class f extends b{constructor(_t,Mt,Tt){super(new Float32Array(_t),Mt,Tt)}}var Pu=0,Ji=new r,ao=new g,$s=new e,Wi=new z,vr=new z,Di=new e;class y extends Ss{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(_t){if(Array.isArray(_t))this.index=new((Zo(_t))?Ca:Ra)(_t,1);else this.index=_t;return this}setIndirect(_t){return this.indirect=_t,this}getIndirect(){return this.indirect}getAttribute(_t){return this.attributes[_t]}setAttribute(_t,Mt){return this.attributes[_t]=Mt,this}deleteAttribute(_t){return delete this.attributes[_t],this}hasAttribute(_t){return this.attributes[_t]!==void 0}addGroup(_t,Mt,Tt=0){this.groups.push({start:_t,count:Mt,materialIndex:Tt})}clearGroups(){this.groups=[]}setDrawRange(_t,Mt){this.drawRange.start=_t,this.drawRange.count=Mt}applyMatrix4(_t){let Mt=this.attributes.position;if(Mt!==void 0)Mt.applyMatrix4(_t),Mt.needsUpdate=!0;let Tt=this.attributes.normal;if(Tt!==void 0){let It=new ai().getNormalMatrix(_t);Tt.applyNormalMatrix(It),Tt.needsUpdate=!0}let Rt=this.attributes.tangent;if(Rt!==void 0)Rt.transformDirection(_t),Rt.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(_t){return Ji.makeRotationFromQuaternion(_t),this.applyMatrix4(Ji),this}rotateX(_t){return Ji.makeRotationX(_t),this.applyMatrix4(Ji),this}rotateY(_t){return Ji.makeRotationY(_t),this.applyMatrix4(Ji),this}rotateZ(_t){return Ji.makeRotationZ(_t),this.applyMatrix4(Ji),this}translate(_t,Mt,Tt){return Ji.makeTranslation(_t,Mt,Tt),this.applyMatrix4(Ji),this}scale(_t,Mt,Tt){return Ji.makeScale(_t,Mt,Tt),this.applyMatrix4(Ji),this}lookAt(_t){return ao.lookAt(_t),ao.updateMatrix(),this.applyMatrix4(ao.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(_t){let Mt=this.getAttribute("position");if(Mt===void 0){let Tt=[];for(let Rt=0,It=_t.length;Rt<It;Rt++){let Pt=_t[Rt];Tt.push(Pt.x,Pt.y,Pt.z||0)}this.setAttribute("position",new f(Tt,3))}else{let Tt=Math.min(_t.length,Mt.count);for(let Rt=0;Rt<Tt;Rt++){let It=_t[Rt];Mt.setXYZ(Rt,It.x,It.y,It.z||0)}if(_t.length>Mt.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Mt.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new z;let _t=this.attributes.position,Mt=this.morphAttributes.position;if(_t&&_t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new e(-1/0,-1/0,-1/0),new e(1/0,1/0,1/0));return}if(_t!==void 0){if(this.boundingBox.setFromBufferAttribute(_t),Mt)for(let Tt=0,Rt=Mt.length;Tt<Rt;Tt++){let It=Mt[Tt];if(Wi.setFromBufferAttribute(It),this.morphTargetsRelative)Di.addVectors(this.boundingBox.min,Wi.min),this.boundingBox.expandByPoint(Di),Di.addVectors(this.boundingBox.max,Wi.max),this.boundingBox.expandByPoint(Di);else this.boundingBox.expandByPoint(Wi.min),this.boundingBox.expandByPoint(Wi.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new O;let _t=this.attributes.position,Mt=this.morphAttributes.position;if(_t&&_t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new e,1/0);return}if(_t){let Tt=this.boundingSphere.center;if(Wi.setFromBufferAttribute(_t),Mt)for(let It=0,Pt=Mt.length;It<Pt;It++){let Lt=Mt[It];if(vr.setFromBufferAttribute(Lt),this.morphTargetsRelative)Di.addVectors(Wi.min,vr.min),Wi.expandByPoint(Di),Di.addVectors(Wi.max,vr.max),Wi.expandByPoint(Di);else Wi.expandByPoint(vr.min),Wi.expandByPoint(vr.max)}Wi.getCenter(Tt);let Rt=0;for(let It=0,Pt=_t.count;It<Pt;It++)Di.fromBufferAttribute(_t,It),Rt=Math.max(Rt,Tt.distanceToSquared(Di));if(Mt)for(let It=0,Pt=Mt.length;It<Pt;It++){let Lt=Mt[It],Dt=this.morphTargetsRelative;for(let Ut=0,Nt=Lt.count;Ut<Nt;Ut++){if(Di.fromBufferAttribute(Lt,Ut),Dt)$s.fromBufferAttribute(_t,Ut),Di.add($s);Rt=Math.max(Rt,Tt.distanceToSquared(Di))}}if(this.boundingSphere.radius=Math.sqrt(Rt),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let _t=this.index,Mt=this.attributes;if(_t===null||Mt.position===void 0||Mt.normal===void 0||Mt.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:Tt,normal:Rt,uv:It}=Mt;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new b(new Float32Array(4*Tt.count),4));let Pt=this.getAttribute("tangent"),Lt=[],Dt=[];for(let tn=0;tn<Tt.count;tn++)Lt[tn]=new e,Dt[tn]=new e;let Ut=new e,Nt=new e,Ft=new e,Ot=new o,zt=new o,Ht=new o,Vt=new e,qt=new e;function kt(tn,an,Yt){Ut.fromBufferAttribute(Tt,tn),Nt.fromBufferAttribute(Tt,an),Ft.fromBufferAttribute(Tt,Yt),Ot.fromBufferAttribute(It,tn),zt.fromBufferAttribute(It,an),Ht.fromBufferAttribute(It,Yt),Nt.sub(Ut),Ft.sub(Ut),zt.sub(Ot),Ht.sub(Ot);let Zt=1/(zt.x*Ht.y-Ht.x*zt.y);if(!isFinite(Zt))return;Vt.copy(Nt).multiplyScalar(Ht.y).addScaledVector(Ft,-zt.y).multiplyScalar(Zt),qt.copy(Ft).multiplyScalar(zt.x).addScaledVector(Nt,-Ht.x).multiplyScalar(Zt),Lt[tn].add(Vt),Lt[an].add(Vt),Lt[Yt].add(Vt),Dt[tn].add(qt),Dt[an].add(qt),Dt[Yt].add(qt)}let Bt=this.groups;if(Bt.length===0)Bt=[{start:0,count:_t.count}];for(let tn=0,an=Bt.length;tn<an;++tn){let Yt=Bt[tn],{start:Zt,count:jt}=Yt;for(let un=Zt,fn=Zt+jt;un<fn;un+=3)kt(_t.getX(un+0),_t.getX(un+1),_t.getX(un+2))}let Jt=new e,Wt=new e,$t=new e,sn=new e;function Qt(tn){$t.fromBufferAttribute(Rt,tn),sn.copy($t);let an=Lt[tn];Jt.copy(an),Jt.sub($t.multiplyScalar($t.dot(an))).normalize(),Wt.crossVectors(sn,an);let Zt=Wt.dot(Dt[tn])<0?-1:1;Pt.setXYZW(tn,Jt.x,Jt.y,Jt.z,Zt)}for(let tn=0,an=Bt.length;tn<an;++tn){let Yt=Bt[tn],{start:Zt,count:jt}=Yt;for(let un=Zt,fn=Zt+jt;un<fn;un+=3)Qt(_t.getX(un+0)),Qt(_t.getX(un+1)),Qt(_t.getX(un+2))}}computeVertexNormals(){let _t=this.index,Mt=this.getAttribute("position");if(Mt!==void 0){let Tt=this.getAttribute("normal");if(Tt===void 0)Tt=new b(new Float32Array(Mt.count*3),3),this.setAttribute("normal",Tt);else for(let Ot=0,zt=Tt.count;Ot<zt;Ot++)Tt.setXYZ(Ot,0,0,0);let Rt=new e,It=new e,Pt=new e,Lt=new e,Dt=new e,Ut=new e,Nt=new e,Ft=new e;if(_t)for(let Ot=0,zt=_t.count;Ot<zt;Ot+=3){let Ht=_t.getX(Ot+0),Vt=_t.getX(Ot+1),qt=_t.getX(Ot+2);Rt.fromBufferAttribute(Mt,Ht),It.fromBufferAttribute(Mt,Vt),Pt.fromBufferAttribute(Mt,qt),Nt.subVectors(Pt,It),Ft.subVectors(Rt,It),Nt.cross(Ft),Lt.fromBufferAttribute(Tt,Ht),Dt.fromBufferAttribute(Tt,Vt),Ut.fromBufferAttribute(Tt,qt),Lt.add(Nt),Dt.add(Nt),Ut.add(Nt),Tt.setXYZ(Ht,Lt.x,Lt.y,Lt.z),Tt.setXYZ(Vt,Dt.x,Dt.y,Dt.z),Tt.setXYZ(qt,Ut.x,Ut.y,Ut.z)}else for(let Ot=0,zt=Mt.count;Ot<zt;Ot+=3)Rt.fromBufferAttribute(Mt,Ot+0),It.fromBufferAttribute(Mt,Ot+1),Pt.fromBufferAttribute(Mt,Ot+2),Nt.subVectors(Pt,It),Ft.subVectors(Rt,It),Nt.cross(Ft),Tt.setXYZ(Ot+0,Nt.x,Nt.y,Nt.z),Tt.setXYZ(Ot+1,Nt.x,Nt.y,Nt.z),Tt.setXYZ(Ot+2,Nt.x,Nt.y,Nt.z);this.normalizeNormals(),Tt.needsUpdate=!0}}normalizeNormals(){let _t=this.attributes.normal;for(let Mt=0,Tt=_t.count;Mt<Tt;Mt++)Di.fromBufferAttribute(_t,Mt),Di.normalize(),_t.setXYZ(Mt,Di.x,Di.y,Di.z)}toNonIndexed(){function _t(Lt,Dt){let{array:Ut,itemSize:Nt,normalized:Ft}=Lt,Ot=new Ut.constructor(Dt.length*Nt),zt=0,Ht=0;for(let Vt=0,qt=Dt.length;Vt<qt;Vt++){if(Lt.isInterleavedBufferAttribute)zt=Dt[Vt]*Lt.data.stride+Lt.offset;else zt=Dt[Vt]*Nt;for(let kt=0;kt<Nt;kt++)Ot[Ht++]=Ut[zt++]}return new b(Ot,Nt,Ft)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Mt=new y,Tt=this.index.array,Rt=this.attributes;for(let Lt in Rt){let Dt=Rt[Lt],Ut=_t(Dt,Tt);Mt.setAttribute(Lt,Ut)}let It=this.morphAttributes;for(let Lt in It){let Dt=[],Ut=It[Lt];for(let Nt=0,Ft=Ut.length;Nt<Ft;Nt++){let Ot=Ut[Nt],zt=_t(Ot,Tt);Dt.push(zt)}Mt.morphAttributes[Lt]=Dt}Mt.morphTargetsRelative=this.morphTargetsRelative;let Pt=this.groups;for(let Lt=0,Dt=Pt.length;Lt<Dt;Lt++){let Ut=Pt[Lt];Mt.addGroup(Ut.start,Ut.count,Ut.materialIndex)}return Mt}toJSON(){let _t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(_t.uuid=this.uuid,_t.type=this.type,this.name!=="")_t.name=this.name;if(Object.keys(this.userData).length>0)_t.userData=this.userData;if(this.parameters!==void 0){let Dt=this.parameters;for(let Ut in Dt)if(Dt[Ut]!==void 0)_t[Ut]=Dt[Ut];return _t}_t.data={attributes:{}};let Mt=this.index;if(Mt!==null)_t.data.index={type:Mt.array.constructor.name,array:Array.prototype.slice.call(Mt.array)};let Tt=this.attributes;for(let Dt in Tt){let Ut=Tt[Dt];_t.data.attributes[Dt]=Ut.toJSON(_t.data)}let Rt={},It=!1;for(let Dt in this.morphAttributes){let Ut=this.morphAttributes[Dt],Nt=[];for(let Ft=0,Ot=Ut.length;Ft<Ot;Ft++){let zt=Ut[Ft];Nt.push(zt.toJSON(_t.data))}if(Nt.length>0)Rt[Dt]=Nt,It=!0}if(It)_t.data.morphAttributes=Rt,_t.data.morphTargetsRelative=this.morphTargetsRelative;let Pt=this.groups;if(Pt.length>0)_t.data.groups=JSON.parse(JSON.stringify(Pt));let Lt=this.boundingSphere;if(Lt!==null)_t.data.boundingSphere=Lt.toJSON();return _t}clone(){return new this.constructor().copy(this)}copy(_t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Mt={};this.name=_t.name;let Tt=_t.index;if(Tt!==null)this.setIndex(Tt.clone());let Rt=_t.attributes;for(let Ut in Rt){let Nt=Rt[Ut];this.setAttribute(Ut,Nt.clone(Mt))}let It=_t.morphAttributes;for(let Ut in It){let Nt=[],Ft=It[Ut];for(let Ot=0,zt=Ft.length;Ot<zt;Ot++)Nt.push(Ft[Ot].clone(Mt));this.morphAttributes[Ut]=Nt}this.morphTargetsRelative=_t.morphTargetsRelative;let Pt=_t.groups;for(let Ut=0,Nt=Pt.length;Ut<Nt;Ut++){let Ft=Pt[Ut];this.addGroup(Ft.start,Ft.count,Ft.materialIndex)}let Lt=_t.boundingBox;if(Lt!==null)this.boundingBox=Lt.clone();let Dt=_t.boundingSphere;if(Dt!==null)this.boundingSphere=Dt.clone();return this.drawRange.start=_t.drawRange.start,this.drawRange.count=_t.drawRange.count,this.userData=_t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Bl=new r,Cs=new Ds,Qr=new O,zl=new e,jr=new e,ta=new e,ea=new e,oo=new e,na=new e,kl=new e,ia=new e;class t extends g{constructor(_t=new y,Mt=new i){super();this.isMesh=!0,this.type="Mesh",this.geometry=_t,this.material=Mt,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(_t,Mt){if(super.copy(_t,Mt),_t.morphTargetInfluences!==void 0)this.morphTargetInfluences=_t.morphTargetInfluences.slice();if(_t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},_t.morphTargetDictionary);return this.material=Array.isArray(_t.material)?_t.material.slice():_t.material,this.geometry=_t.geometry,this}updateMorphTargets(){let Mt=this.geometry.morphAttributes,Tt=Object.keys(Mt);if(Tt.length>0){let Rt=Mt[Tt[0]];if(Rt!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let It=0,Pt=Rt.length;It<Pt;It++){let Lt=Rt[It].name||String(It);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Lt]=It}}}}getVertexPosition(_t,Mt){let Tt=this.geometry,Rt=Tt.attributes.position,It=Tt.morphAttributes.position,Pt=Tt.morphTargetsRelative;Mt.fromBufferAttribute(Rt,_t);let Lt=this.morphTargetInfluences;if(It&&Lt){na.set(0,0,0);for(let Dt=0,Ut=It.length;Dt<Ut;Dt++){let Nt=Lt[Dt],Ft=It[Dt];if(Nt===0)continue;if(oo.fromBufferAttribute(Ft,_t),Pt)na.addScaledVector(oo,Nt);else na.addScaledVector(oo.sub(Mt),Nt)}Mt.add(na)}return Mt}raycast(_t,Mt){let Tt=this.geometry,Rt=this.material,It=this.matrixWorld;if(Rt===void 0)return;if(Tt.boundingSphere===null)Tt.computeBoundingSphere();if(Qr.copy(Tt.boundingSphere),Qr.applyMatrix4(It),Cs.copy(_t.ray).recast(_t.near),Qr.containsPoint(Cs.origin)===!1){if(Cs.intersectSphere(Qr,zl)===null)return;if(Cs.origin.distanceToSquared(zl)>(_t.far-_t.near)**2)return}if(Bl.copy(It).invert(),Cs.copy(_t.ray).applyMatrix4(Bl),Tt.boundingBox!==null){if(Cs.intersectsBox(Tt.boundingBox)===!1)return}this._computeIntersections(_t,Mt,Cs)}_computeIntersections(_t,Mt,Tt){let Rt,It=this.geometry,Pt=this.material,Lt=It.index,Dt=It.attributes.position,Ut=It.attributes.uv,Nt=It.attributes.uv1,Ft=It.attributes.normal,{groups:Ot,drawRange:zt}=It;if(Lt!==null)if(Array.isArray(Pt))for(let Ht=0,Vt=Ot.length;Ht<Vt;Ht++){let qt=Ot[Ht],kt=Pt[qt.materialIndex],Bt=Math.max(qt.start,zt.start),Jt=Math.min(Lt.count,Math.min(qt.start+qt.count,zt.start+zt.count));for(let Wt=Bt,$t=Jt;Wt<$t;Wt+=3){let sn=Lt.getX(Wt),Qt=Lt.getX(Wt+1),tn=Lt.getX(Wt+2);if(Rt=sa(this,kt,_t,Tt,Ut,Nt,Ft,sn,Qt,tn),Rt)Rt.faceIndex=Math.floor(Wt/3),Rt.face.materialIndex=qt.materialIndex,Mt.push(Rt)}}else{let Ht=Math.max(0,zt.start),Vt=Math.min(Lt.count,zt.start+zt.count);for(let qt=Ht,kt=Vt;qt<kt;qt+=3){let Bt=Lt.getX(qt),Jt=Lt.getX(qt+1),Wt=Lt.getX(qt+2);if(Rt=sa(this,Pt,_t,Tt,Ut,Nt,Ft,Bt,Jt,Wt),Rt)Rt.faceIndex=Math.floor(qt/3),Mt.push(Rt)}}else if(Dt!==void 0)if(Array.isArray(Pt))for(let Ht=0,Vt=Ot.length;Ht<Vt;Ht++){let qt=Ot[Ht],kt=Pt[qt.materialIndex],Bt=Math.max(qt.start,zt.start),Jt=Math.min(Dt.count,Math.min(qt.start+qt.count,zt.start+zt.count));for(let Wt=Bt,$t=Jt;Wt<$t;Wt+=3){let sn=Wt,Qt=Wt+1,tn=Wt+2;if(Rt=sa(this,kt,_t,Tt,Ut,Nt,Ft,sn,Qt,tn),Rt)Rt.faceIndex=Math.floor(Wt/3),Rt.face.materialIndex=qt.materialIndex,Mt.push(Rt)}}else{let Ht=Math.max(0,zt.start),Vt=Math.min(Dt.count,zt.start+zt.count);for(let qt=Ht,kt=Vt;qt<kt;qt+=3){let Bt=qt,Jt=qt+1,Wt=qt+2;if(Rt=sa(this,Pt,_t,Tt,Ut,Nt,Ft,Bt,Jt,Wt),Rt)Rt.faceIndex=Math.floor(qt/3),Mt.push(Rt)}}}}function Lu(_t,Mt,Tt,Rt,It,Pt,Lt,Dt){let Ut;if(Mt.side===1)Ut=Rt.intersectTriangle(Lt,Pt,It,!0,Dt);else Ut=Rt.intersectTriangle(It,Pt,Lt,Mt.side===0,Dt);if(Ut===null)return null;ia.copy(Dt),ia.applyMatrix4(_t.matrixWorld);let Nt=Tt.ray.origin.distanceTo(ia);if(Nt<Tt.near||Nt>Tt.far)return null;return{distance:Nt,point:ia.clone(),object:_t}}function sa(_t,Mt,Tt,Rt,It,Pt,Lt,Dt,Ut,Nt){_t.getVertexPosition(Dt,jr),_t.getVertexPosition(Ut,ta),_t.getVertexPosition(Nt,ea);let Ft=Lu(_t,Mt,Tt,Rt,jr,ta,ea,kl);if(Ft){let Ot=new e;if(Xi.getBarycoord(kl,jr,ta,ea,Ot),It)Ft.uv=Xi.getInterpolatedAttribute(It,Dt,Ut,Nt,Ot,new o);if(Pt)Ft.uv1=Xi.getInterpolatedAttribute(Pt,Dt,Ut,Nt,Ot,new o);if(Lt){if(Ft.normal=Xi.getInterpolatedAttribute(Lt,Dt,Ut,Nt,Ot,new e),Ft.normal.dot(Rt.direction)>0)Ft.normal.multiplyScalar(-1)}let zt={a:Dt,b:Ut,c:Nt,normal:new e,materialIndex:0};Xi.getNormal(jr,ta,ea,zt.normal),Ft.face=zt,Ft.barycoord=Ot}return Ft}class G extends y{constructor(_t=1,Mt=1,Tt=1,Rt=1,It=1,Pt=1){super();this.type="BoxGeometry",this.parameters={width:_t,height:Mt,depth:Tt,widthSegments:Rt,heightSegments:It,depthSegments:Pt};let Lt=this;Rt=Math.floor(Rt),It=Math.floor(It),Pt=Math.floor(Pt);let Dt=[],Ut=[],Nt=[],Ft=[],Ot=0,zt=0;Ht("z","y","x",-1,-1,Tt,Mt,_t,Pt,It,0),Ht("z","y","x",1,-1,Tt,Mt,-_t,Pt,It,1),Ht("x","z","y",1,1,_t,Tt,Mt,Rt,Pt,2),Ht("x","z","y",1,-1,_t,Tt,-Mt,Rt,Pt,3),Ht("x","y","z",1,-1,_t,Mt,Tt,Rt,It,4),Ht("x","y","z",-1,-1,_t,Mt,-Tt,Rt,It,5),this.setIndex(Dt),this.setAttribute("position",new f(Ut,3)),this.setAttribute("normal",new f(Nt,3)),this.setAttribute("uv",new f(Ft,2));function Ht(Vt,qt,kt,Bt,Jt,Wt,$t,sn,Qt,tn,an){let Yt=Wt/Qt,Zt=$t/tn,jt=Wt/2,un=$t/2,fn=sn/2,dn=Qt+1,yn=tn+1,gn=0,bn=0,pn=new e;for(let Pn=0;Pn<yn;Pn++){let Fn=Pn*Zt-un;for(let ti=0;ti<dn;ti++){let ui=ti*Yt-jt;pn[Vt]=ui*Bt,pn[qt]=Fn*Jt,pn[kt]=fn,Ut.push(pn.x,pn.y,pn.z),pn[Vt]=0,pn[qt]=0,pn[kt]=sn>0?1:-1,Nt.push(pn.x,pn.y,pn.z),Ft.push(ti/Qt),Ft.push(1-Pn/tn),gn+=1}}for(let Pn=0;Pn<tn;Pn++)for(let Fn=0;Fn<Qt;Fn++){let ti=Ot+Fn+dn*Pn,ui=Ot+Fn+dn*(Pn+1),Ai=Ot+(Fn+1)+dn*(Pn+1),di=Ot+(Fn+1)+dn*Pn;Dt.push(ti,ui,di),Dt.push(ui,Ai,di),bn+=6}Lt.addGroup(zt,bn,an),zt+=bn,Ot+=gn}}copy(_t){return super.copy(_t),this.parameters=Object.assign({},_t.parameters),this}static fromJSON(_t){return new G(_t.width,_t.height,_t.depth,_t.widthSegments,_t.heightSegments,_t.depthSegments)}}function Us(_t){let Mt={};for(let Tt in _t){Mt[Tt]={};for(let Rt in _t[Tt]){let It=_t[Tt][Rt];if(It&&(It.isColor||It.isMatrix3||It.isMatrix4||It.isVector2||It.isVector3||It.isVector4||It.isTexture||It.isQuaternion))if(It.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Mt[Tt][Rt]=null;else Mt[Tt][Rt]=It.clone();else if(Array.isArray(It))Mt[Tt][Rt]=It.slice();else Mt[Tt][Rt]=It}}return Mt}function Oi(_t){let Mt={};for(let Tt=0;Tt<_t.length;Tt++){let Rt=Us(_t[Tt]);for(let It in Rt)Mt[It]=Rt[It]}return Mt}function Du(_t){let Mt=[];for(let Tt=0;Tt<_t.length;Tt++)Mt.push(_t[Tt].clone());return Mt}function Ko(_t){let Mt=_t.getRenderTarget();if(Mt===null)return _t.outputColorSpace;if(Mt.isXRRenderTarget===!0)return Mt.texture.colorSpace;return l.workingColorSpace}var dt={clone:Us,merge:Oi},Uu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Q extends L{constructor(_t){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uu,this.fragmentShader=Nu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,_t!==void 0)this.setValues(_t)}copy(_t){return super.copy(_t),this.fragmentShader=_t.fragmentShader,this.vertexShader=_t.vertexShader,this.uniforms=Us(_t.uniforms),this.uniformsGroups=Du(_t.uniformsGroups),this.defines=Object.assign({},_t.defines),this.wireframe=_t.wireframe,this.wireframeLinewidth=_t.wireframeLinewidth,this.fog=_t.fog,this.lights=_t.lights,this.clipping=_t.clipping,this.extensions=Object.assign({},_t.extensions),this.glslVersion=_t.glslVersion,this}toJSON(_t){let Mt=super.toJSON(_t);Mt.glslVersion=this.glslVersion,Mt.uniforms={};for(let Rt in this.uniforms){let Pt=this.uniforms[Rt].value;if(Pt&&Pt.isTexture)Mt.uniforms[Rt]={type:"t",value:Pt.toJSON(_t).uuid};else if(Pt&&Pt.isColor)Mt.uniforms[Rt]={type:"c",value:Pt.getHex()};else if(Pt&&Pt.isVector2)Mt.uniforms[Rt]={type:"v2",value:Pt.toArray()};else if(Pt&&Pt.isVector3)Mt.uniforms[Rt]={type:"v3",value:Pt.toArray()};else if(Pt&&Pt.isVector4)Mt.uniforms[Rt]={type:"v4",value:Pt.toArray()};else if(Pt&&Pt.isMatrix3)Mt.uniforms[Rt]={type:"m3",value:Pt.toArray()};else if(Pt&&Pt.isMatrix4)Mt.uniforms[Rt]={type:"m4",value:Pt.toArray()};else Mt.uniforms[Rt]={value:Pt}}if(Object.keys(this.defines).length>0)Mt.defines=this.defines;Mt.vertexShader=this.vertexShader,Mt.fragmentShader=this.fragmentShader,Mt.lights=this.lights,Mt.clipping=this.clipping;let Tt={};for(let Rt in this.extensions)if(this.extensions[Rt]===!0)Tt[Rt]=!0;if(Object.keys(Tt).length>0)Mt.extensions=Tt;return Mt}}class Ia extends g{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new r,this.projectionMatrix=new r,this.projectionMatrixInverse=new r,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(_t,Mt){return super.copy(_t,Mt),this.matrixWorldInverse.copy(_t.matrixWorldInverse),this.projectionMatrix.copy(_t.projectionMatrix),this.projectionMatrixInverse.copy(_t.projectionMatrixInverse),this.coordinateSystem=_t.coordinateSystem,this}getWorldDirection(_t){return super.getWorldDirection(_t).negate()}updateMatrixWorld(_t){super.updateMatrixWorld(_t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(_t,Mt){super.updateWorldMatrix(_t,Mt),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var ys=new e,Hl=new o,Gl=new o;class v extends Ia{constructor(_t=50,Mt=1,Tt=0.1,Rt=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=_t,this.zoom=1,this.near=Tt,this.far=Rt,this.focus=10,this.aspect=Mt,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(_t,Mt){return super.copy(_t,Mt),this.fov=_t.fov,this.zoom=_t.zoom,this.near=_t.near,this.far=_t.far,this.focus=_t.focus,this.aspect=_t.aspect,this.view=_t.view===null?null:Object.assign({},_t.view),this.filmGauge=_t.filmGauge,this.filmOffset=_t.filmOffset,this}setFocalLength(_t){let Mt=0.5*this.getFilmHeight()/_t;this.fov=Ps*2*Math.atan(Mt),this.updateProjectionMatrix()}getFocalLength(){let _t=Math.tan(wr*0.5*this.fov);return 0.5*this.getFilmHeight()/_t}getEffectiveFOV(){return Ps*2*Math.atan(Math.tan(wr*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(_t,Mt,Tt){ys.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Mt.set(ys.x,ys.y).multiplyScalar(-_t/ys.z),ys.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),Tt.set(ys.x,ys.y).multiplyScalar(-_t/ys.z)}getViewSize(_t,Mt){return this.getViewBounds(_t,Hl,Gl),Mt.subVectors(Gl,Hl)}setViewOffset(_t,Mt,Tt,Rt,It,Pt){if(this.aspect=_t/Mt,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=_t,this.view.fullHeight=Mt,this.view.offsetX=Tt,this.view.offsetY=Rt,this.view.width=It,this.view.height=Pt,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let _t=this.near,Mt=_t*Math.tan(wr*0.5*this.fov)/this.zoom,Tt=2*Mt,Rt=this.aspect*Tt,It=-0.5*Rt,Pt=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:Dt,fullHeight:Ut}=Pt;It+=Pt.offsetX*Rt/Dt,Mt-=Pt.offsetY*Tt/Ut,Rt*=Pt.width/Dt,Tt*=Pt.height/Ut}let Lt=this.filmOffset;if(Lt!==0)It+=_t*Lt/this.getFilmWidth();this.projectionMatrix.makePerspective(It,It+Rt,Mt,Mt-Tt,_t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(_t){let Mt=super.toJSON(_t);if(Mt.object.fov=this.fov,Mt.object.zoom=this.zoom,Mt.object.near=this.near,Mt.object.far=this.far,Mt.object.focus=this.focus,Mt.object.aspect=this.aspect,this.view!==null)Mt.object.view=Object.assign({},this.view);return Mt.object.filmGauge=this.filmGauge,Mt.object.filmOffset=this.filmOffset,Mt}}var Ks=-90,Qs=1;class Qo extends g{constructor(_t,Mt,Tt){super();this.type="CubeCamera",this.renderTarget=Tt,this.coordinateSystem=null,this.activeMipmapLevel=0;let Rt=new v(Ks,Qs,_t,Mt);Rt.layers=this.layers,this.add(Rt);let It=new v(Ks,Qs,_t,Mt);It.layers=this.layers,this.add(It);let Pt=new v(Ks,Qs,_t,Mt);Pt.layers=this.layers,this.add(Pt);let Lt=new v(Ks,Qs,_t,Mt);Lt.layers=this.layers,this.add(Lt);let Dt=new v(Ks,Qs,_t,Mt);Dt.layers=this.layers,this.add(Dt);let Ut=new v(Ks,Qs,_t,Mt);Ut.layers=this.layers,this.add(Ut)}updateCoordinateSystem(){let _t=this.coordinateSystem,Mt=this.children.concat(),[Tt,Rt,It,Pt,Lt,Dt]=Mt;for(let Ut of Mt)this.remove(Ut);if(_t===2000)Tt.up.set(0,1,0),Tt.lookAt(1,0,0),Rt.up.set(0,1,0),Rt.lookAt(-1,0,0),It.up.set(0,0,-1),It.lookAt(0,1,0),Pt.up.set(0,0,1),Pt.lookAt(0,-1,0),Lt.up.set(0,1,0),Lt.lookAt(0,0,1),Dt.up.set(0,1,0),Dt.lookAt(0,0,-1);else if(_t===2001)Tt.up.set(0,-1,0),Tt.lookAt(-1,0,0),Rt.up.set(0,-1,0),Rt.lookAt(1,0,0),It.up.set(0,0,1),It.lookAt(0,1,0),Pt.up.set(0,0,-1),Pt.lookAt(0,-1,0),Lt.up.set(0,-1,0),Lt.lookAt(0,0,1),Dt.up.set(0,-1,0),Dt.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+_t);for(let Ut of Mt)this.add(Ut),Ut.updateMatrixWorld()}update(_t,Mt){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:Tt,activeMipmapLevel:Rt}=this;if(this.coordinateSystem!==_t.coordinateSystem)this.coordinateSystem=_t.coordinateSystem,this.updateCoordinateSystem();let[It,Pt,Lt,Dt,Ut,Nt]=this.children,Ft=_t.getRenderTarget(),Ot=_t.getActiveCubeFace(),zt=_t.getActiveMipmapLevel(),Ht=_t.xr.enabled;_t.xr.enabled=!1;let Vt=Tt.texture.generateMipmaps;Tt.texture.generateMipmaps=!1,_t.setRenderTarget(Tt,0,Rt),_t.render(Mt,It),_t.setRenderTarget(Tt,1,Rt),_t.render(Mt,Pt),_t.setRenderTarget(Tt,2,Rt),_t.render(Mt,Lt),_t.setRenderTarget(Tt,3,Rt),_t.render(Mt,Dt),_t.setRenderTarget(Tt,4,Rt),_t.render(Mt,Ut),Tt.texture.generateMipmaps=Vt,_t.setRenderTarget(Tt,5,Rt),_t.render(Mt,Nt),_t.setRenderTarget(Ft,Ot,zt),_t.xr.enabled=Ht,Tt.texture.needsPMREMUpdate=!0}}class Pa extends S{constructor(_t=[],Mt=301,Tt,Rt,It,Pt,Lt,Dt,Ut,Nt){super(_t,Mt,Tt,Rt,It,Pt,Lt,Dt,Ut,Nt);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(_t){this.image=_t}}class jo extends K{constructor(_t=1,Mt={}){super(_t,_t,Mt);this.isWebGLCubeRenderTarget=!0;let Tt={width:_t,height:_t,depth:1},Rt=[Tt,Tt,Tt,Tt,Tt,Tt];this.texture=new Pa(Rt),this._setTextureOptions(Mt),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(_t,Mt){this.texture.type=Mt.type,this.texture.colorSpace=Mt.colorSpace,this.texture.generateMipmaps=Mt.generateMipmaps,this.texture.minFilter=Mt.minFilter,this.texture.magFilter=Mt.magFilter;let Tt={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},Rt=new G(5,5,5),It=new Q({name:"CubemapFromEquirect",uniforms:Us(Tt.uniforms),vertexShader:Tt.vertexShader,fragmentShader:Tt.fragmentShader,side:1,blending:0});It.uniforms.tEquirect.value=Mt;let Pt=new t(Rt,It),Lt=Mt.minFilter;if(Mt.minFilter===1008)Mt.minFilter=1006;return new Qo(1,10,this).update(_t,Pt),Mt.minFilter=Lt,Pt.geometry.dispose(),Pt.material.dispose(),this}clear(_t,Mt=!0,Tt=!0,Rt=!0){let It=_t.getRenderTarget();for(let Pt=0;Pt<6;Pt++)_t.setRenderTarget(this,Pt),_t.clear(Mt,Tt,Rt);_t.setRenderTarget(It)}}class a extends g{constructor(){super();this.isGroup=!0,this.type="Group"}}var Fu={type:"move"};class Fr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new a,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new a,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new e,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new e;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new a,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new e,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new e;return this._grip}dispatchEvent(_t){if(this._targetRay!==null)this._targetRay.dispatchEvent(_t);if(this._grip!==null)this._grip.dispatchEvent(_t);if(this._hand!==null)this._hand.dispatchEvent(_t);return this}connect(_t){if(_t&&_t.hand){let Mt=this._hand;if(Mt)for(let Tt of _t.hand.values())this._getHandJoint(Mt,Tt)}return this.dispatchEvent({type:"connected",data:_t}),this}disconnect(_t){if(this.dispatchEvent({type:"disconnected",data:_t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(_t,Mt,Tt){let Rt=null,It=null,Pt=null,Lt=this._targetRay,Dt=this._grip,Ut=this._hand;if(_t&&Mt.session.visibilityState!=="visible-blurred"){if(Ut&&_t.hand){Pt=!0;for(let Vt of _t.hand.values()){let qt=Mt.getJointPose(Vt,Tt),kt=this._getHandJoint(Ut,Vt);if(qt!==null)kt.matrix.fromArray(qt.transform.matrix),kt.matrix.decompose(kt.position,kt.rotation,kt.scale),kt.matrixWorldNeedsUpdate=!0,kt.jointRadius=qt.radius;kt.visible=qt!==null}let Nt=Ut.joints["index-finger-tip"],Ft=Ut.joints["thumb-tip"],Ot=Nt.position.distanceTo(Ft.position),zt=0.02,Ht=0.005;if(Ut.inputState.pinching&&Ot>zt+Ht)Ut.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:_t.handedness,target:this});else if(!Ut.inputState.pinching&&Ot<=zt-Ht)Ut.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:_t.handedness,target:this})}else if(Dt!==null&&_t.gripSpace){if(It=Mt.getPose(_t.gripSpace,Tt),It!==null){if(Dt.matrix.fromArray(It.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.rotation,Dt.scale),Dt.matrixWorldNeedsUpdate=!0,It.linearVelocity)Dt.hasLinearVelocity=!0,Dt.linearVelocity.copy(It.linearVelocity);else Dt.hasLinearVelocity=!1;if(It.angularVelocity)Dt.hasAngularVelocity=!0,Dt.angularVelocity.copy(It.angularVelocity);else Dt.hasAngularVelocity=!1}}if(Lt!==null){if(Rt=Mt.getPose(_t.targetRaySpace,Tt),Rt===null&&It!==null)Rt=It;if(Rt!==null){if(Lt.matrix.fromArray(Rt.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.rotation,Lt.scale),Lt.matrixWorldNeedsUpdate=!0,Rt.linearVelocity)Lt.hasLinearVelocity=!0,Lt.linearVelocity.copy(Rt.linearVelocity);else Lt.hasLinearVelocity=!1;if(Rt.angularVelocity)Lt.hasAngularVelocity=!0,Lt.angularVelocity.copy(Rt.angularVelocity);else Lt.hasAngularVelocity=!1;this.dispatchEvent(Fu)}}}if(Lt!==null)Lt.visible=Rt!==null;if(Dt!==null)Dt.visible=It!==null;if(Ut!==null)Ut.visible=Pt!==null;return this}_getHandJoint(_t,Mt){if(_t.joints[Mt.jointName]===void 0){let Tt=new a;Tt.matrixAutoUpdate=!1,Tt.visible=!1,_t.joints[Mt.jointName]=Tt,_t.add(Tt)}return _t.joints[Mt.jointName]}}class Le{constructor(_t,Mt=1,Tt=1000){this.isFog=!0,this.name="",this.color=new n(_t),this.near=Mt,this.far=Tt}clone(){return new Le(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class et extends g{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new es,this.environmentIntensity=1,this.environmentRotation=new es,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(_t,Mt){if(super.copy(_t,Mt),_t.background!==null)this.background=_t.background.clone();if(_t.environment!==null)this.environment=_t.environment.clone();if(_t.fog!==null)this.fog=_t.fog.clone();if(this.backgroundBlurriness=_t.backgroundBlurriness,this.backgroundIntensity=_t.backgroundIntensity,this.backgroundRotation.copy(_t.backgroundRotation),this.environmentIntensity=_t.environmentIntensity,this.environmentRotation.copy(_t.environmentRotation),_t.overrideMaterial!==null)this.overrideMaterial=_t.overrideMaterial.clone();return this.matrixAutoUpdate=_t.matrixAutoUpdate,this}toJSON(_t){let Mt=super.toJSON(_t);if(this.fog!==null)Mt.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)Mt.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)Mt.object.backgroundIntensity=this.backgroundIntensity;if(Mt.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)Mt.object.environmentIntensity=this.environmentIntensity;return Mt.object.environmentRotation=this.environmentRotation.toArray(),Mt}}class Ne{constructor(_t,Mt){this.isInterleavedBuffer=!0,this.array=_t,this.stride=Mt,this.count=_t!==void 0?_t.length/Mt:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=ts()}onUploadCallback(){}set needsUpdate(_t){if(_t===!0)this.version++}setUsage(_t){return this.usage=_t,this}addUpdateRange(_t,Mt){this.updateRanges.push({start:_t,count:Mt})}clearUpdateRanges(){this.updateRanges.length=0}copy(_t){return this.array=new _t.array.constructor(_t.array),this.count=_t.count,this.stride=_t.stride,this.usage=_t.usage,this}copyAt(_t,Mt,Tt){_t*=this.stride,Tt*=Mt.stride;for(let Rt=0,It=this.stride;Rt<It;Rt++)this.array[_t+Rt]=Mt.array[Tt+Rt];return this}set(_t,Mt=0){return this.array.set(_t,Mt),this}clone(_t){if(_t.arrayBuffers===void 0)_t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=ts();if(_t.arrayBuffers[this.array.buffer._uuid]===void 0)_t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let Mt=new this.array.constructor(_t.arrayBuffers[this.array.buffer._uuid]),Tt=new this.constructor(Mt,this.stride);return Tt.setUsage(this.usage),Tt}onUpload(_t){return this.onUploadCallback=_t,this}toJSON(_t){if(_t.arrayBuffers===void 0)_t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=ts();if(_t.arrayBuffers[this.array.buffer._uuid]===void 0)_t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var zi=new e;class de{constructor(_t,Mt,Tt,Rt=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=_t,this.itemSize=Mt,this.offset=Tt,this.normalized=Rt}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(_t){this.data.needsUpdate=_t}applyMatrix4(_t){for(let Mt=0,Tt=this.data.count;Mt<Tt;Mt++)zi.fromBufferAttribute(this,Mt),zi.applyMatrix4(_t),this.setXYZ(Mt,zi.x,zi.y,zi.z);return this}applyNormalMatrix(_t){for(let Mt=0,Tt=this.count;Mt<Tt;Mt++)zi.fromBufferAttribute(this,Mt),zi.applyNormalMatrix(_t),this.setXYZ(Mt,zi.x,zi.y,zi.z);return this}transformDirection(_t){for(let Mt=0,Tt=this.count;Mt<Tt;Mt++)zi.fromBufferAttribute(this,Mt),zi.transformDirection(_t),this.setXYZ(Mt,zi.x,zi.y,zi.z);return this}getComponent(_t,Mt){let Tt=this.array[_t*this.data.stride+this.offset+Mt];if(this.normalized)Tt=ji(Tt,this.array);return Tt}setComponent(_t,Mt,Tt){if(this.normalized)Tt=pi(Tt,this.array);return this.data.array[_t*this.data.stride+this.offset+Mt]=Tt,this}setX(_t,Mt){if(this.normalized)Mt=pi(Mt,this.array);return this.data.array[_t*this.data.stride+this.offset]=Mt,this}setY(_t,Mt){if(this.normalized)Mt=pi(Mt,this.array);return this.data.array[_t*this.data.stride+this.offset+1]=Mt,this}setZ(_t,Mt){if(this.normalized)Mt=pi(Mt,this.array);return this.data.array[_t*this.data.stride+this.offset+2]=Mt,this}setW(_t,Mt){if(this.normalized)Mt=pi(Mt,this.array);return this.data.array[_t*this.data.stride+this.offset+3]=Mt,this}getX(_t){let Mt=this.data.array[_t*this.data.stride+this.offset];if(this.normalized)Mt=ji(Mt,this.array);return Mt}getY(_t){let Mt=this.data.array[_t*this.data.stride+this.offset+1];if(this.normalized)Mt=ji(Mt,this.array);return Mt}getZ(_t){let Mt=this.data.array[_t*this.data.stride+this.offset+2];if(this.normalized)Mt=ji(Mt,this.array);return Mt}getW(_t){let Mt=this.data.array[_t*this.data.stride+this.offset+3];if(this.normalized)Mt=ji(Mt,this.array);return Mt}setXY(_t,Mt,Tt){if(_t=_t*this.data.stride+this.offset,this.normalized)Mt=pi(Mt,this.array),Tt=pi(Tt,this.array);return this.data.array[_t+0]=Mt,this.data.array[_t+1]=Tt,this}setXYZ(_t,Mt,Tt,Rt){if(_t=_t*this.data.stride+this.offset,this.normalized)Mt=pi(Mt,this.array),Tt=pi(Tt,this.array),Rt=pi(Rt,this.array);return this.data.array[_t+0]=Mt,this.data.array[_t+1]=Tt,this.data.array[_t+2]=Rt,this}setXYZW(_t,Mt,Tt,Rt,It){if(_t=_t*this.data.stride+this.offset,this.normalized)Mt=pi(Mt,this.array),Tt=pi(Tt,this.array),Rt=pi(Rt,this.array),It=pi(It,this.array);return this.data.array[_t+0]=Mt,this.data.array[_t+1]=Tt,this.data.array[_t+2]=Rt,this.data.array[_t+3]=It,this}clone(_t){if(_t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Mt=[];for(let Tt=0;Tt<this.count;Tt++){let Rt=Tt*this.data.stride+this.offset;for(let It=0;It<this.itemSize;It++)Mt.push(this.data.array[Rt+It])}return new b(new this.array.constructor(Mt),this.itemSize,this.normalized)}else{if(_t.interleavedBuffers===void 0)_t.interleavedBuffers={};if(_t.interleavedBuffers[this.data.uuid]===void 0)_t.interleavedBuffers[this.data.uuid]=this.data.clone(_t);return new de(_t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(_t){if(_t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Mt=[];for(let Tt=0;Tt<this.count;Tt++){let Rt=Tt*this.data.stride+this.offset;for(let It=0;It<this.itemSize;It++)Mt.push(this.data.array[Rt+It])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Mt,normalized:this.normalized}}else{if(_t.interleavedBuffers===void 0)_t.interleavedBuffers={};if(_t.interleavedBuffers[this.data.uuid]===void 0)_t.interleavedBuffers[this.data.uuid]=this.data.toJSON(_t);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}class Fe extends L{constructor(_t){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new n(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(_t)}copy(_t){return super.copy(_t),this.color.copy(_t.color),this.map=_t.map,this.alphaMap=_t.alphaMap,this.rotation=_t.rotation,this.sizeAttenuation=_t.sizeAttenuation,this.fog=_t.fog,this}}var js,yr=new e,tr=new e,er=new e,nr=new o,Mr=new o,rh=new r,ra=new e,Sr=new e,aa=new e,Vl=new o,lo=new o,Wl=new o;class tt extends g{constructor(_t=new Fe){super();if(this.isSprite=!0,this.type="Sprite",js===void 0){js=new y;let Mt=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),Tt=new Ne(Mt,5);js.setIndex([0,1,2,0,2,3]),js.setAttribute("position",new de(Tt,3,0,!1)),js.setAttribute("uv",new de(Tt,2,3,!1))}this.geometry=js,this.material=_t,this.center=new o(0.5,0.5),this.count=1}raycast(_t,Mt){if(_t.camera===null)console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(tr.setFromMatrixScale(this.matrixWorld),rh.copy(_t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(_t.camera.matrixWorldInverse,this.matrixWorld),er.setFromMatrixPosition(this.modelViewMatrix),_t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)tr.multiplyScalar(-er.z);let Tt=this.material.rotation,Rt,It;if(Tt!==0)It=Math.cos(Tt),Rt=Math.sin(Tt);let Pt=this.center;oa(ra.set(-0.5,-0.5,0),er,Pt,tr,Rt,It),oa(Sr.set(0.5,-0.5,0),er,Pt,tr,Rt,It),oa(aa.set(0.5,0.5,0),er,Pt,tr,Rt,It),Vl.set(0,0),lo.set(1,0),Wl.set(1,1);let Lt=_t.ray.intersectTriangle(ra,Sr,aa,!1,yr);if(Lt===null){if(oa(Sr.set(-0.5,0.5,0),er,Pt,tr,Rt,It),lo.set(0,1),Lt=_t.ray.intersectTriangle(ra,aa,Sr,!1,yr),Lt===null)return}let Dt=_t.ray.origin.distanceTo(yr);if(Dt<_t.near||Dt>_t.far)return;Mt.push({distance:Dt,point:yr.clone(),uv:Xi.getInterpolation(yr,ra,Sr,aa,Vl,lo,Wl,new o),face:null,object:this})}copy(_t,Mt){if(super.copy(_t,Mt),_t.center!==void 0)this.center.copy(_t.center);return this.material=_t.material,this}}function oa(_t,Mt,Tt,Rt,It,Pt){if(nr.subVectors(_t,Tt).addScalar(0.5).multiply(Rt),It!==void 0)Mr.x=Pt*nr.x-It*nr.y,Mr.y=It*nr.x+Pt*nr.y;else Mr.copy(nr);_t.copy(Mt),_t.x+=Mr.x,_t.y+=Mr.y,_t.applyMatrix4(rh)}var Xl=new e,ql=new d,Yl=new d,Ou=new e,Zl=new r,la=new e,co=new O,Jl=new r,ho=new Ds;class ut extends t{constructor(_t,Mt){super(_t,Mt);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new r,this.bindMatrixInverse=new r,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let _t=this.geometry;if(this.boundingBox===null)this.boundingBox=new z;this.boundingBox.makeEmpty();let Mt=_t.getAttribute("position");for(let Tt=0;Tt<Mt.count;Tt++)this.getVertexPosition(Tt,la),this.boundingBox.expandByPoint(la)}computeBoundingSphere(){let _t=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new O;this.boundingSphere.makeEmpty();let Mt=_t.getAttribute("position");for(let Tt=0;Tt<Mt.count;Tt++)this.getVertexPosition(Tt,la),this.boundingSphere.expandByPoint(la)}copy(_t,Mt){if(super.copy(_t,Mt),this.bindMode=_t.bindMode,this.bindMatrix.copy(_t.bindMatrix),this.bindMatrixInverse.copy(_t.bindMatrixInverse),this.skeleton=_t.skeleton,_t.boundingBox!==null)this.boundingBox=_t.boundingBox.clone();if(_t.boundingSphere!==null)this.boundingSphere=_t.boundingSphere.clone();return this}raycast(_t,Mt){let Tt=this.material,Rt=this.matrixWorld;if(Tt===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(co.copy(this.boundingSphere),co.applyMatrix4(Rt),_t.ray.intersectsSphere(co)===!1)return;if(Jl.copy(Rt).invert(),ho.copy(_t.ray).applyMatrix4(Jl),this.boundingBox!==null){if(ho.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(_t,Mt,ho)}getVertexPosition(_t,Mt){return super.getVertexPosition(_t,Mt),this.applyBoneTransform(_t,Mt),Mt}bind(_t,Mt){if(this.skeleton=_t,Mt===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),Mt=this.matrixWorld;this.bindMatrix.copy(Mt),this.bindMatrixInverse.copy(Mt).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let _t=new d,Mt=this.geometry.attributes.skinWeight;for(let Tt=0,Rt=Mt.count;Tt<Rt;Tt++){_t.fromBufferAttribute(Mt,Tt);let It=1/_t.manhattanLength();if(It!==1/0)_t.multiplyScalar(It);else _t.set(1,0,0,0);Mt.setXYZW(Tt,_t.x,_t.y,_t.z,_t.w)}}updateMatrixWorld(_t){if(super.updateMatrixWorld(_t),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(_t,Mt){let Tt=this.skeleton,Rt=this.geometry;ql.fromBufferAttribute(Rt.attributes.skinIndex,_t),Yl.fromBufferAttribute(Rt.attributes.skinWeight,_t),Xl.copy(Mt).applyMatrix4(this.bindMatrix),Mt.set(0,0,0);for(let It=0;It<4;It++){let Pt=Yl.getComponent(It);if(Pt!==0){let Lt=ql.getComponent(It);Zl.multiplyMatrices(Tt.bones[Lt].matrixWorld,Tt.boneInverses[Lt]),Mt.addScaledVector(Ou.copy(Xl).applyMatrix4(Zl),Pt)}}return Mt.applyMatrix4(this.bindMatrixInverse)}}class nt extends g{constructor(){super();this.isBone=!0,this.type="Bone"}}class we extends S{constructor(_t=null,Mt=1,Tt=1,Rt,It,Pt,Lt,Dt,Ut=1003,Nt=1003,Ft,Ot){super(null,Pt,Lt,Dt,Ut,Nt,Rt,It,Ft,Ot);this.isDataTexture=!0,this.image={data:_t,width:Mt,height:Tt},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var $l=new r,Bu=new r;class it{constructor(_t=[],Mt=[]){this.uuid=ts(),this.bones=_t.slice(0),this.boneInverses=Mt,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let _t=this.bones,Mt=this.boneInverses;if(this.boneMatrices=new Float32Array(_t.length*16),Mt.length===0)this.calculateInverses();else if(_t.length!==Mt.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let Tt=0,Rt=this.bones.length;Tt<Rt;Tt++)this.boneInverses.push(new r)}}calculateInverses(){this.boneInverses.length=0;for(let _t=0,Mt=this.bones.length;_t<Mt;_t++){let Tt=new r;if(this.bones[_t])Tt.copy(this.bones[_t].matrixWorld).invert();this.boneInverses.push(Tt)}}pose(){for(let _t=0,Mt=this.bones.length;_t<Mt;_t++){let Tt=this.bones[_t];if(Tt)Tt.matrixWorld.copy(this.boneInverses[_t]).invert()}for(let _t=0,Mt=this.bones.length;_t<Mt;_t++){let Tt=this.bones[_t];if(Tt){if(Tt.parent&&Tt.parent.isBone)Tt.matrix.copy(Tt.parent.matrixWorld).invert(),Tt.matrix.multiply(Tt.matrixWorld);else Tt.matrix.copy(Tt.matrixWorld);Tt.matrix.decompose(Tt.position,Tt.quaternion,Tt.scale)}}}update(){let _t=this.bones,Mt=this.boneInverses,Tt=this.boneMatrices,Rt=this.boneTexture;for(let It=0,Pt=_t.length;It<Pt;It++){let Lt=_t[It]?_t[It].matrixWorld:Bu;$l.multiplyMatrices(Lt,Mt[It]),$l.toArray(Tt,It*16)}if(Rt!==null)Rt.needsUpdate=!0}clone(){return new it(this.bones,this.boneInverses)}computeBoneTexture(){let _t=Math.sqrt(this.bones.length*4);_t=Math.ceil(_t/4)*4,_t=Math.max(_t,4);let Mt=new Float32Array(_t*_t*4);Mt.set(this.boneMatrices);let Tt=new we(Mt,_t,_t,1023,1015);return Tt.needsUpdate=!0,this.boneMatrices=Mt,this.boneTexture=Tt,this}getBoneByName(_t){for(let Mt=0,Tt=this.bones.length;Mt<Tt;Mt++){let Rt=this.bones[Mt];if(Rt.name===_t)return Rt}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null}fromJSON(_t,Mt){this.uuid=_t.uuid;for(let Tt=0,Rt=_t.bones.length;Tt<Rt;Tt++){let It=_t.bones[Tt],Pt=Mt[It];if(Pt===void 0)console.warn("THREE.Skeleton: No bone found with UUID:",It),Pt=new nt;this.bones.push(Pt),this.boneInverses.push(new r().fromArray(_t.boneInverses[Tt]))}return this.init(),this}toJSON(){let _t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};_t.uuid=this.uuid;let Mt=this.bones,Tt=this.boneInverses;for(let Rt=0,It=Mt.length;Rt<It;Rt++){let Pt=Mt[Rt];_t.bones.push(Pt.uuid);let Lt=Tt[Rt];_t.boneInverses.push(Lt.toArray())}return _t}}class xe extends b{constructor(_t,Mt,Tt,Rt=1){super(_t,Mt,Tt);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=Rt}copy(_t){return super.copy(_t),this.meshPerAttribute=_t.meshPerAttribute,this}toJSON(){let _t=super.toJSON();return _t.meshPerAttribute=this.meshPerAttribute,_t.isInstancedBufferAttribute=!0,_t}}var ir=new r,Kl=new r,ca=[],Ql=new z,zu=new r,br=new t,Er=new O;class I extends t{constructor(_t,Mt,Tt){super(_t,Mt);this.isInstancedMesh=!0,this.instanceMatrix=new xe(new Float32Array(Tt*16),16),this.instanceColor=null,this.morphTexture=null,this.count=Tt,this.boundingBox=null,this.boundingSphere=null;for(let Rt=0;Rt<Tt;Rt++)this.setMatrixAt(Rt,zu)}computeBoundingBox(){let _t=this.geometry,Mt=this.count;if(this.boundingBox===null)this.boundingBox=new z;if(_t.boundingBox===null)_t.computeBoundingBox();this.boundingBox.makeEmpty();for(let Tt=0;Tt<Mt;Tt++)this.getMatrixAt(Tt,ir),Ql.copy(_t.boundingBox).applyMatrix4(ir),this.boundingBox.union(Ql)}computeBoundingSphere(){let _t=this.geometry,Mt=this.count;if(this.boundingSphere===null)this.boundingSphere=new O;if(_t.boundingSphere===null)_t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let Tt=0;Tt<Mt;Tt++)this.getMatrixAt(Tt,ir),Er.copy(_t.boundingSphere).applyMatrix4(ir),this.boundingSphere.union(Er)}copy(_t,Mt){if(super.copy(_t,Mt),this.instanceMatrix.copy(_t.instanceMatrix),_t.morphTexture!==null)this.morphTexture=_t.morphTexture.clone();if(_t.instanceColor!==null)this.instanceColor=_t.instanceColor.clone();if(this.count=_t.count,_t.boundingBox!==null)this.boundingBox=_t.boundingBox.clone();if(_t.boundingSphere!==null)this.boundingSphere=_t.boundingSphere.clone();return this}getColorAt(_t,Mt){Mt.fromArray(this.instanceColor.array,_t*3)}getMatrixAt(_t,Mt){Mt.fromArray(this.instanceMatrix.array,_t*16)}getMorphAt(_t,Mt){let Tt=Mt.morphTargetInfluences,Rt=this.morphTexture.source.data.data,It=Tt.length+1,Pt=_t*It+1;for(let Lt=0;Lt<Tt.length;Lt++)Tt[Lt]=Rt[Pt+Lt]}raycast(_t,Mt){let Tt=this.matrixWorld,Rt=this.count;if(br.geometry=this.geometry,br.material=this.material,br.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Er.copy(this.boundingSphere),Er.applyMatrix4(Tt),_t.ray.intersectsSphere(Er)===!1)return;for(let It=0;It<Rt;It++){this.getMatrixAt(It,ir),Kl.multiplyMatrices(Tt,ir),br.matrixWorld=Kl,br.raycast(_t,ca);for(let Pt=0,Lt=ca.length;Pt<Lt;Pt++){let Dt=ca[Pt];Dt.instanceId=It,Dt.object=this,Mt.push(Dt)}ca.length=0}}setColorAt(_t,Mt){if(this.instanceColor===null)this.instanceColor=new xe(new Float32Array(this.instanceMatrix.count*3).fill(1),3);Mt.toArray(this.instanceColor.array,_t*3)}setMatrixAt(_t,Mt){Mt.toArray(this.instanceMatrix.array,_t*16)}setMorphAt(_t,Mt){let Tt=Mt.morphTargetInfluences,Rt=Tt.length+1;if(this.morphTexture===null)this.morphTexture=new we(new Float32Array(Rt*this.count),Rt,this.count,1028,1015);let It=this.morphTexture.source.data.data,Pt=0;for(let Ut=0;Ut<Tt.length;Ut++)Pt+=Tt[Ut];let Lt=this.geometry.morphTargetsRelative?1:1-Pt,Dt=Rt*_t;It[Dt]=Lt,It.set(Tt,Dt+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var uo=new e,ku=new e,Hu=new ai;class j{constructor(_t=new e(1,0,0),Mt=0){this.isPlane=!0,this.normal=_t,this.constant=Mt}set(_t,Mt){return this.normal.copy(_t),this.constant=Mt,this}setComponents(_t,Mt,Tt,Rt){return this.normal.set(_t,Mt,Tt),this.constant=Rt,this}setFromNormalAndCoplanarPoint(_t,Mt){return this.normal.copy(_t),this.constant=-Mt.dot(this.normal),this}setFromCoplanarPoints(_t,Mt,Tt){let Rt=uo.subVectors(Tt,Mt).cross(ku.subVectors(_t,Mt)).normalize();return this.setFromNormalAndCoplanarPoint(Rt,_t),this}copy(_t){return this.normal.copy(_t.normal),this.constant=_t.constant,this}normalize(){let _t=1/this.normal.length();return this.normal.multiplyScalar(_t),this.constant*=_t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(_t){return this.normal.dot(_t)+this.constant}distanceToSphere(_t){return this.distanceToPoint(_t.center)-_t.radius}projectPoint(_t,Mt){return Mt.copy(_t).addScaledVector(this.normal,-this.distanceToPoint(_t))}intersectLine(_t,Mt){let Tt=_t.delta(uo),Rt=this.normal.dot(Tt);if(Rt===0){if(this.distanceToPoint(_t.start)===0)return Mt.copy(_t.start);return null}let It=-(_t.start.dot(this.normal)+this.constant)/Rt;if(It<0||It>1)return null;return Mt.copy(_t.start).addScaledVector(Tt,It)}intersectsLine(_t){let Mt=this.distanceToPoint(_t.start),Tt=this.distanceToPoint(_t.end);return Mt<0&&Tt>0||Tt<0&&Mt>0}intersectsBox(_t){return _t.intersectsPlane(this)}intersectsSphere(_t){return _t.intersectsPlane(this)}coplanarPoint(_t){return _t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(_t,Mt){let Tt=Mt||Hu.getNormalMatrix(_t),Rt=this.coplanarPoint(uo).applyMatrix4(_t),It=this.normal.applyMatrix3(Tt).normalize();return this.constant=-Rt.dot(It),this}translate(_t){return this.constant-=_t.dot(this.normal),this}equals(_t){return _t.normal.equals(this.normal)&&_t.constant===this.constant}clone(){return new this.constructor().copy(this)}}var Is=new O,Gu=new o(0.5,0.5),ha=new e;class Or{constructor(_t=new j,Mt=new j,Tt=new j,Rt=new j,It=new j,Pt=new j){this.planes=[_t,Mt,Tt,Rt,It,Pt]}set(_t,Mt,Tt,Rt,It,Pt){let Lt=this.planes;return Lt[0].copy(_t),Lt[1].copy(Mt),Lt[2].copy(Tt),Lt[3].copy(Rt),Lt[4].copy(It),Lt[5].copy(Pt),this}copy(_t){let Mt=this.planes;for(let Tt=0;Tt<6;Tt++)Mt[Tt].copy(_t.planes[Tt]);return this}setFromProjectionMatrix(_t,Mt=2000,Tt=!1){let Rt=this.planes,It=_t.elements,Pt=It[0],Lt=It[1],Dt=It[2],Ut=It[3],Nt=It[4],Ft=It[5],Ot=It[6],zt=It[7],Ht=It[8],Vt=It[9],qt=It[10],kt=It[11],Bt=It[12],Jt=It[13],Wt=It[14],$t=It[15];if(Rt[0].setComponents(Ut-Pt,zt-Nt,kt-Ht,$t-Bt).normalize(),Rt[1].setComponents(Ut+Pt,zt+Nt,kt+Ht,$t+Bt).normalize(),Rt[2].setComponents(Ut+Lt,zt+Ft,kt+Vt,$t+Jt).normalize(),Rt[3].setComponents(Ut-Lt,zt-Ft,kt-Vt,$t-Jt).normalize(),Tt)Rt[4].setComponents(Dt,Ot,qt,Wt).normalize(),Rt[5].setComponents(Ut-Dt,zt-Ot,kt-qt,$t-Wt).normalize();else if(Rt[4].setComponents(Ut-Dt,zt-Ot,kt-qt,$t-Wt).normalize(),Mt===2000)Rt[5].setComponents(Ut+Dt,zt+Ot,kt+qt,$t+Wt).normalize();else if(Mt===2001)Rt[5].setComponents(Dt,Ot,qt,Wt).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Mt);return this}intersectsObject(_t){if(_t.boundingSphere!==void 0){if(_t.boundingSphere===null)_t.computeBoundingSphere();Is.copy(_t.boundingSphere).applyMatrix4(_t.matrixWorld)}else{let Mt=_t.geometry;if(Mt.boundingSphere===null)Mt.computeBoundingSphere();Is.copy(Mt.boundingSphere).applyMatrix4(_t.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(_t){Is.center.set(0,0,0);let Mt=Gu.distanceTo(_t.center);return Is.radius=0.7071067811865476+Mt,Is.applyMatrix4(_t.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(_t){let Mt=this.planes,Tt=_t.center,Rt=-_t.radius;for(let It=0;It<6;It++)if(Mt[It].distanceToPoint(Tt)<Rt)return!1;return!0}intersectsBox(_t){let Mt=this.planes;for(let Tt=0;Tt<6;Tt++){let Rt=Mt[Tt];if(ha.x=Rt.normal.x>0?_t.max.x:_t.min.x,ha.y=Rt.normal.y>0?_t.max.y:_t.min.y,ha.z=Rt.normal.z>0?_t.max.z:_t.min.z,Rt.distanceToPoint(ha)<0)return!1}return!0}containsPoint(_t){let Mt=this.planes;for(let Tt=0;Tt<6;Tt++)if(Mt[Tt].distanceToPoint(_t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ot extends L{constructor(_t){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new n(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(_t)}copy(_t){return super.copy(_t),this.color.copy(_t.color),this.map=_t.map,this.linewidth=_t.linewidth,this.linecap=_t.linecap,this.linejoin=_t.linejoin,this.fog=_t.fog,this}}var ga=new e,_a=new e,jl=new r,Tr=new Ds,ua=new O,fo=new e,tc=new e;class Oe extends g{constructor(_t=new y,Mt=new ot){super();this.isLine=!0,this.type="Line",this.geometry=_t,this.material=Mt,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(_t,Mt){return super.copy(_t,Mt),this.material=Array.isArray(_t.material)?_t.material.slice():_t.material,this.geometry=_t.geometry,this}computeLineDistances(){let _t=this.geometry;if(_t.index===null){let Mt=_t.attributes.position,Tt=[0];for(let Rt=1,It=Mt.count;Rt<It;Rt++)ga.fromBufferAttribute(Mt,Rt-1),_a.fromBufferAttribute(Mt,Rt),Tt[Rt]=Tt[Rt-1],Tt[Rt]+=ga.distanceTo(_a);_t.setAttribute("lineDistance",new f(Tt,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(_t,Mt){let Tt=this.geometry,Rt=this.matrixWorld,It=_t.params.Line.threshold,Pt=Tt.drawRange;if(Tt.boundingSphere===null)Tt.computeBoundingSphere();if(ua.copy(Tt.boundingSphere),ua.applyMatrix4(Rt),ua.radius+=It,_t.ray.intersectsSphere(ua)===!1)return;jl.copy(Rt).invert(),Tr.copy(_t.ray).applyMatrix4(jl);let Lt=It/((this.scale.x+this.scale.y+this.scale.z)/3),Dt=Lt*Lt,Ut=this.isLineSegments?2:1,Nt=Tt.index,Ot=Tt.attributes.position;if(Nt!==null){let zt=Math.max(0,Pt.start),Ht=Math.min(Nt.count,Pt.start+Pt.count);for(let Vt=zt,qt=Ht-1;Vt<qt;Vt+=Ut){let kt=Nt.getX(Vt),Bt=Nt.getX(Vt+1),Jt=da(this,_t,Tr,Dt,kt,Bt,Vt);if(Jt)Mt.push(Jt)}if(this.isLineLoop){let Vt=Nt.getX(Ht-1),qt=Nt.getX(zt),kt=da(this,_t,Tr,Dt,Vt,qt,Ht-1);if(kt)Mt.push(kt)}}else{let zt=Math.max(0,Pt.start),Ht=Math.min(Ot.count,Pt.start+Pt.count);for(let Vt=zt,qt=Ht-1;Vt<qt;Vt+=Ut){let kt=da(this,_t,Tr,Dt,Vt,Vt+1,Vt);if(kt)Mt.push(kt)}if(this.isLineLoop){let Vt=da(this,_t,Tr,Dt,Ht-1,zt,Ht-1);if(Vt)Mt.push(Vt)}}}updateMorphTargets(){let Mt=this.geometry.morphAttributes,Tt=Object.keys(Mt);if(Tt.length>0){let Rt=Mt[Tt[0]];if(Rt!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let It=0,Pt=Rt.length;It<Pt;It++){let Lt=Rt[It].name||String(It);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Lt]=It}}}}}function da(_t,Mt,Tt,Rt,It,Pt,Lt){let Dt=_t.geometry.attributes.position;if(ga.fromBufferAttribute(Dt,It),_a.fromBufferAttribute(Dt,Pt),Tt.distanceSqToSegment(ga,_a,fo,tc)>Rt)return;fo.applyMatrix4(_t.matrixWorld);let Nt=Mt.ray.origin.distanceTo(fo);if(Nt<Mt.near||Nt>Mt.far)return;return{distance:Nt,point:tc.clone().applyMatrix4(_t.matrixWorld),index:Lt,face:null,faceIndex:null,barycoord:null,object:_t}}var ec=new e,nc=new e;class ht extends Oe{constructor(_t,Mt){super(_t,Mt);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let _t=this.geometry;if(_t.index===null){let Mt=_t.attributes.position,Tt=[];for(let Rt=0,It=Mt.count;Rt<It;Rt+=2)ec.fromBufferAttribute(Mt,Rt),nc.fromBufferAttribute(Mt,Rt+1),Tt[Rt]=Rt===0?0:Tt[Rt-1],Tt[Rt+1]=Tt[Rt]+ec.distanceTo(nc);_t.setAttribute("lineDistance",new f(Tt,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class pt extends Oe{constructor(_t,Mt){super(_t,Mt);this.isLineLoop=!0,this.type="LineLoop"}}class U extends L{constructor(_t){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new n(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(_t)}copy(_t){return super.copy(_t),this.color.copy(_t.color),this.map=_t.map,this.alphaMap=_t.alphaMap,this.size=_t.size,this.sizeAttenuation=_t.sizeAttenuation,this.fog=_t.fog,this}}var ic=new r,_o=new Ds,fa=new O,pa=new e;class V extends g{constructor(_t=new y,Mt=new U){super();this.isPoints=!0,this.type="Points",this.geometry=_t,this.material=Mt,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(_t,Mt){return super.copy(_t,Mt),this.material=Array.isArray(_t.material)?_t.material.slice():_t.material,this.geometry=_t.geometry,this}raycast(_t,Mt){let Tt=this.geometry,Rt=this.matrixWorld,It=_t.params.Points.threshold,Pt=Tt.drawRange;if(Tt.boundingSphere===null)Tt.computeBoundingSphere();if(fa.copy(Tt.boundingSphere),fa.applyMatrix4(Rt),fa.radius+=It,_t.ray.intersectsSphere(fa)===!1)return;ic.copy(Rt).invert(),_o.copy(_t.ray).applyMatrix4(ic);let Lt=It/((this.scale.x+this.scale.y+this.scale.z)/3),Dt=Lt*Lt,Ut=Tt.index,Ft=Tt.attributes.position;if(Ut!==null){let Ot=Math.max(0,Pt.start),zt=Math.min(Ut.count,Pt.start+Pt.count);for(let Ht=Ot,Vt=zt;Ht<Vt;Ht++){let qt=Ut.getX(Ht);pa.fromBufferAttribute(Ft,qt),sc(pa,qt,Dt,Rt,_t,Mt,this)}}else{let Ot=Math.max(0,Pt.start),zt=Math.min(Ft.count,Pt.start+Pt.count);for(let Ht=Ot,Vt=zt;Ht<Vt;Ht++)pa.fromBufferAttribute(Ft,Ht),sc(pa,Ht,Dt,Rt,_t,Mt,this)}}updateMorphTargets(){let Mt=this.geometry.morphAttributes,Tt=Object.keys(Mt);if(Tt.length>0){let Rt=Mt[Tt[0]];if(Rt!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let It=0,Pt=Rt.length;It<Pt;It++){let Lt=Rt[It].name||String(It);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Lt]=It}}}}}function sc(_t,Mt,Tt,Rt,It,Pt,Lt){let Dt=_o.distanceSqToPoint(_t);if(Dt<Tt){let Ut=new e;_o.closestPointToPoint(_t,Ut),Ut.applyMatrix4(Rt);let Nt=It.ray.origin.distanceTo(Ut);if(Nt<It.near||Nt>It.far)return;Pt.push({distance:Nt,distanceToRay:Math.sqrt(Dt),point:Ut,index:Mt,face:null,faceIndex:null,barycoord:null,object:Lt})}}class Se extends S{constructor(_t,Mt,Tt,Rt,It,Pt,Lt,Dt,Ut,Nt,Ft,Ot){super(null,Pt,Lt,Dt,Ut,Nt,Rt,It,Ft,Ot);this.isCompressedTexture=!0,this.image={width:Mt,height:Tt},this.mipmaps=_t,this.flipY=!1,this.generateMipmaps=!1}}class ft extends Se{constructor(_t,Mt,Tt,Rt,It,Pt){super(_t,Mt,Tt,It,Pt);this.isCompressedArrayTexture=!0,this.image.depth=Rt,this.wrapR=1001,this.layerUpdates=new Set}addLayerUpdate(_t){this.layerUpdates.add(_t)}clearLayerUpdates(){this.layerUpdates.clear()}}class mt extends Se{constructor(_t,Mt,Tt){super(void 0,_t[0].width,_t[0].height,Mt,Tt,301);this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=_t}}class M extends S{constructor(_t,Mt,Tt,Rt,It,Pt,Lt,Dt,Ut){super(_t,Mt,Tt,Rt,It,Pt,Lt,Dt,Ut);this.isCanvasTexture=!0,this.needsUpdate=!0}}class La extends S{constructor(_t,Mt,Tt=1014,Rt,It,Pt,Lt=1003,Dt=1003,Ut,Nt=1026,Ft=1){if(Nt!==1026&&Nt!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let Ot={width:_t,height:Mt,depth:Ft};super(Ot,Rt,It,Pt,Lt,Dt,Nt,Tt,Ut);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(_t){return super.copy(_t),this.source=new Ur(Object.assign({},_t.image)),this.compareFunction=_t.compareFunction,this}toJSON(_t){let Mt=super.toJSON(_t);if(this.compareFunction!==null)Mt.compareFunction=this.compareFunction;return Mt}}class Da extends S{constructor(_t=null){super();this.sourceTexture=_t,this.isExternalTexture=!0}copy(_t){return super.copy(_t),this.sourceTexture=_t.sourceTexture,this}}class at extends y{constructor(_t=1,Mt=1,Tt=4,Rt=8,It=1){super();this.type="CapsuleGeometry",this.parameters={radius:_t,height:Mt,capSegments:Tt,radialSegments:Rt,heightSegments:It},Mt=Math.max(0,Mt),Tt=Math.max(1,Math.floor(Tt)),Rt=Math.max(3,Math.floor(Rt)),It=Math.max(1,Math.floor(It));let Pt=[],Lt=[],Dt=[],Ut=[],Nt=Mt/2,Ft=Math.PI/2*_t,Ot=Mt,zt=2*Ft+Ot,Ht=Tt*2+It,Vt=Rt+1,qt=new e,kt=new e;for(let Bt=0;Bt<=Ht;Bt++){let Jt=0,Wt=0,$t=0,sn=0;if(Bt<=Tt){let an=Bt/Tt,Yt=an*Math.PI/2;Wt=-Nt-_t*Math.cos(Yt),$t=_t*Math.sin(Yt),sn=-_t*Math.cos(Yt),Jt=an*Ft}else if(Bt<=Tt+It){let an=(Bt-Tt)/It;Wt=-Nt+an*Mt,$t=_t,sn=0,Jt=Ft+an*Ot}else{let an=(Bt-Tt-It)/Tt,Yt=an*Math.PI/2;Wt=Nt+_t*Math.sin(Yt),$t=_t*Math.cos(Yt),sn=_t*Math.sin(Yt),Jt=Ft+Ot+an*Ft}let Qt=Math.max(0,Math.min(1,Jt/zt)),tn=0;if(Bt===0)tn=0.5/Rt;else if(Bt===Ht)tn=-0.5/Rt;for(let an=0;an<=Rt;an++){let Yt=an/Rt,Zt=Yt*Math.PI*2,jt=Math.sin(Zt),un=Math.cos(Zt);kt.x=-$t*un,kt.y=Wt,kt.z=$t*jt,Lt.push(kt.x,kt.y,kt.z),qt.set(-$t*un,sn,$t*jt),qt.normalize(),Dt.push(qt.x,qt.y,qt.z),Ut.push(Yt+tn,Qt)}if(Bt>0){let an=(Bt-1)*Vt;for(let Yt=0;Yt<Rt;Yt++){let Zt=an+Yt,jt=an+Yt+1,un=Bt*Vt+Yt,fn=Bt*Vt+Yt+1;Pt.push(Zt,jt,un),Pt.push(jt,fn,un)}}}this.setIndex(Pt),this.setAttribute("position",new f(Lt,3)),this.setAttribute("normal",new f(Dt,3)),this.setAttribute("uv",new f(Ut,2))}copy(_t){return super.copy(_t),this.parameters=Object.assign({},_t.parameters),this}static fromJSON(_t){return new at(_t.radius,_t.height,_t.capSegments,_t.radialSegments,_t.heightSegments)}}class D extends y{constructor(_t=1,Mt=32,Tt=0,Rt=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:_t,segments:Mt,thetaStart:Tt,thetaLength:Rt},Mt=Math.max(3,Mt);let It=[],Pt=[],Lt=[],Dt=[],Ut=new e,Nt=new o;Pt.push(0,0,0),Lt.push(0,0,1),Dt.push(0.5,0.5);for(let Ft=0,Ot=3;Ft<=Mt;Ft++,Ot+=3){let zt=Tt+Ft/Mt*Rt;Ut.x=_t*Math.cos(zt),Ut.y=_t*Math.sin(zt),Pt.push(Ut.x,Ut.y,Ut.z),Lt.push(0,0,1),Nt.x=(Pt[Ot]/_t+1)/2,Nt.y=(Pt[Ot+1]/_t+1)/2,Dt.push(Nt.x,Nt.y)}for(let Ft=1;Ft<=Mt;Ft++)It.push(Ft,Ft+1,0);this.setIndex(It),this.setAttribute("position",new f(Pt,3)),this.setAttribute("normal",new f(Lt,3)),this.setAttribute("uv",new f(Dt,2))}copy(_t){return super.copy(_t),this.parameters=Object.assign({},_t.parameters),this}static fromJSON(_t){return new D(_t.radius,_t.segments,_t.thetaStart,_t.thetaLength)}}class m extends y{constructor(_t=1,Mt=1,Tt=1,Rt=32,It=1,Pt=!1,Lt=0,Dt=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:_t,radiusBottom:Mt,height:Tt,radialSegments:Rt,heightSegments:It,openEnded:Pt,thetaStart:Lt,thetaLength:Dt};let Ut=this;Rt=Math.floor(Rt),It=Math.floor(It);let Nt=[],Ft=[],Ot=[],zt=[],Ht=0,Vt=[],qt=Tt/2,kt=0;if(Bt(),Pt===!1){if(_t>0)Jt(!0);if(Mt>0)Jt(!1)}this.setIndex(Nt),this.setAttribute("position",new f(Ft,3)),this.setAttribute("normal",new f(Ot,3)),this.setAttribute("uv",new f(zt,2));function Bt(){let Wt=new e,$t=new e,sn=0,Qt=(Mt-_t)/Tt;for(let tn=0;tn<=It;tn++){let an=[],Yt=tn/It,Zt=Yt*(Mt-_t)+_t;for(let jt=0;jt<=Rt;jt++){let un=jt/Rt,fn=un*Dt+Lt,dn=Math.sin(fn),yn=Math.cos(fn);$t.x=Zt*dn,$t.y=-Yt*Tt+qt,$t.z=Zt*yn,Ft.push($t.x,$t.y,$t.z),Wt.set(dn,Qt,yn).normalize(),Ot.push(Wt.x,Wt.y,Wt.z),zt.push(un,1-Yt),an.push(Ht++)}Vt.push(an)}for(let tn=0;tn<Rt;tn++)for(let an=0;an<It;an++){let Yt=Vt[an][tn],Zt=Vt[an+1][tn],jt=Vt[an+1][tn+1],un=Vt[an][tn+1];if(_t>0||an!==0)Nt.push(Yt,Zt,un),sn+=3;if(Mt>0||an!==It-1)Nt.push(Zt,jt,un),sn+=3}Ut.addGroup(kt,sn,0),kt+=sn}function Jt(Wt){let $t=Ht,sn=new o,Qt=new e,tn=0,an=Wt===!0?_t:Mt,Yt=Wt===!0?1:-1;for(let jt=1;jt<=Rt;jt++)Ft.push(0,qt*Yt,0),Ot.push(0,Yt,0),zt.push(0.5,0.5),Ht++;let Zt=Ht;for(let jt=0;jt<=Rt;jt++){let fn=jt/Rt*Dt+Lt,dn=Math.cos(fn),yn=Math.sin(fn);Qt.x=an*yn,Qt.y=qt*Yt,Qt.z=an*dn,Ft.push(Qt.x,Qt.y,Qt.z),Ot.push(0,Yt,0),sn.x=dn*0.5+0.5,sn.y=yn*0.5*Yt+0.5,zt.push(sn.x,sn.y),Ht++}for(let jt=0;jt<Rt;jt++){let un=$t+jt,fn=Zt+jt;if(Wt===!0)Nt.push(fn,fn+1,un);else Nt.push(fn+1,fn,un);tn+=3}Ut.addGroup(kt,tn,Wt===!0?1:2),kt+=tn}}copy(_t){return super.copy(_t),this.parameters=Object.assign({},_t.parameters),this}static fromJSON(_t){return new m(_t.radiusTop,_t.radiusBottom,_t.height,_t.radialSegments,_t.heightSegments,_t.openEnded,_t.thetaStart,_t.thetaLength)}}class R extends m{constructor(_t=1,Mt=1,Tt=32,Rt=1,It=!1,Pt=0,Lt=Math.PI*2){super(0,_t,Mt,Tt,Rt,It,Pt,Lt);this.type="ConeGeometry",this.parameters={radius:_t,height:Mt,radialSegments:Tt,heightSegments:Rt,openEnded:It,thetaStart:Pt,thetaLength:Lt}}static fromJSON(_t){return new R(_t.radius,_t.height,_t.radialSegments,_t.heightSegments,_t.openEnded,_t.thetaStart,_t.thetaLength)}}class Br extends y{constructor(_t=[],Mt=[],Tt=1,Rt=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:_t,indices:Mt,radius:Tt,detail:Rt};let It=[],Pt=[];if(Lt(Rt),Ut(Tt),Nt(),this.setAttribute("position",new f(It,3)),this.setAttribute("normal",new f(It.slice(),3)),this.setAttribute("uv",new f(Pt,2)),Rt===0)this.computeVertexNormals();else this.normalizeNormals();function Lt(Bt){let Jt=new e,Wt=new e,$t=new e;for(let sn=0;sn<Mt.length;sn+=3)zt(Mt[sn+0],Jt),zt(Mt[sn+1],Wt),zt(Mt[sn+2],$t),Dt(Jt,Wt,$t,Bt)}function Dt(Bt,Jt,Wt,$t){let sn=$t+1,Qt=[];for(let tn=0;tn<=sn;tn++){Qt[tn]=[];let an=Bt.clone().lerp(Wt,tn/sn),Yt=Jt.clone().lerp(Wt,tn/sn),Zt=sn-tn;for(let jt=0;jt<=Zt;jt++)if(jt===0&&tn===sn)Qt[tn][jt]=an;else Qt[tn][jt]=an.clone().lerp(Yt,jt/Zt)}for(let tn=0;tn<sn;tn++)for(let an=0;an<2*(sn-tn)-1;an++){let Yt=Math.floor(an/2);if(an%2===0)Ot(Qt[tn][Yt+1]),Ot(Qt[tn+1][Yt]),Ot(Qt[tn][Yt]);else Ot(Qt[tn][Yt+1]),Ot(Qt[tn+1][Yt+1]),Ot(Qt[tn+1][Yt])}}function Ut(Bt){let Jt=new e;for(let Wt=0;Wt<It.length;Wt+=3)Jt.x=It[Wt+0],Jt.y=It[Wt+1],Jt.z=It[Wt+2],Jt.normalize().multiplyScalar(Bt),It[Wt+0]=Jt.x,It[Wt+1]=Jt.y,It[Wt+2]=Jt.z}function Nt(){let Bt=new e;for(let Jt=0;Jt<It.length;Jt+=3){Bt.x=It[Jt+0],Bt.y=It[Jt+1],Bt.z=It[Jt+2];let Wt=qt(Bt)/2/Math.PI+0.5,$t=kt(Bt)/Math.PI+0.5;Pt.push(Wt,1-$t)}Ht(),Ft()}function Ft(){for(let Bt=0;Bt<Pt.length;Bt+=6){let Jt=Pt[Bt+0],Wt=Pt[Bt+2],$t=Pt[Bt+4],sn=Math.max(Jt,Wt,$t),Qt=Math.min(Jt,Wt,$t);if(sn>0.9&&Qt<0.1){if(Jt<0.2)Pt[Bt+0]+=1;if(Wt<0.2)Pt[Bt+2]+=1;if($t<0.2)Pt[Bt+4]+=1}}}function Ot(Bt){It.push(Bt.x,Bt.y,Bt.z)}function zt(Bt,Jt){let Wt=Bt*3;Jt.x=_t[Wt+0],Jt.y=_t[Wt+1],Jt.z=_t[Wt+2]}function Ht(){let Bt=new e,Jt=new e,Wt=new e,$t=new e,sn=new o,Qt=new o,tn=new o;for(let an=0,Yt=0;an<It.length;an+=9,Yt+=6){Bt.set(It[an+0],It[an+1],It[an+2]),Jt.set(It[an+3],It[an+4],It[an+5]),Wt.set(It[an+6],It[an+7],It[an+8]),sn.set(Pt[Yt+0],Pt[Yt+1]),Qt.set(Pt[Yt+2],Pt[Yt+3]),tn.set(Pt[Yt+4],Pt[Yt+5]),$t.copy(Bt).add(Jt).add(Wt).divideScalar(3);let Zt=qt($t);Vt(sn,Yt+0,Bt,Zt),Vt(Qt,Yt+2,Jt,Zt),Vt(tn,Yt+4,Wt,Zt)}}function Vt(Bt,Jt,Wt,$t){if($t<0&&Bt.x===1)Pt[Jt]=Bt.x-1;if(Wt.x===0&&Wt.z===0)Pt[Jt]=$t/2/Math.PI+0.5}function qt(Bt){return Math.atan2(Bt.z,-Bt.x)}function kt(Bt){return Math.atan2(-Bt.y,Math.sqrt(Bt.x*Bt.x+Bt.z*Bt.z))}}copy(_t){return super.copy(_t),this.parameters=Object.assign({},_t.parameters),this}static fromJSON(_t){return new Br(_t.vertices,_t.indices,_t.radius,_t.details)}}class st extends Br{constructor(_t=1,Mt=0){let Tt=(1+Math.sqrt(5))/2,Rt=1/Tt,It=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-Rt,-Tt,0,-Rt,Tt,0,Rt,-Tt,0,Rt,Tt,-Rt,-Tt,0,-Rt,Tt,0,Rt,-Tt,0,Rt,Tt,0,-Tt,0,-Rt,Tt,0,-Rt,-Tt,0,Rt,Tt,0,Rt],Pt=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(It,Pt,_t,Mt);this.type="DodecahedronGeometry",this.parameters={radius:_t,detail:Mt}}static fromJSON(_t){return new st(_t.radius,_t.detail)}}class Ge extends Br{constructor(_t=1,Mt=0){let Tt=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],Rt=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(Tt,Rt,_t,Mt);this.type="OctahedronGeometry",this.parameters={radius:_t,detail:Mt}}static fromJSON(_t){return new Ge(_t.radius,_t.detail)}}class w extends y{constructor(_t=1,Mt=1,Tt=1,Rt=1){super();this.type="PlaneGeometry",this.parameters={width:_t,height:Mt,widthSegments:Tt,heightSegments:Rt};let It=_t/2,Pt=Mt/2,Lt=Math.floor(Tt),Dt=Math.floor(Rt),Ut=Lt+1,Nt=Dt+1,Ft=_t/Lt,Ot=Mt/Dt,zt=[],Ht=[],Vt=[],qt=[];for(let kt=0;kt<Nt;kt++){let Bt=kt*Ot-Pt;for(let Jt=0;Jt<Ut;Jt++){let Wt=Jt*Ft-It;Ht.push(Wt,-Bt,0),Vt.push(0,0,1),qt.push(Jt/Lt),qt.push(1-kt/Dt)}}for(let kt=0;kt<Dt;kt++)for(let Bt=0;Bt<Lt;Bt++){let Jt=Bt+Ut*kt,Wt=Bt+Ut*(kt+1),$t=Bt+1+Ut*(kt+1),sn=Bt+1+Ut*kt;zt.push(Jt,Wt,sn),zt.push(Wt,$t,sn)}this.setIndex(zt),this.setAttribute("position",new f(Ht,3)),this.setAttribute("normal",new f(Vt,3)),this.setAttribute("uv",new f(qt,2))}copy(_t){return super.copy(_t),this.parameters=Object.assign({},_t.parameters),this}static fromJSON(_t){return new w(_t.width,_t.height,_t.widthSegments,_t.heightSegments)}}class u extends y{constructor(_t=1,Mt=32,Tt=16,Rt=0,It=Math.PI*2,Pt=0,Lt=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:_t,widthSegments:Mt,heightSegments:Tt,phiStart:Rt,phiLength:It,thetaStart:Pt,thetaLength:Lt},Mt=Math.max(3,Math.floor(Mt)),Tt=Math.max(2,Math.floor(Tt));let Dt=Math.min(Pt+Lt,Math.PI),Ut=0,Nt=[],Ft=new e,Ot=new e,zt=[],Ht=[],Vt=[],qt=[];for(let kt=0;kt<=Tt;kt++){let Bt=[],Jt=kt/Tt,Wt=0;if(kt===0&&Pt===0)Wt=0.5/Mt;else if(kt===Tt&&Dt===Math.PI)Wt=-0.5/Mt;for(let $t=0;$t<=Mt;$t++){let sn=$t/Mt;Ft.x=-_t*Math.cos(Rt+sn*It)*Math.sin(Pt+Jt*Lt),Ft.y=_t*Math.cos(Pt+Jt*Lt),Ft.z=_t*Math.sin(Rt+sn*It)*Math.sin(Pt+Jt*Lt),Ht.push(Ft.x,Ft.y,Ft.z),Ot.copy(Ft).normalize(),Vt.push(Ot.x,Ot.y,Ot.z),qt.push(sn+Wt,1-Jt),Bt.push(Ut++)}Nt.push(Bt)}for(let kt=0;kt<Tt;kt++)for(let Bt=0;Bt<Mt;Bt++){let Jt=Nt[kt][Bt+1],Wt=Nt[kt][Bt],$t=Nt[kt+1][Bt],sn=Nt[kt+1][Bt+1];if(kt!==0||Pt>0)zt.push(Jt,Wt,sn);if(kt!==Tt-1||Dt<Math.PI)zt.push(Wt,$t,sn)}this.setIndex(zt),this.setAttribute("position",new f(Ht,3)),this.setAttribute("normal",new f(Vt,3)),this.setAttribute("uv",new f(qt,2))}copy(_t){return super.copy(_t),this.parameters=Object.assign({},_t.parameters),this}static fromJSON(_t){return new u(_t.radius,_t.widthSegments,_t.heightSegments,_t.phiStart,_t.phiLength,_t.thetaStart,_t.thetaLength)}}class h extends y{constructor(_t=1,Mt=0.4,Tt=12,Rt=48,It=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:_t,tube:Mt,radialSegments:Tt,tubularSegments:Rt,arc:It},Tt=Math.floor(Tt),Rt=Math.floor(Rt);let Pt=[],Lt=[],Dt=[],Ut=[],Nt=new e,Ft=new e,Ot=new e;for(let zt=0;zt<=Tt;zt++)for(let Ht=0;Ht<=Rt;Ht++){let Vt=Ht/Rt*It,qt=zt/Tt*Math.PI*2;Ft.x=(_t+Mt*Math.cos(qt))*Math.cos(Vt),Ft.y=(_t+Mt*Math.cos(qt))*Math.sin(Vt),Ft.z=Mt*Math.sin(qt),Lt.push(Ft.x,Ft.y,Ft.z),Nt.x=_t*Math.cos(Vt),Nt.y=_t*Math.sin(Vt),Ot.subVectors(Ft,Nt).normalize(),Dt.push(Ot.x,Ot.y,Ot.z),Ut.push(Ht/Rt),Ut.push(zt/Tt)}for(let zt=1;zt<=Tt;zt++)for(let Ht=1;Ht<=Rt;Ht++){let Vt=(Rt+1)*zt+Ht-1,qt=(Rt+1)*(zt-1)+Ht-1,kt=(Rt+1)*(zt-1)+Ht,Bt=(Rt+1)*zt+Ht;Pt.push(Vt,qt,Bt),Pt.push(qt,kt,Bt)}this.setIndex(Pt),this.setAttribute("position",new f(Lt,3)),this.setAttribute("normal",new f(Dt,3)),this.setAttribute("uv",new f(Ut,2))}copy(_t){return super.copy(_t),this.parameters=Object.assign({},_t.parameters),this}static fromJSON(_t){return new h(_t.radius,_t.tube,_t.radialSegments,_t.tubularSegments,_t.arc)}}class s extends L{constructor(_t){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new n(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new n(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new o(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new es,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(_t)}copy(_t){return super.copy(_t),this.defines={STANDARD:""},this.color.copy(_t.color),this.roughness=_t.roughness,this.metalness=_t.metalness,this.map=_t.map,this.lightMap=_t.lightMap,this.lightMapIntensity=_t.lightMapIntensity,this.aoMap=_t.aoMap,this.aoMapIntensity=_t.aoMapIntensity,this.emissive.copy(_t.emissive),this.emissiveMap=_t.emissiveMap,this.emissiveIntensity=_t.emissiveIntensity,this.bumpMap=_t.bumpMap,this.bumpScale=_t.bumpScale,this.normalMap=_t.normalMap,this.normalMapType=_t.normalMapType,this.normalScale.copy(_t.normalScale),this.displacementMap=_t.displacementMap,this.displacementScale=_t.displacementScale,this.displacementBias=_t.displacementBias,this.roughnessMap=_t.roughnessMap,this.metalnessMap=_t.metalnessMap,this.alphaMap=_t.alphaMap,this.envMap=_t.envMap,this.envMapRotation.copy(_t.envMapRotation),this.envMapIntensity=_t.envMapIntensity,this.wireframe=_t.wireframe,this.wireframeLinewidth=_t.wireframeLinewidth,this.wireframeLinecap=_t.wireframeLinecap,this.wireframeLinejoin=_t.wireframeLinejoin,this.flatShading=_t.flatShading,this.fog=_t.fog,this}}class B extends s{constructor(_t){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new o(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ci(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(Mt){this.ior=(1+0.4*Mt)/(1-0.4*Mt)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new n(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new n(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new n(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(_t)}get anisotropy(){return this._anisotropy}set anisotropy(_t){if(this._anisotropy>0!==_t>0)this.version++;this._anisotropy=_t}get clearcoat(){return this._clearcoat}set clearcoat(_t){if(this._clearcoat>0!==_t>0)this.version++;this._clearcoat=_t}get iridescence(){return this._iridescence}set iridescence(_t){if(this._iridescence>0!==_t>0)this.version++;this._iridescence=_t}get dispersion(){return this._dispersion}set dispersion(_t){if(this._dispersion>0!==_t>0)this.version++;this._dispersion=_t}get sheen(){return this._sheen}set sheen(_t){if(this._sheen>0!==_t>0)this.version++;this._sheen=_t}get transmission(){return this._transmission}set transmission(_t){if(this._transmission>0!==_t>0)this.version++;this._transmission=_t}copy(_t){return super.copy(_t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=_t.anisotropy,this.anisotropyRotation=_t.anisotropyRotation,this.anisotropyMap=_t.anisotropyMap,this.clearcoat=_t.clearcoat,this.clearcoatMap=_t.clearcoatMap,this.clearcoatRoughness=_t.clearcoatRoughness,this.clearcoatRoughnessMap=_t.clearcoatRoughnessMap,this.clearcoatNormalMap=_t.clearcoatNormalMap,this.clearcoatNormalScale.copy(_t.clearcoatNormalScale),this.dispersion=_t.dispersion,this.ior=_t.ior,this.iridescence=_t.iridescence,this.iridescenceMap=_t.iridescenceMap,this.iridescenceIOR=_t.iridescenceIOR,this.iridescenceThicknessRange=[..._t.iridescenceThicknessRange],this.iridescenceThicknessMap=_t.iridescenceThicknessMap,this.sheen=_t.sheen,this.sheenColor.copy(_t.sheenColor),this.sheenColorMap=_t.sheenColorMap,this.sheenRoughness=_t.sheenRoughness,this.sheenRoughnessMap=_t.sheenRoughnessMap,this.transmission=_t.transmission,this.transmissionMap=_t.transmissionMap,this.thickness=_t.thickness,this.thicknessMap=_t.thicknessMap,this.attenuationDistance=_t.attenuationDistance,this.attenuationColor.copy(_t.attenuationColor),this.specularIntensity=_t.specularIntensity,this.specularIntensityMap=_t.specularIntensityMap,this.specularColor.copy(_t.specularColor),this.specularColorMap=_t.specularColorMap,this}}class tl extends L{constructor(_t){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(_t)}copy(_t){return super.copy(_t),this.depthPacking=_t.depthPacking,this.map=_t.map,this.alphaMap=_t.alphaMap,this.displacementMap=_t.displacementMap,this.displacementScale=_t.displacementScale,this.displacementBias=_t.displacementBias,this.wireframe=_t.wireframe,this.wireframeLinewidth=_t.wireframeLinewidth,this}}class el extends L{constructor(_t){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(_t)}copy(_t){return super.copy(_t),this.map=_t.map,this.alphaMap=_t.alphaMap,this.displacementMap=_t.displacementMap,this.displacementScale=_t.displacementScale,this.displacementBias=_t.displacementBias,this}}function ma(_t,Mt){if(!_t||_t.constructor===Mt)return _t;if(typeof Mt.BYTES_PER_ELEMENT==="number")return new Mt(_t);return Array.prototype.slice.call(_t)}function Vu(_t){return ArrayBuffer.isView(_t)&&!(_t instanceof DataView)}function Wu(_t){function Mt(It,Pt){return _t[It]-_t[Pt]}let Tt=_t.length,Rt=Array(Tt);for(let It=0;It!==Tt;++It)Rt[It]=It;return Rt.sort(Mt),Rt}function rc(_t,Mt,Tt){let Rt=_t.length,It=new _t.constructor(Rt);for(let Pt=0,Lt=0;Lt!==Rt;++Pt){let Dt=Tt[Pt]*Mt;for(let Ut=0;Ut!==Mt;++Ut)It[Lt++]=_t[Dt+Ut]}return It}function ah(_t,Mt,Tt,Rt){let It=1,Pt=_t[0];while(Pt!==void 0&&Pt[Rt]===void 0)Pt=_t[It++];if(Pt===void 0)return;let Lt=Pt[Rt];if(Lt===void 0)return;if(Array.isArray(Lt))do{if(Lt=Pt[Rt],Lt!==void 0)Mt.push(Pt.time),Tt.push(...Lt);Pt=_t[It++]}while(Pt!==void 0);else if(Lt.toArray!==void 0)do{if(Lt=Pt[Rt],Lt!==void 0)Mt.push(Pt.time),Lt.toArray(Tt,Tt.length);Pt=_t[It++]}while(Pt!==void 0);else do{if(Lt=Pt[Rt],Lt!==void 0)Mt.push(Pt.time),Tt.push(Lt);Pt=_t[It++]}while(Pt!==void 0)}class ue{constructor(_t,Mt,Tt,Rt){this.parameterPositions=_t,this._cachedIndex=0,this.resultBuffer=Rt!==void 0?Rt:new Mt.constructor(Tt),this.sampleValues=Mt,this.valueSize=Tt,this.settings=null,this.DefaultSettings_={}}evaluate(_t){let Mt=this.parameterPositions,Tt=this._cachedIndex,Rt=Mt[Tt],It=Mt[Tt-1];n:{t:{let Pt;e:{i:if(!(_t<Rt)){for(let Lt=Tt+2;;){if(Rt===void 0){if(_t<It)break i;return Tt=Mt.length,this._cachedIndex=Tt,this.copySampleValue_(Tt-1)}if(Tt===Lt)break;if(It=Rt,Rt=Mt[++Tt],_t<Rt)break t}Pt=Mt.length;break e}if(!(_t>=It)){let Lt=Mt[1];if(_t<Lt)Tt=2,It=Lt;for(let Dt=Tt-2;;){if(It===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Tt===Dt)break;if(Rt=It,It=Mt[--Tt-1],_t>=It)break t}Pt=Tt,Tt=0;break e}break n}while(Tt<Pt){let Lt=Tt+Pt>>>1;if(_t<Mt[Lt])Pt=Lt;else Tt=Lt+1}if(Rt=Mt[Tt],It=Mt[Tt-1],It===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Rt===void 0)return Tt=Mt.length,this._cachedIndex=Tt,this.copySampleValue_(Tt-1)}this._cachedIndex=Tt,this.intervalChanged_(Tt,It,Rt)}return this.interpolate_(Tt,It,_t,Rt)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(_t){let Mt=this.resultBuffer,Tt=this.sampleValues,Rt=this.valueSize,It=_t*Rt;for(let Pt=0;Pt!==Rt;++Pt)Mt[Pt]=Tt[It+Pt];return Mt}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class nl extends ue{constructor(_t,Mt,Tt,Rt){super(_t,Mt,Tt,Rt);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(_t,Mt,Tt){let Rt=this.parameterPositions,It=_t-2,Pt=_t+1,Lt=Rt[It],Dt=Rt[Pt];if(Lt===void 0)switch(this.getSettings_().endingStart){case 2401:It=_t,Lt=2*Mt-Tt;break;case 2402:It=Rt.length-2,Lt=Mt+Rt[It]-Rt[It+1];break;default:It=_t,Lt=Tt}if(Dt===void 0)switch(this.getSettings_().endingEnd){case 2401:Pt=_t,Dt=2*Tt-Mt;break;case 2402:Pt=1,Dt=Tt+Rt[1]-Rt[0];break;default:Pt=_t-1,Dt=Mt}let Ut=(Tt-Mt)*0.5,Nt=this.valueSize;this._weightPrev=Ut/(Mt-Lt),this._weightNext=Ut/(Dt-Tt),this._offsetPrev=It*Nt,this._offsetNext=Pt*Nt}interpolate_(_t,Mt,Tt,Rt){let It=this.resultBuffer,Pt=this.sampleValues,Lt=this.valueSize,Dt=_t*Lt,Ut=Dt-Lt,Nt=this._offsetPrev,Ft=this._offsetNext,Ot=this._weightPrev,zt=this._weightNext,Ht=(Tt-Mt)/(Rt-Mt),Vt=Ht*Ht,qt=Vt*Ht,kt=-Ot*qt+2*Ot*Vt-Ot*Ht,Bt=(1+Ot)*qt+(-1.5-2*Ot)*Vt+(-0.5+Ot)*Ht+1,Jt=(-1-zt)*qt+(1.5+zt)*Vt+0.5*Ht,Wt=zt*qt-zt*Vt;for(let $t=0;$t!==Lt;++$t)It[$t]=kt*Pt[Nt+$t]+Bt*Pt[Ut+$t]+Jt*Pt[Dt+$t]+Wt*Pt[Ft+$t];return It}}class il extends ue{constructor(_t,Mt,Tt,Rt){super(_t,Mt,Tt,Rt)}interpolate_(_t,Mt,Tt,Rt){let It=this.resultBuffer,Pt=this.sampleValues,Lt=this.valueSize,Dt=_t*Lt,Ut=Dt-Lt,Nt=(Tt-Mt)/(Rt-Mt),Ft=1-Nt;for(let Ot=0;Ot!==Lt;++Ot)It[Ot]=Pt[Ut+Ot]*Ft+Pt[Dt+Ot]*Nt;return It}}class sl extends ue{constructor(_t,Mt,Tt,Rt){super(_t,Mt,Tt,Rt)}interpolate_(_t){return this.copySampleValue_(_t-1)}}class qi{constructor(_t,Mt,Tt,Rt){if(_t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Mt===void 0||Mt.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+_t);this.name=_t,this.times=ma(Mt,this.TimeBufferType),this.values=ma(Tt,this.ValueBufferType),this.setInterpolation(Rt||this.DefaultInterpolation)}static toJSON(_t){let Mt=_t.constructor,Tt;if(Mt.toJSON!==this.toJSON)Tt=Mt.toJSON(_t);else{Tt={name:_t.name,times:ma(_t.times,Array),values:ma(_t.values,Array)};let Rt=_t.getInterpolation();if(Rt!==_t.DefaultInterpolation)Tt.interpolation=Rt}return Tt.type=_t.ValueTypeName,Tt}InterpolantFactoryMethodDiscrete(_t){return new sl(this.times,this.values,this.getValueSize(),_t)}InterpolantFactoryMethodLinear(_t){return new il(this.times,this.values,this.getValueSize(),_t)}InterpolantFactoryMethodSmooth(_t){return new nl(this.times,this.values,this.getValueSize(),_t)}setInterpolation(_t){let Mt;switch(_t){case 2300:Mt=this.InterpolantFactoryMethodDiscrete;break;case 2301:Mt=this.InterpolantFactoryMethodLinear;break;case 2302:Mt=this.InterpolantFactoryMethodSmooth;break}if(Mt===void 0){let Tt="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(_t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(Tt);return console.warn("THREE.KeyframeTrack:",Tt),this}return this.createInterpolant=Mt,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(_t){if(_t!==0){let Mt=this.times;for(let Tt=0,Rt=Mt.length;Tt!==Rt;++Tt)Mt[Tt]+=_t}return this}scale(_t){if(_t!==1){let Mt=this.times;for(let Tt=0,Rt=Mt.length;Tt!==Rt;++Tt)Mt[Tt]*=_t}return this}trim(_t,Mt){let Tt=this.times,Rt=Tt.length,It=0,Pt=Rt-1;while(It!==Rt&&Tt[It]<_t)++It;while(Pt!==-1&&Tt[Pt]>Mt)--Pt;if(++Pt,It!==0||Pt!==Rt){if(It>=Pt)Pt=Math.max(Pt,1),It=Pt-1;let Lt=this.getValueSize();this.times=Tt.slice(It,Pt),this.values=this.values.slice(It*Lt,Pt*Lt)}return this}validate(){let _t=!0,Mt=this.getValueSize();if(Mt-Math.floor(Mt)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),_t=!1;let Tt=this.times,Rt=this.values,It=Tt.length;if(It===0)console.error("THREE.KeyframeTrack: Track is empty.",this),_t=!1;let Pt=null;for(let Lt=0;Lt!==It;Lt++){let Dt=Tt[Lt];if(typeof Dt==="number"&&isNaN(Dt)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,Lt,Dt),_t=!1;break}if(Pt!==null&&Pt>Dt){console.error("THREE.KeyframeTrack: Out of order keys.",this,Lt,Dt,Pt),_t=!1;break}Pt=Dt}if(Rt!==void 0){if(Vu(Rt))for(let Lt=0,Dt=Rt.length;Lt!==Dt;++Lt){let Ut=Rt[Lt];if(isNaN(Ut)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,Lt,Ut),_t=!1;break}}}return _t}optimize(){let _t=this.times.slice(),Mt=this.values.slice(),Tt=this.getValueSize(),Rt=this.getInterpolation()===2302,It=_t.length-1,Pt=1;for(let Lt=1;Lt<It;++Lt){let Dt=!1,Ut=_t[Lt],Nt=_t[Lt+1];if(Ut!==Nt&&(Lt!==1||Ut!==_t[0]))if(!Rt){let Ft=Lt*Tt,Ot=Ft-Tt,zt=Ft+Tt;for(let Ht=0;Ht!==Tt;++Ht){let Vt=Mt[Ft+Ht];if(Vt!==Mt[Ot+Ht]||Vt!==Mt[zt+Ht]){Dt=!0;break}}}else Dt=!0;if(Dt){if(Lt!==Pt){_t[Pt]=_t[Lt];let Ft=Lt*Tt,Ot=Pt*Tt;for(let zt=0;zt!==Tt;++zt)Mt[Ot+zt]=Mt[Ft+zt]}++Pt}}if(It>0){_t[Pt]=_t[It];for(let Lt=It*Tt,Dt=Pt*Tt,Ut=0;Ut!==Tt;++Ut)Mt[Dt+Ut]=Mt[Lt+Ut];++Pt}if(Pt!==_t.length)this.times=_t.slice(0,Pt),this.values=Mt.slice(0,Pt*Tt);else this.times=_t,this.values=Mt;return this}clone(){let _t=this.times.slice(),Mt=this.values.slice(),Rt=new this.constructor(this.name,_t,Mt);return Rt.createInterpolant=this.createInterpolant,Rt}}qi.prototype.ValueTypeName="";qi.prototype.TimeBufferType=Float32Array;qi.prototype.ValueBufferType=Float32Array;qi.prototype.DefaultInterpolation=2301;class bs extends qi{constructor(_t,Mt,Tt){super(_t,Mt,Tt)}}bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=2300;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;class Ua extends qi{constructor(_t,Mt,Tt,Rt){super(_t,Mt,Tt,Rt)}}Ua.prototype.ValueTypeName="color";class te extends qi{constructor(_t,Mt,Tt,Rt){super(_t,Mt,Tt,Rt)}}te.prototype.ValueTypeName="number";class rl extends ue{constructor(_t,Mt,Tt,Rt){super(_t,Mt,Tt,Rt)}interpolate_(_t,Mt,Tt,Rt){let It=this.resultBuffer,Pt=this.sampleValues,Lt=this.valueSize,Dt=(Tt-Mt)/(Rt-Mt),Ut=_t*Lt;for(let Nt=Ut+Lt;Ut!==Nt;Ut+=4)X.slerpFlat(It,0,Pt,Ut-Lt,Pt,Ut,Dt);return It}}class ne extends qi{constructor(_t,Mt,Tt,Rt){super(_t,Mt,Tt,Rt)}InterpolantFactoryMethodLinear(_t){return new rl(this.times,this.values,this.getValueSize(),_t)}}ne.prototype.ValueTypeName="quaternion";ne.prototype.InterpolantFactoryMethodSmooth=void 0;class Es extends qi{constructor(_t,Mt,Tt){super(_t,Mt,Tt)}}Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=2300;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;class ie extends qi{constructor(_t,Mt,Tt,Rt){super(_t,Mt,Tt,Rt)}}ie.prototype.ValueTypeName="vector";class gt{constructor(_t="",Mt=-1,Tt=[],Rt=2500){if(this.name=_t,this.tracks=Tt,this.duration=Mt,this.blendMode=Rt,this.uuid=ts(),this.userData={},this.duration<0)this.resetDuration()}static parse(_t){let Mt=[],Tt=_t.tracks,Rt=1/(_t.fps||1);for(let Pt=0,Lt=Tt.length;Pt!==Lt;++Pt)Mt.push(qu(Tt[Pt]).scale(Rt));let It=new this(_t.name,_t.duration,Mt,_t.blendMode);return It.uuid=_t.uuid,It.userData=JSON.parse(_t.userData||"{}"),It}static toJSON(_t){let Mt=[],Tt=_t.tracks,Rt={name:_t.name,duration:_t.duration,tracks:Mt,uuid:_t.uuid,blendMode:_t.blendMode,userData:JSON.stringify(_t.userData)};for(let It=0,Pt=Tt.length;It!==Pt;++It)Mt.push(qi.toJSON(Tt[It]));return Rt}static CreateFromMorphTargetSequence(_t,Mt,Tt,Rt){let It=Mt.length,Pt=[];for(let Lt=0;Lt<It;Lt++){let Dt=[],Ut=[];Dt.push((Lt+It-1)%It,Lt,(Lt+1)%It),Ut.push(0,1,0);let Nt=Wu(Dt);if(Dt=rc(Dt,1,Nt),Ut=rc(Ut,1,Nt),!Rt&&Dt[0]===0)Dt.push(It),Ut.push(Ut[0]);Pt.push(new te(".morphTargetInfluences["+Mt[Lt].name+"]",Dt,Ut).scale(1/Tt))}return new this(_t,-1,Pt)}static findByName(_t,Mt){let Tt=_t;if(!Array.isArray(_t)){let Rt=_t;Tt=Rt.geometry&&Rt.geometry.animations||Rt.animations}for(let Rt=0;Rt<Tt.length;Rt++)if(Tt[Rt].name===Mt)return Tt[Rt];return null}static CreateClipsFromMorphTargetSequences(_t,Mt,Tt){let Rt={},It=/^([\w-]*?)([\d]+)$/;for(let Lt=0,Dt=_t.length;Lt<Dt;Lt++){let Ut=_t[Lt],Nt=Ut.name.match(It);if(Nt&&Nt.length>1){let Ft=Nt[1],Ot=Rt[Ft];if(!Ot)Rt[Ft]=Ot=[];Ot.push(Ut)}}let Pt=[];for(let Lt in Rt)Pt.push(this.CreateFromMorphTargetSequence(Lt,Rt[Lt],Mt,Tt));return Pt}static parseAnimation(_t,Mt){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!_t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let Tt=function(Ft,Ot,zt,Ht,Vt){if(zt.length!==0){let qt=[],kt=[];if(ah(zt,qt,kt,Ht),qt.length!==0)Vt.push(new Ft(Ot,qt,kt))}},Rt=[],It=_t.name||"default",Pt=_t.fps||30,Lt=_t.blendMode,Dt=_t.length||-1,Ut=_t.hierarchy||[];for(let Ft=0;Ft<Ut.length;Ft++){let Ot=Ut[Ft].keys;if(!Ot||Ot.length===0)continue;if(Ot[0].morphTargets){let zt={},Ht;for(Ht=0;Ht<Ot.length;Ht++)if(Ot[Ht].morphTargets)for(let Vt=0;Vt<Ot[Ht].morphTargets.length;Vt++)zt[Ot[Ht].morphTargets[Vt]]=-1;for(let Vt in zt){let qt=[],kt=[];for(let Bt=0;Bt!==Ot[Ht].morphTargets.length;++Bt){let Jt=Ot[Ht];qt.push(Jt.time),kt.push(Jt.morphTarget===Vt?1:0)}Rt.push(new te(".morphTargetInfluence["+Vt+"]",qt,kt))}Dt=zt.length*Pt}else{let zt=".bones["+Mt[Ft].name+"]";Tt(ie,zt+".position",Ot,"pos",Rt),Tt(ne,zt+".quaternion",Ot,"rot",Rt),Tt(ie,zt+".scale",Ot,"scl",Rt)}}if(Rt.length===0)return null;return new this(It,Dt,Rt,Lt)}resetDuration(){let _t=this.tracks,Mt=0;for(let Tt=0,Rt=_t.length;Tt!==Rt;++Tt){let It=this.tracks[Tt];Mt=Math.max(Mt,It.times[It.times.length-1])}return this.duration=Mt,this}trim(){for(let _t=0;_t<this.tracks.length;_t++)this.tracks[_t].trim(0,this.duration);return this}validate(){let _t=!0;for(let Mt=0;Mt<this.tracks.length;Mt++)_t=_t&&this.tracks[Mt].validate();return _t}optimize(){for(let _t=0;_t<this.tracks.length;_t++)this.tracks[_t].optimize();return this}clone(){let _t=[];for(let Tt=0;Tt<this.tracks.length;Tt++)_t.push(this.tracks[Tt].clone());let Mt=new this.constructor(this.name,this.duration,_t,this.blendMode);return Mt.userData=JSON.parse(JSON.stringify(this.userData)),Mt}toJSON(){return this.constructor.toJSON(this)}}function Xu(_t){switch(_t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return te;case"vector":case"vector2":case"vector3":case"vector4":return ie;case"color":return Ua;case"quaternion":return ne;case"bool":case"boolean":return bs;case"string":return Es}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+_t)}function qu(_t){if(_t.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let Mt=Xu(_t.type);if(_t.times===void 0){let Tt=[],Rt=[];ah(_t.keys,Tt,Rt,"value"),_t.times=Tt,_t.values=Rt}if(Mt.parse!==void 0)return Mt.parse(_t);else return new Mt(_t.name,_t.times,_t.values,_t.interpolation)}var ss={enabled:!1,files:{},add:function(_t,Mt){if(this.enabled===!1)return;this.files[_t]=Mt},get:function(_t){if(this.enabled===!1)return;return this.files[_t]},remove:function(_t){delete this.files[_t]},clear:function(){this.files={}}};class al{constructor(_t,Mt,Tt){let Rt=this,It=!1,Pt=0,Lt=0,Dt=void 0,Ut=[];this.onStart=void 0,this.onLoad=_t,this.onProgress=Mt,this.onError=Tt,this.abortController=new AbortController,this.itemStart=function(Nt){if(Lt++,It===!1){if(Rt.onStart!==void 0)Rt.onStart(Nt,Pt,Lt)}It=!0},this.itemEnd=function(Nt){if(Pt++,Rt.onProgress!==void 0)Rt.onProgress(Nt,Pt,Lt);if(Pt===Lt){if(It=!1,Rt.onLoad!==void 0)Rt.onLoad()}},this.itemError=function(Nt){if(Rt.onError!==void 0)Rt.onError(Nt)},this.resolveURL=function(Nt){if(Dt)return Dt(Nt);return Nt},this.setURLModifier=function(Nt){return Dt=Nt,this},this.addHandler=function(Nt,Ft){return Ut.push(Nt,Ft),this},this.removeHandler=function(Nt){let Ft=Ut.indexOf(Nt);if(Ft!==-1)Ut.splice(Ft,2);return this},this.getHandler=function(Nt){for(let Ft=0,Ot=Ut.length;Ft<Ot;Ft+=2){let zt=Ut[Ft],Ht=Ut[Ft+1];if(zt.global)zt.lastIndex=0;if(zt.test(Nt))return Ht}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}var oh=new al;class H{constructor(_t){this.manager=_t!==void 0?_t:oh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(_t,Mt){let Tt=this;return new Promise(function(Rt,It){Tt.load(_t,Rt,Mt,It)})}parse(){}setCrossOrigin(_t){return this.crossOrigin=_t,this}setWithCredentials(_t){return this.withCredentials=_t,this}setPath(_t){return this.path=_t,this}setResourcePath(_t){return this.resourcePath=_t,this}setRequestHeader(_t){return this.requestHeader=_t,this}abort(){return this}}H.DEFAULT_MATERIAL_NAME="__DEFAULT";var ds={};class lh extends Error{constructor(_t,Mt){super(_t);this.response=Mt}}class J extends H{constructor(_t){super(_t);this.mimeType="",this.responseType="",this._abortController=new AbortController}load(_t,Mt,Tt,Rt){if(_t===void 0)_t="";if(this.path!==void 0)_t=this.path+_t;_t=this.manager.resolveURL(_t);let It=ss.get(`file:${_t}`);if(It!==void 0)return this.manager.itemStart(_t),setTimeout(()=>{if(Mt)Mt(It);this.manager.itemEnd(_t)},0),It;if(ds[_t]!==void 0){ds[_t].push({onLoad:Mt,onProgress:Tt,onError:Rt});return}ds[_t]=[],ds[_t].push({onLoad:Mt,onProgress:Tt,onError:Rt});let Pt=new Request(_t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),Lt=this.mimeType,Dt=this.responseType;fetch(Pt).then((Ut)=>{if(Ut.status===200||Ut.status===0){if(Ut.status===0)console.warn("THREE.FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||Ut.body===void 0||Ut.body.getReader===void 0)return Ut;let Nt=ds[_t],Ft=Ut.body.getReader(),Ot=Ut.headers.get("X-File-Size")||Ut.headers.get("Content-Length"),zt=Ot?parseInt(Ot):0,Ht=zt!==0,Vt=0,qt=new ReadableStream({start(kt){Bt();function Bt(){Ft.read().then(({done:Jt,value:Wt})=>{if(Jt)kt.close();else{Vt+=Wt.byteLength;let $t=new ProgressEvent("progress",{lengthComputable:Ht,loaded:Vt,total:zt});for(let sn=0,Qt=Nt.length;sn<Qt;sn++){let tn=Nt[sn];if(tn.onProgress)tn.onProgress($t)}kt.enqueue(Wt),Bt()}},(Jt)=>{kt.error(Jt)})}}});return new Response(qt)}else throw new lh(`fetch for "${Ut.url}" responded with ${Ut.status}: ${Ut.statusText}`,Ut)}).then((Ut)=>{switch(Dt){case"arraybuffer":return Ut.arrayBuffer();case"blob":return Ut.blob();case"document":return Ut.text().then((Nt)=>new DOMParser().parseFromString(Nt,Lt));case"json":return Ut.json();default:if(Lt==="")return Ut.text();else{let Ft=/charset="?([^;"\s]*)"?/i.exec(Lt),Ot=Ft&&Ft[1]?Ft[1].toLowerCase():void 0,zt=new TextDecoder(Ot);return Ut.arrayBuffer().then((Ht)=>zt.decode(Ht))}}}).then((Ut)=>{ss.add(`file:${_t}`,Ut);let Nt=ds[_t];delete ds[_t];for(let Ft=0,Ot=Nt.length;Ft<Ot;Ft++){let zt=Nt[Ft];if(zt.onLoad)zt.onLoad(Ut)}}).catch((Ut)=>{let Nt=ds[_t];if(Nt===void 0)throw this.manager.itemError(_t),Ut;delete ds[_t];for(let Ft=0,Ot=Nt.length;Ft<Ot;Ft++){let zt=Nt[Ft];if(zt.onError)zt.onError(Ut)}this.manager.itemError(_t)}).finally(()=>{this.manager.itemEnd(_t)}),this.manager.itemStart(_t)}setResponseType(_t){return this.responseType=_t,this}setMimeType(_t){return this.mimeType=_t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var sr=new WeakMap;class ol extends H{constructor(_t){super(_t)}load(_t,Mt,Tt,Rt){if(this.path!==void 0)_t=this.path+_t;_t=this.manager.resolveURL(_t);let It=this,Pt=ss.get(`image:${_t}`);if(Pt!==void 0){if(Pt.complete===!0)It.manager.itemStart(_t),setTimeout(function(){if(Mt)Mt(Pt);It.manager.itemEnd(_t)},0);else{let Ft=sr.get(Pt);if(Ft===void 0)Ft=[],sr.set(Pt,Ft);Ft.push({onLoad:Mt,onError:Rt})}return Pt}let Lt=ar("img");function Dt(){if(Nt(),Mt)Mt(this);let Ft=sr.get(this)||[];for(let Ot=0;Ot<Ft.length;Ot++){let zt=Ft[Ot];if(zt.onLoad)zt.onLoad(this)}sr.delete(this),It.manager.itemEnd(_t)}function Ut(Ft){if(Nt(),Rt)Rt(Ft);ss.remove(`image:${_t}`);let Ot=sr.get(this)||[];for(let zt=0;zt<Ot.length;zt++){let Ht=Ot[zt];if(Ht.onError)Ht.onError(Ft)}sr.delete(this),It.manager.itemError(_t),It.manager.itemEnd(_t)}function Nt(){Lt.removeEventListener("load",Dt,!1),Lt.removeEventListener("error",Ut,!1)}if(Lt.addEventListener("load",Dt,!1),Lt.addEventListener("error",Ut,!1),_t.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)Lt.crossOrigin=this.crossOrigin}return ss.add(`image:${_t}`,Lt),It.manager.itemStart(_t),Lt.src=_t,Lt}}class At extends H{constructor(_t){super(_t)}load(_t,Mt,Tt,Rt){let It=this,Pt=new we,Lt=new J(this.manager);return Lt.setResponseType("arraybuffer"),Lt.setRequestHeader(this.requestHeader),Lt.setPath(this.path),Lt.setWithCredentials(It.withCredentials),Lt.load(_t,function(Dt){let Ut;try{Ut=It.parse(Dt)}catch(Nt){if(Rt!==void 0)Rt(Nt);else{console.error(Nt);return}}if(Ut.image!==void 0)Pt.image=Ut.image;else if(Ut.data!==void 0)Pt.image.width=Ut.width,Pt.image.height=Ut.height,Pt.image.data=Ut.data;if(Pt.wrapS=Ut.wrapS!==void 0?Ut.wrapS:1001,Pt.wrapT=Ut.wrapT!==void 0?Ut.wrapT:1001,Pt.magFilter=Ut.magFilter!==void 0?Ut.magFilter:1006,Pt.minFilter=Ut.minFilter!==void 0?Ut.minFilter:1006,Pt.anisotropy=Ut.anisotropy!==void 0?Ut.anisotropy:1,Ut.colorSpace!==void 0)Pt.colorSpace=Ut.colorSpace;if(Ut.flipY!==void 0)Pt.flipY=Ut.flipY;if(Ut.format!==void 0)Pt.format=Ut.format;if(Ut.type!==void 0)Pt.type=Ut.type;if(Ut.mipmaps!==void 0)Pt.mipmaps=Ut.mipmaps,Pt.minFilter=1008;if(Ut.mipmapCount===1)Pt.minFilter=1006;if(Ut.generateMipmaps!==void 0)Pt.generateMipmaps=Ut.generateMipmaps;if(Pt.needsUpdate=!0,Mt)Mt(Pt,Ut)},Tt,Rt),Pt}}class Ee extends H{constructor(_t){super(_t)}load(_t,Mt,Tt,Rt){let It=new S,Pt=new ol(this.manager);return Pt.setCrossOrigin(this.crossOrigin),Pt.setPath(this.path),Pt.load(_t,function(Lt){if(It.image=Lt,It.needsUpdate=!0,Mt!==void 0)Mt(It)},Tt,Rt),It}}class Ns extends g{constructor(_t,Mt=1){super();this.isLight=!0,this.type="Light",this.color=new n(_t),this.intensity=Mt}dispose(){}copy(_t,Mt){return super.copy(_t,Mt),this.color.copy(_t.color),this.intensity=_t.intensity,this}toJSON(_t){let Mt=super.toJSON(_t);if(Mt.object.color=this.color.getHex(),Mt.object.intensity=this.intensity,this.groundColor!==void 0)Mt.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)Mt.object.distance=this.distance;if(this.angle!==void 0)Mt.object.angle=this.angle;if(this.decay!==void 0)Mt.object.decay=this.decay;if(this.penumbra!==void 0)Mt.object.penumbra=this.penumbra;if(this.shadow!==void 0)Mt.object.shadow=this.shadow.toJSON();if(this.target!==void 0)Mt.object.target=this.target.uuid;return Mt}}class yt extends Ns{constructor(_t,Mt,Tt){super(_t,Tt);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(g.DEFAULT_UP),this.updateMatrix(),this.groundColor=new n(Mt)}copy(_t,Mt){return super.copy(_t,Mt),this.groundColor.copy(_t.groundColor),this}}var po=new r,ac=new e,oc=new e;class Na{constructor(_t){this.camera=_t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new o(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new r,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Or,this._frameExtents=new o(1,1),this._viewportCount=1,this._viewports=[new d(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(_t){let Mt=this.camera,Tt=this.matrix;if(ac.setFromMatrixPosition(_t.matrixWorld),Mt.position.copy(ac),oc.setFromMatrixPosition(_t.target.matrixWorld),Mt.lookAt(oc),Mt.updateMatrixWorld(),po.multiplyMatrices(Mt.projectionMatrix,Mt.matrixWorldInverse),this._frustum.setFromProjectionMatrix(po,Mt.coordinateSystem,Mt.reversedDepth),Mt.reversedDepth)Tt.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,1,0,0,0,0,1);else Tt.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1);Tt.multiply(po)}getViewport(_t){return this._viewports[_t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(_t){return this.camera=_t.camera.clone(),this.intensity=_t.intensity,this.bias=_t.bias,this.radius=_t.radius,this.autoUpdate=_t.autoUpdate,this.needsUpdate=_t.needsUpdate,this.normalBias=_t.normalBias,this.blurSamples=_t.blurSamples,this.mapSize.copy(_t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let _t={};if(this.intensity!==1)_t.intensity=this.intensity;if(this.bias!==0)_t.bias=this.bias;if(this.normalBias!==0)_t.normalBias=this.normalBias;if(this.radius!==1)_t.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)_t.mapSize=this.mapSize.toArray();return _t.camera=this.camera.toJSON(!1).object,delete _t.camera.matrix,_t}}class ch extends Na{constructor(){super(new v(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(_t){let Mt=this.camera,Tt=Ps*2*_t.angle*this.focus,Rt=this.mapSize.width/this.mapSize.height*this.aspect,It=_t.distance||Mt.far;if(Tt!==Mt.fov||Rt!==Mt.aspect||It!==Mt.far)Mt.fov=Tt,Mt.aspect=Rt,Mt.far=It,Mt.updateProjectionMatrix();super.updateMatrices(_t)}copy(_t){return super.copy(_t),this.focus=_t.focus,this}}class bt extends Ns{constructor(_t,Mt,Tt=0,Rt=Math.PI/3,It=0,Pt=2){super(_t,Mt);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(g.DEFAULT_UP),this.updateMatrix(),this.target=new g,this.distance=Tt,this.angle=Rt,this.penumbra=It,this.decay=Pt,this.map=null,this.shadow=new ch}get power(){return this.intensity*Math.PI}set power(_t){this.intensity=_t/Math.PI}dispose(){this.shadow.dispose()}copy(_t,Mt){return super.copy(_t,Mt),this.distance=_t.distance,this.angle=_t.angle,this.penumbra=_t.penumbra,this.decay=_t.decay,this.target=_t.target.clone(),this.shadow=_t.shadow.clone(),this}}var lc=new r,Ar=new e,mo=new e;class hh extends Na{constructor(){super(new v(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new o(4,2),this._viewportCount=6,this._viewports=[new d(2,1,1,1),new d(0,1,1,1),new d(3,1,1,1),new d(1,1,1,1),new d(3,0,1,1),new d(1,0,1,1)],this._cubeDirections=[new e(1,0,0),new e(-1,0,0),new e(0,0,1),new e(0,0,-1),new e(0,1,0),new e(0,-1,0)],this._cubeUps=[new e(0,1,0),new e(0,1,0),new e(0,1,0),new e(0,1,0),new e(0,0,1),new e(0,0,-1)]}updateMatrices(_t,Mt=0){let Tt=this.camera,Rt=this.matrix,It=_t.distance||Tt.far;if(It!==Tt.far)Tt.far=It,Tt.updateProjectionMatrix();Ar.setFromMatrixPosition(_t.matrixWorld),Tt.position.copy(Ar),mo.copy(Tt.position),mo.add(this._cubeDirections[Mt]),Tt.up.copy(this._cubeUps[Mt]),Tt.lookAt(mo),Tt.updateMatrixWorld(),Rt.makeTranslation(-Ar.x,-Ar.y,-Ar.z),lc.multiplyMatrices(Tt.projectionMatrix,Tt.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lc,Tt.coordinateSystem,Tt.reversedDepth)}}class W extends Ns{constructor(_t,Mt,Tt=0,Rt=2){super(_t,Mt);this.isPointLight=!0,this.type="PointLight",this.distance=Tt,this.decay=Rt,this.shadow=new hh}get power(){return this.intensity*4*Math.PI}set power(_t){this.intensity=_t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(_t,Mt){return super.copy(_t,Mt),this.distance=_t.distance,this.decay=_t.decay,this.shadow=_t.shadow.clone(),this}}class Ue extends Ia{constructor(_t=-1,Mt=1,Tt=1,Rt=-1,It=0.1,Pt=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=_t,this.right=Mt,this.top=Tt,this.bottom=Rt,this.near=It,this.far=Pt,this.updateProjectionMatrix()}copy(_t,Mt){return super.copy(_t,Mt),this.left=_t.left,this.right=_t.right,this.top=_t.top,this.bottom=_t.bottom,this.near=_t.near,this.far=_t.far,this.zoom=_t.zoom,this.view=_t.view===null?null:Object.assign({},_t.view),this}setViewOffset(_t,Mt,Tt,Rt,It,Pt){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=_t,this.view.fullHeight=Mt,this.view.offsetX=Tt,this.view.offsetY=Rt,this.view.width=It,this.view.height=Pt,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let _t=(this.right-this.left)/(2*this.zoom),Mt=(this.top-this.bottom)/(2*this.zoom),Tt=(this.right+this.left)/2,Rt=(this.top+this.bottom)/2,It=Tt-_t,Pt=Tt+_t,Lt=Rt+Mt,Dt=Rt-Mt;if(this.view!==null&&this.view.enabled){let Ut=(this.right-this.left)/this.view.fullWidth/this.zoom,Nt=(this.top-this.bottom)/this.view.fullHeight/this.zoom;It+=Ut*this.view.offsetX,Pt=It+Ut*this.view.width,Lt-=Nt*this.view.offsetY,Dt=Lt-Nt*this.view.height}this.projectionMatrix.makeOrthographic(It,Pt,Lt,Dt,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(_t){let Mt=super.toJSON(_t);if(Mt.object.zoom=this.zoom,Mt.object.left=this.left,Mt.object.right=this.right,Mt.object.top=this.top,Mt.object.bottom=this.bottom,Mt.object.near=this.near,Mt.object.far=this.far,this.view!==null)Mt.object.view=Object.assign({},this.view);return Mt}}class uh extends Na{constructor(){super(new Ue(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class ee extends Ns{constructor(_t,Mt){super(_t,Mt);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(g.DEFAULT_UP),this.updateMatrix(),this.target=new g,this.shadow=new uh}dispose(){this.shadow.dispose()}copy(_t){return super.copy(_t),this.target=_t.target.clone(),this.shadow=_t.shadow.clone(),this}}class vt extends Ns{constructor(_t,Mt){super(_t,Mt);this.isAmbientLight=!0,this.type="AmbientLight"}}class he{static extractUrlBase(_t){let Mt=_t.lastIndexOf("/");if(Mt===-1)return"./";return _t.slice(0,Mt+1)}static resolveURL(_t,Mt){if(typeof _t!=="string"||_t==="")return"";if(/^https?:\/\//i.test(Mt)&&/^\//.test(_t))Mt=Mt.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(_t))return _t;if(/^data:.*,.*$/i.test(_t))return _t;if(/^blob:.*$/i.test(_t))return _t;return Mt+_t}}var go=new WeakMap;class wt extends H{constructor(_t){super(_t);if(this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")console.warn("THREE.ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(_t){return this.options=_t,this}load(_t,Mt,Tt,Rt){if(_t===void 0)_t="";if(this.path!==void 0)_t=this.path+_t;_t=this.manager.resolveURL(_t);let It=this,Pt=ss.get(`image-bitmap:${_t}`);if(Pt!==void 0){if(It.manager.itemStart(_t),Pt.then){Pt.then((Ut)=>{if(go.has(Pt)===!0){if(Rt)Rt(go.get(Pt));It.manager.itemError(_t),It.manager.itemEnd(_t)}else{if(Mt)Mt(Ut);return It.manager.itemEnd(_t),Ut}});return}return setTimeout(function(){if(Mt)Mt(Pt);It.manager.itemEnd(_t)},0),Pt}let Lt={};Lt.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",Lt.headers=this.requestHeader,Lt.signal=typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let Dt=fetch(_t,Lt).then(function(Ut){return Ut.blob()}).then(function(Ut){return createImageBitmap(Ut,Object.assign(It.options,{colorSpaceConversion:"none"}))}).then(function(Ut){if(ss.add(`image-bitmap:${_t}`,Ut),Mt)Mt(Ut);return It.manager.itemEnd(_t),Ut}).catch(function(Ut){if(Rt)Rt(Ut);go.set(Dt,Ut),ss.remove(`image-bitmap:${_t}`),It.manager.itemError(_t),It.manager.itemEnd(_t)});ss.add(`image-bitmap:${_t}`,Dt),It.manager.itemStart(_t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class ll extends v{constructor(_t=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=_t}}var cl="\\[\\]\\.:\\/",Yu=new RegExp("["+cl+"]","g"),hl="[^"+cl+"]",Zu="[^"+cl.replace("\\.","")+"]",Ju=/((?:WC+[\/:])*)/.source.replace("WC",hl),$u=/(WCOD+)?/.source.replace("WCOD",Zu),Ku=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hl),Qu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hl),ju=new RegExp("^"+Ju+$u+Ku+Qu+"$"),td=["material","materials","bones","map"];class dh{constructor(_t,Mt,Tt){let Rt=Tt||A.parseTrackName(Mt);this._targetGroup=_t,this._bindings=_t.subscribe_(Mt,Rt)}getValue(_t,Mt){this.bind();let Tt=this._targetGroup.nCachedObjects_,Rt=this._bindings[Tt];if(Rt!==void 0)Rt.getValue(_t,Mt)}setValue(_t,Mt){let Tt=this._bindings;for(let Rt=this._targetGroup.nCachedObjects_,It=Tt.length;Rt!==It;++Rt)Tt[Rt].setValue(_t,Mt)}bind(){let _t=this._bindings;for(let Mt=this._targetGroup.nCachedObjects_,Tt=_t.length;Mt!==Tt;++Mt)_t[Mt].bind()}unbind(){let _t=this._bindings;for(let Mt=this._targetGroup.nCachedObjects_,Tt=_t.length;Mt!==Tt;++Mt)_t[Mt].unbind()}}class A{constructor(_t,Mt,Tt){this.path=Mt,this.parsedPath=Tt||A.parseTrackName(Mt),this.node=A.findNode(_t,this.parsedPath.nodeName),this.rootNode=_t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(_t,Mt,Tt){if(!(_t&&_t.isAnimationObjectGroup))return new A(_t,Mt,Tt);else return new A.Composite(_t,Mt,Tt)}static sanitizeNodeName(_t){return _t.replace(/\s/g,"_").replace(Yu,"")}static parseTrackName(_t){let Mt=ju.exec(_t);if(Mt===null)throw Error("PropertyBinding: Cannot parse trackName: "+_t);let Tt={nodeName:Mt[2],objectName:Mt[3],objectIndex:Mt[4],propertyName:Mt[5],propertyIndex:Mt[6]},Rt=Tt.nodeName&&Tt.nodeName.lastIndexOf(".");if(Rt!==void 0&&Rt!==-1){let It=Tt.nodeName.substring(Rt+1);if(td.indexOf(It)!==-1)Tt.nodeName=Tt.nodeName.substring(0,Rt),Tt.objectName=It}if(Tt.propertyName===null||Tt.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+_t);return Tt}static findNode(_t,Mt){if(Mt===void 0||Mt===""||Mt==="."||Mt===-1||Mt===_t.name||Mt===_t.uuid)return _t;if(_t.skeleton){let Tt=_t.skeleton.getBoneByName(Mt);if(Tt!==void 0)return Tt}if(_t.children){let Tt=function(It){for(let Pt=0;Pt<It.length;Pt++){let Lt=It[Pt];if(Lt.name===Mt||Lt.uuid===Mt)return Lt;let Dt=Tt(Lt.children);if(Dt)return Dt}return null},Rt=Tt(_t.children);if(Rt)return Rt}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(_t,Mt){_t[Mt]=this.targetObject[this.propertyName]}_getValue_array(_t,Mt){let Tt=this.resolvedProperty;for(let Rt=0,It=Tt.length;Rt!==It;++Rt)_t[Mt++]=Tt[Rt]}_getValue_arrayElement(_t,Mt){_t[Mt]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(_t,Mt){this.resolvedProperty.toArray(_t,Mt)}_setValue_direct(_t,Mt){this.targetObject[this.propertyName]=_t[Mt]}_setValue_direct_setNeedsUpdate(_t,Mt){this.targetObject[this.propertyName]=_t[Mt],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(_t,Mt){this.targetObject[this.propertyName]=_t[Mt],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(_t,Mt){let Tt=this.resolvedProperty;for(let Rt=0,It=Tt.length;Rt!==It;++Rt)Tt[Rt]=_t[Mt++]}_setValue_array_setNeedsUpdate(_t,Mt){let Tt=this.resolvedProperty;for(let Rt=0,It=Tt.length;Rt!==It;++Rt)Tt[Rt]=_t[Mt++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(_t,Mt){let Tt=this.resolvedProperty;for(let Rt=0,It=Tt.length;Rt!==It;++Rt)Tt[Rt]=_t[Mt++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(_t,Mt){this.resolvedProperty[this.propertyIndex]=_t[Mt]}_setValue_arrayElement_setNeedsUpdate(_t,Mt){this.resolvedProperty[this.propertyIndex]=_t[Mt],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(_t,Mt){this.resolvedProperty[this.propertyIndex]=_t[Mt],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(_t,Mt){this.resolvedProperty.fromArray(_t,Mt)}_setValue_fromArray_setNeedsUpdate(_t,Mt){this.resolvedProperty.fromArray(_t,Mt),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(_t,Mt){this.resolvedProperty.fromArray(_t,Mt),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(_t,Mt){this.bind(),this.getValue(_t,Mt)}_setValue_unbound(_t,Mt){this.bind(),this.setValue(_t,Mt)}bind(){let _t=this.node,Mt=this.parsedPath,{objectName:Tt,propertyName:Rt,propertyIndex:It}=Mt;if(!_t)_t=A.findNode(this.rootNode,Mt.nodeName),this.node=_t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!_t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(Tt){let Ut=Mt.objectIndex;switch(Tt){case"materials":if(!_t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!_t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}_t=_t.material.materials;break;case"bones":if(!_t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}_t=_t.skeleton.bones;for(let Nt=0;Nt<_t.length;Nt++)if(_t[Nt].name===Ut){Ut=Nt;break}break;case"map":if("map"in _t){_t=_t.map;break}if(!_t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!_t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}_t=_t.material.map;break;default:if(_t[Tt]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}_t=_t[Tt]}if(Ut!==void 0){if(_t[Ut]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,_t);return}_t=_t[Ut]}}let Pt=_t[Rt];if(Pt===void 0){let Ut=Mt.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+Ut+"."+Rt+" but it wasn't found.",_t);return}let Lt=this.Versioning.None;if(this.targetObject=_t,_t.isMaterial===!0)Lt=this.Versioning.NeedsUpdate;else if(_t.isObject3D===!0)Lt=this.Versioning.MatrixWorldNeedsUpdate;let Dt=this.BindingType.Direct;if(It!==void 0){if(Rt==="morphTargetInfluences"){if(!_t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!_t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(_t.morphTargetDictionary[It]!==void 0)It=_t.morphTargetDictionary[It]}Dt=this.BindingType.ArrayElement,this.resolvedProperty=Pt,this.propertyIndex=It}else if(Pt.fromArray!==void 0&&Pt.toArray!==void 0)Dt=this.BindingType.HasFromToArray,this.resolvedProperty=Pt;else if(Array.isArray(Pt))Dt=this.BindingType.EntireArray,this.resolvedProperty=Pt;else this.propertyName=Rt;this.getValue=this.GetterByBindingType[Dt],this.setValue=this.SetterByBindingTypeAndVersioning[Dt][Lt]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}A.Composite=dh;A.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};A.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};A.prototype.GetterByBindingType=[A.prototype._getValue_direct,A.prototype._getValue_array,A.prototype._getValue_arrayElement,A.prototype._getValue_toArray];A.prototype.SetterByBindingTypeAndVersioning=[[A.prototype._setValue_direct,A.prototype._setValue_direct_setNeedsUpdate,A.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[A.prototype._setValue_array,A.prototype._setValue_array_setNeedsUpdate,A.prototype._setValue_array_setMatrixWorldNeedsUpdate],[A.prototype._setValue_arrayElement,A.prototype._setValue_arrayElement_setNeedsUpdate,A.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[A.prototype._setValue_fromArray,A.prototype._setValue_fromArray_setNeedsUpdate,A.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Pg=new Float32Array(1);var cc=new r;class He{constructor(_t,Mt,Tt=0,Rt=1/0){this.ray=new Ds(_t,Mt),this.near=Tt,this.far=Rt,this.camera=null,this.layers=new Nr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(_t,Mt){this.ray.set(_t,Mt)}setFromCamera(_t,Mt){if(Mt.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(Mt.matrixWorld),this.ray.direction.set(_t.x,_t.y,0.5).unproject(Mt).sub(this.ray.origin).normalize(),this.camera=Mt;else if(Mt.isOrthographicCamera)this.ray.origin.set(_t.x,_t.y,(Mt.near+Mt.far)/(Mt.near-Mt.far)).unproject(Mt),this.ray.direction.set(0,0,-1).transformDirection(Mt.matrixWorld),this.camera=Mt;else console.error("THREE.Raycaster: Unsupported camera type: "+Mt.type)}setFromXRController(_t){return cc.identity().extractRotation(_t.matrixWorld),this.ray.origin.setFromMatrixPosition(_t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cc),this}intersectObject(_t,Mt=!0,Tt=[]){return xo(_t,this,Tt,Mt),Tt.sort(hc),Tt}intersectObjects(_t,Mt=!0,Tt=[]){for(let Rt=0,It=_t.length;Rt<It;Rt++)xo(_t[Rt],this,Tt,Mt);return Tt.sort(hc),Tt}}function hc(_t,Mt){return _t.distance-Mt.distance}function xo(_t,Mt,Tt,Rt){let It=!0;if(_t.layers.test(Mt.layers)){if(_t.raycast(Mt,Tt)===!1)It=!1}if(It===!0&&Rt===!0){let Pt=_t.children;for(let Lt=0,Dt=Pt.length;Lt<Dt;Lt++)xo(Pt[Lt],Mt,Tt,!0)}}function ul(_t,Mt,Tt,Rt){let It=ed(Rt);switch(Tt){case 1021:return _t*Mt;case 1028:return _t*Mt/It.components*It.byteLength;case 1029:return _t*Mt/It.components*It.byteLength;case 1030:return _t*Mt*2/It.components*It.byteLength;case 1031:return _t*Mt*2/It.components*It.byteLength;case 1022:return _t*Mt*3/It.components*It.byteLength;case 1023:return _t*Mt*4/It.components*It.byteLength;case 1033:return _t*Mt*4/It.components*It.byteLength;case 33776:case 33777:return Math.floor((_t+3)/4)*Math.floor((Mt+3)/4)*8;case 33778:case 33779:return Math.floor((_t+3)/4)*Math.floor((Mt+3)/4)*16;case 35841:case 35843:return Math.max(_t,16)*Math.max(Mt,8)/4;case 35840:case 35842:return Math.max(_t,8)*Math.max(Mt,8)/2;case 36196:case 37492:return Math.floor((_t+3)/4)*Math.floor((Mt+3)/4)*8;case 37496:return Math.floor((_t+3)/4)*Math.floor((Mt+3)/4)*16;case 37808:return Math.floor((_t+3)/4)*Math.floor((Mt+3)/4)*16;case 37809:return Math.floor((_t+4)/5)*Math.floor((Mt+3)/4)*16;case 37810:return Math.floor((_t+4)/5)*Math.floor((Mt+4)/5)*16;case 37811:return Math.floor((_t+5)/6)*Math.floor((Mt+4)/5)*16;case 37812:return Math.floor((_t+5)/6)*Math.floor((Mt+5)/6)*16;case 37813:return Math.floor((_t+7)/8)*Math.floor((Mt+4)/5)*16;case 37814:return Math.floor((_t+7)/8)*Math.floor((Mt+5)/6)*16;case 37815:return Math.floor((_t+7)/8)*Math.floor((Mt+7)/8)*16;case 37816:return Math.floor((_t+9)/10)*Math.floor((Mt+4)/5)*16;case 37817:return Math.floor((_t+9)/10)*Math.floor((Mt+5)/6)*16;case 37818:return Math.floor((_t+9)/10)*Math.floor((Mt+7)/8)*16;case 37819:return Math.floor((_t+9)/10)*Math.floor((Mt+9)/10)*16;case 37820:return Math.floor((_t+11)/12)*Math.floor((Mt+9)/10)*16;case 37821:return Math.floor((_t+11)/12)*Math.floor((Mt+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(_t/4)*Math.ceil(Mt/4)*16;case 36283:case 36284:return Math.ceil(_t/4)*Math.ceil(Mt/4)*8;case 36285:case 36286:return Math.ceil(_t/4)*Math.ceil(Mt/4)*16}throw Error(`Unable to determine texture byte length for ${Tt} format.`)}function ed(_t){switch(_t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${_t}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="180";function Fh(){let _t=null,Mt=!1,Tt=null,Rt=null;function It(Pt,Lt){Tt(Pt,Lt),Rt=_t.requestAnimationFrame(It)}return{start:function(){if(Mt===!0)return;if(Tt===null)return;Rt=_t.requestAnimationFrame(It),Mt=!0},stop:function(){_t.cancelAnimationFrame(Rt),Mt=!1},setAnimationLoop:function(Pt){Tt=Pt},setContext:function(Pt){_t=Pt}}}function nd(_t){let Mt=new WeakMap;function Tt(Dt,Ut){let{array:Nt,usage:Ft}=Dt,Ot=Nt.byteLength,zt=_t.createBuffer();_t.bindBuffer(Ut,zt),_t.bufferData(Ut,Nt,Ft),Dt.onUploadCallback();let Ht;if(Nt instanceof Float32Array)Ht=_t.FLOAT;else if(typeof Float16Array<"u"&&Nt instanceof Float16Array)Ht=_t.HALF_FLOAT;else if(Nt instanceof Uint16Array)if(Dt.isFloat16BufferAttribute)Ht=_t.HALF_FLOAT;else Ht=_t.UNSIGNED_SHORT;else if(Nt instanceof Int16Array)Ht=_t.SHORT;else if(Nt instanceof Uint32Array)Ht=_t.UNSIGNED_INT;else if(Nt instanceof Int32Array)Ht=_t.INT;else if(Nt instanceof Int8Array)Ht=_t.BYTE;else if(Nt instanceof Uint8Array)Ht=_t.UNSIGNED_BYTE;else if(Nt instanceof Uint8ClampedArray)Ht=_t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+Nt);return{buffer:zt,type:Ht,bytesPerElement:Nt.BYTES_PER_ELEMENT,version:Dt.version,size:Ot}}function Rt(Dt,Ut,Nt){let{array:Ft,updateRanges:Ot}=Ut;if(_t.bindBuffer(Nt,Dt),Ot.length===0)_t.bufferSubData(Nt,0,Ft);else{Ot.sort((Ht,Vt)=>Ht.start-Vt.start);let zt=0;for(let Ht=1;Ht<Ot.length;Ht++){let Vt=Ot[zt],qt=Ot[Ht];if(qt.start<=Vt.start+Vt.count+1)Vt.count=Math.max(Vt.count,qt.start+qt.count-Vt.start);else++zt,Ot[zt]=qt}Ot.length=zt+1;for(let Ht=0,Vt=Ot.length;Ht<Vt;Ht++){let qt=Ot[Ht];_t.bufferSubData(Nt,qt.start*Ft.BYTES_PER_ELEMENT,Ft,qt.start,qt.count)}Ut.clearUpdateRanges()}Ut.onUploadCallback()}function It(Dt){if(Dt.isInterleavedBufferAttribute)Dt=Dt.data;return Mt.get(Dt)}function Pt(Dt){if(Dt.isInterleavedBufferAttribute)Dt=Dt.data;let Ut=Mt.get(Dt);if(Ut)_t.deleteBuffer(Ut.buffer),Mt.delete(Dt)}function Lt(Dt,Ut){if(Dt.isInterleavedBufferAttribute)Dt=Dt.data;if(Dt.isGLBufferAttribute){let Ft=Mt.get(Dt);if(!Ft||Ft.version<Dt.version)Mt.set(Dt,{buffer:Dt.buffer,type:Dt.type,bytesPerElement:Dt.elementSize,version:Dt.version});return}let Nt=Mt.get(Dt);if(Nt===void 0)Mt.set(Dt,Tt(Dt,Ut));else if(Nt.version<Dt.version){if(Nt.size!==Dt.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Rt(Nt.buffer,Dt,Ut),Nt.version=Dt.version}}return{get:It,remove:Pt,update:Lt}}var id=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sd=`#ifdef USE_ALPHAHASH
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
#endif`,rd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ad=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,od=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ld=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cd=`#ifdef USE_AOMAP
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
#endif`,hd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ud=`#ifdef USE_BATCHING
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
#endif`,dd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,md=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gd=`#ifdef USE_IRIDESCENCE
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
#endif`,_d=`#ifdef USE_BUMPMAP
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
#endif`,xd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Td=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ad=`#define PI 3.141592653589793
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
} // validated`,wd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rd=`vec3 transformedNormal = objectNormal;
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
#endif`,Cd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Id=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ld=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ud=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nd=`#ifdef USE_ENVMAP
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
#endif`,Fd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Od=`#ifdef USE_ENVMAP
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
#endif`,Bd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zd=`#ifdef USE_ENVMAP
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
#endif`,kd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wd=`#ifdef USE_GRADIENTMAP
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
}`,Xd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zd=`uniform bool receiveShadow;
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
#endif`,Jd=`#ifdef USE_ENVMAP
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
#endif`,$d=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tf=`PhysicalMaterial material;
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
#endif`,ef=`struct PhysicalMaterial {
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
}`,nf=`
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
#endif`,sf=`#if defined( RE_IndirectDiffuse )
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
#endif`,rf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,af=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,of=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,uf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,df=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ff=`#if defined( USE_POINTS_UV )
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
#endif`,pf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_f=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vf=`#ifdef USE_MORPHTARGETS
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
#endif`,yf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ef=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Af=`#ifdef USE_NORMALMAP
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
#endif`,wf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,If=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Df=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Uf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ff=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Of=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gf=`float getShadowMask() {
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
}`,Vf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wf=`#ifdef USE_SKINNING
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
#endif`,Xf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qf=`#ifdef USE_SKINNING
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
#endif`,Yf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$f=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kf=`#ifdef USE_TRANSMISSION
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
#endif`,Qf=`#ifdef USE_TRANSMISSION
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
#endif`,jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,np=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ip=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sp=`uniform sampler2D t2D;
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
}`,rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ap=`#ifdef ENVMAP_TYPE_CUBE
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
}`,op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cp=`#include <common>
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
}`,hp=`#if DEPTH_PACKING == 3200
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
}`,up=`#define DISTANCE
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
}`,dp=`#define DISTANCE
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mp=`uniform float scale;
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
}`,gp=`uniform vec3 diffuse;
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
}`,_p=`#include <common>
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
}`,xp=`uniform vec3 diffuse;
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
}`,vp=`#define LAMBERT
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
}`;var yp=`#define LAMBERT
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
}`,Mp=`#define MATCAP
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
}`,Sp=`#define MATCAP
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
}`,bp=`#define NORMAL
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
}`,Ep=`#define NORMAL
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
}`,Tp=`#define PHONG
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
}`,Ap=`#define PHONG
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
}`,wp=`#define STANDARD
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
}`,Rp=`#define STANDARD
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
}`,Cp=`#define TOON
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
}`,Ip=`#define TOON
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
}`,Pp=`uniform float size;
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
}`,Lp=`uniform vec3 diffuse;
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
}`,Dp=`#include <common>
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
}`,Up=`uniform vec3 color;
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
}`,Np=`uniform float rotation;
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
}`,Fp=`uniform vec3 diffuse;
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
}`,oi={alphahash_fragment:id,alphahash_pars_fragment:sd,alphamap_fragment:rd,alphamap_pars_fragment:ad,alphatest_fragment:od,alphatest_pars_fragment:ld,aomap_fragment:cd,aomap_pars_fragment:hd,batching_pars_vertex:ud,batching_vertex:dd,begin_vertex:fd,beginnormal_vertex:pd,bsdfs:md,iridescence_fragment:gd,bumpmap_pars_fragment:_d,clipping_planes_fragment:xd,clipping_planes_pars_fragment:vd,clipping_planes_pars_vertex:yd,clipping_planes_vertex:Md,color_fragment:Sd,color_pars_fragment:bd,color_pars_vertex:Ed,color_vertex:Td,common:Ad,cube_uv_reflection_fragment:wd,defaultnormal_vertex:Rd,displacementmap_pars_vertex:Cd,displacementmap_vertex:Id,emissivemap_fragment:Pd,emissivemap_pars_fragment:Ld,colorspace_fragment:Dd,colorspace_pars_fragment:Ud,envmap_fragment:Nd,envmap_common_pars_fragment:Fd,envmap_pars_fragment:Od,envmap_pars_vertex:Bd,envmap_physical_pars_fragment:Jd,envmap_vertex:zd,fog_vertex:kd,fog_pars_vertex:Hd,fog_fragment:Gd,fog_pars_fragment:Vd,gradientmap_pars_fragment:Wd,lightmap_pars_fragment:Xd,lights_lambert_fragment:qd,lights_lambert_pars_fragment:Yd,lights_pars_begin:Zd,lights_toon_fragment:$d,lights_toon_pars_fragment:Kd,lights_phong_fragment:Qd,lights_phong_pars_fragment:jd,lights_physical_fragment:tf,lights_physical_pars_fragment:ef,lights_fragment_begin:nf,lights_fragment_maps:sf,lights_fragment_end:rf,logdepthbuf_fragment:af,logdepthbuf_pars_fragment:of,logdepthbuf_pars_vertex:lf,logdepthbuf_vertex:cf,map_fragment:hf,map_pars_fragment:uf,map_particle_fragment:df,map_particle_pars_fragment:ff,metalnessmap_fragment:pf,metalnessmap_pars_fragment:mf,morphinstance_vertex:gf,morphcolor_vertex:_f,morphnormal_vertex:xf,morphtarget_pars_vertex:vf,morphtarget_vertex:yf,normal_fragment_begin:Mf,normal_fragment_maps:Sf,normal_pars_fragment:bf,normal_pars_vertex:Ef,normal_vertex:Tf,normalmap_pars_fragment:Af,clearcoat_normal_fragment_begin:wf,clearcoat_normal_fragment_maps:Rf,clearcoat_pars_fragment:Cf,iridescence_pars_fragment:If,opaque_fragment:Pf,packing:Lf,premultiplied_alpha_fragment:Df,project_vertex:Uf,dithering_fragment:Nf,dithering_pars_fragment:Ff,roughnessmap_fragment:Of,roughnessmap_pars_fragment:Bf,shadowmap_pars_fragment:zf,shadowmap_pars_vertex:kf,shadowmap_vertex:Hf,shadowmask_pars_fragment:Gf,skinbase_vertex:Vf,skinning_pars_vertex:Wf,skinning_vertex:Xf,skinnormal_vertex:qf,specularmap_fragment:Yf,specularmap_pars_fragment:Zf,tonemapping_fragment:Jf,tonemapping_pars_fragment:$f,transmission_fragment:Kf,transmission_pars_fragment:Qf,uv_pars_fragment:jf,uv_pars_vertex:tp,uv_vertex:ep,worldpos_vertex:np,background_vert:ip,background_frag:sp,backgroundCube_vert:rp,backgroundCube_frag:ap,cube_vert:op,cube_frag:lp,depth_vert:cp,depth_frag:hp,distanceRGBA_vert:up,distanceRGBA_frag:dp,equirect_vert:fp,equirect_frag:pp,linedashed_vert:mp,linedashed_frag:gp,meshbasic_vert:_p,meshbasic_frag:xp,meshlambert_vert:vp,meshlambert_frag:yp,meshmatcap_vert:Mp,meshmatcap_frag:Sp,meshnormal_vert:bp,meshnormal_frag:Ep,meshphong_vert:Tp,meshphong_frag:Ap,meshphysical_vert:wp,meshphysical_frag:Rp,meshtoon_vert:Cp,meshtoon_frag:Ip,points_vert:Pp,points_frag:Lp,shadow_vert:Dp,shadow_frag:Up,sprite_vert:Np,sprite_frag:Fp},Cn={common:{diffuse:{value:new n(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ai},alphaMap:{value:null},alphaMapTransform:{value:new ai},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ai}},envmap:{envMap:{value:null},envMapRotation:{value:new ai},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ai}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ai}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ai},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ai},normalScale:{value:new o(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ai},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ai}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ai}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ai}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new n(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new n(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ai},alphaTest:{value:0},uvTransform:{value:new ai}},sprite:{diffuse:{value:new n(16777215)},opacity:{value:1},center:{value:new o(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ai},alphaMap:{value:null},alphaMapTransform:{value:new ai},alphaTest:{value:0}}},as={basic:{uniforms:Oi([Cn.common,Cn.specularmap,Cn.envmap,Cn.aomap,Cn.lightmap,Cn.fog]),vertexShader:oi.meshbasic_vert,fragmentShader:oi.meshbasic_frag},lambert:{uniforms:Oi([Cn.common,Cn.specularmap,Cn.envmap,Cn.aomap,Cn.lightmap,Cn.emissivemap,Cn.bumpmap,Cn.normalmap,Cn.displacementmap,Cn.fog,Cn.lights,{emissive:{value:new n(0)}}]),vertexShader:oi.meshlambert_vert,fragmentShader:oi.meshlambert_frag},phong:{uniforms:Oi([Cn.common,Cn.specularmap,Cn.envmap,Cn.aomap,Cn.lightmap,Cn.emissivemap,Cn.bumpmap,Cn.normalmap,Cn.displacementmap,Cn.fog,Cn.lights,{emissive:{value:new n(0)},specular:{value:new n(1118481)},shininess:{value:30}}]),vertexShader:oi.meshphong_vert,fragmentShader:oi.meshphong_frag},standard:{uniforms:Oi([Cn.common,Cn.envmap,Cn.aomap,Cn.lightmap,Cn.emissivemap,Cn.bumpmap,Cn.normalmap,Cn.displacementmap,Cn.roughnessmap,Cn.metalnessmap,Cn.fog,Cn.lights,{emissive:{value:new n(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oi.meshphysical_vert,fragmentShader:oi.meshphysical_frag},toon:{uniforms:Oi([Cn.common,Cn.aomap,Cn.lightmap,Cn.emissivemap,Cn.bumpmap,Cn.normalmap,Cn.displacementmap,Cn.gradientmap,Cn.fog,Cn.lights,{emissive:{value:new n(0)}}]),vertexShader:oi.meshtoon_vert,fragmentShader:oi.meshtoon_frag},matcap:{uniforms:Oi([Cn.common,Cn.bumpmap,Cn.normalmap,Cn.displacementmap,Cn.fog,{matcap:{value:null}}]),vertexShader:oi.meshmatcap_vert,fragmentShader:oi.meshmatcap_frag},points:{uniforms:Oi([Cn.points,Cn.fog]),vertexShader:oi.points_vert,fragmentShader:oi.points_frag},dashed:{uniforms:Oi([Cn.common,Cn.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oi.linedashed_vert,fragmentShader:oi.linedashed_frag},depth:{uniforms:Oi([Cn.common,Cn.displacementmap]),vertexShader:oi.depth_vert,fragmentShader:oi.depth_frag},normal:{uniforms:Oi([Cn.common,Cn.bumpmap,Cn.normalmap,Cn.displacementmap,{opacity:{value:1}}]),vertexShader:oi.meshnormal_vert,fragmentShader:oi.meshnormal_frag},sprite:{uniforms:Oi([Cn.sprite,Cn.fog]),vertexShader:oi.sprite_vert,fragmentShader:oi.sprite_frag},background:{uniforms:{uvTransform:{value:new ai},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oi.background_vert,fragmentShader:oi.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ai}},vertexShader:oi.backgroundCube_vert,fragmentShader:oi.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oi.cube_vert,fragmentShader:oi.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oi.equirect_vert,fragmentShader:oi.equirect_frag},distanceRGBA:{uniforms:Oi([Cn.common,Cn.displacementmap,{referencePosition:{value:new e},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:oi.distanceRGBA_vert,fragmentShader:oi.distanceRGBA_frag},shadow:{uniforms:Oi([Cn.lights,Cn.fog,{color:{value:new n(0)},opacity:{value:1}}]),vertexShader:oi.shadow_vert,fragmentShader:oi.shadow_frag}};as.physical={uniforms:Oi([as.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ai},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ai},clearcoatNormalScale:{value:new o(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ai},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ai},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ai},sheen:{value:0},sheenColor:{value:new n(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ai},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ai},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ai},transmissionSamplerSize:{value:new o},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ai},attenuationDistance:{value:0},attenuationColor:{value:new n(0)},specularColor:{value:new n(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ai},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ai},anisotropyVector:{value:new o},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ai}}]),vertexShader:oi.meshphysical_vert,fragmentShader:oi.meshphysical_frag};var Fa={r:0,b:0,g:0},Fs=new es,Op=new r;function Bp(_t,Mt,Tt,Rt,It,Pt,Lt){let Dt=new n(0),Ut=Pt===!0?0:1,Nt,Ft,Ot=null,zt=0,Ht=null;function Vt(Wt){let $t=Wt.isScene===!0?Wt.background:null;if($t&&$t.isTexture)$t=(Wt.backgroundBlurriness>0?Tt:Mt).get($t);return $t}function qt(Wt){let $t=!1,sn=Vt(Wt);if(sn===null)Bt(Dt,Ut);else if(sn&&sn.isColor)Bt(sn,1),$t=!0;let Qt=_t.xr.getEnvironmentBlendMode();if(Qt==="additive")Rt.buffers.color.setClear(0,0,0,1,Lt);else if(Qt==="alpha-blend")Rt.buffers.color.setClear(0,0,0,0,Lt);if(_t.autoClear||$t)Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),_t.clear(_t.autoClearColor,_t.autoClearDepth,_t.autoClearStencil)}function kt(Wt,$t){let sn=Vt($t);if(sn&&(sn.isCubeTexture||sn.mapping===Pr)){if(Ft===void 0)Ft=new t(new G(1,1,1),new Q({name:"BackgroundCubeMaterial",uniforms:Us(as.backgroundCube.uniforms),vertexShader:as.backgroundCube.vertexShader,fragmentShader:as.backgroundCube.fragmentShader,side:P,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),Ft.geometry.deleteAttribute("normal"),Ft.geometry.deleteAttribute("uv"),Ft.onBeforeRender=function(Qt,tn,an){this.matrixWorld.copyPosition(an.matrixWorld)},Object.defineProperty(Ft.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),It.update(Ft);if(Fs.copy($t.backgroundRotation),Fs.x*=-1,Fs.y*=-1,Fs.z*=-1,sn.isCubeTexture&&sn.isRenderTargetTexture===!1)Fs.y*=-1,Fs.z*=-1;if(Ft.material.uniforms.envMap.value=sn,Ft.material.uniforms.flipEnvMap.value=sn.isCubeTexture&&sn.isRenderTargetTexture===!1?-1:1,Ft.material.uniforms.backgroundBlurriness.value=$t.backgroundBlurriness,Ft.material.uniforms.backgroundIntensity.value=$t.backgroundIntensity,Ft.material.uniforms.backgroundRotation.value.setFromMatrix4(Op.makeRotationFromEuler(Fs)),Ft.material.toneMapped=l.getTransfer(sn.colorSpace)!==vi,Ot!==sn||zt!==sn.version||Ht!==_t.toneMapping)Ft.material.needsUpdate=!0,Ot=sn,zt=sn.version,Ht=_t.toneMapping;Ft.layers.enableAll(),Wt.unshift(Ft,Ft.geometry,Ft.material,0,0,null)}else if(sn&&sn.isTexture){if(Nt===void 0)Nt=new t(new w(2,2),new Q({name:"BackgroundMaterial",uniforms:Us(as.background.uniforms),vertexShader:as.background.vertexShader,fragmentShader:as.background.fragmentShader,side:oe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),Nt.geometry.deleteAttribute("normal"),Object.defineProperty(Nt.material,"map",{get:function(){return this.uniforms.t2D.value}}),It.update(Nt);if(Nt.material.uniforms.t2D.value=sn,Nt.material.uniforms.backgroundIntensity.value=$t.backgroundIntensity,Nt.material.toneMapped=l.getTransfer(sn.colorSpace)!==vi,sn.matrixAutoUpdate===!0)sn.updateMatrix();if(Nt.material.uniforms.uvTransform.value.copy(sn.matrix),Ot!==sn||zt!==sn.version||Ht!==_t.toneMapping)Nt.material.needsUpdate=!0,Ot=sn,zt=sn.version,Ht=_t.toneMapping;Nt.layers.enableAll(),Wt.unshift(Nt,Nt.geometry,Nt.material,0,0,null)}}function Bt(Wt,$t){Wt.getRGB(Fa,Ko(_t)),Rt.buffers.color.setClear(Fa.r,Fa.g,Fa.b,$t,Lt)}function Jt(){if(Ft!==void 0)Ft.geometry.dispose(),Ft.material.dispose(),Ft=void 0;if(Nt!==void 0)Nt.geometry.dispose(),Nt.material.dispose(),Nt=void 0}return{getClearColor:function(){return Dt},setClearColor:function(Wt,$t=1){Dt.set(Wt),Ut=$t,Bt(Dt,Ut)},getClearAlpha:function(){return Ut},setClearAlpha:function(Wt){Ut=Wt,Bt(Dt,Ut)},render:qt,addToRenderList:kt,dispose:Jt}}function zp(_t,Mt){let Tt=_t.getParameter(_t.MAX_VERTEX_ATTRIBS),Rt={},It=zt(null),Pt=It,Lt=!1;function Dt(Zt,jt,un,fn,dn){let yn=!1,gn=Ot(fn,un,jt);if(Pt!==gn)Pt=gn,Nt(Pt.object);if(yn=Ht(Zt,fn,un,dn),yn)Vt(Zt,fn,un,dn);if(dn!==null)Mt.update(dn,_t.ELEMENT_ARRAY_BUFFER);if(yn||Lt){if(Lt=!1,$t(Zt,jt,un,fn),dn!==null)_t.bindBuffer(_t.ELEMENT_ARRAY_BUFFER,Mt.get(dn).buffer)}}function Ut(){return _t.createVertexArray()}function Nt(Zt){return _t.bindVertexArray(Zt)}function Ft(Zt){return _t.deleteVertexArray(Zt)}function Ot(Zt,jt,un){let fn=un.wireframe===!0,dn=Rt[Zt.id];if(dn===void 0)dn={},Rt[Zt.id]=dn;let yn=dn[jt.id];if(yn===void 0)yn={},dn[jt.id]=yn;let gn=yn[fn];if(gn===void 0)gn=zt(Ut()),yn[fn]=gn;return gn}function zt(Zt){let jt=[],un=[],fn=[];for(let dn=0;dn<Tt;dn++)jt[dn]=0,un[dn]=0,fn[dn]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:jt,enabledAttributes:un,attributeDivisors:fn,object:Zt,attributes:{},index:null}}function Ht(Zt,jt,un,fn){let dn=Pt.attributes,yn=jt.attributes,gn=0,bn=un.getAttributes();for(let pn in bn)if(bn[pn].location>=0){let Fn=dn[pn],ti=yn[pn];if(ti===void 0){if(pn==="instanceMatrix"&&Zt.instanceMatrix)ti=Zt.instanceMatrix;if(pn==="instanceColor"&&Zt.instanceColor)ti=Zt.instanceColor}if(Fn===void 0)return!0;if(Fn.attribute!==ti)return!0;if(ti&&Fn.data!==ti.data)return!0;gn++}if(Pt.attributesNum!==gn)return!0;if(Pt.index!==fn)return!0;return!1}function Vt(Zt,jt,un,fn){let dn={},yn=jt.attributes,gn=0,bn=un.getAttributes();for(let pn in bn)if(bn[pn].location>=0){let Fn=yn[pn];if(Fn===void 0){if(pn==="instanceMatrix"&&Zt.instanceMatrix)Fn=Zt.instanceMatrix;if(pn==="instanceColor"&&Zt.instanceColor)Fn=Zt.instanceColor}let ti={};if(ti.attribute=Fn,Fn&&Fn.data)ti.data=Fn.data;dn[pn]=ti,gn++}Pt.attributes=dn,Pt.attributesNum=gn,Pt.index=fn}function qt(){let Zt=Pt.newAttributes;for(let jt=0,un=Zt.length;jt<un;jt++)Zt[jt]=0}function kt(Zt){Bt(Zt,0)}function Bt(Zt,jt){let un=Pt.newAttributes,fn=Pt.enabledAttributes,dn=Pt.attributeDivisors;if(un[Zt]=1,fn[Zt]===0)_t.enableVertexAttribArray(Zt),fn[Zt]=1;if(dn[Zt]!==jt)_t.vertexAttribDivisor(Zt,jt),dn[Zt]=jt}function Jt(){let Zt=Pt.newAttributes,jt=Pt.enabledAttributes;for(let un=0,fn=jt.length;un<fn;un++)if(jt[un]!==Zt[un])_t.disableVertexAttribArray(un),jt[un]=0}function Wt(Zt,jt,un,fn,dn,yn,gn){if(gn===!0)_t.vertexAttribIPointer(Zt,jt,un,dn,yn);else _t.vertexAttribPointer(Zt,jt,un,fn,dn,yn)}function $t(Zt,jt,un,fn){qt();let dn=fn.attributes,yn=un.getAttributes(),gn=jt.defaultAttributeValues;for(let bn in yn){let pn=yn[bn];if(pn.location>=0){let Pn=dn[bn];if(Pn===void 0){if(bn==="instanceMatrix"&&Zt.instanceMatrix)Pn=Zt.instanceMatrix;if(bn==="instanceColor"&&Zt.instanceColor)Pn=Zt.instanceColor}if(Pn!==void 0){let Fn=Pn.normalized,ti=Pn.itemSize,ui=Mt.get(Pn);if(ui===void 0)continue;let{buffer:Ai,type:di,bytesPerElement:xn}=ui,In=di===_t.INT||di===_t.UNSIGNED_INT||Pn.gpuType===bo;if(Pn.isInterleavedBufferAttribute){let wn=Pn.data,Wn=wn.stride,ni=Pn.offset;if(wn.isInstancedInterleavedBuffer){for(let ii=0;ii<pn.locationSize;ii++)Bt(pn.location+ii,wn.meshPerAttribute);if(Zt.isInstancedMesh!==!0&&fn._maxInstanceCount===void 0)fn._maxInstanceCount=wn.meshPerAttribute*wn.count}else for(let ii=0;ii<pn.locationSize;ii++)kt(pn.location+ii);_t.bindBuffer(_t.ARRAY_BUFFER,Ai);for(let ii=0;ii<pn.locationSize;ii++)Wt(pn.location+ii,ti/pn.locationSize,di,Fn,Wn*xn,(ni+ti/pn.locationSize*ii)*xn,In)}else{if(Pn.isInstancedBufferAttribute){for(let wn=0;wn<pn.locationSize;wn++)Bt(pn.location+wn,Pn.meshPerAttribute);if(Zt.isInstancedMesh!==!0&&fn._maxInstanceCount===void 0)fn._maxInstanceCount=Pn.meshPerAttribute*Pn.count}else for(let wn=0;wn<pn.locationSize;wn++)kt(pn.location+wn);_t.bindBuffer(_t.ARRAY_BUFFER,Ai);for(let wn=0;wn<pn.locationSize;wn++)Wt(pn.location+wn,ti/pn.locationSize,di,Fn,ti*xn,ti/pn.locationSize*wn*xn,In)}}else if(gn!==void 0){let Fn=gn[bn];if(Fn!==void 0)switch(Fn.length){case 2:_t.vertexAttrib2fv(pn.location,Fn);break;case 3:_t.vertexAttrib3fv(pn.location,Fn);break;case 4:_t.vertexAttrib4fv(pn.location,Fn);break;default:_t.vertexAttrib1fv(pn.location,Fn)}}}}Jt()}function sn(){an();for(let Zt in Rt){let jt=Rt[Zt];for(let un in jt){let fn=jt[un];for(let dn in fn)Ft(fn[dn].object),delete fn[dn];delete jt[un]}delete Rt[Zt]}}function Qt(Zt){if(Rt[Zt.id]===void 0)return;let jt=Rt[Zt.id];for(let un in jt){let fn=jt[un];for(let dn in fn)Ft(fn[dn].object),delete fn[dn];delete jt[un]}delete Rt[Zt.id]}function tn(Zt){for(let jt in Rt){let un=Rt[jt];if(un[Zt.id]===void 0)continue;let fn=un[Zt.id];for(let dn in fn)Ft(fn[dn].object),delete fn[dn];delete un[Zt.id]}}function an(){if(Yt(),Lt=!0,Pt===It)return;Pt=It,Nt(Pt.object)}function Yt(){It.geometry=null,It.program=null,It.wireframe=!1}return{setup:Dt,reset:an,resetDefaultState:Yt,dispose:sn,releaseStatesOfGeometry:Qt,releaseStatesOfProgram:tn,initAttributes:qt,enableAttribute:kt,disableUnusedAttributes:Jt}}function kp(_t,Mt,Tt){let Rt;function It(Nt){Rt=Nt}function Pt(Nt,Ft){_t.drawArrays(Rt,Nt,Ft),Tt.update(Ft,Rt,1)}function Lt(Nt,Ft,Ot){if(Ot===0)return;_t.drawArraysInstanced(Rt,Nt,Ft,Ot),Tt.update(Ft,Rt,Ot)}function Dt(Nt,Ft,Ot){if(Ot===0)return;Mt.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Rt,Nt,0,Ft,0,Ot);let Ht=0;for(let Vt=0;Vt<Ot;Vt++)Ht+=Ft[Vt];Tt.update(Ht,Rt,1)}function Ut(Nt,Ft,Ot,zt){if(Ot===0)return;let Ht=Mt.get("WEBGL_multi_draw");if(Ht===null)for(let Vt=0;Vt<Nt.length;Vt++)Lt(Nt[Vt],Ft[Vt],zt[Vt]);else{Ht.multiDrawArraysInstancedWEBGL(Rt,Nt,0,Ft,0,zt,0,Ot);let Vt=0;for(let qt=0;qt<Ot;qt++)Vt+=Ft[qt]*zt[qt];Tt.update(Vt,Rt,1)}}this.setMode=It,this.render=Pt,this.renderInstances=Lt,this.renderMultiDraw=Dt,this.renderMultiDrawInstances=Ut}function Hp(_t,Mt,Tt,Rt){let It;function Pt(){if(It!==void 0)return It;if(Mt.has("EXT_texture_filter_anisotropic")===!0){let tn=Mt.get("EXT_texture_filter_anisotropic");It=_t.getParameter(tn.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else It=0;return It}function Lt(tn){if(tn!==k&&Rt.convert(tn)!==_t.getParameter(_t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function Dt(tn){let an=tn===x&&(Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float"));if(tn!==c&&Rt.convert(tn)!==_t.getParameter(_t.IMPLEMENTATION_COLOR_READ_TYPE)&&tn!==T&&!an)return!1;return!0}function Ut(tn){if(tn==="highp"){if(_t.getShaderPrecisionFormat(_t.VERTEX_SHADER,_t.HIGH_FLOAT).precision>0&&_t.getShaderPrecisionFormat(_t.FRAGMENT_SHADER,_t.HIGH_FLOAT).precision>0)return"highp";tn="mediump"}if(tn==="mediump"){if(_t.getShaderPrecisionFormat(_t.VERTEX_SHADER,_t.MEDIUM_FLOAT).precision>0&&_t.getShaderPrecisionFormat(_t.FRAGMENT_SHADER,_t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let Nt=Tt.precision!==void 0?Tt.precision:"highp",Ft=Ut(Nt);if(Ft!==Nt)console.warn("THREE.WebGLRenderer:",Nt,"not supported, using",Ft,"instead."),Nt=Ft;let Ot=Tt.logarithmicDepthBuffer===!0,zt=Tt.reversedDepthBuffer===!0&&Mt.has("EXT_clip_control"),Ht=_t.getParameter(_t.MAX_TEXTURE_IMAGE_UNITS),Vt=_t.getParameter(_t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),qt=_t.getParameter(_t.MAX_TEXTURE_SIZE),kt=_t.getParameter(_t.MAX_CUBE_MAP_TEXTURE_SIZE),Bt=_t.getParameter(_t.MAX_VERTEX_ATTRIBS),Jt=_t.getParameter(_t.MAX_VERTEX_UNIFORM_VECTORS),Wt=_t.getParameter(_t.MAX_VARYING_VECTORS),$t=_t.getParameter(_t.MAX_FRAGMENT_UNIFORM_VECTORS),sn=Vt>0,Qt=_t.getParameter(_t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:Pt,getMaxPrecision:Ut,textureFormatReadable:Lt,textureTypeReadable:Dt,precision:Nt,logarithmicDepthBuffer:Ot,reversedDepthBuffer:zt,maxTextures:Ht,maxVertexTextures:Vt,maxTextureSize:qt,maxCubemapSize:kt,maxAttributes:Bt,maxVertexUniforms:Jt,maxVaryings:Wt,maxFragmentUniforms:$t,vertexTextures:sn,maxSamples:Qt}}function Gp(_t){let Mt=this,Tt=null,Rt=0,It=!1,Pt=!1,Lt=new j,Dt=new ai,Ut={value:null,needsUpdate:!1};this.uniform=Ut,this.numPlanes=0,this.numIntersection=0,this.init=function(Ot,zt){let Ht=Ot.length!==0||zt||Rt!==0||It;return It=zt,Rt=Ot.length,Ht},this.beginShadows=function(){Pt=!0,Ft(null)},this.endShadows=function(){Pt=!1},this.setGlobalState=function(Ot,zt){Tt=Ft(Ot,zt,0)},this.setState=function(Ot,zt,Ht){let{clippingPlanes:Vt,clipIntersection:qt,clipShadows:kt}=Ot,Bt=_t.get(Ot);if(!It||Vt===null||Vt.length===0||Pt&&!kt)if(Pt)Ft(null);else Nt();else{let Jt=Pt?0:Rt,Wt=Jt*4,$t=Bt.clippingState||null;Ut.value=$t,$t=Ft(Vt,zt,Wt,Ht);for(let sn=0;sn!==Wt;++sn)$t[sn]=Tt[sn];Bt.clippingState=$t,this.numIntersection=qt?this.numPlanes:0,this.numPlanes+=Jt}};function Nt(){if(Ut.value!==Tt)Ut.value=Tt,Ut.needsUpdate=Rt>0;Mt.numPlanes=Rt,Mt.numIntersection=0}function Ft(Ot,zt,Ht,Vt){let qt=Ot!==null?Ot.length:0,kt=null;if(qt!==0){if(kt=Ut.value,Vt!==!0||kt===null){let Bt=Ht+qt*4,Jt=zt.matrixWorldInverse;if(Dt.getNormalMatrix(Jt),kt===null||kt.length<Bt)kt=new Float32Array(Bt);for(let Wt=0,$t=Ht;Wt!==qt;++Wt,$t+=4)Lt.copy(Ot[Wt]).applyMatrix4(Jt,Dt),Lt.normal.toArray(kt,$t),kt[$t+3]=Lt.constant}Ut.value=kt,Ut.needsUpdate=!0}return Mt.numPlanes=qt,Mt.numIntersection=0,kt}}function Vp(_t){let Mt=new WeakMap;function Tt(Lt,Dt){if(Dt===ae)Lt.mapping=cr;else if(Dt===Ta)Lt.mapping=Ls;return Lt}function Rt(Lt){if(Lt&&Lt.isTexture){let Dt=Lt.mapping;if(Dt===ae||Dt===Ta)if(Mt.has(Lt)){let Ut=Mt.get(Lt).texture;return Tt(Ut,Lt.mapping)}else{let Ut=Lt.image;if(Ut&&Ut.height>0){let Nt=new jo(Ut.height);return Nt.fromEquirectangularTexture(_t,Lt),Mt.set(Lt,Nt),Lt.addEventListener("dispose",It),Tt(Nt.texture,Lt.mapping)}else return null}}return Lt}function It(Lt){let Dt=Lt.target;Dt.removeEventListener("dispose",It);let Ut=Mt.get(Dt);if(Ut!==void 0)Mt.delete(Dt),Ut.dispose()}function Pt(){Mt=new WeakMap}return{get:Rt,dispose:Pt}}var fr=4,fh=[0.125,0.215,0.35,0.446,0.526,0.582],zs=20,dl=new Ue,ph=new n,fl=null,pl=0,ml=0,gl=!1,Bs=(1+Math.sqrt(5))/2,dr=1/Bs,mh=[new e(-Bs,dr,0),new e(Bs,dr,0),new e(-dr,0,Bs),new e(dr,0,Bs),new e(0,Bs,-dr),new e(0,Bs,dr),new e(-1,1,-1),new e(1,1,-1),new e(-1,1,1),new e(1,1,1)],Wp=new e;class Ce{constructor(_t){this._renderer=_t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(_t,Mt=0,Tt=0.1,Rt=100,It={}){let{size:Pt=256,position:Lt=Wp}=It;fl=this._renderer.getRenderTarget(),pl=this._renderer.getActiveCubeFace(),ml=this._renderer.getActiveMipmapLevel(),gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(Pt);let Dt=this._allocateTargets();if(Dt.depthBuffer=!0,this._sceneToCubeUV(_t,Tt,Rt,Dt,Lt),Mt>0)this._blur(Dt,0,0,Mt);return this._applyPMREM(Dt),this._cleanup(Dt),Dt}fromEquirectangular(_t,Mt=null){return this._fromTexture(_t,Mt)}fromCubemap(_t,Mt=null){return this._fromTexture(_t,Mt)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=xh(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=_h(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(_t){this._lodMax=Math.floor(Math.log2(_t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let _t=0;_t<this._lodPlanes.length;_t++)this._lodPlanes[_t].dispose()}_cleanup(_t){this._renderer.setRenderTarget(fl,pl,ml),this._renderer.xr.enabled=gl,_t.scissorTest=!1,Oa(_t,0,0,_t.width,_t.height)}_fromTexture(_t,Mt){if(_t.mapping===cr||_t.mapping===Ls)this._setSize(_t.image.length===0?16:_t.image[0].width||_t.image[0].image.width);else this._setSize(_t.image.width/4);fl=this._renderer.getRenderTarget(),pl=this._renderer.getActiveCubeFace(),ml=this._renderer.getActiveMipmapLevel(),gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let Tt=Mt||this._allocateTargets();return this._textureToCubeUV(_t,Tt),this._applyPMREM(Tt),this._cleanup(Tt),Tt}_allocateTargets(){let _t=3*Math.max(this._cubeSize,112),Mt=4*this._cubeSize,Tt={magFilter:C,minFilter:C,generateMipmaps:!1,type:x,format:k,colorSpace:_,depthBuffer:!1},Rt=gh(_t,Mt,Tt);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==_t||this._pingPongRenderTarget.height!==Mt){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=gh(_t,Mt,Tt);let{_lodMax:It}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xp(It)),this._blurMaterial=qp(It,_t,Mt)}return Rt}_compileMaterial(_t){let Mt=new t(this._lodPlanes[0],_t);this._renderer.compile(Mt,dl)}_sceneToCubeUV(_t,Mt,Tt,Rt,It){let Dt=new v(90,1,Mt,Tt),Ut=[1,-1,1,1,1,1],Nt=[1,1,1,-1,-1,-1],Ft=this._renderer,{autoClear:Ot,toneMapping:zt}=Ft;if(Ft.getClearColor(ph),Ft.toneMapping=q,Ft.autoClear=!1,Ft.state.buffers.depth.getReversed())Ft.setRenderTarget(Rt),Ft.clearDepth(),Ft.setRenderTarget(null);let Vt=new i({name:"PMREM.Background",side:P,depthWrite:!1,depthTest:!1}),qt=new t(new G,Vt),kt=!1,Bt=_t.background;if(Bt){if(Bt.isColor)Vt.color.copy(Bt),_t.background=null,kt=!0}else Vt.color.copy(ph),kt=!0;for(let Jt=0;Jt<6;Jt++){let Wt=Jt%3;if(Wt===0)Dt.up.set(0,Ut[Jt],0),Dt.position.set(It.x,It.y,It.z),Dt.lookAt(It.x+Nt[Jt],It.y,It.z);else if(Wt===1)Dt.up.set(0,0,Ut[Jt]),Dt.position.set(It.x,It.y,It.z),Dt.lookAt(It.x,It.y+Nt[Jt],It.z);else Dt.up.set(0,Ut[Jt],0),Dt.position.set(It.x,It.y,It.z),Dt.lookAt(It.x,It.y,It.z+Nt[Jt]);let $t=this._cubeSize;if(Oa(Rt,Wt*$t,Jt>2?$t:0,$t,$t),Ft.setRenderTarget(Rt),kt)Ft.render(qt,Dt);Ft.render(_t,Dt)}qt.geometry.dispose(),qt.material.dispose(),Ft.toneMapping=zt,Ft.autoClear=Ot,_t.background=Bt}_textureToCubeUV(_t,Mt){let Tt=this._renderer,Rt=_t.mapping===cr||_t.mapping===Ls;if(Rt){if(this._cubemapMaterial===null)this._cubemapMaterial=xh();this._cubemapMaterial.uniforms.flipEnvMap.value=_t.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=_h();let It=Rt?this._cubemapMaterial:this._equirectMaterial,Pt=new t(this._lodPlanes[0],It),Lt=It.uniforms;Lt.envMap.value=_t;let Dt=this._cubeSize;Oa(Mt,0,0,3*Dt,2*Dt),Tt.setRenderTarget(Mt),Tt.render(Pt,dl)}_applyPMREM(_t){let Mt=this._renderer,Tt=Mt.autoClear;Mt.autoClear=!1;let Rt=this._lodPlanes.length;for(let It=1;It<Rt;It++){let Pt=Math.sqrt(this._sigmas[It]*this._sigmas[It]-this._sigmas[It-1]*this._sigmas[It-1]),Lt=mh[(Rt-It-1)%mh.length];this._blur(_t,It-1,It,Pt,Lt)}Mt.autoClear=Tt}_blur(_t,Mt,Tt,Rt,It){let Pt=this._pingPongRenderTarget;this._halfBlur(_t,Pt,Mt,Tt,Rt,"latitudinal",It),this._halfBlur(Pt,_t,Tt,Tt,Rt,"longitudinal",It)}_halfBlur(_t,Mt,Tt,Rt,It,Pt,Lt){let Dt=this._renderer,Ut=this._blurMaterial;if(Pt!=="latitudinal"&&Pt!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let Nt=3,Ft=new t(this._lodPlanes[Rt],Ut),Ot=Ut.uniforms,zt=this._sizeLods[Tt]-1,Ht=isFinite(It)?Math.PI/(2*zt):2*Math.PI/(2*zs-1),Vt=It/Ht,qt=isFinite(It)?1+Math.floor(Nt*Vt):zs;if(qt>zs)console.warn(`sigmaRadians, ${It}, is too large and will clip, as it requested ${qt} samples when the maximum is set to ${zs}`);let kt=[],Bt=0;for(let Qt=0;Qt<zs;++Qt){let tn=Qt/Vt,an=Math.exp(-tn*tn/2);if(kt.push(an),Qt===0)Bt+=an;else if(Qt<qt)Bt+=2*an}for(let Qt=0;Qt<kt.length;Qt++)kt[Qt]=kt[Qt]/Bt;if(Ot.envMap.value=_t.texture,Ot.samples.value=qt,Ot.weights.value=kt,Ot.latitudinal.value=Pt==="latitudinal",Lt)Ot.poleAxis.value=Lt;let{_lodMax:Jt}=this;Ot.dTheta.value=Ht,Ot.mipInt.value=Jt-Tt;let Wt=this._sizeLods[Rt],$t=3*Wt*(Rt>Jt-fr?Rt-Jt+fr:0),sn=4*(this._cubeSize-Wt);Oa(Mt,$t,sn,3*Wt,2*Wt),Dt.setRenderTarget(Mt),Dt.render(Ft,dl)}}function Xp(_t){let Mt=[],Tt=[],Rt=[],It=_t,Pt=_t-fr+1+fh.length;for(let Lt=0;Lt<Pt;Lt++){let Dt=Math.pow(2,It);Tt.push(Dt);let Ut=1/Dt;if(Lt>_t-fr)Ut=fh[Lt-_t+fr-1];else if(Lt===0)Ut=0;Rt.push(Ut);let Nt=1/(Dt-2),Ft=-Nt,Ot=1+Nt,zt=[Ft,Ft,Ot,Ft,Ot,Ot,Ft,Ft,Ot,Ot,Ft,Ot],Ht=6,Vt=6,qt=3,kt=2,Bt=1,Jt=new Float32Array(qt*Vt*Ht),Wt=new Float32Array(kt*Vt*Ht),$t=new Float32Array(Bt*Vt*Ht);for(let Qt=0;Qt<Ht;Qt++){let tn=Qt%3*2/3-1,an=Qt>2?0:-1,Yt=[tn,an,0,tn+0.6666666666666666,an,0,tn+0.6666666666666666,an+1,0,tn,an,0,tn+0.6666666666666666,an+1,0,tn,an+1,0];Jt.set(Yt,qt*Vt*Qt),Wt.set(zt,kt*Vt*Qt);let Zt=[Qt,Qt,Qt,Qt,Qt,Qt];$t.set(Zt,Bt*Vt*Qt)}let sn=new y;if(sn.setAttribute("position",new b(Jt,qt)),sn.setAttribute("uv",new b(Wt,kt)),sn.setAttribute("faceIndex",new b($t,Bt)),Mt.push(sn),It>fr)It--}return{lodPlanes:Mt,sizeLods:Tt,sigmas:Rt}}function gh(_t,Mt,Tt){let Rt=new K(_t,Mt,Tt);return Rt.texture.mapping=Pr,Rt.texture.name="PMREM.cubeUv",Rt.scissorTest=!0,Rt}function Oa(_t,Mt,Tt,Rt,It){_t.viewport.set(Mt,Tt,Rt,It),_t.scissor.set(Mt,Tt,Rt,It)}function qp(_t,Mt,Tt){let Rt=new Float32Array(zs),It=new e(0,1,0);return new Q({name:"SphericalGaussianBlur",defines:{n:zs,CUBEUV_TEXEL_WIDTH:1/Mt,CUBEUV_TEXEL_HEIGHT:1/Tt,CUBEUV_MAX_MIP:`${_t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:Rt},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:It}},vertexShader:vl(),fragmentShader:`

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
		`,blending:Ms,depthTest:!1,depthWrite:!1})}function _h(){return new Q({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vl(),fragmentShader:`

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
		`,blending:Ms,depthTest:!1,depthWrite:!1})}function xh(){return new Q({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ms,depthTest:!1,depthWrite:!1})}function vl(){return`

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
	`}function Yp(_t){let Mt=new WeakMap,Tt=null;function Rt(Dt){if(Dt&&Dt.isTexture){let Ut=Dt.mapping,Nt=Ut===ae||Ut===Ta,Ft=Ut===cr||Ut===Ls;if(Nt||Ft){let Ot=Mt.get(Dt),zt=Ot!==void 0?Ot.texture.pmremVersion:0;if(Dt.isRenderTargetTexture&&Dt.pmremVersion!==zt){if(Tt===null)Tt=new Ce(_t);return Ot=Nt?Tt.fromEquirectangular(Dt,Ot):Tt.fromCubemap(Dt,Ot),Ot.texture.pmremVersion=Dt.pmremVersion,Mt.set(Dt,Ot),Ot.texture}else if(Ot!==void 0)return Ot.texture;else{let Ht=Dt.image;if(Nt&&Ht&&Ht.height>0||Ft&&Ht&&It(Ht)){if(Tt===null)Tt=new Ce(_t);return Ot=Nt?Tt.fromEquirectangular(Dt):Tt.fromCubemap(Dt),Ot.texture.pmremVersion=Dt.pmremVersion,Mt.set(Dt,Ot),Dt.addEventListener("dispose",Pt),Ot.texture}else return null}}}return Dt}function It(Dt){let Ut=0,Nt=6;for(let Ft=0;Ft<Nt;Ft++)if(Dt[Ft]!==void 0)Ut++;return Ut===Nt}function Pt(Dt){let Ut=Dt.target;Ut.removeEventListener("dispose",Pt);let Nt=Mt.get(Ut);if(Nt!==void 0)Mt.delete(Ut),Nt.dispose()}function Lt(){if(Mt=new WeakMap,Tt!==null)Tt.dispose(),Tt=null}return{get:Rt,dispose:Lt}}function Zp(_t){let Mt={};function Tt(Rt){if(Mt[Rt]!==void 0)return Mt[Rt];let It;switch(Rt){case"WEBGL_depth_texture":It=_t.getExtension("WEBGL_depth_texture")||_t.getExtension("MOZ_WEBGL_depth_texture")||_t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":It=_t.getExtension("EXT_texture_filter_anisotropic")||_t.getExtension("MOZ_EXT_texture_filter_anisotropic")||_t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":It=_t.getExtension("WEBGL_compressed_texture_s3tc")||_t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||_t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":It=_t.getExtension("WEBGL_compressed_texture_pvrtc")||_t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:It=_t.getExtension(Rt)}return Mt[Rt]=It,It}return{has:function(Rt){return Tt(Rt)!==null},init:function(){Tt("EXT_color_buffer_float"),Tt("WEBGL_clip_cull_distance"),Tt("OES_texture_float_linear"),Tt("EXT_color_buffer_half_float"),Tt("WEBGL_multisampled_render_to_texture"),Tt("WEBGL_render_shared_exponent")},get:function(Rt){let It=Tt(Rt);if(It===null)or("THREE.WebGLRenderer: "+Rt+" extension not supported.");return It}}}function Jp(_t,Mt,Tt,Rt){let It={},Pt=new WeakMap;function Lt(Ot){let zt=Ot.target;if(zt.index!==null)Mt.remove(zt.index);for(let Vt in zt.attributes)Mt.remove(zt.attributes[Vt]);zt.removeEventListener("dispose",Lt),delete It[zt.id];let Ht=Pt.get(zt);if(Ht)Mt.remove(Ht),Pt.delete(zt);if(Rt.releaseStatesOfGeometry(zt),zt.isInstancedBufferGeometry===!0)delete zt._maxInstanceCount;Tt.memory.geometries--}function Dt(Ot,zt){if(It[zt.id]===!0)return zt;return zt.addEventListener("dispose",Lt),It[zt.id]=!0,Tt.memory.geometries++,zt}function Ut(Ot){let zt=Ot.attributes;for(let Ht in zt)Mt.update(zt[Ht],_t.ARRAY_BUFFER)}function Nt(Ot){let zt=[],Ht=Ot.index,Vt=Ot.attributes.position,qt=0;if(Ht!==null){let Jt=Ht.array;qt=Ht.version;for(let Wt=0,$t=Jt.length;Wt<$t;Wt+=3){let sn=Jt[Wt+0],Qt=Jt[Wt+1],tn=Jt[Wt+2];zt.push(sn,Qt,Qt,tn,tn,sn)}}else if(Vt!==void 0){let Jt=Vt.array;qt=Vt.version;for(let Wt=0,$t=Jt.length/3-1;Wt<$t;Wt+=3){let sn=Wt+0,Qt=Wt+1,tn=Wt+2;zt.push(sn,Qt,Qt,tn,tn,sn)}}else return;let kt=new((Zo(zt))?Ca:Ra)(zt,1);kt.version=qt;let Bt=Pt.get(Ot);if(Bt)Mt.remove(Bt);Pt.set(Ot,kt)}function Ft(Ot){let zt=Pt.get(Ot);if(zt){let Ht=Ot.index;if(Ht!==null){if(zt.version<Ht.version)Nt(Ot)}}else Nt(Ot);return Pt.get(Ot)}return{get:Dt,update:Ut,getWireframeAttribute:Ft}}function $p(_t,Mt,Tt){let Rt;function It(zt){Rt=zt}let Pt,Lt;function Dt(zt){Pt=zt.type,Lt=zt.bytesPerElement}function Ut(zt,Ht){_t.drawElements(Rt,Ht,Pt,zt*Lt),Tt.update(Ht,Rt,1)}function Nt(zt,Ht,Vt){if(Vt===0)return;_t.drawElementsInstanced(Rt,Ht,Pt,zt*Lt,Vt),Tt.update(Ht,Rt,Vt)}function Ft(zt,Ht,Vt){if(Vt===0)return;Mt.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Rt,Ht,0,Pt,zt,0,Vt);let kt=0;for(let Bt=0;Bt<Vt;Bt++)kt+=Ht[Bt];Tt.update(kt,Rt,1)}function Ot(zt,Ht,Vt,qt){if(Vt===0)return;let kt=Mt.get("WEBGL_multi_draw");if(kt===null)for(let Bt=0;Bt<zt.length;Bt++)Nt(zt[Bt]/Lt,Ht[Bt],qt[Bt]);else{kt.multiDrawElementsInstancedWEBGL(Rt,Ht,0,Pt,zt,0,qt,0,Vt);let Bt=0;for(let Jt=0;Jt<Vt;Jt++)Bt+=Ht[Jt]*qt[Jt];Tt.update(Bt,Rt,1)}}this.setMode=It,this.setIndex=Dt,this.render=Ut,this.renderInstances=Nt,this.renderMultiDraw=Ft,this.renderMultiDrawInstances=Ot}function Kp(_t){let Mt={geometries:0,textures:0},Tt={frame:0,calls:0,triangles:0,points:0,lines:0};function Rt(Pt,Lt,Dt){switch(Tt.calls++,Lt){case _t.TRIANGLES:Tt.triangles+=Dt*(Pt/3);break;case _t.LINES:Tt.lines+=Dt*(Pt/2);break;case _t.LINE_STRIP:Tt.lines+=Dt*(Pt-1);break;case _t.LINE_LOOP:Tt.lines+=Dt*Pt;break;case _t.POINTS:Tt.points+=Dt*Pt;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",Lt);break}}function It(){Tt.calls=0,Tt.triangles=0,Tt.points=0,Tt.lines=0}return{memory:Mt,render:Tt,programs:null,autoReset:!0,reset:It,update:Rt}}function Qp(_t,Mt,Tt){let Rt=new WeakMap,It=new d;function Pt(Lt,Dt,Ut){let Nt=Lt.morphTargetInfluences,Ft=Dt.morphAttributes.position||Dt.morphAttributes.normal||Dt.morphAttributes.color,Ot=Ft!==void 0?Ft.length:0,zt=Rt.get(Dt);if(zt===void 0||zt.count!==Ot){let Yt=function(){tn.dispose(),Rt.delete(Dt),Dt.removeEventListener("dispose",Yt)};if(zt!==void 0)zt.texture.dispose();let Ht=Dt.morphAttributes.position!==void 0,Vt=Dt.morphAttributes.normal!==void 0,qt=Dt.morphAttributes.color!==void 0,kt=Dt.morphAttributes.position||[],Bt=Dt.morphAttributes.normal||[],Jt=Dt.morphAttributes.color||[],Wt=0;if(Ht===!0)Wt=1;if(Vt===!0)Wt=2;if(qt===!0)Wt=3;let $t=Dt.attributes.position.count*Wt,sn=1;if($t>Mt.maxTextureSize)sn=Math.ceil($t/Mt.maxTextureSize),$t=Mt.maxTextureSize;let Qt=new Float32Array($t*sn*4*Ot),tn=new wa(Qt,$t,sn,Ot);tn.type=T,tn.needsUpdate=!0;let an=Wt*4;for(let Zt=0;Zt<Ot;Zt++){let jt=kt[Zt],un=Bt[Zt],fn=Jt[Zt],dn=$t*sn*4*Zt;for(let yn=0;yn<jt.count;yn++){let gn=yn*an;if(Ht===!0)It.fromBufferAttribute(jt,yn),Qt[dn+gn+0]=It.x,Qt[dn+gn+1]=It.y,Qt[dn+gn+2]=It.z,Qt[dn+gn+3]=0;if(Vt===!0)It.fromBufferAttribute(un,yn),Qt[dn+gn+4]=It.x,Qt[dn+gn+5]=It.y,Qt[dn+gn+6]=It.z,Qt[dn+gn+7]=0;if(qt===!0)It.fromBufferAttribute(fn,yn),Qt[dn+gn+8]=It.x,Qt[dn+gn+9]=It.y,Qt[dn+gn+10]=It.z,Qt[dn+gn+11]=fn.itemSize===4?It.w:1}}zt={count:Ot,texture:tn,size:new o($t,sn)},Rt.set(Dt,zt),Dt.addEventListener("dispose",Yt)}if(Lt.isInstancedMesh===!0&&Lt.morphTexture!==null)Ut.getUniforms().setValue(_t,"morphTexture",Lt.morphTexture,Tt);else{let Ht=0;for(let qt=0;qt<Nt.length;qt++)Ht+=Nt[qt];let Vt=Dt.morphTargetsRelative?1:1-Ht;Ut.getUniforms().setValue(_t,"morphTargetBaseInfluence",Vt),Ut.getUniforms().setValue(_t,"morphTargetInfluences",Nt)}Ut.getUniforms().setValue(_t,"morphTargetsTexture",zt.texture,Tt),Ut.getUniforms().setValue(_t,"morphTargetsTextureSize",zt.size)}return{update:Pt}}function jp(_t,Mt,Tt,Rt){let It=new WeakMap;function Pt(Ut){let Nt=Rt.render.frame,Ft=Ut.geometry,Ot=Mt.get(Ut,Ft);if(It.get(Ot)!==Nt)Mt.update(Ot),It.set(Ot,Nt);if(Ut.isInstancedMesh){if(Ut.hasEventListener("dispose",Dt)===!1)Ut.addEventListener("dispose",Dt);if(It.get(Ut)!==Nt){if(Tt.update(Ut.instanceMatrix,_t.ARRAY_BUFFER),Ut.instanceColor!==null)Tt.update(Ut.instanceColor,_t.ARRAY_BUFFER);It.set(Ut,Nt)}}if(Ut.isSkinnedMesh){let zt=Ut.skeleton;if(It.get(zt)!==Nt)zt.update(),It.set(zt,Nt)}return Ot}function Lt(){It=new WeakMap}function Dt(Ut){let Nt=Ut.target;if(Nt.removeEventListener("dispose",Dt),Tt.remove(Nt.instanceMatrix),Nt.instanceColor!==null)Tt.remove(Nt.instanceColor)}return{update:Pt,dispose:Lt}}var Oh=new S,vh=new La(1,1),Bh=new wa,zh=new Ze,kh=new Pa,yh=[],Mh=[],Sh=new Float32Array(16),bh=new Float32Array(9),Eh=new Float32Array(4);function pr(_t,Mt,Tt){let Rt=_t[0];if(Rt<=0||Rt>0)return _t;let It=Mt*Tt,Pt=yh[It];if(Pt===void 0)Pt=new Float32Array(It),yh[It]=Pt;if(Mt!==0){Rt.toArray(Pt,0);for(let Lt=1,Dt=0;Lt!==Mt;++Lt)Dt+=Tt,_t[Lt].toArray(Pt,Dt)}return Pt}function Ci(_t,Mt){if(_t.length!==Mt.length)return!1;for(let Tt=0,Rt=_t.length;Tt<Rt;Tt++)if(_t[Tt]!==Mt[Tt])return!1;return!0}function Ii(_t,Mt){for(let Tt=0,Rt=Mt.length;Tt<Rt;Tt++)_t[Tt]=Mt[Tt]}function za(_t,Mt){let Tt=Mh[Mt];if(Tt===void 0)Tt=new Int32Array(Mt),Mh[Mt]=Tt;for(let Rt=0;Rt!==Mt;++Rt)Tt[Rt]=_t.allocateTextureUnit();return Tt}function tm(_t,Mt){let Tt=this.cache;if(Tt[0]===Mt)return;_t.uniform1f(this.addr,Mt),Tt[0]=Mt}function em(_t,Mt){let Tt=this.cache;if(Mt.x!==void 0){if(Tt[0]!==Mt.x||Tt[1]!==Mt.y)_t.uniform2f(this.addr,Mt.x,Mt.y),Tt[0]=Mt.x,Tt[1]=Mt.y}else{if(Ci(Tt,Mt))return;_t.uniform2fv(this.addr,Mt),Ii(Tt,Mt)}}function nm(_t,Mt){let Tt=this.cache;if(Mt.x!==void 0){if(Tt[0]!==Mt.x||Tt[1]!==Mt.y||Tt[2]!==Mt.z)_t.uniform3f(this.addr,Mt.x,Mt.y,Mt.z),Tt[0]=Mt.x,Tt[1]=Mt.y,Tt[2]=Mt.z}else if(Mt.r!==void 0){if(Tt[0]!==Mt.r||Tt[1]!==Mt.g||Tt[2]!==Mt.b)_t.uniform3f(this.addr,Mt.r,Mt.g,Mt.b),Tt[0]=Mt.r,Tt[1]=Mt.g,Tt[2]=Mt.b}else{if(Ci(Tt,Mt))return;_t.uniform3fv(this.addr,Mt),Ii(Tt,Mt)}}function im(_t,Mt){let Tt=this.cache;if(Mt.x!==void 0){if(Tt[0]!==Mt.x||Tt[1]!==Mt.y||Tt[2]!==Mt.z||Tt[3]!==Mt.w)_t.uniform4f(this.addr,Mt.x,Mt.y,Mt.z,Mt.w),Tt[0]=Mt.x,Tt[1]=Mt.y,Tt[2]=Mt.z,Tt[3]=Mt.w}else{if(Ci(Tt,Mt))return;_t.uniform4fv(this.addr,Mt),Ii(Tt,Mt)}}function sm(_t,Mt){let Tt=this.cache,Rt=Mt.elements;if(Rt===void 0){if(Ci(Tt,Mt))return;_t.uniformMatrix2fv(this.addr,!1,Mt),Ii(Tt,Mt)}else{if(Ci(Tt,Rt))return;Eh.set(Rt),_t.uniformMatrix2fv(this.addr,!1,Eh),Ii(Tt,Rt)}}function rm(_t,Mt){let Tt=this.cache,Rt=Mt.elements;if(Rt===void 0){if(Ci(Tt,Mt))return;_t.uniformMatrix3fv(this.addr,!1,Mt),Ii(Tt,Mt)}else{if(Ci(Tt,Rt))return;bh.set(Rt),_t.uniformMatrix3fv(this.addr,!1,bh),Ii(Tt,Rt)}}function am(_t,Mt){let Tt=this.cache,Rt=Mt.elements;if(Rt===void 0){if(Ci(Tt,Mt))return;_t.uniformMatrix4fv(this.addr,!1,Mt),Ii(Tt,Mt)}else{if(Ci(Tt,Rt))return;Sh.set(Rt),_t.uniformMatrix4fv(this.addr,!1,Sh),Ii(Tt,Rt)}}function om(_t,Mt){let Tt=this.cache;if(Tt[0]===Mt)return;_t.uniform1i(this.addr,Mt),Tt[0]=Mt}function lm(_t,Mt){let Tt=this.cache;if(Mt.x!==void 0){if(Tt[0]!==Mt.x||Tt[1]!==Mt.y)_t.uniform2i(this.addr,Mt.x,Mt.y),Tt[0]=Mt.x,Tt[1]=Mt.y}else{if(Ci(Tt,Mt))return;_t.uniform2iv(this.addr,Mt),Ii(Tt,Mt)}}function cm(_t,Mt){let Tt=this.cache;if(Mt.x!==void 0){if(Tt[0]!==Mt.x||Tt[1]!==Mt.y||Tt[2]!==Mt.z)_t.uniform3i(this.addr,Mt.x,Mt.y,Mt.z),Tt[0]=Mt.x,Tt[1]=Mt.y,Tt[2]=Mt.z}else{if(Ci(Tt,Mt))return;_t.uniform3iv(this.addr,Mt),Ii(Tt,Mt)}}function hm(_t,Mt){let Tt=this.cache;if(Mt.x!==void 0){if(Tt[0]!==Mt.x||Tt[1]!==Mt.y||Tt[2]!==Mt.z||Tt[3]!==Mt.w)_t.uniform4i(this.addr,Mt.x,Mt.y,Mt.z,Mt.w),Tt[0]=Mt.x,Tt[1]=Mt.y,Tt[2]=Mt.z,Tt[3]=Mt.w}else{if(Ci(Tt,Mt))return;_t.uniform4iv(this.addr,Mt),Ii(Tt,Mt)}}function um(_t,Mt){let Tt=this.cache;if(Tt[0]===Mt)return;_t.uniform1ui(this.addr,Mt),Tt[0]=Mt}function dm(_t,Mt){let Tt=this.cache;if(Mt.x!==void 0){if(Tt[0]!==Mt.x||Tt[1]!==Mt.y)_t.uniform2ui(this.addr,Mt.x,Mt.y),Tt[0]=Mt.x,Tt[1]=Mt.y}else{if(Ci(Tt,Mt))return;_t.uniform2uiv(this.addr,Mt),Ii(Tt,Mt)}}function fm(_t,Mt){let Tt=this.cache;if(Mt.x!==void 0){if(Tt[0]!==Mt.x||Tt[1]!==Mt.y||Tt[2]!==Mt.z)_t.uniform3ui(this.addr,Mt.x,Mt.y,Mt.z),Tt[0]=Mt.x,Tt[1]=Mt.y,Tt[2]=Mt.z}else{if(Ci(Tt,Mt))return;_t.uniform3uiv(this.addr,Mt),Ii(Tt,Mt)}}function pm(_t,Mt){let Tt=this.cache;if(Mt.x!==void 0){if(Tt[0]!==Mt.x||Tt[1]!==Mt.y||Tt[2]!==Mt.z||Tt[3]!==Mt.w)_t.uniform4ui(this.addr,Mt.x,Mt.y,Mt.z,Mt.w),Tt[0]=Mt.x,Tt[1]=Mt.y,Tt[2]=Mt.z,Tt[3]=Mt.w}else{if(Ci(Tt,Mt))return;_t.uniform4uiv(this.addr,Mt),Ii(Tt,Mt)}}function mm(_t,Mt,Tt){let Rt=this.cache,It=Tt.allocateTextureUnit();if(Rt[0]!==It)_t.uniform1i(this.addr,It),Rt[0]=It;let Pt;if(this.type===_t.SAMPLER_2D_SHADOW)vh.compareFunction=Wo,Pt=vh;else Pt=Oh;Tt.setTexture2D(Mt||Pt,It)}function gm(_t,Mt,Tt){let Rt=this.cache,It=Tt.allocateTextureUnit();if(Rt[0]!==It)_t.uniform1i(this.addr,It),Rt[0]=It;Tt.setTexture3D(Mt||zh,It)}function _m(_t,Mt,Tt){let Rt=this.cache,It=Tt.allocateTextureUnit();if(Rt[0]!==It)_t.uniform1i(this.addr,It),Rt[0]=It;Tt.setTextureCube(Mt||kh,It)}function xm(_t,Mt,Tt){let Rt=this.cache,It=Tt.allocateTextureUnit();if(Rt[0]!==It)_t.uniform1i(this.addr,It),Rt[0]=It;Tt.setTexture2DArray(Mt||Bh,It)}function vm(_t){switch(_t){case 5126:return tm;case 35664:return em;case 35665:return nm;case 35666:return im;case 35674:return sm;case 35675:return rm;case 35676:return am;case 5124:case 35670:return om;case 35667:case 35671:return lm;case 35668:case 35672:return cm;case 35669:case 35673:return hm;case 5125:return um;case 36294:return dm;case 36295:return fm;case 36296:return pm;case 35678:case 36198:case 36298:case 36306:case 35682:return mm;case 35679:case 36299:case 36307:return gm;case 35680:case 36300:case 36308:case 36293:return _m;case 36289:case 36303:case 36311:case 36292:return xm}}function ym(_t,Mt){_t.uniform1fv(this.addr,Mt)}function Mm(_t,Mt){let Tt=pr(Mt,this.size,2);_t.uniform2fv(this.addr,Tt)}function Sm(_t,Mt){let Tt=pr(Mt,this.size,3);_t.uniform3fv(this.addr,Tt)}function bm(_t,Mt){let Tt=pr(Mt,this.size,4);_t.uniform4fv(this.addr,Tt)}function Em(_t,Mt){let Tt=pr(Mt,this.size,4);_t.uniformMatrix2fv(this.addr,!1,Tt)}function Tm(_t,Mt){let Tt=pr(Mt,this.size,9);_t.uniformMatrix3fv(this.addr,!1,Tt)}function Am(_t,Mt){let Tt=pr(Mt,this.size,16);_t.uniformMatrix4fv(this.addr,!1,Tt)}function wm(_t,Mt){_t.uniform1iv(this.addr,Mt)}function Rm(_t,Mt){_t.uniform2iv(this.addr,Mt)}function Cm(_t,Mt){_t.uniform3iv(this.addr,Mt)}function Im(_t,Mt){_t.uniform4iv(this.addr,Mt)}function Pm(_t,Mt){_t.uniform1uiv(this.addr,Mt)}function Lm(_t,Mt){_t.uniform2uiv(this.addr,Mt)}function Dm(_t,Mt){_t.uniform3uiv(this.addr,Mt)}function Um(_t,Mt){_t.uniform4uiv(this.addr,Mt)}function Nm(_t,Mt,Tt){let Rt=this.cache,It=Mt.length,Pt=za(Tt,It);if(!Ci(Rt,Pt))_t.uniform1iv(this.addr,Pt),Ii(Rt,Pt);for(let Lt=0;Lt!==It;++Lt)Tt.setTexture2D(Mt[Lt]||Oh,Pt[Lt])}function Fm(_t,Mt,Tt){let Rt=this.cache,It=Mt.length,Pt=za(Tt,It);if(!Ci(Rt,Pt))_t.uniform1iv(this.addr,Pt),Ii(Rt,Pt);for(let Lt=0;Lt!==It;++Lt)Tt.setTexture3D(Mt[Lt]||zh,Pt[Lt])}function Om(_t,Mt,Tt){let Rt=this.cache,It=Mt.length,Pt=za(Tt,It);if(!Ci(Rt,Pt))_t.uniform1iv(this.addr,Pt),Ii(Rt,Pt);for(let Lt=0;Lt!==It;++Lt)Tt.setTextureCube(Mt[Lt]||kh,Pt[Lt])}function Bm(_t,Mt,Tt){let Rt=this.cache,It=Mt.length,Pt=za(Tt,It);if(!Ci(Rt,Pt))_t.uniform1iv(this.addr,Pt),Ii(Rt,Pt);for(let Lt=0;Lt!==It;++Lt)Tt.setTexture2DArray(Mt[Lt]||Bh,Pt[Lt])}function zm(_t){switch(_t){case 5126:return ym;case 35664:return Mm;case 35665:return Sm;case 35666:return bm;case 35674:return Em;case 35675:return Tm;case 35676:return Am;case 5124:case 35670:return wm;case 35667:case 35671:return Rm;case 35668:case 35672:return Cm;case 35669:case 35673:return Im;case 5125:return Pm;case 36294:return Lm;case 36295:return Dm;case 36296:return Um;case 35678:case 36198:case 36298:case 36306:case 35682:return Nm;case 35679:case 36299:case 36307:return Fm;case 35680:case 36300:case 36308:case 36293:return Om;case 36289:case 36303:case 36311:case 36292:return Bm}}class Hh{constructor(_t,Mt,Tt){this.id=_t,this.addr=Tt,this.cache=[],this.type=Mt.type,this.setValue=vm(Mt.type)}}class Gh{constructor(_t,Mt,Tt){this.id=_t,this.addr=Tt,this.cache=[],this.type=Mt.type,this.size=Mt.size,this.setValue=zm(Mt.type)}}class Vh{constructor(_t){this.id=_t,this.seq=[],this.map={}}setValue(_t,Mt,Tt){let Rt=this.seq;for(let It=0,Pt=Rt.length;It!==Pt;++It){let Lt=Rt[It];Lt.setValue(_t,Mt[Lt.id],Tt)}}}var _l=/(\w+)(\])?(\[|\.)?/g;function Th(_t,Mt){_t.seq.push(Mt),_t.map[Mt.id]=Mt}function km(_t,Mt,Tt){let Rt=_t.name,It=Rt.length;_l.lastIndex=0;while(!0){let Pt=_l.exec(Rt),Lt=_l.lastIndex,Dt=Pt[1],Ut=Pt[2]==="]",Nt=Pt[3];if(Ut)Dt=Dt|0;if(Nt===void 0||Nt==="["&&Lt+2===It){Th(Tt,Nt===void 0?new Hh(Dt,_t,Mt):new Gh(Dt,_t,Mt));break}else{let Ot=Tt.map[Dt];if(Ot===void 0)Ot=new Vh(Dt),Th(Tt,Ot);Tt=Ot}}}class kr{constructor(_t,Mt){this.seq=[],this.map={};let Tt=_t.getProgramParameter(Mt,_t.ACTIVE_UNIFORMS);for(let Rt=0;Rt<Tt;++Rt){let It=_t.getActiveUniform(Mt,Rt),Pt=_t.getUniformLocation(Mt,It.name);km(It,Pt,this)}}setValue(_t,Mt,Tt,Rt){let It=this.map[Mt];if(It!==void 0)It.setValue(_t,Tt,Rt)}setOptional(_t,Mt,Tt){let Rt=Mt[Tt];if(Rt!==void 0)this.setValue(_t,Tt,Rt)}static upload(_t,Mt,Tt,Rt){for(let It=0,Pt=Mt.length;It!==Pt;++It){let Lt=Mt[It],Dt=Tt[Lt.id];if(Dt.needsUpdate!==!1)Lt.setValue(_t,Dt.value,Rt)}}static seqWithValue(_t,Mt){let Tt=[];for(let Rt=0,It=_t.length;Rt!==It;++Rt){let Pt=_t[Rt];if(Pt.id in Mt)Tt.push(Pt)}return Tt}}function Ah(_t,Mt,Tt){let Rt=_t.createShader(Mt);return _t.shaderSource(Rt,Tt),_t.compileShader(Rt),Rt}var Hm=37297,Gm=0;function Vm(_t,Mt){let Tt=_t.split(`
`),Rt=[],It=Math.max(Mt-6,0),Pt=Math.min(Mt+6,Tt.length);for(let Lt=It;Lt<Pt;Lt++){let Dt=Lt+1;Rt.push(`${Dt===Mt?">":" "} ${Dt}: ${Tt[Lt]}`)}return Rt.join(`
`)}var wh=new ai;function Wm(_t){l._getMatrix(wh,l.workingColorSpace,_t);let Mt=`mat3( ${wh.elements.map((Tt)=>Tt.toFixed(4))} )`;switch(l.getTransfer(_t)){case Vo:return[Mt,"LinearTransferOETF"];case vi:return[Mt,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",_t),[Mt,"LinearTransferOETF"]}}function Rh(_t,Mt,Tt){let Rt=_t.getShaderParameter(Mt,_t.COMPILE_STATUS),Pt=(_t.getShaderInfoLog(Mt)||"").trim();if(Rt&&Pt==="")return"";let Lt=/ERROR: 0:(\d+)/.exec(Pt);if(Lt){let Dt=parseInt(Lt[1]);return Tt.toUpperCase()+`

`+Pt+`

`+Vm(_t.getShaderSource(Mt),Dt)}else return Pt}function Xm(_t,Mt){let Tt=Wm(Mt);return[`vec4 ${_t}( vec4 value ) {`,`	return ${Tt[1]}( vec4( value.rgb * ${Tt[0]}, value.a ) );`,"}"].join(`
`)}function qm(_t,Mt){let Tt;switch(Mt){case Oc:Tt="Linear";break;case Bc:Tt="Reinhard";break;case zc:Tt="Cineon";break;case Me:Tt="ACESFilmic";break;case Hc:Tt="AgX";break;case Gc:Tt="Neutral";break;case kc:Tt="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",Mt),Tt="Linear"}return"vec3 "+_t+"( vec3 color ) { return "+Tt+"ToneMapping( color ); }"}var Ba=new e;function Ym(){l.getLuminanceCoefficients(Ba);let _t=Ba.x.toFixed(4),Mt=Ba.y.toFixed(4),Tt=Ba.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${_t}, ${Mt}, ${Tt} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Zm(_t){return[_t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",_t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zr).join(`
`)}function Jm(_t){let Mt=[];for(let Tt in _t){let Rt=_t[Tt];if(Rt===!1)continue;Mt.push("#define "+Tt+" "+Rt)}return Mt.join(`
`)}function $m(_t,Mt){let Tt={},Rt=_t.getProgramParameter(Mt,_t.ACTIVE_ATTRIBUTES);for(let It=0;It<Rt;It++){let Pt=_t.getActiveAttrib(Mt,It),Lt=Pt.name,Dt=1;if(Pt.type===_t.FLOAT_MAT2)Dt=2;if(Pt.type===_t.FLOAT_MAT3)Dt=3;if(Pt.type===_t.FLOAT_MAT4)Dt=4;Tt[Lt]={type:Pt.type,location:_t.getAttribLocation(Mt,Lt),locationSize:Dt}}return Tt}function zr(_t){return _t!==""}function Ch(_t,Mt){let Tt=Mt.numSpotLightShadows+Mt.numSpotLightMaps-Mt.numSpotLightShadowsWithMaps;return _t.replace(/NUM_DIR_LIGHTS/g,Mt.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Mt.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Mt.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,Tt).replace(/NUM_RECT_AREA_LIGHTS/g,Mt.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Mt.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Mt.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,Mt.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Mt.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Mt.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Mt.numPointLightShadows)}function Ih(_t,Mt){return _t.replace(/NUM_CLIPPING_PLANES/g,Mt.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Mt.numClippingPlanes-Mt.numClipIntersection)}var Km=/^[ \t]*#include +<([\w\d./]+)>/gm;function xl(_t){return _t.replace(Km,jm)}var Qm=new Map;function jm(_t,Mt){let Tt=oi[Mt];if(Tt===void 0){let Rt=Qm.get(Mt);if(Rt!==void 0)Tt=oi[Rt],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',Mt,Rt);else throw Error("Can not resolve #include <"+Mt+">")}return xl(Tt)}var tg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ph(_t){return _t.replace(tg,eg)}function eg(_t,Mt,Tt,Rt){let It="";for(let Pt=parseInt(Mt);Pt<parseInt(Tt);Pt++)It+=Rt.replace(/\[\s*i\s*\]/g,"[ "+Pt+" ]").replace(/UNROLLED_LOOP_INDEX/g,Pt);return It}function Lh(_t){let Mt=`precision ${_t.precision} float;
	precision ${_t.precision} int;
	precision ${_t.precision} sampler2D;
	precision ${_t.precision} samplerCube;
	precision ${_t.precision} sampler3D;
	precision ${_t.precision} sampler2DArray;
	precision ${_t.precision} sampler2DShadow;
	precision ${_t.precision} samplerCubeShadow;
	precision ${_t.precision} sampler2DArrayShadow;
	precision ${_t.precision} isampler2D;
	precision ${_t.precision} isampler3D;
	precision ${_t.precision} isamplerCube;
	precision ${_t.precision} isampler2DArray;
	precision ${_t.precision} usampler2D;
	precision ${_t.precision} usampler3D;
	precision ${_t.precision} usamplerCube;
	precision ${_t.precision} usampler2DArray;
	`;if(_t.precision==="highp")Mt+=`
#define HIGH_PRECISION`;else if(_t.precision==="mediump")Mt+=`
#define MEDIUM_PRECISION`;else if(_t.precision==="lowp")Mt+=`
#define LOW_PRECISION`;return Mt}function ng(_t){let Mt="SHADOWMAP_TYPE_BASIC";if(_t.shadowMapType===yo)Mt="SHADOWMAP_TYPE_PCF";else if(_t.shadowMapType===$e)Mt="SHADOWMAP_TYPE_PCF_SOFT";else if(_t.shadowMapType===rs)Mt="SHADOWMAP_TYPE_VSM";return Mt}function ig(_t){let Mt="ENVMAP_TYPE_CUBE";if(_t.envMap)switch(_t.envMapMode){case cr:case Ls:Mt="ENVMAP_TYPE_CUBE";break;case Pr:Mt="ENVMAP_TYPE_CUBE_UV";break}return Mt}function sg(_t){let Mt="ENVMAP_MODE_REFLECTION";if(_t.envMap)switch(_t.envMapMode){case Ls:Mt="ENVMAP_MODE_REFRACTION";break}return Mt}function rg(_t){let Mt="ENVMAP_BLENDING_NONE";if(_t.envMap)switch(_t.combine){case Uc:Mt="ENVMAP_BLENDING_MULTIPLY";break;case Nc:Mt="ENVMAP_BLENDING_MIX";break;case Fc:Mt="ENVMAP_BLENDING_ADD";break}return Mt}function ag(_t){let Mt=_t.envMapCubeUVHeight;if(Mt===null)return null;let Tt=Math.log2(Mt)-2,Rt=1/Mt;return{texelWidth:1/(3*Math.max(Math.pow(2,Tt),112)),texelHeight:Rt,maxMip:Tt}}function og(_t,Mt,Tt,Rt){let It=_t.getContext(),{defines:Pt,vertexShader:Lt,fragmentShader:Dt}=Tt,Ut=ng(Tt),Nt=ig(Tt),Ft=sg(Tt),Ot=rg(Tt),zt=ag(Tt),Ht=Zm(Tt),Vt=Jm(Pt),qt=It.createProgram(),kt,Bt,Jt=Tt.glslVersion?"#version "+Tt.glslVersion+`
`:"";if(Tt.isRawShaderMaterial){if(kt=["#define SHADER_TYPE "+Tt.shaderType,"#define SHADER_NAME "+Tt.shaderName,Vt].filter(zr).join(`
`),kt.length>0)kt+=`
`;if(Bt=["#define SHADER_TYPE "+Tt.shaderType,"#define SHADER_NAME "+Tt.shaderName,Vt].filter(zr).join(`
`),Bt.length>0)Bt+=`
`}else kt=[Lh(Tt),"#define SHADER_TYPE "+Tt.shaderType,"#define SHADER_NAME "+Tt.shaderName,Vt,Tt.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",Tt.batching?"#define USE_BATCHING":"",Tt.batchingColor?"#define USE_BATCHING_COLOR":"",Tt.instancing?"#define USE_INSTANCING":"",Tt.instancingColor?"#define USE_INSTANCING_COLOR":"",Tt.instancingMorph?"#define USE_INSTANCING_MORPH":"",Tt.useFog&&Tt.fog?"#define USE_FOG":"",Tt.useFog&&Tt.fogExp2?"#define FOG_EXP2":"",Tt.map?"#define USE_MAP":"",Tt.envMap?"#define USE_ENVMAP":"",Tt.envMap?"#define "+Ft:"",Tt.lightMap?"#define USE_LIGHTMAP":"",Tt.aoMap?"#define USE_AOMAP":"",Tt.bumpMap?"#define USE_BUMPMAP":"",Tt.normalMap?"#define USE_NORMALMAP":"",Tt.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Tt.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Tt.displacementMap?"#define USE_DISPLACEMENTMAP":"",Tt.emissiveMap?"#define USE_EMISSIVEMAP":"",Tt.anisotropy?"#define USE_ANISOTROPY":"",Tt.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Tt.clearcoatMap?"#define USE_CLEARCOATMAP":"",Tt.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Tt.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Tt.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Tt.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Tt.specularMap?"#define USE_SPECULARMAP":"",Tt.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Tt.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Tt.roughnessMap?"#define USE_ROUGHNESSMAP":"",Tt.metalnessMap?"#define USE_METALNESSMAP":"",Tt.alphaMap?"#define USE_ALPHAMAP":"",Tt.alphaHash?"#define USE_ALPHAHASH":"",Tt.transmission?"#define USE_TRANSMISSION":"",Tt.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Tt.thicknessMap?"#define USE_THICKNESSMAP":"",Tt.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Tt.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Tt.mapUv?"#define MAP_UV "+Tt.mapUv:"",Tt.alphaMapUv?"#define ALPHAMAP_UV "+Tt.alphaMapUv:"",Tt.lightMapUv?"#define LIGHTMAP_UV "+Tt.lightMapUv:"",Tt.aoMapUv?"#define AOMAP_UV "+Tt.aoMapUv:"",Tt.emissiveMapUv?"#define EMISSIVEMAP_UV "+Tt.emissiveMapUv:"",Tt.bumpMapUv?"#define BUMPMAP_UV "+Tt.bumpMapUv:"",Tt.normalMapUv?"#define NORMALMAP_UV "+Tt.normalMapUv:"",Tt.displacementMapUv?"#define DISPLACEMENTMAP_UV "+Tt.displacementMapUv:"",Tt.metalnessMapUv?"#define METALNESSMAP_UV "+Tt.metalnessMapUv:"",Tt.roughnessMapUv?"#define ROUGHNESSMAP_UV "+Tt.roughnessMapUv:"",Tt.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+Tt.anisotropyMapUv:"",Tt.clearcoatMapUv?"#define CLEARCOATMAP_UV "+Tt.clearcoatMapUv:"",Tt.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+Tt.clearcoatNormalMapUv:"",Tt.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+Tt.clearcoatRoughnessMapUv:"",Tt.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+Tt.iridescenceMapUv:"",Tt.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+Tt.iridescenceThicknessMapUv:"",Tt.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+Tt.sheenColorMapUv:"",Tt.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+Tt.sheenRoughnessMapUv:"",Tt.specularMapUv?"#define SPECULARMAP_UV "+Tt.specularMapUv:"",Tt.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+Tt.specularColorMapUv:"",Tt.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+Tt.specularIntensityMapUv:"",Tt.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+Tt.transmissionMapUv:"",Tt.thicknessMapUv?"#define THICKNESSMAP_UV "+Tt.thicknessMapUv:"",Tt.vertexTangents&&Tt.flatShading===!1?"#define USE_TANGENT":"",Tt.vertexColors?"#define USE_COLOR":"",Tt.vertexAlphas?"#define USE_COLOR_ALPHA":"",Tt.vertexUv1s?"#define USE_UV1":"",Tt.vertexUv2s?"#define USE_UV2":"",Tt.vertexUv3s?"#define USE_UV3":"",Tt.pointsUvs?"#define USE_POINTS_UV":"",Tt.flatShading?"#define FLAT_SHADED":"",Tt.skinning?"#define USE_SKINNING":"",Tt.morphTargets?"#define USE_MORPHTARGETS":"",Tt.morphNormals&&Tt.flatShading===!1?"#define USE_MORPHNORMALS":"",Tt.morphColors?"#define USE_MORPHCOLORS":"",Tt.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+Tt.morphTextureStride:"",Tt.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+Tt.morphTargetsCount:"",Tt.doubleSided?"#define DOUBLE_SIDED":"",Tt.flipSided?"#define FLIP_SIDED":"",Tt.shadowMapEnabled?"#define USE_SHADOWMAP":"",Tt.shadowMapEnabled?"#define "+Ut:"",Tt.sizeAttenuation?"#define USE_SIZEATTENUATION":"",Tt.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Tt.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",Tt.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(zr).join(`
`),Bt=[Lh(Tt),"#define SHADER_TYPE "+Tt.shaderType,"#define SHADER_NAME "+Tt.shaderName,Vt,Tt.useFog&&Tt.fog?"#define USE_FOG":"",Tt.useFog&&Tt.fogExp2?"#define FOG_EXP2":"",Tt.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",Tt.map?"#define USE_MAP":"",Tt.matcap?"#define USE_MATCAP":"",Tt.envMap?"#define USE_ENVMAP":"",Tt.envMap?"#define "+Nt:"",Tt.envMap?"#define "+Ft:"",Tt.envMap?"#define "+Ot:"",zt?"#define CUBEUV_TEXEL_WIDTH "+zt.texelWidth:"",zt?"#define CUBEUV_TEXEL_HEIGHT "+zt.texelHeight:"",zt?"#define CUBEUV_MAX_MIP "+zt.maxMip+".0":"",Tt.lightMap?"#define USE_LIGHTMAP":"",Tt.aoMap?"#define USE_AOMAP":"",Tt.bumpMap?"#define USE_BUMPMAP":"",Tt.normalMap?"#define USE_NORMALMAP":"",Tt.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Tt.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Tt.emissiveMap?"#define USE_EMISSIVEMAP":"",Tt.anisotropy?"#define USE_ANISOTROPY":"",Tt.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Tt.clearcoat?"#define USE_CLEARCOAT":"",Tt.clearcoatMap?"#define USE_CLEARCOATMAP":"",Tt.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Tt.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Tt.dispersion?"#define USE_DISPERSION":"",Tt.iridescence?"#define USE_IRIDESCENCE":"",Tt.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Tt.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Tt.specularMap?"#define USE_SPECULARMAP":"",Tt.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Tt.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Tt.roughnessMap?"#define USE_ROUGHNESSMAP":"",Tt.metalnessMap?"#define USE_METALNESSMAP":"",Tt.alphaMap?"#define USE_ALPHAMAP":"",Tt.alphaTest?"#define USE_ALPHATEST":"",Tt.alphaHash?"#define USE_ALPHAHASH":"",Tt.sheen?"#define USE_SHEEN":"",Tt.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Tt.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Tt.transmission?"#define USE_TRANSMISSION":"",Tt.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Tt.thicknessMap?"#define USE_THICKNESSMAP":"",Tt.vertexTangents&&Tt.flatShading===!1?"#define USE_TANGENT":"",Tt.vertexColors||Tt.instancingColor||Tt.batchingColor?"#define USE_COLOR":"",Tt.vertexAlphas?"#define USE_COLOR_ALPHA":"",Tt.vertexUv1s?"#define USE_UV1":"",Tt.vertexUv2s?"#define USE_UV2":"",Tt.vertexUv3s?"#define USE_UV3":"",Tt.pointsUvs?"#define USE_POINTS_UV":"",Tt.gradientMap?"#define USE_GRADIENTMAP":"",Tt.flatShading?"#define FLAT_SHADED":"",Tt.doubleSided?"#define DOUBLE_SIDED":"",Tt.flipSided?"#define FLIP_SIDED":"",Tt.shadowMapEnabled?"#define USE_SHADOWMAP":"",Tt.shadowMapEnabled?"#define "+Ut:"",Tt.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",Tt.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Tt.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",Tt.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",Tt.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",Tt.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",Tt.toneMapping!==q?"#define TONE_MAPPING":"",Tt.toneMapping!==q?oi.tonemapping_pars_fragment:"",Tt.toneMapping!==q?qm("toneMapping",Tt.toneMapping):"",Tt.dithering?"#define DITHERING":"",Tt.opaque?"#define OPAQUE":"",oi.colorspace_pars_fragment,Xm("linearToOutputTexel",Tt.outputColorSpace),Ym(),Tt.useDepthPacking?"#define DEPTH_PACKING "+Tt.depthPacking:"",`
`].filter(zr).join(`
`);if(Lt=xl(Lt),Lt=Ch(Lt,Tt),Lt=Ih(Lt,Tt),Dt=xl(Dt),Dt=Ch(Dt,Tt),Dt=Ih(Dt,Tt),Lt=Ph(Lt),Dt=Ph(Dt),Tt.isRawShaderMaterial!==!0)Jt=`#version 300 es
`,kt=[Ht,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+kt,Bt=["#define varying in",Tt.glslVersion===Xo?"":"layout(location = 0) out highp vec4 pc_fragColor;",Tt.glslVersion===Xo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+Bt;let Wt=Jt+kt+Lt,$t=Jt+Bt+Dt,sn=Ah(It,It.VERTEX_SHADER,Wt),Qt=Ah(It,It.FRAGMENT_SHADER,$t);if(It.attachShader(qt,sn),It.attachShader(qt,Qt),Tt.index0AttributeName!==void 0)It.bindAttribLocation(qt,0,Tt.index0AttributeName);else if(Tt.morphTargets===!0)It.bindAttribLocation(qt,0,"position");It.linkProgram(qt);function tn(jt){if(_t.debug.checkShaderErrors){let un=It.getProgramInfoLog(qt)||"",fn=It.getShaderInfoLog(sn)||"",dn=It.getShaderInfoLog(Qt)||"",yn=un.trim(),gn=fn.trim(),bn=dn.trim(),pn=!0,Pn=!0;if(It.getProgramParameter(qt,It.LINK_STATUS)===!1)if(pn=!1,typeof _t.debug.onShaderError==="function")_t.debug.onShaderError(It,qt,sn,Qt);else{let Fn=Rh(It,sn,"vertex"),ti=Rh(It,Qt,"fragment");console.error("THREE.WebGLProgram: Shader Error "+It.getError()+" - VALIDATE_STATUS "+It.getProgramParameter(qt,It.VALIDATE_STATUS)+`

Material Name: `+jt.name+`
Material Type: `+jt.type+`

Program Info Log: `+yn+`
`+Fn+`
`+ti)}else if(yn!=="")console.warn("THREE.WebGLProgram: Program Info Log:",yn);else if(gn===""||bn==="")Pn=!1;if(Pn)jt.diagnostics={runnable:pn,programLog:yn,vertexShader:{log:gn,prefix:kt},fragmentShader:{log:bn,prefix:Bt}}}It.deleteShader(sn),It.deleteShader(Qt),an=new kr(It,qt),Yt=$m(It,qt)}let an;this.getUniforms=function(){if(an===void 0)tn(this);return an};let Yt;this.getAttributes=function(){if(Yt===void 0)tn(this);return Yt};let Zt=Tt.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(Zt===!1)Zt=It.getProgramParameter(qt,Hm);return Zt},this.destroy=function(){Rt.releaseStatesOfProgram(this),It.deleteProgram(qt),this.program=void 0},this.type=Tt.shaderType,this.name=Tt.shaderName,this.id=Gm++,this.cacheKey=Mt,this.usedTimes=1,this.program=qt,this.vertexShader=sn,this.fragmentShader=Qt,this}var lg=0;class Wh{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(_t){let{vertexShader:Mt,fragmentShader:Tt}=_t,Rt=this._getShaderStage(Mt),It=this._getShaderStage(Tt),Pt=this._getShaderCacheForMaterial(_t);if(Pt.has(Rt)===!1)Pt.add(Rt),Rt.usedTimes++;if(Pt.has(It)===!1)Pt.add(It),It.usedTimes++;return this}remove(_t){let Mt=this.materialCache.get(_t);for(let Tt of Mt)if(Tt.usedTimes--,Tt.usedTimes===0)this.shaderCache.delete(Tt.code);return this.materialCache.delete(_t),this}getVertexShaderID(_t){return this._getShaderStage(_t.vertexShader).id}getFragmentShaderID(_t){return this._getShaderStage(_t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(_t){let Mt=this.materialCache,Tt=Mt.get(_t);if(Tt===void 0)Tt=new Set,Mt.set(_t,Tt);return Tt}_getShaderStage(_t){let Mt=this.shaderCache,Tt=Mt.get(_t);if(Tt===void 0)Tt=new Xh(_t),Mt.set(_t,Tt);return Tt}}class Xh{constructor(_t){this.id=lg++,this.code=_t,this.usedTimes=0}}function cg(_t,Mt,Tt,Rt,It,Pt,Lt){let Dt=new Nr,Ut=new Wh,Nt=new Set,Ft=[],{logarithmicDepthBuffer:Ot,vertexTextures:zt,precision:Ht}=It,Vt={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function qt(Yt){if(Nt.add(Yt),Yt===0)return"uv";return`uv${Yt}`}function kt(Yt,Zt,jt,un,fn){let dn=un.fog,yn=fn.geometry,gn=Yt.isMeshStandardMaterial?un.environment:null,bn=(Yt.isMeshStandardMaterial?Tt:Mt).get(Yt.envMap||gn),pn=!!bn&&bn.mapping===Pr?bn.image.height:null,Pn=Vt[Yt.type];if(Yt.precision!==null){if(Ht=It.getMaxPrecision(Yt.precision),Ht!==Yt.precision)console.warn("THREE.WebGLProgram.getParameters:",Yt.precision,"not supported, using",Ht,"instead.")}let Fn=yn.morphAttributes.position||yn.morphAttributes.normal||yn.morphAttributes.color,ti=Fn!==void 0?Fn.length:0,ui=0;if(yn.morphAttributes.position!==void 0)ui=1;if(yn.morphAttributes.normal!==void 0)ui=2;if(yn.morphAttributes.color!==void 0)ui=3;let Ai,di,xn,In;if(Pn){let mi=as[Pn];Ai=mi.vertexShader,di=mi.fragmentShader}else Ai=Yt.vertexShader,di=Yt.fragmentShader,Ut.update(Yt),xn=Ut.getVertexShaderID(Yt),In=Ut.getFragmentShaderID(Yt);let wn=_t.getRenderTarget(),Wn=_t.state.buffers.depth.getReversed(),ni=fn.isInstancedMesh===!0,ii=fn.isBatchedMesh===!0,Pi=!!Yt.map,en=!!Yt.matcap,Mi=!!bn,ri=!!Yt.aoMap,ei=!!Yt.lightMap,Gn=!!Yt.bumpMap,Si=!!Yt.normalMap,Yn=!!Yt.displacementMap,$n=!!Yt.emissiveMap,Ui=!!Yt.metalnessMap,Li=!!Yt.roughnessMap,wi=Yt.anisotropy>0,Kt=Yt.clearcoat>0,Gt=Yt.dispersion>0,ln=Yt.iridescence>0,_n=Yt.sheen>0,Mn=Yt.transmission>0,mn=wi&&!!Yt.anisotropyMap,Bn=Kt&&!!Yt.clearcoatMap,An=Kt&&!!Yt.clearcoatNormalMap,Vn=Kt&&!!Yt.clearcoatRoughnessMap,Qn=ln&&!!Yt.iridescenceMap,Tn=ln&&!!Yt.iridescenceThicknessMap,Un=_n&&!!Yt.sheenColorMap,Xn=_n&&!!Yt.sheenRoughnessMap,qn=!!Yt.specularMap,Nn=!!Yt.specularColorMap,li=!!Yt.specularIntensityMap,nn=Mn&&!!Yt.transmissionMap,Ln=Mn&&!!Yt.thicknessMap,Rn=!!Yt.gradientMap,zn=!!Yt.alphaMap,Sn=Yt.alphaTest>0,vn=!!Yt.alphaHash,Hn=!!Yt.extensions,si=q;if(Yt.toneMapped){if(wn===null||wn.isXRRenderTarget===!0)si=_t.toneMapping}let _i={shaderID:Pn,shaderType:Yt.type,shaderName:Yt.name,vertexShader:Ai,fragmentShader:di,defines:Yt.defines,customVertexShaderID:xn,customFragmentShaderID:In,isRawShaderMaterial:Yt.isRawShaderMaterial===!0,glslVersion:Yt.glslVersion,precision:Ht,batching:ii,batchingColor:ii&&fn._colorsTexture!==null,instancing:ni,instancingColor:ni&&fn.instanceColor!==null,instancingMorph:ni&&fn.morphTexture!==null,supportsVertexTextures:zt,outputColorSpace:wn===null?_t.outputColorSpace:wn.isXRRenderTarget===!0?wn.texture.colorSpace:_,alphaToCoverage:!!Yt.alphaToCoverage,map:Pi,matcap:en,envMap:Mi,envMapMode:Mi&&bn.mapping,envMapCubeUVHeight:pn,aoMap:ri,lightMap:ei,bumpMap:Gn,normalMap:Si,displacementMap:zt&&Yn,emissiveMap:$n,normalMapObjectSpace:Si&&Yt.normalMapType===Zc,normalMapTangentSpace:Si&&Yt.normalMapType===Yc,metalnessMap:Ui,roughnessMap:Li,anisotropy:wi,anisotropyMap:mn,clearcoat:Kt,clearcoatMap:Bn,clearcoatNormalMap:An,clearcoatRoughnessMap:Vn,dispersion:Gt,iridescence:ln,iridescenceMap:Qn,iridescenceThicknessMap:Tn,sheen:_n,sheenColorMap:Un,sheenRoughnessMap:Xn,specularMap:qn,specularColorMap:Nn,specularIntensityMap:li,transmission:Mn,transmissionMap:nn,thicknessMap:Ln,gradientMap:Rn,opaque:Yt.transparent===!1&&Yt.blending===Cr&&Yt.alphaToCoverage===!1,alphaMap:zn,alphaTest:Sn,alphaHash:vn,combine:Yt.combine,mapUv:Pi&&qt(Yt.map.channel),aoMapUv:ri&&qt(Yt.aoMap.channel),lightMapUv:ei&&qt(Yt.lightMap.channel),bumpMapUv:Gn&&qt(Yt.bumpMap.channel),normalMapUv:Si&&qt(Yt.normalMap.channel),displacementMapUv:Yn&&qt(Yt.displacementMap.channel),emissiveMapUv:$n&&qt(Yt.emissiveMap.channel),metalnessMapUv:Ui&&qt(Yt.metalnessMap.channel),roughnessMapUv:Li&&qt(Yt.roughnessMap.channel),anisotropyMapUv:mn&&qt(Yt.anisotropyMap.channel),clearcoatMapUv:Bn&&qt(Yt.clearcoatMap.channel),clearcoatNormalMapUv:An&&qt(Yt.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Vn&&qt(Yt.clearcoatRoughnessMap.channel),iridescenceMapUv:Qn&&qt(Yt.iridescenceMap.channel),iridescenceThicknessMapUv:Tn&&qt(Yt.iridescenceThicknessMap.channel),sheenColorMapUv:Un&&qt(Yt.sheenColorMap.channel),sheenRoughnessMapUv:Xn&&qt(Yt.sheenRoughnessMap.channel),specularMapUv:qn&&qt(Yt.specularMap.channel),specularColorMapUv:Nn&&qt(Yt.specularColorMap.channel),specularIntensityMapUv:li&&qt(Yt.specularIntensityMap.channel),transmissionMapUv:nn&&qt(Yt.transmissionMap.channel),thicknessMapUv:Ln&&qt(Yt.thicknessMap.channel),alphaMapUv:zn&&qt(Yt.alphaMap.channel),vertexTangents:!!yn.attributes.tangent&&(Si||wi),vertexColors:Yt.vertexColors,vertexAlphas:Yt.vertexColors===!0&&!!yn.attributes.color&&yn.attributes.color.itemSize===4,pointsUvs:fn.isPoints===!0&&!!yn.attributes.uv&&(Pi||zn),fog:!!dn,useFog:Yt.fog===!0,fogExp2:!!dn&&dn.isFogExp2,flatShading:Yt.flatShading===!0&&Yt.wireframe===!1,sizeAttenuation:Yt.sizeAttenuation===!0,logarithmicDepthBuffer:Ot,reversedDepthBuffer:Wn,skinning:fn.isSkinnedMesh===!0,morphTargets:yn.morphAttributes.position!==void 0,morphNormals:yn.morphAttributes.normal!==void 0,morphColors:yn.morphAttributes.color!==void 0,morphTargetsCount:ti,morphTextureStride:ui,numDirLights:Zt.directional.length,numPointLights:Zt.point.length,numSpotLights:Zt.spot.length,numSpotLightMaps:Zt.spotLightMap.length,numRectAreaLights:Zt.rectArea.length,numHemiLights:Zt.hemi.length,numDirLightShadows:Zt.directionalShadowMap.length,numPointLightShadows:Zt.pointShadowMap.length,numSpotLightShadows:Zt.spotShadowMap.length,numSpotLightShadowsWithMaps:Zt.numSpotLightShadowsWithMaps,numLightProbes:Zt.numLightProbes,numClippingPlanes:Lt.numPlanes,numClipIntersection:Lt.numIntersection,dithering:Yt.dithering,shadowMapEnabled:_t.shadowMap.enabled&&jt.length>0,shadowMapType:_t.shadowMap.type,toneMapping:si,decodeVideoTexture:Pi&&Yt.map.isVideoTexture===!0&&l.getTransfer(Yt.map.colorSpace)===vi,decodeVideoTextureEmissive:$n&&Yt.emissiveMap.isVideoTexture===!0&&l.getTransfer(Yt.emissiveMap.colorSpace)===vi,premultipliedAlpha:Yt.premultipliedAlpha,doubleSided:Yt.side===E,flipSided:Yt.side===P,useDepthPacking:Yt.depthPacking>=0,depthPacking:Yt.depthPacking||0,index0AttributeName:Yt.index0AttributeName,extensionClipCullDistance:Hn&&Yt.extensions.clipCullDistance===!0&&Rt.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Hn&&Yt.extensions.multiDraw===!0||ii)&&Rt.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:Rt.has("KHR_parallel_shader_compile"),customProgramCacheKey:Yt.customProgramCacheKey()};return _i.vertexUv1s=Nt.has(1),_i.vertexUv2s=Nt.has(2),_i.vertexUv3s=Nt.has(3),Nt.clear(),_i}function Bt(Yt){let Zt=[];if(Yt.shaderID)Zt.push(Yt.shaderID);else Zt.push(Yt.customVertexShaderID),Zt.push(Yt.customFragmentShaderID);if(Yt.defines!==void 0)for(let jt in Yt.defines)Zt.push(jt),Zt.push(Yt.defines[jt]);if(Yt.isRawShaderMaterial===!1)Jt(Zt,Yt),Wt(Zt,Yt),Zt.push(_t.outputColorSpace);return Zt.push(Yt.customProgramCacheKey),Zt.join()}function Jt(Yt,Zt){Yt.push(Zt.precision),Yt.push(Zt.outputColorSpace),Yt.push(Zt.envMapMode),Yt.push(Zt.envMapCubeUVHeight),Yt.push(Zt.mapUv),Yt.push(Zt.alphaMapUv),Yt.push(Zt.lightMapUv),Yt.push(Zt.aoMapUv),Yt.push(Zt.bumpMapUv),Yt.push(Zt.normalMapUv),Yt.push(Zt.displacementMapUv),Yt.push(Zt.emissiveMapUv),Yt.push(Zt.metalnessMapUv),Yt.push(Zt.roughnessMapUv),Yt.push(Zt.anisotropyMapUv),Yt.push(Zt.clearcoatMapUv),Yt.push(Zt.clearcoatNormalMapUv),Yt.push(Zt.clearcoatRoughnessMapUv),Yt.push(Zt.iridescenceMapUv),Yt.push(Zt.iridescenceThicknessMapUv),Yt.push(Zt.sheenColorMapUv),Yt.push(Zt.sheenRoughnessMapUv),Yt.push(Zt.specularMapUv),Yt.push(Zt.specularColorMapUv),Yt.push(Zt.specularIntensityMapUv),Yt.push(Zt.transmissionMapUv),Yt.push(Zt.thicknessMapUv),Yt.push(Zt.combine),Yt.push(Zt.fogExp2),Yt.push(Zt.sizeAttenuation),Yt.push(Zt.morphTargetsCount),Yt.push(Zt.morphAttributeCount),Yt.push(Zt.numDirLights),Yt.push(Zt.numPointLights),Yt.push(Zt.numSpotLights),Yt.push(Zt.numSpotLightMaps),Yt.push(Zt.numHemiLights),Yt.push(Zt.numRectAreaLights),Yt.push(Zt.numDirLightShadows),Yt.push(Zt.numPointLightShadows),Yt.push(Zt.numSpotLightShadows),Yt.push(Zt.numSpotLightShadowsWithMaps),Yt.push(Zt.numLightProbes),Yt.push(Zt.shadowMapType),Yt.push(Zt.toneMapping),Yt.push(Zt.numClippingPlanes),Yt.push(Zt.numClipIntersection),Yt.push(Zt.depthPacking)}function Wt(Yt,Zt){if(Dt.disableAll(),Zt.supportsVertexTextures)Dt.enable(0);if(Zt.instancing)Dt.enable(1);if(Zt.instancingColor)Dt.enable(2);if(Zt.instancingMorph)Dt.enable(3);if(Zt.matcap)Dt.enable(4);if(Zt.envMap)Dt.enable(5);if(Zt.normalMapObjectSpace)Dt.enable(6);if(Zt.normalMapTangentSpace)Dt.enable(7);if(Zt.clearcoat)Dt.enable(8);if(Zt.iridescence)Dt.enable(9);if(Zt.alphaTest)Dt.enable(10);if(Zt.vertexColors)Dt.enable(11);if(Zt.vertexAlphas)Dt.enable(12);if(Zt.vertexUv1s)Dt.enable(13);if(Zt.vertexUv2s)Dt.enable(14);if(Zt.vertexUv3s)Dt.enable(15);if(Zt.vertexTangents)Dt.enable(16);if(Zt.anisotropy)Dt.enable(17);if(Zt.alphaHash)Dt.enable(18);if(Zt.batching)Dt.enable(19);if(Zt.dispersion)Dt.enable(20);if(Zt.batchingColor)Dt.enable(21);if(Zt.gradientMap)Dt.enable(22);if(Yt.push(Dt.mask),Dt.disableAll(),Zt.fog)Dt.enable(0);if(Zt.useFog)Dt.enable(1);if(Zt.flatShading)Dt.enable(2);if(Zt.logarithmicDepthBuffer)Dt.enable(3);if(Zt.reversedDepthBuffer)Dt.enable(4);if(Zt.skinning)Dt.enable(5);if(Zt.morphTargets)Dt.enable(6);if(Zt.morphNormals)Dt.enable(7);if(Zt.morphColors)Dt.enable(8);if(Zt.premultipliedAlpha)Dt.enable(9);if(Zt.shadowMapEnabled)Dt.enable(10);if(Zt.doubleSided)Dt.enable(11);if(Zt.flipSided)Dt.enable(12);if(Zt.useDepthPacking)Dt.enable(13);if(Zt.dithering)Dt.enable(14);if(Zt.transmission)Dt.enable(15);if(Zt.sheen)Dt.enable(16);if(Zt.opaque)Dt.enable(17);if(Zt.pointsUvs)Dt.enable(18);if(Zt.decodeVideoTexture)Dt.enable(19);if(Zt.decodeVideoTextureEmissive)Dt.enable(20);if(Zt.alphaToCoverage)Dt.enable(21);Yt.push(Dt.mask)}function $t(Yt){let Zt=Vt[Yt.type],jt;if(Zt){let un=as[Zt];jt=dt.clone(un.uniforms)}else jt=Yt.uniforms;return jt}function sn(Yt,Zt){let jt;for(let un=0,fn=Ft.length;un<fn;un++){let dn=Ft[un];if(dn.cacheKey===Zt){jt=dn,++jt.usedTimes;break}}if(jt===void 0)jt=new og(_t,Zt,Yt,Pt),Ft.push(jt);return jt}function Qt(Yt){if(--Yt.usedTimes===0){let Zt=Ft.indexOf(Yt);Ft[Zt]=Ft[Ft.length-1],Ft.pop(),Yt.destroy()}}function tn(Yt){Ut.remove(Yt)}function an(){Ut.dispose()}return{getParameters:kt,getProgramCacheKey:Bt,getUniforms:$t,acquireProgram:sn,releaseProgram:Qt,releaseShaderCache:tn,programs:Ft,dispose:an}}function hg(){let _t=new WeakMap;function Mt(Lt){return _t.has(Lt)}function Tt(Lt){let Dt=_t.get(Lt);if(Dt===void 0)Dt={},_t.set(Lt,Dt);return Dt}function Rt(Lt){_t.delete(Lt)}function It(Lt,Dt,Ut){_t.get(Lt)[Dt]=Ut}function Pt(){_t=new WeakMap}return{has:Mt,get:Tt,remove:Rt,update:It,dispose:Pt}}function ug(_t,Mt){if(_t.groupOrder!==Mt.groupOrder)return _t.groupOrder-Mt.groupOrder;else if(_t.renderOrder!==Mt.renderOrder)return _t.renderOrder-Mt.renderOrder;else if(_t.material.id!==Mt.material.id)return _t.material.id-Mt.material.id;else if(_t.z!==Mt.z)return _t.z-Mt.z;else return _t.id-Mt.id}function Dh(_t,Mt){if(_t.groupOrder!==Mt.groupOrder)return _t.groupOrder-Mt.groupOrder;else if(_t.renderOrder!==Mt.renderOrder)return _t.renderOrder-Mt.renderOrder;else if(_t.z!==Mt.z)return Mt.z-_t.z;else return _t.id-Mt.id}function Uh(){let _t=[],Mt=0,Tt=[],Rt=[],It=[];function Pt(){Mt=0,Tt.length=0,Rt.length=0,It.length=0}function Lt(Ot,zt,Ht,Vt,qt,kt){let Bt=_t[Mt];if(Bt===void 0)Bt={id:Ot.id,object:Ot,geometry:zt,material:Ht,groupOrder:Vt,renderOrder:Ot.renderOrder,z:qt,group:kt},_t[Mt]=Bt;else Bt.id=Ot.id,Bt.object=Ot,Bt.geometry=zt,Bt.material=Ht,Bt.groupOrder=Vt,Bt.renderOrder=Ot.renderOrder,Bt.z=qt,Bt.group=kt;return Mt++,Bt}function Dt(Ot,zt,Ht,Vt,qt,kt){let Bt=Lt(Ot,zt,Ht,Vt,qt,kt);if(Ht.transmission>0)Rt.push(Bt);else if(Ht.transparent===!0)It.push(Bt);else Tt.push(Bt)}function Ut(Ot,zt,Ht,Vt,qt,kt){let Bt=Lt(Ot,zt,Ht,Vt,qt,kt);if(Ht.transmission>0)Rt.unshift(Bt);else if(Ht.transparent===!0)It.unshift(Bt);else Tt.unshift(Bt)}function Nt(Ot,zt){if(Tt.length>1)Tt.sort(Ot||ug);if(Rt.length>1)Rt.sort(zt||Dh);if(It.length>1)It.sort(zt||Dh)}function Ft(){for(let Ot=Mt,zt=_t.length;Ot<zt;Ot++){let Ht=_t[Ot];if(Ht.id===null)break;Ht.id=null,Ht.object=null,Ht.geometry=null,Ht.material=null,Ht.group=null}}return{opaque:Tt,transmissive:Rt,transparent:It,init:Pt,push:Dt,unshift:Ut,finish:Ft,sort:Nt}}function dg(){let _t=new WeakMap;function Mt(Rt,It){let Pt=_t.get(Rt),Lt;if(Pt===void 0)Lt=new Uh,_t.set(Rt,[Lt]);else if(It>=Pt.length)Lt=new Uh,Pt.push(Lt);else Lt=Pt[It];return Lt}function Tt(){_t=new WeakMap}return{get:Mt,dispose:Tt}}function fg(){let _t={};return{get:function(Mt){if(_t[Mt.id]!==void 0)return _t[Mt.id];let Tt;switch(Mt.type){case"DirectionalLight":Tt={direction:new e,color:new n};break;case"SpotLight":Tt={position:new e,direction:new e,color:new n,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":Tt={position:new e,color:new n,distance:0,decay:0};break;case"HemisphereLight":Tt={direction:new e,skyColor:new n,groundColor:new n};break;case"RectAreaLight":Tt={color:new n,position:new e,halfWidth:new e,halfHeight:new e};break}return _t[Mt.id]=Tt,Tt}}}function pg(){let _t={};return{get:function(Mt){if(_t[Mt.id]!==void 0)return _t[Mt.id];let Tt;switch(Mt.type){case"DirectionalLight":Tt={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new o};break;case"SpotLight":Tt={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new o};break;case"PointLight":Tt={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new o,shadowCameraNear:1,shadowCameraFar:1000};break}return _t[Mt.id]=Tt,Tt}}}var mg=0;function gg(_t,Mt){return(Mt.castShadow?2:0)-(_t.castShadow?2:0)+(Mt.map?1:0)-(_t.map?1:0)}function _g(_t){let Mt=new fg,Tt=pg(),Rt={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let Nt=0;Nt<9;Nt++)Rt.probe.push(new e);let It=new e,Pt=new r,Lt=new r;function Dt(Nt){let Ft=0,Ot=0,zt=0;for(let Yt=0;Yt<9;Yt++)Rt.probe[Yt].set(0,0,0);let Ht=0,Vt=0,qt=0,kt=0,Bt=0,Jt=0,Wt=0,$t=0,sn=0,Qt=0,tn=0;Nt.sort(gg);for(let Yt=0,Zt=Nt.length;Yt<Zt;Yt++){let jt=Nt[Yt],{color:un,intensity:fn,distance:dn}=jt,yn=jt.shadow&&jt.shadow.map?jt.shadow.map.texture:null;if(jt.isAmbientLight)Ft+=un.r*fn,Ot+=un.g*fn,zt+=un.b*fn;else if(jt.isLightProbe){for(let gn=0;gn<9;gn++)Rt.probe[gn].addScaledVector(jt.sh.coefficients[gn],fn);tn++}else if(jt.isDirectionalLight){let gn=Mt.get(jt);if(gn.color.copy(jt.color).multiplyScalar(jt.intensity),jt.castShadow){let bn=jt.shadow,pn=Tt.get(jt);pn.shadowIntensity=bn.intensity,pn.shadowBias=bn.bias,pn.shadowNormalBias=bn.normalBias,pn.shadowRadius=bn.radius,pn.shadowMapSize=bn.mapSize,Rt.directionalShadow[Ht]=pn,Rt.directionalShadowMap[Ht]=yn,Rt.directionalShadowMatrix[Ht]=jt.shadow.matrix,Jt++}Rt.directional[Ht]=gn,Ht++}else if(jt.isSpotLight){let gn=Mt.get(jt);gn.position.setFromMatrixPosition(jt.matrixWorld),gn.color.copy(un).multiplyScalar(fn),gn.distance=dn,gn.coneCos=Math.cos(jt.angle),gn.penumbraCos=Math.cos(jt.angle*(1-jt.penumbra)),gn.decay=jt.decay,Rt.spot[qt]=gn;let bn=jt.shadow;if(jt.map){if(Rt.spotLightMap[sn]=jt.map,sn++,bn.updateMatrices(jt),jt.castShadow)Qt++}if(Rt.spotLightMatrix[qt]=bn.matrix,jt.castShadow){let pn=Tt.get(jt);pn.shadowIntensity=bn.intensity,pn.shadowBias=bn.bias,pn.shadowNormalBias=bn.normalBias,pn.shadowRadius=bn.radius,pn.shadowMapSize=bn.mapSize,Rt.spotShadow[qt]=pn,Rt.spotShadowMap[qt]=yn,$t++}qt++}else if(jt.isRectAreaLight){let gn=Mt.get(jt);gn.color.copy(un).multiplyScalar(fn),gn.halfWidth.set(jt.width*0.5,0,0),gn.halfHeight.set(0,jt.height*0.5,0),Rt.rectArea[kt]=gn,kt++}else if(jt.isPointLight){let gn=Mt.get(jt);if(gn.color.copy(jt.color).multiplyScalar(jt.intensity),gn.distance=jt.distance,gn.decay=jt.decay,jt.castShadow){let bn=jt.shadow,pn=Tt.get(jt);pn.shadowIntensity=bn.intensity,pn.shadowBias=bn.bias,pn.shadowNormalBias=bn.normalBias,pn.shadowRadius=bn.radius,pn.shadowMapSize=bn.mapSize,pn.shadowCameraNear=bn.camera.near,pn.shadowCameraFar=bn.camera.far,Rt.pointShadow[Vt]=pn,Rt.pointShadowMap[Vt]=yn,Rt.pointShadowMatrix[Vt]=jt.shadow.matrix,Wt++}Rt.point[Vt]=gn,Vt++}else if(jt.isHemisphereLight){let gn=Mt.get(jt);gn.skyColor.copy(jt.color).multiplyScalar(fn),gn.groundColor.copy(jt.groundColor).multiplyScalar(fn),Rt.hemi[Bt]=gn,Bt++}}if(kt>0)if(_t.has("OES_texture_float_linear")===!0)Rt.rectAreaLTC1=Cn.LTC_FLOAT_1,Rt.rectAreaLTC2=Cn.LTC_FLOAT_2;else Rt.rectAreaLTC1=Cn.LTC_HALF_1,Rt.rectAreaLTC2=Cn.LTC_HALF_2;Rt.ambient[0]=Ft,Rt.ambient[1]=Ot,Rt.ambient[2]=zt;let an=Rt.hash;if(an.directionalLength!==Ht||an.pointLength!==Vt||an.spotLength!==qt||an.rectAreaLength!==kt||an.hemiLength!==Bt||an.numDirectionalShadows!==Jt||an.numPointShadows!==Wt||an.numSpotShadows!==$t||an.numSpotMaps!==sn||an.numLightProbes!==tn)Rt.directional.length=Ht,Rt.spot.length=qt,Rt.rectArea.length=kt,Rt.point.length=Vt,Rt.hemi.length=Bt,Rt.directionalShadow.length=Jt,Rt.directionalShadowMap.length=Jt,Rt.pointShadow.length=Wt,Rt.pointShadowMap.length=Wt,Rt.spotShadow.length=$t,Rt.spotShadowMap.length=$t,Rt.directionalShadowMatrix.length=Jt,Rt.pointShadowMatrix.length=Wt,Rt.spotLightMatrix.length=$t+sn-Qt,Rt.spotLightMap.length=sn,Rt.numSpotLightShadowsWithMaps=Qt,Rt.numLightProbes=tn,an.directionalLength=Ht,an.pointLength=Vt,an.spotLength=qt,an.rectAreaLength=kt,an.hemiLength=Bt,an.numDirectionalShadows=Jt,an.numPointShadows=Wt,an.numSpotShadows=$t,an.numSpotMaps=sn,an.numLightProbes=tn,Rt.version=mg++}function Ut(Nt,Ft){let Ot=0,zt=0,Ht=0,Vt=0,qt=0,kt=Ft.matrixWorldInverse;for(let Bt=0,Jt=Nt.length;Bt<Jt;Bt++){let Wt=Nt[Bt];if(Wt.isDirectionalLight){let $t=Rt.directional[Ot];$t.direction.setFromMatrixPosition(Wt.matrixWorld),It.setFromMatrixPosition(Wt.target.matrixWorld),$t.direction.sub(It),$t.direction.transformDirection(kt),Ot++}else if(Wt.isSpotLight){let $t=Rt.spot[Ht];$t.position.setFromMatrixPosition(Wt.matrixWorld),$t.position.applyMatrix4(kt),$t.direction.setFromMatrixPosition(Wt.matrixWorld),It.setFromMatrixPosition(Wt.target.matrixWorld),$t.direction.sub(It),$t.direction.transformDirection(kt),Ht++}else if(Wt.isRectAreaLight){let $t=Rt.rectArea[Vt];$t.position.setFromMatrixPosition(Wt.matrixWorld),$t.position.applyMatrix4(kt),Lt.identity(),Pt.copy(Wt.matrixWorld),Pt.premultiply(kt),Lt.extractRotation(Pt),$t.halfWidth.set(Wt.width*0.5,0,0),$t.halfHeight.set(0,Wt.height*0.5,0),$t.halfWidth.applyMatrix4(Lt),$t.halfHeight.applyMatrix4(Lt),Vt++}else if(Wt.isPointLight){let $t=Rt.point[zt];$t.position.setFromMatrixPosition(Wt.matrixWorld),$t.position.applyMatrix4(kt),zt++}else if(Wt.isHemisphereLight){let $t=Rt.hemi[qt];$t.direction.setFromMatrixPosition(Wt.matrixWorld),$t.direction.transformDirection(kt),qt++}}}return{setup:Dt,setupView:Ut,state:Rt}}function Nh(_t){let Mt=new _g(_t),Tt=[],Rt=[];function It(Ft){Nt.camera=Ft,Tt.length=0,Rt.length=0}function Pt(Ft){Tt.push(Ft)}function Lt(Ft){Rt.push(Ft)}function Dt(){Mt.setup(Tt)}function Ut(Ft){Mt.setupView(Tt,Ft)}let Nt={lightsArray:Tt,shadowsArray:Rt,camera:null,lights:Mt,transmissionRenderTarget:{}};return{init:It,state:Nt,setupLights:Dt,setupLightsView:Ut,pushLight:Pt,pushShadow:Lt}}function xg(_t){let Mt=new WeakMap;function Tt(It,Pt=0){let Lt=Mt.get(It),Dt;if(Lt===void 0)Dt=new Nh(_t),Mt.set(It,[Dt]);else if(Pt>=Lt.length)Dt=new Nh(_t),Lt.push(Dt);else Dt=Lt[Pt];return Dt}function Rt(){Mt=new WeakMap}return{get:Tt,dispose:Rt}}var vg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yg=`uniform sampler2D shadow_pass;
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
}`;function Mg(_t,Mt,Tt){let Rt=new Or,It=new o,Pt=new o,Lt=new d,Dt=new tl({depthPacking:qc}),Ut=new el,Nt={},Ft=Tt.maxTextureSize,Ot={[oe]:P,[P]:oe,[E]:E},zt=new Q({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new o},radius:{value:4}},vertexShader:vg,fragmentShader:yg}),Ht=zt.clone();Ht.defines.HORIZONTAL_PASS=1;let Vt=new y;Vt.setAttribute("position",new b(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let qt=new t(Vt,zt),kt=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yo;let Bt=this.type;this.render=function(Qt,tn,an){if(kt.enabled===!1)return;if(kt.autoUpdate===!1&&kt.needsUpdate===!1)return;if(Qt.length===0)return;let Yt=_t.getRenderTarget(),Zt=_t.getActiveCubeFace(),jt=_t.getActiveMipmapLevel(),un=_t.state;if(un.setBlending(Ms),un.buffers.depth.getReversed()===!0)un.buffers.color.setClear(0,0,0,0);else un.buffers.color.setClear(1,1,1,1);un.buffers.depth.setTest(!0),un.setScissorTest(!1);let fn=Bt!==rs&&this.type===rs,dn=Bt===rs&&this.type!==rs;for(let yn=0,gn=Qt.length;yn<gn;yn++){let bn=Qt[yn],pn=bn.shadow;if(pn===void 0){console.warn("THREE.WebGLShadowMap:",bn,"has no shadow.");continue}if(pn.autoUpdate===!1&&pn.needsUpdate===!1)continue;It.copy(pn.mapSize);let Pn=pn.getFrameExtents();if(It.multiply(Pn),Pt.copy(pn.mapSize),It.x>Ft||It.y>Ft){if(It.x>Ft)Pt.x=Math.floor(Ft/Pn.x),It.x=Pt.x*Pn.x,pn.mapSize.x=Pt.x;if(It.y>Ft)Pt.y=Math.floor(Ft/Pn.y),It.y=Pt.y*Pn.y,pn.mapSize.y=Pt.y}if(pn.map===null||fn===!0||dn===!0){let ti=this.type!==rs?{minFilter:N,magFilter:N}:{};if(pn.map!==null)pn.map.dispose();pn.map=new K(It.x,It.y,ti),pn.map.texture.name=bn.name+".shadowMap",pn.camera.updateProjectionMatrix()}_t.setRenderTarget(pn.map),_t.clear();let Fn=pn.getViewportCount();for(let ti=0;ti<Fn;ti++){let ui=pn.getViewport(ti);Lt.set(Pt.x*ui.x,Pt.y*ui.y,Pt.x*ui.z,Pt.y*ui.w),un.viewport(Lt),pn.updateMatrices(bn,ti),Rt=pn.getFrustum(),$t(tn,an,pn.camera,bn,this.type)}if(pn.isPointLightShadow!==!0&&this.type===rs)Jt(pn,an);pn.needsUpdate=!1}Bt=this.type,kt.needsUpdate=!1,_t.setRenderTarget(Yt,Zt,jt)};function Jt(Qt,tn){let an=Mt.update(qt);if(zt.defines.VSM_SAMPLES!==Qt.blurSamples)zt.defines.VSM_SAMPLES=Qt.blurSamples,Ht.defines.VSM_SAMPLES=Qt.blurSamples,zt.needsUpdate=!0,Ht.needsUpdate=!0;if(Qt.mapPass===null)Qt.mapPass=new K(It.x,It.y);zt.uniforms.shadow_pass.value=Qt.map.texture,zt.uniforms.resolution.value=Qt.mapSize,zt.uniforms.radius.value=Qt.radius,_t.setRenderTarget(Qt.mapPass),_t.clear(),_t.renderBufferDirect(tn,null,an,zt,qt,null),Ht.uniforms.shadow_pass.value=Qt.mapPass.texture,Ht.uniforms.resolution.value=Qt.mapSize,Ht.uniforms.radius.value=Qt.radius,_t.setRenderTarget(Qt.map),_t.clear(),_t.renderBufferDirect(tn,null,an,Ht,qt,null)}function Wt(Qt,tn,an,Yt){let Zt=null,jt=an.isPointLight===!0?Qt.customDistanceMaterial:Qt.customDepthMaterial;if(jt!==void 0)Zt=jt;else if(Zt=an.isPointLight===!0?Ut:Dt,_t.localClippingEnabled&&tn.clipShadows===!0&&Array.isArray(tn.clippingPlanes)&&tn.clippingPlanes.length!==0||tn.displacementMap&&tn.displacementScale!==0||tn.alphaMap&&tn.alphaTest>0||tn.map&&tn.alphaTest>0||tn.alphaToCoverage===!0){let un=Zt.uuid,fn=tn.uuid,dn=Nt[un];if(dn===void 0)dn={},Nt[un]=dn;let yn=dn[fn];if(yn===void 0)yn=Zt.clone(),dn[fn]=yn,tn.addEventListener("dispose",sn);Zt=yn}if(Zt.visible=tn.visible,Zt.wireframe=tn.wireframe,Yt===rs)Zt.side=tn.shadowSide!==null?tn.shadowSide:tn.side;else Zt.side=tn.shadowSide!==null?tn.shadowSide:Ot[tn.side];if(Zt.alphaMap=tn.alphaMap,Zt.alphaTest=tn.alphaToCoverage===!0?0.5:tn.alphaTest,Zt.map=tn.map,Zt.clipShadows=tn.clipShadows,Zt.clippingPlanes=tn.clippingPlanes,Zt.clipIntersection=tn.clipIntersection,Zt.displacementMap=tn.displacementMap,Zt.displacementScale=tn.displacementScale,Zt.displacementBias=tn.displacementBias,Zt.wireframeLinewidth=tn.wireframeLinewidth,Zt.linewidth=tn.linewidth,an.isPointLight===!0&&Zt.isMeshDistanceMaterial===!0){let un=_t.properties.get(Zt);un.light=an}return Zt}function $t(Qt,tn,an,Yt,Zt){if(Qt.visible===!1)return;if(Qt.layers.test(tn.layers)&&(Qt.isMesh||Qt.isLine||Qt.isPoints)){if((Qt.castShadow||Qt.receiveShadow&&Zt===rs)&&(!Qt.frustumCulled||Rt.intersectsObject(Qt))){Qt.modelViewMatrix.multiplyMatrices(an.matrixWorldInverse,Qt.matrixWorld);let fn=Mt.update(Qt),dn=Qt.material;if(Array.isArray(dn)){let yn=fn.groups;for(let gn=0,bn=yn.length;gn<bn;gn++){let pn=yn[gn],Pn=dn[pn.materialIndex];if(Pn&&Pn.visible){let Fn=Wt(Qt,Pn,Yt,Zt);Qt.onBeforeShadow(_t,Qt,tn,an,fn,Fn,pn),_t.renderBufferDirect(an,null,fn,Fn,Qt,pn),Qt.onAfterShadow(_t,Qt,tn,an,fn,Fn,pn)}}}else if(dn.visible){let yn=Wt(Qt,dn,Yt,Zt);Qt.onBeforeShadow(_t,Qt,tn,an,fn,yn,null),_t.renderBufferDirect(an,null,fn,yn,Qt,null),Qt.onAfterShadow(_t,Qt,tn,an,fn,yn,null)}}}let un=Qt.children;for(let fn=0,dn=un.length;fn<dn;fn++)$t(un[fn],tn,an,Yt,Zt)}function sn(Qt){Qt.target.removeEventListener("dispose",sn);for(let an in Nt){let Yt=Nt[an],Zt=Qt.target.uuid;if(Zt in Yt)Yt[Zt].dispose(),delete Yt[Zt]}}}var Sg={[xa]:va,[ya]:ba,[Ma]:Ea,[Ir]:Sa,[va]:xa,[ba]:ya,[Ea]:Ma,[Sa]:Ir};function bg(_t,Mt){function Tt(){let nn=!1,Ln=new d,Rn=null,zn=new d(0,0,0,0);return{setMask:function(Sn){if(Rn!==Sn&&!nn)_t.colorMask(Sn,Sn,Sn,Sn),Rn=Sn},setLocked:function(Sn){nn=Sn},setClear:function(Sn,vn,Hn,si,_i){if(_i===!0)Sn*=si,vn*=si,Hn*=si;if(Ln.set(Sn,vn,Hn,si),zn.equals(Ln)===!1)_t.clearColor(Sn,vn,Hn,si),zn.copy(Ln)},reset:function(){nn=!1,Rn=null,zn.set(-1,0,0,0)}}}function Rt(){let nn=!1,Ln=!1,Rn=null,zn=null,Sn=null;return{setReversed:function(vn){if(Ln!==vn){let Hn=Mt.get("EXT_clip_control");if(vn)Hn.clipControlEXT(Hn.LOWER_LEFT_EXT,Hn.ZERO_TO_ONE_EXT);else Hn.clipControlEXT(Hn.LOWER_LEFT_EXT,Hn.NEGATIVE_ONE_TO_ONE_EXT);Ln=vn;let si=Sn;Sn=null,this.setClear(si)}},getReversed:function(){return Ln},setTest:function(vn){if(vn)wn(_t.DEPTH_TEST);else Wn(_t.DEPTH_TEST)},setMask:function(vn){if(Rn!==vn&&!nn)_t.depthMask(vn),Rn=vn},setFunc:function(vn){if(Ln)vn=Sg[vn];if(zn!==vn){switch(vn){case xa:_t.depthFunc(_t.NEVER);break;case va:_t.depthFunc(_t.ALWAYS);break;case ya:_t.depthFunc(_t.LESS);break;case Ir:_t.depthFunc(_t.LEQUAL);break;case Ma:_t.depthFunc(_t.EQUAL);break;case Sa:_t.depthFunc(_t.GEQUAL);break;case ba:_t.depthFunc(_t.GREATER);break;case Ea:_t.depthFunc(_t.NOTEQUAL);break;default:_t.depthFunc(_t.LEQUAL)}zn=vn}},setLocked:function(vn){nn=vn},setClear:function(vn){if(Sn!==vn){if(Ln)vn=1-vn;_t.clearDepth(vn),Sn=vn}},reset:function(){nn=!1,Rn=null,zn=null,Sn=null,Ln=!1}}}function It(){let nn=!1,Ln=null,Rn=null,zn=null,Sn=null,vn=null,Hn=null,si=null,_i=null;return{setTest:function(mi){if(!nn)if(mi)wn(_t.STENCIL_TEST);else Wn(_t.STENCIL_TEST)},setMask:function(mi){if(Ln!==mi&&!nn)_t.stencilMask(mi),Ln=mi},setFunc:function(mi,ns,is){if(Rn!==mi||zn!==ns||Sn!==is)_t.stencilFunc(mi,ns,is),Rn=mi,zn=ns,Sn=is},setOp:function(mi,ns,is){if(vn!==mi||Hn!==ns||si!==is)_t.stencilOp(mi,ns,is),vn=mi,Hn=ns,si=is},setLocked:function(mi){nn=mi},setClear:function(mi){if(_i!==mi)_t.clearStencil(mi),_i=mi},reset:function(){nn=!1,Ln=null,Rn=null,zn=null,Sn=null,vn=null,Hn=null,si=null,_i=null}}}let Pt=new Tt,Lt=new Rt,Dt=new It,Ut=new WeakMap,Nt=new WeakMap,Ft={},Ot={},zt=new WeakMap,Ht=[],Vt=null,qt=!1,kt=null,Bt=null,Jt=null,Wt=null,$t=null,sn=null,Qt=null,tn=new n(0,0,0),an=0,Yt=!1,Zt=null,jt=null,un=null,fn=null,dn=null,yn=_t.getParameter(_t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),gn=!1,bn=0,pn=_t.getParameter(_t.VERSION);if(pn.indexOf("WebGL")!==-1)bn=parseFloat(/^WebGL (\d)/.exec(pn)[1]),gn=bn>=1;else if(pn.indexOf("OpenGL ES")!==-1)bn=parseFloat(/^OpenGL ES (\d)/.exec(pn)[1]),gn=bn>=2;let Pn=null,Fn={},ti=_t.getParameter(_t.SCISSOR_BOX),ui=_t.getParameter(_t.VIEWPORT),Ai=new d().fromArray(ti),di=new d().fromArray(ui);function xn(nn,Ln,Rn,zn){let Sn=new Uint8Array(4),vn=_t.createTexture();_t.bindTexture(nn,vn),_t.texParameteri(nn,_t.TEXTURE_MIN_FILTER,_t.NEAREST),_t.texParameteri(nn,_t.TEXTURE_MAG_FILTER,_t.NEAREST);for(let Hn=0;Hn<Rn;Hn++)if(nn===_t.TEXTURE_3D||nn===_t.TEXTURE_2D_ARRAY)_t.texImage3D(Ln,0,_t.RGBA,1,1,zn,0,_t.RGBA,_t.UNSIGNED_BYTE,Sn);else _t.texImage2D(Ln+Hn,0,_t.RGBA,1,1,0,_t.RGBA,_t.UNSIGNED_BYTE,Sn);return vn}let In={};In[_t.TEXTURE_2D]=xn(_t.TEXTURE_2D,_t.TEXTURE_2D,1),In[_t.TEXTURE_CUBE_MAP]=xn(_t.TEXTURE_CUBE_MAP,_t.TEXTURE_CUBE_MAP_POSITIVE_X,6),In[_t.TEXTURE_2D_ARRAY]=xn(_t.TEXTURE_2D_ARRAY,_t.TEXTURE_2D_ARRAY,1,1),In[_t.TEXTURE_3D]=xn(_t.TEXTURE_3D,_t.TEXTURE_3D,1,1),Pt.setClear(0,0,0,1),Lt.setClear(1),Dt.setClear(0),wn(_t.DEPTH_TEST),Lt.setFunc(Ir),Gn(!1),Si(vo),wn(_t.CULL_FACE),ri(Ms);function wn(nn){if(Ft[nn]!==!0)_t.enable(nn),Ft[nn]=!0}function Wn(nn){if(Ft[nn]!==!1)_t.disable(nn),Ft[nn]=!1}function ni(nn,Ln){if(Ot[nn]!==Ln){if(_t.bindFramebuffer(nn,Ln),Ot[nn]=Ln,nn===_t.DRAW_FRAMEBUFFER)Ot[_t.FRAMEBUFFER]=Ln;if(nn===_t.FRAMEBUFFER)Ot[_t.DRAW_FRAMEBUFFER]=Ln;return!0}return!1}function ii(nn,Ln){let Rn=Ht,zn=!1;if(nn){if(Rn=zt.get(Ln),Rn===void 0)Rn=[],zt.set(Ln,Rn);let Sn=nn.textures;if(Rn.length!==Sn.length||Rn[0]!==_t.COLOR_ATTACHMENT0){for(let vn=0,Hn=Sn.length;vn<Hn;vn++)Rn[vn]=_t.COLOR_ATTACHMENT0+vn;Rn.length=Sn.length,zn=!0}}else if(Rn[0]!==_t.BACK)Rn[0]=_t.BACK,zn=!0;if(zn)_t.drawBuffers(Rn)}function Pi(nn){if(Vt!==nn)return _t.useProgram(nn),Vt=nn,!0;return!1}let en={[lr]:_t.FUNC_ADD,[mc]:_t.FUNC_SUBTRACT,[gc]:_t.FUNC_REVERSE_SUBTRACT};en[_c]=_t.MIN,en[xc]=_t.MAX;let Mi={[vc]:_t.ZERO,[yc]:_t.ONE,[Mc]:_t.SRC_COLOR,[bc]:_t.SRC_ALPHA,[Cc]:_t.SRC_ALPHA_SATURATE,[wc]:_t.DST_COLOR,[Tc]:_t.DST_ALPHA,[Sc]:_t.ONE_MINUS_SRC_COLOR,[Ec]:_t.ONE_MINUS_SRC_ALPHA,[Rc]:_t.ONE_MINUS_DST_COLOR,[Ac]:_t.ONE_MINUS_DST_ALPHA,[Ic]:_t.CONSTANT_COLOR,[Pc]:_t.ONE_MINUS_CONSTANT_COLOR,[Lc]:_t.CONSTANT_ALPHA,[Dc]:_t.ONE_MINUS_CONSTANT_ALPHA};function ri(nn,Ln,Rn,zn,Sn,vn,Hn,si,_i,mi){if(nn===Ms){if(qt===!0)Wn(_t.BLEND),qt=!1;return}if(qt===!1)wn(_t.BLEND),qt=!0;if(nn!==pc){if(nn!==kt||mi!==Yt){if(Bt!==lr||$t!==lr)_t.blendEquation(_t.FUNC_ADD),Bt=lr,$t=lr;if(mi)switch(nn){case Cr:_t.blendFuncSeparate(_t.ONE,_t.ONE_MINUS_SRC_ALPHA,_t.ONE,_t.ONE_MINUS_SRC_ALPHA);break;case _e:_t.blendFunc(_t.ONE,_t.ONE);break;case Mo:_t.blendFuncSeparate(_t.ZERO,_t.ONE_MINUS_SRC_COLOR,_t.ZERO,_t.ONE);break;case So:_t.blendFuncSeparate(_t.DST_COLOR,_t.ONE_MINUS_SRC_ALPHA,_t.ZERO,_t.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",nn);break}else switch(nn){case Cr:_t.blendFuncSeparate(_t.SRC_ALPHA,_t.ONE_MINUS_SRC_ALPHA,_t.ONE,_t.ONE_MINUS_SRC_ALPHA);break;case _e:_t.blendFuncSeparate(_t.SRC_ALPHA,_t.ONE,_t.ONE,_t.ONE);break;case Mo:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case So:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",nn);break}Jt=null,Wt=null,sn=null,Qt=null,tn.set(0,0,0),an=0,kt=nn,Yt=mi}return}if(Sn=Sn||Ln,vn=vn||Rn,Hn=Hn||zn,Ln!==Bt||Sn!==$t)_t.blendEquationSeparate(en[Ln],en[Sn]),Bt=Ln,$t=Sn;if(Rn!==Jt||zn!==Wt||vn!==sn||Hn!==Qt)_t.blendFuncSeparate(Mi[Rn],Mi[zn],Mi[vn],Mi[Hn]),Jt=Rn,Wt=zn,sn=vn,Qt=Hn;if(si.equals(tn)===!1||_i!==an)_t.blendColor(si.r,si.g,si.b,_i),tn.copy(si),an=_i;kt=nn,Yt=!1}function ei(nn,Ln){nn.side===E?Wn(_t.CULL_FACE):wn(_t.CULL_FACE);let Rn=nn.side===P;if(Ln)Rn=!Rn;Gn(Rn),nn.blending===Cr&&nn.transparent===!1?ri(Ms):ri(nn.blending,nn.blendEquation,nn.blendSrc,nn.blendDst,nn.blendEquationAlpha,nn.blendSrcAlpha,nn.blendDstAlpha,nn.blendColor,nn.blendAlpha,nn.premultipliedAlpha),Lt.setFunc(nn.depthFunc),Lt.setTest(nn.depthTest),Lt.setMask(nn.depthWrite),Pt.setMask(nn.colorWrite);let zn=nn.stencilWrite;if(Dt.setTest(zn),zn)Dt.setMask(nn.stencilWriteMask),Dt.setFunc(nn.stencilFunc,nn.stencilRef,nn.stencilFuncMask),Dt.setOp(nn.stencilFail,nn.stencilZFail,nn.stencilZPass);$n(nn.polygonOffset,nn.polygonOffsetFactor,nn.polygonOffsetUnits),nn.alphaToCoverage===!0?wn(_t.SAMPLE_ALPHA_TO_COVERAGE):Wn(_t.SAMPLE_ALPHA_TO_COVERAGE)}function Gn(nn){if(Zt!==nn){if(nn)_t.frontFace(_t.CW);else _t.frontFace(_t.CCW);Zt=nn}}function Si(nn){if(nn!==dc){if(wn(_t.CULL_FACE),nn!==jt)if(nn===vo)_t.cullFace(_t.BACK);else if(nn===fc)_t.cullFace(_t.FRONT);else _t.cullFace(_t.FRONT_AND_BACK)}else Wn(_t.CULL_FACE);jt=nn}function Yn(nn){if(nn!==un){if(gn)_t.lineWidth(nn);un=nn}}function $n(nn,Ln,Rn){if(nn){if(wn(_t.POLYGON_OFFSET_FILL),fn!==Ln||dn!==Rn)_t.polygonOffset(Ln,Rn),fn=Ln,dn=Rn}else Wn(_t.POLYGON_OFFSET_FILL)}function Ui(nn){if(nn)wn(_t.SCISSOR_TEST);else Wn(_t.SCISSOR_TEST)}function Li(nn){if(nn===void 0)nn=_t.TEXTURE0+yn-1;if(Pn!==nn)_t.activeTexture(nn),Pn=nn}function wi(nn,Ln,Rn){if(Rn===void 0)if(Pn===null)Rn=_t.TEXTURE0+yn-1;else Rn=Pn;let zn=Fn[Rn];if(zn===void 0)zn={type:void 0,texture:void 0},Fn[Rn]=zn;if(zn.type!==nn||zn.texture!==Ln){if(Pn!==Rn)_t.activeTexture(Rn),Pn=Rn;_t.bindTexture(nn,Ln||In[nn]),zn.type=nn,zn.texture=Ln}}function Kt(){let nn=Fn[Pn];if(nn!==void 0&&nn.type!==void 0)_t.bindTexture(nn.type,null),nn.type=void 0,nn.texture=void 0}function Gt(){try{_t.compressedTexImage2D(...arguments)}catch(nn){console.error("THREE.WebGLState:",nn)}}function ln(){try{_t.compressedTexImage3D(...arguments)}catch(nn){console.error("THREE.WebGLState:",nn)}}function _n(){try{_t.texSubImage2D(...arguments)}catch(nn){console.error("THREE.WebGLState:",nn)}}function Mn(){try{_t.texSubImage3D(...arguments)}catch(nn){console.error("THREE.WebGLState:",nn)}}function mn(){try{_t.compressedTexSubImage2D(...arguments)}catch(nn){console.error("THREE.WebGLState:",nn)}}function Bn(){try{_t.compressedTexSubImage3D(...arguments)}catch(nn){console.error("THREE.WebGLState:",nn)}}function An(){try{_t.texStorage2D(...arguments)}catch(nn){console.error("THREE.WebGLState:",nn)}}function Vn(){try{_t.texStorage3D(...arguments)}catch(nn){console.error("THREE.WebGLState:",nn)}}function Qn(){try{_t.texImage2D(...arguments)}catch(nn){console.error("THREE.WebGLState:",nn)}}function Tn(){try{_t.texImage3D(...arguments)}catch(nn){console.error("THREE.WebGLState:",nn)}}function Un(nn){if(Ai.equals(nn)===!1)_t.scissor(nn.x,nn.y,nn.z,nn.w),Ai.copy(nn)}function Xn(nn){if(di.equals(nn)===!1)_t.viewport(nn.x,nn.y,nn.z,nn.w),di.copy(nn)}function qn(nn,Ln){let Rn=Nt.get(Ln);if(Rn===void 0)Rn=new WeakMap,Nt.set(Ln,Rn);let zn=Rn.get(nn);if(zn===void 0)zn=_t.getUniformBlockIndex(Ln,nn.name),Rn.set(nn,zn)}function Nn(nn,Ln){let zn=Nt.get(Ln).get(nn);if(Ut.get(Ln)!==zn)_t.uniformBlockBinding(Ln,zn,nn.__bindingPointIndex),Ut.set(Ln,zn)}function li(){_t.disable(_t.BLEND),_t.disable(_t.CULL_FACE),_t.disable(_t.DEPTH_TEST),_t.disable(_t.POLYGON_OFFSET_FILL),_t.disable(_t.SCISSOR_TEST),_t.disable(_t.STENCIL_TEST),_t.disable(_t.SAMPLE_ALPHA_TO_COVERAGE),_t.blendEquation(_t.FUNC_ADD),_t.blendFunc(_t.ONE,_t.ZERO),_t.blendFuncSeparate(_t.ONE,_t.ZERO,_t.ONE,_t.ZERO),_t.blendColor(0,0,0,0),_t.colorMask(!0,!0,!0,!0),_t.clearColor(0,0,0,0),_t.depthMask(!0),_t.depthFunc(_t.LESS),Lt.setReversed(!1),_t.clearDepth(1),_t.stencilMask(4294967295),_t.stencilFunc(_t.ALWAYS,0,4294967295),_t.stencilOp(_t.KEEP,_t.KEEP,_t.KEEP),_t.clearStencil(0),_t.cullFace(_t.BACK),_t.frontFace(_t.CCW),_t.polygonOffset(0,0),_t.activeTexture(_t.TEXTURE0),_t.bindFramebuffer(_t.FRAMEBUFFER,null),_t.bindFramebuffer(_t.DRAW_FRAMEBUFFER,null),_t.bindFramebuffer(_t.READ_FRAMEBUFFER,null),_t.useProgram(null),_t.lineWidth(1),_t.scissor(0,0,_t.canvas.width,_t.canvas.height),_t.viewport(0,0,_t.canvas.width,_t.canvas.height),Ft={},Pn=null,Fn={},Ot={},zt=new WeakMap,Ht=[],Vt=null,qt=!1,kt=null,Bt=null,Jt=null,Wt=null,$t=null,sn=null,Qt=null,tn=new n(0,0,0),an=0,Yt=!1,Zt=null,jt=null,un=null,fn=null,dn=null,Ai.set(0,0,_t.canvas.width,_t.canvas.height),di.set(0,0,_t.canvas.width,_t.canvas.height),Pt.reset(),Lt.reset(),Dt.reset()}return{buffers:{color:Pt,depth:Lt,stencil:Dt},enable:wn,disable:Wn,bindFramebuffer:ni,drawBuffers:ii,useProgram:Pi,setBlending:ri,setMaterial:ei,setFlipSided:Gn,setCullFace:Si,setLineWidth:Yn,setPolygonOffset:$n,setScissorTest:Ui,activeTexture:Li,bindTexture:wi,unbindTexture:Kt,compressedTexImage2D:Gt,compressedTexImage3D:ln,texImage2D:Qn,texImage3D:Tn,updateUBOMapping:qn,uniformBlockBinding:Nn,texStorage2D:An,texStorage3D:Vn,texSubImage2D:_n,texSubImage3D:Mn,compressedTexSubImage2D:mn,compressedTexSubImage3D:Bn,scissor:Un,viewport:Xn,reset:li}}function Eg(_t,Mt,Tt,Rt,It,Pt,Lt){let Dt=Mt.has("WEBGL_multisampled_render_to_texture")?Mt.get("WEBGL_multisampled_render_to_texture"):null,Ut=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),Nt=new o,Ft=new WeakMap,Ot,zt=new WeakMap,Ht=!1;try{Ht=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(Kt){}function Vt(Kt,Gt){return Ht?new OffscreenCanvas(Kt,Gt):ar("canvas")}function qt(Kt,Gt,ln){let _n=1,Mn=wi(Kt);if(Mn.width>ln||Mn.height>ln)_n=ln/Math.max(Mn.width,Mn.height);if(_n<1)if(typeof HTMLImageElement<"u"&&Kt instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Kt instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Kt instanceof ImageBitmap||typeof VideoFrame<"u"&&Kt instanceof VideoFrame){let mn=Math.floor(_n*Mn.width),Bn=Math.floor(_n*Mn.height);if(Ot===void 0)Ot=Vt(mn,Bn);let An=Gt?Vt(mn,Bn):Ot;return An.width=mn,An.height=Bn,An.getContext("2d").drawImage(Kt,0,0,mn,Bn),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mn.width+"x"+Mn.height+") to ("+mn+"x"+Bn+")."),An}else{if("data"in Kt)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mn.width+"x"+Mn.height+").");return Kt}return Kt}function kt(Kt){return Kt.generateMipmaps}function Bt(Kt){_t.generateMipmap(Kt)}function Jt(Kt){if(Kt.isWebGLCubeRenderTarget)return _t.TEXTURE_CUBE_MAP;if(Kt.isWebGL3DRenderTarget)return _t.TEXTURE_3D;if(Kt.isWebGLArrayRenderTarget||Kt.isCompressedArrayTexture)return _t.TEXTURE_2D_ARRAY;return _t.TEXTURE_2D}function Wt(Kt,Gt,ln,_n,Mn=!1){if(Kt!==null){if(_t[Kt]!==void 0)return _t[Kt];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Kt+"'")}let mn=Gt;if(Gt===_t.RED){if(ln===_t.FLOAT)mn=_t.R32F;if(ln===_t.HALF_FLOAT)mn=_t.R16F;if(ln===_t.UNSIGNED_BYTE)mn=_t.R8}if(Gt===_t.RED_INTEGER){if(ln===_t.UNSIGNED_BYTE)mn=_t.R8UI;if(ln===_t.UNSIGNED_SHORT)mn=_t.R16UI;if(ln===_t.UNSIGNED_INT)mn=_t.R32UI;if(ln===_t.BYTE)mn=_t.R8I;if(ln===_t.SHORT)mn=_t.R16I;if(ln===_t.INT)mn=_t.R32I}if(Gt===_t.RG){if(ln===_t.FLOAT)mn=_t.RG32F;if(ln===_t.HALF_FLOAT)mn=_t.RG16F;if(ln===_t.UNSIGNED_BYTE)mn=_t.RG8}if(Gt===_t.RG_INTEGER){if(ln===_t.UNSIGNED_BYTE)mn=_t.RG8UI;if(ln===_t.UNSIGNED_SHORT)mn=_t.RG16UI;if(ln===_t.UNSIGNED_INT)mn=_t.RG32UI;if(ln===_t.BYTE)mn=_t.RG8I;if(ln===_t.SHORT)mn=_t.RG16I;if(ln===_t.INT)mn=_t.RG32I}if(Gt===_t.RGB_INTEGER){if(ln===_t.UNSIGNED_BYTE)mn=_t.RGB8UI;if(ln===_t.UNSIGNED_SHORT)mn=_t.RGB16UI;if(ln===_t.UNSIGNED_INT)mn=_t.RGB32UI;if(ln===_t.BYTE)mn=_t.RGB8I;if(ln===_t.SHORT)mn=_t.RGB16I;if(ln===_t.INT)mn=_t.RGB32I}if(Gt===_t.RGBA_INTEGER){if(ln===_t.UNSIGNED_BYTE)mn=_t.RGBA8UI;if(ln===_t.UNSIGNED_SHORT)mn=_t.RGBA16UI;if(ln===_t.UNSIGNED_INT)mn=_t.RGBA32UI;if(ln===_t.BYTE)mn=_t.RGBA8I;if(ln===_t.SHORT)mn=_t.RGBA16I;if(ln===_t.INT)mn=_t.RGBA32I}if(Gt===_t.RGB){if(ln===_t.UNSIGNED_INT_5_9_9_9_REV)mn=_t.RGB9_E5;if(ln===_t.UNSIGNED_INT_10F_11F_11F_REV)mn=_t.R11F_G11F_B10F}if(Gt===_t.RGBA){let Bn=Mn?Vo:l.getTransfer(_n);if(ln===_t.FLOAT)mn=_t.RGBA32F;if(ln===_t.HALF_FLOAT)mn=_t.RGBA16F;if(ln===_t.UNSIGNED_BYTE)mn=Bn===vi?_t.SRGB8_ALPHA8:_t.RGBA8;if(ln===_t.UNSIGNED_SHORT_4_4_4_4)mn=_t.RGBA4;if(ln===_t.UNSIGNED_SHORT_5_5_5_1)mn=_t.RGB5_A1}if(mn===_t.R16F||mn===_t.R32F||mn===_t.RG16F||mn===_t.RG32F||mn===_t.RGBA16F||mn===_t.RGBA32F)Mt.get("EXT_color_buffer_float");return mn}function $t(Kt,Gt){let ln;if(Kt){if(Gt===null||Gt===hr||Gt===ur)ln=_t.DEPTH24_STENCIL8;else if(Gt===T)ln=_t.DEPTH32F_STENCIL8;else if(Gt===Lr)ln=_t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(Gt===null||Gt===hr||Gt===ur)ln=_t.DEPTH_COMPONENT24;else if(Gt===T)ln=_t.DEPTH_COMPONENT32F;else if(Gt===Lr)ln=_t.DEPTH_COMPONENT16;return ln}function sn(Kt,Gt){if(kt(Kt)===!0||Kt.isFramebufferTexture&&Kt.minFilter!==N&&Kt.minFilter!==C)return Math.log2(Math.max(Gt.width,Gt.height))+1;else if(Kt.mipmaps!==void 0&&Kt.mipmaps.length>0)return Kt.mipmaps.length;else if(Kt.isCompressedTexture&&Array.isArray(Kt.image))return Gt.mipmaps.length;else return 1}function Qt(Kt){let Gt=Kt.target;if(Gt.removeEventListener("dispose",Qt),an(Gt),Gt.isVideoTexture)Ft.delete(Gt)}function tn(Kt){let Gt=Kt.target;Gt.removeEventListener("dispose",tn),Zt(Gt)}function an(Kt){let Gt=Rt.get(Kt);if(Gt.__webglInit===void 0)return;let ln=Kt.source,_n=zt.get(ln);if(_n){let Mn=_n[Gt.__cacheKey];if(Mn.usedTimes--,Mn.usedTimes===0)Yt(Kt);if(Object.keys(_n).length===0)zt.delete(ln)}Rt.remove(Kt)}function Yt(Kt){let Gt=Rt.get(Kt);_t.deleteTexture(Gt.__webglTexture);let ln=Kt.source,_n=zt.get(ln);delete _n[Gt.__cacheKey],Lt.memory.textures--}function Zt(Kt){let Gt=Rt.get(Kt);if(Kt.depthTexture)Kt.depthTexture.dispose(),Rt.remove(Kt.depthTexture);if(Kt.isWebGLCubeRenderTarget)for(let _n=0;_n<6;_n++){if(Array.isArray(Gt.__webglFramebuffer[_n]))for(let Mn=0;Mn<Gt.__webglFramebuffer[_n].length;Mn++)_t.deleteFramebuffer(Gt.__webglFramebuffer[_n][Mn]);else _t.deleteFramebuffer(Gt.__webglFramebuffer[_n]);if(Gt.__webglDepthbuffer)_t.deleteRenderbuffer(Gt.__webglDepthbuffer[_n])}else{if(Array.isArray(Gt.__webglFramebuffer))for(let _n=0;_n<Gt.__webglFramebuffer.length;_n++)_t.deleteFramebuffer(Gt.__webglFramebuffer[_n]);else _t.deleteFramebuffer(Gt.__webglFramebuffer);if(Gt.__webglDepthbuffer)_t.deleteRenderbuffer(Gt.__webglDepthbuffer);if(Gt.__webglMultisampledFramebuffer)_t.deleteFramebuffer(Gt.__webglMultisampledFramebuffer);if(Gt.__webglColorRenderbuffer){for(let _n=0;_n<Gt.__webglColorRenderbuffer.length;_n++)if(Gt.__webglColorRenderbuffer[_n])_t.deleteRenderbuffer(Gt.__webglColorRenderbuffer[_n])}if(Gt.__webglDepthRenderbuffer)_t.deleteRenderbuffer(Gt.__webglDepthRenderbuffer)}let ln=Kt.textures;for(let _n=0,Mn=ln.length;_n<Mn;_n++){let mn=Rt.get(ln[_n]);if(mn.__webglTexture)_t.deleteTexture(mn.__webglTexture),Lt.memory.textures--;Rt.remove(ln[_n])}Rt.remove(Kt)}let jt=0;function un(){jt=0}function fn(){let Kt=jt;if(Kt>=It.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+Kt+" texture units while this GPU supports only "+It.maxTextures);return jt+=1,Kt}function dn(Kt){let Gt=[];return Gt.push(Kt.wrapS),Gt.push(Kt.wrapT),Gt.push(Kt.wrapR||0),Gt.push(Kt.magFilter),Gt.push(Kt.minFilter),Gt.push(Kt.anisotropy),Gt.push(Kt.internalFormat),Gt.push(Kt.format),Gt.push(Kt.type),Gt.push(Kt.generateMipmaps),Gt.push(Kt.premultiplyAlpha),Gt.push(Kt.flipY),Gt.push(Kt.unpackAlignment),Gt.push(Kt.colorSpace),Gt.join()}function yn(Kt,Gt){let ln=Rt.get(Kt);if(Kt.isVideoTexture)Ui(Kt);if(Kt.isRenderTargetTexture===!1&&Kt.isExternalTexture!==!0&&Kt.version>0&&ln.__version!==Kt.version){let _n=Kt.image;if(_n===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(_n.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{In(ln,Kt,Gt);return}}else if(Kt.isExternalTexture)ln.__webglTexture=Kt.sourceTexture?Kt.sourceTexture:null;Tt.bindTexture(_t.TEXTURE_2D,ln.__webglTexture,_t.TEXTURE0+Gt)}function gn(Kt,Gt){let ln=Rt.get(Kt);if(Kt.isRenderTargetTexture===!1&&Kt.version>0&&ln.__version!==Kt.version){In(ln,Kt,Gt);return}Tt.bindTexture(_t.TEXTURE_2D_ARRAY,ln.__webglTexture,_t.TEXTURE0+Gt)}function bn(Kt,Gt){let ln=Rt.get(Kt);if(Kt.isRenderTargetTexture===!1&&Kt.version>0&&ln.__version!==Kt.version){In(ln,Kt,Gt);return}Tt.bindTexture(_t.TEXTURE_3D,ln.__webglTexture,_t.TEXTURE0+Gt)}function pn(Kt,Gt){let ln=Rt.get(Kt);if(Kt.version>0&&ln.__version!==Kt.version){wn(ln,Kt,Gt);return}Tt.bindTexture(_t.TEXTURE_CUBE_MAP,ln.__webglTexture,_t.TEXTURE0+Gt)}let Pn={[Y]:_t.REPEAT,[rt]:_t.CLAMP_TO_EDGE,[lt]:_t.MIRRORED_REPEAT},Fn={[N]:_t.NEAREST,[pe]:_t.NEAREST_MIPMAP_NEAREST,[fe]:_t.NEAREST_MIPMAP_LINEAR,[C]:_t.LINEAR,[Te]:_t.LINEAR_MIPMAP_NEAREST,[F]:_t.LINEAR_MIPMAP_LINEAR},ti={[Jc]:_t.NEVER,[eh]:_t.ALWAYS,[$c]:_t.LESS,[Wo]:_t.LEQUAL,[Kc]:_t.EQUAL,[th]:_t.GEQUAL,[Qc]:_t.GREATER,[jc]:_t.NOTEQUAL};function ui(Kt,Gt){if(Gt.type===T&&Mt.has("OES_texture_float_linear")===!1&&(Gt.magFilter===C||Gt.magFilter===Te||Gt.magFilter===fe||Gt.magFilter===F||Gt.minFilter===C||Gt.minFilter===Te||Gt.minFilter===fe||Gt.minFilter===F))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(_t.texParameteri(Kt,_t.TEXTURE_WRAP_S,Pn[Gt.wrapS]),_t.texParameteri(Kt,_t.TEXTURE_WRAP_T,Pn[Gt.wrapT]),Kt===_t.TEXTURE_3D||Kt===_t.TEXTURE_2D_ARRAY)_t.texParameteri(Kt,_t.TEXTURE_WRAP_R,Pn[Gt.wrapR]);if(_t.texParameteri(Kt,_t.TEXTURE_MAG_FILTER,Fn[Gt.magFilter]),_t.texParameteri(Kt,_t.TEXTURE_MIN_FILTER,Fn[Gt.minFilter]),Gt.compareFunction)_t.texParameteri(Kt,_t.TEXTURE_COMPARE_MODE,_t.COMPARE_REF_TO_TEXTURE),_t.texParameteri(Kt,_t.TEXTURE_COMPARE_FUNC,ti[Gt.compareFunction]);if(Mt.has("EXT_texture_filter_anisotropic")===!0){if(Gt.magFilter===N)return;if(Gt.minFilter!==fe&&Gt.minFilter!==F)return;if(Gt.type===T&&Mt.has("OES_texture_float_linear")===!1)return;if(Gt.anisotropy>1||Rt.get(Gt).__currentAnisotropy){let ln=Mt.get("EXT_texture_filter_anisotropic");_t.texParameterf(Kt,ln.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(Gt.anisotropy,It.getMaxAnisotropy())),Rt.get(Gt).__currentAnisotropy=Gt.anisotropy}}}function Ai(Kt,Gt){let ln=!1;if(Kt.__webglInit===void 0)Kt.__webglInit=!0,Gt.addEventListener("dispose",Qt);let _n=Gt.source,Mn=zt.get(_n);if(Mn===void 0)Mn={},zt.set(_n,Mn);let mn=dn(Gt);if(mn!==Kt.__cacheKey){if(Mn[mn]===void 0)Mn[mn]={texture:_t.createTexture(),usedTimes:0},Lt.memory.textures++,ln=!0;Mn[mn].usedTimes++;let Bn=Mn[Kt.__cacheKey];if(Bn!==void 0){if(Mn[Kt.__cacheKey].usedTimes--,Bn.usedTimes===0)Yt(Gt)}Kt.__cacheKey=mn,Kt.__webglTexture=Mn[mn].texture}return ln}function di(Kt,Gt,ln){return Math.floor(Math.floor(Kt/ln)/Gt)}function xn(Kt,Gt,ln,_n){let mn=Kt.updateRanges;if(mn.length===0)Tt.texSubImage2D(_t.TEXTURE_2D,0,0,0,Gt.width,Gt.height,ln,_n,Gt.data);else{mn.sort((Tn,Un)=>Tn.start-Un.start);let Bn=0;for(let Tn=1;Tn<mn.length;Tn++){let Un=mn[Bn],Xn=mn[Tn],qn=Un.start+Un.count,Nn=di(Xn.start,Gt.width,4),li=di(Un.start,Gt.width,4);if(Xn.start<=qn+1&&Nn===li&&di(Xn.start+Xn.count-1,Gt.width,4)===Nn)Un.count=Math.max(Un.count,Xn.start+Xn.count-Un.start);else++Bn,mn[Bn]=Xn}mn.length=Bn+1;let An=_t.getParameter(_t.UNPACK_ROW_LENGTH),Vn=_t.getParameter(_t.UNPACK_SKIP_PIXELS),Qn=_t.getParameter(_t.UNPACK_SKIP_ROWS);_t.pixelStorei(_t.UNPACK_ROW_LENGTH,Gt.width);for(let Tn=0,Un=mn.length;Tn<Un;Tn++){let Xn=mn[Tn],qn=Math.floor(Xn.start/4),Nn=Math.ceil(Xn.count/4),li=qn%Gt.width,nn=Math.floor(qn/Gt.width),Ln=Nn,Rn=1;_t.pixelStorei(_t.UNPACK_SKIP_PIXELS,li),_t.pixelStorei(_t.UNPACK_SKIP_ROWS,nn),Tt.texSubImage2D(_t.TEXTURE_2D,0,li,nn,Ln,1,ln,_n,Gt.data)}Kt.clearUpdateRanges(),_t.pixelStorei(_t.UNPACK_ROW_LENGTH,An),_t.pixelStorei(_t.UNPACK_SKIP_PIXELS,Vn),_t.pixelStorei(_t.UNPACK_SKIP_ROWS,Qn)}}function In(Kt,Gt,ln){let _n=_t.TEXTURE_2D;if(Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)_n=_t.TEXTURE_2D_ARRAY;if(Gt.isData3DTexture)_n=_t.TEXTURE_3D;let Mn=Ai(Kt,Gt),mn=Gt.source;Tt.bindTexture(_n,Kt.__webglTexture,_t.TEXTURE0+ln);let Bn=Rt.get(mn);if(mn.version!==Bn.__version||Mn===!0){Tt.activeTexture(_t.TEXTURE0+ln);let An=l.getPrimaries(l.workingColorSpace),Vn=Gt.colorSpace===Z?null:l.getPrimaries(Gt.colorSpace),Qn=Gt.colorSpace===Z||An===Vn?_t.NONE:_t.BROWSER_DEFAULT_WEBGL;_t.pixelStorei(_t.UNPACK_FLIP_Y_WEBGL,Gt.flipY),_t.pixelStorei(_t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Gt.premultiplyAlpha),_t.pixelStorei(_t.UNPACK_ALIGNMENT,Gt.unpackAlignment),_t.pixelStorei(_t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qn);let Tn=qt(Gt.image,!1,It.maxTextureSize);Tn=Li(Gt,Tn);let Un=Pt.convert(Gt.format,Gt.colorSpace),Xn=Pt.convert(Gt.type),qn=Wt(Gt.internalFormat,Un,Xn,Gt.colorSpace,Gt.isVideoTexture);ui(_n,Gt);let Nn,li=Gt.mipmaps,nn=Gt.isVideoTexture!==!0,Ln=Bn.__version===void 0||Mn===!0,Rn=mn.dataReady,zn=sn(Gt,Tn);if(Gt.isDepthTexture){if(qn=$t(Gt.format===Dr,Gt.type),Ln)if(nn)Tt.texStorage2D(_t.TEXTURE_2D,1,qn,Tn.width,Tn.height);else Tt.texImage2D(_t.TEXTURE_2D,0,qn,Tn.width,Tn.height,0,Un,Xn,null)}else if(Gt.isDataTexture)if(li.length>0){if(nn&&Ln)Tt.texStorage2D(_t.TEXTURE_2D,zn,qn,li[0].width,li[0].height);for(let Sn=0,vn=li.length;Sn<vn;Sn++)if(Nn=li[Sn],nn){if(Rn)Tt.texSubImage2D(_t.TEXTURE_2D,Sn,0,0,Nn.width,Nn.height,Un,Xn,Nn.data)}else Tt.texImage2D(_t.TEXTURE_2D,Sn,qn,Nn.width,Nn.height,0,Un,Xn,Nn.data);Gt.generateMipmaps=!1}else if(nn){if(Ln)Tt.texStorage2D(_t.TEXTURE_2D,zn,qn,Tn.width,Tn.height);if(Rn)xn(Gt,Tn,Un,Xn)}else Tt.texImage2D(_t.TEXTURE_2D,0,qn,Tn.width,Tn.height,0,Un,Xn,Tn.data);else if(Gt.isCompressedTexture)if(Gt.isCompressedArrayTexture){if(nn&&Ln)Tt.texStorage3D(_t.TEXTURE_2D_ARRAY,zn,qn,li[0].width,li[0].height,Tn.depth);for(let Sn=0,vn=li.length;Sn<vn;Sn++)if(Nn=li[Sn],Gt.format!==k)if(Un!==null)if(nn){if(Rn)if(Gt.layerUpdates.size>0){let Hn=ul(Nn.width,Nn.height,Gt.format,Gt.type);for(let si of Gt.layerUpdates){let _i=Nn.data.subarray(si*Hn/Nn.data.BYTES_PER_ELEMENT,(si+1)*Hn/Nn.data.BYTES_PER_ELEMENT);Tt.compressedTexSubImage3D(_t.TEXTURE_2D_ARRAY,Sn,0,0,si,Nn.width,Nn.height,1,Un,_i)}Gt.clearLayerUpdates()}else Tt.compressedTexSubImage3D(_t.TEXTURE_2D_ARRAY,Sn,0,0,0,Nn.width,Nn.height,Tn.depth,Un,Nn.data)}else Tt.compressedTexImage3D(_t.TEXTURE_2D_ARRAY,Sn,qn,Nn.width,Nn.height,Tn.depth,0,Nn.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(nn){if(Rn)Tt.texSubImage3D(_t.TEXTURE_2D_ARRAY,Sn,0,0,0,Nn.width,Nn.height,Tn.depth,Un,Xn,Nn.data)}else Tt.texImage3D(_t.TEXTURE_2D_ARRAY,Sn,qn,Nn.width,Nn.height,Tn.depth,0,Un,Xn,Nn.data)}else{if(nn&&Ln)Tt.texStorage2D(_t.TEXTURE_2D,zn,qn,li[0].width,li[0].height);for(let Sn=0,vn=li.length;Sn<vn;Sn++)if(Nn=li[Sn],Gt.format!==k)if(Un!==null)if(nn){if(Rn)Tt.compressedTexSubImage2D(_t.TEXTURE_2D,Sn,0,0,Nn.width,Nn.height,Un,Nn.data)}else Tt.compressedTexImage2D(_t.TEXTURE_2D,Sn,qn,Nn.width,Nn.height,0,Nn.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(nn){if(Rn)Tt.texSubImage2D(_t.TEXTURE_2D,Sn,0,0,Nn.width,Nn.height,Un,Xn,Nn.data)}else Tt.texImage2D(_t.TEXTURE_2D,Sn,qn,Nn.width,Nn.height,0,Un,Xn,Nn.data)}else if(Gt.isDataArrayTexture)if(nn){if(Ln)Tt.texStorage3D(_t.TEXTURE_2D_ARRAY,zn,qn,Tn.width,Tn.height,Tn.depth);if(Rn)if(Gt.layerUpdates.size>0){let Sn=ul(Tn.width,Tn.height,Gt.format,Gt.type);for(let vn of Gt.layerUpdates){let Hn=Tn.data.subarray(vn*Sn/Tn.data.BYTES_PER_ELEMENT,(vn+1)*Sn/Tn.data.BYTES_PER_ELEMENT);Tt.texSubImage3D(_t.TEXTURE_2D_ARRAY,0,0,0,vn,Tn.width,Tn.height,1,Un,Xn,Hn)}Gt.clearLayerUpdates()}else Tt.texSubImage3D(_t.TEXTURE_2D_ARRAY,0,0,0,0,Tn.width,Tn.height,Tn.depth,Un,Xn,Tn.data)}else Tt.texImage3D(_t.TEXTURE_2D_ARRAY,0,qn,Tn.width,Tn.height,Tn.depth,0,Un,Xn,Tn.data);else if(Gt.isData3DTexture)if(nn){if(Ln)Tt.texStorage3D(_t.TEXTURE_3D,zn,qn,Tn.width,Tn.height,Tn.depth);if(Rn)Tt.texSubImage3D(_t.TEXTURE_3D,0,0,0,0,Tn.width,Tn.height,Tn.depth,Un,Xn,Tn.data)}else Tt.texImage3D(_t.TEXTURE_3D,0,qn,Tn.width,Tn.height,Tn.depth,0,Un,Xn,Tn.data);else if(Gt.isFramebufferTexture){if(Ln)if(nn)Tt.texStorage2D(_t.TEXTURE_2D,zn,qn,Tn.width,Tn.height);else{let Sn=Tn.width,vn=Tn.height;for(let Hn=0;Hn<zn;Hn++)Tt.texImage2D(_t.TEXTURE_2D,Hn,qn,Sn,vn,0,Un,Xn,null),Sn>>=1,vn>>=1}}else if(li.length>0){if(nn&&Ln){let Sn=wi(li[0]);Tt.texStorage2D(_t.TEXTURE_2D,zn,qn,Sn.width,Sn.height)}for(let Sn=0,vn=li.length;Sn<vn;Sn++)if(Nn=li[Sn],nn){if(Rn)Tt.texSubImage2D(_t.TEXTURE_2D,Sn,0,0,Un,Xn,Nn)}else Tt.texImage2D(_t.TEXTURE_2D,Sn,qn,Un,Xn,Nn);Gt.generateMipmaps=!1}else if(nn){if(Ln){let Sn=wi(Tn);Tt.texStorage2D(_t.TEXTURE_2D,zn,qn,Sn.width,Sn.height)}if(Rn)Tt.texSubImage2D(_t.TEXTURE_2D,0,0,0,Un,Xn,Tn)}else Tt.texImage2D(_t.TEXTURE_2D,0,qn,Un,Xn,Tn);if(kt(Gt))Bt(_n);if(Bn.__version=mn.version,Gt.onUpdate)Gt.onUpdate(Gt)}Kt.__version=Gt.version}function wn(Kt,Gt,ln){if(Gt.image.length!==6)return;let _n=Ai(Kt,Gt),Mn=Gt.source;Tt.bindTexture(_t.TEXTURE_CUBE_MAP,Kt.__webglTexture,_t.TEXTURE0+ln);let mn=Rt.get(Mn);if(Mn.version!==mn.__version||_n===!0){Tt.activeTexture(_t.TEXTURE0+ln);let Bn=l.getPrimaries(l.workingColorSpace),An=Gt.colorSpace===Z?null:l.getPrimaries(Gt.colorSpace),Vn=Gt.colorSpace===Z||Bn===An?_t.NONE:_t.BROWSER_DEFAULT_WEBGL;_t.pixelStorei(_t.UNPACK_FLIP_Y_WEBGL,Gt.flipY),_t.pixelStorei(_t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Gt.premultiplyAlpha),_t.pixelStorei(_t.UNPACK_ALIGNMENT,Gt.unpackAlignment),_t.pixelStorei(_t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vn);let Qn=Gt.isCompressedTexture||Gt.image[0].isCompressedTexture,Tn=Gt.image[0]&&Gt.image[0].isDataTexture,Un=[];for(let vn=0;vn<6;vn++){if(!Qn&&!Tn)Un[vn]=qt(Gt.image[vn],!0,It.maxCubemapSize);else Un[vn]=Tn?Gt.image[vn].image:Gt.image[vn];Un[vn]=Li(Gt,Un[vn])}let Xn=Un[0],qn=Pt.convert(Gt.format,Gt.colorSpace),Nn=Pt.convert(Gt.type),li=Wt(Gt.internalFormat,qn,Nn,Gt.colorSpace),nn=Gt.isVideoTexture!==!0,Ln=mn.__version===void 0||_n===!0,Rn=Mn.dataReady,zn=sn(Gt,Xn);ui(_t.TEXTURE_CUBE_MAP,Gt);let Sn;if(Qn){if(nn&&Ln)Tt.texStorage2D(_t.TEXTURE_CUBE_MAP,zn,li,Xn.width,Xn.height);for(let vn=0;vn<6;vn++){Sn=Un[vn].mipmaps;for(let Hn=0;Hn<Sn.length;Hn++){let si=Sn[Hn];if(Gt.format!==k)if(qn!==null)if(nn){if(Rn)Tt.compressedTexSubImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X+vn,Hn,0,0,si.width,si.height,qn,si.data)}else Tt.compressedTexImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X+vn,Hn,li,si.width,si.height,0,si.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(nn){if(Rn)Tt.texSubImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X+vn,Hn,0,0,si.width,si.height,qn,Nn,si.data)}else Tt.texImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X+vn,Hn,li,si.width,si.height,0,qn,Nn,si.data)}}}else{if(Sn=Gt.mipmaps,nn&&Ln){if(Sn.length>0)zn++;let vn=wi(Un[0]);Tt.texStorage2D(_t.TEXTURE_CUBE_MAP,zn,li,vn.width,vn.height)}for(let vn=0;vn<6;vn++)if(Tn){if(nn){if(Rn)Tt.texSubImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X+vn,0,0,0,Un[vn].width,Un[vn].height,qn,Nn,Un[vn].data)}else Tt.texImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X+vn,0,li,Un[vn].width,Un[vn].height,0,qn,Nn,Un[vn].data);for(let Hn=0;Hn<Sn.length;Hn++){let _i=Sn[Hn].image[vn].image;if(nn){if(Rn)Tt.texSubImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X+vn,Hn+1,0,0,_i.width,_i.height,qn,Nn,_i.data)}else Tt.texImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X+vn,Hn+1,li,_i.width,_i.height,0,qn,Nn,_i.data)}}else{if(nn){if(Rn)Tt.texSubImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X+vn,0,0,0,qn,Nn,Un[vn])}else Tt.texImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X+vn,0,li,qn,Nn,Un[vn]);for(let Hn=0;Hn<Sn.length;Hn++){let si=Sn[Hn];if(nn){if(Rn)Tt.texSubImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X+vn,Hn+1,0,0,qn,Nn,si.image[vn])}else Tt.texImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X+vn,Hn+1,li,qn,Nn,si.image[vn])}}}if(kt(Gt))Bt(_t.TEXTURE_CUBE_MAP);if(mn.__version=Mn.version,Gt.onUpdate)Gt.onUpdate(Gt)}Kt.__version=Gt.version}function Wn(Kt,Gt,ln,_n,Mn,mn){let Bn=Pt.convert(ln.format,ln.colorSpace),An=Pt.convert(ln.type),Vn=Wt(ln.internalFormat,Bn,An,ln.colorSpace),Qn=Rt.get(Gt),Tn=Rt.get(ln);if(Tn.__renderTarget=Gt,!Qn.__hasExternalTextures){let Un=Math.max(1,Gt.width>>mn),Xn=Math.max(1,Gt.height>>mn);if(Mn===_t.TEXTURE_3D||Mn===_t.TEXTURE_2D_ARRAY)Tt.texImage3D(Mn,mn,Vn,Un,Xn,Gt.depth,0,Bn,An,null);else Tt.texImage2D(Mn,mn,Vn,Un,Xn,0,Bn,An,null)}if(Tt.bindFramebuffer(_t.FRAMEBUFFER,Kt),$n(Gt))Dt.framebufferTexture2DMultisampleEXT(_t.FRAMEBUFFER,_n,Mn,Tn.__webglTexture,0,Yn(Gt));else if(Mn===_t.TEXTURE_2D||Mn>=_t.TEXTURE_CUBE_MAP_POSITIVE_X&&Mn<=_t.TEXTURE_CUBE_MAP_NEGATIVE_Z)_t.framebufferTexture2D(_t.FRAMEBUFFER,_n,Mn,Tn.__webglTexture,mn);Tt.bindFramebuffer(_t.FRAMEBUFFER,null)}function ni(Kt,Gt,ln){if(_t.bindRenderbuffer(_t.RENDERBUFFER,Kt),Gt.depthBuffer){let _n=Gt.depthTexture,Mn=_n&&_n.isDepthTexture?_n.type:null,mn=$t(Gt.stencilBuffer,Mn),Bn=Gt.stencilBuffer?_t.DEPTH_STENCIL_ATTACHMENT:_t.DEPTH_ATTACHMENT,An=Yn(Gt);if($n(Gt))Dt.renderbufferStorageMultisampleEXT(_t.RENDERBUFFER,An,mn,Gt.width,Gt.height);else if(ln)_t.renderbufferStorageMultisample(_t.RENDERBUFFER,An,mn,Gt.width,Gt.height);else _t.renderbufferStorage(_t.RENDERBUFFER,mn,Gt.width,Gt.height);_t.framebufferRenderbuffer(_t.FRAMEBUFFER,Bn,_t.RENDERBUFFER,Kt)}else{let _n=Gt.textures;for(let Mn=0;Mn<_n.length;Mn++){let mn=_n[Mn],Bn=Pt.convert(mn.format,mn.colorSpace),An=Pt.convert(mn.type),Vn=Wt(mn.internalFormat,Bn,An,mn.colorSpace),Qn=Yn(Gt);if(ln&&$n(Gt)===!1)_t.renderbufferStorageMultisample(_t.RENDERBUFFER,Qn,Vn,Gt.width,Gt.height);else if($n(Gt))Dt.renderbufferStorageMultisampleEXT(_t.RENDERBUFFER,Qn,Vn,Gt.width,Gt.height);else _t.renderbufferStorage(_t.RENDERBUFFER,Vn,Gt.width,Gt.height)}}_t.bindRenderbuffer(_t.RENDERBUFFER,null)}function ii(Kt,Gt){if(Gt&&Gt.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(Tt.bindFramebuffer(_t.FRAMEBUFFER,Kt),!(Gt.depthTexture&&Gt.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let _n=Rt.get(Gt.depthTexture);if(_n.__renderTarget=Gt,!_n.__webglTexture||Gt.depthTexture.image.width!==Gt.width||Gt.depthTexture.image.height!==Gt.height)Gt.depthTexture.image.width=Gt.width,Gt.depthTexture.image.height=Gt.height,Gt.depthTexture.needsUpdate=!0;yn(Gt.depthTexture,0);let Mn=_n.__webglTexture,mn=Yn(Gt);if(Gt.depthTexture.format===Aa)if($n(Gt))Dt.framebufferTexture2DMultisampleEXT(_t.FRAMEBUFFER,_t.DEPTH_ATTACHMENT,_t.TEXTURE_2D,Mn,0,mn);else _t.framebufferTexture2D(_t.FRAMEBUFFER,_t.DEPTH_ATTACHMENT,_t.TEXTURE_2D,Mn,0);else if(Gt.depthTexture.format===Dr)if($n(Gt))Dt.framebufferTexture2DMultisampleEXT(_t.FRAMEBUFFER,_t.DEPTH_STENCIL_ATTACHMENT,_t.TEXTURE_2D,Mn,0,mn);else _t.framebufferTexture2D(_t.FRAMEBUFFER,_t.DEPTH_STENCIL_ATTACHMENT,_t.TEXTURE_2D,Mn,0);else throw Error("Unknown depthTexture format")}function Pi(Kt){let Gt=Rt.get(Kt),ln=Kt.isWebGLCubeRenderTarget===!0;if(Gt.__boundDepthTexture!==Kt.depthTexture){let _n=Kt.depthTexture;if(Gt.__depthDisposeCallback)Gt.__depthDisposeCallback();if(_n){let Mn=()=>{delete Gt.__boundDepthTexture,delete Gt.__depthDisposeCallback,_n.removeEventListener("dispose",Mn)};_n.addEventListener("dispose",Mn),Gt.__depthDisposeCallback=Mn}Gt.__boundDepthTexture=_n}if(Kt.depthTexture&&!Gt.__autoAllocateDepthBuffer){if(ln)throw Error("target.depthTexture not supported in Cube render targets");let _n=Kt.texture.mipmaps;if(_n&&_n.length>0)ii(Gt.__webglFramebuffer[0],Kt);else ii(Gt.__webglFramebuffer,Kt)}else if(ln){Gt.__webglDepthbuffer=[];for(let _n=0;_n<6;_n++)if(Tt.bindFramebuffer(_t.FRAMEBUFFER,Gt.__webglFramebuffer[_n]),Gt.__webglDepthbuffer[_n]===void 0)Gt.__webglDepthbuffer[_n]=_t.createRenderbuffer(),ni(Gt.__webglDepthbuffer[_n],Kt,!1);else{let Mn=Kt.stencilBuffer?_t.DEPTH_STENCIL_ATTACHMENT:_t.DEPTH_ATTACHMENT,mn=Gt.__webglDepthbuffer[_n];_t.bindRenderbuffer(_t.RENDERBUFFER,mn),_t.framebufferRenderbuffer(_t.FRAMEBUFFER,Mn,_t.RENDERBUFFER,mn)}}else{let _n=Kt.texture.mipmaps;if(_n&&_n.length>0)Tt.bindFramebuffer(_t.FRAMEBUFFER,Gt.__webglFramebuffer[0]);else Tt.bindFramebuffer(_t.FRAMEBUFFER,Gt.__webglFramebuffer);if(Gt.__webglDepthbuffer===void 0)Gt.__webglDepthbuffer=_t.createRenderbuffer(),ni(Gt.__webglDepthbuffer,Kt,!1);else{let Mn=Kt.stencilBuffer?_t.DEPTH_STENCIL_ATTACHMENT:_t.DEPTH_ATTACHMENT,mn=Gt.__webglDepthbuffer;_t.bindRenderbuffer(_t.RENDERBUFFER,mn),_t.framebufferRenderbuffer(_t.FRAMEBUFFER,Mn,_t.RENDERBUFFER,mn)}}Tt.bindFramebuffer(_t.FRAMEBUFFER,null)}function en(Kt,Gt,ln){let _n=Rt.get(Kt);if(Gt!==void 0)Wn(_n.__webglFramebuffer,Kt,Kt.texture,_t.COLOR_ATTACHMENT0,_t.TEXTURE_2D,0);if(ln!==void 0)Pi(Kt)}function Mi(Kt){let Gt=Kt.texture,ln=Rt.get(Kt),_n=Rt.get(Gt);Kt.addEventListener("dispose",tn);let Mn=Kt.textures,mn=Kt.isWebGLCubeRenderTarget===!0,Bn=Mn.length>1;if(!Bn){if(_n.__webglTexture===void 0)_n.__webglTexture=_t.createTexture();_n.__version=Gt.version,Lt.memory.textures++}if(mn){ln.__webglFramebuffer=[];for(let An=0;An<6;An++)if(Gt.mipmaps&&Gt.mipmaps.length>0){ln.__webglFramebuffer[An]=[];for(let Vn=0;Vn<Gt.mipmaps.length;Vn++)ln.__webglFramebuffer[An][Vn]=_t.createFramebuffer()}else ln.__webglFramebuffer[An]=_t.createFramebuffer()}else{if(Gt.mipmaps&&Gt.mipmaps.length>0){ln.__webglFramebuffer=[];for(let An=0;An<Gt.mipmaps.length;An++)ln.__webglFramebuffer[An]=_t.createFramebuffer()}else ln.__webglFramebuffer=_t.createFramebuffer();if(Bn)for(let An=0,Vn=Mn.length;An<Vn;An++){let Qn=Rt.get(Mn[An]);if(Qn.__webglTexture===void 0)Qn.__webglTexture=_t.createTexture(),Lt.memory.textures++}if(Kt.samples>0&&$n(Kt)===!1){ln.__webglMultisampledFramebuffer=_t.createFramebuffer(),ln.__webglColorRenderbuffer=[],Tt.bindFramebuffer(_t.FRAMEBUFFER,ln.__webglMultisampledFramebuffer);for(let An=0;An<Mn.length;An++){let Vn=Mn[An];ln.__webglColorRenderbuffer[An]=_t.createRenderbuffer(),_t.bindRenderbuffer(_t.RENDERBUFFER,ln.__webglColorRenderbuffer[An]);let Qn=Pt.convert(Vn.format,Vn.colorSpace),Tn=Pt.convert(Vn.type),Un=Wt(Vn.internalFormat,Qn,Tn,Vn.colorSpace,Kt.isXRRenderTarget===!0),Xn=Yn(Kt);_t.renderbufferStorageMultisample(_t.RENDERBUFFER,Xn,Un,Kt.width,Kt.height),_t.framebufferRenderbuffer(_t.FRAMEBUFFER,_t.COLOR_ATTACHMENT0+An,_t.RENDERBUFFER,ln.__webglColorRenderbuffer[An])}if(_t.bindRenderbuffer(_t.RENDERBUFFER,null),Kt.depthBuffer)ln.__webglDepthRenderbuffer=_t.createRenderbuffer(),ni(ln.__webglDepthRenderbuffer,Kt,!0);Tt.bindFramebuffer(_t.FRAMEBUFFER,null)}}if(mn){Tt.bindTexture(_t.TEXTURE_CUBE_MAP,_n.__webglTexture),ui(_t.TEXTURE_CUBE_MAP,Gt);for(let An=0;An<6;An++)if(Gt.mipmaps&&Gt.mipmaps.length>0)for(let Vn=0;Vn<Gt.mipmaps.length;Vn++)Wn(ln.__webglFramebuffer[An][Vn],Kt,Gt,_t.COLOR_ATTACHMENT0,_t.TEXTURE_CUBE_MAP_POSITIVE_X+An,Vn);else Wn(ln.__webglFramebuffer[An],Kt,Gt,_t.COLOR_ATTACHMENT0,_t.TEXTURE_CUBE_MAP_POSITIVE_X+An,0);if(kt(Gt))Bt(_t.TEXTURE_CUBE_MAP);Tt.unbindTexture()}else if(Bn){for(let An=0,Vn=Mn.length;An<Vn;An++){let Qn=Mn[An],Tn=Rt.get(Qn),Un=_t.TEXTURE_2D;if(Kt.isWebGL3DRenderTarget||Kt.isWebGLArrayRenderTarget)Un=Kt.isWebGL3DRenderTarget?_t.TEXTURE_3D:_t.TEXTURE_2D_ARRAY;if(Tt.bindTexture(Un,Tn.__webglTexture),ui(Un,Qn),Wn(ln.__webglFramebuffer,Kt,Qn,_t.COLOR_ATTACHMENT0+An,Un,0),kt(Qn))Bt(Un)}Tt.unbindTexture()}else{let An=_t.TEXTURE_2D;if(Kt.isWebGL3DRenderTarget||Kt.isWebGLArrayRenderTarget)An=Kt.isWebGL3DRenderTarget?_t.TEXTURE_3D:_t.TEXTURE_2D_ARRAY;if(Tt.bindTexture(An,_n.__webglTexture),ui(An,Gt),Gt.mipmaps&&Gt.mipmaps.length>0)for(let Vn=0;Vn<Gt.mipmaps.length;Vn++)Wn(ln.__webglFramebuffer[Vn],Kt,Gt,_t.COLOR_ATTACHMENT0,An,Vn);else Wn(ln.__webglFramebuffer,Kt,Gt,_t.COLOR_ATTACHMENT0,An,0);if(kt(Gt))Bt(An);Tt.unbindTexture()}if(Kt.depthBuffer)Pi(Kt)}function ri(Kt){let Gt=Kt.textures;for(let ln=0,_n=Gt.length;ln<_n;ln++){let Mn=Gt[ln];if(kt(Mn)){let mn=Jt(Kt),Bn=Rt.get(Mn).__webglTexture;Tt.bindTexture(mn,Bn),Bt(mn),Tt.unbindTexture()}}}let ei=[],Gn=[];function Si(Kt){if(Kt.samples>0){if($n(Kt)===!1){let{textures:Gt,width:ln,height:_n}=Kt,Mn=_t.COLOR_BUFFER_BIT,mn=Kt.stencilBuffer?_t.DEPTH_STENCIL_ATTACHMENT:_t.DEPTH_ATTACHMENT,Bn=Rt.get(Kt),An=Gt.length>1;if(An)for(let Qn=0;Qn<Gt.length;Qn++)Tt.bindFramebuffer(_t.FRAMEBUFFER,Bn.__webglMultisampledFramebuffer),_t.framebufferRenderbuffer(_t.FRAMEBUFFER,_t.COLOR_ATTACHMENT0+Qn,_t.RENDERBUFFER,null),Tt.bindFramebuffer(_t.FRAMEBUFFER,Bn.__webglFramebuffer),_t.framebufferTexture2D(_t.DRAW_FRAMEBUFFER,_t.COLOR_ATTACHMENT0+Qn,_t.TEXTURE_2D,null,0);Tt.bindFramebuffer(_t.READ_FRAMEBUFFER,Bn.__webglMultisampledFramebuffer);let Vn=Kt.texture.mipmaps;if(Vn&&Vn.length>0)Tt.bindFramebuffer(_t.DRAW_FRAMEBUFFER,Bn.__webglFramebuffer[0]);else Tt.bindFramebuffer(_t.DRAW_FRAMEBUFFER,Bn.__webglFramebuffer);for(let Qn=0;Qn<Gt.length;Qn++){if(Kt.resolveDepthBuffer){if(Kt.depthBuffer)Mn|=_t.DEPTH_BUFFER_BIT;if(Kt.stencilBuffer&&Kt.resolveStencilBuffer)Mn|=_t.STENCIL_BUFFER_BIT}if(An){_t.framebufferRenderbuffer(_t.READ_FRAMEBUFFER,_t.COLOR_ATTACHMENT0,_t.RENDERBUFFER,Bn.__webglColorRenderbuffer[Qn]);let Tn=Rt.get(Gt[Qn]).__webglTexture;_t.framebufferTexture2D(_t.DRAW_FRAMEBUFFER,_t.COLOR_ATTACHMENT0,_t.TEXTURE_2D,Tn,0)}if(_t.blitFramebuffer(0,0,ln,_n,0,0,ln,_n,Mn,_t.NEAREST),Ut===!0){if(ei.length=0,Gn.length=0,ei.push(_t.COLOR_ATTACHMENT0+Qn),Kt.depthBuffer&&Kt.resolveDepthBuffer===!1)ei.push(mn),Gn.push(mn),_t.invalidateFramebuffer(_t.DRAW_FRAMEBUFFER,Gn);_t.invalidateFramebuffer(_t.READ_FRAMEBUFFER,ei)}}if(Tt.bindFramebuffer(_t.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(_t.DRAW_FRAMEBUFFER,null),An)for(let Qn=0;Qn<Gt.length;Qn++){Tt.bindFramebuffer(_t.FRAMEBUFFER,Bn.__webglMultisampledFramebuffer),_t.framebufferRenderbuffer(_t.FRAMEBUFFER,_t.COLOR_ATTACHMENT0+Qn,_t.RENDERBUFFER,Bn.__webglColorRenderbuffer[Qn]);let Tn=Rt.get(Gt[Qn]).__webglTexture;Tt.bindFramebuffer(_t.FRAMEBUFFER,Bn.__webglFramebuffer),_t.framebufferTexture2D(_t.DRAW_FRAMEBUFFER,_t.COLOR_ATTACHMENT0+Qn,_t.TEXTURE_2D,Tn,0)}Tt.bindFramebuffer(_t.DRAW_FRAMEBUFFER,Bn.__webglMultisampledFramebuffer)}else if(Kt.depthBuffer&&Kt.resolveDepthBuffer===!1&&Ut){let Gt=Kt.stencilBuffer?_t.DEPTH_STENCIL_ATTACHMENT:_t.DEPTH_ATTACHMENT;_t.invalidateFramebuffer(_t.DRAW_FRAMEBUFFER,[Gt])}}}function Yn(Kt){return Math.min(It.maxSamples,Kt.samples)}function $n(Kt){let Gt=Rt.get(Kt);return Kt.samples>0&&Mt.has("WEBGL_multisampled_render_to_texture")===!0&&Gt.__useRenderToTexture!==!1}function Ui(Kt){let Gt=Lt.render.frame;if(Ft.get(Kt)!==Gt)Ft.set(Kt,Gt),Kt.update()}function Li(Kt,Gt){let{colorSpace:ln,format:_n,type:Mn}=Kt;if(Kt.isCompressedTexture===!0||Kt.isVideoTexture===!0)return Gt;if(ln!==_&&ln!==Z)if(l.getTransfer(ln)===vi){if(_n!==k||Mn!==c)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",ln);return Gt}function wi(Kt){if(typeof HTMLImageElement<"u"&&Kt instanceof HTMLImageElement)Nt.width=Kt.naturalWidth||Kt.width,Nt.height=Kt.naturalHeight||Kt.height;else if(typeof VideoFrame<"u"&&Kt instanceof VideoFrame)Nt.width=Kt.displayWidth,Nt.height=Kt.displayHeight;else Nt.width=Kt.width,Nt.height=Kt.height;return Nt}this.allocateTextureUnit=fn,this.resetTextureUnits=un,this.setTexture2D=yn,this.setTexture2DArray=gn,this.setTexture3D=bn,this.setTextureCube=pn,this.rebindTextures=en,this.setupRenderTarget=Mi,this.updateRenderTargetMipmap=ri,this.updateMultisampleRenderTarget=Si,this.setupDepthRenderbuffer=Pi,this.setupFrameBufferTexture=Wn,this.useMultisampledRTT=$n}function Tg(_t,Mt){function Tt(Rt,It=Z){let Pt,Lt=l.getTransfer(It);if(Rt===c)return _t.UNSIGNED_BYTE;if(Rt===Eo)return _t.UNSIGNED_SHORT_4_4_4_4;if(Rt===To)return _t.UNSIGNED_SHORT_5_5_5_1;if(Rt===ze)return _t.UNSIGNED_INT_5_9_9_9_REV;if(Rt===Qe)return _t.UNSIGNED_INT_10F_11F_11F_REV;if(Rt===Vc)return _t.BYTE;if(Rt===Wc)return _t.SHORT;if(Rt===Lr)return _t.UNSIGNED_SHORT;if(Rt===bo)return _t.INT;if(Rt===hr)return _t.UNSIGNED_INT;if(Rt===T)return _t.FLOAT;if(Rt===x)return _t.HALF_FLOAT;if(Rt===Xc)return _t.ALPHA;if(Rt===Ie)return _t.RGB;if(Rt===k)return _t.RGBA;if(Rt===Aa)return _t.DEPTH_COMPONENT;if(Rt===Dr)return _t.DEPTH_STENCIL;if(Rt===se)return _t.RED;if(Rt===Ao)return _t.RED_INTEGER;if(Rt===re)return _t.RG;if(Rt===wo)return _t.RG_INTEGER;if(Rt===Ro)return _t.RGBA_INTEGER;if(Rt===me||Rt===le||Rt===ge||Rt===Re)if(Lt===vi)if(Pt=Mt.get("WEBGL_compressed_texture_s3tc_srgb"),Pt!==null){if(Rt===me)return Pt.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Rt===le)return Pt.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Rt===ge)return Pt.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Rt===Re)return Pt.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(Pt=Mt.get("WEBGL_compressed_texture_s3tc"),Pt!==null){if(Rt===me)return Pt.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Rt===le)return Pt.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Rt===ge)return Pt.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Rt===Re)return Pt.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Rt===Ve||Rt===Co||Rt===Ae||Rt===ke)if(Pt=Mt.get("WEBGL_compressed_texture_pvrtc"),Pt!==null){if(Rt===Ve)return Pt.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Rt===Co)return Pt.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Rt===Ae)return Pt.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Rt===ke)return Pt.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Rt===We||Rt===Be||Rt===Pe)if(Pt=Mt.get("WEBGL_compressed_texture_etc"),Pt!==null){if(Rt===We||Rt===Be)return Lt===vi?Pt.COMPRESSED_SRGB8_ETC2:Pt.COMPRESSED_RGB8_ETC2;if(Rt===Pe)return Lt===vi?Pt.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:Pt.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(Rt===ce||Rt===Io||Rt===Po||Rt===Lo||Rt===ye||Rt===Do||Rt===Uo||Rt===No||Rt===Fo||Rt===Oo||Rt===Bo||Rt===zo||Rt===ko||Rt===Ho)if(Pt=Mt.get("WEBGL_compressed_texture_astc"),Pt!==null){if(Rt===ce)return Lt===vi?Pt.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:Pt.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Rt===Io)return Lt===vi?Pt.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:Pt.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Rt===Po)return Lt===vi?Pt.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:Pt.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Rt===Lo)return Lt===vi?Pt.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:Pt.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Rt===ye)return Lt===vi?Pt.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:Pt.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Rt===Do)return Lt===vi?Pt.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:Pt.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Rt===Uo)return Lt===vi?Pt.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:Pt.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Rt===No)return Lt===vi?Pt.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:Pt.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Rt===Fo)return Lt===vi?Pt.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:Pt.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Rt===Oo)return Lt===vi?Pt.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:Pt.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Rt===Bo)return Lt===vi?Pt.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:Pt.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Rt===zo)return Lt===vi?Pt.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:Pt.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Rt===ko)return Lt===vi?Pt.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:Pt.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Rt===Ho)return Lt===vi?Pt.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:Pt.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Rt===be||Rt===Go||Rt===qe)if(Pt=Mt.get("EXT_texture_compression_bptc"),Pt!==null){if(Rt===be)return Lt===vi?Pt.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:Pt.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Rt===Go)return Pt.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Rt===qe)return Pt.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Rt===Ye||Rt===Xe||Rt===Ke||Rt===je)if(Pt=Mt.get("EXT_texture_compression_rgtc"),Pt!==null){if(Rt===Ye)return Pt.COMPRESSED_RED_RGTC1_EXT;if(Rt===Xe)return Pt.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Rt===Ke)return Pt.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Rt===je)return Pt.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Rt===ur)return _t.UNSIGNED_INT_24_8;return _t[Rt]!==void 0?_t[Rt]:null}return{convert:Tt}}var Ag=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wg=`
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

}`;class qh{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(_t,Mt){if(this.texture===null){let Tt=new Da(_t.texture);if(_t.depthNear!==Mt.depthNear||_t.depthFar!==Mt.depthFar)this.depthNear=_t.depthNear,this.depthFar=_t.depthFar;this.texture=Tt}}getMesh(_t){if(this.texture!==null){if(this.mesh===null){let Mt=_t.cameras[0].viewport,Tt=new Q({vertexShader:Ag,fragmentShader:wg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Mt.z},depthHeight:{value:Mt.w}}});this.mesh=new t(new w(20,20),Tt)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Yh extends Ss{constructor(_t,Mt){super();let Tt=this,Rt=null,It=1,Pt=null,Lt="local-floor",Dt=1,Ut=null,Nt=null,Ft=null,Ot=null,zt=null,Ht=null,Vt=typeof XRWebGLBinding<"u",qt=new qh,kt={},Bt=Mt.getContextAttributes(),Jt=null,Wt=null,$t=[],sn=[],Qt=new o,tn=null,an=new v;an.viewport=new d;let Yt=new v;Yt.viewport=new d;let Zt=[an,Yt],jt=new ll,un=null,fn=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(xn){let In=$t[xn];if(In===void 0)In=new Fr,$t[xn]=In;return In.getTargetRaySpace()},this.getControllerGrip=function(xn){let In=$t[xn];if(In===void 0)In=new Fr,$t[xn]=In;return In.getGripSpace()},this.getHand=function(xn){let In=$t[xn];if(In===void 0)In=new Fr,$t[xn]=In;return In.getHandSpace()};function dn(xn){let In=sn.indexOf(xn.inputSource);if(In===-1)return;let wn=$t[In];if(wn!==void 0)wn.update(xn.inputSource,xn.frame,Ut||Pt),wn.dispatchEvent({type:xn.type,data:xn.inputSource})}function yn(){Rt.removeEventListener("select",dn),Rt.removeEventListener("selectstart",dn),Rt.removeEventListener("selectend",dn),Rt.removeEventListener("squeeze",dn),Rt.removeEventListener("squeezestart",dn),Rt.removeEventListener("squeezeend",dn),Rt.removeEventListener("end",yn),Rt.removeEventListener("inputsourceschange",gn);for(let xn=0;xn<$t.length;xn++){let In=sn[xn];if(In===null)continue;sn[xn]=null,$t[xn].disconnect(In)}un=null,fn=null,qt.reset();for(let xn in kt)delete kt[xn];_t.setRenderTarget(Jt),zt=null,Ot=null,Ft=null,Rt=null,Wt=null,di.stop(),Tt.isPresenting=!1,_t.setPixelRatio(tn),_t.setSize(Qt.width,Qt.height,!1),Tt.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(xn){if(It=xn,Tt.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(xn){if(Lt=xn,Tt.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return Ut||Pt},this.setReferenceSpace=function(xn){Ut=xn},this.getBaseLayer=function(){return Ot!==null?Ot:zt},this.getBinding=function(){if(Ft===null&&Vt)Ft=new XRWebGLBinding(Rt,Mt);return Ft},this.getFrame=function(){return Ht},this.getSession=function(){return Rt},this.setSession=async function(xn){if(Rt=xn,Rt!==null){if(Jt=_t.getRenderTarget(),Rt.addEventListener("select",dn),Rt.addEventListener("selectstart",dn),Rt.addEventListener("selectend",dn),Rt.addEventListener("squeeze",dn),Rt.addEventListener("squeezestart",dn),Rt.addEventListener("squeezeend",dn),Rt.addEventListener("end",yn),Rt.addEventListener("inputsourceschange",gn),Bt.xrCompatible!==!0)await Mt.makeXRCompatible();if(tn=_t.getPixelRatio(),_t.getSize(Qt),!(Vt&&("createProjectionLayer"in XRWebGLBinding.prototype))){let wn={antialias:Bt.antialias,alpha:!0,depth:Bt.depth,stencil:Bt.stencil,framebufferScaleFactor:It};zt=new XRWebGLLayer(Rt,Mt,wn),Rt.updateRenderState({baseLayer:zt}),_t.setPixelRatio(1),_t.setSize(zt.framebufferWidth,zt.framebufferHeight,!1),Wt=new K(zt.framebufferWidth,zt.framebufferHeight,{format:k,type:c,colorSpace:_t.outputColorSpace,stencilBuffer:Bt.stencil,resolveDepthBuffer:zt.ignoreDepthValues===!1,resolveStencilBuffer:zt.ignoreDepthValues===!1})}else{let wn=null,Wn=null,ni=null;if(Bt.depth)ni=Bt.stencil?Mt.DEPTH24_STENCIL8:Mt.DEPTH_COMPONENT24,wn=Bt.stencil?Dr:Aa,Wn=Bt.stencil?ur:hr;let ii={colorFormat:Mt.RGBA8,depthFormat:ni,scaleFactor:It};Ft=this.getBinding(),Ot=Ft.createProjectionLayer(ii),Rt.updateRenderState({layers:[Ot]}),_t.setPixelRatio(1),_t.setSize(Ot.textureWidth,Ot.textureHeight,!1),Wt=new K(Ot.textureWidth,Ot.textureHeight,{format:k,type:c,depthTexture:new La(Ot.textureWidth,Ot.textureHeight,Wn,void 0,void 0,void 0,void 0,void 0,void 0,wn),stencilBuffer:Bt.stencil,colorSpace:_t.outputColorSpace,samples:Bt.antialias?4:0,resolveDepthBuffer:Ot.ignoreDepthValues===!1,resolveStencilBuffer:Ot.ignoreDepthValues===!1})}Wt.isXRRenderTarget=!0,this.setFoveation(Dt),Ut=null,Pt=await Rt.requestReferenceSpace(Lt),di.setContext(Rt),di.start(),Tt.isPresenting=!0,Tt.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Rt!==null)return Rt.environmentBlendMode},this.getDepthTexture=function(){return qt.getDepthTexture()};function gn(xn){for(let In=0;In<xn.removed.length;In++){let wn=xn.removed[In],Wn=sn.indexOf(wn);if(Wn>=0)sn[Wn]=null,$t[Wn].disconnect(wn)}for(let In=0;In<xn.added.length;In++){let wn=xn.added[In],Wn=sn.indexOf(wn);if(Wn===-1){for(let ii=0;ii<$t.length;ii++)if(ii>=sn.length){sn.push(wn),Wn=ii;break}else if(sn[ii]===null){sn[ii]=wn,Wn=ii;break}if(Wn===-1)break}let ni=$t[Wn];if(ni)ni.connect(wn)}}let bn=new e,pn=new e;function Pn(xn,In,wn){bn.setFromMatrixPosition(In.matrixWorld),pn.setFromMatrixPosition(wn.matrixWorld);let Wn=bn.distanceTo(pn),ni=In.projectionMatrix.elements,ii=wn.projectionMatrix.elements,Pi=ni[14]/(ni[10]-1),en=ni[14]/(ni[10]+1),Mi=(ni[9]+1)/ni[5],ri=(ni[9]-1)/ni[5],ei=(ni[8]-1)/ni[0],Gn=(ii[8]+1)/ii[0],Si=Pi*ei,Yn=Pi*Gn,$n=Wn/(-ei+Gn),Ui=$n*-ei;if(In.matrixWorld.decompose(xn.position,xn.quaternion,xn.scale),xn.translateX(Ui),xn.translateZ($n),xn.matrixWorld.compose(xn.position,xn.quaternion,xn.scale),xn.matrixWorldInverse.copy(xn.matrixWorld).invert(),ni[10]===-1)xn.projectionMatrix.copy(In.projectionMatrix),xn.projectionMatrixInverse.copy(In.projectionMatrixInverse);else{let Li=Pi+$n,wi=en+$n,Kt=Si-Ui,Gt=Yn+(Wn-Ui),ln=Mi*en/wi*Li,_n=ri*en/wi*Li;xn.projectionMatrix.makePerspective(Kt,Gt,ln,_n,Li,wi),xn.projectionMatrixInverse.copy(xn.projectionMatrix).invert()}}function Fn(xn,In){if(In===null)xn.matrixWorld.copy(xn.matrix);else xn.matrixWorld.multiplyMatrices(In.matrixWorld,xn.matrix);xn.matrixWorldInverse.copy(xn.matrixWorld).invert()}this.updateCamera=function(xn){if(Rt===null)return;let{near:In,far:wn}=xn;if(qt.texture!==null){if(qt.depthNear>0)In=qt.depthNear;if(qt.depthFar>0)wn=qt.depthFar}if(jt.near=Yt.near=an.near=In,jt.far=Yt.far=an.far=wn,un!==jt.near||fn!==jt.far)Rt.updateRenderState({depthNear:jt.near,depthFar:jt.far}),un=jt.near,fn=jt.far;jt.layers.mask=xn.layers.mask|6,an.layers.mask=jt.layers.mask&3,Yt.layers.mask=jt.layers.mask&5;let Wn=xn.parent,ni=jt.cameras;Fn(jt,Wn);for(let ii=0;ii<ni.length;ii++)Fn(ni[ii],Wn);if(ni.length===2)Pn(jt,an,Yt);else jt.projectionMatrix.copy(an.projectionMatrix);ti(xn,jt,Wn)};function ti(xn,In,wn){if(wn===null)xn.matrix.copy(In.matrixWorld);else xn.matrix.copy(wn.matrixWorld),xn.matrix.invert(),xn.matrix.multiply(In.matrixWorld);if(xn.matrix.decompose(xn.position,xn.quaternion,xn.scale),xn.updateMatrixWorld(!0),xn.projectionMatrix.copy(In.projectionMatrix),xn.projectionMatrixInverse.copy(In.projectionMatrixInverse),xn.isPerspectiveCamera)xn.fov=Ps*2*Math.atan(1/xn.projectionMatrix.elements[5]),xn.zoom=1}this.getCamera=function(){return jt},this.getFoveation=function(){if(Ot===null&&zt===null)return;return Dt},this.setFoveation=function(xn){if(Dt=xn,Ot!==null)Ot.fixedFoveation=xn;if(zt!==null&&zt.fixedFoveation!==void 0)zt.fixedFoveation=xn},this.hasDepthSensing=function(){return qt.texture!==null},this.getDepthSensingMesh=function(){return qt.getMesh(jt)},this.getCameraTexture=function(xn){return kt[xn]};let ui=null;function Ai(xn,In){if(Nt=In.getViewerPose(Ut||Pt),Ht=In,Nt!==null){let wn=Nt.views;if(zt!==null)_t.setRenderTargetFramebuffer(Wt,zt.framebuffer),_t.setRenderTarget(Wt);let Wn=!1;if(wn.length!==jt.cameras.length)jt.cameras.length=0,Wn=!0;for(let en=0;en<wn.length;en++){let Mi=wn[en],ri=null;if(zt!==null)ri=zt.getViewport(Mi);else{let Gn=Ft.getViewSubImage(Ot,Mi);if(ri=Gn.viewport,en===0)_t.setRenderTargetTextures(Wt,Gn.colorTexture,Gn.depthStencilTexture),_t.setRenderTarget(Wt)}let ei=Zt[en];if(ei===void 0)ei=new v,ei.layers.enable(en),ei.viewport=new d,Zt[en]=ei;if(ei.matrix.fromArray(Mi.transform.matrix),ei.matrix.decompose(ei.position,ei.quaternion,ei.scale),ei.projectionMatrix.fromArray(Mi.projectionMatrix),ei.projectionMatrixInverse.copy(ei.projectionMatrix).invert(),ei.viewport.set(ri.x,ri.y,ri.width,ri.height),en===0)jt.matrix.copy(ei.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale);if(Wn===!0)jt.cameras.push(ei)}let ni=Rt.enabledFeatures;if(ni&&ni.includes("depth-sensing")&&Rt.depthUsage=="gpu-optimized"&&Vt){Ft=Tt.getBinding();let en=Ft.getDepthInformation(wn[0]);if(en&&en.isValid&&en.texture)qt.init(en,Rt.renderState)}if(ni&&ni.includes("camera-access")&&Vt){_t.state.unbindTexture(),Ft=Tt.getBinding();for(let en=0;en<wn.length;en++){let Mi=wn[en].camera;if(Mi){let ri=kt[Mi];if(!ri)ri=new Da,kt[Mi]=ri;let ei=Ft.getCameraImage(Mi);ri.sourceTexture=ei}}}}for(let wn=0;wn<$t.length;wn++){let Wn=sn[wn],ni=$t[wn];if(Wn!==null&&ni!==void 0)ni.update(Wn,In,Ut||Pt)}if(ui)ui(xn,In);if(In.detectedPlanes)Tt.dispatchEvent({type:"planesdetected",data:In});Ht=null}let di=new Fh;di.setAnimationLoop(Ai),this.setAnimationLoop=function(xn){ui=xn},this.dispose=function(){}}}var Os=new es,Rg=new r;function Cg(_t,Mt){function Tt(kt,Bt){if(kt.matrixAutoUpdate===!0)kt.updateMatrix();Bt.value.copy(kt.matrix)}function Rt(kt,Bt){if(Bt.color.getRGB(kt.fogColor.value,Ko(_t)),Bt.isFog)kt.fogNear.value=Bt.near,kt.fogFar.value=Bt.far;else if(Bt.isFogExp2)kt.fogDensity.value=Bt.density}function It(kt,Bt,Jt,Wt,$t){if(Bt.isMeshBasicMaterial)Pt(kt,Bt);else if(Bt.isMeshLambertMaterial)Pt(kt,Bt);else if(Bt.isMeshToonMaterial)Pt(kt,Bt),Ot(kt,Bt);else if(Bt.isMeshPhongMaterial)Pt(kt,Bt),Ft(kt,Bt);else if(Bt.isMeshStandardMaterial){if(Pt(kt,Bt),zt(kt,Bt),Bt.isMeshPhysicalMaterial)Ht(kt,Bt,$t)}else if(Bt.isMeshMatcapMaterial)Pt(kt,Bt),Vt(kt,Bt);else if(Bt.isMeshDepthMaterial)Pt(kt,Bt);else if(Bt.isMeshDistanceMaterial)Pt(kt,Bt),qt(kt,Bt);else if(Bt.isMeshNormalMaterial)Pt(kt,Bt);else if(Bt.isLineBasicMaterial){if(Lt(kt,Bt),Bt.isLineDashedMaterial)Dt(kt,Bt)}else if(Bt.isPointsMaterial)Ut(kt,Bt,Jt,Wt);else if(Bt.isSpriteMaterial)Nt(kt,Bt);else if(Bt.isShadowMaterial)kt.color.value.copy(Bt.color),kt.opacity.value=Bt.opacity;else if(Bt.isShaderMaterial)Bt.uniformsNeedUpdate=!1}function Pt(kt,Bt){if(kt.opacity.value=Bt.opacity,Bt.color)kt.diffuse.value.copy(Bt.color);if(Bt.emissive)kt.emissive.value.copy(Bt.emissive).multiplyScalar(Bt.emissiveIntensity);if(Bt.map)kt.map.value=Bt.map,Tt(Bt.map,kt.mapTransform);if(Bt.alphaMap)kt.alphaMap.value=Bt.alphaMap,Tt(Bt.alphaMap,kt.alphaMapTransform);if(Bt.bumpMap){if(kt.bumpMap.value=Bt.bumpMap,Tt(Bt.bumpMap,kt.bumpMapTransform),kt.bumpScale.value=Bt.bumpScale,Bt.side===P)kt.bumpScale.value*=-1}if(Bt.normalMap){if(kt.normalMap.value=Bt.normalMap,Tt(Bt.normalMap,kt.normalMapTransform),kt.normalScale.value.copy(Bt.normalScale),Bt.side===P)kt.normalScale.value.negate()}if(Bt.displacementMap)kt.displacementMap.value=Bt.displacementMap,Tt(Bt.displacementMap,kt.displacementMapTransform),kt.displacementScale.value=Bt.displacementScale,kt.displacementBias.value=Bt.displacementBias;if(Bt.emissiveMap)kt.emissiveMap.value=Bt.emissiveMap,Tt(Bt.emissiveMap,kt.emissiveMapTransform);if(Bt.specularMap)kt.specularMap.value=Bt.specularMap,Tt(Bt.specularMap,kt.specularMapTransform);if(Bt.alphaTest>0)kt.alphaTest.value=Bt.alphaTest;let Jt=Mt.get(Bt),{envMap:Wt,envMapRotation:$t}=Jt;if(Wt){if(kt.envMap.value=Wt,Os.copy($t),Os.x*=-1,Os.y*=-1,Os.z*=-1,Wt.isCubeTexture&&Wt.isRenderTargetTexture===!1)Os.y*=-1,Os.z*=-1;kt.envMapRotation.value.setFromMatrix4(Rg.makeRotationFromEuler(Os)),kt.flipEnvMap.value=Wt.isCubeTexture&&Wt.isRenderTargetTexture===!1?-1:1,kt.reflectivity.value=Bt.reflectivity,kt.ior.value=Bt.ior,kt.refractionRatio.value=Bt.refractionRatio}if(Bt.lightMap)kt.lightMap.value=Bt.lightMap,kt.lightMapIntensity.value=Bt.lightMapIntensity,Tt(Bt.lightMap,kt.lightMapTransform);if(Bt.aoMap)kt.aoMap.value=Bt.aoMap,kt.aoMapIntensity.value=Bt.aoMapIntensity,Tt(Bt.aoMap,kt.aoMapTransform)}function Lt(kt,Bt){if(kt.diffuse.value.copy(Bt.color),kt.opacity.value=Bt.opacity,Bt.map)kt.map.value=Bt.map,Tt(Bt.map,kt.mapTransform)}function Dt(kt,Bt){kt.dashSize.value=Bt.dashSize,kt.totalSize.value=Bt.dashSize+Bt.gapSize,kt.scale.value=Bt.scale}function Ut(kt,Bt,Jt,Wt){if(kt.diffuse.value.copy(Bt.color),kt.opacity.value=Bt.opacity,kt.size.value=Bt.size*Jt,kt.scale.value=Wt*0.5,Bt.map)kt.map.value=Bt.map,Tt(Bt.map,kt.uvTransform);if(Bt.alphaMap)kt.alphaMap.value=Bt.alphaMap,Tt(Bt.alphaMap,kt.alphaMapTransform);if(Bt.alphaTest>0)kt.alphaTest.value=Bt.alphaTest}function Nt(kt,Bt){if(kt.diffuse.value.copy(Bt.color),kt.opacity.value=Bt.opacity,kt.rotation.value=Bt.rotation,Bt.map)kt.map.value=Bt.map,Tt(Bt.map,kt.mapTransform);if(Bt.alphaMap)kt.alphaMap.value=Bt.alphaMap,Tt(Bt.alphaMap,kt.alphaMapTransform);if(Bt.alphaTest>0)kt.alphaTest.value=Bt.alphaTest}function Ft(kt,Bt){kt.specular.value.copy(Bt.specular),kt.shininess.value=Math.max(Bt.shininess,0.0001)}function Ot(kt,Bt){if(Bt.gradientMap)kt.gradientMap.value=Bt.gradientMap}function zt(kt,Bt){if(kt.metalness.value=Bt.metalness,Bt.metalnessMap)kt.metalnessMap.value=Bt.metalnessMap,Tt(Bt.metalnessMap,kt.metalnessMapTransform);if(kt.roughness.value=Bt.roughness,Bt.roughnessMap)kt.roughnessMap.value=Bt.roughnessMap,Tt(Bt.roughnessMap,kt.roughnessMapTransform);if(Bt.envMap)kt.envMapIntensity.value=Bt.envMapIntensity}function Ht(kt,Bt,Jt){if(kt.ior.value=Bt.ior,Bt.sheen>0){if(kt.sheenColor.value.copy(Bt.sheenColor).multiplyScalar(Bt.sheen),kt.sheenRoughness.value=Bt.sheenRoughness,Bt.sheenColorMap)kt.sheenColorMap.value=Bt.sheenColorMap,Tt(Bt.sheenColorMap,kt.sheenColorMapTransform);if(Bt.sheenRoughnessMap)kt.sheenRoughnessMap.value=Bt.sheenRoughnessMap,Tt(Bt.sheenRoughnessMap,kt.sheenRoughnessMapTransform)}if(Bt.clearcoat>0){if(kt.clearcoat.value=Bt.clearcoat,kt.clearcoatRoughness.value=Bt.clearcoatRoughness,Bt.clearcoatMap)kt.clearcoatMap.value=Bt.clearcoatMap,Tt(Bt.clearcoatMap,kt.clearcoatMapTransform);if(Bt.clearcoatRoughnessMap)kt.clearcoatRoughnessMap.value=Bt.clearcoatRoughnessMap,Tt(Bt.clearcoatRoughnessMap,kt.clearcoatRoughnessMapTransform);if(Bt.clearcoatNormalMap){if(kt.clearcoatNormalMap.value=Bt.clearcoatNormalMap,Tt(Bt.clearcoatNormalMap,kt.clearcoatNormalMapTransform),kt.clearcoatNormalScale.value.copy(Bt.clearcoatNormalScale),Bt.side===P)kt.clearcoatNormalScale.value.negate()}}if(Bt.dispersion>0)kt.dispersion.value=Bt.dispersion;if(Bt.iridescence>0){if(kt.iridescence.value=Bt.iridescence,kt.iridescenceIOR.value=Bt.iridescenceIOR,kt.iridescenceThicknessMinimum.value=Bt.iridescenceThicknessRange[0],kt.iridescenceThicknessMaximum.value=Bt.iridescenceThicknessRange[1],Bt.iridescenceMap)kt.iridescenceMap.value=Bt.iridescenceMap,Tt(Bt.iridescenceMap,kt.iridescenceMapTransform);if(Bt.iridescenceThicknessMap)kt.iridescenceThicknessMap.value=Bt.iridescenceThicknessMap,Tt(Bt.iridescenceThicknessMap,kt.iridescenceThicknessMapTransform)}if(Bt.transmission>0){if(kt.transmission.value=Bt.transmission,kt.transmissionSamplerMap.value=Jt.texture,kt.transmissionSamplerSize.value.set(Jt.width,Jt.height),Bt.transmissionMap)kt.transmissionMap.value=Bt.transmissionMap,Tt(Bt.transmissionMap,kt.transmissionMapTransform);if(kt.thickness.value=Bt.thickness,Bt.thicknessMap)kt.thicknessMap.value=Bt.thicknessMap,Tt(Bt.thicknessMap,kt.thicknessMapTransform);kt.attenuationDistance.value=Bt.attenuationDistance,kt.attenuationColor.value.copy(Bt.attenuationColor)}if(Bt.anisotropy>0){if(kt.anisotropyVector.value.set(Bt.anisotropy*Math.cos(Bt.anisotropyRotation),Bt.anisotropy*Math.sin(Bt.anisotropyRotation)),Bt.anisotropyMap)kt.anisotropyMap.value=Bt.anisotropyMap,Tt(Bt.anisotropyMap,kt.anisotropyMapTransform)}if(kt.specularIntensity.value=Bt.specularIntensity,kt.specularColor.value.copy(Bt.specularColor),Bt.specularColorMap)kt.specularColorMap.value=Bt.specularColorMap,Tt(Bt.specularColorMap,kt.specularColorMapTransform);if(Bt.specularIntensityMap)kt.specularIntensityMap.value=Bt.specularIntensityMap,Tt(Bt.specularIntensityMap,kt.specularIntensityMapTransform)}function Vt(kt,Bt){if(Bt.matcap)kt.matcap.value=Bt.matcap}function qt(kt,Bt){let Jt=Mt.get(Bt).light;kt.referencePosition.value.setFromMatrixPosition(Jt.matrixWorld),kt.nearDistance.value=Jt.shadow.camera.near,kt.farDistance.value=Jt.shadow.camera.far}return{refreshFogUniforms:Rt,refreshMaterialUniforms:It}}function Ig(_t,Mt,Tt,Rt){let It={},Pt={},Lt=[],Dt=_t.getParameter(_t.MAX_UNIFORM_BUFFER_BINDINGS);function Ut(Jt,Wt){let $t=Wt.program;Rt.uniformBlockBinding(Jt,$t)}function Nt(Jt,Wt){let $t=It[Jt.id];if($t===void 0)Vt(Jt),$t=Ft(Jt),It[Jt.id]=$t,Jt.addEventListener("dispose",kt);let sn=Wt.program;Rt.updateUBOMapping(Jt,sn);let Qt=Mt.render.frame;if(Pt[Jt.id]!==Qt)zt(Jt),Pt[Jt.id]=Qt}function Ft(Jt){let Wt=Ot();Jt.__bindingPointIndex=Wt;let $t=_t.createBuffer(),{__size:sn,usage:Qt}=Jt;return _t.bindBuffer(_t.UNIFORM_BUFFER,$t),_t.bufferData(_t.UNIFORM_BUFFER,sn,Qt),_t.bindBuffer(_t.UNIFORM_BUFFER,null),_t.bindBufferBase(_t.UNIFORM_BUFFER,Wt,$t),$t}function Ot(){for(let Jt=0;Jt<Dt;Jt++)if(Lt.indexOf(Jt)===-1)return Lt.push(Jt),Jt;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function zt(Jt){let Wt=It[Jt.id],{uniforms:$t,__cache:sn}=Jt;_t.bindBuffer(_t.UNIFORM_BUFFER,Wt);for(let Qt=0,tn=$t.length;Qt<tn;Qt++){let an=Array.isArray($t[Qt])?$t[Qt]:[$t[Qt]];for(let Yt=0,Zt=an.length;Yt<Zt;Yt++){let jt=an[Yt];if(Ht(jt,Qt,Yt,sn)===!0){let un=jt.__offset,fn=Array.isArray(jt.value)?jt.value:[jt.value],dn=0;for(let yn=0;yn<fn.length;yn++){let gn=fn[yn],bn=qt(gn);if(typeof gn==="number"||typeof gn==="boolean")jt.__data[0]=gn,_t.bufferSubData(_t.UNIFORM_BUFFER,un+dn,jt.__data);else if(gn.isMatrix3)jt.__data[0]=gn.elements[0],jt.__data[1]=gn.elements[1],jt.__data[2]=gn.elements[2],jt.__data[3]=0,jt.__data[4]=gn.elements[3],jt.__data[5]=gn.elements[4],jt.__data[6]=gn.elements[5],jt.__data[7]=0,jt.__data[8]=gn.elements[6],jt.__data[9]=gn.elements[7],jt.__data[10]=gn.elements[8],jt.__data[11]=0;else gn.toArray(jt.__data,dn),dn+=bn.storage/Float32Array.BYTES_PER_ELEMENT}_t.bufferSubData(_t.UNIFORM_BUFFER,un,jt.__data)}}}_t.bindBuffer(_t.UNIFORM_BUFFER,null)}function Ht(Jt,Wt,$t,sn){let Qt=Jt.value,tn=Wt+"_"+$t;if(sn[tn]===void 0){if(typeof Qt==="number"||typeof Qt==="boolean")sn[tn]=Qt;else sn[tn]=Qt.clone();return!0}else{let an=sn[tn];if(typeof Qt==="number"||typeof Qt==="boolean"){if(an!==Qt)return sn[tn]=Qt,!0}else if(an.equals(Qt)===!1)return an.copy(Qt),!0}return!1}function Vt(Jt){let Wt=Jt.uniforms,$t=0,sn=16;for(let tn=0,an=Wt.length;tn<an;tn++){let Yt=Array.isArray(Wt[tn])?Wt[tn]:[Wt[tn]];for(let Zt=0,jt=Yt.length;Zt<jt;Zt++){let un=Yt[Zt],fn=Array.isArray(un.value)?un.value:[un.value];for(let dn=0,yn=fn.length;dn<yn;dn++){let gn=fn[dn],bn=qt(gn),pn=$t%sn,Pn=pn%bn.boundary,Fn=pn+Pn;if($t+=Pn,Fn!==0&&sn-Fn<bn.storage)$t+=sn-Fn;un.__data=new Float32Array(bn.storage/Float32Array.BYTES_PER_ELEMENT),un.__offset=$t,$t+=bn.storage}}}let Qt=$t%sn;if(Qt>0)$t+=sn-Qt;return Jt.__size=$t,Jt.__cache={},this}function qt(Jt){let Wt={boundary:0,storage:0};if(typeof Jt==="number"||typeof Jt==="boolean")Wt.boundary=4,Wt.storage=4;else if(Jt.isVector2)Wt.boundary=8,Wt.storage=8;else if(Jt.isVector3||Jt.isColor)Wt.boundary=16,Wt.storage=12;else if(Jt.isVector4)Wt.boundary=16,Wt.storage=16;else if(Jt.isMatrix3)Wt.boundary=48,Wt.storage=48;else if(Jt.isMatrix4)Wt.boundary=64,Wt.storage=64;else if(Jt.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",Jt);return Wt}function kt(Jt){let Wt=Jt.target;Wt.removeEventListener("dispose",kt);let $t=Lt.indexOf(Wt.__bindingPointIndex);Lt.splice($t,1),_t.deleteBuffer(It[Wt.id]),delete It[Wt.id],delete Pt[Wt.id]}function Bt(){for(let Jt in It)_t.deleteBuffer(It[Jt]);Lt=[],It={},Pt={}}return{bind:Ut,update:Nt,dispose:Bt}}class xt{constructor(_t={}){let{canvas:Mt=nh(),context:Tt=null,depth:Rt=!0,stencil:It=!1,alpha:Pt=!1,antialias:Lt=!1,premultipliedAlpha:Dt=!0,preserveDrawingBuffer:Ut=!1,powerPreference:Nt="default",failIfMajorPerformanceCaveat:Ft=!1,reversedDepthBuffer:Ot=!1}=_t;this.isWebGLRenderer=!0;let zt;if(Tt!==null){if(typeof WebGLRenderingContext<"u"&&Tt instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");zt=Tt.getContextAttributes().alpha}else zt=Pt;let Ht=new Uint32Array(4),Vt=new Int32Array(4),qt=null,kt=null,Bt=[],Jt=[];this.domElement=Mt,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=q,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let Wt=this,$t=!1;this._outputColorSpace=p;let sn=0,Qt=0,tn=null,an=-1,Yt=null,Zt=new d,jt=new d,un=null,fn=new n(0),dn=0,{width:yn,height:gn}=Mt,bn=1,pn=null,Pn=null,Fn=new d(0,0,yn,gn),ti=new d(0,0,yn,gn),ui=!1,Ai=new Or,di=!1,xn=!1,In=new r,wn=new e,Wn=new d,ni={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ii=!1;function Pi(){return tn===null?bn:1}let en=Tt;function Mi(Xt,rn){return Mt.getContext(Xt,rn)}try{let Xt={alpha:!0,depth:Rt,stencil:It,antialias:Lt,premultipliedAlpha:Dt,preserveDrawingBuffer:Ut,powerPreference:Nt,failIfMajorPerformanceCaveat:Ft};if("setAttribute"in Mt)Mt.setAttribute("data-engine",`three.js r${uc}`);if(Mt.addEventListener("webglcontextlost",Ln,!1),Mt.addEventListener("webglcontextrestored",Rn,!1),Mt.addEventListener("webglcontextcreationerror",zn,!1),en===null){if(en=Mi("webgl2",Xt),en===null)if(Mi("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(Xt){throw console.error("THREE.WebGLRenderer: "+Xt.message),Xt}let ri,ei,Gn,Si,Yn,$n,Ui,Li,wi,Kt,Gt,ln,_n,Mn,mn,Bn,An,Vn,Qn,Tn,Un,Xn,qn,Nn;function li(){if(ri=new Zp(en),ri.init(),Xn=new Tg(en,ri),ei=new Hp(en,ri,_t,Xn),Gn=new bg(en,ri),ei.reversedDepthBuffer&&Ot)Gn.buffers.depth.setReversed(!0);Si=new Kp(en),Yn=new hg,$n=new Eg(en,ri,Gn,Yn,ei,Xn,Si),Ui=new Vp(Wt),Li=new Yp(Wt),wi=new nd(en),qn=new zp(en,wi),Kt=new Jp(en,wi,Si,qn),Gt=new jp(en,Kt,wi,Si),Qn=new Qp(en,ei,$n),Bn=new Gp(Yn),ln=new cg(Wt,Ui,Li,ri,ei,qn,Bn),_n=new Cg(Wt,Yn),Mn=new dg,mn=new xg(ri),Vn=new Bp(Wt,Ui,Li,Gn,Gt,zt,Dt),An=new Mg(Wt,Gt,ei),Nn=new Ig(en,Si,ei,Gn),Tn=new kp(en,ri,Si),Un=new $p(en,ri,Si),Si.programs=ln.programs,Wt.capabilities=ei,Wt.extensions=ri,Wt.properties=Yn,Wt.renderLists=Mn,Wt.shadowMap=An,Wt.state=Gn,Wt.info=Si}li();let nn=new Yh(Wt,en);this.xr=nn,this.getContext=function(){return en},this.getContextAttributes=function(){return en.getContextAttributes()},this.forceContextLoss=function(){let Xt=ri.get("WEBGL_lose_context");if(Xt)Xt.loseContext()},this.forceContextRestore=function(){let Xt=ri.get("WEBGL_lose_context");if(Xt)Xt.restoreContext()},this.getPixelRatio=function(){return bn},this.setPixelRatio=function(Xt){if(Xt===void 0)return;bn=Xt,this.setSize(yn,gn,!1)},this.getSize=function(Xt){return Xt.set(yn,gn)},this.setSize=function(Xt,rn,cn=!0){if(nn.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(yn=Xt,gn=rn,Mt.width=Math.floor(Xt*bn),Mt.height=Math.floor(rn*bn),cn===!0)Mt.style.width=Xt+"px",Mt.style.height=rn+"px";this.setViewport(0,0,Xt,rn)},this.getDrawingBufferSize=function(Xt){return Xt.set(yn*bn,gn*bn).floor()},this.setDrawingBufferSize=function(Xt,rn,cn){yn=Xt,gn=rn,bn=cn,Mt.width=Math.floor(Xt*cn),Mt.height=Math.floor(rn*cn),this.setViewport(0,0,Xt,rn)},this.getCurrentViewport=function(Xt){return Xt.copy(Zt)},this.getViewport=function(Xt){return Xt.copy(Fn)},this.setViewport=function(Xt,rn,cn,hn){if(Xt.isVector4)Fn.set(Xt.x,Xt.y,Xt.z,Xt.w);else Fn.set(Xt,rn,cn,hn);Gn.viewport(Zt.copy(Fn).multiplyScalar(bn).round())},this.getScissor=function(Xt){return Xt.copy(ti)},this.setScissor=function(Xt,rn,cn,hn){if(Xt.isVector4)ti.set(Xt.x,Xt.y,Xt.z,Xt.w);else ti.set(Xt,rn,cn,hn);Gn.scissor(jt.copy(ti).multiplyScalar(bn).round())},this.getScissorTest=function(){return ui},this.setScissorTest=function(Xt){Gn.setScissorTest(ui=Xt)},this.setOpaqueSort=function(Xt){pn=Xt},this.setTransparentSort=function(Xt){Pn=Xt},this.getClearColor=function(Xt){return Xt.copy(Vn.getClearColor())},this.setClearColor=function(){Vn.setClearColor(...arguments)},this.getClearAlpha=function(){return Vn.getClearAlpha()},this.setClearAlpha=function(){Vn.setClearAlpha(...arguments)},this.clear=function(Xt=!0,rn=!0,cn=!0){let hn=0;if(Xt){let on=!1;if(tn!==null){let En=tn.texture.format;on=En===Ro||En===wo||En===Ao}if(on){let En=tn.texture.type,Dn=En===c||En===hr||En===Lr||En===ur||En===Eo||En===To,kn=Vn.getClearColor(),On=Vn.getClearAlpha(),{r:Kn,g:jn,b:Zn}=kn;if(Dn)Ht[0]=Kn,Ht[1]=jn,Ht[2]=Zn,Ht[3]=On,en.clearBufferuiv(en.COLOR,0,Ht);else Vt[0]=Kn,Vt[1]=jn,Vt[2]=Zn,Vt[3]=On,en.clearBufferiv(en.COLOR,0,Vt)}else hn|=en.COLOR_BUFFER_BIT}if(rn)hn|=en.DEPTH_BUFFER_BIT;if(cn)hn|=en.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);en.clear(hn)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){Mt.removeEventListener("webglcontextlost",Ln,!1),Mt.removeEventListener("webglcontextrestored",Rn,!1),Mt.removeEventListener("webglcontextcreationerror",zn,!1),Vn.dispose(),Mn.dispose(),mn.dispose(),Yn.dispose(),Ui.dispose(),Li.dispose(),Gt.dispose(),qn.dispose(),Nn.dispose(),ln.dispose(),nn.dispose(),nn.removeEventListener("sessionstart",ns),nn.removeEventListener("sessionend",is),Ts.stop()};function Ln(Xt){Xt.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),$t=!0}function Rn(){console.log("THREE.WebGLRenderer: Context Restored."),$t=!1;let Xt=Si.autoReset,rn=An.enabled,cn=An.autoUpdate,hn=An.needsUpdate,on=An.type;li(),Si.autoReset=Xt,An.enabled=rn,An.autoUpdate=cn,An.needsUpdate=hn,An.type=on}function zn(Xt){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",Xt.statusMessage)}function Sn(Xt){let rn=Xt.target;rn.removeEventListener("dispose",Sn),vn(rn)}function vn(Xt){Hn(Xt),Yn.remove(Xt)}function Hn(Xt){let rn=Yn.get(Xt).programs;if(rn!==void 0){if(rn.forEach(function(cn){ln.releaseProgram(cn)}),Xt.isShaderMaterial)ln.releaseShaderCache(Xt)}}this.renderBufferDirect=function(Xt,rn,cn,hn,on,En){if(rn===null)rn=ni;let Dn=on.isMesh&&on.matrixWorld.determinant()<0,kn=Zh(Xt,rn,cn,hn,on);Gn.setMaterial(hn,Dn);let On=cn.index,Kn=1;if(hn.wireframe===!0){if(On=Kt.getWireframeAttribute(cn),On===void 0)return;Kn=2}let jn=cn.drawRange,Zn=cn.attributes.position,hi=jn.start*Kn,gi=(jn.start+jn.count)*Kn;if(En!==null)hi=Math.max(hi,En.start*Kn),gi=Math.min(gi,(En.start+En.count)*Kn);if(On!==null)hi=Math.max(hi,0),gi=Math.min(gi,On.count);else if(Zn!==void 0&&Zn!==null)hi=Math.max(hi,0),gi=Math.min(gi,Zn.count);let Ti=gi-hi;if(Ti<0||Ti===1/0)return;qn.setup(on,hn,kn,cn,On);let yi,xi=Tn;if(On!==null)yi=wi.get(On),xi=Un,xi.setIndex(yi);if(on.isMesh)if(hn.wireframe===!0)Gn.setLineWidth(hn.wireframeLinewidth*Pi()),xi.setMode(en.LINES);else xi.setMode(en.TRIANGLES);else if(on.isLine){let Jn=hn.linewidth;if(Jn===void 0)Jn=1;if(Gn.setLineWidth(Jn*Pi()),on.isLineSegments)xi.setMode(en.LINES);else if(on.isLineLoop)xi.setMode(en.LINE_LOOP);else xi.setMode(en.LINE_STRIP)}else if(on.isPoints)xi.setMode(en.POINTS);else if(on.isSprite)xi.setMode(en.TRIANGLES);if(on.isBatchedMesh)if(on._multiDrawInstances!==null)or("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xi.renderMultiDrawInstances(on._multiDrawStarts,on._multiDrawCounts,on._multiDrawCount,on._multiDrawInstances);else if(!ri.get("WEBGL_multi_draw")){let{_multiDrawStarts:Jn,_multiDrawCounts:bi,_multiDrawCount:fi}=on,Hi=On?wi.get(On).bytesPerElement:1,ks=Yn.get(hn).currentProgram.getUniforms();for(let Gi=0;Gi<fi;Gi++)ks.setValue(en,"_gl_DrawID",Gi),xi.render(Jn[Gi]/Hi,bi[Gi])}else xi.renderMultiDraw(on._multiDrawStarts,on._multiDrawCounts,on._multiDrawCount);else if(on.isInstancedMesh)xi.renderInstances(hi,Ti,on.count);else if(cn.isInstancedBufferGeometry){let Jn=cn._maxInstanceCount!==void 0?cn._maxInstanceCount:1/0,bi=Math.min(cn.instanceCount,Jn);xi.renderInstances(hi,Ti,bi)}else xi.render(hi,Ti)};function si(Xt,rn,cn){if(Xt.transparent===!0&&Xt.side===E&&Xt.forceSinglePass===!1)Xt.side=P,Xt.needsUpdate=!0,Gr(Xt,rn,cn),Xt.side=oe,Xt.needsUpdate=!0,Gr(Xt,rn,cn),Xt.side=E;else Gr(Xt,rn,cn)}this.compile=function(Xt,rn,cn=null){if(cn===null)cn=Xt;if(kt=mn.get(cn),kt.init(rn),Jt.push(kt),cn.traverseVisible(function(on){if(on.isLight&&on.layers.test(rn.layers)){if(kt.pushLight(on),on.castShadow)kt.pushShadow(on)}}),Xt!==cn)Xt.traverseVisible(function(on){if(on.isLight&&on.layers.test(rn.layers)){if(kt.pushLight(on),on.castShadow)kt.pushShadow(on)}});kt.setupLights();let hn=new Set;return Xt.traverse(function(on){if(!(on.isMesh||on.isPoints||on.isLine||on.isSprite))return;let En=on.material;if(En)if(Array.isArray(En))for(let Dn=0;Dn<En.length;Dn++){let kn=En[Dn];si(kn,cn,on),hn.add(kn)}else si(En,cn,on),hn.add(En)}),kt=Jt.pop(),hn},this.compileAsync=function(Xt,rn,cn=null){let hn=this.compile(Xt,rn,cn);return new Promise((on)=>{function En(){if(hn.forEach(function(Dn){if(Yn.get(Dn).currentProgram.isReady())hn.delete(Dn)}),hn.size===0){on(Xt);return}setTimeout(En,10)}if(ri.get("KHR_parallel_shader_compile")!==null)En();else setTimeout(En,10)})};let _i=null;function mi(Xt){if(_i)_i(Xt)}function ns(){Ts.stop()}function is(){Ts.start()}let Ts=new Fh;if(Ts.setAnimationLoop(mi),typeof self<"u")Ts.setContext(self);this.setAnimationLoop=function(Xt){_i=Xt,nn.setAnimationLoop(Xt),Xt===null?Ts.stop():Ts.start()},nn.addEventListener("sessionstart",ns),nn.addEventListener("sessionend",is),this.render=function(Xt,rn){if(rn!==void 0&&rn.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if($t===!0)return;if(Xt.matrixWorldAutoUpdate===!0)Xt.updateMatrixWorld();if(rn.parent===null&&rn.matrixWorldAutoUpdate===!0)rn.updateMatrixWorld();if(nn.enabled===!0&&nn.isPresenting===!0){if(nn.cameraAutoUpdate===!0)nn.updateCamera(rn);rn=nn.getCamera()}if(Xt.isScene===!0)Xt.onBeforeRender(Wt,Xt,rn,tn);if(kt=mn.get(Xt,Jt.length),kt.init(rn),Jt.push(kt),In.multiplyMatrices(rn.projectionMatrix,rn.matrixWorldInverse),Ai.setFromProjectionMatrix(In,qo,rn.reversedDepth),xn=this.localClippingEnabled,di=Bn.init(this.clippingPlanes,xn),qt=Mn.get(Xt,Bt.length),qt.init(),Bt.push(qt),nn.enabled===!0&&nn.isPresenting===!0){let En=Wt.xr.getDepthSensingMesh();if(En!==null)ka(En,rn,-1/0,Wt.sortObjects)}if(ka(Xt,rn,0,Wt.sortObjects),qt.finish(),Wt.sortObjects===!0)qt.sort(pn,Pn);if(ii=nn.enabled===!1||nn.isPresenting===!1||nn.hasDepthSensing()===!1,ii)Vn.addToRenderList(qt,Xt);if(this.info.render.frame++,di===!0)Bn.beginShadows();let cn=kt.state.shadowsArray;if(An.render(cn,Xt,rn),di===!0)Bn.endShadows();if(this.info.autoReset===!0)this.info.reset();let hn=qt.opaque,on=qt.transmissive;if(kt.setupLights(),rn.isArrayCamera){let En=rn.cameras;if(on.length>0)for(let Dn=0,kn=En.length;Dn<kn;Dn++){let On=En[Dn];Ml(hn,on,Xt,On)}if(ii)Vn.render(Xt);for(let Dn=0,kn=En.length;Dn<kn;Dn++){let On=En[Dn];yl(qt,Xt,On,On.viewport)}}else{if(on.length>0)Ml(hn,on,Xt,rn);if(ii)Vn.render(Xt);yl(qt,Xt,rn)}if(tn!==null&&Qt===0)$n.updateMultisampleRenderTarget(tn),$n.updateRenderTargetMipmap(tn);if(Xt.isScene===!0)Xt.onAfterRender(Wt,Xt,rn);if(qn.resetDefaultState(),an=-1,Yt=null,Jt.pop(),Jt.length>0){if(kt=Jt[Jt.length-1],di===!0)Bn.setGlobalState(Wt.clippingPlanes,kt.state.camera)}else kt=null;if(Bt.pop(),Bt.length>0)qt=Bt[Bt.length-1];else qt=null};function ka(Xt,rn,cn,hn){if(Xt.visible===!1)return;if(Xt.layers.test(rn.layers)){if(Xt.isGroup)cn=Xt.renderOrder;else if(Xt.isLOD){if(Xt.autoUpdate===!0)Xt.update(rn)}else if(Xt.isLight){if(kt.pushLight(Xt),Xt.castShadow)kt.pushShadow(Xt)}else if(Xt.isSprite){if(!Xt.frustumCulled||Ai.intersectsSprite(Xt)){if(hn)Wn.setFromMatrixPosition(Xt.matrixWorld).applyMatrix4(In);let Dn=Gt.update(Xt),kn=Xt.material;if(kn.visible)qt.push(Xt,Dn,kn,cn,Wn.z,null)}}else if(Xt.isMesh||Xt.isLine||Xt.isPoints){if(!Xt.frustumCulled||Ai.intersectsObject(Xt)){let Dn=Gt.update(Xt),kn=Xt.material;if(hn){if(Xt.boundingSphere!==void 0){if(Xt.boundingSphere===null)Xt.computeBoundingSphere();Wn.copy(Xt.boundingSphere.center)}else{if(Dn.boundingSphere===null)Dn.computeBoundingSphere();Wn.copy(Dn.boundingSphere.center)}Wn.applyMatrix4(Xt.matrixWorld).applyMatrix4(In)}if(Array.isArray(kn)){let On=Dn.groups;for(let Kn=0,jn=On.length;Kn<jn;Kn++){let Zn=On[Kn],hi=kn[Zn.materialIndex];if(hi&&hi.visible)qt.push(Xt,Dn,hi,cn,Wn.z,Zn)}}else if(kn.visible)qt.push(Xt,Dn,kn,cn,Wn.z,null)}}}let En=Xt.children;for(let Dn=0,kn=En.length;Dn<kn;Dn++)ka(En[Dn],rn,cn,hn)}function yl(Xt,rn,cn,hn){let{opaque:on,transmissive:En,transparent:Dn}=Xt;if(kt.setupLightsView(cn),di===!0)Bn.setGlobalState(Wt.clippingPlanes,cn);if(hn)Gn.viewport(Zt.copy(hn));if(on.length>0)Hr(on,rn,cn);if(En.length>0)Hr(En,rn,cn);if(Dn.length>0)Hr(Dn,rn,cn);Gn.buffers.depth.setTest(!0),Gn.buffers.depth.setMask(!0),Gn.buffers.color.setMask(!0),Gn.setPolygonOffset(!1)}function Ml(Xt,rn,cn,hn){if((cn.isScene===!0?cn.overrideMaterial:null)!==null)return;if(kt.state.transmissionRenderTarget[hn.id]===void 0)kt.state.transmissionRenderTarget[hn.id]=new K(1,1,{generateMipmaps:!0,type:ri.has("EXT_color_buffer_half_float")||ri.has("EXT_color_buffer_float")?x:c,minFilter:F,samples:4,stencilBuffer:It,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:l.workingColorSpace});let En=kt.state.transmissionRenderTarget[hn.id],Dn=hn.viewport||Zt;En.setSize(Dn.z*Wt.transmissionResolutionScale,Dn.w*Wt.transmissionResolutionScale);let kn=Wt.getRenderTarget(),On=Wt.getActiveCubeFace(),Kn=Wt.getActiveMipmapLevel();if(Wt.setRenderTarget(En),Wt.getClearColor(fn),dn=Wt.getClearAlpha(),dn<1)Wt.setClearColor(16777215,0.5);if(Wt.clear(),ii)Vn.render(cn);let jn=Wt.toneMapping;Wt.toneMapping=q;let Zn=hn.viewport;if(hn.viewport!==void 0)hn.viewport=void 0;if(kt.setupLightsView(hn),di===!0)Bn.setGlobalState(Wt.clippingPlanes,hn);if(Hr(Xt,cn,hn),$n.updateMultisampleRenderTarget(En),$n.updateRenderTargetMipmap(En),ri.has("WEBGL_multisampled_render_to_texture")===!1){let hi=!1;for(let gi=0,Ti=rn.length;gi<Ti;gi++){let yi=rn[gi],{object:xi,geometry:Jn,material:bi,group:fi}=yi;if(bi.side===E&&xi.layers.test(hn.layers)){let Hi=bi.side;bi.side=P,bi.needsUpdate=!0,Sl(xi,cn,hn,Jn,bi,fi),bi.side=Hi,bi.needsUpdate=!0,hi=!0}}if(hi===!0)$n.updateMultisampleRenderTarget(En),$n.updateRenderTargetMipmap(En)}if(Wt.setRenderTarget(kn,On,Kn),Wt.setClearColor(fn,dn),Zn!==void 0)hn.viewport=Zn;Wt.toneMapping=jn}function Hr(Xt,rn,cn){let hn=rn.isScene===!0?rn.overrideMaterial:null;for(let on=0,En=Xt.length;on<En;on++){let Dn=Xt[on],{object:kn,geometry:On,group:Kn,material:jn}=Dn;if(jn.allowOverride===!0&&hn!==null)jn=hn;if(kn.layers.test(cn.layers))Sl(kn,rn,cn,On,jn,Kn)}}function Sl(Xt,rn,cn,hn,on,En){if(Xt.onBeforeRender(Wt,rn,cn,hn,on,En),Xt.modelViewMatrix.multiplyMatrices(cn.matrixWorldInverse,Xt.matrixWorld),Xt.normalMatrix.getNormalMatrix(Xt.modelViewMatrix),on.onBeforeRender(Wt,rn,cn,hn,Xt,En),on.transparent===!0&&on.side===E&&on.forceSinglePass===!1)on.side=P,on.needsUpdate=!0,Wt.renderBufferDirect(cn,rn,hn,on,Xt,En),on.side=oe,on.needsUpdate=!0,Wt.renderBufferDirect(cn,rn,hn,on,Xt,En),on.side=E;else Wt.renderBufferDirect(cn,rn,hn,on,Xt,En);Xt.onAfterRender(Wt,rn,cn,hn,on,En)}function Gr(Xt,rn,cn){if(rn.isScene!==!0)rn=ni;let hn=Yn.get(Xt),on=kt.state.lights,En=kt.state.shadowsArray,Dn=on.state.version,kn=ln.getParameters(Xt,on.state,En,rn,cn),On=ln.getProgramCacheKey(kn),Kn=hn.programs;if(hn.environment=Xt.isMeshStandardMaterial?rn.environment:null,hn.fog=rn.fog,hn.envMap=(Xt.isMeshStandardMaterial?Li:Ui).get(Xt.envMap||hn.environment),hn.envMapRotation=hn.environment!==null&&Xt.envMap===null?rn.environmentRotation:Xt.envMapRotation,Kn===void 0)Xt.addEventListener("dispose",Sn),Kn=new Map,hn.programs=Kn;let jn=Kn.get(On);if(jn!==void 0){if(hn.currentProgram===jn&&hn.lightsStateVersion===Dn)return El(Xt,kn),jn}else kn.uniforms=ln.getUniforms(Xt),Xt.onBeforeCompile(kn,Wt),jn=ln.acquireProgram(kn,On),Kn.set(On,jn),hn.uniforms=kn.uniforms;let Zn=hn.uniforms;if(!Xt.isShaderMaterial&&!Xt.isRawShaderMaterial||Xt.clipping===!0)Zn.clippingPlanes=Bn.uniform;if(El(Xt,kn),hn.needsLights=$h(Xt),hn.lightsStateVersion=Dn,hn.needsLights)Zn.ambientLightColor.value=on.state.ambient,Zn.lightProbe.value=on.state.probe,Zn.directionalLights.value=on.state.directional,Zn.directionalLightShadows.value=on.state.directionalShadow,Zn.spotLights.value=on.state.spot,Zn.spotLightShadows.value=on.state.spotShadow,Zn.rectAreaLights.value=on.state.rectArea,Zn.ltc_1.value=on.state.rectAreaLTC1,Zn.ltc_2.value=on.state.rectAreaLTC2,Zn.pointLights.value=on.state.point,Zn.pointLightShadows.value=on.state.pointShadow,Zn.hemisphereLights.value=on.state.hemi,Zn.directionalShadowMap.value=on.state.directionalShadowMap,Zn.directionalShadowMatrix.value=on.state.directionalShadowMatrix,Zn.spotShadowMap.value=on.state.spotShadowMap,Zn.spotLightMatrix.value=on.state.spotLightMatrix,Zn.spotLightMap.value=on.state.spotLightMap,Zn.pointShadowMap.value=on.state.pointShadowMap,Zn.pointShadowMatrix.value=on.state.pointShadowMatrix;return hn.currentProgram=jn,hn.uniformsList=null,jn}function bl(Xt){if(Xt.uniformsList===null){let rn=Xt.currentProgram.getUniforms();Xt.uniformsList=kr.seqWithValue(rn.seq,Xt.uniforms)}return Xt.uniformsList}function El(Xt,rn){let cn=Yn.get(Xt);cn.outputColorSpace=rn.outputColorSpace,cn.batching=rn.batching,cn.batchingColor=rn.batchingColor,cn.instancing=rn.instancing,cn.instancingColor=rn.instancingColor,cn.instancingMorph=rn.instancingMorph,cn.skinning=rn.skinning,cn.morphTargets=rn.morphTargets,cn.morphNormals=rn.morphNormals,cn.morphColors=rn.morphColors,cn.morphTargetsCount=rn.morphTargetsCount,cn.numClippingPlanes=rn.numClippingPlanes,cn.numIntersection=rn.numClipIntersection,cn.vertexAlphas=rn.vertexAlphas,cn.vertexTangents=rn.vertexTangents,cn.toneMapping=rn.toneMapping}function Zh(Xt,rn,cn,hn,on){if(rn.isScene!==!0)rn=ni;$n.resetTextureUnits();let En=rn.fog,Dn=hn.isMeshStandardMaterial?rn.environment:null,kn=tn===null?Wt.outputColorSpace:tn.isXRRenderTarget===!0?tn.texture.colorSpace:_,On=(hn.isMeshStandardMaterial?Li:Ui).get(hn.envMap||Dn),Kn=hn.vertexColors===!0&&!!cn.attributes.color&&cn.attributes.color.itemSize===4,jn=!!cn.attributes.tangent&&(!!hn.normalMap||hn.anisotropy>0),Zn=!!cn.morphAttributes.position,hi=!!cn.morphAttributes.normal,gi=!!cn.morphAttributes.color,Ti=q;if(hn.toneMapped){if(tn===null||tn.isXRRenderTarget===!0)Ti=Wt.toneMapping}let yi=cn.morphAttributes.position||cn.morphAttributes.normal||cn.morphAttributes.color,xi=yi!==void 0?yi.length:0,Jn=Yn.get(hn),bi=kt.state.lights;if(di===!0){if(xn===!0||Xt!==Yt){let Bi=Xt===Yt&&hn.id===an;Bn.setState(hn,Xt,Bi)}}let fi=!1;if(hn.version===Jn.__version){if(Jn.needsLights&&Jn.lightsStateVersion!==bi.state.version)fi=!0;else if(Jn.outputColorSpace!==kn)fi=!0;else if(on.isBatchedMesh&&Jn.batching===!1)fi=!0;else if(!on.isBatchedMesh&&Jn.batching===!0)fi=!0;else if(on.isBatchedMesh&&Jn.batchingColor===!0&&on.colorTexture===null)fi=!0;else if(on.isBatchedMesh&&Jn.batchingColor===!1&&on.colorTexture!==null)fi=!0;else if(on.isInstancedMesh&&Jn.instancing===!1)fi=!0;else if(!on.isInstancedMesh&&Jn.instancing===!0)fi=!0;else if(on.isSkinnedMesh&&Jn.skinning===!1)fi=!0;else if(!on.isSkinnedMesh&&Jn.skinning===!0)fi=!0;else if(on.isInstancedMesh&&Jn.instancingColor===!0&&on.instanceColor===null)fi=!0;else if(on.isInstancedMesh&&Jn.instancingColor===!1&&on.instanceColor!==null)fi=!0;else if(on.isInstancedMesh&&Jn.instancingMorph===!0&&on.morphTexture===null)fi=!0;else if(on.isInstancedMesh&&Jn.instancingMorph===!1&&on.morphTexture!==null)fi=!0;else if(Jn.envMap!==On)fi=!0;else if(hn.fog===!0&&Jn.fog!==En)fi=!0;else if(Jn.numClippingPlanes!==void 0&&(Jn.numClippingPlanes!==Bn.numPlanes||Jn.numIntersection!==Bn.numIntersection))fi=!0;else if(Jn.vertexAlphas!==Kn)fi=!0;else if(Jn.vertexTangents!==jn)fi=!0;else if(Jn.morphTargets!==Zn)fi=!0;else if(Jn.morphNormals!==hi)fi=!0;else if(Jn.morphColors!==gi)fi=!0;else if(Jn.toneMapping!==Ti)fi=!0;else if(Jn.morphTargetsCount!==xi)fi=!0}else fi=!0,Jn.__version=hn.version;let Hi=Jn.currentProgram;if(fi===!0)Hi=Gr(hn,rn,on);let ks=!1,Gi=!1,mr=!1,Ei=Hi.getUniforms(),Yi=Jn.uniforms;if(Gn.useProgram(Hi.program))ks=!0,Gi=!0,mr=!0;if(hn.id!==an)an=hn.id,Gi=!0;if(ks||Yt!==Xt){if(Gn.buffers.depth.getReversed()&&Xt.reversedDepth!==!0)Xt._reversedDepth=!0,Xt.updateProjectionMatrix();Ei.setValue(en,"projectionMatrix",Xt.projectionMatrix),Ei.setValue(en,"viewMatrix",Xt.matrixWorldInverse);let ki=Ei.map.cameraPosition;if(ki!==void 0)ki.setValue(en,wn.setFromMatrixPosition(Xt.matrixWorld));if(ei.logarithmicDepthBuffer)Ei.setValue(en,"logDepthBufFC",2/(Math.log(Xt.far+1)/Math.LN2));if(hn.isMeshPhongMaterial||hn.isMeshToonMaterial||hn.isMeshLambertMaterial||hn.isMeshBasicMaterial||hn.isMeshStandardMaterial||hn.isShaderMaterial)Ei.setValue(en,"isOrthographic",Xt.isOrthographicCamera===!0);if(Yt!==Xt)Yt=Xt,Gi=!0,mr=!0}if(on.isSkinnedMesh){Ei.setOptional(en,on,"bindMatrix"),Ei.setOptional(en,on,"bindMatrixInverse");let Bi=on.skeleton;if(Bi){if(Bi.boneTexture===null)Bi.computeBoneTexture();Ei.setValue(en,"boneTexture",Bi.boneTexture,$n)}}if(on.isBatchedMesh){if(Ei.setOptional(en,on,"batchingTexture"),Ei.setValue(en,"batchingTexture",on._matricesTexture,$n),Ei.setOptional(en,on,"batchingIdTexture"),Ei.setValue(en,"batchingIdTexture",on._indirectTexture,$n),Ei.setOptional(en,on,"batchingColorTexture"),on._colorsTexture!==null)Ei.setValue(en,"batchingColorTexture",on._colorsTexture,$n)}let Zi=cn.morphAttributes;if(Zi.position!==void 0||Zi.normal!==void 0||Zi.color!==void 0)Qn.update(on,cn,Hi);if(Gi||Jn.receiveShadow!==on.receiveShadow)Jn.receiveShadow=on.receiveShadow,Ei.setValue(en,"receiveShadow",on.receiveShadow);if(hn.isMeshGouraudMaterial&&hn.envMap!==null)Yi.envMap.value=On,Yi.flipEnvMap.value=On.isCubeTexture&&On.isRenderTargetTexture===!1?-1:1;if(hn.isMeshStandardMaterial&&hn.envMap===null&&rn.environment!==null)Yi.envMapIntensity.value=rn.environmentIntensity;if(Gi){if(Ei.setValue(en,"toneMappingExposure",Wt.toneMappingExposure),Jn.needsLights)Jh(Yi,mr);if(En&&hn.fog===!0)_n.refreshFogUniforms(Yi,En);_n.refreshMaterialUniforms(Yi,hn,bn,gn,kt.state.transmissionRenderTarget[Xt.id]),kr.upload(en,bl(Jn),Yi,$n)}if(hn.isShaderMaterial&&hn.uniformsNeedUpdate===!0)kr.upload(en,bl(Jn),Yi,$n),hn.uniformsNeedUpdate=!1;if(hn.isSpriteMaterial)Ei.setValue(en,"center",on.center);if(Ei.setValue(en,"modelViewMatrix",on.modelViewMatrix),Ei.setValue(en,"normalMatrix",on.normalMatrix),Ei.setValue(en,"modelMatrix",on.matrixWorld),hn.isShaderMaterial||hn.isRawShaderMaterial){let Bi=hn.uniformsGroups;for(let ki=0,Ha=Bi.length;ki<Ha;ki++){let As=Bi[ki];Nn.update(As,Hi),Nn.bind(As,Hi)}}return Hi}function Jh(Xt,rn){Xt.ambientLightColor.needsUpdate=rn,Xt.lightProbe.needsUpdate=rn,Xt.directionalLights.needsUpdate=rn,Xt.directionalLightShadows.needsUpdate=rn,Xt.pointLights.needsUpdate=rn,Xt.pointLightShadows.needsUpdate=rn,Xt.spotLights.needsUpdate=rn,Xt.spotLightShadows.needsUpdate=rn,Xt.rectAreaLights.needsUpdate=rn,Xt.hemisphereLights.needsUpdate=rn}function $h(Xt){return Xt.isMeshLambertMaterial||Xt.isMeshToonMaterial||Xt.isMeshPhongMaterial||Xt.isMeshStandardMaterial||Xt.isShadowMaterial||Xt.isShaderMaterial&&Xt.lights===!0}this.getActiveCubeFace=function(){return sn},this.getActiveMipmapLevel=function(){return Qt},this.getRenderTarget=function(){return tn},this.setRenderTargetTextures=function(Xt,rn,cn){let hn=Yn.get(Xt);if(hn.__autoAllocateDepthBuffer=Xt.resolveDepthBuffer===!1,hn.__autoAllocateDepthBuffer===!1)hn.__useRenderToTexture=!1;Yn.get(Xt.texture).__webglTexture=rn,Yn.get(Xt.depthTexture).__webglTexture=hn.__autoAllocateDepthBuffer?void 0:cn,hn.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(Xt,rn){let cn=Yn.get(Xt);cn.__webglFramebuffer=rn,cn.__useDefaultFramebuffer=rn===void 0};let Kh=en.createFramebuffer();this.setRenderTarget=function(Xt,rn=0,cn=0){tn=Xt,sn=rn,Qt=cn;let hn=!0,on=null,En=!1,Dn=!1;if(Xt){let On=Yn.get(Xt);if(On.__useDefaultFramebuffer!==void 0)Gn.bindFramebuffer(en.FRAMEBUFFER,null),hn=!1;else if(On.__webglFramebuffer===void 0)$n.setupRenderTarget(Xt);else if(On.__hasExternalTextures)$n.rebindTextures(Xt,Yn.get(Xt.texture).__webglTexture,Yn.get(Xt.depthTexture).__webglTexture);else if(Xt.depthBuffer){let Zn=Xt.depthTexture;if(On.__boundDepthTexture!==Zn){if(Zn!==null&&Yn.has(Zn)&&(Xt.width!==Zn.image.width||Xt.height!==Zn.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");$n.setupDepthRenderbuffer(Xt)}}let Kn=Xt.texture;if(Kn.isData3DTexture||Kn.isDataArrayTexture||Kn.isCompressedArrayTexture)Dn=!0;let jn=Yn.get(Xt).__webglFramebuffer;if(Xt.isWebGLCubeRenderTarget){if(Array.isArray(jn[rn]))on=jn[rn][cn];else on=jn[rn];En=!0}else if(Xt.samples>0&&$n.useMultisampledRTT(Xt)===!1)on=Yn.get(Xt).__webglMultisampledFramebuffer;else if(Array.isArray(jn))on=jn[cn];else on=jn;Zt.copy(Xt.viewport),jt.copy(Xt.scissor),un=Xt.scissorTest}else Zt.copy(Fn).multiplyScalar(bn).floor(),jt.copy(ti).multiplyScalar(bn).floor(),un=ui;if(cn!==0)on=Kh;if(Gn.bindFramebuffer(en.FRAMEBUFFER,on)&&hn)Gn.drawBuffers(Xt,on);if(Gn.viewport(Zt),Gn.scissor(jt),Gn.setScissorTest(un),En){let On=Yn.get(Xt.texture);en.framebufferTexture2D(en.FRAMEBUFFER,en.COLOR_ATTACHMENT0,en.TEXTURE_CUBE_MAP_POSITIVE_X+rn,On.__webglTexture,cn)}else if(Dn){let On=rn;for(let Kn=0;Kn<Xt.textures.length;Kn++){let jn=Yn.get(Xt.textures[Kn]);en.framebufferTextureLayer(en.FRAMEBUFFER,en.COLOR_ATTACHMENT0+Kn,jn.__webglTexture,cn,On)}}else if(Xt!==null&&cn!==0){let On=Yn.get(Xt.texture);en.framebufferTexture2D(en.FRAMEBUFFER,en.COLOR_ATTACHMENT0,en.TEXTURE_2D,On.__webglTexture,cn)}an=-1},this.readRenderTargetPixels=function(Xt,rn,cn,hn,on,En,Dn,kn=0){if(!(Xt&&Xt.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let On=Yn.get(Xt).__webglFramebuffer;if(Xt.isWebGLCubeRenderTarget&&Dn!==void 0)On=On[Dn];if(On){Gn.bindFramebuffer(en.FRAMEBUFFER,On);try{let Kn=Xt.textures[kn],{format:jn,type:Zn}=Kn;if(!ei.textureFormatReadable(jn)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ei.textureTypeReadable(Zn)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(rn>=0&&rn<=Xt.width-hn&&(cn>=0&&cn<=Xt.height-on)){if(Xt.textures.length>1)en.readBuffer(en.COLOR_ATTACHMENT0+kn);en.readPixels(rn,cn,hn,on,Xn.convert(jn),Xn.convert(Zn),En)}}finally{let Kn=tn!==null?Yn.get(tn).__webglFramebuffer:null;Gn.bindFramebuffer(en.FRAMEBUFFER,Kn)}}},this.readRenderTargetPixelsAsync=async function(Xt,rn,cn,hn,on,En,Dn,kn=0){if(!(Xt&&Xt.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let On=Yn.get(Xt).__webglFramebuffer;if(Xt.isWebGLCubeRenderTarget&&Dn!==void 0)On=On[Dn];if(On)if(rn>=0&&rn<=Xt.width-hn&&(cn>=0&&cn<=Xt.height-on)){Gn.bindFramebuffer(en.FRAMEBUFFER,On);let Kn=Xt.textures[kn],{format:jn,type:Zn}=Kn;if(!ei.textureFormatReadable(jn))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ei.textureTypeReadable(Zn))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let hi=en.createBuffer();if(en.bindBuffer(en.PIXEL_PACK_BUFFER,hi),en.bufferData(en.PIXEL_PACK_BUFFER,En.byteLength,en.STREAM_READ),Xt.textures.length>1)en.readBuffer(en.COLOR_ATTACHMENT0+kn);en.readPixels(rn,cn,hn,on,Xn.convert(jn),Xn.convert(Zn),0);let gi=tn!==null?Yn.get(tn).__webglFramebuffer:null;Gn.bindFramebuffer(en.FRAMEBUFFER,gi);let Ti=en.fenceSync(en.SYNC_GPU_COMMANDS_COMPLETE,0);return en.flush(),await ih(en,Ti,4),en.bindBuffer(en.PIXEL_PACK_BUFFER,hi),en.getBufferSubData(en.PIXEL_PACK_BUFFER,0,En),en.deleteBuffer(hi),en.deleteSync(Ti),En}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(Xt,rn=null,cn=0){let hn=Math.pow(2,-cn),on=Math.floor(Xt.image.width*hn),En=Math.floor(Xt.image.height*hn),Dn=rn!==null?rn.x:0,kn=rn!==null?rn.y:0;$n.setTexture2D(Xt,0),en.copyTexSubImage2D(en.TEXTURE_2D,cn,0,0,Dn,kn,on,En),Gn.unbindTexture()};let Qh=en.createFramebuffer(),jh=en.createFramebuffer();if(this.copyTextureToTexture=function(Xt,rn,cn=null,hn=null,on=0,En=null){if(En===null)if(on!==0)or("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),En=on,on=0;else En=0;let Dn,kn,On,Kn,jn,Zn,hi,gi,Ti,yi=Xt.isCompressedTexture?Xt.mipmaps[En]:Xt.image;if(cn!==null)Dn=cn.max.x-cn.min.x,kn=cn.max.y-cn.min.y,On=cn.isBox3?cn.max.z-cn.min.z:1,Kn=cn.min.x,jn=cn.min.y,Zn=cn.isBox3?cn.min.z:0;else{let Zi=Math.pow(2,-on);if(Dn=Math.floor(yi.width*Zi),kn=Math.floor(yi.height*Zi),Xt.isDataArrayTexture)On=yi.depth;else if(Xt.isData3DTexture)On=Math.floor(yi.depth*Zi);else On=1;Kn=0,jn=0,Zn=0}if(hn!==null)hi=hn.x,gi=hn.y,Ti=hn.z;else hi=0,gi=0,Ti=0;let xi=Xn.convert(rn.format),Jn=Xn.convert(rn.type),bi;if(rn.isData3DTexture)$n.setTexture3D(rn,0),bi=en.TEXTURE_3D;else if(rn.isDataArrayTexture||rn.isCompressedArrayTexture)$n.setTexture2DArray(rn,0),bi=en.TEXTURE_2D_ARRAY;else $n.setTexture2D(rn,0),bi=en.TEXTURE_2D;en.pixelStorei(en.UNPACK_FLIP_Y_WEBGL,rn.flipY),en.pixelStorei(en.UNPACK_PREMULTIPLY_ALPHA_WEBGL,rn.premultiplyAlpha),en.pixelStorei(en.UNPACK_ALIGNMENT,rn.unpackAlignment);let fi=en.getParameter(en.UNPACK_ROW_LENGTH),Hi=en.getParameter(en.UNPACK_IMAGE_HEIGHT),ks=en.getParameter(en.UNPACK_SKIP_PIXELS),Gi=en.getParameter(en.UNPACK_SKIP_ROWS),mr=en.getParameter(en.UNPACK_SKIP_IMAGES);en.pixelStorei(en.UNPACK_ROW_LENGTH,yi.width),en.pixelStorei(en.UNPACK_IMAGE_HEIGHT,yi.height),en.pixelStorei(en.UNPACK_SKIP_PIXELS,Kn),en.pixelStorei(en.UNPACK_SKIP_ROWS,jn),en.pixelStorei(en.UNPACK_SKIP_IMAGES,Zn);let Ei=Xt.isDataArrayTexture||Xt.isData3DTexture,Yi=rn.isDataArrayTexture||rn.isData3DTexture;if(Xt.isDepthTexture){let Zi=Yn.get(Xt),Bi=Yn.get(rn),ki=Yn.get(Zi.__renderTarget),Ha=Yn.get(Bi.__renderTarget);Gn.bindFramebuffer(en.READ_FRAMEBUFFER,ki.__webglFramebuffer),Gn.bindFramebuffer(en.DRAW_FRAMEBUFFER,Ha.__webglFramebuffer);for(let As=0;As<On;As++){if(Ei)en.framebufferTextureLayer(en.READ_FRAMEBUFFER,en.COLOR_ATTACHMENT0,Yn.get(Xt).__webglTexture,on,Zn+As),en.framebufferTextureLayer(en.DRAW_FRAMEBUFFER,en.COLOR_ATTACHMENT0,Yn.get(rn).__webglTexture,En,Ti+As);en.blitFramebuffer(Kn,jn,Dn,kn,hi,gi,Dn,kn,en.DEPTH_BUFFER_BIT,en.NEAREST)}Gn.bindFramebuffer(en.READ_FRAMEBUFFER,null),Gn.bindFramebuffer(en.DRAW_FRAMEBUFFER,null)}else if(on!==0||Xt.isRenderTargetTexture||Yn.has(Xt)){let Zi=Yn.get(Xt),Bi=Yn.get(rn);Gn.bindFramebuffer(en.READ_FRAMEBUFFER,Qh),Gn.bindFramebuffer(en.DRAW_FRAMEBUFFER,jh);for(let ki=0;ki<On;ki++){if(Ei)en.framebufferTextureLayer(en.READ_FRAMEBUFFER,en.COLOR_ATTACHMENT0,Zi.__webglTexture,on,Zn+ki);else en.framebufferTexture2D(en.READ_FRAMEBUFFER,en.COLOR_ATTACHMENT0,en.TEXTURE_2D,Zi.__webglTexture,on);if(Yi)en.framebufferTextureLayer(en.DRAW_FRAMEBUFFER,en.COLOR_ATTACHMENT0,Bi.__webglTexture,En,Ti+ki);else en.framebufferTexture2D(en.DRAW_FRAMEBUFFER,en.COLOR_ATTACHMENT0,en.TEXTURE_2D,Bi.__webglTexture,En);if(on!==0)en.blitFramebuffer(Kn,jn,Dn,kn,hi,gi,Dn,kn,en.COLOR_BUFFER_BIT,en.NEAREST);else if(Yi)en.copyTexSubImage3D(bi,En,hi,gi,Ti+ki,Kn,jn,Dn,kn);else en.copyTexSubImage2D(bi,En,hi,gi,Kn,jn,Dn,kn)}Gn.bindFramebuffer(en.READ_FRAMEBUFFER,null),Gn.bindFramebuffer(en.DRAW_FRAMEBUFFER,null)}else if(Yi)if(Xt.isDataTexture||Xt.isData3DTexture)en.texSubImage3D(bi,En,hi,gi,Ti,Dn,kn,On,xi,Jn,yi.data);else if(rn.isCompressedArrayTexture)en.compressedTexSubImage3D(bi,En,hi,gi,Ti,Dn,kn,On,xi,yi.data);else en.texSubImage3D(bi,En,hi,gi,Ti,Dn,kn,On,xi,Jn,yi);else if(Xt.isDataTexture)en.texSubImage2D(en.TEXTURE_2D,En,hi,gi,Dn,kn,xi,Jn,yi.data);else if(Xt.isCompressedTexture)en.compressedTexSubImage2D(en.TEXTURE_2D,En,hi,gi,yi.width,yi.height,xi,yi.data);else en.texSubImage2D(en.TEXTURE_2D,En,hi,gi,Dn,kn,xi,Jn,yi);if(en.pixelStorei(en.UNPACK_ROW_LENGTH,fi),en.pixelStorei(en.UNPACK_IMAGE_HEIGHT,Hi),en.pixelStorei(en.UNPACK_SKIP_PIXELS,ks),en.pixelStorei(en.UNPACK_SKIP_ROWS,Gi),en.pixelStorei(en.UNPACK_SKIP_IMAGES,mr),En===0&&rn.generateMipmaps)en.generateMipmap(bi);Gn.unbindTexture()},this.initRenderTarget=function(Xt){if(Yn.get(Xt).__webglFramebuffer===void 0)$n.setupRenderTarget(Xt)},this.initTexture=function(Xt){if(Xt.isCubeTexture)$n.setTextureCube(Xt,0);else if(Xt.isData3DTexture)$n.setTexture3D(Xt,0);else if(Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)$n.setTexture2DArray(Xt,0);else $n.setTexture2D(Xt,0);Gn.unbindTexture()},this.resetState=function(){sn=0,Qt=0,tn=null,Gn.reset(),qn.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qo}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(_t){this._outputColorSpace=_t;let Mt=this.getContext();Mt.drawingBufferColorSpace=l._getDrawingBufferColorSpace(_t),Mt.unpackColorSpace=l._getUnpackColorSpace()}}
export{$e,oe,P,E,_e,q,Me,ae,Y,rt,lt,N,pe,fe,C,Te,F,c,T,x,ze,Qe,Ie,k,se,re,me,le,ge,Re,Ve,Ae,ke,We,Be,Pe,ce,ye,be,qe,Ye,Xe,Ke,je,St,ct,Et,Je,De,Z,p,_,Ct,o,X,e,l,S,d,K,Ze,z,O,r,g,n,L,i,ve,b,f,y,t,G,dt,Q,v,a,Le,et,Ne,de,Fe,tt,ut,nt,we,it,xe,I,j,ot,Oe,ht,pt,U,V,Se,ft,mt,M,at,D,m,R,st,Ge,w,u,h,s,B,ue,te,ne,ie,gt,H,J,At,Ee,yt,bt,W,Ue,ee,vt,he,wt,A,He,Ce,xt};
