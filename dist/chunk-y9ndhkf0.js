var lc="180";var cc=0,go=1,hc=2;var _o=1,Ze=2,Qi=3,Z=0,B=1,x=2,xs=0,Ar=1,De=2,xo=3,vo=4,uc=5,rr=100,dc=101,fc=102,pc=103,mc=104,gc=200,_c=201,xc=202,vc=203,yc=204,Mc=205,Sc=206,bc=207,Ec=208,Tc=209,Ac=210,wc=211,Rc=212,Cc=213,Ic=214,pa=0,ma=1,ga=2,wr=3,_a=4,xa=5,va=6,ya=7,Pc=0,Lc=1,Dc=2,hs=0,Uc=1,Nc=2,Fc=3,Le=4,Oc=5,Bc=6,zc=7;var ar=301,Cs=302,ee=303,Ma=304,Rr=306,V=1000,et=1001,tt=1002,L=1003,le=1004;var ce=1005;var E=1006,Ee=1007;var N=1008;var c=1009,kc=1010,Hc=1011,Cr=1012,yo=1013,or=1014,_=1015,C=1016,Mo=1017,So=1018,lr=1020,Ne=35902,Fe=35899,Gc=1021,we=1022,I=1023,Sa=1026,Ir=1027,te=1028,bo=1029,ne=1030,Eo=1031;var To=1033,de=33776,ie=33777,he=33778,Se=33779,Oe=35840,Ao=35841,ue=35842,xe=35843,Ue=36196,_e=37492,Ce=37496,se=37808,wo=37809,Ro=37810,Co=37811,pe=37812,Io=37813,Po=37814,Lo=37815,Do=37816,Uo=37817,No=37818,Fo=37819,Oo=37820,Bo=37821,fe=36492,zo=36494,Ge=36495,He=36283,ze=36284,Qe=36285,$e=36286;var mt=2300,nt=2301;var gt=0,Ve=1,Me=2;var Vc=3201;var Wc=0,Xc=1,W="",h="srgb",w="srgb-linear",ko="linear",di="srgb";var qc=512,Yc=513,Zc=514,Ho=515,Jc=516,$c=517,Kc=518,Qc=519;var Go="300 es",Vo=2000;class vs{addEventListener(_t,xt){if(this._listeners===void 0)this._listeners={};let vt=this._listeners;if(vt[_t]===void 0)vt[_t]=[];if(vt[_t].indexOf(xt)===-1)vt[_t].push(xt)}hasEventListener(_t,xt){let vt=this._listeners;if(vt===void 0)return!1;return vt[_t]!==void 0&&vt[_t].indexOf(xt)!==-1}removeEventListener(_t,xt){let vt=this._listeners;if(vt===void 0)return;let yt=vt[_t];if(yt!==void 0){let Mt=yt.indexOf(xt);if(Mt!==-1)yt.splice(Mt,1)}}dispatchEvent(_t){let xt=this._listeners;if(xt===void 0)return;let vt=xt[_t.type];if(vt!==void 0){_t.target=this;let yt=vt.slice(0);for(let Mt=0,St=yt.length;Mt<St;Mt++)yt[Mt].call(this,_t);_t.target=null}}}var Ri=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sl=1234567,Er=Math.PI/180,Rs=180/Math.PI;function Yi(){let _t=Math.random()*4294967295|0,xt=Math.random()*4294967295|0,vt=Math.random()*4294967295|0,yt=Math.random()*4294967295|0;return(Ri[_t&255]+Ri[_t>>8&255]+Ri[_t>>16&255]+Ri[_t>>24&255]+"-"+Ri[xt&255]+Ri[xt>>8&255]+"-"+Ri[xt>>16&15|64]+Ri[xt>>24&255]+"-"+Ri[vt&63|128]+Ri[vt>>8&255]+"-"+Ri[vt>>16&255]+Ri[vt>>24&255]+Ri[yt&255]+Ri[yt>>8&255]+Ri[yt>>16&255]+Ri[yt>>24&255]).toLowerCase()}function ei(_t,xt,vt){return Math.max(xt,Math.min(vt,_t))}function Wo(_t,xt){return(_t%xt+xt)%xt}function Qh(_t,xt,vt,yt,Mt){return yt+(_t-xt)*(Mt-yt)/(vt-xt)}function jh(_t,xt,vt){if(_t!==xt)return(vt-_t)/(xt-_t);else return 0}function Tr(_t,xt,vt){return(1-vt)*_t+vt*xt}function tu(_t,xt,vt,yt){return Tr(_t,xt,1-Math.exp(-vt*yt))}function eu(_t,xt=1){return xt-Math.abs(Wo(_t,xt*2)-xt)}function nu(_t,xt,vt){if(_t<=xt)return 0;if(_t>=vt)return 1;return _t=(_t-xt)/(vt-xt),_t*_t*(3-2*_t)}function iu(_t,xt,vt){if(_t<=xt)return 0;if(_t>=vt)return 1;return _t=(_t-xt)/(vt-xt),_t*_t*_t*(_t*(_t*6-15)+10)}function su(_t,xt){return _t+Math.floor(Math.random()*(xt-_t+1))}function ru(_t,xt){return _t+Math.random()*(xt-_t)}function au(_t){return _t*(0.5-Math.random())}function ou(_t){if(_t!==void 0)Sl=_t;let xt=Sl+=1831565813;return xt=Math.imul(xt^xt>>>15,xt|1),xt^=xt+Math.imul(xt^xt>>>7,xt|61),((xt^xt>>>14)>>>0)/4294967296}function lu(_t){return _t*Er}function cu(_t){return _t*Rs}function hu(_t){return(_t&_t-1)===0&&_t!==0}function uu(_t){return Math.pow(2,Math.ceil(Math.log(_t)/Math.LN2))}function du(_t){return Math.pow(2,Math.floor(Math.log(_t)/Math.LN2))}function fu(_t,xt,vt,yt,Mt){let{cos:St,sin:bt}=Math,Et=St(vt/2),Tt=bt(vt/2),wt=St((xt+yt)/2),Rt=bt((xt+yt)/2),Ct=St((xt-yt)/2),It=bt((xt-yt)/2),Dt=St((yt-xt)/2),Ft=bt((yt-xt)/2);switch(Mt){case"XYX":_t.set(Et*Rt,Tt*Ct,Tt*It,Et*wt);break;case"YZY":_t.set(Tt*It,Et*Rt,Tt*Ct,Et*wt);break;case"ZXZ":_t.set(Tt*Ct,Tt*It,Et*Rt,Et*wt);break;case"XZX":_t.set(Et*Rt,Tt*Ft,Tt*Dt,Et*wt);break;case"YXY":_t.set(Tt*Dt,Et*Rt,Tt*Ft,Et*wt);break;case"ZYZ":_t.set(Tt*Ft,Tt*Dt,Et*Rt,Et*wt);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+Mt)}}function qi(_t,xt){switch(xt.constructor){case Float32Array:return _t;case Uint32Array:return _t/4294967295;case Uint16Array:return _t/65535;case Uint8Array:return _t/255;case Int32Array:return Math.max(_t/2147483647,-1);case Int16Array:return Math.max(_t/32767,-1);case Int8Array:return Math.max(_t/127,-1);default:throw Error("Invalid component type.")}}function oi(_t,xt){switch(xt.constructor){case Float32Array:return _t;case Uint32Array:return Math.round(_t*4294967295);case Uint16Array:return Math.round(_t*65535);case Uint8Array:return Math.round(_t*255);case Int32Array:return Math.round(_t*2147483647);case Int16Array:return Math.round(_t*32767);case Int8Array:return Math.round(_t*127);default:throw Error("Invalid component type.")}}var At={DEG2RAD:Er,RAD2DEG:Rs,generateUUID:Yi,clamp:ei,euclideanModulo:Wo,mapLinear:Qh,inverseLerp:jh,lerp:Tr,damp:tu,pingpong:eu,smoothstep:nu,smootherstep:iu,randInt:su,randFloat:ru,randFloatSpread:au,seededRandom:ou,degToRad:lu,radToDeg:cu,isPowerOfTwo:hu,ceilPowerOfTwo:uu,floorPowerOfTwo:du,setQuaternionFromProperEuler:fu,normalize:oi,denormalize:qi};class i{constructor(_t=0,xt=0){i.prototype.isVector2=!0,this.x=_t,this.y=xt}get width(){return this.x}set width(_t){this.x=_t}get height(){return this.y}set height(_t){this.y=_t}set(_t,xt){return this.x=_t,this.y=xt,this}setScalar(_t){return this.x=_t,this.y=_t,this}setX(_t){return this.x=_t,this}setY(_t){return this.y=_t,this}setComponent(_t,xt){switch(_t){case 0:this.x=xt;break;case 1:this.y=xt;break;default:throw Error("index is out of range: "+_t)}return this}getComponent(_t){switch(_t){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+_t)}}clone(){return new this.constructor(this.x,this.y)}copy(_t){return this.x=_t.x,this.y=_t.y,this}add(_t){return this.x+=_t.x,this.y+=_t.y,this}addScalar(_t){return this.x+=_t,this.y+=_t,this}addVectors(_t,xt){return this.x=_t.x+xt.x,this.y=_t.y+xt.y,this}addScaledVector(_t,xt){return this.x+=_t.x*xt,this.y+=_t.y*xt,this}sub(_t){return this.x-=_t.x,this.y-=_t.y,this}subScalar(_t){return this.x-=_t,this.y-=_t,this}subVectors(_t,xt){return this.x=_t.x-xt.x,this.y=_t.y-xt.y,this}multiply(_t){return this.x*=_t.x,this.y*=_t.y,this}multiplyScalar(_t){return this.x*=_t,this.y*=_t,this}divide(_t){return this.x/=_t.x,this.y/=_t.y,this}divideScalar(_t){return this.multiplyScalar(1/_t)}applyMatrix3(_t){let xt=this.x,vt=this.y,yt=_t.elements;return this.x=yt[0]*xt+yt[3]*vt+yt[6],this.y=yt[1]*xt+yt[4]*vt+yt[7],this}min(_t){return this.x=Math.min(this.x,_t.x),this.y=Math.min(this.y,_t.y),this}max(_t){return this.x=Math.max(this.x,_t.x),this.y=Math.max(this.y,_t.y),this}clamp(_t,xt){return this.x=ei(this.x,_t.x,xt.x),this.y=ei(this.y,_t.y,xt.y),this}clampScalar(_t,xt){return this.x=ei(this.x,_t,xt),this.y=ei(this.y,_t,xt),this}clampLength(_t,xt){let vt=this.length();return this.divideScalar(vt||1).multiplyScalar(ei(vt,_t,xt))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(_t){return this.x*_t.x+this.y*_t.y}cross(_t){return this.x*_t.y-this.y*_t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(_t){let xt=Math.sqrt(this.lengthSq()*_t.lengthSq());if(xt===0)return Math.PI/2;let vt=this.dot(_t)/xt;return Math.acos(ei(vt,-1,1))}distanceTo(_t){return Math.sqrt(this.distanceToSquared(_t))}distanceToSquared(_t){let xt=this.x-_t.x,vt=this.y-_t.y;return xt*xt+vt*vt}manhattanDistanceTo(_t){return Math.abs(this.x-_t.x)+Math.abs(this.y-_t.y)}setLength(_t){return this.normalize().multiplyScalar(_t)}lerp(_t,xt){return this.x+=(_t.x-this.x)*xt,this.y+=(_t.y-this.y)*xt,this}lerpVectors(_t,xt,vt){return this.x=_t.x+(xt.x-_t.x)*vt,this.y=_t.y+(xt.y-_t.y)*vt,this}equals(_t){return _t.x===this.x&&_t.y===this.y}fromArray(_t,xt=0){return this.x=_t[xt],this.y=_t[xt+1],this}toArray(_t=[],xt=0){return _t[xt]=this.x,_t[xt+1]=this.y,_t}fromBufferAttribute(_t,xt){return this.x=_t.getX(xt),this.y=_t.getY(xt),this}rotateAround(_t,xt){let vt=Math.cos(xt),yt=Math.sin(xt),Mt=this.x-_t.x,St=this.y-_t.y;return this.x=Mt*vt-St*yt+_t.x,this.y=Mt*yt+St*vt+_t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class H{constructor(_t=0,xt=0,vt=0,yt=1){this.isQuaternion=!0,this._x=_t,this._y=xt,this._z=vt,this._w=yt}static slerpFlat(_t,xt,vt,yt,Mt,St,bt){let Et=vt[yt+0],Tt=vt[yt+1],wt=vt[yt+2],Rt=vt[yt+3],Ct=Mt[St+0],It=Mt[St+1],Dt=Mt[St+2],Ft=Mt[St+3];if(bt===0){_t[xt+0]=Et,_t[xt+1]=Tt,_t[xt+2]=wt,_t[xt+3]=Rt;return}if(bt===1){_t[xt+0]=Ct,_t[xt+1]=It,_t[xt+2]=Dt,_t[xt+3]=Ft;return}if(Rt!==Ft||Et!==Ct||Tt!==It||wt!==Dt){let Bt=1-bt,Lt=Et*Ct+Tt*It+wt*Dt+Rt*Ft,Pt=Lt>=0?1:-1,Gt=1-Lt*Lt;if(Gt>Number.EPSILON){let Vt=Math.sqrt(Gt),Jt=Math.atan2(Vt,Lt*Pt);Bt=Math.sin(Bt*Jt)/Vt,bt=Math.sin(bt*Jt)/Vt}let Ot=bt*Pt;if(Et=Et*Bt+Ct*Ot,Tt=Tt*Bt+It*Ot,wt=wt*Bt+Dt*Ot,Rt=Rt*Bt+Ft*Ot,Bt===1-bt){let Vt=1/Math.sqrt(Et*Et+Tt*Tt+wt*wt+Rt*Rt);Et*=Vt,Tt*=Vt,wt*=Vt,Rt*=Vt}}_t[xt]=Et,_t[xt+1]=Tt,_t[xt+2]=wt,_t[xt+3]=Rt}static multiplyQuaternionsFlat(_t,xt,vt,yt,Mt,St){let bt=vt[yt],Et=vt[yt+1],Tt=vt[yt+2],wt=vt[yt+3],Rt=Mt[St],Ct=Mt[St+1],It=Mt[St+2],Dt=Mt[St+3];return _t[xt]=bt*Dt+wt*Rt+Et*It-Tt*Ct,_t[xt+1]=Et*Dt+wt*Ct+Tt*Rt-bt*It,_t[xt+2]=Tt*Dt+wt*It+bt*Ct-Et*Rt,_t[xt+3]=wt*Dt-bt*Rt-Et*Ct-Tt*It,_t}get x(){return this._x}set x(_t){this._x=_t,this._onChangeCallback()}get y(){return this._y}set y(_t){this._y=_t,this._onChangeCallback()}get z(){return this._z}set z(_t){this._z=_t,this._onChangeCallback()}get w(){return this._w}set w(_t){this._w=_t,this._onChangeCallback()}set(_t,xt,vt,yt){return this._x=_t,this._y=xt,this._z=vt,this._w=yt,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(_t){return this._x=_t.x,this._y=_t.y,this._z=_t.z,this._w=_t.w,this._onChangeCallback(),this}setFromEuler(_t,xt=!0){let{_x:vt,_y:yt,_z:Mt,_order:St}=_t,{cos:bt,sin:Et}=Math,Tt=bt(vt/2),wt=bt(yt/2),Rt=bt(Mt/2),Ct=Et(vt/2),It=Et(yt/2),Dt=Et(Mt/2);switch(St){case"XYZ":this._x=Ct*wt*Rt+Tt*It*Dt,this._y=Tt*It*Rt-Ct*wt*Dt,this._z=Tt*wt*Dt+Ct*It*Rt,this._w=Tt*wt*Rt-Ct*It*Dt;break;case"YXZ":this._x=Ct*wt*Rt+Tt*It*Dt,this._y=Tt*It*Rt-Ct*wt*Dt,this._z=Tt*wt*Dt-Ct*It*Rt,this._w=Tt*wt*Rt+Ct*It*Dt;break;case"ZXY":this._x=Ct*wt*Rt-Tt*It*Dt,this._y=Tt*It*Rt+Ct*wt*Dt,this._z=Tt*wt*Dt+Ct*It*Rt,this._w=Tt*wt*Rt-Ct*It*Dt;break;case"ZYX":this._x=Ct*wt*Rt-Tt*It*Dt,this._y=Tt*It*Rt+Ct*wt*Dt,this._z=Tt*wt*Dt-Ct*It*Rt,this._w=Tt*wt*Rt+Ct*It*Dt;break;case"YZX":this._x=Ct*wt*Rt+Tt*It*Dt,this._y=Tt*It*Rt+Ct*wt*Dt,this._z=Tt*wt*Dt-Ct*It*Rt,this._w=Tt*wt*Rt-Ct*It*Dt;break;case"XZY":this._x=Ct*wt*Rt-Tt*It*Dt,this._y=Tt*It*Rt-Ct*wt*Dt,this._z=Tt*wt*Dt+Ct*It*Rt,this._w=Tt*wt*Rt+Ct*It*Dt;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+St)}if(xt===!0)this._onChangeCallback();return this}setFromAxisAngle(_t,xt){let vt=xt/2,yt=Math.sin(vt);return this._x=_t.x*yt,this._y=_t.y*yt,this._z=_t.z*yt,this._w=Math.cos(vt),this._onChangeCallback(),this}setFromRotationMatrix(_t){let xt=_t.elements,vt=xt[0],yt=xt[4],Mt=xt[8],St=xt[1],bt=xt[5],Et=xt[9],Tt=xt[2],wt=xt[6],Rt=xt[10],Ct=vt+bt+Rt;if(Ct>0){let It=0.5/Math.sqrt(Ct+1);this._w=0.25/It,this._x=(wt-Et)*It,this._y=(Mt-Tt)*It,this._z=(St-yt)*It}else if(vt>bt&&vt>Rt){let It=2*Math.sqrt(1+vt-bt-Rt);this._w=(wt-Et)/It,this._x=0.25*It,this._y=(yt+St)/It,this._z=(Mt+Tt)/It}else if(bt>Rt){let It=2*Math.sqrt(1+bt-vt-Rt);this._w=(Mt-Tt)/It,this._x=(yt+St)/It,this._y=0.25*It,this._z=(Et+wt)/It}else{let It=2*Math.sqrt(1+Rt-vt-bt);this._w=(St-yt)/It,this._x=(Mt+Tt)/It,this._y=(Et+wt)/It,this._z=0.25*It}return this._onChangeCallback(),this}setFromUnitVectors(_t,xt){let vt=_t.dot(xt)+1;if(vt<0.00000001)if(vt=0,Math.abs(_t.x)>Math.abs(_t.z))this._x=-_t.y,this._y=_t.x,this._z=0,this._w=vt;else this._x=0,this._y=-_t.z,this._z=_t.y,this._w=vt;else this._x=_t.y*xt.z-_t.z*xt.y,this._y=_t.z*xt.x-_t.x*xt.z,this._z=_t.x*xt.y-_t.y*xt.x,this._w=vt;return this.normalize()}angleTo(_t){return 2*Math.acos(Math.abs(ei(this.dot(_t),-1,1)))}rotateTowards(_t,xt){let vt=this.angleTo(_t);if(vt===0)return this;let yt=Math.min(1,xt/vt);return this.slerp(_t,yt),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(_t){return this._x*_t._x+this._y*_t._y+this._z*_t._z+this._w*_t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let _t=this.length();if(_t===0)this._x=0,this._y=0,this._z=0,this._w=1;else _t=1/_t,this._x=this._x*_t,this._y=this._y*_t,this._z=this._z*_t,this._w=this._w*_t;return this._onChangeCallback(),this}multiply(_t){return this.multiplyQuaternions(this,_t)}premultiply(_t){return this.multiplyQuaternions(_t,this)}multiplyQuaternions(_t,xt){let{_x:vt,_y:yt,_z:Mt,_w:St}=_t,{_x:bt,_y:Et,_z:Tt,_w:wt}=xt;return this._x=vt*wt+St*bt+yt*Tt-Mt*Et,this._y=yt*wt+St*Et+Mt*bt-vt*Tt,this._z=Mt*wt+St*Tt+vt*Et-yt*bt,this._w=St*wt-vt*bt-yt*Et-Mt*Tt,this._onChangeCallback(),this}slerp(_t,xt){if(xt===0)return this;if(xt===1)return this.copy(_t);let vt=this._x,yt=this._y,Mt=this._z,St=this._w,bt=St*_t._w+vt*_t._x+yt*_t._y+Mt*_t._z;if(bt<0)this._w=-_t._w,this._x=-_t._x,this._y=-_t._y,this._z=-_t._z,bt=-bt;else this.copy(_t);if(bt>=1)return this._w=St,this._x=vt,this._y=yt,this._z=Mt,this;let Et=1-bt*bt;if(Et<=Number.EPSILON){let It=1-xt;return this._w=It*St+xt*this._w,this._x=It*vt+xt*this._x,this._y=It*yt+xt*this._y,this._z=It*Mt+xt*this._z,this.normalize(),this}let Tt=Math.sqrt(Et),wt=Math.atan2(Tt,bt),Rt=Math.sin((1-xt)*wt)/Tt,Ct=Math.sin(xt*wt)/Tt;return this._w=St*Rt+this._w*Ct,this._x=vt*Rt+this._x*Ct,this._y=yt*Rt+this._y*Ct,this._z=Mt*Rt+this._z*Ct,this._onChangeCallback(),this}slerpQuaternions(_t,xt,vt){return this.copy(_t).slerp(xt,vt)}random(){let _t=2*Math.PI*Math.random(),xt=2*Math.PI*Math.random(),vt=Math.random(),yt=Math.sqrt(1-vt),Mt=Math.sqrt(vt);return this.set(yt*Math.sin(_t),yt*Math.cos(_t),Mt*Math.sin(xt),Mt*Math.cos(xt))}equals(_t){return _t._x===this._x&&_t._y===this._y&&_t._z===this._z&&_t._w===this._w}fromArray(_t,xt=0){return this._x=_t[xt],this._y=_t[xt+1],this._z=_t[xt+2],this._w=_t[xt+3],this._onChangeCallback(),this}toArray(_t=[],xt=0){return _t[xt]=this._x,_t[xt+1]=this._y,_t[xt+2]=this._z,_t[xt+3]=this._w,_t}fromBufferAttribute(_t,xt){return this._x=_t.getX(xt),this._y=_t.getY(xt),this._z=_t.getZ(xt),this._w=_t.getW(xt),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(_t){return this._onChangeCallback=_t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class e{constructor(_t=0,xt=0,vt=0){e.prototype.isVector3=!0,this.x=_t,this.y=xt,this.z=vt}set(_t,xt,vt){if(vt===void 0)vt=this.z;return this.x=_t,this.y=xt,this.z=vt,this}setScalar(_t){return this.x=_t,this.y=_t,this.z=_t,this}setX(_t){return this.x=_t,this}setY(_t){return this.y=_t,this}setZ(_t){return this.z=_t,this}setComponent(_t,xt){switch(_t){case 0:this.x=xt;break;case 1:this.y=xt;break;case 2:this.z=xt;break;default:throw Error("index is out of range: "+_t)}return this}getComponent(_t){switch(_t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+_t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(_t){return this.x=_t.x,this.y=_t.y,this.z=_t.z,this}add(_t){return this.x+=_t.x,this.y+=_t.y,this.z+=_t.z,this}addScalar(_t){return this.x+=_t,this.y+=_t,this.z+=_t,this}addVectors(_t,xt){return this.x=_t.x+xt.x,this.y=_t.y+xt.y,this.z=_t.z+xt.z,this}addScaledVector(_t,xt){return this.x+=_t.x*xt,this.y+=_t.y*xt,this.z+=_t.z*xt,this}sub(_t){return this.x-=_t.x,this.y-=_t.y,this.z-=_t.z,this}subScalar(_t){return this.x-=_t,this.y-=_t,this.z-=_t,this}subVectors(_t,xt){return this.x=_t.x-xt.x,this.y=_t.y-xt.y,this.z=_t.z-xt.z,this}multiply(_t){return this.x*=_t.x,this.y*=_t.y,this.z*=_t.z,this}multiplyScalar(_t){return this.x*=_t,this.y*=_t,this.z*=_t,this}multiplyVectors(_t,xt){return this.x=_t.x*xt.x,this.y=_t.y*xt.y,this.z=_t.z*xt.z,this}applyEuler(_t){return this.applyQuaternion(bl.setFromEuler(_t))}applyAxisAngle(_t,xt){return this.applyQuaternion(bl.setFromAxisAngle(_t,xt))}applyMatrix3(_t){let xt=this.x,vt=this.y,yt=this.z,Mt=_t.elements;return this.x=Mt[0]*xt+Mt[3]*vt+Mt[6]*yt,this.y=Mt[1]*xt+Mt[4]*vt+Mt[7]*yt,this.z=Mt[2]*xt+Mt[5]*vt+Mt[8]*yt,this}applyNormalMatrix(_t){return this.applyMatrix3(_t).normalize()}applyMatrix4(_t){let xt=this.x,vt=this.y,yt=this.z,Mt=_t.elements,St=1/(Mt[3]*xt+Mt[7]*vt+Mt[11]*yt+Mt[15]);return this.x=(Mt[0]*xt+Mt[4]*vt+Mt[8]*yt+Mt[12])*St,this.y=(Mt[1]*xt+Mt[5]*vt+Mt[9]*yt+Mt[13])*St,this.z=(Mt[2]*xt+Mt[6]*vt+Mt[10]*yt+Mt[14])*St,this}applyQuaternion(_t){let xt=this.x,vt=this.y,yt=this.z,{x:Mt,y:St,z:bt,w:Et}=_t,Tt=2*(St*yt-bt*vt),wt=2*(bt*xt-Mt*yt),Rt=2*(Mt*vt-St*xt);return this.x=xt+Et*Tt+St*Rt-bt*wt,this.y=vt+Et*wt+bt*Tt-Mt*Rt,this.z=yt+Et*Rt+Mt*wt-St*Tt,this}project(_t){return this.applyMatrix4(_t.matrixWorldInverse).applyMatrix4(_t.projectionMatrix)}unproject(_t){return this.applyMatrix4(_t.projectionMatrixInverse).applyMatrix4(_t.matrixWorld)}transformDirection(_t){let xt=this.x,vt=this.y,yt=this.z,Mt=_t.elements;return this.x=Mt[0]*xt+Mt[4]*vt+Mt[8]*yt,this.y=Mt[1]*xt+Mt[5]*vt+Mt[9]*yt,this.z=Mt[2]*xt+Mt[6]*vt+Mt[10]*yt,this.normalize()}divide(_t){return this.x/=_t.x,this.y/=_t.y,this.z/=_t.z,this}divideScalar(_t){return this.multiplyScalar(1/_t)}min(_t){return this.x=Math.min(this.x,_t.x),this.y=Math.min(this.y,_t.y),this.z=Math.min(this.z,_t.z),this}max(_t){return this.x=Math.max(this.x,_t.x),this.y=Math.max(this.y,_t.y),this.z=Math.max(this.z,_t.z),this}clamp(_t,xt){return this.x=ei(this.x,_t.x,xt.x),this.y=ei(this.y,_t.y,xt.y),this.z=ei(this.z,_t.z,xt.z),this}clampScalar(_t,xt){return this.x=ei(this.x,_t,xt),this.y=ei(this.y,_t,xt),this.z=ei(this.z,_t,xt),this}clampLength(_t,xt){let vt=this.length();return this.divideScalar(vt||1).multiplyScalar(ei(vt,_t,xt))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(_t){return this.x*_t.x+this.y*_t.y+this.z*_t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(_t){return this.normalize().multiplyScalar(_t)}lerp(_t,xt){return this.x+=(_t.x-this.x)*xt,this.y+=(_t.y-this.y)*xt,this.z+=(_t.z-this.z)*xt,this}lerpVectors(_t,xt,vt){return this.x=_t.x+(xt.x-_t.x)*vt,this.y=_t.y+(xt.y-_t.y)*vt,this.z=_t.z+(xt.z-_t.z)*vt,this}cross(_t){return this.crossVectors(this,_t)}crossVectors(_t,xt){let{x:vt,y:yt,z:Mt}=_t,{x:St,y:bt,z:Et}=xt;return this.x=yt*Et-Mt*bt,this.y=Mt*St-vt*Et,this.z=vt*bt-yt*St,this}projectOnVector(_t){let xt=_t.lengthSq();if(xt===0)return this.set(0,0,0);let vt=_t.dot(this)/xt;return this.copy(_t).multiplyScalar(vt)}projectOnPlane(_t){return za.copy(this).projectOnVector(_t),this.sub(za)}reflect(_t){return this.sub(za.copy(_t).multiplyScalar(2*this.dot(_t)))}angleTo(_t){let xt=Math.sqrt(this.lengthSq()*_t.lengthSq());if(xt===0)return Math.PI/2;let vt=this.dot(_t)/xt;return Math.acos(ei(vt,-1,1))}distanceTo(_t){return Math.sqrt(this.distanceToSquared(_t))}distanceToSquared(_t){let xt=this.x-_t.x,vt=this.y-_t.y,yt=this.z-_t.z;return xt*xt+vt*vt+yt*yt}manhattanDistanceTo(_t){return Math.abs(this.x-_t.x)+Math.abs(this.y-_t.y)+Math.abs(this.z-_t.z)}setFromSpherical(_t){return this.setFromSphericalCoords(_t.radius,_t.phi,_t.theta)}setFromSphericalCoords(_t,xt,vt){let yt=Math.sin(xt)*_t;return this.x=yt*Math.sin(vt),this.y=Math.cos(xt)*_t,this.z=yt*Math.cos(vt),this}setFromCylindrical(_t){return this.setFromCylindricalCoords(_t.radius,_t.theta,_t.y)}setFromCylindricalCoords(_t,xt,vt){return this.x=_t*Math.sin(xt),this.y=vt,this.z=_t*Math.cos(xt),this}setFromMatrixPosition(_t){let xt=_t.elements;return this.x=xt[12],this.y=xt[13],this.z=xt[14],this}setFromMatrixScale(_t){let xt=this.setFromMatrixColumn(_t,0).length(),vt=this.setFromMatrixColumn(_t,1).length(),yt=this.setFromMatrixColumn(_t,2).length();return this.x=xt,this.y=vt,this.z=yt,this}setFromMatrixColumn(_t,xt){return this.fromArray(_t.elements,xt*4)}setFromMatrix3Column(_t,xt){return this.fromArray(_t.elements,xt*3)}setFromEuler(_t){return this.x=_t._x,this.y=_t._y,this.z=_t._z,this}setFromColor(_t){return this.x=_t.r,this.y=_t.g,this.z=_t.b,this}equals(_t){return _t.x===this.x&&_t.y===this.y&&_t.z===this.z}fromArray(_t,xt=0){return this.x=_t[xt],this.y=_t[xt+1],this.z=_t[xt+2],this}toArray(_t=[],xt=0){return _t[xt]=this.x,_t[xt+1]=this.y,_t[xt+2]=this.z,_t}fromBufferAttribute(_t,xt){return this.x=_t.getX(xt),this.y=_t.getY(xt),this.z=_t.getZ(xt),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let _t=Math.random()*Math.PI*2,xt=Math.random()*2-1,vt=Math.sqrt(1-xt*xt);return this.x=vt*Math.cos(_t),this.y=xt,this.z=vt*Math.sin(_t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var za=new e,bl=new H;class Qn{constructor(_t,xt,vt,yt,Mt,St,bt,Et,Tt){if(Qn.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],_t!==void 0)this.set(_t,xt,vt,yt,Mt,St,bt,Et,Tt)}set(_t,xt,vt,yt,Mt,St,bt,Et,Tt){let wt=this.elements;return wt[0]=_t,wt[1]=yt,wt[2]=bt,wt[3]=xt,wt[4]=Mt,wt[5]=Et,wt[6]=vt,wt[7]=St,wt[8]=Tt,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(_t){let xt=this.elements,vt=_t.elements;return xt[0]=vt[0],xt[1]=vt[1],xt[2]=vt[2],xt[3]=vt[3],xt[4]=vt[4],xt[5]=vt[5],xt[6]=vt[6],xt[7]=vt[7],xt[8]=vt[8],this}extractBasis(_t,xt,vt){return _t.setFromMatrix3Column(this,0),xt.setFromMatrix3Column(this,1),vt.setFromMatrix3Column(this,2),this}setFromMatrix4(_t){let xt=_t.elements;return this.set(xt[0],xt[4],xt[8],xt[1],xt[5],xt[9],xt[2],xt[6],xt[10]),this}multiply(_t){return this.multiplyMatrices(this,_t)}premultiply(_t){return this.multiplyMatrices(_t,this)}multiplyMatrices(_t,xt){let vt=_t.elements,yt=xt.elements,Mt=this.elements,St=vt[0],bt=vt[3],Et=vt[6],Tt=vt[1],wt=vt[4],Rt=vt[7],Ct=vt[2],It=vt[5],Dt=vt[8],Ft=yt[0],Bt=yt[3],Lt=yt[6],Pt=yt[1],Gt=yt[4],Ot=yt[7],Vt=yt[2],Jt=yt[5],Wt=yt[8];return Mt[0]=St*Ft+bt*Pt+Et*Vt,Mt[3]=St*Bt+bt*Gt+Et*Jt,Mt[6]=St*Lt+bt*Ot+Et*Wt,Mt[1]=Tt*Ft+wt*Pt+Rt*Vt,Mt[4]=Tt*Bt+wt*Gt+Rt*Jt,Mt[7]=Tt*Lt+wt*Ot+Rt*Wt,Mt[2]=Ct*Ft+It*Pt+Dt*Vt,Mt[5]=Ct*Bt+It*Gt+Dt*Jt,Mt[8]=Ct*Lt+It*Ot+Dt*Wt,this}multiplyScalar(_t){let xt=this.elements;return xt[0]*=_t,xt[3]*=_t,xt[6]*=_t,xt[1]*=_t,xt[4]*=_t,xt[7]*=_t,xt[2]*=_t,xt[5]*=_t,xt[8]*=_t,this}determinant(){let _t=this.elements,xt=_t[0],vt=_t[1],yt=_t[2],Mt=_t[3],St=_t[4],bt=_t[5],Et=_t[6],Tt=_t[7],wt=_t[8];return xt*St*wt-xt*bt*Tt-vt*Mt*wt+vt*bt*Et+yt*Mt*Tt-yt*St*Et}invert(){let _t=this.elements,xt=_t[0],vt=_t[1],yt=_t[2],Mt=_t[3],St=_t[4],bt=_t[5],Et=_t[6],Tt=_t[7],wt=_t[8],Rt=wt*St-bt*Tt,Ct=bt*Et-wt*Mt,It=Tt*Mt-St*Et,Dt=xt*Rt+vt*Ct+yt*It;if(Dt===0)return this.set(0,0,0,0,0,0,0,0,0);let Ft=1/Dt;return _t[0]=Rt*Ft,_t[1]=(yt*Tt-wt*vt)*Ft,_t[2]=(bt*vt-yt*St)*Ft,_t[3]=Ct*Ft,_t[4]=(wt*xt-yt*Et)*Ft,_t[5]=(yt*Mt-bt*xt)*Ft,_t[6]=It*Ft,_t[7]=(vt*Et-Tt*xt)*Ft,_t[8]=(St*xt-vt*Mt)*Ft,this}transpose(){let _t,xt=this.elements;return _t=xt[1],xt[1]=xt[3],xt[3]=_t,_t=xt[2],xt[2]=xt[6],xt[6]=_t,_t=xt[5],xt[5]=xt[7],xt[7]=_t,this}getNormalMatrix(_t){return this.setFromMatrix4(_t).invert().transpose()}transposeIntoArray(_t){let xt=this.elements;return _t[0]=xt[0],_t[1]=xt[3],_t[2]=xt[6],_t[3]=xt[1],_t[4]=xt[4],_t[5]=xt[7],_t[6]=xt[2],_t[7]=xt[5],_t[8]=xt[8],this}setUvTransform(_t,xt,vt,yt,Mt,St,bt){let Et=Math.cos(Mt),Tt=Math.sin(Mt);return this.set(vt*Et,vt*Tt,-vt*(Et*St+Tt*bt)+St+_t,-yt*Tt,yt*Et,-yt*(-Tt*St+Et*bt)+bt+xt,0,0,1),this}scale(_t,xt){return this.premultiply(ka.makeScale(_t,xt)),this}rotate(_t){return this.premultiply(ka.makeRotation(-_t)),this}translate(_t,xt){return this.premultiply(ka.makeTranslation(_t,xt)),this}makeTranslation(_t,xt){if(_t.isVector2)this.set(1,0,_t.x,0,1,_t.y,0,0,1);else this.set(1,0,_t,0,1,xt,0,0,1);return this}makeRotation(_t){let xt=Math.cos(_t),vt=Math.sin(_t);return this.set(xt,-vt,0,vt,xt,0,0,0,1),this}makeScale(_t,xt){return this.set(_t,0,0,0,xt,0,0,0,1),this}equals(_t){let xt=this.elements,vt=_t.elements;for(let yt=0;yt<9;yt++)if(xt[yt]!==vt[yt])return!1;return!0}fromArray(_t,xt=0){for(let vt=0;vt<9;vt++)this.elements[vt]=_t[vt+xt];return this}toArray(_t=[],xt=0){let vt=this.elements;return _t[xt]=vt[0],_t[xt+1]=vt[1],_t[xt+2]=vt[2],_t[xt+3]=vt[3],_t[xt+4]=vt[4],_t[xt+5]=vt[5],_t[xt+6]=vt[6],_t[xt+7]=vt[7],_t[xt+8]=vt[8],_t}clone(){return new this.constructor().fromArray(this.elements)}}var ka=new Qn;function Xo(_t){for(let xt=_t.length-1;xt>=0;--xt)if(_t[xt]>=65535)return!0;return!1}function ir(_t){return document.createElementNS("http://www.w3.org/1999/xhtml",_t)}function jc(){let _t=ir("canvas");return _t.style.display="block",_t}var El={};function sr(_t){if(_t in El)return;El[_t]=!0,console.warn(_t)}function th(_t,xt,vt){return new Promise(function(yt,Mt){function St(){switch(_t.clientWaitSync(xt,_t.SYNC_FLUSH_COMMANDS_BIT,0)){case _t.WAIT_FAILED:Mt();break;case _t.TIMEOUT_EXPIRED:setTimeout(St,vt);break;default:yt()}}setTimeout(St,vt)})}var Tl=new Qn().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Al=new Qn().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function pu(){let _t={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(Mt,St,bt){if(this.enabled===!1||St===bt||!St||!bt)return Mt;if(this.spaces[St].transfer==="srgb")Mt.r=cs(Mt.r),Mt.g=cs(Mt.g),Mt.b=cs(Mt.b);if(this.spaces[St].primaries!==this.spaces[bt].primaries)Mt.applyMatrix3(this.spaces[St].toXYZ),Mt.applyMatrix3(this.spaces[bt].fromXYZ);if(this.spaces[bt].transfer==="srgb")Mt.r=nr(Mt.r),Mt.g=nr(Mt.g),Mt.b=nr(Mt.b);return Mt},workingToColorSpace:function(Mt,St){return this.convert(Mt,this.workingColorSpace,St)},colorSpaceToWorking:function(Mt,St){return this.convert(Mt,St,this.workingColorSpace)},getPrimaries:function(Mt){return this.spaces[Mt].primaries},getTransfer:function(Mt){if(Mt==="")return"linear";return this.spaces[Mt].transfer},getToneMappingMode:function(Mt){return this.spaces[Mt].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(Mt,St=this.workingColorSpace){return Mt.fromArray(this.spaces[St].luminanceCoefficients)},define:function(Mt){Object.assign(this.spaces,Mt)},_getMatrix:function(Mt,St,bt){return Mt.copy(this.spaces[St].toXYZ).multiply(this.spaces[bt].fromXYZ)},_getDrawingBufferColorSpace:function(Mt){return this.spaces[Mt].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(Mt=this.workingColorSpace){return this.spaces[Mt].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(Mt,St){return sr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),_t.workingToColorSpace(Mt,St)},toWorkingColorSpace:function(Mt,St){return sr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),_t.colorSpaceToWorking(Mt,St)}},xt=[0.64,0.33,0.3,0.6,0.15,0.06],vt=[0.2126,0.7152,0.0722],yt=[0.3127,0.329];return _t.define({["srgb-linear"]:{primaries:xt,whitePoint:yt,transfer:"linear",toXYZ:Tl,fromXYZ:Al,luminanceCoefficients:vt,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:xt,whitePoint:yt,transfer:"srgb",toXYZ:Tl,fromXYZ:Al,luminanceCoefficients:vt,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),_t}var l=pu();function cs(_t){return _t<0.04045?_t*0.0773993808:Math.pow(_t*0.9478672986+0.0521327014,2.4)}function nr(_t){return _t<0.0031308?_t*12.92:1.055*Math.pow(_t,0.41666)-0.055}var Bs;class qo{static getDataURL(_t,xt="image/png"){if(/^data:/i.test(_t.src))return _t.src;if(typeof HTMLCanvasElement>"u")return _t.src;let vt;if(_t instanceof HTMLCanvasElement)vt=_t;else{if(Bs===void 0)Bs=ir("canvas");Bs.width=_t.width,Bs.height=_t.height;let yt=Bs.getContext("2d");if(_t instanceof ImageData)yt.putImageData(_t,0,0);else yt.drawImage(_t,0,0,_t.width,_t.height);vt=Bs}return vt.toDataURL(xt)}static sRGBToLinear(_t){if(typeof HTMLImageElement<"u"&&_t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_t instanceof ImageBitmap){let xt=ir("canvas");xt.width=_t.width,xt.height=_t.height;let vt=xt.getContext("2d");vt.drawImage(_t,0,0,_t.width,_t.height);let yt=vt.getImageData(0,0,_t.width,_t.height),Mt=yt.data;for(let St=0;St<Mt.length;St++)Mt[St]=cs(Mt[St]/255)*255;return vt.putImageData(yt,0,0),xt}else if(_t.data){let xt=_t.data.slice(0);for(let vt=0;vt<xt.length;vt++)if(xt instanceof Uint8Array||xt instanceof Uint8ClampedArray)xt[vt]=Math.floor(cs(xt[vt]/255)*255);else xt[vt]=cs(xt[vt]);return{data:xt,width:_t.width,height:_t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),_t}}var mu=0;class Pr{constructor(_t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=Yi(),this.data=_t,this.dataReady=!0,this.version=0}getSize(_t){let xt=this.data;if(typeof HTMLVideoElement<"u"&&xt instanceof HTMLVideoElement)_t.set(xt.videoWidth,xt.videoHeight,0);else if(xt instanceof VideoFrame)_t.set(xt.displayHeight,xt.displayWidth,0);else if(xt!==null)_t.set(xt.width,xt.height,xt.depth||0);else _t.set(0,0,0);return _t}set needsUpdate(_t){if(_t===!0)this.version++}toJSON(_t){let xt=_t===void 0||typeof _t==="string";if(!xt&&_t.images[this.uuid]!==void 0)return _t.images[this.uuid];let vt={uuid:this.uuid,url:""},yt=this.data;if(yt!==null){let Mt;if(Array.isArray(yt)){Mt=[];for(let St=0,bt=yt.length;St<bt;St++)if(yt[St].isDataTexture)Mt.push(Ha(yt[St].image));else Mt.push(Ha(yt[St]))}else Mt=Ha(yt);vt.url=Mt}if(!xt)_t.images[this.uuid]=vt;return vt}}function Ha(_t){if(typeof HTMLImageElement<"u"&&_t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_t instanceof ImageBitmap)return qo.getDataURL(_t);else if(_t.data)return{data:Array.from(_t.data),width:_t.width,height:_t.height,type:_t.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var gu=0,Ga=new e;class v extends vs{constructor(_t=v.DEFAULT_IMAGE,xt=v.DEFAULT_MAPPING,vt=1001,yt=1001,Mt=1006,St=1008,bt=1023,Et=1009,Tt=v.DEFAULT_ANISOTROPY,wt=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=Yi(),this.name="",this.source=new Pr(_t),this.mipmaps=[],this.mapping=xt,this.channel=0,this.wrapS=vt,this.wrapT=yt,this.magFilter=Mt,this.minFilter=St,this.anisotropy=Tt,this.format=bt,this.internalFormat=null,this.type=Et,this.offset=new i(0,0),this.repeat=new i(1,1),this.center=new i(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=wt,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=_t&&_t.depth&&_t.depth>1?!0:!1,this.pmremVersion=0}get width(){return this.source.getSize(Ga).x}get height(){return this.source.getSize(Ga).y}get depth(){return this.source.getSize(Ga).z}get image(){return this.source.data}set image(_t=null){this.source.data=_t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(_t,xt){this.updateRanges.push({start:_t,count:xt})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(_t){return this.name=_t.name,this.source=_t.source,this.mipmaps=_t.mipmaps.slice(0),this.mapping=_t.mapping,this.channel=_t.channel,this.wrapS=_t.wrapS,this.wrapT=_t.wrapT,this.magFilter=_t.magFilter,this.minFilter=_t.minFilter,this.anisotropy=_t.anisotropy,this.format=_t.format,this.internalFormat=_t.internalFormat,this.type=_t.type,this.offset.copy(_t.offset),this.repeat.copy(_t.repeat),this.center.copy(_t.center),this.rotation=_t.rotation,this.matrixAutoUpdate=_t.matrixAutoUpdate,this.matrix.copy(_t.matrix),this.generateMipmaps=_t.generateMipmaps,this.premultiplyAlpha=_t.premultiplyAlpha,this.flipY=_t.flipY,this.unpackAlignment=_t.unpackAlignment,this.colorSpace=_t.colorSpace,this.renderTarget=_t.renderTarget,this.isRenderTargetTexture=_t.isRenderTargetTexture,this.isArrayTexture=_t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(_t.userData)),this.needsUpdate=!0,this}setValues(_t){for(let xt in _t){let vt=_t[xt];if(vt===void 0){console.warn(`THREE.Texture.setValues(): parameter '${xt}' has value of undefined.`);continue}let yt=this[xt];if(yt===void 0){console.warn(`THREE.Texture.setValues(): property '${xt}' does not exist.`);continue}if(yt&&vt&&(yt.isVector2&&vt.isVector2))yt.copy(vt);else if(yt&&vt&&(yt.isVector3&&vt.isVector3))yt.copy(vt);else if(yt&&vt&&(yt.isMatrix3&&vt.isMatrix3))yt.copy(vt);else this[xt]=vt}}toJSON(_t){let xt=_t===void 0||typeof _t==="string";if(!xt&&_t.textures[this.uuid]!==void 0)return _t.textures[this.uuid];let vt={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(_t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)vt.userData=this.userData;if(!xt)_t.textures[this.uuid]=vt;return vt}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(_t){if(this.mapping!==300)return _t;if(_t.applyMatrix3(this.matrix),_t.x<0||_t.x>1)switch(this.wrapS){case 1000:_t.x=_t.x-Math.floor(_t.x);break;case 1001:_t.x=_t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(_t.x)%2)===1)_t.x=Math.ceil(_t.x)-_t.x;else _t.x=_t.x-Math.floor(_t.x);break}if(_t.y<0||_t.y>1)switch(this.wrapT){case 1000:_t.y=_t.y-Math.floor(_t.y);break;case 1001:_t.y=_t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(_t.y)%2)===1)_t.y=Math.ceil(_t.y)-_t.y;else _t.y=_t.y-Math.floor(_t.y);break}if(this.flipY)_t.y=1-_t.y;return _t}set needsUpdate(_t){if(_t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(_t){if(_t===!0)this.pmremVersion++}}v.DEFAULT_IMAGE=null;v.DEFAULT_MAPPING=300;v.DEFAULT_ANISOTROPY=1;class ai{constructor(_t=0,xt=0,vt=0,yt=1){ai.prototype.isVector4=!0,this.x=_t,this.y=xt,this.z=vt,this.w=yt}get width(){return this.z}set width(_t){this.z=_t}get height(){return this.w}set height(_t){this.w=_t}set(_t,xt,vt,yt){return this.x=_t,this.y=xt,this.z=vt,this.w=yt,this}setScalar(_t){return this.x=_t,this.y=_t,this.z=_t,this.w=_t,this}setX(_t){return this.x=_t,this}setY(_t){return this.y=_t,this}setZ(_t){return this.z=_t,this}setW(_t){return this.w=_t,this}setComponent(_t,xt){switch(_t){case 0:this.x=xt;break;case 1:this.y=xt;break;case 2:this.z=xt;break;case 3:this.w=xt;break;default:throw Error("index is out of range: "+_t)}return this}getComponent(_t){switch(_t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+_t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(_t){return this.x=_t.x,this.y=_t.y,this.z=_t.z,this.w=_t.w!==void 0?_t.w:1,this}add(_t){return this.x+=_t.x,this.y+=_t.y,this.z+=_t.z,this.w+=_t.w,this}addScalar(_t){return this.x+=_t,this.y+=_t,this.z+=_t,this.w+=_t,this}addVectors(_t,xt){return this.x=_t.x+xt.x,this.y=_t.y+xt.y,this.z=_t.z+xt.z,this.w=_t.w+xt.w,this}addScaledVector(_t,xt){return this.x+=_t.x*xt,this.y+=_t.y*xt,this.z+=_t.z*xt,this.w+=_t.w*xt,this}sub(_t){return this.x-=_t.x,this.y-=_t.y,this.z-=_t.z,this.w-=_t.w,this}subScalar(_t){return this.x-=_t,this.y-=_t,this.z-=_t,this.w-=_t,this}subVectors(_t,xt){return this.x=_t.x-xt.x,this.y=_t.y-xt.y,this.z=_t.z-xt.z,this.w=_t.w-xt.w,this}multiply(_t){return this.x*=_t.x,this.y*=_t.y,this.z*=_t.z,this.w*=_t.w,this}multiplyScalar(_t){return this.x*=_t,this.y*=_t,this.z*=_t,this.w*=_t,this}applyMatrix4(_t){let xt=this.x,vt=this.y,yt=this.z,Mt=this.w,St=_t.elements;return this.x=St[0]*xt+St[4]*vt+St[8]*yt+St[12]*Mt,this.y=St[1]*xt+St[5]*vt+St[9]*yt+St[13]*Mt,this.z=St[2]*xt+St[6]*vt+St[10]*yt+St[14]*Mt,this.w=St[3]*xt+St[7]*vt+St[11]*yt+St[15]*Mt,this}divide(_t){return this.x/=_t.x,this.y/=_t.y,this.z/=_t.z,this.w/=_t.w,this}divideScalar(_t){return this.multiplyScalar(1/_t)}setAxisAngleFromQuaternion(_t){this.w=2*Math.acos(_t.w);let xt=Math.sqrt(1-_t.w*_t.w);if(xt<0.0001)this.x=1,this.y=0,this.z=0;else this.x=_t.x/xt,this.y=_t.y/xt,this.z=_t.z/xt;return this}setAxisAngleFromRotationMatrix(_t){let xt,vt,yt,Mt,St=0.01,bt=0.1,Et=_t.elements,Tt=Et[0],wt=Et[4],Rt=Et[8],Ct=Et[1],It=Et[5],Dt=Et[9],Ft=Et[2],Bt=Et[6],Lt=Et[10];if(Math.abs(wt-Ct)<0.01&&Math.abs(Rt-Ft)<0.01&&Math.abs(Dt-Bt)<0.01){if(Math.abs(wt+Ct)<0.1&&Math.abs(Rt+Ft)<0.1&&Math.abs(Dt+Bt)<0.1&&Math.abs(Tt+It+Lt-3)<0.1)return this.set(1,0,0,0),this;xt=Math.PI;let Gt=(Tt+1)/2,Ot=(It+1)/2,Vt=(Lt+1)/2,Jt=(wt+Ct)/4,Wt=(Rt+Ft)/4,Xt=(Dt+Bt)/4;if(Gt>Ot&&Gt>Vt)if(Gt<0.01)vt=0,yt=0.707106781,Mt=0.707106781;else vt=Math.sqrt(Gt),yt=Jt/vt,Mt=Wt/vt;else if(Ot>Vt)if(Ot<0.01)vt=0.707106781,yt=0,Mt=0.707106781;else yt=Math.sqrt(Ot),vt=Jt/yt,Mt=Xt/yt;else if(Vt<0.01)vt=0.707106781,yt=0.707106781,Mt=0;else Mt=Math.sqrt(Vt),vt=Wt/Mt,yt=Xt/Mt;return this.set(vt,yt,Mt,xt),this}let Pt=Math.sqrt((Bt-Dt)*(Bt-Dt)+(Rt-Ft)*(Rt-Ft)+(Ct-wt)*(Ct-wt));if(Math.abs(Pt)<0.001)Pt=1;return this.x=(Bt-Dt)/Pt,this.y=(Rt-Ft)/Pt,this.z=(Ct-wt)/Pt,this.w=Math.acos((Tt+It+Lt-1)/2),this}setFromMatrixPosition(_t){let xt=_t.elements;return this.x=xt[12],this.y=xt[13],this.z=xt[14],this.w=xt[15],this}min(_t){return this.x=Math.min(this.x,_t.x),this.y=Math.min(this.y,_t.y),this.z=Math.min(this.z,_t.z),this.w=Math.min(this.w,_t.w),this}max(_t){return this.x=Math.max(this.x,_t.x),this.y=Math.max(this.y,_t.y),this.z=Math.max(this.z,_t.z),this.w=Math.max(this.w,_t.w),this}clamp(_t,xt){return this.x=ei(this.x,_t.x,xt.x),this.y=ei(this.y,_t.y,xt.y),this.z=ei(this.z,_t.z,xt.z),this.w=ei(this.w,_t.w,xt.w),this}clampScalar(_t,xt){return this.x=ei(this.x,_t,xt),this.y=ei(this.y,_t,xt),this.z=ei(this.z,_t,xt),this.w=ei(this.w,_t,xt),this}clampLength(_t,xt){let vt=this.length();return this.divideScalar(vt||1).multiplyScalar(ei(vt,_t,xt))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(_t){return this.x*_t.x+this.y*_t.y+this.z*_t.z+this.w*_t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(_t){return this.normalize().multiplyScalar(_t)}lerp(_t,xt){return this.x+=(_t.x-this.x)*xt,this.y+=(_t.y-this.y)*xt,this.z+=(_t.z-this.z)*xt,this.w+=(_t.w-this.w)*xt,this}lerpVectors(_t,xt,vt){return this.x=_t.x+(xt.x-_t.x)*vt,this.y=_t.y+(xt.y-_t.y)*vt,this.z=_t.z+(xt.z-_t.z)*vt,this.w=_t.w+(xt.w-_t.w)*vt,this}equals(_t){return _t.x===this.x&&_t.y===this.y&&_t.z===this.z&&_t.w===this.w}fromArray(_t,xt=0){return this.x=_t[xt],this.y=_t[xt+1],this.z=_t[xt+2],this.w=_t[xt+3],this}toArray(_t=[],xt=0){return _t[xt]=this.x,_t[xt+1]=this.y,_t[xt+2]=this.z,_t[xt+3]=this.w,_t}fromBufferAttribute(_t,xt){return this.x=_t.getX(xt),this.y=_t.getY(xt),this.z=_t.getZ(xt),this.w=_t.getW(xt),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Yo extends vs{constructor(_t=1,xt=1,vt={}){super();vt=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},vt),this.isRenderTarget=!0,this.width=_t,this.height=xt,this.depth=vt.depth,this.scissor=new ai(0,0,_t,xt),this.scissorTest=!1,this.viewport=new ai(0,0,_t,xt);let yt={width:_t,height:xt,depth:vt.depth},Mt=new v(yt);this.textures=[];let St=vt.count;for(let bt=0;bt<St;bt++)this.textures[bt]=Mt.clone(),this.textures[bt].isRenderTargetTexture=!0,this.textures[bt].renderTarget=this;this._setTextureOptions(vt),this.depthBuffer=vt.depthBuffer,this.stencilBuffer=vt.stencilBuffer,this.resolveDepthBuffer=vt.resolveDepthBuffer,this.resolveStencilBuffer=vt.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=vt.depthTexture,this.samples=vt.samples,this.multiview=vt.multiview}_setTextureOptions(_t={}){let xt={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(_t.mapping!==void 0)xt.mapping=_t.mapping;if(_t.wrapS!==void 0)xt.wrapS=_t.wrapS;if(_t.wrapT!==void 0)xt.wrapT=_t.wrapT;if(_t.wrapR!==void 0)xt.wrapR=_t.wrapR;if(_t.magFilter!==void 0)xt.magFilter=_t.magFilter;if(_t.minFilter!==void 0)xt.minFilter=_t.minFilter;if(_t.format!==void 0)xt.format=_t.format;if(_t.type!==void 0)xt.type=_t.type;if(_t.anisotropy!==void 0)xt.anisotropy=_t.anisotropy;if(_t.colorSpace!==void 0)xt.colorSpace=_t.colorSpace;if(_t.flipY!==void 0)xt.flipY=_t.flipY;if(_t.generateMipmaps!==void 0)xt.generateMipmaps=_t.generateMipmaps;if(_t.internalFormat!==void 0)xt.internalFormat=_t.internalFormat;for(let vt=0;vt<this.textures.length;vt++)this.textures[vt].setValues(xt)}get texture(){return this.textures[0]}set texture(_t){this.textures[0]=_t}set depthTexture(_t){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(_t!==null)_t.renderTarget=this;this._depthTexture=_t}get depthTexture(){return this._depthTexture}setSize(_t,xt,vt=1){if(this.width!==_t||this.height!==xt||this.depth!==vt){this.width=_t,this.height=xt,this.depth=vt;for(let yt=0,Mt=this.textures.length;yt<Mt;yt++)this.textures[yt].image.width=_t,this.textures[yt].image.height=xt,this.textures[yt].image.depth=vt,this.textures[yt].isArrayTexture=this.textures[yt].image.depth>1;this.dispose()}this.viewport.set(0,0,_t,xt),this.scissor.set(0,0,_t,xt)}clone(){return new this.constructor().copy(this)}copy(_t){this.width=_t.width,this.height=_t.height,this.depth=_t.depth,this.scissor.copy(_t.scissor),this.scissorTest=_t.scissorTest,this.viewport.copy(_t.viewport),this.textures.length=0;for(let xt=0,vt=_t.textures.length;xt<vt;xt++){this.textures[xt]=_t.textures[xt].clone(),this.textures[xt].isRenderTargetTexture=!0,this.textures[xt].renderTarget=this;let yt=Object.assign({},_t.textures[xt].image);this.textures[xt].source=new Pr(yt)}if(this.depthBuffer=_t.depthBuffer,this.stencilBuffer=_t.stencilBuffer,this.resolveDepthBuffer=_t.resolveDepthBuffer,this.resolveStencilBuffer=_t.resolveStencilBuffer,_t.depthTexture!==null)this.depthTexture=_t.depthTexture.clone();return this.samples=_t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class us extends Yo{constructor(_t=1,xt=1,vt={}){super(_t,xt,vt);this.isWebGLRenderTarget=!0}}class ba extends v{constructor(_t=null,xt=1,vt=1,yt=1){super(null);this.isDataArrayTexture=!0,this.image={data:_t,width:xt,height:vt,depth:yt},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(_t){this.layerUpdates.add(_t)}clearLayerUpdates(){this.layerUpdates.clear()}}class We extends v{constructor(_t=null,xt=1,vt=1,yt=1){super(null);this.isData3DTexture=!0,this.image={data:_t,width:xt,height:vt,depth:yt},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class G{constructor(_t=new e(1/0,1/0,1/0),xt=new e(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=_t,this.max=xt}set(_t,xt){return this.min.copy(_t),this.max.copy(xt),this}setFromArray(_t){this.makeEmpty();for(let xt=0,vt=_t.length;xt<vt;xt+=3)this.expandByPoint(Vi.fromArray(_t,xt));return this}setFromBufferAttribute(_t){this.makeEmpty();for(let xt=0,vt=_t.count;xt<vt;xt++)this.expandByPoint(Vi.fromBufferAttribute(_t,xt));return this}setFromPoints(_t){this.makeEmpty();for(let xt=0,vt=_t.length;xt<vt;xt++)this.expandByPoint(_t[xt]);return this}setFromCenterAndSize(_t,xt){let vt=Vi.copy(xt).multiplyScalar(0.5);return this.min.copy(_t).sub(vt),this.max.copy(_t).add(vt),this}setFromObject(_t,xt=!1){return this.makeEmpty(),this.expandByObject(_t,xt)}clone(){return new this.constructor().copy(this)}copy(_t){return this.min.copy(_t.min),this.max.copy(_t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(_t){return this.isEmpty()?_t.set(0,0,0):_t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(_t){return this.isEmpty()?_t.set(0,0,0):_t.subVectors(this.max,this.min)}expandByPoint(_t){return this.min.min(_t),this.max.max(_t),this}expandByVector(_t){return this.min.sub(_t),this.max.add(_t),this}expandByScalar(_t){return this.min.addScalar(-_t),this.max.addScalar(_t),this}expandByObject(_t,xt=!1){_t.updateWorldMatrix(!1,!1);let vt=_t.geometry;if(vt!==void 0){let Mt=vt.getAttribute("position");if(xt===!0&&Mt!==void 0&&_t.isInstancedMesh!==!0)for(let St=0,bt=Mt.count;St<bt;St++){if(_t.isMesh===!0)_t.getVertexPosition(St,Vi);else Vi.fromBufferAttribute(Mt,St);Vi.applyMatrix4(_t.matrixWorld),this.expandByPoint(Vi)}else{if(_t.boundingBox!==void 0){if(_t.boundingBox===null)_t.computeBoundingBox();zr.copy(_t.boundingBox)}else{if(vt.boundingBox===null)vt.computeBoundingBox();zr.copy(vt.boundingBox)}zr.applyMatrix4(_t.matrixWorld),this.union(zr)}}let yt=_t.children;for(let Mt=0,St=yt.length;Mt<St;Mt++)this.expandByObject(yt[Mt],xt);return this}containsPoint(_t){return _t.x>=this.min.x&&_t.x<=this.max.x&&_t.y>=this.min.y&&_t.y<=this.max.y&&_t.z>=this.min.z&&_t.z<=this.max.z}containsBox(_t){return this.min.x<=_t.min.x&&_t.max.x<=this.max.x&&this.min.y<=_t.min.y&&_t.max.y<=this.max.y&&this.min.z<=_t.min.z&&_t.max.z<=this.max.z}getParameter(_t,xt){return xt.set((_t.x-this.min.x)/(this.max.x-this.min.x),(_t.y-this.min.y)/(this.max.y-this.min.y),(_t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(_t){return _t.max.x>=this.min.x&&_t.min.x<=this.max.x&&_t.max.y>=this.min.y&&_t.min.y<=this.max.y&&_t.max.z>=this.min.z&&_t.min.z<=this.max.z}intersectsSphere(_t){return this.clampPoint(_t.center,Vi),Vi.distanceToSquared(_t.center)<=_t.radius*_t.radius}intersectsPlane(_t){let xt,vt;if(_t.normal.x>0)xt=_t.normal.x*this.min.x,vt=_t.normal.x*this.max.x;else xt=_t.normal.x*this.max.x,vt=_t.normal.x*this.min.x;if(_t.normal.y>0)xt+=_t.normal.y*this.min.y,vt+=_t.normal.y*this.max.y;else xt+=_t.normal.y*this.max.y,vt+=_t.normal.y*this.min.y;if(_t.normal.z>0)xt+=_t.normal.z*this.min.z,vt+=_t.normal.z*this.max.z;else xt+=_t.normal.z*this.max.z,vt+=_t.normal.z*this.min.z;return xt<=-_t.constant&&vt>=-_t.constant}intersectsTriangle(_t){if(this.isEmpty())return!1;this.getCenter(fr),kr.subVectors(this.max,fr),zs.subVectors(_t.a,fr),ks.subVectors(_t.b,fr),Hs.subVectors(_t.c,fr),ds.subVectors(ks,zs),fs.subVectors(Hs,ks),Es.subVectors(zs,Hs);let xt=[0,-ds.z,ds.y,0,-fs.z,fs.y,0,-Es.z,Es.y,ds.z,0,-ds.x,fs.z,0,-fs.x,Es.z,0,-Es.x,-ds.y,ds.x,0,-fs.y,fs.x,0,-Es.y,Es.x,0];if(!Va(xt,zs,ks,Hs,kr))return!1;if(xt=[1,0,0,0,1,0,0,0,1],!Va(xt,zs,ks,Hs,kr))return!1;return Hr.crossVectors(ds,fs),xt=[Hr.x,Hr.y,Hr.z],Va(xt,zs,ks,Hs,kr)}clampPoint(_t,xt){return xt.copy(_t).clamp(this.min,this.max)}distanceToPoint(_t){return this.clampPoint(_t,Vi).distanceTo(_t)}getBoundingSphere(_t){if(this.isEmpty())_t.makeEmpty();else this.getCenter(_t.center),_t.radius=this.getSize(Vi).length()*0.5;return _t}intersect(_t){if(this.min.max(_t.min),this.max.min(_t.max),this.isEmpty())this.makeEmpty();return this}union(_t){return this.min.min(_t.min),this.max.max(_t.max),this}applyMatrix4(_t){if(this.isEmpty())return this;return es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(_t),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(_t),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(_t),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(_t),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(_t),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(_t),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(_t),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(_t),this.setFromPoints(es),this}translate(_t){return this.min.add(_t),this.max.add(_t),this}equals(_t){return _t.min.equals(this.min)&&_t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(_t){return this.min.fromArray(_t.min),this.max.fromArray(_t.max),this}}var es=[new e,new e,new e,new e,new e,new e,new e,new e],Vi=new e,zr=new G,zs=new e,ks=new e,Hs=new e,ds=new e,fs=new e,Es=new e,fr=new e,kr=new e,Hr=new e,Ts=new e;function Va(_t,xt,vt,yt,Mt){for(let St=0,bt=_t.length-3;St<=bt;St+=3){Ts.fromArray(_t,St);let Et=Mt.x*Math.abs(Ts.x)+Mt.y*Math.abs(Ts.y)+Mt.z*Math.abs(Ts.z),Tt=xt.dot(Ts),wt=vt.dot(Ts),Rt=yt.dot(Ts);if(Math.max(-Math.max(Tt,wt,Rt),Math.min(Tt,wt,Rt))>Et)return!1}return!0}var _u=new G,pr=new e,Wa=new e;class F{constructor(_t=new e,xt=-1){this.isSphere=!0,this.center=_t,this.radius=xt}set(_t,xt){return this.center.copy(_t),this.radius=xt,this}setFromPoints(_t,xt){let vt=this.center;if(xt!==void 0)vt.copy(xt);else _u.setFromPoints(_t).getCenter(vt);let yt=0;for(let Mt=0,St=_t.length;Mt<St;Mt++)yt=Math.max(yt,vt.distanceToSquared(_t[Mt]));return this.radius=Math.sqrt(yt),this}copy(_t){return this.center.copy(_t.center),this.radius=_t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(_t){return _t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(_t){return _t.distanceTo(this.center)-this.radius}intersectsSphere(_t){let xt=this.radius+_t.radius;return _t.center.distanceToSquared(this.center)<=xt*xt}intersectsBox(_t){return _t.intersectsSphere(this)}intersectsPlane(_t){return Math.abs(_t.distanceToPoint(this.center))<=this.radius}clampPoint(_t,xt){let vt=this.center.distanceToSquared(_t);if(xt.copy(_t),vt>this.radius*this.radius)xt.sub(this.center).normalize(),xt.multiplyScalar(this.radius).add(this.center);return xt}getBoundingBox(_t){if(this.isEmpty())return _t.makeEmpty(),_t;return _t.set(this.center,this.center),_t.expandByScalar(this.radius),_t}applyMatrix4(_t){return this.center.applyMatrix4(_t),this.radius=this.radius*_t.getMaxScaleOnAxis(),this}translate(_t){return this.center.add(_t),this}expandByPoint(_t){if(this.isEmpty())return this.center.copy(_t),this.radius=0,this;pr.subVectors(_t,this.center);let xt=pr.lengthSq();if(xt>this.radius*this.radius){let vt=Math.sqrt(xt),yt=(vt-this.radius)*0.5;this.center.addScaledVector(pr,yt/vt),this.radius+=yt}return this}union(_t){if(_t.isEmpty())return this;if(this.isEmpty())return this.copy(_t),this;if(this.center.equals(_t.center)===!0)this.radius=Math.max(this.radius,_t.radius);else Wa.subVectors(_t.center,this.center).setLength(_t.radius),this.expandByPoint(pr.copy(_t.center).add(Wa)),this.expandByPoint(pr.copy(_t.center).sub(Wa));return this}equals(_t){return _t.center.equals(this.center)&&_t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(_t){return this.radius=_t.radius,this.center.fromArray(_t.center),this}}var ns=new e,Xa=new e,Gr=new e,ps=new e,qa=new e,Vr=new e,Ya=new e;class Is{constructor(_t=new e,xt=new e(0,0,-1)){this.origin=_t,this.direction=xt}set(_t,xt){return this.origin.copy(_t),this.direction.copy(xt),this}copy(_t){return this.origin.copy(_t.origin),this.direction.copy(_t.direction),this}at(_t,xt){return xt.copy(this.origin).addScaledVector(this.direction,_t)}lookAt(_t){return this.direction.copy(_t).sub(this.origin).normalize(),this}recast(_t){return this.origin.copy(this.at(_t,ns)),this}closestPointToPoint(_t,xt){xt.subVectors(_t,this.origin);let vt=xt.dot(this.direction);if(vt<0)return xt.copy(this.origin);return xt.copy(this.origin).addScaledVector(this.direction,vt)}distanceToPoint(_t){return Math.sqrt(this.distanceSqToPoint(_t))}distanceSqToPoint(_t){let xt=ns.subVectors(_t,this.origin).dot(this.direction);if(xt<0)return this.origin.distanceToSquared(_t);return ns.copy(this.origin).addScaledVector(this.direction,xt),ns.distanceToSquared(_t)}distanceSqToSegment(_t,xt,vt,yt){Xa.copy(_t).add(xt).multiplyScalar(0.5),Gr.copy(xt).sub(_t).normalize(),ps.copy(this.origin).sub(Xa);let Mt=_t.distanceTo(xt)*0.5,St=-this.direction.dot(Gr),bt=ps.dot(this.direction),Et=-ps.dot(Gr),Tt=ps.lengthSq(),wt=Math.abs(1-St*St),Rt,Ct,It,Dt;if(wt>0)if(Rt=St*Et-bt,Ct=St*bt-Et,Dt=Mt*wt,Rt>=0)if(Ct>=-Dt)if(Ct<=Dt){let Ft=1/wt;Rt*=Ft,Ct*=Ft,It=Rt*(Rt+St*Ct+2*bt)+Ct*(St*Rt+Ct+2*Et)+Tt}else Ct=Mt,Rt=Math.max(0,-(St*Ct+bt)),It=-Rt*Rt+Ct*(Ct+2*Et)+Tt;else Ct=-Mt,Rt=Math.max(0,-(St*Ct+bt)),It=-Rt*Rt+Ct*(Ct+2*Et)+Tt;else if(Ct<=-Dt)Rt=Math.max(0,-(-St*Mt+bt)),Ct=Rt>0?-Mt:Math.min(Math.max(-Mt,-Et),Mt),It=-Rt*Rt+Ct*(Ct+2*Et)+Tt;else if(Ct<=Dt)Rt=0,Ct=Math.min(Math.max(-Mt,-Et),Mt),It=Ct*(Ct+2*Et)+Tt;else Rt=Math.max(0,-(St*Mt+bt)),Ct=Rt>0?Mt:Math.min(Math.max(-Mt,-Et),Mt),It=-Rt*Rt+Ct*(Ct+2*Et)+Tt;else Ct=St>0?-Mt:Mt,Rt=Math.max(0,-(St*Ct+bt)),It=-Rt*Rt+Ct*(Ct+2*Et)+Tt;if(vt)vt.copy(this.origin).addScaledVector(this.direction,Rt);if(yt)yt.copy(Xa).addScaledVector(Gr,Ct);return It}intersectSphere(_t,xt){ns.subVectors(_t.center,this.origin);let vt=ns.dot(this.direction),yt=ns.dot(ns)-vt*vt,Mt=_t.radius*_t.radius;if(yt>Mt)return null;let St=Math.sqrt(Mt-yt),bt=vt-St,Et=vt+St;if(Et<0)return null;if(bt<0)return this.at(Et,xt);return this.at(bt,xt)}intersectsSphere(_t){if(_t.radius<0)return!1;return this.distanceSqToPoint(_t.center)<=_t.radius*_t.radius}distanceToPlane(_t){let xt=_t.normal.dot(this.direction);if(xt===0){if(_t.distanceToPoint(this.origin)===0)return 0;return null}let vt=-(this.origin.dot(_t.normal)+_t.constant)/xt;return vt>=0?vt:null}intersectPlane(_t,xt){let vt=this.distanceToPlane(_t);if(vt===null)return null;return this.at(vt,xt)}intersectsPlane(_t){let xt=_t.distanceToPoint(this.origin);if(xt===0)return!0;if(_t.normal.dot(this.direction)*xt<0)return!0;return!1}intersectBox(_t,xt){let vt,yt,Mt,St,bt,Et,Tt=1/this.direction.x,wt=1/this.direction.y,Rt=1/this.direction.z,Ct=this.origin;if(Tt>=0)vt=(_t.min.x-Ct.x)*Tt,yt=(_t.max.x-Ct.x)*Tt;else vt=(_t.max.x-Ct.x)*Tt,yt=(_t.min.x-Ct.x)*Tt;if(wt>=0)Mt=(_t.min.y-Ct.y)*wt,St=(_t.max.y-Ct.y)*wt;else Mt=(_t.max.y-Ct.y)*wt,St=(_t.min.y-Ct.y)*wt;if(vt>St||Mt>yt)return null;if(Mt>vt||isNaN(vt))vt=Mt;if(St<yt||isNaN(yt))yt=St;if(Rt>=0)bt=(_t.min.z-Ct.z)*Rt,Et=(_t.max.z-Ct.z)*Rt;else bt=(_t.max.z-Ct.z)*Rt,Et=(_t.min.z-Ct.z)*Rt;if(vt>Et||bt>yt)return null;if(bt>vt||vt!==vt)vt=bt;if(Et<yt||yt!==yt)yt=Et;if(yt<0)return null;return this.at(vt>=0?vt:yt,xt)}intersectsBox(_t){return this.intersectBox(_t,ns)!==null}intersectTriangle(_t,xt,vt,yt,Mt){qa.subVectors(xt,_t),Vr.subVectors(vt,_t),Ya.crossVectors(qa,Vr);let St=this.direction.dot(Ya),bt;if(St>0){if(yt)return null;bt=1}else if(St<0)bt=-1,St=-St;else return null;ps.subVectors(this.origin,_t);let Et=bt*this.direction.dot(Vr.crossVectors(ps,Vr));if(Et<0)return null;let Tt=bt*this.direction.dot(qa.cross(ps));if(Tt<0)return null;if(Et+Tt>St)return null;let wt=-bt*ps.dot(Ya);if(wt<0)return null;return this.at(wt/St,Mt)}applyMatrix4(_t){return this.origin.applyMatrix4(_t),this.direction.transformDirection(_t),this}equals(_t){return _t.origin.equals(this.origin)&&_t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class a{constructor(_t,xt,vt,yt,Mt,St,bt,Et,Tt,wt,Rt,Ct,It,Dt,Ft,Bt){if(a.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],_t!==void 0)this.set(_t,xt,vt,yt,Mt,St,bt,Et,Tt,wt,Rt,Ct,It,Dt,Ft,Bt)}set(_t,xt,vt,yt,Mt,St,bt,Et,Tt,wt,Rt,Ct,It,Dt,Ft,Bt){let Lt=this.elements;return Lt[0]=_t,Lt[4]=xt,Lt[8]=vt,Lt[12]=yt,Lt[1]=Mt,Lt[5]=St,Lt[9]=bt,Lt[13]=Et,Lt[2]=Tt,Lt[6]=wt,Lt[10]=Rt,Lt[14]=Ct,Lt[3]=It,Lt[7]=Dt,Lt[11]=Ft,Lt[15]=Bt,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new a().fromArray(this.elements)}copy(_t){let xt=this.elements,vt=_t.elements;return xt[0]=vt[0],xt[1]=vt[1],xt[2]=vt[2],xt[3]=vt[3],xt[4]=vt[4],xt[5]=vt[5],xt[6]=vt[6],xt[7]=vt[7],xt[8]=vt[8],xt[9]=vt[9],xt[10]=vt[10],xt[11]=vt[11],xt[12]=vt[12],xt[13]=vt[13],xt[14]=vt[14],xt[15]=vt[15],this}copyPosition(_t){let xt=this.elements,vt=_t.elements;return xt[12]=vt[12],xt[13]=vt[13],xt[14]=vt[14],this}setFromMatrix3(_t){let xt=_t.elements;return this.set(xt[0],xt[3],xt[6],0,xt[1],xt[4],xt[7],0,xt[2],xt[5],xt[8],0,0,0,0,1),this}extractBasis(_t,xt,vt){return _t.setFromMatrixColumn(this,0),xt.setFromMatrixColumn(this,1),vt.setFromMatrixColumn(this,2),this}makeBasis(_t,xt,vt){return this.set(_t.x,xt.x,vt.x,0,_t.y,xt.y,vt.y,0,_t.z,xt.z,vt.z,0,0,0,0,1),this}extractRotation(_t){let xt=this.elements,vt=_t.elements,yt=1/Gs.setFromMatrixColumn(_t,0).length(),Mt=1/Gs.setFromMatrixColumn(_t,1).length(),St=1/Gs.setFromMatrixColumn(_t,2).length();return xt[0]=vt[0]*yt,xt[1]=vt[1]*yt,xt[2]=vt[2]*yt,xt[3]=0,xt[4]=vt[4]*Mt,xt[5]=vt[5]*Mt,xt[6]=vt[6]*Mt,xt[7]=0,xt[8]=vt[8]*St,xt[9]=vt[9]*St,xt[10]=vt[10]*St,xt[11]=0,xt[12]=0,xt[13]=0,xt[14]=0,xt[15]=1,this}makeRotationFromEuler(_t){let xt=this.elements,{x:vt,y:yt,z:Mt}=_t,St=Math.cos(vt),bt=Math.sin(vt),Et=Math.cos(yt),Tt=Math.sin(yt),wt=Math.cos(Mt),Rt=Math.sin(Mt);if(_t.order==="XYZ"){let Ct=St*wt,It=St*Rt,Dt=bt*wt,Ft=bt*Rt;xt[0]=Et*wt,xt[4]=-Et*Rt,xt[8]=Tt,xt[1]=It+Dt*Tt,xt[5]=Ct-Ft*Tt,xt[9]=-bt*Et,xt[2]=Ft-Ct*Tt,xt[6]=Dt+It*Tt,xt[10]=St*Et}else if(_t.order==="YXZ"){let Ct=Et*wt,It=Et*Rt,Dt=Tt*wt,Ft=Tt*Rt;xt[0]=Ct+Ft*bt,xt[4]=Dt*bt-It,xt[8]=St*Tt,xt[1]=St*Rt,xt[5]=St*wt,xt[9]=-bt,xt[2]=It*bt-Dt,xt[6]=Ft+Ct*bt,xt[10]=St*Et}else if(_t.order==="ZXY"){let Ct=Et*wt,It=Et*Rt,Dt=Tt*wt,Ft=Tt*Rt;xt[0]=Ct-Ft*bt,xt[4]=-St*Rt,xt[8]=Dt+It*bt,xt[1]=It+Dt*bt,xt[5]=St*wt,xt[9]=Ft-Ct*bt,xt[2]=-St*Tt,xt[6]=bt,xt[10]=St*Et}else if(_t.order==="ZYX"){let Ct=St*wt,It=St*Rt,Dt=bt*wt,Ft=bt*Rt;xt[0]=Et*wt,xt[4]=Dt*Tt-It,xt[8]=Ct*Tt+Ft,xt[1]=Et*Rt,xt[5]=Ft*Tt+Ct,xt[9]=It*Tt-Dt,xt[2]=-Tt,xt[6]=bt*Et,xt[10]=St*Et}else if(_t.order==="YZX"){let Ct=St*Et,It=St*Tt,Dt=bt*Et,Ft=bt*Tt;xt[0]=Et*wt,xt[4]=Ft-Ct*Rt,xt[8]=Dt*Rt+It,xt[1]=Rt,xt[5]=St*wt,xt[9]=-bt*wt,xt[2]=-Tt*wt,xt[6]=It*Rt+Dt,xt[10]=Ct-Ft*Rt}else if(_t.order==="XZY"){let Ct=St*Et,It=St*Tt,Dt=bt*Et,Ft=bt*Tt;xt[0]=Et*wt,xt[4]=-Rt,xt[8]=Tt*wt,xt[1]=Ct*Rt+Ft,xt[5]=St*wt,xt[9]=It*Rt-Dt,xt[2]=Dt*Rt-It,xt[6]=bt*wt,xt[10]=Ft*Rt+Ct}return xt[3]=0,xt[7]=0,xt[11]=0,xt[12]=0,xt[13]=0,xt[14]=0,xt[15]=1,this}makeRotationFromQuaternion(_t){return this.compose(xu,_t,vu)}lookAt(_t,xt,vt){let yt=this.elements;if(Fi.subVectors(_t,xt),Fi.lengthSq()===0)Fi.z=1;if(Fi.normalize(),ms.crossVectors(vt,Fi),ms.lengthSq()===0){if(Math.abs(vt.z)===1)Fi.x+=0.0001;else Fi.z+=0.0001;Fi.normalize(),ms.crossVectors(vt,Fi)}return ms.normalize(),Wr.crossVectors(Fi,ms),yt[0]=ms.x,yt[4]=Wr.x,yt[8]=Fi.x,yt[1]=ms.y,yt[5]=Wr.y,yt[9]=Fi.y,yt[2]=ms.z,yt[6]=Wr.z,yt[10]=Fi.z,this}multiply(_t){return this.multiplyMatrices(this,_t)}premultiply(_t){return this.multiplyMatrices(_t,this)}multiplyMatrices(_t,xt){let vt=_t.elements,yt=xt.elements,Mt=this.elements,St=vt[0],bt=vt[4],Et=vt[8],Tt=vt[12],wt=vt[1],Rt=vt[5],Ct=vt[9],It=vt[13],Dt=vt[2],Ft=vt[6],Bt=vt[10],Lt=vt[14],Pt=vt[3],Gt=vt[7],Ot=vt[11],Vt=vt[15],Jt=yt[0],Wt=yt[4],Xt=yt[8],jt=yt[12],zt=yt[1],kt=yt[5],qt=yt[9],sn=yt[13],on=yt[2],nn=yt[6],dn=yt[10],ln=yt[14],mn=yt[3],rn=yt[7],bn=yt[11],Rn=yt[15];return Mt[0]=St*Jt+bt*zt+Et*on+Tt*mn,Mt[4]=St*Wt+bt*kt+Et*nn+Tt*rn,Mt[8]=St*Xt+bt*qt+Et*dn+Tt*bn,Mt[12]=St*jt+bt*sn+Et*ln+Tt*Rn,Mt[1]=wt*Jt+Rt*zt+Ct*on+It*mn,Mt[5]=wt*Wt+Rt*kt+Ct*nn+It*rn,Mt[9]=wt*Xt+Rt*qt+Ct*dn+It*bn,Mt[13]=wt*jt+Rt*sn+Ct*ln+It*Rn,Mt[2]=Dt*Jt+Ft*zt+Bt*on+Lt*mn,Mt[6]=Dt*Wt+Ft*kt+Bt*nn+Lt*rn,Mt[10]=Dt*Xt+Ft*qt+Bt*dn+Lt*bn,Mt[14]=Dt*jt+Ft*sn+Bt*ln+Lt*Rn,Mt[3]=Pt*Jt+Gt*zt+Ot*on+Vt*mn,Mt[7]=Pt*Wt+Gt*kt+Ot*nn+Vt*rn,Mt[11]=Pt*Xt+Gt*qt+Ot*dn+Vt*bn,Mt[15]=Pt*jt+Gt*sn+Ot*ln+Vt*Rn,this}multiplyScalar(_t){let xt=this.elements;return xt[0]*=_t,xt[4]*=_t,xt[8]*=_t,xt[12]*=_t,xt[1]*=_t,xt[5]*=_t,xt[9]*=_t,xt[13]*=_t,xt[2]*=_t,xt[6]*=_t,xt[10]*=_t,xt[14]*=_t,xt[3]*=_t,xt[7]*=_t,xt[11]*=_t,xt[15]*=_t,this}determinant(){let _t=this.elements,xt=_t[0],vt=_t[4],yt=_t[8],Mt=_t[12],St=_t[1],bt=_t[5],Et=_t[9],Tt=_t[13],wt=_t[2],Rt=_t[6],Ct=_t[10],It=_t[14],Dt=_t[3],Ft=_t[7],Bt=_t[11],Lt=_t[15];return Dt*(+Mt*Et*Rt-yt*Tt*Rt-Mt*bt*Ct+vt*Tt*Ct+yt*bt*It-vt*Et*It)+Ft*(+xt*Et*It-xt*Tt*Ct+Mt*St*Ct-yt*St*It+yt*Tt*wt-Mt*Et*wt)+Bt*(+xt*Tt*Rt-xt*bt*It-Mt*St*Rt+vt*St*It+Mt*bt*wt-vt*Tt*wt)+Lt*(-yt*bt*wt-xt*Et*Rt+xt*bt*Ct+yt*St*Rt-vt*St*Ct+vt*Et*wt)}transpose(){let _t=this.elements,xt;return xt=_t[1],_t[1]=_t[4],_t[4]=xt,xt=_t[2],_t[2]=_t[8],_t[8]=xt,xt=_t[6],_t[6]=_t[9],_t[9]=xt,xt=_t[3],_t[3]=_t[12],_t[12]=xt,xt=_t[7],_t[7]=_t[13],_t[13]=xt,xt=_t[11],_t[11]=_t[14],_t[14]=xt,this}setPosition(_t,xt,vt){let yt=this.elements;if(_t.isVector3)yt[12]=_t.x,yt[13]=_t.y,yt[14]=_t.z;else yt[12]=_t,yt[13]=xt,yt[14]=vt;return this}invert(){let _t=this.elements,xt=_t[0],vt=_t[1],yt=_t[2],Mt=_t[3],St=_t[4],bt=_t[5],Et=_t[6],Tt=_t[7],wt=_t[8],Rt=_t[9],Ct=_t[10],It=_t[11],Dt=_t[12],Ft=_t[13],Bt=_t[14],Lt=_t[15],Pt=Rt*Bt*Tt-Ft*Ct*Tt+Ft*Et*It-bt*Bt*It-Rt*Et*Lt+bt*Ct*Lt,Gt=Dt*Ct*Tt-wt*Bt*Tt-Dt*Et*It+St*Bt*It+wt*Et*Lt-St*Ct*Lt,Ot=wt*Ft*Tt-Dt*Rt*Tt+Dt*bt*It-St*Ft*It-wt*bt*Lt+St*Rt*Lt,Vt=Dt*Rt*Et-wt*Ft*Et-Dt*bt*Ct+St*Ft*Ct+wt*bt*Bt-St*Rt*Bt,Jt=xt*Pt+vt*Gt+yt*Ot+Mt*Vt;if(Jt===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Wt=1/Jt;return _t[0]=Pt*Wt,_t[1]=(Ft*Ct*Mt-Rt*Bt*Mt-Ft*yt*It+vt*Bt*It+Rt*yt*Lt-vt*Ct*Lt)*Wt,_t[2]=(bt*Bt*Mt-Ft*Et*Mt+Ft*yt*Tt-vt*Bt*Tt-bt*yt*Lt+vt*Et*Lt)*Wt,_t[3]=(Rt*Et*Mt-bt*Ct*Mt-Rt*yt*Tt+vt*Ct*Tt+bt*yt*It-vt*Et*It)*Wt,_t[4]=Gt*Wt,_t[5]=(wt*Bt*Mt-Dt*Ct*Mt+Dt*yt*It-xt*Bt*It-wt*yt*Lt+xt*Ct*Lt)*Wt,_t[6]=(Dt*Et*Mt-St*Bt*Mt-Dt*yt*Tt+xt*Bt*Tt+St*yt*Lt-xt*Et*Lt)*Wt,_t[7]=(St*Ct*Mt-wt*Et*Mt+wt*yt*Tt-xt*Ct*Tt-St*yt*It+xt*Et*It)*Wt,_t[8]=Ot*Wt,_t[9]=(Dt*Rt*Mt-wt*Ft*Mt-Dt*vt*It+xt*Ft*It+wt*vt*Lt-xt*Rt*Lt)*Wt,_t[10]=(St*Ft*Mt-Dt*bt*Mt+Dt*vt*Tt-xt*Ft*Tt-St*vt*Lt+xt*bt*Lt)*Wt,_t[11]=(wt*bt*Mt-St*Rt*Mt-wt*vt*Tt+xt*Rt*Tt+St*vt*It-xt*bt*It)*Wt,_t[12]=Vt*Wt,_t[13]=(wt*Ft*yt-Dt*Rt*yt+Dt*vt*Ct-xt*Ft*Ct-wt*vt*Bt+xt*Rt*Bt)*Wt,_t[14]=(Dt*bt*yt-St*Ft*yt-Dt*vt*Et+xt*Ft*Et+St*vt*Bt-xt*bt*Bt)*Wt,_t[15]=(St*Rt*yt-wt*bt*yt+wt*vt*Et-xt*Rt*Et-St*vt*Ct+xt*bt*Ct)*Wt,this}scale(_t){let xt=this.elements,{x:vt,y:yt,z:Mt}=_t;return xt[0]*=vt,xt[4]*=yt,xt[8]*=Mt,xt[1]*=vt,xt[5]*=yt,xt[9]*=Mt,xt[2]*=vt,xt[6]*=yt,xt[10]*=Mt,xt[3]*=vt,xt[7]*=yt,xt[11]*=Mt,this}getMaxScaleOnAxis(){let _t=this.elements,xt=_t[0]*_t[0]+_t[1]*_t[1]+_t[2]*_t[2],vt=_t[4]*_t[4]+_t[5]*_t[5]+_t[6]*_t[6],yt=_t[8]*_t[8]+_t[9]*_t[9]+_t[10]*_t[10];return Math.sqrt(Math.max(xt,vt,yt))}makeTranslation(_t,xt,vt){if(_t.isVector3)this.set(1,0,0,_t.x,0,1,0,_t.y,0,0,1,_t.z,0,0,0,1);else this.set(1,0,0,_t,0,1,0,xt,0,0,1,vt,0,0,0,1);return this}makeRotationX(_t){let xt=Math.cos(_t),vt=Math.sin(_t);return this.set(1,0,0,0,0,xt,-vt,0,0,vt,xt,0,0,0,0,1),this}makeRotationY(_t){let xt=Math.cos(_t),vt=Math.sin(_t);return this.set(xt,0,vt,0,0,1,0,0,-vt,0,xt,0,0,0,0,1),this}makeRotationZ(_t){let xt=Math.cos(_t),vt=Math.sin(_t);return this.set(xt,-vt,0,0,vt,xt,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(_t,xt){let vt=Math.cos(xt),yt=Math.sin(xt),Mt=1-vt,{x:St,y:bt,z:Et}=_t,Tt=Mt*St,wt=Mt*bt;return this.set(Tt*St+vt,Tt*bt-yt*Et,Tt*Et+yt*bt,0,Tt*bt+yt*Et,wt*bt+vt,wt*Et-yt*St,0,Tt*Et-yt*bt,wt*Et+yt*St,Mt*Et*Et+vt,0,0,0,0,1),this}makeScale(_t,xt,vt){return this.set(_t,0,0,0,0,xt,0,0,0,0,vt,0,0,0,0,1),this}makeShear(_t,xt,vt,yt,Mt,St){return this.set(1,vt,Mt,0,_t,1,St,0,xt,yt,1,0,0,0,0,1),this}compose(_t,xt,vt){let yt=this.elements,{_x:Mt,_y:St,_z:bt,_w:Et}=xt,Tt=Mt+Mt,wt=St+St,Rt=bt+bt,Ct=Mt*Tt,It=Mt*wt,Dt=Mt*Rt,Ft=St*wt,Bt=St*Rt,Lt=bt*Rt,Pt=Et*Tt,Gt=Et*wt,Ot=Et*Rt,{x:Vt,y:Jt,z:Wt}=vt;return yt[0]=(1-(Ft+Lt))*Vt,yt[1]=(It+Ot)*Vt,yt[2]=(Dt-Gt)*Vt,yt[3]=0,yt[4]=(It-Ot)*Jt,yt[5]=(1-(Ct+Lt))*Jt,yt[6]=(Bt+Pt)*Jt,yt[7]=0,yt[8]=(Dt+Gt)*Wt,yt[9]=(Bt-Pt)*Wt,yt[10]=(1-(Ct+Ft))*Wt,yt[11]=0,yt[12]=_t.x,yt[13]=_t.y,yt[14]=_t.z,yt[15]=1,this}decompose(_t,xt,vt){let yt=this.elements,Mt=Gs.set(yt[0],yt[1],yt[2]).length(),St=Gs.set(yt[4],yt[5],yt[6]).length(),bt=Gs.set(yt[8],yt[9],yt[10]).length();if(this.determinant()<0)Mt=-Mt;_t.x=yt[12],_t.y=yt[13],_t.z=yt[14],Wi.copy(this);let Tt=1/Mt,wt=1/St,Rt=1/bt;return Wi.elements[0]*=Tt,Wi.elements[1]*=Tt,Wi.elements[2]*=Tt,Wi.elements[4]*=wt,Wi.elements[5]*=wt,Wi.elements[6]*=wt,Wi.elements[8]*=Rt,Wi.elements[9]*=Rt,Wi.elements[10]*=Rt,xt.setFromRotationMatrix(Wi),vt.x=Mt,vt.y=St,vt.z=bt,this}makePerspective(_t,xt,vt,yt,Mt,St,bt=2000,Et=!1){let Tt=this.elements,wt=2*Mt/(xt-_t),Rt=2*Mt/(vt-yt),Ct=(xt+_t)/(xt-_t),It=(vt+yt)/(vt-yt),Dt,Ft;if(Et)Dt=Mt/(St-Mt),Ft=St*Mt/(St-Mt);else if(bt===2000)Dt=-(St+Mt)/(St-Mt),Ft=-2*St*Mt/(St-Mt);else if(bt===2001)Dt=-St/(St-Mt),Ft=-St*Mt/(St-Mt);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+bt);return Tt[0]=wt,Tt[4]=0,Tt[8]=Ct,Tt[12]=0,Tt[1]=0,Tt[5]=Rt,Tt[9]=It,Tt[13]=0,Tt[2]=0,Tt[6]=0,Tt[10]=Dt,Tt[14]=Ft,Tt[3]=0,Tt[7]=0,Tt[11]=-1,Tt[15]=0,this}makeOrthographic(_t,xt,vt,yt,Mt,St,bt=2000,Et=!1){let Tt=this.elements,wt=2/(xt-_t),Rt=2/(vt-yt),Ct=-(xt+_t)/(xt-_t),It=-(vt+yt)/(vt-yt),Dt,Ft;if(Et)Dt=1/(St-Mt),Ft=St/(St-Mt);else if(bt===2000)Dt=-2/(St-Mt),Ft=-(St+Mt)/(St-Mt);else if(bt===2001)Dt=-1/(St-Mt),Ft=-Mt/(St-Mt);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+bt);return Tt[0]=wt,Tt[4]=0,Tt[8]=0,Tt[12]=Ct,Tt[1]=0,Tt[5]=Rt,Tt[9]=0,Tt[13]=It,Tt[2]=0,Tt[6]=0,Tt[10]=Dt,Tt[14]=Ft,Tt[3]=0,Tt[7]=0,Tt[11]=0,Tt[15]=1,this}equals(_t){let xt=this.elements,vt=_t.elements;for(let yt=0;yt<16;yt++)if(xt[yt]!==vt[yt])return!1;return!0}fromArray(_t,xt=0){for(let vt=0;vt<16;vt++)this.elements[vt]=_t[vt+xt];return this}toArray(_t=[],xt=0){let vt=this.elements;return _t[xt]=vt[0],_t[xt+1]=vt[1],_t[xt+2]=vt[2],_t[xt+3]=vt[3],_t[xt+4]=vt[4],_t[xt+5]=vt[5],_t[xt+6]=vt[6],_t[xt+7]=vt[7],_t[xt+8]=vt[8],_t[xt+9]=vt[9],_t[xt+10]=vt[10],_t[xt+11]=vt[11],_t[xt+12]=vt[12],_t[xt+13]=vt[13],_t[xt+14]=vt[14],_t[xt+15]=vt[15],_t}}var Gs=new e,Wi=new a,xu=new e(0,0,0),vu=new e(1,1,1),ms=new e,Wr=new e,Fi=new e,wl=new a,Rl=new H;class Zi{constructor(_t=0,xt=0,vt=0,yt=Zi.DEFAULT_ORDER){this.isEuler=!0,this._x=_t,this._y=xt,this._z=vt,this._order=yt}get x(){return this._x}set x(_t){this._x=_t,this._onChangeCallback()}get y(){return this._y}set y(_t){this._y=_t,this._onChangeCallback()}get z(){return this._z}set z(_t){this._z=_t,this._onChangeCallback()}get order(){return this._order}set order(_t){this._order=_t,this._onChangeCallback()}set(_t,xt,vt,yt=this._order){return this._x=_t,this._y=xt,this._z=vt,this._order=yt,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(_t){return this._x=_t._x,this._y=_t._y,this._z=_t._z,this._order=_t._order,this._onChangeCallback(),this}setFromRotationMatrix(_t,xt=this._order,vt=!0){let yt=_t.elements,Mt=yt[0],St=yt[4],bt=yt[8],Et=yt[1],Tt=yt[5],wt=yt[9],Rt=yt[2],Ct=yt[6],It=yt[10];switch(xt){case"XYZ":if(this._y=Math.asin(ei(bt,-1,1)),Math.abs(bt)<0.9999999)this._x=Math.atan2(-wt,It),this._z=Math.atan2(-St,Mt);else this._x=Math.atan2(Ct,Tt),this._z=0;break;case"YXZ":if(this._x=Math.asin(-ei(wt,-1,1)),Math.abs(wt)<0.9999999)this._y=Math.atan2(bt,It),this._z=Math.atan2(Et,Tt);else this._y=Math.atan2(-Rt,Mt),this._z=0;break;case"ZXY":if(this._x=Math.asin(ei(Ct,-1,1)),Math.abs(Ct)<0.9999999)this._y=Math.atan2(-Rt,It),this._z=Math.atan2(-St,Tt);else this._y=0,this._z=Math.atan2(Et,Mt);break;case"ZYX":if(this._y=Math.asin(-ei(Rt,-1,1)),Math.abs(Rt)<0.9999999)this._x=Math.atan2(Ct,It),this._z=Math.atan2(Et,Mt);else this._x=0,this._z=Math.atan2(-St,Tt);break;case"YZX":if(this._z=Math.asin(ei(Et,-1,1)),Math.abs(Et)<0.9999999)this._x=Math.atan2(-wt,Tt),this._y=Math.atan2(-Rt,Mt);else this._x=0,this._y=Math.atan2(bt,It);break;case"XZY":if(this._z=Math.asin(-ei(St,-1,1)),Math.abs(St)<0.9999999)this._x=Math.atan2(Ct,Tt),this._y=Math.atan2(bt,Mt);else this._x=Math.atan2(-wt,It),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+xt)}if(this._order=xt,vt===!0)this._onChangeCallback();return this}setFromQuaternion(_t,xt,vt){return wl.makeRotationFromQuaternion(_t),this.setFromRotationMatrix(wl,xt,vt)}setFromVector3(_t,xt=this._order){return this.set(_t.x,_t.y,_t.z,xt)}reorder(_t){return Rl.setFromEuler(this),this.setFromQuaternion(Rl,_t)}equals(_t){return _t._x===this._x&&_t._y===this._y&&_t._z===this._z&&_t._order===this._order}fromArray(_t){if(this._x=_t[0],this._y=_t[1],this._z=_t[2],_t[3]!==void 0)this._order=_t[3];return this._onChangeCallback(),this}toArray(_t=[],xt=0){return _t[xt]=this._x,_t[xt+1]=this._y,_t[xt+2]=this._z,_t[xt+3]=this._order,_t}_onChange(_t){return this._onChangeCallback=_t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Zi.DEFAULT_ORDER="XYZ";class Lr{constructor(){this.mask=1}set(_t){this.mask=(1<<_t|0)>>>0}enable(_t){this.mask|=1<<_t|0}enableAll(){this.mask=-1}toggle(_t){this.mask^=1<<_t|0}disable(_t){this.mask&=~(1<<_t|0)}disableAll(){this.mask=0}test(_t){return(this.mask&_t.mask)!==0}isEnabled(_t){return(this.mask&(1<<_t|0))!==0}}var yu=0,Cl=new e,Vs=new H,is=new a,Xr=new e,mr=new e,Mu=new e,Su=new H,Il=new e(1,0,0),Pl=new e(0,1,0),Ll=new e(0,0,1),Dl={type:"added"},bu={type:"removed"},Ws={type:"childadded",child:null},Za={type:"childremoved",child:null};class u extends vs{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=Yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=u.DEFAULT_UP.clone();let _t=new e,xt=new Zi,vt=new H,yt=new e(1,1,1);function Mt(){vt.setFromEuler(xt,!1)}function St(){xt.setFromQuaternion(vt,void 0,!1)}xt._onChange(Mt),vt._onChange(St),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:_t},rotation:{configurable:!0,enumerable:!0,value:xt},quaternion:{configurable:!0,enumerable:!0,value:vt},scale:{configurable:!0,enumerable:!0,value:yt},modelViewMatrix:{value:new a},normalMatrix:{value:new Qn}}),this.matrix=new a,this.matrixWorld=new a,this.matrixAutoUpdate=u.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=u.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(_t){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(_t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(_t){return this.quaternion.premultiply(_t),this}setRotationFromAxisAngle(_t,xt){this.quaternion.setFromAxisAngle(_t,xt)}setRotationFromEuler(_t){this.quaternion.setFromEuler(_t,!0)}setRotationFromMatrix(_t){this.quaternion.setFromRotationMatrix(_t)}setRotationFromQuaternion(_t){this.quaternion.copy(_t)}rotateOnAxis(_t,xt){return Vs.setFromAxisAngle(_t,xt),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(_t,xt){return Vs.setFromAxisAngle(_t,xt),this.quaternion.premultiply(Vs),this}rotateX(_t){return this.rotateOnAxis(Il,_t)}rotateY(_t){return this.rotateOnAxis(Pl,_t)}rotateZ(_t){return this.rotateOnAxis(Ll,_t)}translateOnAxis(_t,xt){return Cl.copy(_t).applyQuaternion(this.quaternion),this.position.add(Cl.multiplyScalar(xt)),this}translateX(_t){return this.translateOnAxis(Il,_t)}translateY(_t){return this.translateOnAxis(Pl,_t)}translateZ(_t){return this.translateOnAxis(Ll,_t)}localToWorld(_t){return this.updateWorldMatrix(!0,!1),_t.applyMatrix4(this.matrixWorld)}worldToLocal(_t){return this.updateWorldMatrix(!0,!1),_t.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(_t,xt,vt){if(_t.isVector3)Xr.copy(_t);else Xr.set(_t,xt,vt);let yt=this.parent;if(this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)is.lookAt(mr,Xr,this.up);else is.lookAt(Xr,mr,this.up);if(this.quaternion.setFromRotationMatrix(is),yt)is.extractRotation(yt.matrixWorld),Vs.setFromRotationMatrix(is),this.quaternion.premultiply(Vs.invert())}add(_t){if(arguments.length>1){for(let xt=0;xt<arguments.length;xt++)this.add(arguments[xt]);return this}if(_t===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",_t),this;if(_t&&_t.isObject3D)_t.removeFromParent(),_t.parent=this,this.children.push(_t),_t.dispatchEvent(Dl),Ws.child=_t,this.dispatchEvent(Ws),Ws.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",_t);return this}remove(_t){if(arguments.length>1){for(let vt=0;vt<arguments.length;vt++)this.remove(arguments[vt]);return this}let xt=this.children.indexOf(_t);if(xt!==-1)_t.parent=null,this.children.splice(xt,1),_t.dispatchEvent(bu),Za.child=_t,this.dispatchEvent(Za),Za.child=null;return this}removeFromParent(){let _t=this.parent;if(_t!==null)_t.remove(this);return this}clear(){return this.remove(...this.children)}attach(_t){if(this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),_t.parent!==null)_t.parent.updateWorldMatrix(!0,!1),is.multiply(_t.parent.matrixWorld);return _t.applyMatrix4(is),_t.removeFromParent(),_t.parent=this,this.children.push(_t),_t.updateWorldMatrix(!1,!0),_t.dispatchEvent(Dl),Ws.child=_t,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(_t){return this.getObjectByProperty("id",_t)}getObjectByName(_t){return this.getObjectByProperty("name",_t)}getObjectByProperty(_t,xt){if(this[_t]===xt)return this;for(let vt=0,yt=this.children.length;vt<yt;vt++){let St=this.children[vt].getObjectByProperty(_t,xt);if(St!==void 0)return St}return}getObjectsByProperty(_t,xt,vt=[]){if(this[_t]===xt)vt.push(this);let yt=this.children;for(let Mt=0,St=yt.length;Mt<St;Mt++)yt[Mt].getObjectsByProperty(_t,xt,vt);return vt}getWorldPosition(_t){return this.updateWorldMatrix(!0,!1),_t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(_t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,_t,Mu),_t}getWorldScale(_t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,Su,_t),_t}getWorldDirection(_t){this.updateWorldMatrix(!0,!1);let xt=this.matrixWorld.elements;return _t.set(xt[8],xt[9],xt[10]).normalize()}raycast(){}traverse(_t){_t(this);let xt=this.children;for(let vt=0,yt=xt.length;vt<yt;vt++)xt[vt].traverse(_t)}traverseVisible(_t){if(this.visible===!1)return;_t(this);let xt=this.children;for(let vt=0,yt=xt.length;vt<yt;vt++)xt[vt].traverseVisible(_t)}traverseAncestors(_t){let xt=this.parent;if(xt!==null)_t(xt),xt.traverseAncestors(_t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(_t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||_t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,_t=!0}let xt=this.children;for(let vt=0,yt=xt.length;vt<yt;vt++)xt[vt].updateMatrixWorld(_t)}updateWorldMatrix(_t,xt){let vt=this.parent;if(_t===!0&&vt!==null)vt.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(xt===!0){let yt=this.children;for(let Mt=0,St=yt.length;Mt<St;Mt++)yt[Mt].updateWorldMatrix(!1,!0)}}toJSON(_t){let xt=_t===void 0||typeof _t==="string",vt={};if(xt)_t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},vt.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let yt={};if(yt.uuid=this.uuid,yt.type=this.type,this.name!=="")yt.name=this.name;if(this.castShadow===!0)yt.castShadow=!0;if(this.receiveShadow===!0)yt.receiveShadow=!0;if(this.visible===!1)yt.visible=!1;if(this.frustumCulled===!1)yt.frustumCulled=!1;if(this.renderOrder!==0)yt.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)yt.userData=this.userData;if(yt.layers=this.layers.mask,yt.matrix=this.matrix.toArray(),yt.up=this.up.toArray(),this.matrixAutoUpdate===!1)yt.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(yt.type="InstancedMesh",yt.count=this.count,yt.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)yt.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(yt.type="BatchedMesh",yt.perObjectFrustumCulled=this.perObjectFrustumCulled,yt.sortObjects=this.sortObjects,yt.drawRanges=this._drawRanges,yt.reservedRanges=this._reservedRanges,yt.geometryInfo=this._geometryInfo.map((bt)=>({...bt,boundingBox:bt.boundingBox?bt.boundingBox.toJSON():void 0,boundingSphere:bt.boundingSphere?bt.boundingSphere.toJSON():void 0})),yt.instanceInfo=this._instanceInfo.map((bt)=>({...bt})),yt.availableInstanceIds=this._availableInstanceIds.slice(),yt.availableGeometryIds=this._availableGeometryIds.slice(),yt.nextIndexStart=this._nextIndexStart,yt.nextVertexStart=this._nextVertexStart,yt.geometryCount=this._geometryCount,yt.maxInstanceCount=this._maxInstanceCount,yt.maxVertexCount=this._maxVertexCount,yt.maxIndexCount=this._maxIndexCount,yt.geometryInitialized=this._geometryInitialized,yt.matricesTexture=this._matricesTexture.toJSON(_t),yt.indirectTexture=this._indirectTexture.toJSON(_t),this._colorsTexture!==null)yt.colorsTexture=this._colorsTexture.toJSON(_t);if(this.boundingSphere!==null)yt.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)yt.boundingBox=this.boundingBox.toJSON()}function Mt(bt,Et){if(bt[Et.uuid]===void 0)bt[Et.uuid]=Et.toJSON(_t);return Et.uuid}if(this.isScene){if(this.background){if(this.background.isColor)yt.background=this.background.toJSON();else if(this.background.isTexture)yt.background=this.background.toJSON(_t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)yt.environment=this.environment.toJSON(_t).uuid}else if(this.isMesh||this.isLine||this.isPoints){yt.geometry=Mt(_t.geometries,this.geometry);let bt=this.geometry.parameters;if(bt!==void 0&&bt.shapes!==void 0){let Et=bt.shapes;if(Array.isArray(Et))for(let Tt=0,wt=Et.length;Tt<wt;Tt++){let Rt=Et[Tt];Mt(_t.shapes,Rt)}else Mt(_t.shapes,Et)}}if(this.isSkinnedMesh){if(yt.bindMode=this.bindMode,yt.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)Mt(_t.skeletons,this.skeleton),yt.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let bt=[];for(let Et=0,Tt=this.material.length;Et<Tt;Et++)bt.push(Mt(_t.materials,this.material[Et]));yt.material=bt}else yt.material=Mt(_t.materials,this.material);if(this.children.length>0){yt.children=[];for(let bt=0;bt<this.children.length;bt++)yt.children.push(this.children[bt].toJSON(_t).object)}if(this.animations.length>0){yt.animations=[];for(let bt=0;bt<this.animations.length;bt++){let Et=this.animations[bt];yt.animations.push(Mt(_t.animations,Et))}}if(xt){let bt=St(_t.geometries),Et=St(_t.materials),Tt=St(_t.textures),wt=St(_t.images),Rt=St(_t.shapes),Ct=St(_t.skeletons),It=St(_t.animations),Dt=St(_t.nodes);if(bt.length>0)vt.geometries=bt;if(Et.length>0)vt.materials=Et;if(Tt.length>0)vt.textures=Tt;if(wt.length>0)vt.images=wt;if(Rt.length>0)vt.shapes=Rt;if(Ct.length>0)vt.skeletons=Ct;if(It.length>0)vt.animations=It;if(Dt.length>0)vt.nodes=Dt}return vt.object=yt,vt;function St(bt){let Et=[];for(let Tt in bt){let wt=bt[Tt];delete wt.metadata,Et.push(wt)}return Et}}clone(_t){return new this.constructor().copy(this,_t)}copy(_t,xt=!0){if(this.name=_t.name,this.up.copy(_t.up),this.position.copy(_t.position),this.rotation.order=_t.rotation.order,this.quaternion.copy(_t.quaternion),this.scale.copy(_t.scale),this.matrix.copy(_t.matrix),this.matrixWorld.copy(_t.matrixWorld),this.matrixAutoUpdate=_t.matrixAutoUpdate,this.matrixWorldAutoUpdate=_t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=_t.matrixWorldNeedsUpdate,this.layers.mask=_t.layers.mask,this.visible=_t.visible,this.castShadow=_t.castShadow,this.receiveShadow=_t.receiveShadow,this.frustumCulled=_t.frustumCulled,this.renderOrder=_t.renderOrder,this.animations=_t.animations.slice(),this.userData=JSON.parse(JSON.stringify(_t.userData)),xt===!0)for(let vt=0;vt<_t.children.length;vt++){let yt=_t.children[vt];this.add(yt.clone())}return this}}u.DEFAULT_UP=new e(0,1,0);u.DEFAULT_MATRIX_AUTO_UPDATE=!0;u.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xi=new e,ss=new e,Ja=new e,rs=new e,Xs=new e,qs=new e,Ul=new e,$a=new e,Ka=new e,Qa=new e,ja=new ai,to=new ai,eo=new ai;class Bi{constructor(_t=new e,xt=new e,vt=new e){this.a=_t,this.b=xt,this.c=vt}static getNormal(_t,xt,vt,yt){yt.subVectors(vt,xt),Xi.subVectors(_t,xt),yt.cross(Xi);let Mt=yt.lengthSq();if(Mt>0)return yt.multiplyScalar(1/Math.sqrt(Mt));return yt.set(0,0,0)}static getBarycoord(_t,xt,vt,yt,Mt){Xi.subVectors(yt,xt),ss.subVectors(vt,xt),Ja.subVectors(_t,xt);let St=Xi.dot(Xi),bt=Xi.dot(ss),Et=Xi.dot(Ja),Tt=ss.dot(ss),wt=ss.dot(Ja),Rt=St*Tt-bt*bt;if(Rt===0)return Mt.set(0,0,0),null;let Ct=1/Rt,It=(Tt*Et-bt*wt)*Ct,Dt=(St*wt-bt*Et)*Ct;return Mt.set(1-It-Dt,Dt,It)}static containsPoint(_t,xt,vt,yt){if(this.getBarycoord(_t,xt,vt,yt,rs)===null)return!1;return rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(_t,xt,vt,yt,Mt,St,bt,Et){if(this.getBarycoord(_t,xt,vt,yt,rs)===null){if(Et.x=0,Et.y=0,"z"in Et)Et.z=0;if("w"in Et)Et.w=0;return null}return Et.setScalar(0),Et.addScaledVector(Mt,rs.x),Et.addScaledVector(St,rs.y),Et.addScaledVector(bt,rs.z),Et}static getInterpolatedAttribute(_t,xt,vt,yt,Mt,St){return ja.setScalar(0),to.setScalar(0),eo.setScalar(0),ja.fromBufferAttribute(_t,xt),to.fromBufferAttribute(_t,vt),eo.fromBufferAttribute(_t,yt),St.setScalar(0),St.addScaledVector(ja,Mt.x),St.addScaledVector(to,Mt.y),St.addScaledVector(eo,Mt.z),St}static isFrontFacing(_t,xt,vt,yt){return Xi.subVectors(vt,xt),ss.subVectors(_t,xt),Xi.cross(ss).dot(yt)<0?!0:!1}set(_t,xt,vt){return this.a.copy(_t),this.b.copy(xt),this.c.copy(vt),this}setFromPointsAndIndices(_t,xt,vt,yt){return this.a.copy(_t[xt]),this.b.copy(_t[vt]),this.c.copy(_t[yt]),this}setFromAttributeAndIndices(_t,xt,vt,yt){return this.a.fromBufferAttribute(_t,xt),this.b.fromBufferAttribute(_t,vt),this.c.fromBufferAttribute(_t,yt),this}clone(){return new this.constructor().copy(this)}copy(_t){return this.a.copy(_t.a),this.b.copy(_t.b),this.c.copy(_t.c),this}getArea(){return Xi.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),Xi.cross(ss).length()*0.5}getMidpoint(_t){return _t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(_t){return Bi.getNormal(this.a,this.b,this.c,_t)}getPlane(_t){return _t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(_t,xt){return Bi.getBarycoord(_t,this.a,this.b,this.c,xt)}getInterpolation(_t,xt,vt,yt,Mt){return Bi.getInterpolation(_t,this.a,this.b,this.c,xt,vt,yt,Mt)}containsPoint(_t){return Bi.containsPoint(_t,this.a,this.b,this.c)}isFrontFacing(_t){return Bi.isFrontFacing(this.a,this.b,this.c,_t)}intersectsBox(_t){return _t.intersectsTriangle(this)}closestPointToPoint(_t,xt){let vt=this.a,yt=this.b,Mt=this.c,St,bt;Xs.subVectors(yt,vt),qs.subVectors(Mt,vt),$a.subVectors(_t,vt);let Et=Xs.dot($a),Tt=qs.dot($a);if(Et<=0&&Tt<=0)return xt.copy(vt);Ka.subVectors(_t,yt);let wt=Xs.dot(Ka),Rt=qs.dot(Ka);if(wt>=0&&Rt<=wt)return xt.copy(yt);let Ct=Et*Rt-wt*Tt;if(Ct<=0&&Et>=0&&wt<=0)return St=Et/(Et-wt),xt.copy(vt).addScaledVector(Xs,St);Qa.subVectors(_t,Mt);let It=Xs.dot(Qa),Dt=qs.dot(Qa);if(Dt>=0&&It<=Dt)return xt.copy(Mt);let Ft=It*Tt-Et*Dt;if(Ft<=0&&Tt>=0&&Dt<=0)return bt=Tt/(Tt-Dt),xt.copy(vt).addScaledVector(qs,bt);let Bt=wt*Dt-It*Rt;if(Bt<=0&&Rt-wt>=0&&It-Dt>=0)return Ul.subVectors(Mt,yt),bt=(Rt-wt)/(Rt-wt+(It-Dt)),xt.copy(yt).addScaledVector(Ul,bt);let Lt=1/(Bt+Ft+Ct);return St=Ft*Lt,bt=Ct*Lt,xt.copy(vt).addScaledVector(Xs,St).addScaledVector(qs,bt)}equals(_t){return _t.a.equals(this.a)&&_t.b.equals(this.b)&&_t.c.equals(this.c)}}var eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gs={h:0,s:0,l:0},qr={h:0,s:0,l:0};function no(_t,xt,vt){if(vt<0)vt+=1;if(vt>1)vt-=1;if(vt<0.16666666666666666)return _t+(xt-_t)*6*vt;if(vt<0.5)return xt;if(vt<0.6666666666666666)return _t+(xt-_t)*6*(0.6666666666666666-vt);return _t}class n{constructor(_t,xt,vt){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(_t,xt,vt)}set(_t,xt,vt){if(xt===void 0&&vt===void 0){let yt=_t;if(yt&&yt.isColor)this.copy(yt);else if(typeof yt==="number")this.setHex(yt);else if(typeof yt==="string")this.setStyle(yt)}else this.setRGB(_t,xt,vt);return this}setScalar(_t){return this.r=_t,this.g=_t,this.b=_t,this}setHex(_t,xt="srgb"){return _t=Math.floor(_t),this.r=(_t>>16&255)/255,this.g=(_t>>8&255)/255,this.b=(_t&255)/255,l.colorSpaceToWorking(this,xt),this}setRGB(_t,xt,vt,yt=l.workingColorSpace){return this.r=_t,this.g=xt,this.b=vt,l.colorSpaceToWorking(this,yt),this}setHSL(_t,xt,vt,yt=l.workingColorSpace){if(_t=Wo(_t,1),xt=ei(xt,0,1),vt=ei(vt,0,1),xt===0)this.r=this.g=this.b=vt;else{let Mt=vt<=0.5?vt*(1+xt):vt+xt-vt*xt,St=2*vt-Mt;this.r=no(St,Mt,_t+0.3333333333333333),this.g=no(St,Mt,_t),this.b=no(St,Mt,_t-0.3333333333333333)}return l.colorSpaceToWorking(this,yt),this}setStyle(_t,xt="srgb"){function vt(Mt){if(Mt===void 0)return;if(parseFloat(Mt)<1)console.warn("THREE.Color: Alpha component of "+_t+" will be ignored.")}let yt;if(yt=/^(\w+)\(([^\)]*)\)/.exec(_t)){let Mt,St=yt[1],bt=yt[2];switch(St){case"rgb":case"rgba":if(Mt=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(bt))return vt(Mt[4]),this.setRGB(Math.min(255,parseInt(Mt[1],10))/255,Math.min(255,parseInt(Mt[2],10))/255,Math.min(255,parseInt(Mt[3],10))/255,xt);if(Mt=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(bt))return vt(Mt[4]),this.setRGB(Math.min(100,parseInt(Mt[1],10))/100,Math.min(100,parseInt(Mt[2],10))/100,Math.min(100,parseInt(Mt[3],10))/100,xt);break;case"hsl":case"hsla":if(Mt=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(bt))return vt(Mt[4]),this.setHSL(parseFloat(Mt[1])/360,parseFloat(Mt[2])/100,parseFloat(Mt[3])/100,xt);break;default:console.warn("THREE.Color: Unknown color model "+_t)}}else if(yt=/^\#([A-Fa-f\d]+)$/.exec(_t)){let Mt=yt[1],St=Mt.length;if(St===3)return this.setRGB(parseInt(Mt.charAt(0),16)/15,parseInt(Mt.charAt(1),16)/15,parseInt(Mt.charAt(2),16)/15,xt);else if(St===6)return this.setHex(parseInt(Mt,16),xt);else console.warn("THREE.Color: Invalid hex color "+_t)}else if(_t&&_t.length>0)return this.setColorName(_t,xt);return this}setColorName(_t,xt="srgb"){let vt=eh[_t.toLowerCase()];if(vt!==void 0)this.setHex(vt,xt);else console.warn("THREE.Color: Unknown color "+_t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(_t){return this.r=_t.r,this.g=_t.g,this.b=_t.b,this}copySRGBToLinear(_t){return this.r=cs(_t.r),this.g=cs(_t.g),this.b=cs(_t.b),this}copyLinearToSRGB(_t){return this.r=nr(_t.r),this.g=nr(_t.g),this.b=nr(_t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(_t="srgb"){return l.workingToColorSpace(Ci.copy(this),_t),Math.round(ei(Ci.r*255,0,255))*65536+Math.round(ei(Ci.g*255,0,255))*256+Math.round(ei(Ci.b*255,0,255))}getHexString(_t="srgb"){return("000000"+this.getHex(_t).toString(16)).slice(-6)}getHSL(_t,xt=l.workingColorSpace){l.workingToColorSpace(Ci.copy(this),xt);let{r:vt,g:yt,b:Mt}=Ci,St=Math.max(vt,yt,Mt),bt=Math.min(vt,yt,Mt),Et,Tt,wt=(bt+St)/2;if(bt===St)Et=0,Tt=0;else{let Rt=St-bt;switch(Tt=wt<=0.5?Rt/(St+bt):Rt/(2-St-bt),St){case vt:Et=(yt-Mt)/Rt+(yt<Mt?6:0);break;case yt:Et=(Mt-vt)/Rt+2;break;case Mt:Et=(vt-yt)/Rt+4;break}Et/=6}return _t.h=Et,_t.s=Tt,_t.l=wt,_t}getRGB(_t,xt=l.workingColorSpace){return l.workingToColorSpace(Ci.copy(this),xt),_t.r=Ci.r,_t.g=Ci.g,_t.b=Ci.b,_t}getStyle(_t="srgb"){l.workingToColorSpace(Ci.copy(this),_t);let{r:xt,g:vt,b:yt}=Ci;if(_t!=="srgb")return`color(${_t} ${xt.toFixed(3)} ${vt.toFixed(3)} ${yt.toFixed(3)})`;return`rgb(${Math.round(xt*255)},${Math.round(vt*255)},${Math.round(yt*255)})`}offsetHSL(_t,xt,vt){return this.getHSL(gs),this.setHSL(gs.h+_t,gs.s+xt,gs.l+vt)}add(_t){return this.r+=_t.r,this.g+=_t.g,this.b+=_t.b,this}addColors(_t,xt){return this.r=_t.r+xt.r,this.g=_t.g+xt.g,this.b=_t.b+xt.b,this}addScalar(_t){return this.r+=_t,this.g+=_t,this.b+=_t,this}sub(_t){return this.r=Math.max(0,this.r-_t.r),this.g=Math.max(0,this.g-_t.g),this.b=Math.max(0,this.b-_t.b),this}multiply(_t){return this.r*=_t.r,this.g*=_t.g,this.b*=_t.b,this}multiplyScalar(_t){return this.r*=_t,this.g*=_t,this.b*=_t,this}lerp(_t,xt){return this.r+=(_t.r-this.r)*xt,this.g+=(_t.g-this.g)*xt,this.b+=(_t.b-this.b)*xt,this}lerpColors(_t,xt,vt){return this.r=_t.r+(xt.r-_t.r)*vt,this.g=_t.g+(xt.g-_t.g)*vt,this.b=_t.b+(xt.b-_t.b)*vt,this}lerpHSL(_t,xt){this.getHSL(gs),_t.getHSL(qr);let vt=Tr(gs.h,qr.h,xt),yt=Tr(gs.s,qr.s,xt),Mt=Tr(gs.l,qr.l,xt);return this.setHSL(vt,yt,Mt),this}setFromVector3(_t){return this.r=_t.x,this.g=_t.y,this.b=_t.z,this}applyMatrix3(_t){let xt=this.r,vt=this.g,yt=this.b,Mt=_t.elements;return this.r=Mt[0]*xt+Mt[3]*vt+Mt[6]*yt,this.g=Mt[1]*xt+Mt[4]*vt+Mt[7]*yt,this.b=Mt[2]*xt+Mt[5]*vt+Mt[8]*yt,this}equals(_t){return _t.r===this.r&&_t.g===this.g&&_t.b===this.b}fromArray(_t,xt=0){return this.r=_t[xt],this.g=_t[xt+1],this.b=_t[xt+2],this}toArray(_t=[],xt=0){return _t[xt]=this.r,_t[xt+1]=this.g,_t[xt+2]=this.b,_t}fromBufferAttribute(_t,xt){return this.r=_t.getX(xt),this.g=_t.getY(xt),this.b=_t.getZ(xt),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Ci=new n;n.NAMES=eh;var Eu=0;class k extends vs{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=Yi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new n(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(_t){if(this._alphaTest>0!==_t>0)this.version++;this._alphaTest=_t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(_t){if(_t===void 0)return;for(let xt in _t){let vt=_t[xt];if(vt===void 0){console.warn(`THREE.Material: parameter '${xt}' has value of undefined.`);continue}let yt=this[xt];if(yt===void 0){console.warn(`THREE.Material: '${xt}' is not a property of THREE.${this.type}.`);continue}if(yt&&yt.isColor)yt.set(vt);else if(yt&&yt.isVector3&&(vt&&vt.isVector3))yt.copy(vt);else this[xt]=vt}}toJSON(_t){let xt=_t===void 0||typeof _t==="string";if(xt)_t={textures:{},images:{}};let vt={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(vt.uuid=this.uuid,vt.type=this.type,this.name!=="")vt.name=this.name;if(this.color&&this.color.isColor)vt.color=this.color.getHex();if(this.roughness!==void 0)vt.roughness=this.roughness;if(this.metalness!==void 0)vt.metalness=this.metalness;if(this.sheen!==void 0)vt.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)vt.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)vt.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)vt.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)vt.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)vt.specular=this.specular.getHex();if(this.specularIntensity!==void 0)vt.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)vt.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)vt.shininess=this.shininess;if(this.clearcoat!==void 0)vt.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)vt.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)vt.clearcoatMap=this.clearcoatMap.toJSON(_t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)vt.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(_t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)vt.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(_t).uuid,vt.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)vt.sheenColorMap=this.sheenColorMap.toJSON(_t).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)vt.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(_t).uuid;if(this.dispersion!==void 0)vt.dispersion=this.dispersion;if(this.iridescence!==void 0)vt.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)vt.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)vt.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)vt.iridescenceMap=this.iridescenceMap.toJSON(_t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)vt.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(_t).uuid;if(this.anisotropy!==void 0)vt.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)vt.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)vt.anisotropyMap=this.anisotropyMap.toJSON(_t).uuid;if(this.map&&this.map.isTexture)vt.map=this.map.toJSON(_t).uuid;if(this.matcap&&this.matcap.isTexture)vt.matcap=this.matcap.toJSON(_t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)vt.alphaMap=this.alphaMap.toJSON(_t).uuid;if(this.lightMap&&this.lightMap.isTexture)vt.lightMap=this.lightMap.toJSON(_t).uuid,vt.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)vt.aoMap=this.aoMap.toJSON(_t).uuid,vt.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)vt.bumpMap=this.bumpMap.toJSON(_t).uuid,vt.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)vt.normalMap=this.normalMap.toJSON(_t).uuid,vt.normalMapType=this.normalMapType,vt.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)vt.displacementMap=this.displacementMap.toJSON(_t).uuid,vt.displacementScale=this.displacementScale,vt.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)vt.roughnessMap=this.roughnessMap.toJSON(_t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)vt.metalnessMap=this.metalnessMap.toJSON(_t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)vt.emissiveMap=this.emissiveMap.toJSON(_t).uuid;if(this.specularMap&&this.specularMap.isTexture)vt.specularMap=this.specularMap.toJSON(_t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)vt.specularIntensityMap=this.specularIntensityMap.toJSON(_t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)vt.specularColorMap=this.specularColorMap.toJSON(_t).uuid;if(this.envMap&&this.envMap.isTexture){if(vt.envMap=this.envMap.toJSON(_t).uuid,this.combine!==void 0)vt.combine=this.combine}if(this.envMapRotation!==void 0)vt.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)vt.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)vt.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)vt.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)vt.gradientMap=this.gradientMap.toJSON(_t).uuid;if(this.transmission!==void 0)vt.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)vt.transmissionMap=this.transmissionMap.toJSON(_t).uuid;if(this.thickness!==void 0)vt.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)vt.thicknessMap=this.thicknessMap.toJSON(_t).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)vt.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)vt.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)vt.size=this.size;if(this.shadowSide!==null)vt.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)vt.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)vt.blending=this.blending;if(this.side!==0)vt.side=this.side;if(this.vertexColors===!0)vt.vertexColors=!0;if(this.opacity<1)vt.opacity=this.opacity;if(this.transparent===!0)vt.transparent=!0;if(this.blendSrc!==204)vt.blendSrc=this.blendSrc;if(this.blendDst!==205)vt.blendDst=this.blendDst;if(this.blendEquation!==100)vt.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)vt.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)vt.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)vt.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)vt.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)vt.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)vt.depthFunc=this.depthFunc;if(this.depthTest===!1)vt.depthTest=this.depthTest;if(this.depthWrite===!1)vt.depthWrite=this.depthWrite;if(this.colorWrite===!1)vt.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)vt.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)vt.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)vt.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)vt.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)vt.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)vt.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)vt.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)vt.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)vt.rotation=this.rotation;if(this.polygonOffset===!0)vt.polygonOffset=!0;if(this.polygonOffsetFactor!==0)vt.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)vt.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)vt.linewidth=this.linewidth;if(this.dashSize!==void 0)vt.dashSize=this.dashSize;if(this.gapSize!==void 0)vt.gapSize=this.gapSize;if(this.scale!==void 0)vt.scale=this.scale;if(this.dithering===!0)vt.dithering=!0;if(this.alphaTest>0)vt.alphaTest=this.alphaTest;if(this.alphaHash===!0)vt.alphaHash=!0;if(this.alphaToCoverage===!0)vt.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)vt.premultipliedAlpha=!0;if(this.forceSinglePass===!0)vt.forceSinglePass=!0;if(this.wireframe===!0)vt.wireframe=!0;if(this.wireframeLinewidth>1)vt.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")vt.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")vt.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)vt.flatShading=!0;if(this.visible===!1)vt.visible=!1;if(this.toneMapped===!1)vt.toneMapped=!1;if(this.fog===!1)vt.fog=!1;if(Object.keys(this.userData).length>0)vt.userData=this.userData;function yt(Mt){let St=[];for(let bt in Mt){let Et=Mt[bt];delete Et.metadata,St.push(Et)}return St}if(xt){let Mt=yt(_t.textures),St=yt(_t.images);if(Mt.length>0)vt.textures=Mt;if(St.length>0)vt.images=St}return vt}clone(){return new this.constructor().copy(this)}copy(_t){this.name=_t.name,this.blending=_t.blending,this.side=_t.side,this.vertexColors=_t.vertexColors,this.opacity=_t.opacity,this.transparent=_t.transparent,this.blendSrc=_t.blendSrc,this.blendDst=_t.blendDst,this.blendEquation=_t.blendEquation,this.blendSrcAlpha=_t.blendSrcAlpha,this.blendDstAlpha=_t.blendDstAlpha,this.blendEquationAlpha=_t.blendEquationAlpha,this.blendColor.copy(_t.blendColor),this.blendAlpha=_t.blendAlpha,this.depthFunc=_t.depthFunc,this.depthTest=_t.depthTest,this.depthWrite=_t.depthWrite,this.stencilWriteMask=_t.stencilWriteMask,this.stencilFunc=_t.stencilFunc,this.stencilRef=_t.stencilRef,this.stencilFuncMask=_t.stencilFuncMask,this.stencilFail=_t.stencilFail,this.stencilZFail=_t.stencilZFail,this.stencilZPass=_t.stencilZPass,this.stencilWrite=_t.stencilWrite;let xt=_t.clippingPlanes,vt=null;if(xt!==null){let yt=xt.length;vt=Array(yt);for(let Mt=0;Mt!==yt;++Mt)vt[Mt]=xt[Mt].clone()}return this.clippingPlanes=vt,this.clipIntersection=_t.clipIntersection,this.clipShadows=_t.clipShadows,this.shadowSide=_t.shadowSide,this.colorWrite=_t.colorWrite,this.precision=_t.precision,this.polygonOffset=_t.polygonOffset,this.polygonOffsetFactor=_t.polygonOffsetFactor,this.polygonOffsetUnits=_t.polygonOffsetUnits,this.dithering=_t.dithering,this.alphaTest=_t.alphaTest,this.alphaHash=_t.alphaHash,this.alphaToCoverage=_t.alphaToCoverage,this.premultipliedAlpha=_t.premultipliedAlpha,this.forceSinglePass=_t.forceSinglePass,this.visible=_t.visible,this.toneMapped=_t.toneMapped,this.userData=JSON.parse(JSON.stringify(_t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(_t){if(_t===!0)this.version++}}class s extends k{constructor(_t){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new n(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(_t)}copy(_t){return super.copy(_t),this.color.copy(_t.color),this.map=_t.map,this.lightMap=_t.lightMap,this.lightMapIntensity=_t.lightMapIntensity,this.aoMap=_t.aoMap,this.aoMapIntensity=_t.aoMapIntensity,this.specularMap=_t.specularMap,this.alphaMap=_t.alphaMap,this.envMap=_t.envMap,this.envMapRotation.copy(_t.envMapRotation),this.combine=_t.combine,this.reflectivity=_t.reflectivity,this.refractionRatio=_t.refractionRatio,this.wireframe=_t.wireframe,this.wireframeLinewidth=_t.wireframeLinewidth,this.wireframeLinecap=_t.wireframeLinecap,this.wireframeLinejoin=_t.wireframeLinejoin,this.fog=_t.fog,this}}var ls=Tu();function Tu(){let _t=new ArrayBuffer(4),xt=new Float32Array(_t),vt=new Uint32Array(_t),yt=new Uint32Array(512),Mt=new Uint32Array(512);for(let Tt=0;Tt<256;++Tt){let wt=Tt-127;if(wt<-27)yt[Tt]=0,yt[Tt|256]=32768,Mt[Tt]=24,Mt[Tt|256]=24;else if(wt<-14)yt[Tt]=1024>>-wt-14,yt[Tt|256]=1024>>-wt-14|32768,Mt[Tt]=-wt-1,Mt[Tt|256]=-wt-1;else if(wt<=15)yt[Tt]=wt+15<<10,yt[Tt|256]=wt+15<<10|32768,Mt[Tt]=13,Mt[Tt|256]=13;else if(wt<128)yt[Tt]=31744,yt[Tt|256]=64512,Mt[Tt]=24,Mt[Tt|256]=24;else yt[Tt]=31744,yt[Tt|256]=64512,Mt[Tt]=13,Mt[Tt|256]=13}let St=new Uint32Array(2048),bt=new Uint32Array(64),Et=new Uint32Array(64);for(let Tt=1;Tt<1024;++Tt){let wt=Tt<<13,Rt=0;while((wt&8388608)===0)wt<<=1,Rt-=8388608;wt&=-8388609,Rt+=947912704,St[Tt]=wt|Rt}for(let Tt=1024;Tt<2048;++Tt)St[Tt]=939524096+(Tt-1024<<13);for(let Tt=1;Tt<31;++Tt)bt[Tt]=Tt<<23;bt[31]=1199570944,bt[32]=2147483648;for(let Tt=33;Tt<63;++Tt)bt[Tt]=2147483648+(Tt-32<<23);bt[63]=3347054592;for(let Tt=1;Tt<64;++Tt)if(Tt!==32)Et[Tt]=1024;return{floatView:xt,uint32View:vt,baseTable:yt,shiftTable:Mt,mantissaTable:St,exponentTable:bt,offsetTable:Et}}function Au(_t){if(Math.abs(_t)>65504)console.warn("THREE.DataUtils.toHalfFloat(): Value out of range.");_t=ei(_t,-65504,65504),ls.floatView[0]=_t;let xt=ls.uint32View[0],vt=xt>>23&511;return ls.baseTable[vt]+((xt&8388607)>>ls.shiftTable[vt])}function wu(_t){let xt=_t>>10;return ls.uint32View[0]=ls.mantissaTable[ls.offsetTable[xt]+(_t&1023)]+ls.exponentTable[xt],ls.floatView[0]}class me{static toHalfFloat(_t){return Au(_t)}static fromHalfFloat(_t){return wu(_t)}}var Mi=new e,Yr=new i,Ru=0;class y{constructor(_t,xt,vt=!1){if(Array.isArray(_t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ru++}),this.name="",this.array=_t,this.itemSize=xt,this.count=_t!==void 0?_t.length/xt:0,this.normalized=vt,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(_t){if(_t===!0)this.version++}setUsage(_t){return this.usage=_t,this}addUpdateRange(_t,xt){this.updateRanges.push({start:_t,count:xt})}clearUpdateRanges(){this.updateRanges.length=0}copy(_t){return this.name=_t.name,this.array=new _t.array.constructor(_t.array),this.itemSize=_t.itemSize,this.count=_t.count,this.normalized=_t.normalized,this.usage=_t.usage,this.gpuType=_t.gpuType,this}copyAt(_t,xt,vt){_t*=this.itemSize,vt*=xt.itemSize;for(let yt=0,Mt=this.itemSize;yt<Mt;yt++)this.array[_t+yt]=xt.array[vt+yt];return this}copyArray(_t){return this.array.set(_t),this}applyMatrix3(_t){if(this.itemSize===2)for(let xt=0,vt=this.count;xt<vt;xt++)Yr.fromBufferAttribute(this,xt),Yr.applyMatrix3(_t),this.setXY(xt,Yr.x,Yr.y);else if(this.itemSize===3)for(let xt=0,vt=this.count;xt<vt;xt++)Mi.fromBufferAttribute(this,xt),Mi.applyMatrix3(_t),this.setXYZ(xt,Mi.x,Mi.y,Mi.z);return this}applyMatrix4(_t){for(let xt=0,vt=this.count;xt<vt;xt++)Mi.fromBufferAttribute(this,xt),Mi.applyMatrix4(_t),this.setXYZ(xt,Mi.x,Mi.y,Mi.z);return this}applyNormalMatrix(_t){for(let xt=0,vt=this.count;xt<vt;xt++)Mi.fromBufferAttribute(this,xt),Mi.applyNormalMatrix(_t),this.setXYZ(xt,Mi.x,Mi.y,Mi.z);return this}transformDirection(_t){for(let xt=0,vt=this.count;xt<vt;xt++)Mi.fromBufferAttribute(this,xt),Mi.transformDirection(_t),this.setXYZ(xt,Mi.x,Mi.y,Mi.z);return this}set(_t,xt=0){return this.array.set(_t,xt),this}getComponent(_t,xt){let vt=this.array[_t*this.itemSize+xt];if(this.normalized)vt=qi(vt,this.array);return vt}setComponent(_t,xt,vt){if(this.normalized)vt=oi(vt,this.array);return this.array[_t*this.itemSize+xt]=vt,this}getX(_t){let xt=this.array[_t*this.itemSize];if(this.normalized)xt=qi(xt,this.array);return xt}setX(_t,xt){if(this.normalized)xt=oi(xt,this.array);return this.array[_t*this.itemSize]=xt,this}getY(_t){let xt=this.array[_t*this.itemSize+1];if(this.normalized)xt=qi(xt,this.array);return xt}setY(_t,xt){if(this.normalized)xt=oi(xt,this.array);return this.array[_t*this.itemSize+1]=xt,this}getZ(_t){let xt=this.array[_t*this.itemSize+2];if(this.normalized)xt=qi(xt,this.array);return xt}setZ(_t,xt){if(this.normalized)xt=oi(xt,this.array);return this.array[_t*this.itemSize+2]=xt,this}getW(_t){let xt=this.array[_t*this.itemSize+3];if(this.normalized)xt=qi(xt,this.array);return xt}setW(_t,xt){if(this.normalized)xt=oi(xt,this.array);return this.array[_t*this.itemSize+3]=xt,this}setXY(_t,xt,vt){if(_t*=this.itemSize,this.normalized)xt=oi(xt,this.array),vt=oi(vt,this.array);return this.array[_t+0]=xt,this.array[_t+1]=vt,this}setXYZ(_t,xt,vt,yt){if(_t*=this.itemSize,this.normalized)xt=oi(xt,this.array),vt=oi(vt,this.array),yt=oi(yt,this.array);return this.array[_t+0]=xt,this.array[_t+1]=vt,this.array[_t+2]=yt,this}setXYZW(_t,xt,vt,yt,Mt){if(_t*=this.itemSize,this.normalized)xt=oi(xt,this.array),vt=oi(vt,this.array),yt=oi(yt,this.array),Mt=oi(Mt,this.array);return this.array[_t+0]=xt,this.array[_t+1]=vt,this.array[_t+2]=yt,this.array[_t+3]=Mt,this}onUpload(_t){return this.onUploadCallback=_t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let _t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")_t.name=this.name;if(this.usage!==35044)_t.usage=this.usage;return _t}}class Ea extends y{constructor(_t,xt,vt){super(new Uint16Array(_t),xt,vt)}}class Ta extends y{constructor(_t,xt,vt){super(new Uint32Array(_t),xt,vt)}}class m extends y{constructor(_t,xt,vt){super(new Float32Array(_t),xt,vt)}}var Cu=0,Gi=new a,io=new u,Ys=new e,Oi=new G,gr=new G,Ai=new e;class A extends vs{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=Yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(_t){if(Array.isArray(_t))this.index=new((Xo(_t))?Ta:Ea)(_t,1);else this.index=_t;return this}setIndirect(_t){return this.indirect=_t,this}getIndirect(){return this.indirect}getAttribute(_t){return this.attributes[_t]}setAttribute(_t,xt){return this.attributes[_t]=xt,this}deleteAttribute(_t){return delete this.attributes[_t],this}hasAttribute(_t){return this.attributes[_t]!==void 0}addGroup(_t,xt,vt=0){this.groups.push({start:_t,count:xt,materialIndex:vt})}clearGroups(){this.groups=[]}setDrawRange(_t,xt){this.drawRange.start=_t,this.drawRange.count=xt}applyMatrix4(_t){let xt=this.attributes.position;if(xt!==void 0)xt.applyMatrix4(_t),xt.needsUpdate=!0;let vt=this.attributes.normal;if(vt!==void 0){let Mt=new Qn().getNormalMatrix(_t);vt.applyNormalMatrix(Mt),vt.needsUpdate=!0}let yt=this.attributes.tangent;if(yt!==void 0)yt.transformDirection(_t),yt.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(_t){return Gi.makeRotationFromQuaternion(_t),this.applyMatrix4(Gi),this}rotateX(_t){return Gi.makeRotationX(_t),this.applyMatrix4(Gi),this}rotateY(_t){return Gi.makeRotationY(_t),this.applyMatrix4(Gi),this}rotateZ(_t){return Gi.makeRotationZ(_t),this.applyMatrix4(Gi),this}translate(_t,xt,vt){return Gi.makeTranslation(_t,xt,vt),this.applyMatrix4(Gi),this}scale(_t,xt,vt){return Gi.makeScale(_t,xt,vt),this.applyMatrix4(Gi),this}lookAt(_t){return io.lookAt(_t),io.updateMatrix(),this.applyMatrix4(io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(_t){let xt=this.getAttribute("position");if(xt===void 0){let vt=[];for(let yt=0,Mt=_t.length;yt<Mt;yt++){let St=_t[yt];vt.push(St.x,St.y,St.z||0)}this.setAttribute("position",new m(vt,3))}else{let vt=Math.min(_t.length,xt.count);for(let yt=0;yt<vt;yt++){let Mt=_t[yt];xt.setXYZ(yt,Mt.x,Mt.y,Mt.z||0)}if(_t.length>xt.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");xt.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new G;let _t=this.attributes.position,xt=this.morphAttributes.position;if(_t&&_t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new e(-1/0,-1/0,-1/0),new e(1/0,1/0,1/0));return}if(_t!==void 0){if(this.boundingBox.setFromBufferAttribute(_t),xt)for(let vt=0,yt=xt.length;vt<yt;vt++){let Mt=xt[vt];if(Oi.setFromBufferAttribute(Mt),this.morphTargetsRelative)Ai.addVectors(this.boundingBox.min,Oi.min),this.boundingBox.expandByPoint(Ai),Ai.addVectors(this.boundingBox.max,Oi.max),this.boundingBox.expandByPoint(Ai);else this.boundingBox.expandByPoint(Oi.min),this.boundingBox.expandByPoint(Oi.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new F;let _t=this.attributes.position,xt=this.morphAttributes.position;if(_t&&_t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new e,1/0);return}if(_t){let vt=this.boundingSphere.center;if(Oi.setFromBufferAttribute(_t),xt)for(let Mt=0,St=xt.length;Mt<St;Mt++){let bt=xt[Mt];if(gr.setFromBufferAttribute(bt),this.morphTargetsRelative)Ai.addVectors(Oi.min,gr.min),Oi.expandByPoint(Ai),Ai.addVectors(Oi.max,gr.max),Oi.expandByPoint(Ai);else Oi.expandByPoint(gr.min),Oi.expandByPoint(gr.max)}Oi.getCenter(vt);let yt=0;for(let Mt=0,St=_t.count;Mt<St;Mt++)Ai.fromBufferAttribute(_t,Mt),yt=Math.max(yt,vt.distanceToSquared(Ai));if(xt)for(let Mt=0,St=xt.length;Mt<St;Mt++){let bt=xt[Mt],Et=this.morphTargetsRelative;for(let Tt=0,wt=bt.count;Tt<wt;Tt++){if(Ai.fromBufferAttribute(bt,Tt),Et)Ys.fromBufferAttribute(_t,Tt),Ai.add(Ys);yt=Math.max(yt,vt.distanceToSquared(Ai))}}if(this.boundingSphere.radius=Math.sqrt(yt),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let _t=this.index,xt=this.attributes;if(_t===null||xt.position===void 0||xt.normal===void 0||xt.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:vt,normal:yt,uv:Mt}=xt;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new y(new Float32Array(4*vt.count),4));let St=this.getAttribute("tangent"),bt=[],Et=[];for(let Xt=0;Xt<vt.count;Xt++)bt[Xt]=new e,Et[Xt]=new e;let Tt=new e,wt=new e,Rt=new e,Ct=new i,It=new i,Dt=new i,Ft=new e,Bt=new e;function Lt(Xt,jt,zt){Tt.fromBufferAttribute(vt,Xt),wt.fromBufferAttribute(vt,jt),Rt.fromBufferAttribute(vt,zt),Ct.fromBufferAttribute(Mt,Xt),It.fromBufferAttribute(Mt,jt),Dt.fromBufferAttribute(Mt,zt),wt.sub(Tt),Rt.sub(Tt),It.sub(Ct),Dt.sub(Ct);let kt=1/(It.x*Dt.y-Dt.x*It.y);if(!isFinite(kt))return;Ft.copy(wt).multiplyScalar(Dt.y).addScaledVector(Rt,-It.y).multiplyScalar(kt),Bt.copy(Rt).multiplyScalar(It.x).addScaledVector(wt,-Dt.x).multiplyScalar(kt),bt[Xt].add(Ft),bt[jt].add(Ft),bt[zt].add(Ft),Et[Xt].add(Bt),Et[jt].add(Bt),Et[zt].add(Bt)}let Pt=this.groups;if(Pt.length===0)Pt=[{start:0,count:_t.count}];for(let Xt=0,jt=Pt.length;Xt<jt;++Xt){let zt=Pt[Xt],{start:kt,count:qt}=zt;for(let sn=kt,on=kt+qt;sn<on;sn+=3)Lt(_t.getX(sn+0),_t.getX(sn+1),_t.getX(sn+2))}let Gt=new e,Ot=new e,Vt=new e,Jt=new e;function Wt(Xt){Vt.fromBufferAttribute(yt,Xt),Jt.copy(Vt);let jt=bt[Xt];Gt.copy(jt),Gt.sub(Vt.multiplyScalar(Vt.dot(jt))).normalize(),Ot.crossVectors(Jt,jt);let kt=Ot.dot(Et[Xt])<0?-1:1;St.setXYZW(Xt,Gt.x,Gt.y,Gt.z,kt)}for(let Xt=0,jt=Pt.length;Xt<jt;++Xt){let zt=Pt[Xt],{start:kt,count:qt}=zt;for(let sn=kt,on=kt+qt;sn<on;sn+=3)Wt(_t.getX(sn+0)),Wt(_t.getX(sn+1)),Wt(_t.getX(sn+2))}}computeVertexNormals(){let _t=this.index,xt=this.getAttribute("position");if(xt!==void 0){let vt=this.getAttribute("normal");if(vt===void 0)vt=new y(new Float32Array(xt.count*3),3),this.setAttribute("normal",vt);else for(let Ct=0,It=vt.count;Ct<It;Ct++)vt.setXYZ(Ct,0,0,0);let yt=new e,Mt=new e,St=new e,bt=new e,Et=new e,Tt=new e,wt=new e,Rt=new e;if(_t)for(let Ct=0,It=_t.count;Ct<It;Ct+=3){let Dt=_t.getX(Ct+0),Ft=_t.getX(Ct+1),Bt=_t.getX(Ct+2);yt.fromBufferAttribute(xt,Dt),Mt.fromBufferAttribute(xt,Ft),St.fromBufferAttribute(xt,Bt),wt.subVectors(St,Mt),Rt.subVectors(yt,Mt),wt.cross(Rt),bt.fromBufferAttribute(vt,Dt),Et.fromBufferAttribute(vt,Ft),Tt.fromBufferAttribute(vt,Bt),bt.add(wt),Et.add(wt),Tt.add(wt),vt.setXYZ(Dt,bt.x,bt.y,bt.z),vt.setXYZ(Ft,Et.x,Et.y,Et.z),vt.setXYZ(Bt,Tt.x,Tt.y,Tt.z)}else for(let Ct=0,It=xt.count;Ct<It;Ct+=3)yt.fromBufferAttribute(xt,Ct+0),Mt.fromBufferAttribute(xt,Ct+1),St.fromBufferAttribute(xt,Ct+2),wt.subVectors(St,Mt),Rt.subVectors(yt,Mt),wt.cross(Rt),vt.setXYZ(Ct+0,wt.x,wt.y,wt.z),vt.setXYZ(Ct+1,wt.x,wt.y,wt.z),vt.setXYZ(Ct+2,wt.x,wt.y,wt.z);this.normalizeNormals(),vt.needsUpdate=!0}}normalizeNormals(){let _t=this.attributes.normal;for(let xt=0,vt=_t.count;xt<vt;xt++)Ai.fromBufferAttribute(_t,xt),Ai.normalize(),_t.setXYZ(xt,Ai.x,Ai.y,Ai.z)}toNonIndexed(){function _t(bt,Et){let{array:Tt,itemSize:wt,normalized:Rt}=bt,Ct=new Tt.constructor(Et.length*wt),It=0,Dt=0;for(let Ft=0,Bt=Et.length;Ft<Bt;Ft++){if(bt.isInterleavedBufferAttribute)It=Et[Ft]*bt.data.stride+bt.offset;else It=Et[Ft]*wt;for(let Lt=0;Lt<wt;Lt++)Ct[Dt++]=Tt[It++]}return new y(Ct,wt,Rt)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let xt=new A,vt=this.index.array,yt=this.attributes;for(let bt in yt){let Et=yt[bt],Tt=_t(Et,vt);xt.setAttribute(bt,Tt)}let Mt=this.morphAttributes;for(let bt in Mt){let Et=[],Tt=Mt[bt];for(let wt=0,Rt=Tt.length;wt<Rt;wt++){let Ct=Tt[wt],It=_t(Ct,vt);Et.push(It)}xt.morphAttributes[bt]=Et}xt.morphTargetsRelative=this.morphTargetsRelative;let St=this.groups;for(let bt=0,Et=St.length;bt<Et;bt++){let Tt=St[bt];xt.addGroup(Tt.start,Tt.count,Tt.materialIndex)}return xt}toJSON(){let _t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(_t.uuid=this.uuid,_t.type=this.type,this.name!=="")_t.name=this.name;if(Object.keys(this.userData).length>0)_t.userData=this.userData;if(this.parameters!==void 0){let Et=this.parameters;for(let Tt in Et)if(Et[Tt]!==void 0)_t[Tt]=Et[Tt];return _t}_t.data={attributes:{}};let xt=this.index;if(xt!==null)_t.data.index={type:xt.array.constructor.name,array:Array.prototype.slice.call(xt.array)};let vt=this.attributes;for(let Et in vt){let Tt=vt[Et];_t.data.attributes[Et]=Tt.toJSON(_t.data)}let yt={},Mt=!1;for(let Et in this.morphAttributes){let Tt=this.morphAttributes[Et],wt=[];for(let Rt=0,Ct=Tt.length;Rt<Ct;Rt++){let It=Tt[Rt];wt.push(It.toJSON(_t.data))}if(wt.length>0)yt[Et]=wt,Mt=!0}if(Mt)_t.data.morphAttributes=yt,_t.data.morphTargetsRelative=this.morphTargetsRelative;let St=this.groups;if(St.length>0)_t.data.groups=JSON.parse(JSON.stringify(St));let bt=this.boundingSphere;if(bt!==null)_t.data.boundingSphere=bt.toJSON();return _t}clone(){return new this.constructor().copy(this)}copy(_t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let xt={};this.name=_t.name;let vt=_t.index;if(vt!==null)this.setIndex(vt.clone());let yt=_t.attributes;for(let Tt in yt){let wt=yt[Tt];this.setAttribute(Tt,wt.clone(xt))}let Mt=_t.morphAttributes;for(let Tt in Mt){let wt=[],Rt=Mt[Tt];for(let Ct=0,It=Rt.length;Ct<It;Ct++)wt.push(Rt[Ct].clone(xt));this.morphAttributes[Tt]=wt}this.morphTargetsRelative=_t.morphTargetsRelative;let St=_t.groups;for(let Tt=0,wt=St.length;Tt<wt;Tt++){let Rt=St[Tt];this.addGroup(Rt.start,Rt.count,Rt.materialIndex)}let bt=_t.boundingBox;if(bt!==null)this.boundingBox=bt.clone();let Et=_t.boundingSphere;if(Et!==null)this.boundingSphere=Et.clone();return this.drawRange.start=_t.drawRange.start,this.drawRange.count=_t.drawRange.count,this.userData=_t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Nl=new a,As=new Is,Zr=new F,Fl=new e,Jr=new e,$r=new e,Kr=new e,so=new e,Qr=new e,Ol=new e,jr=new e;class t extends u{constructor(_t=new A,xt=new s){super();this.isMesh=!0,this.type="Mesh",this.geometry=_t,this.material=xt,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(_t,xt){if(super.copy(_t,xt),_t.morphTargetInfluences!==void 0)this.morphTargetInfluences=_t.morphTargetInfluences.slice();if(_t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},_t.morphTargetDictionary);return this.material=Array.isArray(_t.material)?_t.material.slice():_t.material,this.geometry=_t.geometry,this}updateMorphTargets(){let xt=this.geometry.morphAttributes,vt=Object.keys(xt);if(vt.length>0){let yt=xt[vt[0]];if(yt!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Mt=0,St=yt.length;Mt<St;Mt++){let bt=yt[Mt].name||String(Mt);this.morphTargetInfluences.push(0),this.morphTargetDictionary[bt]=Mt}}}}getVertexPosition(_t,xt){let vt=this.geometry,yt=vt.attributes.position,Mt=vt.morphAttributes.position,St=vt.morphTargetsRelative;xt.fromBufferAttribute(yt,_t);let bt=this.morphTargetInfluences;if(Mt&&bt){Qr.set(0,0,0);for(let Et=0,Tt=Mt.length;Et<Tt;Et++){let wt=bt[Et],Rt=Mt[Et];if(wt===0)continue;if(so.fromBufferAttribute(Rt,_t),St)Qr.addScaledVector(so,wt);else Qr.addScaledVector(so.sub(xt),wt)}xt.add(Qr)}return xt}raycast(_t,xt){let vt=this.geometry,yt=this.material,Mt=this.matrixWorld;if(yt===void 0)return;if(vt.boundingSphere===null)vt.computeBoundingSphere();if(Zr.copy(vt.boundingSphere),Zr.applyMatrix4(Mt),As.copy(_t.ray).recast(_t.near),Zr.containsPoint(As.origin)===!1){if(As.intersectSphere(Zr,Fl)===null)return;if(As.origin.distanceToSquared(Fl)>(_t.far-_t.near)**2)return}if(Nl.copy(Mt).invert(),As.copy(_t.ray).applyMatrix4(Nl),vt.boundingBox!==null){if(As.intersectsBox(vt.boundingBox)===!1)return}this._computeIntersections(_t,xt,As)}_computeIntersections(_t,xt,vt){let yt,Mt=this.geometry,St=this.material,bt=Mt.index,Et=Mt.attributes.position,Tt=Mt.attributes.uv,wt=Mt.attributes.uv1,Rt=Mt.attributes.normal,{groups:Ct,drawRange:It}=Mt;if(bt!==null)if(Array.isArray(St))for(let Dt=0,Ft=Ct.length;Dt<Ft;Dt++){let Bt=Ct[Dt],Lt=St[Bt.materialIndex],Pt=Math.max(Bt.start,It.start),Gt=Math.min(bt.count,Math.min(Bt.start+Bt.count,It.start+It.count));for(let Ot=Pt,Vt=Gt;Ot<Vt;Ot+=3){let Jt=bt.getX(Ot),Wt=bt.getX(Ot+1),Xt=bt.getX(Ot+2);if(yt=ta(this,Lt,_t,vt,Tt,wt,Rt,Jt,Wt,Xt),yt)yt.faceIndex=Math.floor(Ot/3),yt.face.materialIndex=Bt.materialIndex,xt.push(yt)}}else{let Dt=Math.max(0,It.start),Ft=Math.min(bt.count,It.start+It.count);for(let Bt=Dt,Lt=Ft;Bt<Lt;Bt+=3){let Pt=bt.getX(Bt),Gt=bt.getX(Bt+1),Ot=bt.getX(Bt+2);if(yt=ta(this,St,_t,vt,Tt,wt,Rt,Pt,Gt,Ot),yt)yt.faceIndex=Math.floor(Bt/3),xt.push(yt)}}else if(Et!==void 0)if(Array.isArray(St))for(let Dt=0,Ft=Ct.length;Dt<Ft;Dt++){let Bt=Ct[Dt],Lt=St[Bt.materialIndex],Pt=Math.max(Bt.start,It.start),Gt=Math.min(Et.count,Math.min(Bt.start+Bt.count,It.start+It.count));for(let Ot=Pt,Vt=Gt;Ot<Vt;Ot+=3){let Jt=Ot,Wt=Ot+1,Xt=Ot+2;if(yt=ta(this,Lt,_t,vt,Tt,wt,Rt,Jt,Wt,Xt),yt)yt.faceIndex=Math.floor(Ot/3),yt.face.materialIndex=Bt.materialIndex,xt.push(yt)}}else{let Dt=Math.max(0,It.start),Ft=Math.min(Et.count,It.start+It.count);for(let Bt=Dt,Lt=Ft;Bt<Lt;Bt+=3){let Pt=Bt,Gt=Bt+1,Ot=Bt+2;if(yt=ta(this,St,_t,vt,Tt,wt,Rt,Pt,Gt,Ot),yt)yt.faceIndex=Math.floor(Bt/3),xt.push(yt)}}}}function Iu(_t,xt,vt,yt,Mt,St,bt,Et){let Tt;if(xt.side===1)Tt=yt.intersectTriangle(bt,St,Mt,!0,Et);else Tt=yt.intersectTriangle(Mt,St,bt,xt.side===0,Et);if(Tt===null)return null;jr.copy(Et),jr.applyMatrix4(_t.matrixWorld);let wt=vt.ray.origin.distanceTo(jr);if(wt<vt.near||wt>vt.far)return null;return{distance:wt,point:jr.clone(),object:_t}}function ta(_t,xt,vt,yt,Mt,St,bt,Et,Tt,wt){_t.getVertexPosition(Et,Jr),_t.getVertexPosition(Tt,$r),_t.getVertexPosition(wt,Kr);let Rt=Iu(_t,xt,vt,yt,Jr,$r,Kr,Ol);if(Rt){let Ct=new e;if(Bi.getBarycoord(Ol,Jr,$r,Kr,Ct),Mt)Rt.uv=Bi.getInterpolatedAttribute(Mt,Et,Tt,wt,Ct,new i);if(St)Rt.uv1=Bi.getInterpolatedAttribute(St,Et,Tt,wt,Ct,new i);if(bt){if(Rt.normal=Bi.getInterpolatedAttribute(bt,Et,Tt,wt,Ct,new e),Rt.normal.dot(yt.direction)>0)Rt.normal.multiplyScalar(-1)}let It={a:Et,b:Tt,c:wt,normal:new e,materialIndex:0};Bi.getNormal(Jr,$r,Kr,It.normal),Rt.face=It,Rt.barycoord=Ct}return Rt}class O extends A{constructor(_t=1,xt=1,vt=1,yt=1,Mt=1,St=1){super();this.type="BoxGeometry",this.parameters={width:_t,height:xt,depth:vt,widthSegments:yt,heightSegments:Mt,depthSegments:St};let bt=this;yt=Math.floor(yt),Mt=Math.floor(Mt),St=Math.floor(St);let Et=[],Tt=[],wt=[],Rt=[],Ct=0,It=0;Dt("z","y","x",-1,-1,vt,xt,_t,St,Mt,0),Dt("z","y","x",1,-1,vt,xt,-_t,St,Mt,1),Dt("x","z","y",1,1,_t,vt,xt,yt,St,2),Dt("x","z","y",1,-1,_t,vt,-xt,yt,St,3),Dt("x","y","z",1,-1,_t,xt,vt,yt,Mt,4),Dt("x","y","z",-1,-1,_t,xt,-vt,yt,Mt,5),this.setIndex(Et),this.setAttribute("position",new m(Tt,3)),this.setAttribute("normal",new m(wt,3)),this.setAttribute("uv",new m(Rt,2));function Dt(Ft,Bt,Lt,Pt,Gt,Ot,Vt,Jt,Wt,Xt,jt){let zt=Ot/Wt,kt=Vt/Xt,qt=Ot/2,sn=Vt/2,on=Jt/2,nn=Wt+1,dn=Xt+1,ln=0,mn=0,rn=new e;for(let bn=0;bn<dn;bn++){let Rn=bn*kt-sn;for(let qn=0;qn<nn;qn++){let ii=qn*zt-qt;rn[Ft]=ii*Pt,rn[Bt]=Rn*Gt,rn[Lt]=on,Tt.push(rn.x,rn.y,rn.z),rn[Ft]=0,rn[Bt]=0,rn[Lt]=Jt>0?1:-1,wt.push(rn.x,rn.y,rn.z),Rt.push(qn/Wt),Rt.push(1-bn/Xt),ln+=1}}for(let bn=0;bn<Xt;bn++)for(let Rn=0;Rn<Wt;Rn++){let qn=Ct+Rn+nn*bn,ii=Ct+Rn+nn*(bn+1),vi=Ct+(Rn+1)+nn*(bn+1),si=Ct+(Rn+1)+nn*bn;Et.push(qn,ii,si),Et.push(ii,vi,si),mn+=6}bt.addGroup(It,mn,jt),It+=mn,Ct+=ln}}copy(_t){return super.copy(_t),this.parameters=Object.assign({},_t.parameters),this}static fromJSON(_t){return new O(_t.width,_t.height,_t.depth,_t.widthSegments,_t.heightSegments,_t.depthSegments)}}function Ps(_t){let xt={};for(let vt in _t){xt[vt]={};for(let yt in _t[vt]){let Mt=_t[vt][yt];if(Mt&&(Mt.isColor||Mt.isMatrix3||Mt.isMatrix4||Mt.isVector2||Mt.isVector3||Mt.isVector4||Mt.isTexture||Mt.isQuaternion))if(Mt.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),xt[vt][yt]=null;else xt[vt][yt]=Mt.clone();else if(Array.isArray(Mt))xt[vt][yt]=Mt.slice();else xt[vt][yt]=Mt}}return xt}function Ii(_t){let xt={};for(let vt=0;vt<_t.length;vt++){let yt=Ps(_t[vt]);for(let Mt in yt)xt[Mt]=yt[Mt]}return xt}function Pu(_t){let xt=[];for(let vt=0;vt<_t.length;vt++)xt.push(_t[vt].clone());return xt}function Zo(_t){let xt=_t.getRenderTarget();if(xt===null)return _t.outputColorSpace;if(xt.isXRRenderTarget===!0)return xt.texture.colorSpace;return l.workingColorSpace}var nh={clone:Ps,merge:Ii},Lu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Du=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ji extends k{constructor(_t){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lu,this.fragmentShader=Du,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,_t!==void 0)this.setValues(_t)}copy(_t){return super.copy(_t),this.fragmentShader=_t.fragmentShader,this.vertexShader=_t.vertexShader,this.uniforms=Ps(_t.uniforms),this.uniformsGroups=Pu(_t.uniformsGroups),this.defines=Object.assign({},_t.defines),this.wireframe=_t.wireframe,this.wireframeLinewidth=_t.wireframeLinewidth,this.fog=_t.fog,this.lights=_t.lights,this.clipping=_t.clipping,this.extensions=Object.assign({},_t.extensions),this.glslVersion=_t.glslVersion,this}toJSON(_t){let xt=super.toJSON(_t);xt.glslVersion=this.glslVersion,xt.uniforms={};for(let yt in this.uniforms){let St=this.uniforms[yt].value;if(St&&St.isTexture)xt.uniforms[yt]={type:"t",value:St.toJSON(_t).uuid};else if(St&&St.isColor)xt.uniforms[yt]={type:"c",value:St.getHex()};else if(St&&St.isVector2)xt.uniforms[yt]={type:"v2",value:St.toArray()};else if(St&&St.isVector3)xt.uniforms[yt]={type:"v3",value:St.toArray()};else if(St&&St.isVector4)xt.uniforms[yt]={type:"v4",value:St.toArray()};else if(St&&St.isMatrix3)xt.uniforms[yt]={type:"m3",value:St.toArray()};else if(St&&St.isMatrix4)xt.uniforms[yt]={type:"m4",value:St.toArray()};else xt.uniforms[yt]={value:St}}if(Object.keys(this.defines).length>0)xt.defines=this.defines;xt.vertexShader=this.vertexShader,xt.fragmentShader=this.fragmentShader,xt.lights=this.lights,xt.clipping=this.clipping;let vt={};for(let yt in this.extensions)if(this.extensions[yt]===!0)vt[yt]=!0;if(Object.keys(vt).length>0)xt.extensions=vt;return xt}}class Aa extends u{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new a,this.projectionMatrix=new a,this.projectionMatrixInverse=new a,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(_t,xt){return super.copy(_t,xt),this.matrixWorldInverse.copy(_t.matrixWorldInverse),this.projectionMatrix.copy(_t.projectionMatrix),this.projectionMatrixInverse.copy(_t.projectionMatrixInverse),this.coordinateSystem=_t.coordinateSystem,this}getWorldDirection(_t){return super.getWorldDirection(_t).negate()}updateMatrixWorld(_t){super.updateMatrixWorld(_t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(_t,xt){super.updateWorldMatrix(_t,xt),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var _s=new e,Bl=new i,zl=new i;class S extends Aa{constructor(_t=50,xt=1,vt=0.1,yt=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=_t,this.zoom=1,this.near=vt,this.far=yt,this.focus=10,this.aspect=xt,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(_t,xt){return super.copy(_t,xt),this.fov=_t.fov,this.zoom=_t.zoom,this.near=_t.near,this.far=_t.far,this.focus=_t.focus,this.aspect=_t.aspect,this.view=_t.view===null?null:Object.assign({},_t.view),this.filmGauge=_t.filmGauge,this.filmOffset=_t.filmOffset,this}setFocalLength(_t){let xt=0.5*this.getFilmHeight()/_t;this.fov=Rs*2*Math.atan(xt),this.updateProjectionMatrix()}getFocalLength(){let _t=Math.tan(Er*0.5*this.fov);return 0.5*this.getFilmHeight()/_t}getEffectiveFOV(){return Rs*2*Math.atan(Math.tan(Er*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(_t,xt,vt){_s.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),xt.set(_s.x,_s.y).multiplyScalar(-_t/_s.z),_s.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),vt.set(_s.x,_s.y).multiplyScalar(-_t/_s.z)}getViewSize(_t,xt){return this.getViewBounds(_t,Bl,zl),xt.subVectors(zl,Bl)}setViewOffset(_t,xt,vt,yt,Mt,St){if(this.aspect=_t/xt,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=_t,this.view.fullHeight=xt,this.view.offsetX=vt,this.view.offsetY=yt,this.view.width=Mt,this.view.height=St,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let _t=this.near,xt=_t*Math.tan(Er*0.5*this.fov)/this.zoom,vt=2*xt,yt=this.aspect*vt,Mt=-0.5*yt,St=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:Et,fullHeight:Tt}=St;Mt+=St.offsetX*yt/Et,xt-=St.offsetY*vt/Tt,yt*=St.width/Et,vt*=St.height/Tt}let bt=this.filmOffset;if(bt!==0)Mt+=_t*bt/this.getFilmWidth();this.projectionMatrix.makePerspective(Mt,Mt+yt,xt,xt-vt,_t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(_t){let xt=super.toJSON(_t);if(xt.object.fov=this.fov,xt.object.zoom=this.zoom,xt.object.near=this.near,xt.object.far=this.far,xt.object.focus=this.focus,xt.object.aspect=this.aspect,this.view!==null)xt.object.view=Object.assign({},this.view);return xt.object.filmGauge=this.filmGauge,xt.object.filmOffset=this.filmOffset,xt}}var Zs=-90,Js=1;class Jo extends u{constructor(_t,xt,vt){super();this.type="CubeCamera",this.renderTarget=vt,this.coordinateSystem=null,this.activeMipmapLevel=0;let yt=new S(Zs,Js,_t,xt);yt.layers=this.layers,this.add(yt);let Mt=new S(Zs,Js,_t,xt);Mt.layers=this.layers,this.add(Mt);let St=new S(Zs,Js,_t,xt);St.layers=this.layers,this.add(St);let bt=new S(Zs,Js,_t,xt);bt.layers=this.layers,this.add(bt);let Et=new S(Zs,Js,_t,xt);Et.layers=this.layers,this.add(Et);let Tt=new S(Zs,Js,_t,xt);Tt.layers=this.layers,this.add(Tt)}updateCoordinateSystem(){let _t=this.coordinateSystem,xt=this.children.concat(),[vt,yt,Mt,St,bt,Et]=xt;for(let Tt of xt)this.remove(Tt);if(_t===2000)vt.up.set(0,1,0),vt.lookAt(1,0,0),yt.up.set(0,1,0),yt.lookAt(-1,0,0),Mt.up.set(0,0,-1),Mt.lookAt(0,1,0),St.up.set(0,0,1),St.lookAt(0,-1,0),bt.up.set(0,1,0),bt.lookAt(0,0,1),Et.up.set(0,1,0),Et.lookAt(0,0,-1);else if(_t===2001)vt.up.set(0,-1,0),vt.lookAt(-1,0,0),yt.up.set(0,-1,0),yt.lookAt(1,0,0),Mt.up.set(0,0,1),Mt.lookAt(0,1,0),St.up.set(0,0,-1),St.lookAt(0,-1,0),bt.up.set(0,-1,0),bt.lookAt(0,0,1),Et.up.set(0,-1,0),Et.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+_t);for(let Tt of xt)this.add(Tt),Tt.updateMatrixWorld()}update(_t,xt){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:vt,activeMipmapLevel:yt}=this;if(this.coordinateSystem!==_t.coordinateSystem)this.coordinateSystem=_t.coordinateSystem,this.updateCoordinateSystem();let[Mt,St,bt,Et,Tt,wt]=this.children,Rt=_t.getRenderTarget(),Ct=_t.getActiveCubeFace(),It=_t.getActiveMipmapLevel(),Dt=_t.xr.enabled;_t.xr.enabled=!1;let Ft=vt.texture.generateMipmaps;vt.texture.generateMipmaps=!1,_t.setRenderTarget(vt,0,yt),_t.render(xt,Mt),_t.setRenderTarget(vt,1,yt),_t.render(xt,St),_t.setRenderTarget(vt,2,yt),_t.render(xt,bt),_t.setRenderTarget(vt,3,yt),_t.render(xt,Et),_t.setRenderTarget(vt,4,yt),_t.render(xt,Tt),vt.texture.generateMipmaps=Ft,_t.setRenderTarget(vt,5,yt),_t.render(xt,wt),_t.setRenderTarget(Rt,Ct,It),_t.xr.enabled=Dt,vt.texture.needsPMREMUpdate=!0}}class wa extends v{constructor(_t=[],xt=301,vt,yt,Mt,St,bt,Et,Tt,wt){super(_t,xt,vt,yt,Mt,St,bt,Et,Tt,wt);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(_t){this.image=_t}}class $o extends us{constructor(_t=1,xt={}){super(_t,_t,xt);this.isWebGLCubeRenderTarget=!0;let vt={width:_t,height:_t,depth:1},yt=[vt,vt,vt,vt,vt,vt];this.texture=new wa(yt),this._setTextureOptions(xt),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(_t,xt){this.texture.type=xt.type,this.texture.colorSpace=xt.colorSpace,this.texture.generateMipmaps=xt.generateMipmaps,this.texture.minFilter=xt.minFilter,this.texture.magFilter=xt.magFilter;let vt={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},yt=new O(5,5,5),Mt=new ji({name:"CubemapFromEquirect",uniforms:Ps(vt.uniforms),vertexShader:vt.vertexShader,fragmentShader:vt.fragmentShader,side:1,blending:0});Mt.uniforms.tEquirect.value=xt;let St=new t(yt,Mt),bt=xt.minFilter;if(xt.minFilter===1008)xt.minFilter=1006;return new Jo(1,10,this).update(_t,St),xt.minFilter=bt,St.geometry.dispose(),St.material.dispose(),this}clear(_t,xt=!0,vt=!0,yt=!0){let Mt=_t.getRenderTarget();for(let St=0;St<6;St++)_t.setRenderTarget(this,St),_t.clear(xt,vt,yt);_t.setRenderTarget(Mt)}}class o extends u{constructor(){super();this.isGroup=!0,this.type="Group"}}var Uu={type:"move"};class Dr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new o,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new o,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new e,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new e;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new o,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new e,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new e;return this._grip}dispatchEvent(_t){if(this._targetRay!==null)this._targetRay.dispatchEvent(_t);if(this._grip!==null)this._grip.dispatchEvent(_t);if(this._hand!==null)this._hand.dispatchEvent(_t);return this}connect(_t){if(_t&&_t.hand){let xt=this._hand;if(xt)for(let vt of _t.hand.values())this._getHandJoint(xt,vt)}return this.dispatchEvent({type:"connected",data:_t}),this}disconnect(_t){if(this.dispatchEvent({type:"disconnected",data:_t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(_t,xt,vt){let yt=null,Mt=null,St=null,bt=this._targetRay,Et=this._grip,Tt=this._hand;if(_t&&xt.session.visibilityState!=="visible-blurred"){if(Tt&&_t.hand){St=!0;for(let Ft of _t.hand.values()){let Bt=xt.getJointPose(Ft,vt),Lt=this._getHandJoint(Tt,Ft);if(Bt!==null)Lt.matrix.fromArray(Bt.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.rotation,Lt.scale),Lt.matrixWorldNeedsUpdate=!0,Lt.jointRadius=Bt.radius;Lt.visible=Bt!==null}let wt=Tt.joints["index-finger-tip"],Rt=Tt.joints["thumb-tip"],Ct=wt.position.distanceTo(Rt.position),It=0.02,Dt=0.005;if(Tt.inputState.pinching&&Ct>It+Dt)Tt.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:_t.handedness,target:this});else if(!Tt.inputState.pinching&&Ct<=It-Dt)Tt.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:_t.handedness,target:this})}else if(Et!==null&&_t.gripSpace){if(Mt=xt.getPose(_t.gripSpace,vt),Mt!==null){if(Et.matrix.fromArray(Mt.transform.matrix),Et.matrix.decompose(Et.position,Et.rotation,Et.scale),Et.matrixWorldNeedsUpdate=!0,Mt.linearVelocity)Et.hasLinearVelocity=!0,Et.linearVelocity.copy(Mt.linearVelocity);else Et.hasLinearVelocity=!1;if(Mt.angularVelocity)Et.hasAngularVelocity=!0,Et.angularVelocity.copy(Mt.angularVelocity);else Et.hasAngularVelocity=!1}}if(bt!==null){if(yt=xt.getPose(_t.targetRaySpace,vt),yt===null&&Mt!==null)yt=Mt;if(yt!==null){if(bt.matrix.fromArray(yt.transform.matrix),bt.matrix.decompose(bt.position,bt.rotation,bt.scale),bt.matrixWorldNeedsUpdate=!0,yt.linearVelocity)bt.hasLinearVelocity=!0,bt.linearVelocity.copy(yt.linearVelocity);else bt.hasLinearVelocity=!1;if(yt.angularVelocity)bt.hasAngularVelocity=!0,bt.angularVelocity.copy(yt.angularVelocity);else bt.hasAngularVelocity=!1;this.dispatchEvent(Uu)}}}if(bt!==null)bt.visible=yt!==null;if(Et!==null)Et.visible=Mt!==null;if(Tt!==null)Tt.visible=St!==null;return this}_getHandJoint(_t,xt){if(_t.joints[xt.jointName]===void 0){let vt=new o;vt.matrixAutoUpdate=!1,vt.visible=!1,_t.joints[xt.jointName]=vt,_t.add(vt)}return _t.joints[xt.jointName]}}class Te{constructor(_t,xt=1,vt=1000){this.isFog=!0,this.name="",this.color=new n(_t),this.near=xt,this.far=vt}clone(){return new Te(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class qe extends u{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zi,this.environmentIntensity=1,this.environmentRotation=new Zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(_t,xt){if(super.copy(_t,xt),_t.background!==null)this.background=_t.background.clone();if(_t.environment!==null)this.environment=_t.environment.clone();if(_t.fog!==null)this.fog=_t.fog.clone();if(this.backgroundBlurriness=_t.backgroundBlurriness,this.backgroundIntensity=_t.backgroundIntensity,this.backgroundRotation.copy(_t.backgroundRotation),this.environmentIntensity=_t.environmentIntensity,this.environmentRotation.copy(_t.environmentRotation),_t.overrideMaterial!==null)this.overrideMaterial=_t.overrideMaterial.clone();return this.matrixAutoUpdate=_t.matrixAutoUpdate,this}toJSON(_t){let xt=super.toJSON(_t);if(this.fog!==null)xt.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)xt.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)xt.object.backgroundIntensity=this.backgroundIntensity;if(xt.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)xt.object.environmentIntensity=this.environmentIntensity;return xt.object.environmentRotation=this.environmentRotation.toArray(),xt}}class Ie{constructor(_t,xt){this.isInterleavedBuffer=!0,this.array=_t,this.stride=xt,this.count=_t!==void 0?_t.length/xt:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Yi()}onUploadCallback(){}set needsUpdate(_t){if(_t===!0)this.version++}setUsage(_t){return this.usage=_t,this}addUpdateRange(_t,xt){this.updateRanges.push({start:_t,count:xt})}clearUpdateRanges(){this.updateRanges.length=0}copy(_t){return this.array=new _t.array.constructor(_t.array),this.count=_t.count,this.stride=_t.stride,this.usage=_t.usage,this}copyAt(_t,xt,vt){_t*=this.stride,vt*=xt.stride;for(let yt=0,Mt=this.stride;yt<Mt;yt++)this.array[_t+yt]=xt.array[vt+yt];return this}set(_t,xt=0){return this.array.set(_t,xt),this}clone(_t){if(_t.arrayBuffers===void 0)_t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=Yi();if(_t.arrayBuffers[this.array.buffer._uuid]===void 0)_t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let xt=new this.array.constructor(_t.arrayBuffers[this.array.buffer._uuid]),vt=new this.constructor(xt,this.stride);return vt.setUsage(this.usage),vt}onUpload(_t){return this.onUploadCallback=_t,this}toJSON(_t){if(_t.arrayBuffers===void 0)_t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=Yi();if(_t.arrayBuffers[this.array.buffer._uuid]===void 0)_t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var Li=new e;class oe{constructor(_t,xt,vt,yt=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=_t,this.itemSize=xt,this.offset=vt,this.normalized=yt}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(_t){this.data.needsUpdate=_t}applyMatrix4(_t){for(let xt=0,vt=this.data.count;xt<vt;xt++)Li.fromBufferAttribute(this,xt),Li.applyMatrix4(_t),this.setXYZ(xt,Li.x,Li.y,Li.z);return this}applyNormalMatrix(_t){for(let xt=0,vt=this.count;xt<vt;xt++)Li.fromBufferAttribute(this,xt),Li.applyNormalMatrix(_t),this.setXYZ(xt,Li.x,Li.y,Li.z);return this}transformDirection(_t){for(let xt=0,vt=this.count;xt<vt;xt++)Li.fromBufferAttribute(this,xt),Li.transformDirection(_t),this.setXYZ(xt,Li.x,Li.y,Li.z);return this}getComponent(_t,xt){let vt=this.array[_t*this.data.stride+this.offset+xt];if(this.normalized)vt=qi(vt,this.array);return vt}setComponent(_t,xt,vt){if(this.normalized)vt=oi(vt,this.array);return this.data.array[_t*this.data.stride+this.offset+xt]=vt,this}setX(_t,xt){if(this.normalized)xt=oi(xt,this.array);return this.data.array[_t*this.data.stride+this.offset]=xt,this}setY(_t,xt){if(this.normalized)xt=oi(xt,this.array);return this.data.array[_t*this.data.stride+this.offset+1]=xt,this}setZ(_t,xt){if(this.normalized)xt=oi(xt,this.array);return this.data.array[_t*this.data.stride+this.offset+2]=xt,this}setW(_t,xt){if(this.normalized)xt=oi(xt,this.array);return this.data.array[_t*this.data.stride+this.offset+3]=xt,this}getX(_t){let xt=this.data.array[_t*this.data.stride+this.offset];if(this.normalized)xt=qi(xt,this.array);return xt}getY(_t){let xt=this.data.array[_t*this.data.stride+this.offset+1];if(this.normalized)xt=qi(xt,this.array);return xt}getZ(_t){let xt=this.data.array[_t*this.data.stride+this.offset+2];if(this.normalized)xt=qi(xt,this.array);return xt}getW(_t){let xt=this.data.array[_t*this.data.stride+this.offset+3];if(this.normalized)xt=qi(xt,this.array);return xt}setXY(_t,xt,vt){if(_t=_t*this.data.stride+this.offset,this.normalized)xt=oi(xt,this.array),vt=oi(vt,this.array);return this.data.array[_t+0]=xt,this.data.array[_t+1]=vt,this}setXYZ(_t,xt,vt,yt){if(_t=_t*this.data.stride+this.offset,this.normalized)xt=oi(xt,this.array),vt=oi(vt,this.array),yt=oi(yt,this.array);return this.data.array[_t+0]=xt,this.data.array[_t+1]=vt,this.data.array[_t+2]=yt,this}setXYZW(_t,xt,vt,yt,Mt){if(_t=_t*this.data.stride+this.offset,this.normalized)xt=oi(xt,this.array),vt=oi(vt,this.array),yt=oi(yt,this.array),Mt=oi(Mt,this.array);return this.data.array[_t+0]=xt,this.data.array[_t+1]=vt,this.data.array[_t+2]=yt,this.data.array[_t+3]=Mt,this}clone(_t){if(_t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let xt=[];for(let vt=0;vt<this.count;vt++){let yt=vt*this.data.stride+this.offset;for(let Mt=0;Mt<this.itemSize;Mt++)xt.push(this.data.array[yt+Mt])}return new y(new this.array.constructor(xt),this.itemSize,this.normalized)}else{if(_t.interleavedBuffers===void 0)_t.interleavedBuffers={};if(_t.interleavedBuffers[this.data.uuid]===void 0)_t.interleavedBuffers[this.data.uuid]=this.data.clone(_t);return new oe(_t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(_t){if(_t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let xt=[];for(let vt=0;vt<this.count;vt++){let yt=vt*this.data.stride+this.offset;for(let Mt=0;Mt<this.itemSize;Mt++)xt.push(this.data.array[yt+Mt])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:xt,normalized:this.normalized}}else{if(_t.interleavedBuffers===void 0)_t.interleavedBuffers={};if(_t.interleavedBuffers[this.data.uuid]===void 0)_t.interleavedBuffers[this.data.uuid]=this.data.toJSON(_t);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}class Re extends k{constructor(_t){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new n(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(_t)}copy(_t){return super.copy(_t),this.color.copy(_t.color),this.map=_t.map,this.alphaMap=_t.alphaMap,this.rotation=_t.rotation,this.sizeAttenuation=_t.sizeAttenuation,this.fog=_t.fog,this}}var $s,_r=new e,Ks=new e,Qs=new e,js=new i,xr=new i,ih=new a,ea=new e,vr=new e,na=new e,kl=new i,ro=new i,Hl=new i;class Ye extends u{constructor(_t=new Re){super();if(this.isSprite=!0,this.type="Sprite",$s===void 0){$s=new A;let xt=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),vt=new Ie(xt,5);$s.setIndex([0,1,2,0,2,3]),$s.setAttribute("position",new oe(vt,3,0,!1)),$s.setAttribute("uv",new oe(vt,2,3,!1))}this.geometry=$s,this.material=_t,this.center=new i(0.5,0.5),this.count=1}raycast(_t,xt){if(_t.camera===null)console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(Ks.setFromMatrixScale(this.matrixWorld),ih.copy(_t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(_t.camera.matrixWorldInverse,this.matrixWorld),Qs.setFromMatrixPosition(this.modelViewMatrix),_t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)Ks.multiplyScalar(-Qs.z);let vt=this.material.rotation,yt,Mt;if(vt!==0)Mt=Math.cos(vt),yt=Math.sin(vt);let St=this.center;ia(ea.set(-0.5,-0.5,0),Qs,St,Ks,yt,Mt),ia(vr.set(0.5,-0.5,0),Qs,St,Ks,yt,Mt),ia(na.set(0.5,0.5,0),Qs,St,Ks,yt,Mt),kl.set(0,0),ro.set(1,0),Hl.set(1,1);let bt=_t.ray.intersectTriangle(ea,vr,na,!1,_r);if(bt===null){if(ia(vr.set(-0.5,0.5,0),Qs,St,Ks,yt,Mt),ro.set(0,1),bt=_t.ray.intersectTriangle(ea,na,vr,!1,_r),bt===null)return}let Et=_t.ray.origin.distanceTo(_r);if(Et<_t.near||Et>_t.far)return;xt.push({distance:Et,point:_r.clone(),uv:Bi.getInterpolation(_r,ea,vr,na,kl,ro,Hl,new i),face:null,object:this})}copy(_t,xt){if(super.copy(_t,xt),_t.center!==void 0)this.center.copy(_t.center);return this.material=_t.material,this}}function ia(_t,xt,vt,yt,Mt,St){if(js.subVectors(_t,vt).addScalar(0.5).multiply(yt),Mt!==void 0)xr.x=St*js.x-Mt*js.y,xr.y=Mt*js.x+St*js.y;else xr.copy(js);_t.copy(xt),_t.x+=xr.x,_t.y+=xr.y,_t.applyMatrix4(ih)}var Gl=new e,Vl=new ai,Wl=new ai,Nu=new e,Xl=new a,sa=new e,ao=new F,ql=new a,oo=new Is;class it extends t{constructor(_t,xt){super(_t,xt);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new a,this.bindMatrixInverse=new a,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let _t=this.geometry;if(this.boundingBox===null)this.boundingBox=new G;this.boundingBox.makeEmpty();let xt=_t.getAttribute("position");for(let vt=0;vt<xt.count;vt++)this.getVertexPosition(vt,sa),this.boundingBox.expandByPoint(sa)}computeBoundingSphere(){let _t=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new F;this.boundingSphere.makeEmpty();let xt=_t.getAttribute("position");for(let vt=0;vt<xt.count;vt++)this.getVertexPosition(vt,sa),this.boundingSphere.expandByPoint(sa)}copy(_t,xt){if(super.copy(_t,xt),this.bindMode=_t.bindMode,this.bindMatrix.copy(_t.bindMatrix),this.bindMatrixInverse.copy(_t.bindMatrixInverse),this.skeleton=_t.skeleton,_t.boundingBox!==null)this.boundingBox=_t.boundingBox.clone();if(_t.boundingSphere!==null)this.boundingSphere=_t.boundingSphere.clone();return this}raycast(_t,xt){let vt=this.material,yt=this.matrixWorld;if(vt===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(ao.copy(this.boundingSphere),ao.applyMatrix4(yt),_t.ray.intersectsSphere(ao)===!1)return;if(ql.copy(yt).invert(),oo.copy(_t.ray).applyMatrix4(ql),this.boundingBox!==null){if(oo.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(_t,xt,oo)}getVertexPosition(_t,xt){return super.getVertexPosition(_t,xt),this.applyBoneTransform(_t,xt),xt}bind(_t,xt){if(this.skeleton=_t,xt===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),xt=this.matrixWorld;this.bindMatrix.copy(xt),this.bindMatrixInverse.copy(xt).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let _t=new ai,xt=this.geometry.attributes.skinWeight;for(let vt=0,yt=xt.count;vt<yt;vt++){_t.fromBufferAttribute(xt,vt);let Mt=1/_t.manhattanLength();if(Mt!==1/0)_t.multiplyScalar(Mt);else _t.set(1,0,0,0);xt.setXYZW(vt,_t.x,_t.y,_t.z,_t.w)}}updateMatrixWorld(_t){if(super.updateMatrixWorld(_t),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(_t,xt){let vt=this.skeleton,yt=this.geometry;Vl.fromBufferAttribute(yt.attributes.skinIndex,_t),Wl.fromBufferAttribute(yt.attributes.skinWeight,_t),Gl.copy(xt).applyMatrix4(this.bindMatrix),xt.set(0,0,0);for(let Mt=0;Mt<4;Mt++){let St=Wl.getComponent(Mt);if(St!==0){let bt=Vl.getComponent(Mt);Xl.multiplyMatrices(vt.bones[bt].matrixWorld,vt.boneInverses[bt]),xt.addScaledVector(Nu.copy(Gl).applyMatrix4(Xl),St)}}return xt.applyMatrix4(this.bindMatrixInverse)}}class Xe extends u{constructor(){super();this.isBone=!0,this.type="Bone"}}class ge extends v{constructor(_t=null,xt=1,vt=1,yt,Mt,St,bt,Et,Tt=1003,wt=1003,Rt,Ct){super(null,St,bt,Et,Tt,wt,yt,Mt,Rt,Ct);this.isDataTexture=!0,this.image={data:_t,width:xt,height:vt},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var Yl=new a,Fu=new a;class Ke{constructor(_t=[],xt=[]){this.uuid=Yi(),this.bones=_t.slice(0),this.boneInverses=xt,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let _t=this.bones,xt=this.boneInverses;if(this.boneMatrices=new Float32Array(_t.length*16),xt.length===0)this.calculateInverses();else if(_t.length!==xt.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let vt=0,yt=this.bones.length;vt<yt;vt++)this.boneInverses.push(new a)}}calculateInverses(){this.boneInverses.length=0;for(let _t=0,xt=this.bones.length;_t<xt;_t++){let vt=new a;if(this.bones[_t])vt.copy(this.bones[_t].matrixWorld).invert();this.boneInverses.push(vt)}}pose(){for(let _t=0,xt=this.bones.length;_t<xt;_t++){let vt=this.bones[_t];if(vt)vt.matrixWorld.copy(this.boneInverses[_t]).invert()}for(let _t=0,xt=this.bones.length;_t<xt;_t++){let vt=this.bones[_t];if(vt){if(vt.parent&&vt.parent.isBone)vt.matrix.copy(vt.parent.matrixWorld).invert(),vt.matrix.multiply(vt.matrixWorld);else vt.matrix.copy(vt.matrixWorld);vt.matrix.decompose(vt.position,vt.quaternion,vt.scale)}}}update(){let _t=this.bones,xt=this.boneInverses,vt=this.boneMatrices,yt=this.boneTexture;for(let Mt=0,St=_t.length;Mt<St;Mt++){let bt=_t[Mt]?_t[Mt].matrixWorld:Fu;Yl.multiplyMatrices(bt,xt[Mt]),Yl.toArray(vt,Mt*16)}if(yt!==null)yt.needsUpdate=!0}clone(){return new Ke(this.bones,this.boneInverses)}computeBoneTexture(){let _t=Math.sqrt(this.bones.length*4);_t=Math.ceil(_t/4)*4,_t=Math.max(_t,4);let xt=new Float32Array(_t*_t*4);xt.set(this.boneMatrices);let vt=new ge(xt,_t,_t,1023,1015);return vt.needsUpdate=!0,this.boneMatrices=xt,this.boneTexture=vt,this}getBoneByName(_t){for(let xt=0,vt=this.bones.length;xt<vt;xt++){let yt=this.bones[xt];if(yt.name===_t)return yt}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null}fromJSON(_t,xt){this.uuid=_t.uuid;for(let vt=0,yt=_t.bones.length;vt<yt;vt++){let Mt=_t.bones[vt],St=xt[Mt];if(St===void 0)console.warn("THREE.Skeleton: No bone found with UUID:",Mt),St=new Xe;this.bones.push(St),this.boneInverses.push(new a().fromArray(_t.boneInverses[vt]))}return this.init(),this}toJSON(){let _t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};_t.uuid=this.uuid;let xt=this.bones,vt=this.boneInverses;for(let yt=0,Mt=xt.length;yt<Mt;yt++){let St=xt[yt];_t.bones.push(St.uuid);let bt=vt[yt];_t.boneInverses.push(bt.toArray())}return _t}}class Ae extends y{constructor(_t,xt,vt,yt=1){super(_t,xt,vt);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=yt}copy(_t){return super.copy(_t),this.meshPerAttribute=_t.meshPerAttribute,this}toJSON(){let _t=super.toJSON();return _t.meshPerAttribute=this.meshPerAttribute,_t.isInstancedBufferAttribute=!0,_t}}var tr=new a,Zl=new a,ra=[],Jl=new G,Ou=new a,yr=new t,Mr=new F;class T extends t{constructor(_t,xt,vt){super(_t,xt);this.isInstancedMesh=!0,this.instanceMatrix=new Ae(new Float32Array(vt*16),16),this.instanceColor=null,this.morphTexture=null,this.count=vt,this.boundingBox=null,this.boundingSphere=null;for(let yt=0;yt<vt;yt++)this.setMatrixAt(yt,Ou)}computeBoundingBox(){let _t=this.geometry,xt=this.count;if(this.boundingBox===null)this.boundingBox=new G;if(_t.boundingBox===null)_t.computeBoundingBox();this.boundingBox.makeEmpty();for(let vt=0;vt<xt;vt++)this.getMatrixAt(vt,tr),Jl.copy(_t.boundingBox).applyMatrix4(tr),this.boundingBox.union(Jl)}computeBoundingSphere(){let _t=this.geometry,xt=this.count;if(this.boundingSphere===null)this.boundingSphere=new F;if(_t.boundingSphere===null)_t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let vt=0;vt<xt;vt++)this.getMatrixAt(vt,tr),Mr.copy(_t.boundingSphere).applyMatrix4(tr),this.boundingSphere.union(Mr)}copy(_t,xt){if(super.copy(_t,xt),this.instanceMatrix.copy(_t.instanceMatrix),_t.morphTexture!==null)this.morphTexture=_t.morphTexture.clone();if(_t.instanceColor!==null)this.instanceColor=_t.instanceColor.clone();if(this.count=_t.count,_t.boundingBox!==null)this.boundingBox=_t.boundingBox.clone();if(_t.boundingSphere!==null)this.boundingSphere=_t.boundingSphere.clone();return this}getColorAt(_t,xt){xt.fromArray(this.instanceColor.array,_t*3)}getMatrixAt(_t,xt){xt.fromArray(this.instanceMatrix.array,_t*16)}getMorphAt(_t,xt){let vt=xt.morphTargetInfluences,yt=this.morphTexture.source.data.data,Mt=vt.length+1,St=_t*Mt+1;for(let bt=0;bt<vt.length;bt++)vt[bt]=yt[St+bt]}raycast(_t,xt){let vt=this.matrixWorld,yt=this.count;if(yr.geometry=this.geometry,yr.material=this.material,yr.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Mr.copy(this.boundingSphere),Mr.applyMatrix4(vt),_t.ray.intersectsSphere(Mr)===!1)return;for(let Mt=0;Mt<yt;Mt++){this.getMatrixAt(Mt,tr),Zl.multiplyMatrices(vt,tr),yr.matrixWorld=Zl,yr.raycast(_t,ra);for(let St=0,bt=ra.length;St<bt;St++){let Et=ra[St];Et.instanceId=Mt,Et.object=this,xt.push(Et)}ra.length=0}}setColorAt(_t,xt){if(this.instanceColor===null)this.instanceColor=new Ae(new Float32Array(this.instanceMatrix.count*3).fill(1),3);xt.toArray(this.instanceColor.array,_t*3)}setMatrixAt(_t,xt){xt.toArray(this.instanceMatrix.array,_t*16)}setMorphAt(_t,xt){let vt=xt.morphTargetInfluences,yt=vt.length+1;if(this.morphTexture===null)this.morphTexture=new ge(new Float32Array(yt*this.count),yt,this.count,1028,1015);let Mt=this.morphTexture.source.data.data,St=0;for(let Tt=0;Tt<vt.length;Tt++)St+=vt[Tt];let bt=this.geometry.morphTargetsRelative?1:1-St,Et=yt*_t;Mt[Et]=bt,Mt.set(vt,Et+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var lo=new e,Bu=new e,zu=new Qn;class os{constructor(_t=new e(1,0,0),xt=0){this.isPlane=!0,this.normal=_t,this.constant=xt}set(_t,xt){return this.normal.copy(_t),this.constant=xt,this}setComponents(_t,xt,vt,yt){return this.normal.set(_t,xt,vt),this.constant=yt,this}setFromNormalAndCoplanarPoint(_t,xt){return this.normal.copy(_t),this.constant=-xt.dot(this.normal),this}setFromCoplanarPoints(_t,xt,vt){let yt=lo.subVectors(vt,xt).cross(Bu.subVectors(_t,xt)).normalize();return this.setFromNormalAndCoplanarPoint(yt,_t),this}copy(_t){return this.normal.copy(_t.normal),this.constant=_t.constant,this}normalize(){let _t=1/this.normal.length();return this.normal.multiplyScalar(_t),this.constant*=_t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(_t){return this.normal.dot(_t)+this.constant}distanceToSphere(_t){return this.distanceToPoint(_t.center)-_t.radius}projectPoint(_t,xt){return xt.copy(_t).addScaledVector(this.normal,-this.distanceToPoint(_t))}intersectLine(_t,xt){let vt=_t.delta(lo),yt=this.normal.dot(vt);if(yt===0){if(this.distanceToPoint(_t.start)===0)return xt.copy(_t.start);return null}let Mt=-(_t.start.dot(this.normal)+this.constant)/yt;if(Mt<0||Mt>1)return null;return xt.copy(_t.start).addScaledVector(vt,Mt)}intersectsLine(_t){let xt=this.distanceToPoint(_t.start),vt=this.distanceToPoint(_t.end);return xt<0&&vt>0||vt<0&&xt>0}intersectsBox(_t){return _t.intersectsPlane(this)}intersectsSphere(_t){return _t.intersectsPlane(this)}coplanarPoint(_t){return _t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(_t,xt){let vt=xt||zu.getNormalMatrix(_t),yt=this.coplanarPoint(lo).applyMatrix4(_t),Mt=this.normal.applyMatrix3(vt).normalize();return this.constant=-yt.dot(Mt),this}translate(_t){return this.constant-=_t.dot(this.normal),this}equals(_t){return _t.normal.equals(this.normal)&&_t.constant===this.constant}clone(){return new this.constructor().copy(this)}}var ws=new F,ku=new i(0.5,0.5),aa=new e;class Ur{constructor(_t=new os,xt=new os,vt=new os,yt=new os,Mt=new os,St=new os){this.planes=[_t,xt,vt,yt,Mt,St]}set(_t,xt,vt,yt,Mt,St){let bt=this.planes;return bt[0].copy(_t),bt[1].copy(xt),bt[2].copy(vt),bt[3].copy(yt),bt[4].copy(Mt),bt[5].copy(St),this}copy(_t){let xt=this.planes;for(let vt=0;vt<6;vt++)xt[vt].copy(_t.planes[vt]);return this}setFromProjectionMatrix(_t,xt=2000,vt=!1){let yt=this.planes,Mt=_t.elements,St=Mt[0],bt=Mt[1],Et=Mt[2],Tt=Mt[3],wt=Mt[4],Rt=Mt[5],Ct=Mt[6],It=Mt[7],Dt=Mt[8],Ft=Mt[9],Bt=Mt[10],Lt=Mt[11],Pt=Mt[12],Gt=Mt[13],Ot=Mt[14],Vt=Mt[15];if(yt[0].setComponents(Tt-St,It-wt,Lt-Dt,Vt-Pt).normalize(),yt[1].setComponents(Tt+St,It+wt,Lt+Dt,Vt+Pt).normalize(),yt[2].setComponents(Tt+bt,It+Rt,Lt+Ft,Vt+Gt).normalize(),yt[3].setComponents(Tt-bt,It-Rt,Lt-Ft,Vt-Gt).normalize(),vt)yt[4].setComponents(Et,Ct,Bt,Ot).normalize(),yt[5].setComponents(Tt-Et,It-Ct,Lt-Bt,Vt-Ot).normalize();else if(yt[4].setComponents(Tt-Et,It-Ct,Lt-Bt,Vt-Ot).normalize(),xt===2000)yt[5].setComponents(Tt+Et,It+Ct,Lt+Bt,Vt+Ot).normalize();else if(xt===2001)yt[5].setComponents(Et,Ct,Bt,Ot).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+xt);return this}intersectsObject(_t){if(_t.boundingSphere!==void 0){if(_t.boundingSphere===null)_t.computeBoundingSphere();ws.copy(_t.boundingSphere).applyMatrix4(_t.matrixWorld)}else{let xt=_t.geometry;if(xt.boundingSphere===null)xt.computeBoundingSphere();ws.copy(xt.boundingSphere).applyMatrix4(_t.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(_t){ws.center.set(0,0,0);let xt=ku.distanceTo(_t.center);return ws.radius=0.7071067811865476+xt,ws.applyMatrix4(_t.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(_t){let xt=this.planes,vt=_t.center,yt=-_t.radius;for(let Mt=0;Mt<6;Mt++)if(xt[Mt].distanceToPoint(vt)<yt)return!1;return!0}intersectsBox(_t){let xt=this.planes;for(let vt=0;vt<6;vt++){let yt=xt[vt];if(aa.x=yt.normal.x>0?_t.max.x:_t.min.x,aa.y=yt.normal.y>0?_t.max.y:_t.min.y,aa.z=yt.normal.z>0?_t.max.z:_t.min.z,yt.distanceToPoint(aa)<0)return!1}return!0}containsPoint(_t){let xt=this.planes;for(let vt=0;vt<6;vt++)if(xt[vt].distanceToPoint(_t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Je extends k{constructor(_t){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new n(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(_t)}copy(_t){return super.copy(_t),this.color.copy(_t.color),this.map=_t.map,this.linewidth=_t.linewidth,this.linecap=_t.linecap,this.linejoin=_t.linejoin,this.fog=_t.fog,this}}var da=new e,fa=new e,$l=new a,Sr=new Is,oa=new F,co=new e,Kl=new e;class Be extends u{constructor(_t=new A,xt=new Je){super();this.isLine=!0,this.type="Line",this.geometry=_t,this.material=xt,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(_t,xt){return super.copy(_t,xt),this.material=Array.isArray(_t.material)?_t.material.slice():_t.material,this.geometry=_t.geometry,this}computeLineDistances(){let _t=this.geometry;if(_t.index===null){let xt=_t.attributes.position,vt=[0];for(let yt=1,Mt=xt.count;yt<Mt;yt++)da.fromBufferAttribute(xt,yt-1),fa.fromBufferAttribute(xt,yt),vt[yt]=vt[yt-1],vt[yt]+=da.distanceTo(fa);_t.setAttribute("lineDistance",new m(vt,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(_t,xt){let vt=this.geometry,yt=this.matrixWorld,Mt=_t.params.Line.threshold,St=vt.drawRange;if(vt.boundingSphere===null)vt.computeBoundingSphere();if(oa.copy(vt.boundingSphere),oa.applyMatrix4(yt),oa.radius+=Mt,_t.ray.intersectsSphere(oa)===!1)return;$l.copy(yt).invert(),Sr.copy(_t.ray).applyMatrix4($l);let bt=Mt/((this.scale.x+this.scale.y+this.scale.z)/3),Et=bt*bt,Tt=this.isLineSegments?2:1,wt=vt.index,Ct=vt.attributes.position;if(wt!==null){let It=Math.max(0,St.start),Dt=Math.min(wt.count,St.start+St.count);for(let Ft=It,Bt=Dt-1;Ft<Bt;Ft+=Tt){let Lt=wt.getX(Ft),Pt=wt.getX(Ft+1),Gt=la(this,_t,Sr,Et,Lt,Pt,Ft);if(Gt)xt.push(Gt)}if(this.isLineLoop){let Ft=wt.getX(Dt-1),Bt=wt.getX(It),Lt=la(this,_t,Sr,Et,Ft,Bt,Dt-1);if(Lt)xt.push(Lt)}}else{let It=Math.max(0,St.start),Dt=Math.min(Ct.count,St.start+St.count);for(let Ft=It,Bt=Dt-1;Ft<Bt;Ft+=Tt){let Lt=la(this,_t,Sr,Et,Ft,Ft+1,Ft);if(Lt)xt.push(Lt)}if(this.isLineLoop){let Ft=la(this,_t,Sr,Et,Dt-1,It,Dt-1);if(Ft)xt.push(Ft)}}}updateMorphTargets(){let xt=this.geometry.morphAttributes,vt=Object.keys(xt);if(vt.length>0){let yt=xt[vt[0]];if(yt!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Mt=0,St=yt.length;Mt<St;Mt++){let bt=yt[Mt].name||String(Mt);this.morphTargetInfluences.push(0),this.morphTargetDictionary[bt]=Mt}}}}}function la(_t,xt,vt,yt,Mt,St,bt){let Et=_t.geometry.attributes.position;if(da.fromBufferAttribute(Et,Mt),fa.fromBufferAttribute(Et,St),vt.distanceSqToSegment(da,fa,co,Kl)>yt)return;co.applyMatrix4(_t.matrixWorld);let wt=xt.ray.origin.distanceTo(co);if(wt<xt.near||wt>xt.far)return;return{distance:wt,point:Kl.clone().applyMatrix4(_t.matrixWorld),index:bt,face:null,faceIndex:null,barycoord:null,object:_t}}var Ql=new e,jl=new e;class st extends Be{constructor(_t,xt){super(_t,xt);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let _t=this.geometry;if(_t.index===null){let xt=_t.attributes.position,vt=[];for(let yt=0,Mt=xt.count;yt<Mt;yt+=2)Ql.fromBufferAttribute(xt,yt),jl.fromBufferAttribute(xt,yt+1),vt[yt]=yt===0?0:vt[yt-1],vt[yt+1]=vt[yt]+Ql.distanceTo(jl);_t.setAttribute("lineDistance",new m(vt,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ot extends Be{constructor(_t,xt){super(_t,xt);this.isLineLoop=!0,this.type="LineLoop"}}class z extends k{constructor(_t){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new n(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(_t)}copy(_t){return super.copy(_t),this.color.copy(_t.color),this.map=_t.map,this.alphaMap=_t.alphaMap,this.size=_t.size,this.sizeAttenuation=_t.sizeAttenuation,this.fog=_t.fog,this}}var tc=new a,po=new Is,ca=new F,ha=new e;class q extends u{constructor(_t=new A,xt=new z){super();this.isPoints=!0,this.type="Points",this.geometry=_t,this.material=xt,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(_t,xt){return super.copy(_t,xt),this.material=Array.isArray(_t.material)?_t.material.slice():_t.material,this.geometry=_t.geometry,this}raycast(_t,xt){let vt=this.geometry,yt=this.matrixWorld,Mt=_t.params.Points.threshold,St=vt.drawRange;if(vt.boundingSphere===null)vt.computeBoundingSphere();if(ca.copy(vt.boundingSphere),ca.applyMatrix4(yt),ca.radius+=Mt,_t.ray.intersectsSphere(ca)===!1)return;tc.copy(yt).invert(),po.copy(_t.ray).applyMatrix4(tc);let bt=Mt/((this.scale.x+this.scale.y+this.scale.z)/3),Et=bt*bt,Tt=vt.index,Rt=vt.attributes.position;if(Tt!==null){let Ct=Math.max(0,St.start),It=Math.min(Tt.count,St.start+St.count);for(let Dt=Ct,Ft=It;Dt<Ft;Dt++){let Bt=Tt.getX(Dt);ha.fromBufferAttribute(Rt,Bt),ec(ha,Bt,Et,yt,_t,xt,this)}}else{let Ct=Math.max(0,St.start),It=Math.min(Rt.count,St.start+St.count);for(let Dt=Ct,Ft=It;Dt<Ft;Dt++)ha.fromBufferAttribute(Rt,Dt),ec(ha,Dt,Et,yt,_t,xt,this)}}updateMorphTargets(){let xt=this.geometry.morphAttributes,vt=Object.keys(xt);if(vt.length>0){let yt=xt[vt[0]];if(yt!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let Mt=0,St=yt.length;Mt<St;Mt++){let bt=yt[Mt].name||String(Mt);this.morphTargetInfluences.push(0),this.morphTargetDictionary[bt]=Mt}}}}}function ec(_t,xt,vt,yt,Mt,St,bt){let Et=po.distanceSqToPoint(_t);if(Et<vt){let Tt=new e;po.closestPointToPoint(_t,Tt),Tt.applyMatrix4(yt);let wt=Mt.ray.origin.distanceTo(Tt);if(wt<Mt.near||wt>Mt.far)return;St.push({distance:wt,distanceToRay:Math.sqrt(Et),point:Tt,index:xt,face:null,faceIndex:null,barycoord:null,object:bt})}}class ye extends v{constructor(_t,xt,vt,yt,Mt,St,bt,Et,Tt,wt,Rt,Ct){super(null,St,bt,Et,Tt,wt,yt,Mt,Rt,Ct);this.isCompressedTexture=!0,this.image={width:xt,height:vt},this.mipmaps=_t,this.flipY=!1,this.generateMipmaps=!1}}class rt extends ye{constructor(_t,xt,vt,yt,Mt,St){super(_t,xt,vt,Mt,St);this.isCompressedArrayTexture=!0,this.image.depth=yt,this.wrapR=1001,this.layerUpdates=new Set}addLayerUpdate(_t){this.layerUpdates.add(_t)}clearLayerUpdates(){this.layerUpdates.clear()}}class at extends ye{constructor(_t,xt,vt){super(void 0,_t[0].width,_t[0].height,xt,vt,301);this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=_t}}class M extends v{constructor(_t,xt,vt,yt,Mt,St,bt,Et,Tt){super(_t,xt,vt,yt,Mt,St,bt,Et,Tt);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ra extends v{constructor(_t,xt,vt=1014,yt,Mt,St,bt=1003,Et=1003,Tt,wt=1026,Rt=1){if(wt!==1026&&wt!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let Ct={width:_t,height:xt,depth:Rt};super(Ct,yt,Mt,St,bt,Et,wt,vt,Tt);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(_t){return super.copy(_t),this.source=new Pr(Object.assign({},_t.image)),this.compareFunction=_t.compareFunction,this}toJSON(_t){let xt=super.toJSON(_t);if(this.compareFunction!==null)xt.compareFunction=this.compareFunction;return xt}}class Ca extends v{constructor(_t=null){super();this.sourceTexture=_t,this.isExternalTexture=!0}copy(_t){return super.copy(_t),this.sourceTexture=_t.sourceTexture,this}}class P extends A{constructor(_t=1,xt=32,vt=0,yt=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:_t,segments:xt,thetaStart:vt,thetaLength:yt},xt=Math.max(3,xt);let Mt=[],St=[],bt=[],Et=[],Tt=new e,wt=new i;St.push(0,0,0),bt.push(0,0,1),Et.push(0.5,0.5);for(let Rt=0,Ct=3;Rt<=xt;Rt++,Ct+=3){let It=vt+Rt/xt*yt;Tt.x=_t*Math.cos(It),Tt.y=_t*Math.sin(It),St.push(Tt.x,Tt.y,Tt.z),bt.push(0,0,1),wt.x=(St[Ct]/_t+1)/2,wt.y=(St[Ct+1]/_t+1)/2,Et.push(wt.x,wt.y)}for(let Rt=1;Rt<=xt;Rt++)Mt.push(Rt,Rt+1,0);this.setIndex(Mt),this.setAttribute("position",new m(St,3)),this.setAttribute("normal",new m(bt,3)),this.setAttribute("uv",new m(Et,2))}copy(_t){return super.copy(_t),this.parameters=Object.assign({},_t.parameters),this}static fromJSON(_t){return new P(_t.radius,_t.segments,_t.thetaStart,_t.thetaLength)}}class f extends A{constructor(_t=1,xt=1,vt=1,yt=32,Mt=1,St=!1,bt=0,Et=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:_t,radiusBottom:xt,height:vt,radialSegments:yt,heightSegments:Mt,openEnded:St,thetaStart:bt,thetaLength:Et};let Tt=this;yt=Math.floor(yt),Mt=Math.floor(Mt);let wt=[],Rt=[],Ct=[],It=[],Dt=0,Ft=[],Bt=vt/2,Lt=0;if(Pt(),St===!1){if(_t>0)Gt(!0);if(xt>0)Gt(!1)}this.setIndex(wt),this.setAttribute("position",new m(Rt,3)),this.setAttribute("normal",new m(Ct,3)),this.setAttribute("uv",new m(It,2));function Pt(){let Ot=new e,Vt=new e,Jt=0,Wt=(xt-_t)/vt;for(let Xt=0;Xt<=Mt;Xt++){let jt=[],zt=Xt/Mt,kt=zt*(xt-_t)+_t;for(let qt=0;qt<=yt;qt++){let sn=qt/yt,on=sn*Et+bt,nn=Math.sin(on),dn=Math.cos(on);Vt.x=kt*nn,Vt.y=-zt*vt+Bt,Vt.z=kt*dn,Rt.push(Vt.x,Vt.y,Vt.z),Ot.set(nn,Wt,dn).normalize(),Ct.push(Ot.x,Ot.y,Ot.z),It.push(sn,1-zt),jt.push(Dt++)}Ft.push(jt)}for(let Xt=0;Xt<yt;Xt++)for(let jt=0;jt<Mt;jt++){let zt=Ft[jt][Xt],kt=Ft[jt+1][Xt],qt=Ft[jt+1][Xt+1],sn=Ft[jt][Xt+1];if(_t>0||jt!==0)wt.push(zt,kt,sn),Jt+=3;if(xt>0||jt!==Mt-1)wt.push(kt,qt,sn),Jt+=3}Tt.addGroup(Lt,Jt,0),Lt+=Jt}function Gt(Ot){let Vt=Dt,Jt=new i,Wt=new e,Xt=0,jt=Ot===!0?_t:xt,zt=Ot===!0?1:-1;for(let qt=1;qt<=yt;qt++)Rt.push(0,Bt*zt,0),Ct.push(0,zt,0),It.push(0.5,0.5),Dt++;let kt=Dt;for(let qt=0;qt<=yt;qt++){let on=qt/yt*Et+bt,nn=Math.cos(on),dn=Math.sin(on);Wt.x=jt*dn,Wt.y=Bt*zt,Wt.z=jt*nn,Rt.push(Wt.x,Wt.y,Wt.z),Ct.push(0,zt,0),Jt.x=nn*0.5+0.5,Jt.y=dn*0.5*zt+0.5,It.push(Jt.x,Jt.y),Dt++}for(let qt=0;qt<yt;qt++){let sn=Vt+qt,on=kt+qt;if(Ot===!0)wt.push(on,on+1,sn);else wt.push(on+1,on,sn);Xt+=3}Tt.addGroup(Lt,Xt,Ot===!0?1:2),Lt+=Xt}}copy(_t){return super.copy(_t),this.parameters=Object.assign({},_t.parameters),this}static fromJSON(_t){return new f(_t.radiusTop,_t.radiusBottom,_t.height,_t.radialSegments,_t.heightSegments,_t.openEnded,_t.thetaStart,_t.thetaLength)}}class D extends f{constructor(_t=1,xt=1,vt=32,yt=1,Mt=!1,St=0,bt=Math.PI*2){super(0,_t,xt,vt,yt,Mt,St,bt);this.type="ConeGeometry",this.parameters={radius:_t,height:xt,radialSegments:vt,heightSegments:yt,openEnded:Mt,thetaStart:St,thetaLength:bt}}static fromJSON(_t){return new D(_t.radius,_t.height,_t.radialSegments,_t.heightSegments,_t.openEnded,_t.thetaStart,_t.thetaLength)}}class Ia extends A{constructor(_t=[],xt=[],vt=1,yt=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:_t,indices:xt,radius:vt,detail:yt};let Mt=[],St=[];if(bt(yt),Tt(vt),wt(),this.setAttribute("position",new m(Mt,3)),this.setAttribute("normal",new m(Mt.slice(),3)),this.setAttribute("uv",new m(St,2)),yt===0)this.computeVertexNormals();else this.normalizeNormals();function bt(Pt){let Gt=new e,Ot=new e,Vt=new e;for(let Jt=0;Jt<xt.length;Jt+=3)It(xt[Jt+0],Gt),It(xt[Jt+1],Ot),It(xt[Jt+2],Vt),Et(Gt,Ot,Vt,Pt)}function Et(Pt,Gt,Ot,Vt){let Jt=Vt+1,Wt=[];for(let Xt=0;Xt<=Jt;Xt++){Wt[Xt]=[];let jt=Pt.clone().lerp(Ot,Xt/Jt),zt=Gt.clone().lerp(Ot,Xt/Jt),kt=Jt-Xt;for(let qt=0;qt<=kt;qt++)if(qt===0&&Xt===Jt)Wt[Xt][qt]=jt;else Wt[Xt][qt]=jt.clone().lerp(zt,qt/kt)}for(let Xt=0;Xt<Jt;Xt++)for(let jt=0;jt<2*(Jt-Xt)-1;jt++){let zt=Math.floor(jt/2);if(jt%2===0)Ct(Wt[Xt][zt+1]),Ct(Wt[Xt+1][zt]),Ct(Wt[Xt][zt]);else Ct(Wt[Xt][zt+1]),Ct(Wt[Xt+1][zt+1]),Ct(Wt[Xt+1][zt])}}function Tt(Pt){let Gt=new e;for(let Ot=0;Ot<Mt.length;Ot+=3)Gt.x=Mt[Ot+0],Gt.y=Mt[Ot+1],Gt.z=Mt[Ot+2],Gt.normalize().multiplyScalar(Pt),Mt[Ot+0]=Gt.x,Mt[Ot+1]=Gt.y,Mt[Ot+2]=Gt.z}function wt(){let Pt=new e;for(let Gt=0;Gt<Mt.length;Gt+=3){Pt.x=Mt[Gt+0],Pt.y=Mt[Gt+1],Pt.z=Mt[Gt+2];let Ot=Bt(Pt)/2/Math.PI+0.5,Vt=Lt(Pt)/Math.PI+0.5;St.push(Ot,1-Vt)}Dt(),Rt()}function Rt(){for(let Pt=0;Pt<St.length;Pt+=6){let Gt=St[Pt+0],Ot=St[Pt+2],Vt=St[Pt+4],Jt=Math.max(Gt,Ot,Vt),Wt=Math.min(Gt,Ot,Vt);if(Jt>0.9&&Wt<0.1){if(Gt<0.2)St[Pt+0]+=1;if(Ot<0.2)St[Pt+2]+=1;if(Vt<0.2)St[Pt+4]+=1}}}function Ct(Pt){Mt.push(Pt.x,Pt.y,Pt.z)}function It(Pt,Gt){let Ot=Pt*3;Gt.x=_t[Ot+0],Gt.y=_t[Ot+1],Gt.z=_t[Ot+2]}function Dt(){let Pt=new e,Gt=new e,Ot=new e,Vt=new e,Jt=new i,Wt=new i,Xt=new i;for(let jt=0,zt=0;jt<Mt.length;jt+=9,zt+=6){Pt.set(Mt[jt+0],Mt[jt+1],Mt[jt+2]),Gt.set(Mt[jt+3],Mt[jt+4],Mt[jt+5]),Ot.set(Mt[jt+6],Mt[jt+7],Mt[jt+8]),Jt.set(St[zt+0],St[zt+1]),Wt.set(St[zt+2],St[zt+3]),Xt.set(St[zt+4],St[zt+5]),Vt.copy(Pt).add(Gt).add(Ot).divideScalar(3);let kt=Bt(Vt);Ft(Jt,zt+0,Pt,kt),Ft(Wt,zt+2,Gt,kt),Ft(Xt,zt+4,Ot,kt)}}function Ft(Pt,Gt,Ot,Vt){if(Vt<0&&Pt.x===1)St[Gt]=Pt.x-1;if(Ot.x===0&&Ot.z===0)St[Gt]=Vt/2/Math.PI+0.5}function Bt(Pt){return Math.atan2(Pt.z,-Pt.x)}function Lt(Pt){return Math.atan2(-Pt.y,Math.sqrt(Pt.x*Pt.x+Pt.z*Pt.z))}}copy(_t){return super.copy(_t),this.parameters=Object.assign({},_t.parameters),this}static fromJSON(_t){return new Ia(_t.vertices,_t.indices,_t.radius,_t.details)}}class je extends Ia{constructor(_t=1,xt=0){let vt=(1+Math.sqrt(5))/2,yt=1/vt,Mt=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-yt,-vt,0,-yt,vt,0,yt,-vt,0,yt,vt,-yt,-vt,0,-yt,vt,0,yt,-vt,0,yt,vt,0,-vt,0,-yt,vt,0,-yt,-vt,0,yt,vt,0,yt],St=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(Mt,St,_t,xt);this.type="DodecahedronGeometry",this.parameters={radius:_t,detail:xt}}static fromJSON(_t){return new je(_t.radius,_t.detail)}}class b extends A{constructor(_t=1,xt=1,vt=1,yt=1){super();this.type="PlaneGeometry",this.parameters={width:_t,height:xt,widthSegments:vt,heightSegments:yt};let Mt=_t/2,St=xt/2,bt=Math.floor(vt),Et=Math.floor(yt),Tt=bt+1,wt=Et+1,Rt=_t/bt,Ct=xt/Et,It=[],Dt=[],Ft=[],Bt=[];for(let Lt=0;Lt<wt;Lt++){let Pt=Lt*Ct-St;for(let Gt=0;Gt<Tt;Gt++){let Ot=Gt*Rt-Mt;Dt.push(Ot,-Pt,0),Ft.push(0,0,1),Bt.push(Gt/bt),Bt.push(1-Lt/Et)}}for(let Lt=0;Lt<Et;Lt++)for(let Pt=0;Pt<bt;Pt++){let Gt=Pt+Tt*Lt,Ot=Pt+Tt*(Lt+1),Vt=Pt+1+Tt*(Lt+1),Jt=Pt+1+Tt*Lt;It.push(Gt,Ot,Jt),It.push(Ot,Vt,Jt)}this.setIndex(It),this.setAttribute("position",new m(Dt,3)),this.setAttribute("normal",new m(Ft,3)),this.setAttribute("uv",new m(Bt,2))}copy(_t){return super.copy(_t),this.parameters=Object.assign({},_t.parameters),this}static fromJSON(_t){return new b(_t.width,_t.height,_t.widthSegments,_t.heightSegments)}}class d extends A{constructor(_t=1,xt=32,vt=16,yt=0,Mt=Math.PI*2,St=0,bt=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:_t,widthSegments:xt,heightSegments:vt,phiStart:yt,phiLength:Mt,thetaStart:St,thetaLength:bt},xt=Math.max(3,Math.floor(xt)),vt=Math.max(2,Math.floor(vt));let Et=Math.min(St+bt,Math.PI),Tt=0,wt=[],Rt=new e,Ct=new e,It=[],Dt=[],Ft=[],Bt=[];for(let Lt=0;Lt<=vt;Lt++){let Pt=[],Gt=Lt/vt,Ot=0;if(Lt===0&&St===0)Ot=0.5/xt;else if(Lt===vt&&Et===Math.PI)Ot=-0.5/xt;for(let Vt=0;Vt<=xt;Vt++){let Jt=Vt/xt;Rt.x=-_t*Math.cos(yt+Jt*Mt)*Math.sin(St+Gt*bt),Rt.y=_t*Math.cos(St+Gt*bt),Rt.z=_t*Math.sin(yt+Jt*Mt)*Math.sin(St+Gt*bt),Dt.push(Rt.x,Rt.y,Rt.z),Ct.copy(Rt).normalize(),Ft.push(Ct.x,Ct.y,Ct.z),Bt.push(Jt+Ot,1-Gt),Pt.push(Tt++)}wt.push(Pt)}for(let Lt=0;Lt<vt;Lt++)for(let Pt=0;Pt<xt;Pt++){let Gt=wt[Lt][Pt+1],Ot=wt[Lt][Pt],Vt=wt[Lt+1][Pt],Jt=wt[Lt+1][Pt+1];if(Lt!==0||St>0)It.push(Gt,Ot,Jt);if(Lt!==vt-1||Et<Math.PI)It.push(Ot,Vt,Jt)}this.setIndex(It),this.setAttribute("position",new m(Dt,3)),this.setAttribute("normal",new m(Ft,3)),this.setAttribute("uv",new m(Bt,2))}copy(_t){return super.copy(_t),this.parameters=Object.assign({},_t.parameters),this}static fromJSON(_t){return new d(_t.radius,_t.widthSegments,_t.heightSegments,_t.phiStart,_t.phiLength,_t.thetaStart,_t.thetaLength)}}class g extends A{constructor(_t=1,xt=0.4,vt=12,yt=48,Mt=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:_t,tube:xt,radialSegments:vt,tubularSegments:yt,arc:Mt},vt=Math.floor(vt),yt=Math.floor(yt);let St=[],bt=[],Et=[],Tt=[],wt=new e,Rt=new e,Ct=new e;for(let It=0;It<=vt;It++)for(let Dt=0;Dt<=yt;Dt++){let Ft=Dt/yt*Mt,Bt=It/vt*Math.PI*2;Rt.x=(_t+xt*Math.cos(Bt))*Math.cos(Ft),Rt.y=(_t+xt*Math.cos(Bt))*Math.sin(Ft),Rt.z=xt*Math.sin(Bt),bt.push(Rt.x,Rt.y,Rt.z),wt.x=_t*Math.cos(Ft),wt.y=_t*Math.sin(Ft),Ct.subVectors(Rt,wt).normalize(),Et.push(Ct.x,Ct.y,Ct.z),Tt.push(Dt/yt),Tt.push(It/vt)}for(let It=1;It<=vt;It++)for(let Dt=1;Dt<=yt;Dt++){let Ft=(yt+1)*It+Dt-1,Bt=(yt+1)*(It-1)+Dt-1,Lt=(yt+1)*(It-1)+Dt,Pt=(yt+1)*It+Dt;St.push(Ft,Bt,Pt),St.push(Bt,Lt,Pt)}this.setIndex(St),this.setAttribute("position",new m(bt,3)),this.setAttribute("normal",new m(Et,3)),this.setAttribute("uv",new m(Tt,2))}copy(_t){return super.copy(_t),this.parameters=Object.assign({},_t.parameters),this}static fromJSON(_t){return new g(_t.radius,_t.tube,_t.radialSegments,_t.tubularSegments,_t.arc)}}class r extends k{constructor(_t){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new n(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new n(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new i(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(_t)}copy(_t){return super.copy(_t),this.defines={STANDARD:""},this.color.copy(_t.color),this.roughness=_t.roughness,this.metalness=_t.metalness,this.map=_t.map,this.lightMap=_t.lightMap,this.lightMapIntensity=_t.lightMapIntensity,this.aoMap=_t.aoMap,this.aoMapIntensity=_t.aoMapIntensity,this.emissive.copy(_t.emissive),this.emissiveMap=_t.emissiveMap,this.emissiveIntensity=_t.emissiveIntensity,this.bumpMap=_t.bumpMap,this.bumpScale=_t.bumpScale,this.normalMap=_t.normalMap,this.normalMapType=_t.normalMapType,this.normalScale.copy(_t.normalScale),this.displacementMap=_t.displacementMap,this.displacementScale=_t.displacementScale,this.displacementBias=_t.displacementBias,this.roughnessMap=_t.roughnessMap,this.metalnessMap=_t.metalnessMap,this.alphaMap=_t.alphaMap,this.envMap=_t.envMap,this.envMapRotation.copy(_t.envMapRotation),this.envMapIntensity=_t.envMapIntensity,this.wireframe=_t.wireframe,this.wireframeLinewidth=_t.wireframeLinewidth,this.wireframeLinecap=_t.wireframeLinecap,this.wireframeLinejoin=_t.wireframeLinejoin,this.flatShading=_t.flatShading,this.fog=_t.fog,this}}class R extends r{constructor(_t){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new i(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ei(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(xt){this.ior=(1+0.4*xt)/(1-0.4*xt)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new n(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new n(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new n(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(_t)}get anisotropy(){return this._anisotropy}set anisotropy(_t){if(this._anisotropy>0!==_t>0)this.version++;this._anisotropy=_t}get clearcoat(){return this._clearcoat}set clearcoat(_t){if(this._clearcoat>0!==_t>0)this.version++;this._clearcoat=_t}get iridescence(){return this._iridescence}set iridescence(_t){if(this._iridescence>0!==_t>0)this.version++;this._iridescence=_t}get dispersion(){return this._dispersion}set dispersion(_t){if(this._dispersion>0!==_t>0)this.version++;this._dispersion=_t}get sheen(){return this._sheen}set sheen(_t){if(this._sheen>0!==_t>0)this.version++;this._sheen=_t}get transmission(){return this._transmission}set transmission(_t){if(this._transmission>0!==_t>0)this.version++;this._transmission=_t}copy(_t){return super.copy(_t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=_t.anisotropy,this.anisotropyRotation=_t.anisotropyRotation,this.anisotropyMap=_t.anisotropyMap,this.clearcoat=_t.clearcoat,this.clearcoatMap=_t.clearcoatMap,this.clearcoatRoughness=_t.clearcoatRoughness,this.clearcoatRoughnessMap=_t.clearcoatRoughnessMap,this.clearcoatNormalMap=_t.clearcoatNormalMap,this.clearcoatNormalScale.copy(_t.clearcoatNormalScale),this.dispersion=_t.dispersion,this.ior=_t.ior,this.iridescence=_t.iridescence,this.iridescenceMap=_t.iridescenceMap,this.iridescenceIOR=_t.iridescenceIOR,this.iridescenceThicknessRange=[..._t.iridescenceThicknessRange],this.iridescenceThicknessMap=_t.iridescenceThicknessMap,this.sheen=_t.sheen,this.sheenColor.copy(_t.sheenColor),this.sheenColorMap=_t.sheenColorMap,this.sheenRoughness=_t.sheenRoughness,this.sheenRoughnessMap=_t.sheenRoughnessMap,this.transmission=_t.transmission,this.transmissionMap=_t.transmissionMap,this.thickness=_t.thickness,this.thicknessMap=_t.thicknessMap,this.attenuationDistance=_t.attenuationDistance,this.attenuationColor.copy(_t.attenuationColor),this.specularIntensity=_t.specularIntensity,this.specularIntensityMap=_t.specularIntensityMap,this.specularColor.copy(_t.specularColor),this.specularColorMap=_t.specularColorMap,this}}class Ko extends k{constructor(_t){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(_t)}copy(_t){return super.copy(_t),this.depthPacking=_t.depthPacking,this.map=_t.map,this.alphaMap=_t.alphaMap,this.displacementMap=_t.displacementMap,this.displacementScale=_t.displacementScale,this.displacementBias=_t.displacementBias,this.wireframe=_t.wireframe,this.wireframeLinewidth=_t.wireframeLinewidth,this}}class Qo extends k{constructor(_t){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(_t)}copy(_t){return super.copy(_t),this.map=_t.map,this.alphaMap=_t.alphaMap,this.displacementMap=_t.displacementMap,this.displacementScale=_t.displacementScale,this.displacementBias=_t.displacementBias,this}}function ua(_t,xt){if(!_t||_t.constructor===xt)return _t;if(typeof xt.BYTES_PER_ELEMENT==="number")return new xt(_t);return Array.prototype.slice.call(_t)}function Hu(_t){return ArrayBuffer.isView(_t)&&!(_t instanceof DataView)}function Gu(_t){function xt(Mt,St){return _t[Mt]-_t[St]}let vt=_t.length,yt=Array(vt);for(let Mt=0;Mt!==vt;++Mt)yt[Mt]=Mt;return yt.sort(xt),yt}function nc(_t,xt,vt){let yt=_t.length,Mt=new _t.constructor(yt);for(let St=0,bt=0;bt!==yt;++St){let Et=vt[St]*xt;for(let Tt=0;Tt!==xt;++Tt)Mt[bt++]=_t[Et+Tt]}return Mt}function sh(_t,xt,vt,yt){let Mt=1,St=_t[0];while(St!==void 0&&St[yt]===void 0)St=_t[Mt++];if(St===void 0)return;let bt=St[yt];if(bt===void 0)return;if(Array.isArray(bt))do{if(bt=St[yt],bt!==void 0)xt.push(St.time),vt.push(...bt);St=_t[Mt++]}while(St!==void 0);else if(bt.toArray!==void 0)do{if(bt=St[yt],bt!==void 0)xt.push(St.time),bt.toArray(vt,vt.length);St=_t[Mt++]}while(St!==void 0);else do{if(bt=St[yt],bt!==void 0)xt.push(St.time),vt.push(bt);St=_t[Mt++]}while(St!==void 0)}class re{constructor(_t,xt,vt,yt){this.parameterPositions=_t,this._cachedIndex=0,this.resultBuffer=yt!==void 0?yt:new xt.constructor(vt),this.sampleValues=xt,this.valueSize=vt,this.settings=null,this.DefaultSettings_={}}evaluate(_t){let xt=this.parameterPositions,vt=this._cachedIndex,yt=xt[vt],Mt=xt[vt-1];n:{t:{let St;e:{i:if(!(_t<yt)){for(let bt=vt+2;;){if(yt===void 0){if(_t<Mt)break i;return vt=xt.length,this._cachedIndex=vt,this.copySampleValue_(vt-1)}if(vt===bt)break;if(Mt=yt,yt=xt[++vt],_t<yt)break t}St=xt.length;break e}if(!(_t>=Mt)){let bt=xt[1];if(_t<bt)vt=2,Mt=bt;for(let Et=vt-2;;){if(Mt===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(vt===Et)break;if(yt=Mt,Mt=xt[--vt-1],_t>=Mt)break t}St=vt,vt=0;break e}break n}while(vt<St){let bt=vt+St>>>1;if(_t<xt[bt])St=bt;else vt=bt+1}if(yt=xt[vt],Mt=xt[vt-1],Mt===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(yt===void 0)return vt=xt.length,this._cachedIndex=vt,this.copySampleValue_(vt-1)}this._cachedIndex=vt,this.intervalChanged_(vt,Mt,yt)}return this.interpolate_(vt,Mt,_t,yt)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(_t){let xt=this.resultBuffer,vt=this.sampleValues,yt=this.valueSize,Mt=_t*yt;for(let St=0;St!==yt;++St)xt[St]=vt[Mt+St];return xt}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class jo extends re{constructor(_t,xt,vt,yt){super(_t,xt,vt,yt);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(_t,xt,vt){let yt=this.parameterPositions,Mt=_t-2,St=_t+1,bt=yt[Mt],Et=yt[St];if(bt===void 0)switch(this.getSettings_().endingStart){case 2401:Mt=_t,bt=2*xt-vt;break;case 2402:Mt=yt.length-2,bt=xt+yt[Mt]-yt[Mt+1];break;default:Mt=_t,bt=vt}if(Et===void 0)switch(this.getSettings_().endingEnd){case 2401:St=_t,Et=2*vt-xt;break;case 2402:St=1,Et=vt+yt[1]-yt[0];break;default:St=_t-1,Et=xt}let Tt=(vt-xt)*0.5,wt=this.valueSize;this._weightPrev=Tt/(xt-bt),this._weightNext=Tt/(Et-vt),this._offsetPrev=Mt*wt,this._offsetNext=St*wt}interpolate_(_t,xt,vt,yt){let Mt=this.resultBuffer,St=this.sampleValues,bt=this.valueSize,Et=_t*bt,Tt=Et-bt,wt=this._offsetPrev,Rt=this._offsetNext,Ct=this._weightPrev,It=this._weightNext,Dt=(vt-xt)/(yt-xt),Ft=Dt*Dt,Bt=Ft*Dt,Lt=-Ct*Bt+2*Ct*Ft-Ct*Dt,Pt=(1+Ct)*Bt+(-1.5-2*Ct)*Ft+(-0.5+Ct)*Dt+1,Gt=(-1-It)*Bt+(1.5+It)*Ft+0.5*Dt,Ot=It*Bt-It*Ft;for(let Vt=0;Vt!==bt;++Vt)Mt[Vt]=Lt*St[wt+Vt]+Pt*St[Tt+Vt]+Gt*St[Et+Vt]+Ot*St[Rt+Vt];return Mt}}class tl extends re{constructor(_t,xt,vt,yt){super(_t,xt,vt,yt)}interpolate_(_t,xt,vt,yt){let Mt=this.resultBuffer,St=this.sampleValues,bt=this.valueSize,Et=_t*bt,Tt=Et-bt,wt=(vt-xt)/(yt-xt),Rt=1-wt;for(let Ct=0;Ct!==bt;++Ct)Mt[Ct]=St[Tt+Ct]*Rt+St[Et+Ct]*wt;return Mt}}class el extends re{constructor(_t,xt,vt,yt){super(_t,xt,vt,yt)}interpolate_(_t){return this.copySampleValue_(_t-1)}}class zi{constructor(_t,xt,vt,yt){if(_t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(xt===void 0||xt.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+_t);this.name=_t,this.times=ua(xt,this.TimeBufferType),this.values=ua(vt,this.ValueBufferType),this.setInterpolation(yt||this.DefaultInterpolation)}static toJSON(_t){let xt=_t.constructor,vt;if(xt.toJSON!==this.toJSON)vt=xt.toJSON(_t);else{vt={name:_t.name,times:ua(_t.times,Array),values:ua(_t.values,Array)};let yt=_t.getInterpolation();if(yt!==_t.DefaultInterpolation)vt.interpolation=yt}return vt.type=_t.ValueTypeName,vt}InterpolantFactoryMethodDiscrete(_t){return new el(this.times,this.values,this.getValueSize(),_t)}InterpolantFactoryMethodLinear(_t){return new tl(this.times,this.values,this.getValueSize(),_t)}InterpolantFactoryMethodSmooth(_t){return new jo(this.times,this.values,this.getValueSize(),_t)}setInterpolation(_t){let xt;switch(_t){case 2300:xt=this.InterpolantFactoryMethodDiscrete;break;case 2301:xt=this.InterpolantFactoryMethodLinear;break;case 2302:xt=this.InterpolantFactoryMethodSmooth;break}if(xt===void 0){let vt="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(_t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(vt);return console.warn("THREE.KeyframeTrack:",vt),this}return this.createInterpolant=xt,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(_t){if(_t!==0){let xt=this.times;for(let vt=0,yt=xt.length;vt!==yt;++vt)xt[vt]+=_t}return this}scale(_t){if(_t!==1){let xt=this.times;for(let vt=0,yt=xt.length;vt!==yt;++vt)xt[vt]*=_t}return this}trim(_t,xt){let vt=this.times,yt=vt.length,Mt=0,St=yt-1;while(Mt!==yt&&vt[Mt]<_t)++Mt;while(St!==-1&&vt[St]>xt)--St;if(++St,Mt!==0||St!==yt){if(Mt>=St)St=Math.max(St,1),Mt=St-1;let bt=this.getValueSize();this.times=vt.slice(Mt,St),this.values=this.values.slice(Mt*bt,St*bt)}return this}validate(){let _t=!0,xt=this.getValueSize();if(xt-Math.floor(xt)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),_t=!1;let vt=this.times,yt=this.values,Mt=vt.length;if(Mt===0)console.error("THREE.KeyframeTrack: Track is empty.",this),_t=!1;let St=null;for(let bt=0;bt!==Mt;bt++){let Et=vt[bt];if(typeof Et==="number"&&isNaN(Et)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,bt,Et),_t=!1;break}if(St!==null&&St>Et){console.error("THREE.KeyframeTrack: Out of order keys.",this,bt,Et,St),_t=!1;break}St=Et}if(yt!==void 0){if(Hu(yt))for(let bt=0,Et=yt.length;bt!==Et;++bt){let Tt=yt[bt];if(isNaN(Tt)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,bt,Tt),_t=!1;break}}}return _t}optimize(){let _t=this.times.slice(),xt=this.values.slice(),vt=this.getValueSize(),yt=this.getInterpolation()===2302,Mt=_t.length-1,St=1;for(let bt=1;bt<Mt;++bt){let Et=!1,Tt=_t[bt],wt=_t[bt+1];if(Tt!==wt&&(bt!==1||Tt!==_t[0]))if(!yt){let Rt=bt*vt,Ct=Rt-vt,It=Rt+vt;for(let Dt=0;Dt!==vt;++Dt){let Ft=xt[Rt+Dt];if(Ft!==xt[Ct+Dt]||Ft!==xt[It+Dt]){Et=!0;break}}}else Et=!0;if(Et){if(bt!==St){_t[St]=_t[bt];let Rt=bt*vt,Ct=St*vt;for(let It=0;It!==vt;++It)xt[Ct+It]=xt[Rt+It]}++St}}if(Mt>0){_t[St]=_t[Mt];for(let bt=Mt*vt,Et=St*vt,Tt=0;Tt!==vt;++Tt)xt[Et+Tt]=xt[bt+Tt];++St}if(St!==_t.length)this.times=_t.slice(0,St),this.values=xt.slice(0,St*vt);else this.times=_t,this.values=xt;return this}clone(){let _t=this.times.slice(),xt=this.values.slice(),yt=new this.constructor(this.name,_t,xt);return yt.createInterpolant=this.createInterpolant,yt}}zi.prototype.ValueTypeName="";zi.prototype.TimeBufferType=Float32Array;zi.prototype.ValueBufferType=Float32Array;zi.prototype.DefaultInterpolation=2301;class ys extends zi{constructor(_t,xt,vt){super(_t,xt,vt)}}ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=2300;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;class Pa extends zi{constructor(_t,xt,vt,yt){super(_t,xt,vt,yt)}}Pa.prototype.ValueTypeName="color";class Y extends zi{constructor(_t,xt,vt,yt){super(_t,xt,vt,yt)}}Y.prototype.ValueTypeName="number";class nl extends re{constructor(_t,xt,vt,yt){super(_t,xt,vt,yt)}interpolate_(_t,xt,vt,yt){let Mt=this.resultBuffer,St=this.sampleValues,bt=this.valueSize,Et=(vt-xt)/(yt-xt),Tt=_t*bt;for(let wt=Tt+bt;Tt!==wt;Tt+=4)H.slerpFlat(Mt,0,St,Tt-bt,St,Tt,Et);return Mt}}class X extends zi{constructor(_t,xt,vt,yt){super(_t,xt,vt,yt)}InterpolantFactoryMethodLinear(_t){return new nl(this.times,this.values,this.getValueSize(),_t)}}X.prototype.ValueTypeName="quaternion";X.prototype.InterpolantFactoryMethodSmooth=void 0;class Ms extends zi{constructor(_t,xt,vt){super(_t,xt,vt)}}Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=2300;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;class K extends zi{constructor(_t,xt,vt,yt){super(_t,xt,vt,yt)}}K.prototype.ValueTypeName="vector";class lt{constructor(_t="",xt=-1,vt=[],yt=2500){if(this.name=_t,this.tracks=vt,this.duration=xt,this.blendMode=yt,this.uuid=Yi(),this.userData={},this.duration<0)this.resetDuration()}static parse(_t){let xt=[],vt=_t.tracks,yt=1/(_t.fps||1);for(let St=0,bt=vt.length;St!==bt;++St)xt.push(Wu(vt[St]).scale(yt));let Mt=new this(_t.name,_t.duration,xt,_t.blendMode);return Mt.uuid=_t.uuid,Mt.userData=JSON.parse(_t.userData||"{}"),Mt}static toJSON(_t){let xt=[],vt=_t.tracks,yt={name:_t.name,duration:_t.duration,tracks:xt,uuid:_t.uuid,blendMode:_t.blendMode,userData:JSON.stringify(_t.userData)};for(let Mt=0,St=vt.length;Mt!==St;++Mt)xt.push(zi.toJSON(vt[Mt]));return yt}static CreateFromMorphTargetSequence(_t,xt,vt,yt){let Mt=xt.length,St=[];for(let bt=0;bt<Mt;bt++){let Et=[],Tt=[];Et.push((bt+Mt-1)%Mt,bt,(bt+1)%Mt),Tt.push(0,1,0);let wt=Gu(Et);if(Et=nc(Et,1,wt),Tt=nc(Tt,1,wt),!yt&&Et[0]===0)Et.push(Mt),Tt.push(Tt[0]);St.push(new Y(".morphTargetInfluences["+xt[bt].name+"]",Et,Tt).scale(1/vt))}return new this(_t,-1,St)}static findByName(_t,xt){let vt=_t;if(!Array.isArray(_t)){let yt=_t;vt=yt.geometry&&yt.geometry.animations||yt.animations}for(let yt=0;yt<vt.length;yt++)if(vt[yt].name===xt)return vt[yt];return null}static CreateClipsFromMorphTargetSequences(_t,xt,vt){let yt={},Mt=/^([\w-]*?)([\d]+)$/;for(let bt=0,Et=_t.length;bt<Et;bt++){let Tt=_t[bt],wt=Tt.name.match(Mt);if(wt&&wt.length>1){let Rt=wt[1],Ct=yt[Rt];if(!Ct)yt[Rt]=Ct=[];Ct.push(Tt)}}let St=[];for(let bt in yt)St.push(this.CreateFromMorphTargetSequence(bt,yt[bt],xt,vt));return St}static parseAnimation(_t,xt){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!_t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let vt=function(Rt,Ct,It,Dt,Ft){if(It.length!==0){let Bt=[],Lt=[];if(sh(It,Bt,Lt,Dt),Bt.length!==0)Ft.push(new Rt(Ct,Bt,Lt))}},yt=[],Mt=_t.name||"default",St=_t.fps||30,bt=_t.blendMode,Et=_t.length||-1,Tt=_t.hierarchy||[];for(let Rt=0;Rt<Tt.length;Rt++){let Ct=Tt[Rt].keys;if(!Ct||Ct.length===0)continue;if(Ct[0].morphTargets){let It={},Dt;for(Dt=0;Dt<Ct.length;Dt++)if(Ct[Dt].morphTargets)for(let Ft=0;Ft<Ct[Dt].morphTargets.length;Ft++)It[Ct[Dt].morphTargets[Ft]]=-1;for(let Ft in It){let Bt=[],Lt=[];for(let Pt=0;Pt!==Ct[Dt].morphTargets.length;++Pt){let Gt=Ct[Dt];Bt.push(Gt.time),Lt.push(Gt.morphTarget===Ft?1:0)}yt.push(new Y(".morphTargetInfluence["+Ft+"]",Bt,Lt))}Et=It.length*St}else{let It=".bones["+xt[Rt].name+"]";vt(K,It+".position",Ct,"pos",yt),vt(X,It+".quaternion",Ct,"rot",yt),vt(K,It+".scale",Ct,"scl",yt)}}if(yt.length===0)return null;return new this(Mt,Et,yt,bt)}resetDuration(){let _t=this.tracks,xt=0;for(let vt=0,yt=_t.length;vt!==yt;++vt){let Mt=this.tracks[vt];xt=Math.max(xt,Mt.times[Mt.times.length-1])}return this.duration=xt,this}trim(){for(let _t=0;_t<this.tracks.length;_t++)this.tracks[_t].trim(0,this.duration);return this}validate(){let _t=!0;for(let xt=0;xt<this.tracks.length;xt++)_t=_t&&this.tracks[xt].validate();return _t}optimize(){for(let _t=0;_t<this.tracks.length;_t++)this.tracks[_t].optimize();return this}clone(){let _t=[];for(let vt=0;vt<this.tracks.length;vt++)_t.push(this.tracks[vt].clone());let xt=new this.constructor(this.name,this.duration,_t,this.blendMode);return xt.userData=JSON.parse(JSON.stringify(this.userData)),xt}toJSON(){return this.constructor.toJSON(this)}}function Vu(_t){switch(_t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Y;case"vector":case"vector2":case"vector3":case"vector4":return K;case"color":return Pa;case"quaternion":return X;case"bool":case"boolean":return ys;case"string":return Ms}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+_t)}function Wu(_t){if(_t.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let xt=Vu(_t.type);if(_t.times===void 0){let vt=[],yt=[];sh(_t.keys,vt,yt,"value"),_t.times=vt,_t.values=yt}if(xt.parse!==void 0)return xt.parse(_t);else return new xt(_t.name,_t.times,_t.values,_t.interpolation)}var Ki={enabled:!1,files:{},add:function(_t,xt){if(this.enabled===!1)return;this.files[_t]=xt},get:function(_t){if(this.enabled===!1)return;return this.files[_t]},remove:function(_t){delete this.files[_t]},clear:function(){this.files={}}};class il{constructor(_t,xt,vt){let yt=this,Mt=!1,St=0,bt=0,Et=void 0,Tt=[];this.onStart=void 0,this.onLoad=_t,this.onProgress=xt,this.onError=vt,this.abortController=new AbortController,this.itemStart=function(wt){if(bt++,Mt===!1){if(yt.onStart!==void 0)yt.onStart(wt,St,bt)}Mt=!0},this.itemEnd=function(wt){if(St++,yt.onProgress!==void 0)yt.onProgress(wt,St,bt);if(St===bt){if(Mt=!1,yt.onLoad!==void 0)yt.onLoad()}},this.itemError=function(wt){if(yt.onError!==void 0)yt.onError(wt)},this.resolveURL=function(wt){if(Et)return Et(wt);return wt},this.setURLModifier=function(wt){return Et=wt,this},this.addHandler=function(wt,Rt){return Tt.push(wt,Rt),this},this.removeHandler=function(wt){let Rt=Tt.indexOf(wt);if(Rt!==-1)Tt.splice(Rt,2);return this},this.getHandler=function(wt){for(let Rt=0,Ct=Tt.length;Rt<Ct;Rt+=2){let It=Tt[Rt],Dt=Tt[Rt+1];if(It.global)It.lastIndex=0;if(It.test(wt))return Dt}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}var rh=new il;class U{constructor(_t){this.manager=_t!==void 0?_t:rh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(_t,xt){let vt=this;return new Promise(function(yt,Mt){vt.load(_t,yt,xt,Mt)})}parse(){}setCrossOrigin(_t){return this.crossOrigin=_t,this}setWithCredentials(_t){return this.withCredentials=_t,this}setPath(_t){return this.path=_t,this}setResourcePath(_t){return this.resourcePath=_t,this}setRequestHeader(_t){return this.requestHeader=_t,this}abort(){return this}}U.DEFAULT_MATERIAL_NAME="__DEFAULT";var as={};class ah extends Error{constructor(_t,xt){super(_t);this.response=xt}}class Q extends U{constructor(_t){super(_t);this.mimeType="",this.responseType="",this._abortController=new AbortController}load(_t,xt,vt,yt){if(_t===void 0)_t="";if(this.path!==void 0)_t=this.path+_t;_t=this.manager.resolveURL(_t);let Mt=Ki.get(`file:${_t}`);if(Mt!==void 0)return this.manager.itemStart(_t),setTimeout(()=>{if(xt)xt(Mt);this.manager.itemEnd(_t)},0),Mt;if(as[_t]!==void 0){as[_t].push({onLoad:xt,onProgress:vt,onError:yt});return}as[_t]=[],as[_t].push({onLoad:xt,onProgress:vt,onError:yt});let St=new Request(_t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),bt=this.mimeType,Et=this.responseType;fetch(St).then((Tt)=>{if(Tt.status===200||Tt.status===0){if(Tt.status===0)console.warn("THREE.FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||Tt.body===void 0||Tt.body.getReader===void 0)return Tt;let wt=as[_t],Rt=Tt.body.getReader(),Ct=Tt.headers.get("X-File-Size")||Tt.headers.get("Content-Length"),It=Ct?parseInt(Ct):0,Dt=It!==0,Ft=0,Bt=new ReadableStream({start(Lt){Pt();function Pt(){Rt.read().then(({done:Gt,value:Ot})=>{if(Gt)Lt.close();else{Ft+=Ot.byteLength;let Vt=new ProgressEvent("progress",{lengthComputable:Dt,loaded:Ft,total:It});for(let Jt=0,Wt=wt.length;Jt<Wt;Jt++){let Xt=wt[Jt];if(Xt.onProgress)Xt.onProgress(Vt)}Lt.enqueue(Ot),Pt()}},(Gt)=>{Lt.error(Gt)})}}});return new Response(Bt)}else throw new ah(`fetch for "${Tt.url}" responded with ${Tt.status}: ${Tt.statusText}`,Tt)}).then((Tt)=>{switch(Et){case"arraybuffer":return Tt.arrayBuffer();case"blob":return Tt.blob();case"document":return Tt.text().then((wt)=>new DOMParser().parseFromString(wt,bt));case"json":return Tt.json();default:if(bt==="")return Tt.text();else{let Rt=/charset="?([^;"\s]*)"?/i.exec(bt),Ct=Rt&&Rt[1]?Rt[1].toLowerCase():void 0,It=new TextDecoder(Ct);return Tt.arrayBuffer().then((Dt)=>It.decode(Dt))}}}).then((Tt)=>{Ki.add(`file:${_t}`,Tt);let wt=as[_t];delete as[_t];for(let Rt=0,Ct=wt.length;Rt<Ct;Rt++){let It=wt[Rt];if(It.onLoad)It.onLoad(Tt)}}).catch((Tt)=>{let wt=as[_t];if(wt===void 0)throw this.manager.itemError(_t),Tt;delete as[_t];for(let Rt=0,Ct=wt.length;Rt<Ct;Rt++){let It=wt[Rt];if(It.onError)It.onError(Tt)}this.manager.itemError(_t)}).finally(()=>{this.manager.itemEnd(_t)}),this.manager.itemStart(_t)}setResponseType(_t){return this.responseType=_t,this}setMimeType(_t){return this.mimeType=_t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var er=new WeakMap;class sl extends U{constructor(_t){super(_t)}load(_t,xt,vt,yt){if(this.path!==void 0)_t=this.path+_t;_t=this.manager.resolveURL(_t);let Mt=this,St=Ki.get(`image:${_t}`);if(St!==void 0){if(St.complete===!0)Mt.manager.itemStart(_t),setTimeout(function(){if(xt)xt(St);Mt.manager.itemEnd(_t)},0);else{let Rt=er.get(St);if(Rt===void 0)Rt=[],er.set(St,Rt);Rt.push({onLoad:xt,onError:yt})}return St}let bt=ir("img");function Et(){if(wt(),xt)xt(this);let Rt=er.get(this)||[];for(let Ct=0;Ct<Rt.length;Ct++){let It=Rt[Ct];if(It.onLoad)It.onLoad(this)}er.delete(this),Mt.manager.itemEnd(_t)}function Tt(Rt){if(wt(),yt)yt(Rt);Ki.remove(`image:${_t}`);let Ct=er.get(this)||[];for(let It=0;It<Ct.length;It++){let Dt=Ct[It];if(Dt.onError)Dt.onError(Rt)}er.delete(this),Mt.manager.itemError(_t),Mt.manager.itemEnd(_t)}function wt(){bt.removeEventListener("load",Et,!1),bt.removeEventListener("error",Tt,!1)}if(bt.addEventListener("load",Et,!1),bt.addEventListener("error",Tt,!1),_t.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)bt.crossOrigin=this.crossOrigin}return Ki.add(`image:${_t}`,bt),Mt.manager.itemStart(_t),bt.src=_t,bt}}class ct extends U{constructor(_t){super(_t)}load(_t,xt,vt,yt){let Mt=this,St=new ge,bt=new Q(this.manager);return bt.setResponseType("arraybuffer"),bt.setRequestHeader(this.requestHeader),bt.setPath(this.path),bt.setWithCredentials(Mt.withCredentials),bt.load(_t,function(Et){let Tt;try{Tt=Mt.parse(Et)}catch(wt){if(yt!==void 0)yt(wt);else{console.error(wt);return}}if(Tt.image!==void 0)St.image=Tt.image;else if(Tt.data!==void 0)St.image.width=Tt.width,St.image.height=Tt.height,St.image.data=Tt.data;if(St.wrapS=Tt.wrapS!==void 0?Tt.wrapS:1001,St.wrapT=Tt.wrapT!==void 0?Tt.wrapT:1001,St.magFilter=Tt.magFilter!==void 0?Tt.magFilter:1006,St.minFilter=Tt.minFilter!==void 0?Tt.minFilter:1006,St.anisotropy=Tt.anisotropy!==void 0?Tt.anisotropy:1,Tt.colorSpace!==void 0)St.colorSpace=Tt.colorSpace;if(Tt.flipY!==void 0)St.flipY=Tt.flipY;if(Tt.format!==void 0)St.format=Tt.format;if(Tt.type!==void 0)St.type=Tt.type;if(Tt.mipmaps!==void 0)St.mipmaps=Tt.mipmaps,St.minFilter=1008;if(Tt.mipmapCount===1)St.minFilter=1006;if(Tt.generateMipmaps!==void 0)St.generateMipmaps=Tt.generateMipmaps;if(St.needsUpdate=!0,xt)xt(St,Tt)},vt,yt),St}}class be extends U{constructor(_t){super(_t)}load(_t,xt,vt,yt){let Mt=new v,St=new sl(this.manager);return St.setCrossOrigin(this.crossOrigin),St.setPath(this.path),St.load(_t,function(bt){if(Mt.image=bt,Mt.needsUpdate=!0,xt!==void 0)xt(Mt)},vt,yt),Mt}}class Ls extends u{constructor(_t,xt=1){super();this.isLight=!0,this.type="Light",this.color=new n(_t),this.intensity=xt}dispose(){}copy(_t,xt){return super.copy(_t,xt),this.color.copy(_t.color),this.intensity=_t.intensity,this}toJSON(_t){let xt=super.toJSON(_t);if(xt.object.color=this.color.getHex(),xt.object.intensity=this.intensity,this.groundColor!==void 0)xt.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)xt.object.distance=this.distance;if(this.angle!==void 0)xt.object.angle=this.angle;if(this.decay!==void 0)xt.object.decay=this.decay;if(this.penumbra!==void 0)xt.object.penumbra=this.penumbra;if(this.shadow!==void 0)xt.object.shadow=this.shadow.toJSON();if(this.target!==void 0)xt.object.target=this.target.uuid;return xt}}class dt extends Ls{constructor(_t,xt,vt){super(_t,vt);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(u.DEFAULT_UP),this.updateMatrix(),this.groundColor=new n(xt)}copy(_t,xt){return super.copy(_t,xt),this.groundColor.copy(_t.groundColor),this}}var ho=new a,ic=new e,sc=new e;class La{constructor(_t){this.camera=_t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new i(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new a,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ur,this._frameExtents=new i(1,1),this._viewportCount=1,this._viewports=[new ai(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(_t){let xt=this.camera,vt=this.matrix;if(ic.setFromMatrixPosition(_t.matrixWorld),xt.position.copy(ic),sc.setFromMatrixPosition(_t.target.matrixWorld),xt.lookAt(sc),xt.updateMatrixWorld(),ho.multiplyMatrices(xt.projectionMatrix,xt.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ho,xt.coordinateSystem,xt.reversedDepth),xt.reversedDepth)vt.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,1,0,0,0,0,1);else vt.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1);vt.multiply(ho)}getViewport(_t){return this._viewports[_t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(_t){return this.camera=_t.camera.clone(),this.intensity=_t.intensity,this.bias=_t.bias,this.radius=_t.radius,this.autoUpdate=_t.autoUpdate,this.needsUpdate=_t.needsUpdate,this.normalBias=_t.normalBias,this.blurSamples=_t.blurSamples,this.mapSize.copy(_t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let _t={};if(this.intensity!==1)_t.intensity=this.intensity;if(this.bias!==0)_t.bias=this.bias;if(this.normalBias!==0)_t.normalBias=this.normalBias;if(this.radius!==1)_t.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)_t.mapSize=this.mapSize.toArray();return _t.camera=this.camera.toJSON(!1).object,delete _t.camera.matrix,_t}}class oh extends La{constructor(){super(new S(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(_t){let xt=this.camera,vt=Rs*2*_t.angle*this.focus,yt=this.mapSize.width/this.mapSize.height*this.aspect,Mt=_t.distance||xt.far;if(vt!==xt.fov||yt!==xt.aspect||Mt!==xt.far)xt.fov=vt,xt.aspect=yt,xt.far=Mt,xt.updateProjectionMatrix();super.updateMatrices(_t)}copy(_t){return super.copy(_t),this.focus=_t.focus,this}}class ht extends Ls{constructor(_t,xt,vt=0,yt=Math.PI/3,Mt=0,St=2){super(_t,xt);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(u.DEFAULT_UP),this.updateMatrix(),this.target=new u,this.distance=vt,this.angle=yt,this.penumbra=Mt,this.decay=St,this.map=null,this.shadow=new oh}get power(){return this.intensity*Math.PI}set power(_t){this.intensity=_t/Math.PI}dispose(){this.shadow.dispose()}copy(_t,xt){return super.copy(_t,xt),this.distance=_t.distance,this.angle=_t.angle,this.penumbra=_t.penumbra,this.decay=_t.decay,this.target=_t.target.clone(),this.shadow=_t.shadow.clone(),this}}var rc=new a,br=new e,uo=new e;class lh extends La{constructor(){super(new S(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new i(4,2),this._viewportCount=6,this._viewports=[new ai(2,1,1,1),new ai(0,1,1,1),new ai(3,1,1,1),new ai(1,1,1,1),new ai(3,0,1,1),new ai(1,0,1,1)],this._cubeDirections=[new e(1,0,0),new e(-1,0,0),new e(0,0,1),new e(0,0,-1),new e(0,1,0),new e(0,-1,0)],this._cubeUps=[new e(0,1,0),new e(0,1,0),new e(0,1,0),new e(0,1,0),new e(0,0,1),new e(0,0,-1)]}updateMatrices(_t,xt=0){let vt=this.camera,yt=this.matrix,Mt=_t.distance||vt.far;if(Mt!==vt.far)vt.far=Mt,vt.updateProjectionMatrix();br.setFromMatrixPosition(_t.matrixWorld),vt.position.copy(br),uo.copy(vt.position),uo.add(this._cubeDirections[xt]),vt.up.copy(this._cubeUps[xt]),vt.lookAt(uo),vt.updateMatrixWorld(),yt.makeTranslation(-br.x,-br.y,-br.z),rc.multiplyMatrices(vt.projectionMatrix,vt.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rc,vt.coordinateSystem,vt.reversedDepth)}}class J extends Ls{constructor(_t,xt,vt=0,yt=2){super(_t,xt);this.isPointLight=!0,this.type="PointLight",this.distance=vt,this.decay=yt,this.shadow=new lh}get power(){return this.intensity*4*Math.PI}set power(_t){this.intensity=_t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(_t,xt){return super.copy(_t,xt),this.distance=_t.distance,this.decay=_t.decay,this.shadow=_t.shadow.clone(),this}}class ke extends Aa{constructor(_t=-1,xt=1,vt=1,yt=-1,Mt=0.1,St=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=_t,this.right=xt,this.top=vt,this.bottom=yt,this.near=Mt,this.far=St,this.updateProjectionMatrix()}copy(_t,xt){return super.copy(_t,xt),this.left=_t.left,this.right=_t.right,this.top=_t.top,this.bottom=_t.bottom,this.near=_t.near,this.far=_t.far,this.zoom=_t.zoom,this.view=_t.view===null?null:Object.assign({},_t.view),this}setViewOffset(_t,xt,vt,yt,Mt,St){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=_t,this.view.fullHeight=xt,this.view.offsetX=vt,this.view.offsetY=yt,this.view.width=Mt,this.view.height=St,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let _t=(this.right-this.left)/(2*this.zoom),xt=(this.top-this.bottom)/(2*this.zoom),vt=(this.right+this.left)/2,yt=(this.top+this.bottom)/2,Mt=vt-_t,St=vt+_t,bt=yt+xt,Et=yt-xt;if(this.view!==null&&this.view.enabled){let Tt=(this.right-this.left)/this.view.fullWidth/this.zoom,wt=(this.top-this.bottom)/this.view.fullHeight/this.zoom;Mt+=Tt*this.view.offsetX,St=Mt+Tt*this.view.width,bt-=wt*this.view.offsetY,Et=bt-wt*this.view.height}this.projectionMatrix.makeOrthographic(Mt,St,bt,Et,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(_t){let xt=super.toJSON(_t);if(xt.object.zoom=this.zoom,xt.object.left=this.left,xt.object.right=this.right,xt.object.top=this.top,xt.object.bottom=this.bottom,xt.object.near=this.near,xt.object.far=this.far,this.view!==null)xt.object.view=Object.assign({},this.view);return xt}}class ch extends La{constructor(){super(new ke(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class j extends Ls{constructor(_t,xt){super(_t,xt);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(u.DEFAULT_UP),this.updateMatrix(),this.target=new u,this.shadow=new ch}dispose(){this.shadow.dispose()}copy(_t){return super.copy(_t),this.target=_t.target.clone(),this.shadow=_t.shadow.clone(),this}}class ut extends Ls{constructor(_t,xt){super(_t,xt);this.isAmbientLight=!0,this.type="AmbientLight"}}class ae{static extractUrlBase(_t){let xt=_t.lastIndexOf("/");if(xt===-1)return"./";return _t.slice(0,xt+1)}static resolveURL(_t,xt){if(typeof _t!=="string"||_t==="")return"";if(/^https?:\/\//i.test(xt)&&/^\//.test(_t))xt=xt.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(_t))return _t;if(/^data:.*,.*$/i.test(_t))return _t;if(/^blob:.*$/i.test(_t))return _t;return xt+_t}}var fo=new WeakMap;class pt extends U{constructor(_t){super(_t);if(this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")console.warn("THREE.ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(_t){return this.options=_t,this}load(_t,xt,vt,yt){if(_t===void 0)_t="";if(this.path!==void 0)_t=this.path+_t;_t=this.manager.resolveURL(_t);let Mt=this,St=Ki.get(`image-bitmap:${_t}`);if(St!==void 0){if(Mt.manager.itemStart(_t),St.then){St.then((Tt)=>{if(fo.has(St)===!0){if(yt)yt(fo.get(St));Mt.manager.itemError(_t),Mt.manager.itemEnd(_t)}else{if(xt)xt(Tt);return Mt.manager.itemEnd(_t),Tt}});return}return setTimeout(function(){if(xt)xt(St);Mt.manager.itemEnd(_t)},0),St}let bt={};bt.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",bt.headers=this.requestHeader,bt.signal=typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let Et=fetch(_t,bt).then(function(Tt){return Tt.blob()}).then(function(Tt){return createImageBitmap(Tt,Object.assign(Mt.options,{colorSpaceConversion:"none"}))}).then(function(Tt){if(Ki.add(`image-bitmap:${_t}`,Tt),xt)xt(Tt);return Mt.manager.itemEnd(_t),Tt}).catch(function(Tt){if(yt)yt(Tt);fo.set(Et,Tt),Ki.remove(`image-bitmap:${_t}`),Mt.manager.itemError(_t),Mt.manager.itemEnd(_t)});Ki.add(`image-bitmap:${_t}`,Et),Mt.manager.itemStart(_t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class rl extends S{constructor(_t=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=_t}}var al="\\[\\]\\.:\\/",Xu=new RegExp("["+al+"]","g"),ol="[^"+al+"]",qu="[^"+al.replace("\\.","")+"]",Yu=/((?:WC+[\/:])*)/.source.replace("WC",ol),Zu=/(WCOD+)?/.source.replace("WCOD",qu),Ju=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ol),$u=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ol),Ku=new RegExp("^"+Yu+Zu+Ju+$u+"$"),Qu=["material","materials","bones","map"];class hh{constructor(_t,xt,vt){let yt=vt||p.parseTrackName(xt);this._targetGroup=_t,this._bindings=_t.subscribe_(xt,yt)}getValue(_t,xt){this.bind();let vt=this._targetGroup.nCachedObjects_,yt=this._bindings[vt];if(yt!==void 0)yt.getValue(_t,xt)}setValue(_t,xt){let vt=this._bindings;for(let yt=this._targetGroup.nCachedObjects_,Mt=vt.length;yt!==Mt;++yt)vt[yt].setValue(_t,xt)}bind(){let _t=this._bindings;for(let xt=this._targetGroup.nCachedObjects_,vt=_t.length;xt!==vt;++xt)_t[xt].bind()}unbind(){let _t=this._bindings;for(let xt=this._targetGroup.nCachedObjects_,vt=_t.length;xt!==vt;++xt)_t[xt].unbind()}}class p{constructor(_t,xt,vt){this.path=xt,this.parsedPath=vt||p.parseTrackName(xt),this.node=p.findNode(_t,this.parsedPath.nodeName),this.rootNode=_t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(_t,xt,vt){if(!(_t&&_t.isAnimationObjectGroup))return new p(_t,xt,vt);else return new p.Composite(_t,xt,vt)}static sanitizeNodeName(_t){return _t.replace(/\s/g,"_").replace(Xu,"")}static parseTrackName(_t){let xt=Ku.exec(_t);if(xt===null)throw Error("PropertyBinding: Cannot parse trackName: "+_t);let vt={nodeName:xt[2],objectName:xt[3],objectIndex:xt[4],propertyName:xt[5],propertyIndex:xt[6]},yt=vt.nodeName&&vt.nodeName.lastIndexOf(".");if(yt!==void 0&&yt!==-1){let Mt=vt.nodeName.substring(yt+1);if(Qu.indexOf(Mt)!==-1)vt.nodeName=vt.nodeName.substring(0,yt),vt.objectName=Mt}if(vt.propertyName===null||vt.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+_t);return vt}static findNode(_t,xt){if(xt===void 0||xt===""||xt==="."||xt===-1||xt===_t.name||xt===_t.uuid)return _t;if(_t.skeleton){let vt=_t.skeleton.getBoneByName(xt);if(vt!==void 0)return vt}if(_t.children){let vt=function(Mt){for(let St=0;St<Mt.length;St++){let bt=Mt[St];if(bt.name===xt||bt.uuid===xt)return bt;let Et=vt(bt.children);if(Et)return Et}return null},yt=vt(_t.children);if(yt)return yt}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(_t,xt){_t[xt]=this.targetObject[this.propertyName]}_getValue_array(_t,xt){let vt=this.resolvedProperty;for(let yt=0,Mt=vt.length;yt!==Mt;++yt)_t[xt++]=vt[yt]}_getValue_arrayElement(_t,xt){_t[xt]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(_t,xt){this.resolvedProperty.toArray(_t,xt)}_setValue_direct(_t,xt){this.targetObject[this.propertyName]=_t[xt]}_setValue_direct_setNeedsUpdate(_t,xt){this.targetObject[this.propertyName]=_t[xt],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(_t,xt){this.targetObject[this.propertyName]=_t[xt],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(_t,xt){let vt=this.resolvedProperty;for(let yt=0,Mt=vt.length;yt!==Mt;++yt)vt[yt]=_t[xt++]}_setValue_array_setNeedsUpdate(_t,xt){let vt=this.resolvedProperty;for(let yt=0,Mt=vt.length;yt!==Mt;++yt)vt[yt]=_t[xt++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(_t,xt){let vt=this.resolvedProperty;for(let yt=0,Mt=vt.length;yt!==Mt;++yt)vt[yt]=_t[xt++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(_t,xt){this.resolvedProperty[this.propertyIndex]=_t[xt]}_setValue_arrayElement_setNeedsUpdate(_t,xt){this.resolvedProperty[this.propertyIndex]=_t[xt],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(_t,xt){this.resolvedProperty[this.propertyIndex]=_t[xt],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(_t,xt){this.resolvedProperty.fromArray(_t,xt)}_setValue_fromArray_setNeedsUpdate(_t,xt){this.resolvedProperty.fromArray(_t,xt),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(_t,xt){this.resolvedProperty.fromArray(_t,xt),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(_t,xt){this.bind(),this.getValue(_t,xt)}_setValue_unbound(_t,xt){this.bind(),this.setValue(_t,xt)}bind(){let _t=this.node,xt=this.parsedPath,{objectName:vt,propertyName:yt,propertyIndex:Mt}=xt;if(!_t)_t=p.findNode(this.rootNode,xt.nodeName),this.node=_t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!_t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(vt){let Tt=xt.objectIndex;switch(vt){case"materials":if(!_t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!_t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}_t=_t.material.materials;break;case"bones":if(!_t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}_t=_t.skeleton.bones;for(let wt=0;wt<_t.length;wt++)if(_t[wt].name===Tt){Tt=wt;break}break;case"map":if("map"in _t){_t=_t.map;break}if(!_t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!_t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}_t=_t.material.map;break;default:if(_t[vt]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}_t=_t[vt]}if(Tt!==void 0){if(_t[Tt]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,_t);return}_t=_t[Tt]}}let St=_t[yt];if(St===void 0){let Tt=xt.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+Tt+"."+yt+" but it wasn't found.",_t);return}let bt=this.Versioning.None;if(this.targetObject=_t,_t.isMaterial===!0)bt=this.Versioning.NeedsUpdate;else if(_t.isObject3D===!0)bt=this.Versioning.MatrixWorldNeedsUpdate;let Et=this.BindingType.Direct;if(Mt!==void 0){if(yt==="morphTargetInfluences"){if(!_t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!_t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(_t.morphTargetDictionary[Mt]!==void 0)Mt=_t.morphTargetDictionary[Mt]}Et=this.BindingType.ArrayElement,this.resolvedProperty=St,this.propertyIndex=Mt}else if(St.fromArray!==void 0&&St.toArray!==void 0)Et=this.BindingType.HasFromToArray,this.resolvedProperty=St;else if(Array.isArray(St))Et=this.BindingType.EntireArray,this.resolvedProperty=St;else this.propertyName=yt;this.getValue=this.GetterByBindingType[Et],this.setValue=this.SetterByBindingTypeAndVersioning[Et][bt]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}p.Composite=hh;p.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};p.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};p.prototype.GetterByBindingType=[p.prototype._getValue_direct,p.prototype._getValue_array,p.prototype._getValue_arrayElement,p.prototype._getValue_toArray];p.prototype.SetterByBindingTypeAndVersioning=[[p.prototype._setValue_direct,p.prototype._setValue_direct_setNeedsUpdate,p.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[p.prototype._setValue_array,p.prototype._setValue_array_setNeedsUpdate,p.prototype._setValue_array_setMatrixWorldNeedsUpdate],[p.prototype._setValue_arrayElement,p.prototype._setValue_arrayElement_setNeedsUpdate,p.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[p.prototype._setValue_fromArray,p.prototype._setValue_fromArray_setNeedsUpdate,p.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cg=new Float32Array(1);var ac=new a;class Pe{constructor(_t,xt,vt=0,yt=1/0){this.ray=new Is(_t,xt),this.near=vt,this.far=yt,this.camera=null,this.layers=new Lr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(_t,xt){this.ray.set(_t,xt)}setFromCamera(_t,xt){if(xt.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(xt.matrixWorld),this.ray.direction.set(_t.x,_t.y,0.5).unproject(xt).sub(this.ray.origin).normalize(),this.camera=xt;else if(xt.isOrthographicCamera)this.ray.origin.set(_t.x,_t.y,(xt.near+xt.far)/(xt.near-xt.far)).unproject(xt),this.ray.direction.set(0,0,-1).transformDirection(xt.matrixWorld),this.camera=xt;else console.error("THREE.Raycaster: Unsupported camera type: "+xt.type)}setFromXRController(_t){return ac.identity().extractRotation(_t.matrixWorld),this.ray.origin.setFromMatrixPosition(_t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ac),this}intersectObject(_t,xt=!0,vt=[]){return mo(_t,this,vt,xt),vt.sort(oc),vt}intersectObjects(_t,xt=!0,vt=[]){for(let yt=0,Mt=_t.length;yt<Mt;yt++)mo(_t[yt],this,vt,xt);return vt.sort(oc),vt}}function oc(_t,xt){return _t.distance-xt.distance}function mo(_t,xt,vt,yt){let Mt=!0;if(_t.layers.test(xt.layers)){if(_t.raycast(xt,vt)===!1)Mt=!1}if(Mt===!0&&yt===!0){let St=_t.children;for(let bt=0,Et=St.length;bt<Et;bt++)mo(St[bt],xt,vt,!0)}}function ll(_t,xt,vt,yt){let Mt=ju(yt);switch(vt){case 1021:return _t*xt;case 1028:return _t*xt/Mt.components*Mt.byteLength;case 1029:return _t*xt/Mt.components*Mt.byteLength;case 1030:return _t*xt*2/Mt.components*Mt.byteLength;case 1031:return _t*xt*2/Mt.components*Mt.byteLength;case 1022:return _t*xt*3/Mt.components*Mt.byteLength;case 1023:return _t*xt*4/Mt.components*Mt.byteLength;case 1033:return _t*xt*4/Mt.components*Mt.byteLength;case 33776:case 33777:return Math.floor((_t+3)/4)*Math.floor((xt+3)/4)*8;case 33778:case 33779:return Math.floor((_t+3)/4)*Math.floor((xt+3)/4)*16;case 35841:case 35843:return Math.max(_t,16)*Math.max(xt,8)/4;case 35840:case 35842:return Math.max(_t,8)*Math.max(xt,8)/2;case 36196:case 37492:return Math.floor((_t+3)/4)*Math.floor((xt+3)/4)*8;case 37496:return Math.floor((_t+3)/4)*Math.floor((xt+3)/4)*16;case 37808:return Math.floor((_t+3)/4)*Math.floor((xt+3)/4)*16;case 37809:return Math.floor((_t+4)/5)*Math.floor((xt+3)/4)*16;case 37810:return Math.floor((_t+4)/5)*Math.floor((xt+4)/5)*16;case 37811:return Math.floor((_t+5)/6)*Math.floor((xt+4)/5)*16;case 37812:return Math.floor((_t+5)/6)*Math.floor((xt+5)/6)*16;case 37813:return Math.floor((_t+7)/8)*Math.floor((xt+4)/5)*16;case 37814:return Math.floor((_t+7)/8)*Math.floor((xt+5)/6)*16;case 37815:return Math.floor((_t+7)/8)*Math.floor((xt+7)/8)*16;case 37816:return Math.floor((_t+9)/10)*Math.floor((xt+4)/5)*16;case 37817:return Math.floor((_t+9)/10)*Math.floor((xt+5)/6)*16;case 37818:return Math.floor((_t+9)/10)*Math.floor((xt+7)/8)*16;case 37819:return Math.floor((_t+9)/10)*Math.floor((xt+9)/10)*16;case 37820:return Math.floor((_t+11)/12)*Math.floor((xt+9)/10)*16;case 37821:return Math.floor((_t+11)/12)*Math.floor((xt+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(_t/4)*Math.ceil(xt/4)*16;case 36283:case 36284:return Math.ceil(_t/4)*Math.ceil(xt/4)*8;case 36285:case 36286:return Math.ceil(_t/4)*Math.ceil(xt/4)*16}throw Error(`Unable to determine texture byte length for ${vt} format.`)}function ju(_t){switch(_t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${_t}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="180";function Uh(){let _t=null,xt=!1,vt=null,yt=null;function Mt(St,bt){vt(St,bt),yt=_t.requestAnimationFrame(Mt)}return{start:function(){if(xt===!0)return;if(vt===null)return;yt=_t.requestAnimationFrame(Mt),xt=!0},stop:function(){_t.cancelAnimationFrame(yt),xt=!1},setAnimationLoop:function(St){vt=St},setContext:function(St){_t=St}}}function td(_t){let xt=new WeakMap;function vt(Et,Tt){let{array:wt,usage:Rt}=Et,Ct=wt.byteLength,It=_t.createBuffer();_t.bindBuffer(Tt,It),_t.bufferData(Tt,wt,Rt),Et.onUploadCallback();let Dt;if(wt instanceof Float32Array)Dt=_t.FLOAT;else if(typeof Float16Array<"u"&&wt instanceof Float16Array)Dt=_t.HALF_FLOAT;else if(wt instanceof Uint16Array)if(Et.isFloat16BufferAttribute)Dt=_t.HALF_FLOAT;else Dt=_t.UNSIGNED_SHORT;else if(wt instanceof Int16Array)Dt=_t.SHORT;else if(wt instanceof Uint32Array)Dt=_t.UNSIGNED_INT;else if(wt instanceof Int32Array)Dt=_t.INT;else if(wt instanceof Int8Array)Dt=_t.BYTE;else if(wt instanceof Uint8Array)Dt=_t.UNSIGNED_BYTE;else if(wt instanceof Uint8ClampedArray)Dt=_t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+wt);return{buffer:It,type:Dt,bytesPerElement:wt.BYTES_PER_ELEMENT,version:Et.version,size:Ct}}function yt(Et,Tt,wt){let{array:Rt,updateRanges:Ct}=Tt;if(_t.bindBuffer(wt,Et),Ct.length===0)_t.bufferSubData(wt,0,Rt);else{Ct.sort((Dt,Ft)=>Dt.start-Ft.start);let It=0;for(let Dt=1;Dt<Ct.length;Dt++){let Ft=Ct[It],Bt=Ct[Dt];if(Bt.start<=Ft.start+Ft.count+1)Ft.count=Math.max(Ft.count,Bt.start+Bt.count-Ft.start);else++It,Ct[It]=Bt}Ct.length=It+1;for(let Dt=0,Ft=Ct.length;Dt<Ft;Dt++){let Bt=Ct[Dt];_t.bufferSubData(wt,Bt.start*Rt.BYTES_PER_ELEMENT,Rt,Bt.start,Bt.count)}Tt.clearUpdateRanges()}Tt.onUploadCallback()}function Mt(Et){if(Et.isInterleavedBufferAttribute)Et=Et.data;return xt.get(Et)}function St(Et){if(Et.isInterleavedBufferAttribute)Et=Et.data;let Tt=xt.get(Et);if(Tt)_t.deleteBuffer(Tt.buffer),xt.delete(Et)}function bt(Et,Tt){if(Et.isInterleavedBufferAttribute)Et=Et.data;if(Et.isGLBufferAttribute){let Rt=xt.get(Et);if(!Rt||Rt.version<Et.version)xt.set(Et,{buffer:Et.buffer,type:Et.type,bytesPerElement:Et.elementSize,version:Et.version});return}let wt=xt.get(Et);if(wt===void 0)xt.set(Et,vt(Et,Tt));else if(wt.version<Et.version){if(wt.size!==Et.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");yt(wt.buffer,Et,Tt),wt.version=Et.version}}return{get:Mt,remove:St,update:bt}}var ed=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nd=`#ifdef USE_ALPHAHASH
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
#endif`,id=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ad=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,od=`#ifdef USE_AOMAP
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
#endif`,ld=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cd=`#ifdef USE_BATCHING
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
#endif`,hd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ud=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pd=`#ifdef USE_IRIDESCENCE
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
#endif`,md=`#ifdef USE_BUMPMAP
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
#endif`,gd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_d=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Md=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ed=`#define PI 3.141592653589793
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
} // validated`,Td=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ad=`vec3 transformedNormal = objectNormal;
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
#endif`,wd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Id=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ld=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dd=`#ifdef USE_ENVMAP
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
#endif`,Ud=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nd=`#ifdef USE_ENVMAP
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
#endif`,Fd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Od=`#ifdef USE_ENVMAP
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
#endif`,Bd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gd=`#ifdef USE_GRADIENTMAP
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
}`,Vd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qd=`uniform bool receiveShadow;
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
#endif`,Yd=`#ifdef USE_ENVMAP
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
#endif`,Zd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$d=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qd=`PhysicalMaterial material;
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
#endif`,jd=`struct PhysicalMaterial {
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
}`,tf=`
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
#endif`,ef=`#if defined( RE_IndirectDiffuse )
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
#endif`,nf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,af=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,of=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uf=`#if defined( USE_POINTS_UV )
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
#endif`,df=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ff=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_f=`#ifdef USE_MORPHTARGETS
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
#endif`,xf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ef=`#ifdef USE_NORMALMAP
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
#endif`,Tf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Af=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,If=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Df=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Uf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ff=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Of=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kf=`float getShadowMask() {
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
}`,Hf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gf=`#ifdef USE_SKINNING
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
#endif`,Vf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wf=`#ifdef USE_SKINNING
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
#endif`,Xf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jf=`#ifdef USE_TRANSMISSION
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
#endif`,$f=`#ifdef USE_TRANSMISSION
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
#endif`,Kf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ep=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,np=`uniform sampler2D t2D;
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
}`,ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ap=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,op=`#include <common>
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
}`,lp=`#if DEPTH_PACKING == 3200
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
}`,cp=`#define DISTANCE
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
}`,hp=`#define DISTANCE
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
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fp=`uniform float scale;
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
}`,pp=`uniform vec3 diffuse;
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
}`,mp=`#include <common>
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
}`,gp=`uniform vec3 diffuse;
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
}`,_p=`#define LAMBERT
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
}`;var xp=`#define LAMBERT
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
}`,vp=`#define MATCAP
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
}`,yp=`#define MATCAP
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
}`,Mp=`#define NORMAL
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
}`,Sp=`#define NORMAL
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
}`,bp=`#define PHONG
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
}`,Ep=`#define PHONG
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
}`,Tp=`#define STANDARD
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
}`,Ap=`#define STANDARD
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
}`,wp=`#define TOON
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
}`,Rp=`#define TOON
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
}`,Cp=`uniform float size;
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
}`,Ip=`uniform vec3 diffuse;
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
}`,Pp=`#include <common>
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
}`,Lp=`uniform vec3 color;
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
}`,Dp=`uniform float rotation;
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
}`,Up=`uniform vec3 diffuse;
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
}`,jn={alphahash_fragment:ed,alphahash_pars_fragment:nd,alphamap_fragment:id,alphamap_pars_fragment:sd,alphatest_fragment:rd,alphatest_pars_fragment:ad,aomap_fragment:od,aomap_pars_fragment:ld,batching_pars_vertex:cd,batching_vertex:hd,begin_vertex:ud,beginnormal_vertex:dd,bsdfs:fd,iridescence_fragment:pd,bumpmap_pars_fragment:md,clipping_planes_fragment:gd,clipping_planes_pars_fragment:_d,clipping_planes_pars_vertex:xd,clipping_planes_vertex:vd,color_fragment:yd,color_pars_fragment:Md,color_pars_vertex:Sd,color_vertex:bd,common:Ed,cube_uv_reflection_fragment:Td,defaultnormal_vertex:Ad,displacementmap_pars_vertex:wd,displacementmap_vertex:Rd,emissivemap_fragment:Cd,emissivemap_pars_fragment:Id,colorspace_fragment:Pd,colorspace_pars_fragment:Ld,envmap_fragment:Dd,envmap_common_pars_fragment:Ud,envmap_pars_fragment:Nd,envmap_pars_vertex:Fd,envmap_physical_pars_fragment:Yd,envmap_vertex:Od,fog_vertex:Bd,fog_pars_vertex:zd,fog_fragment:kd,fog_pars_fragment:Hd,gradientmap_pars_fragment:Gd,lightmap_pars_fragment:Vd,lights_lambert_fragment:Wd,lights_lambert_pars_fragment:Xd,lights_pars_begin:qd,lights_toon_fragment:Zd,lights_toon_pars_fragment:Jd,lights_phong_fragment:$d,lights_phong_pars_fragment:Kd,lights_physical_fragment:Qd,lights_physical_pars_fragment:jd,lights_fragment_begin:tf,lights_fragment_maps:ef,lights_fragment_end:nf,logdepthbuf_fragment:sf,logdepthbuf_pars_fragment:rf,logdepthbuf_pars_vertex:af,logdepthbuf_vertex:of,map_fragment:lf,map_pars_fragment:cf,map_particle_fragment:hf,map_particle_pars_fragment:uf,metalnessmap_fragment:df,metalnessmap_pars_fragment:ff,morphinstance_vertex:pf,morphcolor_vertex:mf,morphnormal_vertex:gf,morphtarget_pars_vertex:_f,morphtarget_vertex:xf,normal_fragment_begin:vf,normal_fragment_maps:yf,normal_pars_fragment:Mf,normal_pars_vertex:Sf,normal_vertex:bf,normalmap_pars_fragment:Ef,clearcoat_normal_fragment_begin:Tf,clearcoat_normal_fragment_maps:Af,clearcoat_pars_fragment:wf,iridescence_pars_fragment:Rf,opaque_fragment:Cf,packing:If,premultiplied_alpha_fragment:Pf,project_vertex:Lf,dithering_fragment:Df,dithering_pars_fragment:Uf,roughnessmap_fragment:Nf,roughnessmap_pars_fragment:Ff,shadowmap_pars_fragment:Of,shadowmap_pars_vertex:Bf,shadowmap_vertex:zf,shadowmask_pars_fragment:kf,skinbase_vertex:Hf,skinning_pars_vertex:Gf,skinning_vertex:Vf,skinnormal_vertex:Wf,specularmap_fragment:Xf,specularmap_pars_fragment:qf,tonemapping_fragment:Yf,tonemapping_pars_fragment:Zf,transmission_fragment:Jf,transmission_pars_fragment:$f,uv_pars_fragment:Kf,uv_pars_vertex:Qf,uv_vertex:jf,worldpos_vertex:tp,background_vert:ep,background_frag:np,backgroundCube_vert:ip,backgroundCube_frag:sp,cube_vert:rp,cube_frag:ap,depth_vert:op,depth_frag:lp,distanceRGBA_vert:cp,distanceRGBA_frag:hp,equirect_vert:up,equirect_frag:dp,linedashed_vert:fp,linedashed_frag:pp,meshbasic_vert:mp,meshbasic_frag:gp,meshlambert_vert:_p,meshlambert_frag:xp,meshmatcap_vert:vp,meshmatcap_frag:yp,meshnormal_vert:Mp,meshnormal_frag:Sp,meshphong_vert:bp,meshphong_frag:Ep,meshphysical_vert:Tp,meshphysical_frag:Ap,meshtoon_vert:wp,meshtoon_frag:Rp,points_vert:Cp,points_frag:Ip,shadow_vert:Pp,shadow_frag:Lp,sprite_vert:Dp,sprite_frag:Up},Mn={common:{diffuse:{value:new n(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qn},alphaMap:{value:null},alphaMapTransform:{value:new Qn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qn}},envmap:{envMap:{value:null},envMapRotation:{value:new Qn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qn},normalScale:{value:new i(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new n(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new n(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qn},alphaTest:{value:0},uvTransform:{value:new Qn}},sprite:{diffuse:{value:new n(16777215)},opacity:{value:1},center:{value:new i(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qn},alphaMap:{value:null},alphaMapTransform:{value:new Qn},alphaTest:{value:0}}},ts={basic:{uniforms:Ii([Mn.common,Mn.specularmap,Mn.envmap,Mn.aomap,Mn.lightmap,Mn.fog]),vertexShader:jn.meshbasic_vert,fragmentShader:jn.meshbasic_frag},lambert:{uniforms:Ii([Mn.common,Mn.specularmap,Mn.envmap,Mn.aomap,Mn.lightmap,Mn.emissivemap,Mn.bumpmap,Mn.normalmap,Mn.displacementmap,Mn.fog,Mn.lights,{emissive:{value:new n(0)}}]),vertexShader:jn.meshlambert_vert,fragmentShader:jn.meshlambert_frag},phong:{uniforms:Ii([Mn.common,Mn.specularmap,Mn.envmap,Mn.aomap,Mn.lightmap,Mn.emissivemap,Mn.bumpmap,Mn.normalmap,Mn.displacementmap,Mn.fog,Mn.lights,{emissive:{value:new n(0)},specular:{value:new n(1118481)},shininess:{value:30}}]),vertexShader:jn.meshphong_vert,fragmentShader:jn.meshphong_frag},standard:{uniforms:Ii([Mn.common,Mn.envmap,Mn.aomap,Mn.lightmap,Mn.emissivemap,Mn.bumpmap,Mn.normalmap,Mn.displacementmap,Mn.roughnessmap,Mn.metalnessmap,Mn.fog,Mn.lights,{emissive:{value:new n(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jn.meshphysical_vert,fragmentShader:jn.meshphysical_frag},toon:{uniforms:Ii([Mn.common,Mn.aomap,Mn.lightmap,Mn.emissivemap,Mn.bumpmap,Mn.normalmap,Mn.displacementmap,Mn.gradientmap,Mn.fog,Mn.lights,{emissive:{value:new n(0)}}]),vertexShader:jn.meshtoon_vert,fragmentShader:jn.meshtoon_frag},matcap:{uniforms:Ii([Mn.common,Mn.bumpmap,Mn.normalmap,Mn.displacementmap,Mn.fog,{matcap:{value:null}}]),vertexShader:jn.meshmatcap_vert,fragmentShader:jn.meshmatcap_frag},points:{uniforms:Ii([Mn.points,Mn.fog]),vertexShader:jn.points_vert,fragmentShader:jn.points_frag},dashed:{uniforms:Ii([Mn.common,Mn.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jn.linedashed_vert,fragmentShader:jn.linedashed_frag},depth:{uniforms:Ii([Mn.common,Mn.displacementmap]),vertexShader:jn.depth_vert,fragmentShader:jn.depth_frag},normal:{uniforms:Ii([Mn.common,Mn.bumpmap,Mn.normalmap,Mn.displacementmap,{opacity:{value:1}}]),vertexShader:jn.meshnormal_vert,fragmentShader:jn.meshnormal_frag},sprite:{uniforms:Ii([Mn.sprite,Mn.fog]),vertexShader:jn.sprite_vert,fragmentShader:jn.sprite_frag},background:{uniforms:{uvTransform:{value:new Qn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jn.background_vert,fragmentShader:jn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qn}},vertexShader:jn.backgroundCube_vert,fragmentShader:jn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jn.cube_vert,fragmentShader:jn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jn.equirect_vert,fragmentShader:jn.equirect_frag},distanceRGBA:{uniforms:Ii([Mn.common,Mn.displacementmap,{referencePosition:{value:new e},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:jn.distanceRGBA_vert,fragmentShader:jn.distanceRGBA_frag},shadow:{uniforms:Ii([Mn.lights,Mn.fog,{color:{value:new n(0)},opacity:{value:1}}]),vertexShader:jn.shadow_vert,fragmentShader:jn.shadow_frag}};ts.physical={uniforms:Ii([ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qn},clearcoatNormalScale:{value:new i(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qn},sheen:{value:0},sheenColor:{value:new n(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qn},transmissionSamplerSize:{value:new i},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qn},attenuationDistance:{value:0},attenuationColor:{value:new n(0)},specularColor:{value:new n(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qn},anisotropyVector:{value:new i},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qn}}]),vertexShader:jn.meshphysical_vert,fragmentShader:jn.meshphysical_frag};var Da={r:0,b:0,g:0},Ds=new Zi,Np=new a;function Fp(_t,xt,vt,yt,Mt,St,bt){let Et=new n(0),Tt=St===!0?0:1,wt,Rt,Ct=null,It=0,Dt=null;function Ft(Ot){let Vt=Ot.isScene===!0?Ot.background:null;if(Vt&&Vt.isTexture)Vt=(Ot.backgroundBlurriness>0?vt:xt).get(Vt);return Vt}function Bt(Ot){let Vt=!1,Jt=Ft(Ot);if(Jt===null)Pt(Et,Tt);else if(Jt&&Jt.isColor)Pt(Jt,1),Vt=!0;let Wt=_t.xr.getEnvironmentBlendMode();if(Wt==="additive")yt.buffers.color.setClear(0,0,0,1,bt);else if(Wt==="alpha-blend")yt.buffers.color.setClear(0,0,0,0,bt);if(_t.autoClear||Vt)yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),_t.clear(_t.autoClearColor,_t.autoClearDepth,_t.autoClearStencil)}function Lt(Ot,Vt){let Jt=Ft(Vt);if(Jt&&(Jt.isCubeTexture||Jt.mapping===Rr)){if(Rt===void 0)Rt=new t(new O(1,1,1),new ji({name:"BackgroundCubeMaterial",uniforms:Ps(ts.backgroundCube.uniforms),vertexShader:ts.backgroundCube.vertexShader,fragmentShader:ts.backgroundCube.fragmentShader,side:B,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),Rt.geometry.deleteAttribute("normal"),Rt.geometry.deleteAttribute("uv"),Rt.onBeforeRender=function(Wt,Xt,jt){this.matrixWorld.copyPosition(jt.matrixWorld)},Object.defineProperty(Rt.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),Mt.update(Rt);if(Ds.copy(Vt.backgroundRotation),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,Jt.isCubeTexture&&Jt.isRenderTargetTexture===!1)Ds.y*=-1,Ds.z*=-1;if(Rt.material.uniforms.envMap.value=Jt,Rt.material.uniforms.flipEnvMap.value=Jt.isCubeTexture&&Jt.isRenderTargetTexture===!1?-1:1,Rt.material.uniforms.backgroundBlurriness.value=Vt.backgroundBlurriness,Rt.material.uniforms.backgroundIntensity.value=Vt.backgroundIntensity,Rt.material.uniforms.backgroundRotation.value.setFromMatrix4(Np.makeRotationFromEuler(Ds)),Rt.material.toneMapped=l.getTransfer(Jt.colorSpace)!==di,Ct!==Jt||It!==Jt.version||Dt!==_t.toneMapping)Rt.material.needsUpdate=!0,Ct=Jt,It=Jt.version,Dt=_t.toneMapping;Rt.layers.enableAll(),Ot.unshift(Rt,Rt.geometry,Rt.material,0,0,null)}else if(Jt&&Jt.isTexture){if(wt===void 0)wt=new t(new b(2,2),new ji({name:"BackgroundMaterial",uniforms:Ps(ts.background.uniforms),vertexShader:ts.background.vertexShader,fragmentShader:ts.background.fragmentShader,side:Z,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),wt.geometry.deleteAttribute("normal"),Object.defineProperty(wt.material,"map",{get:function(){return this.uniforms.t2D.value}}),Mt.update(wt);if(wt.material.uniforms.t2D.value=Jt,wt.material.uniforms.backgroundIntensity.value=Vt.backgroundIntensity,wt.material.toneMapped=l.getTransfer(Jt.colorSpace)!==di,Jt.matrixAutoUpdate===!0)Jt.updateMatrix();if(wt.material.uniforms.uvTransform.value.copy(Jt.matrix),Ct!==Jt||It!==Jt.version||Dt!==_t.toneMapping)wt.material.needsUpdate=!0,Ct=Jt,It=Jt.version,Dt=_t.toneMapping;wt.layers.enableAll(),Ot.unshift(wt,wt.geometry,wt.material,0,0,null)}}function Pt(Ot,Vt){Ot.getRGB(Da,Zo(_t)),yt.buffers.color.setClear(Da.r,Da.g,Da.b,Vt,bt)}function Gt(){if(Rt!==void 0)Rt.geometry.dispose(),Rt.material.dispose(),Rt=void 0;if(wt!==void 0)wt.geometry.dispose(),wt.material.dispose(),wt=void 0}return{getClearColor:function(){return Et},setClearColor:function(Ot,Vt=1){Et.set(Ot),Tt=Vt,Pt(Et,Tt)},getClearAlpha:function(){return Tt},setClearAlpha:function(Ot){Tt=Ot,Pt(Et,Tt)},render:Bt,addToRenderList:Lt,dispose:Gt}}function Op(_t,xt){let vt=_t.getParameter(_t.MAX_VERTEX_ATTRIBS),yt={},Mt=It(null),St=Mt,bt=!1;function Et(kt,qt,sn,on,nn){let dn=!1,ln=Ct(on,sn,qt);if(St!==ln)St=ln,wt(St.object);if(dn=Dt(kt,on,sn,nn),dn)Ft(kt,on,sn,nn);if(nn!==null)xt.update(nn,_t.ELEMENT_ARRAY_BUFFER);if(dn||bt){if(bt=!1,Vt(kt,qt,sn,on),nn!==null)_t.bindBuffer(_t.ELEMENT_ARRAY_BUFFER,xt.get(nn).buffer)}}function Tt(){return _t.createVertexArray()}function wt(kt){return _t.bindVertexArray(kt)}function Rt(kt){return _t.deleteVertexArray(kt)}function Ct(kt,qt,sn){let on=sn.wireframe===!0,nn=yt[kt.id];if(nn===void 0)nn={},yt[kt.id]=nn;let dn=nn[qt.id];if(dn===void 0)dn={},nn[qt.id]=dn;let ln=dn[on];if(ln===void 0)ln=It(Tt()),dn[on]=ln;return ln}function It(kt){let qt=[],sn=[],on=[];for(let nn=0;nn<vt;nn++)qt[nn]=0,sn[nn]=0,on[nn]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:qt,enabledAttributes:sn,attributeDivisors:on,object:kt,attributes:{},index:null}}function Dt(kt,qt,sn,on){let nn=St.attributes,dn=qt.attributes,ln=0,mn=sn.getAttributes();for(let rn in mn)if(mn[rn].location>=0){let Rn=nn[rn],qn=dn[rn];if(qn===void 0){if(rn==="instanceMatrix"&&kt.instanceMatrix)qn=kt.instanceMatrix;if(rn==="instanceColor"&&kt.instanceColor)qn=kt.instanceColor}if(Rn===void 0)return!0;if(Rn.attribute!==qn)return!0;if(qn&&Rn.data!==qn.data)return!0;ln++}if(St.attributesNum!==ln)return!0;if(St.index!==on)return!0;return!1}function Ft(kt,qt,sn,on){let nn={},dn=qt.attributes,ln=0,mn=sn.getAttributes();for(let rn in mn)if(mn[rn].location>=0){let Rn=dn[rn];if(Rn===void 0){if(rn==="instanceMatrix"&&kt.instanceMatrix)Rn=kt.instanceMatrix;if(rn==="instanceColor"&&kt.instanceColor)Rn=kt.instanceColor}let qn={};if(qn.attribute=Rn,Rn&&Rn.data)qn.data=Rn.data;nn[rn]=qn,ln++}St.attributes=nn,St.attributesNum=ln,St.index=on}function Bt(){let kt=St.newAttributes;for(let qt=0,sn=kt.length;qt<sn;qt++)kt[qt]=0}function Lt(kt){Pt(kt,0)}function Pt(kt,qt){let sn=St.newAttributes,on=St.enabledAttributes,nn=St.attributeDivisors;if(sn[kt]=1,on[kt]===0)_t.enableVertexAttribArray(kt),on[kt]=1;if(nn[kt]!==qt)_t.vertexAttribDivisor(kt,qt),nn[kt]=qt}function Gt(){let kt=St.newAttributes,qt=St.enabledAttributes;for(let sn=0,on=qt.length;sn<on;sn++)if(qt[sn]!==kt[sn])_t.disableVertexAttribArray(sn),qt[sn]=0}function Ot(kt,qt,sn,on,nn,dn,ln){if(ln===!0)_t.vertexAttribIPointer(kt,qt,sn,nn,dn);else _t.vertexAttribPointer(kt,qt,sn,on,nn,dn)}function Vt(kt,qt,sn,on){Bt();let nn=on.attributes,dn=sn.getAttributes(),ln=qt.defaultAttributeValues;for(let mn in dn){let rn=dn[mn];if(rn.location>=0){let bn=nn[mn];if(bn===void 0){if(mn==="instanceMatrix"&&kt.instanceMatrix)bn=kt.instanceMatrix;if(mn==="instanceColor"&&kt.instanceColor)bn=kt.instanceColor}if(bn!==void 0){let Rn=bn.normalized,qn=bn.itemSize,ii=xt.get(bn);if(ii===void 0)continue;let{buffer:vi,type:si,bytesPerElement:hn}=ii,Sn=si===_t.INT||si===_t.UNSIGNED_INT||bn.gpuType===yo;if(bn.isInterleavedBufferAttribute){let vn=bn.data,Fn=vn.stride,Zn=bn.offset;if(vn.isInstancedInterleavedBuffer){for(let Jn=0;Jn<rn.locationSize;Jn++)Pt(rn.location+Jn,vn.meshPerAttribute);if(kt.isInstancedMesh!==!0&&on._maxInstanceCount===void 0)on._maxInstanceCount=vn.meshPerAttribute*vn.count}else for(let Jn=0;Jn<rn.locationSize;Jn++)Lt(rn.location+Jn);_t.bindBuffer(_t.ARRAY_BUFFER,vi);for(let Jn=0;Jn<rn.locationSize;Jn++)Ot(rn.location+Jn,qn/rn.locationSize,si,Rn,Fn*hn,(Zn+qn/rn.locationSize*Jn)*hn,Sn)}else{if(bn.isInstancedBufferAttribute){for(let vn=0;vn<rn.locationSize;vn++)Pt(rn.location+vn,bn.meshPerAttribute);if(kt.isInstancedMesh!==!0&&on._maxInstanceCount===void 0)on._maxInstanceCount=bn.meshPerAttribute*bn.count}else for(let vn=0;vn<rn.locationSize;vn++)Lt(rn.location+vn);_t.bindBuffer(_t.ARRAY_BUFFER,vi);for(let vn=0;vn<rn.locationSize;vn++)Ot(rn.location+vn,qn/rn.locationSize,si,Rn,qn*hn,qn/rn.locationSize*vn*hn,Sn)}}else if(ln!==void 0){let Rn=ln[mn];if(Rn!==void 0)switch(Rn.length){case 2:_t.vertexAttrib2fv(rn.location,Rn);break;case 3:_t.vertexAttrib3fv(rn.location,Rn);break;case 4:_t.vertexAttrib4fv(rn.location,Rn);break;default:_t.vertexAttrib1fv(rn.location,Rn)}}}}Gt()}function Jt(){jt();for(let kt in yt){let qt=yt[kt];for(let sn in qt){let on=qt[sn];for(let nn in on)Rt(on[nn].object),delete on[nn];delete qt[sn]}delete yt[kt]}}function Wt(kt){if(yt[kt.id]===void 0)return;let qt=yt[kt.id];for(let sn in qt){let on=qt[sn];for(let nn in on)Rt(on[nn].object),delete on[nn];delete qt[sn]}delete yt[kt.id]}function Xt(kt){for(let qt in yt){let sn=yt[qt];if(sn[kt.id]===void 0)continue;let on=sn[kt.id];for(let nn in on)Rt(on[nn].object),delete on[nn];delete sn[kt.id]}}function jt(){if(zt(),bt=!0,St===Mt)return;St=Mt,wt(St.object)}function zt(){Mt.geometry=null,Mt.program=null,Mt.wireframe=!1}return{setup:Et,reset:jt,resetDefaultState:zt,dispose:Jt,releaseStatesOfGeometry:Wt,releaseStatesOfProgram:Xt,initAttributes:Bt,enableAttribute:Lt,disableUnusedAttributes:Gt}}function Bp(_t,xt,vt){let yt;function Mt(wt){yt=wt}function St(wt,Rt){_t.drawArrays(yt,wt,Rt),vt.update(Rt,yt,1)}function bt(wt,Rt,Ct){if(Ct===0)return;_t.drawArraysInstanced(yt,wt,Rt,Ct),vt.update(Rt,yt,Ct)}function Et(wt,Rt,Ct){if(Ct===0)return;xt.get("WEBGL_multi_draw").multiDrawArraysWEBGL(yt,wt,0,Rt,0,Ct);let Dt=0;for(let Ft=0;Ft<Ct;Ft++)Dt+=Rt[Ft];vt.update(Dt,yt,1)}function Tt(wt,Rt,Ct,It){if(Ct===0)return;let Dt=xt.get("WEBGL_multi_draw");if(Dt===null)for(let Ft=0;Ft<wt.length;Ft++)bt(wt[Ft],Rt[Ft],It[Ft]);else{Dt.multiDrawArraysInstancedWEBGL(yt,wt,0,Rt,0,It,0,Ct);let Ft=0;for(let Bt=0;Bt<Ct;Bt++)Ft+=Rt[Bt]*It[Bt];vt.update(Ft,yt,1)}}this.setMode=Mt,this.render=St,this.renderInstances=bt,this.renderMultiDraw=Et,this.renderMultiDrawInstances=Tt}function zp(_t,xt,vt,yt){let Mt;function St(){if(Mt!==void 0)return Mt;if(xt.has("EXT_texture_filter_anisotropic")===!0){let Xt=xt.get("EXT_texture_filter_anisotropic");Mt=_t.getParameter(Xt.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else Mt=0;return Mt}function bt(Xt){if(Xt!==I&&yt.convert(Xt)!==_t.getParameter(_t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function Et(Xt){let jt=Xt===C&&(xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float"));if(Xt!==c&&yt.convert(Xt)!==_t.getParameter(_t.IMPLEMENTATION_COLOR_READ_TYPE)&&Xt!==_&&!jt)return!1;return!0}function Tt(Xt){if(Xt==="highp"){if(_t.getShaderPrecisionFormat(_t.VERTEX_SHADER,_t.HIGH_FLOAT).precision>0&&_t.getShaderPrecisionFormat(_t.FRAGMENT_SHADER,_t.HIGH_FLOAT).precision>0)return"highp";Xt="mediump"}if(Xt==="mediump"){if(_t.getShaderPrecisionFormat(_t.VERTEX_SHADER,_t.MEDIUM_FLOAT).precision>0&&_t.getShaderPrecisionFormat(_t.FRAGMENT_SHADER,_t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let wt=vt.precision!==void 0?vt.precision:"highp",Rt=Tt(wt);if(Rt!==wt)console.warn("THREE.WebGLRenderer:",wt,"not supported, using",Rt,"instead."),wt=Rt;let Ct=vt.logarithmicDepthBuffer===!0,It=vt.reversedDepthBuffer===!0&&xt.has("EXT_clip_control"),Dt=_t.getParameter(_t.MAX_TEXTURE_IMAGE_UNITS),Ft=_t.getParameter(_t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),Bt=_t.getParameter(_t.MAX_TEXTURE_SIZE),Lt=_t.getParameter(_t.MAX_CUBE_MAP_TEXTURE_SIZE),Pt=_t.getParameter(_t.MAX_VERTEX_ATTRIBS),Gt=_t.getParameter(_t.MAX_VERTEX_UNIFORM_VECTORS),Ot=_t.getParameter(_t.MAX_VARYING_VECTORS),Vt=_t.getParameter(_t.MAX_FRAGMENT_UNIFORM_VECTORS),Jt=Ft>0,Wt=_t.getParameter(_t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:St,getMaxPrecision:Tt,textureFormatReadable:bt,textureTypeReadable:Et,precision:wt,logarithmicDepthBuffer:Ct,reversedDepthBuffer:It,maxTextures:Dt,maxVertexTextures:Ft,maxTextureSize:Bt,maxCubemapSize:Lt,maxAttributes:Pt,maxVertexUniforms:Gt,maxVaryings:Ot,maxFragmentUniforms:Vt,vertexTextures:Jt,maxSamples:Wt}}function kp(_t){let xt=this,vt=null,yt=0,Mt=!1,St=!1,bt=new os,Et=new Qn,Tt={value:null,needsUpdate:!1};this.uniform=Tt,this.numPlanes=0,this.numIntersection=0,this.init=function(Ct,It){let Dt=Ct.length!==0||It||yt!==0||Mt;return Mt=It,yt=Ct.length,Dt},this.beginShadows=function(){St=!0,Rt(null)},this.endShadows=function(){St=!1},this.setGlobalState=function(Ct,It){vt=Rt(Ct,It,0)},this.setState=function(Ct,It,Dt){let{clippingPlanes:Ft,clipIntersection:Bt,clipShadows:Lt}=Ct,Pt=_t.get(Ct);if(!Mt||Ft===null||Ft.length===0||St&&!Lt)if(St)Rt(null);else wt();else{let Gt=St?0:yt,Ot=Gt*4,Vt=Pt.clippingState||null;Tt.value=Vt,Vt=Rt(Ft,It,Ot,Dt);for(let Jt=0;Jt!==Ot;++Jt)Vt[Jt]=vt[Jt];Pt.clippingState=Vt,this.numIntersection=Bt?this.numPlanes:0,this.numPlanes+=Gt}};function wt(){if(Tt.value!==vt)Tt.value=vt,Tt.needsUpdate=yt>0;xt.numPlanes=yt,xt.numIntersection=0}function Rt(Ct,It,Dt,Ft){let Bt=Ct!==null?Ct.length:0,Lt=null;if(Bt!==0){if(Lt=Tt.value,Ft!==!0||Lt===null){let Pt=Dt+Bt*4,Gt=It.matrixWorldInverse;if(Et.getNormalMatrix(Gt),Lt===null||Lt.length<Pt)Lt=new Float32Array(Pt);for(let Ot=0,Vt=Dt;Ot!==Bt;++Ot,Vt+=4)bt.copy(Ct[Ot]).applyMatrix4(Gt,Et),bt.normal.toArray(Lt,Vt),Lt[Vt+3]=bt.constant}Tt.value=Lt,Tt.needsUpdate=!0}return xt.numPlanes=Bt,xt.numIntersection=0,Lt}}function Hp(_t){let xt=new WeakMap;function vt(bt,Et){if(Et===ee)bt.mapping=ar;else if(Et===Ma)bt.mapping=Cs;return bt}function yt(bt){if(bt&&bt.isTexture){let Et=bt.mapping;if(Et===ee||Et===Ma)if(xt.has(bt)){let Tt=xt.get(bt).texture;return vt(Tt,bt.mapping)}else{let Tt=bt.image;if(Tt&&Tt.height>0){let wt=new $o(Tt.height);return wt.fromEquirectangularTexture(_t,bt),xt.set(bt,wt),bt.addEventListener("dispose",Mt),vt(wt.texture,bt.mapping)}else return null}}return bt}function Mt(bt){let Et=bt.target;Et.removeEventListener("dispose",Mt);let Tt=xt.get(Et);if(Tt!==void 0)xt.delete(Et),Tt.dispose()}function St(){xt=new WeakMap}return{get:yt,dispose:St}}var hr=4,uh=[0.125,0.215,0.35,0.446,0.526,0.582],Fs=20,cl=new ke,dh=new n,hl=null,ul=0,dl=0,fl=!1,Ns=(1+Math.sqrt(5))/2,cr=1/Ns,fh=[new e(-Ns,cr,0),new e(Ns,cr,0),new e(-cr,0,Ns),new e(cr,0,Ns),new e(0,Ns,-cr),new e(0,Ns,cr),new e(-1,1,-1),new e(1,1,-1),new e(-1,1,1),new e(1,1,1)],Gp=new e;class ve{constructor(_t){this._renderer=_t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(_t,xt=0,vt=0.1,yt=100,Mt={}){let{size:St=256,position:bt=Gp}=Mt;hl=this._renderer.getRenderTarget(),ul=this._renderer.getActiveCubeFace(),dl=this._renderer.getActiveMipmapLevel(),fl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(St);let Et=this._allocateTargets();if(Et.depthBuffer=!0,this._sceneToCubeUV(_t,vt,yt,Et,bt),xt>0)this._blur(Et,0,0,xt);return this._applyPMREM(Et),this._cleanup(Et),Et}fromEquirectangular(_t,xt=null){return this._fromTexture(_t,xt)}fromCubemap(_t,xt=null){return this._fromTexture(_t,xt)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=gh(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=mh(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(_t){this._lodMax=Math.floor(Math.log2(_t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let _t=0;_t<this._lodPlanes.length;_t++)this._lodPlanes[_t].dispose()}_cleanup(_t){this._renderer.setRenderTarget(hl,ul,dl),this._renderer.xr.enabled=fl,_t.scissorTest=!1,Ua(_t,0,0,_t.width,_t.height)}_fromTexture(_t,xt){if(_t.mapping===ar||_t.mapping===Cs)this._setSize(_t.image.length===0?16:_t.image[0].width||_t.image[0].image.width);else this._setSize(_t.image.width/4);hl=this._renderer.getRenderTarget(),ul=this._renderer.getActiveCubeFace(),dl=this._renderer.getActiveMipmapLevel(),fl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let vt=xt||this._allocateTargets();return this._textureToCubeUV(_t,vt),this._applyPMREM(vt),this._cleanup(vt),vt}_allocateTargets(){let _t=3*Math.max(this._cubeSize,112),xt=4*this._cubeSize,vt={magFilter:E,minFilter:E,generateMipmaps:!1,type:C,format:I,colorSpace:w,depthBuffer:!1},yt=ph(_t,xt,vt);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==_t||this._pingPongRenderTarget.height!==xt){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=ph(_t,xt,vt);let{_lodMax:Mt}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vp(Mt)),this._blurMaterial=Wp(Mt,_t,xt)}return yt}_compileMaterial(_t){let xt=new t(this._lodPlanes[0],_t);this._renderer.compile(xt,cl)}_sceneToCubeUV(_t,xt,vt,yt,Mt){let Et=new S(90,1,xt,vt),Tt=[1,-1,1,1,1,1],wt=[1,1,1,-1,-1,-1],Rt=this._renderer,{autoClear:Ct,toneMapping:It}=Rt;if(Rt.getClearColor(dh),Rt.toneMapping=hs,Rt.autoClear=!1,Rt.state.buffers.depth.getReversed())Rt.setRenderTarget(yt),Rt.clearDepth(),Rt.setRenderTarget(null);let Ft=new s({name:"PMREM.Background",side:B,depthWrite:!1,depthTest:!1}),Bt=new t(new O,Ft),Lt=!1,Pt=_t.background;if(Pt){if(Pt.isColor)Ft.color.copy(Pt),_t.background=null,Lt=!0}else Ft.color.copy(dh),Lt=!0;for(let Gt=0;Gt<6;Gt++){let Ot=Gt%3;if(Ot===0)Et.up.set(0,Tt[Gt],0),Et.position.set(Mt.x,Mt.y,Mt.z),Et.lookAt(Mt.x+wt[Gt],Mt.y,Mt.z);else if(Ot===1)Et.up.set(0,0,Tt[Gt]),Et.position.set(Mt.x,Mt.y,Mt.z),Et.lookAt(Mt.x,Mt.y+wt[Gt],Mt.z);else Et.up.set(0,Tt[Gt],0),Et.position.set(Mt.x,Mt.y,Mt.z),Et.lookAt(Mt.x,Mt.y,Mt.z+wt[Gt]);let Vt=this._cubeSize;if(Ua(yt,Ot*Vt,Gt>2?Vt:0,Vt,Vt),Rt.setRenderTarget(yt),Lt)Rt.render(Bt,Et);Rt.render(_t,Et)}Bt.geometry.dispose(),Bt.material.dispose(),Rt.toneMapping=It,Rt.autoClear=Ct,_t.background=Pt}_textureToCubeUV(_t,xt){let vt=this._renderer,yt=_t.mapping===ar||_t.mapping===Cs;if(yt){if(this._cubemapMaterial===null)this._cubemapMaterial=gh();this._cubemapMaterial.uniforms.flipEnvMap.value=_t.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=mh();let Mt=yt?this._cubemapMaterial:this._equirectMaterial,St=new t(this._lodPlanes[0],Mt),bt=Mt.uniforms;bt.envMap.value=_t;let Et=this._cubeSize;Ua(xt,0,0,3*Et,2*Et),vt.setRenderTarget(xt),vt.render(St,cl)}_applyPMREM(_t){let xt=this._renderer,vt=xt.autoClear;xt.autoClear=!1;let yt=this._lodPlanes.length;for(let Mt=1;Mt<yt;Mt++){let St=Math.sqrt(this._sigmas[Mt]*this._sigmas[Mt]-this._sigmas[Mt-1]*this._sigmas[Mt-1]),bt=fh[(yt-Mt-1)%fh.length];this._blur(_t,Mt-1,Mt,St,bt)}xt.autoClear=vt}_blur(_t,xt,vt,yt,Mt){let St=this._pingPongRenderTarget;this._halfBlur(_t,St,xt,vt,yt,"latitudinal",Mt),this._halfBlur(St,_t,vt,vt,yt,"longitudinal",Mt)}_halfBlur(_t,xt,vt,yt,Mt,St,bt){let Et=this._renderer,Tt=this._blurMaterial;if(St!=="latitudinal"&&St!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let wt=3,Rt=new t(this._lodPlanes[yt],Tt),Ct=Tt.uniforms,It=this._sizeLods[vt]-1,Dt=isFinite(Mt)?Math.PI/(2*It):2*Math.PI/(2*Fs-1),Ft=Mt/Dt,Bt=isFinite(Mt)?1+Math.floor(wt*Ft):Fs;if(Bt>Fs)console.warn(`sigmaRadians, ${Mt}, is too large and will clip, as it requested ${Bt} samples when the maximum is set to ${Fs}`);let Lt=[],Pt=0;for(let Wt=0;Wt<Fs;++Wt){let Xt=Wt/Ft,jt=Math.exp(-Xt*Xt/2);if(Lt.push(jt),Wt===0)Pt+=jt;else if(Wt<Bt)Pt+=2*jt}for(let Wt=0;Wt<Lt.length;Wt++)Lt[Wt]=Lt[Wt]/Pt;if(Ct.envMap.value=_t.texture,Ct.samples.value=Bt,Ct.weights.value=Lt,Ct.latitudinal.value=St==="latitudinal",bt)Ct.poleAxis.value=bt;let{_lodMax:Gt}=this;Ct.dTheta.value=Dt,Ct.mipInt.value=Gt-vt;let Ot=this._sizeLods[yt],Vt=3*Ot*(yt>Gt-hr?yt-Gt+hr:0),Jt=4*(this._cubeSize-Ot);Ua(xt,Vt,Jt,3*Ot,2*Ot),Et.setRenderTarget(xt),Et.render(Rt,cl)}}function Vp(_t){let xt=[],vt=[],yt=[],Mt=_t,St=_t-hr+1+uh.length;for(let bt=0;bt<St;bt++){let Et=Math.pow(2,Mt);vt.push(Et);let Tt=1/Et;if(bt>_t-hr)Tt=uh[bt-_t+hr-1];else if(bt===0)Tt=0;yt.push(Tt);let wt=1/(Et-2),Rt=-wt,Ct=1+wt,It=[Rt,Rt,Ct,Rt,Ct,Ct,Rt,Rt,Ct,Ct,Rt,Ct],Dt=6,Ft=6,Bt=3,Lt=2,Pt=1,Gt=new Float32Array(Bt*Ft*Dt),Ot=new Float32Array(Lt*Ft*Dt),Vt=new Float32Array(Pt*Ft*Dt);for(let Wt=0;Wt<Dt;Wt++){let Xt=Wt%3*2/3-1,jt=Wt>2?0:-1,zt=[Xt,jt,0,Xt+0.6666666666666666,jt,0,Xt+0.6666666666666666,jt+1,0,Xt,jt,0,Xt+0.6666666666666666,jt+1,0,Xt,jt+1,0];Gt.set(zt,Bt*Ft*Wt),Ot.set(It,Lt*Ft*Wt);let kt=[Wt,Wt,Wt,Wt,Wt,Wt];Vt.set(kt,Pt*Ft*Wt)}let Jt=new A;if(Jt.setAttribute("position",new y(Gt,Bt)),Jt.setAttribute("uv",new y(Ot,Lt)),Jt.setAttribute("faceIndex",new y(Vt,Pt)),xt.push(Jt),Mt>hr)Mt--}return{lodPlanes:xt,sizeLods:vt,sigmas:yt}}function ph(_t,xt,vt){let yt=new us(_t,xt,vt);return yt.texture.mapping=Rr,yt.texture.name="PMREM.cubeUv",yt.scissorTest=!0,yt}function Ua(_t,xt,vt,yt,Mt){_t.viewport.set(xt,vt,yt,Mt),_t.scissor.set(xt,vt,yt,Mt)}function Wp(_t,xt,vt){let yt=new Float32Array(Fs),Mt=new e(0,1,0);return new ji({name:"SphericalGaussianBlur",defines:{n:Fs,CUBEUV_TEXEL_WIDTH:1/xt,CUBEUV_TEXEL_HEIGHT:1/vt,CUBEUV_MAX_MIP:`${_t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:yt},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:Mt}},vertexShader:gl(),fragmentShader:`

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
		`,blending:xs,depthTest:!1,depthWrite:!1})}function mh(){return new ji({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gl(),fragmentShader:`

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
		`,blending:xs,depthTest:!1,depthWrite:!1})}function gh(){return new ji({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xs,depthTest:!1,depthWrite:!1})}function gl(){return`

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
	`}function Xp(_t){let xt=new WeakMap,vt=null;function yt(Et){if(Et&&Et.isTexture){let Tt=Et.mapping,wt=Tt===ee||Tt===Ma,Rt=Tt===ar||Tt===Cs;if(wt||Rt){let Ct=xt.get(Et),It=Ct!==void 0?Ct.texture.pmremVersion:0;if(Et.isRenderTargetTexture&&Et.pmremVersion!==It){if(vt===null)vt=new ve(_t);return Ct=wt?vt.fromEquirectangular(Et,Ct):vt.fromCubemap(Et,Ct),Ct.texture.pmremVersion=Et.pmremVersion,xt.set(Et,Ct),Ct.texture}else if(Ct!==void 0)return Ct.texture;else{let Dt=Et.image;if(wt&&Dt&&Dt.height>0||Rt&&Dt&&Mt(Dt)){if(vt===null)vt=new ve(_t);return Ct=wt?vt.fromEquirectangular(Et):vt.fromCubemap(Et),Ct.texture.pmremVersion=Et.pmremVersion,xt.set(Et,Ct),Et.addEventListener("dispose",St),Ct.texture}else return null}}}return Et}function Mt(Et){let Tt=0,wt=6;for(let Rt=0;Rt<wt;Rt++)if(Et[Rt]!==void 0)Tt++;return Tt===wt}function St(Et){let Tt=Et.target;Tt.removeEventListener("dispose",St);let wt=xt.get(Tt);if(wt!==void 0)xt.delete(Tt),wt.dispose()}function bt(){if(xt=new WeakMap,vt!==null)vt.dispose(),vt=null}return{get:yt,dispose:bt}}function qp(_t){let xt={};function vt(yt){if(xt[yt]!==void 0)return xt[yt];let Mt;switch(yt){case"WEBGL_depth_texture":Mt=_t.getExtension("WEBGL_depth_texture")||_t.getExtension("MOZ_WEBGL_depth_texture")||_t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":Mt=_t.getExtension("EXT_texture_filter_anisotropic")||_t.getExtension("MOZ_EXT_texture_filter_anisotropic")||_t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":Mt=_t.getExtension("WEBGL_compressed_texture_s3tc")||_t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||_t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":Mt=_t.getExtension("WEBGL_compressed_texture_pvrtc")||_t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:Mt=_t.getExtension(yt)}return xt[yt]=Mt,Mt}return{has:function(yt){return vt(yt)!==null},init:function(){vt("EXT_color_buffer_float"),vt("WEBGL_clip_cull_distance"),vt("OES_texture_float_linear"),vt("EXT_color_buffer_half_float"),vt("WEBGL_multisampled_render_to_texture"),vt("WEBGL_render_shared_exponent")},get:function(yt){let Mt=vt(yt);if(Mt===null)sr("THREE.WebGLRenderer: "+yt+" extension not supported.");return Mt}}}function Yp(_t,xt,vt,yt){let Mt={},St=new WeakMap;function bt(Ct){let It=Ct.target;if(It.index!==null)xt.remove(It.index);for(let Ft in It.attributes)xt.remove(It.attributes[Ft]);It.removeEventListener("dispose",bt),delete Mt[It.id];let Dt=St.get(It);if(Dt)xt.remove(Dt),St.delete(It);if(yt.releaseStatesOfGeometry(It),It.isInstancedBufferGeometry===!0)delete It._maxInstanceCount;vt.memory.geometries--}function Et(Ct,It){if(Mt[It.id]===!0)return It;return It.addEventListener("dispose",bt),Mt[It.id]=!0,vt.memory.geometries++,It}function Tt(Ct){let It=Ct.attributes;for(let Dt in It)xt.update(It[Dt],_t.ARRAY_BUFFER)}function wt(Ct){let It=[],Dt=Ct.index,Ft=Ct.attributes.position,Bt=0;if(Dt!==null){let Gt=Dt.array;Bt=Dt.version;for(let Ot=0,Vt=Gt.length;Ot<Vt;Ot+=3){let Jt=Gt[Ot+0],Wt=Gt[Ot+1],Xt=Gt[Ot+2];It.push(Jt,Wt,Wt,Xt,Xt,Jt)}}else if(Ft!==void 0){let Gt=Ft.array;Bt=Ft.version;for(let Ot=0,Vt=Gt.length/3-1;Ot<Vt;Ot+=3){let Jt=Ot+0,Wt=Ot+1,Xt=Ot+2;It.push(Jt,Wt,Wt,Xt,Xt,Jt)}}else return;let Lt=new((Xo(It))?Ta:Ea)(It,1);Lt.version=Bt;let Pt=St.get(Ct);if(Pt)xt.remove(Pt);St.set(Ct,Lt)}function Rt(Ct){let It=St.get(Ct);if(It){let Dt=Ct.index;if(Dt!==null){if(It.version<Dt.version)wt(Ct)}}else wt(Ct);return St.get(Ct)}return{get:Et,update:Tt,getWireframeAttribute:Rt}}function Zp(_t,xt,vt){let yt;function Mt(It){yt=It}let St,bt;function Et(It){St=It.type,bt=It.bytesPerElement}function Tt(It,Dt){_t.drawElements(yt,Dt,St,It*bt),vt.update(Dt,yt,1)}function wt(It,Dt,Ft){if(Ft===0)return;_t.drawElementsInstanced(yt,Dt,St,It*bt,Ft),vt.update(Dt,yt,Ft)}function Rt(It,Dt,Ft){if(Ft===0)return;xt.get("WEBGL_multi_draw").multiDrawElementsWEBGL(yt,Dt,0,St,It,0,Ft);let Lt=0;for(let Pt=0;Pt<Ft;Pt++)Lt+=Dt[Pt];vt.update(Lt,yt,1)}function Ct(It,Dt,Ft,Bt){if(Ft===0)return;let Lt=xt.get("WEBGL_multi_draw");if(Lt===null)for(let Pt=0;Pt<It.length;Pt++)wt(It[Pt]/bt,Dt[Pt],Bt[Pt]);else{Lt.multiDrawElementsInstancedWEBGL(yt,Dt,0,St,It,0,Bt,0,Ft);let Pt=0;for(let Gt=0;Gt<Ft;Gt++)Pt+=Dt[Gt]*Bt[Gt];vt.update(Pt,yt,1)}}this.setMode=Mt,this.setIndex=Et,this.render=Tt,this.renderInstances=wt,this.renderMultiDraw=Rt,this.renderMultiDrawInstances=Ct}function Jp(_t){let xt={geometries:0,textures:0},vt={frame:0,calls:0,triangles:0,points:0,lines:0};function yt(St,bt,Et){switch(vt.calls++,bt){case _t.TRIANGLES:vt.triangles+=Et*(St/3);break;case _t.LINES:vt.lines+=Et*(St/2);break;case _t.LINE_STRIP:vt.lines+=Et*(St-1);break;case _t.LINE_LOOP:vt.lines+=Et*St;break;case _t.POINTS:vt.points+=Et*St;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",bt);break}}function Mt(){vt.calls=0,vt.triangles=0,vt.points=0,vt.lines=0}return{memory:xt,render:vt,programs:null,autoReset:!0,reset:Mt,update:yt}}function $p(_t,xt,vt){let yt=new WeakMap,Mt=new ai;function St(bt,Et,Tt){let wt=bt.morphTargetInfluences,Rt=Et.morphAttributes.position||Et.morphAttributes.normal||Et.morphAttributes.color,Ct=Rt!==void 0?Rt.length:0,It=yt.get(Et);if(It===void 0||It.count!==Ct){let zt=function(){Xt.dispose(),yt.delete(Et),Et.removeEventListener("dispose",zt)};if(It!==void 0)It.texture.dispose();let Dt=Et.morphAttributes.position!==void 0,Ft=Et.morphAttributes.normal!==void 0,Bt=Et.morphAttributes.color!==void 0,Lt=Et.morphAttributes.position||[],Pt=Et.morphAttributes.normal||[],Gt=Et.morphAttributes.color||[],Ot=0;if(Dt===!0)Ot=1;if(Ft===!0)Ot=2;if(Bt===!0)Ot=3;let Vt=Et.attributes.position.count*Ot,Jt=1;if(Vt>xt.maxTextureSize)Jt=Math.ceil(Vt/xt.maxTextureSize),Vt=xt.maxTextureSize;let Wt=new Float32Array(Vt*Jt*4*Ct),Xt=new ba(Wt,Vt,Jt,Ct);Xt.type=_,Xt.needsUpdate=!0;let jt=Ot*4;for(let kt=0;kt<Ct;kt++){let qt=Lt[kt],sn=Pt[kt],on=Gt[kt],nn=Vt*Jt*4*kt;for(let dn=0;dn<qt.count;dn++){let ln=dn*jt;if(Dt===!0)Mt.fromBufferAttribute(qt,dn),Wt[nn+ln+0]=Mt.x,Wt[nn+ln+1]=Mt.y,Wt[nn+ln+2]=Mt.z,Wt[nn+ln+3]=0;if(Ft===!0)Mt.fromBufferAttribute(sn,dn),Wt[nn+ln+4]=Mt.x,Wt[nn+ln+5]=Mt.y,Wt[nn+ln+6]=Mt.z,Wt[nn+ln+7]=0;if(Bt===!0)Mt.fromBufferAttribute(on,dn),Wt[nn+ln+8]=Mt.x,Wt[nn+ln+9]=Mt.y,Wt[nn+ln+10]=Mt.z,Wt[nn+ln+11]=on.itemSize===4?Mt.w:1}}It={count:Ct,texture:Xt,size:new i(Vt,Jt)},yt.set(Et,It),Et.addEventListener("dispose",zt)}if(bt.isInstancedMesh===!0&&bt.morphTexture!==null)Tt.getUniforms().setValue(_t,"morphTexture",bt.morphTexture,vt);else{let Dt=0;for(let Bt=0;Bt<wt.length;Bt++)Dt+=wt[Bt];let Ft=Et.morphTargetsRelative?1:1-Dt;Tt.getUniforms().setValue(_t,"morphTargetBaseInfluence",Ft),Tt.getUniforms().setValue(_t,"morphTargetInfluences",wt)}Tt.getUniforms().setValue(_t,"morphTargetsTexture",It.texture,vt),Tt.getUniforms().setValue(_t,"morphTargetsTextureSize",It.size)}return{update:St}}function Kp(_t,xt,vt,yt){let Mt=new WeakMap;function St(Tt){let wt=yt.render.frame,Rt=Tt.geometry,Ct=xt.get(Tt,Rt);if(Mt.get(Ct)!==wt)xt.update(Ct),Mt.set(Ct,wt);if(Tt.isInstancedMesh){if(Tt.hasEventListener("dispose",Et)===!1)Tt.addEventListener("dispose",Et);if(Mt.get(Tt)!==wt){if(vt.update(Tt.instanceMatrix,_t.ARRAY_BUFFER),Tt.instanceColor!==null)vt.update(Tt.instanceColor,_t.ARRAY_BUFFER);Mt.set(Tt,wt)}}if(Tt.isSkinnedMesh){let It=Tt.skeleton;if(Mt.get(It)!==wt)It.update(),Mt.set(It,wt)}return Ct}function bt(){Mt=new WeakMap}function Et(Tt){let wt=Tt.target;if(wt.removeEventListener("dispose",Et),vt.remove(wt.instanceMatrix),wt.instanceColor!==null)vt.remove(wt.instanceColor)}return{update:St,dispose:bt}}var Nh=new v,_h=new Ra(1,1),Fh=new ba,Oh=new We,Bh=new wa,xh=[],vh=[],yh=new Float32Array(16),Mh=new Float32Array(9),Sh=new Float32Array(4);function ur(_t,xt,vt){let yt=_t[0];if(yt<=0||yt>0)return _t;let Mt=xt*vt,St=xh[Mt];if(St===void 0)St=new Float32Array(Mt),xh[Mt]=St;if(xt!==0){yt.toArray(St,0);for(let bt=1,Et=0;bt!==xt;++bt)Et+=vt,_t[bt].toArray(St,Et)}return St}function Si(_t,xt){if(_t.length!==xt.length)return!1;for(let vt=0,yt=_t.length;vt<yt;vt++)if(_t[vt]!==xt[vt])return!1;return!0}function bi(_t,xt){for(let vt=0,yt=xt.length;vt<yt;vt++)_t[vt]=xt[vt]}function Fa(_t,xt){let vt=vh[xt];if(vt===void 0)vt=new Int32Array(xt),vh[xt]=vt;for(let yt=0;yt!==xt;++yt)vt[yt]=_t.allocateTextureUnit();return vt}function Qp(_t,xt){let vt=this.cache;if(vt[0]===xt)return;_t.uniform1f(this.addr,xt),vt[0]=xt}function jp(_t,xt){let vt=this.cache;if(xt.x!==void 0){if(vt[0]!==xt.x||vt[1]!==xt.y)_t.uniform2f(this.addr,xt.x,xt.y),vt[0]=xt.x,vt[1]=xt.y}else{if(Si(vt,xt))return;_t.uniform2fv(this.addr,xt),bi(vt,xt)}}function tm(_t,xt){let vt=this.cache;if(xt.x!==void 0){if(vt[0]!==xt.x||vt[1]!==xt.y||vt[2]!==xt.z)_t.uniform3f(this.addr,xt.x,xt.y,xt.z),vt[0]=xt.x,vt[1]=xt.y,vt[2]=xt.z}else if(xt.r!==void 0){if(vt[0]!==xt.r||vt[1]!==xt.g||vt[2]!==xt.b)_t.uniform3f(this.addr,xt.r,xt.g,xt.b),vt[0]=xt.r,vt[1]=xt.g,vt[2]=xt.b}else{if(Si(vt,xt))return;_t.uniform3fv(this.addr,xt),bi(vt,xt)}}function em(_t,xt){let vt=this.cache;if(xt.x!==void 0){if(vt[0]!==xt.x||vt[1]!==xt.y||vt[2]!==xt.z||vt[3]!==xt.w)_t.uniform4f(this.addr,xt.x,xt.y,xt.z,xt.w),vt[0]=xt.x,vt[1]=xt.y,vt[2]=xt.z,vt[3]=xt.w}else{if(Si(vt,xt))return;_t.uniform4fv(this.addr,xt),bi(vt,xt)}}function nm(_t,xt){let vt=this.cache,yt=xt.elements;if(yt===void 0){if(Si(vt,xt))return;_t.uniformMatrix2fv(this.addr,!1,xt),bi(vt,xt)}else{if(Si(vt,yt))return;Sh.set(yt),_t.uniformMatrix2fv(this.addr,!1,Sh),bi(vt,yt)}}function im(_t,xt){let vt=this.cache,yt=xt.elements;if(yt===void 0){if(Si(vt,xt))return;_t.uniformMatrix3fv(this.addr,!1,xt),bi(vt,xt)}else{if(Si(vt,yt))return;Mh.set(yt),_t.uniformMatrix3fv(this.addr,!1,Mh),bi(vt,yt)}}function sm(_t,xt){let vt=this.cache,yt=xt.elements;if(yt===void 0){if(Si(vt,xt))return;_t.uniformMatrix4fv(this.addr,!1,xt),bi(vt,xt)}else{if(Si(vt,yt))return;yh.set(yt),_t.uniformMatrix4fv(this.addr,!1,yh),bi(vt,yt)}}function rm(_t,xt){let vt=this.cache;if(vt[0]===xt)return;_t.uniform1i(this.addr,xt),vt[0]=xt}function am(_t,xt){let vt=this.cache;if(xt.x!==void 0){if(vt[0]!==xt.x||vt[1]!==xt.y)_t.uniform2i(this.addr,xt.x,xt.y),vt[0]=xt.x,vt[1]=xt.y}else{if(Si(vt,xt))return;_t.uniform2iv(this.addr,xt),bi(vt,xt)}}function om(_t,xt){let vt=this.cache;if(xt.x!==void 0){if(vt[0]!==xt.x||vt[1]!==xt.y||vt[2]!==xt.z)_t.uniform3i(this.addr,xt.x,xt.y,xt.z),vt[0]=xt.x,vt[1]=xt.y,vt[2]=xt.z}else{if(Si(vt,xt))return;_t.uniform3iv(this.addr,xt),bi(vt,xt)}}function lm(_t,xt){let vt=this.cache;if(xt.x!==void 0){if(vt[0]!==xt.x||vt[1]!==xt.y||vt[2]!==xt.z||vt[3]!==xt.w)_t.uniform4i(this.addr,xt.x,xt.y,xt.z,xt.w),vt[0]=xt.x,vt[1]=xt.y,vt[2]=xt.z,vt[3]=xt.w}else{if(Si(vt,xt))return;_t.uniform4iv(this.addr,xt),bi(vt,xt)}}function cm(_t,xt){let vt=this.cache;if(vt[0]===xt)return;_t.uniform1ui(this.addr,xt),vt[0]=xt}function hm(_t,xt){let vt=this.cache;if(xt.x!==void 0){if(vt[0]!==xt.x||vt[1]!==xt.y)_t.uniform2ui(this.addr,xt.x,xt.y),vt[0]=xt.x,vt[1]=xt.y}else{if(Si(vt,xt))return;_t.uniform2uiv(this.addr,xt),bi(vt,xt)}}function um(_t,xt){let vt=this.cache;if(xt.x!==void 0){if(vt[0]!==xt.x||vt[1]!==xt.y||vt[2]!==xt.z)_t.uniform3ui(this.addr,xt.x,xt.y,xt.z),vt[0]=xt.x,vt[1]=xt.y,vt[2]=xt.z}else{if(Si(vt,xt))return;_t.uniform3uiv(this.addr,xt),bi(vt,xt)}}function dm(_t,xt){let vt=this.cache;if(xt.x!==void 0){if(vt[0]!==xt.x||vt[1]!==xt.y||vt[2]!==xt.z||vt[3]!==xt.w)_t.uniform4ui(this.addr,xt.x,xt.y,xt.z,xt.w),vt[0]=xt.x,vt[1]=xt.y,vt[2]=xt.z,vt[3]=xt.w}else{if(Si(vt,xt))return;_t.uniform4uiv(this.addr,xt),bi(vt,xt)}}function fm(_t,xt,vt){let yt=this.cache,Mt=vt.allocateTextureUnit();if(yt[0]!==Mt)_t.uniform1i(this.addr,Mt),yt[0]=Mt;let St;if(this.type===_t.SAMPLER_2D_SHADOW)_h.compareFunction=Ho,St=_h;else St=Nh;vt.setTexture2D(xt||St,Mt)}function pm(_t,xt,vt){let yt=this.cache,Mt=vt.allocateTextureUnit();if(yt[0]!==Mt)_t.uniform1i(this.addr,Mt),yt[0]=Mt;vt.setTexture3D(xt||Oh,Mt)}function mm(_t,xt,vt){let yt=this.cache,Mt=vt.allocateTextureUnit();if(yt[0]!==Mt)_t.uniform1i(this.addr,Mt),yt[0]=Mt;vt.setTextureCube(xt||Bh,Mt)}function gm(_t,xt,vt){let yt=this.cache,Mt=vt.allocateTextureUnit();if(yt[0]!==Mt)_t.uniform1i(this.addr,Mt),yt[0]=Mt;vt.setTexture2DArray(xt||Fh,Mt)}function _m(_t){switch(_t){case 5126:return Qp;case 35664:return jp;case 35665:return tm;case 35666:return em;case 35674:return nm;case 35675:return im;case 35676:return sm;case 5124:case 35670:return rm;case 35667:case 35671:return am;case 35668:case 35672:return om;case 35669:case 35673:return lm;case 5125:return cm;case 36294:return hm;case 36295:return um;case 36296:return dm;case 35678:case 36198:case 36298:case 36306:case 35682:return fm;case 35679:case 36299:case 36307:return pm;case 35680:case 36300:case 36308:case 36293:return mm;case 36289:case 36303:case 36311:case 36292:return gm}}function xm(_t,xt){_t.uniform1fv(this.addr,xt)}function vm(_t,xt){let vt=ur(xt,this.size,2);_t.uniform2fv(this.addr,vt)}function ym(_t,xt){let vt=ur(xt,this.size,3);_t.uniform3fv(this.addr,vt)}function Mm(_t,xt){let vt=ur(xt,this.size,4);_t.uniform4fv(this.addr,vt)}function Sm(_t,xt){let vt=ur(xt,this.size,4);_t.uniformMatrix2fv(this.addr,!1,vt)}function bm(_t,xt){let vt=ur(xt,this.size,9);_t.uniformMatrix3fv(this.addr,!1,vt)}function Em(_t,xt){let vt=ur(xt,this.size,16);_t.uniformMatrix4fv(this.addr,!1,vt)}function Tm(_t,xt){_t.uniform1iv(this.addr,xt)}function Am(_t,xt){_t.uniform2iv(this.addr,xt)}function wm(_t,xt){_t.uniform3iv(this.addr,xt)}function Rm(_t,xt){_t.uniform4iv(this.addr,xt)}function Cm(_t,xt){_t.uniform1uiv(this.addr,xt)}function Im(_t,xt){_t.uniform2uiv(this.addr,xt)}function Pm(_t,xt){_t.uniform3uiv(this.addr,xt)}function Lm(_t,xt){_t.uniform4uiv(this.addr,xt)}function Dm(_t,xt,vt){let yt=this.cache,Mt=xt.length,St=Fa(vt,Mt);if(!Si(yt,St))_t.uniform1iv(this.addr,St),bi(yt,St);for(let bt=0;bt!==Mt;++bt)vt.setTexture2D(xt[bt]||Nh,St[bt])}function Um(_t,xt,vt){let yt=this.cache,Mt=xt.length,St=Fa(vt,Mt);if(!Si(yt,St))_t.uniform1iv(this.addr,St),bi(yt,St);for(let bt=0;bt!==Mt;++bt)vt.setTexture3D(xt[bt]||Oh,St[bt])}function Nm(_t,xt,vt){let yt=this.cache,Mt=xt.length,St=Fa(vt,Mt);if(!Si(yt,St))_t.uniform1iv(this.addr,St),bi(yt,St);for(let bt=0;bt!==Mt;++bt)vt.setTextureCube(xt[bt]||Bh,St[bt])}function Fm(_t,xt,vt){let yt=this.cache,Mt=xt.length,St=Fa(vt,Mt);if(!Si(yt,St))_t.uniform1iv(this.addr,St),bi(yt,St);for(let bt=0;bt!==Mt;++bt)vt.setTexture2DArray(xt[bt]||Fh,St[bt])}function Om(_t){switch(_t){case 5126:return xm;case 35664:return vm;case 35665:return ym;case 35666:return Mm;case 35674:return Sm;case 35675:return bm;case 35676:return Em;case 5124:case 35670:return Tm;case 35667:case 35671:return Am;case 35668:case 35672:return wm;case 35669:case 35673:return Rm;case 5125:return Cm;case 36294:return Im;case 36295:return Pm;case 36296:return Lm;case 35678:case 36198:case 36298:case 36306:case 35682:return Dm;case 35679:case 36299:case 36307:return Um;case 35680:case 36300:case 36308:case 36293:return Nm;case 36289:case 36303:case 36311:case 36292:return Fm}}class zh{constructor(_t,xt,vt){this.id=_t,this.addr=vt,this.cache=[],this.type=xt.type,this.setValue=_m(xt.type)}}class kh{constructor(_t,xt,vt){this.id=_t,this.addr=vt,this.cache=[],this.type=xt.type,this.size=xt.size,this.setValue=Om(xt.type)}}class Hh{constructor(_t){this.id=_t,this.seq=[],this.map={}}setValue(_t,xt,vt){let yt=this.seq;for(let Mt=0,St=yt.length;Mt!==St;++Mt){let bt=yt[Mt];bt.setValue(_t,xt[bt.id],vt)}}}var pl=/(\w+)(\])?(\[|\.)?/g;function bh(_t,xt){_t.seq.push(xt),_t.map[xt.id]=xt}function Bm(_t,xt,vt){let yt=_t.name,Mt=yt.length;pl.lastIndex=0;while(!0){let St=pl.exec(yt),bt=pl.lastIndex,Et=St[1],Tt=St[2]==="]",wt=St[3];if(Tt)Et=Et|0;if(wt===void 0||wt==="["&&bt+2===Mt){bh(vt,wt===void 0?new zh(Et,_t,xt):new kh(Et,_t,xt));break}else{let Ct=vt.map[Et];if(Ct===void 0)Ct=new Hh(Et),bh(vt,Ct);vt=Ct}}}class Fr{constructor(_t,xt){this.seq=[],this.map={};let vt=_t.getProgramParameter(xt,_t.ACTIVE_UNIFORMS);for(let yt=0;yt<vt;++yt){let Mt=_t.getActiveUniform(xt,yt),St=_t.getUniformLocation(xt,Mt.name);Bm(Mt,St,this)}}setValue(_t,xt,vt,yt){let Mt=this.map[xt];if(Mt!==void 0)Mt.setValue(_t,vt,yt)}setOptional(_t,xt,vt){let yt=xt[vt];if(yt!==void 0)this.setValue(_t,vt,yt)}static upload(_t,xt,vt,yt){for(let Mt=0,St=xt.length;Mt!==St;++Mt){let bt=xt[Mt],Et=vt[bt.id];if(Et.needsUpdate!==!1)bt.setValue(_t,Et.value,yt)}}static seqWithValue(_t,xt){let vt=[];for(let yt=0,Mt=_t.length;yt!==Mt;++yt){let St=_t[yt];if(St.id in xt)vt.push(St)}return vt}}function Eh(_t,xt,vt){let yt=_t.createShader(xt);return _t.shaderSource(yt,vt),_t.compileShader(yt),yt}var zm=37297,km=0;function Hm(_t,xt){let vt=_t.split(`
`),yt=[],Mt=Math.max(xt-6,0),St=Math.min(xt+6,vt.length);for(let bt=Mt;bt<St;bt++){let Et=bt+1;yt.push(`${Et===xt?">":" "} ${Et}: ${vt[bt]}`)}return yt.join(`
`)}var Th=new Qn;function Gm(_t){l._getMatrix(Th,l.workingColorSpace,_t);let xt=`mat3( ${Th.elements.map((vt)=>vt.toFixed(4))} )`;switch(l.getTransfer(_t)){case ko:return[xt,"LinearTransferOETF"];case di:return[xt,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",_t),[xt,"LinearTransferOETF"]}}function Ah(_t,xt,vt){let yt=_t.getShaderParameter(xt,_t.COMPILE_STATUS),St=(_t.getShaderInfoLog(xt)||"").trim();if(yt&&St==="")return"";let bt=/ERROR: 0:(\d+)/.exec(St);if(bt){let Et=parseInt(bt[1]);return vt.toUpperCase()+`

`+St+`

`+Hm(_t.getShaderSource(xt),Et)}else return St}function Vm(_t,xt){let vt=Gm(xt);return[`vec4 ${_t}( vec4 value ) {`,`	return ${vt[1]}( vec4( value.rgb * ${vt[0]}, value.a ) );`,"}"].join(`
`)}function Wm(_t,xt){let vt;switch(xt){case Uc:vt="Linear";break;case Nc:vt="Reinhard";break;case Fc:vt="Cineon";break;case Le:vt="ACESFilmic";break;case Bc:vt="AgX";break;case zc:vt="Neutral";break;case Oc:vt="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",xt),vt="Linear"}return"vec3 "+_t+"( vec3 color ) { return "+vt+"ToneMapping( color ); }"}var Na=new e;function Xm(){l.getLuminanceCoefficients(Na);let _t=Na.x.toFixed(4),xt=Na.y.toFixed(4),vt=Na.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${_t}, ${xt}, ${vt} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function qm(_t){return[_t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",_t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nr).join(`
`)}function Ym(_t){let xt=[];for(let vt in _t){let yt=_t[vt];if(yt===!1)continue;xt.push("#define "+vt+" "+yt)}return xt.join(`
`)}function Zm(_t,xt){let vt={},yt=_t.getProgramParameter(xt,_t.ACTIVE_ATTRIBUTES);for(let Mt=0;Mt<yt;Mt++){let St=_t.getActiveAttrib(xt,Mt),bt=St.name,Et=1;if(St.type===_t.FLOAT_MAT2)Et=2;if(St.type===_t.FLOAT_MAT3)Et=3;if(St.type===_t.FLOAT_MAT4)Et=4;vt[bt]={type:St.type,location:_t.getAttribLocation(xt,bt),locationSize:Et}}return vt}function Nr(_t){return _t!==""}function wh(_t,xt){let vt=xt.numSpotLightShadows+xt.numSpotLightMaps-xt.numSpotLightShadowsWithMaps;return _t.replace(/NUM_DIR_LIGHTS/g,xt.numDirLights).replace(/NUM_SPOT_LIGHTS/g,xt.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,xt.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,vt).replace(/NUM_RECT_AREA_LIGHTS/g,xt.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,xt.numPointLights).replace(/NUM_HEMI_LIGHTS/g,xt.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,xt.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,xt.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,xt.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,xt.numPointLightShadows)}function Rh(_t,xt){return _t.replace(/NUM_CLIPPING_PLANES/g,xt.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,xt.numClippingPlanes-xt.numClipIntersection)}var Jm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ml(_t){return _t.replace(Jm,Km)}var $m=new Map;function Km(_t,xt){let vt=jn[xt];if(vt===void 0){let yt=$m.get(xt);if(yt!==void 0)vt=jn[yt],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',xt,yt);else throw Error("Can not resolve #include <"+xt+">")}return ml(vt)}var Qm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ch(_t){return _t.replace(Qm,jm)}function jm(_t,xt,vt,yt){let Mt="";for(let St=parseInt(xt);St<parseInt(vt);St++)Mt+=yt.replace(/\[\s*i\s*\]/g,"[ "+St+" ]").replace(/UNROLLED_LOOP_INDEX/g,St);return Mt}function Ih(_t){let xt=`precision ${_t.precision} float;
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
	`;if(_t.precision==="highp")xt+=`
#define HIGH_PRECISION`;else if(_t.precision==="mediump")xt+=`
#define MEDIUM_PRECISION`;else if(_t.precision==="lowp")xt+=`
#define LOW_PRECISION`;return xt}function tg(_t){let xt="SHADOWMAP_TYPE_BASIC";if(_t.shadowMapType===_o)xt="SHADOWMAP_TYPE_PCF";else if(_t.shadowMapType===Ze)xt="SHADOWMAP_TYPE_PCF_SOFT";else if(_t.shadowMapType===Qi)xt="SHADOWMAP_TYPE_VSM";return xt}function eg(_t){let xt="ENVMAP_TYPE_CUBE";if(_t.envMap)switch(_t.envMapMode){case ar:case Cs:xt="ENVMAP_TYPE_CUBE";break;case Rr:xt="ENVMAP_TYPE_CUBE_UV";break}return xt}function ng(_t){let xt="ENVMAP_MODE_REFLECTION";if(_t.envMap)switch(_t.envMapMode){case Cs:xt="ENVMAP_MODE_REFRACTION";break}return xt}function ig(_t){let xt="ENVMAP_BLENDING_NONE";if(_t.envMap)switch(_t.combine){case Pc:xt="ENVMAP_BLENDING_MULTIPLY";break;case Lc:xt="ENVMAP_BLENDING_MIX";break;case Dc:xt="ENVMAP_BLENDING_ADD";break}return xt}function sg(_t){let xt=_t.envMapCubeUVHeight;if(xt===null)return null;let vt=Math.log2(xt)-2,yt=1/xt;return{texelWidth:1/(3*Math.max(Math.pow(2,vt),112)),texelHeight:yt,maxMip:vt}}function rg(_t,xt,vt,yt){let Mt=_t.getContext(),{defines:St,vertexShader:bt,fragmentShader:Et}=vt,Tt=tg(vt),wt=eg(vt),Rt=ng(vt),Ct=ig(vt),It=sg(vt),Dt=qm(vt),Ft=Ym(St),Bt=Mt.createProgram(),Lt,Pt,Gt=vt.glslVersion?"#version "+vt.glslVersion+`
`:"";if(vt.isRawShaderMaterial){if(Lt=["#define SHADER_TYPE "+vt.shaderType,"#define SHADER_NAME "+vt.shaderName,Ft].filter(Nr).join(`
`),Lt.length>0)Lt+=`
`;if(Pt=["#define SHADER_TYPE "+vt.shaderType,"#define SHADER_NAME "+vt.shaderName,Ft].filter(Nr).join(`
`),Pt.length>0)Pt+=`
`}else Lt=[Ih(vt),"#define SHADER_TYPE "+vt.shaderType,"#define SHADER_NAME "+vt.shaderName,Ft,vt.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",vt.batching?"#define USE_BATCHING":"",vt.batchingColor?"#define USE_BATCHING_COLOR":"",vt.instancing?"#define USE_INSTANCING":"",vt.instancingColor?"#define USE_INSTANCING_COLOR":"",vt.instancingMorph?"#define USE_INSTANCING_MORPH":"",vt.useFog&&vt.fog?"#define USE_FOG":"",vt.useFog&&vt.fogExp2?"#define FOG_EXP2":"",vt.map?"#define USE_MAP":"",vt.envMap?"#define USE_ENVMAP":"",vt.envMap?"#define "+Rt:"",vt.lightMap?"#define USE_LIGHTMAP":"",vt.aoMap?"#define USE_AOMAP":"",vt.bumpMap?"#define USE_BUMPMAP":"",vt.normalMap?"#define USE_NORMALMAP":"",vt.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",vt.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",vt.displacementMap?"#define USE_DISPLACEMENTMAP":"",vt.emissiveMap?"#define USE_EMISSIVEMAP":"",vt.anisotropy?"#define USE_ANISOTROPY":"",vt.anisotropyMap?"#define USE_ANISOTROPYMAP":"",vt.clearcoatMap?"#define USE_CLEARCOATMAP":"",vt.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",vt.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",vt.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",vt.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",vt.specularMap?"#define USE_SPECULARMAP":"",vt.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",vt.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",vt.roughnessMap?"#define USE_ROUGHNESSMAP":"",vt.metalnessMap?"#define USE_METALNESSMAP":"",vt.alphaMap?"#define USE_ALPHAMAP":"",vt.alphaHash?"#define USE_ALPHAHASH":"",vt.transmission?"#define USE_TRANSMISSION":"",vt.transmissionMap?"#define USE_TRANSMISSIONMAP":"",vt.thicknessMap?"#define USE_THICKNESSMAP":"",vt.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",vt.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",vt.mapUv?"#define MAP_UV "+vt.mapUv:"",vt.alphaMapUv?"#define ALPHAMAP_UV "+vt.alphaMapUv:"",vt.lightMapUv?"#define LIGHTMAP_UV "+vt.lightMapUv:"",vt.aoMapUv?"#define AOMAP_UV "+vt.aoMapUv:"",vt.emissiveMapUv?"#define EMISSIVEMAP_UV "+vt.emissiveMapUv:"",vt.bumpMapUv?"#define BUMPMAP_UV "+vt.bumpMapUv:"",vt.normalMapUv?"#define NORMALMAP_UV "+vt.normalMapUv:"",vt.displacementMapUv?"#define DISPLACEMENTMAP_UV "+vt.displacementMapUv:"",vt.metalnessMapUv?"#define METALNESSMAP_UV "+vt.metalnessMapUv:"",vt.roughnessMapUv?"#define ROUGHNESSMAP_UV "+vt.roughnessMapUv:"",vt.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+vt.anisotropyMapUv:"",vt.clearcoatMapUv?"#define CLEARCOATMAP_UV "+vt.clearcoatMapUv:"",vt.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+vt.clearcoatNormalMapUv:"",vt.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+vt.clearcoatRoughnessMapUv:"",vt.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+vt.iridescenceMapUv:"",vt.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+vt.iridescenceThicknessMapUv:"",vt.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+vt.sheenColorMapUv:"",vt.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+vt.sheenRoughnessMapUv:"",vt.specularMapUv?"#define SPECULARMAP_UV "+vt.specularMapUv:"",vt.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+vt.specularColorMapUv:"",vt.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+vt.specularIntensityMapUv:"",vt.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+vt.transmissionMapUv:"",vt.thicknessMapUv?"#define THICKNESSMAP_UV "+vt.thicknessMapUv:"",vt.vertexTangents&&vt.flatShading===!1?"#define USE_TANGENT":"",vt.vertexColors?"#define USE_COLOR":"",vt.vertexAlphas?"#define USE_COLOR_ALPHA":"",vt.vertexUv1s?"#define USE_UV1":"",vt.vertexUv2s?"#define USE_UV2":"",vt.vertexUv3s?"#define USE_UV3":"",vt.pointsUvs?"#define USE_POINTS_UV":"",vt.flatShading?"#define FLAT_SHADED":"",vt.skinning?"#define USE_SKINNING":"",vt.morphTargets?"#define USE_MORPHTARGETS":"",vt.morphNormals&&vt.flatShading===!1?"#define USE_MORPHNORMALS":"",vt.morphColors?"#define USE_MORPHCOLORS":"",vt.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+vt.morphTextureStride:"",vt.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+vt.morphTargetsCount:"",vt.doubleSided?"#define DOUBLE_SIDED":"",vt.flipSided?"#define FLIP_SIDED":"",vt.shadowMapEnabled?"#define USE_SHADOWMAP":"",vt.shadowMapEnabled?"#define "+Tt:"",vt.sizeAttenuation?"#define USE_SIZEATTENUATION":"",vt.numLightProbes>0?"#define USE_LIGHT_PROBES":"",vt.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",vt.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Nr).join(`
`),Pt=[Ih(vt),"#define SHADER_TYPE "+vt.shaderType,"#define SHADER_NAME "+vt.shaderName,Ft,vt.useFog&&vt.fog?"#define USE_FOG":"",vt.useFog&&vt.fogExp2?"#define FOG_EXP2":"",vt.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",vt.map?"#define USE_MAP":"",vt.matcap?"#define USE_MATCAP":"",vt.envMap?"#define USE_ENVMAP":"",vt.envMap?"#define "+wt:"",vt.envMap?"#define "+Rt:"",vt.envMap?"#define "+Ct:"",It?"#define CUBEUV_TEXEL_WIDTH "+It.texelWidth:"",It?"#define CUBEUV_TEXEL_HEIGHT "+It.texelHeight:"",It?"#define CUBEUV_MAX_MIP "+It.maxMip+".0":"",vt.lightMap?"#define USE_LIGHTMAP":"",vt.aoMap?"#define USE_AOMAP":"",vt.bumpMap?"#define USE_BUMPMAP":"",vt.normalMap?"#define USE_NORMALMAP":"",vt.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",vt.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",vt.emissiveMap?"#define USE_EMISSIVEMAP":"",vt.anisotropy?"#define USE_ANISOTROPY":"",vt.anisotropyMap?"#define USE_ANISOTROPYMAP":"",vt.clearcoat?"#define USE_CLEARCOAT":"",vt.clearcoatMap?"#define USE_CLEARCOATMAP":"",vt.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",vt.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",vt.dispersion?"#define USE_DISPERSION":"",vt.iridescence?"#define USE_IRIDESCENCE":"",vt.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",vt.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",vt.specularMap?"#define USE_SPECULARMAP":"",vt.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",vt.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",vt.roughnessMap?"#define USE_ROUGHNESSMAP":"",vt.metalnessMap?"#define USE_METALNESSMAP":"",vt.alphaMap?"#define USE_ALPHAMAP":"",vt.alphaTest?"#define USE_ALPHATEST":"",vt.alphaHash?"#define USE_ALPHAHASH":"",vt.sheen?"#define USE_SHEEN":"",vt.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",vt.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",vt.transmission?"#define USE_TRANSMISSION":"",vt.transmissionMap?"#define USE_TRANSMISSIONMAP":"",vt.thicknessMap?"#define USE_THICKNESSMAP":"",vt.vertexTangents&&vt.flatShading===!1?"#define USE_TANGENT":"",vt.vertexColors||vt.instancingColor||vt.batchingColor?"#define USE_COLOR":"",vt.vertexAlphas?"#define USE_COLOR_ALPHA":"",vt.vertexUv1s?"#define USE_UV1":"",vt.vertexUv2s?"#define USE_UV2":"",vt.vertexUv3s?"#define USE_UV3":"",vt.pointsUvs?"#define USE_POINTS_UV":"",vt.gradientMap?"#define USE_GRADIENTMAP":"",vt.flatShading?"#define FLAT_SHADED":"",vt.doubleSided?"#define DOUBLE_SIDED":"",vt.flipSided?"#define FLIP_SIDED":"",vt.shadowMapEnabled?"#define USE_SHADOWMAP":"",vt.shadowMapEnabled?"#define "+Tt:"",vt.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",vt.numLightProbes>0?"#define USE_LIGHT_PROBES":"",vt.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",vt.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",vt.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",vt.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",vt.toneMapping!==hs?"#define TONE_MAPPING":"",vt.toneMapping!==hs?jn.tonemapping_pars_fragment:"",vt.toneMapping!==hs?Wm("toneMapping",vt.toneMapping):"",vt.dithering?"#define DITHERING":"",vt.opaque?"#define OPAQUE":"",jn.colorspace_pars_fragment,Vm("linearToOutputTexel",vt.outputColorSpace),Xm(),vt.useDepthPacking?"#define DEPTH_PACKING "+vt.depthPacking:"",`
`].filter(Nr).join(`
`);if(bt=ml(bt),bt=wh(bt,vt),bt=Rh(bt,vt),Et=ml(Et),Et=wh(Et,vt),Et=Rh(Et,vt),bt=Ch(bt),Et=Ch(Et),vt.isRawShaderMaterial!==!0)Gt=`#version 300 es
`,Lt=[Dt,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+Lt,Pt=["#define varying in",vt.glslVersion===Go?"":"layout(location = 0) out highp vec4 pc_fragColor;",vt.glslVersion===Go?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+Pt;let Ot=Gt+Lt+bt,Vt=Gt+Pt+Et,Jt=Eh(Mt,Mt.VERTEX_SHADER,Ot),Wt=Eh(Mt,Mt.FRAGMENT_SHADER,Vt);if(Mt.attachShader(Bt,Jt),Mt.attachShader(Bt,Wt),vt.index0AttributeName!==void 0)Mt.bindAttribLocation(Bt,0,vt.index0AttributeName);else if(vt.morphTargets===!0)Mt.bindAttribLocation(Bt,0,"position");Mt.linkProgram(Bt);function Xt(qt){if(_t.debug.checkShaderErrors){let sn=Mt.getProgramInfoLog(Bt)||"",on=Mt.getShaderInfoLog(Jt)||"",nn=Mt.getShaderInfoLog(Wt)||"",dn=sn.trim(),ln=on.trim(),mn=nn.trim(),rn=!0,bn=!0;if(Mt.getProgramParameter(Bt,Mt.LINK_STATUS)===!1)if(rn=!1,typeof _t.debug.onShaderError==="function")_t.debug.onShaderError(Mt,Bt,Jt,Wt);else{let Rn=Ah(Mt,Jt,"vertex"),qn=Ah(Mt,Wt,"fragment");console.error("THREE.WebGLProgram: Shader Error "+Mt.getError()+" - VALIDATE_STATUS "+Mt.getProgramParameter(Bt,Mt.VALIDATE_STATUS)+`

Material Name: `+qt.name+`
Material Type: `+qt.type+`

Program Info Log: `+dn+`
`+Rn+`
`+qn)}else if(dn!=="")console.warn("THREE.WebGLProgram: Program Info Log:",dn);else if(ln===""||mn==="")bn=!1;if(bn)qt.diagnostics={runnable:rn,programLog:dn,vertexShader:{log:ln,prefix:Lt},fragmentShader:{log:mn,prefix:Pt}}}Mt.deleteShader(Jt),Mt.deleteShader(Wt),jt=new Fr(Mt,Bt),zt=Zm(Mt,Bt)}let jt;this.getUniforms=function(){if(jt===void 0)Xt(this);return jt};let zt;this.getAttributes=function(){if(zt===void 0)Xt(this);return zt};let kt=vt.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(kt===!1)kt=Mt.getProgramParameter(Bt,zm);return kt},this.destroy=function(){yt.releaseStatesOfProgram(this),Mt.deleteProgram(Bt),this.program=void 0},this.type=vt.shaderType,this.name=vt.shaderName,this.id=km++,this.cacheKey=xt,this.usedTimes=1,this.program=Bt,this.vertexShader=Jt,this.fragmentShader=Wt,this}var ag=0;class Gh{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(_t){let{vertexShader:xt,fragmentShader:vt}=_t,yt=this._getShaderStage(xt),Mt=this._getShaderStage(vt),St=this._getShaderCacheForMaterial(_t);if(St.has(yt)===!1)St.add(yt),yt.usedTimes++;if(St.has(Mt)===!1)St.add(Mt),Mt.usedTimes++;return this}remove(_t){let xt=this.materialCache.get(_t);for(let vt of xt)if(vt.usedTimes--,vt.usedTimes===0)this.shaderCache.delete(vt.code);return this.materialCache.delete(_t),this}getVertexShaderID(_t){return this._getShaderStage(_t.vertexShader).id}getFragmentShaderID(_t){return this._getShaderStage(_t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(_t){let xt=this.materialCache,vt=xt.get(_t);if(vt===void 0)vt=new Set,xt.set(_t,vt);return vt}_getShaderStage(_t){let xt=this.shaderCache,vt=xt.get(_t);if(vt===void 0)vt=new Vh(_t),xt.set(_t,vt);return vt}}class Vh{constructor(_t){this.id=ag++,this.code=_t,this.usedTimes=0}}function og(_t,xt,vt,yt,Mt,St,bt){let Et=new Lr,Tt=new Gh,wt=new Set,Rt=[],{logarithmicDepthBuffer:Ct,vertexTextures:It,precision:Dt}=Mt,Ft={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function Bt(zt){if(wt.add(zt),zt===0)return"uv";return`uv${zt}`}function Lt(zt,kt,qt,sn,on){let nn=sn.fog,dn=on.geometry,ln=zt.isMeshStandardMaterial?sn.environment:null,mn=(zt.isMeshStandardMaterial?vt:xt).get(zt.envMap||ln),rn=!!mn&&mn.mapping===Rr?mn.image.height:null,bn=Ft[zt.type];if(zt.precision!==null){if(Dt=Mt.getMaxPrecision(zt.precision),Dt!==zt.precision)console.warn("THREE.WebGLProgram.getParameters:",zt.precision,"not supported, using",Dt,"instead.")}let Rn=dn.morphAttributes.position||dn.morphAttributes.normal||dn.morphAttributes.color,qn=Rn!==void 0?Rn.length:0,ii=0;if(dn.morphAttributes.position!==void 0)ii=1;if(dn.morphAttributes.normal!==void 0)ii=2;if(dn.morphAttributes.color!==void 0)ii=3;let vi,si,hn,Sn;if(bn){let li=ts[bn];vi=li.vertexShader,si=li.fragmentShader}else vi=zt.vertexShader,si=zt.fragmentShader,Tt.update(zt),hn=Tt.getVertexShaderID(zt),Sn=Tt.getFragmentShaderID(zt);let vn=_t.getRenderTarget(),Fn=_t.state.buffers.depth.getReversed(),Zn=on.isInstancedMesh===!0,Jn=on.isBatchedMesh===!0,Ei=!!zt.map,Yt=!!zt.matcap,pi=!!mn,Kn=!!zt.aoMap,Yn=!!zt.lightMap,Un=!!zt.bumpMap,mi=!!zt.normalMap,zn=!!zt.displacementMap,Gn=!!zt.emissiveMap,wi=!!zt.metalnessMap,Ti=!!zt.roughnessMap,yi=zt.anisotropy>0,Ht=zt.clearcoat>0,Ut=zt.dispersion>0,Qt=zt.iridescence>0,cn=zt.sheen>0,fn=zt.transmission>0,an=yi&&!!zt.anisotropyMap,In=Ht&&!!zt.clearcoatMap,xn=Ht&&!!zt.clearcoatNormalMap,Nn=Ht&&!!zt.clearcoatRoughnessMap,Wn=Qt&&!!zt.iridescenceMap,_n=Qt&&!!zt.iridescenceThicknessMap,An=cn&&!!zt.sheenColorMap,On=cn&&!!zt.sheenRoughnessMap,Bn=!!zt.specularMap,wn=!!zt.specularColorMap,ti=!!zt.specularIntensityMap,Zt=fn&&!!zt.transmissionMap,En=fn&&!!zt.thicknessMap,yn=!!zt.gradientMap,Pn=!!zt.alphaMap,pn=zt.alphaTest>0,un=!!zt.alphaHash,Dn=!!zt.extensions,$n=hs;if(zt.toneMapped){if(vn===null||vn.isXRRenderTarget===!0)$n=_t.toneMapping}let hi={shaderID:bn,shaderType:zt.type,shaderName:zt.name,vertexShader:vi,fragmentShader:si,defines:zt.defines,customVertexShaderID:hn,customFragmentShaderID:Sn,isRawShaderMaterial:zt.isRawShaderMaterial===!0,glslVersion:zt.glslVersion,precision:Dt,batching:Jn,batchingColor:Jn&&on._colorsTexture!==null,instancing:Zn,instancingColor:Zn&&on.instanceColor!==null,instancingMorph:Zn&&on.morphTexture!==null,supportsVertexTextures:It,outputColorSpace:vn===null?_t.outputColorSpace:vn.isXRRenderTarget===!0?vn.texture.colorSpace:w,alphaToCoverage:!!zt.alphaToCoverage,map:Ei,matcap:Yt,envMap:pi,envMapMode:pi&&mn.mapping,envMapCubeUVHeight:rn,aoMap:Kn,lightMap:Yn,bumpMap:Un,normalMap:mi,displacementMap:It&&zn,emissiveMap:Gn,normalMapObjectSpace:mi&&zt.normalMapType===Xc,normalMapTangentSpace:mi&&zt.normalMapType===Wc,metalnessMap:wi,roughnessMap:Ti,anisotropy:yi,anisotropyMap:an,clearcoat:Ht,clearcoatMap:In,clearcoatNormalMap:xn,clearcoatRoughnessMap:Nn,dispersion:Ut,iridescence:Qt,iridescenceMap:Wn,iridescenceThicknessMap:_n,sheen:cn,sheenColorMap:An,sheenRoughnessMap:On,specularMap:Bn,specularColorMap:wn,specularIntensityMap:ti,transmission:fn,transmissionMap:Zt,thicknessMap:En,gradientMap:yn,opaque:zt.transparent===!1&&zt.blending===Ar&&zt.alphaToCoverage===!1,alphaMap:Pn,alphaTest:pn,alphaHash:un,combine:zt.combine,mapUv:Ei&&Bt(zt.map.channel),aoMapUv:Kn&&Bt(zt.aoMap.channel),lightMapUv:Yn&&Bt(zt.lightMap.channel),bumpMapUv:Un&&Bt(zt.bumpMap.channel),normalMapUv:mi&&Bt(zt.normalMap.channel),displacementMapUv:zn&&Bt(zt.displacementMap.channel),emissiveMapUv:Gn&&Bt(zt.emissiveMap.channel),metalnessMapUv:wi&&Bt(zt.metalnessMap.channel),roughnessMapUv:Ti&&Bt(zt.roughnessMap.channel),anisotropyMapUv:an&&Bt(zt.anisotropyMap.channel),clearcoatMapUv:In&&Bt(zt.clearcoatMap.channel),clearcoatNormalMapUv:xn&&Bt(zt.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Nn&&Bt(zt.clearcoatRoughnessMap.channel),iridescenceMapUv:Wn&&Bt(zt.iridescenceMap.channel),iridescenceThicknessMapUv:_n&&Bt(zt.iridescenceThicknessMap.channel),sheenColorMapUv:An&&Bt(zt.sheenColorMap.channel),sheenRoughnessMapUv:On&&Bt(zt.sheenRoughnessMap.channel),specularMapUv:Bn&&Bt(zt.specularMap.channel),specularColorMapUv:wn&&Bt(zt.specularColorMap.channel),specularIntensityMapUv:ti&&Bt(zt.specularIntensityMap.channel),transmissionMapUv:Zt&&Bt(zt.transmissionMap.channel),thicknessMapUv:En&&Bt(zt.thicknessMap.channel),alphaMapUv:Pn&&Bt(zt.alphaMap.channel),vertexTangents:!!dn.attributes.tangent&&(mi||yi),vertexColors:zt.vertexColors,vertexAlphas:zt.vertexColors===!0&&!!dn.attributes.color&&dn.attributes.color.itemSize===4,pointsUvs:on.isPoints===!0&&!!dn.attributes.uv&&(Ei||Pn),fog:!!nn,useFog:zt.fog===!0,fogExp2:!!nn&&nn.isFogExp2,flatShading:zt.flatShading===!0&&zt.wireframe===!1,sizeAttenuation:zt.sizeAttenuation===!0,logarithmicDepthBuffer:Ct,reversedDepthBuffer:Fn,skinning:on.isSkinnedMesh===!0,morphTargets:dn.morphAttributes.position!==void 0,morphNormals:dn.morphAttributes.normal!==void 0,morphColors:dn.morphAttributes.color!==void 0,morphTargetsCount:qn,morphTextureStride:ii,numDirLights:kt.directional.length,numPointLights:kt.point.length,numSpotLights:kt.spot.length,numSpotLightMaps:kt.spotLightMap.length,numRectAreaLights:kt.rectArea.length,numHemiLights:kt.hemi.length,numDirLightShadows:kt.directionalShadowMap.length,numPointLightShadows:kt.pointShadowMap.length,numSpotLightShadows:kt.spotShadowMap.length,numSpotLightShadowsWithMaps:kt.numSpotLightShadowsWithMaps,numLightProbes:kt.numLightProbes,numClippingPlanes:bt.numPlanes,numClipIntersection:bt.numIntersection,dithering:zt.dithering,shadowMapEnabled:_t.shadowMap.enabled&&qt.length>0,shadowMapType:_t.shadowMap.type,toneMapping:$n,decodeVideoTexture:Ei&&zt.map.isVideoTexture===!0&&l.getTransfer(zt.map.colorSpace)===di,decodeVideoTextureEmissive:Gn&&zt.emissiveMap.isVideoTexture===!0&&l.getTransfer(zt.emissiveMap.colorSpace)===di,premultipliedAlpha:zt.premultipliedAlpha,doubleSided:zt.side===x,flipSided:zt.side===B,useDepthPacking:zt.depthPacking>=0,depthPacking:zt.depthPacking||0,index0AttributeName:zt.index0AttributeName,extensionClipCullDistance:Dn&&zt.extensions.clipCullDistance===!0&&yt.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dn&&zt.extensions.multiDraw===!0||Jn)&&yt.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:yt.has("KHR_parallel_shader_compile"),customProgramCacheKey:zt.customProgramCacheKey()};return hi.vertexUv1s=wt.has(1),hi.vertexUv2s=wt.has(2),hi.vertexUv3s=wt.has(3),wt.clear(),hi}function Pt(zt){let kt=[];if(zt.shaderID)kt.push(zt.shaderID);else kt.push(zt.customVertexShaderID),kt.push(zt.customFragmentShaderID);if(zt.defines!==void 0)for(let qt in zt.defines)kt.push(qt),kt.push(zt.defines[qt]);if(zt.isRawShaderMaterial===!1)Gt(kt,zt),Ot(kt,zt),kt.push(_t.outputColorSpace);return kt.push(zt.customProgramCacheKey),kt.join()}function Gt(zt,kt){zt.push(kt.precision),zt.push(kt.outputColorSpace),zt.push(kt.envMapMode),zt.push(kt.envMapCubeUVHeight),zt.push(kt.mapUv),zt.push(kt.alphaMapUv),zt.push(kt.lightMapUv),zt.push(kt.aoMapUv),zt.push(kt.bumpMapUv),zt.push(kt.normalMapUv),zt.push(kt.displacementMapUv),zt.push(kt.emissiveMapUv),zt.push(kt.metalnessMapUv),zt.push(kt.roughnessMapUv),zt.push(kt.anisotropyMapUv),zt.push(kt.clearcoatMapUv),zt.push(kt.clearcoatNormalMapUv),zt.push(kt.clearcoatRoughnessMapUv),zt.push(kt.iridescenceMapUv),zt.push(kt.iridescenceThicknessMapUv),zt.push(kt.sheenColorMapUv),zt.push(kt.sheenRoughnessMapUv),zt.push(kt.specularMapUv),zt.push(kt.specularColorMapUv),zt.push(kt.specularIntensityMapUv),zt.push(kt.transmissionMapUv),zt.push(kt.thicknessMapUv),zt.push(kt.combine),zt.push(kt.fogExp2),zt.push(kt.sizeAttenuation),zt.push(kt.morphTargetsCount),zt.push(kt.morphAttributeCount),zt.push(kt.numDirLights),zt.push(kt.numPointLights),zt.push(kt.numSpotLights),zt.push(kt.numSpotLightMaps),zt.push(kt.numHemiLights),zt.push(kt.numRectAreaLights),zt.push(kt.numDirLightShadows),zt.push(kt.numPointLightShadows),zt.push(kt.numSpotLightShadows),zt.push(kt.numSpotLightShadowsWithMaps),zt.push(kt.numLightProbes),zt.push(kt.shadowMapType),zt.push(kt.toneMapping),zt.push(kt.numClippingPlanes),zt.push(kt.numClipIntersection),zt.push(kt.depthPacking)}function Ot(zt,kt){if(Et.disableAll(),kt.supportsVertexTextures)Et.enable(0);if(kt.instancing)Et.enable(1);if(kt.instancingColor)Et.enable(2);if(kt.instancingMorph)Et.enable(3);if(kt.matcap)Et.enable(4);if(kt.envMap)Et.enable(5);if(kt.normalMapObjectSpace)Et.enable(6);if(kt.normalMapTangentSpace)Et.enable(7);if(kt.clearcoat)Et.enable(8);if(kt.iridescence)Et.enable(9);if(kt.alphaTest)Et.enable(10);if(kt.vertexColors)Et.enable(11);if(kt.vertexAlphas)Et.enable(12);if(kt.vertexUv1s)Et.enable(13);if(kt.vertexUv2s)Et.enable(14);if(kt.vertexUv3s)Et.enable(15);if(kt.vertexTangents)Et.enable(16);if(kt.anisotropy)Et.enable(17);if(kt.alphaHash)Et.enable(18);if(kt.batching)Et.enable(19);if(kt.dispersion)Et.enable(20);if(kt.batchingColor)Et.enable(21);if(kt.gradientMap)Et.enable(22);if(zt.push(Et.mask),Et.disableAll(),kt.fog)Et.enable(0);if(kt.useFog)Et.enable(1);if(kt.flatShading)Et.enable(2);if(kt.logarithmicDepthBuffer)Et.enable(3);if(kt.reversedDepthBuffer)Et.enable(4);if(kt.skinning)Et.enable(5);if(kt.morphTargets)Et.enable(6);if(kt.morphNormals)Et.enable(7);if(kt.morphColors)Et.enable(8);if(kt.premultipliedAlpha)Et.enable(9);if(kt.shadowMapEnabled)Et.enable(10);if(kt.doubleSided)Et.enable(11);if(kt.flipSided)Et.enable(12);if(kt.useDepthPacking)Et.enable(13);if(kt.dithering)Et.enable(14);if(kt.transmission)Et.enable(15);if(kt.sheen)Et.enable(16);if(kt.opaque)Et.enable(17);if(kt.pointsUvs)Et.enable(18);if(kt.decodeVideoTexture)Et.enable(19);if(kt.decodeVideoTextureEmissive)Et.enable(20);if(kt.alphaToCoverage)Et.enable(21);zt.push(Et.mask)}function Vt(zt){let kt=Ft[zt.type],qt;if(kt){let sn=ts[kt];qt=nh.clone(sn.uniforms)}else qt=zt.uniforms;return qt}function Jt(zt,kt){let qt;for(let sn=0,on=Rt.length;sn<on;sn++){let nn=Rt[sn];if(nn.cacheKey===kt){qt=nn,++qt.usedTimes;break}}if(qt===void 0)qt=new rg(_t,kt,zt,St),Rt.push(qt);return qt}function Wt(zt){if(--zt.usedTimes===0){let kt=Rt.indexOf(zt);Rt[kt]=Rt[Rt.length-1],Rt.pop(),zt.destroy()}}function Xt(zt){Tt.remove(zt)}function jt(){Tt.dispose()}return{getParameters:Lt,getProgramCacheKey:Pt,getUniforms:Vt,acquireProgram:Jt,releaseProgram:Wt,releaseShaderCache:Xt,programs:Rt,dispose:jt}}function lg(){let _t=new WeakMap;function xt(bt){return _t.has(bt)}function vt(bt){let Et=_t.get(bt);if(Et===void 0)Et={},_t.set(bt,Et);return Et}function yt(bt){_t.delete(bt)}function Mt(bt,Et,Tt){_t.get(bt)[Et]=Tt}function St(){_t=new WeakMap}return{has:xt,get:vt,remove:yt,update:Mt,dispose:St}}function cg(_t,xt){if(_t.groupOrder!==xt.groupOrder)return _t.groupOrder-xt.groupOrder;else if(_t.renderOrder!==xt.renderOrder)return _t.renderOrder-xt.renderOrder;else if(_t.material.id!==xt.material.id)return _t.material.id-xt.material.id;else if(_t.z!==xt.z)return _t.z-xt.z;else return _t.id-xt.id}function Ph(_t,xt){if(_t.groupOrder!==xt.groupOrder)return _t.groupOrder-xt.groupOrder;else if(_t.renderOrder!==xt.renderOrder)return _t.renderOrder-xt.renderOrder;else if(_t.z!==xt.z)return xt.z-_t.z;else return _t.id-xt.id}function Lh(){let _t=[],xt=0,vt=[],yt=[],Mt=[];function St(){xt=0,vt.length=0,yt.length=0,Mt.length=0}function bt(Ct,It,Dt,Ft,Bt,Lt){let Pt=_t[xt];if(Pt===void 0)Pt={id:Ct.id,object:Ct,geometry:It,material:Dt,groupOrder:Ft,renderOrder:Ct.renderOrder,z:Bt,group:Lt},_t[xt]=Pt;else Pt.id=Ct.id,Pt.object=Ct,Pt.geometry=It,Pt.material=Dt,Pt.groupOrder=Ft,Pt.renderOrder=Ct.renderOrder,Pt.z=Bt,Pt.group=Lt;return xt++,Pt}function Et(Ct,It,Dt,Ft,Bt,Lt){let Pt=bt(Ct,It,Dt,Ft,Bt,Lt);if(Dt.transmission>0)yt.push(Pt);else if(Dt.transparent===!0)Mt.push(Pt);else vt.push(Pt)}function Tt(Ct,It,Dt,Ft,Bt,Lt){let Pt=bt(Ct,It,Dt,Ft,Bt,Lt);if(Dt.transmission>0)yt.unshift(Pt);else if(Dt.transparent===!0)Mt.unshift(Pt);else vt.unshift(Pt)}function wt(Ct,It){if(vt.length>1)vt.sort(Ct||cg);if(yt.length>1)yt.sort(It||Ph);if(Mt.length>1)Mt.sort(It||Ph)}function Rt(){for(let Ct=xt,It=_t.length;Ct<It;Ct++){let Dt=_t[Ct];if(Dt.id===null)break;Dt.id=null,Dt.object=null,Dt.geometry=null,Dt.material=null,Dt.group=null}}return{opaque:vt,transmissive:yt,transparent:Mt,init:St,push:Et,unshift:Tt,finish:Rt,sort:wt}}function hg(){let _t=new WeakMap;function xt(yt,Mt){let St=_t.get(yt),bt;if(St===void 0)bt=new Lh,_t.set(yt,[bt]);else if(Mt>=St.length)bt=new Lh,St.push(bt);else bt=St[Mt];return bt}function vt(){_t=new WeakMap}return{get:xt,dispose:vt}}function ug(){let _t={};return{get:function(xt){if(_t[xt.id]!==void 0)return _t[xt.id];let vt;switch(xt.type){case"DirectionalLight":vt={direction:new e,color:new n};break;case"SpotLight":vt={position:new e,direction:new e,color:new n,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":vt={position:new e,color:new n,distance:0,decay:0};break;case"HemisphereLight":vt={direction:new e,skyColor:new n,groundColor:new n};break;case"RectAreaLight":vt={color:new n,position:new e,halfWidth:new e,halfHeight:new e};break}return _t[xt.id]=vt,vt}}}function dg(){let _t={};return{get:function(xt){if(_t[xt.id]!==void 0)return _t[xt.id];let vt;switch(xt.type){case"DirectionalLight":vt={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i};break;case"SpotLight":vt={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i};break;case"PointLight":vt={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i,shadowCameraNear:1,shadowCameraFar:1000};break}return _t[xt.id]=vt,vt}}}var fg=0;function pg(_t,xt){return(xt.castShadow?2:0)-(_t.castShadow?2:0)+(xt.map?1:0)-(_t.map?1:0)}function mg(_t){let xt=new ug,vt=dg(),yt={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let wt=0;wt<9;wt++)yt.probe.push(new e);let Mt=new e,St=new a,bt=new a;function Et(wt){let Rt=0,Ct=0,It=0;for(let zt=0;zt<9;zt++)yt.probe[zt].set(0,0,0);let Dt=0,Ft=0,Bt=0,Lt=0,Pt=0,Gt=0,Ot=0,Vt=0,Jt=0,Wt=0,Xt=0;wt.sort(pg);for(let zt=0,kt=wt.length;zt<kt;zt++){let qt=wt[zt],{color:sn,intensity:on,distance:nn}=qt,dn=qt.shadow&&qt.shadow.map?qt.shadow.map.texture:null;if(qt.isAmbientLight)Rt+=sn.r*on,Ct+=sn.g*on,It+=sn.b*on;else if(qt.isLightProbe){for(let ln=0;ln<9;ln++)yt.probe[ln].addScaledVector(qt.sh.coefficients[ln],on);Xt++}else if(qt.isDirectionalLight){let ln=xt.get(qt);if(ln.color.copy(qt.color).multiplyScalar(qt.intensity),qt.castShadow){let mn=qt.shadow,rn=vt.get(qt);rn.shadowIntensity=mn.intensity,rn.shadowBias=mn.bias,rn.shadowNormalBias=mn.normalBias,rn.shadowRadius=mn.radius,rn.shadowMapSize=mn.mapSize,yt.directionalShadow[Dt]=rn,yt.directionalShadowMap[Dt]=dn,yt.directionalShadowMatrix[Dt]=qt.shadow.matrix,Gt++}yt.directional[Dt]=ln,Dt++}else if(qt.isSpotLight){let ln=xt.get(qt);ln.position.setFromMatrixPosition(qt.matrixWorld),ln.color.copy(sn).multiplyScalar(on),ln.distance=nn,ln.coneCos=Math.cos(qt.angle),ln.penumbraCos=Math.cos(qt.angle*(1-qt.penumbra)),ln.decay=qt.decay,yt.spot[Bt]=ln;let mn=qt.shadow;if(qt.map){if(yt.spotLightMap[Jt]=qt.map,Jt++,mn.updateMatrices(qt),qt.castShadow)Wt++}if(yt.spotLightMatrix[Bt]=mn.matrix,qt.castShadow){let rn=vt.get(qt);rn.shadowIntensity=mn.intensity,rn.shadowBias=mn.bias,rn.shadowNormalBias=mn.normalBias,rn.shadowRadius=mn.radius,rn.shadowMapSize=mn.mapSize,yt.spotShadow[Bt]=rn,yt.spotShadowMap[Bt]=dn,Vt++}Bt++}else if(qt.isRectAreaLight){let ln=xt.get(qt);ln.color.copy(sn).multiplyScalar(on),ln.halfWidth.set(qt.width*0.5,0,0),ln.halfHeight.set(0,qt.height*0.5,0),yt.rectArea[Lt]=ln,Lt++}else if(qt.isPointLight){let ln=xt.get(qt);if(ln.color.copy(qt.color).multiplyScalar(qt.intensity),ln.distance=qt.distance,ln.decay=qt.decay,qt.castShadow){let mn=qt.shadow,rn=vt.get(qt);rn.shadowIntensity=mn.intensity,rn.shadowBias=mn.bias,rn.shadowNormalBias=mn.normalBias,rn.shadowRadius=mn.radius,rn.shadowMapSize=mn.mapSize,rn.shadowCameraNear=mn.camera.near,rn.shadowCameraFar=mn.camera.far,yt.pointShadow[Ft]=rn,yt.pointShadowMap[Ft]=dn,yt.pointShadowMatrix[Ft]=qt.shadow.matrix,Ot++}yt.point[Ft]=ln,Ft++}else if(qt.isHemisphereLight){let ln=xt.get(qt);ln.skyColor.copy(qt.color).multiplyScalar(on),ln.groundColor.copy(qt.groundColor).multiplyScalar(on),yt.hemi[Pt]=ln,Pt++}}if(Lt>0)if(_t.has("OES_texture_float_linear")===!0)yt.rectAreaLTC1=Mn.LTC_FLOAT_1,yt.rectAreaLTC2=Mn.LTC_FLOAT_2;else yt.rectAreaLTC1=Mn.LTC_HALF_1,yt.rectAreaLTC2=Mn.LTC_HALF_2;yt.ambient[0]=Rt,yt.ambient[1]=Ct,yt.ambient[2]=It;let jt=yt.hash;if(jt.directionalLength!==Dt||jt.pointLength!==Ft||jt.spotLength!==Bt||jt.rectAreaLength!==Lt||jt.hemiLength!==Pt||jt.numDirectionalShadows!==Gt||jt.numPointShadows!==Ot||jt.numSpotShadows!==Vt||jt.numSpotMaps!==Jt||jt.numLightProbes!==Xt)yt.directional.length=Dt,yt.spot.length=Bt,yt.rectArea.length=Lt,yt.point.length=Ft,yt.hemi.length=Pt,yt.directionalShadow.length=Gt,yt.directionalShadowMap.length=Gt,yt.pointShadow.length=Ot,yt.pointShadowMap.length=Ot,yt.spotShadow.length=Vt,yt.spotShadowMap.length=Vt,yt.directionalShadowMatrix.length=Gt,yt.pointShadowMatrix.length=Ot,yt.spotLightMatrix.length=Vt+Jt-Wt,yt.spotLightMap.length=Jt,yt.numSpotLightShadowsWithMaps=Wt,yt.numLightProbes=Xt,jt.directionalLength=Dt,jt.pointLength=Ft,jt.spotLength=Bt,jt.rectAreaLength=Lt,jt.hemiLength=Pt,jt.numDirectionalShadows=Gt,jt.numPointShadows=Ot,jt.numSpotShadows=Vt,jt.numSpotMaps=Jt,jt.numLightProbes=Xt,yt.version=fg++}function Tt(wt,Rt){let Ct=0,It=0,Dt=0,Ft=0,Bt=0,Lt=Rt.matrixWorldInverse;for(let Pt=0,Gt=wt.length;Pt<Gt;Pt++){let Ot=wt[Pt];if(Ot.isDirectionalLight){let Vt=yt.directional[Ct];Vt.direction.setFromMatrixPosition(Ot.matrixWorld),Mt.setFromMatrixPosition(Ot.target.matrixWorld),Vt.direction.sub(Mt),Vt.direction.transformDirection(Lt),Ct++}else if(Ot.isSpotLight){let Vt=yt.spot[Dt];Vt.position.setFromMatrixPosition(Ot.matrixWorld),Vt.position.applyMatrix4(Lt),Vt.direction.setFromMatrixPosition(Ot.matrixWorld),Mt.setFromMatrixPosition(Ot.target.matrixWorld),Vt.direction.sub(Mt),Vt.direction.transformDirection(Lt),Dt++}else if(Ot.isRectAreaLight){let Vt=yt.rectArea[Ft];Vt.position.setFromMatrixPosition(Ot.matrixWorld),Vt.position.applyMatrix4(Lt),bt.identity(),St.copy(Ot.matrixWorld),St.premultiply(Lt),bt.extractRotation(St),Vt.halfWidth.set(Ot.width*0.5,0,0),Vt.halfHeight.set(0,Ot.height*0.5,0),Vt.halfWidth.applyMatrix4(bt),Vt.halfHeight.applyMatrix4(bt),Ft++}else if(Ot.isPointLight){let Vt=yt.point[It];Vt.position.setFromMatrixPosition(Ot.matrixWorld),Vt.position.applyMatrix4(Lt),It++}else if(Ot.isHemisphereLight){let Vt=yt.hemi[Bt];Vt.direction.setFromMatrixPosition(Ot.matrixWorld),Vt.direction.transformDirection(Lt),Bt++}}}return{setup:Et,setupView:Tt,state:yt}}function Dh(_t){let xt=new mg(_t),vt=[],yt=[];function Mt(Rt){wt.camera=Rt,vt.length=0,yt.length=0}function St(Rt){vt.push(Rt)}function bt(Rt){yt.push(Rt)}function Et(){xt.setup(vt)}function Tt(Rt){xt.setupView(vt,Rt)}let wt={lightsArray:vt,shadowsArray:yt,camera:null,lights:xt,transmissionRenderTarget:{}};return{init:Mt,state:wt,setupLights:Et,setupLightsView:Tt,pushLight:St,pushShadow:bt}}function gg(_t){let xt=new WeakMap;function vt(Mt,St=0){let bt=xt.get(Mt),Et;if(bt===void 0)Et=new Dh(_t),xt.set(Mt,[Et]);else if(St>=bt.length)Et=new Dh(_t),bt.push(Et);else Et=bt[St];return Et}function yt(){xt=new WeakMap}return{get:vt,dispose:yt}}var _g=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xg=`uniform sampler2D shadow_pass;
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
}`;function vg(_t,xt,vt){let yt=new Ur,Mt=new i,St=new i,bt=new ai,Et=new Ko({depthPacking:Vc}),Tt=new Qo,wt={},Rt=vt.maxTextureSize,Ct={[Z]:B,[B]:Z,[x]:x},It=new ji({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new i},radius:{value:4}},vertexShader:_g,fragmentShader:xg}),Dt=It.clone();Dt.defines.HORIZONTAL_PASS=1;let Ft=new A;Ft.setAttribute("position",new y(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let Bt=new t(Ft,It),Lt=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_o;let Pt=this.type;this.render=function(Wt,Xt,jt){if(Lt.enabled===!1)return;if(Lt.autoUpdate===!1&&Lt.needsUpdate===!1)return;if(Wt.length===0)return;let zt=_t.getRenderTarget(),kt=_t.getActiveCubeFace(),qt=_t.getActiveMipmapLevel(),sn=_t.state;if(sn.setBlending(xs),sn.buffers.depth.getReversed()===!0)sn.buffers.color.setClear(0,0,0,0);else sn.buffers.color.setClear(1,1,1,1);sn.buffers.depth.setTest(!0),sn.setScissorTest(!1);let on=Pt!==Qi&&this.type===Qi,nn=Pt===Qi&&this.type!==Qi;for(let dn=0,ln=Wt.length;dn<ln;dn++){let mn=Wt[dn],rn=mn.shadow;if(rn===void 0){console.warn("THREE.WebGLShadowMap:",mn,"has no shadow.");continue}if(rn.autoUpdate===!1&&rn.needsUpdate===!1)continue;Mt.copy(rn.mapSize);let bn=rn.getFrameExtents();if(Mt.multiply(bn),St.copy(rn.mapSize),Mt.x>Rt||Mt.y>Rt){if(Mt.x>Rt)St.x=Math.floor(Rt/bn.x),Mt.x=St.x*bn.x,rn.mapSize.x=St.x;if(Mt.y>Rt)St.y=Math.floor(Rt/bn.y),Mt.y=St.y*bn.y,rn.mapSize.y=St.y}if(rn.map===null||on===!0||nn===!0){let qn=this.type!==Qi?{minFilter:L,magFilter:L}:{};if(rn.map!==null)rn.map.dispose();rn.map=new us(Mt.x,Mt.y,qn),rn.map.texture.name=mn.name+".shadowMap",rn.camera.updateProjectionMatrix()}_t.setRenderTarget(rn.map),_t.clear();let Rn=rn.getViewportCount();for(let qn=0;qn<Rn;qn++){let ii=rn.getViewport(qn);bt.set(St.x*ii.x,St.y*ii.y,St.x*ii.z,St.y*ii.w),sn.viewport(bt),rn.updateMatrices(mn,qn),yt=rn.getFrustum(),Vt(Xt,jt,rn.camera,mn,this.type)}if(rn.isPointLightShadow!==!0&&this.type===Qi)Gt(rn,jt);rn.needsUpdate=!1}Pt=this.type,Lt.needsUpdate=!1,_t.setRenderTarget(zt,kt,qt)};function Gt(Wt,Xt){let jt=xt.update(Bt);if(It.defines.VSM_SAMPLES!==Wt.blurSamples)It.defines.VSM_SAMPLES=Wt.blurSamples,Dt.defines.VSM_SAMPLES=Wt.blurSamples,It.needsUpdate=!0,Dt.needsUpdate=!0;if(Wt.mapPass===null)Wt.mapPass=new us(Mt.x,Mt.y);It.uniforms.shadow_pass.value=Wt.map.texture,It.uniforms.resolution.value=Wt.mapSize,It.uniforms.radius.value=Wt.radius,_t.setRenderTarget(Wt.mapPass),_t.clear(),_t.renderBufferDirect(Xt,null,jt,It,Bt,null),Dt.uniforms.shadow_pass.value=Wt.mapPass.texture,Dt.uniforms.resolution.value=Wt.mapSize,Dt.uniforms.radius.value=Wt.radius,_t.setRenderTarget(Wt.map),_t.clear(),_t.renderBufferDirect(Xt,null,jt,Dt,Bt,null)}function Ot(Wt,Xt,jt,zt){let kt=null,qt=jt.isPointLight===!0?Wt.customDistanceMaterial:Wt.customDepthMaterial;if(qt!==void 0)kt=qt;else if(kt=jt.isPointLight===!0?Tt:Et,_t.localClippingEnabled&&Xt.clipShadows===!0&&Array.isArray(Xt.clippingPlanes)&&Xt.clippingPlanes.length!==0||Xt.displacementMap&&Xt.displacementScale!==0||Xt.alphaMap&&Xt.alphaTest>0||Xt.map&&Xt.alphaTest>0||Xt.alphaToCoverage===!0){let sn=kt.uuid,on=Xt.uuid,nn=wt[sn];if(nn===void 0)nn={},wt[sn]=nn;let dn=nn[on];if(dn===void 0)dn=kt.clone(),nn[on]=dn,Xt.addEventListener("dispose",Jt);kt=dn}if(kt.visible=Xt.visible,kt.wireframe=Xt.wireframe,zt===Qi)kt.side=Xt.shadowSide!==null?Xt.shadowSide:Xt.side;else kt.side=Xt.shadowSide!==null?Xt.shadowSide:Ct[Xt.side];if(kt.alphaMap=Xt.alphaMap,kt.alphaTest=Xt.alphaToCoverage===!0?0.5:Xt.alphaTest,kt.map=Xt.map,kt.clipShadows=Xt.clipShadows,kt.clippingPlanes=Xt.clippingPlanes,kt.clipIntersection=Xt.clipIntersection,kt.displacementMap=Xt.displacementMap,kt.displacementScale=Xt.displacementScale,kt.displacementBias=Xt.displacementBias,kt.wireframeLinewidth=Xt.wireframeLinewidth,kt.linewidth=Xt.linewidth,jt.isPointLight===!0&&kt.isMeshDistanceMaterial===!0){let sn=_t.properties.get(kt);sn.light=jt}return kt}function Vt(Wt,Xt,jt,zt,kt){if(Wt.visible===!1)return;if(Wt.layers.test(Xt.layers)&&(Wt.isMesh||Wt.isLine||Wt.isPoints)){if((Wt.castShadow||Wt.receiveShadow&&kt===Qi)&&(!Wt.frustumCulled||yt.intersectsObject(Wt))){Wt.modelViewMatrix.multiplyMatrices(jt.matrixWorldInverse,Wt.matrixWorld);let on=xt.update(Wt),nn=Wt.material;if(Array.isArray(nn)){let dn=on.groups;for(let ln=0,mn=dn.length;ln<mn;ln++){let rn=dn[ln],bn=nn[rn.materialIndex];if(bn&&bn.visible){let Rn=Ot(Wt,bn,zt,kt);Wt.onBeforeShadow(_t,Wt,Xt,jt,on,Rn,rn),_t.renderBufferDirect(jt,null,on,Rn,Wt,rn),Wt.onAfterShadow(_t,Wt,Xt,jt,on,Rn,rn)}}}else if(nn.visible){let dn=Ot(Wt,nn,zt,kt);Wt.onBeforeShadow(_t,Wt,Xt,jt,on,dn,null),_t.renderBufferDirect(jt,null,on,dn,Wt,null),Wt.onAfterShadow(_t,Wt,Xt,jt,on,dn,null)}}}let sn=Wt.children;for(let on=0,nn=sn.length;on<nn;on++)Vt(sn[on],Xt,jt,zt,kt)}function Jt(Wt){Wt.target.removeEventListener("dispose",Jt);for(let jt in wt){let zt=wt[jt],kt=Wt.target.uuid;if(kt in zt)zt[kt].dispose(),delete zt[kt]}}}var yg={[pa]:ma,[ga]:va,[_a]:ya,[wr]:xa,[ma]:pa,[va]:ga,[ya]:_a,[xa]:wr};function Mg(_t,xt){function vt(){let Zt=!1,En=new ai,yn=null,Pn=new ai(0,0,0,0);return{setMask:function(pn){if(yn!==pn&&!Zt)_t.colorMask(pn,pn,pn,pn),yn=pn},setLocked:function(pn){Zt=pn},setClear:function(pn,un,Dn,$n,hi){if(hi===!0)pn*=$n,un*=$n,Dn*=$n;if(En.set(pn,un,Dn,$n),Pn.equals(En)===!1)_t.clearColor(pn,un,Dn,$n),Pn.copy(En)},reset:function(){Zt=!1,yn=null,Pn.set(-1,0,0,0)}}}function yt(){let Zt=!1,En=!1,yn=null,Pn=null,pn=null;return{setReversed:function(un){if(En!==un){let Dn=xt.get("EXT_clip_control");if(un)Dn.clipControlEXT(Dn.LOWER_LEFT_EXT,Dn.ZERO_TO_ONE_EXT);else Dn.clipControlEXT(Dn.LOWER_LEFT_EXT,Dn.NEGATIVE_ONE_TO_ONE_EXT);En=un;let $n=pn;pn=null,this.setClear($n)}},getReversed:function(){return En},setTest:function(un){if(un)vn(_t.DEPTH_TEST);else Fn(_t.DEPTH_TEST)},setMask:function(un){if(yn!==un&&!Zt)_t.depthMask(un),yn=un},setFunc:function(un){if(En)un=yg[un];if(Pn!==un){switch(un){case pa:_t.depthFunc(_t.NEVER);break;case ma:_t.depthFunc(_t.ALWAYS);break;case ga:_t.depthFunc(_t.LESS);break;case wr:_t.depthFunc(_t.LEQUAL);break;case _a:_t.depthFunc(_t.EQUAL);break;case xa:_t.depthFunc(_t.GEQUAL);break;case va:_t.depthFunc(_t.GREATER);break;case ya:_t.depthFunc(_t.NOTEQUAL);break;default:_t.depthFunc(_t.LEQUAL)}Pn=un}},setLocked:function(un){Zt=un},setClear:function(un){if(pn!==un){if(En)un=1-un;_t.clearDepth(un),pn=un}},reset:function(){Zt=!1,yn=null,Pn=null,pn=null,En=!1}}}function Mt(){let Zt=!1,En=null,yn=null,Pn=null,pn=null,un=null,Dn=null,$n=null,hi=null;return{setTest:function(li){if(!Zt)if(li)vn(_t.STENCIL_TEST);else Fn(_t.STENCIL_TEST)},setMask:function(li){if(En!==li&&!Zt)_t.stencilMask(li),En=li},setFunc:function(li,Ji,$i){if(yn!==li||Pn!==Ji||pn!==$i)_t.stencilFunc(li,Ji,$i),yn=li,Pn=Ji,pn=$i},setOp:function(li,Ji,$i){if(un!==li||Dn!==Ji||$n!==$i)_t.stencilOp(li,Ji,$i),un=li,Dn=Ji,$n=$i},setLocked:function(li){Zt=li},setClear:function(li){if(hi!==li)_t.clearStencil(li),hi=li},reset:function(){Zt=!1,En=null,yn=null,Pn=null,pn=null,un=null,Dn=null,$n=null,hi=null}}}let St=new vt,bt=new yt,Et=new Mt,Tt=new WeakMap,wt=new WeakMap,Rt={},Ct={},It=new WeakMap,Dt=[],Ft=null,Bt=!1,Lt=null,Pt=null,Gt=null,Ot=null,Vt=null,Jt=null,Wt=null,Xt=new n(0,0,0),jt=0,zt=!1,kt=null,qt=null,sn=null,on=null,nn=null,dn=_t.getParameter(_t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ln=!1,mn=0,rn=_t.getParameter(_t.VERSION);if(rn.indexOf("WebGL")!==-1)mn=parseFloat(/^WebGL (\d)/.exec(rn)[1]),ln=mn>=1;else if(rn.indexOf("OpenGL ES")!==-1)mn=parseFloat(/^OpenGL ES (\d)/.exec(rn)[1]),ln=mn>=2;let bn=null,Rn={},qn=_t.getParameter(_t.SCISSOR_BOX),ii=_t.getParameter(_t.VIEWPORT),vi=new ai().fromArray(qn),si=new ai().fromArray(ii);function hn(Zt,En,yn,Pn){let pn=new Uint8Array(4),un=_t.createTexture();_t.bindTexture(Zt,un),_t.texParameteri(Zt,_t.TEXTURE_MIN_FILTER,_t.NEAREST),_t.texParameteri(Zt,_t.TEXTURE_MAG_FILTER,_t.NEAREST);for(let Dn=0;Dn<yn;Dn++)if(Zt===_t.TEXTURE_3D||Zt===_t.TEXTURE_2D_ARRAY)_t.texImage3D(En,0,_t.RGBA,1,1,Pn,0,_t.RGBA,_t.UNSIGNED_BYTE,pn);else _t.texImage2D(En+Dn,0,_t.RGBA,1,1,0,_t.RGBA,_t.UNSIGNED_BYTE,pn);return un}let Sn={};Sn[_t.TEXTURE_2D]=hn(_t.TEXTURE_2D,_t.TEXTURE_2D,1),Sn[_t.TEXTURE_CUBE_MAP]=hn(_t.TEXTURE_CUBE_MAP,_t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Sn[_t.TEXTURE_2D_ARRAY]=hn(_t.TEXTURE_2D_ARRAY,_t.TEXTURE_2D_ARRAY,1,1),Sn[_t.TEXTURE_3D]=hn(_t.TEXTURE_3D,_t.TEXTURE_3D,1,1),St.setClear(0,0,0,1),bt.setClear(1),Et.setClear(0),vn(_t.DEPTH_TEST),bt.setFunc(wr),Un(!1),mi(go),vn(_t.CULL_FACE),Kn(xs);function vn(Zt){if(Rt[Zt]!==!0)_t.enable(Zt),Rt[Zt]=!0}function Fn(Zt){if(Rt[Zt]!==!1)_t.disable(Zt),Rt[Zt]=!1}function Zn(Zt,En){if(Ct[Zt]!==En){if(_t.bindFramebuffer(Zt,En),Ct[Zt]=En,Zt===_t.DRAW_FRAMEBUFFER)Ct[_t.FRAMEBUFFER]=En;if(Zt===_t.FRAMEBUFFER)Ct[_t.DRAW_FRAMEBUFFER]=En;return!0}return!1}function Jn(Zt,En){let yn=Dt,Pn=!1;if(Zt){if(yn=It.get(En),yn===void 0)yn=[],It.set(En,yn);let pn=Zt.textures;if(yn.length!==pn.length||yn[0]!==_t.COLOR_ATTACHMENT0){for(let un=0,Dn=pn.length;un<Dn;un++)yn[un]=_t.COLOR_ATTACHMENT0+un;yn.length=pn.length,Pn=!0}}else if(yn[0]!==_t.BACK)yn[0]=_t.BACK,Pn=!0;if(Pn)_t.drawBuffers(yn)}function Ei(Zt){if(Ft!==Zt)return _t.useProgram(Zt),Ft=Zt,!0;return!1}let Yt={[rr]:_t.FUNC_ADD,[dc]:_t.FUNC_SUBTRACT,[fc]:_t.FUNC_REVERSE_SUBTRACT};Yt[pc]=_t.MIN,Yt[mc]=_t.MAX;let pi={[gc]:_t.ZERO,[_c]:_t.ONE,[xc]:_t.SRC_COLOR,[yc]:_t.SRC_ALPHA,[Ac]:_t.SRC_ALPHA_SATURATE,[Ec]:_t.DST_COLOR,[Sc]:_t.DST_ALPHA,[vc]:_t.ONE_MINUS_SRC_COLOR,[Mc]:_t.ONE_MINUS_SRC_ALPHA,[Tc]:_t.ONE_MINUS_DST_COLOR,[bc]:_t.ONE_MINUS_DST_ALPHA,[wc]:_t.CONSTANT_COLOR,[Rc]:_t.ONE_MINUS_CONSTANT_COLOR,[Cc]:_t.CONSTANT_ALPHA,[Ic]:_t.ONE_MINUS_CONSTANT_ALPHA};function Kn(Zt,En,yn,Pn,pn,un,Dn,$n,hi,li){if(Zt===xs){if(Bt===!0)Fn(_t.BLEND),Bt=!1;return}if(Bt===!1)vn(_t.BLEND),Bt=!0;if(Zt!==uc){if(Zt!==Lt||li!==zt){if(Pt!==rr||Vt!==rr)_t.blendEquation(_t.FUNC_ADD),Pt=rr,Vt=rr;if(li)switch(Zt){case Ar:_t.blendFuncSeparate(_t.ONE,_t.ONE_MINUS_SRC_ALPHA,_t.ONE,_t.ONE_MINUS_SRC_ALPHA);break;case De:_t.blendFunc(_t.ONE,_t.ONE);break;case xo:_t.blendFuncSeparate(_t.ZERO,_t.ONE_MINUS_SRC_COLOR,_t.ZERO,_t.ONE);break;case vo:_t.blendFuncSeparate(_t.DST_COLOR,_t.ONE_MINUS_SRC_ALPHA,_t.ZERO,_t.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Zt);break}else switch(Zt){case Ar:_t.blendFuncSeparate(_t.SRC_ALPHA,_t.ONE_MINUS_SRC_ALPHA,_t.ONE,_t.ONE_MINUS_SRC_ALPHA);break;case De:_t.blendFuncSeparate(_t.SRC_ALPHA,_t.ONE,_t.ONE,_t.ONE);break;case xo:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vo:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Zt);break}Gt=null,Ot=null,Jt=null,Wt=null,Xt.set(0,0,0),jt=0,Lt=Zt,zt=li}return}if(pn=pn||En,un=un||yn,Dn=Dn||Pn,En!==Pt||pn!==Vt)_t.blendEquationSeparate(Yt[En],Yt[pn]),Pt=En,Vt=pn;if(yn!==Gt||Pn!==Ot||un!==Jt||Dn!==Wt)_t.blendFuncSeparate(pi[yn],pi[Pn],pi[un],pi[Dn]),Gt=yn,Ot=Pn,Jt=un,Wt=Dn;if($n.equals(Xt)===!1||hi!==jt)_t.blendColor($n.r,$n.g,$n.b,hi),Xt.copy($n),jt=hi;Lt=Zt,zt=!1}function Yn(Zt,En){Zt.side===x?Fn(_t.CULL_FACE):vn(_t.CULL_FACE);let yn=Zt.side===B;if(En)yn=!yn;Un(yn),Zt.blending===Ar&&Zt.transparent===!1?Kn(xs):Kn(Zt.blending,Zt.blendEquation,Zt.blendSrc,Zt.blendDst,Zt.blendEquationAlpha,Zt.blendSrcAlpha,Zt.blendDstAlpha,Zt.blendColor,Zt.blendAlpha,Zt.premultipliedAlpha),bt.setFunc(Zt.depthFunc),bt.setTest(Zt.depthTest),bt.setMask(Zt.depthWrite),St.setMask(Zt.colorWrite);let Pn=Zt.stencilWrite;if(Et.setTest(Pn),Pn)Et.setMask(Zt.stencilWriteMask),Et.setFunc(Zt.stencilFunc,Zt.stencilRef,Zt.stencilFuncMask),Et.setOp(Zt.stencilFail,Zt.stencilZFail,Zt.stencilZPass);Gn(Zt.polygonOffset,Zt.polygonOffsetFactor,Zt.polygonOffsetUnits),Zt.alphaToCoverage===!0?vn(_t.SAMPLE_ALPHA_TO_COVERAGE):Fn(_t.SAMPLE_ALPHA_TO_COVERAGE)}function Un(Zt){if(kt!==Zt){if(Zt)_t.frontFace(_t.CW);else _t.frontFace(_t.CCW);kt=Zt}}function mi(Zt){if(Zt!==cc){if(vn(_t.CULL_FACE),Zt!==qt)if(Zt===go)_t.cullFace(_t.BACK);else if(Zt===hc)_t.cullFace(_t.FRONT);else _t.cullFace(_t.FRONT_AND_BACK)}else Fn(_t.CULL_FACE);qt=Zt}function zn(Zt){if(Zt!==sn){if(ln)_t.lineWidth(Zt);sn=Zt}}function Gn(Zt,En,yn){if(Zt){if(vn(_t.POLYGON_OFFSET_FILL),on!==En||nn!==yn)_t.polygonOffset(En,yn),on=En,nn=yn}else Fn(_t.POLYGON_OFFSET_FILL)}function wi(Zt){if(Zt)vn(_t.SCISSOR_TEST);else Fn(_t.SCISSOR_TEST)}function Ti(Zt){if(Zt===void 0)Zt=_t.TEXTURE0+dn-1;if(bn!==Zt)_t.activeTexture(Zt),bn=Zt}function yi(Zt,En,yn){if(yn===void 0)if(bn===null)yn=_t.TEXTURE0+dn-1;else yn=bn;let Pn=Rn[yn];if(Pn===void 0)Pn={type:void 0,texture:void 0},Rn[yn]=Pn;if(Pn.type!==Zt||Pn.texture!==En){if(bn!==yn)_t.activeTexture(yn),bn=yn;_t.bindTexture(Zt,En||Sn[Zt]),Pn.type=Zt,Pn.texture=En}}function Ht(){let Zt=Rn[bn];if(Zt!==void 0&&Zt.type!==void 0)_t.bindTexture(Zt.type,null),Zt.type=void 0,Zt.texture=void 0}function Ut(){try{_t.compressedTexImage2D(...arguments)}catch(Zt){console.error("THREE.WebGLState:",Zt)}}function Qt(){try{_t.compressedTexImage3D(...arguments)}catch(Zt){console.error("THREE.WebGLState:",Zt)}}function cn(){try{_t.texSubImage2D(...arguments)}catch(Zt){console.error("THREE.WebGLState:",Zt)}}function fn(){try{_t.texSubImage3D(...arguments)}catch(Zt){console.error("THREE.WebGLState:",Zt)}}function an(){try{_t.compressedTexSubImage2D(...arguments)}catch(Zt){console.error("THREE.WebGLState:",Zt)}}function In(){try{_t.compressedTexSubImage3D(...arguments)}catch(Zt){console.error("THREE.WebGLState:",Zt)}}function xn(){try{_t.texStorage2D(...arguments)}catch(Zt){console.error("THREE.WebGLState:",Zt)}}function Nn(){try{_t.texStorage3D(...arguments)}catch(Zt){console.error("THREE.WebGLState:",Zt)}}function Wn(){try{_t.texImage2D(...arguments)}catch(Zt){console.error("THREE.WebGLState:",Zt)}}function _n(){try{_t.texImage3D(...arguments)}catch(Zt){console.error("THREE.WebGLState:",Zt)}}function An(Zt){if(vi.equals(Zt)===!1)_t.scissor(Zt.x,Zt.y,Zt.z,Zt.w),vi.copy(Zt)}function On(Zt){if(si.equals(Zt)===!1)_t.viewport(Zt.x,Zt.y,Zt.z,Zt.w),si.copy(Zt)}function Bn(Zt,En){let yn=wt.get(En);if(yn===void 0)yn=new WeakMap,wt.set(En,yn);let Pn=yn.get(Zt);if(Pn===void 0)Pn=_t.getUniformBlockIndex(En,Zt.name),yn.set(Zt,Pn)}function wn(Zt,En){let Pn=wt.get(En).get(Zt);if(Tt.get(En)!==Pn)_t.uniformBlockBinding(En,Pn,Zt.__bindingPointIndex),Tt.set(En,Pn)}function ti(){_t.disable(_t.BLEND),_t.disable(_t.CULL_FACE),_t.disable(_t.DEPTH_TEST),_t.disable(_t.POLYGON_OFFSET_FILL),_t.disable(_t.SCISSOR_TEST),_t.disable(_t.STENCIL_TEST),_t.disable(_t.SAMPLE_ALPHA_TO_COVERAGE),_t.blendEquation(_t.FUNC_ADD),_t.blendFunc(_t.ONE,_t.ZERO),_t.blendFuncSeparate(_t.ONE,_t.ZERO,_t.ONE,_t.ZERO),_t.blendColor(0,0,0,0),_t.colorMask(!0,!0,!0,!0),_t.clearColor(0,0,0,0),_t.depthMask(!0),_t.depthFunc(_t.LESS),bt.setReversed(!1),_t.clearDepth(1),_t.stencilMask(4294967295),_t.stencilFunc(_t.ALWAYS,0,4294967295),_t.stencilOp(_t.KEEP,_t.KEEP,_t.KEEP),_t.clearStencil(0),_t.cullFace(_t.BACK),_t.frontFace(_t.CCW),_t.polygonOffset(0,0),_t.activeTexture(_t.TEXTURE0),_t.bindFramebuffer(_t.FRAMEBUFFER,null),_t.bindFramebuffer(_t.DRAW_FRAMEBUFFER,null),_t.bindFramebuffer(_t.READ_FRAMEBUFFER,null),_t.useProgram(null),_t.lineWidth(1),_t.scissor(0,0,_t.canvas.width,_t.canvas.height),_t.viewport(0,0,_t.canvas.width,_t.canvas.height),Rt={},bn=null,Rn={},Ct={},It=new WeakMap,Dt=[],Ft=null,Bt=!1,Lt=null,Pt=null,Gt=null,Ot=null,Vt=null,Jt=null,Wt=null,Xt=new n(0,0,0),jt=0,zt=!1,kt=null,qt=null,sn=null,on=null,nn=null,vi.set(0,0,_t.canvas.width,_t.canvas.height),si.set(0,0,_t.canvas.width,_t.canvas.height),St.reset(),bt.reset(),Et.reset()}return{buffers:{color:St,depth:bt,stencil:Et},enable:vn,disable:Fn,bindFramebuffer:Zn,drawBuffers:Jn,useProgram:Ei,setBlending:Kn,setMaterial:Yn,setFlipSided:Un,setCullFace:mi,setLineWidth:zn,setPolygonOffset:Gn,setScissorTest:wi,activeTexture:Ti,bindTexture:yi,unbindTexture:Ht,compressedTexImage2D:Ut,compressedTexImage3D:Qt,texImage2D:Wn,texImage3D:_n,updateUBOMapping:Bn,uniformBlockBinding:wn,texStorage2D:xn,texStorage3D:Nn,texSubImage2D:cn,texSubImage3D:fn,compressedTexSubImage2D:an,compressedTexSubImage3D:In,scissor:An,viewport:On,reset:ti}}function Sg(_t,xt,vt,yt,Mt,St,bt){let Et=xt.has("WEBGL_multisampled_render_to_texture")?xt.get("WEBGL_multisampled_render_to_texture"):null,Tt=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),wt=new i,Rt=new WeakMap,Ct,It=new WeakMap,Dt=!1;try{Dt=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(Ht){}function Ft(Ht,Ut){return Dt?new OffscreenCanvas(Ht,Ut):ir("canvas")}function Bt(Ht,Ut,Qt){let cn=1,fn=yi(Ht);if(fn.width>Qt||fn.height>Qt)cn=Qt/Math.max(fn.width,fn.height);if(cn<1)if(typeof HTMLImageElement<"u"&&Ht instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Ht instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Ht instanceof ImageBitmap||typeof VideoFrame<"u"&&Ht instanceof VideoFrame){let an=Math.floor(cn*fn.width),In=Math.floor(cn*fn.height);if(Ct===void 0)Ct=Ft(an,In);let xn=Ut?Ft(an,In):Ct;return xn.width=an,xn.height=In,xn.getContext("2d").drawImage(Ht,0,0,an,In),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+fn.width+"x"+fn.height+") to ("+an+"x"+In+")."),xn}else{if("data"in Ht)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+fn.width+"x"+fn.height+").");return Ht}return Ht}function Lt(Ht){return Ht.generateMipmaps}function Pt(Ht){_t.generateMipmap(Ht)}function Gt(Ht){if(Ht.isWebGLCubeRenderTarget)return _t.TEXTURE_CUBE_MAP;if(Ht.isWebGL3DRenderTarget)return _t.TEXTURE_3D;if(Ht.isWebGLArrayRenderTarget||Ht.isCompressedArrayTexture)return _t.TEXTURE_2D_ARRAY;return _t.TEXTURE_2D}function Ot(Ht,Ut,Qt,cn,fn=!1){if(Ht!==null){if(_t[Ht]!==void 0)return _t[Ht];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Ht+"'")}let an=Ut;if(Ut===_t.RED){if(Qt===_t.FLOAT)an=_t.R32F;if(Qt===_t.HALF_FLOAT)an=_t.R16F;if(Qt===_t.UNSIGNED_BYTE)an=_t.R8}if(Ut===_t.RED_INTEGER){if(Qt===_t.UNSIGNED_BYTE)an=_t.R8UI;if(Qt===_t.UNSIGNED_SHORT)an=_t.R16UI;if(Qt===_t.UNSIGNED_INT)an=_t.R32UI;if(Qt===_t.BYTE)an=_t.R8I;if(Qt===_t.SHORT)an=_t.R16I;if(Qt===_t.INT)an=_t.R32I}if(Ut===_t.RG){if(Qt===_t.FLOAT)an=_t.RG32F;if(Qt===_t.HALF_FLOAT)an=_t.RG16F;if(Qt===_t.UNSIGNED_BYTE)an=_t.RG8}if(Ut===_t.RG_INTEGER){if(Qt===_t.UNSIGNED_BYTE)an=_t.RG8UI;if(Qt===_t.UNSIGNED_SHORT)an=_t.RG16UI;if(Qt===_t.UNSIGNED_INT)an=_t.RG32UI;if(Qt===_t.BYTE)an=_t.RG8I;if(Qt===_t.SHORT)an=_t.RG16I;if(Qt===_t.INT)an=_t.RG32I}if(Ut===_t.RGB_INTEGER){if(Qt===_t.UNSIGNED_BYTE)an=_t.RGB8UI;if(Qt===_t.UNSIGNED_SHORT)an=_t.RGB16UI;if(Qt===_t.UNSIGNED_INT)an=_t.RGB32UI;if(Qt===_t.BYTE)an=_t.RGB8I;if(Qt===_t.SHORT)an=_t.RGB16I;if(Qt===_t.INT)an=_t.RGB32I}if(Ut===_t.RGBA_INTEGER){if(Qt===_t.UNSIGNED_BYTE)an=_t.RGBA8UI;if(Qt===_t.UNSIGNED_SHORT)an=_t.RGBA16UI;if(Qt===_t.UNSIGNED_INT)an=_t.RGBA32UI;if(Qt===_t.BYTE)an=_t.RGBA8I;if(Qt===_t.SHORT)an=_t.RGBA16I;if(Qt===_t.INT)an=_t.RGBA32I}if(Ut===_t.RGB){if(Qt===_t.UNSIGNED_INT_5_9_9_9_REV)an=_t.RGB9_E5;if(Qt===_t.UNSIGNED_INT_10F_11F_11F_REV)an=_t.R11F_G11F_B10F}if(Ut===_t.RGBA){let In=fn?ko:l.getTransfer(cn);if(Qt===_t.FLOAT)an=_t.RGBA32F;if(Qt===_t.HALF_FLOAT)an=_t.RGBA16F;if(Qt===_t.UNSIGNED_BYTE)an=In===di?_t.SRGB8_ALPHA8:_t.RGBA8;if(Qt===_t.UNSIGNED_SHORT_4_4_4_4)an=_t.RGBA4;if(Qt===_t.UNSIGNED_SHORT_5_5_5_1)an=_t.RGB5_A1}if(an===_t.R16F||an===_t.R32F||an===_t.RG16F||an===_t.RG32F||an===_t.RGBA16F||an===_t.RGBA32F)xt.get("EXT_color_buffer_float");return an}function Vt(Ht,Ut){let Qt;if(Ht){if(Ut===null||Ut===or||Ut===lr)Qt=_t.DEPTH24_STENCIL8;else if(Ut===_)Qt=_t.DEPTH32F_STENCIL8;else if(Ut===Cr)Qt=_t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(Ut===null||Ut===or||Ut===lr)Qt=_t.DEPTH_COMPONENT24;else if(Ut===_)Qt=_t.DEPTH_COMPONENT32F;else if(Ut===Cr)Qt=_t.DEPTH_COMPONENT16;return Qt}function Jt(Ht,Ut){if(Lt(Ht)===!0||Ht.isFramebufferTexture&&Ht.minFilter!==L&&Ht.minFilter!==E)return Math.log2(Math.max(Ut.width,Ut.height))+1;else if(Ht.mipmaps!==void 0&&Ht.mipmaps.length>0)return Ht.mipmaps.length;else if(Ht.isCompressedTexture&&Array.isArray(Ht.image))return Ut.mipmaps.length;else return 1}function Wt(Ht){let Ut=Ht.target;if(Ut.removeEventListener("dispose",Wt),jt(Ut),Ut.isVideoTexture)Rt.delete(Ut)}function Xt(Ht){let Ut=Ht.target;Ut.removeEventListener("dispose",Xt),kt(Ut)}function jt(Ht){let Ut=yt.get(Ht);if(Ut.__webglInit===void 0)return;let Qt=Ht.source,cn=It.get(Qt);if(cn){let fn=cn[Ut.__cacheKey];if(fn.usedTimes--,fn.usedTimes===0)zt(Ht);if(Object.keys(cn).length===0)It.delete(Qt)}yt.remove(Ht)}function zt(Ht){let Ut=yt.get(Ht);_t.deleteTexture(Ut.__webglTexture);let Qt=Ht.source,cn=It.get(Qt);delete cn[Ut.__cacheKey],bt.memory.textures--}function kt(Ht){let Ut=yt.get(Ht);if(Ht.depthTexture)Ht.depthTexture.dispose(),yt.remove(Ht.depthTexture);if(Ht.isWebGLCubeRenderTarget)for(let cn=0;cn<6;cn++){if(Array.isArray(Ut.__webglFramebuffer[cn]))for(let fn=0;fn<Ut.__webglFramebuffer[cn].length;fn++)_t.deleteFramebuffer(Ut.__webglFramebuffer[cn][fn]);else _t.deleteFramebuffer(Ut.__webglFramebuffer[cn]);if(Ut.__webglDepthbuffer)_t.deleteRenderbuffer(Ut.__webglDepthbuffer[cn])}else{if(Array.isArray(Ut.__webglFramebuffer))for(let cn=0;cn<Ut.__webglFramebuffer.length;cn++)_t.deleteFramebuffer(Ut.__webglFramebuffer[cn]);else _t.deleteFramebuffer(Ut.__webglFramebuffer);if(Ut.__webglDepthbuffer)_t.deleteRenderbuffer(Ut.__webglDepthbuffer);if(Ut.__webglMultisampledFramebuffer)_t.deleteFramebuffer(Ut.__webglMultisampledFramebuffer);if(Ut.__webglColorRenderbuffer){for(let cn=0;cn<Ut.__webglColorRenderbuffer.length;cn++)if(Ut.__webglColorRenderbuffer[cn])_t.deleteRenderbuffer(Ut.__webglColorRenderbuffer[cn])}if(Ut.__webglDepthRenderbuffer)_t.deleteRenderbuffer(Ut.__webglDepthRenderbuffer)}let Qt=Ht.textures;for(let cn=0,fn=Qt.length;cn<fn;cn++){let an=yt.get(Qt[cn]);if(an.__webglTexture)_t.deleteTexture(an.__webglTexture),bt.memory.textures--;yt.remove(Qt[cn])}yt.remove(Ht)}let qt=0;function sn(){qt=0}function on(){let Ht=qt;if(Ht>=Mt.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+Ht+" texture units while this GPU supports only "+Mt.maxTextures);return qt+=1,Ht}function nn(Ht){let Ut=[];return Ut.push(Ht.wrapS),Ut.push(Ht.wrapT),Ut.push(Ht.wrapR||0),Ut.push(Ht.magFilter),Ut.push(Ht.minFilter),Ut.push(Ht.anisotropy),Ut.push(Ht.internalFormat),Ut.push(Ht.format),Ut.push(Ht.type),Ut.push(Ht.generateMipmaps),Ut.push(Ht.premultiplyAlpha),Ut.push(Ht.flipY),Ut.push(Ht.unpackAlignment),Ut.push(Ht.colorSpace),Ut.join()}function dn(Ht,Ut){let Qt=yt.get(Ht);if(Ht.isVideoTexture)wi(Ht);if(Ht.isRenderTargetTexture===!1&&Ht.isExternalTexture!==!0&&Ht.version>0&&Qt.__version!==Ht.version){let cn=Ht.image;if(cn===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(cn.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Sn(Qt,Ht,Ut);return}}else if(Ht.isExternalTexture)Qt.__webglTexture=Ht.sourceTexture?Ht.sourceTexture:null;vt.bindTexture(_t.TEXTURE_2D,Qt.__webglTexture,_t.TEXTURE0+Ut)}function ln(Ht,Ut){let Qt=yt.get(Ht);if(Ht.isRenderTargetTexture===!1&&Ht.version>0&&Qt.__version!==Ht.version){Sn(Qt,Ht,Ut);return}vt.bindTexture(_t.TEXTURE_2D_ARRAY,Qt.__webglTexture,_t.TEXTURE0+Ut)}function mn(Ht,Ut){let Qt=yt.get(Ht);if(Ht.isRenderTargetTexture===!1&&Ht.version>0&&Qt.__version!==Ht.version){Sn(Qt,Ht,Ut);return}vt.bindTexture(_t.TEXTURE_3D,Qt.__webglTexture,_t.TEXTURE0+Ut)}function rn(Ht,Ut){let Qt=yt.get(Ht);if(Ht.version>0&&Qt.__version!==Ht.version){vn(Qt,Ht,Ut);return}vt.bindTexture(_t.TEXTURE_CUBE_MAP,Qt.__webglTexture,_t.TEXTURE0+Ut)}let bn={[V]:_t.REPEAT,[et]:_t.CLAMP_TO_EDGE,[tt]:_t.MIRRORED_REPEAT},Rn={[L]:_t.NEAREST,[le]:_t.NEAREST_MIPMAP_NEAREST,[ce]:_t.NEAREST_MIPMAP_LINEAR,[E]:_t.LINEAR,[Ee]:_t.LINEAR_MIPMAP_NEAREST,[N]:_t.LINEAR_MIPMAP_LINEAR},qn={[qc]:_t.NEVER,[Qc]:_t.ALWAYS,[Yc]:_t.LESS,[Ho]:_t.LEQUAL,[Zc]:_t.EQUAL,[Kc]:_t.GEQUAL,[Jc]:_t.GREATER,[$c]:_t.NOTEQUAL};function ii(Ht,Ut){if(Ut.type===_&&xt.has("OES_texture_float_linear")===!1&&(Ut.magFilter===E||Ut.magFilter===Ee||Ut.magFilter===ce||Ut.magFilter===N||Ut.minFilter===E||Ut.minFilter===Ee||Ut.minFilter===ce||Ut.minFilter===N))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(_t.texParameteri(Ht,_t.TEXTURE_WRAP_S,bn[Ut.wrapS]),_t.texParameteri(Ht,_t.TEXTURE_WRAP_T,bn[Ut.wrapT]),Ht===_t.TEXTURE_3D||Ht===_t.TEXTURE_2D_ARRAY)_t.texParameteri(Ht,_t.TEXTURE_WRAP_R,bn[Ut.wrapR]);if(_t.texParameteri(Ht,_t.TEXTURE_MAG_FILTER,Rn[Ut.magFilter]),_t.texParameteri(Ht,_t.TEXTURE_MIN_FILTER,Rn[Ut.minFilter]),Ut.compareFunction)_t.texParameteri(Ht,_t.TEXTURE_COMPARE_MODE,_t.COMPARE_REF_TO_TEXTURE),_t.texParameteri(Ht,_t.TEXTURE_COMPARE_FUNC,qn[Ut.compareFunction]);if(xt.has("EXT_texture_filter_anisotropic")===!0){if(Ut.magFilter===L)return;if(Ut.minFilter!==ce&&Ut.minFilter!==N)return;if(Ut.type===_&&xt.has("OES_texture_float_linear")===!1)return;if(Ut.anisotropy>1||yt.get(Ut).__currentAnisotropy){let Qt=xt.get("EXT_texture_filter_anisotropic");_t.texParameterf(Ht,Qt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(Ut.anisotropy,Mt.getMaxAnisotropy())),yt.get(Ut).__currentAnisotropy=Ut.anisotropy}}}function vi(Ht,Ut){let Qt=!1;if(Ht.__webglInit===void 0)Ht.__webglInit=!0,Ut.addEventListener("dispose",Wt);let cn=Ut.source,fn=It.get(cn);if(fn===void 0)fn={},It.set(cn,fn);let an=nn(Ut);if(an!==Ht.__cacheKey){if(fn[an]===void 0)fn[an]={texture:_t.createTexture(),usedTimes:0},bt.memory.textures++,Qt=!0;fn[an].usedTimes++;let In=fn[Ht.__cacheKey];if(In!==void 0){if(fn[Ht.__cacheKey].usedTimes--,In.usedTimes===0)zt(Ut)}Ht.__cacheKey=an,Ht.__webglTexture=fn[an].texture}return Qt}function si(Ht,Ut,Qt){return Math.floor(Math.floor(Ht/Qt)/Ut)}function hn(Ht,Ut,Qt,cn){let an=Ht.updateRanges;if(an.length===0)vt.texSubImage2D(_t.TEXTURE_2D,0,0,0,Ut.width,Ut.height,Qt,cn,Ut.data);else{an.sort((_n,An)=>_n.start-An.start);let In=0;for(let _n=1;_n<an.length;_n++){let An=an[In],On=an[_n],Bn=An.start+An.count,wn=si(On.start,Ut.width,4),ti=si(An.start,Ut.width,4);if(On.start<=Bn+1&&wn===ti&&si(On.start+On.count-1,Ut.width,4)===wn)An.count=Math.max(An.count,On.start+On.count-An.start);else++In,an[In]=On}an.length=In+1;let xn=_t.getParameter(_t.UNPACK_ROW_LENGTH),Nn=_t.getParameter(_t.UNPACK_SKIP_PIXELS),Wn=_t.getParameter(_t.UNPACK_SKIP_ROWS);_t.pixelStorei(_t.UNPACK_ROW_LENGTH,Ut.width);for(let _n=0,An=an.length;_n<An;_n++){let On=an[_n],Bn=Math.floor(On.start/4),wn=Math.ceil(On.count/4),ti=Bn%Ut.width,Zt=Math.floor(Bn/Ut.width),En=wn,yn=1;_t.pixelStorei(_t.UNPACK_SKIP_PIXELS,ti),_t.pixelStorei(_t.UNPACK_SKIP_ROWS,Zt),vt.texSubImage2D(_t.TEXTURE_2D,0,ti,Zt,En,1,Qt,cn,Ut.data)}Ht.clearUpdateRanges(),_t.pixelStorei(_t.UNPACK_ROW_LENGTH,xn),_t.pixelStorei(_t.UNPACK_SKIP_PIXELS,Nn),_t.pixelStorei(_t.UNPACK_SKIP_ROWS,Wn)}}function Sn(Ht,Ut,Qt){let cn=_t.TEXTURE_2D;if(Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)cn=_t.TEXTURE_2D_ARRAY;if(Ut.isData3DTexture)cn=_t.TEXTURE_3D;let fn=vi(Ht,Ut),an=Ut.source;vt.bindTexture(cn,Ht.__webglTexture,_t.TEXTURE0+Qt);let In=yt.get(an);if(an.version!==In.__version||fn===!0){vt.activeTexture(_t.TEXTURE0+Qt);let xn=l.getPrimaries(l.workingColorSpace),Nn=Ut.colorSpace===W?null:l.getPrimaries(Ut.colorSpace),Wn=Ut.colorSpace===W||xn===Nn?_t.NONE:_t.BROWSER_DEFAULT_WEBGL;_t.pixelStorei(_t.UNPACK_FLIP_Y_WEBGL,Ut.flipY),_t.pixelStorei(_t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Ut.premultiplyAlpha),_t.pixelStorei(_t.UNPACK_ALIGNMENT,Ut.unpackAlignment),_t.pixelStorei(_t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wn);let _n=Bt(Ut.image,!1,Mt.maxTextureSize);_n=Ti(Ut,_n);let An=St.convert(Ut.format,Ut.colorSpace),On=St.convert(Ut.type),Bn=Ot(Ut.internalFormat,An,On,Ut.colorSpace,Ut.isVideoTexture);ii(cn,Ut);let wn,ti=Ut.mipmaps,Zt=Ut.isVideoTexture!==!0,En=In.__version===void 0||fn===!0,yn=an.dataReady,Pn=Jt(Ut,_n);if(Ut.isDepthTexture){if(Bn=Vt(Ut.format===Ir,Ut.type),En)if(Zt)vt.texStorage2D(_t.TEXTURE_2D,1,Bn,_n.width,_n.height);else vt.texImage2D(_t.TEXTURE_2D,0,Bn,_n.width,_n.height,0,An,On,null)}else if(Ut.isDataTexture)if(ti.length>0){if(Zt&&En)vt.texStorage2D(_t.TEXTURE_2D,Pn,Bn,ti[0].width,ti[0].height);for(let pn=0,un=ti.length;pn<un;pn++)if(wn=ti[pn],Zt){if(yn)vt.texSubImage2D(_t.TEXTURE_2D,pn,0,0,wn.width,wn.height,An,On,wn.data)}else vt.texImage2D(_t.TEXTURE_2D,pn,Bn,wn.width,wn.height,0,An,On,wn.data);Ut.generateMipmaps=!1}else if(Zt){if(En)vt.texStorage2D(_t.TEXTURE_2D,Pn,Bn,_n.width,_n.height);if(yn)hn(Ut,_n,An,On)}else vt.texImage2D(_t.TEXTURE_2D,0,Bn,_n.width,_n.height,0,An,On,_n.data);else if(Ut.isCompressedTexture)if(Ut.isCompressedArrayTexture){if(Zt&&En)vt.texStorage3D(_t.TEXTURE_2D_ARRAY,Pn,Bn,ti[0].width,ti[0].height,_n.depth);for(let pn=0,un=ti.length;pn<un;pn++)if(wn=ti[pn],Ut.format!==I)if(An!==null)if(Zt){if(yn)if(Ut.layerUpdates.size>0){let Dn=ll(wn.width,wn.height,Ut.format,Ut.type);for(let $n of Ut.layerUpdates){let hi=wn.data.subarray($n*Dn/wn.data.BYTES_PER_ELEMENT,($n+1)*Dn/wn.data.BYTES_PER_ELEMENT);vt.compressedTexSubImage3D(_t.TEXTURE_2D_ARRAY,pn,0,0,$n,wn.width,wn.height,1,An,hi)}Ut.clearLayerUpdates()}else vt.compressedTexSubImage3D(_t.TEXTURE_2D_ARRAY,pn,0,0,0,wn.width,wn.height,_n.depth,An,wn.data)}else vt.compressedTexImage3D(_t.TEXTURE_2D_ARRAY,pn,Bn,wn.width,wn.height,_n.depth,0,wn.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Zt){if(yn)vt.texSubImage3D(_t.TEXTURE_2D_ARRAY,pn,0,0,0,wn.width,wn.height,_n.depth,An,On,wn.data)}else vt.texImage3D(_t.TEXTURE_2D_ARRAY,pn,Bn,wn.width,wn.height,_n.depth,0,An,On,wn.data)}else{if(Zt&&En)vt.texStorage2D(_t.TEXTURE_2D,Pn,Bn,ti[0].width,ti[0].height);for(let pn=0,un=ti.length;pn<un;pn++)if(wn=ti[pn],Ut.format!==I)if(An!==null)if(Zt){if(yn)vt.compressedTexSubImage2D(_t.TEXTURE_2D,pn,0,0,wn.width,wn.height,An,wn.data)}else vt.compressedTexImage2D(_t.TEXTURE_2D,pn,Bn,wn.width,wn.height,0,wn.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Zt){if(yn)vt.texSubImage2D(_t.TEXTURE_2D,pn,0,0,wn.width,wn.height,An,On,wn.data)}else vt.texImage2D(_t.TEXTURE_2D,pn,Bn,wn.width,wn.height,0,An,On,wn.data)}else if(Ut.isDataArrayTexture)if(Zt){if(En)vt.texStorage3D(_t.TEXTURE_2D_ARRAY,Pn,Bn,_n.width,_n.height,_n.depth);if(yn)if(Ut.layerUpdates.size>0){let pn=ll(_n.width,_n.height,Ut.format,Ut.type);for(let un of Ut.layerUpdates){let Dn=_n.data.subarray(un*pn/_n.data.BYTES_PER_ELEMENT,(un+1)*pn/_n.data.BYTES_PER_ELEMENT);vt.texSubImage3D(_t.TEXTURE_2D_ARRAY,0,0,0,un,_n.width,_n.height,1,An,On,Dn)}Ut.clearLayerUpdates()}else vt.texSubImage3D(_t.TEXTURE_2D_ARRAY,0,0,0,0,_n.width,_n.height,_n.depth,An,On,_n.data)}else vt.texImage3D(_t.TEXTURE_2D_ARRAY,0,Bn,_n.width,_n.height,_n.depth,0,An,On,_n.data);else if(Ut.isData3DTexture)if(Zt){if(En)vt.texStorage3D(_t.TEXTURE_3D,Pn,Bn,_n.width,_n.height,_n.depth);if(yn)vt.texSubImage3D(_t.TEXTURE_3D,0,0,0,0,_n.width,_n.height,_n.depth,An,On,_n.data)}else vt.texImage3D(_t.TEXTURE_3D,0,Bn,_n.width,_n.height,_n.depth,0,An,On,_n.data);else if(Ut.isFramebufferTexture){if(En)if(Zt)vt.texStorage2D(_t.TEXTURE_2D,Pn,Bn,_n.width,_n.height);else{let pn=_n.width,un=_n.height;for(let Dn=0;Dn<Pn;Dn++)vt.texImage2D(_t.TEXTURE_2D,Dn,Bn,pn,un,0,An,On,null),pn>>=1,un>>=1}}else if(ti.length>0){if(Zt&&En){let pn=yi(ti[0]);vt.texStorage2D(_t.TEXTURE_2D,Pn,Bn,pn.width,pn.height)}for(let pn=0,un=ti.length;pn<un;pn++)if(wn=ti[pn],Zt){if(yn)vt.texSubImage2D(_t.TEXTURE_2D,pn,0,0,An,On,wn)}else vt.texImage2D(_t.TEXTURE_2D,pn,Bn,An,On,wn);Ut.generateMipmaps=!1}else if(Zt){if(En){let pn=yi(_n);vt.texStorage2D(_t.TEXTURE_2D,Pn,Bn,pn.width,pn.height)}if(yn)vt.texSubImage2D(_t.TEXTURE_2D,0,0,0,An,On,_n)}else vt.texImage2D(_t.TEXTURE_2D,0,Bn,An,On,_n);if(Lt(Ut))Pt(cn);if(In.__version=an.version,Ut.onUpdate)Ut.onUpdate(Ut)}Ht.__version=Ut.version}function vn(Ht,Ut,Qt){if(Ut.image.length!==6)return;let cn=vi(Ht,Ut),fn=Ut.source;vt.bindTexture(_t.TEXTURE_CUBE_MAP,Ht.__webglTexture,_t.TEXTURE0+Qt);let an=yt.get(fn);if(fn.version!==an.__version||cn===!0){vt.activeTexture(_t.TEXTURE0+Qt);let In=l.getPrimaries(l.workingColorSpace),xn=Ut.colorSpace===W?null:l.getPrimaries(Ut.colorSpace),Nn=Ut.colorSpace===W||In===xn?_t.NONE:_t.BROWSER_DEFAULT_WEBGL;_t.pixelStorei(_t.UNPACK_FLIP_Y_WEBGL,Ut.flipY),_t.pixelStorei(_t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Ut.premultiplyAlpha),_t.pixelStorei(_t.UNPACK_ALIGNMENT,Ut.unpackAlignment),_t.pixelStorei(_t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nn);let Wn=Ut.isCompressedTexture||Ut.image[0].isCompressedTexture,_n=Ut.image[0]&&Ut.image[0].isDataTexture,An=[];for(let un=0;un<6;un++){if(!Wn&&!_n)An[un]=Bt(Ut.image[un],!0,Mt.maxCubemapSize);else An[un]=_n?Ut.image[un].image:Ut.image[un];An[un]=Ti(Ut,An[un])}let On=An[0],Bn=St.convert(Ut.format,Ut.colorSpace),wn=St.convert(Ut.type),ti=Ot(Ut.internalFormat,Bn,wn,Ut.colorSpace),Zt=Ut.isVideoTexture!==!0,En=an.__version===void 0||cn===!0,yn=fn.dataReady,Pn=Jt(Ut,On);ii(_t.TEXTURE_CUBE_MAP,Ut);let pn;if(Wn){if(Zt&&En)vt.texStorage2D(_t.TEXTURE_CUBE_MAP,Pn,ti,On.width,On.height);for(let un=0;un<6;un++){pn=An[un].mipmaps;for(let Dn=0;Dn<pn.length;Dn++){let $n=pn[Dn];if(Ut.format!==I)if(Bn!==null)if(Zt){if(yn)vt.compressedTexSubImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X+un,Dn,0,0,$n.width,$n.height,Bn,$n.data)}else vt.compressedTexImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X+un,Dn,ti,$n.width,$n.height,0,$n.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Zt){if(yn)vt.texSubImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X+un,Dn,0,0,$n.width,$n.height,Bn,wn,$n.data)}else vt.texImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X+un,Dn,ti,$n.width,$n.height,0,Bn,wn,$n.data)}}}else{if(pn=Ut.mipmaps,Zt&&En){if(pn.length>0)Pn++;let un=yi(An[0]);vt.texStorage2D(_t.TEXTURE_CUBE_MAP,Pn,ti,un.width,un.height)}for(let un=0;un<6;un++)if(_n){if(Zt){if(yn)vt.texSubImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X+un,0,0,0,An[un].width,An[un].height,Bn,wn,An[un].data)}else vt.texImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X+un,0,ti,An[un].width,An[un].height,0,Bn,wn,An[un].data);for(let Dn=0;Dn<pn.length;Dn++){let hi=pn[Dn].image[un].image;if(Zt){if(yn)vt.texSubImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X+un,Dn+1,0,0,hi.width,hi.height,Bn,wn,hi.data)}else vt.texImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X+un,Dn+1,ti,hi.width,hi.height,0,Bn,wn,hi.data)}}else{if(Zt){if(yn)vt.texSubImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X+un,0,0,0,Bn,wn,An[un])}else vt.texImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X+un,0,ti,Bn,wn,An[un]);for(let Dn=0;Dn<pn.length;Dn++){let $n=pn[Dn];if(Zt){if(yn)vt.texSubImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X+un,Dn+1,0,0,Bn,wn,$n.image[un])}else vt.texImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X+un,Dn+1,ti,Bn,wn,$n.image[un])}}}if(Lt(Ut))Pt(_t.TEXTURE_CUBE_MAP);if(an.__version=fn.version,Ut.onUpdate)Ut.onUpdate(Ut)}Ht.__version=Ut.version}function Fn(Ht,Ut,Qt,cn,fn,an){let In=St.convert(Qt.format,Qt.colorSpace),xn=St.convert(Qt.type),Nn=Ot(Qt.internalFormat,In,xn,Qt.colorSpace),Wn=yt.get(Ut),_n=yt.get(Qt);if(_n.__renderTarget=Ut,!Wn.__hasExternalTextures){let An=Math.max(1,Ut.width>>an),On=Math.max(1,Ut.height>>an);if(fn===_t.TEXTURE_3D||fn===_t.TEXTURE_2D_ARRAY)vt.texImage3D(fn,an,Nn,An,On,Ut.depth,0,In,xn,null);else vt.texImage2D(fn,an,Nn,An,On,0,In,xn,null)}if(vt.bindFramebuffer(_t.FRAMEBUFFER,Ht),Gn(Ut))Et.framebufferTexture2DMultisampleEXT(_t.FRAMEBUFFER,cn,fn,_n.__webglTexture,0,zn(Ut));else if(fn===_t.TEXTURE_2D||fn>=_t.TEXTURE_CUBE_MAP_POSITIVE_X&&fn<=_t.TEXTURE_CUBE_MAP_NEGATIVE_Z)_t.framebufferTexture2D(_t.FRAMEBUFFER,cn,fn,_n.__webglTexture,an);vt.bindFramebuffer(_t.FRAMEBUFFER,null)}function Zn(Ht,Ut,Qt){if(_t.bindRenderbuffer(_t.RENDERBUFFER,Ht),Ut.depthBuffer){let cn=Ut.depthTexture,fn=cn&&cn.isDepthTexture?cn.type:null,an=Vt(Ut.stencilBuffer,fn),In=Ut.stencilBuffer?_t.DEPTH_STENCIL_ATTACHMENT:_t.DEPTH_ATTACHMENT,xn=zn(Ut);if(Gn(Ut))Et.renderbufferStorageMultisampleEXT(_t.RENDERBUFFER,xn,an,Ut.width,Ut.height);else if(Qt)_t.renderbufferStorageMultisample(_t.RENDERBUFFER,xn,an,Ut.width,Ut.height);else _t.renderbufferStorage(_t.RENDERBUFFER,an,Ut.width,Ut.height);_t.framebufferRenderbuffer(_t.FRAMEBUFFER,In,_t.RENDERBUFFER,Ht)}else{let cn=Ut.textures;for(let fn=0;fn<cn.length;fn++){let an=cn[fn],In=St.convert(an.format,an.colorSpace),xn=St.convert(an.type),Nn=Ot(an.internalFormat,In,xn,an.colorSpace),Wn=zn(Ut);if(Qt&&Gn(Ut)===!1)_t.renderbufferStorageMultisample(_t.RENDERBUFFER,Wn,Nn,Ut.width,Ut.height);else if(Gn(Ut))Et.renderbufferStorageMultisampleEXT(_t.RENDERBUFFER,Wn,Nn,Ut.width,Ut.height);else _t.renderbufferStorage(_t.RENDERBUFFER,Nn,Ut.width,Ut.height)}}_t.bindRenderbuffer(_t.RENDERBUFFER,null)}function Jn(Ht,Ut){if(Ut&&Ut.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(vt.bindFramebuffer(_t.FRAMEBUFFER,Ht),!(Ut.depthTexture&&Ut.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let cn=yt.get(Ut.depthTexture);if(cn.__renderTarget=Ut,!cn.__webglTexture||Ut.depthTexture.image.width!==Ut.width||Ut.depthTexture.image.height!==Ut.height)Ut.depthTexture.image.width=Ut.width,Ut.depthTexture.image.height=Ut.height,Ut.depthTexture.needsUpdate=!0;dn(Ut.depthTexture,0);let fn=cn.__webglTexture,an=zn(Ut);if(Ut.depthTexture.format===Sa)if(Gn(Ut))Et.framebufferTexture2DMultisampleEXT(_t.FRAMEBUFFER,_t.DEPTH_ATTACHMENT,_t.TEXTURE_2D,fn,0,an);else _t.framebufferTexture2D(_t.FRAMEBUFFER,_t.DEPTH_ATTACHMENT,_t.TEXTURE_2D,fn,0);else if(Ut.depthTexture.format===Ir)if(Gn(Ut))Et.framebufferTexture2DMultisampleEXT(_t.FRAMEBUFFER,_t.DEPTH_STENCIL_ATTACHMENT,_t.TEXTURE_2D,fn,0,an);else _t.framebufferTexture2D(_t.FRAMEBUFFER,_t.DEPTH_STENCIL_ATTACHMENT,_t.TEXTURE_2D,fn,0);else throw Error("Unknown depthTexture format")}function Ei(Ht){let Ut=yt.get(Ht),Qt=Ht.isWebGLCubeRenderTarget===!0;if(Ut.__boundDepthTexture!==Ht.depthTexture){let cn=Ht.depthTexture;if(Ut.__depthDisposeCallback)Ut.__depthDisposeCallback();if(cn){let fn=()=>{delete Ut.__boundDepthTexture,delete Ut.__depthDisposeCallback,cn.removeEventListener("dispose",fn)};cn.addEventListener("dispose",fn),Ut.__depthDisposeCallback=fn}Ut.__boundDepthTexture=cn}if(Ht.depthTexture&&!Ut.__autoAllocateDepthBuffer){if(Qt)throw Error("target.depthTexture not supported in Cube render targets");let cn=Ht.texture.mipmaps;if(cn&&cn.length>0)Jn(Ut.__webglFramebuffer[0],Ht);else Jn(Ut.__webglFramebuffer,Ht)}else if(Qt){Ut.__webglDepthbuffer=[];for(let cn=0;cn<6;cn++)if(vt.bindFramebuffer(_t.FRAMEBUFFER,Ut.__webglFramebuffer[cn]),Ut.__webglDepthbuffer[cn]===void 0)Ut.__webglDepthbuffer[cn]=_t.createRenderbuffer(),Zn(Ut.__webglDepthbuffer[cn],Ht,!1);else{let fn=Ht.stencilBuffer?_t.DEPTH_STENCIL_ATTACHMENT:_t.DEPTH_ATTACHMENT,an=Ut.__webglDepthbuffer[cn];_t.bindRenderbuffer(_t.RENDERBUFFER,an),_t.framebufferRenderbuffer(_t.FRAMEBUFFER,fn,_t.RENDERBUFFER,an)}}else{let cn=Ht.texture.mipmaps;if(cn&&cn.length>0)vt.bindFramebuffer(_t.FRAMEBUFFER,Ut.__webglFramebuffer[0]);else vt.bindFramebuffer(_t.FRAMEBUFFER,Ut.__webglFramebuffer);if(Ut.__webglDepthbuffer===void 0)Ut.__webglDepthbuffer=_t.createRenderbuffer(),Zn(Ut.__webglDepthbuffer,Ht,!1);else{let fn=Ht.stencilBuffer?_t.DEPTH_STENCIL_ATTACHMENT:_t.DEPTH_ATTACHMENT,an=Ut.__webglDepthbuffer;_t.bindRenderbuffer(_t.RENDERBUFFER,an),_t.framebufferRenderbuffer(_t.FRAMEBUFFER,fn,_t.RENDERBUFFER,an)}}vt.bindFramebuffer(_t.FRAMEBUFFER,null)}function Yt(Ht,Ut,Qt){let cn=yt.get(Ht);if(Ut!==void 0)Fn(cn.__webglFramebuffer,Ht,Ht.texture,_t.COLOR_ATTACHMENT0,_t.TEXTURE_2D,0);if(Qt!==void 0)Ei(Ht)}function pi(Ht){let Ut=Ht.texture,Qt=yt.get(Ht),cn=yt.get(Ut);Ht.addEventListener("dispose",Xt);let fn=Ht.textures,an=Ht.isWebGLCubeRenderTarget===!0,In=fn.length>1;if(!In){if(cn.__webglTexture===void 0)cn.__webglTexture=_t.createTexture();cn.__version=Ut.version,bt.memory.textures++}if(an){Qt.__webglFramebuffer=[];for(let xn=0;xn<6;xn++)if(Ut.mipmaps&&Ut.mipmaps.length>0){Qt.__webglFramebuffer[xn]=[];for(let Nn=0;Nn<Ut.mipmaps.length;Nn++)Qt.__webglFramebuffer[xn][Nn]=_t.createFramebuffer()}else Qt.__webglFramebuffer[xn]=_t.createFramebuffer()}else{if(Ut.mipmaps&&Ut.mipmaps.length>0){Qt.__webglFramebuffer=[];for(let xn=0;xn<Ut.mipmaps.length;xn++)Qt.__webglFramebuffer[xn]=_t.createFramebuffer()}else Qt.__webglFramebuffer=_t.createFramebuffer();if(In)for(let xn=0,Nn=fn.length;xn<Nn;xn++){let Wn=yt.get(fn[xn]);if(Wn.__webglTexture===void 0)Wn.__webglTexture=_t.createTexture(),bt.memory.textures++}if(Ht.samples>0&&Gn(Ht)===!1){Qt.__webglMultisampledFramebuffer=_t.createFramebuffer(),Qt.__webglColorRenderbuffer=[],vt.bindFramebuffer(_t.FRAMEBUFFER,Qt.__webglMultisampledFramebuffer);for(let xn=0;xn<fn.length;xn++){let Nn=fn[xn];Qt.__webglColorRenderbuffer[xn]=_t.createRenderbuffer(),_t.bindRenderbuffer(_t.RENDERBUFFER,Qt.__webglColorRenderbuffer[xn]);let Wn=St.convert(Nn.format,Nn.colorSpace),_n=St.convert(Nn.type),An=Ot(Nn.internalFormat,Wn,_n,Nn.colorSpace,Ht.isXRRenderTarget===!0),On=zn(Ht);_t.renderbufferStorageMultisample(_t.RENDERBUFFER,On,An,Ht.width,Ht.height),_t.framebufferRenderbuffer(_t.FRAMEBUFFER,_t.COLOR_ATTACHMENT0+xn,_t.RENDERBUFFER,Qt.__webglColorRenderbuffer[xn])}if(_t.bindRenderbuffer(_t.RENDERBUFFER,null),Ht.depthBuffer)Qt.__webglDepthRenderbuffer=_t.createRenderbuffer(),Zn(Qt.__webglDepthRenderbuffer,Ht,!0);vt.bindFramebuffer(_t.FRAMEBUFFER,null)}}if(an){vt.bindTexture(_t.TEXTURE_CUBE_MAP,cn.__webglTexture),ii(_t.TEXTURE_CUBE_MAP,Ut);for(let xn=0;xn<6;xn++)if(Ut.mipmaps&&Ut.mipmaps.length>0)for(let Nn=0;Nn<Ut.mipmaps.length;Nn++)Fn(Qt.__webglFramebuffer[xn][Nn],Ht,Ut,_t.COLOR_ATTACHMENT0,_t.TEXTURE_CUBE_MAP_POSITIVE_X+xn,Nn);else Fn(Qt.__webglFramebuffer[xn],Ht,Ut,_t.COLOR_ATTACHMENT0,_t.TEXTURE_CUBE_MAP_POSITIVE_X+xn,0);if(Lt(Ut))Pt(_t.TEXTURE_CUBE_MAP);vt.unbindTexture()}else if(In){for(let xn=0,Nn=fn.length;xn<Nn;xn++){let Wn=fn[xn],_n=yt.get(Wn),An=_t.TEXTURE_2D;if(Ht.isWebGL3DRenderTarget||Ht.isWebGLArrayRenderTarget)An=Ht.isWebGL3DRenderTarget?_t.TEXTURE_3D:_t.TEXTURE_2D_ARRAY;if(vt.bindTexture(An,_n.__webglTexture),ii(An,Wn),Fn(Qt.__webglFramebuffer,Ht,Wn,_t.COLOR_ATTACHMENT0+xn,An,0),Lt(Wn))Pt(An)}vt.unbindTexture()}else{let xn=_t.TEXTURE_2D;if(Ht.isWebGL3DRenderTarget||Ht.isWebGLArrayRenderTarget)xn=Ht.isWebGL3DRenderTarget?_t.TEXTURE_3D:_t.TEXTURE_2D_ARRAY;if(vt.bindTexture(xn,cn.__webglTexture),ii(xn,Ut),Ut.mipmaps&&Ut.mipmaps.length>0)for(let Nn=0;Nn<Ut.mipmaps.length;Nn++)Fn(Qt.__webglFramebuffer[Nn],Ht,Ut,_t.COLOR_ATTACHMENT0,xn,Nn);else Fn(Qt.__webglFramebuffer,Ht,Ut,_t.COLOR_ATTACHMENT0,xn,0);if(Lt(Ut))Pt(xn);vt.unbindTexture()}if(Ht.depthBuffer)Ei(Ht)}function Kn(Ht){let Ut=Ht.textures;for(let Qt=0,cn=Ut.length;Qt<cn;Qt++){let fn=Ut[Qt];if(Lt(fn)){let an=Gt(Ht),In=yt.get(fn).__webglTexture;vt.bindTexture(an,In),Pt(an),vt.unbindTexture()}}}let Yn=[],Un=[];function mi(Ht){if(Ht.samples>0){if(Gn(Ht)===!1){let{textures:Ut,width:Qt,height:cn}=Ht,fn=_t.COLOR_BUFFER_BIT,an=Ht.stencilBuffer?_t.DEPTH_STENCIL_ATTACHMENT:_t.DEPTH_ATTACHMENT,In=yt.get(Ht),xn=Ut.length>1;if(xn)for(let Wn=0;Wn<Ut.length;Wn++)vt.bindFramebuffer(_t.FRAMEBUFFER,In.__webglMultisampledFramebuffer),_t.framebufferRenderbuffer(_t.FRAMEBUFFER,_t.COLOR_ATTACHMENT0+Wn,_t.RENDERBUFFER,null),vt.bindFramebuffer(_t.FRAMEBUFFER,In.__webglFramebuffer),_t.framebufferTexture2D(_t.DRAW_FRAMEBUFFER,_t.COLOR_ATTACHMENT0+Wn,_t.TEXTURE_2D,null,0);vt.bindFramebuffer(_t.READ_FRAMEBUFFER,In.__webglMultisampledFramebuffer);let Nn=Ht.texture.mipmaps;if(Nn&&Nn.length>0)vt.bindFramebuffer(_t.DRAW_FRAMEBUFFER,In.__webglFramebuffer[0]);else vt.bindFramebuffer(_t.DRAW_FRAMEBUFFER,In.__webglFramebuffer);for(let Wn=0;Wn<Ut.length;Wn++){if(Ht.resolveDepthBuffer){if(Ht.depthBuffer)fn|=_t.DEPTH_BUFFER_BIT;if(Ht.stencilBuffer&&Ht.resolveStencilBuffer)fn|=_t.STENCIL_BUFFER_BIT}if(xn){_t.framebufferRenderbuffer(_t.READ_FRAMEBUFFER,_t.COLOR_ATTACHMENT0,_t.RENDERBUFFER,In.__webglColorRenderbuffer[Wn]);let _n=yt.get(Ut[Wn]).__webglTexture;_t.framebufferTexture2D(_t.DRAW_FRAMEBUFFER,_t.COLOR_ATTACHMENT0,_t.TEXTURE_2D,_n,0)}if(_t.blitFramebuffer(0,0,Qt,cn,0,0,Qt,cn,fn,_t.NEAREST),Tt===!0){if(Yn.length=0,Un.length=0,Yn.push(_t.COLOR_ATTACHMENT0+Wn),Ht.depthBuffer&&Ht.resolveDepthBuffer===!1)Yn.push(an),Un.push(an),_t.invalidateFramebuffer(_t.DRAW_FRAMEBUFFER,Un);_t.invalidateFramebuffer(_t.READ_FRAMEBUFFER,Yn)}}if(vt.bindFramebuffer(_t.READ_FRAMEBUFFER,null),vt.bindFramebuffer(_t.DRAW_FRAMEBUFFER,null),xn)for(let Wn=0;Wn<Ut.length;Wn++){vt.bindFramebuffer(_t.FRAMEBUFFER,In.__webglMultisampledFramebuffer),_t.framebufferRenderbuffer(_t.FRAMEBUFFER,_t.COLOR_ATTACHMENT0+Wn,_t.RENDERBUFFER,In.__webglColorRenderbuffer[Wn]);let _n=yt.get(Ut[Wn]).__webglTexture;vt.bindFramebuffer(_t.FRAMEBUFFER,In.__webglFramebuffer),_t.framebufferTexture2D(_t.DRAW_FRAMEBUFFER,_t.COLOR_ATTACHMENT0+Wn,_t.TEXTURE_2D,_n,0)}vt.bindFramebuffer(_t.DRAW_FRAMEBUFFER,In.__webglMultisampledFramebuffer)}else if(Ht.depthBuffer&&Ht.resolveDepthBuffer===!1&&Tt){let Ut=Ht.stencilBuffer?_t.DEPTH_STENCIL_ATTACHMENT:_t.DEPTH_ATTACHMENT;_t.invalidateFramebuffer(_t.DRAW_FRAMEBUFFER,[Ut])}}}function zn(Ht){return Math.min(Mt.maxSamples,Ht.samples)}function Gn(Ht){let Ut=yt.get(Ht);return Ht.samples>0&&xt.has("WEBGL_multisampled_render_to_texture")===!0&&Ut.__useRenderToTexture!==!1}function wi(Ht){let Ut=bt.render.frame;if(Rt.get(Ht)!==Ut)Rt.set(Ht,Ut),Ht.update()}function Ti(Ht,Ut){let{colorSpace:Qt,format:cn,type:fn}=Ht;if(Ht.isCompressedTexture===!0||Ht.isVideoTexture===!0)return Ut;if(Qt!==w&&Qt!==W)if(l.getTransfer(Qt)===di){if(cn!==I||fn!==c)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",Qt);return Ut}function yi(Ht){if(typeof HTMLImageElement<"u"&&Ht instanceof HTMLImageElement)wt.width=Ht.naturalWidth||Ht.width,wt.height=Ht.naturalHeight||Ht.height;else if(typeof VideoFrame<"u"&&Ht instanceof VideoFrame)wt.width=Ht.displayWidth,wt.height=Ht.displayHeight;else wt.width=Ht.width,wt.height=Ht.height;return wt}this.allocateTextureUnit=on,this.resetTextureUnits=sn,this.setTexture2D=dn,this.setTexture2DArray=ln,this.setTexture3D=mn,this.setTextureCube=rn,this.rebindTextures=Yt,this.setupRenderTarget=pi,this.updateRenderTargetMipmap=Kn,this.updateMultisampleRenderTarget=mi,this.setupDepthRenderbuffer=Ei,this.setupFrameBufferTexture=Fn,this.useMultisampledRTT=Gn}function bg(_t,xt){function vt(yt,Mt=W){let St,bt=l.getTransfer(Mt);if(yt===c)return _t.UNSIGNED_BYTE;if(yt===Mo)return _t.UNSIGNED_SHORT_4_4_4_4;if(yt===So)return _t.UNSIGNED_SHORT_5_5_5_1;if(yt===Ne)return _t.UNSIGNED_INT_5_9_9_9_REV;if(yt===Fe)return _t.UNSIGNED_INT_10F_11F_11F_REV;if(yt===kc)return _t.BYTE;if(yt===Hc)return _t.SHORT;if(yt===Cr)return _t.UNSIGNED_SHORT;if(yt===yo)return _t.INT;if(yt===or)return _t.UNSIGNED_INT;if(yt===_)return _t.FLOAT;if(yt===C)return _t.HALF_FLOAT;if(yt===Gc)return _t.ALPHA;if(yt===we)return _t.RGB;if(yt===I)return _t.RGBA;if(yt===Sa)return _t.DEPTH_COMPONENT;if(yt===Ir)return _t.DEPTH_STENCIL;if(yt===te)return _t.RED;if(yt===bo)return _t.RED_INTEGER;if(yt===ne)return _t.RG;if(yt===Eo)return _t.RG_INTEGER;if(yt===To)return _t.RGBA_INTEGER;if(yt===de||yt===ie||yt===he||yt===Se)if(bt===di)if(St=xt.get("WEBGL_compressed_texture_s3tc_srgb"),St!==null){if(yt===de)return St.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(yt===ie)return St.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(yt===he)return St.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(yt===Se)return St.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(St=xt.get("WEBGL_compressed_texture_s3tc"),St!==null){if(yt===de)return St.COMPRESSED_RGB_S3TC_DXT1_EXT;if(yt===ie)return St.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(yt===he)return St.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(yt===Se)return St.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(yt===Oe||yt===Ao||yt===ue||yt===xe)if(St=xt.get("WEBGL_compressed_texture_pvrtc"),St!==null){if(yt===Oe)return St.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(yt===Ao)return St.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(yt===ue)return St.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(yt===xe)return St.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(yt===Ue||yt===_e||yt===Ce)if(St=xt.get("WEBGL_compressed_texture_etc"),St!==null){if(yt===Ue||yt===_e)return bt===di?St.COMPRESSED_SRGB8_ETC2:St.COMPRESSED_RGB8_ETC2;if(yt===Ce)return bt===di?St.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:St.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(yt===se||yt===wo||yt===Ro||yt===Co||yt===pe||yt===Io||yt===Po||yt===Lo||yt===Do||yt===Uo||yt===No||yt===Fo||yt===Oo||yt===Bo)if(St=xt.get("WEBGL_compressed_texture_astc"),St!==null){if(yt===se)return bt===di?St.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:St.COMPRESSED_RGBA_ASTC_4x4_KHR;if(yt===wo)return bt===di?St.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:St.COMPRESSED_RGBA_ASTC_5x4_KHR;if(yt===Ro)return bt===di?St.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:St.COMPRESSED_RGBA_ASTC_5x5_KHR;if(yt===Co)return bt===di?St.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:St.COMPRESSED_RGBA_ASTC_6x5_KHR;if(yt===pe)return bt===di?St.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:St.COMPRESSED_RGBA_ASTC_6x6_KHR;if(yt===Io)return bt===di?St.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:St.COMPRESSED_RGBA_ASTC_8x5_KHR;if(yt===Po)return bt===di?St.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:St.COMPRESSED_RGBA_ASTC_8x6_KHR;if(yt===Lo)return bt===di?St.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:St.COMPRESSED_RGBA_ASTC_8x8_KHR;if(yt===Do)return bt===di?St.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:St.COMPRESSED_RGBA_ASTC_10x5_KHR;if(yt===Uo)return bt===di?St.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:St.COMPRESSED_RGBA_ASTC_10x6_KHR;if(yt===No)return bt===di?St.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:St.COMPRESSED_RGBA_ASTC_10x8_KHR;if(yt===Fo)return bt===di?St.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:St.COMPRESSED_RGBA_ASTC_10x10_KHR;if(yt===Oo)return bt===di?St.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:St.COMPRESSED_RGBA_ASTC_12x10_KHR;if(yt===Bo)return bt===di?St.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:St.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(yt===fe||yt===zo||yt===Ge)if(St=xt.get("EXT_texture_compression_bptc"),St!==null){if(yt===fe)return bt===di?St.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:St.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(yt===zo)return St.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(yt===Ge)return St.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(yt===He||yt===ze||yt===Qe||yt===$e)if(St=xt.get("EXT_texture_compression_rgtc"),St!==null){if(yt===He)return St.COMPRESSED_RED_RGTC1_EXT;if(yt===ze)return St.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(yt===Qe)return St.COMPRESSED_RED_GREEN_RGTC2_EXT;if(yt===$e)return St.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(yt===lr)return _t.UNSIGNED_INT_24_8;return _t[yt]!==void 0?_t[yt]:null}return{convert:vt}}var Eg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tg=`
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

}`;class Wh{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(_t,xt){if(this.texture===null){let vt=new Ca(_t.texture);if(_t.depthNear!==xt.depthNear||_t.depthFar!==xt.depthFar)this.depthNear=_t.depthNear,this.depthFar=_t.depthFar;this.texture=vt}}getMesh(_t){if(this.texture!==null){if(this.mesh===null){let xt=_t.cameras[0].viewport,vt=new ji({vertexShader:Eg,fragmentShader:Tg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:xt.z},depthHeight:{value:xt.w}}});this.mesh=new t(new b(20,20),vt)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Xh extends vs{constructor(_t,xt){super();let vt=this,yt=null,Mt=1,St=null,bt="local-floor",Et=1,Tt=null,wt=null,Rt=null,Ct=null,It=null,Dt=null,Ft=typeof XRWebGLBinding<"u",Bt=new Wh,Lt={},Pt=xt.getContextAttributes(),Gt=null,Ot=null,Vt=[],Jt=[],Wt=new i,Xt=null,jt=new S;jt.viewport=new ai;let zt=new S;zt.viewport=new ai;let kt=[jt,zt],qt=new rl,sn=null,on=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(hn){let Sn=Vt[hn];if(Sn===void 0)Sn=new Dr,Vt[hn]=Sn;return Sn.getTargetRaySpace()},this.getControllerGrip=function(hn){let Sn=Vt[hn];if(Sn===void 0)Sn=new Dr,Vt[hn]=Sn;return Sn.getGripSpace()},this.getHand=function(hn){let Sn=Vt[hn];if(Sn===void 0)Sn=new Dr,Vt[hn]=Sn;return Sn.getHandSpace()};function nn(hn){let Sn=Jt.indexOf(hn.inputSource);if(Sn===-1)return;let vn=Vt[Sn];if(vn!==void 0)vn.update(hn.inputSource,hn.frame,Tt||St),vn.dispatchEvent({type:hn.type,data:hn.inputSource})}function dn(){yt.removeEventListener("select",nn),yt.removeEventListener("selectstart",nn),yt.removeEventListener("selectend",nn),yt.removeEventListener("squeeze",nn),yt.removeEventListener("squeezestart",nn),yt.removeEventListener("squeezeend",nn),yt.removeEventListener("end",dn),yt.removeEventListener("inputsourceschange",ln);for(let hn=0;hn<Vt.length;hn++){let Sn=Jt[hn];if(Sn===null)continue;Jt[hn]=null,Vt[hn].disconnect(Sn)}sn=null,on=null,Bt.reset();for(let hn in Lt)delete Lt[hn];_t.setRenderTarget(Gt),It=null,Ct=null,Rt=null,yt=null,Ot=null,si.stop(),vt.isPresenting=!1,_t.setPixelRatio(Xt),_t.setSize(Wt.width,Wt.height,!1),vt.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(hn){if(Mt=hn,vt.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(hn){if(bt=hn,vt.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return Tt||St},this.setReferenceSpace=function(hn){Tt=hn},this.getBaseLayer=function(){return Ct!==null?Ct:It},this.getBinding=function(){if(Rt===null&&Ft)Rt=new XRWebGLBinding(yt,xt);return Rt},this.getFrame=function(){return Dt},this.getSession=function(){return yt},this.setSession=async function(hn){if(yt=hn,yt!==null){if(Gt=_t.getRenderTarget(),yt.addEventListener("select",nn),yt.addEventListener("selectstart",nn),yt.addEventListener("selectend",nn),yt.addEventListener("squeeze",nn),yt.addEventListener("squeezestart",nn),yt.addEventListener("squeezeend",nn),yt.addEventListener("end",dn),yt.addEventListener("inputsourceschange",ln),Pt.xrCompatible!==!0)await xt.makeXRCompatible();if(Xt=_t.getPixelRatio(),_t.getSize(Wt),!(Ft&&("createProjectionLayer"in XRWebGLBinding.prototype))){let vn={antialias:Pt.antialias,alpha:!0,depth:Pt.depth,stencil:Pt.stencil,framebufferScaleFactor:Mt};It=new XRWebGLLayer(yt,xt,vn),yt.updateRenderState({baseLayer:It}),_t.setPixelRatio(1),_t.setSize(It.framebufferWidth,It.framebufferHeight,!1),Ot=new us(It.framebufferWidth,It.framebufferHeight,{format:I,type:c,colorSpace:_t.outputColorSpace,stencilBuffer:Pt.stencil,resolveDepthBuffer:It.ignoreDepthValues===!1,resolveStencilBuffer:It.ignoreDepthValues===!1})}else{let vn=null,Fn=null,Zn=null;if(Pt.depth)Zn=Pt.stencil?xt.DEPTH24_STENCIL8:xt.DEPTH_COMPONENT24,vn=Pt.stencil?Ir:Sa,Fn=Pt.stencil?lr:or;let Jn={colorFormat:xt.RGBA8,depthFormat:Zn,scaleFactor:Mt};Rt=this.getBinding(),Ct=Rt.createProjectionLayer(Jn),yt.updateRenderState({layers:[Ct]}),_t.setPixelRatio(1),_t.setSize(Ct.textureWidth,Ct.textureHeight,!1),Ot=new us(Ct.textureWidth,Ct.textureHeight,{format:I,type:c,depthTexture:new Ra(Ct.textureWidth,Ct.textureHeight,Fn,void 0,void 0,void 0,void 0,void 0,void 0,vn),stencilBuffer:Pt.stencil,colorSpace:_t.outputColorSpace,samples:Pt.antialias?4:0,resolveDepthBuffer:Ct.ignoreDepthValues===!1,resolveStencilBuffer:Ct.ignoreDepthValues===!1})}Ot.isXRRenderTarget=!0,this.setFoveation(Et),Tt=null,St=await yt.requestReferenceSpace(bt),si.setContext(yt),si.start(),vt.isPresenting=!0,vt.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(yt!==null)return yt.environmentBlendMode},this.getDepthTexture=function(){return Bt.getDepthTexture()};function ln(hn){for(let Sn=0;Sn<hn.removed.length;Sn++){let vn=hn.removed[Sn],Fn=Jt.indexOf(vn);if(Fn>=0)Jt[Fn]=null,Vt[Fn].disconnect(vn)}for(let Sn=0;Sn<hn.added.length;Sn++){let vn=hn.added[Sn],Fn=Jt.indexOf(vn);if(Fn===-1){for(let Jn=0;Jn<Vt.length;Jn++)if(Jn>=Jt.length){Jt.push(vn),Fn=Jn;break}else if(Jt[Jn]===null){Jt[Jn]=vn,Fn=Jn;break}if(Fn===-1)break}let Zn=Vt[Fn];if(Zn)Zn.connect(vn)}}let mn=new e,rn=new e;function bn(hn,Sn,vn){mn.setFromMatrixPosition(Sn.matrixWorld),rn.setFromMatrixPosition(vn.matrixWorld);let Fn=mn.distanceTo(rn),Zn=Sn.projectionMatrix.elements,Jn=vn.projectionMatrix.elements,Ei=Zn[14]/(Zn[10]-1),Yt=Zn[14]/(Zn[10]+1),pi=(Zn[9]+1)/Zn[5],Kn=(Zn[9]-1)/Zn[5],Yn=(Zn[8]-1)/Zn[0],Un=(Jn[8]+1)/Jn[0],mi=Ei*Yn,zn=Ei*Un,Gn=Fn/(-Yn+Un),wi=Gn*-Yn;if(Sn.matrixWorld.decompose(hn.position,hn.quaternion,hn.scale),hn.translateX(wi),hn.translateZ(Gn),hn.matrixWorld.compose(hn.position,hn.quaternion,hn.scale),hn.matrixWorldInverse.copy(hn.matrixWorld).invert(),Zn[10]===-1)hn.projectionMatrix.copy(Sn.projectionMatrix),hn.projectionMatrixInverse.copy(Sn.projectionMatrixInverse);else{let Ti=Ei+Gn,yi=Yt+Gn,Ht=mi-wi,Ut=zn+(Fn-wi),Qt=pi*Yt/yi*Ti,cn=Kn*Yt/yi*Ti;hn.projectionMatrix.makePerspective(Ht,Ut,Qt,cn,Ti,yi),hn.projectionMatrixInverse.copy(hn.projectionMatrix).invert()}}function Rn(hn,Sn){if(Sn===null)hn.matrixWorld.copy(hn.matrix);else hn.matrixWorld.multiplyMatrices(Sn.matrixWorld,hn.matrix);hn.matrixWorldInverse.copy(hn.matrixWorld).invert()}this.updateCamera=function(hn){if(yt===null)return;let{near:Sn,far:vn}=hn;if(Bt.texture!==null){if(Bt.depthNear>0)Sn=Bt.depthNear;if(Bt.depthFar>0)vn=Bt.depthFar}if(qt.near=zt.near=jt.near=Sn,qt.far=zt.far=jt.far=vn,sn!==qt.near||on!==qt.far)yt.updateRenderState({depthNear:qt.near,depthFar:qt.far}),sn=qt.near,on=qt.far;qt.layers.mask=hn.layers.mask|6,jt.layers.mask=qt.layers.mask&3,zt.layers.mask=qt.layers.mask&5;let Fn=hn.parent,Zn=qt.cameras;Rn(qt,Fn);for(let Jn=0;Jn<Zn.length;Jn++)Rn(Zn[Jn],Fn);if(Zn.length===2)bn(qt,jt,zt);else qt.projectionMatrix.copy(jt.projectionMatrix);qn(hn,qt,Fn)};function qn(hn,Sn,vn){if(vn===null)hn.matrix.copy(Sn.matrixWorld);else hn.matrix.copy(vn.matrixWorld),hn.matrix.invert(),hn.matrix.multiply(Sn.matrixWorld);if(hn.matrix.decompose(hn.position,hn.quaternion,hn.scale),hn.updateMatrixWorld(!0),hn.projectionMatrix.copy(Sn.projectionMatrix),hn.projectionMatrixInverse.copy(Sn.projectionMatrixInverse),hn.isPerspectiveCamera)hn.fov=Rs*2*Math.atan(1/hn.projectionMatrix.elements[5]),hn.zoom=1}this.getCamera=function(){return qt},this.getFoveation=function(){if(Ct===null&&It===null)return;return Et},this.setFoveation=function(hn){if(Et=hn,Ct!==null)Ct.fixedFoveation=hn;if(It!==null&&It.fixedFoveation!==void 0)It.fixedFoveation=hn},this.hasDepthSensing=function(){return Bt.texture!==null},this.getDepthSensingMesh=function(){return Bt.getMesh(qt)},this.getCameraTexture=function(hn){return Lt[hn]};let ii=null;function vi(hn,Sn){if(wt=Sn.getViewerPose(Tt||St),Dt=Sn,wt!==null){let vn=wt.views;if(It!==null)_t.setRenderTargetFramebuffer(Ot,It.framebuffer),_t.setRenderTarget(Ot);let Fn=!1;if(vn.length!==qt.cameras.length)qt.cameras.length=0,Fn=!0;for(let Yt=0;Yt<vn.length;Yt++){let pi=vn[Yt],Kn=null;if(It!==null)Kn=It.getViewport(pi);else{let Un=Rt.getViewSubImage(Ct,pi);if(Kn=Un.viewport,Yt===0)_t.setRenderTargetTextures(Ot,Un.colorTexture,Un.depthStencilTexture),_t.setRenderTarget(Ot)}let Yn=kt[Yt];if(Yn===void 0)Yn=new S,Yn.layers.enable(Yt),Yn.viewport=new ai,kt[Yt]=Yn;if(Yn.matrix.fromArray(pi.transform.matrix),Yn.matrix.decompose(Yn.position,Yn.quaternion,Yn.scale),Yn.projectionMatrix.fromArray(pi.projectionMatrix),Yn.projectionMatrixInverse.copy(Yn.projectionMatrix).invert(),Yn.viewport.set(Kn.x,Kn.y,Kn.width,Kn.height),Yt===0)qt.matrix.copy(Yn.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale);if(Fn===!0)qt.cameras.push(Yn)}let Zn=yt.enabledFeatures;if(Zn&&Zn.includes("depth-sensing")&&yt.depthUsage=="gpu-optimized"&&Ft){Rt=vt.getBinding();let Yt=Rt.getDepthInformation(vn[0]);if(Yt&&Yt.isValid&&Yt.texture)Bt.init(Yt,yt.renderState)}if(Zn&&Zn.includes("camera-access")&&Ft){_t.state.unbindTexture(),Rt=vt.getBinding();for(let Yt=0;Yt<vn.length;Yt++){let pi=vn[Yt].camera;if(pi){let Kn=Lt[pi];if(!Kn)Kn=new Ca,Lt[pi]=Kn;let Yn=Rt.getCameraImage(pi);Kn.sourceTexture=Yn}}}}for(let vn=0;vn<Vt.length;vn++){let Fn=Jt[vn],Zn=Vt[vn];if(Fn!==null&&Zn!==void 0)Zn.update(Fn,Sn,Tt||St)}if(ii)ii(hn,Sn);if(Sn.detectedPlanes)vt.dispatchEvent({type:"planesdetected",data:Sn});Dt=null}let si=new Uh;si.setAnimationLoop(vi),this.setAnimationLoop=function(hn){ii=hn},this.dispose=function(){}}}var Us=new Zi,Ag=new a;function wg(_t,xt){function vt(Lt,Pt){if(Lt.matrixAutoUpdate===!0)Lt.updateMatrix();Pt.value.copy(Lt.matrix)}function yt(Lt,Pt){if(Pt.color.getRGB(Lt.fogColor.value,Zo(_t)),Pt.isFog)Lt.fogNear.value=Pt.near,Lt.fogFar.value=Pt.far;else if(Pt.isFogExp2)Lt.fogDensity.value=Pt.density}function Mt(Lt,Pt,Gt,Ot,Vt){if(Pt.isMeshBasicMaterial)St(Lt,Pt);else if(Pt.isMeshLambertMaterial)St(Lt,Pt);else if(Pt.isMeshToonMaterial)St(Lt,Pt),Ct(Lt,Pt);else if(Pt.isMeshPhongMaterial)St(Lt,Pt),Rt(Lt,Pt);else if(Pt.isMeshStandardMaterial){if(St(Lt,Pt),It(Lt,Pt),Pt.isMeshPhysicalMaterial)Dt(Lt,Pt,Vt)}else if(Pt.isMeshMatcapMaterial)St(Lt,Pt),Ft(Lt,Pt);else if(Pt.isMeshDepthMaterial)St(Lt,Pt);else if(Pt.isMeshDistanceMaterial)St(Lt,Pt),Bt(Lt,Pt);else if(Pt.isMeshNormalMaterial)St(Lt,Pt);else if(Pt.isLineBasicMaterial){if(bt(Lt,Pt),Pt.isLineDashedMaterial)Et(Lt,Pt)}else if(Pt.isPointsMaterial)Tt(Lt,Pt,Gt,Ot);else if(Pt.isSpriteMaterial)wt(Lt,Pt);else if(Pt.isShadowMaterial)Lt.color.value.copy(Pt.color),Lt.opacity.value=Pt.opacity;else if(Pt.isShaderMaterial)Pt.uniformsNeedUpdate=!1}function St(Lt,Pt){if(Lt.opacity.value=Pt.opacity,Pt.color)Lt.diffuse.value.copy(Pt.color);if(Pt.emissive)Lt.emissive.value.copy(Pt.emissive).multiplyScalar(Pt.emissiveIntensity);if(Pt.map)Lt.map.value=Pt.map,vt(Pt.map,Lt.mapTransform);if(Pt.alphaMap)Lt.alphaMap.value=Pt.alphaMap,vt(Pt.alphaMap,Lt.alphaMapTransform);if(Pt.bumpMap){if(Lt.bumpMap.value=Pt.bumpMap,vt(Pt.bumpMap,Lt.bumpMapTransform),Lt.bumpScale.value=Pt.bumpScale,Pt.side===B)Lt.bumpScale.value*=-1}if(Pt.normalMap){if(Lt.normalMap.value=Pt.normalMap,vt(Pt.normalMap,Lt.normalMapTransform),Lt.normalScale.value.copy(Pt.normalScale),Pt.side===B)Lt.normalScale.value.negate()}if(Pt.displacementMap)Lt.displacementMap.value=Pt.displacementMap,vt(Pt.displacementMap,Lt.displacementMapTransform),Lt.displacementScale.value=Pt.displacementScale,Lt.displacementBias.value=Pt.displacementBias;if(Pt.emissiveMap)Lt.emissiveMap.value=Pt.emissiveMap,vt(Pt.emissiveMap,Lt.emissiveMapTransform);if(Pt.specularMap)Lt.specularMap.value=Pt.specularMap,vt(Pt.specularMap,Lt.specularMapTransform);if(Pt.alphaTest>0)Lt.alphaTest.value=Pt.alphaTest;let Gt=xt.get(Pt),{envMap:Ot,envMapRotation:Vt}=Gt;if(Ot){if(Lt.envMap.value=Ot,Us.copy(Vt),Us.x*=-1,Us.y*=-1,Us.z*=-1,Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1)Us.y*=-1,Us.z*=-1;Lt.envMapRotation.value.setFromMatrix4(Ag.makeRotationFromEuler(Us)),Lt.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1,Lt.reflectivity.value=Pt.reflectivity,Lt.ior.value=Pt.ior,Lt.refractionRatio.value=Pt.refractionRatio}if(Pt.lightMap)Lt.lightMap.value=Pt.lightMap,Lt.lightMapIntensity.value=Pt.lightMapIntensity,vt(Pt.lightMap,Lt.lightMapTransform);if(Pt.aoMap)Lt.aoMap.value=Pt.aoMap,Lt.aoMapIntensity.value=Pt.aoMapIntensity,vt(Pt.aoMap,Lt.aoMapTransform)}function bt(Lt,Pt){if(Lt.diffuse.value.copy(Pt.color),Lt.opacity.value=Pt.opacity,Pt.map)Lt.map.value=Pt.map,vt(Pt.map,Lt.mapTransform)}function Et(Lt,Pt){Lt.dashSize.value=Pt.dashSize,Lt.totalSize.value=Pt.dashSize+Pt.gapSize,Lt.scale.value=Pt.scale}function Tt(Lt,Pt,Gt,Ot){if(Lt.diffuse.value.copy(Pt.color),Lt.opacity.value=Pt.opacity,Lt.size.value=Pt.size*Gt,Lt.scale.value=Ot*0.5,Pt.map)Lt.map.value=Pt.map,vt(Pt.map,Lt.uvTransform);if(Pt.alphaMap)Lt.alphaMap.value=Pt.alphaMap,vt(Pt.alphaMap,Lt.alphaMapTransform);if(Pt.alphaTest>0)Lt.alphaTest.value=Pt.alphaTest}function wt(Lt,Pt){if(Lt.diffuse.value.copy(Pt.color),Lt.opacity.value=Pt.opacity,Lt.rotation.value=Pt.rotation,Pt.map)Lt.map.value=Pt.map,vt(Pt.map,Lt.mapTransform);if(Pt.alphaMap)Lt.alphaMap.value=Pt.alphaMap,vt(Pt.alphaMap,Lt.alphaMapTransform);if(Pt.alphaTest>0)Lt.alphaTest.value=Pt.alphaTest}function Rt(Lt,Pt){Lt.specular.value.copy(Pt.specular),Lt.shininess.value=Math.max(Pt.shininess,0.0001)}function Ct(Lt,Pt){if(Pt.gradientMap)Lt.gradientMap.value=Pt.gradientMap}function It(Lt,Pt){if(Lt.metalness.value=Pt.metalness,Pt.metalnessMap)Lt.metalnessMap.value=Pt.metalnessMap,vt(Pt.metalnessMap,Lt.metalnessMapTransform);if(Lt.roughness.value=Pt.roughness,Pt.roughnessMap)Lt.roughnessMap.value=Pt.roughnessMap,vt(Pt.roughnessMap,Lt.roughnessMapTransform);if(Pt.envMap)Lt.envMapIntensity.value=Pt.envMapIntensity}function Dt(Lt,Pt,Gt){if(Lt.ior.value=Pt.ior,Pt.sheen>0){if(Lt.sheenColor.value.copy(Pt.sheenColor).multiplyScalar(Pt.sheen),Lt.sheenRoughness.value=Pt.sheenRoughness,Pt.sheenColorMap)Lt.sheenColorMap.value=Pt.sheenColorMap,vt(Pt.sheenColorMap,Lt.sheenColorMapTransform);if(Pt.sheenRoughnessMap)Lt.sheenRoughnessMap.value=Pt.sheenRoughnessMap,vt(Pt.sheenRoughnessMap,Lt.sheenRoughnessMapTransform)}if(Pt.clearcoat>0){if(Lt.clearcoat.value=Pt.clearcoat,Lt.clearcoatRoughness.value=Pt.clearcoatRoughness,Pt.clearcoatMap)Lt.clearcoatMap.value=Pt.clearcoatMap,vt(Pt.clearcoatMap,Lt.clearcoatMapTransform);if(Pt.clearcoatRoughnessMap)Lt.clearcoatRoughnessMap.value=Pt.clearcoatRoughnessMap,vt(Pt.clearcoatRoughnessMap,Lt.clearcoatRoughnessMapTransform);if(Pt.clearcoatNormalMap){if(Lt.clearcoatNormalMap.value=Pt.clearcoatNormalMap,vt(Pt.clearcoatNormalMap,Lt.clearcoatNormalMapTransform),Lt.clearcoatNormalScale.value.copy(Pt.clearcoatNormalScale),Pt.side===B)Lt.clearcoatNormalScale.value.negate()}}if(Pt.dispersion>0)Lt.dispersion.value=Pt.dispersion;if(Pt.iridescence>0){if(Lt.iridescence.value=Pt.iridescence,Lt.iridescenceIOR.value=Pt.iridescenceIOR,Lt.iridescenceThicknessMinimum.value=Pt.iridescenceThicknessRange[0],Lt.iridescenceThicknessMaximum.value=Pt.iridescenceThicknessRange[1],Pt.iridescenceMap)Lt.iridescenceMap.value=Pt.iridescenceMap,vt(Pt.iridescenceMap,Lt.iridescenceMapTransform);if(Pt.iridescenceThicknessMap)Lt.iridescenceThicknessMap.value=Pt.iridescenceThicknessMap,vt(Pt.iridescenceThicknessMap,Lt.iridescenceThicknessMapTransform)}if(Pt.transmission>0){if(Lt.transmission.value=Pt.transmission,Lt.transmissionSamplerMap.value=Gt.texture,Lt.transmissionSamplerSize.value.set(Gt.width,Gt.height),Pt.transmissionMap)Lt.transmissionMap.value=Pt.transmissionMap,vt(Pt.transmissionMap,Lt.transmissionMapTransform);if(Lt.thickness.value=Pt.thickness,Pt.thicknessMap)Lt.thicknessMap.value=Pt.thicknessMap,vt(Pt.thicknessMap,Lt.thicknessMapTransform);Lt.attenuationDistance.value=Pt.attenuationDistance,Lt.attenuationColor.value.copy(Pt.attenuationColor)}if(Pt.anisotropy>0){if(Lt.anisotropyVector.value.set(Pt.anisotropy*Math.cos(Pt.anisotropyRotation),Pt.anisotropy*Math.sin(Pt.anisotropyRotation)),Pt.anisotropyMap)Lt.anisotropyMap.value=Pt.anisotropyMap,vt(Pt.anisotropyMap,Lt.anisotropyMapTransform)}if(Lt.specularIntensity.value=Pt.specularIntensity,Lt.specularColor.value.copy(Pt.specularColor),Pt.specularColorMap)Lt.specularColorMap.value=Pt.specularColorMap,vt(Pt.specularColorMap,Lt.specularColorMapTransform);if(Pt.specularIntensityMap)Lt.specularIntensityMap.value=Pt.specularIntensityMap,vt(Pt.specularIntensityMap,Lt.specularIntensityMapTransform)}function Ft(Lt,Pt){if(Pt.matcap)Lt.matcap.value=Pt.matcap}function Bt(Lt,Pt){let Gt=xt.get(Pt).light;Lt.referencePosition.value.setFromMatrixPosition(Gt.matrixWorld),Lt.nearDistance.value=Gt.shadow.camera.near,Lt.farDistance.value=Gt.shadow.camera.far}return{refreshFogUniforms:yt,refreshMaterialUniforms:Mt}}function Rg(_t,xt,vt,yt){let Mt={},St={},bt=[],Et=_t.getParameter(_t.MAX_UNIFORM_BUFFER_BINDINGS);function Tt(Gt,Ot){let Vt=Ot.program;yt.uniformBlockBinding(Gt,Vt)}function wt(Gt,Ot){let Vt=Mt[Gt.id];if(Vt===void 0)Ft(Gt),Vt=Rt(Gt),Mt[Gt.id]=Vt,Gt.addEventListener("dispose",Lt);let Jt=Ot.program;yt.updateUBOMapping(Gt,Jt);let Wt=xt.render.frame;if(St[Gt.id]!==Wt)It(Gt),St[Gt.id]=Wt}function Rt(Gt){let Ot=Ct();Gt.__bindingPointIndex=Ot;let Vt=_t.createBuffer(),{__size:Jt,usage:Wt}=Gt;return _t.bindBuffer(_t.UNIFORM_BUFFER,Vt),_t.bufferData(_t.UNIFORM_BUFFER,Jt,Wt),_t.bindBuffer(_t.UNIFORM_BUFFER,null),_t.bindBufferBase(_t.UNIFORM_BUFFER,Ot,Vt),Vt}function Ct(){for(let Gt=0;Gt<Et;Gt++)if(bt.indexOf(Gt)===-1)return bt.push(Gt),Gt;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function It(Gt){let Ot=Mt[Gt.id],{uniforms:Vt,__cache:Jt}=Gt;_t.bindBuffer(_t.UNIFORM_BUFFER,Ot);for(let Wt=0,Xt=Vt.length;Wt<Xt;Wt++){let jt=Array.isArray(Vt[Wt])?Vt[Wt]:[Vt[Wt]];for(let zt=0,kt=jt.length;zt<kt;zt++){let qt=jt[zt];if(Dt(qt,Wt,zt,Jt)===!0){let sn=qt.__offset,on=Array.isArray(qt.value)?qt.value:[qt.value],nn=0;for(let dn=0;dn<on.length;dn++){let ln=on[dn],mn=Bt(ln);if(typeof ln==="number"||typeof ln==="boolean")qt.__data[0]=ln,_t.bufferSubData(_t.UNIFORM_BUFFER,sn+nn,qt.__data);else if(ln.isMatrix3)qt.__data[0]=ln.elements[0],qt.__data[1]=ln.elements[1],qt.__data[2]=ln.elements[2],qt.__data[3]=0,qt.__data[4]=ln.elements[3],qt.__data[5]=ln.elements[4],qt.__data[6]=ln.elements[5],qt.__data[7]=0,qt.__data[8]=ln.elements[6],qt.__data[9]=ln.elements[7],qt.__data[10]=ln.elements[8],qt.__data[11]=0;else ln.toArray(qt.__data,nn),nn+=mn.storage/Float32Array.BYTES_PER_ELEMENT}_t.bufferSubData(_t.UNIFORM_BUFFER,sn,qt.__data)}}}_t.bindBuffer(_t.UNIFORM_BUFFER,null)}function Dt(Gt,Ot,Vt,Jt){let Wt=Gt.value,Xt=Ot+"_"+Vt;if(Jt[Xt]===void 0){if(typeof Wt==="number"||typeof Wt==="boolean")Jt[Xt]=Wt;else Jt[Xt]=Wt.clone();return!0}else{let jt=Jt[Xt];if(typeof Wt==="number"||typeof Wt==="boolean"){if(jt!==Wt)return Jt[Xt]=Wt,!0}else if(jt.equals(Wt)===!1)return jt.copy(Wt),!0}return!1}function Ft(Gt){let Ot=Gt.uniforms,Vt=0,Jt=16;for(let Xt=0,jt=Ot.length;Xt<jt;Xt++){let zt=Array.isArray(Ot[Xt])?Ot[Xt]:[Ot[Xt]];for(let kt=0,qt=zt.length;kt<qt;kt++){let sn=zt[kt],on=Array.isArray(sn.value)?sn.value:[sn.value];for(let nn=0,dn=on.length;nn<dn;nn++){let ln=on[nn],mn=Bt(ln),rn=Vt%Jt,bn=rn%mn.boundary,Rn=rn+bn;if(Vt+=bn,Rn!==0&&Jt-Rn<mn.storage)Vt+=Jt-Rn;sn.__data=new Float32Array(mn.storage/Float32Array.BYTES_PER_ELEMENT),sn.__offset=Vt,Vt+=mn.storage}}}let Wt=Vt%Jt;if(Wt>0)Vt+=Jt-Wt;return Gt.__size=Vt,Gt.__cache={},this}function Bt(Gt){let Ot={boundary:0,storage:0};if(typeof Gt==="number"||typeof Gt==="boolean")Ot.boundary=4,Ot.storage=4;else if(Gt.isVector2)Ot.boundary=8,Ot.storage=8;else if(Gt.isVector3||Gt.isColor)Ot.boundary=16,Ot.storage=12;else if(Gt.isVector4)Ot.boundary=16,Ot.storage=16;else if(Gt.isMatrix3)Ot.boundary=48,Ot.storage=48;else if(Gt.isMatrix4)Ot.boundary=64,Ot.storage=64;else if(Gt.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",Gt);return Ot}function Lt(Gt){let Ot=Gt.target;Ot.removeEventListener("dispose",Lt);let Vt=bt.indexOf(Ot.__bindingPointIndex);bt.splice(Vt,1),_t.deleteBuffer(Mt[Ot.id]),delete Mt[Ot.id],delete St[Ot.id]}function Pt(){for(let Gt in Mt)_t.deleteBuffer(Mt[Gt]);bt=[],Mt={},St={}}return{bind:Tt,update:wt,dispose:Pt}}class ft{constructor(_t={}){let{canvas:xt=jc(),context:vt=null,depth:yt=!0,stencil:Mt=!1,alpha:St=!1,antialias:bt=!1,premultipliedAlpha:Et=!0,preserveDrawingBuffer:Tt=!1,powerPreference:wt="default",failIfMajorPerformanceCaveat:Rt=!1,reversedDepthBuffer:Ct=!1}=_t;this.isWebGLRenderer=!0;let It;if(vt!==null){if(typeof WebGLRenderingContext<"u"&&vt instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");It=vt.getContextAttributes().alpha}else It=St;let Dt=new Uint32Array(4),Ft=new Int32Array(4),Bt=null,Lt=null,Pt=[],Gt=[];this.domElement=xt,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let Ot=this,Vt=!1;this._outputColorSpace=h;let Jt=0,Wt=0,Xt=null,jt=-1,zt=null,kt=new ai,qt=new ai,sn=null,on=new n(0),nn=0,{width:dn,height:ln}=xt,mn=1,rn=null,bn=null,Rn=new ai(0,0,dn,ln),qn=new ai(0,0,dn,ln),ii=!1,vi=new Ur,si=!1,hn=!1,Sn=new a,vn=new e,Fn=new ai,Zn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jn=!1;function Ei(){return Xt===null?mn:1}let Yt=vt;function pi(Nt,$t){return xt.getContext(Nt,$t)}try{let Nt={alpha:!0,depth:yt,stencil:Mt,antialias:bt,premultipliedAlpha:Et,preserveDrawingBuffer:Tt,powerPreference:wt,failIfMajorPerformanceCaveat:Rt};if("setAttribute"in xt)xt.setAttribute("data-engine",`three.js r${lc}`);if(xt.addEventListener("webglcontextlost",En,!1),xt.addEventListener("webglcontextrestored",yn,!1),xt.addEventListener("webglcontextcreationerror",Pn,!1),Yt===null){if(Yt=pi("webgl2",Nt),Yt===null)if(pi("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(Nt){throw console.error("THREE.WebGLRenderer: "+Nt.message),Nt}let Kn,Yn,Un,mi,zn,Gn,wi,Ti,yi,Ht,Ut,Qt,cn,fn,an,In,xn,Nn,Wn,_n,An,On,Bn,wn;function ti(){if(Kn=new qp(Yt),Kn.init(),On=new bg(Yt,Kn),Yn=new zp(Yt,Kn,_t,On),Un=new Mg(Yt,Kn),Yn.reversedDepthBuffer&&Ct)Un.buffers.depth.setReversed(!0);mi=new Jp(Yt),zn=new lg,Gn=new Sg(Yt,Kn,Un,zn,Yn,On,mi),wi=new Hp(Ot),Ti=new Xp(Ot),yi=new td(Yt),Bn=new Op(Yt,yi),Ht=new Yp(Yt,yi,mi,Bn),Ut=new Kp(Yt,Ht,yi,mi),Wn=new $p(Yt,Yn,Gn),In=new kp(zn),Qt=new og(Ot,wi,Ti,Kn,Yn,Bn,In),cn=new wg(Ot,zn),fn=new hg,an=new gg(Kn),Nn=new Fp(Ot,wi,Ti,Un,Ut,It,Et),xn=new vg(Ot,Ut,Yn),wn=new Rg(Yt,mi,Yn,Un),_n=new Bp(Yt,Kn,mi),An=new Zp(Yt,Kn,mi),mi.programs=Qt.programs,Ot.capabilities=Yn,Ot.extensions=Kn,Ot.properties=zn,Ot.renderLists=fn,Ot.shadowMap=xn,Ot.state=Un,Ot.info=mi}ti();let Zt=new Xh(Ot,Yt);this.xr=Zt,this.getContext=function(){return Yt},this.getContextAttributes=function(){return Yt.getContextAttributes()},this.forceContextLoss=function(){let Nt=Kn.get("WEBGL_lose_context");if(Nt)Nt.loseContext()},this.forceContextRestore=function(){let Nt=Kn.get("WEBGL_lose_context");if(Nt)Nt.restoreContext()},this.getPixelRatio=function(){return mn},this.setPixelRatio=function(Nt){if(Nt===void 0)return;mn=Nt,this.setSize(dn,ln,!1)},this.getSize=function(Nt){return Nt.set(dn,ln)},this.setSize=function(Nt,$t,tn=!0){if(Zt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(dn=Nt,ln=$t,xt.width=Math.floor(Nt*mn),xt.height=Math.floor($t*mn),tn===!0)xt.style.width=Nt+"px",xt.style.height=$t+"px";this.setViewport(0,0,Nt,$t)},this.getDrawingBufferSize=function(Nt){return Nt.set(dn*mn,ln*mn).floor()},this.setDrawingBufferSize=function(Nt,$t,tn){dn=Nt,ln=$t,mn=tn,xt.width=Math.floor(Nt*tn),xt.height=Math.floor($t*tn),this.setViewport(0,0,Nt,$t)},this.getCurrentViewport=function(Nt){return Nt.copy(kt)},this.getViewport=function(Nt){return Nt.copy(Rn)},this.setViewport=function(Nt,$t,tn,en){if(Nt.isVector4)Rn.set(Nt.x,Nt.y,Nt.z,Nt.w);else Rn.set(Nt,$t,tn,en);Un.viewport(kt.copy(Rn).multiplyScalar(mn).round())},this.getScissor=function(Nt){return Nt.copy(qn)},this.setScissor=function(Nt,$t,tn,en){if(Nt.isVector4)qn.set(Nt.x,Nt.y,Nt.z,Nt.w);else qn.set(Nt,$t,tn,en);Un.scissor(qt.copy(qn).multiplyScalar(mn).round())},this.getScissorTest=function(){return ii},this.setScissorTest=function(Nt){Un.setScissorTest(ii=Nt)},this.setOpaqueSort=function(Nt){rn=Nt},this.setTransparentSort=function(Nt){bn=Nt},this.getClearColor=function(Nt){return Nt.copy(Nn.getClearColor())},this.setClearColor=function(){Nn.setClearColor(...arguments)},this.getClearAlpha=function(){return Nn.getClearAlpha()},this.setClearAlpha=function(){Nn.setClearAlpha(...arguments)},this.clear=function(Nt=!0,$t=!0,tn=!0){let en=0;if(Nt){let Kt=!1;if(Xt!==null){let gn=Xt.texture.format;Kt=gn===To||gn===Eo||gn===bo}if(Kt){let gn=Xt.texture.type,Tn=gn===c||gn===or||gn===Cr||gn===lr||gn===Mo||gn===So,Ln=Nn.getClearColor(),Cn=Nn.getClearAlpha(),{r:Vn,g:Xn,b:kn}=Ln;if(Tn)Dt[0]=Vn,Dt[1]=Xn,Dt[2]=kn,Dt[3]=Cn,Yt.clearBufferuiv(Yt.COLOR,0,Dt);else Ft[0]=Vn,Ft[1]=Xn,Ft[2]=kn,Ft[3]=Cn,Yt.clearBufferiv(Yt.COLOR,0,Ft)}else en|=Yt.COLOR_BUFFER_BIT}if($t)en|=Yt.DEPTH_BUFFER_BIT;if(tn)en|=Yt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);Yt.clear(en)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){xt.removeEventListener("webglcontextlost",En,!1),xt.removeEventListener("webglcontextrestored",yn,!1),xt.removeEventListener("webglcontextcreationerror",Pn,!1),Nn.dispose(),fn.dispose(),an.dispose(),zn.dispose(),wi.dispose(),Ti.dispose(),Ut.dispose(),Bn.dispose(),wn.dispose(),Qt.dispose(),Zt.dispose(),Zt.removeEventListener("sessionstart",Ji),Zt.removeEventListener("sessionend",$i),Ss.stop()};function En(Nt){Nt.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),Vt=!0}function yn(){console.log("THREE.WebGLRenderer: Context Restored."),Vt=!1;let Nt=mi.autoReset,$t=xn.enabled,tn=xn.autoUpdate,en=xn.needsUpdate,Kt=xn.type;ti(),mi.autoReset=Nt,xn.enabled=$t,xn.autoUpdate=tn,xn.needsUpdate=en,xn.type=Kt}function Pn(Nt){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",Nt.statusMessage)}function pn(Nt){let $t=Nt.target;$t.removeEventListener("dispose",pn),un($t)}function un(Nt){Dn(Nt),zn.remove(Nt)}function Dn(Nt){let $t=zn.get(Nt).programs;if($t!==void 0){if($t.forEach(function(tn){Qt.releaseProgram(tn)}),Nt.isShaderMaterial)Qt.releaseShaderCache(Nt)}}this.renderBufferDirect=function(Nt,$t,tn,en,Kt,gn){if($t===null)$t=Zn;let Tn=Kt.isMesh&&Kt.matrixWorld.determinant()<0,Ln=qh(Nt,$t,tn,en,Kt);Un.setMaterial(en,Tn);let Cn=tn.index,Vn=1;if(en.wireframe===!0){if(Cn=Ht.getWireframeAttribute(tn),Cn===void 0)return;Vn=2}let Xn=tn.drawRange,kn=tn.attributes.position,ni=Xn.start*Vn,ci=(Xn.start+Xn.count)*Vn;if(gn!==null)ni=Math.max(ni,gn.start*Vn),ci=Math.min(ci,(gn.start+gn.count)*Vn);if(Cn!==null)ni=Math.max(ni,0),ci=Math.min(ci,Cn.count);else if(kn!==void 0&&kn!==null)ni=Math.max(ni,0),ci=Math.min(ci,kn.count);let xi=ci-ni;if(xi<0||xi===1/0)return;Bn.setup(Kt,en,Ln,tn,Cn);let fi,ui=_n;if(Cn!==null)fi=yi.get(Cn),ui=An,ui.setIndex(fi);if(Kt.isMesh)if(en.wireframe===!0)Un.setLineWidth(en.wireframeLinewidth*Ei()),ui.setMode(Yt.LINES);else ui.setMode(Yt.TRIANGLES);else if(Kt.isLine){let Hn=en.linewidth;if(Hn===void 0)Hn=1;if(Un.setLineWidth(Hn*Ei()),Kt.isLineSegments)ui.setMode(Yt.LINES);else if(Kt.isLineLoop)ui.setMode(Yt.LINE_LOOP);else ui.setMode(Yt.LINE_STRIP)}else if(Kt.isPoints)ui.setMode(Yt.POINTS);else if(Kt.isSprite)ui.setMode(Yt.TRIANGLES);if(Kt.isBatchedMesh)if(Kt._multiDrawInstances!==null)sr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ui.renderMultiDrawInstances(Kt._multiDrawStarts,Kt._multiDrawCounts,Kt._multiDrawCount,Kt._multiDrawInstances);else if(!Kn.get("WEBGL_multi_draw")){let{_multiDrawStarts:Hn,_multiDrawCounts:gi,_multiDrawCount:ri}=Kt,Ui=Cn?yi.get(Cn).bytesPerElement:1,Os=zn.get(en).currentProgram.getUniforms();for(let Ni=0;Ni<ri;Ni++)Os.setValue(Yt,"_gl_DrawID",Ni),ui.render(Hn[Ni]/Ui,gi[Ni])}else ui.renderMultiDraw(Kt._multiDrawStarts,Kt._multiDrawCounts,Kt._multiDrawCount);else if(Kt.isInstancedMesh)ui.renderInstances(ni,xi,Kt.count);else if(tn.isInstancedBufferGeometry){let Hn=tn._maxInstanceCount!==void 0?tn._maxInstanceCount:1/0,gi=Math.min(tn.instanceCount,Hn);ui.renderInstances(ni,xi,gi)}else ui.render(ni,xi)};function $n(Nt,$t,tn){if(Nt.transparent===!0&&Nt.side===x&&Nt.forceSinglePass===!1)Nt.side=B,Nt.needsUpdate=!0,Br(Nt,$t,tn),Nt.side=Z,Nt.needsUpdate=!0,Br(Nt,$t,tn),Nt.side=x;else Br(Nt,$t,tn)}this.compile=function(Nt,$t,tn=null){if(tn===null)tn=Nt;if(Lt=an.get(tn),Lt.init($t),Gt.push(Lt),tn.traverseVisible(function(Kt){if(Kt.isLight&&Kt.layers.test($t.layers)){if(Lt.pushLight(Kt),Kt.castShadow)Lt.pushShadow(Kt)}}),Nt!==tn)Nt.traverseVisible(function(Kt){if(Kt.isLight&&Kt.layers.test($t.layers)){if(Lt.pushLight(Kt),Kt.castShadow)Lt.pushShadow(Kt)}});Lt.setupLights();let en=new Set;return Nt.traverse(function(Kt){if(!(Kt.isMesh||Kt.isPoints||Kt.isLine||Kt.isSprite))return;let gn=Kt.material;if(gn)if(Array.isArray(gn))for(let Tn=0;Tn<gn.length;Tn++){let Ln=gn[Tn];$n(Ln,tn,Kt),en.add(Ln)}else $n(gn,tn,Kt),en.add(gn)}),Lt=Gt.pop(),en},this.compileAsync=function(Nt,$t,tn=null){let en=this.compile(Nt,$t,tn);return new Promise((Kt)=>{function gn(){if(en.forEach(function(Tn){if(zn.get(Tn).currentProgram.isReady())en.delete(Tn)}),en.size===0){Kt(Nt);return}setTimeout(gn,10)}if(Kn.get("KHR_parallel_shader_compile")!==null)gn();else setTimeout(gn,10)})};let hi=null;function li(Nt){if(hi)hi(Nt)}function Ji(){Ss.stop()}function $i(){Ss.start()}let Ss=new Uh;if(Ss.setAnimationLoop(li),typeof self<"u")Ss.setContext(self);this.setAnimationLoop=function(Nt){hi=Nt,Zt.setAnimationLoop(Nt),Nt===null?Ss.stop():Ss.start()},Zt.addEventListener("sessionstart",Ji),Zt.addEventListener("sessionend",$i),this.render=function(Nt,$t){if($t!==void 0&&$t.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Vt===!0)return;if(Nt.matrixWorldAutoUpdate===!0)Nt.updateMatrixWorld();if($t.parent===null&&$t.matrixWorldAutoUpdate===!0)$t.updateMatrixWorld();if(Zt.enabled===!0&&Zt.isPresenting===!0){if(Zt.cameraAutoUpdate===!0)Zt.updateCamera($t);$t=Zt.getCamera()}if(Nt.isScene===!0)Nt.onBeforeRender(Ot,Nt,$t,Xt);if(Lt=an.get(Nt,Gt.length),Lt.init($t),Gt.push(Lt),Sn.multiplyMatrices($t.projectionMatrix,$t.matrixWorldInverse),vi.setFromProjectionMatrix(Sn,Vo,$t.reversedDepth),hn=this.localClippingEnabled,si=In.init(this.clippingPlanes,hn),Bt=fn.get(Nt,Pt.length),Bt.init(),Pt.push(Bt),Zt.enabled===!0&&Zt.isPresenting===!0){let gn=Ot.xr.getDepthSensingMesh();if(gn!==null)Oa(gn,$t,-1/0,Ot.sortObjects)}if(Oa(Nt,$t,0,Ot.sortObjects),Bt.finish(),Ot.sortObjects===!0)Bt.sort(rn,bn);if(Jn=Zt.enabled===!1||Zt.isPresenting===!1||Zt.hasDepthSensing()===!1,Jn)Nn.addToRenderList(Bt,Nt);if(this.info.render.frame++,si===!0)In.beginShadows();let tn=Lt.state.shadowsArray;if(xn.render(tn,Nt,$t),si===!0)In.endShadows();if(this.info.autoReset===!0)this.info.reset();let en=Bt.opaque,Kt=Bt.transmissive;if(Lt.setupLights(),$t.isArrayCamera){let gn=$t.cameras;if(Kt.length>0)for(let Tn=0,Ln=gn.length;Tn<Ln;Tn++){let Cn=gn[Tn];xl(en,Kt,Nt,Cn)}if(Jn)Nn.render(Nt);for(let Tn=0,Ln=gn.length;Tn<Ln;Tn++){let Cn=gn[Tn];_l(Bt,Nt,Cn,Cn.viewport)}}else{if(Kt.length>0)xl(en,Kt,Nt,$t);if(Jn)Nn.render(Nt);_l(Bt,Nt,$t)}if(Xt!==null&&Wt===0)Gn.updateMultisampleRenderTarget(Xt),Gn.updateRenderTargetMipmap(Xt);if(Nt.isScene===!0)Nt.onAfterRender(Ot,Nt,$t);if(Bn.resetDefaultState(),jt=-1,zt=null,Gt.pop(),Gt.length>0){if(Lt=Gt[Gt.length-1],si===!0)In.setGlobalState(Ot.clippingPlanes,Lt.state.camera)}else Lt=null;if(Pt.pop(),Pt.length>0)Bt=Pt[Pt.length-1];else Bt=null};function Oa(Nt,$t,tn,en){if(Nt.visible===!1)return;if(Nt.layers.test($t.layers)){if(Nt.isGroup)tn=Nt.renderOrder;else if(Nt.isLOD){if(Nt.autoUpdate===!0)Nt.update($t)}else if(Nt.isLight){if(Lt.pushLight(Nt),Nt.castShadow)Lt.pushShadow(Nt)}else if(Nt.isSprite){if(!Nt.frustumCulled||vi.intersectsSprite(Nt)){if(en)Fn.setFromMatrixPosition(Nt.matrixWorld).applyMatrix4(Sn);let Tn=Ut.update(Nt),Ln=Nt.material;if(Ln.visible)Bt.push(Nt,Tn,Ln,tn,Fn.z,null)}}else if(Nt.isMesh||Nt.isLine||Nt.isPoints){if(!Nt.frustumCulled||vi.intersectsObject(Nt)){let Tn=Ut.update(Nt),Ln=Nt.material;if(en){if(Nt.boundingSphere!==void 0){if(Nt.boundingSphere===null)Nt.computeBoundingSphere();Fn.copy(Nt.boundingSphere.center)}else{if(Tn.boundingSphere===null)Tn.computeBoundingSphere();Fn.copy(Tn.boundingSphere.center)}Fn.applyMatrix4(Nt.matrixWorld).applyMatrix4(Sn)}if(Array.isArray(Ln)){let Cn=Tn.groups;for(let Vn=0,Xn=Cn.length;Vn<Xn;Vn++){let kn=Cn[Vn],ni=Ln[kn.materialIndex];if(ni&&ni.visible)Bt.push(Nt,Tn,ni,tn,Fn.z,kn)}}else if(Ln.visible)Bt.push(Nt,Tn,Ln,tn,Fn.z,null)}}}let gn=Nt.children;for(let Tn=0,Ln=gn.length;Tn<Ln;Tn++)Oa(gn[Tn],$t,tn,en)}function _l(Nt,$t,tn,en){let{opaque:Kt,transmissive:gn,transparent:Tn}=Nt;if(Lt.setupLightsView(tn),si===!0)In.setGlobalState(Ot.clippingPlanes,tn);if(en)Un.viewport(kt.copy(en));if(Kt.length>0)Or(Kt,$t,tn);if(gn.length>0)Or(gn,$t,tn);if(Tn.length>0)Or(Tn,$t,tn);Un.buffers.depth.setTest(!0),Un.buffers.depth.setMask(!0),Un.buffers.color.setMask(!0),Un.setPolygonOffset(!1)}function xl(Nt,$t,tn,en){if((tn.isScene===!0?tn.overrideMaterial:null)!==null)return;if(Lt.state.transmissionRenderTarget[en.id]===void 0)Lt.state.transmissionRenderTarget[en.id]=new us(1,1,{generateMipmaps:!0,type:Kn.has("EXT_color_buffer_half_float")||Kn.has("EXT_color_buffer_float")?C:c,minFilter:N,samples:4,stencilBuffer:Mt,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:l.workingColorSpace});let gn=Lt.state.transmissionRenderTarget[en.id],Tn=en.viewport||kt;gn.setSize(Tn.z*Ot.transmissionResolutionScale,Tn.w*Ot.transmissionResolutionScale);let Ln=Ot.getRenderTarget(),Cn=Ot.getActiveCubeFace(),Vn=Ot.getActiveMipmapLevel();if(Ot.setRenderTarget(gn),Ot.getClearColor(on),nn=Ot.getClearAlpha(),nn<1)Ot.setClearColor(16777215,0.5);if(Ot.clear(),Jn)Nn.render(tn);let Xn=Ot.toneMapping;Ot.toneMapping=hs;let kn=en.viewport;if(en.viewport!==void 0)en.viewport=void 0;if(Lt.setupLightsView(en),si===!0)In.setGlobalState(Ot.clippingPlanes,en);if(Or(Nt,tn,en),Gn.updateMultisampleRenderTarget(gn),Gn.updateRenderTargetMipmap(gn),Kn.has("WEBGL_multisampled_render_to_texture")===!1){let ni=!1;for(let ci=0,xi=$t.length;ci<xi;ci++){let fi=$t[ci],{object:ui,geometry:Hn,material:gi,group:ri}=fi;if(gi.side===x&&ui.layers.test(en.layers)){let Ui=gi.side;gi.side=B,gi.needsUpdate=!0,vl(ui,tn,en,Hn,gi,ri),gi.side=Ui,gi.needsUpdate=!0,ni=!0}}if(ni===!0)Gn.updateMultisampleRenderTarget(gn),Gn.updateRenderTargetMipmap(gn)}if(Ot.setRenderTarget(Ln,Cn,Vn),Ot.setClearColor(on,nn),kn!==void 0)en.viewport=kn;Ot.toneMapping=Xn}function Or(Nt,$t,tn){let en=$t.isScene===!0?$t.overrideMaterial:null;for(let Kt=0,gn=Nt.length;Kt<gn;Kt++){let Tn=Nt[Kt],{object:Ln,geometry:Cn,group:Vn,material:Xn}=Tn;if(Xn.allowOverride===!0&&en!==null)Xn=en;if(Ln.layers.test(tn.layers))vl(Ln,$t,tn,Cn,Xn,Vn)}}function vl(Nt,$t,tn,en,Kt,gn){if(Nt.onBeforeRender(Ot,$t,tn,en,Kt,gn),Nt.modelViewMatrix.multiplyMatrices(tn.matrixWorldInverse,Nt.matrixWorld),Nt.normalMatrix.getNormalMatrix(Nt.modelViewMatrix),Kt.onBeforeRender(Ot,$t,tn,en,Nt,gn),Kt.transparent===!0&&Kt.side===x&&Kt.forceSinglePass===!1)Kt.side=B,Kt.needsUpdate=!0,Ot.renderBufferDirect(tn,$t,en,Kt,Nt,gn),Kt.side=Z,Kt.needsUpdate=!0,Ot.renderBufferDirect(tn,$t,en,Kt,Nt,gn),Kt.side=x;else Ot.renderBufferDirect(tn,$t,en,Kt,Nt,gn);Nt.onAfterRender(Ot,$t,tn,en,Kt,gn)}function Br(Nt,$t,tn){if($t.isScene!==!0)$t=Zn;let en=zn.get(Nt),Kt=Lt.state.lights,gn=Lt.state.shadowsArray,Tn=Kt.state.version,Ln=Qt.getParameters(Nt,Kt.state,gn,$t,tn),Cn=Qt.getProgramCacheKey(Ln),Vn=en.programs;if(en.environment=Nt.isMeshStandardMaterial?$t.environment:null,en.fog=$t.fog,en.envMap=(Nt.isMeshStandardMaterial?Ti:wi).get(Nt.envMap||en.environment),en.envMapRotation=en.environment!==null&&Nt.envMap===null?$t.environmentRotation:Nt.envMapRotation,Vn===void 0)Nt.addEventListener("dispose",pn),Vn=new Map,en.programs=Vn;let Xn=Vn.get(Cn);if(Xn!==void 0){if(en.currentProgram===Xn&&en.lightsStateVersion===Tn)return Ml(Nt,Ln),Xn}else Ln.uniforms=Qt.getUniforms(Nt),Nt.onBeforeCompile(Ln,Ot),Xn=Qt.acquireProgram(Ln,Cn),Vn.set(Cn,Xn),en.uniforms=Ln.uniforms;let kn=en.uniforms;if(!Nt.isShaderMaterial&&!Nt.isRawShaderMaterial||Nt.clipping===!0)kn.clippingPlanes=In.uniform;if(Ml(Nt,Ln),en.needsLights=Zh(Nt),en.lightsStateVersion=Tn,en.needsLights)kn.ambientLightColor.value=Kt.state.ambient,kn.lightProbe.value=Kt.state.probe,kn.directionalLights.value=Kt.state.directional,kn.directionalLightShadows.value=Kt.state.directionalShadow,kn.spotLights.value=Kt.state.spot,kn.spotLightShadows.value=Kt.state.spotShadow,kn.rectAreaLights.value=Kt.state.rectArea,kn.ltc_1.value=Kt.state.rectAreaLTC1,kn.ltc_2.value=Kt.state.rectAreaLTC2,kn.pointLights.value=Kt.state.point,kn.pointLightShadows.value=Kt.state.pointShadow,kn.hemisphereLights.value=Kt.state.hemi,kn.directionalShadowMap.value=Kt.state.directionalShadowMap,kn.directionalShadowMatrix.value=Kt.state.directionalShadowMatrix,kn.spotShadowMap.value=Kt.state.spotShadowMap,kn.spotLightMatrix.value=Kt.state.spotLightMatrix,kn.spotLightMap.value=Kt.state.spotLightMap,kn.pointShadowMap.value=Kt.state.pointShadowMap,kn.pointShadowMatrix.value=Kt.state.pointShadowMatrix;return en.currentProgram=Xn,en.uniformsList=null,Xn}function yl(Nt){if(Nt.uniformsList===null){let $t=Nt.currentProgram.getUniforms();Nt.uniformsList=Fr.seqWithValue($t.seq,Nt.uniforms)}return Nt.uniformsList}function Ml(Nt,$t){let tn=zn.get(Nt);tn.outputColorSpace=$t.outputColorSpace,tn.batching=$t.batching,tn.batchingColor=$t.batchingColor,tn.instancing=$t.instancing,tn.instancingColor=$t.instancingColor,tn.instancingMorph=$t.instancingMorph,tn.skinning=$t.skinning,tn.morphTargets=$t.morphTargets,tn.morphNormals=$t.morphNormals,tn.morphColors=$t.morphColors,tn.morphTargetsCount=$t.morphTargetsCount,tn.numClippingPlanes=$t.numClippingPlanes,tn.numIntersection=$t.numClipIntersection,tn.vertexAlphas=$t.vertexAlphas,tn.vertexTangents=$t.vertexTangents,tn.toneMapping=$t.toneMapping}function qh(Nt,$t,tn,en,Kt){if($t.isScene!==!0)$t=Zn;Gn.resetTextureUnits();let gn=$t.fog,Tn=en.isMeshStandardMaterial?$t.environment:null,Ln=Xt===null?Ot.outputColorSpace:Xt.isXRRenderTarget===!0?Xt.texture.colorSpace:w,Cn=(en.isMeshStandardMaterial?Ti:wi).get(en.envMap||Tn),Vn=en.vertexColors===!0&&!!tn.attributes.color&&tn.attributes.color.itemSize===4,Xn=!!tn.attributes.tangent&&(!!en.normalMap||en.anisotropy>0),kn=!!tn.morphAttributes.position,ni=!!tn.morphAttributes.normal,ci=!!tn.morphAttributes.color,xi=hs;if(en.toneMapped){if(Xt===null||Xt.isXRRenderTarget===!0)xi=Ot.toneMapping}let fi=tn.morphAttributes.position||tn.morphAttributes.normal||tn.morphAttributes.color,ui=fi!==void 0?fi.length:0,Hn=zn.get(en),gi=Lt.state.lights;if(si===!0){if(hn===!0||Nt!==zt){let Pi=Nt===zt&&en.id===jt;In.setState(en,Nt,Pi)}}let ri=!1;if(en.version===Hn.__version){if(Hn.needsLights&&Hn.lightsStateVersion!==gi.state.version)ri=!0;else if(Hn.outputColorSpace!==Ln)ri=!0;else if(Kt.isBatchedMesh&&Hn.batching===!1)ri=!0;else if(!Kt.isBatchedMesh&&Hn.batching===!0)ri=!0;else if(Kt.isBatchedMesh&&Hn.batchingColor===!0&&Kt.colorTexture===null)ri=!0;else if(Kt.isBatchedMesh&&Hn.batchingColor===!1&&Kt.colorTexture!==null)ri=!0;else if(Kt.isInstancedMesh&&Hn.instancing===!1)ri=!0;else if(!Kt.isInstancedMesh&&Hn.instancing===!0)ri=!0;else if(Kt.isSkinnedMesh&&Hn.skinning===!1)ri=!0;else if(!Kt.isSkinnedMesh&&Hn.skinning===!0)ri=!0;else if(Kt.isInstancedMesh&&Hn.instancingColor===!0&&Kt.instanceColor===null)ri=!0;else if(Kt.isInstancedMesh&&Hn.instancingColor===!1&&Kt.instanceColor!==null)ri=!0;else if(Kt.isInstancedMesh&&Hn.instancingMorph===!0&&Kt.morphTexture===null)ri=!0;else if(Kt.isInstancedMesh&&Hn.instancingMorph===!1&&Kt.morphTexture!==null)ri=!0;else if(Hn.envMap!==Cn)ri=!0;else if(en.fog===!0&&Hn.fog!==gn)ri=!0;else if(Hn.numClippingPlanes!==void 0&&(Hn.numClippingPlanes!==In.numPlanes||Hn.numIntersection!==In.numIntersection))ri=!0;else if(Hn.vertexAlphas!==Vn)ri=!0;else if(Hn.vertexTangents!==Xn)ri=!0;else if(Hn.morphTargets!==kn)ri=!0;else if(Hn.morphNormals!==ni)ri=!0;else if(Hn.morphColors!==ci)ri=!0;else if(Hn.toneMapping!==xi)ri=!0;else if(Hn.morphTargetsCount!==ui)ri=!0}else ri=!0,Hn.__version=en.version;let Ui=Hn.currentProgram;if(ri===!0)Ui=Br(en,$t,Kt);let Os=!1,Ni=!1,dr=!1,_i=Ui.getUniforms(),ki=Hn.uniforms;if(Un.useProgram(Ui.program))Os=!0,Ni=!0,dr=!0;if(en.id!==jt)jt=en.id,Ni=!0;if(Os||zt!==Nt){if(Un.buffers.depth.getReversed()&&Nt.reversedDepth!==!0)Nt._reversedDepth=!0,Nt.updateProjectionMatrix();_i.setValue(Yt,"projectionMatrix",Nt.projectionMatrix),_i.setValue(Yt,"viewMatrix",Nt.matrixWorldInverse);let Di=_i.map.cameraPosition;if(Di!==void 0)Di.setValue(Yt,vn.setFromMatrixPosition(Nt.matrixWorld));if(Yn.logarithmicDepthBuffer)_i.setValue(Yt,"logDepthBufFC",2/(Math.log(Nt.far+1)/Math.LN2));if(en.isMeshPhongMaterial||en.isMeshToonMaterial||en.isMeshLambertMaterial||en.isMeshBasicMaterial||en.isMeshStandardMaterial||en.isShaderMaterial)_i.setValue(Yt,"isOrthographic",Nt.isOrthographicCamera===!0);if(zt!==Nt)zt=Nt,Ni=!0,dr=!0}if(Kt.isSkinnedMesh){_i.setOptional(Yt,Kt,"bindMatrix"),_i.setOptional(Yt,Kt,"bindMatrixInverse");let Pi=Kt.skeleton;if(Pi){if(Pi.boneTexture===null)Pi.computeBoneTexture();_i.setValue(Yt,"boneTexture",Pi.boneTexture,Gn)}}if(Kt.isBatchedMesh){if(_i.setOptional(Yt,Kt,"batchingTexture"),_i.setValue(Yt,"batchingTexture",Kt._matricesTexture,Gn),_i.setOptional(Yt,Kt,"batchingIdTexture"),_i.setValue(Yt,"batchingIdTexture",Kt._indirectTexture,Gn),_i.setOptional(Yt,Kt,"batchingColorTexture"),Kt._colorsTexture!==null)_i.setValue(Yt,"batchingColorTexture",Kt._colorsTexture,Gn)}let Hi=tn.morphAttributes;if(Hi.position!==void 0||Hi.normal!==void 0||Hi.color!==void 0)Wn.update(Kt,tn,Ui);if(Ni||Hn.receiveShadow!==Kt.receiveShadow)Hn.receiveShadow=Kt.receiveShadow,_i.setValue(Yt,"receiveShadow",Kt.receiveShadow);if(en.isMeshGouraudMaterial&&en.envMap!==null)ki.envMap.value=Cn,ki.flipEnvMap.value=Cn.isCubeTexture&&Cn.isRenderTargetTexture===!1?-1:1;if(en.isMeshStandardMaterial&&en.envMap===null&&$t.environment!==null)ki.envMapIntensity.value=$t.environmentIntensity;if(Ni){if(_i.setValue(Yt,"toneMappingExposure",Ot.toneMappingExposure),Hn.needsLights)Yh(ki,dr);if(gn&&en.fog===!0)cn.refreshFogUniforms(ki,gn);cn.refreshMaterialUniforms(ki,en,mn,ln,Lt.state.transmissionRenderTarget[Nt.id]),Fr.upload(Yt,yl(Hn),ki,Gn)}if(en.isShaderMaterial&&en.uniformsNeedUpdate===!0)Fr.upload(Yt,yl(Hn),ki,Gn),en.uniformsNeedUpdate=!1;if(en.isSpriteMaterial)_i.setValue(Yt,"center",Kt.center);if(_i.setValue(Yt,"modelViewMatrix",Kt.modelViewMatrix),_i.setValue(Yt,"normalMatrix",Kt.normalMatrix),_i.setValue(Yt,"modelMatrix",Kt.matrixWorld),en.isShaderMaterial||en.isRawShaderMaterial){let Pi=en.uniformsGroups;for(let Di=0,Ba=Pi.length;Di<Ba;Di++){let bs=Pi[Di];wn.update(bs,Ui),wn.bind(bs,Ui)}}return Ui}function Yh(Nt,$t){Nt.ambientLightColor.needsUpdate=$t,Nt.lightProbe.needsUpdate=$t,Nt.directionalLights.needsUpdate=$t,Nt.directionalLightShadows.needsUpdate=$t,Nt.pointLights.needsUpdate=$t,Nt.pointLightShadows.needsUpdate=$t,Nt.spotLights.needsUpdate=$t,Nt.spotLightShadows.needsUpdate=$t,Nt.rectAreaLights.needsUpdate=$t,Nt.hemisphereLights.needsUpdate=$t}function Zh(Nt){return Nt.isMeshLambertMaterial||Nt.isMeshToonMaterial||Nt.isMeshPhongMaterial||Nt.isMeshStandardMaterial||Nt.isShadowMaterial||Nt.isShaderMaterial&&Nt.lights===!0}this.getActiveCubeFace=function(){return Jt},this.getActiveMipmapLevel=function(){return Wt},this.getRenderTarget=function(){return Xt},this.setRenderTargetTextures=function(Nt,$t,tn){let en=zn.get(Nt);if(en.__autoAllocateDepthBuffer=Nt.resolveDepthBuffer===!1,en.__autoAllocateDepthBuffer===!1)en.__useRenderToTexture=!1;zn.get(Nt.texture).__webglTexture=$t,zn.get(Nt.depthTexture).__webglTexture=en.__autoAllocateDepthBuffer?void 0:tn,en.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(Nt,$t){let tn=zn.get(Nt);tn.__webglFramebuffer=$t,tn.__useDefaultFramebuffer=$t===void 0};let Jh=Yt.createFramebuffer();this.setRenderTarget=function(Nt,$t=0,tn=0){Xt=Nt,Jt=$t,Wt=tn;let en=!0,Kt=null,gn=!1,Tn=!1;if(Nt){let Cn=zn.get(Nt);if(Cn.__useDefaultFramebuffer!==void 0)Un.bindFramebuffer(Yt.FRAMEBUFFER,null),en=!1;else if(Cn.__webglFramebuffer===void 0)Gn.setupRenderTarget(Nt);else if(Cn.__hasExternalTextures)Gn.rebindTextures(Nt,zn.get(Nt.texture).__webglTexture,zn.get(Nt.depthTexture).__webglTexture);else if(Nt.depthBuffer){let kn=Nt.depthTexture;if(Cn.__boundDepthTexture!==kn){if(kn!==null&&zn.has(kn)&&(Nt.width!==kn.image.width||Nt.height!==kn.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Gn.setupDepthRenderbuffer(Nt)}}let Vn=Nt.texture;if(Vn.isData3DTexture||Vn.isDataArrayTexture||Vn.isCompressedArrayTexture)Tn=!0;let Xn=zn.get(Nt).__webglFramebuffer;if(Nt.isWebGLCubeRenderTarget){if(Array.isArray(Xn[$t]))Kt=Xn[$t][tn];else Kt=Xn[$t];gn=!0}else if(Nt.samples>0&&Gn.useMultisampledRTT(Nt)===!1)Kt=zn.get(Nt).__webglMultisampledFramebuffer;else if(Array.isArray(Xn))Kt=Xn[tn];else Kt=Xn;kt.copy(Nt.viewport),qt.copy(Nt.scissor),sn=Nt.scissorTest}else kt.copy(Rn).multiplyScalar(mn).floor(),qt.copy(qn).multiplyScalar(mn).floor(),sn=ii;if(tn!==0)Kt=Jh;if(Un.bindFramebuffer(Yt.FRAMEBUFFER,Kt)&&en)Un.drawBuffers(Nt,Kt);if(Un.viewport(kt),Un.scissor(qt),Un.setScissorTest(sn),gn){let Cn=zn.get(Nt.texture);Yt.framebufferTexture2D(Yt.FRAMEBUFFER,Yt.COLOR_ATTACHMENT0,Yt.TEXTURE_CUBE_MAP_POSITIVE_X+$t,Cn.__webglTexture,tn)}else if(Tn){let Cn=$t;for(let Vn=0;Vn<Nt.textures.length;Vn++){let Xn=zn.get(Nt.textures[Vn]);Yt.framebufferTextureLayer(Yt.FRAMEBUFFER,Yt.COLOR_ATTACHMENT0+Vn,Xn.__webglTexture,tn,Cn)}}else if(Nt!==null&&tn!==0){let Cn=zn.get(Nt.texture);Yt.framebufferTexture2D(Yt.FRAMEBUFFER,Yt.COLOR_ATTACHMENT0,Yt.TEXTURE_2D,Cn.__webglTexture,tn)}jt=-1},this.readRenderTargetPixels=function(Nt,$t,tn,en,Kt,gn,Tn,Ln=0){if(!(Nt&&Nt.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Cn=zn.get(Nt).__webglFramebuffer;if(Nt.isWebGLCubeRenderTarget&&Tn!==void 0)Cn=Cn[Tn];if(Cn){Un.bindFramebuffer(Yt.FRAMEBUFFER,Cn);try{let Vn=Nt.textures[Ln],{format:Xn,type:kn}=Vn;if(!Yn.textureFormatReadable(Xn)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Yn.textureTypeReadable(kn)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if($t>=0&&$t<=Nt.width-en&&(tn>=0&&tn<=Nt.height-Kt)){if(Nt.textures.length>1)Yt.readBuffer(Yt.COLOR_ATTACHMENT0+Ln);Yt.readPixels($t,tn,en,Kt,On.convert(Xn),On.convert(kn),gn)}}finally{let Vn=Xt!==null?zn.get(Xt).__webglFramebuffer:null;Un.bindFramebuffer(Yt.FRAMEBUFFER,Vn)}}},this.readRenderTargetPixelsAsync=async function(Nt,$t,tn,en,Kt,gn,Tn,Ln=0){if(!(Nt&&Nt.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Cn=zn.get(Nt).__webglFramebuffer;if(Nt.isWebGLCubeRenderTarget&&Tn!==void 0)Cn=Cn[Tn];if(Cn)if($t>=0&&$t<=Nt.width-en&&(tn>=0&&tn<=Nt.height-Kt)){Un.bindFramebuffer(Yt.FRAMEBUFFER,Cn);let Vn=Nt.textures[Ln],{format:Xn,type:kn}=Vn;if(!Yn.textureFormatReadable(Xn))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Yn.textureTypeReadable(kn))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ni=Yt.createBuffer();if(Yt.bindBuffer(Yt.PIXEL_PACK_BUFFER,ni),Yt.bufferData(Yt.PIXEL_PACK_BUFFER,gn.byteLength,Yt.STREAM_READ),Nt.textures.length>1)Yt.readBuffer(Yt.COLOR_ATTACHMENT0+Ln);Yt.readPixels($t,tn,en,Kt,On.convert(Xn),On.convert(kn),0);let ci=Xt!==null?zn.get(Xt).__webglFramebuffer:null;Un.bindFramebuffer(Yt.FRAMEBUFFER,ci);let xi=Yt.fenceSync(Yt.SYNC_GPU_COMMANDS_COMPLETE,0);return Yt.flush(),await th(Yt,xi,4),Yt.bindBuffer(Yt.PIXEL_PACK_BUFFER,ni),Yt.getBufferSubData(Yt.PIXEL_PACK_BUFFER,0,gn),Yt.deleteBuffer(ni),Yt.deleteSync(xi),gn}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(Nt,$t=null,tn=0){let en=Math.pow(2,-tn),Kt=Math.floor(Nt.image.width*en),gn=Math.floor(Nt.image.height*en),Tn=$t!==null?$t.x:0,Ln=$t!==null?$t.y:0;Gn.setTexture2D(Nt,0),Yt.copyTexSubImage2D(Yt.TEXTURE_2D,tn,0,0,Tn,Ln,Kt,gn),Un.unbindTexture()};let $h=Yt.createFramebuffer(),Kh=Yt.createFramebuffer();if(this.copyTextureToTexture=function(Nt,$t,tn=null,en=null,Kt=0,gn=null){if(gn===null)if(Kt!==0)sr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),gn=Kt,Kt=0;else gn=0;let Tn,Ln,Cn,Vn,Xn,kn,ni,ci,xi,fi=Nt.isCompressedTexture?Nt.mipmaps[gn]:Nt.image;if(tn!==null)Tn=tn.max.x-tn.min.x,Ln=tn.max.y-tn.min.y,Cn=tn.isBox3?tn.max.z-tn.min.z:1,Vn=tn.min.x,Xn=tn.min.y,kn=tn.isBox3?tn.min.z:0;else{let Hi=Math.pow(2,-Kt);if(Tn=Math.floor(fi.width*Hi),Ln=Math.floor(fi.height*Hi),Nt.isDataArrayTexture)Cn=fi.depth;else if(Nt.isData3DTexture)Cn=Math.floor(fi.depth*Hi);else Cn=1;Vn=0,Xn=0,kn=0}if(en!==null)ni=en.x,ci=en.y,xi=en.z;else ni=0,ci=0,xi=0;let ui=On.convert($t.format),Hn=On.convert($t.type),gi;if($t.isData3DTexture)Gn.setTexture3D($t,0),gi=Yt.TEXTURE_3D;else if($t.isDataArrayTexture||$t.isCompressedArrayTexture)Gn.setTexture2DArray($t,0),gi=Yt.TEXTURE_2D_ARRAY;else Gn.setTexture2D($t,0),gi=Yt.TEXTURE_2D;Yt.pixelStorei(Yt.UNPACK_FLIP_Y_WEBGL,$t.flipY),Yt.pixelStorei(Yt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$t.premultiplyAlpha),Yt.pixelStorei(Yt.UNPACK_ALIGNMENT,$t.unpackAlignment);let ri=Yt.getParameter(Yt.UNPACK_ROW_LENGTH),Ui=Yt.getParameter(Yt.UNPACK_IMAGE_HEIGHT),Os=Yt.getParameter(Yt.UNPACK_SKIP_PIXELS),Ni=Yt.getParameter(Yt.UNPACK_SKIP_ROWS),dr=Yt.getParameter(Yt.UNPACK_SKIP_IMAGES);Yt.pixelStorei(Yt.UNPACK_ROW_LENGTH,fi.width),Yt.pixelStorei(Yt.UNPACK_IMAGE_HEIGHT,fi.height),Yt.pixelStorei(Yt.UNPACK_SKIP_PIXELS,Vn),Yt.pixelStorei(Yt.UNPACK_SKIP_ROWS,Xn),Yt.pixelStorei(Yt.UNPACK_SKIP_IMAGES,kn);let _i=Nt.isDataArrayTexture||Nt.isData3DTexture,ki=$t.isDataArrayTexture||$t.isData3DTexture;if(Nt.isDepthTexture){let Hi=zn.get(Nt),Pi=zn.get($t),Di=zn.get(Hi.__renderTarget),Ba=zn.get(Pi.__renderTarget);Un.bindFramebuffer(Yt.READ_FRAMEBUFFER,Di.__webglFramebuffer),Un.bindFramebuffer(Yt.DRAW_FRAMEBUFFER,Ba.__webglFramebuffer);for(let bs=0;bs<Cn;bs++){if(_i)Yt.framebufferTextureLayer(Yt.READ_FRAMEBUFFER,Yt.COLOR_ATTACHMENT0,zn.get(Nt).__webglTexture,Kt,kn+bs),Yt.framebufferTextureLayer(Yt.DRAW_FRAMEBUFFER,Yt.COLOR_ATTACHMENT0,zn.get($t).__webglTexture,gn,xi+bs);Yt.blitFramebuffer(Vn,Xn,Tn,Ln,ni,ci,Tn,Ln,Yt.DEPTH_BUFFER_BIT,Yt.NEAREST)}Un.bindFramebuffer(Yt.READ_FRAMEBUFFER,null),Un.bindFramebuffer(Yt.DRAW_FRAMEBUFFER,null)}else if(Kt!==0||Nt.isRenderTargetTexture||zn.has(Nt)){let Hi=zn.get(Nt),Pi=zn.get($t);Un.bindFramebuffer(Yt.READ_FRAMEBUFFER,$h),Un.bindFramebuffer(Yt.DRAW_FRAMEBUFFER,Kh);for(let Di=0;Di<Cn;Di++){if(_i)Yt.framebufferTextureLayer(Yt.READ_FRAMEBUFFER,Yt.COLOR_ATTACHMENT0,Hi.__webglTexture,Kt,kn+Di);else Yt.framebufferTexture2D(Yt.READ_FRAMEBUFFER,Yt.COLOR_ATTACHMENT0,Yt.TEXTURE_2D,Hi.__webglTexture,Kt);if(ki)Yt.framebufferTextureLayer(Yt.DRAW_FRAMEBUFFER,Yt.COLOR_ATTACHMENT0,Pi.__webglTexture,gn,xi+Di);else Yt.framebufferTexture2D(Yt.DRAW_FRAMEBUFFER,Yt.COLOR_ATTACHMENT0,Yt.TEXTURE_2D,Pi.__webglTexture,gn);if(Kt!==0)Yt.blitFramebuffer(Vn,Xn,Tn,Ln,ni,ci,Tn,Ln,Yt.COLOR_BUFFER_BIT,Yt.NEAREST);else if(ki)Yt.copyTexSubImage3D(gi,gn,ni,ci,xi+Di,Vn,Xn,Tn,Ln);else Yt.copyTexSubImage2D(gi,gn,ni,ci,Vn,Xn,Tn,Ln)}Un.bindFramebuffer(Yt.READ_FRAMEBUFFER,null),Un.bindFramebuffer(Yt.DRAW_FRAMEBUFFER,null)}else if(ki)if(Nt.isDataTexture||Nt.isData3DTexture)Yt.texSubImage3D(gi,gn,ni,ci,xi,Tn,Ln,Cn,ui,Hn,fi.data);else if($t.isCompressedArrayTexture)Yt.compressedTexSubImage3D(gi,gn,ni,ci,xi,Tn,Ln,Cn,ui,fi.data);else Yt.texSubImage3D(gi,gn,ni,ci,xi,Tn,Ln,Cn,ui,Hn,fi);else if(Nt.isDataTexture)Yt.texSubImage2D(Yt.TEXTURE_2D,gn,ni,ci,Tn,Ln,ui,Hn,fi.data);else if(Nt.isCompressedTexture)Yt.compressedTexSubImage2D(Yt.TEXTURE_2D,gn,ni,ci,fi.width,fi.height,ui,fi.data);else Yt.texSubImage2D(Yt.TEXTURE_2D,gn,ni,ci,Tn,Ln,ui,Hn,fi);if(Yt.pixelStorei(Yt.UNPACK_ROW_LENGTH,ri),Yt.pixelStorei(Yt.UNPACK_IMAGE_HEIGHT,Ui),Yt.pixelStorei(Yt.UNPACK_SKIP_PIXELS,Os),Yt.pixelStorei(Yt.UNPACK_SKIP_ROWS,Ni),Yt.pixelStorei(Yt.UNPACK_SKIP_IMAGES,dr),gn===0&&$t.generateMipmaps)Yt.generateMipmap(gi);Un.unbindTexture()},this.initRenderTarget=function(Nt){if(zn.get(Nt).__webglFramebuffer===void 0)Gn.setupRenderTarget(Nt)},this.initTexture=function(Nt){if(Nt.isCubeTexture)Gn.setTextureCube(Nt,0);else if(Nt.isData3DTexture)Gn.setTexture3D(Nt,0);else if(Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)Gn.setTexture2DArray(Nt,0);else Gn.setTexture2D(Nt,0);Un.unbindTexture()},this.resetState=function(){Jt=0,Wt=0,Xt=null,Un.reset(),Bn.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vo}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(_t){this._outputColorSpace=_t;let xt=this.getContext();xt.drawingBufferColorSpace=l._getDrawingBufferColorSpace(_t),xt.unpackColorSpace=l._getUnpackColorSpace()}}
export{Ze,Z,B,x,De,Le,ee,V,et,tt,L,le,ce,E,Ee,N,c,_,C,Ne,Fe,we,I,te,ne,de,ie,he,Se,Oe,ue,xe,Ue,_e,Ce,se,pe,fe,Ge,He,ze,Qe,$e,mt,nt,gt,Ve,Me,W,h,w,At,i,H,e,l,v,We,G,F,a,u,n,k,s,me,y,m,A,t,O,S,o,Te,qe,Ie,oe,Re,Ye,it,Xe,ge,Ke,Ae,T,Je,Be,st,ot,z,q,ye,rt,at,M,P,f,D,je,b,d,g,r,R,re,Y,X,K,lt,U,Q,ct,be,dt,ht,J,ke,j,ut,ae,pt,p,Pe,ve,ft};
