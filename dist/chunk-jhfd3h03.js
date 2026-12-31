var cc="180";var hc=0,_o=1,uc=2;var xo=1,et=2,ji=3,Z=0,B=1,E=2,vs=0,wr=1,De=2,vo=3,yo=4,dc=5,ar=100,fc=101,pc=102,mc=103,gc=104,_c=200,xc=201,vc=202,yc=203,Mc=204,Sc=205,bc=206,Ec=207,Tc=208,Ac=209,wc=210,Rc=211,Cc=212,Ic=213,Pc=214,ga=0,_a=1,xa=2,Rr=3,va=4,ya=5,Ma=6,Sa=7,Lc=0,Dc=1,Uc=2,us=0,Nc=1,Fc=2,Oc=3,Le=4,Bc=5,zc=6,kc=7;var or=301,Is=302,ee=303,ba=304,Cr=306,q=1000,tt=1001,nt=1002,L=1003,le=1004;var ce=1005;var w=1006,we=1007;var N=1008;var c=1009,Hc=1010,Gc=1011,Ir=1012,Mo=1013,lr=1014,C=1015,_=1016,So=1017,bo=1018,cr=1020,Ne=35902,Fe=35899,Vc=1021,xe=1022,I=1023,Ea=1026,Pr=1027,te=1028,Eo=1029,ne=1030,To=1031;var Ao=1033,de=33776,ie=33777,ue=33778,Se=33779,Oe=35840,wo=35841,he=35842,Ee=35843,Ge=36196,Ce=37492,_e=37496,oe=37808,Ro=37809,Co=37810,Io=37811,pe=37812,Po=37813,Lo=37814,Do=37815,Uo=37816,No=37817,Fo=37818,Oo=37819,Bo=37820,zo=37821,fe=36492,ko=36494,Ue=36495,He=36283,$e=36284,ze=36285,Qe=36286;var gt=2300,it=2301;var At=0,Ve=1,Me=2;var Wc=3201;var Xc=0,qc=1,Y="",p="srgb",x="srgb-linear",Ho="linear",fi="srgb";var Yc=512,Zc=513,Jc=514,Go=515,$c=516,Kc=517,Qc=518,jc=519;var Vo="300 es",Wo=2000;class ys{addEventListener(_t,xt){if(this._listeners===void 0)this._listeners={};let vt=this._listeners;if(vt[_t]===void 0)vt[_t]=[];if(vt[_t].indexOf(xt)===-1)vt[_t].push(xt)}hasEventListener(_t,xt){let vt=this._listeners;if(vt===void 0)return!1;return vt[_t]!==void 0&&vt[_t].indexOf(xt)!==-1}removeEventListener(_t,xt){let vt=this._listeners;if(vt===void 0)return;let Mt=vt[_t];if(Mt!==void 0){let St=Mt.indexOf(xt);if(St!==-1)Mt.splice(St,1)}}dispatchEvent(_t){let xt=this._listeners;if(xt===void 0)return;let vt=xt[_t.type];if(vt!==void 0){_t.target=this;let Mt=vt.slice(0);for(let St=0,bt=Mt.length;St<bt;St++)Mt[St].call(this,_t);_t.target=null}}}var Ci=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bl=1234567,Tr=Math.PI/180,Cs=180/Math.PI;function Zi(){let _t=Math.random()*4294967295|0,xt=Math.random()*4294967295|0,vt=Math.random()*4294967295|0,Mt=Math.random()*4294967295|0;return(Ci[_t&255]+Ci[_t>>8&255]+Ci[_t>>16&255]+Ci[_t>>24&255]+"-"+Ci[xt&255]+Ci[xt>>8&255]+"-"+Ci[xt>>16&15|64]+Ci[xt>>24&255]+"-"+Ci[vt&63|128]+Ci[vt>>8&255]+"-"+Ci[vt>>16&255]+Ci[vt>>24&255]+Ci[Mt&255]+Ci[Mt>>8&255]+Ci[Mt>>16&255]+Ci[Mt>>24&255]).toLowerCase()}function ni(_t,xt,vt){return Math.max(xt,Math.min(vt,_t))}function Xo(_t,xt){return(_t%xt+xt)%xt}function jh(_t,xt,vt,Mt,St){return Mt+(_t-xt)*(St-Mt)/(vt-xt)}function tu(_t,xt,vt){if(_t!==xt)return(vt-_t)/(xt-_t);else return 0}function Ar(_t,xt,vt){return(1-vt)*_t+vt*xt}function eu(_t,xt,vt,Mt){return Ar(_t,xt,1-Math.exp(-vt*Mt))}function nu(_t,xt=1){return xt-Math.abs(Xo(_t,xt*2)-xt)}function iu(_t,xt,vt){if(_t<=xt)return 0;if(_t>=vt)return 1;return _t=(_t-xt)/(vt-xt),_t*_t*(3-2*_t)}function su(_t,xt,vt){if(_t<=xt)return 0;if(_t>=vt)return 1;return _t=(_t-xt)/(vt-xt),_t*_t*_t*(_t*(_t*6-15)+10)}function ru(_t,xt){return _t+Math.floor(Math.random()*(xt-_t+1))}function au(_t,xt){return _t+Math.random()*(xt-_t)}function ou(_t){return _t*(0.5-Math.random())}function lu(_t){if(_t!==void 0)bl=_t;let xt=bl+=1831565813;return xt=Math.imul(xt^xt>>>15,xt|1),xt^=xt+Math.imul(xt^xt>>>7,xt|61),((xt^xt>>>14)>>>0)/4294967296}function cu(_t){return _t*Tr}function hu(_t){return _t*Cs}function uu(_t){return(_t&_t-1)===0&&_t!==0}function du(_t){return Math.pow(2,Math.ceil(Math.log(_t)/Math.LN2))}function fu(_t){return Math.pow(2,Math.floor(Math.log(_t)/Math.LN2))}function pu(_t,xt,vt,Mt,St){let{cos:bt,sin:Et}=Math,Tt=bt(vt/2),wt=Et(vt/2),Rt=bt((xt+Mt)/2),Ct=Et((xt+Mt)/2),It=bt((xt-Mt)/2),Pt=Et((xt-Mt)/2),Ut=bt((Mt-xt)/2),Ot=Et((Mt-xt)/2);switch(St){case"XYX":_t.set(Tt*Ct,wt*It,wt*Pt,Tt*Rt);break;case"YZY":_t.set(wt*Pt,Tt*Ct,wt*It,Tt*Rt);break;case"ZXZ":_t.set(wt*It,wt*Pt,Tt*Ct,Tt*Rt);break;case"XZX":_t.set(Tt*Ct,wt*Ot,wt*Ut,Tt*Rt);break;case"YXY":_t.set(wt*Ut,Tt*Ct,wt*Ot,Tt*Rt);break;case"ZYZ":_t.set(wt*Ot,wt*Ut,Tt*Ct,Tt*Rt);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+St)}}function Yi(_t,xt){switch(xt.constructor){case Float32Array:return _t;case Uint32Array:return _t/4294967295;case Uint16Array:return _t/65535;case Uint8Array:return _t/255;case Int32Array:return Math.max(_t/2147483647,-1);case Int16Array:return Math.max(_t/32767,-1);case Int8Array:return Math.max(_t/127,-1);default:throw Error("Invalid component type.")}}function li(_t,xt){switch(xt.constructor){case Float32Array:return _t;case Uint32Array:return Math.round(_t*4294967295);case Uint16Array:return Math.round(_t*65535);case Uint8Array:return Math.round(_t*255);case Int32Array:return Math.round(_t*2147483647);case Int16Array:return Math.round(_t*32767);case Int8Array:return Math.round(_t*127);default:throw Error("Invalid component type.")}}var yt={DEG2RAD:Tr,RAD2DEG:Cs,generateUUID:Zi,clamp:ni,euclideanModulo:Xo,mapLinear:jh,inverseLerp:tu,lerp:Ar,damp:eu,pingpong:nu,smoothstep:iu,smootherstep:su,randInt:ru,randFloat:au,randFloatSpread:ou,seededRandom:lu,degToRad:cu,radToDeg:hu,isPowerOfTwo:uu,ceilPowerOfTwo:du,floorPowerOfTwo:fu,setQuaternionFromProperEuler:pu,normalize:li,denormalize:Yi};class o{constructor(_t=0,xt=0){o.prototype.isVector2=!0,this.x=_t,this.y=xt}get width(){return this.x}set width(_t){this.x=_t}get height(){return this.y}set height(_t){this.y=_t}set(_t,xt){return this.x=_t,this.y=xt,this}setScalar(_t){return this.x=_t,this.y=_t,this}setX(_t){return this.x=_t,this}setY(_t){return this.y=_t,this}setComponent(_t,xt){switch(_t){case 0:this.x=xt;break;case 1:this.y=xt;break;default:throw Error("index is out of range: "+_t)}return this}getComponent(_t){switch(_t){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+_t)}}clone(){return new this.constructor(this.x,this.y)}copy(_t){return this.x=_t.x,this.y=_t.y,this}add(_t){return this.x+=_t.x,this.y+=_t.y,this}addScalar(_t){return this.x+=_t,this.y+=_t,this}addVectors(_t,xt){return this.x=_t.x+xt.x,this.y=_t.y+xt.y,this}addScaledVector(_t,xt){return this.x+=_t.x*xt,this.y+=_t.y*xt,this}sub(_t){return this.x-=_t.x,this.y-=_t.y,this}subScalar(_t){return this.x-=_t,this.y-=_t,this}subVectors(_t,xt){return this.x=_t.x-xt.x,this.y=_t.y-xt.y,this}multiply(_t){return this.x*=_t.x,this.y*=_t.y,this}multiplyScalar(_t){return this.x*=_t,this.y*=_t,this}divide(_t){return this.x/=_t.x,this.y/=_t.y,this}divideScalar(_t){return this.multiplyScalar(1/_t)}applyMatrix3(_t){let xt=this.x,vt=this.y,Mt=_t.elements;return this.x=Mt[0]*xt+Mt[3]*vt+Mt[6],this.y=Mt[1]*xt+Mt[4]*vt+Mt[7],this}min(_t){return this.x=Math.min(this.x,_t.x),this.y=Math.min(this.y,_t.y),this}max(_t){return this.x=Math.max(this.x,_t.x),this.y=Math.max(this.y,_t.y),this}clamp(_t,xt){return this.x=ni(this.x,_t.x,xt.x),this.y=ni(this.y,_t.y,xt.y),this}clampScalar(_t,xt){return this.x=ni(this.x,_t,xt),this.y=ni(this.y,_t,xt),this}clampLength(_t,xt){let vt=this.length();return this.divideScalar(vt||1).multiplyScalar(ni(vt,_t,xt))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(_t){return this.x*_t.x+this.y*_t.y}cross(_t){return this.x*_t.y-this.y*_t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(_t){let xt=Math.sqrt(this.lengthSq()*_t.lengthSq());if(xt===0)return Math.PI/2;let vt=this.dot(_t)/xt;return Math.acos(ni(vt,-1,1))}distanceTo(_t){return Math.sqrt(this.distanceToSquared(_t))}distanceToSquared(_t){let xt=this.x-_t.x,vt=this.y-_t.y;return xt*xt+vt*vt}manhattanDistanceTo(_t){return Math.abs(this.x-_t.x)+Math.abs(this.y-_t.y)}setLength(_t){return this.normalize().multiplyScalar(_t)}lerp(_t,xt){return this.x+=(_t.x-this.x)*xt,this.y+=(_t.y-this.y)*xt,this}lerpVectors(_t,xt,vt){return this.x=_t.x+(xt.x-_t.x)*vt,this.y=_t.y+(xt.y-_t.y)*vt,this}equals(_t){return _t.x===this.x&&_t.y===this.y}fromArray(_t,xt=0){return this.x=_t[xt],this.y=_t[xt+1],this}toArray(_t=[],xt=0){return _t[xt]=this.x,_t[xt+1]=this.y,_t}fromBufferAttribute(_t,xt){return this.x=_t.getX(xt),this.y=_t.getY(xt),this}rotateAround(_t,xt){let vt=Math.cos(xt),Mt=Math.sin(xt),St=this.x-_t.x,bt=this.y-_t.y;return this.x=St*vt-bt*Mt+_t.x,this.y=St*Mt+bt*vt+_t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Q{constructor(_t=0,xt=0,vt=0,Mt=1){this.isQuaternion=!0,this._x=_t,this._y=xt,this._z=vt,this._w=Mt}static slerpFlat(_t,xt,vt,Mt,St,bt,Et){let Tt=vt[Mt+0],wt=vt[Mt+1],Rt=vt[Mt+2],Ct=vt[Mt+3],It=St[bt+0],Pt=St[bt+1],Ut=St[bt+2],Ot=St[bt+3];if(Et===0){_t[xt+0]=Tt,_t[xt+1]=wt,_t[xt+2]=Rt,_t[xt+3]=Ct;return}if(Et===1){_t[xt+0]=It,_t[xt+1]=Pt,_t[xt+2]=Ut,_t[xt+3]=Ot;return}if(Ct!==Ot||Tt!==It||wt!==Pt||Rt!==Ut){let zt=1-Et,Dt=Tt*It+wt*Pt+Rt*Ut+Ct*Ot,Lt=Dt>=0?1:-1,Vt=1-Dt*Dt;if(Vt>Number.EPSILON){let Wt=Math.sqrt(Vt),$t=Math.atan2(Wt,Dt*Lt);zt=Math.sin(zt*$t)/Wt,Et=Math.sin(Et*$t)/Wt}let Bt=Et*Lt;if(Tt=Tt*zt+It*Bt,wt=wt*zt+Pt*Bt,Rt=Rt*zt+Ut*Bt,Ct=Ct*zt+Ot*Bt,zt===1-Et){let Wt=1/Math.sqrt(Tt*Tt+wt*wt+Rt*Rt+Ct*Ct);Tt*=Wt,wt*=Wt,Rt*=Wt,Ct*=Wt}}_t[xt]=Tt,_t[xt+1]=wt,_t[xt+2]=Rt,_t[xt+3]=Ct}static multiplyQuaternionsFlat(_t,xt,vt,Mt,St,bt){let Et=vt[Mt],Tt=vt[Mt+1],wt=vt[Mt+2],Rt=vt[Mt+3],Ct=St[bt],It=St[bt+1],Pt=St[bt+2],Ut=St[bt+3];return _t[xt]=Et*Ut+Rt*Ct+Tt*Pt-wt*It,_t[xt+1]=Tt*Ut+Rt*It+wt*Ct-Et*Pt,_t[xt+2]=wt*Ut+Rt*Pt+Et*It-Tt*Ct,_t[xt+3]=Rt*Ut-Et*Ct-Tt*It-wt*Pt,_t}get x(){return this._x}set x(_t){this._x=_t,this._onChangeCallback()}get y(){return this._y}set y(_t){this._y=_t,this._onChangeCallback()}get z(){return this._z}set z(_t){this._z=_t,this._onChangeCallback()}get w(){return this._w}set w(_t){this._w=_t,this._onChangeCallback()}set(_t,xt,vt,Mt){return this._x=_t,this._y=xt,this._z=vt,this._w=Mt,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(_t){return this._x=_t.x,this._y=_t.y,this._z=_t.z,this._w=_t.w,this._onChangeCallback(),this}setFromEuler(_t,xt=!0){let{_x:vt,_y:Mt,_z:St,_order:bt}=_t,{cos:Et,sin:Tt}=Math,wt=Et(vt/2),Rt=Et(Mt/2),Ct=Et(St/2),It=Tt(vt/2),Pt=Tt(Mt/2),Ut=Tt(St/2);switch(bt){case"XYZ":this._x=It*Rt*Ct+wt*Pt*Ut,this._y=wt*Pt*Ct-It*Rt*Ut,this._z=wt*Rt*Ut+It*Pt*Ct,this._w=wt*Rt*Ct-It*Pt*Ut;break;case"YXZ":this._x=It*Rt*Ct+wt*Pt*Ut,this._y=wt*Pt*Ct-It*Rt*Ut,this._z=wt*Rt*Ut-It*Pt*Ct,this._w=wt*Rt*Ct+It*Pt*Ut;break;case"ZXY":this._x=It*Rt*Ct-wt*Pt*Ut,this._y=wt*Pt*Ct+It*Rt*Ut,this._z=wt*Rt*Ut+It*Pt*Ct,this._w=wt*Rt*Ct-It*Pt*Ut;break;case"ZYX":this._x=It*Rt*Ct-wt*Pt*Ut,this._y=wt*Pt*Ct+It*Rt*Ut,this._z=wt*Rt*Ut-It*Pt*Ct,this._w=wt*Rt*Ct+It*Pt*Ut;break;case"YZX":this._x=It*Rt*Ct+wt*Pt*Ut,this._y=wt*Pt*Ct+It*Rt*Ut,this._z=wt*Rt*Ut-It*Pt*Ct,this._w=wt*Rt*Ct-It*Pt*Ut;break;case"XZY":this._x=It*Rt*Ct-wt*Pt*Ut,this._y=wt*Pt*Ct-It*Rt*Ut,this._z=wt*Rt*Ut+It*Pt*Ct,this._w=wt*Rt*Ct+It*Pt*Ut;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+bt)}if(xt===!0)this._onChangeCallback();return this}setFromAxisAngle(_t,xt){let vt=xt/2,Mt=Math.sin(vt);return this._x=_t.x*Mt,this._y=_t.y*Mt,this._z=_t.z*Mt,this._w=Math.cos(vt),this._onChangeCallback(),this}setFromRotationMatrix(_t){let xt=_t.elements,vt=xt[0],Mt=xt[4],St=xt[8],bt=xt[1],Et=xt[5],Tt=xt[9],wt=xt[2],Rt=xt[6],Ct=xt[10],It=vt+Et+Ct;if(It>0){let Pt=0.5/Math.sqrt(It+1);this._w=0.25/Pt,this._x=(Rt-Tt)*Pt,this._y=(St-wt)*Pt,this._z=(bt-Mt)*Pt}else if(vt>Et&&vt>Ct){let Pt=2*Math.sqrt(1+vt-Et-Ct);this._w=(Rt-Tt)/Pt,this._x=0.25*Pt,this._y=(Mt+bt)/Pt,this._z=(St+wt)/Pt}else if(Et>Ct){let Pt=2*Math.sqrt(1+Et-vt-Ct);this._w=(St-wt)/Pt,this._x=(Mt+bt)/Pt,this._y=0.25*Pt,this._z=(Tt+Rt)/Pt}else{let Pt=2*Math.sqrt(1+Ct-vt-Et);this._w=(bt-Mt)/Pt,this._x=(St+wt)/Pt,this._y=(Tt+Rt)/Pt,this._z=0.25*Pt}return this._onChangeCallback(),this}setFromUnitVectors(_t,xt){let vt=_t.dot(xt)+1;if(vt<0.00000001)if(vt=0,Math.abs(_t.x)>Math.abs(_t.z))this._x=-_t.y,this._y=_t.x,this._z=0,this._w=vt;else this._x=0,this._y=-_t.z,this._z=_t.y,this._w=vt;else this._x=_t.y*xt.z-_t.z*xt.y,this._y=_t.z*xt.x-_t.x*xt.z,this._z=_t.x*xt.y-_t.y*xt.x,this._w=vt;return this.normalize()}angleTo(_t){return 2*Math.acos(Math.abs(ni(this.dot(_t),-1,1)))}rotateTowards(_t,xt){let vt=this.angleTo(_t);if(vt===0)return this;let Mt=Math.min(1,xt/vt);return this.slerp(_t,Mt),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(_t){return this._x*_t._x+this._y*_t._y+this._z*_t._z+this._w*_t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let _t=this.length();if(_t===0)this._x=0,this._y=0,this._z=0,this._w=1;else _t=1/_t,this._x=this._x*_t,this._y=this._y*_t,this._z=this._z*_t,this._w=this._w*_t;return this._onChangeCallback(),this}multiply(_t){return this.multiplyQuaternions(this,_t)}premultiply(_t){return this.multiplyQuaternions(_t,this)}multiplyQuaternions(_t,xt){let{_x:vt,_y:Mt,_z:St,_w:bt}=_t,{_x:Et,_y:Tt,_z:wt,_w:Rt}=xt;return this._x=vt*Rt+bt*Et+Mt*wt-St*Tt,this._y=Mt*Rt+bt*Tt+St*Et-vt*wt,this._z=St*Rt+bt*wt+vt*Tt-Mt*Et,this._w=bt*Rt-vt*Et-Mt*Tt-St*wt,this._onChangeCallback(),this}slerp(_t,xt){if(xt===0)return this;if(xt===1)return this.copy(_t);let vt=this._x,Mt=this._y,St=this._z,bt=this._w,Et=bt*_t._w+vt*_t._x+Mt*_t._y+St*_t._z;if(Et<0)this._w=-_t._w,this._x=-_t._x,this._y=-_t._y,this._z=-_t._z,Et=-Et;else this.copy(_t);if(Et>=1)return this._w=bt,this._x=vt,this._y=Mt,this._z=St,this;let Tt=1-Et*Et;if(Tt<=Number.EPSILON){let Pt=1-xt;return this._w=Pt*bt+xt*this._w,this._x=Pt*vt+xt*this._x,this._y=Pt*Mt+xt*this._y,this._z=Pt*St+xt*this._z,this.normalize(),this}let wt=Math.sqrt(Tt),Rt=Math.atan2(wt,Et),Ct=Math.sin((1-xt)*Rt)/wt,It=Math.sin(xt*Rt)/wt;return this._w=bt*Ct+this._w*It,this._x=vt*Ct+this._x*It,this._y=Mt*Ct+this._y*It,this._z=St*Ct+this._z*It,this._onChangeCallback(),this}slerpQuaternions(_t,xt,vt){return this.copy(_t).slerp(xt,vt)}random(){let _t=2*Math.PI*Math.random(),xt=2*Math.PI*Math.random(),vt=Math.random(),Mt=Math.sqrt(1-vt),St=Math.sqrt(vt);return this.set(Mt*Math.sin(_t),Mt*Math.cos(_t),St*Math.sin(xt),St*Math.cos(xt))}equals(_t){return _t._x===this._x&&_t._y===this._y&&_t._z===this._z&&_t._w===this._w}fromArray(_t,xt=0){return this._x=_t[xt],this._y=_t[xt+1],this._z=_t[xt+2],this._w=_t[xt+3],this._onChangeCallback(),this}toArray(_t=[],xt=0){return _t[xt]=this._x,_t[xt+1]=this._y,_t[xt+2]=this._z,_t[xt+3]=this._w,_t}fromBufferAttribute(_t,xt){return this._x=_t.getX(xt),this._y=_t.getY(xt),this._z=_t.getZ(xt),this._w=_t.getW(xt),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(_t){return this._onChangeCallback=_t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class e{constructor(_t=0,xt=0,vt=0){e.prototype.isVector3=!0,this.x=_t,this.y=xt,this.z=vt}set(_t,xt,vt){if(vt===void 0)vt=this.z;return this.x=_t,this.y=xt,this.z=vt,this}setScalar(_t){return this.x=_t,this.y=_t,this.z=_t,this}setX(_t){return this.x=_t,this}setY(_t){return this.y=_t,this}setZ(_t){return this.z=_t,this}setComponent(_t,xt){switch(_t){case 0:this.x=xt;break;case 1:this.y=xt;break;case 2:this.z=xt;break;default:throw Error("index is out of range: "+_t)}return this}getComponent(_t){switch(_t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+_t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(_t){return this.x=_t.x,this.y=_t.y,this.z=_t.z,this}add(_t){return this.x+=_t.x,this.y+=_t.y,this.z+=_t.z,this}addScalar(_t){return this.x+=_t,this.y+=_t,this.z+=_t,this}addVectors(_t,xt){return this.x=_t.x+xt.x,this.y=_t.y+xt.y,this.z=_t.z+xt.z,this}addScaledVector(_t,xt){return this.x+=_t.x*xt,this.y+=_t.y*xt,this.z+=_t.z*xt,this}sub(_t){return this.x-=_t.x,this.y-=_t.y,this.z-=_t.z,this}subScalar(_t){return this.x-=_t,this.y-=_t,this.z-=_t,this}subVectors(_t,xt){return this.x=_t.x-xt.x,this.y=_t.y-xt.y,this.z=_t.z-xt.z,this}multiply(_t){return this.x*=_t.x,this.y*=_t.y,this.z*=_t.z,this}multiplyScalar(_t){return this.x*=_t,this.y*=_t,this.z*=_t,this}multiplyVectors(_t,xt){return this.x=_t.x*xt.x,this.y=_t.y*xt.y,this.z=_t.z*xt.z,this}applyEuler(_t){return this.applyQuaternion(El.setFromEuler(_t))}applyAxisAngle(_t,xt){return this.applyQuaternion(El.setFromAxisAngle(_t,xt))}applyMatrix3(_t){let xt=this.x,vt=this.y,Mt=this.z,St=_t.elements;return this.x=St[0]*xt+St[3]*vt+St[6]*Mt,this.y=St[1]*xt+St[4]*vt+St[7]*Mt,this.z=St[2]*xt+St[5]*vt+St[8]*Mt,this}applyNormalMatrix(_t){return this.applyMatrix3(_t).normalize()}applyMatrix4(_t){let xt=this.x,vt=this.y,Mt=this.z,St=_t.elements,bt=1/(St[3]*xt+St[7]*vt+St[11]*Mt+St[15]);return this.x=(St[0]*xt+St[4]*vt+St[8]*Mt+St[12])*bt,this.y=(St[1]*xt+St[5]*vt+St[9]*Mt+St[13])*bt,this.z=(St[2]*xt+St[6]*vt+St[10]*Mt+St[14])*bt,this}applyQuaternion(_t){let xt=this.x,vt=this.y,Mt=this.z,{x:St,y:bt,z:Et,w:Tt}=_t,wt=2*(bt*Mt-Et*vt),Rt=2*(Et*xt-St*Mt),Ct=2*(St*vt-bt*xt);return this.x=xt+Tt*wt+bt*Ct-Et*Rt,this.y=vt+Tt*Rt+Et*wt-St*Ct,this.z=Mt+Tt*Ct+St*Rt-bt*wt,this}project(_t){return this.applyMatrix4(_t.matrixWorldInverse).applyMatrix4(_t.projectionMatrix)}unproject(_t){return this.applyMatrix4(_t.projectionMatrixInverse).applyMatrix4(_t.matrixWorld)}transformDirection(_t){let xt=this.x,vt=this.y,Mt=this.z,St=_t.elements;return this.x=St[0]*xt+St[4]*vt+St[8]*Mt,this.y=St[1]*xt+St[5]*vt+St[9]*Mt,this.z=St[2]*xt+St[6]*vt+St[10]*Mt,this.normalize()}divide(_t){return this.x/=_t.x,this.y/=_t.y,this.z/=_t.z,this}divideScalar(_t){return this.multiplyScalar(1/_t)}min(_t){return this.x=Math.min(this.x,_t.x),this.y=Math.min(this.y,_t.y),this.z=Math.min(this.z,_t.z),this}max(_t){return this.x=Math.max(this.x,_t.x),this.y=Math.max(this.y,_t.y),this.z=Math.max(this.z,_t.z),this}clamp(_t,xt){return this.x=ni(this.x,_t.x,xt.x),this.y=ni(this.y,_t.y,xt.y),this.z=ni(this.z,_t.z,xt.z),this}clampScalar(_t,xt){return this.x=ni(this.x,_t,xt),this.y=ni(this.y,_t,xt),this.z=ni(this.z,_t,xt),this}clampLength(_t,xt){let vt=this.length();return this.divideScalar(vt||1).multiplyScalar(ni(vt,_t,xt))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(_t){return this.x*_t.x+this.y*_t.y+this.z*_t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(_t){return this.normalize().multiplyScalar(_t)}lerp(_t,xt){return this.x+=(_t.x-this.x)*xt,this.y+=(_t.y-this.y)*xt,this.z+=(_t.z-this.z)*xt,this}lerpVectors(_t,xt,vt){return this.x=_t.x+(xt.x-_t.x)*vt,this.y=_t.y+(xt.y-_t.y)*vt,this.z=_t.z+(xt.z-_t.z)*vt,this}cross(_t){return this.crossVectors(this,_t)}crossVectors(_t,xt){let{x:vt,y:Mt,z:St}=_t,{x:bt,y:Et,z:Tt}=xt;return this.x=Mt*Tt-St*Et,this.y=St*bt-vt*Tt,this.z=vt*Et-Mt*bt,this}projectOnVector(_t){let xt=_t.lengthSq();if(xt===0)return this.set(0,0,0);let vt=_t.dot(this)/xt;return this.copy(_t).multiplyScalar(vt)}projectOnPlane(_t){return ka.copy(this).projectOnVector(_t),this.sub(ka)}reflect(_t){return this.sub(ka.copy(_t).multiplyScalar(2*this.dot(_t)))}angleTo(_t){let xt=Math.sqrt(this.lengthSq()*_t.lengthSq());if(xt===0)return Math.PI/2;let vt=this.dot(_t)/xt;return Math.acos(ni(vt,-1,1))}distanceTo(_t){return Math.sqrt(this.distanceToSquared(_t))}distanceToSquared(_t){let xt=this.x-_t.x,vt=this.y-_t.y,Mt=this.z-_t.z;return xt*xt+vt*vt+Mt*Mt}manhattanDistanceTo(_t){return Math.abs(this.x-_t.x)+Math.abs(this.y-_t.y)+Math.abs(this.z-_t.z)}setFromSpherical(_t){return this.setFromSphericalCoords(_t.radius,_t.phi,_t.theta)}setFromSphericalCoords(_t,xt,vt){let Mt=Math.sin(xt)*_t;return this.x=Mt*Math.sin(vt),this.y=Math.cos(xt)*_t,this.z=Mt*Math.cos(vt),this}setFromCylindrical(_t){return this.setFromCylindricalCoords(_t.radius,_t.theta,_t.y)}setFromCylindricalCoords(_t,xt,vt){return this.x=_t*Math.sin(xt),this.y=vt,this.z=_t*Math.cos(xt),this}setFromMatrixPosition(_t){let xt=_t.elements;return this.x=xt[12],this.y=xt[13],this.z=xt[14],this}setFromMatrixScale(_t){let xt=this.setFromMatrixColumn(_t,0).length(),vt=this.setFromMatrixColumn(_t,1).length(),Mt=this.setFromMatrixColumn(_t,2).length();return this.x=xt,this.y=vt,this.z=Mt,this}setFromMatrixColumn(_t,xt){return this.fromArray(_t.elements,xt*4)}setFromMatrix3Column(_t,xt){return this.fromArray(_t.elements,xt*3)}setFromEuler(_t){return this.x=_t._x,this.y=_t._y,this.z=_t._z,this}setFromColor(_t){return this.x=_t.r,this.y=_t.g,this.z=_t.b,this}equals(_t){return _t.x===this.x&&_t.y===this.y&&_t.z===this.z}fromArray(_t,xt=0){return this.x=_t[xt],this.y=_t[xt+1],this.z=_t[xt+2],this}toArray(_t=[],xt=0){return _t[xt]=this.x,_t[xt+1]=this.y,_t[xt+2]=this.z,_t}fromBufferAttribute(_t,xt){return this.x=_t.getX(xt),this.y=_t.getY(xt),this.z=_t.getZ(xt),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let _t=Math.random()*Math.PI*2,xt=Math.random()*2-1,vt=Math.sqrt(1-xt*xt);return this.x=vt*Math.cos(_t),this.y=xt,this.z=vt*Math.sin(_t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var ka=new e,El=new Q;class jn{constructor(_t,xt,vt,Mt,St,bt,Et,Tt,wt){if(jn.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],_t!==void 0)this.set(_t,xt,vt,Mt,St,bt,Et,Tt,wt)}set(_t,xt,vt,Mt,St,bt,Et,Tt,wt){let Rt=this.elements;return Rt[0]=_t,Rt[1]=Mt,Rt[2]=Et,Rt[3]=xt,Rt[4]=St,Rt[5]=Tt,Rt[6]=vt,Rt[7]=bt,Rt[8]=wt,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(_t){let xt=this.elements,vt=_t.elements;return xt[0]=vt[0],xt[1]=vt[1],xt[2]=vt[2],xt[3]=vt[3],xt[4]=vt[4],xt[5]=vt[5],xt[6]=vt[6],xt[7]=vt[7],xt[8]=vt[8],this}extractBasis(_t,xt,vt){return _t.setFromMatrix3Column(this,0),xt.setFromMatrix3Column(this,1),vt.setFromMatrix3Column(this,2),this}setFromMatrix4(_t){let xt=_t.elements;return this.set(xt[0],xt[4],xt[8],xt[1],xt[5],xt[9],xt[2],xt[6],xt[10]),this}multiply(_t){return this.multiplyMatrices(this,_t)}premultiply(_t){return this.multiplyMatrices(_t,this)}multiplyMatrices(_t,xt){let vt=_t.elements,Mt=xt.elements,St=this.elements,bt=vt[0],Et=vt[3],Tt=vt[6],wt=vt[1],Rt=vt[4],Ct=vt[7],It=vt[2],Pt=vt[5],Ut=vt[8],Ot=Mt[0],zt=Mt[3],Dt=Mt[6],Lt=Mt[1],Vt=Mt[4],Bt=Mt[7],Wt=Mt[2],$t=Mt[5],Xt=Mt[8];return St[0]=bt*Ot+Et*Lt+Tt*Wt,St[3]=bt*zt+Et*Vt+Tt*$t,St[6]=bt*Dt+Et*Bt+Tt*Xt,St[1]=wt*Ot+Rt*Lt+Ct*Wt,St[4]=wt*zt+Rt*Vt+Ct*$t,St[7]=wt*Dt+Rt*Bt+Ct*Xt,St[2]=It*Ot+Pt*Lt+Ut*Wt,St[5]=It*zt+Pt*Vt+Ut*$t,St[8]=It*Dt+Pt*Bt+Ut*Xt,this}multiplyScalar(_t){let xt=this.elements;return xt[0]*=_t,xt[3]*=_t,xt[6]*=_t,xt[1]*=_t,xt[4]*=_t,xt[7]*=_t,xt[2]*=_t,xt[5]*=_t,xt[8]*=_t,this}determinant(){let _t=this.elements,xt=_t[0],vt=_t[1],Mt=_t[2],St=_t[3],bt=_t[4],Et=_t[5],Tt=_t[6],wt=_t[7],Rt=_t[8];return xt*bt*Rt-xt*Et*wt-vt*St*Rt+vt*Et*Tt+Mt*St*wt-Mt*bt*Tt}invert(){let _t=this.elements,xt=_t[0],vt=_t[1],Mt=_t[2],St=_t[3],bt=_t[4],Et=_t[5],Tt=_t[6],wt=_t[7],Rt=_t[8],Ct=Rt*bt-Et*wt,It=Et*Tt-Rt*St,Pt=wt*St-bt*Tt,Ut=xt*Ct+vt*It+Mt*Pt;if(Ut===0)return this.set(0,0,0,0,0,0,0,0,0);let Ot=1/Ut;return _t[0]=Ct*Ot,_t[1]=(Mt*wt-Rt*vt)*Ot,_t[2]=(Et*vt-Mt*bt)*Ot,_t[3]=It*Ot,_t[4]=(Rt*xt-Mt*Tt)*Ot,_t[5]=(Mt*St-Et*xt)*Ot,_t[6]=Pt*Ot,_t[7]=(vt*Tt-wt*xt)*Ot,_t[8]=(bt*xt-vt*St)*Ot,this}transpose(){let _t,xt=this.elements;return _t=xt[1],xt[1]=xt[3],xt[3]=_t,_t=xt[2],xt[2]=xt[6],xt[6]=_t,_t=xt[5],xt[5]=xt[7],xt[7]=_t,this}getNormalMatrix(_t){return this.setFromMatrix4(_t).invert().transpose()}transposeIntoArray(_t){let xt=this.elements;return _t[0]=xt[0],_t[1]=xt[3],_t[2]=xt[6],_t[3]=xt[1],_t[4]=xt[4],_t[5]=xt[7],_t[6]=xt[2],_t[7]=xt[5],_t[8]=xt[8],this}setUvTransform(_t,xt,vt,Mt,St,bt,Et){let Tt=Math.cos(St),wt=Math.sin(St);return this.set(vt*Tt,vt*wt,-vt*(Tt*bt+wt*Et)+bt+_t,-Mt*wt,Mt*Tt,-Mt*(-wt*bt+Tt*Et)+Et+xt,0,0,1),this}scale(_t,xt){return this.premultiply(Ha.makeScale(_t,xt)),this}rotate(_t){return this.premultiply(Ha.makeRotation(-_t)),this}translate(_t,xt){return this.premultiply(Ha.makeTranslation(_t,xt)),this}makeTranslation(_t,xt){if(_t.isVector2)this.set(1,0,_t.x,0,1,_t.y,0,0,1);else this.set(1,0,_t,0,1,xt,0,0,1);return this}makeRotation(_t){let xt=Math.cos(_t),vt=Math.sin(_t);return this.set(xt,-vt,0,vt,xt,0,0,0,1),this}makeScale(_t,xt){return this.set(_t,0,0,0,xt,0,0,0,1),this}equals(_t){let xt=this.elements,vt=_t.elements;for(let Mt=0;Mt<9;Mt++)if(xt[Mt]!==vt[Mt])return!1;return!0}fromArray(_t,xt=0){for(let vt=0;vt<9;vt++)this.elements[vt]=_t[vt+xt];return this}toArray(_t=[],xt=0){let vt=this.elements;return _t[xt]=vt[0],_t[xt+1]=vt[1],_t[xt+2]=vt[2],_t[xt+3]=vt[3],_t[xt+4]=vt[4],_t[xt+5]=vt[5],_t[xt+6]=vt[6],_t[xt+7]=vt[7],_t[xt+8]=vt[8],_t}clone(){return new this.constructor().fromArray(this.elements)}}var Ha=new jn;function qo(_t){for(let xt=_t.length-1;xt>=0;--xt)if(_t[xt]>=65535)return!0;return!1}function sr(_t){return document.createElementNS("http://www.w3.org/1999/xhtml",_t)}function th(){let _t=sr("canvas");return _t.style.display="block",_t}var Tl={};function rr(_t){if(_t in Tl)return;Tl[_t]=!0,console.warn(_t)}function eh(_t,xt,vt){return new Promise(function(Mt,St){function bt(){switch(_t.clientWaitSync(xt,_t.SYNC_FLUSH_COMMANDS_BIT,0)){case _t.WAIT_FAILED:St();break;case _t.TIMEOUT_EXPIRED:setTimeout(bt,vt);break;default:Mt()}}setTimeout(bt,vt)})}var Al=new jn().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),wl=new jn().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function mu(){let _t={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(St,bt,Et){if(this.enabled===!1||bt===Et||!bt||!Et)return St;if(this.spaces[bt].transfer==="srgb")St.r=hs(St.r),St.g=hs(St.g),St.b=hs(St.b);if(this.spaces[bt].primaries!==this.spaces[Et].primaries)St.applyMatrix3(this.spaces[bt].toXYZ),St.applyMatrix3(this.spaces[Et].fromXYZ);if(this.spaces[Et].transfer==="srgb")St.r=ir(St.r),St.g=ir(St.g),St.b=ir(St.b);return St},workingToColorSpace:function(St,bt){return this.convert(St,this.workingColorSpace,bt)},colorSpaceToWorking:function(St,bt){return this.convert(St,bt,this.workingColorSpace)},getPrimaries:function(St){return this.spaces[St].primaries},getTransfer:function(St){if(St==="")return"linear";return this.spaces[St].transfer},getToneMappingMode:function(St){return this.spaces[St].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(St,bt=this.workingColorSpace){return St.fromArray(this.spaces[bt].luminanceCoefficients)},define:function(St){Object.assign(this.spaces,St)},_getMatrix:function(St,bt,Et){return St.copy(this.spaces[bt].toXYZ).multiply(this.spaces[Et].fromXYZ)},_getDrawingBufferColorSpace:function(St){return this.spaces[St].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(St=this.workingColorSpace){return this.spaces[St].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(St,bt){return rr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),_t.workingToColorSpace(St,bt)},toWorkingColorSpace:function(St,bt){return rr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),_t.colorSpaceToWorking(St,bt)}},xt=[0.64,0.33,0.3,0.6,0.15,0.06],vt=[0.2126,0.7152,0.0722],Mt=[0.3127,0.329];return _t.define({["srgb-linear"]:{primaries:xt,whitePoint:Mt,transfer:"linear",toXYZ:Al,fromXYZ:wl,luminanceCoefficients:vt,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:xt,whitePoint:Mt,transfer:"srgb",toXYZ:Al,fromXYZ:wl,luminanceCoefficients:vt,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),_t}var l=mu();function hs(_t){return _t<0.04045?_t*0.0773993808:Math.pow(_t*0.9478672986+0.0521327014,2.4)}function ir(_t){return _t<0.0031308?_t*12.92:1.055*Math.pow(_t,0.41666)-0.055}var zs;class Yo{static getDataURL(_t,xt="image/png"){if(/^data:/i.test(_t.src))return _t.src;if(typeof HTMLCanvasElement>"u")return _t.src;let vt;if(_t instanceof HTMLCanvasElement)vt=_t;else{if(zs===void 0)zs=sr("canvas");zs.width=_t.width,zs.height=_t.height;let Mt=zs.getContext("2d");if(_t instanceof ImageData)Mt.putImageData(_t,0,0);else Mt.drawImage(_t,0,0,_t.width,_t.height);vt=zs}return vt.toDataURL(xt)}static sRGBToLinear(_t){if(typeof HTMLImageElement<"u"&&_t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_t instanceof ImageBitmap){let xt=sr("canvas");xt.width=_t.width,xt.height=_t.height;let vt=xt.getContext("2d");vt.drawImage(_t,0,0,_t.width,_t.height);let Mt=vt.getImageData(0,0,_t.width,_t.height),St=Mt.data;for(let bt=0;bt<St.length;bt++)St[bt]=hs(St[bt]/255)*255;return vt.putImageData(Mt,0,0),xt}else if(_t.data){let xt=_t.data.slice(0);for(let vt=0;vt<xt.length;vt++)if(xt instanceof Uint8Array||xt instanceof Uint8ClampedArray)xt[vt]=Math.floor(hs(xt[vt]/255)*255);else xt[vt]=hs(xt[vt]);return{data:xt,width:_t.width,height:_t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),_t}}var gu=0;class Lr{constructor(_t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=Zi(),this.data=_t,this.dataReady=!0,this.version=0}getSize(_t){let xt=this.data;if(typeof HTMLVideoElement<"u"&&xt instanceof HTMLVideoElement)_t.set(xt.videoWidth,xt.videoHeight,0);else if(xt instanceof VideoFrame)_t.set(xt.displayHeight,xt.displayWidth,0);else if(xt!==null)_t.set(xt.width,xt.height,xt.depth||0);else _t.set(0,0,0);return _t}set needsUpdate(_t){if(_t===!0)this.version++}toJSON(_t){let xt=_t===void 0||typeof _t==="string";if(!xt&&_t.images[this.uuid]!==void 0)return _t.images[this.uuid];let vt={uuid:this.uuid,url:""},Mt=this.data;if(Mt!==null){let St;if(Array.isArray(Mt)){St=[];for(let bt=0,Et=Mt.length;bt<Et;bt++)if(Mt[bt].isDataTexture)St.push(Ga(Mt[bt].image));else St.push(Ga(Mt[bt]))}else St=Ga(Mt);vt.url=St}if(!xt)_t.images[this.uuid]=vt;return vt}}function Ga(_t){if(typeof HTMLImageElement<"u"&&_t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_t instanceof ImageBitmap)return Yo.getDataURL(_t);else if(_t.data)return{data:Array.from(_t.data),width:_t.width,height:_t.height,type:_t.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var _u=0,Va=new e;class v extends ys{constructor(_t=v.DEFAULT_IMAGE,xt=v.DEFAULT_MAPPING,vt=1001,Mt=1001,St=1006,bt=1008,Et=1023,Tt=1009,wt=v.DEFAULT_ANISOTROPY,Rt=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=Zi(),this.name="",this.source=new Lr(_t),this.mipmaps=[],this.mapping=xt,this.channel=0,this.wrapS=vt,this.wrapT=Mt,this.magFilter=St,this.minFilter=bt,this.anisotropy=wt,this.format=Et,this.internalFormat=null,this.type=Tt,this.offset=new o(0,0),this.repeat=new o(1,1),this.center=new o(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=Rt,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=_t&&_t.depth&&_t.depth>1?!0:!1,this.pmremVersion=0}get width(){return this.source.getSize(Va).x}get height(){return this.source.getSize(Va).y}get depth(){return this.source.getSize(Va).z}get image(){return this.source.data}set image(_t=null){this.source.data=_t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(_t,xt){this.updateRanges.push({start:_t,count:xt})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(_t){return this.name=_t.name,this.source=_t.source,this.mipmaps=_t.mipmaps.slice(0),this.mapping=_t.mapping,this.channel=_t.channel,this.wrapS=_t.wrapS,this.wrapT=_t.wrapT,this.magFilter=_t.magFilter,this.minFilter=_t.minFilter,this.anisotropy=_t.anisotropy,this.format=_t.format,this.internalFormat=_t.internalFormat,this.type=_t.type,this.offset.copy(_t.offset),this.repeat.copy(_t.repeat),this.center.copy(_t.center),this.rotation=_t.rotation,this.matrixAutoUpdate=_t.matrixAutoUpdate,this.matrix.copy(_t.matrix),this.generateMipmaps=_t.generateMipmaps,this.premultiplyAlpha=_t.premultiplyAlpha,this.flipY=_t.flipY,this.unpackAlignment=_t.unpackAlignment,this.colorSpace=_t.colorSpace,this.renderTarget=_t.renderTarget,this.isRenderTargetTexture=_t.isRenderTargetTexture,this.isArrayTexture=_t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(_t.userData)),this.needsUpdate=!0,this}setValues(_t){for(let xt in _t){let vt=_t[xt];if(vt===void 0){console.warn(`THREE.Texture.setValues(): parameter '${xt}' has value of undefined.`);continue}let Mt=this[xt];if(Mt===void 0){console.warn(`THREE.Texture.setValues(): property '${xt}' does not exist.`);continue}if(Mt&&vt&&(Mt.isVector2&&vt.isVector2))Mt.copy(vt);else if(Mt&&vt&&(Mt.isVector3&&vt.isVector3))Mt.copy(vt);else if(Mt&&vt&&(Mt.isMatrix3&&vt.isMatrix3))Mt.copy(vt);else this[xt]=vt}}toJSON(_t){let xt=_t===void 0||typeof _t==="string";if(!xt&&_t.textures[this.uuid]!==void 0)return _t.textures[this.uuid];let vt={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(_t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)vt.userData=this.userData;if(!xt)_t.textures[this.uuid]=vt;return vt}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(_t){if(this.mapping!==300)return _t;if(_t.applyMatrix3(this.matrix),_t.x<0||_t.x>1)switch(this.wrapS){case 1000:_t.x=_t.x-Math.floor(_t.x);break;case 1001:_t.x=_t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(_t.x)%2)===1)_t.x=Math.ceil(_t.x)-_t.x;else _t.x=_t.x-Math.floor(_t.x);break}if(_t.y<0||_t.y>1)switch(this.wrapT){case 1000:_t.y=_t.y-Math.floor(_t.y);break;case 1001:_t.y=_t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(_t.y)%2)===1)_t.y=Math.ceil(_t.y)-_t.y;else _t.y=_t.y-Math.floor(_t.y);break}if(this.flipY)_t.y=1-_t.y;return _t}set needsUpdate(_t){if(_t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(_t){if(_t===!0)this.pmremVersion++}}v.DEFAULT_IMAGE=null;v.DEFAULT_MAPPING=300;v.DEFAULT_ANISOTROPY=1;class oi{constructor(_t=0,xt=0,vt=0,Mt=1){oi.prototype.isVector4=!0,this.x=_t,this.y=xt,this.z=vt,this.w=Mt}get width(){return this.z}set width(_t){this.z=_t}get height(){return this.w}set height(_t){this.w=_t}set(_t,xt,vt,Mt){return this.x=_t,this.y=xt,this.z=vt,this.w=Mt,this}setScalar(_t){return this.x=_t,this.y=_t,this.z=_t,this.w=_t,this}setX(_t){return this.x=_t,this}setY(_t){return this.y=_t,this}setZ(_t){return this.z=_t,this}setW(_t){return this.w=_t,this}setComponent(_t,xt){switch(_t){case 0:this.x=xt;break;case 1:this.y=xt;break;case 2:this.z=xt;break;case 3:this.w=xt;break;default:throw Error("index is out of range: "+_t)}return this}getComponent(_t){switch(_t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+_t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(_t){return this.x=_t.x,this.y=_t.y,this.z=_t.z,this.w=_t.w!==void 0?_t.w:1,this}add(_t){return this.x+=_t.x,this.y+=_t.y,this.z+=_t.z,this.w+=_t.w,this}addScalar(_t){return this.x+=_t,this.y+=_t,this.z+=_t,this.w+=_t,this}addVectors(_t,xt){return this.x=_t.x+xt.x,this.y=_t.y+xt.y,this.z=_t.z+xt.z,this.w=_t.w+xt.w,this}addScaledVector(_t,xt){return this.x+=_t.x*xt,this.y+=_t.y*xt,this.z+=_t.z*xt,this.w+=_t.w*xt,this}sub(_t){return this.x-=_t.x,this.y-=_t.y,this.z-=_t.z,this.w-=_t.w,this}subScalar(_t){return this.x-=_t,this.y-=_t,this.z-=_t,this.w-=_t,this}subVectors(_t,xt){return this.x=_t.x-xt.x,this.y=_t.y-xt.y,this.z=_t.z-xt.z,this.w=_t.w-xt.w,this}multiply(_t){return this.x*=_t.x,this.y*=_t.y,this.z*=_t.z,this.w*=_t.w,this}multiplyScalar(_t){return this.x*=_t,this.y*=_t,this.z*=_t,this.w*=_t,this}applyMatrix4(_t){let xt=this.x,vt=this.y,Mt=this.z,St=this.w,bt=_t.elements;return this.x=bt[0]*xt+bt[4]*vt+bt[8]*Mt+bt[12]*St,this.y=bt[1]*xt+bt[5]*vt+bt[9]*Mt+bt[13]*St,this.z=bt[2]*xt+bt[6]*vt+bt[10]*Mt+bt[14]*St,this.w=bt[3]*xt+bt[7]*vt+bt[11]*Mt+bt[15]*St,this}divide(_t){return this.x/=_t.x,this.y/=_t.y,this.z/=_t.z,this.w/=_t.w,this}divideScalar(_t){return this.multiplyScalar(1/_t)}setAxisAngleFromQuaternion(_t){this.w=2*Math.acos(_t.w);let xt=Math.sqrt(1-_t.w*_t.w);if(xt<0.0001)this.x=1,this.y=0,this.z=0;else this.x=_t.x/xt,this.y=_t.y/xt,this.z=_t.z/xt;return this}setAxisAngleFromRotationMatrix(_t){let xt,vt,Mt,St,bt=0.01,Et=0.1,Tt=_t.elements,wt=Tt[0],Rt=Tt[4],Ct=Tt[8],It=Tt[1],Pt=Tt[5],Ut=Tt[9],Ot=Tt[2],zt=Tt[6],Dt=Tt[10];if(Math.abs(Rt-It)<0.01&&Math.abs(Ct-Ot)<0.01&&Math.abs(Ut-zt)<0.01){if(Math.abs(Rt+It)<0.1&&Math.abs(Ct+Ot)<0.1&&Math.abs(Ut+zt)<0.1&&Math.abs(wt+Pt+Dt-3)<0.1)return this.set(1,0,0,0),this;xt=Math.PI;let Vt=(wt+1)/2,Bt=(Pt+1)/2,Wt=(Dt+1)/2,$t=(Rt+It)/4,Xt=(Ct+Ot)/4,qt=(Ut+zt)/4;if(Vt>Bt&&Vt>Wt)if(Vt<0.01)vt=0,Mt=0.707106781,St=0.707106781;else vt=Math.sqrt(Vt),Mt=$t/vt,St=Xt/vt;else if(Bt>Wt)if(Bt<0.01)vt=0.707106781,Mt=0,St=0.707106781;else Mt=Math.sqrt(Bt),vt=$t/Mt,St=qt/Mt;else if(Wt<0.01)vt=0.707106781,Mt=0.707106781,St=0;else St=Math.sqrt(Wt),vt=Xt/St,Mt=qt/St;return this.set(vt,Mt,St,xt),this}let Lt=Math.sqrt((zt-Ut)*(zt-Ut)+(Ct-Ot)*(Ct-Ot)+(It-Rt)*(It-Rt));if(Math.abs(Lt)<0.001)Lt=1;return this.x=(zt-Ut)/Lt,this.y=(Ct-Ot)/Lt,this.z=(It-Rt)/Lt,this.w=Math.acos((wt+Pt+Dt-1)/2),this}setFromMatrixPosition(_t){let xt=_t.elements;return this.x=xt[12],this.y=xt[13],this.z=xt[14],this.w=xt[15],this}min(_t){return this.x=Math.min(this.x,_t.x),this.y=Math.min(this.y,_t.y),this.z=Math.min(this.z,_t.z),this.w=Math.min(this.w,_t.w),this}max(_t){return this.x=Math.max(this.x,_t.x),this.y=Math.max(this.y,_t.y),this.z=Math.max(this.z,_t.z),this.w=Math.max(this.w,_t.w),this}clamp(_t,xt){return this.x=ni(this.x,_t.x,xt.x),this.y=ni(this.y,_t.y,xt.y),this.z=ni(this.z,_t.z,xt.z),this.w=ni(this.w,_t.w,xt.w),this}clampScalar(_t,xt){return this.x=ni(this.x,_t,xt),this.y=ni(this.y,_t,xt),this.z=ni(this.z,_t,xt),this.w=ni(this.w,_t,xt),this}clampLength(_t,xt){let vt=this.length();return this.divideScalar(vt||1).multiplyScalar(ni(vt,_t,xt))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(_t){return this.x*_t.x+this.y*_t.y+this.z*_t.z+this.w*_t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(_t){return this.normalize().multiplyScalar(_t)}lerp(_t,xt){return this.x+=(_t.x-this.x)*xt,this.y+=(_t.y-this.y)*xt,this.z+=(_t.z-this.z)*xt,this.w+=(_t.w-this.w)*xt,this}lerpVectors(_t,xt,vt){return this.x=_t.x+(xt.x-_t.x)*vt,this.y=_t.y+(xt.y-_t.y)*vt,this.z=_t.z+(xt.z-_t.z)*vt,this.w=_t.w+(xt.w-_t.w)*vt,this}equals(_t){return _t.x===this.x&&_t.y===this.y&&_t.z===this.z&&_t.w===this.w}fromArray(_t,xt=0){return this.x=_t[xt],this.y=_t[xt+1],this.z=_t[xt+2],this.w=_t[xt+3],this}toArray(_t=[],xt=0){return _t[xt]=this.x,_t[xt+1]=this.y,_t[xt+2]=this.z,_t[xt+3]=this.w,_t}fromBufferAttribute(_t,xt){return this.x=_t.getX(xt),this.y=_t.getY(xt),this.z=_t.getZ(xt),this.w=_t.getW(xt),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Zo extends ys{constructor(_t=1,xt=1,vt={}){super();vt=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},vt),this.isRenderTarget=!0,this.width=_t,this.height=xt,this.depth=vt.depth,this.scissor=new oi(0,0,_t,xt),this.scissorTest=!1,this.viewport=new oi(0,0,_t,xt);let Mt={width:_t,height:xt,depth:vt.depth},St=new v(Mt);this.textures=[];let bt=vt.count;for(let Et=0;Et<bt;Et++)this.textures[Et]=St.clone(),this.textures[Et].isRenderTargetTexture=!0,this.textures[Et].renderTarget=this;this._setTextureOptions(vt),this.depthBuffer=vt.depthBuffer,this.stencilBuffer=vt.stencilBuffer,this.resolveDepthBuffer=vt.resolveDepthBuffer,this.resolveStencilBuffer=vt.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=vt.depthTexture,this.samples=vt.samples,this.multiview=vt.multiview}_setTextureOptions(_t={}){let xt={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(_t.mapping!==void 0)xt.mapping=_t.mapping;if(_t.wrapS!==void 0)xt.wrapS=_t.wrapS;if(_t.wrapT!==void 0)xt.wrapT=_t.wrapT;if(_t.wrapR!==void 0)xt.wrapR=_t.wrapR;if(_t.magFilter!==void 0)xt.magFilter=_t.magFilter;if(_t.minFilter!==void 0)xt.minFilter=_t.minFilter;if(_t.format!==void 0)xt.format=_t.format;if(_t.type!==void 0)xt.type=_t.type;if(_t.anisotropy!==void 0)xt.anisotropy=_t.anisotropy;if(_t.colorSpace!==void 0)xt.colorSpace=_t.colorSpace;if(_t.flipY!==void 0)xt.flipY=_t.flipY;if(_t.generateMipmaps!==void 0)xt.generateMipmaps=_t.generateMipmaps;if(_t.internalFormat!==void 0)xt.internalFormat=_t.internalFormat;for(let vt=0;vt<this.textures.length;vt++)this.textures[vt].setValues(xt)}get texture(){return this.textures[0]}set texture(_t){this.textures[0]=_t}set depthTexture(_t){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(_t!==null)_t.renderTarget=this;this._depthTexture=_t}get depthTexture(){return this._depthTexture}setSize(_t,xt,vt=1){if(this.width!==_t||this.height!==xt||this.depth!==vt){this.width=_t,this.height=xt,this.depth=vt;for(let Mt=0,St=this.textures.length;Mt<St;Mt++)this.textures[Mt].image.width=_t,this.textures[Mt].image.height=xt,this.textures[Mt].image.depth=vt,this.textures[Mt].isArrayTexture=this.textures[Mt].image.depth>1;this.dispose()}this.viewport.set(0,0,_t,xt),this.scissor.set(0,0,_t,xt)}clone(){return new this.constructor().copy(this)}copy(_t){this.width=_t.width,this.height=_t.height,this.depth=_t.depth,this.scissor.copy(_t.scissor),this.scissorTest=_t.scissorTest,this.viewport.copy(_t.viewport),this.textures.length=0;for(let xt=0,vt=_t.textures.length;xt<vt;xt++){this.textures[xt]=_t.textures[xt].clone(),this.textures[xt].isRenderTargetTexture=!0,this.textures[xt].renderTarget=this;let Mt=Object.assign({},_t.textures[xt].image);this.textures[xt].source=new Lr(Mt)}if(this.depthBuffer=_t.depthBuffer,this.stencilBuffer=_t.stencilBuffer,this.resolveDepthBuffer=_t.resolveDepthBuffer,this.resolveStencilBuffer=_t.resolveStencilBuffer,_t.depthTexture!==null)this.depthTexture=_t.depthTexture.clone();return this.samples=_t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ds extends Zo{constructor(_t=1,xt=1,vt={}){super(_t,xt,vt);this.isWebGLRenderTarget=!0}}class Ta extends v{constructor(_t=null,xt=1,vt=1,Mt=1){super(null);this.isDataArrayTexture=!0,this.image={data:_t,width:xt,height:vt,depth:Mt},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(_t){this.layerUpdates.add(_t)}clearLayerUpdates(){this.layerUpdates.clear()}}class We extends v{constructor(_t=null,xt=1,vt=1,Mt=1){super(null);this.isData3DTexture=!0,this.image={data:_t,width:xt,height:vt,depth:Mt},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class U{constructor(_t=new e(1/0,1/0,1/0),xt=new e(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=_t,this.max=xt}set(_t,xt){return this.min.copy(_t),this.max.copy(xt),this}setFromArray(_t){this.makeEmpty();for(let xt=0,vt=_t.length;xt<vt;xt+=3)this.expandByPoint(Wi.fromArray(_t,xt));return this}setFromBufferAttribute(_t){this.makeEmpty();for(let xt=0,vt=_t.count;xt<vt;xt++)this.expandByPoint(Wi.fromBufferAttribute(_t,xt));return this}setFromPoints(_t){this.makeEmpty();for(let xt=0,vt=_t.length;xt<vt;xt++)this.expandByPoint(_t[xt]);return this}setFromCenterAndSize(_t,xt){let vt=Wi.copy(xt).multiplyScalar(0.5);return this.min.copy(_t).sub(vt),this.max.copy(_t).add(vt),this}setFromObject(_t,xt=!1){return this.makeEmpty(),this.expandByObject(_t,xt)}clone(){return new this.constructor().copy(this)}copy(_t){return this.min.copy(_t.min),this.max.copy(_t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(_t){return this.isEmpty()?_t.set(0,0,0):_t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(_t){return this.isEmpty()?_t.set(0,0,0):_t.subVectors(this.max,this.min)}expandByPoint(_t){return this.min.min(_t),this.max.max(_t),this}expandByVector(_t){return this.min.sub(_t),this.max.add(_t),this}expandByScalar(_t){return this.min.addScalar(-_t),this.max.addScalar(_t),this}expandByObject(_t,xt=!1){_t.updateWorldMatrix(!1,!1);let vt=_t.geometry;if(vt!==void 0){let St=vt.getAttribute("position");if(xt===!0&&St!==void 0&&_t.isInstancedMesh!==!0)for(let bt=0,Et=St.count;bt<Et;bt++){if(_t.isMesh===!0)_t.getVertexPosition(bt,Wi);else Wi.fromBufferAttribute(St,bt);Wi.applyMatrix4(_t.matrixWorld),this.expandByPoint(Wi)}else{if(_t.boundingBox!==void 0){if(_t.boundingBox===null)_t.computeBoundingBox();Hr.copy(_t.boundingBox)}else{if(vt.boundingBox===null)vt.computeBoundingBox();Hr.copy(vt.boundingBox)}Hr.applyMatrix4(_t.matrixWorld),this.union(Hr)}}let Mt=_t.children;for(let St=0,bt=Mt.length;St<bt;St++)this.expandByObject(Mt[St],xt);return this}containsPoint(_t){return _t.x>=this.min.x&&_t.x<=this.max.x&&_t.y>=this.min.y&&_t.y<=this.max.y&&_t.z>=this.min.z&&_t.z<=this.max.z}containsBox(_t){return this.min.x<=_t.min.x&&_t.max.x<=this.max.x&&this.min.y<=_t.min.y&&_t.max.y<=this.max.y&&this.min.z<=_t.min.z&&_t.max.z<=this.max.z}getParameter(_t,xt){return xt.set((_t.x-this.min.x)/(this.max.x-this.min.x),(_t.y-this.min.y)/(this.max.y-this.min.y),(_t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(_t){return _t.max.x>=this.min.x&&_t.min.x<=this.max.x&&_t.max.y>=this.min.y&&_t.min.y<=this.max.y&&_t.max.z>=this.min.z&&_t.min.z<=this.max.z}intersectsSphere(_t){return this.clampPoint(_t.center,Wi),Wi.distanceToSquared(_t.center)<=_t.radius*_t.radius}intersectsPlane(_t){let xt,vt;if(_t.normal.x>0)xt=_t.normal.x*this.min.x,vt=_t.normal.x*this.max.x;else xt=_t.normal.x*this.max.x,vt=_t.normal.x*this.min.x;if(_t.normal.y>0)xt+=_t.normal.y*this.min.y,vt+=_t.normal.y*this.max.y;else xt+=_t.normal.y*this.max.y,vt+=_t.normal.y*this.min.y;if(_t.normal.z>0)xt+=_t.normal.z*this.min.z,vt+=_t.normal.z*this.max.z;else xt+=_t.normal.z*this.max.z,vt+=_t.normal.z*this.min.z;return xt<=-_t.constant&&vt>=-_t.constant}intersectsTriangle(_t){if(this.isEmpty())return!1;this.getCenter(pr),Gr.subVectors(this.max,pr),ks.subVectors(_t.a,pr),Hs.subVectors(_t.b,pr),Gs.subVectors(_t.c,pr),fs.subVectors(Hs,ks),ps.subVectors(Gs,Hs),Ts.subVectors(ks,Gs);let xt=[0,-fs.z,fs.y,0,-ps.z,ps.y,0,-Ts.z,Ts.y,fs.z,0,-fs.x,ps.z,0,-ps.x,Ts.z,0,-Ts.x,-fs.y,fs.x,0,-ps.y,ps.x,0,-Ts.y,Ts.x,0];if(!Wa(xt,ks,Hs,Gs,Gr))return!1;if(xt=[1,0,0,0,1,0,0,0,1],!Wa(xt,ks,Hs,Gs,Gr))return!1;return Vr.crossVectors(fs,ps),xt=[Vr.x,Vr.y,Vr.z],Wa(xt,ks,Hs,Gs,Gr)}clampPoint(_t,xt){return xt.copy(_t).clamp(this.min,this.max)}distanceToPoint(_t){return this.clampPoint(_t,Wi).distanceTo(_t)}getBoundingSphere(_t){if(this.isEmpty())_t.makeEmpty();else this.getCenter(_t.center),_t.radius=this.getSize(Wi).length()*0.5;return _t}intersect(_t){if(this.min.max(_t.min),this.max.min(_t.max),this.isEmpty())this.makeEmpty();return this}union(_t){return this.min.min(_t.min),this.max.max(_t.max),this}applyMatrix4(_t){if(this.isEmpty())return this;return ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(_t),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(_t),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(_t),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(_t),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(_t),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(_t),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(_t),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(_t),this.setFromPoints(ns),this}translate(_t){return this.min.add(_t),this.max.add(_t),this}equals(_t){return _t.min.equals(this.min)&&_t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(_t){return this.min.fromArray(_t.min),this.max.fromArray(_t.max),this}}var ns=[new e,new e,new e,new e,new e,new e,new e,new e],Wi=new e,Hr=new U,ks=new e,Hs=new e,Gs=new e,fs=new e,ps=new e,Ts=new e,pr=new e,Gr=new e,Vr=new e,As=new e;function Wa(_t,xt,vt,Mt,St){for(let bt=0,Et=_t.length-3;bt<=Et;bt+=3){As.fromArray(_t,bt);let Tt=St.x*Math.abs(As.x)+St.y*Math.abs(As.y)+St.z*Math.abs(As.z),wt=xt.dot(As),Rt=vt.dot(As),Ct=Mt.dot(As);if(Math.max(-Math.max(wt,Rt,Ct),Math.min(wt,Rt,Ct))>Tt)return!1}return!0}var xu=new U,mr=new e,Xa=new e;class F{constructor(_t=new e,xt=-1){this.isSphere=!0,this.center=_t,this.radius=xt}set(_t,xt){return this.center.copy(_t),this.radius=xt,this}setFromPoints(_t,xt){let vt=this.center;if(xt!==void 0)vt.copy(xt);else xu.setFromPoints(_t).getCenter(vt);let Mt=0;for(let St=0,bt=_t.length;St<bt;St++)Mt=Math.max(Mt,vt.distanceToSquared(_t[St]));return this.radius=Math.sqrt(Mt),this}copy(_t){return this.center.copy(_t.center),this.radius=_t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(_t){return _t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(_t){return _t.distanceTo(this.center)-this.radius}intersectsSphere(_t){let xt=this.radius+_t.radius;return _t.center.distanceToSquared(this.center)<=xt*xt}intersectsBox(_t){return _t.intersectsSphere(this)}intersectsPlane(_t){return Math.abs(_t.distanceToPoint(this.center))<=this.radius}clampPoint(_t,xt){let vt=this.center.distanceToSquared(_t);if(xt.copy(_t),vt>this.radius*this.radius)xt.sub(this.center).normalize(),xt.multiplyScalar(this.radius).add(this.center);return xt}getBoundingBox(_t){if(this.isEmpty())return _t.makeEmpty(),_t;return _t.set(this.center,this.center),_t.expandByScalar(this.radius),_t}applyMatrix4(_t){return this.center.applyMatrix4(_t),this.radius=this.radius*_t.getMaxScaleOnAxis(),this}translate(_t){return this.center.add(_t),this}expandByPoint(_t){if(this.isEmpty())return this.center.copy(_t),this.radius=0,this;mr.subVectors(_t,this.center);let xt=mr.lengthSq();if(xt>this.radius*this.radius){let vt=Math.sqrt(xt),Mt=(vt-this.radius)*0.5;this.center.addScaledVector(mr,Mt/vt),this.radius+=Mt}return this}union(_t){if(_t.isEmpty())return this;if(this.isEmpty())return this.copy(_t),this;if(this.center.equals(_t.center)===!0)this.radius=Math.max(this.radius,_t.radius);else Xa.subVectors(_t.center,this.center).setLength(_t.radius),this.expandByPoint(mr.copy(_t.center).add(Xa)),this.expandByPoint(mr.copy(_t.center).sub(Xa));return this}equals(_t){return _t.center.equals(this.center)&&_t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(_t){return this.radius=_t.radius,this.center.fromArray(_t.center),this}}var is=new e,qa=new e,Wr=new e,ms=new e,Ya=new e,Xr=new e,Za=new e;class Ps{constructor(_t=new e,xt=new e(0,0,-1)){this.origin=_t,this.direction=xt}set(_t,xt){return this.origin.copy(_t),this.direction.copy(xt),this}copy(_t){return this.origin.copy(_t.origin),this.direction.copy(_t.direction),this}at(_t,xt){return xt.copy(this.origin).addScaledVector(this.direction,_t)}lookAt(_t){return this.direction.copy(_t).sub(this.origin).normalize(),this}recast(_t){return this.origin.copy(this.at(_t,is)),this}closestPointToPoint(_t,xt){xt.subVectors(_t,this.origin);let vt=xt.dot(this.direction);if(vt<0)return xt.copy(this.origin);return xt.copy(this.origin).addScaledVector(this.direction,vt)}distanceToPoint(_t){return Math.sqrt(this.distanceSqToPoint(_t))}distanceSqToPoint(_t){let xt=is.subVectors(_t,this.origin).dot(this.direction);if(xt<0)return this.origin.distanceToSquared(_t);return is.copy(this.origin).addScaledVector(this.direction,xt),is.distanceToSquared(_t)}distanceSqToSegment(_t,xt,vt,Mt){qa.copy(_t).add(xt).multiplyScalar(0.5),Wr.copy(xt).sub(_t).normalize(),ms.copy(this.origin).sub(qa);let St=_t.distanceTo(xt)*0.5,bt=-this.direction.dot(Wr),Et=ms.dot(this.direction),Tt=-ms.dot(Wr),wt=ms.lengthSq(),Rt=Math.abs(1-bt*bt),Ct,It,Pt,Ut;if(Rt>0)if(Ct=bt*Tt-Et,It=bt*Et-Tt,Ut=St*Rt,Ct>=0)if(It>=-Ut)if(It<=Ut){let Ot=1/Rt;Ct*=Ot,It*=Ot,Pt=Ct*(Ct+bt*It+2*Et)+It*(bt*Ct+It+2*Tt)+wt}else It=St,Ct=Math.max(0,-(bt*It+Et)),Pt=-Ct*Ct+It*(It+2*Tt)+wt;else It=-St,Ct=Math.max(0,-(bt*It+Et)),Pt=-Ct*Ct+It*(It+2*Tt)+wt;else if(It<=-Ut)Ct=Math.max(0,-(-bt*St+Et)),It=Ct>0?-St:Math.min(Math.max(-St,-Tt),St),Pt=-Ct*Ct+It*(It+2*Tt)+wt;else if(It<=Ut)Ct=0,It=Math.min(Math.max(-St,-Tt),St),Pt=It*(It+2*Tt)+wt;else Ct=Math.max(0,-(bt*St+Et)),It=Ct>0?St:Math.min(Math.max(-St,-Tt),St),Pt=-Ct*Ct+It*(It+2*Tt)+wt;else It=bt>0?-St:St,Ct=Math.max(0,-(bt*It+Et)),Pt=-Ct*Ct+It*(It+2*Tt)+wt;if(vt)vt.copy(this.origin).addScaledVector(this.direction,Ct);if(Mt)Mt.copy(qa).addScaledVector(Wr,It);return Pt}intersectSphere(_t,xt){is.subVectors(_t.center,this.origin);let vt=is.dot(this.direction),Mt=is.dot(is)-vt*vt,St=_t.radius*_t.radius;if(Mt>St)return null;let bt=Math.sqrt(St-Mt),Et=vt-bt,Tt=vt+bt;if(Tt<0)return null;if(Et<0)return this.at(Tt,xt);return this.at(Et,xt)}intersectsSphere(_t){if(_t.radius<0)return!1;return this.distanceSqToPoint(_t.center)<=_t.radius*_t.radius}distanceToPlane(_t){let xt=_t.normal.dot(this.direction);if(xt===0){if(_t.distanceToPoint(this.origin)===0)return 0;return null}let vt=-(this.origin.dot(_t.normal)+_t.constant)/xt;return vt>=0?vt:null}intersectPlane(_t,xt){let vt=this.distanceToPlane(_t);if(vt===null)return null;return this.at(vt,xt)}intersectsPlane(_t){let xt=_t.distanceToPoint(this.origin);if(xt===0)return!0;if(_t.normal.dot(this.direction)*xt<0)return!0;return!1}intersectBox(_t,xt){let vt,Mt,St,bt,Et,Tt,wt=1/this.direction.x,Rt=1/this.direction.y,Ct=1/this.direction.z,It=this.origin;if(wt>=0)vt=(_t.min.x-It.x)*wt,Mt=(_t.max.x-It.x)*wt;else vt=(_t.max.x-It.x)*wt,Mt=(_t.min.x-It.x)*wt;if(Rt>=0)St=(_t.min.y-It.y)*Rt,bt=(_t.max.y-It.y)*Rt;else St=(_t.max.y-It.y)*Rt,bt=(_t.min.y-It.y)*Rt;if(vt>bt||St>Mt)return null;if(St>vt||isNaN(vt))vt=St;if(bt<Mt||isNaN(Mt))Mt=bt;if(Ct>=0)Et=(_t.min.z-It.z)*Ct,Tt=(_t.max.z-It.z)*Ct;else Et=(_t.max.z-It.z)*Ct,Tt=(_t.min.z-It.z)*Ct;if(vt>Tt||Et>Mt)return null;if(Et>vt||vt!==vt)vt=Et;if(Tt<Mt||Mt!==Mt)Mt=Tt;if(Mt<0)return null;return this.at(vt>=0?vt:Mt,xt)}intersectsBox(_t){return this.intersectBox(_t,is)!==null}intersectTriangle(_t,xt,vt,Mt,St){Ya.subVectors(xt,_t),Xr.subVectors(vt,_t),Za.crossVectors(Ya,Xr);let bt=this.direction.dot(Za),Et;if(bt>0){if(Mt)return null;Et=1}else if(bt<0)Et=-1,bt=-bt;else return null;ms.subVectors(this.origin,_t);let Tt=Et*this.direction.dot(Xr.crossVectors(ms,Xr));if(Tt<0)return null;let wt=Et*this.direction.dot(Ya.cross(ms));if(wt<0)return null;if(Tt+wt>bt)return null;let Rt=-Et*ms.dot(Za);if(Rt<0)return null;return this.at(Rt/bt,St)}applyMatrix4(_t){return this.origin.applyMatrix4(_t),this.direction.transformDirection(_t),this}equals(_t){return _t.origin.equals(this.origin)&&_t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class r{constructor(_t,xt,vt,Mt,St,bt,Et,Tt,wt,Rt,Ct,It,Pt,Ut,Ot,zt){if(r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],_t!==void 0)this.set(_t,xt,vt,Mt,St,bt,Et,Tt,wt,Rt,Ct,It,Pt,Ut,Ot,zt)}set(_t,xt,vt,Mt,St,bt,Et,Tt,wt,Rt,Ct,It,Pt,Ut,Ot,zt){let Dt=this.elements;return Dt[0]=_t,Dt[4]=xt,Dt[8]=vt,Dt[12]=Mt,Dt[1]=St,Dt[5]=bt,Dt[9]=Et,Dt[13]=Tt,Dt[2]=wt,Dt[6]=Rt,Dt[10]=Ct,Dt[14]=It,Dt[3]=Pt,Dt[7]=Ut,Dt[11]=Ot,Dt[15]=zt,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(_t){let xt=this.elements,vt=_t.elements;return xt[0]=vt[0],xt[1]=vt[1],xt[2]=vt[2],xt[3]=vt[3],xt[4]=vt[4],xt[5]=vt[5],xt[6]=vt[6],xt[7]=vt[7],xt[8]=vt[8],xt[9]=vt[9],xt[10]=vt[10],xt[11]=vt[11],xt[12]=vt[12],xt[13]=vt[13],xt[14]=vt[14],xt[15]=vt[15],this}copyPosition(_t){let xt=this.elements,vt=_t.elements;return xt[12]=vt[12],xt[13]=vt[13],xt[14]=vt[14],this}setFromMatrix3(_t){let xt=_t.elements;return this.set(xt[0],xt[3],xt[6],0,xt[1],xt[4],xt[7],0,xt[2],xt[5],xt[8],0,0,0,0,1),this}extractBasis(_t,xt,vt){return _t.setFromMatrixColumn(this,0),xt.setFromMatrixColumn(this,1),vt.setFromMatrixColumn(this,2),this}makeBasis(_t,xt,vt){return this.set(_t.x,xt.x,vt.x,0,_t.y,xt.y,vt.y,0,_t.z,xt.z,vt.z,0,0,0,0,1),this}extractRotation(_t){let xt=this.elements,vt=_t.elements,Mt=1/Vs.setFromMatrixColumn(_t,0).length(),St=1/Vs.setFromMatrixColumn(_t,1).length(),bt=1/Vs.setFromMatrixColumn(_t,2).length();return xt[0]=vt[0]*Mt,xt[1]=vt[1]*Mt,xt[2]=vt[2]*Mt,xt[3]=0,xt[4]=vt[4]*St,xt[5]=vt[5]*St,xt[6]=vt[6]*St,xt[7]=0,xt[8]=vt[8]*bt,xt[9]=vt[9]*bt,xt[10]=vt[10]*bt,xt[11]=0,xt[12]=0,xt[13]=0,xt[14]=0,xt[15]=1,this}makeRotationFromEuler(_t){let xt=this.elements,{x:vt,y:Mt,z:St}=_t,bt=Math.cos(vt),Et=Math.sin(vt),Tt=Math.cos(Mt),wt=Math.sin(Mt),Rt=Math.cos(St),Ct=Math.sin(St);if(_t.order==="XYZ"){let It=bt*Rt,Pt=bt*Ct,Ut=Et*Rt,Ot=Et*Ct;xt[0]=Tt*Rt,xt[4]=-Tt*Ct,xt[8]=wt,xt[1]=Pt+Ut*wt,xt[5]=It-Ot*wt,xt[9]=-Et*Tt,xt[2]=Ot-It*wt,xt[6]=Ut+Pt*wt,xt[10]=bt*Tt}else if(_t.order==="YXZ"){let It=Tt*Rt,Pt=Tt*Ct,Ut=wt*Rt,Ot=wt*Ct;xt[0]=It+Ot*Et,xt[4]=Ut*Et-Pt,xt[8]=bt*wt,xt[1]=bt*Ct,xt[5]=bt*Rt,xt[9]=-Et,xt[2]=Pt*Et-Ut,xt[6]=Ot+It*Et,xt[10]=bt*Tt}else if(_t.order==="ZXY"){let It=Tt*Rt,Pt=Tt*Ct,Ut=wt*Rt,Ot=wt*Ct;xt[0]=It-Ot*Et,xt[4]=-bt*Ct,xt[8]=Ut+Pt*Et,xt[1]=Pt+Ut*Et,xt[5]=bt*Rt,xt[9]=Ot-It*Et,xt[2]=-bt*wt,xt[6]=Et,xt[10]=bt*Tt}else if(_t.order==="ZYX"){let It=bt*Rt,Pt=bt*Ct,Ut=Et*Rt,Ot=Et*Ct;xt[0]=Tt*Rt,xt[4]=Ut*wt-Pt,xt[8]=It*wt+Ot,xt[1]=Tt*Ct,xt[5]=Ot*wt+It,xt[9]=Pt*wt-Ut,xt[2]=-wt,xt[6]=Et*Tt,xt[10]=bt*Tt}else if(_t.order==="YZX"){let It=bt*Tt,Pt=bt*wt,Ut=Et*Tt,Ot=Et*wt;xt[0]=Tt*Rt,xt[4]=Ot-It*Ct,xt[8]=Ut*Ct+Pt,xt[1]=Ct,xt[5]=bt*Rt,xt[9]=-Et*Rt,xt[2]=-wt*Rt,xt[6]=Pt*Ct+Ut,xt[10]=It-Ot*Ct}else if(_t.order==="XZY"){let It=bt*Tt,Pt=bt*wt,Ut=Et*Tt,Ot=Et*wt;xt[0]=Tt*Rt,xt[4]=-Ct,xt[8]=wt*Rt,xt[1]=It*Ct+Ot,xt[5]=bt*Rt,xt[9]=Pt*Ct-Ut,xt[2]=Ut*Ct-Pt,xt[6]=Et*Rt,xt[10]=Ot*Ct+It}return xt[3]=0,xt[7]=0,xt[11]=0,xt[12]=0,xt[13]=0,xt[14]=0,xt[15]=1,this}makeRotationFromQuaternion(_t){return this.compose(vu,_t,yu)}lookAt(_t,xt,vt){let Mt=this.elements;if(Oi.subVectors(_t,xt),Oi.lengthSq()===0)Oi.z=1;if(Oi.normalize(),gs.crossVectors(vt,Oi),gs.lengthSq()===0){if(Math.abs(vt.z)===1)Oi.x+=0.0001;else Oi.z+=0.0001;Oi.normalize(),gs.crossVectors(vt,Oi)}return gs.normalize(),qr.crossVectors(Oi,gs),Mt[0]=gs.x,Mt[4]=qr.x,Mt[8]=Oi.x,Mt[1]=gs.y,Mt[5]=qr.y,Mt[9]=Oi.y,Mt[2]=gs.z,Mt[6]=qr.z,Mt[10]=Oi.z,this}multiply(_t){return this.multiplyMatrices(this,_t)}premultiply(_t){return this.multiplyMatrices(_t,this)}multiplyMatrices(_t,xt){let vt=_t.elements,Mt=xt.elements,St=this.elements,bt=vt[0],Et=vt[4],Tt=vt[8],wt=vt[12],Rt=vt[1],Ct=vt[5],It=vt[9],Pt=vt[13],Ut=vt[2],Ot=vt[6],zt=vt[10],Dt=vt[14],Lt=vt[3],Vt=vt[7],Bt=vt[11],Wt=vt[15],$t=Mt[0],Xt=Mt[4],qt=Mt[8],tn=Mt[12],kt=Mt[1],Ht=Mt[5],Yt=Mt[9],rn=Mt[13],ln=Mt[2],sn=Mt[6],fn=Mt[10],cn=Mt[14],gn=Mt[3],an=Mt[7],En=Mt[11],Cn=Mt[15];return St[0]=bt*$t+Et*kt+Tt*ln+wt*gn,St[4]=bt*Xt+Et*Ht+Tt*sn+wt*an,St[8]=bt*qt+Et*Yt+Tt*fn+wt*En,St[12]=bt*tn+Et*rn+Tt*cn+wt*Cn,St[1]=Rt*$t+Ct*kt+It*ln+Pt*gn,St[5]=Rt*Xt+Ct*Ht+It*sn+Pt*an,St[9]=Rt*qt+Ct*Yt+It*fn+Pt*En,St[13]=Rt*tn+Ct*rn+It*cn+Pt*Cn,St[2]=Ut*$t+Ot*kt+zt*ln+Dt*gn,St[6]=Ut*Xt+Ot*Ht+zt*sn+Dt*an,St[10]=Ut*qt+Ot*Yt+zt*fn+Dt*En,St[14]=Ut*tn+Ot*rn+zt*cn+Dt*Cn,St[3]=Lt*$t+Vt*kt+Bt*ln+Wt*gn,St[7]=Lt*Xt+Vt*Ht+Bt*sn+Wt*an,St[11]=Lt*qt+Vt*Yt+Bt*fn+Wt*En,St[15]=Lt*tn+Vt*rn+Bt*cn+Wt*Cn,this}multiplyScalar(_t){let xt=this.elements;return xt[0]*=_t,xt[4]*=_t,xt[8]*=_t,xt[12]*=_t,xt[1]*=_t,xt[5]*=_t,xt[9]*=_t,xt[13]*=_t,xt[2]*=_t,xt[6]*=_t,xt[10]*=_t,xt[14]*=_t,xt[3]*=_t,xt[7]*=_t,xt[11]*=_t,xt[15]*=_t,this}determinant(){let _t=this.elements,xt=_t[0],vt=_t[4],Mt=_t[8],St=_t[12],bt=_t[1],Et=_t[5],Tt=_t[9],wt=_t[13],Rt=_t[2],Ct=_t[6],It=_t[10],Pt=_t[14],Ut=_t[3],Ot=_t[7],zt=_t[11],Dt=_t[15];return Ut*(+St*Tt*Ct-Mt*wt*Ct-St*Et*It+vt*wt*It+Mt*Et*Pt-vt*Tt*Pt)+Ot*(+xt*Tt*Pt-xt*wt*It+St*bt*It-Mt*bt*Pt+Mt*wt*Rt-St*Tt*Rt)+zt*(+xt*wt*Ct-xt*Et*Pt-St*bt*Ct+vt*bt*Pt+St*Et*Rt-vt*wt*Rt)+Dt*(-Mt*Et*Rt-xt*Tt*Ct+xt*Et*It+Mt*bt*Ct-vt*bt*It+vt*Tt*Rt)}transpose(){let _t=this.elements,xt;return xt=_t[1],_t[1]=_t[4],_t[4]=xt,xt=_t[2],_t[2]=_t[8],_t[8]=xt,xt=_t[6],_t[6]=_t[9],_t[9]=xt,xt=_t[3],_t[3]=_t[12],_t[12]=xt,xt=_t[7],_t[7]=_t[13],_t[13]=xt,xt=_t[11],_t[11]=_t[14],_t[14]=xt,this}setPosition(_t,xt,vt){let Mt=this.elements;if(_t.isVector3)Mt[12]=_t.x,Mt[13]=_t.y,Mt[14]=_t.z;else Mt[12]=_t,Mt[13]=xt,Mt[14]=vt;return this}invert(){let _t=this.elements,xt=_t[0],vt=_t[1],Mt=_t[2],St=_t[3],bt=_t[4],Et=_t[5],Tt=_t[6],wt=_t[7],Rt=_t[8],Ct=_t[9],It=_t[10],Pt=_t[11],Ut=_t[12],Ot=_t[13],zt=_t[14],Dt=_t[15],Lt=Ct*zt*wt-Ot*It*wt+Ot*Tt*Pt-Et*zt*Pt-Ct*Tt*Dt+Et*It*Dt,Vt=Ut*It*wt-Rt*zt*wt-Ut*Tt*Pt+bt*zt*Pt+Rt*Tt*Dt-bt*It*Dt,Bt=Rt*Ot*wt-Ut*Ct*wt+Ut*Et*Pt-bt*Ot*Pt-Rt*Et*Dt+bt*Ct*Dt,Wt=Ut*Ct*Tt-Rt*Ot*Tt-Ut*Et*It+bt*Ot*It+Rt*Et*zt-bt*Ct*zt,$t=xt*Lt+vt*Vt+Mt*Bt+St*Wt;if($t===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Xt=1/$t;return _t[0]=Lt*Xt,_t[1]=(Ot*It*St-Ct*zt*St-Ot*Mt*Pt+vt*zt*Pt+Ct*Mt*Dt-vt*It*Dt)*Xt,_t[2]=(Et*zt*St-Ot*Tt*St+Ot*Mt*wt-vt*zt*wt-Et*Mt*Dt+vt*Tt*Dt)*Xt,_t[3]=(Ct*Tt*St-Et*It*St-Ct*Mt*wt+vt*It*wt+Et*Mt*Pt-vt*Tt*Pt)*Xt,_t[4]=Vt*Xt,_t[5]=(Rt*zt*St-Ut*It*St+Ut*Mt*Pt-xt*zt*Pt-Rt*Mt*Dt+xt*It*Dt)*Xt,_t[6]=(Ut*Tt*St-bt*zt*St-Ut*Mt*wt+xt*zt*wt+bt*Mt*Dt-xt*Tt*Dt)*Xt,_t[7]=(bt*It*St-Rt*Tt*St+Rt*Mt*wt-xt*It*wt-bt*Mt*Pt+xt*Tt*Pt)*Xt,_t[8]=Bt*Xt,_t[9]=(Ut*Ct*St-Rt*Ot*St-Ut*vt*Pt+xt*Ot*Pt+Rt*vt*Dt-xt*Ct*Dt)*Xt,_t[10]=(bt*Ot*St-Ut*Et*St+Ut*vt*wt-xt*Ot*wt-bt*vt*Dt+xt*Et*Dt)*Xt,_t[11]=(Rt*Et*St-bt*Ct*St-Rt*vt*wt+xt*Ct*wt+bt*vt*Pt-xt*Et*Pt)*Xt,_t[12]=Wt*Xt,_t[13]=(Rt*Ot*Mt-Ut*Ct*Mt+Ut*vt*It-xt*Ot*It-Rt*vt*zt+xt*Ct*zt)*Xt,_t[14]=(Ut*Et*Mt-bt*Ot*Mt-Ut*vt*Tt+xt*Ot*Tt+bt*vt*zt-xt*Et*zt)*Xt,_t[15]=(bt*Ct*Mt-Rt*Et*Mt+Rt*vt*Tt-xt*Ct*Tt-bt*vt*It+xt*Et*It)*Xt,this}scale(_t){let xt=this.elements,{x:vt,y:Mt,z:St}=_t;return xt[0]*=vt,xt[4]*=Mt,xt[8]*=St,xt[1]*=vt,xt[5]*=Mt,xt[9]*=St,xt[2]*=vt,xt[6]*=Mt,xt[10]*=St,xt[3]*=vt,xt[7]*=Mt,xt[11]*=St,this}getMaxScaleOnAxis(){let _t=this.elements,xt=_t[0]*_t[0]+_t[1]*_t[1]+_t[2]*_t[2],vt=_t[4]*_t[4]+_t[5]*_t[5]+_t[6]*_t[6],Mt=_t[8]*_t[8]+_t[9]*_t[9]+_t[10]*_t[10];return Math.sqrt(Math.max(xt,vt,Mt))}makeTranslation(_t,xt,vt){if(_t.isVector3)this.set(1,0,0,_t.x,0,1,0,_t.y,0,0,1,_t.z,0,0,0,1);else this.set(1,0,0,_t,0,1,0,xt,0,0,1,vt,0,0,0,1);return this}makeRotationX(_t){let xt=Math.cos(_t),vt=Math.sin(_t);return this.set(1,0,0,0,0,xt,-vt,0,0,vt,xt,0,0,0,0,1),this}makeRotationY(_t){let xt=Math.cos(_t),vt=Math.sin(_t);return this.set(xt,0,vt,0,0,1,0,0,-vt,0,xt,0,0,0,0,1),this}makeRotationZ(_t){let xt=Math.cos(_t),vt=Math.sin(_t);return this.set(xt,-vt,0,0,vt,xt,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(_t,xt){let vt=Math.cos(xt),Mt=Math.sin(xt),St=1-vt,{x:bt,y:Et,z:Tt}=_t,wt=St*bt,Rt=St*Et;return this.set(wt*bt+vt,wt*Et-Mt*Tt,wt*Tt+Mt*Et,0,wt*Et+Mt*Tt,Rt*Et+vt,Rt*Tt-Mt*bt,0,wt*Tt-Mt*Et,Rt*Tt+Mt*bt,St*Tt*Tt+vt,0,0,0,0,1),this}makeScale(_t,xt,vt){return this.set(_t,0,0,0,0,xt,0,0,0,0,vt,0,0,0,0,1),this}makeShear(_t,xt,vt,Mt,St,bt){return this.set(1,vt,St,0,_t,1,bt,0,xt,Mt,1,0,0,0,0,1),this}compose(_t,xt,vt){let Mt=this.elements,{_x:St,_y:bt,_z:Et,_w:Tt}=xt,wt=St+St,Rt=bt+bt,Ct=Et+Et,It=St*wt,Pt=St*Rt,Ut=St*Ct,Ot=bt*Rt,zt=bt*Ct,Dt=Et*Ct,Lt=Tt*wt,Vt=Tt*Rt,Bt=Tt*Ct,{x:Wt,y:$t,z:Xt}=vt;return Mt[0]=(1-(Ot+Dt))*Wt,Mt[1]=(Pt+Bt)*Wt,Mt[2]=(Ut-Vt)*Wt,Mt[3]=0,Mt[4]=(Pt-Bt)*$t,Mt[5]=(1-(It+Dt))*$t,Mt[6]=(zt+Lt)*$t,Mt[7]=0,Mt[8]=(Ut+Vt)*Xt,Mt[9]=(zt-Lt)*Xt,Mt[10]=(1-(It+Ot))*Xt,Mt[11]=0,Mt[12]=_t.x,Mt[13]=_t.y,Mt[14]=_t.z,Mt[15]=1,this}decompose(_t,xt,vt){let Mt=this.elements,St=Vs.set(Mt[0],Mt[1],Mt[2]).length(),bt=Vs.set(Mt[4],Mt[5],Mt[6]).length(),Et=Vs.set(Mt[8],Mt[9],Mt[10]).length();if(this.determinant()<0)St=-St;_t.x=Mt[12],_t.y=Mt[13],_t.z=Mt[14],Xi.copy(this);let wt=1/St,Rt=1/bt,Ct=1/Et;return Xi.elements[0]*=wt,Xi.elements[1]*=wt,Xi.elements[2]*=wt,Xi.elements[4]*=Rt,Xi.elements[5]*=Rt,Xi.elements[6]*=Rt,Xi.elements[8]*=Ct,Xi.elements[9]*=Ct,Xi.elements[10]*=Ct,xt.setFromRotationMatrix(Xi),vt.x=St,vt.y=bt,vt.z=Et,this}makePerspective(_t,xt,vt,Mt,St,bt,Et=2000,Tt=!1){let wt=this.elements,Rt=2*St/(xt-_t),Ct=2*St/(vt-Mt),It=(xt+_t)/(xt-_t),Pt=(vt+Mt)/(vt-Mt),Ut,Ot;if(Tt)Ut=St/(bt-St),Ot=bt*St/(bt-St);else if(Et===2000)Ut=-(bt+St)/(bt-St),Ot=-2*bt*St/(bt-St);else if(Et===2001)Ut=-bt/(bt-St),Ot=-bt*St/(bt-St);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+Et);return wt[0]=Rt,wt[4]=0,wt[8]=It,wt[12]=0,wt[1]=0,wt[5]=Ct,wt[9]=Pt,wt[13]=0,wt[2]=0,wt[6]=0,wt[10]=Ut,wt[14]=Ot,wt[3]=0,wt[7]=0,wt[11]=-1,wt[15]=0,this}makeOrthographic(_t,xt,vt,Mt,St,bt,Et=2000,Tt=!1){let wt=this.elements,Rt=2/(xt-_t),Ct=2/(vt-Mt),It=-(xt+_t)/(xt-_t),Pt=-(vt+Mt)/(vt-Mt),Ut,Ot;if(Tt)Ut=1/(bt-St),Ot=bt/(bt-St);else if(Et===2000)Ut=-2/(bt-St),Ot=-(bt+St)/(bt-St);else if(Et===2001)Ut=-1/(bt-St),Ot=-St/(bt-St);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+Et);return wt[0]=Rt,wt[4]=0,wt[8]=0,wt[12]=It,wt[1]=0,wt[5]=Ct,wt[9]=0,wt[13]=Pt,wt[2]=0,wt[6]=0,wt[10]=Ut,wt[14]=Ot,wt[3]=0,wt[7]=0,wt[11]=0,wt[15]=1,this}equals(_t){let xt=this.elements,vt=_t.elements;for(let Mt=0;Mt<16;Mt++)if(xt[Mt]!==vt[Mt])return!1;return!0}fromArray(_t,xt=0){for(let vt=0;vt<16;vt++)this.elements[vt]=_t[vt+xt];return this}toArray(_t=[],xt=0){let vt=this.elements;return _t[xt]=vt[0],_t[xt+1]=vt[1],_t[xt+2]=vt[2],_t[xt+3]=vt[3],_t[xt+4]=vt[4],_t[xt+5]=vt[5],_t[xt+6]=vt[6],_t[xt+7]=vt[7],_t[xt+8]=vt[8],_t[xt+9]=vt[9],_t[xt+10]=vt[10],_t[xt+11]=vt[11],_t[xt+12]=vt[12],_t[xt+13]=vt[13],_t[xt+14]=vt[14],_t[xt+15]=vt[15],_t}}var Vs=new e,Xi=new r,vu=new e(0,0,0),yu=new e(1,1,1),gs=new e,qr=new e,Oi=new e,Rl=new r,Cl=new Q;class Ji{constructor(_t=0,xt=0,vt=0,Mt=Ji.DEFAULT_ORDER){this.isEuler=!0,this._x=_t,this._y=xt,this._z=vt,this._order=Mt}get x(){return this._x}set x(_t){this._x=_t,this._onChangeCallback()}get y(){return this._y}set y(_t){this._y=_t,this._onChangeCallback()}get z(){return this._z}set z(_t){this._z=_t,this._onChangeCallback()}get order(){return this._order}set order(_t){this._order=_t,this._onChangeCallback()}set(_t,xt,vt,Mt=this._order){return this._x=_t,this._y=xt,this._z=vt,this._order=Mt,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(_t){return this._x=_t._x,this._y=_t._y,this._z=_t._z,this._order=_t._order,this._onChangeCallback(),this}setFromRotationMatrix(_t,xt=this._order,vt=!0){let Mt=_t.elements,St=Mt[0],bt=Mt[4],Et=Mt[8],Tt=Mt[1],wt=Mt[5],Rt=Mt[9],Ct=Mt[2],It=Mt[6],Pt=Mt[10];switch(xt){case"XYZ":if(this._y=Math.asin(ni(Et,-1,1)),Math.abs(Et)<0.9999999)this._x=Math.atan2(-Rt,Pt),this._z=Math.atan2(-bt,St);else this._x=Math.atan2(It,wt),this._z=0;break;case"YXZ":if(this._x=Math.asin(-ni(Rt,-1,1)),Math.abs(Rt)<0.9999999)this._y=Math.atan2(Et,Pt),this._z=Math.atan2(Tt,wt);else this._y=Math.atan2(-Ct,St),this._z=0;break;case"ZXY":if(this._x=Math.asin(ni(It,-1,1)),Math.abs(It)<0.9999999)this._y=Math.atan2(-Ct,Pt),this._z=Math.atan2(-bt,wt);else this._y=0,this._z=Math.atan2(Tt,St);break;case"ZYX":if(this._y=Math.asin(-ni(Ct,-1,1)),Math.abs(Ct)<0.9999999)this._x=Math.atan2(It,Pt),this._z=Math.atan2(Tt,St);else this._x=0,this._z=Math.atan2(-bt,wt);break;case"YZX":if(this._z=Math.asin(ni(Tt,-1,1)),Math.abs(Tt)<0.9999999)this._x=Math.atan2(-Rt,wt),this._y=Math.atan2(-Ct,St);else this._x=0,this._y=Math.atan2(Et,Pt);break;case"XZY":if(this._z=Math.asin(-ni(bt,-1,1)),Math.abs(bt)<0.9999999)this._x=Math.atan2(It,wt),this._y=Math.atan2(Et,St);else this._x=Math.atan2(-Rt,Pt),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+xt)}if(this._order=xt,vt===!0)this._onChangeCallback();return this}setFromQuaternion(_t,xt,vt){return Rl.makeRotationFromQuaternion(_t),this.setFromRotationMatrix(Rl,xt,vt)}setFromVector3(_t,xt=this._order){return this.set(_t.x,_t.y,_t.z,xt)}reorder(_t){return Cl.setFromEuler(this),this.setFromQuaternion(Cl,_t)}equals(_t){return _t._x===this._x&&_t._y===this._y&&_t._z===this._z&&_t._order===this._order}fromArray(_t){if(this._x=_t[0],this._y=_t[1],this._z=_t[2],_t[3]!==void 0)this._order=_t[3];return this._onChangeCallback(),this}toArray(_t=[],xt=0){return _t[xt]=this._x,_t[xt+1]=this._y,_t[xt+2]=this._z,_t[xt+3]=this._order,_t}_onChange(_t){return this._onChangeCallback=_t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ji.DEFAULT_ORDER="XYZ";class Dr{constructor(){this.mask=1}set(_t){this.mask=(1<<_t|0)>>>0}enable(_t){this.mask|=1<<_t|0}enableAll(){this.mask=-1}toggle(_t){this.mask^=1<<_t|0}disable(_t){this.mask&=~(1<<_t|0)}disableAll(){this.mask=0}test(_t){return(this.mask&_t.mask)!==0}isEnabled(_t){return(this.mask&(1<<_t|0))!==0}}var Mu=0,Il=new e,Ws=new Q,ss=new r,Yr=new e,gr=new e,Su=new e,bu=new Q,Pl=new e(1,0,0),Ll=new e(0,1,0),Dl=new e(0,0,1),Ul={type:"added"},Eu={type:"removed"},Xs={type:"childadded",child:null},Ja={type:"childremoved",child:null};class f extends ys{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=Zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=f.DEFAULT_UP.clone();let _t=new e,xt=new Ji,vt=new Q,Mt=new e(1,1,1);function St(){vt.setFromEuler(xt,!1)}function bt(){xt.setFromQuaternion(vt,void 0,!1)}xt._onChange(St),vt._onChange(bt),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:_t},rotation:{configurable:!0,enumerable:!0,value:xt},quaternion:{configurable:!0,enumerable:!0,value:vt},scale:{configurable:!0,enumerable:!0,value:Mt},modelViewMatrix:{value:new r},normalMatrix:{value:new jn}}),this.matrix=new r,this.matrixWorld=new r,this.matrixAutoUpdate=f.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=f.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(_t){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(_t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(_t){return this.quaternion.premultiply(_t),this}setRotationFromAxisAngle(_t,xt){this.quaternion.setFromAxisAngle(_t,xt)}setRotationFromEuler(_t){this.quaternion.setFromEuler(_t,!0)}setRotationFromMatrix(_t){this.quaternion.setFromRotationMatrix(_t)}setRotationFromQuaternion(_t){this.quaternion.copy(_t)}rotateOnAxis(_t,xt){return Ws.setFromAxisAngle(_t,xt),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(_t,xt){return Ws.setFromAxisAngle(_t,xt),this.quaternion.premultiply(Ws),this}rotateX(_t){return this.rotateOnAxis(Pl,_t)}rotateY(_t){return this.rotateOnAxis(Ll,_t)}rotateZ(_t){return this.rotateOnAxis(Dl,_t)}translateOnAxis(_t,xt){return Il.copy(_t).applyQuaternion(this.quaternion),this.position.add(Il.multiplyScalar(xt)),this}translateX(_t){return this.translateOnAxis(Pl,_t)}translateY(_t){return this.translateOnAxis(Ll,_t)}translateZ(_t){return this.translateOnAxis(Dl,_t)}localToWorld(_t){return this.updateWorldMatrix(!0,!1),_t.applyMatrix4(this.matrixWorld)}worldToLocal(_t){return this.updateWorldMatrix(!0,!1),_t.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(_t,xt,vt){if(_t.isVector3)Yr.copy(_t);else Yr.set(_t,xt,vt);let Mt=this.parent;if(this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)ss.lookAt(gr,Yr,this.up);else ss.lookAt(Yr,gr,this.up);if(this.quaternion.setFromRotationMatrix(ss),Mt)ss.extractRotation(Mt.matrixWorld),Ws.setFromRotationMatrix(ss),this.quaternion.premultiply(Ws.invert())}add(_t){if(arguments.length>1){for(let xt=0;xt<arguments.length;xt++)this.add(arguments[xt]);return this}if(_t===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",_t),this;if(_t&&_t.isObject3D)_t.removeFromParent(),_t.parent=this,this.children.push(_t),_t.dispatchEvent(Ul),Xs.child=_t,this.dispatchEvent(Xs),Xs.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",_t);return this}remove(_t){if(arguments.length>1){for(let vt=0;vt<arguments.length;vt++)this.remove(arguments[vt]);return this}let xt=this.children.indexOf(_t);if(xt!==-1)_t.parent=null,this.children.splice(xt,1),_t.dispatchEvent(Eu),Ja.child=_t,this.dispatchEvent(Ja),Ja.child=null;return this}removeFromParent(){let _t=this.parent;if(_t!==null)_t.remove(this);return this}clear(){return this.remove(...this.children)}attach(_t){if(this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),_t.parent!==null)_t.parent.updateWorldMatrix(!0,!1),ss.multiply(_t.parent.matrixWorld);return _t.applyMatrix4(ss),_t.removeFromParent(),_t.parent=this,this.children.push(_t),_t.updateWorldMatrix(!1,!0),_t.dispatchEvent(Ul),Xs.child=_t,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(_t){return this.getObjectByProperty("id",_t)}getObjectByName(_t){return this.getObjectByProperty("name",_t)}getObjectByProperty(_t,xt){if(this[_t]===xt)return this;for(let vt=0,Mt=this.children.length;vt<Mt;vt++){let bt=this.children[vt].getObjectByProperty(_t,xt);if(bt!==void 0)return bt}return}getObjectsByProperty(_t,xt,vt=[]){if(this[_t]===xt)vt.push(this);let Mt=this.children;for(let St=0,bt=Mt.length;St<bt;St++)Mt[St].getObjectsByProperty(_t,xt,vt);return vt}getWorldPosition(_t){return this.updateWorldMatrix(!0,!1),_t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(_t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,_t,Su),_t}getWorldScale(_t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,bu,_t),_t}getWorldDirection(_t){this.updateWorldMatrix(!0,!1);let xt=this.matrixWorld.elements;return _t.set(xt[8],xt[9],xt[10]).normalize()}raycast(){}traverse(_t){_t(this);let xt=this.children;for(let vt=0,Mt=xt.length;vt<Mt;vt++)xt[vt].traverse(_t)}traverseVisible(_t){if(this.visible===!1)return;_t(this);let xt=this.children;for(let vt=0,Mt=xt.length;vt<Mt;vt++)xt[vt].traverseVisible(_t)}traverseAncestors(_t){let xt=this.parent;if(xt!==null)_t(xt),xt.traverseAncestors(_t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(_t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||_t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,_t=!0}let xt=this.children;for(let vt=0,Mt=xt.length;vt<Mt;vt++)xt[vt].updateMatrixWorld(_t)}updateWorldMatrix(_t,xt){let vt=this.parent;if(_t===!0&&vt!==null)vt.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(xt===!0){let Mt=this.children;for(let St=0,bt=Mt.length;St<bt;St++)Mt[St].updateWorldMatrix(!1,!0)}}toJSON(_t){let xt=_t===void 0||typeof _t==="string",vt={};if(xt)_t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},vt.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let Mt={};if(Mt.uuid=this.uuid,Mt.type=this.type,this.name!=="")Mt.name=this.name;if(this.castShadow===!0)Mt.castShadow=!0;if(this.receiveShadow===!0)Mt.receiveShadow=!0;if(this.visible===!1)Mt.visible=!1;if(this.frustumCulled===!1)Mt.frustumCulled=!1;if(this.renderOrder!==0)Mt.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)Mt.userData=this.userData;if(Mt.layers=this.layers.mask,Mt.matrix=this.matrix.toArray(),Mt.up=this.up.toArray(),this.matrixAutoUpdate===!1)Mt.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(Mt.type="InstancedMesh",Mt.count=this.count,Mt.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Mt.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(Mt.type="BatchedMesh",Mt.perObjectFrustumCulled=this.perObjectFrustumCulled,Mt.sortObjects=this.sortObjects,Mt.drawRanges=this._drawRanges,Mt.reservedRanges=this._reservedRanges,Mt.geometryInfo=this._geometryInfo.map((Et)=>({...Et,boundingBox:Et.boundingBox?Et.boundingBox.toJSON():void 0,boundingSphere:Et.boundingSphere?Et.boundingSphere.toJSON():void 0})),Mt.instanceInfo=this._instanceInfo.map((Et)=>({...Et})),Mt.availableInstanceIds=this._availableInstanceIds.slice(),Mt.availableGeometryIds=this._availableGeometryIds.slice(),Mt.nextIndexStart=this._nextIndexStart,Mt.nextVertexStart=this._nextVertexStart,Mt.geometryCount=this._geometryCount,Mt.maxInstanceCount=this._maxInstanceCount,Mt.maxVertexCount=this._maxVertexCount,Mt.maxIndexCount=this._maxIndexCount,Mt.geometryInitialized=this._geometryInitialized,Mt.matricesTexture=this._matricesTexture.toJSON(_t),Mt.indirectTexture=this._indirectTexture.toJSON(_t),this._colorsTexture!==null)Mt.colorsTexture=this._colorsTexture.toJSON(_t);if(this.boundingSphere!==null)Mt.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)Mt.boundingBox=this.boundingBox.toJSON()}function St(Et,Tt){if(Et[Tt.uuid]===void 0)Et[Tt.uuid]=Tt.toJSON(_t);return Tt.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Mt.background=this.background.toJSON();else if(this.background.isTexture)Mt.background=this.background.toJSON(_t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Mt.environment=this.environment.toJSON(_t).uuid}else if(this.isMesh||this.isLine||this.isPoints){Mt.geometry=St(_t.geometries,this.geometry);let Et=this.geometry.parameters;if(Et!==void 0&&Et.shapes!==void 0){let Tt=Et.shapes;if(Array.isArray(Tt))for(let wt=0,Rt=Tt.length;wt<Rt;wt++){let Ct=Tt[wt];St(_t.shapes,Ct)}else St(_t.shapes,Tt)}}if(this.isSkinnedMesh){if(Mt.bindMode=this.bindMode,Mt.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)St(_t.skeletons,this.skeleton),Mt.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let Et=[];for(let Tt=0,wt=this.material.length;Tt<wt;Tt++)Et.push(St(_t.materials,this.material[Tt]));Mt.material=Et}else Mt.material=St(_t.materials,this.material);if(this.children.length>0){Mt.children=[];for(let Et=0;Et<this.children.length;Et++)Mt.children.push(this.children[Et].toJSON(_t).object)}if(this.animations.length>0){Mt.animations=[];for(let Et=0;Et<this.animations.length;Et++){let Tt=this.animations[Et];Mt.animations.push(St(_t.animations,Tt))}}if(xt){let Et=bt(_t.geometries),Tt=bt(_t.materials),wt=bt(_t.textures),Rt=bt(_t.images),Ct=bt(_t.shapes),It=bt(_t.skeletons),Pt=bt(_t.animations),Ut=bt(_t.nodes);if(Et.length>0)vt.geometries=Et;if(Tt.length>0)vt.materials=Tt;if(wt.length>0)vt.textures=wt;if(Rt.length>0)vt.images=Rt;if(Ct.length>0)vt.shapes=Ct;if(It.length>0)vt.skeletons=It;if(Pt.length>0)vt.animations=Pt;if(Ut.length>0)vt.nodes=Ut}return vt.object=Mt,vt;function bt(Et){let Tt=[];for(let wt in Et){let Rt=Et[wt];delete Rt.metadata,Tt.push(Rt)}return Tt}}clone(_t){return new this.constructor().copy(this,_t)}copy(_t,xt=!0){if(this.name=_t.name,this.up.copy(_t.up),this.position.copy(_t.position),this.rotation.order=_t.rotation.order,this.quaternion.copy(_t.quaternion),this.scale.copy(_t.scale),this.matrix.copy(_t.matrix),this.matrixWorld.copy(_t.matrixWorld),this.matrixAutoUpdate=_t.matrixAutoUpdate,this.matrixWorldAutoUpdate=_t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=_t.matrixWorldNeedsUpdate,this.layers.mask=_t.layers.mask,this.visible=_t.visible,this.castShadow=_t.castShadow,this.receiveShadow=_t.receiveShadow,this.frustumCulled=_t.frustumCulled,this.renderOrder=_t.renderOrder,this.animations=_t.animations.slice(),this.userData=JSON.parse(JSON.stringify(_t.userData)),xt===!0)for(let vt=0;vt<_t.children.length;vt++){let Mt=_t.children[vt];this.add(Mt.clone())}return this}}f.DEFAULT_UP=new e(0,1,0);f.DEFAULT_MATRIX_AUTO_UPDATE=!0;f.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qi=new e,rs=new e,$a=new e,as=new e,qs=new e,Ys=new e,Nl=new e,Ka=new e,Qa=new e,ja=new e,to=new oi,eo=new oi,no=new oi;class zi{constructor(_t=new e,xt=new e,vt=new e){this.a=_t,this.b=xt,this.c=vt}static getNormal(_t,xt,vt,Mt){Mt.subVectors(vt,xt),qi.subVectors(_t,xt),Mt.cross(qi);let St=Mt.lengthSq();if(St>0)return Mt.multiplyScalar(1/Math.sqrt(St));return Mt.set(0,0,0)}static getBarycoord(_t,xt,vt,Mt,St){qi.subVectors(Mt,xt),rs.subVectors(vt,xt),$a.subVectors(_t,xt);let bt=qi.dot(qi),Et=qi.dot(rs),Tt=qi.dot($a),wt=rs.dot(rs),Rt=rs.dot($a),Ct=bt*wt-Et*Et;if(Ct===0)return St.set(0,0,0),null;let It=1/Ct,Pt=(wt*Tt-Et*Rt)*It,Ut=(bt*Rt-Et*Tt)*It;return St.set(1-Pt-Ut,Ut,Pt)}static containsPoint(_t,xt,vt,Mt){if(this.getBarycoord(_t,xt,vt,Mt,as)===null)return!1;return as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(_t,xt,vt,Mt,St,bt,Et,Tt){if(this.getBarycoord(_t,xt,vt,Mt,as)===null){if(Tt.x=0,Tt.y=0,"z"in Tt)Tt.z=0;if("w"in Tt)Tt.w=0;return null}return Tt.setScalar(0),Tt.addScaledVector(St,as.x),Tt.addScaledVector(bt,as.y),Tt.addScaledVector(Et,as.z),Tt}static getInterpolatedAttribute(_t,xt,vt,Mt,St,bt){return to.setScalar(0),eo.setScalar(0),no.setScalar(0),to.fromBufferAttribute(_t,xt),eo.fromBufferAttribute(_t,vt),no.fromBufferAttribute(_t,Mt),bt.setScalar(0),bt.addScaledVector(to,St.x),bt.addScaledVector(eo,St.y),bt.addScaledVector(no,St.z),bt}static isFrontFacing(_t,xt,vt,Mt){return qi.subVectors(vt,xt),rs.subVectors(_t,xt),qi.cross(rs).dot(Mt)<0?!0:!1}set(_t,xt,vt){return this.a.copy(_t),this.b.copy(xt),this.c.copy(vt),this}setFromPointsAndIndices(_t,xt,vt,Mt){return this.a.copy(_t[xt]),this.b.copy(_t[vt]),this.c.copy(_t[Mt]),this}setFromAttributeAndIndices(_t,xt,vt,Mt){return this.a.fromBufferAttribute(_t,xt),this.b.fromBufferAttribute(_t,vt),this.c.fromBufferAttribute(_t,Mt),this}clone(){return new this.constructor().copy(this)}copy(_t){return this.a.copy(_t.a),this.b.copy(_t.b),this.c.copy(_t.c),this}getArea(){return qi.subVectors(this.c,this.b),rs.subVectors(this.a,this.b),qi.cross(rs).length()*0.5}getMidpoint(_t){return _t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(_t){return zi.getNormal(this.a,this.b,this.c,_t)}getPlane(_t){return _t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(_t,xt){return zi.getBarycoord(_t,this.a,this.b,this.c,xt)}getInterpolation(_t,xt,vt,Mt,St){return zi.getInterpolation(_t,this.a,this.b,this.c,xt,vt,Mt,St)}containsPoint(_t){return zi.containsPoint(_t,this.a,this.b,this.c)}isFrontFacing(_t){return zi.isFrontFacing(this.a,this.b,this.c,_t)}intersectsBox(_t){return _t.intersectsTriangle(this)}closestPointToPoint(_t,xt){let vt=this.a,Mt=this.b,St=this.c,bt,Et;qs.subVectors(Mt,vt),Ys.subVectors(St,vt),Ka.subVectors(_t,vt);let Tt=qs.dot(Ka),wt=Ys.dot(Ka);if(Tt<=0&&wt<=0)return xt.copy(vt);Qa.subVectors(_t,Mt);let Rt=qs.dot(Qa),Ct=Ys.dot(Qa);if(Rt>=0&&Ct<=Rt)return xt.copy(Mt);let It=Tt*Ct-Rt*wt;if(It<=0&&Tt>=0&&Rt<=0)return bt=Tt/(Tt-Rt),xt.copy(vt).addScaledVector(qs,bt);ja.subVectors(_t,St);let Pt=qs.dot(ja),Ut=Ys.dot(ja);if(Ut>=0&&Pt<=Ut)return xt.copy(St);let Ot=Pt*wt-Tt*Ut;if(Ot<=0&&wt>=0&&Ut<=0)return Et=wt/(wt-Ut),xt.copy(vt).addScaledVector(Ys,Et);let zt=Rt*Ut-Pt*Ct;if(zt<=0&&Ct-Rt>=0&&Pt-Ut>=0)return Nl.subVectors(St,Mt),Et=(Ct-Rt)/(Ct-Rt+(Pt-Ut)),xt.copy(Mt).addScaledVector(Nl,Et);let Dt=1/(zt+Ot+It);return bt=Ot*Dt,Et=It*Dt,xt.copy(vt).addScaledVector(qs,bt).addScaledVector(Ys,Et)}equals(_t){return _t.a.equals(this.a)&&_t.b.equals(this.b)&&_t.c.equals(this.c)}}var nh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_s={h:0,s:0,l:0},Zr={h:0,s:0,l:0};function io(_t,xt,vt){if(vt<0)vt+=1;if(vt>1)vt-=1;if(vt<0.16666666666666666)return _t+(xt-_t)*6*vt;if(vt<0.5)return xt;if(vt<0.6666666666666666)return _t+(xt-_t)*6*(0.6666666666666666-vt);return _t}class n{constructor(_t,xt,vt){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(_t,xt,vt)}set(_t,xt,vt){if(xt===void 0&&vt===void 0){let Mt=_t;if(Mt&&Mt.isColor)this.copy(Mt);else if(typeof Mt==="number")this.setHex(Mt);else if(typeof Mt==="string")this.setStyle(Mt)}else this.setRGB(_t,xt,vt);return this}setScalar(_t){return this.r=_t,this.g=_t,this.b=_t,this}setHex(_t,xt="srgb"){return _t=Math.floor(_t),this.r=(_t>>16&255)/255,this.g=(_t>>8&255)/255,this.b=(_t&255)/255,l.colorSpaceToWorking(this,xt),this}setRGB(_t,xt,vt,Mt=l.workingColorSpace){return this.r=_t,this.g=xt,this.b=vt,l.colorSpaceToWorking(this,Mt),this}setHSL(_t,xt,vt,Mt=l.workingColorSpace){if(_t=Xo(_t,1),xt=ni(xt,0,1),vt=ni(vt,0,1),xt===0)this.r=this.g=this.b=vt;else{let St=vt<=0.5?vt*(1+xt):vt+xt-vt*xt,bt=2*vt-St;this.r=io(bt,St,_t+0.3333333333333333),this.g=io(bt,St,_t),this.b=io(bt,St,_t-0.3333333333333333)}return l.colorSpaceToWorking(this,Mt),this}setStyle(_t,xt="srgb"){function vt(St){if(St===void 0)return;if(parseFloat(St)<1)console.warn("THREE.Color: Alpha component of "+_t+" will be ignored.")}let Mt;if(Mt=/^(\w+)\(([^\)]*)\)/.exec(_t)){let St,bt=Mt[1],Et=Mt[2];switch(bt){case"rgb":case"rgba":if(St=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Et))return vt(St[4]),this.setRGB(Math.min(255,parseInt(St[1],10))/255,Math.min(255,parseInt(St[2],10))/255,Math.min(255,parseInt(St[3],10))/255,xt);if(St=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Et))return vt(St[4]),this.setRGB(Math.min(100,parseInt(St[1],10))/100,Math.min(100,parseInt(St[2],10))/100,Math.min(100,parseInt(St[3],10))/100,xt);break;case"hsl":case"hsla":if(St=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Et))return vt(St[4]),this.setHSL(parseFloat(St[1])/360,parseFloat(St[2])/100,parseFloat(St[3])/100,xt);break;default:console.warn("THREE.Color: Unknown color model "+_t)}}else if(Mt=/^\#([A-Fa-f\d]+)$/.exec(_t)){let St=Mt[1],bt=St.length;if(bt===3)return this.setRGB(parseInt(St.charAt(0),16)/15,parseInt(St.charAt(1),16)/15,parseInt(St.charAt(2),16)/15,xt);else if(bt===6)return this.setHex(parseInt(St,16),xt);else console.warn("THREE.Color: Invalid hex color "+_t)}else if(_t&&_t.length>0)return this.setColorName(_t,xt);return this}setColorName(_t,xt="srgb"){let vt=nh[_t.toLowerCase()];if(vt!==void 0)this.setHex(vt,xt);else console.warn("THREE.Color: Unknown color "+_t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(_t){return this.r=_t.r,this.g=_t.g,this.b=_t.b,this}copySRGBToLinear(_t){return this.r=hs(_t.r),this.g=hs(_t.g),this.b=hs(_t.b),this}copyLinearToSRGB(_t){return this.r=ir(_t.r),this.g=ir(_t.g),this.b=ir(_t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(_t="srgb"){return l.workingToColorSpace(Ii.copy(this),_t),Math.round(ni(Ii.r*255,0,255))*65536+Math.round(ni(Ii.g*255,0,255))*256+Math.round(ni(Ii.b*255,0,255))}getHexString(_t="srgb"){return("000000"+this.getHex(_t).toString(16)).slice(-6)}getHSL(_t,xt=l.workingColorSpace){l.workingToColorSpace(Ii.copy(this),xt);let{r:vt,g:Mt,b:St}=Ii,bt=Math.max(vt,Mt,St),Et=Math.min(vt,Mt,St),Tt,wt,Rt=(Et+bt)/2;if(Et===bt)Tt=0,wt=0;else{let Ct=bt-Et;switch(wt=Rt<=0.5?Ct/(bt+Et):Ct/(2-bt-Et),bt){case vt:Tt=(Mt-St)/Ct+(Mt<St?6:0);break;case Mt:Tt=(St-vt)/Ct+2;break;case St:Tt=(vt-Mt)/Ct+4;break}Tt/=6}return _t.h=Tt,_t.s=wt,_t.l=Rt,_t}getRGB(_t,xt=l.workingColorSpace){return l.workingToColorSpace(Ii.copy(this),xt),_t.r=Ii.r,_t.g=Ii.g,_t.b=Ii.b,_t}getStyle(_t="srgb"){l.workingToColorSpace(Ii.copy(this),_t);let{r:xt,g:vt,b:Mt}=Ii;if(_t!=="srgb")return`color(${_t} ${xt.toFixed(3)} ${vt.toFixed(3)} ${Mt.toFixed(3)})`;return`rgb(${Math.round(xt*255)},${Math.round(vt*255)},${Math.round(Mt*255)})`}offsetHSL(_t,xt,vt){return this.getHSL(_s),this.setHSL(_s.h+_t,_s.s+xt,_s.l+vt)}add(_t){return this.r+=_t.r,this.g+=_t.g,this.b+=_t.b,this}addColors(_t,xt){return this.r=_t.r+xt.r,this.g=_t.g+xt.g,this.b=_t.b+xt.b,this}addScalar(_t){return this.r+=_t,this.g+=_t,this.b+=_t,this}sub(_t){return this.r=Math.max(0,this.r-_t.r),this.g=Math.max(0,this.g-_t.g),this.b=Math.max(0,this.b-_t.b),this}multiply(_t){return this.r*=_t.r,this.g*=_t.g,this.b*=_t.b,this}multiplyScalar(_t){return this.r*=_t,this.g*=_t,this.b*=_t,this}lerp(_t,xt){return this.r+=(_t.r-this.r)*xt,this.g+=(_t.g-this.g)*xt,this.b+=(_t.b-this.b)*xt,this}lerpColors(_t,xt,vt){return this.r=_t.r+(xt.r-_t.r)*vt,this.g=_t.g+(xt.g-_t.g)*vt,this.b=_t.b+(xt.b-_t.b)*vt,this}lerpHSL(_t,xt){this.getHSL(_s),_t.getHSL(Zr);let vt=Ar(_s.h,Zr.h,xt),Mt=Ar(_s.s,Zr.s,xt),St=Ar(_s.l,Zr.l,xt);return this.setHSL(vt,Mt,St),this}setFromVector3(_t){return this.r=_t.x,this.g=_t.y,this.b=_t.z,this}applyMatrix3(_t){let xt=this.r,vt=this.g,Mt=this.b,St=_t.elements;return this.r=St[0]*xt+St[3]*vt+St[6]*Mt,this.g=St[1]*xt+St[4]*vt+St[7]*Mt,this.b=St[2]*xt+St[5]*vt+St[8]*Mt,this}equals(_t){return _t.r===this.r&&_t.g===this.g&&_t.b===this.b}fromArray(_t,xt=0){return this.r=_t[xt],this.g=_t[xt+1],this.b=_t[xt+2],this}toArray(_t=[],xt=0){return _t[xt]=this.r,_t[xt+1]=this.g,_t[xt+2]=this.b,_t}fromBufferAttribute(_t,xt){return this.r=_t.getX(xt),this.g=_t.getY(xt),this.b=_t.getZ(xt),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Ii=new n;n.NAMES=nh;var Tu=0;class P extends ys{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=Zi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new n(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(_t){if(this._alphaTest>0!==_t>0)this.version++;this._alphaTest=_t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(_t){if(_t===void 0)return;for(let xt in _t){let vt=_t[xt];if(vt===void 0){console.warn(`THREE.Material: parameter '${xt}' has value of undefined.`);continue}let Mt=this[xt];if(Mt===void 0){console.warn(`THREE.Material: '${xt}' is not a property of THREE.${this.type}.`);continue}if(Mt&&Mt.isColor)Mt.set(vt);else if(Mt&&Mt.isVector3&&(vt&&vt.isVector3))Mt.copy(vt);else this[xt]=vt}}toJSON(_t){let xt=_t===void 0||typeof _t==="string";if(xt)_t={textures:{},images:{}};let vt={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(vt.uuid=this.uuid,vt.type=this.type,this.name!=="")vt.name=this.name;if(this.color&&this.color.isColor)vt.color=this.color.getHex();if(this.roughness!==void 0)vt.roughness=this.roughness;if(this.metalness!==void 0)vt.metalness=this.metalness;if(this.sheen!==void 0)vt.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)vt.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)vt.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)vt.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)vt.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)vt.specular=this.specular.getHex();if(this.specularIntensity!==void 0)vt.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)vt.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)vt.shininess=this.shininess;if(this.clearcoat!==void 0)vt.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)vt.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)vt.clearcoatMap=this.clearcoatMap.toJSON(_t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)vt.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(_t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)vt.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(_t).uuid,vt.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)vt.sheenColorMap=this.sheenColorMap.toJSON(_t).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)vt.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(_t).uuid;if(this.dispersion!==void 0)vt.dispersion=this.dispersion;if(this.iridescence!==void 0)vt.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)vt.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)vt.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)vt.iridescenceMap=this.iridescenceMap.toJSON(_t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)vt.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(_t).uuid;if(this.anisotropy!==void 0)vt.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)vt.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)vt.anisotropyMap=this.anisotropyMap.toJSON(_t).uuid;if(this.map&&this.map.isTexture)vt.map=this.map.toJSON(_t).uuid;if(this.matcap&&this.matcap.isTexture)vt.matcap=this.matcap.toJSON(_t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)vt.alphaMap=this.alphaMap.toJSON(_t).uuid;if(this.lightMap&&this.lightMap.isTexture)vt.lightMap=this.lightMap.toJSON(_t).uuid,vt.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)vt.aoMap=this.aoMap.toJSON(_t).uuid,vt.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)vt.bumpMap=this.bumpMap.toJSON(_t).uuid,vt.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)vt.normalMap=this.normalMap.toJSON(_t).uuid,vt.normalMapType=this.normalMapType,vt.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)vt.displacementMap=this.displacementMap.toJSON(_t).uuid,vt.displacementScale=this.displacementScale,vt.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)vt.roughnessMap=this.roughnessMap.toJSON(_t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)vt.metalnessMap=this.metalnessMap.toJSON(_t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)vt.emissiveMap=this.emissiveMap.toJSON(_t).uuid;if(this.specularMap&&this.specularMap.isTexture)vt.specularMap=this.specularMap.toJSON(_t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)vt.specularIntensityMap=this.specularIntensityMap.toJSON(_t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)vt.specularColorMap=this.specularColorMap.toJSON(_t).uuid;if(this.envMap&&this.envMap.isTexture){if(vt.envMap=this.envMap.toJSON(_t).uuid,this.combine!==void 0)vt.combine=this.combine}if(this.envMapRotation!==void 0)vt.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)vt.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)vt.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)vt.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)vt.gradientMap=this.gradientMap.toJSON(_t).uuid;if(this.transmission!==void 0)vt.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)vt.transmissionMap=this.transmissionMap.toJSON(_t).uuid;if(this.thickness!==void 0)vt.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)vt.thicknessMap=this.thicknessMap.toJSON(_t).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)vt.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)vt.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)vt.size=this.size;if(this.shadowSide!==null)vt.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)vt.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)vt.blending=this.blending;if(this.side!==0)vt.side=this.side;if(this.vertexColors===!0)vt.vertexColors=!0;if(this.opacity<1)vt.opacity=this.opacity;if(this.transparent===!0)vt.transparent=!0;if(this.blendSrc!==204)vt.blendSrc=this.blendSrc;if(this.blendDst!==205)vt.blendDst=this.blendDst;if(this.blendEquation!==100)vt.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)vt.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)vt.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)vt.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)vt.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)vt.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)vt.depthFunc=this.depthFunc;if(this.depthTest===!1)vt.depthTest=this.depthTest;if(this.depthWrite===!1)vt.depthWrite=this.depthWrite;if(this.colorWrite===!1)vt.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)vt.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)vt.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)vt.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)vt.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)vt.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)vt.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)vt.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)vt.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)vt.rotation=this.rotation;if(this.polygonOffset===!0)vt.polygonOffset=!0;if(this.polygonOffsetFactor!==0)vt.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)vt.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)vt.linewidth=this.linewidth;if(this.dashSize!==void 0)vt.dashSize=this.dashSize;if(this.gapSize!==void 0)vt.gapSize=this.gapSize;if(this.scale!==void 0)vt.scale=this.scale;if(this.dithering===!0)vt.dithering=!0;if(this.alphaTest>0)vt.alphaTest=this.alphaTest;if(this.alphaHash===!0)vt.alphaHash=!0;if(this.alphaToCoverage===!0)vt.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)vt.premultipliedAlpha=!0;if(this.forceSinglePass===!0)vt.forceSinglePass=!0;if(this.wireframe===!0)vt.wireframe=!0;if(this.wireframeLinewidth>1)vt.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")vt.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")vt.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)vt.flatShading=!0;if(this.visible===!1)vt.visible=!1;if(this.toneMapped===!1)vt.toneMapped=!1;if(this.fog===!1)vt.fog=!1;if(Object.keys(this.userData).length>0)vt.userData=this.userData;function Mt(St){let bt=[];for(let Et in St){let Tt=St[Et];delete Tt.metadata,bt.push(Tt)}return bt}if(xt){let St=Mt(_t.textures),bt=Mt(_t.images);if(St.length>0)vt.textures=St;if(bt.length>0)vt.images=bt}return vt}clone(){return new this.constructor().copy(this)}copy(_t){this.name=_t.name,this.blending=_t.blending,this.side=_t.side,this.vertexColors=_t.vertexColors,this.opacity=_t.opacity,this.transparent=_t.transparent,this.blendSrc=_t.blendSrc,this.blendDst=_t.blendDst,this.blendEquation=_t.blendEquation,this.blendSrcAlpha=_t.blendSrcAlpha,this.blendDstAlpha=_t.blendDstAlpha,this.blendEquationAlpha=_t.blendEquationAlpha,this.blendColor.copy(_t.blendColor),this.blendAlpha=_t.blendAlpha,this.depthFunc=_t.depthFunc,this.depthTest=_t.depthTest,this.depthWrite=_t.depthWrite,this.stencilWriteMask=_t.stencilWriteMask,this.stencilFunc=_t.stencilFunc,this.stencilRef=_t.stencilRef,this.stencilFuncMask=_t.stencilFuncMask,this.stencilFail=_t.stencilFail,this.stencilZFail=_t.stencilZFail,this.stencilZPass=_t.stencilZPass,this.stencilWrite=_t.stencilWrite;let xt=_t.clippingPlanes,vt=null;if(xt!==null){let Mt=xt.length;vt=Array(Mt);for(let St=0;St!==Mt;++St)vt[St]=xt[St].clone()}return this.clippingPlanes=vt,this.clipIntersection=_t.clipIntersection,this.clipShadows=_t.clipShadows,this.shadowSide=_t.shadowSide,this.colorWrite=_t.colorWrite,this.precision=_t.precision,this.polygonOffset=_t.polygonOffset,this.polygonOffsetFactor=_t.polygonOffsetFactor,this.polygonOffsetUnits=_t.polygonOffsetUnits,this.dithering=_t.dithering,this.alphaTest=_t.alphaTest,this.alphaHash=_t.alphaHash,this.alphaToCoverage=_t.alphaToCoverage,this.premultipliedAlpha=_t.premultipliedAlpha,this.forceSinglePass=_t.forceSinglePass,this.visible=_t.visible,this.toneMapped=_t.toneMapped,this.userData=JSON.parse(JSON.stringify(_t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(_t){if(_t===!0)this.version++}}class i extends P{constructor(_t){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new n(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(_t)}copy(_t){return super.copy(_t),this.color.copy(_t.color),this.map=_t.map,this.lightMap=_t.lightMap,this.lightMapIntensity=_t.lightMapIntensity,this.aoMap=_t.aoMap,this.aoMapIntensity=_t.aoMapIntensity,this.specularMap=_t.specularMap,this.alphaMap=_t.alphaMap,this.envMap=_t.envMap,this.envMapRotation.copy(_t.envMapRotation),this.combine=_t.combine,this.reflectivity=_t.reflectivity,this.refractionRatio=_t.refractionRatio,this.wireframe=_t.wireframe,this.wireframeLinewidth=_t.wireframeLinewidth,this.wireframeLinecap=_t.wireframeLinecap,this.wireframeLinejoin=_t.wireframeLinejoin,this.fog=_t.fog,this}}var cs=Au();function Au(){let _t=new ArrayBuffer(4),xt=new Float32Array(_t),vt=new Uint32Array(_t),Mt=new Uint32Array(512),St=new Uint32Array(512);for(let wt=0;wt<256;++wt){let Rt=wt-127;if(Rt<-27)Mt[wt]=0,Mt[wt|256]=32768,St[wt]=24,St[wt|256]=24;else if(Rt<-14)Mt[wt]=1024>>-Rt-14,Mt[wt|256]=1024>>-Rt-14|32768,St[wt]=-Rt-1,St[wt|256]=-Rt-1;else if(Rt<=15)Mt[wt]=Rt+15<<10,Mt[wt|256]=Rt+15<<10|32768,St[wt]=13,St[wt|256]=13;else if(Rt<128)Mt[wt]=31744,Mt[wt|256]=64512,St[wt]=24,St[wt|256]=24;else Mt[wt]=31744,Mt[wt|256]=64512,St[wt]=13,St[wt|256]=13}let bt=new Uint32Array(2048),Et=new Uint32Array(64),Tt=new Uint32Array(64);for(let wt=1;wt<1024;++wt){let Rt=wt<<13,Ct=0;while((Rt&8388608)===0)Rt<<=1,Ct-=8388608;Rt&=-8388609,Ct+=947912704,bt[wt]=Rt|Ct}for(let wt=1024;wt<2048;++wt)bt[wt]=939524096+(wt-1024<<13);for(let wt=1;wt<31;++wt)Et[wt]=wt<<23;Et[31]=1199570944,Et[32]=2147483648;for(let wt=33;wt<63;++wt)Et[wt]=2147483648+(wt-32<<23);Et[63]=3347054592;for(let wt=1;wt<64;++wt)if(wt!==32)Tt[wt]=1024;return{floatView:xt,uint32View:vt,baseTable:Mt,shiftTable:St,mantissaTable:bt,exponentTable:Et,offsetTable:Tt}}function wu(_t){if(Math.abs(_t)>65504)console.warn("THREE.DataUtils.toHalfFloat(): Value out of range.");_t=ni(_t,-65504,65504),cs.floatView[0]=_t;let xt=cs.uint32View[0],vt=xt>>23&511;return cs.baseTable[vt]+((xt&8388607)>>cs.shiftTable[vt])}function Ru(_t){let xt=_t>>10;return cs.uint32View[0]=cs.mantissaTable[cs.offsetTable[xt]+(_t&1023)]+cs.exponentTable[xt],cs.floatView[0]}class me{static toHalfFloat(_t){return wu(_t)}static fromHalfFloat(_t){return Ru(_t)}}var Si=new e,Jr=new o,Cu=0;class y{constructor(_t,xt,vt=!1){if(Array.isArray(_t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cu++}),this.name="",this.array=_t,this.itemSize=xt,this.count=_t!==void 0?_t.length/xt:0,this.normalized=vt,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(_t){if(_t===!0)this.version++}setUsage(_t){return this.usage=_t,this}addUpdateRange(_t,xt){this.updateRanges.push({start:_t,count:xt})}clearUpdateRanges(){this.updateRanges.length=0}copy(_t){return this.name=_t.name,this.array=new _t.array.constructor(_t.array),this.itemSize=_t.itemSize,this.count=_t.count,this.normalized=_t.normalized,this.usage=_t.usage,this.gpuType=_t.gpuType,this}copyAt(_t,xt,vt){_t*=this.itemSize,vt*=xt.itemSize;for(let Mt=0,St=this.itemSize;Mt<St;Mt++)this.array[_t+Mt]=xt.array[vt+Mt];return this}copyArray(_t){return this.array.set(_t),this}applyMatrix3(_t){if(this.itemSize===2)for(let xt=0,vt=this.count;xt<vt;xt++)Jr.fromBufferAttribute(this,xt),Jr.applyMatrix3(_t),this.setXY(xt,Jr.x,Jr.y);else if(this.itemSize===3)for(let xt=0,vt=this.count;xt<vt;xt++)Si.fromBufferAttribute(this,xt),Si.applyMatrix3(_t),this.setXYZ(xt,Si.x,Si.y,Si.z);return this}applyMatrix4(_t){for(let xt=0,vt=this.count;xt<vt;xt++)Si.fromBufferAttribute(this,xt),Si.applyMatrix4(_t),this.setXYZ(xt,Si.x,Si.y,Si.z);return this}applyNormalMatrix(_t){for(let xt=0,vt=this.count;xt<vt;xt++)Si.fromBufferAttribute(this,xt),Si.applyNormalMatrix(_t),this.setXYZ(xt,Si.x,Si.y,Si.z);return this}transformDirection(_t){for(let xt=0,vt=this.count;xt<vt;xt++)Si.fromBufferAttribute(this,xt),Si.transformDirection(_t),this.setXYZ(xt,Si.x,Si.y,Si.z);return this}set(_t,xt=0){return this.array.set(_t,xt),this}getComponent(_t,xt){let vt=this.array[_t*this.itemSize+xt];if(this.normalized)vt=Yi(vt,this.array);return vt}setComponent(_t,xt,vt){if(this.normalized)vt=li(vt,this.array);return this.array[_t*this.itemSize+xt]=vt,this}getX(_t){let xt=this.array[_t*this.itemSize];if(this.normalized)xt=Yi(xt,this.array);return xt}setX(_t,xt){if(this.normalized)xt=li(xt,this.array);return this.array[_t*this.itemSize]=xt,this}getY(_t){let xt=this.array[_t*this.itemSize+1];if(this.normalized)xt=Yi(xt,this.array);return xt}setY(_t,xt){if(this.normalized)xt=li(xt,this.array);return this.array[_t*this.itemSize+1]=xt,this}getZ(_t){let xt=this.array[_t*this.itemSize+2];if(this.normalized)xt=Yi(xt,this.array);return xt}setZ(_t,xt){if(this.normalized)xt=li(xt,this.array);return this.array[_t*this.itemSize+2]=xt,this}getW(_t){let xt=this.array[_t*this.itemSize+3];if(this.normalized)xt=Yi(xt,this.array);return xt}setW(_t,xt){if(this.normalized)xt=li(xt,this.array);return this.array[_t*this.itemSize+3]=xt,this}setXY(_t,xt,vt){if(_t*=this.itemSize,this.normalized)xt=li(xt,this.array),vt=li(vt,this.array);return this.array[_t+0]=xt,this.array[_t+1]=vt,this}setXYZ(_t,xt,vt,Mt){if(_t*=this.itemSize,this.normalized)xt=li(xt,this.array),vt=li(vt,this.array),Mt=li(Mt,this.array);return this.array[_t+0]=xt,this.array[_t+1]=vt,this.array[_t+2]=Mt,this}setXYZW(_t,xt,vt,Mt,St){if(_t*=this.itemSize,this.normalized)xt=li(xt,this.array),vt=li(vt,this.array),Mt=li(Mt,this.array),St=li(St,this.array);return this.array[_t+0]=xt,this.array[_t+1]=vt,this.array[_t+2]=Mt,this.array[_t+3]=St,this}onUpload(_t){return this.onUploadCallback=_t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let _t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")_t.name=this.name;if(this.usage!==35044)_t.usage=this.usage;return _t}}class Aa extends y{constructor(_t,xt,vt){super(new Uint16Array(_t),xt,vt)}}class wa extends y{constructor(_t,xt,vt){super(new Uint32Array(_t),xt,vt)}}class g extends y{constructor(_t,xt,vt){super(new Float32Array(_t),xt,vt)}}var Iu=0,Vi=new r,so=new f,Zs=new e,Bi=new U,_r=new U,wi=new e;class A extends ys{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=Zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(_t){if(Array.isArray(_t))this.index=new((qo(_t))?wa:Aa)(_t,1);else this.index=_t;return this}setIndirect(_t){return this.indirect=_t,this}getIndirect(){return this.indirect}getAttribute(_t){return this.attributes[_t]}setAttribute(_t,xt){return this.attributes[_t]=xt,this}deleteAttribute(_t){return delete this.attributes[_t],this}hasAttribute(_t){return this.attributes[_t]!==void 0}addGroup(_t,xt,vt=0){this.groups.push({start:_t,count:xt,materialIndex:vt})}clearGroups(){this.groups=[]}setDrawRange(_t,xt){this.drawRange.start=_t,this.drawRange.count=xt}applyMatrix4(_t){let xt=this.attributes.position;if(xt!==void 0)xt.applyMatrix4(_t),xt.needsUpdate=!0;let vt=this.attributes.normal;if(vt!==void 0){let St=new jn().getNormalMatrix(_t);vt.applyNormalMatrix(St),vt.needsUpdate=!0}let Mt=this.attributes.tangent;if(Mt!==void 0)Mt.transformDirection(_t),Mt.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(_t){return Vi.makeRotationFromQuaternion(_t),this.applyMatrix4(Vi),this}rotateX(_t){return Vi.makeRotationX(_t),this.applyMatrix4(Vi),this}rotateY(_t){return Vi.makeRotationY(_t),this.applyMatrix4(Vi),this}rotateZ(_t){return Vi.makeRotationZ(_t),this.applyMatrix4(Vi),this}translate(_t,xt,vt){return Vi.makeTranslation(_t,xt,vt),this.applyMatrix4(Vi),this}scale(_t,xt,vt){return Vi.makeScale(_t,xt,vt),this.applyMatrix4(Vi),this}lookAt(_t){return so.lookAt(_t),so.updateMatrix(),this.applyMatrix4(so.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(_t){let xt=this.getAttribute("position");if(xt===void 0){let vt=[];for(let Mt=0,St=_t.length;Mt<St;Mt++){let bt=_t[Mt];vt.push(bt.x,bt.y,bt.z||0)}this.setAttribute("position",new g(vt,3))}else{let vt=Math.min(_t.length,xt.count);for(let Mt=0;Mt<vt;Mt++){let St=_t[Mt];xt.setXYZ(Mt,St.x,St.y,St.z||0)}if(_t.length>xt.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");xt.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new U;let _t=this.attributes.position,xt=this.morphAttributes.position;if(_t&&_t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new e(-1/0,-1/0,-1/0),new e(1/0,1/0,1/0));return}if(_t!==void 0){if(this.boundingBox.setFromBufferAttribute(_t),xt)for(let vt=0,Mt=xt.length;vt<Mt;vt++){let St=xt[vt];if(Bi.setFromBufferAttribute(St),this.morphTargetsRelative)wi.addVectors(this.boundingBox.min,Bi.min),this.boundingBox.expandByPoint(wi),wi.addVectors(this.boundingBox.max,Bi.max),this.boundingBox.expandByPoint(wi);else this.boundingBox.expandByPoint(Bi.min),this.boundingBox.expandByPoint(Bi.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new F;let _t=this.attributes.position,xt=this.morphAttributes.position;if(_t&&_t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new e,1/0);return}if(_t){let vt=this.boundingSphere.center;if(Bi.setFromBufferAttribute(_t),xt)for(let St=0,bt=xt.length;St<bt;St++){let Et=xt[St];if(_r.setFromBufferAttribute(Et),this.morphTargetsRelative)wi.addVectors(Bi.min,_r.min),Bi.expandByPoint(wi),wi.addVectors(Bi.max,_r.max),Bi.expandByPoint(wi);else Bi.expandByPoint(_r.min),Bi.expandByPoint(_r.max)}Bi.getCenter(vt);let Mt=0;for(let St=0,bt=_t.count;St<bt;St++)wi.fromBufferAttribute(_t,St),Mt=Math.max(Mt,vt.distanceToSquared(wi));if(xt)for(let St=0,bt=xt.length;St<bt;St++){let Et=xt[St],Tt=this.morphTargetsRelative;for(let wt=0,Rt=Et.count;wt<Rt;wt++){if(wi.fromBufferAttribute(Et,wt),Tt)Zs.fromBufferAttribute(_t,wt),wi.add(Zs);Mt=Math.max(Mt,vt.distanceToSquared(wi))}}if(this.boundingSphere.radius=Math.sqrt(Mt),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let _t=this.index,xt=this.attributes;if(_t===null||xt.position===void 0||xt.normal===void 0||xt.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:vt,normal:Mt,uv:St}=xt;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new y(new Float32Array(4*vt.count),4));let bt=this.getAttribute("tangent"),Et=[],Tt=[];for(let qt=0;qt<vt.count;qt++)Et[qt]=new e,Tt[qt]=new e;let wt=new e,Rt=new e,Ct=new e,It=new o,Pt=new o,Ut=new o,Ot=new e,zt=new e;function Dt(qt,tn,kt){wt.fromBufferAttribute(vt,qt),Rt.fromBufferAttribute(vt,tn),Ct.fromBufferAttribute(vt,kt),It.fromBufferAttribute(St,qt),Pt.fromBufferAttribute(St,tn),Ut.fromBufferAttribute(St,kt),Rt.sub(wt),Ct.sub(wt),Pt.sub(It),Ut.sub(It);let Ht=1/(Pt.x*Ut.y-Ut.x*Pt.y);if(!isFinite(Ht))return;Ot.copy(Rt).multiplyScalar(Ut.y).addScaledVector(Ct,-Pt.y).multiplyScalar(Ht),zt.copy(Ct).multiplyScalar(Pt.x).addScaledVector(Rt,-Ut.x).multiplyScalar(Ht),Et[qt].add(Ot),Et[tn].add(Ot),Et[kt].add(Ot),Tt[qt].add(zt),Tt[tn].add(zt),Tt[kt].add(zt)}let Lt=this.groups;if(Lt.length===0)Lt=[{start:0,count:_t.count}];for(let qt=0,tn=Lt.length;qt<tn;++qt){let kt=Lt[qt],{start:Ht,count:Yt}=kt;for(let rn=Ht,ln=Ht+Yt;rn<ln;rn+=3)Dt(_t.getX(rn+0),_t.getX(rn+1),_t.getX(rn+2))}let Vt=new e,Bt=new e,Wt=new e,$t=new e;function Xt(qt){Wt.fromBufferAttribute(Mt,qt),$t.copy(Wt);let tn=Et[qt];Vt.copy(tn),Vt.sub(Wt.multiplyScalar(Wt.dot(tn))).normalize(),Bt.crossVectors($t,tn);let Ht=Bt.dot(Tt[qt])<0?-1:1;bt.setXYZW(qt,Vt.x,Vt.y,Vt.z,Ht)}for(let qt=0,tn=Lt.length;qt<tn;++qt){let kt=Lt[qt],{start:Ht,count:Yt}=kt;for(let rn=Ht,ln=Ht+Yt;rn<ln;rn+=3)Xt(_t.getX(rn+0)),Xt(_t.getX(rn+1)),Xt(_t.getX(rn+2))}}computeVertexNormals(){let _t=this.index,xt=this.getAttribute("position");if(xt!==void 0){let vt=this.getAttribute("normal");if(vt===void 0)vt=new y(new Float32Array(xt.count*3),3),this.setAttribute("normal",vt);else for(let It=0,Pt=vt.count;It<Pt;It++)vt.setXYZ(It,0,0,0);let Mt=new e,St=new e,bt=new e,Et=new e,Tt=new e,wt=new e,Rt=new e,Ct=new e;if(_t)for(let It=0,Pt=_t.count;It<Pt;It+=3){let Ut=_t.getX(It+0),Ot=_t.getX(It+1),zt=_t.getX(It+2);Mt.fromBufferAttribute(xt,Ut),St.fromBufferAttribute(xt,Ot),bt.fromBufferAttribute(xt,zt),Rt.subVectors(bt,St),Ct.subVectors(Mt,St),Rt.cross(Ct),Et.fromBufferAttribute(vt,Ut),Tt.fromBufferAttribute(vt,Ot),wt.fromBufferAttribute(vt,zt),Et.add(Rt),Tt.add(Rt),wt.add(Rt),vt.setXYZ(Ut,Et.x,Et.y,Et.z),vt.setXYZ(Ot,Tt.x,Tt.y,Tt.z),vt.setXYZ(zt,wt.x,wt.y,wt.z)}else for(let It=0,Pt=xt.count;It<Pt;It+=3)Mt.fromBufferAttribute(xt,It+0),St.fromBufferAttribute(xt,It+1),bt.fromBufferAttribute(xt,It+2),Rt.subVectors(bt,St),Ct.subVectors(Mt,St),Rt.cross(Ct),vt.setXYZ(It+0,Rt.x,Rt.y,Rt.z),vt.setXYZ(It+1,Rt.x,Rt.y,Rt.z),vt.setXYZ(It+2,Rt.x,Rt.y,Rt.z);this.normalizeNormals(),vt.needsUpdate=!0}}normalizeNormals(){let _t=this.attributes.normal;for(let xt=0,vt=_t.count;xt<vt;xt++)wi.fromBufferAttribute(_t,xt),wi.normalize(),_t.setXYZ(xt,wi.x,wi.y,wi.z)}toNonIndexed(){function _t(Et,Tt){let{array:wt,itemSize:Rt,normalized:Ct}=Et,It=new wt.constructor(Tt.length*Rt),Pt=0,Ut=0;for(let Ot=0,zt=Tt.length;Ot<zt;Ot++){if(Et.isInterleavedBufferAttribute)Pt=Tt[Ot]*Et.data.stride+Et.offset;else Pt=Tt[Ot]*Rt;for(let Dt=0;Dt<Rt;Dt++)It[Ut++]=wt[Pt++]}return new y(It,Rt,Ct)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let xt=new A,vt=this.index.array,Mt=this.attributes;for(let Et in Mt){let Tt=Mt[Et],wt=_t(Tt,vt);xt.setAttribute(Et,wt)}let St=this.morphAttributes;for(let Et in St){let Tt=[],wt=St[Et];for(let Rt=0,Ct=wt.length;Rt<Ct;Rt++){let It=wt[Rt],Pt=_t(It,vt);Tt.push(Pt)}xt.morphAttributes[Et]=Tt}xt.morphTargetsRelative=this.morphTargetsRelative;let bt=this.groups;for(let Et=0,Tt=bt.length;Et<Tt;Et++){let wt=bt[Et];xt.addGroup(wt.start,wt.count,wt.materialIndex)}return xt}toJSON(){let _t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(_t.uuid=this.uuid,_t.type=this.type,this.name!=="")_t.name=this.name;if(Object.keys(this.userData).length>0)_t.userData=this.userData;if(this.parameters!==void 0){let Tt=this.parameters;for(let wt in Tt)if(Tt[wt]!==void 0)_t[wt]=Tt[wt];return _t}_t.data={attributes:{}};let xt=this.index;if(xt!==null)_t.data.index={type:xt.array.constructor.name,array:Array.prototype.slice.call(xt.array)};let vt=this.attributes;for(let Tt in vt){let wt=vt[Tt];_t.data.attributes[Tt]=wt.toJSON(_t.data)}let Mt={},St=!1;for(let Tt in this.morphAttributes){let wt=this.morphAttributes[Tt],Rt=[];for(let Ct=0,It=wt.length;Ct<It;Ct++){let Pt=wt[Ct];Rt.push(Pt.toJSON(_t.data))}if(Rt.length>0)Mt[Tt]=Rt,St=!0}if(St)_t.data.morphAttributes=Mt,_t.data.morphTargetsRelative=this.morphTargetsRelative;let bt=this.groups;if(bt.length>0)_t.data.groups=JSON.parse(JSON.stringify(bt));let Et=this.boundingSphere;if(Et!==null)_t.data.boundingSphere=Et.toJSON();return _t}clone(){return new this.constructor().copy(this)}copy(_t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let xt={};this.name=_t.name;let vt=_t.index;if(vt!==null)this.setIndex(vt.clone());let Mt=_t.attributes;for(let wt in Mt){let Rt=Mt[wt];this.setAttribute(wt,Rt.clone(xt))}let St=_t.morphAttributes;for(let wt in St){let Rt=[],Ct=St[wt];for(let It=0,Pt=Ct.length;It<Pt;It++)Rt.push(Ct[It].clone(xt));this.morphAttributes[wt]=Rt}this.morphTargetsRelative=_t.morphTargetsRelative;let bt=_t.groups;for(let wt=0,Rt=bt.length;wt<Rt;wt++){let Ct=bt[wt];this.addGroup(Ct.start,Ct.count,Ct.materialIndex)}let Et=_t.boundingBox;if(Et!==null)this.boundingBox=Et.clone();let Tt=_t.boundingSphere;if(Tt!==null)this.boundingSphere=Tt.clone();return this.drawRange.start=_t.drawRange.start,this.drawRange.count=_t.drawRange.count,this.userData=_t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Fl=new r,ws=new Ps,$r=new F,Ol=new e,Kr=new e,Qr=new e,jr=new e,ro=new e,ta=new e,Bl=new e,ea=new e;class t extends f{constructor(_t=new A,xt=new i){super();this.isMesh=!0,this.type="Mesh",this.geometry=_t,this.material=xt,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(_t,xt){if(super.copy(_t,xt),_t.morphTargetInfluences!==void 0)this.morphTargetInfluences=_t.morphTargetInfluences.slice();if(_t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},_t.morphTargetDictionary);return this.material=Array.isArray(_t.material)?_t.material.slice():_t.material,this.geometry=_t.geometry,this}updateMorphTargets(){let xt=this.geometry.morphAttributes,vt=Object.keys(xt);if(vt.length>0){let Mt=xt[vt[0]];if(Mt!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let St=0,bt=Mt.length;St<bt;St++){let Et=Mt[St].name||String(St);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Et]=St}}}}getVertexPosition(_t,xt){let vt=this.geometry,Mt=vt.attributes.position,St=vt.morphAttributes.position,bt=vt.morphTargetsRelative;xt.fromBufferAttribute(Mt,_t);let Et=this.morphTargetInfluences;if(St&&Et){ta.set(0,0,0);for(let Tt=0,wt=St.length;Tt<wt;Tt++){let Rt=Et[Tt],Ct=St[Tt];if(Rt===0)continue;if(ro.fromBufferAttribute(Ct,_t),bt)ta.addScaledVector(ro,Rt);else ta.addScaledVector(ro.sub(xt),Rt)}xt.add(ta)}return xt}raycast(_t,xt){let vt=this.geometry,Mt=this.material,St=this.matrixWorld;if(Mt===void 0)return;if(vt.boundingSphere===null)vt.computeBoundingSphere();if($r.copy(vt.boundingSphere),$r.applyMatrix4(St),ws.copy(_t.ray).recast(_t.near),$r.containsPoint(ws.origin)===!1){if(ws.intersectSphere($r,Ol)===null)return;if(ws.origin.distanceToSquared(Ol)>(_t.far-_t.near)**2)return}if(Fl.copy(St).invert(),ws.copy(_t.ray).applyMatrix4(Fl),vt.boundingBox!==null){if(ws.intersectsBox(vt.boundingBox)===!1)return}this._computeIntersections(_t,xt,ws)}_computeIntersections(_t,xt,vt){let Mt,St=this.geometry,bt=this.material,Et=St.index,Tt=St.attributes.position,wt=St.attributes.uv,Rt=St.attributes.uv1,Ct=St.attributes.normal,{groups:It,drawRange:Pt}=St;if(Et!==null)if(Array.isArray(bt))for(let Ut=0,Ot=It.length;Ut<Ot;Ut++){let zt=It[Ut],Dt=bt[zt.materialIndex],Lt=Math.max(zt.start,Pt.start),Vt=Math.min(Et.count,Math.min(zt.start+zt.count,Pt.start+Pt.count));for(let Bt=Lt,Wt=Vt;Bt<Wt;Bt+=3){let $t=Et.getX(Bt),Xt=Et.getX(Bt+1),qt=Et.getX(Bt+2);if(Mt=na(this,Dt,_t,vt,wt,Rt,Ct,$t,Xt,qt),Mt)Mt.faceIndex=Math.floor(Bt/3),Mt.face.materialIndex=zt.materialIndex,xt.push(Mt)}}else{let Ut=Math.max(0,Pt.start),Ot=Math.min(Et.count,Pt.start+Pt.count);for(let zt=Ut,Dt=Ot;zt<Dt;zt+=3){let Lt=Et.getX(zt),Vt=Et.getX(zt+1),Bt=Et.getX(zt+2);if(Mt=na(this,bt,_t,vt,wt,Rt,Ct,Lt,Vt,Bt),Mt)Mt.faceIndex=Math.floor(zt/3),xt.push(Mt)}}else if(Tt!==void 0)if(Array.isArray(bt))for(let Ut=0,Ot=It.length;Ut<Ot;Ut++){let zt=It[Ut],Dt=bt[zt.materialIndex],Lt=Math.max(zt.start,Pt.start),Vt=Math.min(Tt.count,Math.min(zt.start+zt.count,Pt.start+Pt.count));for(let Bt=Lt,Wt=Vt;Bt<Wt;Bt+=3){let $t=Bt,Xt=Bt+1,qt=Bt+2;if(Mt=na(this,Dt,_t,vt,wt,Rt,Ct,$t,Xt,qt),Mt)Mt.faceIndex=Math.floor(Bt/3),Mt.face.materialIndex=zt.materialIndex,xt.push(Mt)}}else{let Ut=Math.max(0,Pt.start),Ot=Math.min(Tt.count,Pt.start+Pt.count);for(let zt=Ut,Dt=Ot;zt<Dt;zt+=3){let Lt=zt,Vt=zt+1,Bt=zt+2;if(Mt=na(this,bt,_t,vt,wt,Rt,Ct,Lt,Vt,Bt),Mt)Mt.faceIndex=Math.floor(zt/3),xt.push(Mt)}}}}function Pu(_t,xt,vt,Mt,St,bt,Et,Tt){let wt;if(xt.side===1)wt=Mt.intersectTriangle(Et,bt,St,!0,Tt);else wt=Mt.intersectTriangle(St,bt,Et,xt.side===0,Tt);if(wt===null)return null;ea.copy(Tt),ea.applyMatrix4(_t.matrixWorld);let Rt=vt.ray.origin.distanceTo(ea);if(Rt<vt.near||Rt>vt.far)return null;return{distance:Rt,point:ea.clone(),object:_t}}function na(_t,xt,vt,Mt,St,bt,Et,Tt,wt,Rt){_t.getVertexPosition(Tt,Kr),_t.getVertexPosition(wt,Qr),_t.getVertexPosition(Rt,jr);let Ct=Pu(_t,xt,vt,Mt,Kr,Qr,jr,Bl);if(Ct){let It=new e;if(zi.getBarycoord(Bl,Kr,Qr,jr,It),St)Ct.uv=zi.getInterpolatedAttribute(St,Tt,wt,Rt,It,new o);if(bt)Ct.uv1=zi.getInterpolatedAttribute(bt,Tt,wt,Rt,It,new o);if(Et){if(Ct.normal=zi.getInterpolatedAttribute(Et,Tt,wt,Rt,It,new e),Ct.normal.dot(Mt.direction)>0)Ct.normal.multiplyScalar(-1)}let Pt={a:Tt,b:wt,c:Rt,normal:new e,materialIndex:0};zi.getNormal(Kr,Qr,jr,Pt.normal),Ct.face=Pt,Ct.barycoord=It}return Ct}class O extends A{constructor(_t=1,xt=1,vt=1,Mt=1,St=1,bt=1){super();this.type="BoxGeometry",this.parameters={width:_t,height:xt,depth:vt,widthSegments:Mt,heightSegments:St,depthSegments:bt};let Et=this;Mt=Math.floor(Mt),St=Math.floor(St),bt=Math.floor(bt);let Tt=[],wt=[],Rt=[],Ct=[],It=0,Pt=0;Ut("z","y","x",-1,-1,vt,xt,_t,bt,St,0),Ut("z","y","x",1,-1,vt,xt,-_t,bt,St,1),Ut("x","z","y",1,1,_t,vt,xt,Mt,bt,2),Ut("x","z","y",1,-1,_t,vt,-xt,Mt,bt,3),Ut("x","y","z",1,-1,_t,xt,vt,Mt,St,4),Ut("x","y","z",-1,-1,_t,xt,-vt,Mt,St,5),this.setIndex(Tt),this.setAttribute("position",new g(wt,3)),this.setAttribute("normal",new g(Rt,3)),this.setAttribute("uv",new g(Ct,2));function Ut(Ot,zt,Dt,Lt,Vt,Bt,Wt,$t,Xt,qt,tn){let kt=Bt/Xt,Ht=Wt/qt,Yt=Bt/2,rn=Wt/2,ln=$t/2,sn=Xt+1,fn=qt+1,cn=0,gn=0,an=new e;for(let En=0;En<fn;En++){let Cn=En*Ht-rn;for(let Yn=0;Yn<sn;Yn++){let si=Yn*kt-Yt;an[Ot]=si*Lt,an[zt]=Cn*Vt,an[Dt]=ln,wt.push(an.x,an.y,an.z),an[Ot]=0,an[zt]=0,an[Dt]=$t>0?1:-1,Rt.push(an.x,an.y,an.z),Ct.push(Yn/Xt),Ct.push(1-En/qt),cn+=1}}for(let En=0;En<qt;En++)for(let Cn=0;Cn<Xt;Cn++){let Yn=It+Cn+sn*En,si=It+Cn+sn*(En+1),yi=It+(Cn+1)+sn*(En+1),ri=It+(Cn+1)+sn*En;Tt.push(Yn,si,ri),Tt.push(si,yi,ri),gn+=6}Et.addGroup(Pt,gn,tn),Pt+=gn,It+=cn}}copy(_t){return super.copy(_t),this.parameters=Object.assign({},_t.parameters),this}static fromJSON(_t){return new O(_t.width,_t.height,_t.depth,_t.widthSegments,_t.heightSegments,_t.depthSegments)}}function Ls(_t){let xt={};for(let vt in _t){xt[vt]={};for(let Mt in _t[vt]){let St=_t[vt][Mt];if(St&&(St.isColor||St.isMatrix3||St.isMatrix4||St.isVector2||St.isVector3||St.isVector4||St.isTexture||St.isQuaternion))if(St.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),xt[vt][Mt]=null;else xt[vt][Mt]=St.clone();else if(Array.isArray(St))xt[vt][Mt]=St.slice();else xt[vt][Mt]=St}}return xt}function Pi(_t){let xt={};for(let vt=0;vt<_t.length;vt++){let Mt=Ls(_t[vt]);for(let St in Mt)xt[St]=Mt[St]}return xt}function Lu(_t){let xt=[];for(let vt=0;vt<_t.length;vt++)xt.push(_t[vt].clone());return xt}function Jo(_t){let xt=_t.getRenderTarget();if(xt===null)return _t.outputColorSpace;if(xt.isXRRenderTarget===!0)return xt.texture.colorSpace;return l.workingColorSpace}var ih={clone:Ls,merge:Pi},Du=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Uu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ts extends P{constructor(_t){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Du,this.fragmentShader=Uu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,_t!==void 0)this.setValues(_t)}copy(_t){return super.copy(_t),this.fragmentShader=_t.fragmentShader,this.vertexShader=_t.vertexShader,this.uniforms=Ls(_t.uniforms),this.uniformsGroups=Lu(_t.uniformsGroups),this.defines=Object.assign({},_t.defines),this.wireframe=_t.wireframe,this.wireframeLinewidth=_t.wireframeLinewidth,this.fog=_t.fog,this.lights=_t.lights,this.clipping=_t.clipping,this.extensions=Object.assign({},_t.extensions),this.glslVersion=_t.glslVersion,this}toJSON(_t){let xt=super.toJSON(_t);xt.glslVersion=this.glslVersion,xt.uniforms={};for(let Mt in this.uniforms){let bt=this.uniforms[Mt].value;if(bt&&bt.isTexture)xt.uniforms[Mt]={type:"t",value:bt.toJSON(_t).uuid};else if(bt&&bt.isColor)xt.uniforms[Mt]={type:"c",value:bt.getHex()};else if(bt&&bt.isVector2)xt.uniforms[Mt]={type:"v2",value:bt.toArray()};else if(bt&&bt.isVector3)xt.uniforms[Mt]={type:"v3",value:bt.toArray()};else if(bt&&bt.isVector4)xt.uniforms[Mt]={type:"v4",value:bt.toArray()};else if(bt&&bt.isMatrix3)xt.uniforms[Mt]={type:"m3",value:bt.toArray()};else if(bt&&bt.isMatrix4)xt.uniforms[Mt]={type:"m4",value:bt.toArray()};else xt.uniforms[Mt]={value:bt}}if(Object.keys(this.defines).length>0)xt.defines=this.defines;xt.vertexShader=this.vertexShader,xt.fragmentShader=this.fragmentShader,xt.lights=this.lights,xt.clipping=this.clipping;let vt={};for(let Mt in this.extensions)if(this.extensions[Mt]===!0)vt[Mt]=!0;if(Object.keys(vt).length>0)xt.extensions=vt;return xt}}class Ra extends f{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new r,this.projectionMatrix=new r,this.projectionMatrixInverse=new r,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(_t,xt){return super.copy(_t,xt),this.matrixWorldInverse.copy(_t.matrixWorldInverse),this.projectionMatrix.copy(_t.projectionMatrix),this.projectionMatrixInverse.copy(_t.projectionMatrixInverse),this.coordinateSystem=_t.coordinateSystem,this}getWorldDirection(_t){return super.getWorldDirection(_t).negate()}updateMatrixWorld(_t){super.updateMatrixWorld(_t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(_t,xt){super.updateWorldMatrix(_t,xt),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var xs=new e,zl=new o,kl=new o;class S extends Ra{constructor(_t=50,xt=1,vt=0.1,Mt=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=_t,this.zoom=1,this.near=vt,this.far=Mt,this.focus=10,this.aspect=xt,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(_t,xt){return super.copy(_t,xt),this.fov=_t.fov,this.zoom=_t.zoom,this.near=_t.near,this.far=_t.far,this.focus=_t.focus,this.aspect=_t.aspect,this.view=_t.view===null?null:Object.assign({},_t.view),this.filmGauge=_t.filmGauge,this.filmOffset=_t.filmOffset,this}setFocalLength(_t){let xt=0.5*this.getFilmHeight()/_t;this.fov=Cs*2*Math.atan(xt),this.updateProjectionMatrix()}getFocalLength(){let _t=Math.tan(Tr*0.5*this.fov);return 0.5*this.getFilmHeight()/_t}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(Tr*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(_t,xt,vt){xs.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),xt.set(xs.x,xs.y).multiplyScalar(-_t/xs.z),xs.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),vt.set(xs.x,xs.y).multiplyScalar(-_t/xs.z)}getViewSize(_t,xt){return this.getViewBounds(_t,zl,kl),xt.subVectors(kl,zl)}setViewOffset(_t,xt,vt,Mt,St,bt){if(this.aspect=_t/xt,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=_t,this.view.fullHeight=xt,this.view.offsetX=vt,this.view.offsetY=Mt,this.view.width=St,this.view.height=bt,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let _t=this.near,xt=_t*Math.tan(Tr*0.5*this.fov)/this.zoom,vt=2*xt,Mt=this.aspect*vt,St=-0.5*Mt,bt=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:Tt,fullHeight:wt}=bt;St+=bt.offsetX*Mt/Tt,xt-=bt.offsetY*vt/wt,Mt*=bt.width/Tt,vt*=bt.height/wt}let Et=this.filmOffset;if(Et!==0)St+=_t*Et/this.getFilmWidth();this.projectionMatrix.makePerspective(St,St+Mt,xt,xt-vt,_t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(_t){let xt=super.toJSON(_t);if(xt.object.fov=this.fov,xt.object.zoom=this.zoom,xt.object.near=this.near,xt.object.far=this.far,xt.object.focus=this.focus,xt.object.aspect=this.aspect,this.view!==null)xt.object.view=Object.assign({},this.view);return xt.object.filmGauge=this.filmGauge,xt.object.filmOffset=this.filmOffset,xt}}var Js=-90,$s=1;class $o extends f{constructor(_t,xt,vt){super();this.type="CubeCamera",this.renderTarget=vt,this.coordinateSystem=null,this.activeMipmapLevel=0;let Mt=new S(Js,$s,_t,xt);Mt.layers=this.layers,this.add(Mt);let St=new S(Js,$s,_t,xt);St.layers=this.layers,this.add(St);let bt=new S(Js,$s,_t,xt);bt.layers=this.layers,this.add(bt);let Et=new S(Js,$s,_t,xt);Et.layers=this.layers,this.add(Et);let Tt=new S(Js,$s,_t,xt);Tt.layers=this.layers,this.add(Tt);let wt=new S(Js,$s,_t,xt);wt.layers=this.layers,this.add(wt)}updateCoordinateSystem(){let _t=this.coordinateSystem,xt=this.children.concat(),[vt,Mt,St,bt,Et,Tt]=xt;for(let wt of xt)this.remove(wt);if(_t===2000)vt.up.set(0,1,0),vt.lookAt(1,0,0),Mt.up.set(0,1,0),Mt.lookAt(-1,0,0),St.up.set(0,0,-1),St.lookAt(0,1,0),bt.up.set(0,0,1),bt.lookAt(0,-1,0),Et.up.set(0,1,0),Et.lookAt(0,0,1),Tt.up.set(0,1,0),Tt.lookAt(0,0,-1);else if(_t===2001)vt.up.set(0,-1,0),vt.lookAt(-1,0,0),Mt.up.set(0,-1,0),Mt.lookAt(1,0,0),St.up.set(0,0,1),St.lookAt(0,1,0),bt.up.set(0,0,-1),bt.lookAt(0,-1,0),Et.up.set(0,-1,0),Et.lookAt(0,0,1),Tt.up.set(0,-1,0),Tt.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+_t);for(let wt of xt)this.add(wt),wt.updateMatrixWorld()}update(_t,xt){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:vt,activeMipmapLevel:Mt}=this;if(this.coordinateSystem!==_t.coordinateSystem)this.coordinateSystem=_t.coordinateSystem,this.updateCoordinateSystem();let[St,bt,Et,Tt,wt,Rt]=this.children,Ct=_t.getRenderTarget(),It=_t.getActiveCubeFace(),Pt=_t.getActiveMipmapLevel(),Ut=_t.xr.enabled;_t.xr.enabled=!1;let Ot=vt.texture.generateMipmaps;vt.texture.generateMipmaps=!1,_t.setRenderTarget(vt,0,Mt),_t.render(xt,St),_t.setRenderTarget(vt,1,Mt),_t.render(xt,bt),_t.setRenderTarget(vt,2,Mt),_t.render(xt,Et),_t.setRenderTarget(vt,3,Mt),_t.render(xt,Tt),_t.setRenderTarget(vt,4,Mt),_t.render(xt,wt),vt.texture.generateMipmaps=Ot,_t.setRenderTarget(vt,5,Mt),_t.render(xt,Rt),_t.setRenderTarget(Ct,It,Pt),_t.xr.enabled=Ut,vt.texture.needsPMREMUpdate=!0}}class Ca extends v{constructor(_t=[],xt=301,vt,Mt,St,bt,Et,Tt,wt,Rt){super(_t,xt,vt,Mt,St,bt,Et,Tt,wt,Rt);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(_t){this.image=_t}}class Ko extends ds{constructor(_t=1,xt={}){super(_t,_t,xt);this.isWebGLCubeRenderTarget=!0;let vt={width:_t,height:_t,depth:1},Mt=[vt,vt,vt,vt,vt,vt];this.texture=new Ca(Mt),this._setTextureOptions(xt),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(_t,xt){this.texture.type=xt.type,this.texture.colorSpace=xt.colorSpace,this.texture.generateMipmaps=xt.generateMipmaps,this.texture.minFilter=xt.minFilter,this.texture.magFilter=xt.magFilter;let vt={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},Mt=new O(5,5,5),St=new ts({name:"CubemapFromEquirect",uniforms:Ls(vt.uniforms),vertexShader:vt.vertexShader,fragmentShader:vt.fragmentShader,side:1,blending:0});St.uniforms.tEquirect.value=xt;let bt=new t(Mt,St),Et=xt.minFilter;if(xt.minFilter===1008)xt.minFilter=1006;return new $o(1,10,this).update(_t,bt),xt.minFilter=Et,bt.geometry.dispose(),bt.material.dispose(),this}clear(_t,xt=!0,vt=!0,Mt=!0){let St=_t.getRenderTarget();for(let bt=0;bt<6;bt++)_t.setRenderTarget(this,bt),_t.clear(xt,vt,Mt);_t.setRenderTarget(St)}}class s extends f{constructor(){super();this.isGroup=!0,this.type="Group"}}var Nu={type:"move"};class Ur{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new s,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new s,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new e,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new e;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new s,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new e,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new e;return this._grip}dispatchEvent(_t){if(this._targetRay!==null)this._targetRay.dispatchEvent(_t);if(this._grip!==null)this._grip.dispatchEvent(_t);if(this._hand!==null)this._hand.dispatchEvent(_t);return this}connect(_t){if(_t&&_t.hand){let xt=this._hand;if(xt)for(let vt of _t.hand.values())this._getHandJoint(xt,vt)}return this.dispatchEvent({type:"connected",data:_t}),this}disconnect(_t){if(this.dispatchEvent({type:"disconnected",data:_t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(_t,xt,vt){let Mt=null,St=null,bt=null,Et=this._targetRay,Tt=this._grip,wt=this._hand;if(_t&&xt.session.visibilityState!=="visible-blurred"){if(wt&&_t.hand){bt=!0;for(let Ot of _t.hand.values()){let zt=xt.getJointPose(Ot,vt),Dt=this._getHandJoint(wt,Ot);if(zt!==null)Dt.matrix.fromArray(zt.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.rotation,Dt.scale),Dt.matrixWorldNeedsUpdate=!0,Dt.jointRadius=zt.radius;Dt.visible=zt!==null}let Rt=wt.joints["index-finger-tip"],Ct=wt.joints["thumb-tip"],It=Rt.position.distanceTo(Ct.position),Pt=0.02,Ut=0.005;if(wt.inputState.pinching&&It>Pt+Ut)wt.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:_t.handedness,target:this});else if(!wt.inputState.pinching&&It<=Pt-Ut)wt.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:_t.handedness,target:this})}else if(Tt!==null&&_t.gripSpace){if(St=xt.getPose(_t.gripSpace,vt),St!==null){if(Tt.matrix.fromArray(St.transform.matrix),Tt.matrix.decompose(Tt.position,Tt.rotation,Tt.scale),Tt.matrixWorldNeedsUpdate=!0,St.linearVelocity)Tt.hasLinearVelocity=!0,Tt.linearVelocity.copy(St.linearVelocity);else Tt.hasLinearVelocity=!1;if(St.angularVelocity)Tt.hasAngularVelocity=!0,Tt.angularVelocity.copy(St.angularVelocity);else Tt.hasAngularVelocity=!1}}if(Et!==null){if(Mt=xt.getPose(_t.targetRaySpace,vt),Mt===null&&St!==null)Mt=St;if(Mt!==null){if(Et.matrix.fromArray(Mt.transform.matrix),Et.matrix.decompose(Et.position,Et.rotation,Et.scale),Et.matrixWorldNeedsUpdate=!0,Mt.linearVelocity)Et.hasLinearVelocity=!0,Et.linearVelocity.copy(Mt.linearVelocity);else Et.hasLinearVelocity=!1;if(Mt.angularVelocity)Et.hasAngularVelocity=!0,Et.angularVelocity.copy(Mt.angularVelocity);else Et.hasAngularVelocity=!1;this.dispatchEvent(Nu)}}}if(Et!==null)Et.visible=Mt!==null;if(Tt!==null)Tt.visible=St!==null;if(wt!==null)wt.visible=bt!==null;return this}_getHandJoint(_t,xt){if(_t.joints[xt.jointName]===void 0){let vt=new s;vt.matrixAutoUpdate=!1,vt.visible=!1,_t.joints[xt.jointName]=vt,_t.add(vt)}return _t.joints[xt.jointName]}}class Te{constructor(_t,xt=1,vt=1000){this.isFog=!0,this.name="",this.color=new n(_t),this.near=xt,this.far=vt}clone(){return new Te(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class qe extends f{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(_t,xt){if(super.copy(_t,xt),_t.background!==null)this.background=_t.background.clone();if(_t.environment!==null)this.environment=_t.environment.clone();if(_t.fog!==null)this.fog=_t.fog.clone();if(this.backgroundBlurriness=_t.backgroundBlurriness,this.backgroundIntensity=_t.backgroundIntensity,this.backgroundRotation.copy(_t.backgroundRotation),this.environmentIntensity=_t.environmentIntensity,this.environmentRotation.copy(_t.environmentRotation),_t.overrideMaterial!==null)this.overrideMaterial=_t.overrideMaterial.clone();return this.matrixAutoUpdate=_t.matrixAutoUpdate,this}toJSON(_t){let xt=super.toJSON(_t);if(this.fog!==null)xt.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)xt.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)xt.object.backgroundIntensity=this.backgroundIntensity;if(xt.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)xt.object.environmentIntensity=this.environmentIntensity;return xt.object.environmentRotation=this.environmentRotation.toArray(),xt}}class Ie{constructor(_t,xt){this.isInterleavedBuffer=!0,this.array=_t,this.stride=xt,this.count=_t!==void 0?_t.length/xt:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Zi()}onUploadCallback(){}set needsUpdate(_t){if(_t===!0)this.version++}setUsage(_t){return this.usage=_t,this}addUpdateRange(_t,xt){this.updateRanges.push({start:_t,count:xt})}clearUpdateRanges(){this.updateRanges.length=0}copy(_t){return this.array=new _t.array.constructor(_t.array),this.count=_t.count,this.stride=_t.stride,this.usage=_t.usage,this}copyAt(_t,xt,vt){_t*=this.stride,vt*=xt.stride;for(let Mt=0,St=this.stride;Mt<St;Mt++)this.array[_t+Mt]=xt.array[vt+Mt];return this}set(_t,xt=0){return this.array.set(_t,xt),this}clone(_t){if(_t.arrayBuffers===void 0)_t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=Zi();if(_t.arrayBuffers[this.array.buffer._uuid]===void 0)_t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let xt=new this.array.constructor(_t.arrayBuffers[this.array.buffer._uuid]),vt=new this.constructor(xt,this.stride);return vt.setUsage(this.usage),vt}onUpload(_t){return this.onUploadCallback=_t,this}toJSON(_t){if(_t.arrayBuffers===void 0)_t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=Zi();if(_t.arrayBuffers[this.array.buffer._uuid]===void 0)_t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var Di=new e;class se{constructor(_t,xt,vt,Mt=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=_t,this.itemSize=xt,this.offset=vt,this.normalized=Mt}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(_t){this.data.needsUpdate=_t}applyMatrix4(_t){for(let xt=0,vt=this.data.count;xt<vt;xt++)Di.fromBufferAttribute(this,xt),Di.applyMatrix4(_t),this.setXYZ(xt,Di.x,Di.y,Di.z);return this}applyNormalMatrix(_t){for(let xt=0,vt=this.count;xt<vt;xt++)Di.fromBufferAttribute(this,xt),Di.applyNormalMatrix(_t),this.setXYZ(xt,Di.x,Di.y,Di.z);return this}transformDirection(_t){for(let xt=0,vt=this.count;xt<vt;xt++)Di.fromBufferAttribute(this,xt),Di.transformDirection(_t),this.setXYZ(xt,Di.x,Di.y,Di.z);return this}getComponent(_t,xt){let vt=this.array[_t*this.data.stride+this.offset+xt];if(this.normalized)vt=Yi(vt,this.array);return vt}setComponent(_t,xt,vt){if(this.normalized)vt=li(vt,this.array);return this.data.array[_t*this.data.stride+this.offset+xt]=vt,this}setX(_t,xt){if(this.normalized)xt=li(xt,this.array);return this.data.array[_t*this.data.stride+this.offset]=xt,this}setY(_t,xt){if(this.normalized)xt=li(xt,this.array);return this.data.array[_t*this.data.stride+this.offset+1]=xt,this}setZ(_t,xt){if(this.normalized)xt=li(xt,this.array);return this.data.array[_t*this.data.stride+this.offset+2]=xt,this}setW(_t,xt){if(this.normalized)xt=li(xt,this.array);return this.data.array[_t*this.data.stride+this.offset+3]=xt,this}getX(_t){let xt=this.data.array[_t*this.data.stride+this.offset];if(this.normalized)xt=Yi(xt,this.array);return xt}getY(_t){let xt=this.data.array[_t*this.data.stride+this.offset+1];if(this.normalized)xt=Yi(xt,this.array);return xt}getZ(_t){let xt=this.data.array[_t*this.data.stride+this.offset+2];if(this.normalized)xt=Yi(xt,this.array);return xt}getW(_t){let xt=this.data.array[_t*this.data.stride+this.offset+3];if(this.normalized)xt=Yi(xt,this.array);return xt}setXY(_t,xt,vt){if(_t=_t*this.data.stride+this.offset,this.normalized)xt=li(xt,this.array),vt=li(vt,this.array);return this.data.array[_t+0]=xt,this.data.array[_t+1]=vt,this}setXYZ(_t,xt,vt,Mt){if(_t=_t*this.data.stride+this.offset,this.normalized)xt=li(xt,this.array),vt=li(vt,this.array),Mt=li(Mt,this.array);return this.data.array[_t+0]=xt,this.data.array[_t+1]=vt,this.data.array[_t+2]=Mt,this}setXYZW(_t,xt,vt,Mt,St){if(_t=_t*this.data.stride+this.offset,this.normalized)xt=li(xt,this.array),vt=li(vt,this.array),Mt=li(Mt,this.array),St=li(St,this.array);return this.data.array[_t+0]=xt,this.data.array[_t+1]=vt,this.data.array[_t+2]=Mt,this.data.array[_t+3]=St,this}clone(_t){if(_t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let xt=[];for(let vt=0;vt<this.count;vt++){let Mt=vt*this.data.stride+this.offset;for(let St=0;St<this.itemSize;St++)xt.push(this.data.array[Mt+St])}return new y(new this.array.constructor(xt),this.itemSize,this.normalized)}else{if(_t.interleavedBuffers===void 0)_t.interleavedBuffers={};if(_t.interleavedBuffers[this.data.uuid]===void 0)_t.interleavedBuffers[this.data.uuid]=this.data.clone(_t);return new se(_t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(_t){if(_t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let xt=[];for(let vt=0;vt<this.count;vt++){let Mt=vt*this.data.stride+this.offset;for(let St=0;St<this.itemSize;St++)xt.push(this.data.array[Mt+St])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:xt,normalized:this.normalized}}else{if(_t.interleavedBuffers===void 0)_t.interleavedBuffers={};if(_t.interleavedBuffers[this.data.uuid]===void 0)_t.interleavedBuffers[this.data.uuid]=this.data.toJSON(_t);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}class Re extends P{constructor(_t){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new n(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(_t)}copy(_t){return super.copy(_t),this.color.copy(_t.color),this.map=_t.map,this.alphaMap=_t.alphaMap,this.rotation=_t.rotation,this.sizeAttenuation=_t.sizeAttenuation,this.fog=_t.fog,this}}var Ks,xr=new e,Qs=new e,js=new e,tr=new o,vr=new o,sh=new r,ia=new e,yr=new e,sa=new e,Hl=new o,ao=new o,Gl=new o;class Ye extends f{constructor(_t=new Re){super();if(this.isSprite=!0,this.type="Sprite",Ks===void 0){Ks=new A;let xt=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),vt=new Ie(xt,5);Ks.setIndex([0,1,2,0,2,3]),Ks.setAttribute("position",new se(vt,3,0,!1)),Ks.setAttribute("uv",new se(vt,2,3,!1))}this.geometry=Ks,this.material=_t,this.center=new o(0.5,0.5),this.count=1}raycast(_t,xt){if(_t.camera===null)console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(Qs.setFromMatrixScale(this.matrixWorld),sh.copy(_t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(_t.camera.matrixWorldInverse,this.matrixWorld),js.setFromMatrixPosition(this.modelViewMatrix),_t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)Qs.multiplyScalar(-js.z);let vt=this.material.rotation,Mt,St;if(vt!==0)St=Math.cos(vt),Mt=Math.sin(vt);let bt=this.center;ra(ia.set(-0.5,-0.5,0),js,bt,Qs,Mt,St),ra(yr.set(0.5,-0.5,0),js,bt,Qs,Mt,St),ra(sa.set(0.5,0.5,0),js,bt,Qs,Mt,St),Hl.set(0,0),ao.set(1,0),Gl.set(1,1);let Et=_t.ray.intersectTriangle(ia,yr,sa,!1,xr);if(Et===null){if(ra(yr.set(-0.5,0.5,0),js,bt,Qs,Mt,St),ao.set(0,1),Et=_t.ray.intersectTriangle(ia,sa,yr,!1,xr),Et===null)return}let Tt=_t.ray.origin.distanceTo(xr);if(Tt<_t.near||Tt>_t.far)return;xt.push({distance:Tt,point:xr.clone(),uv:zi.getInterpolation(xr,ia,yr,sa,Hl,ao,Gl,new o),face:null,object:this})}copy(_t,xt){if(super.copy(_t,xt),_t.center!==void 0)this.center.copy(_t.center);return this.material=_t.material,this}}function ra(_t,xt,vt,Mt,St,bt){if(tr.subVectors(_t,vt).addScalar(0.5).multiply(Mt),St!==void 0)vr.x=bt*tr.x-St*tr.y,vr.y=St*tr.x+bt*tr.y;else vr.copy(tr);_t.copy(xt),_t.x+=vr.x,_t.y+=vr.y,_t.applyMatrix4(sh)}var Vl=new e,Wl=new oi,Xl=new oi,Fu=new e,ql=new r,aa=new e,oo=new F,Yl=new r,lo=new Ps;class ot extends t{constructor(_t,xt){super(_t,xt);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new r,this.bindMatrixInverse=new r,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let _t=this.geometry;if(this.boundingBox===null)this.boundingBox=new U;this.boundingBox.makeEmpty();let xt=_t.getAttribute("position");for(let vt=0;vt<xt.count;vt++)this.getVertexPosition(vt,aa),this.boundingBox.expandByPoint(aa)}computeBoundingSphere(){let _t=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new F;this.boundingSphere.makeEmpty();let xt=_t.getAttribute("position");for(let vt=0;vt<xt.count;vt++)this.getVertexPosition(vt,aa),this.boundingSphere.expandByPoint(aa)}copy(_t,xt){if(super.copy(_t,xt),this.bindMode=_t.bindMode,this.bindMatrix.copy(_t.bindMatrix),this.bindMatrixInverse.copy(_t.bindMatrixInverse),this.skeleton=_t.skeleton,_t.boundingBox!==null)this.boundingBox=_t.boundingBox.clone();if(_t.boundingSphere!==null)this.boundingSphere=_t.boundingSphere.clone();return this}raycast(_t,xt){let vt=this.material,Mt=this.matrixWorld;if(vt===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(oo.copy(this.boundingSphere),oo.applyMatrix4(Mt),_t.ray.intersectsSphere(oo)===!1)return;if(Yl.copy(Mt).invert(),lo.copy(_t.ray).applyMatrix4(Yl),this.boundingBox!==null){if(lo.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(_t,xt,lo)}getVertexPosition(_t,xt){return super.getVertexPosition(_t,xt),this.applyBoneTransform(_t,xt),xt}bind(_t,xt){if(this.skeleton=_t,xt===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),xt=this.matrixWorld;this.bindMatrix.copy(xt),this.bindMatrixInverse.copy(xt).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let _t=new oi,xt=this.geometry.attributes.skinWeight;for(let vt=0,Mt=xt.count;vt<Mt;vt++){_t.fromBufferAttribute(xt,vt);let St=1/_t.manhattanLength();if(St!==1/0)_t.multiplyScalar(St);else _t.set(1,0,0,0);xt.setXYZW(vt,_t.x,_t.y,_t.z,_t.w)}}updateMatrixWorld(_t){if(super.updateMatrixWorld(_t),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(_t,xt){let vt=this.skeleton,Mt=this.geometry;Wl.fromBufferAttribute(Mt.attributes.skinIndex,_t),Xl.fromBufferAttribute(Mt.attributes.skinWeight,_t),Vl.copy(xt).applyMatrix4(this.bindMatrix),xt.set(0,0,0);for(let St=0;St<4;St++){let bt=Xl.getComponent(St);if(bt!==0){let Et=Wl.getComponent(St);ql.multiplyMatrices(vt.bones[Et].matrixWorld,vt.boneInverses[Et]),xt.addScaledVector(Fu.copy(Vl).applyMatrix4(ql),bt)}}return xt.applyMatrix4(this.bindMatrixInverse)}}class Xe extends f{constructor(){super();this.isBone=!0,this.type="Bone"}}class ge extends v{constructor(_t=null,xt=1,vt=1,Mt,St,bt,Et,Tt,wt=1003,Rt=1003,Ct,It){super(null,bt,Et,Tt,wt,Rt,Mt,St,Ct,It);this.isDataTexture=!0,this.image={data:_t,width:xt,height:vt},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var Zl=new r,Ou=new r;class Ke{constructor(_t=[],xt=[]){this.uuid=Zi(),this.bones=_t.slice(0),this.boneInverses=xt,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let _t=this.bones,xt=this.boneInverses;if(this.boneMatrices=new Float32Array(_t.length*16),xt.length===0)this.calculateInverses();else if(_t.length!==xt.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let vt=0,Mt=this.bones.length;vt<Mt;vt++)this.boneInverses.push(new r)}}calculateInverses(){this.boneInverses.length=0;for(let _t=0,xt=this.bones.length;_t<xt;_t++){let vt=new r;if(this.bones[_t])vt.copy(this.bones[_t].matrixWorld).invert();this.boneInverses.push(vt)}}pose(){for(let _t=0,xt=this.bones.length;_t<xt;_t++){let vt=this.bones[_t];if(vt)vt.matrixWorld.copy(this.boneInverses[_t]).invert()}for(let _t=0,xt=this.bones.length;_t<xt;_t++){let vt=this.bones[_t];if(vt){if(vt.parent&&vt.parent.isBone)vt.matrix.copy(vt.parent.matrixWorld).invert(),vt.matrix.multiply(vt.matrixWorld);else vt.matrix.copy(vt.matrixWorld);vt.matrix.decompose(vt.position,vt.quaternion,vt.scale)}}}update(){let _t=this.bones,xt=this.boneInverses,vt=this.boneMatrices,Mt=this.boneTexture;for(let St=0,bt=_t.length;St<bt;St++){let Et=_t[St]?_t[St].matrixWorld:Ou;Zl.multiplyMatrices(Et,xt[St]),Zl.toArray(vt,St*16)}if(Mt!==null)Mt.needsUpdate=!0}clone(){return new Ke(this.bones,this.boneInverses)}computeBoneTexture(){let _t=Math.sqrt(this.bones.length*4);_t=Math.ceil(_t/4)*4,_t=Math.max(_t,4);let xt=new Float32Array(_t*_t*4);xt.set(this.boneMatrices);let vt=new ge(xt,_t,_t,1023,1015);return vt.needsUpdate=!0,this.boneMatrices=xt,this.boneTexture=vt,this}getBoneByName(_t){for(let xt=0,vt=this.bones.length;xt<vt;xt++){let Mt=this.bones[xt];if(Mt.name===_t)return Mt}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null}fromJSON(_t,xt){this.uuid=_t.uuid;for(let vt=0,Mt=_t.bones.length;vt<Mt;vt++){let St=_t.bones[vt],bt=xt[St];if(bt===void 0)console.warn("THREE.Skeleton: No bone found with UUID:",St),bt=new Xe;this.bones.push(bt),this.boneInverses.push(new r().fromArray(_t.boneInverses[vt]))}return this.init(),this}toJSON(){let _t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};_t.uuid=this.uuid;let xt=this.bones,vt=this.boneInverses;for(let Mt=0,St=xt.length;Mt<St;Mt++){let bt=xt[Mt];_t.bones.push(bt.uuid);let Et=vt[Mt];_t.boneInverses.push(Et.toArray())}return _t}}class Ae extends y{constructor(_t,xt,vt,Mt=1){super(_t,xt,vt);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=Mt}copy(_t){return super.copy(_t),this.meshPerAttribute=_t.meshPerAttribute,this}toJSON(){let _t=super.toJSON();return _t.meshPerAttribute=this.meshPerAttribute,_t.isInstancedBufferAttribute=!0,_t}}var er=new r,Jl=new r,oa=[],$l=new U,Bu=new r,Mr=new t,Sr=new F;class T extends t{constructor(_t,xt,vt){super(_t,xt);this.isInstancedMesh=!0,this.instanceMatrix=new Ae(new Float32Array(vt*16),16),this.instanceColor=null,this.morphTexture=null,this.count=vt,this.boundingBox=null,this.boundingSphere=null;for(let Mt=0;Mt<vt;Mt++)this.setMatrixAt(Mt,Bu)}computeBoundingBox(){let _t=this.geometry,xt=this.count;if(this.boundingBox===null)this.boundingBox=new U;if(_t.boundingBox===null)_t.computeBoundingBox();this.boundingBox.makeEmpty();for(let vt=0;vt<xt;vt++)this.getMatrixAt(vt,er),$l.copy(_t.boundingBox).applyMatrix4(er),this.boundingBox.union($l)}computeBoundingSphere(){let _t=this.geometry,xt=this.count;if(this.boundingSphere===null)this.boundingSphere=new F;if(_t.boundingSphere===null)_t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let vt=0;vt<xt;vt++)this.getMatrixAt(vt,er),Sr.copy(_t.boundingSphere).applyMatrix4(er),this.boundingSphere.union(Sr)}copy(_t,xt){if(super.copy(_t,xt),this.instanceMatrix.copy(_t.instanceMatrix),_t.morphTexture!==null)this.morphTexture=_t.morphTexture.clone();if(_t.instanceColor!==null)this.instanceColor=_t.instanceColor.clone();if(this.count=_t.count,_t.boundingBox!==null)this.boundingBox=_t.boundingBox.clone();if(_t.boundingSphere!==null)this.boundingSphere=_t.boundingSphere.clone();return this}getColorAt(_t,xt){xt.fromArray(this.instanceColor.array,_t*3)}getMatrixAt(_t,xt){xt.fromArray(this.instanceMatrix.array,_t*16)}getMorphAt(_t,xt){let vt=xt.morphTargetInfluences,Mt=this.morphTexture.source.data.data,St=vt.length+1,bt=_t*St+1;for(let Et=0;Et<vt.length;Et++)vt[Et]=Mt[bt+Et]}raycast(_t,xt){let vt=this.matrixWorld,Mt=this.count;if(Mr.geometry=this.geometry,Mr.material=this.material,Mr.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Sr.copy(this.boundingSphere),Sr.applyMatrix4(vt),_t.ray.intersectsSphere(Sr)===!1)return;for(let St=0;St<Mt;St++){this.getMatrixAt(St,er),Jl.multiplyMatrices(vt,er),Mr.matrixWorld=Jl,Mr.raycast(_t,oa);for(let bt=0,Et=oa.length;bt<Et;bt++){let Tt=oa[bt];Tt.instanceId=St,Tt.object=this,xt.push(Tt)}oa.length=0}}setColorAt(_t,xt){if(this.instanceColor===null)this.instanceColor=new Ae(new Float32Array(this.instanceMatrix.count*3).fill(1),3);xt.toArray(this.instanceColor.array,_t*3)}setMatrixAt(_t,xt){xt.toArray(this.instanceMatrix.array,_t*16)}setMorphAt(_t,xt){let vt=xt.morphTargetInfluences,Mt=vt.length+1;if(this.morphTexture===null)this.morphTexture=new ge(new Float32Array(Mt*this.count),Mt,this.count,1028,1015);let St=this.morphTexture.source.data.data,bt=0;for(let wt=0;wt<vt.length;wt++)bt+=vt[wt];let Et=this.geometry.morphTargetsRelative?1:1-bt,Tt=Mt*_t;St[Tt]=Et,St.set(vt,Tt+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var co=new e,zu=new e,ku=new jn;class ls{constructor(_t=new e(1,0,0),xt=0){this.isPlane=!0,this.normal=_t,this.constant=xt}set(_t,xt){return this.normal.copy(_t),this.constant=xt,this}setComponents(_t,xt,vt,Mt){return this.normal.set(_t,xt,vt),this.constant=Mt,this}setFromNormalAndCoplanarPoint(_t,xt){return this.normal.copy(_t),this.constant=-xt.dot(this.normal),this}setFromCoplanarPoints(_t,xt,vt){let Mt=co.subVectors(vt,xt).cross(zu.subVectors(_t,xt)).normalize();return this.setFromNormalAndCoplanarPoint(Mt,_t),this}copy(_t){return this.normal.copy(_t.normal),this.constant=_t.constant,this}normalize(){let _t=1/this.normal.length();return this.normal.multiplyScalar(_t),this.constant*=_t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(_t){return this.normal.dot(_t)+this.constant}distanceToSphere(_t){return this.distanceToPoint(_t.center)-_t.radius}projectPoint(_t,xt){return xt.copy(_t).addScaledVector(this.normal,-this.distanceToPoint(_t))}intersectLine(_t,xt){let vt=_t.delta(co),Mt=this.normal.dot(vt);if(Mt===0){if(this.distanceToPoint(_t.start)===0)return xt.copy(_t.start);return null}let St=-(_t.start.dot(this.normal)+this.constant)/Mt;if(St<0||St>1)return null;return xt.copy(_t.start).addScaledVector(vt,St)}intersectsLine(_t){let xt=this.distanceToPoint(_t.start),vt=this.distanceToPoint(_t.end);return xt<0&&vt>0||vt<0&&xt>0}intersectsBox(_t){return _t.intersectsPlane(this)}intersectsSphere(_t){return _t.intersectsPlane(this)}coplanarPoint(_t){return _t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(_t,xt){let vt=xt||ku.getNormalMatrix(_t),Mt=this.coplanarPoint(co).applyMatrix4(_t),St=this.normal.applyMatrix3(vt).normalize();return this.constant=-Mt.dot(St),this}translate(_t){return this.constant-=_t.dot(this.normal),this}equals(_t){return _t.normal.equals(this.normal)&&_t.constant===this.constant}clone(){return new this.constructor().copy(this)}}var Rs=new F,Hu=new o(0.5,0.5),la=new e;class Nr{constructor(_t=new ls,xt=new ls,vt=new ls,Mt=new ls,St=new ls,bt=new ls){this.planes=[_t,xt,vt,Mt,St,bt]}set(_t,xt,vt,Mt,St,bt){let Et=this.planes;return Et[0].copy(_t),Et[1].copy(xt),Et[2].copy(vt),Et[3].copy(Mt),Et[4].copy(St),Et[5].copy(bt),this}copy(_t){let xt=this.planes;for(let vt=0;vt<6;vt++)xt[vt].copy(_t.planes[vt]);return this}setFromProjectionMatrix(_t,xt=2000,vt=!1){let Mt=this.planes,St=_t.elements,bt=St[0],Et=St[1],Tt=St[2],wt=St[3],Rt=St[4],Ct=St[5],It=St[6],Pt=St[7],Ut=St[8],Ot=St[9],zt=St[10],Dt=St[11],Lt=St[12],Vt=St[13],Bt=St[14],Wt=St[15];if(Mt[0].setComponents(wt-bt,Pt-Rt,Dt-Ut,Wt-Lt).normalize(),Mt[1].setComponents(wt+bt,Pt+Rt,Dt+Ut,Wt+Lt).normalize(),Mt[2].setComponents(wt+Et,Pt+Ct,Dt+Ot,Wt+Vt).normalize(),Mt[3].setComponents(wt-Et,Pt-Ct,Dt-Ot,Wt-Vt).normalize(),vt)Mt[4].setComponents(Tt,It,zt,Bt).normalize(),Mt[5].setComponents(wt-Tt,Pt-It,Dt-zt,Wt-Bt).normalize();else if(Mt[4].setComponents(wt-Tt,Pt-It,Dt-zt,Wt-Bt).normalize(),xt===2000)Mt[5].setComponents(wt+Tt,Pt+It,Dt+zt,Wt+Bt).normalize();else if(xt===2001)Mt[5].setComponents(Tt,It,zt,Bt).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+xt);return this}intersectsObject(_t){if(_t.boundingSphere!==void 0){if(_t.boundingSphere===null)_t.computeBoundingSphere();Rs.copy(_t.boundingSphere).applyMatrix4(_t.matrixWorld)}else{let xt=_t.geometry;if(xt.boundingSphere===null)xt.computeBoundingSphere();Rs.copy(xt.boundingSphere).applyMatrix4(_t.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(_t){Rs.center.set(0,0,0);let xt=Hu.distanceTo(_t.center);return Rs.radius=0.7071067811865476+xt,Rs.applyMatrix4(_t.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(_t){let xt=this.planes,vt=_t.center,Mt=-_t.radius;for(let St=0;St<6;St++)if(xt[St].distanceToPoint(vt)<Mt)return!1;return!0}intersectsBox(_t){let xt=this.planes;for(let vt=0;vt<6;vt++){let Mt=xt[vt];if(la.x=Mt.normal.x>0?_t.max.x:_t.min.x,la.y=Mt.normal.y>0?_t.max.y:_t.min.y,la.z=Mt.normal.z>0?_t.max.z:_t.min.z,Mt.distanceToPoint(la)<0)return!1}return!0}containsPoint(_t){let xt=this.planes;for(let vt=0;vt<6;vt++)if(xt[vt].distanceToPoint(_t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class je extends P{constructor(_t){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new n(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(_t)}copy(_t){return super.copy(_t),this.color.copy(_t.color),this.map=_t.map,this.linewidth=_t.linewidth,this.linecap=_t.linecap,this.linejoin=_t.linejoin,this.fog=_t.fog,this}}var pa=new e,ma=new e,Kl=new r,br=new Ps,ca=new F,ho=new e,Ql=new e;class ke extends f{constructor(_t=new A,xt=new je){super();this.isLine=!0,this.type="Line",this.geometry=_t,this.material=xt,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(_t,xt){return super.copy(_t,xt),this.material=Array.isArray(_t.material)?_t.material.slice():_t.material,this.geometry=_t.geometry,this}computeLineDistances(){let _t=this.geometry;if(_t.index===null){let xt=_t.attributes.position,vt=[0];for(let Mt=1,St=xt.count;Mt<St;Mt++)pa.fromBufferAttribute(xt,Mt-1),ma.fromBufferAttribute(xt,Mt),vt[Mt]=vt[Mt-1],vt[Mt]+=pa.distanceTo(ma);_t.setAttribute("lineDistance",new g(vt,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(_t,xt){let vt=this.geometry,Mt=this.matrixWorld,St=_t.params.Line.threshold,bt=vt.drawRange;if(vt.boundingSphere===null)vt.computeBoundingSphere();if(ca.copy(vt.boundingSphere),ca.applyMatrix4(Mt),ca.radius+=St,_t.ray.intersectsSphere(ca)===!1)return;Kl.copy(Mt).invert(),br.copy(_t.ray).applyMatrix4(Kl);let Et=St/((this.scale.x+this.scale.y+this.scale.z)/3),Tt=Et*Et,wt=this.isLineSegments?2:1,Rt=vt.index,It=vt.attributes.position;if(Rt!==null){let Pt=Math.max(0,bt.start),Ut=Math.min(Rt.count,bt.start+bt.count);for(let Ot=Pt,zt=Ut-1;Ot<zt;Ot+=wt){let Dt=Rt.getX(Ot),Lt=Rt.getX(Ot+1),Vt=ha(this,_t,br,Tt,Dt,Lt,Ot);if(Vt)xt.push(Vt)}if(this.isLineLoop){let Ot=Rt.getX(Ut-1),zt=Rt.getX(Pt),Dt=ha(this,_t,br,Tt,Ot,zt,Ut-1);if(Dt)xt.push(Dt)}}else{let Pt=Math.max(0,bt.start),Ut=Math.min(It.count,bt.start+bt.count);for(let Ot=Pt,zt=Ut-1;Ot<zt;Ot+=wt){let Dt=ha(this,_t,br,Tt,Ot,Ot+1,Ot);if(Dt)xt.push(Dt)}if(this.isLineLoop){let Ot=ha(this,_t,br,Tt,Ut-1,Pt,Ut-1);if(Ot)xt.push(Ot)}}}updateMorphTargets(){let xt=this.geometry.morphAttributes,vt=Object.keys(xt);if(vt.length>0){let Mt=xt[vt[0]];if(Mt!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let St=0,bt=Mt.length;St<bt;St++){let Et=Mt[St].name||String(St);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Et]=St}}}}}function ha(_t,xt,vt,Mt,St,bt,Et){let Tt=_t.geometry.attributes.position;if(pa.fromBufferAttribute(Tt,St),ma.fromBufferAttribute(Tt,bt),vt.distanceSqToSegment(pa,ma,ho,Ql)>Mt)return;ho.applyMatrix4(_t.matrixWorld);let Rt=xt.ray.origin.distanceTo(ho);if(Rt<xt.near||Rt>xt.far)return;return{distance:Rt,point:Ql.clone().applyMatrix4(_t.matrixWorld),index:Et,face:null,faceIndex:null,barycoord:null,object:_t}}var jl=new e,tc=new e;class st extends ke{constructor(_t,xt){super(_t,xt);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let _t=this.geometry;if(_t.index===null){let xt=_t.attributes.position,vt=[];for(let Mt=0,St=xt.count;Mt<St;Mt+=2)jl.fromBufferAttribute(xt,Mt),tc.fromBufferAttribute(xt,Mt+1),vt[Mt]=Mt===0?0:vt[Mt-1],vt[Mt+1]=vt[Mt]+jl.distanceTo(tc);_t.setAttribute("lineDistance",new g(vt,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class at extends ke{constructor(_t,xt){super(_t,xt);this.isLineLoop=!0,this.type="LineLoop"}}class H extends P{constructor(_t){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new n(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(_t)}copy(_t){return super.copy(_t),this.color.copy(_t.color),this.map=_t.map,this.alphaMap=_t.alphaMap,this.size=_t.size,this.sizeAttenuation=_t.sizeAttenuation,this.fog=_t.fog,this}}var ec=new r,mo=new Ps,ua=new F,da=new e;class V extends f{constructor(_t=new A,xt=new H){super();this.isPoints=!0,this.type="Points",this.geometry=_t,this.material=xt,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(_t,xt){return super.copy(_t,xt),this.material=Array.isArray(_t.material)?_t.material.slice():_t.material,this.geometry=_t.geometry,this}raycast(_t,xt){let vt=this.geometry,Mt=this.matrixWorld,St=_t.params.Points.threshold,bt=vt.drawRange;if(vt.boundingSphere===null)vt.computeBoundingSphere();if(ua.copy(vt.boundingSphere),ua.applyMatrix4(Mt),ua.radius+=St,_t.ray.intersectsSphere(ua)===!1)return;ec.copy(Mt).invert(),mo.copy(_t.ray).applyMatrix4(ec);let Et=St/((this.scale.x+this.scale.y+this.scale.z)/3),Tt=Et*Et,wt=vt.index,Ct=vt.attributes.position;if(wt!==null){let It=Math.max(0,bt.start),Pt=Math.min(wt.count,bt.start+bt.count);for(let Ut=It,Ot=Pt;Ut<Ot;Ut++){let zt=wt.getX(Ut);da.fromBufferAttribute(Ct,zt),nc(da,zt,Tt,Mt,_t,xt,this)}}else{let It=Math.max(0,bt.start),Pt=Math.min(Ct.count,bt.start+bt.count);for(let Ut=It,Ot=Pt;Ut<Ot;Ut++)da.fromBufferAttribute(Ct,Ut),nc(da,Ut,Tt,Mt,_t,xt,this)}}updateMorphTargets(){let xt=this.geometry.morphAttributes,vt=Object.keys(xt);if(vt.length>0){let Mt=xt[vt[0]];if(Mt!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let St=0,bt=Mt.length;St<bt;St++){let Et=Mt[St].name||String(St);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Et]=St}}}}}function nc(_t,xt,vt,Mt,St,bt,Et){let Tt=mo.distanceSqToPoint(_t);if(Tt<vt){let wt=new e;mo.closestPointToPoint(_t,wt),wt.applyMatrix4(Mt);let Rt=St.ray.origin.distanceTo(wt);if(Rt<St.near||Rt>St.far)return;bt.push({distance:Rt,distanceToRay:Math.sqrt(Tt),point:wt,index:xt,face:null,faceIndex:null,barycoord:null,object:Et})}}class ye extends v{constructor(_t,xt,vt,Mt,St,bt,Et,Tt,wt,Rt,Ct,It){super(null,bt,Et,Tt,wt,Rt,Mt,St,Ct,It);this.isCompressedTexture=!0,this.image={width:xt,height:vt},this.mipmaps=_t,this.flipY=!1,this.generateMipmaps=!1}}class rt extends ye{constructor(_t,xt,vt,Mt,St,bt){super(_t,xt,vt,St,bt);this.isCompressedArrayTexture=!0,this.image.depth=Mt,this.wrapR=1001,this.layerUpdates=new Set}addLayerUpdate(_t){this.layerUpdates.add(_t)}clearLayerUpdates(){this.layerUpdates.clear()}}class lt extends ye{constructor(_t,xt,vt){super(void 0,_t[0].width,_t[0].height,xt,vt,301);this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=_t}}class M extends v{constructor(_t,xt,vt,Mt,St,bt,Et,Tt,wt){super(_t,xt,vt,Mt,St,bt,Et,Tt,wt);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ia extends v{constructor(_t,xt,vt=1014,Mt,St,bt,Et=1003,Tt=1003,wt,Rt=1026,Ct=1){if(Rt!==1026&&Rt!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let It={width:_t,height:xt,depth:Ct};super(It,Mt,St,bt,Et,Tt,Rt,vt,wt);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(_t){return super.copy(_t),this.source=new Lr(Object.assign({},_t.image)),this.compareFunction=_t.compareFunction,this}toJSON(_t){let xt=super.toJSON(_t);if(this.compareFunction!==null)xt.compareFunction=this.compareFunction;return xt}}class Pa extends v{constructor(_t=null){super();this.sourceTexture=_t,this.isExternalTexture=!0}copy(_t){return super.copy(_t),this.sourceTexture=_t.sourceTexture,this}}class D extends A{constructor(_t=1,xt=32,vt=0,Mt=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:_t,segments:xt,thetaStart:vt,thetaLength:Mt},xt=Math.max(3,xt);let St=[],bt=[],Et=[],Tt=[],wt=new e,Rt=new o;bt.push(0,0,0),Et.push(0,0,1),Tt.push(0.5,0.5);for(let Ct=0,It=3;Ct<=xt;Ct++,It+=3){let Pt=vt+Ct/xt*Mt;wt.x=_t*Math.cos(Pt),wt.y=_t*Math.sin(Pt),bt.push(wt.x,wt.y,wt.z),Et.push(0,0,1),Rt.x=(bt[It]/_t+1)/2,Rt.y=(bt[It+1]/_t+1)/2,Tt.push(Rt.x,Rt.y)}for(let Ct=1;Ct<=xt;Ct++)St.push(Ct,Ct+1,0);this.setIndex(St),this.setAttribute("position",new g(bt,3)),this.setAttribute("normal",new g(Et,3)),this.setAttribute("uv",new g(Tt,2))}copy(_t){return super.copy(_t),this.parameters=Object.assign({},_t.parameters),this}static fromJSON(_t){return new D(_t.radius,_t.segments,_t.thetaStart,_t.thetaLength)}}class h extends A{constructor(_t=1,xt=1,vt=1,Mt=32,St=1,bt=!1,Et=0,Tt=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:_t,radiusBottom:xt,height:vt,radialSegments:Mt,heightSegments:St,openEnded:bt,thetaStart:Et,thetaLength:Tt};let wt=this;Mt=Math.floor(Mt),St=Math.floor(St);let Rt=[],Ct=[],It=[],Pt=[],Ut=0,Ot=[],zt=vt/2,Dt=0;if(Lt(),bt===!1){if(_t>0)Vt(!0);if(xt>0)Vt(!1)}this.setIndex(Rt),this.setAttribute("position",new g(Ct,3)),this.setAttribute("normal",new g(It,3)),this.setAttribute("uv",new g(Pt,2));function Lt(){let Bt=new e,Wt=new e,$t=0,Xt=(xt-_t)/vt;for(let qt=0;qt<=St;qt++){let tn=[],kt=qt/St,Ht=kt*(xt-_t)+_t;for(let Yt=0;Yt<=Mt;Yt++){let rn=Yt/Mt,ln=rn*Tt+Et,sn=Math.sin(ln),fn=Math.cos(ln);Wt.x=Ht*sn,Wt.y=-kt*vt+zt,Wt.z=Ht*fn,Ct.push(Wt.x,Wt.y,Wt.z),Bt.set(sn,Xt,fn).normalize(),It.push(Bt.x,Bt.y,Bt.z),Pt.push(rn,1-kt),tn.push(Ut++)}Ot.push(tn)}for(let qt=0;qt<Mt;qt++)for(let tn=0;tn<St;tn++){let kt=Ot[tn][qt],Ht=Ot[tn+1][qt],Yt=Ot[tn+1][qt+1],rn=Ot[tn][qt+1];if(_t>0||tn!==0)Rt.push(kt,Ht,rn),$t+=3;if(xt>0||tn!==St-1)Rt.push(Ht,Yt,rn),$t+=3}wt.addGroup(Dt,$t,0),Dt+=$t}function Vt(Bt){let Wt=Ut,$t=new o,Xt=new e,qt=0,tn=Bt===!0?_t:xt,kt=Bt===!0?1:-1;for(let Yt=1;Yt<=Mt;Yt++)Ct.push(0,zt*kt,0),It.push(0,kt,0),Pt.push(0.5,0.5),Ut++;let Ht=Ut;for(let Yt=0;Yt<=Mt;Yt++){let ln=Yt/Mt*Tt+Et,sn=Math.cos(ln),fn=Math.sin(ln);Xt.x=tn*fn,Xt.y=zt*kt,Xt.z=tn*sn,Ct.push(Xt.x,Xt.y,Xt.z),It.push(0,kt,0),$t.x=sn*0.5+0.5,$t.y=fn*0.5*kt+0.5,Pt.push($t.x,$t.y),Ut++}for(let Yt=0;Yt<Mt;Yt++){let rn=Wt+Yt,ln=Ht+Yt;if(Bt===!0)Rt.push(ln,ln+1,rn);else Rt.push(ln+1,ln,rn);qt+=3}wt.addGroup(Dt,qt,Bt===!0?1:2),Dt+=qt}}copy(_t){return super.copy(_t),this.parameters=Object.assign({},_t.parameters),this}static fromJSON(_t){return new h(_t.radiusTop,_t.radiusBottom,_t.height,_t.radialSegments,_t.heightSegments,_t.openEnded,_t.thetaStart,_t.thetaLength)}}class R extends h{constructor(_t=1,xt=1,vt=32,Mt=1,St=!1,bt=0,Et=Math.PI*2){super(0,_t,xt,vt,Mt,St,bt,Et);this.type="ConeGeometry",this.parameters={radius:_t,height:xt,radialSegments:vt,heightSegments:Mt,openEnded:St,thetaStart:bt,thetaLength:Et}}static fromJSON(_t){return new R(_t.radius,_t.height,_t.radialSegments,_t.heightSegments,_t.openEnded,_t.thetaStart,_t.thetaLength)}}class Fr extends A{constructor(_t=[],xt=[],vt=1,Mt=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:_t,indices:xt,radius:vt,detail:Mt};let St=[],bt=[];if(Et(Mt),wt(vt),Rt(),this.setAttribute("position",new g(St,3)),this.setAttribute("normal",new g(St.slice(),3)),this.setAttribute("uv",new g(bt,2)),Mt===0)this.computeVertexNormals();else this.normalizeNormals();function Et(Lt){let Vt=new e,Bt=new e,Wt=new e;for(let $t=0;$t<xt.length;$t+=3)Pt(xt[$t+0],Vt),Pt(xt[$t+1],Bt),Pt(xt[$t+2],Wt),Tt(Vt,Bt,Wt,Lt)}function Tt(Lt,Vt,Bt,Wt){let $t=Wt+1,Xt=[];for(let qt=0;qt<=$t;qt++){Xt[qt]=[];let tn=Lt.clone().lerp(Bt,qt/$t),kt=Vt.clone().lerp(Bt,qt/$t),Ht=$t-qt;for(let Yt=0;Yt<=Ht;Yt++)if(Yt===0&&qt===$t)Xt[qt][Yt]=tn;else Xt[qt][Yt]=tn.clone().lerp(kt,Yt/Ht)}for(let qt=0;qt<$t;qt++)for(let tn=0;tn<2*($t-qt)-1;tn++){let kt=Math.floor(tn/2);if(tn%2===0)It(Xt[qt][kt+1]),It(Xt[qt+1][kt]),It(Xt[qt][kt]);else It(Xt[qt][kt+1]),It(Xt[qt+1][kt+1]),It(Xt[qt+1][kt])}}function wt(Lt){let Vt=new e;for(let Bt=0;Bt<St.length;Bt+=3)Vt.x=St[Bt+0],Vt.y=St[Bt+1],Vt.z=St[Bt+2],Vt.normalize().multiplyScalar(Lt),St[Bt+0]=Vt.x,St[Bt+1]=Vt.y,St[Bt+2]=Vt.z}function Rt(){let Lt=new e;for(let Vt=0;Vt<St.length;Vt+=3){Lt.x=St[Vt+0],Lt.y=St[Vt+1],Lt.z=St[Vt+2];let Bt=zt(Lt)/2/Math.PI+0.5,Wt=Dt(Lt)/Math.PI+0.5;bt.push(Bt,1-Wt)}Ut(),Ct()}function Ct(){for(let Lt=0;Lt<bt.length;Lt+=6){let Vt=bt[Lt+0],Bt=bt[Lt+2],Wt=bt[Lt+4],$t=Math.max(Vt,Bt,Wt),Xt=Math.min(Vt,Bt,Wt);if($t>0.9&&Xt<0.1){if(Vt<0.2)bt[Lt+0]+=1;if(Bt<0.2)bt[Lt+2]+=1;if(Wt<0.2)bt[Lt+4]+=1}}}function It(Lt){St.push(Lt.x,Lt.y,Lt.z)}function Pt(Lt,Vt){let Bt=Lt*3;Vt.x=_t[Bt+0],Vt.y=_t[Bt+1],Vt.z=_t[Bt+2]}function Ut(){let Lt=new e,Vt=new e,Bt=new e,Wt=new e,$t=new o,Xt=new o,qt=new o;for(let tn=0,kt=0;tn<St.length;tn+=9,kt+=6){Lt.set(St[tn+0],St[tn+1],St[tn+2]),Vt.set(St[tn+3],St[tn+4],St[tn+5]),Bt.set(St[tn+6],St[tn+7],St[tn+8]),$t.set(bt[kt+0],bt[kt+1]),Xt.set(bt[kt+2],bt[kt+3]),qt.set(bt[kt+4],bt[kt+5]),Wt.copy(Lt).add(Vt).add(Bt).divideScalar(3);let Ht=zt(Wt);Ot($t,kt+0,Lt,Ht),Ot(Xt,kt+2,Vt,Ht),Ot(qt,kt+4,Bt,Ht)}}function Ot(Lt,Vt,Bt,Wt){if(Wt<0&&Lt.x===1)bt[Vt]=Lt.x-1;if(Bt.x===0&&Bt.z===0)bt[Vt]=Wt/2/Math.PI+0.5}function zt(Lt){return Math.atan2(Lt.z,-Lt.x)}function Dt(Lt){return Math.atan2(-Lt.y,Math.sqrt(Lt.x*Lt.x+Lt.z*Lt.z))}}copy(_t){return super.copy(_t),this.parameters=Object.assign({},_t.parameters),this}static fromJSON(_t){return new Fr(_t.vertices,_t.indices,_t.radius,_t.details)}}class Je extends Fr{constructor(_t=1,xt=0){let vt=(1+Math.sqrt(5))/2,Mt=1/vt,St=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-Mt,-vt,0,-Mt,vt,0,Mt,-vt,0,Mt,vt,-Mt,-vt,0,-Mt,vt,0,Mt,-vt,0,Mt,vt,0,-vt,0,-Mt,vt,0,-Mt,-vt,0,Mt,vt,0,Mt],bt=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(St,bt,_t,xt);this.type="DodecahedronGeometry",this.parameters={radius:_t,detail:xt}}static fromJSON(_t){return new Je(_t.radius,_t.detail)}}class Ze extends Fr{constructor(_t=1,xt=0){let vt=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],Mt=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(vt,Mt,_t,xt);this.type="OctahedronGeometry",this.parameters={radius:_t,detail:xt}}static fromJSON(_t){return new Ze(_t.radius,_t.detail)}}class b extends A{constructor(_t=1,xt=1,vt=1,Mt=1){super();this.type="PlaneGeometry",this.parameters={width:_t,height:xt,widthSegments:vt,heightSegments:Mt};let St=_t/2,bt=xt/2,Et=Math.floor(vt),Tt=Math.floor(Mt),wt=Et+1,Rt=Tt+1,Ct=_t/Et,It=xt/Tt,Pt=[],Ut=[],Ot=[],zt=[];for(let Dt=0;Dt<Rt;Dt++){let Lt=Dt*It-bt;for(let Vt=0;Vt<wt;Vt++){let Bt=Vt*Ct-St;Ut.push(Bt,-Lt,0),Ot.push(0,0,1),zt.push(Vt/Et),zt.push(1-Dt/Tt)}}for(let Dt=0;Dt<Tt;Dt++)for(let Lt=0;Lt<Et;Lt++){let Vt=Lt+wt*Dt,Bt=Lt+wt*(Dt+1),Wt=Lt+1+wt*(Dt+1),$t=Lt+1+wt*Dt;Pt.push(Vt,Bt,$t),Pt.push(Bt,Wt,$t)}this.setIndex(Pt),this.setAttribute("position",new g(Ut,3)),this.setAttribute("normal",new g(Ot,3)),this.setAttribute("uv",new g(zt,2))}copy(_t){return super.copy(_t),this.parameters=Object.assign({},_t.parameters),this}static fromJSON(_t){return new b(_t.width,_t.height,_t.widthSegments,_t.heightSegments)}}class d extends A{constructor(_t=1,xt=32,vt=16,Mt=0,St=Math.PI*2,bt=0,Et=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:_t,widthSegments:xt,heightSegments:vt,phiStart:Mt,phiLength:St,thetaStart:bt,thetaLength:Et},xt=Math.max(3,Math.floor(xt)),vt=Math.max(2,Math.floor(vt));let Tt=Math.min(bt+Et,Math.PI),wt=0,Rt=[],Ct=new e,It=new e,Pt=[],Ut=[],Ot=[],zt=[];for(let Dt=0;Dt<=vt;Dt++){let Lt=[],Vt=Dt/vt,Bt=0;if(Dt===0&&bt===0)Bt=0.5/xt;else if(Dt===vt&&Tt===Math.PI)Bt=-0.5/xt;for(let Wt=0;Wt<=xt;Wt++){let $t=Wt/xt;Ct.x=-_t*Math.cos(Mt+$t*St)*Math.sin(bt+Vt*Et),Ct.y=_t*Math.cos(bt+Vt*Et),Ct.z=_t*Math.sin(Mt+$t*St)*Math.sin(bt+Vt*Et),Ut.push(Ct.x,Ct.y,Ct.z),It.copy(Ct).normalize(),Ot.push(It.x,It.y,It.z),zt.push($t+Bt,1-Vt),Lt.push(wt++)}Rt.push(Lt)}for(let Dt=0;Dt<vt;Dt++)for(let Lt=0;Lt<xt;Lt++){let Vt=Rt[Dt][Lt+1],Bt=Rt[Dt][Lt],Wt=Rt[Dt+1][Lt],$t=Rt[Dt+1][Lt+1];if(Dt!==0||bt>0)Pt.push(Vt,Bt,$t);if(Dt!==vt-1||Tt<Math.PI)Pt.push(Bt,Wt,$t)}this.setIndex(Pt),this.setAttribute("position",new g(Ut,3)),this.setAttribute("normal",new g(Ot,3)),this.setAttribute("uv",new g(zt,2))}copy(_t){return super.copy(_t),this.parameters=Object.assign({},_t.parameters),this}static fromJSON(_t){return new d(_t.radius,_t.widthSegments,_t.heightSegments,_t.phiStart,_t.phiLength,_t.thetaStart,_t.thetaLength)}}class u extends A{constructor(_t=1,xt=0.4,vt=12,Mt=48,St=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:_t,tube:xt,radialSegments:vt,tubularSegments:Mt,arc:St},vt=Math.floor(vt),Mt=Math.floor(Mt);let bt=[],Et=[],Tt=[],wt=[],Rt=new e,Ct=new e,It=new e;for(let Pt=0;Pt<=vt;Pt++)for(let Ut=0;Ut<=Mt;Ut++){let Ot=Ut/Mt*St,zt=Pt/vt*Math.PI*2;Ct.x=(_t+xt*Math.cos(zt))*Math.cos(Ot),Ct.y=(_t+xt*Math.cos(zt))*Math.sin(Ot),Ct.z=xt*Math.sin(zt),Et.push(Ct.x,Ct.y,Ct.z),Rt.x=_t*Math.cos(Ot),Rt.y=_t*Math.sin(Ot),It.subVectors(Ct,Rt).normalize(),Tt.push(It.x,It.y,It.z),wt.push(Ut/Mt),wt.push(Pt/vt)}for(let Pt=1;Pt<=vt;Pt++)for(let Ut=1;Ut<=Mt;Ut++){let Ot=(Mt+1)*Pt+Ut-1,zt=(Mt+1)*(Pt-1)+Ut-1,Dt=(Mt+1)*(Pt-1)+Ut,Lt=(Mt+1)*Pt+Ut;bt.push(Ot,zt,Lt),bt.push(zt,Dt,Lt)}this.setIndex(bt),this.setAttribute("position",new g(Et,3)),this.setAttribute("normal",new g(Tt,3)),this.setAttribute("uv",new g(wt,2))}copy(_t){return super.copy(_t),this.parameters=Object.assign({},_t.parameters),this}static fromJSON(_t){return new u(_t.radius,_t.tube,_t.radialSegments,_t.tubularSegments,_t.arc)}}class a extends P{constructor(_t){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new n(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new n(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new o(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(_t)}copy(_t){return super.copy(_t),this.defines={STANDARD:""},this.color.copy(_t.color),this.roughness=_t.roughness,this.metalness=_t.metalness,this.map=_t.map,this.lightMap=_t.lightMap,this.lightMapIntensity=_t.lightMapIntensity,this.aoMap=_t.aoMap,this.aoMapIntensity=_t.aoMapIntensity,this.emissive.copy(_t.emissive),this.emissiveMap=_t.emissiveMap,this.emissiveIntensity=_t.emissiveIntensity,this.bumpMap=_t.bumpMap,this.bumpScale=_t.bumpScale,this.normalMap=_t.normalMap,this.normalMapType=_t.normalMapType,this.normalScale.copy(_t.normalScale),this.displacementMap=_t.displacementMap,this.displacementScale=_t.displacementScale,this.displacementBias=_t.displacementBias,this.roughnessMap=_t.roughnessMap,this.metalnessMap=_t.metalnessMap,this.alphaMap=_t.alphaMap,this.envMap=_t.envMap,this.envMapRotation.copy(_t.envMapRotation),this.envMapIntensity=_t.envMapIntensity,this.wireframe=_t.wireframe,this.wireframeLinewidth=_t.wireframeLinewidth,this.wireframeLinecap=_t.wireframeLinecap,this.wireframeLinejoin=_t.wireframeLinejoin,this.flatShading=_t.flatShading,this.fog=_t.fog,this}}class k extends a{constructor(_t){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new o(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ni(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(xt){this.ior=(1+0.4*xt)/(1-0.4*xt)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new n(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new n(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new n(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(_t)}get anisotropy(){return this._anisotropy}set anisotropy(_t){if(this._anisotropy>0!==_t>0)this.version++;this._anisotropy=_t}get clearcoat(){return this._clearcoat}set clearcoat(_t){if(this._clearcoat>0!==_t>0)this.version++;this._clearcoat=_t}get iridescence(){return this._iridescence}set iridescence(_t){if(this._iridescence>0!==_t>0)this.version++;this._iridescence=_t}get dispersion(){return this._dispersion}set dispersion(_t){if(this._dispersion>0!==_t>0)this.version++;this._dispersion=_t}get sheen(){return this._sheen}set sheen(_t){if(this._sheen>0!==_t>0)this.version++;this._sheen=_t}get transmission(){return this._transmission}set transmission(_t){if(this._transmission>0!==_t>0)this.version++;this._transmission=_t}copy(_t){return super.copy(_t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=_t.anisotropy,this.anisotropyRotation=_t.anisotropyRotation,this.anisotropyMap=_t.anisotropyMap,this.clearcoat=_t.clearcoat,this.clearcoatMap=_t.clearcoatMap,this.clearcoatRoughness=_t.clearcoatRoughness,this.clearcoatRoughnessMap=_t.clearcoatRoughnessMap,this.clearcoatNormalMap=_t.clearcoatNormalMap,this.clearcoatNormalScale.copy(_t.clearcoatNormalScale),this.dispersion=_t.dispersion,this.ior=_t.ior,this.iridescence=_t.iridescence,this.iridescenceMap=_t.iridescenceMap,this.iridescenceIOR=_t.iridescenceIOR,this.iridescenceThicknessRange=[..._t.iridescenceThicknessRange],this.iridescenceThicknessMap=_t.iridescenceThicknessMap,this.sheen=_t.sheen,this.sheenColor.copy(_t.sheenColor),this.sheenColorMap=_t.sheenColorMap,this.sheenRoughness=_t.sheenRoughness,this.sheenRoughnessMap=_t.sheenRoughnessMap,this.transmission=_t.transmission,this.transmissionMap=_t.transmissionMap,this.thickness=_t.thickness,this.thicknessMap=_t.thicknessMap,this.attenuationDistance=_t.attenuationDistance,this.attenuationColor.copy(_t.attenuationColor),this.specularIntensity=_t.specularIntensity,this.specularIntensityMap=_t.specularIntensityMap,this.specularColor.copy(_t.specularColor),this.specularColorMap=_t.specularColorMap,this}}class Qo extends P{constructor(_t){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(_t)}copy(_t){return super.copy(_t),this.depthPacking=_t.depthPacking,this.map=_t.map,this.alphaMap=_t.alphaMap,this.displacementMap=_t.displacementMap,this.displacementScale=_t.displacementScale,this.displacementBias=_t.displacementBias,this.wireframe=_t.wireframe,this.wireframeLinewidth=_t.wireframeLinewidth,this}}class jo extends P{constructor(_t){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(_t)}copy(_t){return super.copy(_t),this.map=_t.map,this.alphaMap=_t.alphaMap,this.displacementMap=_t.displacementMap,this.displacementScale=_t.displacementScale,this.displacementBias=_t.displacementBias,this}}function fa(_t,xt){if(!_t||_t.constructor===xt)return _t;if(typeof xt.BYTES_PER_ELEMENT==="number")return new xt(_t);return Array.prototype.slice.call(_t)}function Gu(_t){return ArrayBuffer.isView(_t)&&!(_t instanceof DataView)}function Vu(_t){function xt(St,bt){return _t[St]-_t[bt]}let vt=_t.length,Mt=Array(vt);for(let St=0;St!==vt;++St)Mt[St]=St;return Mt.sort(xt),Mt}function ic(_t,xt,vt){let Mt=_t.length,St=new _t.constructor(Mt);for(let bt=0,Et=0;Et!==Mt;++bt){let Tt=vt[bt]*xt;for(let wt=0;wt!==xt;++wt)St[Et++]=_t[Tt+wt]}return St}function rh(_t,xt,vt,Mt){let St=1,bt=_t[0];while(bt!==void 0&&bt[Mt]===void 0)bt=_t[St++];if(bt===void 0)return;let Et=bt[Mt];if(Et===void 0)return;if(Array.isArray(Et))do{if(Et=bt[Mt],Et!==void 0)xt.push(bt.time),vt.push(...Et);bt=_t[St++]}while(bt!==void 0);else if(Et.toArray!==void 0)do{if(Et=bt[Mt],Et!==void 0)xt.push(bt.time),Et.toArray(vt,vt.length);bt=_t[St++]}while(bt!==void 0);else do{if(Et=bt[Mt],Et!==void 0)xt.push(bt.time),vt.push(Et);bt=_t[St++]}while(bt!==void 0)}class ae{constructor(_t,xt,vt,Mt){this.parameterPositions=_t,this._cachedIndex=0,this.resultBuffer=Mt!==void 0?Mt:new xt.constructor(vt),this.sampleValues=xt,this.valueSize=vt,this.settings=null,this.DefaultSettings_={}}evaluate(_t){let xt=this.parameterPositions,vt=this._cachedIndex,Mt=xt[vt],St=xt[vt-1];n:{t:{let bt;e:{i:if(!(_t<Mt)){for(let Et=vt+2;;){if(Mt===void 0){if(_t<St)break i;return vt=xt.length,this._cachedIndex=vt,this.copySampleValue_(vt-1)}if(vt===Et)break;if(St=Mt,Mt=xt[++vt],_t<Mt)break t}bt=xt.length;break e}if(!(_t>=St)){let Et=xt[1];if(_t<Et)vt=2,St=Et;for(let Tt=vt-2;;){if(St===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(vt===Tt)break;if(Mt=St,St=xt[--vt-1],_t>=St)break t}bt=vt,vt=0;break e}break n}while(vt<bt){let Et=vt+bt>>>1;if(_t<xt[Et])bt=Et;else vt=Et+1}if(Mt=xt[vt],St=xt[vt-1],St===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Mt===void 0)return vt=xt.length,this._cachedIndex=vt,this.copySampleValue_(vt-1)}this._cachedIndex=vt,this.intervalChanged_(vt,St,Mt)}return this.interpolate_(vt,St,_t,Mt)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(_t){let xt=this.resultBuffer,vt=this.sampleValues,Mt=this.valueSize,St=_t*Mt;for(let bt=0;bt!==Mt;++bt)xt[bt]=vt[St+bt];return xt}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class tl extends ae{constructor(_t,xt,vt,Mt){super(_t,xt,vt,Mt);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(_t,xt,vt){let Mt=this.parameterPositions,St=_t-2,bt=_t+1,Et=Mt[St],Tt=Mt[bt];if(Et===void 0)switch(this.getSettings_().endingStart){case 2401:St=_t,Et=2*xt-vt;break;case 2402:St=Mt.length-2,Et=xt+Mt[St]-Mt[St+1];break;default:St=_t,Et=vt}if(Tt===void 0)switch(this.getSettings_().endingEnd){case 2401:bt=_t,Tt=2*vt-xt;break;case 2402:bt=1,Tt=vt+Mt[1]-Mt[0];break;default:bt=_t-1,Tt=xt}let wt=(vt-xt)*0.5,Rt=this.valueSize;this._weightPrev=wt/(xt-Et),this._weightNext=wt/(Tt-vt),this._offsetPrev=St*Rt,this._offsetNext=bt*Rt}interpolate_(_t,xt,vt,Mt){let St=this.resultBuffer,bt=this.sampleValues,Et=this.valueSize,Tt=_t*Et,wt=Tt-Et,Rt=this._offsetPrev,Ct=this._offsetNext,It=this._weightPrev,Pt=this._weightNext,Ut=(vt-xt)/(Mt-xt),Ot=Ut*Ut,zt=Ot*Ut,Dt=-It*zt+2*It*Ot-It*Ut,Lt=(1+It)*zt+(-1.5-2*It)*Ot+(-0.5+It)*Ut+1,Vt=(-1-Pt)*zt+(1.5+Pt)*Ot+0.5*Ut,Bt=Pt*zt-Pt*Ot;for(let Wt=0;Wt!==Et;++Wt)St[Wt]=Dt*bt[Rt+Wt]+Lt*bt[wt+Wt]+Vt*bt[Tt+Wt]+Bt*bt[Ct+Wt];return St}}class el extends ae{constructor(_t,xt,vt,Mt){super(_t,xt,vt,Mt)}interpolate_(_t,xt,vt,Mt){let St=this.resultBuffer,bt=this.sampleValues,Et=this.valueSize,Tt=_t*Et,wt=Tt-Et,Rt=(vt-xt)/(Mt-xt),Ct=1-Rt;for(let It=0;It!==Et;++It)St[It]=bt[wt+It]*Ct+bt[Tt+It]*Rt;return St}}class nl extends ae{constructor(_t,xt,vt,Mt){super(_t,xt,vt,Mt)}interpolate_(_t){return this.copySampleValue_(_t-1)}}class ki{constructor(_t,xt,vt,Mt){if(_t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(xt===void 0||xt.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+_t);this.name=_t,this.times=fa(xt,this.TimeBufferType),this.values=fa(vt,this.ValueBufferType),this.setInterpolation(Mt||this.DefaultInterpolation)}static toJSON(_t){let xt=_t.constructor,vt;if(xt.toJSON!==this.toJSON)vt=xt.toJSON(_t);else{vt={name:_t.name,times:fa(_t.times,Array),values:fa(_t.values,Array)};let Mt=_t.getInterpolation();if(Mt!==_t.DefaultInterpolation)vt.interpolation=Mt}return vt.type=_t.ValueTypeName,vt}InterpolantFactoryMethodDiscrete(_t){return new nl(this.times,this.values,this.getValueSize(),_t)}InterpolantFactoryMethodLinear(_t){return new el(this.times,this.values,this.getValueSize(),_t)}InterpolantFactoryMethodSmooth(_t){return new tl(this.times,this.values,this.getValueSize(),_t)}setInterpolation(_t){let xt;switch(_t){case 2300:xt=this.InterpolantFactoryMethodDiscrete;break;case 2301:xt=this.InterpolantFactoryMethodLinear;break;case 2302:xt=this.InterpolantFactoryMethodSmooth;break}if(xt===void 0){let vt="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(_t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(vt);return console.warn("THREE.KeyframeTrack:",vt),this}return this.createInterpolant=xt,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(_t){if(_t!==0){let xt=this.times;for(let vt=0,Mt=xt.length;vt!==Mt;++vt)xt[vt]+=_t}return this}scale(_t){if(_t!==1){let xt=this.times;for(let vt=0,Mt=xt.length;vt!==Mt;++vt)xt[vt]*=_t}return this}trim(_t,xt){let vt=this.times,Mt=vt.length,St=0,bt=Mt-1;while(St!==Mt&&vt[St]<_t)++St;while(bt!==-1&&vt[bt]>xt)--bt;if(++bt,St!==0||bt!==Mt){if(St>=bt)bt=Math.max(bt,1),St=bt-1;let Et=this.getValueSize();this.times=vt.slice(St,bt),this.values=this.values.slice(St*Et,bt*Et)}return this}validate(){let _t=!0,xt=this.getValueSize();if(xt-Math.floor(xt)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),_t=!1;let vt=this.times,Mt=this.values,St=vt.length;if(St===0)console.error("THREE.KeyframeTrack: Track is empty.",this),_t=!1;let bt=null;for(let Et=0;Et!==St;Et++){let Tt=vt[Et];if(typeof Tt==="number"&&isNaN(Tt)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,Et,Tt),_t=!1;break}if(bt!==null&&bt>Tt){console.error("THREE.KeyframeTrack: Out of order keys.",this,Et,Tt,bt),_t=!1;break}bt=Tt}if(Mt!==void 0){if(Gu(Mt))for(let Et=0,Tt=Mt.length;Et!==Tt;++Et){let wt=Mt[Et];if(isNaN(wt)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,Et,wt),_t=!1;break}}}return _t}optimize(){let _t=this.times.slice(),xt=this.values.slice(),vt=this.getValueSize(),Mt=this.getInterpolation()===2302,St=_t.length-1,bt=1;for(let Et=1;Et<St;++Et){let Tt=!1,wt=_t[Et],Rt=_t[Et+1];if(wt!==Rt&&(Et!==1||wt!==_t[0]))if(!Mt){let Ct=Et*vt,It=Ct-vt,Pt=Ct+vt;for(let Ut=0;Ut!==vt;++Ut){let Ot=xt[Ct+Ut];if(Ot!==xt[It+Ut]||Ot!==xt[Pt+Ut]){Tt=!0;break}}}else Tt=!0;if(Tt){if(Et!==bt){_t[bt]=_t[Et];let Ct=Et*vt,It=bt*vt;for(let Pt=0;Pt!==vt;++Pt)xt[It+Pt]=xt[Ct+Pt]}++bt}}if(St>0){_t[bt]=_t[St];for(let Et=St*vt,Tt=bt*vt,wt=0;wt!==vt;++wt)xt[Tt+wt]=xt[Et+wt];++bt}if(bt!==_t.length)this.times=_t.slice(0,bt),this.values=xt.slice(0,bt*vt);else this.times=_t,this.values=xt;return this}clone(){let _t=this.times.slice(),xt=this.values.slice(),Mt=new this.constructor(this.name,_t,xt);return Mt.createInterpolant=this.createInterpolant,Mt}}ki.prototype.ValueTypeName="";ki.prototype.TimeBufferType=Float32Array;ki.prototype.ValueBufferType=Float32Array;ki.prototype.DefaultInterpolation=2301;class Ms extends ki{constructor(_t,xt,vt){super(_t,xt,vt)}}Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=2300;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;class La extends ki{constructor(_t,xt,vt,Mt){super(_t,xt,vt,Mt)}}La.prototype.ValueTypeName="color";class K extends ki{constructor(_t,xt,vt,Mt){super(_t,xt,vt,Mt)}}K.prototype.ValueTypeName="number";class il extends ae{constructor(_t,xt,vt,Mt){super(_t,xt,vt,Mt)}interpolate_(_t,xt,vt,Mt){let St=this.resultBuffer,bt=this.sampleValues,Et=this.valueSize,Tt=(vt-xt)/(Mt-xt),wt=_t*Et;for(let Rt=wt+Et;wt!==Rt;wt+=4)Q.slerpFlat(St,0,bt,wt-Et,bt,wt,Tt);return St}}class j extends ki{constructor(_t,xt,vt,Mt){super(_t,xt,vt,Mt)}InterpolantFactoryMethodLinear(_t){return new il(this.times,this.values,this.getValueSize(),_t)}}j.prototype.ValueTypeName="quaternion";j.prototype.InterpolantFactoryMethodSmooth=void 0;class Ss extends ki{constructor(_t,xt,vt){super(_t,xt,vt)}}Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=2300;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;class J extends ki{constructor(_t,xt,vt,Mt){super(_t,xt,vt,Mt)}}J.prototype.ValueTypeName="vector";class ct{constructor(_t="",xt=-1,vt=[],Mt=2500){if(this.name=_t,this.tracks=vt,this.duration=xt,this.blendMode=Mt,this.uuid=Zi(),this.userData={},this.duration<0)this.resetDuration()}static parse(_t){let xt=[],vt=_t.tracks,Mt=1/(_t.fps||1);for(let bt=0,Et=vt.length;bt!==Et;++bt)xt.push(Xu(vt[bt]).scale(Mt));let St=new this(_t.name,_t.duration,xt,_t.blendMode);return St.uuid=_t.uuid,St.userData=JSON.parse(_t.userData||"{}"),St}static toJSON(_t){let xt=[],vt=_t.tracks,Mt={name:_t.name,duration:_t.duration,tracks:xt,uuid:_t.uuid,blendMode:_t.blendMode,userData:JSON.stringify(_t.userData)};for(let St=0,bt=vt.length;St!==bt;++St)xt.push(ki.toJSON(vt[St]));return Mt}static CreateFromMorphTargetSequence(_t,xt,vt,Mt){let St=xt.length,bt=[];for(let Et=0;Et<St;Et++){let Tt=[],wt=[];Tt.push((Et+St-1)%St,Et,(Et+1)%St),wt.push(0,1,0);let Rt=Vu(Tt);if(Tt=ic(Tt,1,Rt),wt=ic(wt,1,Rt),!Mt&&Tt[0]===0)Tt.push(St),wt.push(wt[0]);bt.push(new K(".morphTargetInfluences["+xt[Et].name+"]",Tt,wt).scale(1/vt))}return new this(_t,-1,bt)}static findByName(_t,xt){let vt=_t;if(!Array.isArray(_t)){let Mt=_t;vt=Mt.geometry&&Mt.geometry.animations||Mt.animations}for(let Mt=0;Mt<vt.length;Mt++)if(vt[Mt].name===xt)return vt[Mt];return null}static CreateClipsFromMorphTargetSequences(_t,xt,vt){let Mt={},St=/^([\w-]*?)([\d]+)$/;for(let Et=0,Tt=_t.length;Et<Tt;Et++){let wt=_t[Et],Rt=wt.name.match(St);if(Rt&&Rt.length>1){let Ct=Rt[1],It=Mt[Ct];if(!It)Mt[Ct]=It=[];It.push(wt)}}let bt=[];for(let Et in Mt)bt.push(this.CreateFromMorphTargetSequence(Et,Mt[Et],xt,vt));return bt}static parseAnimation(_t,xt){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!_t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let vt=function(Ct,It,Pt,Ut,Ot){if(Pt.length!==0){let zt=[],Dt=[];if(rh(Pt,zt,Dt,Ut),zt.length!==0)Ot.push(new Ct(It,zt,Dt))}},Mt=[],St=_t.name||"default",bt=_t.fps||30,Et=_t.blendMode,Tt=_t.length||-1,wt=_t.hierarchy||[];for(let Ct=0;Ct<wt.length;Ct++){let It=wt[Ct].keys;if(!It||It.length===0)continue;if(It[0].morphTargets){let Pt={},Ut;for(Ut=0;Ut<It.length;Ut++)if(It[Ut].morphTargets)for(let Ot=0;Ot<It[Ut].morphTargets.length;Ot++)Pt[It[Ut].morphTargets[Ot]]=-1;for(let Ot in Pt){let zt=[],Dt=[];for(let Lt=0;Lt!==It[Ut].morphTargets.length;++Lt){let Vt=It[Ut];zt.push(Vt.time),Dt.push(Vt.morphTarget===Ot?1:0)}Mt.push(new K(".morphTargetInfluence["+Ot+"]",zt,Dt))}Tt=Pt.length*bt}else{let Pt=".bones["+xt[Ct].name+"]";vt(J,Pt+".position",It,"pos",Mt),vt(j,Pt+".quaternion",It,"rot",Mt),vt(J,Pt+".scale",It,"scl",Mt)}}if(Mt.length===0)return null;return new this(St,Tt,Mt,Et)}resetDuration(){let _t=this.tracks,xt=0;for(let vt=0,Mt=_t.length;vt!==Mt;++vt){let St=this.tracks[vt];xt=Math.max(xt,St.times[St.times.length-1])}return this.duration=xt,this}trim(){for(let _t=0;_t<this.tracks.length;_t++)this.tracks[_t].trim(0,this.duration);return this}validate(){let _t=!0;for(let xt=0;xt<this.tracks.length;xt++)_t=_t&&this.tracks[xt].validate();return _t}optimize(){for(let _t=0;_t<this.tracks.length;_t++)this.tracks[_t].optimize();return this}clone(){let _t=[];for(let vt=0;vt<this.tracks.length;vt++)_t.push(this.tracks[vt].clone());let xt=new this.constructor(this.name,this.duration,_t,this.blendMode);return xt.userData=JSON.parse(JSON.stringify(this.userData)),xt}toJSON(){return this.constructor.toJSON(this)}}function Wu(_t){switch(_t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return K;case"vector":case"vector2":case"vector3":case"vector4":return J;case"color":return La;case"quaternion":return j;case"bool":case"boolean":return Ms;case"string":return Ss}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+_t)}function Xu(_t){if(_t.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let xt=Wu(_t.type);if(_t.times===void 0){let vt=[],Mt=[];rh(_t.keys,vt,Mt,"value"),_t.times=vt,_t.values=Mt}if(xt.parse!==void 0)return xt.parse(_t);else return new xt(_t.name,_t.times,_t.values,_t.interpolation)}var Qi={enabled:!1,files:{},add:function(_t,xt){if(this.enabled===!1)return;this.files[_t]=xt},get:function(_t){if(this.enabled===!1)return;return this.files[_t]},remove:function(_t){delete this.files[_t]},clear:function(){this.files={}}};class sl{constructor(_t,xt,vt){let Mt=this,St=!1,bt=0,Et=0,Tt=void 0,wt=[];this.onStart=void 0,this.onLoad=_t,this.onProgress=xt,this.onError=vt,this.abortController=new AbortController,this.itemStart=function(Rt){if(Et++,St===!1){if(Mt.onStart!==void 0)Mt.onStart(Rt,bt,Et)}St=!0},this.itemEnd=function(Rt){if(bt++,Mt.onProgress!==void 0)Mt.onProgress(Rt,bt,Et);if(bt===Et){if(St=!1,Mt.onLoad!==void 0)Mt.onLoad()}},this.itemError=function(Rt){if(Mt.onError!==void 0)Mt.onError(Rt)},this.resolveURL=function(Rt){if(Tt)return Tt(Rt);return Rt},this.setURLModifier=function(Rt){return Tt=Rt,this},this.addHandler=function(Rt,Ct){return wt.push(Rt,Ct),this},this.removeHandler=function(Rt){let Ct=wt.indexOf(Rt);if(Ct!==-1)wt.splice(Ct,2);return this},this.getHandler=function(Rt){for(let Ct=0,It=wt.length;Ct<It;Ct+=2){let Pt=wt[Ct],Ut=wt[Ct+1];if(Pt.global)Pt.lastIndex=0;if(Pt.test(Rt))return Ut}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}var ah=new sl;class G{constructor(_t){this.manager=_t!==void 0?_t:ah,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(_t,xt){let vt=this;return new Promise(function(Mt,St){vt.load(_t,Mt,xt,St)})}parse(){}setCrossOrigin(_t){return this.crossOrigin=_t,this}setWithCredentials(_t){return this.withCredentials=_t,this}setPath(_t){return this.path=_t,this}setResourcePath(_t){return this.resourcePath=_t,this}setRequestHeader(_t){return this.requestHeader=_t,this}abort(){return this}}G.DEFAULT_MATERIAL_NAME="__DEFAULT";var os={};class oh extends Error{constructor(_t,xt){super(_t);this.response=xt}}class W extends G{constructor(_t){super(_t);this.mimeType="",this.responseType="",this._abortController=new AbortController}load(_t,xt,vt,Mt){if(_t===void 0)_t="";if(this.path!==void 0)_t=this.path+_t;_t=this.manager.resolveURL(_t);let St=Qi.get(`file:${_t}`);if(St!==void 0)return this.manager.itemStart(_t),setTimeout(()=>{if(xt)xt(St);this.manager.itemEnd(_t)},0),St;if(os[_t]!==void 0){os[_t].push({onLoad:xt,onProgress:vt,onError:Mt});return}os[_t]=[],os[_t].push({onLoad:xt,onProgress:vt,onError:Mt});let bt=new Request(_t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),Et=this.mimeType,Tt=this.responseType;fetch(bt).then((wt)=>{if(wt.status===200||wt.status===0){if(wt.status===0)console.warn("THREE.FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||wt.body===void 0||wt.body.getReader===void 0)return wt;let Rt=os[_t],Ct=wt.body.getReader(),It=wt.headers.get("X-File-Size")||wt.headers.get("Content-Length"),Pt=It?parseInt(It):0,Ut=Pt!==0,Ot=0,zt=new ReadableStream({start(Dt){Lt();function Lt(){Ct.read().then(({done:Vt,value:Bt})=>{if(Vt)Dt.close();else{Ot+=Bt.byteLength;let Wt=new ProgressEvent("progress",{lengthComputable:Ut,loaded:Ot,total:Pt});for(let $t=0,Xt=Rt.length;$t<Xt;$t++){let qt=Rt[$t];if(qt.onProgress)qt.onProgress(Wt)}Dt.enqueue(Bt),Lt()}},(Vt)=>{Dt.error(Vt)})}}});return new Response(zt)}else throw new oh(`fetch for "${wt.url}" responded with ${wt.status}: ${wt.statusText}`,wt)}).then((wt)=>{switch(Tt){case"arraybuffer":return wt.arrayBuffer();case"blob":return wt.blob();case"document":return wt.text().then((Rt)=>new DOMParser().parseFromString(Rt,Et));case"json":return wt.json();default:if(Et==="")return wt.text();else{let Ct=/charset="?([^;"\s]*)"?/i.exec(Et),It=Ct&&Ct[1]?Ct[1].toLowerCase():void 0,Pt=new TextDecoder(It);return wt.arrayBuffer().then((Ut)=>Pt.decode(Ut))}}}).then((wt)=>{Qi.add(`file:${_t}`,wt);let Rt=os[_t];delete os[_t];for(let Ct=0,It=Rt.length;Ct<It;Ct++){let Pt=Rt[Ct];if(Pt.onLoad)Pt.onLoad(wt)}}).catch((wt)=>{let Rt=os[_t];if(Rt===void 0)throw this.manager.itemError(_t),wt;delete os[_t];for(let Ct=0,It=Rt.length;Ct<It;Ct++){let Pt=Rt[Ct];if(Pt.onError)Pt.onError(wt)}this.manager.itemError(_t)}).finally(()=>{this.manager.itemEnd(_t)}),this.manager.itemStart(_t)}setResponseType(_t){return this.responseType=_t,this}setMimeType(_t){return this.mimeType=_t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var nr=new WeakMap;class rl extends G{constructor(_t){super(_t)}load(_t,xt,vt,Mt){if(this.path!==void 0)_t=this.path+_t;_t=this.manager.resolveURL(_t);let St=this,bt=Qi.get(`image:${_t}`);if(bt!==void 0){if(bt.complete===!0)St.manager.itemStart(_t),setTimeout(function(){if(xt)xt(bt);St.manager.itemEnd(_t)},0);else{let Ct=nr.get(bt);if(Ct===void 0)Ct=[],nr.set(bt,Ct);Ct.push({onLoad:xt,onError:Mt})}return bt}let Et=sr("img");function Tt(){if(Rt(),xt)xt(this);let Ct=nr.get(this)||[];for(let It=0;It<Ct.length;It++){let Pt=Ct[It];if(Pt.onLoad)Pt.onLoad(this)}nr.delete(this),St.manager.itemEnd(_t)}function wt(Ct){if(Rt(),Mt)Mt(Ct);Qi.remove(`image:${_t}`);let It=nr.get(this)||[];for(let Pt=0;Pt<It.length;Pt++){let Ut=It[Pt];if(Ut.onError)Ut.onError(Ct)}nr.delete(this),St.manager.itemError(_t),St.manager.itemEnd(_t)}function Rt(){Et.removeEventListener("load",Tt,!1),Et.removeEventListener("error",wt,!1)}if(Et.addEventListener("load",Tt,!1),Et.addEventListener("error",wt,!1),_t.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)Et.crossOrigin=this.crossOrigin}return Qi.add(`image:${_t}`,Et),St.manager.itemStart(_t),Et.src=_t,Et}}class dt extends G{constructor(_t){super(_t)}load(_t,xt,vt,Mt){let St=this,bt=new ge,Et=new W(this.manager);return Et.setResponseType("arraybuffer"),Et.setRequestHeader(this.requestHeader),Et.setPath(this.path),Et.setWithCredentials(St.withCredentials),Et.load(_t,function(Tt){let wt;try{wt=St.parse(Tt)}catch(Rt){if(Mt!==void 0)Mt(Rt);else{console.error(Rt);return}}if(wt.image!==void 0)bt.image=wt.image;else if(wt.data!==void 0)bt.image.width=wt.width,bt.image.height=wt.height,bt.image.data=wt.data;if(bt.wrapS=wt.wrapS!==void 0?wt.wrapS:1001,bt.wrapT=wt.wrapT!==void 0?wt.wrapT:1001,bt.magFilter=wt.magFilter!==void 0?wt.magFilter:1006,bt.minFilter=wt.minFilter!==void 0?wt.minFilter:1006,bt.anisotropy=wt.anisotropy!==void 0?wt.anisotropy:1,wt.colorSpace!==void 0)bt.colorSpace=wt.colorSpace;if(wt.flipY!==void 0)bt.flipY=wt.flipY;if(wt.format!==void 0)bt.format=wt.format;if(wt.type!==void 0)bt.type=wt.type;if(wt.mipmaps!==void 0)bt.mipmaps=wt.mipmaps,bt.minFilter=1008;if(wt.mipmapCount===1)bt.minFilter=1006;if(wt.generateMipmaps!==void 0)bt.generateMipmaps=wt.generateMipmaps;if(bt.needsUpdate=!0,xt)xt(bt,wt)},vt,Mt),bt}}class be extends G{constructor(_t){super(_t)}load(_t,xt,vt,Mt){let St=new v,bt=new rl(this.manager);return bt.setCrossOrigin(this.crossOrigin),bt.setPath(this.path),bt.load(_t,function(Et){if(St.image=Et,St.needsUpdate=!0,xt!==void 0)xt(St)},vt,Mt),St}}class Ds extends f{constructor(_t,xt=1){super();this.isLight=!0,this.type="Light",this.color=new n(_t),this.intensity=xt}dispose(){}copy(_t,xt){return super.copy(_t,xt),this.color.copy(_t.color),this.intensity=_t.intensity,this}toJSON(_t){let xt=super.toJSON(_t);if(xt.object.color=this.color.getHex(),xt.object.intensity=this.intensity,this.groundColor!==void 0)xt.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)xt.object.distance=this.distance;if(this.angle!==void 0)xt.object.angle=this.angle;if(this.decay!==void 0)xt.object.decay=this.decay;if(this.penumbra!==void 0)xt.object.penumbra=this.penumbra;if(this.shadow!==void 0)xt.object.shadow=this.shadow.toJSON();if(this.target!==void 0)xt.object.target=this.target.uuid;return xt}}class ut extends Ds{constructor(_t,xt,vt){super(_t,vt);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(f.DEFAULT_UP),this.updateMatrix(),this.groundColor=new n(xt)}copy(_t,xt){return super.copy(_t,xt),this.groundColor.copy(_t.groundColor),this}}var uo=new r,sc=new e,rc=new e;class Da{constructor(_t){this.camera=_t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new o(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new r,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nr,this._frameExtents=new o(1,1),this._viewportCount=1,this._viewports=[new oi(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(_t){let xt=this.camera,vt=this.matrix;if(sc.setFromMatrixPosition(_t.matrixWorld),xt.position.copy(sc),rc.setFromMatrixPosition(_t.target.matrixWorld),xt.lookAt(rc),xt.updateMatrixWorld(),uo.multiplyMatrices(xt.projectionMatrix,xt.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uo,xt.coordinateSystem,xt.reversedDepth),xt.reversedDepth)vt.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,1,0,0,0,0,1);else vt.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1);vt.multiply(uo)}getViewport(_t){return this._viewports[_t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(_t){return this.camera=_t.camera.clone(),this.intensity=_t.intensity,this.bias=_t.bias,this.radius=_t.radius,this.autoUpdate=_t.autoUpdate,this.needsUpdate=_t.needsUpdate,this.normalBias=_t.normalBias,this.blurSamples=_t.blurSamples,this.mapSize.copy(_t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let _t={};if(this.intensity!==1)_t.intensity=this.intensity;if(this.bias!==0)_t.bias=this.bias;if(this.normalBias!==0)_t.normalBias=this.normalBias;if(this.radius!==1)_t.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)_t.mapSize=this.mapSize.toArray();return _t.camera=this.camera.toJSON(!1).object,delete _t.camera.matrix,_t}}class lh extends Da{constructor(){super(new S(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(_t){let xt=this.camera,vt=Cs*2*_t.angle*this.focus,Mt=this.mapSize.width/this.mapSize.height*this.aspect,St=_t.distance||xt.far;if(vt!==xt.fov||Mt!==xt.aspect||St!==xt.far)xt.fov=vt,xt.aspect=Mt,xt.far=St,xt.updateProjectionMatrix();super.updateMatrices(_t)}copy(_t){return super.copy(_t),this.focus=_t.focus,this}}class ht extends Ds{constructor(_t,xt,vt=0,Mt=Math.PI/3,St=0,bt=2){super(_t,xt);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(f.DEFAULT_UP),this.updateMatrix(),this.target=new f,this.distance=vt,this.angle=Mt,this.penumbra=St,this.decay=bt,this.map=null,this.shadow=new lh}get power(){return this.intensity*Math.PI}set power(_t){this.intensity=_t/Math.PI}dispose(){this.shadow.dispose()}copy(_t,xt){return super.copy(_t,xt),this.distance=_t.distance,this.angle=_t.angle,this.penumbra=_t.penumbra,this.decay=_t.decay,this.target=_t.target.clone(),this.shadow=_t.shadow.clone(),this}}var ac=new r,Er=new e,fo=new e;class ch extends Da{constructor(){super(new S(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new o(4,2),this._viewportCount=6,this._viewports=[new oi(2,1,1,1),new oi(0,1,1,1),new oi(3,1,1,1),new oi(1,1,1,1),new oi(3,0,1,1),new oi(1,0,1,1)],this._cubeDirections=[new e(1,0,0),new e(-1,0,0),new e(0,0,1),new e(0,0,-1),new e(0,1,0),new e(0,-1,0)],this._cubeUps=[new e(0,1,0),new e(0,1,0),new e(0,1,0),new e(0,1,0),new e(0,0,1),new e(0,0,-1)]}updateMatrices(_t,xt=0){let vt=this.camera,Mt=this.matrix,St=_t.distance||vt.far;if(St!==vt.far)vt.far=St,vt.updateProjectionMatrix();Er.setFromMatrixPosition(_t.matrixWorld),vt.position.copy(Er),fo.copy(vt.position),fo.add(this._cubeDirections[xt]),vt.up.copy(this._cubeUps[xt]),vt.lookAt(fo),vt.updateMatrixWorld(),Mt.makeTranslation(-Er.x,-Er.y,-Er.z),ac.multiplyMatrices(vt.projectionMatrix,vt.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ac,vt.coordinateSystem,vt.reversedDepth)}}class z extends Ds{constructor(_t,xt,vt=0,Mt=2){super(_t,xt);this.isPointLight=!0,this.type="PointLight",this.distance=vt,this.decay=Mt,this.shadow=new ch}get power(){return this.intensity*4*Math.PI}set power(_t){this.intensity=_t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(_t,xt){return super.copy(_t,xt),this.distance=_t.distance,this.decay=_t.decay,this.shadow=_t.shadow.clone(),this}}class Be extends Ra{constructor(_t=-1,xt=1,vt=1,Mt=-1,St=0.1,bt=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=_t,this.right=xt,this.top=vt,this.bottom=Mt,this.near=St,this.far=bt,this.updateProjectionMatrix()}copy(_t,xt){return super.copy(_t,xt),this.left=_t.left,this.right=_t.right,this.top=_t.top,this.bottom=_t.bottom,this.near=_t.near,this.far=_t.far,this.zoom=_t.zoom,this.view=_t.view===null?null:Object.assign({},_t.view),this}setViewOffset(_t,xt,vt,Mt,St,bt){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=_t,this.view.fullHeight=xt,this.view.offsetX=vt,this.view.offsetY=Mt,this.view.width=St,this.view.height=bt,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let _t=(this.right-this.left)/(2*this.zoom),xt=(this.top-this.bottom)/(2*this.zoom),vt=(this.right+this.left)/2,Mt=(this.top+this.bottom)/2,St=vt-_t,bt=vt+_t,Et=Mt+xt,Tt=Mt-xt;if(this.view!==null&&this.view.enabled){let wt=(this.right-this.left)/this.view.fullWidth/this.zoom,Rt=(this.top-this.bottom)/this.view.fullHeight/this.zoom;St+=wt*this.view.offsetX,bt=St+wt*this.view.width,Et-=Rt*this.view.offsetY,Tt=Et-Rt*this.view.height}this.projectionMatrix.makeOrthographic(St,bt,Et,Tt,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(_t){let xt=super.toJSON(_t);if(xt.object.zoom=this.zoom,xt.object.left=this.left,xt.object.right=this.right,xt.object.top=this.top,xt.object.bottom=this.bottom,xt.object.near=this.near,xt.object.far=this.far,this.view!==null)xt.object.view=Object.assign({},this.view);return xt}}class hh extends Da{constructor(){super(new Be(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class X extends Ds{constructor(_t,xt){super(_t,xt);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(f.DEFAULT_UP),this.updateMatrix(),this.target=new f,this.shadow=new hh}dispose(){this.shadow.dispose()}copy(_t){return super.copy(_t),this.target=_t.target.clone(),this.shadow=_t.shadow.clone(),this}}class pt extends Ds{constructor(_t,xt){super(_t,xt);this.isAmbientLight=!0,this.type="AmbientLight"}}class re{static extractUrlBase(_t){let xt=_t.lastIndexOf("/");if(xt===-1)return"./";return _t.slice(0,xt+1)}static resolveURL(_t,xt){if(typeof _t!=="string"||_t==="")return"";if(/^https?:\/\//i.test(xt)&&/^\//.test(_t))xt=xt.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(_t))return _t;if(/^data:.*,.*$/i.test(_t))return _t;if(/^blob:.*$/i.test(_t))return _t;return xt+_t}}var po=new WeakMap;class ft extends G{constructor(_t){super(_t);if(this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")console.warn("THREE.ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(_t){return this.options=_t,this}load(_t,xt,vt,Mt){if(_t===void 0)_t="";if(this.path!==void 0)_t=this.path+_t;_t=this.manager.resolveURL(_t);let St=this,bt=Qi.get(`image-bitmap:${_t}`);if(bt!==void 0){if(St.manager.itemStart(_t),bt.then){bt.then((wt)=>{if(po.has(bt)===!0){if(Mt)Mt(po.get(bt));St.manager.itemError(_t),St.manager.itemEnd(_t)}else{if(xt)xt(wt);return St.manager.itemEnd(_t),wt}});return}return setTimeout(function(){if(xt)xt(bt);St.manager.itemEnd(_t)},0),bt}let Et={};Et.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",Et.headers=this.requestHeader,Et.signal=typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let Tt=fetch(_t,Et).then(function(wt){return wt.blob()}).then(function(wt){return createImageBitmap(wt,Object.assign(St.options,{colorSpaceConversion:"none"}))}).then(function(wt){if(Qi.add(`image-bitmap:${_t}`,wt),xt)xt(wt);return St.manager.itemEnd(_t),wt}).catch(function(wt){if(Mt)Mt(wt);po.set(Tt,wt),Qi.remove(`image-bitmap:${_t}`),St.manager.itemError(_t),St.manager.itemEnd(_t)});Qi.add(`image-bitmap:${_t}`,Tt),St.manager.itemStart(_t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class al extends S{constructor(_t=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=_t}}var ol="\\[\\]\\.:\\/",qu=new RegExp("["+ol+"]","g"),ll="[^"+ol+"]",Yu="[^"+ol.replace("\\.","")+"]",Zu=/((?:WC+[\/:])*)/.source.replace("WC",ll),Ju=/(WCOD+)?/.source.replace("WCOD",Yu),$u=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ll),Ku=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ll),Qu=new RegExp("^"+Zu+Ju+$u+Ku+"$"),ju=["material","materials","bones","map"];class uh{constructor(_t,xt,vt){let Mt=vt||m.parseTrackName(xt);this._targetGroup=_t,this._bindings=_t.subscribe_(xt,Mt)}getValue(_t,xt){this.bind();let vt=this._targetGroup.nCachedObjects_,Mt=this._bindings[vt];if(Mt!==void 0)Mt.getValue(_t,xt)}setValue(_t,xt){let vt=this._bindings;for(let Mt=this._targetGroup.nCachedObjects_,St=vt.length;Mt!==St;++Mt)vt[Mt].setValue(_t,xt)}bind(){let _t=this._bindings;for(let xt=this._targetGroup.nCachedObjects_,vt=_t.length;xt!==vt;++xt)_t[xt].bind()}unbind(){let _t=this._bindings;for(let xt=this._targetGroup.nCachedObjects_,vt=_t.length;xt!==vt;++xt)_t[xt].unbind()}}class m{constructor(_t,xt,vt){this.path=xt,this.parsedPath=vt||m.parseTrackName(xt),this.node=m.findNode(_t,this.parsedPath.nodeName),this.rootNode=_t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(_t,xt,vt){if(!(_t&&_t.isAnimationObjectGroup))return new m(_t,xt,vt);else return new m.Composite(_t,xt,vt)}static sanitizeNodeName(_t){return _t.replace(/\s/g,"_").replace(qu,"")}static parseTrackName(_t){let xt=Qu.exec(_t);if(xt===null)throw Error("PropertyBinding: Cannot parse trackName: "+_t);let vt={nodeName:xt[2],objectName:xt[3],objectIndex:xt[4],propertyName:xt[5],propertyIndex:xt[6]},Mt=vt.nodeName&&vt.nodeName.lastIndexOf(".");if(Mt!==void 0&&Mt!==-1){let St=vt.nodeName.substring(Mt+1);if(ju.indexOf(St)!==-1)vt.nodeName=vt.nodeName.substring(0,Mt),vt.objectName=St}if(vt.propertyName===null||vt.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+_t);return vt}static findNode(_t,xt){if(xt===void 0||xt===""||xt==="."||xt===-1||xt===_t.name||xt===_t.uuid)return _t;if(_t.skeleton){let vt=_t.skeleton.getBoneByName(xt);if(vt!==void 0)return vt}if(_t.children){let vt=function(St){for(let bt=0;bt<St.length;bt++){let Et=St[bt];if(Et.name===xt||Et.uuid===xt)return Et;let Tt=vt(Et.children);if(Tt)return Tt}return null},Mt=vt(_t.children);if(Mt)return Mt}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(_t,xt){_t[xt]=this.targetObject[this.propertyName]}_getValue_array(_t,xt){let vt=this.resolvedProperty;for(let Mt=0,St=vt.length;Mt!==St;++Mt)_t[xt++]=vt[Mt]}_getValue_arrayElement(_t,xt){_t[xt]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(_t,xt){this.resolvedProperty.toArray(_t,xt)}_setValue_direct(_t,xt){this.targetObject[this.propertyName]=_t[xt]}_setValue_direct_setNeedsUpdate(_t,xt){this.targetObject[this.propertyName]=_t[xt],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(_t,xt){this.targetObject[this.propertyName]=_t[xt],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(_t,xt){let vt=this.resolvedProperty;for(let Mt=0,St=vt.length;Mt!==St;++Mt)vt[Mt]=_t[xt++]}_setValue_array_setNeedsUpdate(_t,xt){let vt=this.resolvedProperty;for(let Mt=0,St=vt.length;Mt!==St;++Mt)vt[Mt]=_t[xt++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(_t,xt){let vt=this.resolvedProperty;for(let Mt=0,St=vt.length;Mt!==St;++Mt)vt[Mt]=_t[xt++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(_t,xt){this.resolvedProperty[this.propertyIndex]=_t[xt]}_setValue_arrayElement_setNeedsUpdate(_t,xt){this.resolvedProperty[this.propertyIndex]=_t[xt],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(_t,xt){this.resolvedProperty[this.propertyIndex]=_t[xt],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(_t,xt){this.resolvedProperty.fromArray(_t,xt)}_setValue_fromArray_setNeedsUpdate(_t,xt){this.resolvedProperty.fromArray(_t,xt),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(_t,xt){this.resolvedProperty.fromArray(_t,xt),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(_t,xt){this.bind(),this.getValue(_t,xt)}_setValue_unbound(_t,xt){this.bind(),this.setValue(_t,xt)}bind(){let _t=this.node,xt=this.parsedPath,{objectName:vt,propertyName:Mt,propertyIndex:St}=xt;if(!_t)_t=m.findNode(this.rootNode,xt.nodeName),this.node=_t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!_t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(vt){let wt=xt.objectIndex;switch(vt){case"materials":if(!_t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!_t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}_t=_t.material.materials;break;case"bones":if(!_t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}_t=_t.skeleton.bones;for(let Rt=0;Rt<_t.length;Rt++)if(_t[Rt].name===wt){wt=Rt;break}break;case"map":if("map"in _t){_t=_t.map;break}if(!_t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!_t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}_t=_t.material.map;break;default:if(_t[vt]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}_t=_t[vt]}if(wt!==void 0){if(_t[wt]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,_t);return}_t=_t[wt]}}let bt=_t[Mt];if(bt===void 0){let wt=xt.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+wt+"."+Mt+" but it wasn't found.",_t);return}let Et=this.Versioning.None;if(this.targetObject=_t,_t.isMaterial===!0)Et=this.Versioning.NeedsUpdate;else if(_t.isObject3D===!0)Et=this.Versioning.MatrixWorldNeedsUpdate;let Tt=this.BindingType.Direct;if(St!==void 0){if(Mt==="morphTargetInfluences"){if(!_t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!_t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(_t.morphTargetDictionary[St]!==void 0)St=_t.morphTargetDictionary[St]}Tt=this.BindingType.ArrayElement,this.resolvedProperty=bt,this.propertyIndex=St}else if(bt.fromArray!==void 0&&bt.toArray!==void 0)Tt=this.BindingType.HasFromToArray,this.resolvedProperty=bt;else if(Array.isArray(bt))Tt=this.BindingType.EntireArray,this.resolvedProperty=bt;else this.propertyName=Mt;this.getValue=this.GetterByBindingType[Tt],this.setValue=this.SetterByBindingTypeAndVersioning[Tt][Et]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}m.Composite=uh;m.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};m.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};m.prototype.GetterByBindingType=[m.prototype._getValue_direct,m.prototype._getValue_array,m.prototype._getValue_arrayElement,m.prototype._getValue_toArray];m.prototype.SetterByBindingTypeAndVersioning=[[m.prototype._setValue_direct,m.prototype._setValue_direct_setNeedsUpdate,m.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[m.prototype._setValue_array,m.prototype._setValue_array_setNeedsUpdate,m.prototype._setValue_array_setMatrixWorldNeedsUpdate],[m.prototype._setValue_arrayElement,m.prototype._setValue_arrayElement_setNeedsUpdate,m.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[m.prototype._setValue_fromArray,m.prototype._setValue_fromArray_setNeedsUpdate,m.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ig=new Float32Array(1);var oc=new r;class Pe{constructor(_t,xt,vt=0,Mt=1/0){this.ray=new Ps(_t,xt),this.near=vt,this.far=Mt,this.camera=null,this.layers=new Dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(_t,xt){this.ray.set(_t,xt)}setFromCamera(_t,xt){if(xt.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(xt.matrixWorld),this.ray.direction.set(_t.x,_t.y,0.5).unproject(xt).sub(this.ray.origin).normalize(),this.camera=xt;else if(xt.isOrthographicCamera)this.ray.origin.set(_t.x,_t.y,(xt.near+xt.far)/(xt.near-xt.far)).unproject(xt),this.ray.direction.set(0,0,-1).transformDirection(xt.matrixWorld),this.camera=xt;else console.error("THREE.Raycaster: Unsupported camera type: "+xt.type)}setFromXRController(_t){return oc.identity().extractRotation(_t.matrixWorld),this.ray.origin.setFromMatrixPosition(_t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(oc),this}intersectObject(_t,xt=!0,vt=[]){return go(_t,this,vt,xt),vt.sort(lc),vt}intersectObjects(_t,xt=!0,vt=[]){for(let Mt=0,St=_t.length;Mt<St;Mt++)go(_t[Mt],this,vt,xt);return vt.sort(lc),vt}}function lc(_t,xt){return _t.distance-xt.distance}function go(_t,xt,vt,Mt){let St=!0;if(_t.layers.test(xt.layers)){if(_t.raycast(xt,vt)===!1)St=!1}if(St===!0&&Mt===!0){let bt=_t.children;for(let Et=0,Tt=bt.length;Et<Tt;Et++)go(bt[Et],xt,vt,!0)}}function cl(_t,xt,vt,Mt){let St=td(Mt);switch(vt){case 1021:return _t*xt;case 1028:return _t*xt/St.components*St.byteLength;case 1029:return _t*xt/St.components*St.byteLength;case 1030:return _t*xt*2/St.components*St.byteLength;case 1031:return _t*xt*2/St.components*St.byteLength;case 1022:return _t*xt*3/St.components*St.byteLength;case 1023:return _t*xt*4/St.components*St.byteLength;case 1033:return _t*xt*4/St.components*St.byteLength;case 33776:case 33777:return Math.floor((_t+3)/4)*Math.floor((xt+3)/4)*8;case 33778:case 33779:return Math.floor((_t+3)/4)*Math.floor((xt+3)/4)*16;case 35841:case 35843:return Math.max(_t,16)*Math.max(xt,8)/4;case 35840:case 35842:return Math.max(_t,8)*Math.max(xt,8)/2;case 36196:case 37492:return Math.floor((_t+3)/4)*Math.floor((xt+3)/4)*8;case 37496:return Math.floor((_t+3)/4)*Math.floor((xt+3)/4)*16;case 37808:return Math.floor((_t+3)/4)*Math.floor((xt+3)/4)*16;case 37809:return Math.floor((_t+4)/5)*Math.floor((xt+3)/4)*16;case 37810:return Math.floor((_t+4)/5)*Math.floor((xt+4)/5)*16;case 37811:return Math.floor((_t+5)/6)*Math.floor((xt+4)/5)*16;case 37812:return Math.floor((_t+5)/6)*Math.floor((xt+5)/6)*16;case 37813:return Math.floor((_t+7)/8)*Math.floor((xt+4)/5)*16;case 37814:return Math.floor((_t+7)/8)*Math.floor((xt+5)/6)*16;case 37815:return Math.floor((_t+7)/8)*Math.floor((xt+7)/8)*16;case 37816:return Math.floor((_t+9)/10)*Math.floor((xt+4)/5)*16;case 37817:return Math.floor((_t+9)/10)*Math.floor((xt+5)/6)*16;case 37818:return Math.floor((_t+9)/10)*Math.floor((xt+7)/8)*16;case 37819:return Math.floor((_t+9)/10)*Math.floor((xt+9)/10)*16;case 37820:return Math.floor((_t+11)/12)*Math.floor((xt+9)/10)*16;case 37821:return Math.floor((_t+11)/12)*Math.floor((xt+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(_t/4)*Math.ceil(xt/4)*16;case 36283:case 36284:return Math.ceil(_t/4)*Math.ceil(xt/4)*8;case 36285:case 36286:return Math.ceil(_t/4)*Math.ceil(xt/4)*16}throw Error(`Unable to determine texture byte length for ${vt} format.`)}function td(_t){switch(_t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${_t}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="180";function Nh(){let _t=null,xt=!1,vt=null,Mt=null;function St(bt,Et){vt(bt,Et),Mt=_t.requestAnimationFrame(St)}return{start:function(){if(xt===!0)return;if(vt===null)return;Mt=_t.requestAnimationFrame(St),xt=!0},stop:function(){_t.cancelAnimationFrame(Mt),xt=!1},setAnimationLoop:function(bt){vt=bt},setContext:function(bt){_t=bt}}}function ed(_t){let xt=new WeakMap;function vt(Tt,wt){let{array:Rt,usage:Ct}=Tt,It=Rt.byteLength,Pt=_t.createBuffer();_t.bindBuffer(wt,Pt),_t.bufferData(wt,Rt,Ct),Tt.onUploadCallback();let Ut;if(Rt instanceof Float32Array)Ut=_t.FLOAT;else if(typeof Float16Array<"u"&&Rt instanceof Float16Array)Ut=_t.HALF_FLOAT;else if(Rt instanceof Uint16Array)if(Tt.isFloat16BufferAttribute)Ut=_t.HALF_FLOAT;else Ut=_t.UNSIGNED_SHORT;else if(Rt instanceof Int16Array)Ut=_t.SHORT;else if(Rt instanceof Uint32Array)Ut=_t.UNSIGNED_INT;else if(Rt instanceof Int32Array)Ut=_t.INT;else if(Rt instanceof Int8Array)Ut=_t.BYTE;else if(Rt instanceof Uint8Array)Ut=_t.UNSIGNED_BYTE;else if(Rt instanceof Uint8ClampedArray)Ut=_t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+Rt);return{buffer:Pt,type:Ut,bytesPerElement:Rt.BYTES_PER_ELEMENT,version:Tt.version,size:It}}function Mt(Tt,wt,Rt){let{array:Ct,updateRanges:It}=wt;if(_t.bindBuffer(Rt,Tt),It.length===0)_t.bufferSubData(Rt,0,Ct);else{It.sort((Ut,Ot)=>Ut.start-Ot.start);let Pt=0;for(let Ut=1;Ut<It.length;Ut++){let Ot=It[Pt],zt=It[Ut];if(zt.start<=Ot.start+Ot.count+1)Ot.count=Math.max(Ot.count,zt.start+zt.count-Ot.start);else++Pt,It[Pt]=zt}It.length=Pt+1;for(let Ut=0,Ot=It.length;Ut<Ot;Ut++){let zt=It[Ut];_t.bufferSubData(Rt,zt.start*Ct.BYTES_PER_ELEMENT,Ct,zt.start,zt.count)}wt.clearUpdateRanges()}wt.onUploadCallback()}function St(Tt){if(Tt.isInterleavedBufferAttribute)Tt=Tt.data;return xt.get(Tt)}function bt(Tt){if(Tt.isInterleavedBufferAttribute)Tt=Tt.data;let wt=xt.get(Tt);if(wt)_t.deleteBuffer(wt.buffer),xt.delete(Tt)}function Et(Tt,wt){if(Tt.isInterleavedBufferAttribute)Tt=Tt.data;if(Tt.isGLBufferAttribute){let Ct=xt.get(Tt);if(!Ct||Ct.version<Tt.version)xt.set(Tt,{buffer:Tt.buffer,type:Tt.type,bytesPerElement:Tt.elementSize,version:Tt.version});return}let Rt=xt.get(Tt);if(Rt===void 0)xt.set(Tt,vt(Tt,wt));else if(Rt.version<Tt.version){if(Rt.size!==Tt.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");Mt(Rt.buffer,Tt,wt),Rt.version=Tt.version}}return{get:St,remove:bt,update:Et}}var nd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,id=`#ifdef USE_ALPHAHASH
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
#endif`,sd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ad=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,od=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ld=`#ifdef USE_AOMAP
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
#endif`,cd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hd=`#ifdef USE_BATCHING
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
#endif`,ud=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,md=`#ifdef USE_IRIDESCENCE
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
#endif`,gd=`#ifdef USE_BUMPMAP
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
#endif`,_d=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Md=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Td=`#define PI 3.141592653589793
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
} // validated`,Ad=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wd=`vec3 transformedNormal = objectNormal;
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
#endif`,Rd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Id=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ld="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ud=`#ifdef USE_ENVMAP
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
#endif`,Nd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fd=`#ifdef USE_ENVMAP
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
#endif`,Od=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bd=`#ifdef USE_ENVMAP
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
#endif`,zd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vd=`#ifdef USE_GRADIENTMAP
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
}`,Wd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yd=`uniform bool receiveShadow;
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
#endif`,Zd=`#ifdef USE_ENVMAP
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
#endif`,Jd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$d=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jd=`PhysicalMaterial material;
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
#endif`,tf=`struct PhysicalMaterial {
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
}`,ef=`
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
#endif`,nf=`#if defined( RE_IndirectDiffuse )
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
#endif`,sf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,af=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,of=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,uf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,df=`#if defined( USE_POINTS_UV )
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
#endif`,ff=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_f=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xf=`#ifdef USE_MORPHTARGETS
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
#endif`,vf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ef=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tf=`#ifdef USE_NORMALMAP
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
#endif`,Af=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,If=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Df=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Uf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ff=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Of=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hf=`float getShadowMask() {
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
}`,Gf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vf=`#ifdef USE_SKINNING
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
#endif`,Wf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xf=`#ifdef USE_SKINNING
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
#endif`,qf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$f=`#ifdef USE_TRANSMISSION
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
#endif`,Kf=`#ifdef USE_TRANSMISSION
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
#endif`,Qf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ep=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,np=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ip=`uniform sampler2D t2D;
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
}`,sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,op=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lp=`#include <common>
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
}`,cp=`#if DEPTH_PACKING == 3200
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
}`,hp=`#define DISTANCE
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
}`,up=`#define DISTANCE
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
}`,dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pp=`uniform float scale;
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
}`,mp=`uniform vec3 diffuse;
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
}`,gp=`#include <common>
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
}`,_p=`uniform vec3 diffuse;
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
}`,xp=`#define LAMBERT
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
}`;var vp=`#define LAMBERT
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
}`,yp=`#define MATCAP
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
}`,Mp=`#define MATCAP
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
}`,Sp=`#define NORMAL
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
}`,bp=`#define NORMAL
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
}`,Ep=`#define PHONG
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
}`,Tp=`#define PHONG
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
}`,Ap=`#define STANDARD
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
}`,wp=`#define STANDARD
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
}`,Rp=`#define TOON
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
}`,Cp=`#define TOON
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
}`,Ip=`uniform float size;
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
}`,Pp=`uniform vec3 diffuse;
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
}`,Lp=`#include <common>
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
}`,Dp=`uniform vec3 color;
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
}`,Up=`uniform float rotation;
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
}`,Np=`uniform vec3 diffuse;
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
}`,ti={alphahash_fragment:nd,alphahash_pars_fragment:id,alphamap_fragment:sd,alphamap_pars_fragment:rd,alphatest_fragment:ad,alphatest_pars_fragment:od,aomap_fragment:ld,aomap_pars_fragment:cd,batching_pars_vertex:hd,batching_vertex:ud,begin_vertex:dd,beginnormal_vertex:fd,bsdfs:pd,iridescence_fragment:md,bumpmap_pars_fragment:gd,clipping_planes_fragment:_d,clipping_planes_pars_fragment:xd,clipping_planes_pars_vertex:vd,clipping_planes_vertex:yd,color_fragment:Md,color_pars_fragment:Sd,color_pars_vertex:bd,color_vertex:Ed,common:Td,cube_uv_reflection_fragment:Ad,defaultnormal_vertex:wd,displacementmap_pars_vertex:Rd,displacementmap_vertex:Cd,emissivemap_fragment:Id,emissivemap_pars_fragment:Pd,colorspace_fragment:Ld,colorspace_pars_fragment:Dd,envmap_fragment:Ud,envmap_common_pars_fragment:Nd,envmap_pars_fragment:Fd,envmap_pars_vertex:Od,envmap_physical_pars_fragment:Zd,envmap_vertex:Bd,fog_vertex:zd,fog_pars_vertex:kd,fog_fragment:Hd,fog_pars_fragment:Gd,gradientmap_pars_fragment:Vd,lightmap_pars_fragment:Wd,lights_lambert_fragment:Xd,lights_lambert_pars_fragment:qd,lights_pars_begin:Yd,lights_toon_fragment:Jd,lights_toon_pars_fragment:$d,lights_phong_fragment:Kd,lights_phong_pars_fragment:Qd,lights_physical_fragment:jd,lights_physical_pars_fragment:tf,lights_fragment_begin:ef,lights_fragment_maps:nf,lights_fragment_end:sf,logdepthbuf_fragment:rf,logdepthbuf_pars_fragment:af,logdepthbuf_pars_vertex:of,logdepthbuf_vertex:lf,map_fragment:cf,map_pars_fragment:hf,map_particle_fragment:uf,map_particle_pars_fragment:df,metalnessmap_fragment:ff,metalnessmap_pars_fragment:pf,morphinstance_vertex:mf,morphcolor_vertex:gf,morphnormal_vertex:_f,morphtarget_pars_vertex:xf,morphtarget_vertex:vf,normal_fragment_begin:yf,normal_fragment_maps:Mf,normal_pars_fragment:Sf,normal_pars_vertex:bf,normal_vertex:Ef,normalmap_pars_fragment:Tf,clearcoat_normal_fragment_begin:Af,clearcoat_normal_fragment_maps:wf,clearcoat_pars_fragment:Rf,iridescence_pars_fragment:Cf,opaque_fragment:If,packing:Pf,premultiplied_alpha_fragment:Lf,project_vertex:Df,dithering_fragment:Uf,dithering_pars_fragment:Nf,roughnessmap_fragment:Ff,roughnessmap_pars_fragment:Of,shadowmap_pars_fragment:Bf,shadowmap_pars_vertex:zf,shadowmap_vertex:kf,shadowmask_pars_fragment:Hf,skinbase_vertex:Gf,skinning_pars_vertex:Vf,skinning_vertex:Wf,skinnormal_vertex:Xf,specularmap_fragment:qf,specularmap_pars_fragment:Yf,tonemapping_fragment:Zf,tonemapping_pars_fragment:Jf,transmission_fragment:$f,transmission_pars_fragment:Kf,uv_pars_fragment:Qf,uv_pars_vertex:jf,uv_vertex:tp,worldpos_vertex:ep,background_vert:np,background_frag:ip,backgroundCube_vert:sp,backgroundCube_frag:rp,cube_vert:ap,cube_frag:op,depth_vert:lp,depth_frag:cp,distanceRGBA_vert:hp,distanceRGBA_frag:up,equirect_vert:dp,equirect_frag:fp,linedashed_vert:pp,linedashed_frag:mp,meshbasic_vert:gp,meshbasic_frag:_p,meshlambert_vert:xp,meshlambert_frag:vp,meshmatcap_vert:yp,meshmatcap_frag:Mp,meshnormal_vert:Sp,meshnormal_frag:bp,meshphong_vert:Ep,meshphong_frag:Tp,meshphysical_vert:Ap,meshphysical_frag:wp,meshtoon_vert:Rp,meshtoon_frag:Cp,points_vert:Ip,points_frag:Pp,shadow_vert:Lp,shadow_frag:Dp,sprite_vert:Up,sprite_frag:Np},Sn={common:{diffuse:{value:new n(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jn},alphaMap:{value:null},alphaMapTransform:{value:new jn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jn}},envmap:{envMap:{value:null},envMapRotation:{value:new jn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jn},normalScale:{value:new o(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new n(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new n(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jn},alphaTest:{value:0},uvTransform:{value:new jn}},sprite:{diffuse:{value:new n(16777215)},opacity:{value:1},center:{value:new o(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jn},alphaMap:{value:null},alphaMapTransform:{value:new jn},alphaTest:{value:0}}},es={basic:{uniforms:Pi([Sn.common,Sn.specularmap,Sn.envmap,Sn.aomap,Sn.lightmap,Sn.fog]),vertexShader:ti.meshbasic_vert,fragmentShader:ti.meshbasic_frag},lambert:{uniforms:Pi([Sn.common,Sn.specularmap,Sn.envmap,Sn.aomap,Sn.lightmap,Sn.emissivemap,Sn.bumpmap,Sn.normalmap,Sn.displacementmap,Sn.fog,Sn.lights,{emissive:{value:new n(0)}}]),vertexShader:ti.meshlambert_vert,fragmentShader:ti.meshlambert_frag},phong:{uniforms:Pi([Sn.common,Sn.specularmap,Sn.envmap,Sn.aomap,Sn.lightmap,Sn.emissivemap,Sn.bumpmap,Sn.normalmap,Sn.displacementmap,Sn.fog,Sn.lights,{emissive:{value:new n(0)},specular:{value:new n(1118481)},shininess:{value:30}}]),vertexShader:ti.meshphong_vert,fragmentShader:ti.meshphong_frag},standard:{uniforms:Pi([Sn.common,Sn.envmap,Sn.aomap,Sn.lightmap,Sn.emissivemap,Sn.bumpmap,Sn.normalmap,Sn.displacementmap,Sn.roughnessmap,Sn.metalnessmap,Sn.fog,Sn.lights,{emissive:{value:new n(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ti.meshphysical_vert,fragmentShader:ti.meshphysical_frag},toon:{uniforms:Pi([Sn.common,Sn.aomap,Sn.lightmap,Sn.emissivemap,Sn.bumpmap,Sn.normalmap,Sn.displacementmap,Sn.gradientmap,Sn.fog,Sn.lights,{emissive:{value:new n(0)}}]),vertexShader:ti.meshtoon_vert,fragmentShader:ti.meshtoon_frag},matcap:{uniforms:Pi([Sn.common,Sn.bumpmap,Sn.normalmap,Sn.displacementmap,Sn.fog,{matcap:{value:null}}]),vertexShader:ti.meshmatcap_vert,fragmentShader:ti.meshmatcap_frag},points:{uniforms:Pi([Sn.points,Sn.fog]),vertexShader:ti.points_vert,fragmentShader:ti.points_frag},dashed:{uniforms:Pi([Sn.common,Sn.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ti.linedashed_vert,fragmentShader:ti.linedashed_frag},depth:{uniforms:Pi([Sn.common,Sn.displacementmap]),vertexShader:ti.depth_vert,fragmentShader:ti.depth_frag},normal:{uniforms:Pi([Sn.common,Sn.bumpmap,Sn.normalmap,Sn.displacementmap,{opacity:{value:1}}]),vertexShader:ti.meshnormal_vert,fragmentShader:ti.meshnormal_frag},sprite:{uniforms:Pi([Sn.sprite,Sn.fog]),vertexShader:ti.sprite_vert,fragmentShader:ti.sprite_frag},background:{uniforms:{uvTransform:{value:new jn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ti.background_vert,fragmentShader:ti.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jn}},vertexShader:ti.backgroundCube_vert,fragmentShader:ti.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ti.cube_vert,fragmentShader:ti.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ti.equirect_vert,fragmentShader:ti.equirect_frag},distanceRGBA:{uniforms:Pi([Sn.common,Sn.displacementmap,{referencePosition:{value:new e},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:ti.distanceRGBA_vert,fragmentShader:ti.distanceRGBA_frag},shadow:{uniforms:Pi([Sn.lights,Sn.fog,{color:{value:new n(0)},opacity:{value:1}}]),vertexShader:ti.shadow_vert,fragmentShader:ti.shadow_frag}};es.physical={uniforms:Pi([es.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jn},clearcoatNormalScale:{value:new o(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jn},sheen:{value:0},sheenColor:{value:new n(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jn},transmissionSamplerSize:{value:new o},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jn},attenuationDistance:{value:0},attenuationColor:{value:new n(0)},specularColor:{value:new n(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jn},anisotropyVector:{value:new o},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jn}}]),vertexShader:ti.meshphysical_vert,fragmentShader:ti.meshphysical_frag};var Ua={r:0,b:0,g:0},Us=new Ji,Fp=new r;function Op(_t,xt,vt,Mt,St,bt,Et){let Tt=new n(0),wt=bt===!0?0:1,Rt,Ct,It=null,Pt=0,Ut=null;function Ot(Bt){let Wt=Bt.isScene===!0?Bt.background:null;if(Wt&&Wt.isTexture)Wt=(Bt.backgroundBlurriness>0?vt:xt).get(Wt);return Wt}function zt(Bt){let Wt=!1,$t=Ot(Bt);if($t===null)Lt(Tt,wt);else if($t&&$t.isColor)Lt($t,1),Wt=!0;let Xt=_t.xr.getEnvironmentBlendMode();if(Xt==="additive")Mt.buffers.color.setClear(0,0,0,1,Et);else if(Xt==="alpha-blend")Mt.buffers.color.setClear(0,0,0,0,Et);if(_t.autoClear||Wt)Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),_t.clear(_t.autoClearColor,_t.autoClearDepth,_t.autoClearStencil)}function Dt(Bt,Wt){let $t=Ot(Wt);if($t&&($t.isCubeTexture||$t.mapping===Cr)){if(Ct===void 0)Ct=new t(new O(1,1,1),new ts({name:"BackgroundCubeMaterial",uniforms:Ls(es.backgroundCube.uniforms),vertexShader:es.backgroundCube.vertexShader,fragmentShader:es.backgroundCube.fragmentShader,side:B,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),Ct.geometry.deleteAttribute("normal"),Ct.geometry.deleteAttribute("uv"),Ct.onBeforeRender=function(Xt,qt,tn){this.matrixWorld.copyPosition(tn.matrixWorld)},Object.defineProperty(Ct.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),St.update(Ct);if(Us.copy(Wt.backgroundRotation),Us.x*=-1,Us.y*=-1,Us.z*=-1,$t.isCubeTexture&&$t.isRenderTargetTexture===!1)Us.y*=-1,Us.z*=-1;if(Ct.material.uniforms.envMap.value=$t,Ct.material.uniforms.flipEnvMap.value=$t.isCubeTexture&&$t.isRenderTargetTexture===!1?-1:1,Ct.material.uniforms.backgroundBlurriness.value=Wt.backgroundBlurriness,Ct.material.uniforms.backgroundIntensity.value=Wt.backgroundIntensity,Ct.material.uniforms.backgroundRotation.value.setFromMatrix4(Fp.makeRotationFromEuler(Us)),Ct.material.toneMapped=l.getTransfer($t.colorSpace)!==fi,It!==$t||Pt!==$t.version||Ut!==_t.toneMapping)Ct.material.needsUpdate=!0,It=$t,Pt=$t.version,Ut=_t.toneMapping;Ct.layers.enableAll(),Bt.unshift(Ct,Ct.geometry,Ct.material,0,0,null)}else if($t&&$t.isTexture){if(Rt===void 0)Rt=new t(new b(2,2),new ts({name:"BackgroundMaterial",uniforms:Ls(es.background.uniforms),vertexShader:es.background.vertexShader,fragmentShader:es.background.fragmentShader,side:Z,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),Rt.geometry.deleteAttribute("normal"),Object.defineProperty(Rt.material,"map",{get:function(){return this.uniforms.t2D.value}}),St.update(Rt);if(Rt.material.uniforms.t2D.value=$t,Rt.material.uniforms.backgroundIntensity.value=Wt.backgroundIntensity,Rt.material.toneMapped=l.getTransfer($t.colorSpace)!==fi,$t.matrixAutoUpdate===!0)$t.updateMatrix();if(Rt.material.uniforms.uvTransform.value.copy($t.matrix),It!==$t||Pt!==$t.version||Ut!==_t.toneMapping)Rt.material.needsUpdate=!0,It=$t,Pt=$t.version,Ut=_t.toneMapping;Rt.layers.enableAll(),Bt.unshift(Rt,Rt.geometry,Rt.material,0,0,null)}}function Lt(Bt,Wt){Bt.getRGB(Ua,Jo(_t)),Mt.buffers.color.setClear(Ua.r,Ua.g,Ua.b,Wt,Et)}function Vt(){if(Ct!==void 0)Ct.geometry.dispose(),Ct.material.dispose(),Ct=void 0;if(Rt!==void 0)Rt.geometry.dispose(),Rt.material.dispose(),Rt=void 0}return{getClearColor:function(){return Tt},setClearColor:function(Bt,Wt=1){Tt.set(Bt),wt=Wt,Lt(Tt,wt)},getClearAlpha:function(){return wt},setClearAlpha:function(Bt){wt=Bt,Lt(Tt,wt)},render:zt,addToRenderList:Dt,dispose:Vt}}function Bp(_t,xt){let vt=_t.getParameter(_t.MAX_VERTEX_ATTRIBS),Mt={},St=Pt(null),bt=St,Et=!1;function Tt(Ht,Yt,rn,ln,sn){let fn=!1,cn=It(ln,rn,Yt);if(bt!==cn)bt=cn,Rt(bt.object);if(fn=Ut(Ht,ln,rn,sn),fn)Ot(Ht,ln,rn,sn);if(sn!==null)xt.update(sn,_t.ELEMENT_ARRAY_BUFFER);if(fn||Et){if(Et=!1,Wt(Ht,Yt,rn,ln),sn!==null)_t.bindBuffer(_t.ELEMENT_ARRAY_BUFFER,xt.get(sn).buffer)}}function wt(){return _t.createVertexArray()}function Rt(Ht){return _t.bindVertexArray(Ht)}function Ct(Ht){return _t.deleteVertexArray(Ht)}function It(Ht,Yt,rn){let ln=rn.wireframe===!0,sn=Mt[Ht.id];if(sn===void 0)sn={},Mt[Ht.id]=sn;let fn=sn[Yt.id];if(fn===void 0)fn={},sn[Yt.id]=fn;let cn=fn[ln];if(cn===void 0)cn=Pt(wt()),fn[ln]=cn;return cn}function Pt(Ht){let Yt=[],rn=[],ln=[];for(let sn=0;sn<vt;sn++)Yt[sn]=0,rn[sn]=0,ln[sn]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Yt,enabledAttributes:rn,attributeDivisors:ln,object:Ht,attributes:{},index:null}}function Ut(Ht,Yt,rn,ln){let sn=bt.attributes,fn=Yt.attributes,cn=0,gn=rn.getAttributes();for(let an in gn)if(gn[an].location>=0){let Cn=sn[an],Yn=fn[an];if(Yn===void 0){if(an==="instanceMatrix"&&Ht.instanceMatrix)Yn=Ht.instanceMatrix;if(an==="instanceColor"&&Ht.instanceColor)Yn=Ht.instanceColor}if(Cn===void 0)return!0;if(Cn.attribute!==Yn)return!0;if(Yn&&Cn.data!==Yn.data)return!0;cn++}if(bt.attributesNum!==cn)return!0;if(bt.index!==ln)return!0;return!1}function Ot(Ht,Yt,rn,ln){let sn={},fn=Yt.attributes,cn=0,gn=rn.getAttributes();for(let an in gn)if(gn[an].location>=0){let Cn=fn[an];if(Cn===void 0){if(an==="instanceMatrix"&&Ht.instanceMatrix)Cn=Ht.instanceMatrix;if(an==="instanceColor"&&Ht.instanceColor)Cn=Ht.instanceColor}let Yn={};if(Yn.attribute=Cn,Cn&&Cn.data)Yn.data=Cn.data;sn[an]=Yn,cn++}bt.attributes=sn,bt.attributesNum=cn,bt.index=ln}function zt(){let Ht=bt.newAttributes;for(let Yt=0,rn=Ht.length;Yt<rn;Yt++)Ht[Yt]=0}function Dt(Ht){Lt(Ht,0)}function Lt(Ht,Yt){let rn=bt.newAttributes,ln=bt.enabledAttributes,sn=bt.attributeDivisors;if(rn[Ht]=1,ln[Ht]===0)_t.enableVertexAttribArray(Ht),ln[Ht]=1;if(sn[Ht]!==Yt)_t.vertexAttribDivisor(Ht,Yt),sn[Ht]=Yt}function Vt(){let Ht=bt.newAttributes,Yt=bt.enabledAttributes;for(let rn=0,ln=Yt.length;rn<ln;rn++)if(Yt[rn]!==Ht[rn])_t.disableVertexAttribArray(rn),Yt[rn]=0}function Bt(Ht,Yt,rn,ln,sn,fn,cn){if(cn===!0)_t.vertexAttribIPointer(Ht,Yt,rn,sn,fn);else _t.vertexAttribPointer(Ht,Yt,rn,ln,sn,fn)}function Wt(Ht,Yt,rn,ln){zt();let sn=ln.attributes,fn=rn.getAttributes(),cn=Yt.defaultAttributeValues;for(let gn in fn){let an=fn[gn];if(an.location>=0){let En=sn[gn];if(En===void 0){if(gn==="instanceMatrix"&&Ht.instanceMatrix)En=Ht.instanceMatrix;if(gn==="instanceColor"&&Ht.instanceColor)En=Ht.instanceColor}if(En!==void 0){let Cn=En.normalized,Yn=En.itemSize,si=xt.get(En);if(si===void 0)continue;let{buffer:yi,type:ri,bytesPerElement:un}=si,bn=ri===_t.INT||ri===_t.UNSIGNED_INT||En.gpuType===Mo;if(En.isInterleavedBufferAttribute){let yn=En.data,On=yn.stride,Jn=En.offset;if(yn.isInstancedInterleavedBuffer){for(let $n=0;$n<an.locationSize;$n++)Lt(an.location+$n,yn.meshPerAttribute);if(Ht.isInstancedMesh!==!0&&ln._maxInstanceCount===void 0)ln._maxInstanceCount=yn.meshPerAttribute*yn.count}else for(let $n=0;$n<an.locationSize;$n++)Dt(an.location+$n);_t.bindBuffer(_t.ARRAY_BUFFER,yi);for(let $n=0;$n<an.locationSize;$n++)Bt(an.location+$n,Yn/an.locationSize,ri,Cn,On*un,(Jn+Yn/an.locationSize*$n)*un,bn)}else{if(En.isInstancedBufferAttribute){for(let yn=0;yn<an.locationSize;yn++)Lt(an.location+yn,En.meshPerAttribute);if(Ht.isInstancedMesh!==!0&&ln._maxInstanceCount===void 0)ln._maxInstanceCount=En.meshPerAttribute*En.count}else for(let yn=0;yn<an.locationSize;yn++)Dt(an.location+yn);_t.bindBuffer(_t.ARRAY_BUFFER,yi);for(let yn=0;yn<an.locationSize;yn++)Bt(an.location+yn,Yn/an.locationSize,ri,Cn,Yn*un,Yn/an.locationSize*yn*un,bn)}}else if(cn!==void 0){let Cn=cn[gn];if(Cn!==void 0)switch(Cn.length){case 2:_t.vertexAttrib2fv(an.location,Cn);break;case 3:_t.vertexAttrib3fv(an.location,Cn);break;case 4:_t.vertexAttrib4fv(an.location,Cn);break;default:_t.vertexAttrib1fv(an.location,Cn)}}}}Vt()}function $t(){tn();for(let Ht in Mt){let Yt=Mt[Ht];for(let rn in Yt){let ln=Yt[rn];for(let sn in ln)Ct(ln[sn].object),delete ln[sn];delete Yt[rn]}delete Mt[Ht]}}function Xt(Ht){if(Mt[Ht.id]===void 0)return;let Yt=Mt[Ht.id];for(let rn in Yt){let ln=Yt[rn];for(let sn in ln)Ct(ln[sn].object),delete ln[sn];delete Yt[rn]}delete Mt[Ht.id]}function qt(Ht){for(let Yt in Mt){let rn=Mt[Yt];if(rn[Ht.id]===void 0)continue;let ln=rn[Ht.id];for(let sn in ln)Ct(ln[sn].object),delete ln[sn];delete rn[Ht.id]}}function tn(){if(kt(),Et=!0,bt===St)return;bt=St,Rt(bt.object)}function kt(){St.geometry=null,St.program=null,St.wireframe=!1}return{setup:Tt,reset:tn,resetDefaultState:kt,dispose:$t,releaseStatesOfGeometry:Xt,releaseStatesOfProgram:qt,initAttributes:zt,enableAttribute:Dt,disableUnusedAttributes:Vt}}function zp(_t,xt,vt){let Mt;function St(Rt){Mt=Rt}function bt(Rt,Ct){_t.drawArrays(Mt,Rt,Ct),vt.update(Ct,Mt,1)}function Et(Rt,Ct,It){if(It===0)return;_t.drawArraysInstanced(Mt,Rt,Ct,It),vt.update(Ct,Mt,It)}function Tt(Rt,Ct,It){if(It===0)return;xt.get("WEBGL_multi_draw").multiDrawArraysWEBGL(Mt,Rt,0,Ct,0,It);let Ut=0;for(let Ot=0;Ot<It;Ot++)Ut+=Ct[Ot];vt.update(Ut,Mt,1)}function wt(Rt,Ct,It,Pt){if(It===0)return;let Ut=xt.get("WEBGL_multi_draw");if(Ut===null)for(let Ot=0;Ot<Rt.length;Ot++)Et(Rt[Ot],Ct[Ot],Pt[Ot]);else{Ut.multiDrawArraysInstancedWEBGL(Mt,Rt,0,Ct,0,Pt,0,It);let Ot=0;for(let zt=0;zt<It;zt++)Ot+=Ct[zt]*Pt[zt];vt.update(Ot,Mt,1)}}this.setMode=St,this.render=bt,this.renderInstances=Et,this.renderMultiDraw=Tt,this.renderMultiDrawInstances=wt}function kp(_t,xt,vt,Mt){let St;function bt(){if(St!==void 0)return St;if(xt.has("EXT_texture_filter_anisotropic")===!0){let qt=xt.get("EXT_texture_filter_anisotropic");St=_t.getParameter(qt.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else St=0;return St}function Et(qt){if(qt!==I&&Mt.convert(qt)!==_t.getParameter(_t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function Tt(qt){let tn=qt===_&&(xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float"));if(qt!==c&&Mt.convert(qt)!==_t.getParameter(_t.IMPLEMENTATION_COLOR_READ_TYPE)&&qt!==C&&!tn)return!1;return!0}function wt(qt){if(qt==="highp"){if(_t.getShaderPrecisionFormat(_t.VERTEX_SHADER,_t.HIGH_FLOAT).precision>0&&_t.getShaderPrecisionFormat(_t.FRAGMENT_SHADER,_t.HIGH_FLOAT).precision>0)return"highp";qt="mediump"}if(qt==="mediump"){if(_t.getShaderPrecisionFormat(_t.VERTEX_SHADER,_t.MEDIUM_FLOAT).precision>0&&_t.getShaderPrecisionFormat(_t.FRAGMENT_SHADER,_t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let Rt=vt.precision!==void 0?vt.precision:"highp",Ct=wt(Rt);if(Ct!==Rt)console.warn("THREE.WebGLRenderer:",Rt,"not supported, using",Ct,"instead."),Rt=Ct;let It=vt.logarithmicDepthBuffer===!0,Pt=vt.reversedDepthBuffer===!0&&xt.has("EXT_clip_control"),Ut=_t.getParameter(_t.MAX_TEXTURE_IMAGE_UNITS),Ot=_t.getParameter(_t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),zt=_t.getParameter(_t.MAX_TEXTURE_SIZE),Dt=_t.getParameter(_t.MAX_CUBE_MAP_TEXTURE_SIZE),Lt=_t.getParameter(_t.MAX_VERTEX_ATTRIBS),Vt=_t.getParameter(_t.MAX_VERTEX_UNIFORM_VECTORS),Bt=_t.getParameter(_t.MAX_VARYING_VECTORS),Wt=_t.getParameter(_t.MAX_FRAGMENT_UNIFORM_VECTORS),$t=Ot>0,Xt=_t.getParameter(_t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:bt,getMaxPrecision:wt,textureFormatReadable:Et,textureTypeReadable:Tt,precision:Rt,logarithmicDepthBuffer:It,reversedDepthBuffer:Pt,maxTextures:Ut,maxVertexTextures:Ot,maxTextureSize:zt,maxCubemapSize:Dt,maxAttributes:Lt,maxVertexUniforms:Vt,maxVaryings:Bt,maxFragmentUniforms:Wt,vertexTextures:$t,maxSamples:Xt}}function Hp(_t){let xt=this,vt=null,Mt=0,St=!1,bt=!1,Et=new ls,Tt=new jn,wt={value:null,needsUpdate:!1};this.uniform=wt,this.numPlanes=0,this.numIntersection=0,this.init=function(It,Pt){let Ut=It.length!==0||Pt||Mt!==0||St;return St=Pt,Mt=It.length,Ut},this.beginShadows=function(){bt=!0,Ct(null)},this.endShadows=function(){bt=!1},this.setGlobalState=function(It,Pt){vt=Ct(It,Pt,0)},this.setState=function(It,Pt,Ut){let{clippingPlanes:Ot,clipIntersection:zt,clipShadows:Dt}=It,Lt=_t.get(It);if(!St||Ot===null||Ot.length===0||bt&&!Dt)if(bt)Ct(null);else Rt();else{let Vt=bt?0:Mt,Bt=Vt*4,Wt=Lt.clippingState||null;wt.value=Wt,Wt=Ct(Ot,Pt,Bt,Ut);for(let $t=0;$t!==Bt;++$t)Wt[$t]=vt[$t];Lt.clippingState=Wt,this.numIntersection=zt?this.numPlanes:0,this.numPlanes+=Vt}};function Rt(){if(wt.value!==vt)wt.value=vt,wt.needsUpdate=Mt>0;xt.numPlanes=Mt,xt.numIntersection=0}function Ct(It,Pt,Ut,Ot){let zt=It!==null?It.length:0,Dt=null;if(zt!==0){if(Dt=wt.value,Ot!==!0||Dt===null){let Lt=Ut+zt*4,Vt=Pt.matrixWorldInverse;if(Tt.getNormalMatrix(Vt),Dt===null||Dt.length<Lt)Dt=new Float32Array(Lt);for(let Bt=0,Wt=Ut;Bt!==zt;++Bt,Wt+=4)Et.copy(It[Bt]).applyMatrix4(Vt,Tt),Et.normal.toArray(Dt,Wt),Dt[Wt+3]=Et.constant}wt.value=Dt,wt.needsUpdate=!0}return xt.numPlanes=zt,xt.numIntersection=0,Dt}}function Gp(_t){let xt=new WeakMap;function vt(Et,Tt){if(Tt===ee)Et.mapping=or;else if(Tt===ba)Et.mapping=Is;return Et}function Mt(Et){if(Et&&Et.isTexture){let Tt=Et.mapping;if(Tt===ee||Tt===ba)if(xt.has(Et)){let wt=xt.get(Et).texture;return vt(wt,Et.mapping)}else{let wt=Et.image;if(wt&&wt.height>0){let Rt=new Ko(wt.height);return Rt.fromEquirectangularTexture(_t,Et),xt.set(Et,Rt),Et.addEventListener("dispose",St),vt(Rt.texture,Et.mapping)}else return null}}return Et}function St(Et){let Tt=Et.target;Tt.removeEventListener("dispose",St);let wt=xt.get(Tt);if(wt!==void 0)xt.delete(Tt),wt.dispose()}function bt(){xt=new WeakMap}return{get:Mt,dispose:bt}}var ur=4,dh=[0.125,0.215,0.35,0.446,0.526,0.582],Os=20,hl=new Be,fh=new n,ul=null,dl=0,fl=0,pl=!1,Fs=(1+Math.sqrt(5))/2,hr=1/Fs,ph=[new e(-Fs,hr,0),new e(Fs,hr,0),new e(-hr,0,Fs),new e(hr,0,Fs),new e(0,Fs,-hr),new e(0,Fs,hr),new e(-1,1,-1),new e(1,1,-1),new e(-1,1,1),new e(1,1,1)],Vp=new e;class ve{constructor(_t){this._renderer=_t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(_t,xt=0,vt=0.1,Mt=100,St={}){let{size:bt=256,position:Et=Vp}=St;ul=this._renderer.getRenderTarget(),dl=this._renderer.getActiveCubeFace(),fl=this._renderer.getActiveMipmapLevel(),pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(bt);let Tt=this._allocateTargets();if(Tt.depthBuffer=!0,this._sceneToCubeUV(_t,vt,Mt,Tt,Et),xt>0)this._blur(Tt,0,0,xt);return this._applyPMREM(Tt),this._cleanup(Tt),Tt}fromEquirectangular(_t,xt=null){return this._fromTexture(_t,xt)}fromCubemap(_t,xt=null){return this._fromTexture(_t,xt)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=_h(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=gh(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(_t){this._lodMax=Math.floor(Math.log2(_t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let _t=0;_t<this._lodPlanes.length;_t++)this._lodPlanes[_t].dispose()}_cleanup(_t){this._renderer.setRenderTarget(ul,dl,fl),this._renderer.xr.enabled=pl,_t.scissorTest=!1,Na(_t,0,0,_t.width,_t.height)}_fromTexture(_t,xt){if(_t.mapping===or||_t.mapping===Is)this._setSize(_t.image.length===0?16:_t.image[0].width||_t.image[0].image.width);else this._setSize(_t.image.width/4);ul=this._renderer.getRenderTarget(),dl=this._renderer.getActiveCubeFace(),fl=this._renderer.getActiveMipmapLevel(),pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let vt=xt||this._allocateTargets();return this._textureToCubeUV(_t,vt),this._applyPMREM(vt),this._cleanup(vt),vt}_allocateTargets(){let _t=3*Math.max(this._cubeSize,112),xt=4*this._cubeSize,vt={magFilter:w,minFilter:w,generateMipmaps:!1,type:_,format:I,colorSpace:x,depthBuffer:!1},Mt=mh(_t,xt,vt);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==_t||this._pingPongRenderTarget.height!==xt){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=mh(_t,xt,vt);let{_lodMax:St}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wp(St)),this._blurMaterial=Xp(St,_t,xt)}return Mt}_compileMaterial(_t){let xt=new t(this._lodPlanes[0],_t);this._renderer.compile(xt,hl)}_sceneToCubeUV(_t,xt,vt,Mt,St){let Tt=new S(90,1,xt,vt),wt=[1,-1,1,1,1,1],Rt=[1,1,1,-1,-1,-1],Ct=this._renderer,{autoClear:It,toneMapping:Pt}=Ct;if(Ct.getClearColor(fh),Ct.toneMapping=us,Ct.autoClear=!1,Ct.state.buffers.depth.getReversed())Ct.setRenderTarget(Mt),Ct.clearDepth(),Ct.setRenderTarget(null);let Ot=new i({name:"PMREM.Background",side:B,depthWrite:!1,depthTest:!1}),zt=new t(new O,Ot),Dt=!1,Lt=_t.background;if(Lt){if(Lt.isColor)Ot.color.copy(Lt),_t.background=null,Dt=!0}else Ot.color.copy(fh),Dt=!0;for(let Vt=0;Vt<6;Vt++){let Bt=Vt%3;if(Bt===0)Tt.up.set(0,wt[Vt],0),Tt.position.set(St.x,St.y,St.z),Tt.lookAt(St.x+Rt[Vt],St.y,St.z);else if(Bt===1)Tt.up.set(0,0,wt[Vt]),Tt.position.set(St.x,St.y,St.z),Tt.lookAt(St.x,St.y+Rt[Vt],St.z);else Tt.up.set(0,wt[Vt],0),Tt.position.set(St.x,St.y,St.z),Tt.lookAt(St.x,St.y,St.z+Rt[Vt]);let Wt=this._cubeSize;if(Na(Mt,Bt*Wt,Vt>2?Wt:0,Wt,Wt),Ct.setRenderTarget(Mt),Dt)Ct.render(zt,Tt);Ct.render(_t,Tt)}zt.geometry.dispose(),zt.material.dispose(),Ct.toneMapping=Pt,Ct.autoClear=It,_t.background=Lt}_textureToCubeUV(_t,xt){let vt=this._renderer,Mt=_t.mapping===or||_t.mapping===Is;if(Mt){if(this._cubemapMaterial===null)this._cubemapMaterial=_h();this._cubemapMaterial.uniforms.flipEnvMap.value=_t.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=gh();let St=Mt?this._cubemapMaterial:this._equirectMaterial,bt=new t(this._lodPlanes[0],St),Et=St.uniforms;Et.envMap.value=_t;let Tt=this._cubeSize;Na(xt,0,0,3*Tt,2*Tt),vt.setRenderTarget(xt),vt.render(bt,hl)}_applyPMREM(_t){let xt=this._renderer,vt=xt.autoClear;xt.autoClear=!1;let Mt=this._lodPlanes.length;for(let St=1;St<Mt;St++){let bt=Math.sqrt(this._sigmas[St]*this._sigmas[St]-this._sigmas[St-1]*this._sigmas[St-1]),Et=ph[(Mt-St-1)%ph.length];this._blur(_t,St-1,St,bt,Et)}xt.autoClear=vt}_blur(_t,xt,vt,Mt,St){let bt=this._pingPongRenderTarget;this._halfBlur(_t,bt,xt,vt,Mt,"latitudinal",St),this._halfBlur(bt,_t,vt,vt,Mt,"longitudinal",St)}_halfBlur(_t,xt,vt,Mt,St,bt,Et){let Tt=this._renderer,wt=this._blurMaterial;if(bt!=="latitudinal"&&bt!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let Rt=3,Ct=new t(this._lodPlanes[Mt],wt),It=wt.uniforms,Pt=this._sizeLods[vt]-1,Ut=isFinite(St)?Math.PI/(2*Pt):2*Math.PI/(2*Os-1),Ot=St/Ut,zt=isFinite(St)?1+Math.floor(Rt*Ot):Os;if(zt>Os)console.warn(`sigmaRadians, ${St}, is too large and will clip, as it requested ${zt} samples when the maximum is set to ${Os}`);let Dt=[],Lt=0;for(let Xt=0;Xt<Os;++Xt){let qt=Xt/Ot,tn=Math.exp(-qt*qt/2);if(Dt.push(tn),Xt===0)Lt+=tn;else if(Xt<zt)Lt+=2*tn}for(let Xt=0;Xt<Dt.length;Xt++)Dt[Xt]=Dt[Xt]/Lt;if(It.envMap.value=_t.texture,It.samples.value=zt,It.weights.value=Dt,It.latitudinal.value=bt==="latitudinal",Et)It.poleAxis.value=Et;let{_lodMax:Vt}=this;It.dTheta.value=Ut,It.mipInt.value=Vt-vt;let Bt=this._sizeLods[Mt],Wt=3*Bt*(Mt>Vt-ur?Mt-Vt+ur:0),$t=4*(this._cubeSize-Bt);Na(xt,Wt,$t,3*Bt,2*Bt),Tt.setRenderTarget(xt),Tt.render(Ct,hl)}}function Wp(_t){let xt=[],vt=[],Mt=[],St=_t,bt=_t-ur+1+dh.length;for(let Et=0;Et<bt;Et++){let Tt=Math.pow(2,St);vt.push(Tt);let wt=1/Tt;if(Et>_t-ur)wt=dh[Et-_t+ur-1];else if(Et===0)wt=0;Mt.push(wt);let Rt=1/(Tt-2),Ct=-Rt,It=1+Rt,Pt=[Ct,Ct,It,Ct,It,It,Ct,Ct,It,It,Ct,It],Ut=6,Ot=6,zt=3,Dt=2,Lt=1,Vt=new Float32Array(zt*Ot*Ut),Bt=new Float32Array(Dt*Ot*Ut),Wt=new Float32Array(Lt*Ot*Ut);for(let Xt=0;Xt<Ut;Xt++){let qt=Xt%3*2/3-1,tn=Xt>2?0:-1,kt=[qt,tn,0,qt+0.6666666666666666,tn,0,qt+0.6666666666666666,tn+1,0,qt,tn,0,qt+0.6666666666666666,tn+1,0,qt,tn+1,0];Vt.set(kt,zt*Ot*Xt),Bt.set(Pt,Dt*Ot*Xt);let Ht=[Xt,Xt,Xt,Xt,Xt,Xt];Wt.set(Ht,Lt*Ot*Xt)}let $t=new A;if($t.setAttribute("position",new y(Vt,zt)),$t.setAttribute("uv",new y(Bt,Dt)),$t.setAttribute("faceIndex",new y(Wt,Lt)),xt.push($t),St>ur)St--}return{lodPlanes:xt,sizeLods:vt,sigmas:Mt}}function mh(_t,xt,vt){let Mt=new ds(_t,xt,vt);return Mt.texture.mapping=Cr,Mt.texture.name="PMREM.cubeUv",Mt.scissorTest=!0,Mt}function Na(_t,xt,vt,Mt,St){_t.viewport.set(xt,vt,Mt,St),_t.scissor.set(xt,vt,Mt,St)}function Xp(_t,xt,vt){let Mt=new Float32Array(Os),St=new e(0,1,0);return new ts({name:"SphericalGaussianBlur",defines:{n:Os,CUBEUV_TEXEL_WIDTH:1/xt,CUBEUV_TEXEL_HEIGHT:1/vt,CUBEUV_MAX_MIP:`${_t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:Mt},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:St}},vertexShader:_l(),fragmentShader:`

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
		`,blending:vs,depthTest:!1,depthWrite:!1})}function gh(){return new ts({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_l(),fragmentShader:`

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
		`,blending:vs,depthTest:!1,depthWrite:!1})}function _h(){return new ts({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_l(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vs,depthTest:!1,depthWrite:!1})}function _l(){return`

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
	`}function qp(_t){let xt=new WeakMap,vt=null;function Mt(Tt){if(Tt&&Tt.isTexture){let wt=Tt.mapping,Rt=wt===ee||wt===ba,Ct=wt===or||wt===Is;if(Rt||Ct){let It=xt.get(Tt),Pt=It!==void 0?It.texture.pmremVersion:0;if(Tt.isRenderTargetTexture&&Tt.pmremVersion!==Pt){if(vt===null)vt=new ve(_t);return It=Rt?vt.fromEquirectangular(Tt,It):vt.fromCubemap(Tt,It),It.texture.pmremVersion=Tt.pmremVersion,xt.set(Tt,It),It.texture}else if(It!==void 0)return It.texture;else{let Ut=Tt.image;if(Rt&&Ut&&Ut.height>0||Ct&&Ut&&St(Ut)){if(vt===null)vt=new ve(_t);return It=Rt?vt.fromEquirectangular(Tt):vt.fromCubemap(Tt),It.texture.pmremVersion=Tt.pmremVersion,xt.set(Tt,It),Tt.addEventListener("dispose",bt),It.texture}else return null}}}return Tt}function St(Tt){let wt=0,Rt=6;for(let Ct=0;Ct<Rt;Ct++)if(Tt[Ct]!==void 0)wt++;return wt===Rt}function bt(Tt){let wt=Tt.target;wt.removeEventListener("dispose",bt);let Rt=xt.get(wt);if(Rt!==void 0)xt.delete(wt),Rt.dispose()}function Et(){if(xt=new WeakMap,vt!==null)vt.dispose(),vt=null}return{get:Mt,dispose:Et}}function Yp(_t){let xt={};function vt(Mt){if(xt[Mt]!==void 0)return xt[Mt];let St;switch(Mt){case"WEBGL_depth_texture":St=_t.getExtension("WEBGL_depth_texture")||_t.getExtension("MOZ_WEBGL_depth_texture")||_t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":St=_t.getExtension("EXT_texture_filter_anisotropic")||_t.getExtension("MOZ_EXT_texture_filter_anisotropic")||_t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":St=_t.getExtension("WEBGL_compressed_texture_s3tc")||_t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||_t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":St=_t.getExtension("WEBGL_compressed_texture_pvrtc")||_t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:St=_t.getExtension(Mt)}return xt[Mt]=St,St}return{has:function(Mt){return vt(Mt)!==null},init:function(){vt("EXT_color_buffer_float"),vt("WEBGL_clip_cull_distance"),vt("OES_texture_float_linear"),vt("EXT_color_buffer_half_float"),vt("WEBGL_multisampled_render_to_texture"),vt("WEBGL_render_shared_exponent")},get:function(Mt){let St=vt(Mt);if(St===null)rr("THREE.WebGLRenderer: "+Mt+" extension not supported.");return St}}}function Zp(_t,xt,vt,Mt){let St={},bt=new WeakMap;function Et(It){let Pt=It.target;if(Pt.index!==null)xt.remove(Pt.index);for(let Ot in Pt.attributes)xt.remove(Pt.attributes[Ot]);Pt.removeEventListener("dispose",Et),delete St[Pt.id];let Ut=bt.get(Pt);if(Ut)xt.remove(Ut),bt.delete(Pt);if(Mt.releaseStatesOfGeometry(Pt),Pt.isInstancedBufferGeometry===!0)delete Pt._maxInstanceCount;vt.memory.geometries--}function Tt(It,Pt){if(St[Pt.id]===!0)return Pt;return Pt.addEventListener("dispose",Et),St[Pt.id]=!0,vt.memory.geometries++,Pt}function wt(It){let Pt=It.attributes;for(let Ut in Pt)xt.update(Pt[Ut],_t.ARRAY_BUFFER)}function Rt(It){let Pt=[],Ut=It.index,Ot=It.attributes.position,zt=0;if(Ut!==null){let Vt=Ut.array;zt=Ut.version;for(let Bt=0,Wt=Vt.length;Bt<Wt;Bt+=3){let $t=Vt[Bt+0],Xt=Vt[Bt+1],qt=Vt[Bt+2];Pt.push($t,Xt,Xt,qt,qt,$t)}}else if(Ot!==void 0){let Vt=Ot.array;zt=Ot.version;for(let Bt=0,Wt=Vt.length/3-1;Bt<Wt;Bt+=3){let $t=Bt+0,Xt=Bt+1,qt=Bt+2;Pt.push($t,Xt,Xt,qt,qt,$t)}}else return;let Dt=new((qo(Pt))?wa:Aa)(Pt,1);Dt.version=zt;let Lt=bt.get(It);if(Lt)xt.remove(Lt);bt.set(It,Dt)}function Ct(It){let Pt=bt.get(It);if(Pt){let Ut=It.index;if(Ut!==null){if(Pt.version<Ut.version)Rt(It)}}else Rt(It);return bt.get(It)}return{get:Tt,update:wt,getWireframeAttribute:Ct}}function Jp(_t,xt,vt){let Mt;function St(Pt){Mt=Pt}let bt,Et;function Tt(Pt){bt=Pt.type,Et=Pt.bytesPerElement}function wt(Pt,Ut){_t.drawElements(Mt,Ut,bt,Pt*Et),vt.update(Ut,Mt,1)}function Rt(Pt,Ut,Ot){if(Ot===0)return;_t.drawElementsInstanced(Mt,Ut,bt,Pt*Et,Ot),vt.update(Ut,Mt,Ot)}function Ct(Pt,Ut,Ot){if(Ot===0)return;xt.get("WEBGL_multi_draw").multiDrawElementsWEBGL(Mt,Ut,0,bt,Pt,0,Ot);let Dt=0;for(let Lt=0;Lt<Ot;Lt++)Dt+=Ut[Lt];vt.update(Dt,Mt,1)}function It(Pt,Ut,Ot,zt){if(Ot===0)return;let Dt=xt.get("WEBGL_multi_draw");if(Dt===null)for(let Lt=0;Lt<Pt.length;Lt++)Rt(Pt[Lt]/Et,Ut[Lt],zt[Lt]);else{Dt.multiDrawElementsInstancedWEBGL(Mt,Ut,0,bt,Pt,0,zt,0,Ot);let Lt=0;for(let Vt=0;Vt<Ot;Vt++)Lt+=Ut[Vt]*zt[Vt];vt.update(Lt,Mt,1)}}this.setMode=St,this.setIndex=Tt,this.render=wt,this.renderInstances=Rt,this.renderMultiDraw=Ct,this.renderMultiDrawInstances=It}function $p(_t){let xt={geometries:0,textures:0},vt={frame:0,calls:0,triangles:0,points:0,lines:0};function Mt(bt,Et,Tt){switch(vt.calls++,Et){case _t.TRIANGLES:vt.triangles+=Tt*(bt/3);break;case _t.LINES:vt.lines+=Tt*(bt/2);break;case _t.LINE_STRIP:vt.lines+=Tt*(bt-1);break;case _t.LINE_LOOP:vt.lines+=Tt*bt;break;case _t.POINTS:vt.points+=Tt*bt;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",Et);break}}function St(){vt.calls=0,vt.triangles=0,vt.points=0,vt.lines=0}return{memory:xt,render:vt,programs:null,autoReset:!0,reset:St,update:Mt}}function Kp(_t,xt,vt){let Mt=new WeakMap,St=new oi;function bt(Et,Tt,wt){let Rt=Et.morphTargetInfluences,Ct=Tt.morphAttributes.position||Tt.morphAttributes.normal||Tt.morphAttributes.color,It=Ct!==void 0?Ct.length:0,Pt=Mt.get(Tt);if(Pt===void 0||Pt.count!==It){let kt=function(){qt.dispose(),Mt.delete(Tt),Tt.removeEventListener("dispose",kt)};if(Pt!==void 0)Pt.texture.dispose();let Ut=Tt.morphAttributes.position!==void 0,Ot=Tt.morphAttributes.normal!==void 0,zt=Tt.morphAttributes.color!==void 0,Dt=Tt.morphAttributes.position||[],Lt=Tt.morphAttributes.normal||[],Vt=Tt.morphAttributes.color||[],Bt=0;if(Ut===!0)Bt=1;if(Ot===!0)Bt=2;if(zt===!0)Bt=3;let Wt=Tt.attributes.position.count*Bt,$t=1;if(Wt>xt.maxTextureSize)$t=Math.ceil(Wt/xt.maxTextureSize),Wt=xt.maxTextureSize;let Xt=new Float32Array(Wt*$t*4*It),qt=new Ta(Xt,Wt,$t,It);qt.type=C,qt.needsUpdate=!0;let tn=Bt*4;for(let Ht=0;Ht<It;Ht++){let Yt=Dt[Ht],rn=Lt[Ht],ln=Vt[Ht],sn=Wt*$t*4*Ht;for(let fn=0;fn<Yt.count;fn++){let cn=fn*tn;if(Ut===!0)St.fromBufferAttribute(Yt,fn),Xt[sn+cn+0]=St.x,Xt[sn+cn+1]=St.y,Xt[sn+cn+2]=St.z,Xt[sn+cn+3]=0;if(Ot===!0)St.fromBufferAttribute(rn,fn),Xt[sn+cn+4]=St.x,Xt[sn+cn+5]=St.y,Xt[sn+cn+6]=St.z,Xt[sn+cn+7]=0;if(zt===!0)St.fromBufferAttribute(ln,fn),Xt[sn+cn+8]=St.x,Xt[sn+cn+9]=St.y,Xt[sn+cn+10]=St.z,Xt[sn+cn+11]=ln.itemSize===4?St.w:1}}Pt={count:It,texture:qt,size:new o(Wt,$t)},Mt.set(Tt,Pt),Tt.addEventListener("dispose",kt)}if(Et.isInstancedMesh===!0&&Et.morphTexture!==null)wt.getUniforms().setValue(_t,"morphTexture",Et.morphTexture,vt);else{let Ut=0;for(let zt=0;zt<Rt.length;zt++)Ut+=Rt[zt];let Ot=Tt.morphTargetsRelative?1:1-Ut;wt.getUniforms().setValue(_t,"morphTargetBaseInfluence",Ot),wt.getUniforms().setValue(_t,"morphTargetInfluences",Rt)}wt.getUniforms().setValue(_t,"morphTargetsTexture",Pt.texture,vt),wt.getUniforms().setValue(_t,"morphTargetsTextureSize",Pt.size)}return{update:bt}}function Qp(_t,xt,vt,Mt){let St=new WeakMap;function bt(wt){let Rt=Mt.render.frame,Ct=wt.geometry,It=xt.get(wt,Ct);if(St.get(It)!==Rt)xt.update(It),St.set(It,Rt);if(wt.isInstancedMesh){if(wt.hasEventListener("dispose",Tt)===!1)wt.addEventListener("dispose",Tt);if(St.get(wt)!==Rt){if(vt.update(wt.instanceMatrix,_t.ARRAY_BUFFER),wt.instanceColor!==null)vt.update(wt.instanceColor,_t.ARRAY_BUFFER);St.set(wt,Rt)}}if(wt.isSkinnedMesh){let Pt=wt.skeleton;if(St.get(Pt)!==Rt)Pt.update(),St.set(Pt,Rt)}return It}function Et(){St=new WeakMap}function Tt(wt){let Rt=wt.target;if(Rt.removeEventListener("dispose",Tt),vt.remove(Rt.instanceMatrix),Rt.instanceColor!==null)vt.remove(Rt.instanceColor)}return{update:bt,dispose:Et}}var Fh=new v,xh=new Ia(1,1),Oh=new Ta,Bh=new We,zh=new Ca,vh=[],yh=[],Mh=new Float32Array(16),Sh=new Float32Array(9),bh=new Float32Array(4);function dr(_t,xt,vt){let Mt=_t[0];if(Mt<=0||Mt>0)return _t;let St=xt*vt,bt=vh[St];if(bt===void 0)bt=new Float32Array(St),vh[St]=bt;if(xt!==0){Mt.toArray(bt,0);for(let Et=1,Tt=0;Et!==xt;++Et)Tt+=vt,_t[Et].toArray(bt,Tt)}return bt}function bi(_t,xt){if(_t.length!==xt.length)return!1;for(let vt=0,Mt=_t.length;vt<Mt;vt++)if(_t[vt]!==xt[vt])return!1;return!0}function Ei(_t,xt){for(let vt=0,Mt=xt.length;vt<Mt;vt++)_t[vt]=xt[vt]}function Oa(_t,xt){let vt=yh[xt];if(vt===void 0)vt=new Int32Array(xt),yh[xt]=vt;for(let Mt=0;Mt!==xt;++Mt)vt[Mt]=_t.allocateTextureUnit();return vt}function jp(_t,xt){let vt=this.cache;if(vt[0]===xt)return;_t.uniform1f(this.addr,xt),vt[0]=xt}function tm(_t,xt){let vt=this.cache;if(xt.x!==void 0){if(vt[0]!==xt.x||vt[1]!==xt.y)_t.uniform2f(this.addr,xt.x,xt.y),vt[0]=xt.x,vt[1]=xt.y}else{if(bi(vt,xt))return;_t.uniform2fv(this.addr,xt),Ei(vt,xt)}}function em(_t,xt){let vt=this.cache;if(xt.x!==void 0){if(vt[0]!==xt.x||vt[1]!==xt.y||vt[2]!==xt.z)_t.uniform3f(this.addr,xt.x,xt.y,xt.z),vt[0]=xt.x,vt[1]=xt.y,vt[2]=xt.z}else if(xt.r!==void 0){if(vt[0]!==xt.r||vt[1]!==xt.g||vt[2]!==xt.b)_t.uniform3f(this.addr,xt.r,xt.g,xt.b),vt[0]=xt.r,vt[1]=xt.g,vt[2]=xt.b}else{if(bi(vt,xt))return;_t.uniform3fv(this.addr,xt),Ei(vt,xt)}}function nm(_t,xt){let vt=this.cache;if(xt.x!==void 0){if(vt[0]!==xt.x||vt[1]!==xt.y||vt[2]!==xt.z||vt[3]!==xt.w)_t.uniform4f(this.addr,xt.x,xt.y,xt.z,xt.w),vt[0]=xt.x,vt[1]=xt.y,vt[2]=xt.z,vt[3]=xt.w}else{if(bi(vt,xt))return;_t.uniform4fv(this.addr,xt),Ei(vt,xt)}}function im(_t,xt){let vt=this.cache,Mt=xt.elements;if(Mt===void 0){if(bi(vt,xt))return;_t.uniformMatrix2fv(this.addr,!1,xt),Ei(vt,xt)}else{if(bi(vt,Mt))return;bh.set(Mt),_t.uniformMatrix2fv(this.addr,!1,bh),Ei(vt,Mt)}}function sm(_t,xt){let vt=this.cache,Mt=xt.elements;if(Mt===void 0){if(bi(vt,xt))return;_t.uniformMatrix3fv(this.addr,!1,xt),Ei(vt,xt)}else{if(bi(vt,Mt))return;Sh.set(Mt),_t.uniformMatrix3fv(this.addr,!1,Sh),Ei(vt,Mt)}}function rm(_t,xt){let vt=this.cache,Mt=xt.elements;if(Mt===void 0){if(bi(vt,xt))return;_t.uniformMatrix4fv(this.addr,!1,xt),Ei(vt,xt)}else{if(bi(vt,Mt))return;Mh.set(Mt),_t.uniformMatrix4fv(this.addr,!1,Mh),Ei(vt,Mt)}}function am(_t,xt){let vt=this.cache;if(vt[0]===xt)return;_t.uniform1i(this.addr,xt),vt[0]=xt}function om(_t,xt){let vt=this.cache;if(xt.x!==void 0){if(vt[0]!==xt.x||vt[1]!==xt.y)_t.uniform2i(this.addr,xt.x,xt.y),vt[0]=xt.x,vt[1]=xt.y}else{if(bi(vt,xt))return;_t.uniform2iv(this.addr,xt),Ei(vt,xt)}}function lm(_t,xt){let vt=this.cache;if(xt.x!==void 0){if(vt[0]!==xt.x||vt[1]!==xt.y||vt[2]!==xt.z)_t.uniform3i(this.addr,xt.x,xt.y,xt.z),vt[0]=xt.x,vt[1]=xt.y,vt[2]=xt.z}else{if(bi(vt,xt))return;_t.uniform3iv(this.addr,xt),Ei(vt,xt)}}function cm(_t,xt){let vt=this.cache;if(xt.x!==void 0){if(vt[0]!==xt.x||vt[1]!==xt.y||vt[2]!==xt.z||vt[3]!==xt.w)_t.uniform4i(this.addr,xt.x,xt.y,xt.z,xt.w),vt[0]=xt.x,vt[1]=xt.y,vt[2]=xt.z,vt[3]=xt.w}else{if(bi(vt,xt))return;_t.uniform4iv(this.addr,xt),Ei(vt,xt)}}function hm(_t,xt){let vt=this.cache;if(vt[0]===xt)return;_t.uniform1ui(this.addr,xt),vt[0]=xt}function um(_t,xt){let vt=this.cache;if(xt.x!==void 0){if(vt[0]!==xt.x||vt[1]!==xt.y)_t.uniform2ui(this.addr,xt.x,xt.y),vt[0]=xt.x,vt[1]=xt.y}else{if(bi(vt,xt))return;_t.uniform2uiv(this.addr,xt),Ei(vt,xt)}}function dm(_t,xt){let vt=this.cache;if(xt.x!==void 0){if(vt[0]!==xt.x||vt[1]!==xt.y||vt[2]!==xt.z)_t.uniform3ui(this.addr,xt.x,xt.y,xt.z),vt[0]=xt.x,vt[1]=xt.y,vt[2]=xt.z}else{if(bi(vt,xt))return;_t.uniform3uiv(this.addr,xt),Ei(vt,xt)}}function fm(_t,xt){let vt=this.cache;if(xt.x!==void 0){if(vt[0]!==xt.x||vt[1]!==xt.y||vt[2]!==xt.z||vt[3]!==xt.w)_t.uniform4ui(this.addr,xt.x,xt.y,xt.z,xt.w),vt[0]=xt.x,vt[1]=xt.y,vt[2]=xt.z,vt[3]=xt.w}else{if(bi(vt,xt))return;_t.uniform4uiv(this.addr,xt),Ei(vt,xt)}}function pm(_t,xt,vt){let Mt=this.cache,St=vt.allocateTextureUnit();if(Mt[0]!==St)_t.uniform1i(this.addr,St),Mt[0]=St;let bt;if(this.type===_t.SAMPLER_2D_SHADOW)xh.compareFunction=Go,bt=xh;else bt=Fh;vt.setTexture2D(xt||bt,St)}function mm(_t,xt,vt){let Mt=this.cache,St=vt.allocateTextureUnit();if(Mt[0]!==St)_t.uniform1i(this.addr,St),Mt[0]=St;vt.setTexture3D(xt||Bh,St)}function gm(_t,xt,vt){let Mt=this.cache,St=vt.allocateTextureUnit();if(Mt[0]!==St)_t.uniform1i(this.addr,St),Mt[0]=St;vt.setTextureCube(xt||zh,St)}function _m(_t,xt,vt){let Mt=this.cache,St=vt.allocateTextureUnit();if(Mt[0]!==St)_t.uniform1i(this.addr,St),Mt[0]=St;vt.setTexture2DArray(xt||Oh,St)}function xm(_t){switch(_t){case 5126:return jp;case 35664:return tm;case 35665:return em;case 35666:return nm;case 35674:return im;case 35675:return sm;case 35676:return rm;case 5124:case 35670:return am;case 35667:case 35671:return om;case 35668:case 35672:return lm;case 35669:case 35673:return cm;case 5125:return hm;case 36294:return um;case 36295:return dm;case 36296:return fm;case 35678:case 36198:case 36298:case 36306:case 35682:return pm;case 35679:case 36299:case 36307:return mm;case 35680:case 36300:case 36308:case 36293:return gm;case 36289:case 36303:case 36311:case 36292:return _m}}function vm(_t,xt){_t.uniform1fv(this.addr,xt)}function ym(_t,xt){let vt=dr(xt,this.size,2);_t.uniform2fv(this.addr,vt)}function Mm(_t,xt){let vt=dr(xt,this.size,3);_t.uniform3fv(this.addr,vt)}function Sm(_t,xt){let vt=dr(xt,this.size,4);_t.uniform4fv(this.addr,vt)}function bm(_t,xt){let vt=dr(xt,this.size,4);_t.uniformMatrix2fv(this.addr,!1,vt)}function Em(_t,xt){let vt=dr(xt,this.size,9);_t.uniformMatrix3fv(this.addr,!1,vt)}function Tm(_t,xt){let vt=dr(xt,this.size,16);_t.uniformMatrix4fv(this.addr,!1,vt)}function Am(_t,xt){_t.uniform1iv(this.addr,xt)}function wm(_t,xt){_t.uniform2iv(this.addr,xt)}function Rm(_t,xt){_t.uniform3iv(this.addr,xt)}function Cm(_t,xt){_t.uniform4iv(this.addr,xt)}function Im(_t,xt){_t.uniform1uiv(this.addr,xt)}function Pm(_t,xt){_t.uniform2uiv(this.addr,xt)}function Lm(_t,xt){_t.uniform3uiv(this.addr,xt)}function Dm(_t,xt){_t.uniform4uiv(this.addr,xt)}function Um(_t,xt,vt){let Mt=this.cache,St=xt.length,bt=Oa(vt,St);if(!bi(Mt,bt))_t.uniform1iv(this.addr,bt),Ei(Mt,bt);for(let Et=0;Et!==St;++Et)vt.setTexture2D(xt[Et]||Fh,bt[Et])}function Nm(_t,xt,vt){let Mt=this.cache,St=xt.length,bt=Oa(vt,St);if(!bi(Mt,bt))_t.uniform1iv(this.addr,bt),Ei(Mt,bt);for(let Et=0;Et!==St;++Et)vt.setTexture3D(xt[Et]||Bh,bt[Et])}function Fm(_t,xt,vt){let Mt=this.cache,St=xt.length,bt=Oa(vt,St);if(!bi(Mt,bt))_t.uniform1iv(this.addr,bt),Ei(Mt,bt);for(let Et=0;Et!==St;++Et)vt.setTextureCube(xt[Et]||zh,bt[Et])}function Om(_t,xt,vt){let Mt=this.cache,St=xt.length,bt=Oa(vt,St);if(!bi(Mt,bt))_t.uniform1iv(this.addr,bt),Ei(Mt,bt);for(let Et=0;Et!==St;++Et)vt.setTexture2DArray(xt[Et]||Oh,bt[Et])}function Bm(_t){switch(_t){case 5126:return vm;case 35664:return ym;case 35665:return Mm;case 35666:return Sm;case 35674:return bm;case 35675:return Em;case 35676:return Tm;case 5124:case 35670:return Am;case 35667:case 35671:return wm;case 35668:case 35672:return Rm;case 35669:case 35673:return Cm;case 5125:return Im;case 36294:return Pm;case 36295:return Lm;case 36296:return Dm;case 35678:case 36198:case 36298:case 36306:case 35682:return Um;case 35679:case 36299:case 36307:return Nm;case 35680:case 36300:case 36308:case 36293:return Fm;case 36289:case 36303:case 36311:case 36292:return Om}}class kh{constructor(_t,xt,vt){this.id=_t,this.addr=vt,this.cache=[],this.type=xt.type,this.setValue=xm(xt.type)}}class Hh{constructor(_t,xt,vt){this.id=_t,this.addr=vt,this.cache=[],this.type=xt.type,this.size=xt.size,this.setValue=Bm(xt.type)}}class Gh{constructor(_t){this.id=_t,this.seq=[],this.map={}}setValue(_t,xt,vt){let Mt=this.seq;for(let St=0,bt=Mt.length;St!==bt;++St){let Et=Mt[St];Et.setValue(_t,xt[Et.id],vt)}}}var ml=/(\w+)(\])?(\[|\.)?/g;function Eh(_t,xt){_t.seq.push(xt),_t.map[xt.id]=xt}function zm(_t,xt,vt){let Mt=_t.name,St=Mt.length;ml.lastIndex=0;while(!0){let bt=ml.exec(Mt),Et=ml.lastIndex,Tt=bt[1],wt=bt[2]==="]",Rt=bt[3];if(wt)Tt=Tt|0;if(Rt===void 0||Rt==="["&&Et+2===St){Eh(vt,Rt===void 0?new kh(Tt,_t,xt):new Hh(Tt,_t,xt));break}else{let It=vt.map[Tt];if(It===void 0)It=new Gh(Tt),Eh(vt,It);vt=It}}}class Br{constructor(_t,xt){this.seq=[],this.map={};let vt=_t.getProgramParameter(xt,_t.ACTIVE_UNIFORMS);for(let Mt=0;Mt<vt;++Mt){let St=_t.getActiveUniform(xt,Mt),bt=_t.getUniformLocation(xt,St.name);zm(St,bt,this)}}setValue(_t,xt,vt,Mt){let St=this.map[xt];if(St!==void 0)St.setValue(_t,vt,Mt)}setOptional(_t,xt,vt){let Mt=xt[vt];if(Mt!==void 0)this.setValue(_t,vt,Mt)}static upload(_t,xt,vt,Mt){for(let St=0,bt=xt.length;St!==bt;++St){let Et=xt[St],Tt=vt[Et.id];if(Tt.needsUpdate!==!1)Et.setValue(_t,Tt.value,Mt)}}static seqWithValue(_t,xt){let vt=[];for(let Mt=0,St=_t.length;Mt!==St;++Mt){let bt=_t[Mt];if(bt.id in xt)vt.push(bt)}return vt}}function Th(_t,xt,vt){let Mt=_t.createShader(xt);return _t.shaderSource(Mt,vt),_t.compileShader(Mt),Mt}var km=37297,Hm=0;function Gm(_t,xt){let vt=_t.split(`
`),Mt=[],St=Math.max(xt-6,0),bt=Math.min(xt+6,vt.length);for(let Et=St;Et<bt;Et++){let Tt=Et+1;Mt.push(`${Tt===xt?">":" "} ${Tt}: ${vt[Et]}`)}return Mt.join(`
`)}var Ah=new jn;function Vm(_t){l._getMatrix(Ah,l.workingColorSpace,_t);let xt=`mat3( ${Ah.elements.map((vt)=>vt.toFixed(4))} )`;switch(l.getTransfer(_t)){case Ho:return[xt,"LinearTransferOETF"];case fi:return[xt,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",_t),[xt,"LinearTransferOETF"]}}function wh(_t,xt,vt){let Mt=_t.getShaderParameter(xt,_t.COMPILE_STATUS),bt=(_t.getShaderInfoLog(xt)||"").trim();if(Mt&&bt==="")return"";let Et=/ERROR: 0:(\d+)/.exec(bt);if(Et){let Tt=parseInt(Et[1]);return vt.toUpperCase()+`

`+bt+`

`+Gm(_t.getShaderSource(xt),Tt)}else return bt}function Wm(_t,xt){let vt=Vm(xt);return[`vec4 ${_t}( vec4 value ) {`,`	return ${vt[1]}( vec4( value.rgb * ${vt[0]}, value.a ) );`,"}"].join(`
`)}function Xm(_t,xt){let vt;switch(xt){case Nc:vt="Linear";break;case Fc:vt="Reinhard";break;case Oc:vt="Cineon";break;case Le:vt="ACESFilmic";break;case zc:vt="AgX";break;case kc:vt="Neutral";break;case Bc:vt="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",xt),vt="Linear"}return"vec3 "+_t+"( vec3 color ) { return "+vt+"ToneMapping( color ); }"}var Fa=new e;function qm(){l.getLuminanceCoefficients(Fa);let _t=Fa.x.toFixed(4),xt=Fa.y.toFixed(4),vt=Fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${_t}, ${xt}, ${vt} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Ym(_t){return[_t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",_t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Or).join(`
`)}function Zm(_t){let xt=[];for(let vt in _t){let Mt=_t[vt];if(Mt===!1)continue;xt.push("#define "+vt+" "+Mt)}return xt.join(`
`)}function Jm(_t,xt){let vt={},Mt=_t.getProgramParameter(xt,_t.ACTIVE_ATTRIBUTES);for(let St=0;St<Mt;St++){let bt=_t.getActiveAttrib(xt,St),Et=bt.name,Tt=1;if(bt.type===_t.FLOAT_MAT2)Tt=2;if(bt.type===_t.FLOAT_MAT3)Tt=3;if(bt.type===_t.FLOAT_MAT4)Tt=4;vt[Et]={type:bt.type,location:_t.getAttribLocation(xt,Et),locationSize:Tt}}return vt}function Or(_t){return _t!==""}function Rh(_t,xt){let vt=xt.numSpotLightShadows+xt.numSpotLightMaps-xt.numSpotLightShadowsWithMaps;return _t.replace(/NUM_DIR_LIGHTS/g,xt.numDirLights).replace(/NUM_SPOT_LIGHTS/g,xt.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,xt.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,vt).replace(/NUM_RECT_AREA_LIGHTS/g,xt.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,xt.numPointLights).replace(/NUM_HEMI_LIGHTS/g,xt.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,xt.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,xt.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,xt.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,xt.numPointLightShadows)}function Ch(_t,xt){return _t.replace(/NUM_CLIPPING_PLANES/g,xt.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,xt.numClippingPlanes-xt.numClipIntersection)}var $m=/^[ \t]*#include +<([\w\d./]+)>/gm;function gl(_t){return _t.replace($m,Qm)}var Km=new Map;function Qm(_t,xt){let vt=ti[xt];if(vt===void 0){let Mt=Km.get(xt);if(Mt!==void 0)vt=ti[Mt],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',xt,Mt);else throw Error("Can not resolve #include <"+xt+">")}return gl(vt)}var jm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ih(_t){return _t.replace(jm,tg)}function tg(_t,xt,vt,Mt){let St="";for(let bt=parseInt(xt);bt<parseInt(vt);bt++)St+=Mt.replace(/\[\s*i\s*\]/g,"[ "+bt+" ]").replace(/UNROLLED_LOOP_INDEX/g,bt);return St}function Ph(_t){let xt=`precision ${_t.precision} float;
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
#define LOW_PRECISION`;return xt}function eg(_t){let xt="SHADOWMAP_TYPE_BASIC";if(_t.shadowMapType===xo)xt="SHADOWMAP_TYPE_PCF";else if(_t.shadowMapType===et)xt="SHADOWMAP_TYPE_PCF_SOFT";else if(_t.shadowMapType===ji)xt="SHADOWMAP_TYPE_VSM";return xt}function ng(_t){let xt="ENVMAP_TYPE_CUBE";if(_t.envMap)switch(_t.envMapMode){case or:case Is:xt="ENVMAP_TYPE_CUBE";break;case Cr:xt="ENVMAP_TYPE_CUBE_UV";break}return xt}function ig(_t){let xt="ENVMAP_MODE_REFLECTION";if(_t.envMap)switch(_t.envMapMode){case Is:xt="ENVMAP_MODE_REFRACTION";break}return xt}function sg(_t){let xt="ENVMAP_BLENDING_NONE";if(_t.envMap)switch(_t.combine){case Lc:xt="ENVMAP_BLENDING_MULTIPLY";break;case Dc:xt="ENVMAP_BLENDING_MIX";break;case Uc:xt="ENVMAP_BLENDING_ADD";break}return xt}function rg(_t){let xt=_t.envMapCubeUVHeight;if(xt===null)return null;let vt=Math.log2(xt)-2,Mt=1/xt;return{texelWidth:1/(3*Math.max(Math.pow(2,vt),112)),texelHeight:Mt,maxMip:vt}}function ag(_t,xt,vt,Mt){let St=_t.getContext(),{defines:bt,vertexShader:Et,fragmentShader:Tt}=vt,wt=eg(vt),Rt=ng(vt),Ct=ig(vt),It=sg(vt),Pt=rg(vt),Ut=Ym(vt),Ot=Zm(bt),zt=St.createProgram(),Dt,Lt,Vt=vt.glslVersion?"#version "+vt.glslVersion+`
`:"";if(vt.isRawShaderMaterial){if(Dt=["#define SHADER_TYPE "+vt.shaderType,"#define SHADER_NAME "+vt.shaderName,Ot].filter(Or).join(`
`),Dt.length>0)Dt+=`
`;if(Lt=["#define SHADER_TYPE "+vt.shaderType,"#define SHADER_NAME "+vt.shaderName,Ot].filter(Or).join(`
`),Lt.length>0)Lt+=`
`}else Dt=[Ph(vt),"#define SHADER_TYPE "+vt.shaderType,"#define SHADER_NAME "+vt.shaderName,Ot,vt.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",vt.batching?"#define USE_BATCHING":"",vt.batchingColor?"#define USE_BATCHING_COLOR":"",vt.instancing?"#define USE_INSTANCING":"",vt.instancingColor?"#define USE_INSTANCING_COLOR":"",vt.instancingMorph?"#define USE_INSTANCING_MORPH":"",vt.useFog&&vt.fog?"#define USE_FOG":"",vt.useFog&&vt.fogExp2?"#define FOG_EXP2":"",vt.map?"#define USE_MAP":"",vt.envMap?"#define USE_ENVMAP":"",vt.envMap?"#define "+Ct:"",vt.lightMap?"#define USE_LIGHTMAP":"",vt.aoMap?"#define USE_AOMAP":"",vt.bumpMap?"#define USE_BUMPMAP":"",vt.normalMap?"#define USE_NORMALMAP":"",vt.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",vt.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",vt.displacementMap?"#define USE_DISPLACEMENTMAP":"",vt.emissiveMap?"#define USE_EMISSIVEMAP":"",vt.anisotropy?"#define USE_ANISOTROPY":"",vt.anisotropyMap?"#define USE_ANISOTROPYMAP":"",vt.clearcoatMap?"#define USE_CLEARCOATMAP":"",vt.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",vt.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",vt.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",vt.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",vt.specularMap?"#define USE_SPECULARMAP":"",vt.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",vt.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",vt.roughnessMap?"#define USE_ROUGHNESSMAP":"",vt.metalnessMap?"#define USE_METALNESSMAP":"",vt.alphaMap?"#define USE_ALPHAMAP":"",vt.alphaHash?"#define USE_ALPHAHASH":"",vt.transmission?"#define USE_TRANSMISSION":"",vt.transmissionMap?"#define USE_TRANSMISSIONMAP":"",vt.thicknessMap?"#define USE_THICKNESSMAP":"",vt.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",vt.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",vt.mapUv?"#define MAP_UV "+vt.mapUv:"",vt.alphaMapUv?"#define ALPHAMAP_UV "+vt.alphaMapUv:"",vt.lightMapUv?"#define LIGHTMAP_UV "+vt.lightMapUv:"",vt.aoMapUv?"#define AOMAP_UV "+vt.aoMapUv:"",vt.emissiveMapUv?"#define EMISSIVEMAP_UV "+vt.emissiveMapUv:"",vt.bumpMapUv?"#define BUMPMAP_UV "+vt.bumpMapUv:"",vt.normalMapUv?"#define NORMALMAP_UV "+vt.normalMapUv:"",vt.displacementMapUv?"#define DISPLACEMENTMAP_UV "+vt.displacementMapUv:"",vt.metalnessMapUv?"#define METALNESSMAP_UV "+vt.metalnessMapUv:"",vt.roughnessMapUv?"#define ROUGHNESSMAP_UV "+vt.roughnessMapUv:"",vt.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+vt.anisotropyMapUv:"",vt.clearcoatMapUv?"#define CLEARCOATMAP_UV "+vt.clearcoatMapUv:"",vt.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+vt.clearcoatNormalMapUv:"",vt.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+vt.clearcoatRoughnessMapUv:"",vt.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+vt.iridescenceMapUv:"",vt.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+vt.iridescenceThicknessMapUv:"",vt.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+vt.sheenColorMapUv:"",vt.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+vt.sheenRoughnessMapUv:"",vt.specularMapUv?"#define SPECULARMAP_UV "+vt.specularMapUv:"",vt.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+vt.specularColorMapUv:"",vt.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+vt.specularIntensityMapUv:"",vt.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+vt.transmissionMapUv:"",vt.thicknessMapUv?"#define THICKNESSMAP_UV "+vt.thicknessMapUv:"",vt.vertexTangents&&vt.flatShading===!1?"#define USE_TANGENT":"",vt.vertexColors?"#define USE_COLOR":"",vt.vertexAlphas?"#define USE_COLOR_ALPHA":"",vt.vertexUv1s?"#define USE_UV1":"",vt.vertexUv2s?"#define USE_UV2":"",vt.vertexUv3s?"#define USE_UV3":"",vt.pointsUvs?"#define USE_POINTS_UV":"",vt.flatShading?"#define FLAT_SHADED":"",vt.skinning?"#define USE_SKINNING":"",vt.morphTargets?"#define USE_MORPHTARGETS":"",vt.morphNormals&&vt.flatShading===!1?"#define USE_MORPHNORMALS":"",vt.morphColors?"#define USE_MORPHCOLORS":"",vt.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+vt.morphTextureStride:"",vt.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+vt.morphTargetsCount:"",vt.doubleSided?"#define DOUBLE_SIDED":"",vt.flipSided?"#define FLIP_SIDED":"",vt.shadowMapEnabled?"#define USE_SHADOWMAP":"",vt.shadowMapEnabled?"#define "+wt:"",vt.sizeAttenuation?"#define USE_SIZEATTENUATION":"",vt.numLightProbes>0?"#define USE_LIGHT_PROBES":"",vt.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",vt.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Or).join(`
`),Lt=[Ph(vt),"#define SHADER_TYPE "+vt.shaderType,"#define SHADER_NAME "+vt.shaderName,Ot,vt.useFog&&vt.fog?"#define USE_FOG":"",vt.useFog&&vt.fogExp2?"#define FOG_EXP2":"",vt.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",vt.map?"#define USE_MAP":"",vt.matcap?"#define USE_MATCAP":"",vt.envMap?"#define USE_ENVMAP":"",vt.envMap?"#define "+Rt:"",vt.envMap?"#define "+Ct:"",vt.envMap?"#define "+It:"",Pt?"#define CUBEUV_TEXEL_WIDTH "+Pt.texelWidth:"",Pt?"#define CUBEUV_TEXEL_HEIGHT "+Pt.texelHeight:"",Pt?"#define CUBEUV_MAX_MIP "+Pt.maxMip+".0":"",vt.lightMap?"#define USE_LIGHTMAP":"",vt.aoMap?"#define USE_AOMAP":"",vt.bumpMap?"#define USE_BUMPMAP":"",vt.normalMap?"#define USE_NORMALMAP":"",vt.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",vt.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",vt.emissiveMap?"#define USE_EMISSIVEMAP":"",vt.anisotropy?"#define USE_ANISOTROPY":"",vt.anisotropyMap?"#define USE_ANISOTROPYMAP":"",vt.clearcoat?"#define USE_CLEARCOAT":"",vt.clearcoatMap?"#define USE_CLEARCOATMAP":"",vt.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",vt.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",vt.dispersion?"#define USE_DISPERSION":"",vt.iridescence?"#define USE_IRIDESCENCE":"",vt.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",vt.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",vt.specularMap?"#define USE_SPECULARMAP":"",vt.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",vt.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",vt.roughnessMap?"#define USE_ROUGHNESSMAP":"",vt.metalnessMap?"#define USE_METALNESSMAP":"",vt.alphaMap?"#define USE_ALPHAMAP":"",vt.alphaTest?"#define USE_ALPHATEST":"",vt.alphaHash?"#define USE_ALPHAHASH":"",vt.sheen?"#define USE_SHEEN":"",vt.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",vt.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",vt.transmission?"#define USE_TRANSMISSION":"",vt.transmissionMap?"#define USE_TRANSMISSIONMAP":"",vt.thicknessMap?"#define USE_THICKNESSMAP":"",vt.vertexTangents&&vt.flatShading===!1?"#define USE_TANGENT":"",vt.vertexColors||vt.instancingColor||vt.batchingColor?"#define USE_COLOR":"",vt.vertexAlphas?"#define USE_COLOR_ALPHA":"",vt.vertexUv1s?"#define USE_UV1":"",vt.vertexUv2s?"#define USE_UV2":"",vt.vertexUv3s?"#define USE_UV3":"",vt.pointsUvs?"#define USE_POINTS_UV":"",vt.gradientMap?"#define USE_GRADIENTMAP":"",vt.flatShading?"#define FLAT_SHADED":"",vt.doubleSided?"#define DOUBLE_SIDED":"",vt.flipSided?"#define FLIP_SIDED":"",vt.shadowMapEnabled?"#define USE_SHADOWMAP":"",vt.shadowMapEnabled?"#define "+wt:"",vt.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",vt.numLightProbes>0?"#define USE_LIGHT_PROBES":"",vt.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",vt.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",vt.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",vt.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",vt.toneMapping!==us?"#define TONE_MAPPING":"",vt.toneMapping!==us?ti.tonemapping_pars_fragment:"",vt.toneMapping!==us?Xm("toneMapping",vt.toneMapping):"",vt.dithering?"#define DITHERING":"",vt.opaque?"#define OPAQUE":"",ti.colorspace_pars_fragment,Wm("linearToOutputTexel",vt.outputColorSpace),qm(),vt.useDepthPacking?"#define DEPTH_PACKING "+vt.depthPacking:"",`
`].filter(Or).join(`
`);if(Et=gl(Et),Et=Rh(Et,vt),Et=Ch(Et,vt),Tt=gl(Tt),Tt=Rh(Tt,vt),Tt=Ch(Tt,vt),Et=Ih(Et),Tt=Ih(Tt),vt.isRawShaderMaterial!==!0)Vt=`#version 300 es
`,Dt=[Ut,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+Dt,Lt=["#define varying in",vt.glslVersion===Vo?"":"layout(location = 0) out highp vec4 pc_fragColor;",vt.glslVersion===Vo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+Lt;let Bt=Vt+Dt+Et,Wt=Vt+Lt+Tt,$t=Th(St,St.VERTEX_SHADER,Bt),Xt=Th(St,St.FRAGMENT_SHADER,Wt);if(St.attachShader(zt,$t),St.attachShader(zt,Xt),vt.index0AttributeName!==void 0)St.bindAttribLocation(zt,0,vt.index0AttributeName);else if(vt.morphTargets===!0)St.bindAttribLocation(zt,0,"position");St.linkProgram(zt);function qt(Yt){if(_t.debug.checkShaderErrors){let rn=St.getProgramInfoLog(zt)||"",ln=St.getShaderInfoLog($t)||"",sn=St.getShaderInfoLog(Xt)||"",fn=rn.trim(),cn=ln.trim(),gn=sn.trim(),an=!0,En=!0;if(St.getProgramParameter(zt,St.LINK_STATUS)===!1)if(an=!1,typeof _t.debug.onShaderError==="function")_t.debug.onShaderError(St,zt,$t,Xt);else{let Cn=wh(St,$t,"vertex"),Yn=wh(St,Xt,"fragment");console.error("THREE.WebGLProgram: Shader Error "+St.getError()+" - VALIDATE_STATUS "+St.getProgramParameter(zt,St.VALIDATE_STATUS)+`

Material Name: `+Yt.name+`
Material Type: `+Yt.type+`

Program Info Log: `+fn+`
`+Cn+`
`+Yn)}else if(fn!=="")console.warn("THREE.WebGLProgram: Program Info Log:",fn);else if(cn===""||gn==="")En=!1;if(En)Yt.diagnostics={runnable:an,programLog:fn,vertexShader:{log:cn,prefix:Dt},fragmentShader:{log:gn,prefix:Lt}}}St.deleteShader($t),St.deleteShader(Xt),tn=new Br(St,zt),kt=Jm(St,zt)}let tn;this.getUniforms=function(){if(tn===void 0)qt(this);return tn};let kt;this.getAttributes=function(){if(kt===void 0)qt(this);return kt};let Ht=vt.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(Ht===!1)Ht=St.getProgramParameter(zt,km);return Ht},this.destroy=function(){Mt.releaseStatesOfProgram(this),St.deleteProgram(zt),this.program=void 0},this.type=vt.shaderType,this.name=vt.shaderName,this.id=Hm++,this.cacheKey=xt,this.usedTimes=1,this.program=zt,this.vertexShader=$t,this.fragmentShader=Xt,this}var og=0;class Vh{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(_t){let{vertexShader:xt,fragmentShader:vt}=_t,Mt=this._getShaderStage(xt),St=this._getShaderStage(vt),bt=this._getShaderCacheForMaterial(_t);if(bt.has(Mt)===!1)bt.add(Mt),Mt.usedTimes++;if(bt.has(St)===!1)bt.add(St),St.usedTimes++;return this}remove(_t){let xt=this.materialCache.get(_t);for(let vt of xt)if(vt.usedTimes--,vt.usedTimes===0)this.shaderCache.delete(vt.code);return this.materialCache.delete(_t),this}getVertexShaderID(_t){return this._getShaderStage(_t.vertexShader).id}getFragmentShaderID(_t){return this._getShaderStage(_t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(_t){let xt=this.materialCache,vt=xt.get(_t);if(vt===void 0)vt=new Set,xt.set(_t,vt);return vt}_getShaderStage(_t){let xt=this.shaderCache,vt=xt.get(_t);if(vt===void 0)vt=new Wh(_t),xt.set(_t,vt);return vt}}class Wh{constructor(_t){this.id=og++,this.code=_t,this.usedTimes=0}}function lg(_t,xt,vt,Mt,St,bt,Et){let Tt=new Dr,wt=new Vh,Rt=new Set,Ct=[],{logarithmicDepthBuffer:It,vertexTextures:Pt,precision:Ut}=St,Ot={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function zt(kt){if(Rt.add(kt),kt===0)return"uv";return`uv${kt}`}function Dt(kt,Ht,Yt,rn,ln){let sn=rn.fog,fn=ln.geometry,cn=kt.isMeshStandardMaterial?rn.environment:null,gn=(kt.isMeshStandardMaterial?vt:xt).get(kt.envMap||cn),an=!!gn&&gn.mapping===Cr?gn.image.height:null,En=Ot[kt.type];if(kt.precision!==null){if(Ut=St.getMaxPrecision(kt.precision),Ut!==kt.precision)console.warn("THREE.WebGLProgram.getParameters:",kt.precision,"not supported, using",Ut,"instead.")}let Cn=fn.morphAttributes.position||fn.morphAttributes.normal||fn.morphAttributes.color,Yn=Cn!==void 0?Cn.length:0,si=0;if(fn.morphAttributes.position!==void 0)si=1;if(fn.morphAttributes.normal!==void 0)si=2;if(fn.morphAttributes.color!==void 0)si=3;let yi,ri,un,bn;if(En){let ci=es[En];yi=ci.vertexShader,ri=ci.fragmentShader}else yi=kt.vertexShader,ri=kt.fragmentShader,wt.update(kt),un=wt.getVertexShaderID(kt),bn=wt.getFragmentShaderID(kt);let yn=_t.getRenderTarget(),On=_t.state.buffers.depth.getReversed(),Jn=ln.isInstancedMesh===!0,$n=ln.isBatchedMesh===!0,Ti=!!kt.map,Zt=!!kt.matcap,mi=!!gn,Qn=!!kt.aoMap,Zn=!!kt.lightMap,Nn=!!kt.bumpMap,gi=!!kt.normalMap,kn=!!kt.displacementMap,Vn=!!kt.emissiveMap,Ri=!!kt.metalnessMap,Ai=!!kt.roughnessMap,Mi=kt.anisotropy>0,Gt=kt.clearcoat>0,Nt=kt.dispersion>0,jt=kt.iridescence>0,hn=kt.sheen>0,pn=kt.transmission>0,on=Mi&&!!kt.anisotropyMap,Pn=Gt&&!!kt.clearcoatMap,vn=Gt&&!!kt.clearcoatNormalMap,Fn=Gt&&!!kt.clearcoatRoughnessMap,Xn=jt&&!!kt.iridescenceMap,xn=jt&&!!kt.iridescenceThicknessMap,wn=hn&&!!kt.sheenColorMap,Bn=hn&&!!kt.sheenRoughnessMap,zn=!!kt.specularMap,Rn=!!kt.specularColorMap,ei=!!kt.specularIntensityMap,Jt=pn&&!!kt.transmissionMap,Tn=pn&&!!kt.thicknessMap,Mn=!!kt.gradientMap,Ln=!!kt.alphaMap,mn=kt.alphaTest>0,dn=!!kt.alphaHash,Un=!!kt.extensions,Kn=us;if(kt.toneMapped){if(yn===null||yn.isXRRenderTarget===!0)Kn=_t.toneMapping}let ui={shaderID:En,shaderType:kt.type,shaderName:kt.name,vertexShader:yi,fragmentShader:ri,defines:kt.defines,customVertexShaderID:un,customFragmentShaderID:bn,isRawShaderMaterial:kt.isRawShaderMaterial===!0,glslVersion:kt.glslVersion,precision:Ut,batching:$n,batchingColor:$n&&ln._colorsTexture!==null,instancing:Jn,instancingColor:Jn&&ln.instanceColor!==null,instancingMorph:Jn&&ln.morphTexture!==null,supportsVertexTextures:Pt,outputColorSpace:yn===null?_t.outputColorSpace:yn.isXRRenderTarget===!0?yn.texture.colorSpace:x,alphaToCoverage:!!kt.alphaToCoverage,map:Ti,matcap:Zt,envMap:mi,envMapMode:mi&&gn.mapping,envMapCubeUVHeight:an,aoMap:Qn,lightMap:Zn,bumpMap:Nn,normalMap:gi,displacementMap:Pt&&kn,emissiveMap:Vn,normalMapObjectSpace:gi&&kt.normalMapType===qc,normalMapTangentSpace:gi&&kt.normalMapType===Xc,metalnessMap:Ri,roughnessMap:Ai,anisotropy:Mi,anisotropyMap:on,clearcoat:Gt,clearcoatMap:Pn,clearcoatNormalMap:vn,clearcoatRoughnessMap:Fn,dispersion:Nt,iridescence:jt,iridescenceMap:Xn,iridescenceThicknessMap:xn,sheen:hn,sheenColorMap:wn,sheenRoughnessMap:Bn,specularMap:zn,specularColorMap:Rn,specularIntensityMap:ei,transmission:pn,transmissionMap:Jt,thicknessMap:Tn,gradientMap:Mn,opaque:kt.transparent===!1&&kt.blending===wr&&kt.alphaToCoverage===!1,alphaMap:Ln,alphaTest:mn,alphaHash:dn,combine:kt.combine,mapUv:Ti&&zt(kt.map.channel),aoMapUv:Qn&&zt(kt.aoMap.channel),lightMapUv:Zn&&zt(kt.lightMap.channel),bumpMapUv:Nn&&zt(kt.bumpMap.channel),normalMapUv:gi&&zt(kt.normalMap.channel),displacementMapUv:kn&&zt(kt.displacementMap.channel),emissiveMapUv:Vn&&zt(kt.emissiveMap.channel),metalnessMapUv:Ri&&zt(kt.metalnessMap.channel),roughnessMapUv:Ai&&zt(kt.roughnessMap.channel),anisotropyMapUv:on&&zt(kt.anisotropyMap.channel),clearcoatMapUv:Pn&&zt(kt.clearcoatMap.channel),clearcoatNormalMapUv:vn&&zt(kt.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Fn&&zt(kt.clearcoatRoughnessMap.channel),iridescenceMapUv:Xn&&zt(kt.iridescenceMap.channel),iridescenceThicknessMapUv:xn&&zt(kt.iridescenceThicknessMap.channel),sheenColorMapUv:wn&&zt(kt.sheenColorMap.channel),sheenRoughnessMapUv:Bn&&zt(kt.sheenRoughnessMap.channel),specularMapUv:zn&&zt(kt.specularMap.channel),specularColorMapUv:Rn&&zt(kt.specularColorMap.channel),specularIntensityMapUv:ei&&zt(kt.specularIntensityMap.channel),transmissionMapUv:Jt&&zt(kt.transmissionMap.channel),thicknessMapUv:Tn&&zt(kt.thicknessMap.channel),alphaMapUv:Ln&&zt(kt.alphaMap.channel),vertexTangents:!!fn.attributes.tangent&&(gi||Mi),vertexColors:kt.vertexColors,vertexAlphas:kt.vertexColors===!0&&!!fn.attributes.color&&fn.attributes.color.itemSize===4,pointsUvs:ln.isPoints===!0&&!!fn.attributes.uv&&(Ti||Ln),fog:!!sn,useFog:kt.fog===!0,fogExp2:!!sn&&sn.isFogExp2,flatShading:kt.flatShading===!0&&kt.wireframe===!1,sizeAttenuation:kt.sizeAttenuation===!0,logarithmicDepthBuffer:It,reversedDepthBuffer:On,skinning:ln.isSkinnedMesh===!0,morphTargets:fn.morphAttributes.position!==void 0,morphNormals:fn.morphAttributes.normal!==void 0,morphColors:fn.morphAttributes.color!==void 0,morphTargetsCount:Yn,morphTextureStride:si,numDirLights:Ht.directional.length,numPointLights:Ht.point.length,numSpotLights:Ht.spot.length,numSpotLightMaps:Ht.spotLightMap.length,numRectAreaLights:Ht.rectArea.length,numHemiLights:Ht.hemi.length,numDirLightShadows:Ht.directionalShadowMap.length,numPointLightShadows:Ht.pointShadowMap.length,numSpotLightShadows:Ht.spotShadowMap.length,numSpotLightShadowsWithMaps:Ht.numSpotLightShadowsWithMaps,numLightProbes:Ht.numLightProbes,numClippingPlanes:Et.numPlanes,numClipIntersection:Et.numIntersection,dithering:kt.dithering,shadowMapEnabled:_t.shadowMap.enabled&&Yt.length>0,shadowMapType:_t.shadowMap.type,toneMapping:Kn,decodeVideoTexture:Ti&&kt.map.isVideoTexture===!0&&l.getTransfer(kt.map.colorSpace)===fi,decodeVideoTextureEmissive:Vn&&kt.emissiveMap.isVideoTexture===!0&&l.getTransfer(kt.emissiveMap.colorSpace)===fi,premultipliedAlpha:kt.premultipliedAlpha,doubleSided:kt.side===E,flipSided:kt.side===B,useDepthPacking:kt.depthPacking>=0,depthPacking:kt.depthPacking||0,index0AttributeName:kt.index0AttributeName,extensionClipCullDistance:Un&&kt.extensions.clipCullDistance===!0&&Mt.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Un&&kt.extensions.multiDraw===!0||$n)&&Mt.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:Mt.has("KHR_parallel_shader_compile"),customProgramCacheKey:kt.customProgramCacheKey()};return ui.vertexUv1s=Rt.has(1),ui.vertexUv2s=Rt.has(2),ui.vertexUv3s=Rt.has(3),Rt.clear(),ui}function Lt(kt){let Ht=[];if(kt.shaderID)Ht.push(kt.shaderID);else Ht.push(kt.customVertexShaderID),Ht.push(kt.customFragmentShaderID);if(kt.defines!==void 0)for(let Yt in kt.defines)Ht.push(Yt),Ht.push(kt.defines[Yt]);if(kt.isRawShaderMaterial===!1)Vt(Ht,kt),Bt(Ht,kt),Ht.push(_t.outputColorSpace);return Ht.push(kt.customProgramCacheKey),Ht.join()}function Vt(kt,Ht){kt.push(Ht.precision),kt.push(Ht.outputColorSpace),kt.push(Ht.envMapMode),kt.push(Ht.envMapCubeUVHeight),kt.push(Ht.mapUv),kt.push(Ht.alphaMapUv),kt.push(Ht.lightMapUv),kt.push(Ht.aoMapUv),kt.push(Ht.bumpMapUv),kt.push(Ht.normalMapUv),kt.push(Ht.displacementMapUv),kt.push(Ht.emissiveMapUv),kt.push(Ht.metalnessMapUv),kt.push(Ht.roughnessMapUv),kt.push(Ht.anisotropyMapUv),kt.push(Ht.clearcoatMapUv),kt.push(Ht.clearcoatNormalMapUv),kt.push(Ht.clearcoatRoughnessMapUv),kt.push(Ht.iridescenceMapUv),kt.push(Ht.iridescenceThicknessMapUv),kt.push(Ht.sheenColorMapUv),kt.push(Ht.sheenRoughnessMapUv),kt.push(Ht.specularMapUv),kt.push(Ht.specularColorMapUv),kt.push(Ht.specularIntensityMapUv),kt.push(Ht.transmissionMapUv),kt.push(Ht.thicknessMapUv),kt.push(Ht.combine),kt.push(Ht.fogExp2),kt.push(Ht.sizeAttenuation),kt.push(Ht.morphTargetsCount),kt.push(Ht.morphAttributeCount),kt.push(Ht.numDirLights),kt.push(Ht.numPointLights),kt.push(Ht.numSpotLights),kt.push(Ht.numSpotLightMaps),kt.push(Ht.numHemiLights),kt.push(Ht.numRectAreaLights),kt.push(Ht.numDirLightShadows),kt.push(Ht.numPointLightShadows),kt.push(Ht.numSpotLightShadows),kt.push(Ht.numSpotLightShadowsWithMaps),kt.push(Ht.numLightProbes),kt.push(Ht.shadowMapType),kt.push(Ht.toneMapping),kt.push(Ht.numClippingPlanes),kt.push(Ht.numClipIntersection),kt.push(Ht.depthPacking)}function Bt(kt,Ht){if(Tt.disableAll(),Ht.supportsVertexTextures)Tt.enable(0);if(Ht.instancing)Tt.enable(1);if(Ht.instancingColor)Tt.enable(2);if(Ht.instancingMorph)Tt.enable(3);if(Ht.matcap)Tt.enable(4);if(Ht.envMap)Tt.enable(5);if(Ht.normalMapObjectSpace)Tt.enable(6);if(Ht.normalMapTangentSpace)Tt.enable(7);if(Ht.clearcoat)Tt.enable(8);if(Ht.iridescence)Tt.enable(9);if(Ht.alphaTest)Tt.enable(10);if(Ht.vertexColors)Tt.enable(11);if(Ht.vertexAlphas)Tt.enable(12);if(Ht.vertexUv1s)Tt.enable(13);if(Ht.vertexUv2s)Tt.enable(14);if(Ht.vertexUv3s)Tt.enable(15);if(Ht.vertexTangents)Tt.enable(16);if(Ht.anisotropy)Tt.enable(17);if(Ht.alphaHash)Tt.enable(18);if(Ht.batching)Tt.enable(19);if(Ht.dispersion)Tt.enable(20);if(Ht.batchingColor)Tt.enable(21);if(Ht.gradientMap)Tt.enable(22);if(kt.push(Tt.mask),Tt.disableAll(),Ht.fog)Tt.enable(0);if(Ht.useFog)Tt.enable(1);if(Ht.flatShading)Tt.enable(2);if(Ht.logarithmicDepthBuffer)Tt.enable(3);if(Ht.reversedDepthBuffer)Tt.enable(4);if(Ht.skinning)Tt.enable(5);if(Ht.morphTargets)Tt.enable(6);if(Ht.morphNormals)Tt.enable(7);if(Ht.morphColors)Tt.enable(8);if(Ht.premultipliedAlpha)Tt.enable(9);if(Ht.shadowMapEnabled)Tt.enable(10);if(Ht.doubleSided)Tt.enable(11);if(Ht.flipSided)Tt.enable(12);if(Ht.useDepthPacking)Tt.enable(13);if(Ht.dithering)Tt.enable(14);if(Ht.transmission)Tt.enable(15);if(Ht.sheen)Tt.enable(16);if(Ht.opaque)Tt.enable(17);if(Ht.pointsUvs)Tt.enable(18);if(Ht.decodeVideoTexture)Tt.enable(19);if(Ht.decodeVideoTextureEmissive)Tt.enable(20);if(Ht.alphaToCoverage)Tt.enable(21);kt.push(Tt.mask)}function Wt(kt){let Ht=Ot[kt.type],Yt;if(Ht){let rn=es[Ht];Yt=ih.clone(rn.uniforms)}else Yt=kt.uniforms;return Yt}function $t(kt,Ht){let Yt;for(let rn=0,ln=Ct.length;rn<ln;rn++){let sn=Ct[rn];if(sn.cacheKey===Ht){Yt=sn,++Yt.usedTimes;break}}if(Yt===void 0)Yt=new ag(_t,Ht,kt,bt),Ct.push(Yt);return Yt}function Xt(kt){if(--kt.usedTimes===0){let Ht=Ct.indexOf(kt);Ct[Ht]=Ct[Ct.length-1],Ct.pop(),kt.destroy()}}function qt(kt){wt.remove(kt)}function tn(){wt.dispose()}return{getParameters:Dt,getProgramCacheKey:Lt,getUniforms:Wt,acquireProgram:$t,releaseProgram:Xt,releaseShaderCache:qt,programs:Ct,dispose:tn}}function cg(){let _t=new WeakMap;function xt(Et){return _t.has(Et)}function vt(Et){let Tt=_t.get(Et);if(Tt===void 0)Tt={},_t.set(Et,Tt);return Tt}function Mt(Et){_t.delete(Et)}function St(Et,Tt,wt){_t.get(Et)[Tt]=wt}function bt(){_t=new WeakMap}return{has:xt,get:vt,remove:Mt,update:St,dispose:bt}}function hg(_t,xt){if(_t.groupOrder!==xt.groupOrder)return _t.groupOrder-xt.groupOrder;else if(_t.renderOrder!==xt.renderOrder)return _t.renderOrder-xt.renderOrder;else if(_t.material.id!==xt.material.id)return _t.material.id-xt.material.id;else if(_t.z!==xt.z)return _t.z-xt.z;else return _t.id-xt.id}function Lh(_t,xt){if(_t.groupOrder!==xt.groupOrder)return _t.groupOrder-xt.groupOrder;else if(_t.renderOrder!==xt.renderOrder)return _t.renderOrder-xt.renderOrder;else if(_t.z!==xt.z)return xt.z-_t.z;else return _t.id-xt.id}function Dh(){let _t=[],xt=0,vt=[],Mt=[],St=[];function bt(){xt=0,vt.length=0,Mt.length=0,St.length=0}function Et(It,Pt,Ut,Ot,zt,Dt){let Lt=_t[xt];if(Lt===void 0)Lt={id:It.id,object:It,geometry:Pt,material:Ut,groupOrder:Ot,renderOrder:It.renderOrder,z:zt,group:Dt},_t[xt]=Lt;else Lt.id=It.id,Lt.object=It,Lt.geometry=Pt,Lt.material=Ut,Lt.groupOrder=Ot,Lt.renderOrder=It.renderOrder,Lt.z=zt,Lt.group=Dt;return xt++,Lt}function Tt(It,Pt,Ut,Ot,zt,Dt){let Lt=Et(It,Pt,Ut,Ot,zt,Dt);if(Ut.transmission>0)Mt.push(Lt);else if(Ut.transparent===!0)St.push(Lt);else vt.push(Lt)}function wt(It,Pt,Ut,Ot,zt,Dt){let Lt=Et(It,Pt,Ut,Ot,zt,Dt);if(Ut.transmission>0)Mt.unshift(Lt);else if(Ut.transparent===!0)St.unshift(Lt);else vt.unshift(Lt)}function Rt(It,Pt){if(vt.length>1)vt.sort(It||hg);if(Mt.length>1)Mt.sort(Pt||Lh);if(St.length>1)St.sort(Pt||Lh)}function Ct(){for(let It=xt,Pt=_t.length;It<Pt;It++){let Ut=_t[It];if(Ut.id===null)break;Ut.id=null,Ut.object=null,Ut.geometry=null,Ut.material=null,Ut.group=null}}return{opaque:vt,transmissive:Mt,transparent:St,init:bt,push:Tt,unshift:wt,finish:Ct,sort:Rt}}function ug(){let _t=new WeakMap;function xt(Mt,St){let bt=_t.get(Mt),Et;if(bt===void 0)Et=new Dh,_t.set(Mt,[Et]);else if(St>=bt.length)Et=new Dh,bt.push(Et);else Et=bt[St];return Et}function vt(){_t=new WeakMap}return{get:xt,dispose:vt}}function dg(){let _t={};return{get:function(xt){if(_t[xt.id]!==void 0)return _t[xt.id];let vt;switch(xt.type){case"DirectionalLight":vt={direction:new e,color:new n};break;case"SpotLight":vt={position:new e,direction:new e,color:new n,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":vt={position:new e,color:new n,distance:0,decay:0};break;case"HemisphereLight":vt={direction:new e,skyColor:new n,groundColor:new n};break;case"RectAreaLight":vt={color:new n,position:new e,halfWidth:new e,halfHeight:new e};break}return _t[xt.id]=vt,vt}}}function fg(){let _t={};return{get:function(xt){if(_t[xt.id]!==void 0)return _t[xt.id];let vt;switch(xt.type){case"DirectionalLight":vt={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new o};break;case"SpotLight":vt={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new o};break;case"PointLight":vt={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new o,shadowCameraNear:1,shadowCameraFar:1000};break}return _t[xt.id]=vt,vt}}}var pg=0;function mg(_t,xt){return(xt.castShadow?2:0)-(_t.castShadow?2:0)+(xt.map?1:0)-(_t.map?1:0)}function gg(_t){let xt=new dg,vt=fg(),Mt={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let Rt=0;Rt<9;Rt++)Mt.probe.push(new e);let St=new e,bt=new r,Et=new r;function Tt(Rt){let Ct=0,It=0,Pt=0;for(let kt=0;kt<9;kt++)Mt.probe[kt].set(0,0,0);let Ut=0,Ot=0,zt=0,Dt=0,Lt=0,Vt=0,Bt=0,Wt=0,$t=0,Xt=0,qt=0;Rt.sort(mg);for(let kt=0,Ht=Rt.length;kt<Ht;kt++){let Yt=Rt[kt],{color:rn,intensity:ln,distance:sn}=Yt,fn=Yt.shadow&&Yt.shadow.map?Yt.shadow.map.texture:null;if(Yt.isAmbientLight)Ct+=rn.r*ln,It+=rn.g*ln,Pt+=rn.b*ln;else if(Yt.isLightProbe){for(let cn=0;cn<9;cn++)Mt.probe[cn].addScaledVector(Yt.sh.coefficients[cn],ln);qt++}else if(Yt.isDirectionalLight){let cn=xt.get(Yt);if(cn.color.copy(Yt.color).multiplyScalar(Yt.intensity),Yt.castShadow){let gn=Yt.shadow,an=vt.get(Yt);an.shadowIntensity=gn.intensity,an.shadowBias=gn.bias,an.shadowNormalBias=gn.normalBias,an.shadowRadius=gn.radius,an.shadowMapSize=gn.mapSize,Mt.directionalShadow[Ut]=an,Mt.directionalShadowMap[Ut]=fn,Mt.directionalShadowMatrix[Ut]=Yt.shadow.matrix,Vt++}Mt.directional[Ut]=cn,Ut++}else if(Yt.isSpotLight){let cn=xt.get(Yt);cn.position.setFromMatrixPosition(Yt.matrixWorld),cn.color.copy(rn).multiplyScalar(ln),cn.distance=sn,cn.coneCos=Math.cos(Yt.angle),cn.penumbraCos=Math.cos(Yt.angle*(1-Yt.penumbra)),cn.decay=Yt.decay,Mt.spot[zt]=cn;let gn=Yt.shadow;if(Yt.map){if(Mt.spotLightMap[$t]=Yt.map,$t++,gn.updateMatrices(Yt),Yt.castShadow)Xt++}if(Mt.spotLightMatrix[zt]=gn.matrix,Yt.castShadow){let an=vt.get(Yt);an.shadowIntensity=gn.intensity,an.shadowBias=gn.bias,an.shadowNormalBias=gn.normalBias,an.shadowRadius=gn.radius,an.shadowMapSize=gn.mapSize,Mt.spotShadow[zt]=an,Mt.spotShadowMap[zt]=fn,Wt++}zt++}else if(Yt.isRectAreaLight){let cn=xt.get(Yt);cn.color.copy(rn).multiplyScalar(ln),cn.halfWidth.set(Yt.width*0.5,0,0),cn.halfHeight.set(0,Yt.height*0.5,0),Mt.rectArea[Dt]=cn,Dt++}else if(Yt.isPointLight){let cn=xt.get(Yt);if(cn.color.copy(Yt.color).multiplyScalar(Yt.intensity),cn.distance=Yt.distance,cn.decay=Yt.decay,Yt.castShadow){let gn=Yt.shadow,an=vt.get(Yt);an.shadowIntensity=gn.intensity,an.shadowBias=gn.bias,an.shadowNormalBias=gn.normalBias,an.shadowRadius=gn.radius,an.shadowMapSize=gn.mapSize,an.shadowCameraNear=gn.camera.near,an.shadowCameraFar=gn.camera.far,Mt.pointShadow[Ot]=an,Mt.pointShadowMap[Ot]=fn,Mt.pointShadowMatrix[Ot]=Yt.shadow.matrix,Bt++}Mt.point[Ot]=cn,Ot++}else if(Yt.isHemisphereLight){let cn=xt.get(Yt);cn.skyColor.copy(Yt.color).multiplyScalar(ln),cn.groundColor.copy(Yt.groundColor).multiplyScalar(ln),Mt.hemi[Lt]=cn,Lt++}}if(Dt>0)if(_t.has("OES_texture_float_linear")===!0)Mt.rectAreaLTC1=Sn.LTC_FLOAT_1,Mt.rectAreaLTC2=Sn.LTC_FLOAT_2;else Mt.rectAreaLTC1=Sn.LTC_HALF_1,Mt.rectAreaLTC2=Sn.LTC_HALF_2;Mt.ambient[0]=Ct,Mt.ambient[1]=It,Mt.ambient[2]=Pt;let tn=Mt.hash;if(tn.directionalLength!==Ut||tn.pointLength!==Ot||tn.spotLength!==zt||tn.rectAreaLength!==Dt||tn.hemiLength!==Lt||tn.numDirectionalShadows!==Vt||tn.numPointShadows!==Bt||tn.numSpotShadows!==Wt||tn.numSpotMaps!==$t||tn.numLightProbes!==qt)Mt.directional.length=Ut,Mt.spot.length=zt,Mt.rectArea.length=Dt,Mt.point.length=Ot,Mt.hemi.length=Lt,Mt.directionalShadow.length=Vt,Mt.directionalShadowMap.length=Vt,Mt.pointShadow.length=Bt,Mt.pointShadowMap.length=Bt,Mt.spotShadow.length=Wt,Mt.spotShadowMap.length=Wt,Mt.directionalShadowMatrix.length=Vt,Mt.pointShadowMatrix.length=Bt,Mt.spotLightMatrix.length=Wt+$t-Xt,Mt.spotLightMap.length=$t,Mt.numSpotLightShadowsWithMaps=Xt,Mt.numLightProbes=qt,tn.directionalLength=Ut,tn.pointLength=Ot,tn.spotLength=zt,tn.rectAreaLength=Dt,tn.hemiLength=Lt,tn.numDirectionalShadows=Vt,tn.numPointShadows=Bt,tn.numSpotShadows=Wt,tn.numSpotMaps=$t,tn.numLightProbes=qt,Mt.version=pg++}function wt(Rt,Ct){let It=0,Pt=0,Ut=0,Ot=0,zt=0,Dt=Ct.matrixWorldInverse;for(let Lt=0,Vt=Rt.length;Lt<Vt;Lt++){let Bt=Rt[Lt];if(Bt.isDirectionalLight){let Wt=Mt.directional[It];Wt.direction.setFromMatrixPosition(Bt.matrixWorld),St.setFromMatrixPosition(Bt.target.matrixWorld),Wt.direction.sub(St),Wt.direction.transformDirection(Dt),It++}else if(Bt.isSpotLight){let Wt=Mt.spot[Ut];Wt.position.setFromMatrixPosition(Bt.matrixWorld),Wt.position.applyMatrix4(Dt),Wt.direction.setFromMatrixPosition(Bt.matrixWorld),St.setFromMatrixPosition(Bt.target.matrixWorld),Wt.direction.sub(St),Wt.direction.transformDirection(Dt),Ut++}else if(Bt.isRectAreaLight){let Wt=Mt.rectArea[Ot];Wt.position.setFromMatrixPosition(Bt.matrixWorld),Wt.position.applyMatrix4(Dt),Et.identity(),bt.copy(Bt.matrixWorld),bt.premultiply(Dt),Et.extractRotation(bt),Wt.halfWidth.set(Bt.width*0.5,0,0),Wt.halfHeight.set(0,Bt.height*0.5,0),Wt.halfWidth.applyMatrix4(Et),Wt.halfHeight.applyMatrix4(Et),Ot++}else if(Bt.isPointLight){let Wt=Mt.point[Pt];Wt.position.setFromMatrixPosition(Bt.matrixWorld),Wt.position.applyMatrix4(Dt),Pt++}else if(Bt.isHemisphereLight){let Wt=Mt.hemi[zt];Wt.direction.setFromMatrixPosition(Bt.matrixWorld),Wt.direction.transformDirection(Dt),zt++}}}return{setup:Tt,setupView:wt,state:Mt}}function Uh(_t){let xt=new gg(_t),vt=[],Mt=[];function St(Ct){Rt.camera=Ct,vt.length=0,Mt.length=0}function bt(Ct){vt.push(Ct)}function Et(Ct){Mt.push(Ct)}function Tt(){xt.setup(vt)}function wt(Ct){xt.setupView(vt,Ct)}let Rt={lightsArray:vt,shadowsArray:Mt,camera:null,lights:xt,transmissionRenderTarget:{}};return{init:St,state:Rt,setupLights:Tt,setupLightsView:wt,pushLight:bt,pushShadow:Et}}function _g(_t){let xt=new WeakMap;function vt(St,bt=0){let Et=xt.get(St),Tt;if(Et===void 0)Tt=new Uh(_t),xt.set(St,[Tt]);else if(bt>=Et.length)Tt=new Uh(_t),Et.push(Tt);else Tt=Et[bt];return Tt}function Mt(){xt=new WeakMap}return{get:vt,dispose:Mt}}var xg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vg=`uniform sampler2D shadow_pass;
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
}`;function yg(_t,xt,vt){let Mt=new Nr,St=new o,bt=new o,Et=new oi,Tt=new Qo({depthPacking:Wc}),wt=new jo,Rt={},Ct=vt.maxTextureSize,It={[Z]:B,[B]:Z,[E]:E},Pt=new ts({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new o},radius:{value:4}},vertexShader:xg,fragmentShader:vg}),Ut=Pt.clone();Ut.defines.HORIZONTAL_PASS=1;let Ot=new A;Ot.setAttribute("position",new y(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let zt=new t(Ot,Pt),Dt=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xo;let Lt=this.type;this.render=function(Xt,qt,tn){if(Dt.enabled===!1)return;if(Dt.autoUpdate===!1&&Dt.needsUpdate===!1)return;if(Xt.length===0)return;let kt=_t.getRenderTarget(),Ht=_t.getActiveCubeFace(),Yt=_t.getActiveMipmapLevel(),rn=_t.state;if(rn.setBlending(vs),rn.buffers.depth.getReversed()===!0)rn.buffers.color.setClear(0,0,0,0);else rn.buffers.color.setClear(1,1,1,1);rn.buffers.depth.setTest(!0),rn.setScissorTest(!1);let ln=Lt!==ji&&this.type===ji,sn=Lt===ji&&this.type!==ji;for(let fn=0,cn=Xt.length;fn<cn;fn++){let gn=Xt[fn],an=gn.shadow;if(an===void 0){console.warn("THREE.WebGLShadowMap:",gn,"has no shadow.");continue}if(an.autoUpdate===!1&&an.needsUpdate===!1)continue;St.copy(an.mapSize);let En=an.getFrameExtents();if(St.multiply(En),bt.copy(an.mapSize),St.x>Ct||St.y>Ct){if(St.x>Ct)bt.x=Math.floor(Ct/En.x),St.x=bt.x*En.x,an.mapSize.x=bt.x;if(St.y>Ct)bt.y=Math.floor(Ct/En.y),St.y=bt.y*En.y,an.mapSize.y=bt.y}if(an.map===null||ln===!0||sn===!0){let Yn=this.type!==ji?{minFilter:L,magFilter:L}:{};if(an.map!==null)an.map.dispose();an.map=new ds(St.x,St.y,Yn),an.map.texture.name=gn.name+".shadowMap",an.camera.updateProjectionMatrix()}_t.setRenderTarget(an.map),_t.clear();let Cn=an.getViewportCount();for(let Yn=0;Yn<Cn;Yn++){let si=an.getViewport(Yn);Et.set(bt.x*si.x,bt.y*si.y,bt.x*si.z,bt.y*si.w),rn.viewport(Et),an.updateMatrices(gn,Yn),Mt=an.getFrustum(),Wt(qt,tn,an.camera,gn,this.type)}if(an.isPointLightShadow!==!0&&this.type===ji)Vt(an,tn);an.needsUpdate=!1}Lt=this.type,Dt.needsUpdate=!1,_t.setRenderTarget(kt,Ht,Yt)};function Vt(Xt,qt){let tn=xt.update(zt);if(Pt.defines.VSM_SAMPLES!==Xt.blurSamples)Pt.defines.VSM_SAMPLES=Xt.blurSamples,Ut.defines.VSM_SAMPLES=Xt.blurSamples,Pt.needsUpdate=!0,Ut.needsUpdate=!0;if(Xt.mapPass===null)Xt.mapPass=new ds(St.x,St.y);Pt.uniforms.shadow_pass.value=Xt.map.texture,Pt.uniforms.resolution.value=Xt.mapSize,Pt.uniforms.radius.value=Xt.radius,_t.setRenderTarget(Xt.mapPass),_t.clear(),_t.renderBufferDirect(qt,null,tn,Pt,zt,null),Ut.uniforms.shadow_pass.value=Xt.mapPass.texture,Ut.uniforms.resolution.value=Xt.mapSize,Ut.uniforms.radius.value=Xt.radius,_t.setRenderTarget(Xt.map),_t.clear(),_t.renderBufferDirect(qt,null,tn,Ut,zt,null)}function Bt(Xt,qt,tn,kt){let Ht=null,Yt=tn.isPointLight===!0?Xt.customDistanceMaterial:Xt.customDepthMaterial;if(Yt!==void 0)Ht=Yt;else if(Ht=tn.isPointLight===!0?wt:Tt,_t.localClippingEnabled&&qt.clipShadows===!0&&Array.isArray(qt.clippingPlanes)&&qt.clippingPlanes.length!==0||qt.displacementMap&&qt.displacementScale!==0||qt.alphaMap&&qt.alphaTest>0||qt.map&&qt.alphaTest>0||qt.alphaToCoverage===!0){let rn=Ht.uuid,ln=qt.uuid,sn=Rt[rn];if(sn===void 0)sn={},Rt[rn]=sn;let fn=sn[ln];if(fn===void 0)fn=Ht.clone(),sn[ln]=fn,qt.addEventListener("dispose",$t);Ht=fn}if(Ht.visible=qt.visible,Ht.wireframe=qt.wireframe,kt===ji)Ht.side=qt.shadowSide!==null?qt.shadowSide:qt.side;else Ht.side=qt.shadowSide!==null?qt.shadowSide:It[qt.side];if(Ht.alphaMap=qt.alphaMap,Ht.alphaTest=qt.alphaToCoverage===!0?0.5:qt.alphaTest,Ht.map=qt.map,Ht.clipShadows=qt.clipShadows,Ht.clippingPlanes=qt.clippingPlanes,Ht.clipIntersection=qt.clipIntersection,Ht.displacementMap=qt.displacementMap,Ht.displacementScale=qt.displacementScale,Ht.displacementBias=qt.displacementBias,Ht.wireframeLinewidth=qt.wireframeLinewidth,Ht.linewidth=qt.linewidth,tn.isPointLight===!0&&Ht.isMeshDistanceMaterial===!0){let rn=_t.properties.get(Ht);rn.light=tn}return Ht}function Wt(Xt,qt,tn,kt,Ht){if(Xt.visible===!1)return;if(Xt.layers.test(qt.layers)&&(Xt.isMesh||Xt.isLine||Xt.isPoints)){if((Xt.castShadow||Xt.receiveShadow&&Ht===ji)&&(!Xt.frustumCulled||Mt.intersectsObject(Xt))){Xt.modelViewMatrix.multiplyMatrices(tn.matrixWorldInverse,Xt.matrixWorld);let ln=xt.update(Xt),sn=Xt.material;if(Array.isArray(sn)){let fn=ln.groups;for(let cn=0,gn=fn.length;cn<gn;cn++){let an=fn[cn],En=sn[an.materialIndex];if(En&&En.visible){let Cn=Bt(Xt,En,kt,Ht);Xt.onBeforeShadow(_t,Xt,qt,tn,ln,Cn,an),_t.renderBufferDirect(tn,null,ln,Cn,Xt,an),Xt.onAfterShadow(_t,Xt,qt,tn,ln,Cn,an)}}}else if(sn.visible){let fn=Bt(Xt,sn,kt,Ht);Xt.onBeforeShadow(_t,Xt,qt,tn,ln,fn,null),_t.renderBufferDirect(tn,null,ln,fn,Xt,null),Xt.onAfterShadow(_t,Xt,qt,tn,ln,fn,null)}}}let rn=Xt.children;for(let ln=0,sn=rn.length;ln<sn;ln++)Wt(rn[ln],qt,tn,kt,Ht)}function $t(Xt){Xt.target.removeEventListener("dispose",$t);for(let tn in Rt){let kt=Rt[tn],Ht=Xt.target.uuid;if(Ht in kt)kt[Ht].dispose(),delete kt[Ht]}}}var Mg={[ga]:_a,[xa]:Ma,[va]:Sa,[Rr]:ya,[_a]:ga,[Ma]:xa,[Sa]:va,[ya]:Rr};function Sg(_t,xt){function vt(){let Jt=!1,Tn=new oi,Mn=null,Ln=new oi(0,0,0,0);return{setMask:function(mn){if(Mn!==mn&&!Jt)_t.colorMask(mn,mn,mn,mn),Mn=mn},setLocked:function(mn){Jt=mn},setClear:function(mn,dn,Un,Kn,ui){if(ui===!0)mn*=Kn,dn*=Kn,Un*=Kn;if(Tn.set(mn,dn,Un,Kn),Ln.equals(Tn)===!1)_t.clearColor(mn,dn,Un,Kn),Ln.copy(Tn)},reset:function(){Jt=!1,Mn=null,Ln.set(-1,0,0,0)}}}function Mt(){let Jt=!1,Tn=!1,Mn=null,Ln=null,mn=null;return{setReversed:function(dn){if(Tn!==dn){let Un=xt.get("EXT_clip_control");if(dn)Un.clipControlEXT(Un.LOWER_LEFT_EXT,Un.ZERO_TO_ONE_EXT);else Un.clipControlEXT(Un.LOWER_LEFT_EXT,Un.NEGATIVE_ONE_TO_ONE_EXT);Tn=dn;let Kn=mn;mn=null,this.setClear(Kn)}},getReversed:function(){return Tn},setTest:function(dn){if(dn)yn(_t.DEPTH_TEST);else On(_t.DEPTH_TEST)},setMask:function(dn){if(Mn!==dn&&!Jt)_t.depthMask(dn),Mn=dn},setFunc:function(dn){if(Tn)dn=Mg[dn];if(Ln!==dn){switch(dn){case ga:_t.depthFunc(_t.NEVER);break;case _a:_t.depthFunc(_t.ALWAYS);break;case xa:_t.depthFunc(_t.LESS);break;case Rr:_t.depthFunc(_t.LEQUAL);break;case va:_t.depthFunc(_t.EQUAL);break;case ya:_t.depthFunc(_t.GEQUAL);break;case Ma:_t.depthFunc(_t.GREATER);break;case Sa:_t.depthFunc(_t.NOTEQUAL);break;default:_t.depthFunc(_t.LEQUAL)}Ln=dn}},setLocked:function(dn){Jt=dn},setClear:function(dn){if(mn!==dn){if(Tn)dn=1-dn;_t.clearDepth(dn),mn=dn}},reset:function(){Jt=!1,Mn=null,Ln=null,mn=null,Tn=!1}}}function St(){let Jt=!1,Tn=null,Mn=null,Ln=null,mn=null,dn=null,Un=null,Kn=null,ui=null;return{setTest:function(ci){if(!Jt)if(ci)yn(_t.STENCIL_TEST);else On(_t.STENCIL_TEST)},setMask:function(ci){if(Tn!==ci&&!Jt)_t.stencilMask(ci),Tn=ci},setFunc:function(ci,$i,Ki){if(Mn!==ci||Ln!==$i||mn!==Ki)_t.stencilFunc(ci,$i,Ki),Mn=ci,Ln=$i,mn=Ki},setOp:function(ci,$i,Ki){if(dn!==ci||Un!==$i||Kn!==Ki)_t.stencilOp(ci,$i,Ki),dn=ci,Un=$i,Kn=Ki},setLocked:function(ci){Jt=ci},setClear:function(ci){if(ui!==ci)_t.clearStencil(ci),ui=ci},reset:function(){Jt=!1,Tn=null,Mn=null,Ln=null,mn=null,dn=null,Un=null,Kn=null,ui=null}}}let bt=new vt,Et=new Mt,Tt=new St,wt=new WeakMap,Rt=new WeakMap,Ct={},It={},Pt=new WeakMap,Ut=[],Ot=null,zt=!1,Dt=null,Lt=null,Vt=null,Bt=null,Wt=null,$t=null,Xt=null,qt=new n(0,0,0),tn=0,kt=!1,Ht=null,Yt=null,rn=null,ln=null,sn=null,fn=_t.getParameter(_t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),cn=!1,gn=0,an=_t.getParameter(_t.VERSION);if(an.indexOf("WebGL")!==-1)gn=parseFloat(/^WebGL (\d)/.exec(an)[1]),cn=gn>=1;else if(an.indexOf("OpenGL ES")!==-1)gn=parseFloat(/^OpenGL ES (\d)/.exec(an)[1]),cn=gn>=2;let En=null,Cn={},Yn=_t.getParameter(_t.SCISSOR_BOX),si=_t.getParameter(_t.VIEWPORT),yi=new oi().fromArray(Yn),ri=new oi().fromArray(si);function un(Jt,Tn,Mn,Ln){let mn=new Uint8Array(4),dn=_t.createTexture();_t.bindTexture(Jt,dn),_t.texParameteri(Jt,_t.TEXTURE_MIN_FILTER,_t.NEAREST),_t.texParameteri(Jt,_t.TEXTURE_MAG_FILTER,_t.NEAREST);for(let Un=0;Un<Mn;Un++)if(Jt===_t.TEXTURE_3D||Jt===_t.TEXTURE_2D_ARRAY)_t.texImage3D(Tn,0,_t.RGBA,1,1,Ln,0,_t.RGBA,_t.UNSIGNED_BYTE,mn);else _t.texImage2D(Tn+Un,0,_t.RGBA,1,1,0,_t.RGBA,_t.UNSIGNED_BYTE,mn);return dn}let bn={};bn[_t.TEXTURE_2D]=un(_t.TEXTURE_2D,_t.TEXTURE_2D,1),bn[_t.TEXTURE_CUBE_MAP]=un(_t.TEXTURE_CUBE_MAP,_t.TEXTURE_CUBE_MAP_POSITIVE_X,6),bn[_t.TEXTURE_2D_ARRAY]=un(_t.TEXTURE_2D_ARRAY,_t.TEXTURE_2D_ARRAY,1,1),bn[_t.TEXTURE_3D]=un(_t.TEXTURE_3D,_t.TEXTURE_3D,1,1),bt.setClear(0,0,0,1),Et.setClear(1),Tt.setClear(0),yn(_t.DEPTH_TEST),Et.setFunc(Rr),Nn(!1),gi(_o),yn(_t.CULL_FACE),Qn(vs);function yn(Jt){if(Ct[Jt]!==!0)_t.enable(Jt),Ct[Jt]=!0}function On(Jt){if(Ct[Jt]!==!1)_t.disable(Jt),Ct[Jt]=!1}function Jn(Jt,Tn){if(It[Jt]!==Tn){if(_t.bindFramebuffer(Jt,Tn),It[Jt]=Tn,Jt===_t.DRAW_FRAMEBUFFER)It[_t.FRAMEBUFFER]=Tn;if(Jt===_t.FRAMEBUFFER)It[_t.DRAW_FRAMEBUFFER]=Tn;return!0}return!1}function $n(Jt,Tn){let Mn=Ut,Ln=!1;if(Jt){if(Mn=Pt.get(Tn),Mn===void 0)Mn=[],Pt.set(Tn,Mn);let mn=Jt.textures;if(Mn.length!==mn.length||Mn[0]!==_t.COLOR_ATTACHMENT0){for(let dn=0,Un=mn.length;dn<Un;dn++)Mn[dn]=_t.COLOR_ATTACHMENT0+dn;Mn.length=mn.length,Ln=!0}}else if(Mn[0]!==_t.BACK)Mn[0]=_t.BACK,Ln=!0;if(Ln)_t.drawBuffers(Mn)}function Ti(Jt){if(Ot!==Jt)return _t.useProgram(Jt),Ot=Jt,!0;return!1}let Zt={[ar]:_t.FUNC_ADD,[fc]:_t.FUNC_SUBTRACT,[pc]:_t.FUNC_REVERSE_SUBTRACT};Zt[mc]=_t.MIN,Zt[gc]=_t.MAX;let mi={[_c]:_t.ZERO,[xc]:_t.ONE,[vc]:_t.SRC_COLOR,[Mc]:_t.SRC_ALPHA,[wc]:_t.SRC_ALPHA_SATURATE,[Tc]:_t.DST_COLOR,[bc]:_t.DST_ALPHA,[yc]:_t.ONE_MINUS_SRC_COLOR,[Sc]:_t.ONE_MINUS_SRC_ALPHA,[Ac]:_t.ONE_MINUS_DST_COLOR,[Ec]:_t.ONE_MINUS_DST_ALPHA,[Rc]:_t.CONSTANT_COLOR,[Cc]:_t.ONE_MINUS_CONSTANT_COLOR,[Ic]:_t.CONSTANT_ALPHA,[Pc]:_t.ONE_MINUS_CONSTANT_ALPHA};function Qn(Jt,Tn,Mn,Ln,mn,dn,Un,Kn,ui,ci){if(Jt===vs){if(zt===!0)On(_t.BLEND),zt=!1;return}if(zt===!1)yn(_t.BLEND),zt=!0;if(Jt!==dc){if(Jt!==Dt||ci!==kt){if(Lt!==ar||Wt!==ar)_t.blendEquation(_t.FUNC_ADD),Lt=ar,Wt=ar;if(ci)switch(Jt){case wr:_t.blendFuncSeparate(_t.ONE,_t.ONE_MINUS_SRC_ALPHA,_t.ONE,_t.ONE_MINUS_SRC_ALPHA);break;case De:_t.blendFunc(_t.ONE,_t.ONE);break;case vo:_t.blendFuncSeparate(_t.ZERO,_t.ONE_MINUS_SRC_COLOR,_t.ZERO,_t.ONE);break;case yo:_t.blendFuncSeparate(_t.DST_COLOR,_t.ONE_MINUS_SRC_ALPHA,_t.ZERO,_t.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Jt);break}else switch(Jt){case wr:_t.blendFuncSeparate(_t.SRC_ALPHA,_t.ONE_MINUS_SRC_ALPHA,_t.ONE,_t.ONE_MINUS_SRC_ALPHA);break;case De:_t.blendFuncSeparate(_t.SRC_ALPHA,_t.ONE,_t.ONE,_t.ONE);break;case vo:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yo:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Jt);break}Vt=null,Bt=null,$t=null,Xt=null,qt.set(0,0,0),tn=0,Dt=Jt,kt=ci}return}if(mn=mn||Tn,dn=dn||Mn,Un=Un||Ln,Tn!==Lt||mn!==Wt)_t.blendEquationSeparate(Zt[Tn],Zt[mn]),Lt=Tn,Wt=mn;if(Mn!==Vt||Ln!==Bt||dn!==$t||Un!==Xt)_t.blendFuncSeparate(mi[Mn],mi[Ln],mi[dn],mi[Un]),Vt=Mn,Bt=Ln,$t=dn,Xt=Un;if(Kn.equals(qt)===!1||ui!==tn)_t.blendColor(Kn.r,Kn.g,Kn.b,ui),qt.copy(Kn),tn=ui;Dt=Jt,kt=!1}function Zn(Jt,Tn){Jt.side===E?On(_t.CULL_FACE):yn(_t.CULL_FACE);let Mn=Jt.side===B;if(Tn)Mn=!Mn;Nn(Mn),Jt.blending===wr&&Jt.transparent===!1?Qn(vs):Qn(Jt.blending,Jt.blendEquation,Jt.blendSrc,Jt.blendDst,Jt.blendEquationAlpha,Jt.blendSrcAlpha,Jt.blendDstAlpha,Jt.blendColor,Jt.blendAlpha,Jt.premultipliedAlpha),Et.setFunc(Jt.depthFunc),Et.setTest(Jt.depthTest),Et.setMask(Jt.depthWrite),bt.setMask(Jt.colorWrite);let Ln=Jt.stencilWrite;if(Tt.setTest(Ln),Ln)Tt.setMask(Jt.stencilWriteMask),Tt.setFunc(Jt.stencilFunc,Jt.stencilRef,Jt.stencilFuncMask),Tt.setOp(Jt.stencilFail,Jt.stencilZFail,Jt.stencilZPass);Vn(Jt.polygonOffset,Jt.polygonOffsetFactor,Jt.polygonOffsetUnits),Jt.alphaToCoverage===!0?yn(_t.SAMPLE_ALPHA_TO_COVERAGE):On(_t.SAMPLE_ALPHA_TO_COVERAGE)}function Nn(Jt){if(Ht!==Jt){if(Jt)_t.frontFace(_t.CW);else _t.frontFace(_t.CCW);Ht=Jt}}function gi(Jt){if(Jt!==hc){if(yn(_t.CULL_FACE),Jt!==Yt)if(Jt===_o)_t.cullFace(_t.BACK);else if(Jt===uc)_t.cullFace(_t.FRONT);else _t.cullFace(_t.FRONT_AND_BACK)}else On(_t.CULL_FACE);Yt=Jt}function kn(Jt){if(Jt!==rn){if(cn)_t.lineWidth(Jt);rn=Jt}}function Vn(Jt,Tn,Mn){if(Jt){if(yn(_t.POLYGON_OFFSET_FILL),ln!==Tn||sn!==Mn)_t.polygonOffset(Tn,Mn),ln=Tn,sn=Mn}else On(_t.POLYGON_OFFSET_FILL)}function Ri(Jt){if(Jt)yn(_t.SCISSOR_TEST);else On(_t.SCISSOR_TEST)}function Ai(Jt){if(Jt===void 0)Jt=_t.TEXTURE0+fn-1;if(En!==Jt)_t.activeTexture(Jt),En=Jt}function Mi(Jt,Tn,Mn){if(Mn===void 0)if(En===null)Mn=_t.TEXTURE0+fn-1;else Mn=En;let Ln=Cn[Mn];if(Ln===void 0)Ln={type:void 0,texture:void 0},Cn[Mn]=Ln;if(Ln.type!==Jt||Ln.texture!==Tn){if(En!==Mn)_t.activeTexture(Mn),En=Mn;_t.bindTexture(Jt,Tn||bn[Jt]),Ln.type=Jt,Ln.texture=Tn}}function Gt(){let Jt=Cn[En];if(Jt!==void 0&&Jt.type!==void 0)_t.bindTexture(Jt.type,null),Jt.type=void 0,Jt.texture=void 0}function Nt(){try{_t.compressedTexImage2D(...arguments)}catch(Jt){console.error("THREE.WebGLState:",Jt)}}function jt(){try{_t.compressedTexImage3D(...arguments)}catch(Jt){console.error("THREE.WebGLState:",Jt)}}function hn(){try{_t.texSubImage2D(...arguments)}catch(Jt){console.error("THREE.WebGLState:",Jt)}}function pn(){try{_t.texSubImage3D(...arguments)}catch(Jt){console.error("THREE.WebGLState:",Jt)}}function on(){try{_t.compressedTexSubImage2D(...arguments)}catch(Jt){console.error("THREE.WebGLState:",Jt)}}function Pn(){try{_t.compressedTexSubImage3D(...arguments)}catch(Jt){console.error("THREE.WebGLState:",Jt)}}function vn(){try{_t.texStorage2D(...arguments)}catch(Jt){console.error("THREE.WebGLState:",Jt)}}function Fn(){try{_t.texStorage3D(...arguments)}catch(Jt){console.error("THREE.WebGLState:",Jt)}}function Xn(){try{_t.texImage2D(...arguments)}catch(Jt){console.error("THREE.WebGLState:",Jt)}}function xn(){try{_t.texImage3D(...arguments)}catch(Jt){console.error("THREE.WebGLState:",Jt)}}function wn(Jt){if(yi.equals(Jt)===!1)_t.scissor(Jt.x,Jt.y,Jt.z,Jt.w),yi.copy(Jt)}function Bn(Jt){if(ri.equals(Jt)===!1)_t.viewport(Jt.x,Jt.y,Jt.z,Jt.w),ri.copy(Jt)}function zn(Jt,Tn){let Mn=Rt.get(Tn);if(Mn===void 0)Mn=new WeakMap,Rt.set(Tn,Mn);let Ln=Mn.get(Jt);if(Ln===void 0)Ln=_t.getUniformBlockIndex(Tn,Jt.name),Mn.set(Jt,Ln)}function Rn(Jt,Tn){let Ln=Rt.get(Tn).get(Jt);if(wt.get(Tn)!==Ln)_t.uniformBlockBinding(Tn,Ln,Jt.__bindingPointIndex),wt.set(Tn,Ln)}function ei(){_t.disable(_t.BLEND),_t.disable(_t.CULL_FACE),_t.disable(_t.DEPTH_TEST),_t.disable(_t.POLYGON_OFFSET_FILL),_t.disable(_t.SCISSOR_TEST),_t.disable(_t.STENCIL_TEST),_t.disable(_t.SAMPLE_ALPHA_TO_COVERAGE),_t.blendEquation(_t.FUNC_ADD),_t.blendFunc(_t.ONE,_t.ZERO),_t.blendFuncSeparate(_t.ONE,_t.ZERO,_t.ONE,_t.ZERO),_t.blendColor(0,0,0,0),_t.colorMask(!0,!0,!0,!0),_t.clearColor(0,0,0,0),_t.depthMask(!0),_t.depthFunc(_t.LESS),Et.setReversed(!1),_t.clearDepth(1),_t.stencilMask(4294967295),_t.stencilFunc(_t.ALWAYS,0,4294967295),_t.stencilOp(_t.KEEP,_t.KEEP,_t.KEEP),_t.clearStencil(0),_t.cullFace(_t.BACK),_t.frontFace(_t.CCW),_t.polygonOffset(0,0),_t.activeTexture(_t.TEXTURE0),_t.bindFramebuffer(_t.FRAMEBUFFER,null),_t.bindFramebuffer(_t.DRAW_FRAMEBUFFER,null),_t.bindFramebuffer(_t.READ_FRAMEBUFFER,null),_t.useProgram(null),_t.lineWidth(1),_t.scissor(0,0,_t.canvas.width,_t.canvas.height),_t.viewport(0,0,_t.canvas.width,_t.canvas.height),Ct={},En=null,Cn={},It={},Pt=new WeakMap,Ut=[],Ot=null,zt=!1,Dt=null,Lt=null,Vt=null,Bt=null,Wt=null,$t=null,Xt=null,qt=new n(0,0,0),tn=0,kt=!1,Ht=null,Yt=null,rn=null,ln=null,sn=null,yi.set(0,0,_t.canvas.width,_t.canvas.height),ri.set(0,0,_t.canvas.width,_t.canvas.height),bt.reset(),Et.reset(),Tt.reset()}return{buffers:{color:bt,depth:Et,stencil:Tt},enable:yn,disable:On,bindFramebuffer:Jn,drawBuffers:$n,useProgram:Ti,setBlending:Qn,setMaterial:Zn,setFlipSided:Nn,setCullFace:gi,setLineWidth:kn,setPolygonOffset:Vn,setScissorTest:Ri,activeTexture:Ai,bindTexture:Mi,unbindTexture:Gt,compressedTexImage2D:Nt,compressedTexImage3D:jt,texImage2D:Xn,texImage3D:xn,updateUBOMapping:zn,uniformBlockBinding:Rn,texStorage2D:vn,texStorage3D:Fn,texSubImage2D:hn,texSubImage3D:pn,compressedTexSubImage2D:on,compressedTexSubImage3D:Pn,scissor:wn,viewport:Bn,reset:ei}}function bg(_t,xt,vt,Mt,St,bt,Et){let Tt=xt.has("WEBGL_multisampled_render_to_texture")?xt.get("WEBGL_multisampled_render_to_texture"):null,wt=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),Rt=new o,Ct=new WeakMap,It,Pt=new WeakMap,Ut=!1;try{Ut=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(Gt){}function Ot(Gt,Nt){return Ut?new OffscreenCanvas(Gt,Nt):sr("canvas")}function zt(Gt,Nt,jt){let hn=1,pn=Mi(Gt);if(pn.width>jt||pn.height>jt)hn=jt/Math.max(pn.width,pn.height);if(hn<1)if(typeof HTMLImageElement<"u"&&Gt instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Gt instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Gt instanceof ImageBitmap||typeof VideoFrame<"u"&&Gt instanceof VideoFrame){let on=Math.floor(hn*pn.width),Pn=Math.floor(hn*pn.height);if(It===void 0)It=Ot(on,Pn);let vn=Nt?Ot(on,Pn):It;return vn.width=on,vn.height=Pn,vn.getContext("2d").drawImage(Gt,0,0,on,Pn),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pn.width+"x"+pn.height+") to ("+on+"x"+Pn+")."),vn}else{if("data"in Gt)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pn.width+"x"+pn.height+").");return Gt}return Gt}function Dt(Gt){return Gt.generateMipmaps}function Lt(Gt){_t.generateMipmap(Gt)}function Vt(Gt){if(Gt.isWebGLCubeRenderTarget)return _t.TEXTURE_CUBE_MAP;if(Gt.isWebGL3DRenderTarget)return _t.TEXTURE_3D;if(Gt.isWebGLArrayRenderTarget||Gt.isCompressedArrayTexture)return _t.TEXTURE_2D_ARRAY;return _t.TEXTURE_2D}function Bt(Gt,Nt,jt,hn,pn=!1){if(Gt!==null){if(_t[Gt]!==void 0)return _t[Gt];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Gt+"'")}let on=Nt;if(Nt===_t.RED){if(jt===_t.FLOAT)on=_t.R32F;if(jt===_t.HALF_FLOAT)on=_t.R16F;if(jt===_t.UNSIGNED_BYTE)on=_t.R8}if(Nt===_t.RED_INTEGER){if(jt===_t.UNSIGNED_BYTE)on=_t.R8UI;if(jt===_t.UNSIGNED_SHORT)on=_t.R16UI;if(jt===_t.UNSIGNED_INT)on=_t.R32UI;if(jt===_t.BYTE)on=_t.R8I;if(jt===_t.SHORT)on=_t.R16I;if(jt===_t.INT)on=_t.R32I}if(Nt===_t.RG){if(jt===_t.FLOAT)on=_t.RG32F;if(jt===_t.HALF_FLOAT)on=_t.RG16F;if(jt===_t.UNSIGNED_BYTE)on=_t.RG8}if(Nt===_t.RG_INTEGER){if(jt===_t.UNSIGNED_BYTE)on=_t.RG8UI;if(jt===_t.UNSIGNED_SHORT)on=_t.RG16UI;if(jt===_t.UNSIGNED_INT)on=_t.RG32UI;if(jt===_t.BYTE)on=_t.RG8I;if(jt===_t.SHORT)on=_t.RG16I;if(jt===_t.INT)on=_t.RG32I}if(Nt===_t.RGB_INTEGER){if(jt===_t.UNSIGNED_BYTE)on=_t.RGB8UI;if(jt===_t.UNSIGNED_SHORT)on=_t.RGB16UI;if(jt===_t.UNSIGNED_INT)on=_t.RGB32UI;if(jt===_t.BYTE)on=_t.RGB8I;if(jt===_t.SHORT)on=_t.RGB16I;if(jt===_t.INT)on=_t.RGB32I}if(Nt===_t.RGBA_INTEGER){if(jt===_t.UNSIGNED_BYTE)on=_t.RGBA8UI;if(jt===_t.UNSIGNED_SHORT)on=_t.RGBA16UI;if(jt===_t.UNSIGNED_INT)on=_t.RGBA32UI;if(jt===_t.BYTE)on=_t.RGBA8I;if(jt===_t.SHORT)on=_t.RGBA16I;if(jt===_t.INT)on=_t.RGBA32I}if(Nt===_t.RGB){if(jt===_t.UNSIGNED_INT_5_9_9_9_REV)on=_t.RGB9_E5;if(jt===_t.UNSIGNED_INT_10F_11F_11F_REV)on=_t.R11F_G11F_B10F}if(Nt===_t.RGBA){let Pn=pn?Ho:l.getTransfer(hn);if(jt===_t.FLOAT)on=_t.RGBA32F;if(jt===_t.HALF_FLOAT)on=_t.RGBA16F;if(jt===_t.UNSIGNED_BYTE)on=Pn===fi?_t.SRGB8_ALPHA8:_t.RGBA8;if(jt===_t.UNSIGNED_SHORT_4_4_4_4)on=_t.RGBA4;if(jt===_t.UNSIGNED_SHORT_5_5_5_1)on=_t.RGB5_A1}if(on===_t.R16F||on===_t.R32F||on===_t.RG16F||on===_t.RG32F||on===_t.RGBA16F||on===_t.RGBA32F)xt.get("EXT_color_buffer_float");return on}function Wt(Gt,Nt){let jt;if(Gt){if(Nt===null||Nt===lr||Nt===cr)jt=_t.DEPTH24_STENCIL8;else if(Nt===C)jt=_t.DEPTH32F_STENCIL8;else if(Nt===Ir)jt=_t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(Nt===null||Nt===lr||Nt===cr)jt=_t.DEPTH_COMPONENT24;else if(Nt===C)jt=_t.DEPTH_COMPONENT32F;else if(Nt===Ir)jt=_t.DEPTH_COMPONENT16;return jt}function $t(Gt,Nt){if(Dt(Gt)===!0||Gt.isFramebufferTexture&&Gt.minFilter!==L&&Gt.minFilter!==w)return Math.log2(Math.max(Nt.width,Nt.height))+1;else if(Gt.mipmaps!==void 0&&Gt.mipmaps.length>0)return Gt.mipmaps.length;else if(Gt.isCompressedTexture&&Array.isArray(Gt.image))return Nt.mipmaps.length;else return 1}function Xt(Gt){let Nt=Gt.target;if(Nt.removeEventListener("dispose",Xt),tn(Nt),Nt.isVideoTexture)Ct.delete(Nt)}function qt(Gt){let Nt=Gt.target;Nt.removeEventListener("dispose",qt),Ht(Nt)}function tn(Gt){let Nt=Mt.get(Gt);if(Nt.__webglInit===void 0)return;let jt=Gt.source,hn=Pt.get(jt);if(hn){let pn=hn[Nt.__cacheKey];if(pn.usedTimes--,pn.usedTimes===0)kt(Gt);if(Object.keys(hn).length===0)Pt.delete(jt)}Mt.remove(Gt)}function kt(Gt){let Nt=Mt.get(Gt);_t.deleteTexture(Nt.__webglTexture);let jt=Gt.source,hn=Pt.get(jt);delete hn[Nt.__cacheKey],Et.memory.textures--}function Ht(Gt){let Nt=Mt.get(Gt);if(Gt.depthTexture)Gt.depthTexture.dispose(),Mt.remove(Gt.depthTexture);if(Gt.isWebGLCubeRenderTarget)for(let hn=0;hn<6;hn++){if(Array.isArray(Nt.__webglFramebuffer[hn]))for(let pn=0;pn<Nt.__webglFramebuffer[hn].length;pn++)_t.deleteFramebuffer(Nt.__webglFramebuffer[hn][pn]);else _t.deleteFramebuffer(Nt.__webglFramebuffer[hn]);if(Nt.__webglDepthbuffer)_t.deleteRenderbuffer(Nt.__webglDepthbuffer[hn])}else{if(Array.isArray(Nt.__webglFramebuffer))for(let hn=0;hn<Nt.__webglFramebuffer.length;hn++)_t.deleteFramebuffer(Nt.__webglFramebuffer[hn]);else _t.deleteFramebuffer(Nt.__webglFramebuffer);if(Nt.__webglDepthbuffer)_t.deleteRenderbuffer(Nt.__webglDepthbuffer);if(Nt.__webglMultisampledFramebuffer)_t.deleteFramebuffer(Nt.__webglMultisampledFramebuffer);if(Nt.__webglColorRenderbuffer){for(let hn=0;hn<Nt.__webglColorRenderbuffer.length;hn++)if(Nt.__webglColorRenderbuffer[hn])_t.deleteRenderbuffer(Nt.__webglColorRenderbuffer[hn])}if(Nt.__webglDepthRenderbuffer)_t.deleteRenderbuffer(Nt.__webglDepthRenderbuffer)}let jt=Gt.textures;for(let hn=0,pn=jt.length;hn<pn;hn++){let on=Mt.get(jt[hn]);if(on.__webglTexture)_t.deleteTexture(on.__webglTexture),Et.memory.textures--;Mt.remove(jt[hn])}Mt.remove(Gt)}let Yt=0;function rn(){Yt=0}function ln(){let Gt=Yt;if(Gt>=St.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+Gt+" texture units while this GPU supports only "+St.maxTextures);return Yt+=1,Gt}function sn(Gt){let Nt=[];return Nt.push(Gt.wrapS),Nt.push(Gt.wrapT),Nt.push(Gt.wrapR||0),Nt.push(Gt.magFilter),Nt.push(Gt.minFilter),Nt.push(Gt.anisotropy),Nt.push(Gt.internalFormat),Nt.push(Gt.format),Nt.push(Gt.type),Nt.push(Gt.generateMipmaps),Nt.push(Gt.premultiplyAlpha),Nt.push(Gt.flipY),Nt.push(Gt.unpackAlignment),Nt.push(Gt.colorSpace),Nt.join()}function fn(Gt,Nt){let jt=Mt.get(Gt);if(Gt.isVideoTexture)Ri(Gt);if(Gt.isRenderTargetTexture===!1&&Gt.isExternalTexture!==!0&&Gt.version>0&&jt.__version!==Gt.version){let hn=Gt.image;if(hn===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(hn.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{bn(jt,Gt,Nt);return}}else if(Gt.isExternalTexture)jt.__webglTexture=Gt.sourceTexture?Gt.sourceTexture:null;vt.bindTexture(_t.TEXTURE_2D,jt.__webglTexture,_t.TEXTURE0+Nt)}function cn(Gt,Nt){let jt=Mt.get(Gt);if(Gt.isRenderTargetTexture===!1&&Gt.version>0&&jt.__version!==Gt.version){bn(jt,Gt,Nt);return}vt.bindTexture(_t.TEXTURE_2D_ARRAY,jt.__webglTexture,_t.TEXTURE0+Nt)}function gn(Gt,Nt){let jt=Mt.get(Gt);if(Gt.isRenderTargetTexture===!1&&Gt.version>0&&jt.__version!==Gt.version){bn(jt,Gt,Nt);return}vt.bindTexture(_t.TEXTURE_3D,jt.__webglTexture,_t.TEXTURE0+Nt)}function an(Gt,Nt){let jt=Mt.get(Gt);if(Gt.version>0&&jt.__version!==Gt.version){yn(jt,Gt,Nt);return}vt.bindTexture(_t.TEXTURE_CUBE_MAP,jt.__webglTexture,_t.TEXTURE0+Nt)}let En={[q]:_t.REPEAT,[tt]:_t.CLAMP_TO_EDGE,[nt]:_t.MIRRORED_REPEAT},Cn={[L]:_t.NEAREST,[le]:_t.NEAREST_MIPMAP_NEAREST,[ce]:_t.NEAREST_MIPMAP_LINEAR,[w]:_t.LINEAR,[we]:_t.LINEAR_MIPMAP_NEAREST,[N]:_t.LINEAR_MIPMAP_LINEAR},Yn={[Yc]:_t.NEVER,[jc]:_t.ALWAYS,[Zc]:_t.LESS,[Go]:_t.LEQUAL,[Jc]:_t.EQUAL,[Qc]:_t.GEQUAL,[$c]:_t.GREATER,[Kc]:_t.NOTEQUAL};function si(Gt,Nt){if(Nt.type===C&&xt.has("OES_texture_float_linear")===!1&&(Nt.magFilter===w||Nt.magFilter===we||Nt.magFilter===ce||Nt.magFilter===N||Nt.minFilter===w||Nt.minFilter===we||Nt.minFilter===ce||Nt.minFilter===N))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(_t.texParameteri(Gt,_t.TEXTURE_WRAP_S,En[Nt.wrapS]),_t.texParameteri(Gt,_t.TEXTURE_WRAP_T,En[Nt.wrapT]),Gt===_t.TEXTURE_3D||Gt===_t.TEXTURE_2D_ARRAY)_t.texParameteri(Gt,_t.TEXTURE_WRAP_R,En[Nt.wrapR]);if(_t.texParameteri(Gt,_t.TEXTURE_MAG_FILTER,Cn[Nt.magFilter]),_t.texParameteri(Gt,_t.TEXTURE_MIN_FILTER,Cn[Nt.minFilter]),Nt.compareFunction)_t.texParameteri(Gt,_t.TEXTURE_COMPARE_MODE,_t.COMPARE_REF_TO_TEXTURE),_t.texParameteri(Gt,_t.TEXTURE_COMPARE_FUNC,Yn[Nt.compareFunction]);if(xt.has("EXT_texture_filter_anisotropic")===!0){if(Nt.magFilter===L)return;if(Nt.minFilter!==ce&&Nt.minFilter!==N)return;if(Nt.type===C&&xt.has("OES_texture_float_linear")===!1)return;if(Nt.anisotropy>1||Mt.get(Nt).__currentAnisotropy){let jt=xt.get("EXT_texture_filter_anisotropic");_t.texParameterf(Gt,jt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(Nt.anisotropy,St.getMaxAnisotropy())),Mt.get(Nt).__currentAnisotropy=Nt.anisotropy}}}function yi(Gt,Nt){let jt=!1;if(Gt.__webglInit===void 0)Gt.__webglInit=!0,Nt.addEventListener("dispose",Xt);let hn=Nt.source,pn=Pt.get(hn);if(pn===void 0)pn={},Pt.set(hn,pn);let on=sn(Nt);if(on!==Gt.__cacheKey){if(pn[on]===void 0)pn[on]={texture:_t.createTexture(),usedTimes:0},Et.memory.textures++,jt=!0;pn[on].usedTimes++;let Pn=pn[Gt.__cacheKey];if(Pn!==void 0){if(pn[Gt.__cacheKey].usedTimes--,Pn.usedTimes===0)kt(Nt)}Gt.__cacheKey=on,Gt.__webglTexture=pn[on].texture}return jt}function ri(Gt,Nt,jt){return Math.floor(Math.floor(Gt/jt)/Nt)}function un(Gt,Nt,jt,hn){let on=Gt.updateRanges;if(on.length===0)vt.texSubImage2D(_t.TEXTURE_2D,0,0,0,Nt.width,Nt.height,jt,hn,Nt.data);else{on.sort((xn,wn)=>xn.start-wn.start);let Pn=0;for(let xn=1;xn<on.length;xn++){let wn=on[Pn],Bn=on[xn],zn=wn.start+wn.count,Rn=ri(Bn.start,Nt.width,4),ei=ri(wn.start,Nt.width,4);if(Bn.start<=zn+1&&Rn===ei&&ri(Bn.start+Bn.count-1,Nt.width,4)===Rn)wn.count=Math.max(wn.count,Bn.start+Bn.count-wn.start);else++Pn,on[Pn]=Bn}on.length=Pn+1;let vn=_t.getParameter(_t.UNPACK_ROW_LENGTH),Fn=_t.getParameter(_t.UNPACK_SKIP_PIXELS),Xn=_t.getParameter(_t.UNPACK_SKIP_ROWS);_t.pixelStorei(_t.UNPACK_ROW_LENGTH,Nt.width);for(let xn=0,wn=on.length;xn<wn;xn++){let Bn=on[xn],zn=Math.floor(Bn.start/4),Rn=Math.ceil(Bn.count/4),ei=zn%Nt.width,Jt=Math.floor(zn/Nt.width),Tn=Rn,Mn=1;_t.pixelStorei(_t.UNPACK_SKIP_PIXELS,ei),_t.pixelStorei(_t.UNPACK_SKIP_ROWS,Jt),vt.texSubImage2D(_t.TEXTURE_2D,0,ei,Jt,Tn,1,jt,hn,Nt.data)}Gt.clearUpdateRanges(),_t.pixelStorei(_t.UNPACK_ROW_LENGTH,vn),_t.pixelStorei(_t.UNPACK_SKIP_PIXELS,Fn),_t.pixelStorei(_t.UNPACK_SKIP_ROWS,Xn)}}function bn(Gt,Nt,jt){let hn=_t.TEXTURE_2D;if(Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)hn=_t.TEXTURE_2D_ARRAY;if(Nt.isData3DTexture)hn=_t.TEXTURE_3D;let pn=yi(Gt,Nt),on=Nt.source;vt.bindTexture(hn,Gt.__webglTexture,_t.TEXTURE0+jt);let Pn=Mt.get(on);if(on.version!==Pn.__version||pn===!0){vt.activeTexture(_t.TEXTURE0+jt);let vn=l.getPrimaries(l.workingColorSpace),Fn=Nt.colorSpace===Y?null:l.getPrimaries(Nt.colorSpace),Xn=Nt.colorSpace===Y||vn===Fn?_t.NONE:_t.BROWSER_DEFAULT_WEBGL;_t.pixelStorei(_t.UNPACK_FLIP_Y_WEBGL,Nt.flipY),_t.pixelStorei(_t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Nt.premultiplyAlpha),_t.pixelStorei(_t.UNPACK_ALIGNMENT,Nt.unpackAlignment),_t.pixelStorei(_t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xn);let xn=zt(Nt.image,!1,St.maxTextureSize);xn=Ai(Nt,xn);let wn=bt.convert(Nt.format,Nt.colorSpace),Bn=bt.convert(Nt.type),zn=Bt(Nt.internalFormat,wn,Bn,Nt.colorSpace,Nt.isVideoTexture);si(hn,Nt);let Rn,ei=Nt.mipmaps,Jt=Nt.isVideoTexture!==!0,Tn=Pn.__version===void 0||pn===!0,Mn=on.dataReady,Ln=$t(Nt,xn);if(Nt.isDepthTexture){if(zn=Wt(Nt.format===Pr,Nt.type),Tn)if(Jt)vt.texStorage2D(_t.TEXTURE_2D,1,zn,xn.width,xn.height);else vt.texImage2D(_t.TEXTURE_2D,0,zn,xn.width,xn.height,0,wn,Bn,null)}else if(Nt.isDataTexture)if(ei.length>0){if(Jt&&Tn)vt.texStorage2D(_t.TEXTURE_2D,Ln,zn,ei[0].width,ei[0].height);for(let mn=0,dn=ei.length;mn<dn;mn++)if(Rn=ei[mn],Jt){if(Mn)vt.texSubImage2D(_t.TEXTURE_2D,mn,0,0,Rn.width,Rn.height,wn,Bn,Rn.data)}else vt.texImage2D(_t.TEXTURE_2D,mn,zn,Rn.width,Rn.height,0,wn,Bn,Rn.data);Nt.generateMipmaps=!1}else if(Jt){if(Tn)vt.texStorage2D(_t.TEXTURE_2D,Ln,zn,xn.width,xn.height);if(Mn)un(Nt,xn,wn,Bn)}else vt.texImage2D(_t.TEXTURE_2D,0,zn,xn.width,xn.height,0,wn,Bn,xn.data);else if(Nt.isCompressedTexture)if(Nt.isCompressedArrayTexture){if(Jt&&Tn)vt.texStorage3D(_t.TEXTURE_2D_ARRAY,Ln,zn,ei[0].width,ei[0].height,xn.depth);for(let mn=0,dn=ei.length;mn<dn;mn++)if(Rn=ei[mn],Nt.format!==I)if(wn!==null)if(Jt){if(Mn)if(Nt.layerUpdates.size>0){let Un=cl(Rn.width,Rn.height,Nt.format,Nt.type);for(let Kn of Nt.layerUpdates){let ui=Rn.data.subarray(Kn*Un/Rn.data.BYTES_PER_ELEMENT,(Kn+1)*Un/Rn.data.BYTES_PER_ELEMENT);vt.compressedTexSubImage3D(_t.TEXTURE_2D_ARRAY,mn,0,0,Kn,Rn.width,Rn.height,1,wn,ui)}Nt.clearLayerUpdates()}else vt.compressedTexSubImage3D(_t.TEXTURE_2D_ARRAY,mn,0,0,0,Rn.width,Rn.height,xn.depth,wn,Rn.data)}else vt.compressedTexImage3D(_t.TEXTURE_2D_ARRAY,mn,zn,Rn.width,Rn.height,xn.depth,0,Rn.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Jt){if(Mn)vt.texSubImage3D(_t.TEXTURE_2D_ARRAY,mn,0,0,0,Rn.width,Rn.height,xn.depth,wn,Bn,Rn.data)}else vt.texImage3D(_t.TEXTURE_2D_ARRAY,mn,zn,Rn.width,Rn.height,xn.depth,0,wn,Bn,Rn.data)}else{if(Jt&&Tn)vt.texStorage2D(_t.TEXTURE_2D,Ln,zn,ei[0].width,ei[0].height);for(let mn=0,dn=ei.length;mn<dn;mn++)if(Rn=ei[mn],Nt.format!==I)if(wn!==null)if(Jt){if(Mn)vt.compressedTexSubImage2D(_t.TEXTURE_2D,mn,0,0,Rn.width,Rn.height,wn,Rn.data)}else vt.compressedTexImage2D(_t.TEXTURE_2D,mn,zn,Rn.width,Rn.height,0,Rn.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Jt){if(Mn)vt.texSubImage2D(_t.TEXTURE_2D,mn,0,0,Rn.width,Rn.height,wn,Bn,Rn.data)}else vt.texImage2D(_t.TEXTURE_2D,mn,zn,Rn.width,Rn.height,0,wn,Bn,Rn.data)}else if(Nt.isDataArrayTexture)if(Jt){if(Tn)vt.texStorage3D(_t.TEXTURE_2D_ARRAY,Ln,zn,xn.width,xn.height,xn.depth);if(Mn)if(Nt.layerUpdates.size>0){let mn=cl(xn.width,xn.height,Nt.format,Nt.type);for(let dn of Nt.layerUpdates){let Un=xn.data.subarray(dn*mn/xn.data.BYTES_PER_ELEMENT,(dn+1)*mn/xn.data.BYTES_PER_ELEMENT);vt.texSubImage3D(_t.TEXTURE_2D_ARRAY,0,0,0,dn,xn.width,xn.height,1,wn,Bn,Un)}Nt.clearLayerUpdates()}else vt.texSubImage3D(_t.TEXTURE_2D_ARRAY,0,0,0,0,xn.width,xn.height,xn.depth,wn,Bn,xn.data)}else vt.texImage3D(_t.TEXTURE_2D_ARRAY,0,zn,xn.width,xn.height,xn.depth,0,wn,Bn,xn.data);else if(Nt.isData3DTexture)if(Jt){if(Tn)vt.texStorage3D(_t.TEXTURE_3D,Ln,zn,xn.width,xn.height,xn.depth);if(Mn)vt.texSubImage3D(_t.TEXTURE_3D,0,0,0,0,xn.width,xn.height,xn.depth,wn,Bn,xn.data)}else vt.texImage3D(_t.TEXTURE_3D,0,zn,xn.width,xn.height,xn.depth,0,wn,Bn,xn.data);else if(Nt.isFramebufferTexture){if(Tn)if(Jt)vt.texStorage2D(_t.TEXTURE_2D,Ln,zn,xn.width,xn.height);else{let mn=xn.width,dn=xn.height;for(let Un=0;Un<Ln;Un++)vt.texImage2D(_t.TEXTURE_2D,Un,zn,mn,dn,0,wn,Bn,null),mn>>=1,dn>>=1}}else if(ei.length>0){if(Jt&&Tn){let mn=Mi(ei[0]);vt.texStorage2D(_t.TEXTURE_2D,Ln,zn,mn.width,mn.height)}for(let mn=0,dn=ei.length;mn<dn;mn++)if(Rn=ei[mn],Jt){if(Mn)vt.texSubImage2D(_t.TEXTURE_2D,mn,0,0,wn,Bn,Rn)}else vt.texImage2D(_t.TEXTURE_2D,mn,zn,wn,Bn,Rn);Nt.generateMipmaps=!1}else if(Jt){if(Tn){let mn=Mi(xn);vt.texStorage2D(_t.TEXTURE_2D,Ln,zn,mn.width,mn.height)}if(Mn)vt.texSubImage2D(_t.TEXTURE_2D,0,0,0,wn,Bn,xn)}else vt.texImage2D(_t.TEXTURE_2D,0,zn,wn,Bn,xn);if(Dt(Nt))Lt(hn);if(Pn.__version=on.version,Nt.onUpdate)Nt.onUpdate(Nt)}Gt.__version=Nt.version}function yn(Gt,Nt,jt){if(Nt.image.length!==6)return;let hn=yi(Gt,Nt),pn=Nt.source;vt.bindTexture(_t.TEXTURE_CUBE_MAP,Gt.__webglTexture,_t.TEXTURE0+jt);let on=Mt.get(pn);if(pn.version!==on.__version||hn===!0){vt.activeTexture(_t.TEXTURE0+jt);let Pn=l.getPrimaries(l.workingColorSpace),vn=Nt.colorSpace===Y?null:l.getPrimaries(Nt.colorSpace),Fn=Nt.colorSpace===Y||Pn===vn?_t.NONE:_t.BROWSER_DEFAULT_WEBGL;_t.pixelStorei(_t.UNPACK_FLIP_Y_WEBGL,Nt.flipY),_t.pixelStorei(_t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Nt.premultiplyAlpha),_t.pixelStorei(_t.UNPACK_ALIGNMENT,Nt.unpackAlignment),_t.pixelStorei(_t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fn);let Xn=Nt.isCompressedTexture||Nt.image[0].isCompressedTexture,xn=Nt.image[0]&&Nt.image[0].isDataTexture,wn=[];for(let dn=0;dn<6;dn++){if(!Xn&&!xn)wn[dn]=zt(Nt.image[dn],!0,St.maxCubemapSize);else wn[dn]=xn?Nt.image[dn].image:Nt.image[dn];wn[dn]=Ai(Nt,wn[dn])}let Bn=wn[0],zn=bt.convert(Nt.format,Nt.colorSpace),Rn=bt.convert(Nt.type),ei=Bt(Nt.internalFormat,zn,Rn,Nt.colorSpace),Jt=Nt.isVideoTexture!==!0,Tn=on.__version===void 0||hn===!0,Mn=pn.dataReady,Ln=$t(Nt,Bn);si(_t.TEXTURE_CUBE_MAP,Nt);let mn;if(Xn){if(Jt&&Tn)vt.texStorage2D(_t.TEXTURE_CUBE_MAP,Ln,ei,Bn.width,Bn.height);for(let dn=0;dn<6;dn++){mn=wn[dn].mipmaps;for(let Un=0;Un<mn.length;Un++){let Kn=mn[Un];if(Nt.format!==I)if(zn!==null)if(Jt){if(Mn)vt.compressedTexSubImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X+dn,Un,0,0,Kn.width,Kn.height,zn,Kn.data)}else vt.compressedTexImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X+dn,Un,ei,Kn.width,Kn.height,0,Kn.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Jt){if(Mn)vt.texSubImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X+dn,Un,0,0,Kn.width,Kn.height,zn,Rn,Kn.data)}else vt.texImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X+dn,Un,ei,Kn.width,Kn.height,0,zn,Rn,Kn.data)}}}else{if(mn=Nt.mipmaps,Jt&&Tn){if(mn.length>0)Ln++;let dn=Mi(wn[0]);vt.texStorage2D(_t.TEXTURE_CUBE_MAP,Ln,ei,dn.width,dn.height)}for(let dn=0;dn<6;dn++)if(xn){if(Jt){if(Mn)vt.texSubImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X+dn,0,0,0,wn[dn].width,wn[dn].height,zn,Rn,wn[dn].data)}else vt.texImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X+dn,0,ei,wn[dn].width,wn[dn].height,0,zn,Rn,wn[dn].data);for(let Un=0;Un<mn.length;Un++){let ui=mn[Un].image[dn].image;if(Jt){if(Mn)vt.texSubImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X+dn,Un+1,0,0,ui.width,ui.height,zn,Rn,ui.data)}else vt.texImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X+dn,Un+1,ei,ui.width,ui.height,0,zn,Rn,ui.data)}}else{if(Jt){if(Mn)vt.texSubImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X+dn,0,0,0,zn,Rn,wn[dn])}else vt.texImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X+dn,0,ei,zn,Rn,wn[dn]);for(let Un=0;Un<mn.length;Un++){let Kn=mn[Un];if(Jt){if(Mn)vt.texSubImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X+dn,Un+1,0,0,zn,Rn,Kn.image[dn])}else vt.texImage2D(_t.TEXTURE_CUBE_MAP_POSITIVE_X+dn,Un+1,ei,zn,Rn,Kn.image[dn])}}}if(Dt(Nt))Lt(_t.TEXTURE_CUBE_MAP);if(on.__version=pn.version,Nt.onUpdate)Nt.onUpdate(Nt)}Gt.__version=Nt.version}function On(Gt,Nt,jt,hn,pn,on){let Pn=bt.convert(jt.format,jt.colorSpace),vn=bt.convert(jt.type),Fn=Bt(jt.internalFormat,Pn,vn,jt.colorSpace),Xn=Mt.get(Nt),xn=Mt.get(jt);if(xn.__renderTarget=Nt,!Xn.__hasExternalTextures){let wn=Math.max(1,Nt.width>>on),Bn=Math.max(1,Nt.height>>on);if(pn===_t.TEXTURE_3D||pn===_t.TEXTURE_2D_ARRAY)vt.texImage3D(pn,on,Fn,wn,Bn,Nt.depth,0,Pn,vn,null);else vt.texImage2D(pn,on,Fn,wn,Bn,0,Pn,vn,null)}if(vt.bindFramebuffer(_t.FRAMEBUFFER,Gt),Vn(Nt))Tt.framebufferTexture2DMultisampleEXT(_t.FRAMEBUFFER,hn,pn,xn.__webglTexture,0,kn(Nt));else if(pn===_t.TEXTURE_2D||pn>=_t.TEXTURE_CUBE_MAP_POSITIVE_X&&pn<=_t.TEXTURE_CUBE_MAP_NEGATIVE_Z)_t.framebufferTexture2D(_t.FRAMEBUFFER,hn,pn,xn.__webglTexture,on);vt.bindFramebuffer(_t.FRAMEBUFFER,null)}function Jn(Gt,Nt,jt){if(_t.bindRenderbuffer(_t.RENDERBUFFER,Gt),Nt.depthBuffer){let hn=Nt.depthTexture,pn=hn&&hn.isDepthTexture?hn.type:null,on=Wt(Nt.stencilBuffer,pn),Pn=Nt.stencilBuffer?_t.DEPTH_STENCIL_ATTACHMENT:_t.DEPTH_ATTACHMENT,vn=kn(Nt);if(Vn(Nt))Tt.renderbufferStorageMultisampleEXT(_t.RENDERBUFFER,vn,on,Nt.width,Nt.height);else if(jt)_t.renderbufferStorageMultisample(_t.RENDERBUFFER,vn,on,Nt.width,Nt.height);else _t.renderbufferStorage(_t.RENDERBUFFER,on,Nt.width,Nt.height);_t.framebufferRenderbuffer(_t.FRAMEBUFFER,Pn,_t.RENDERBUFFER,Gt)}else{let hn=Nt.textures;for(let pn=0;pn<hn.length;pn++){let on=hn[pn],Pn=bt.convert(on.format,on.colorSpace),vn=bt.convert(on.type),Fn=Bt(on.internalFormat,Pn,vn,on.colorSpace),Xn=kn(Nt);if(jt&&Vn(Nt)===!1)_t.renderbufferStorageMultisample(_t.RENDERBUFFER,Xn,Fn,Nt.width,Nt.height);else if(Vn(Nt))Tt.renderbufferStorageMultisampleEXT(_t.RENDERBUFFER,Xn,Fn,Nt.width,Nt.height);else _t.renderbufferStorage(_t.RENDERBUFFER,Fn,Nt.width,Nt.height)}}_t.bindRenderbuffer(_t.RENDERBUFFER,null)}function $n(Gt,Nt){if(Nt&&Nt.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(vt.bindFramebuffer(_t.FRAMEBUFFER,Gt),!(Nt.depthTexture&&Nt.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let hn=Mt.get(Nt.depthTexture);if(hn.__renderTarget=Nt,!hn.__webglTexture||Nt.depthTexture.image.width!==Nt.width||Nt.depthTexture.image.height!==Nt.height)Nt.depthTexture.image.width=Nt.width,Nt.depthTexture.image.height=Nt.height,Nt.depthTexture.needsUpdate=!0;fn(Nt.depthTexture,0);let pn=hn.__webglTexture,on=kn(Nt);if(Nt.depthTexture.format===Ea)if(Vn(Nt))Tt.framebufferTexture2DMultisampleEXT(_t.FRAMEBUFFER,_t.DEPTH_ATTACHMENT,_t.TEXTURE_2D,pn,0,on);else _t.framebufferTexture2D(_t.FRAMEBUFFER,_t.DEPTH_ATTACHMENT,_t.TEXTURE_2D,pn,0);else if(Nt.depthTexture.format===Pr)if(Vn(Nt))Tt.framebufferTexture2DMultisampleEXT(_t.FRAMEBUFFER,_t.DEPTH_STENCIL_ATTACHMENT,_t.TEXTURE_2D,pn,0,on);else _t.framebufferTexture2D(_t.FRAMEBUFFER,_t.DEPTH_STENCIL_ATTACHMENT,_t.TEXTURE_2D,pn,0);else throw Error("Unknown depthTexture format")}function Ti(Gt){let Nt=Mt.get(Gt),jt=Gt.isWebGLCubeRenderTarget===!0;if(Nt.__boundDepthTexture!==Gt.depthTexture){let hn=Gt.depthTexture;if(Nt.__depthDisposeCallback)Nt.__depthDisposeCallback();if(hn){let pn=()=>{delete Nt.__boundDepthTexture,delete Nt.__depthDisposeCallback,hn.removeEventListener("dispose",pn)};hn.addEventListener("dispose",pn),Nt.__depthDisposeCallback=pn}Nt.__boundDepthTexture=hn}if(Gt.depthTexture&&!Nt.__autoAllocateDepthBuffer){if(jt)throw Error("target.depthTexture not supported in Cube render targets");let hn=Gt.texture.mipmaps;if(hn&&hn.length>0)$n(Nt.__webglFramebuffer[0],Gt);else $n(Nt.__webglFramebuffer,Gt)}else if(jt){Nt.__webglDepthbuffer=[];for(let hn=0;hn<6;hn++)if(vt.bindFramebuffer(_t.FRAMEBUFFER,Nt.__webglFramebuffer[hn]),Nt.__webglDepthbuffer[hn]===void 0)Nt.__webglDepthbuffer[hn]=_t.createRenderbuffer(),Jn(Nt.__webglDepthbuffer[hn],Gt,!1);else{let pn=Gt.stencilBuffer?_t.DEPTH_STENCIL_ATTACHMENT:_t.DEPTH_ATTACHMENT,on=Nt.__webglDepthbuffer[hn];_t.bindRenderbuffer(_t.RENDERBUFFER,on),_t.framebufferRenderbuffer(_t.FRAMEBUFFER,pn,_t.RENDERBUFFER,on)}}else{let hn=Gt.texture.mipmaps;if(hn&&hn.length>0)vt.bindFramebuffer(_t.FRAMEBUFFER,Nt.__webglFramebuffer[0]);else vt.bindFramebuffer(_t.FRAMEBUFFER,Nt.__webglFramebuffer);if(Nt.__webglDepthbuffer===void 0)Nt.__webglDepthbuffer=_t.createRenderbuffer(),Jn(Nt.__webglDepthbuffer,Gt,!1);else{let pn=Gt.stencilBuffer?_t.DEPTH_STENCIL_ATTACHMENT:_t.DEPTH_ATTACHMENT,on=Nt.__webglDepthbuffer;_t.bindRenderbuffer(_t.RENDERBUFFER,on),_t.framebufferRenderbuffer(_t.FRAMEBUFFER,pn,_t.RENDERBUFFER,on)}}vt.bindFramebuffer(_t.FRAMEBUFFER,null)}function Zt(Gt,Nt,jt){let hn=Mt.get(Gt);if(Nt!==void 0)On(hn.__webglFramebuffer,Gt,Gt.texture,_t.COLOR_ATTACHMENT0,_t.TEXTURE_2D,0);if(jt!==void 0)Ti(Gt)}function mi(Gt){let Nt=Gt.texture,jt=Mt.get(Gt),hn=Mt.get(Nt);Gt.addEventListener("dispose",qt);let pn=Gt.textures,on=Gt.isWebGLCubeRenderTarget===!0,Pn=pn.length>1;if(!Pn){if(hn.__webglTexture===void 0)hn.__webglTexture=_t.createTexture();hn.__version=Nt.version,Et.memory.textures++}if(on){jt.__webglFramebuffer=[];for(let vn=0;vn<6;vn++)if(Nt.mipmaps&&Nt.mipmaps.length>0){jt.__webglFramebuffer[vn]=[];for(let Fn=0;Fn<Nt.mipmaps.length;Fn++)jt.__webglFramebuffer[vn][Fn]=_t.createFramebuffer()}else jt.__webglFramebuffer[vn]=_t.createFramebuffer()}else{if(Nt.mipmaps&&Nt.mipmaps.length>0){jt.__webglFramebuffer=[];for(let vn=0;vn<Nt.mipmaps.length;vn++)jt.__webglFramebuffer[vn]=_t.createFramebuffer()}else jt.__webglFramebuffer=_t.createFramebuffer();if(Pn)for(let vn=0,Fn=pn.length;vn<Fn;vn++){let Xn=Mt.get(pn[vn]);if(Xn.__webglTexture===void 0)Xn.__webglTexture=_t.createTexture(),Et.memory.textures++}if(Gt.samples>0&&Vn(Gt)===!1){jt.__webglMultisampledFramebuffer=_t.createFramebuffer(),jt.__webglColorRenderbuffer=[],vt.bindFramebuffer(_t.FRAMEBUFFER,jt.__webglMultisampledFramebuffer);for(let vn=0;vn<pn.length;vn++){let Fn=pn[vn];jt.__webglColorRenderbuffer[vn]=_t.createRenderbuffer(),_t.bindRenderbuffer(_t.RENDERBUFFER,jt.__webglColorRenderbuffer[vn]);let Xn=bt.convert(Fn.format,Fn.colorSpace),xn=bt.convert(Fn.type),wn=Bt(Fn.internalFormat,Xn,xn,Fn.colorSpace,Gt.isXRRenderTarget===!0),Bn=kn(Gt);_t.renderbufferStorageMultisample(_t.RENDERBUFFER,Bn,wn,Gt.width,Gt.height),_t.framebufferRenderbuffer(_t.FRAMEBUFFER,_t.COLOR_ATTACHMENT0+vn,_t.RENDERBUFFER,jt.__webglColorRenderbuffer[vn])}if(_t.bindRenderbuffer(_t.RENDERBUFFER,null),Gt.depthBuffer)jt.__webglDepthRenderbuffer=_t.createRenderbuffer(),Jn(jt.__webglDepthRenderbuffer,Gt,!0);vt.bindFramebuffer(_t.FRAMEBUFFER,null)}}if(on){vt.bindTexture(_t.TEXTURE_CUBE_MAP,hn.__webglTexture),si(_t.TEXTURE_CUBE_MAP,Nt);for(let vn=0;vn<6;vn++)if(Nt.mipmaps&&Nt.mipmaps.length>0)for(let Fn=0;Fn<Nt.mipmaps.length;Fn++)On(jt.__webglFramebuffer[vn][Fn],Gt,Nt,_t.COLOR_ATTACHMENT0,_t.TEXTURE_CUBE_MAP_POSITIVE_X+vn,Fn);else On(jt.__webglFramebuffer[vn],Gt,Nt,_t.COLOR_ATTACHMENT0,_t.TEXTURE_CUBE_MAP_POSITIVE_X+vn,0);if(Dt(Nt))Lt(_t.TEXTURE_CUBE_MAP);vt.unbindTexture()}else if(Pn){for(let vn=0,Fn=pn.length;vn<Fn;vn++){let Xn=pn[vn],xn=Mt.get(Xn),wn=_t.TEXTURE_2D;if(Gt.isWebGL3DRenderTarget||Gt.isWebGLArrayRenderTarget)wn=Gt.isWebGL3DRenderTarget?_t.TEXTURE_3D:_t.TEXTURE_2D_ARRAY;if(vt.bindTexture(wn,xn.__webglTexture),si(wn,Xn),On(jt.__webglFramebuffer,Gt,Xn,_t.COLOR_ATTACHMENT0+vn,wn,0),Dt(Xn))Lt(wn)}vt.unbindTexture()}else{let vn=_t.TEXTURE_2D;if(Gt.isWebGL3DRenderTarget||Gt.isWebGLArrayRenderTarget)vn=Gt.isWebGL3DRenderTarget?_t.TEXTURE_3D:_t.TEXTURE_2D_ARRAY;if(vt.bindTexture(vn,hn.__webglTexture),si(vn,Nt),Nt.mipmaps&&Nt.mipmaps.length>0)for(let Fn=0;Fn<Nt.mipmaps.length;Fn++)On(jt.__webglFramebuffer[Fn],Gt,Nt,_t.COLOR_ATTACHMENT0,vn,Fn);else On(jt.__webglFramebuffer,Gt,Nt,_t.COLOR_ATTACHMENT0,vn,0);if(Dt(Nt))Lt(vn);vt.unbindTexture()}if(Gt.depthBuffer)Ti(Gt)}function Qn(Gt){let Nt=Gt.textures;for(let jt=0,hn=Nt.length;jt<hn;jt++){let pn=Nt[jt];if(Dt(pn)){let on=Vt(Gt),Pn=Mt.get(pn).__webglTexture;vt.bindTexture(on,Pn),Lt(on),vt.unbindTexture()}}}let Zn=[],Nn=[];function gi(Gt){if(Gt.samples>0){if(Vn(Gt)===!1){let{textures:Nt,width:jt,height:hn}=Gt,pn=_t.COLOR_BUFFER_BIT,on=Gt.stencilBuffer?_t.DEPTH_STENCIL_ATTACHMENT:_t.DEPTH_ATTACHMENT,Pn=Mt.get(Gt),vn=Nt.length>1;if(vn)for(let Xn=0;Xn<Nt.length;Xn++)vt.bindFramebuffer(_t.FRAMEBUFFER,Pn.__webglMultisampledFramebuffer),_t.framebufferRenderbuffer(_t.FRAMEBUFFER,_t.COLOR_ATTACHMENT0+Xn,_t.RENDERBUFFER,null),vt.bindFramebuffer(_t.FRAMEBUFFER,Pn.__webglFramebuffer),_t.framebufferTexture2D(_t.DRAW_FRAMEBUFFER,_t.COLOR_ATTACHMENT0+Xn,_t.TEXTURE_2D,null,0);vt.bindFramebuffer(_t.READ_FRAMEBUFFER,Pn.__webglMultisampledFramebuffer);let Fn=Gt.texture.mipmaps;if(Fn&&Fn.length>0)vt.bindFramebuffer(_t.DRAW_FRAMEBUFFER,Pn.__webglFramebuffer[0]);else vt.bindFramebuffer(_t.DRAW_FRAMEBUFFER,Pn.__webglFramebuffer);for(let Xn=0;Xn<Nt.length;Xn++){if(Gt.resolveDepthBuffer){if(Gt.depthBuffer)pn|=_t.DEPTH_BUFFER_BIT;if(Gt.stencilBuffer&&Gt.resolveStencilBuffer)pn|=_t.STENCIL_BUFFER_BIT}if(vn){_t.framebufferRenderbuffer(_t.READ_FRAMEBUFFER,_t.COLOR_ATTACHMENT0,_t.RENDERBUFFER,Pn.__webglColorRenderbuffer[Xn]);let xn=Mt.get(Nt[Xn]).__webglTexture;_t.framebufferTexture2D(_t.DRAW_FRAMEBUFFER,_t.COLOR_ATTACHMENT0,_t.TEXTURE_2D,xn,0)}if(_t.blitFramebuffer(0,0,jt,hn,0,0,jt,hn,pn,_t.NEAREST),wt===!0){if(Zn.length=0,Nn.length=0,Zn.push(_t.COLOR_ATTACHMENT0+Xn),Gt.depthBuffer&&Gt.resolveDepthBuffer===!1)Zn.push(on),Nn.push(on),_t.invalidateFramebuffer(_t.DRAW_FRAMEBUFFER,Nn);_t.invalidateFramebuffer(_t.READ_FRAMEBUFFER,Zn)}}if(vt.bindFramebuffer(_t.READ_FRAMEBUFFER,null),vt.bindFramebuffer(_t.DRAW_FRAMEBUFFER,null),vn)for(let Xn=0;Xn<Nt.length;Xn++){vt.bindFramebuffer(_t.FRAMEBUFFER,Pn.__webglMultisampledFramebuffer),_t.framebufferRenderbuffer(_t.FRAMEBUFFER,_t.COLOR_ATTACHMENT0+Xn,_t.RENDERBUFFER,Pn.__webglColorRenderbuffer[Xn]);let xn=Mt.get(Nt[Xn]).__webglTexture;vt.bindFramebuffer(_t.FRAMEBUFFER,Pn.__webglFramebuffer),_t.framebufferTexture2D(_t.DRAW_FRAMEBUFFER,_t.COLOR_ATTACHMENT0+Xn,_t.TEXTURE_2D,xn,0)}vt.bindFramebuffer(_t.DRAW_FRAMEBUFFER,Pn.__webglMultisampledFramebuffer)}else if(Gt.depthBuffer&&Gt.resolveDepthBuffer===!1&&wt){let Nt=Gt.stencilBuffer?_t.DEPTH_STENCIL_ATTACHMENT:_t.DEPTH_ATTACHMENT;_t.invalidateFramebuffer(_t.DRAW_FRAMEBUFFER,[Nt])}}}function kn(Gt){return Math.min(St.maxSamples,Gt.samples)}function Vn(Gt){let Nt=Mt.get(Gt);return Gt.samples>0&&xt.has("WEBGL_multisampled_render_to_texture")===!0&&Nt.__useRenderToTexture!==!1}function Ri(Gt){let Nt=Et.render.frame;if(Ct.get(Gt)!==Nt)Ct.set(Gt,Nt),Gt.update()}function Ai(Gt,Nt){let{colorSpace:jt,format:hn,type:pn}=Gt;if(Gt.isCompressedTexture===!0||Gt.isVideoTexture===!0)return Nt;if(jt!==x&&jt!==Y)if(l.getTransfer(jt)===fi){if(hn!==I||pn!==c)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",jt);return Nt}function Mi(Gt){if(typeof HTMLImageElement<"u"&&Gt instanceof HTMLImageElement)Rt.width=Gt.naturalWidth||Gt.width,Rt.height=Gt.naturalHeight||Gt.height;else if(typeof VideoFrame<"u"&&Gt instanceof VideoFrame)Rt.width=Gt.displayWidth,Rt.height=Gt.displayHeight;else Rt.width=Gt.width,Rt.height=Gt.height;return Rt}this.allocateTextureUnit=ln,this.resetTextureUnits=rn,this.setTexture2D=fn,this.setTexture2DArray=cn,this.setTexture3D=gn,this.setTextureCube=an,this.rebindTextures=Zt,this.setupRenderTarget=mi,this.updateRenderTargetMipmap=Qn,this.updateMultisampleRenderTarget=gi,this.setupDepthRenderbuffer=Ti,this.setupFrameBufferTexture=On,this.useMultisampledRTT=Vn}function Eg(_t,xt){function vt(Mt,St=Y){let bt,Et=l.getTransfer(St);if(Mt===c)return _t.UNSIGNED_BYTE;if(Mt===So)return _t.UNSIGNED_SHORT_4_4_4_4;if(Mt===bo)return _t.UNSIGNED_SHORT_5_5_5_1;if(Mt===Ne)return _t.UNSIGNED_INT_5_9_9_9_REV;if(Mt===Fe)return _t.UNSIGNED_INT_10F_11F_11F_REV;if(Mt===Hc)return _t.BYTE;if(Mt===Gc)return _t.SHORT;if(Mt===Ir)return _t.UNSIGNED_SHORT;if(Mt===Mo)return _t.INT;if(Mt===lr)return _t.UNSIGNED_INT;if(Mt===C)return _t.FLOAT;if(Mt===_)return _t.HALF_FLOAT;if(Mt===Vc)return _t.ALPHA;if(Mt===xe)return _t.RGB;if(Mt===I)return _t.RGBA;if(Mt===Ea)return _t.DEPTH_COMPONENT;if(Mt===Pr)return _t.DEPTH_STENCIL;if(Mt===te)return _t.RED;if(Mt===Eo)return _t.RED_INTEGER;if(Mt===ne)return _t.RG;if(Mt===To)return _t.RG_INTEGER;if(Mt===Ao)return _t.RGBA_INTEGER;if(Mt===de||Mt===ie||Mt===ue||Mt===Se)if(Et===fi)if(bt=xt.get("WEBGL_compressed_texture_s3tc_srgb"),bt!==null){if(Mt===de)return bt.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(Mt===ie)return bt.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(Mt===ue)return bt.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(Mt===Se)return bt.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(bt=xt.get("WEBGL_compressed_texture_s3tc"),bt!==null){if(Mt===de)return bt.COMPRESSED_RGB_S3TC_DXT1_EXT;if(Mt===ie)return bt.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(Mt===ue)return bt.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(Mt===Se)return bt.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(Mt===Oe||Mt===wo||Mt===he||Mt===Ee)if(bt=xt.get("WEBGL_compressed_texture_pvrtc"),bt!==null){if(Mt===Oe)return bt.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(Mt===wo)return bt.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(Mt===he)return bt.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(Mt===Ee)return bt.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(Mt===Ge||Mt===Ce||Mt===_e)if(bt=xt.get("WEBGL_compressed_texture_etc"),bt!==null){if(Mt===Ge||Mt===Ce)return Et===fi?bt.COMPRESSED_SRGB8_ETC2:bt.COMPRESSED_RGB8_ETC2;if(Mt===_e)return Et===fi?bt.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:bt.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(Mt===oe||Mt===Ro||Mt===Co||Mt===Io||Mt===pe||Mt===Po||Mt===Lo||Mt===Do||Mt===Uo||Mt===No||Mt===Fo||Mt===Oo||Mt===Bo||Mt===zo)if(bt=xt.get("WEBGL_compressed_texture_astc"),bt!==null){if(Mt===oe)return Et===fi?bt.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:bt.COMPRESSED_RGBA_ASTC_4x4_KHR;if(Mt===Ro)return Et===fi?bt.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:bt.COMPRESSED_RGBA_ASTC_5x4_KHR;if(Mt===Co)return Et===fi?bt.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:bt.COMPRESSED_RGBA_ASTC_5x5_KHR;if(Mt===Io)return Et===fi?bt.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:bt.COMPRESSED_RGBA_ASTC_6x5_KHR;if(Mt===pe)return Et===fi?bt.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:bt.COMPRESSED_RGBA_ASTC_6x6_KHR;if(Mt===Po)return Et===fi?bt.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:bt.COMPRESSED_RGBA_ASTC_8x5_KHR;if(Mt===Lo)return Et===fi?bt.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:bt.COMPRESSED_RGBA_ASTC_8x6_KHR;if(Mt===Do)return Et===fi?bt.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:bt.COMPRESSED_RGBA_ASTC_8x8_KHR;if(Mt===Uo)return Et===fi?bt.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:bt.COMPRESSED_RGBA_ASTC_10x5_KHR;if(Mt===No)return Et===fi?bt.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:bt.COMPRESSED_RGBA_ASTC_10x6_KHR;if(Mt===Fo)return Et===fi?bt.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:bt.COMPRESSED_RGBA_ASTC_10x8_KHR;if(Mt===Oo)return Et===fi?bt.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:bt.COMPRESSED_RGBA_ASTC_10x10_KHR;if(Mt===Bo)return Et===fi?bt.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:bt.COMPRESSED_RGBA_ASTC_12x10_KHR;if(Mt===zo)return Et===fi?bt.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:bt.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(Mt===fe||Mt===ko||Mt===Ue)if(bt=xt.get("EXT_texture_compression_bptc"),bt!==null){if(Mt===fe)return Et===fi?bt.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:bt.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(Mt===ko)return bt.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(Mt===Ue)return bt.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(Mt===He||Mt===$e||Mt===ze||Mt===Qe)if(bt=xt.get("EXT_texture_compression_rgtc"),bt!==null){if(Mt===He)return bt.COMPRESSED_RED_RGTC1_EXT;if(Mt===$e)return bt.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(Mt===ze)return bt.COMPRESSED_RED_GREEN_RGTC2_EXT;if(Mt===Qe)return bt.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(Mt===cr)return _t.UNSIGNED_INT_24_8;return _t[Mt]!==void 0?_t[Mt]:null}return{convert:vt}}var Tg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ag=`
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

}`;class Xh{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(_t,xt){if(this.texture===null){let vt=new Pa(_t.texture);if(_t.depthNear!==xt.depthNear||_t.depthFar!==xt.depthFar)this.depthNear=_t.depthNear,this.depthFar=_t.depthFar;this.texture=vt}}getMesh(_t){if(this.texture!==null){if(this.mesh===null){let xt=_t.cameras[0].viewport,vt=new ts({vertexShader:Tg,fragmentShader:Ag,uniforms:{depthColor:{value:this.texture},depthWidth:{value:xt.z},depthHeight:{value:xt.w}}});this.mesh=new t(new b(20,20),vt)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qh extends ys{constructor(_t,xt){super();let vt=this,Mt=null,St=1,bt=null,Et="local-floor",Tt=1,wt=null,Rt=null,Ct=null,It=null,Pt=null,Ut=null,Ot=typeof XRWebGLBinding<"u",zt=new Xh,Dt={},Lt=xt.getContextAttributes(),Vt=null,Bt=null,Wt=[],$t=[],Xt=new o,qt=null,tn=new S;tn.viewport=new oi;let kt=new S;kt.viewport=new oi;let Ht=[tn,kt],Yt=new al,rn=null,ln=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(un){let bn=Wt[un];if(bn===void 0)bn=new Ur,Wt[un]=bn;return bn.getTargetRaySpace()},this.getControllerGrip=function(un){let bn=Wt[un];if(bn===void 0)bn=new Ur,Wt[un]=bn;return bn.getGripSpace()},this.getHand=function(un){let bn=Wt[un];if(bn===void 0)bn=new Ur,Wt[un]=bn;return bn.getHandSpace()};function sn(un){let bn=$t.indexOf(un.inputSource);if(bn===-1)return;let yn=Wt[bn];if(yn!==void 0)yn.update(un.inputSource,un.frame,wt||bt),yn.dispatchEvent({type:un.type,data:un.inputSource})}function fn(){Mt.removeEventListener("select",sn),Mt.removeEventListener("selectstart",sn),Mt.removeEventListener("selectend",sn),Mt.removeEventListener("squeeze",sn),Mt.removeEventListener("squeezestart",sn),Mt.removeEventListener("squeezeend",sn),Mt.removeEventListener("end",fn),Mt.removeEventListener("inputsourceschange",cn);for(let un=0;un<Wt.length;un++){let bn=$t[un];if(bn===null)continue;$t[un]=null,Wt[un].disconnect(bn)}rn=null,ln=null,zt.reset();for(let un in Dt)delete Dt[un];_t.setRenderTarget(Vt),Pt=null,It=null,Ct=null,Mt=null,Bt=null,ri.stop(),vt.isPresenting=!1,_t.setPixelRatio(qt),_t.setSize(Xt.width,Xt.height,!1),vt.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(un){if(St=un,vt.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(un){if(Et=un,vt.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return wt||bt},this.setReferenceSpace=function(un){wt=un},this.getBaseLayer=function(){return It!==null?It:Pt},this.getBinding=function(){if(Ct===null&&Ot)Ct=new XRWebGLBinding(Mt,xt);return Ct},this.getFrame=function(){return Ut},this.getSession=function(){return Mt},this.setSession=async function(un){if(Mt=un,Mt!==null){if(Vt=_t.getRenderTarget(),Mt.addEventListener("select",sn),Mt.addEventListener("selectstart",sn),Mt.addEventListener("selectend",sn),Mt.addEventListener("squeeze",sn),Mt.addEventListener("squeezestart",sn),Mt.addEventListener("squeezeend",sn),Mt.addEventListener("end",fn),Mt.addEventListener("inputsourceschange",cn),Lt.xrCompatible!==!0)await xt.makeXRCompatible();if(qt=_t.getPixelRatio(),_t.getSize(Xt),!(Ot&&("createProjectionLayer"in XRWebGLBinding.prototype))){let yn={antialias:Lt.antialias,alpha:!0,depth:Lt.depth,stencil:Lt.stencil,framebufferScaleFactor:St};Pt=new XRWebGLLayer(Mt,xt,yn),Mt.updateRenderState({baseLayer:Pt}),_t.setPixelRatio(1),_t.setSize(Pt.framebufferWidth,Pt.framebufferHeight,!1),Bt=new ds(Pt.framebufferWidth,Pt.framebufferHeight,{format:I,type:c,colorSpace:_t.outputColorSpace,stencilBuffer:Lt.stencil,resolveDepthBuffer:Pt.ignoreDepthValues===!1,resolveStencilBuffer:Pt.ignoreDepthValues===!1})}else{let yn=null,On=null,Jn=null;if(Lt.depth)Jn=Lt.stencil?xt.DEPTH24_STENCIL8:xt.DEPTH_COMPONENT24,yn=Lt.stencil?Pr:Ea,On=Lt.stencil?cr:lr;let $n={colorFormat:xt.RGBA8,depthFormat:Jn,scaleFactor:St};Ct=this.getBinding(),It=Ct.createProjectionLayer($n),Mt.updateRenderState({layers:[It]}),_t.setPixelRatio(1),_t.setSize(It.textureWidth,It.textureHeight,!1),Bt=new ds(It.textureWidth,It.textureHeight,{format:I,type:c,depthTexture:new Ia(It.textureWidth,It.textureHeight,On,void 0,void 0,void 0,void 0,void 0,void 0,yn),stencilBuffer:Lt.stencil,colorSpace:_t.outputColorSpace,samples:Lt.antialias?4:0,resolveDepthBuffer:It.ignoreDepthValues===!1,resolveStencilBuffer:It.ignoreDepthValues===!1})}Bt.isXRRenderTarget=!0,this.setFoveation(Tt),wt=null,bt=await Mt.requestReferenceSpace(Et),ri.setContext(Mt),ri.start(),vt.isPresenting=!0,vt.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Mt!==null)return Mt.environmentBlendMode},this.getDepthTexture=function(){return zt.getDepthTexture()};function cn(un){for(let bn=0;bn<un.removed.length;bn++){let yn=un.removed[bn],On=$t.indexOf(yn);if(On>=0)$t[On]=null,Wt[On].disconnect(yn)}for(let bn=0;bn<un.added.length;bn++){let yn=un.added[bn],On=$t.indexOf(yn);if(On===-1){for(let $n=0;$n<Wt.length;$n++)if($n>=$t.length){$t.push(yn),On=$n;break}else if($t[$n]===null){$t[$n]=yn,On=$n;break}if(On===-1)break}let Jn=Wt[On];if(Jn)Jn.connect(yn)}}let gn=new e,an=new e;function En(un,bn,yn){gn.setFromMatrixPosition(bn.matrixWorld),an.setFromMatrixPosition(yn.matrixWorld);let On=gn.distanceTo(an),Jn=bn.projectionMatrix.elements,$n=yn.projectionMatrix.elements,Ti=Jn[14]/(Jn[10]-1),Zt=Jn[14]/(Jn[10]+1),mi=(Jn[9]+1)/Jn[5],Qn=(Jn[9]-1)/Jn[5],Zn=(Jn[8]-1)/Jn[0],Nn=($n[8]+1)/$n[0],gi=Ti*Zn,kn=Ti*Nn,Vn=On/(-Zn+Nn),Ri=Vn*-Zn;if(bn.matrixWorld.decompose(un.position,un.quaternion,un.scale),un.translateX(Ri),un.translateZ(Vn),un.matrixWorld.compose(un.position,un.quaternion,un.scale),un.matrixWorldInverse.copy(un.matrixWorld).invert(),Jn[10]===-1)un.projectionMatrix.copy(bn.projectionMatrix),un.projectionMatrixInverse.copy(bn.projectionMatrixInverse);else{let Ai=Ti+Vn,Mi=Zt+Vn,Gt=gi-Ri,Nt=kn+(On-Ri),jt=mi*Zt/Mi*Ai,hn=Qn*Zt/Mi*Ai;un.projectionMatrix.makePerspective(Gt,Nt,jt,hn,Ai,Mi),un.projectionMatrixInverse.copy(un.projectionMatrix).invert()}}function Cn(un,bn){if(bn===null)un.matrixWorld.copy(un.matrix);else un.matrixWorld.multiplyMatrices(bn.matrixWorld,un.matrix);un.matrixWorldInverse.copy(un.matrixWorld).invert()}this.updateCamera=function(un){if(Mt===null)return;let{near:bn,far:yn}=un;if(zt.texture!==null){if(zt.depthNear>0)bn=zt.depthNear;if(zt.depthFar>0)yn=zt.depthFar}if(Yt.near=kt.near=tn.near=bn,Yt.far=kt.far=tn.far=yn,rn!==Yt.near||ln!==Yt.far)Mt.updateRenderState({depthNear:Yt.near,depthFar:Yt.far}),rn=Yt.near,ln=Yt.far;Yt.layers.mask=un.layers.mask|6,tn.layers.mask=Yt.layers.mask&3,kt.layers.mask=Yt.layers.mask&5;let On=un.parent,Jn=Yt.cameras;Cn(Yt,On);for(let $n=0;$n<Jn.length;$n++)Cn(Jn[$n],On);if(Jn.length===2)En(Yt,tn,kt);else Yt.projectionMatrix.copy(tn.projectionMatrix);Yn(un,Yt,On)};function Yn(un,bn,yn){if(yn===null)un.matrix.copy(bn.matrixWorld);else un.matrix.copy(yn.matrixWorld),un.matrix.invert(),un.matrix.multiply(bn.matrixWorld);if(un.matrix.decompose(un.position,un.quaternion,un.scale),un.updateMatrixWorld(!0),un.projectionMatrix.copy(bn.projectionMatrix),un.projectionMatrixInverse.copy(bn.projectionMatrixInverse),un.isPerspectiveCamera)un.fov=Cs*2*Math.atan(1/un.projectionMatrix.elements[5]),un.zoom=1}this.getCamera=function(){return Yt},this.getFoveation=function(){if(It===null&&Pt===null)return;return Tt},this.setFoveation=function(un){if(Tt=un,It!==null)It.fixedFoveation=un;if(Pt!==null&&Pt.fixedFoveation!==void 0)Pt.fixedFoveation=un},this.hasDepthSensing=function(){return zt.texture!==null},this.getDepthSensingMesh=function(){return zt.getMesh(Yt)},this.getCameraTexture=function(un){return Dt[un]};let si=null;function yi(un,bn){if(Rt=bn.getViewerPose(wt||bt),Ut=bn,Rt!==null){let yn=Rt.views;if(Pt!==null)_t.setRenderTargetFramebuffer(Bt,Pt.framebuffer),_t.setRenderTarget(Bt);let On=!1;if(yn.length!==Yt.cameras.length)Yt.cameras.length=0,On=!0;for(let Zt=0;Zt<yn.length;Zt++){let mi=yn[Zt],Qn=null;if(Pt!==null)Qn=Pt.getViewport(mi);else{let Nn=Ct.getViewSubImage(It,mi);if(Qn=Nn.viewport,Zt===0)_t.setRenderTargetTextures(Bt,Nn.colorTexture,Nn.depthStencilTexture),_t.setRenderTarget(Bt)}let Zn=Ht[Zt];if(Zn===void 0)Zn=new S,Zn.layers.enable(Zt),Zn.viewport=new oi,Ht[Zt]=Zn;if(Zn.matrix.fromArray(mi.transform.matrix),Zn.matrix.decompose(Zn.position,Zn.quaternion,Zn.scale),Zn.projectionMatrix.fromArray(mi.projectionMatrix),Zn.projectionMatrixInverse.copy(Zn.projectionMatrix).invert(),Zn.viewport.set(Qn.x,Qn.y,Qn.width,Qn.height),Zt===0)Yt.matrix.copy(Zn.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale);if(On===!0)Yt.cameras.push(Zn)}let Jn=Mt.enabledFeatures;if(Jn&&Jn.includes("depth-sensing")&&Mt.depthUsage=="gpu-optimized"&&Ot){Ct=vt.getBinding();let Zt=Ct.getDepthInformation(yn[0]);if(Zt&&Zt.isValid&&Zt.texture)zt.init(Zt,Mt.renderState)}if(Jn&&Jn.includes("camera-access")&&Ot){_t.state.unbindTexture(),Ct=vt.getBinding();for(let Zt=0;Zt<yn.length;Zt++){let mi=yn[Zt].camera;if(mi){let Qn=Dt[mi];if(!Qn)Qn=new Pa,Dt[mi]=Qn;let Zn=Ct.getCameraImage(mi);Qn.sourceTexture=Zn}}}}for(let yn=0;yn<Wt.length;yn++){let On=$t[yn],Jn=Wt[yn];if(On!==null&&Jn!==void 0)Jn.update(On,bn,wt||bt)}if(si)si(un,bn);if(bn.detectedPlanes)vt.dispatchEvent({type:"planesdetected",data:bn});Ut=null}let ri=new Nh;ri.setAnimationLoop(yi),this.setAnimationLoop=function(un){si=un},this.dispose=function(){}}}var Ns=new Ji,wg=new r;function Rg(_t,xt){function vt(Dt,Lt){if(Dt.matrixAutoUpdate===!0)Dt.updateMatrix();Lt.value.copy(Dt.matrix)}function Mt(Dt,Lt){if(Lt.color.getRGB(Dt.fogColor.value,Jo(_t)),Lt.isFog)Dt.fogNear.value=Lt.near,Dt.fogFar.value=Lt.far;else if(Lt.isFogExp2)Dt.fogDensity.value=Lt.density}function St(Dt,Lt,Vt,Bt,Wt){if(Lt.isMeshBasicMaterial)bt(Dt,Lt);else if(Lt.isMeshLambertMaterial)bt(Dt,Lt);else if(Lt.isMeshToonMaterial)bt(Dt,Lt),It(Dt,Lt);else if(Lt.isMeshPhongMaterial)bt(Dt,Lt),Ct(Dt,Lt);else if(Lt.isMeshStandardMaterial){if(bt(Dt,Lt),Pt(Dt,Lt),Lt.isMeshPhysicalMaterial)Ut(Dt,Lt,Wt)}else if(Lt.isMeshMatcapMaterial)bt(Dt,Lt),Ot(Dt,Lt);else if(Lt.isMeshDepthMaterial)bt(Dt,Lt);else if(Lt.isMeshDistanceMaterial)bt(Dt,Lt),zt(Dt,Lt);else if(Lt.isMeshNormalMaterial)bt(Dt,Lt);else if(Lt.isLineBasicMaterial){if(Et(Dt,Lt),Lt.isLineDashedMaterial)Tt(Dt,Lt)}else if(Lt.isPointsMaterial)wt(Dt,Lt,Vt,Bt);else if(Lt.isSpriteMaterial)Rt(Dt,Lt);else if(Lt.isShadowMaterial)Dt.color.value.copy(Lt.color),Dt.opacity.value=Lt.opacity;else if(Lt.isShaderMaterial)Lt.uniformsNeedUpdate=!1}function bt(Dt,Lt){if(Dt.opacity.value=Lt.opacity,Lt.color)Dt.diffuse.value.copy(Lt.color);if(Lt.emissive)Dt.emissive.value.copy(Lt.emissive).multiplyScalar(Lt.emissiveIntensity);if(Lt.map)Dt.map.value=Lt.map,vt(Lt.map,Dt.mapTransform);if(Lt.alphaMap)Dt.alphaMap.value=Lt.alphaMap,vt(Lt.alphaMap,Dt.alphaMapTransform);if(Lt.bumpMap){if(Dt.bumpMap.value=Lt.bumpMap,vt(Lt.bumpMap,Dt.bumpMapTransform),Dt.bumpScale.value=Lt.bumpScale,Lt.side===B)Dt.bumpScale.value*=-1}if(Lt.normalMap){if(Dt.normalMap.value=Lt.normalMap,vt(Lt.normalMap,Dt.normalMapTransform),Dt.normalScale.value.copy(Lt.normalScale),Lt.side===B)Dt.normalScale.value.negate()}if(Lt.displacementMap)Dt.displacementMap.value=Lt.displacementMap,vt(Lt.displacementMap,Dt.displacementMapTransform),Dt.displacementScale.value=Lt.displacementScale,Dt.displacementBias.value=Lt.displacementBias;if(Lt.emissiveMap)Dt.emissiveMap.value=Lt.emissiveMap,vt(Lt.emissiveMap,Dt.emissiveMapTransform);if(Lt.specularMap)Dt.specularMap.value=Lt.specularMap,vt(Lt.specularMap,Dt.specularMapTransform);if(Lt.alphaTest>0)Dt.alphaTest.value=Lt.alphaTest;let Vt=xt.get(Lt),{envMap:Bt,envMapRotation:Wt}=Vt;if(Bt){if(Dt.envMap.value=Bt,Ns.copy(Wt),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1)Ns.y*=-1,Ns.z*=-1;Dt.envMapRotation.value.setFromMatrix4(wg.makeRotationFromEuler(Ns)),Dt.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1,Dt.reflectivity.value=Lt.reflectivity,Dt.ior.value=Lt.ior,Dt.refractionRatio.value=Lt.refractionRatio}if(Lt.lightMap)Dt.lightMap.value=Lt.lightMap,Dt.lightMapIntensity.value=Lt.lightMapIntensity,vt(Lt.lightMap,Dt.lightMapTransform);if(Lt.aoMap)Dt.aoMap.value=Lt.aoMap,Dt.aoMapIntensity.value=Lt.aoMapIntensity,vt(Lt.aoMap,Dt.aoMapTransform)}function Et(Dt,Lt){if(Dt.diffuse.value.copy(Lt.color),Dt.opacity.value=Lt.opacity,Lt.map)Dt.map.value=Lt.map,vt(Lt.map,Dt.mapTransform)}function Tt(Dt,Lt){Dt.dashSize.value=Lt.dashSize,Dt.totalSize.value=Lt.dashSize+Lt.gapSize,Dt.scale.value=Lt.scale}function wt(Dt,Lt,Vt,Bt){if(Dt.diffuse.value.copy(Lt.color),Dt.opacity.value=Lt.opacity,Dt.size.value=Lt.size*Vt,Dt.scale.value=Bt*0.5,Lt.map)Dt.map.value=Lt.map,vt(Lt.map,Dt.uvTransform);if(Lt.alphaMap)Dt.alphaMap.value=Lt.alphaMap,vt(Lt.alphaMap,Dt.alphaMapTransform);if(Lt.alphaTest>0)Dt.alphaTest.value=Lt.alphaTest}function Rt(Dt,Lt){if(Dt.diffuse.value.copy(Lt.color),Dt.opacity.value=Lt.opacity,Dt.rotation.value=Lt.rotation,Lt.map)Dt.map.value=Lt.map,vt(Lt.map,Dt.mapTransform);if(Lt.alphaMap)Dt.alphaMap.value=Lt.alphaMap,vt(Lt.alphaMap,Dt.alphaMapTransform);if(Lt.alphaTest>0)Dt.alphaTest.value=Lt.alphaTest}function Ct(Dt,Lt){Dt.specular.value.copy(Lt.specular),Dt.shininess.value=Math.max(Lt.shininess,0.0001)}function It(Dt,Lt){if(Lt.gradientMap)Dt.gradientMap.value=Lt.gradientMap}function Pt(Dt,Lt){if(Dt.metalness.value=Lt.metalness,Lt.metalnessMap)Dt.metalnessMap.value=Lt.metalnessMap,vt(Lt.metalnessMap,Dt.metalnessMapTransform);if(Dt.roughness.value=Lt.roughness,Lt.roughnessMap)Dt.roughnessMap.value=Lt.roughnessMap,vt(Lt.roughnessMap,Dt.roughnessMapTransform);if(Lt.envMap)Dt.envMapIntensity.value=Lt.envMapIntensity}function Ut(Dt,Lt,Vt){if(Dt.ior.value=Lt.ior,Lt.sheen>0){if(Dt.sheenColor.value.copy(Lt.sheenColor).multiplyScalar(Lt.sheen),Dt.sheenRoughness.value=Lt.sheenRoughness,Lt.sheenColorMap)Dt.sheenColorMap.value=Lt.sheenColorMap,vt(Lt.sheenColorMap,Dt.sheenColorMapTransform);if(Lt.sheenRoughnessMap)Dt.sheenRoughnessMap.value=Lt.sheenRoughnessMap,vt(Lt.sheenRoughnessMap,Dt.sheenRoughnessMapTransform)}if(Lt.clearcoat>0){if(Dt.clearcoat.value=Lt.clearcoat,Dt.clearcoatRoughness.value=Lt.clearcoatRoughness,Lt.clearcoatMap)Dt.clearcoatMap.value=Lt.clearcoatMap,vt(Lt.clearcoatMap,Dt.clearcoatMapTransform);if(Lt.clearcoatRoughnessMap)Dt.clearcoatRoughnessMap.value=Lt.clearcoatRoughnessMap,vt(Lt.clearcoatRoughnessMap,Dt.clearcoatRoughnessMapTransform);if(Lt.clearcoatNormalMap){if(Dt.clearcoatNormalMap.value=Lt.clearcoatNormalMap,vt(Lt.clearcoatNormalMap,Dt.clearcoatNormalMapTransform),Dt.clearcoatNormalScale.value.copy(Lt.clearcoatNormalScale),Lt.side===B)Dt.clearcoatNormalScale.value.negate()}}if(Lt.dispersion>0)Dt.dispersion.value=Lt.dispersion;if(Lt.iridescence>0){if(Dt.iridescence.value=Lt.iridescence,Dt.iridescenceIOR.value=Lt.iridescenceIOR,Dt.iridescenceThicknessMinimum.value=Lt.iridescenceThicknessRange[0],Dt.iridescenceThicknessMaximum.value=Lt.iridescenceThicknessRange[1],Lt.iridescenceMap)Dt.iridescenceMap.value=Lt.iridescenceMap,vt(Lt.iridescenceMap,Dt.iridescenceMapTransform);if(Lt.iridescenceThicknessMap)Dt.iridescenceThicknessMap.value=Lt.iridescenceThicknessMap,vt(Lt.iridescenceThicknessMap,Dt.iridescenceThicknessMapTransform)}if(Lt.transmission>0){if(Dt.transmission.value=Lt.transmission,Dt.transmissionSamplerMap.value=Vt.texture,Dt.transmissionSamplerSize.value.set(Vt.width,Vt.height),Lt.transmissionMap)Dt.transmissionMap.value=Lt.transmissionMap,vt(Lt.transmissionMap,Dt.transmissionMapTransform);if(Dt.thickness.value=Lt.thickness,Lt.thicknessMap)Dt.thicknessMap.value=Lt.thicknessMap,vt(Lt.thicknessMap,Dt.thicknessMapTransform);Dt.attenuationDistance.value=Lt.attenuationDistance,Dt.attenuationColor.value.copy(Lt.attenuationColor)}if(Lt.anisotropy>0){if(Dt.anisotropyVector.value.set(Lt.anisotropy*Math.cos(Lt.anisotropyRotation),Lt.anisotropy*Math.sin(Lt.anisotropyRotation)),Lt.anisotropyMap)Dt.anisotropyMap.value=Lt.anisotropyMap,vt(Lt.anisotropyMap,Dt.anisotropyMapTransform)}if(Dt.specularIntensity.value=Lt.specularIntensity,Dt.specularColor.value.copy(Lt.specularColor),Lt.specularColorMap)Dt.specularColorMap.value=Lt.specularColorMap,vt(Lt.specularColorMap,Dt.specularColorMapTransform);if(Lt.specularIntensityMap)Dt.specularIntensityMap.value=Lt.specularIntensityMap,vt(Lt.specularIntensityMap,Dt.specularIntensityMapTransform)}function Ot(Dt,Lt){if(Lt.matcap)Dt.matcap.value=Lt.matcap}function zt(Dt,Lt){let Vt=xt.get(Lt).light;Dt.referencePosition.value.setFromMatrixPosition(Vt.matrixWorld),Dt.nearDistance.value=Vt.shadow.camera.near,Dt.farDistance.value=Vt.shadow.camera.far}return{refreshFogUniforms:Mt,refreshMaterialUniforms:St}}function Cg(_t,xt,vt,Mt){let St={},bt={},Et=[],Tt=_t.getParameter(_t.MAX_UNIFORM_BUFFER_BINDINGS);function wt(Vt,Bt){let Wt=Bt.program;Mt.uniformBlockBinding(Vt,Wt)}function Rt(Vt,Bt){let Wt=St[Vt.id];if(Wt===void 0)Ot(Vt),Wt=Ct(Vt),St[Vt.id]=Wt,Vt.addEventListener("dispose",Dt);let $t=Bt.program;Mt.updateUBOMapping(Vt,$t);let Xt=xt.render.frame;if(bt[Vt.id]!==Xt)Pt(Vt),bt[Vt.id]=Xt}function Ct(Vt){let Bt=It();Vt.__bindingPointIndex=Bt;let Wt=_t.createBuffer(),{__size:$t,usage:Xt}=Vt;return _t.bindBuffer(_t.UNIFORM_BUFFER,Wt),_t.bufferData(_t.UNIFORM_BUFFER,$t,Xt),_t.bindBuffer(_t.UNIFORM_BUFFER,null),_t.bindBufferBase(_t.UNIFORM_BUFFER,Bt,Wt),Wt}function It(){for(let Vt=0;Vt<Tt;Vt++)if(Et.indexOf(Vt)===-1)return Et.push(Vt),Vt;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function Pt(Vt){let Bt=St[Vt.id],{uniforms:Wt,__cache:$t}=Vt;_t.bindBuffer(_t.UNIFORM_BUFFER,Bt);for(let Xt=0,qt=Wt.length;Xt<qt;Xt++){let tn=Array.isArray(Wt[Xt])?Wt[Xt]:[Wt[Xt]];for(let kt=0,Ht=tn.length;kt<Ht;kt++){let Yt=tn[kt];if(Ut(Yt,Xt,kt,$t)===!0){let rn=Yt.__offset,ln=Array.isArray(Yt.value)?Yt.value:[Yt.value],sn=0;for(let fn=0;fn<ln.length;fn++){let cn=ln[fn],gn=zt(cn);if(typeof cn==="number"||typeof cn==="boolean")Yt.__data[0]=cn,_t.bufferSubData(_t.UNIFORM_BUFFER,rn+sn,Yt.__data);else if(cn.isMatrix3)Yt.__data[0]=cn.elements[0],Yt.__data[1]=cn.elements[1],Yt.__data[2]=cn.elements[2],Yt.__data[3]=0,Yt.__data[4]=cn.elements[3],Yt.__data[5]=cn.elements[4],Yt.__data[6]=cn.elements[5],Yt.__data[7]=0,Yt.__data[8]=cn.elements[6],Yt.__data[9]=cn.elements[7],Yt.__data[10]=cn.elements[8],Yt.__data[11]=0;else cn.toArray(Yt.__data,sn),sn+=gn.storage/Float32Array.BYTES_PER_ELEMENT}_t.bufferSubData(_t.UNIFORM_BUFFER,rn,Yt.__data)}}}_t.bindBuffer(_t.UNIFORM_BUFFER,null)}function Ut(Vt,Bt,Wt,$t){let Xt=Vt.value,qt=Bt+"_"+Wt;if($t[qt]===void 0){if(typeof Xt==="number"||typeof Xt==="boolean")$t[qt]=Xt;else $t[qt]=Xt.clone();return!0}else{let tn=$t[qt];if(typeof Xt==="number"||typeof Xt==="boolean"){if(tn!==Xt)return $t[qt]=Xt,!0}else if(tn.equals(Xt)===!1)return tn.copy(Xt),!0}return!1}function Ot(Vt){let Bt=Vt.uniforms,Wt=0,$t=16;for(let qt=0,tn=Bt.length;qt<tn;qt++){let kt=Array.isArray(Bt[qt])?Bt[qt]:[Bt[qt]];for(let Ht=0,Yt=kt.length;Ht<Yt;Ht++){let rn=kt[Ht],ln=Array.isArray(rn.value)?rn.value:[rn.value];for(let sn=0,fn=ln.length;sn<fn;sn++){let cn=ln[sn],gn=zt(cn),an=Wt%$t,En=an%gn.boundary,Cn=an+En;if(Wt+=En,Cn!==0&&$t-Cn<gn.storage)Wt+=$t-Cn;rn.__data=new Float32Array(gn.storage/Float32Array.BYTES_PER_ELEMENT),rn.__offset=Wt,Wt+=gn.storage}}}let Xt=Wt%$t;if(Xt>0)Wt+=$t-Xt;return Vt.__size=Wt,Vt.__cache={},this}function zt(Vt){let Bt={boundary:0,storage:0};if(typeof Vt==="number"||typeof Vt==="boolean")Bt.boundary=4,Bt.storage=4;else if(Vt.isVector2)Bt.boundary=8,Bt.storage=8;else if(Vt.isVector3||Vt.isColor)Bt.boundary=16,Bt.storage=12;else if(Vt.isVector4)Bt.boundary=16,Bt.storage=16;else if(Vt.isMatrix3)Bt.boundary=48,Bt.storage=48;else if(Vt.isMatrix4)Bt.boundary=64,Bt.storage=64;else if(Vt.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",Vt);return Bt}function Dt(Vt){let Bt=Vt.target;Bt.removeEventListener("dispose",Dt);let Wt=Et.indexOf(Bt.__bindingPointIndex);Et.splice(Wt,1),_t.deleteBuffer(St[Bt.id]),delete St[Bt.id],delete bt[Bt.id]}function Lt(){for(let Vt in St)_t.deleteBuffer(St[Vt]);Et=[],St={},bt={}}return{bind:wt,update:Rt,dispose:Lt}}class mt{constructor(_t={}){let{canvas:xt=th(),context:vt=null,depth:Mt=!0,stencil:St=!1,alpha:bt=!1,antialias:Et=!1,premultipliedAlpha:Tt=!0,preserveDrawingBuffer:wt=!1,powerPreference:Rt="default",failIfMajorPerformanceCaveat:Ct=!1,reversedDepthBuffer:It=!1}=_t;this.isWebGLRenderer=!0;let Pt;if(vt!==null){if(typeof WebGLRenderingContext<"u"&&vt instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");Pt=vt.getContextAttributes().alpha}else Pt=bt;let Ut=new Uint32Array(4),Ot=new Int32Array(4),zt=null,Dt=null,Lt=[],Vt=[];this.domElement=xt,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=us,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let Bt=this,Wt=!1;this._outputColorSpace=p;let $t=0,Xt=0,qt=null,tn=-1,kt=null,Ht=new oi,Yt=new oi,rn=null,ln=new n(0),sn=0,{width:fn,height:cn}=xt,gn=1,an=null,En=null,Cn=new oi(0,0,fn,cn),Yn=new oi(0,0,fn,cn),si=!1,yi=new Nr,ri=!1,un=!1,bn=new r,yn=new e,On=new oi,Jn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$n=!1;function Ti(){return qt===null?gn:1}let Zt=vt;function mi(Ft,Kt){return xt.getContext(Ft,Kt)}try{let Ft={alpha:!0,depth:Mt,stencil:St,antialias:Et,premultipliedAlpha:Tt,preserveDrawingBuffer:wt,powerPreference:Rt,failIfMajorPerformanceCaveat:Ct};if("setAttribute"in xt)xt.setAttribute("data-engine",`three.js r${cc}`);if(xt.addEventListener("webglcontextlost",Tn,!1),xt.addEventListener("webglcontextrestored",Mn,!1),xt.addEventListener("webglcontextcreationerror",Ln,!1),Zt===null){if(Zt=mi("webgl2",Ft),Zt===null)if(mi("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(Ft){throw console.error("THREE.WebGLRenderer: "+Ft.message),Ft}let Qn,Zn,Nn,gi,kn,Vn,Ri,Ai,Mi,Gt,Nt,jt,hn,pn,on,Pn,vn,Fn,Xn,xn,wn,Bn,zn,Rn;function ei(){if(Qn=new Yp(Zt),Qn.init(),Bn=new Eg(Zt,Qn),Zn=new kp(Zt,Qn,_t,Bn),Nn=new Sg(Zt,Qn),Zn.reversedDepthBuffer&&It)Nn.buffers.depth.setReversed(!0);gi=new $p(Zt),kn=new cg,Vn=new bg(Zt,Qn,Nn,kn,Zn,Bn,gi),Ri=new Gp(Bt),Ai=new qp(Bt),Mi=new ed(Zt),zn=new Bp(Zt,Mi),Gt=new Zp(Zt,Mi,gi,zn),Nt=new Qp(Zt,Gt,Mi,gi),Xn=new Kp(Zt,Zn,Vn),Pn=new Hp(kn),jt=new lg(Bt,Ri,Ai,Qn,Zn,zn,Pn),hn=new Rg(Bt,kn),pn=new ug,on=new _g(Qn),Fn=new Op(Bt,Ri,Ai,Nn,Nt,Pt,Tt),vn=new yg(Bt,Nt,Zn),Rn=new Cg(Zt,gi,Zn,Nn),xn=new zp(Zt,Qn,gi),wn=new Jp(Zt,Qn,gi),gi.programs=jt.programs,Bt.capabilities=Zn,Bt.extensions=Qn,Bt.properties=kn,Bt.renderLists=pn,Bt.shadowMap=vn,Bt.state=Nn,Bt.info=gi}ei();let Jt=new qh(Bt,Zt);this.xr=Jt,this.getContext=function(){return Zt},this.getContextAttributes=function(){return Zt.getContextAttributes()},this.forceContextLoss=function(){let Ft=Qn.get("WEBGL_lose_context");if(Ft)Ft.loseContext()},this.forceContextRestore=function(){let Ft=Qn.get("WEBGL_lose_context");if(Ft)Ft.restoreContext()},this.getPixelRatio=function(){return gn},this.setPixelRatio=function(Ft){if(Ft===void 0)return;gn=Ft,this.setSize(fn,cn,!1)},this.getSize=function(Ft){return Ft.set(fn,cn)},this.setSize=function(Ft,Kt,en=!0){if(Jt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(fn=Ft,cn=Kt,xt.width=Math.floor(Ft*gn),xt.height=Math.floor(Kt*gn),en===!0)xt.style.width=Ft+"px",xt.style.height=Kt+"px";this.setViewport(0,0,Ft,Kt)},this.getDrawingBufferSize=function(Ft){return Ft.set(fn*gn,cn*gn).floor()},this.setDrawingBufferSize=function(Ft,Kt,en){fn=Ft,cn=Kt,gn=en,xt.width=Math.floor(Ft*en),xt.height=Math.floor(Kt*en),this.setViewport(0,0,Ft,Kt)},this.getCurrentViewport=function(Ft){return Ft.copy(Ht)},this.getViewport=function(Ft){return Ft.copy(Cn)},this.setViewport=function(Ft,Kt,en,nn){if(Ft.isVector4)Cn.set(Ft.x,Ft.y,Ft.z,Ft.w);else Cn.set(Ft,Kt,en,nn);Nn.viewport(Ht.copy(Cn).multiplyScalar(gn).round())},this.getScissor=function(Ft){return Ft.copy(Yn)},this.setScissor=function(Ft,Kt,en,nn){if(Ft.isVector4)Yn.set(Ft.x,Ft.y,Ft.z,Ft.w);else Yn.set(Ft,Kt,en,nn);Nn.scissor(Yt.copy(Yn).multiplyScalar(gn).round())},this.getScissorTest=function(){return si},this.setScissorTest=function(Ft){Nn.setScissorTest(si=Ft)},this.setOpaqueSort=function(Ft){an=Ft},this.setTransparentSort=function(Ft){En=Ft},this.getClearColor=function(Ft){return Ft.copy(Fn.getClearColor())},this.setClearColor=function(){Fn.setClearColor(...arguments)},this.getClearAlpha=function(){return Fn.getClearAlpha()},this.setClearAlpha=function(){Fn.setClearAlpha(...arguments)},this.clear=function(Ft=!0,Kt=!0,en=!0){let nn=0;if(Ft){let Qt=!1;if(qt!==null){let _n=qt.texture.format;Qt=_n===Ao||_n===To||_n===Eo}if(Qt){let _n=qt.texture.type,An=_n===c||_n===lr||_n===Ir||_n===cr||_n===So||_n===bo,Dn=Fn.getClearColor(),In=Fn.getClearAlpha(),{r:Wn,g:qn,b:Hn}=Dn;if(An)Ut[0]=Wn,Ut[1]=qn,Ut[2]=Hn,Ut[3]=In,Zt.clearBufferuiv(Zt.COLOR,0,Ut);else Ot[0]=Wn,Ot[1]=qn,Ot[2]=Hn,Ot[3]=In,Zt.clearBufferiv(Zt.COLOR,0,Ot)}else nn|=Zt.COLOR_BUFFER_BIT}if(Kt)nn|=Zt.DEPTH_BUFFER_BIT;if(en)nn|=Zt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);Zt.clear(nn)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){xt.removeEventListener("webglcontextlost",Tn,!1),xt.removeEventListener("webglcontextrestored",Mn,!1),xt.removeEventListener("webglcontextcreationerror",Ln,!1),Fn.dispose(),pn.dispose(),on.dispose(),kn.dispose(),Ri.dispose(),Ai.dispose(),Nt.dispose(),zn.dispose(),Rn.dispose(),jt.dispose(),Jt.dispose(),Jt.removeEventListener("sessionstart",$i),Jt.removeEventListener("sessionend",Ki),bs.stop()};function Tn(Ft){Ft.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),Wt=!0}function Mn(){console.log("THREE.WebGLRenderer: Context Restored."),Wt=!1;let Ft=gi.autoReset,Kt=vn.enabled,en=vn.autoUpdate,nn=vn.needsUpdate,Qt=vn.type;ei(),gi.autoReset=Ft,vn.enabled=Kt,vn.autoUpdate=en,vn.needsUpdate=nn,vn.type=Qt}function Ln(Ft){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",Ft.statusMessage)}function mn(Ft){let Kt=Ft.target;Kt.removeEventListener("dispose",mn),dn(Kt)}function dn(Ft){Un(Ft),kn.remove(Ft)}function Un(Ft){let Kt=kn.get(Ft).programs;if(Kt!==void 0){if(Kt.forEach(function(en){jt.releaseProgram(en)}),Ft.isShaderMaterial)jt.releaseShaderCache(Ft)}}this.renderBufferDirect=function(Ft,Kt,en,nn,Qt,_n){if(Kt===null)Kt=Jn;let An=Qt.isMesh&&Qt.matrixWorld.determinant()<0,Dn=Yh(Ft,Kt,en,nn,Qt);Nn.setMaterial(nn,An);let In=en.index,Wn=1;if(nn.wireframe===!0){if(In=Gt.getWireframeAttribute(en),In===void 0)return;Wn=2}let qn=en.drawRange,Hn=en.attributes.position,ii=qn.start*Wn,hi=(qn.start+qn.count)*Wn;if(_n!==null)ii=Math.max(ii,_n.start*Wn),hi=Math.min(hi,(_n.start+_n.count)*Wn);if(In!==null)ii=Math.max(ii,0),hi=Math.min(hi,In.count);else if(Hn!==void 0&&Hn!==null)ii=Math.max(ii,0),hi=Math.min(hi,Hn.count);let vi=hi-ii;if(vi<0||vi===1/0)return;zn.setup(Qt,nn,Dn,en,In);let pi,di=xn;if(In!==null)pi=Mi.get(In),di=wn,di.setIndex(pi);if(Qt.isMesh)if(nn.wireframe===!0)Nn.setLineWidth(nn.wireframeLinewidth*Ti()),di.setMode(Zt.LINES);else di.setMode(Zt.TRIANGLES);else if(Qt.isLine){let Gn=nn.linewidth;if(Gn===void 0)Gn=1;if(Nn.setLineWidth(Gn*Ti()),Qt.isLineSegments)di.setMode(Zt.LINES);else if(Qt.isLineLoop)di.setMode(Zt.LINE_LOOP);else di.setMode(Zt.LINE_STRIP)}else if(Qt.isPoints)di.setMode(Zt.POINTS);else if(Qt.isSprite)di.setMode(Zt.TRIANGLES);if(Qt.isBatchedMesh)if(Qt._multiDrawInstances!==null)rr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),di.renderMultiDrawInstances(Qt._multiDrawStarts,Qt._multiDrawCounts,Qt._multiDrawCount,Qt._multiDrawInstances);else if(!Qn.get("WEBGL_multi_draw")){let{_multiDrawStarts:Gn,_multiDrawCounts:_i,_multiDrawCount:ai}=Qt,Ni=In?Mi.get(In).bytesPerElement:1,Bs=kn.get(nn).currentProgram.getUniforms();for(let Fi=0;Fi<ai;Fi++)Bs.setValue(Zt,"_gl_DrawID",Fi),di.render(Gn[Fi]/Ni,_i[Fi])}else di.renderMultiDraw(Qt._multiDrawStarts,Qt._multiDrawCounts,Qt._multiDrawCount);else if(Qt.isInstancedMesh)di.renderInstances(ii,vi,Qt.count);else if(en.isInstancedBufferGeometry){let Gn=en._maxInstanceCount!==void 0?en._maxInstanceCount:1/0,_i=Math.min(en.instanceCount,Gn);di.renderInstances(ii,vi,_i)}else di.render(ii,vi)};function Kn(Ft,Kt,en){if(Ft.transparent===!0&&Ft.side===E&&Ft.forceSinglePass===!1)Ft.side=B,Ft.needsUpdate=!0,kr(Ft,Kt,en),Ft.side=Z,Ft.needsUpdate=!0,kr(Ft,Kt,en),Ft.side=E;else kr(Ft,Kt,en)}this.compile=function(Ft,Kt,en=null){if(en===null)en=Ft;if(Dt=on.get(en),Dt.init(Kt),Vt.push(Dt),en.traverseVisible(function(Qt){if(Qt.isLight&&Qt.layers.test(Kt.layers)){if(Dt.pushLight(Qt),Qt.castShadow)Dt.pushShadow(Qt)}}),Ft!==en)Ft.traverseVisible(function(Qt){if(Qt.isLight&&Qt.layers.test(Kt.layers)){if(Dt.pushLight(Qt),Qt.castShadow)Dt.pushShadow(Qt)}});Dt.setupLights();let nn=new Set;return Ft.traverse(function(Qt){if(!(Qt.isMesh||Qt.isPoints||Qt.isLine||Qt.isSprite))return;let _n=Qt.material;if(_n)if(Array.isArray(_n))for(let An=0;An<_n.length;An++){let Dn=_n[An];Kn(Dn,en,Qt),nn.add(Dn)}else Kn(_n,en,Qt),nn.add(_n)}),Dt=Vt.pop(),nn},this.compileAsync=function(Ft,Kt,en=null){let nn=this.compile(Ft,Kt,en);return new Promise((Qt)=>{function _n(){if(nn.forEach(function(An){if(kn.get(An).currentProgram.isReady())nn.delete(An)}),nn.size===0){Qt(Ft);return}setTimeout(_n,10)}if(Qn.get("KHR_parallel_shader_compile")!==null)_n();else setTimeout(_n,10)})};let ui=null;function ci(Ft){if(ui)ui(Ft)}function $i(){bs.stop()}function Ki(){bs.start()}let bs=new Nh;if(bs.setAnimationLoop(ci),typeof self<"u")bs.setContext(self);this.setAnimationLoop=function(Ft){ui=Ft,Jt.setAnimationLoop(Ft),Ft===null?bs.stop():bs.start()},Jt.addEventListener("sessionstart",$i),Jt.addEventListener("sessionend",Ki),this.render=function(Ft,Kt){if(Kt!==void 0&&Kt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Wt===!0)return;if(Ft.matrixWorldAutoUpdate===!0)Ft.updateMatrixWorld();if(Kt.parent===null&&Kt.matrixWorldAutoUpdate===!0)Kt.updateMatrixWorld();if(Jt.enabled===!0&&Jt.isPresenting===!0){if(Jt.cameraAutoUpdate===!0)Jt.updateCamera(Kt);Kt=Jt.getCamera()}if(Ft.isScene===!0)Ft.onBeforeRender(Bt,Ft,Kt,qt);if(Dt=on.get(Ft,Vt.length),Dt.init(Kt),Vt.push(Dt),bn.multiplyMatrices(Kt.projectionMatrix,Kt.matrixWorldInverse),yi.setFromProjectionMatrix(bn,Wo,Kt.reversedDepth),un=this.localClippingEnabled,ri=Pn.init(this.clippingPlanes,un),zt=pn.get(Ft,Lt.length),zt.init(),Lt.push(zt),Jt.enabled===!0&&Jt.isPresenting===!0){let _n=Bt.xr.getDepthSensingMesh();if(_n!==null)Ba(_n,Kt,-1/0,Bt.sortObjects)}if(Ba(Ft,Kt,0,Bt.sortObjects),zt.finish(),Bt.sortObjects===!0)zt.sort(an,En);if($n=Jt.enabled===!1||Jt.isPresenting===!1||Jt.hasDepthSensing()===!1,$n)Fn.addToRenderList(zt,Ft);if(this.info.render.frame++,ri===!0)Pn.beginShadows();let en=Dt.state.shadowsArray;if(vn.render(en,Ft,Kt),ri===!0)Pn.endShadows();if(this.info.autoReset===!0)this.info.reset();let nn=zt.opaque,Qt=zt.transmissive;if(Dt.setupLights(),Kt.isArrayCamera){let _n=Kt.cameras;if(Qt.length>0)for(let An=0,Dn=_n.length;An<Dn;An++){let In=_n[An];vl(nn,Qt,Ft,In)}if($n)Fn.render(Ft);for(let An=0,Dn=_n.length;An<Dn;An++){let In=_n[An];xl(zt,Ft,In,In.viewport)}}else{if(Qt.length>0)vl(nn,Qt,Ft,Kt);if($n)Fn.render(Ft);xl(zt,Ft,Kt)}if(qt!==null&&Xt===0)Vn.updateMultisampleRenderTarget(qt),Vn.updateRenderTargetMipmap(qt);if(Ft.isScene===!0)Ft.onAfterRender(Bt,Ft,Kt);if(zn.resetDefaultState(),tn=-1,kt=null,Vt.pop(),Vt.length>0){if(Dt=Vt[Vt.length-1],ri===!0)Pn.setGlobalState(Bt.clippingPlanes,Dt.state.camera)}else Dt=null;if(Lt.pop(),Lt.length>0)zt=Lt[Lt.length-1];else zt=null};function Ba(Ft,Kt,en,nn){if(Ft.visible===!1)return;if(Ft.layers.test(Kt.layers)){if(Ft.isGroup)en=Ft.renderOrder;else if(Ft.isLOD){if(Ft.autoUpdate===!0)Ft.update(Kt)}else if(Ft.isLight){if(Dt.pushLight(Ft),Ft.castShadow)Dt.pushShadow(Ft)}else if(Ft.isSprite){if(!Ft.frustumCulled||yi.intersectsSprite(Ft)){if(nn)On.setFromMatrixPosition(Ft.matrixWorld).applyMatrix4(bn);let An=Nt.update(Ft),Dn=Ft.material;if(Dn.visible)zt.push(Ft,An,Dn,en,On.z,null)}}else if(Ft.isMesh||Ft.isLine||Ft.isPoints){if(!Ft.frustumCulled||yi.intersectsObject(Ft)){let An=Nt.update(Ft),Dn=Ft.material;if(nn){if(Ft.boundingSphere!==void 0){if(Ft.boundingSphere===null)Ft.computeBoundingSphere();On.copy(Ft.boundingSphere.center)}else{if(An.boundingSphere===null)An.computeBoundingSphere();On.copy(An.boundingSphere.center)}On.applyMatrix4(Ft.matrixWorld).applyMatrix4(bn)}if(Array.isArray(Dn)){let In=An.groups;for(let Wn=0,qn=In.length;Wn<qn;Wn++){let Hn=In[Wn],ii=Dn[Hn.materialIndex];if(ii&&ii.visible)zt.push(Ft,An,ii,en,On.z,Hn)}}else if(Dn.visible)zt.push(Ft,An,Dn,en,On.z,null)}}}let _n=Ft.children;for(let An=0,Dn=_n.length;An<Dn;An++)Ba(_n[An],Kt,en,nn)}function xl(Ft,Kt,en,nn){let{opaque:Qt,transmissive:_n,transparent:An}=Ft;if(Dt.setupLightsView(en),ri===!0)Pn.setGlobalState(Bt.clippingPlanes,en);if(nn)Nn.viewport(Ht.copy(nn));if(Qt.length>0)zr(Qt,Kt,en);if(_n.length>0)zr(_n,Kt,en);if(An.length>0)zr(An,Kt,en);Nn.buffers.depth.setTest(!0),Nn.buffers.depth.setMask(!0),Nn.buffers.color.setMask(!0),Nn.setPolygonOffset(!1)}function vl(Ft,Kt,en,nn){if((en.isScene===!0?en.overrideMaterial:null)!==null)return;if(Dt.state.transmissionRenderTarget[nn.id]===void 0)Dt.state.transmissionRenderTarget[nn.id]=new ds(1,1,{generateMipmaps:!0,type:Qn.has("EXT_color_buffer_half_float")||Qn.has("EXT_color_buffer_float")?_:c,minFilter:N,samples:4,stencilBuffer:St,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:l.workingColorSpace});let _n=Dt.state.transmissionRenderTarget[nn.id],An=nn.viewport||Ht;_n.setSize(An.z*Bt.transmissionResolutionScale,An.w*Bt.transmissionResolutionScale);let Dn=Bt.getRenderTarget(),In=Bt.getActiveCubeFace(),Wn=Bt.getActiveMipmapLevel();if(Bt.setRenderTarget(_n),Bt.getClearColor(ln),sn=Bt.getClearAlpha(),sn<1)Bt.setClearColor(16777215,0.5);if(Bt.clear(),$n)Fn.render(en);let qn=Bt.toneMapping;Bt.toneMapping=us;let Hn=nn.viewport;if(nn.viewport!==void 0)nn.viewport=void 0;if(Dt.setupLightsView(nn),ri===!0)Pn.setGlobalState(Bt.clippingPlanes,nn);if(zr(Ft,en,nn),Vn.updateMultisampleRenderTarget(_n),Vn.updateRenderTargetMipmap(_n),Qn.has("WEBGL_multisampled_render_to_texture")===!1){let ii=!1;for(let hi=0,vi=Kt.length;hi<vi;hi++){let pi=Kt[hi],{object:di,geometry:Gn,material:_i,group:ai}=pi;if(_i.side===E&&di.layers.test(nn.layers)){let Ni=_i.side;_i.side=B,_i.needsUpdate=!0,yl(di,en,nn,Gn,_i,ai),_i.side=Ni,_i.needsUpdate=!0,ii=!0}}if(ii===!0)Vn.updateMultisampleRenderTarget(_n),Vn.updateRenderTargetMipmap(_n)}if(Bt.setRenderTarget(Dn,In,Wn),Bt.setClearColor(ln,sn),Hn!==void 0)nn.viewport=Hn;Bt.toneMapping=qn}function zr(Ft,Kt,en){let nn=Kt.isScene===!0?Kt.overrideMaterial:null;for(let Qt=0,_n=Ft.length;Qt<_n;Qt++){let An=Ft[Qt],{object:Dn,geometry:In,group:Wn,material:qn}=An;if(qn.allowOverride===!0&&nn!==null)qn=nn;if(Dn.layers.test(en.layers))yl(Dn,Kt,en,In,qn,Wn)}}function yl(Ft,Kt,en,nn,Qt,_n){if(Ft.onBeforeRender(Bt,Kt,en,nn,Qt,_n),Ft.modelViewMatrix.multiplyMatrices(en.matrixWorldInverse,Ft.matrixWorld),Ft.normalMatrix.getNormalMatrix(Ft.modelViewMatrix),Qt.onBeforeRender(Bt,Kt,en,nn,Ft,_n),Qt.transparent===!0&&Qt.side===E&&Qt.forceSinglePass===!1)Qt.side=B,Qt.needsUpdate=!0,Bt.renderBufferDirect(en,Kt,nn,Qt,Ft,_n),Qt.side=Z,Qt.needsUpdate=!0,Bt.renderBufferDirect(en,Kt,nn,Qt,Ft,_n),Qt.side=E;else Bt.renderBufferDirect(en,Kt,nn,Qt,Ft,_n);Ft.onAfterRender(Bt,Kt,en,nn,Qt,_n)}function kr(Ft,Kt,en){if(Kt.isScene!==!0)Kt=Jn;let nn=kn.get(Ft),Qt=Dt.state.lights,_n=Dt.state.shadowsArray,An=Qt.state.version,Dn=jt.getParameters(Ft,Qt.state,_n,Kt,en),In=jt.getProgramCacheKey(Dn),Wn=nn.programs;if(nn.environment=Ft.isMeshStandardMaterial?Kt.environment:null,nn.fog=Kt.fog,nn.envMap=(Ft.isMeshStandardMaterial?Ai:Ri).get(Ft.envMap||nn.environment),nn.envMapRotation=nn.environment!==null&&Ft.envMap===null?Kt.environmentRotation:Ft.envMapRotation,Wn===void 0)Ft.addEventListener("dispose",mn),Wn=new Map,nn.programs=Wn;let qn=Wn.get(In);if(qn!==void 0){if(nn.currentProgram===qn&&nn.lightsStateVersion===An)return Sl(Ft,Dn),qn}else Dn.uniforms=jt.getUniforms(Ft),Ft.onBeforeCompile(Dn,Bt),qn=jt.acquireProgram(Dn,In),Wn.set(In,qn),nn.uniforms=Dn.uniforms;let Hn=nn.uniforms;if(!Ft.isShaderMaterial&&!Ft.isRawShaderMaterial||Ft.clipping===!0)Hn.clippingPlanes=Pn.uniform;if(Sl(Ft,Dn),nn.needsLights=Jh(Ft),nn.lightsStateVersion=An,nn.needsLights)Hn.ambientLightColor.value=Qt.state.ambient,Hn.lightProbe.value=Qt.state.probe,Hn.directionalLights.value=Qt.state.directional,Hn.directionalLightShadows.value=Qt.state.directionalShadow,Hn.spotLights.value=Qt.state.spot,Hn.spotLightShadows.value=Qt.state.spotShadow,Hn.rectAreaLights.value=Qt.state.rectArea,Hn.ltc_1.value=Qt.state.rectAreaLTC1,Hn.ltc_2.value=Qt.state.rectAreaLTC2,Hn.pointLights.value=Qt.state.point,Hn.pointLightShadows.value=Qt.state.pointShadow,Hn.hemisphereLights.value=Qt.state.hemi,Hn.directionalShadowMap.value=Qt.state.directionalShadowMap,Hn.directionalShadowMatrix.value=Qt.state.directionalShadowMatrix,Hn.spotShadowMap.value=Qt.state.spotShadowMap,Hn.spotLightMatrix.value=Qt.state.spotLightMatrix,Hn.spotLightMap.value=Qt.state.spotLightMap,Hn.pointShadowMap.value=Qt.state.pointShadowMap,Hn.pointShadowMatrix.value=Qt.state.pointShadowMatrix;return nn.currentProgram=qn,nn.uniformsList=null,qn}function Ml(Ft){if(Ft.uniformsList===null){let Kt=Ft.currentProgram.getUniforms();Ft.uniformsList=Br.seqWithValue(Kt.seq,Ft.uniforms)}return Ft.uniformsList}function Sl(Ft,Kt){let en=kn.get(Ft);en.outputColorSpace=Kt.outputColorSpace,en.batching=Kt.batching,en.batchingColor=Kt.batchingColor,en.instancing=Kt.instancing,en.instancingColor=Kt.instancingColor,en.instancingMorph=Kt.instancingMorph,en.skinning=Kt.skinning,en.morphTargets=Kt.morphTargets,en.morphNormals=Kt.morphNormals,en.morphColors=Kt.morphColors,en.morphTargetsCount=Kt.morphTargetsCount,en.numClippingPlanes=Kt.numClippingPlanes,en.numIntersection=Kt.numClipIntersection,en.vertexAlphas=Kt.vertexAlphas,en.vertexTangents=Kt.vertexTangents,en.toneMapping=Kt.toneMapping}function Yh(Ft,Kt,en,nn,Qt){if(Kt.isScene!==!0)Kt=Jn;Vn.resetTextureUnits();let _n=Kt.fog,An=nn.isMeshStandardMaterial?Kt.environment:null,Dn=qt===null?Bt.outputColorSpace:qt.isXRRenderTarget===!0?qt.texture.colorSpace:x,In=(nn.isMeshStandardMaterial?Ai:Ri).get(nn.envMap||An),Wn=nn.vertexColors===!0&&!!en.attributes.color&&en.attributes.color.itemSize===4,qn=!!en.attributes.tangent&&(!!nn.normalMap||nn.anisotropy>0),Hn=!!en.morphAttributes.position,ii=!!en.morphAttributes.normal,hi=!!en.morphAttributes.color,vi=us;if(nn.toneMapped){if(qt===null||qt.isXRRenderTarget===!0)vi=Bt.toneMapping}let pi=en.morphAttributes.position||en.morphAttributes.normal||en.morphAttributes.color,di=pi!==void 0?pi.length:0,Gn=kn.get(nn),_i=Dt.state.lights;if(ri===!0){if(un===!0||Ft!==kt){let Li=Ft===kt&&nn.id===tn;Pn.setState(nn,Ft,Li)}}let ai=!1;if(nn.version===Gn.__version){if(Gn.needsLights&&Gn.lightsStateVersion!==_i.state.version)ai=!0;else if(Gn.outputColorSpace!==Dn)ai=!0;else if(Qt.isBatchedMesh&&Gn.batching===!1)ai=!0;else if(!Qt.isBatchedMesh&&Gn.batching===!0)ai=!0;else if(Qt.isBatchedMesh&&Gn.batchingColor===!0&&Qt.colorTexture===null)ai=!0;else if(Qt.isBatchedMesh&&Gn.batchingColor===!1&&Qt.colorTexture!==null)ai=!0;else if(Qt.isInstancedMesh&&Gn.instancing===!1)ai=!0;else if(!Qt.isInstancedMesh&&Gn.instancing===!0)ai=!0;else if(Qt.isSkinnedMesh&&Gn.skinning===!1)ai=!0;else if(!Qt.isSkinnedMesh&&Gn.skinning===!0)ai=!0;else if(Qt.isInstancedMesh&&Gn.instancingColor===!0&&Qt.instanceColor===null)ai=!0;else if(Qt.isInstancedMesh&&Gn.instancingColor===!1&&Qt.instanceColor!==null)ai=!0;else if(Qt.isInstancedMesh&&Gn.instancingMorph===!0&&Qt.morphTexture===null)ai=!0;else if(Qt.isInstancedMesh&&Gn.instancingMorph===!1&&Qt.morphTexture!==null)ai=!0;else if(Gn.envMap!==In)ai=!0;else if(nn.fog===!0&&Gn.fog!==_n)ai=!0;else if(Gn.numClippingPlanes!==void 0&&(Gn.numClippingPlanes!==Pn.numPlanes||Gn.numIntersection!==Pn.numIntersection))ai=!0;else if(Gn.vertexAlphas!==Wn)ai=!0;else if(Gn.vertexTangents!==qn)ai=!0;else if(Gn.morphTargets!==Hn)ai=!0;else if(Gn.morphNormals!==ii)ai=!0;else if(Gn.morphColors!==hi)ai=!0;else if(Gn.toneMapping!==vi)ai=!0;else if(Gn.morphTargetsCount!==di)ai=!0}else ai=!0,Gn.__version=nn.version;let Ni=Gn.currentProgram;if(ai===!0)Ni=kr(nn,Kt,Qt);let Bs=!1,Fi=!1,fr=!1,xi=Ni.getUniforms(),Hi=Gn.uniforms;if(Nn.useProgram(Ni.program))Bs=!0,Fi=!0,fr=!0;if(nn.id!==tn)tn=nn.id,Fi=!0;if(Bs||kt!==Ft){if(Nn.buffers.depth.getReversed()&&Ft.reversedDepth!==!0)Ft._reversedDepth=!0,Ft.updateProjectionMatrix();xi.setValue(Zt,"projectionMatrix",Ft.projectionMatrix),xi.setValue(Zt,"viewMatrix",Ft.matrixWorldInverse);let Ui=xi.map.cameraPosition;if(Ui!==void 0)Ui.setValue(Zt,yn.setFromMatrixPosition(Ft.matrixWorld));if(Zn.logarithmicDepthBuffer)xi.setValue(Zt,"logDepthBufFC",2/(Math.log(Ft.far+1)/Math.LN2));if(nn.isMeshPhongMaterial||nn.isMeshToonMaterial||nn.isMeshLambertMaterial||nn.isMeshBasicMaterial||nn.isMeshStandardMaterial||nn.isShaderMaterial)xi.setValue(Zt,"isOrthographic",Ft.isOrthographicCamera===!0);if(kt!==Ft)kt=Ft,Fi=!0,fr=!0}if(Qt.isSkinnedMesh){xi.setOptional(Zt,Qt,"bindMatrix"),xi.setOptional(Zt,Qt,"bindMatrixInverse");let Li=Qt.skeleton;if(Li){if(Li.boneTexture===null)Li.computeBoneTexture();xi.setValue(Zt,"boneTexture",Li.boneTexture,Vn)}}if(Qt.isBatchedMesh){if(xi.setOptional(Zt,Qt,"batchingTexture"),xi.setValue(Zt,"batchingTexture",Qt._matricesTexture,Vn),xi.setOptional(Zt,Qt,"batchingIdTexture"),xi.setValue(Zt,"batchingIdTexture",Qt._indirectTexture,Vn),xi.setOptional(Zt,Qt,"batchingColorTexture"),Qt._colorsTexture!==null)xi.setValue(Zt,"batchingColorTexture",Qt._colorsTexture,Vn)}let Gi=en.morphAttributes;if(Gi.position!==void 0||Gi.normal!==void 0||Gi.color!==void 0)Xn.update(Qt,en,Ni);if(Fi||Gn.receiveShadow!==Qt.receiveShadow)Gn.receiveShadow=Qt.receiveShadow,xi.setValue(Zt,"receiveShadow",Qt.receiveShadow);if(nn.isMeshGouraudMaterial&&nn.envMap!==null)Hi.envMap.value=In,Hi.flipEnvMap.value=In.isCubeTexture&&In.isRenderTargetTexture===!1?-1:1;if(nn.isMeshStandardMaterial&&nn.envMap===null&&Kt.environment!==null)Hi.envMapIntensity.value=Kt.environmentIntensity;if(Fi){if(xi.setValue(Zt,"toneMappingExposure",Bt.toneMappingExposure),Gn.needsLights)Zh(Hi,fr);if(_n&&nn.fog===!0)hn.refreshFogUniforms(Hi,_n);hn.refreshMaterialUniforms(Hi,nn,gn,cn,Dt.state.transmissionRenderTarget[Ft.id]),Br.upload(Zt,Ml(Gn),Hi,Vn)}if(nn.isShaderMaterial&&nn.uniformsNeedUpdate===!0)Br.upload(Zt,Ml(Gn),Hi,Vn),nn.uniformsNeedUpdate=!1;if(nn.isSpriteMaterial)xi.setValue(Zt,"center",Qt.center);if(xi.setValue(Zt,"modelViewMatrix",Qt.modelViewMatrix),xi.setValue(Zt,"normalMatrix",Qt.normalMatrix),xi.setValue(Zt,"modelMatrix",Qt.matrixWorld),nn.isShaderMaterial||nn.isRawShaderMaterial){let Li=nn.uniformsGroups;for(let Ui=0,za=Li.length;Ui<za;Ui++){let Es=Li[Ui];Rn.update(Es,Ni),Rn.bind(Es,Ni)}}return Ni}function Zh(Ft,Kt){Ft.ambientLightColor.needsUpdate=Kt,Ft.lightProbe.needsUpdate=Kt,Ft.directionalLights.needsUpdate=Kt,Ft.directionalLightShadows.needsUpdate=Kt,Ft.pointLights.needsUpdate=Kt,Ft.pointLightShadows.needsUpdate=Kt,Ft.spotLights.needsUpdate=Kt,Ft.spotLightShadows.needsUpdate=Kt,Ft.rectAreaLights.needsUpdate=Kt,Ft.hemisphereLights.needsUpdate=Kt}function Jh(Ft){return Ft.isMeshLambertMaterial||Ft.isMeshToonMaterial||Ft.isMeshPhongMaterial||Ft.isMeshStandardMaterial||Ft.isShadowMaterial||Ft.isShaderMaterial&&Ft.lights===!0}this.getActiveCubeFace=function(){return $t},this.getActiveMipmapLevel=function(){return Xt},this.getRenderTarget=function(){return qt},this.setRenderTargetTextures=function(Ft,Kt,en){let nn=kn.get(Ft);if(nn.__autoAllocateDepthBuffer=Ft.resolveDepthBuffer===!1,nn.__autoAllocateDepthBuffer===!1)nn.__useRenderToTexture=!1;kn.get(Ft.texture).__webglTexture=Kt,kn.get(Ft.depthTexture).__webglTexture=nn.__autoAllocateDepthBuffer?void 0:en,nn.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(Ft,Kt){let en=kn.get(Ft);en.__webglFramebuffer=Kt,en.__useDefaultFramebuffer=Kt===void 0};let $h=Zt.createFramebuffer();this.setRenderTarget=function(Ft,Kt=0,en=0){qt=Ft,$t=Kt,Xt=en;let nn=!0,Qt=null,_n=!1,An=!1;if(Ft){let In=kn.get(Ft);if(In.__useDefaultFramebuffer!==void 0)Nn.bindFramebuffer(Zt.FRAMEBUFFER,null),nn=!1;else if(In.__webglFramebuffer===void 0)Vn.setupRenderTarget(Ft);else if(In.__hasExternalTextures)Vn.rebindTextures(Ft,kn.get(Ft.texture).__webglTexture,kn.get(Ft.depthTexture).__webglTexture);else if(Ft.depthBuffer){let Hn=Ft.depthTexture;if(In.__boundDepthTexture!==Hn){if(Hn!==null&&kn.has(Hn)&&(Ft.width!==Hn.image.width||Ft.height!==Hn.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Vn.setupDepthRenderbuffer(Ft)}}let Wn=Ft.texture;if(Wn.isData3DTexture||Wn.isDataArrayTexture||Wn.isCompressedArrayTexture)An=!0;let qn=kn.get(Ft).__webglFramebuffer;if(Ft.isWebGLCubeRenderTarget){if(Array.isArray(qn[Kt]))Qt=qn[Kt][en];else Qt=qn[Kt];_n=!0}else if(Ft.samples>0&&Vn.useMultisampledRTT(Ft)===!1)Qt=kn.get(Ft).__webglMultisampledFramebuffer;else if(Array.isArray(qn))Qt=qn[en];else Qt=qn;Ht.copy(Ft.viewport),Yt.copy(Ft.scissor),rn=Ft.scissorTest}else Ht.copy(Cn).multiplyScalar(gn).floor(),Yt.copy(Yn).multiplyScalar(gn).floor(),rn=si;if(en!==0)Qt=$h;if(Nn.bindFramebuffer(Zt.FRAMEBUFFER,Qt)&&nn)Nn.drawBuffers(Ft,Qt);if(Nn.viewport(Ht),Nn.scissor(Yt),Nn.setScissorTest(rn),_n){let In=kn.get(Ft.texture);Zt.framebufferTexture2D(Zt.FRAMEBUFFER,Zt.COLOR_ATTACHMENT0,Zt.TEXTURE_CUBE_MAP_POSITIVE_X+Kt,In.__webglTexture,en)}else if(An){let In=Kt;for(let Wn=0;Wn<Ft.textures.length;Wn++){let qn=kn.get(Ft.textures[Wn]);Zt.framebufferTextureLayer(Zt.FRAMEBUFFER,Zt.COLOR_ATTACHMENT0+Wn,qn.__webglTexture,en,In)}}else if(Ft!==null&&en!==0){let In=kn.get(Ft.texture);Zt.framebufferTexture2D(Zt.FRAMEBUFFER,Zt.COLOR_ATTACHMENT0,Zt.TEXTURE_2D,In.__webglTexture,en)}tn=-1},this.readRenderTargetPixels=function(Ft,Kt,en,nn,Qt,_n,An,Dn=0){if(!(Ft&&Ft.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let In=kn.get(Ft).__webglFramebuffer;if(Ft.isWebGLCubeRenderTarget&&An!==void 0)In=In[An];if(In){Nn.bindFramebuffer(Zt.FRAMEBUFFER,In);try{let Wn=Ft.textures[Dn],{format:qn,type:Hn}=Wn;if(!Zn.textureFormatReadable(qn)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Zn.textureTypeReadable(Hn)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(Kt>=0&&Kt<=Ft.width-nn&&(en>=0&&en<=Ft.height-Qt)){if(Ft.textures.length>1)Zt.readBuffer(Zt.COLOR_ATTACHMENT0+Dn);Zt.readPixels(Kt,en,nn,Qt,Bn.convert(qn),Bn.convert(Hn),_n)}}finally{let Wn=qt!==null?kn.get(qt).__webglFramebuffer:null;Nn.bindFramebuffer(Zt.FRAMEBUFFER,Wn)}}},this.readRenderTargetPixelsAsync=async function(Ft,Kt,en,nn,Qt,_n,An,Dn=0){if(!(Ft&&Ft.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let In=kn.get(Ft).__webglFramebuffer;if(Ft.isWebGLCubeRenderTarget&&An!==void 0)In=In[An];if(In)if(Kt>=0&&Kt<=Ft.width-nn&&(en>=0&&en<=Ft.height-Qt)){Nn.bindFramebuffer(Zt.FRAMEBUFFER,In);let Wn=Ft.textures[Dn],{format:qn,type:Hn}=Wn;if(!Zn.textureFormatReadable(qn))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Zn.textureTypeReadable(Hn))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ii=Zt.createBuffer();if(Zt.bindBuffer(Zt.PIXEL_PACK_BUFFER,ii),Zt.bufferData(Zt.PIXEL_PACK_BUFFER,_n.byteLength,Zt.STREAM_READ),Ft.textures.length>1)Zt.readBuffer(Zt.COLOR_ATTACHMENT0+Dn);Zt.readPixels(Kt,en,nn,Qt,Bn.convert(qn),Bn.convert(Hn),0);let hi=qt!==null?kn.get(qt).__webglFramebuffer:null;Nn.bindFramebuffer(Zt.FRAMEBUFFER,hi);let vi=Zt.fenceSync(Zt.SYNC_GPU_COMMANDS_COMPLETE,0);return Zt.flush(),await eh(Zt,vi,4),Zt.bindBuffer(Zt.PIXEL_PACK_BUFFER,ii),Zt.getBufferSubData(Zt.PIXEL_PACK_BUFFER,0,_n),Zt.deleteBuffer(ii),Zt.deleteSync(vi),_n}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(Ft,Kt=null,en=0){let nn=Math.pow(2,-en),Qt=Math.floor(Ft.image.width*nn),_n=Math.floor(Ft.image.height*nn),An=Kt!==null?Kt.x:0,Dn=Kt!==null?Kt.y:0;Vn.setTexture2D(Ft,0),Zt.copyTexSubImage2D(Zt.TEXTURE_2D,en,0,0,An,Dn,Qt,_n),Nn.unbindTexture()};let Kh=Zt.createFramebuffer(),Qh=Zt.createFramebuffer();if(this.copyTextureToTexture=function(Ft,Kt,en=null,nn=null,Qt=0,_n=null){if(_n===null)if(Qt!==0)rr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_n=Qt,Qt=0;else _n=0;let An,Dn,In,Wn,qn,Hn,ii,hi,vi,pi=Ft.isCompressedTexture?Ft.mipmaps[_n]:Ft.image;if(en!==null)An=en.max.x-en.min.x,Dn=en.max.y-en.min.y,In=en.isBox3?en.max.z-en.min.z:1,Wn=en.min.x,qn=en.min.y,Hn=en.isBox3?en.min.z:0;else{let Gi=Math.pow(2,-Qt);if(An=Math.floor(pi.width*Gi),Dn=Math.floor(pi.height*Gi),Ft.isDataArrayTexture)In=pi.depth;else if(Ft.isData3DTexture)In=Math.floor(pi.depth*Gi);else In=1;Wn=0,qn=0,Hn=0}if(nn!==null)ii=nn.x,hi=nn.y,vi=nn.z;else ii=0,hi=0,vi=0;let di=Bn.convert(Kt.format),Gn=Bn.convert(Kt.type),_i;if(Kt.isData3DTexture)Vn.setTexture3D(Kt,0),_i=Zt.TEXTURE_3D;else if(Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)Vn.setTexture2DArray(Kt,0),_i=Zt.TEXTURE_2D_ARRAY;else Vn.setTexture2D(Kt,0),_i=Zt.TEXTURE_2D;Zt.pixelStorei(Zt.UNPACK_FLIP_Y_WEBGL,Kt.flipY),Zt.pixelStorei(Zt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Kt.premultiplyAlpha),Zt.pixelStorei(Zt.UNPACK_ALIGNMENT,Kt.unpackAlignment);let ai=Zt.getParameter(Zt.UNPACK_ROW_LENGTH),Ni=Zt.getParameter(Zt.UNPACK_IMAGE_HEIGHT),Bs=Zt.getParameter(Zt.UNPACK_SKIP_PIXELS),Fi=Zt.getParameter(Zt.UNPACK_SKIP_ROWS),fr=Zt.getParameter(Zt.UNPACK_SKIP_IMAGES);Zt.pixelStorei(Zt.UNPACK_ROW_LENGTH,pi.width),Zt.pixelStorei(Zt.UNPACK_IMAGE_HEIGHT,pi.height),Zt.pixelStorei(Zt.UNPACK_SKIP_PIXELS,Wn),Zt.pixelStorei(Zt.UNPACK_SKIP_ROWS,qn),Zt.pixelStorei(Zt.UNPACK_SKIP_IMAGES,Hn);let xi=Ft.isDataArrayTexture||Ft.isData3DTexture,Hi=Kt.isDataArrayTexture||Kt.isData3DTexture;if(Ft.isDepthTexture){let Gi=kn.get(Ft),Li=kn.get(Kt),Ui=kn.get(Gi.__renderTarget),za=kn.get(Li.__renderTarget);Nn.bindFramebuffer(Zt.READ_FRAMEBUFFER,Ui.__webglFramebuffer),Nn.bindFramebuffer(Zt.DRAW_FRAMEBUFFER,za.__webglFramebuffer);for(let Es=0;Es<In;Es++){if(xi)Zt.framebufferTextureLayer(Zt.READ_FRAMEBUFFER,Zt.COLOR_ATTACHMENT0,kn.get(Ft).__webglTexture,Qt,Hn+Es),Zt.framebufferTextureLayer(Zt.DRAW_FRAMEBUFFER,Zt.COLOR_ATTACHMENT0,kn.get(Kt).__webglTexture,_n,vi+Es);Zt.blitFramebuffer(Wn,qn,An,Dn,ii,hi,An,Dn,Zt.DEPTH_BUFFER_BIT,Zt.NEAREST)}Nn.bindFramebuffer(Zt.READ_FRAMEBUFFER,null),Nn.bindFramebuffer(Zt.DRAW_FRAMEBUFFER,null)}else if(Qt!==0||Ft.isRenderTargetTexture||kn.has(Ft)){let Gi=kn.get(Ft),Li=kn.get(Kt);Nn.bindFramebuffer(Zt.READ_FRAMEBUFFER,Kh),Nn.bindFramebuffer(Zt.DRAW_FRAMEBUFFER,Qh);for(let Ui=0;Ui<In;Ui++){if(xi)Zt.framebufferTextureLayer(Zt.READ_FRAMEBUFFER,Zt.COLOR_ATTACHMENT0,Gi.__webglTexture,Qt,Hn+Ui);else Zt.framebufferTexture2D(Zt.READ_FRAMEBUFFER,Zt.COLOR_ATTACHMENT0,Zt.TEXTURE_2D,Gi.__webglTexture,Qt);if(Hi)Zt.framebufferTextureLayer(Zt.DRAW_FRAMEBUFFER,Zt.COLOR_ATTACHMENT0,Li.__webglTexture,_n,vi+Ui);else Zt.framebufferTexture2D(Zt.DRAW_FRAMEBUFFER,Zt.COLOR_ATTACHMENT0,Zt.TEXTURE_2D,Li.__webglTexture,_n);if(Qt!==0)Zt.blitFramebuffer(Wn,qn,An,Dn,ii,hi,An,Dn,Zt.COLOR_BUFFER_BIT,Zt.NEAREST);else if(Hi)Zt.copyTexSubImage3D(_i,_n,ii,hi,vi+Ui,Wn,qn,An,Dn);else Zt.copyTexSubImage2D(_i,_n,ii,hi,Wn,qn,An,Dn)}Nn.bindFramebuffer(Zt.READ_FRAMEBUFFER,null),Nn.bindFramebuffer(Zt.DRAW_FRAMEBUFFER,null)}else if(Hi)if(Ft.isDataTexture||Ft.isData3DTexture)Zt.texSubImage3D(_i,_n,ii,hi,vi,An,Dn,In,di,Gn,pi.data);else if(Kt.isCompressedArrayTexture)Zt.compressedTexSubImage3D(_i,_n,ii,hi,vi,An,Dn,In,di,pi.data);else Zt.texSubImage3D(_i,_n,ii,hi,vi,An,Dn,In,di,Gn,pi);else if(Ft.isDataTexture)Zt.texSubImage2D(Zt.TEXTURE_2D,_n,ii,hi,An,Dn,di,Gn,pi.data);else if(Ft.isCompressedTexture)Zt.compressedTexSubImage2D(Zt.TEXTURE_2D,_n,ii,hi,pi.width,pi.height,di,pi.data);else Zt.texSubImage2D(Zt.TEXTURE_2D,_n,ii,hi,An,Dn,di,Gn,pi);if(Zt.pixelStorei(Zt.UNPACK_ROW_LENGTH,ai),Zt.pixelStorei(Zt.UNPACK_IMAGE_HEIGHT,Ni),Zt.pixelStorei(Zt.UNPACK_SKIP_PIXELS,Bs),Zt.pixelStorei(Zt.UNPACK_SKIP_ROWS,Fi),Zt.pixelStorei(Zt.UNPACK_SKIP_IMAGES,fr),_n===0&&Kt.generateMipmaps)Zt.generateMipmap(_i);Nn.unbindTexture()},this.initRenderTarget=function(Ft){if(kn.get(Ft).__webglFramebuffer===void 0)Vn.setupRenderTarget(Ft)},this.initTexture=function(Ft){if(Ft.isCubeTexture)Vn.setTextureCube(Ft,0);else if(Ft.isData3DTexture)Vn.setTexture3D(Ft,0);else if(Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)Vn.setTexture2DArray(Ft,0);else Vn.setTexture2D(Ft,0);Nn.unbindTexture()},this.resetState=function(){$t=0,Xt=0,qt=null,Nn.reset(),zn.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wo}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(_t){this._outputColorSpace=_t;let xt=this.getContext();xt.drawingBufferColorSpace=l._getDrawingBufferColorSpace(_t),xt.unpackColorSpace=l._getUnpackColorSpace()}}
export{et,Z,B,E,De,Le,ee,q,tt,nt,L,le,ce,w,we,N,c,C,_,Ne,Fe,xe,I,te,ne,de,ie,ue,Se,Oe,he,Ee,Ge,Ce,_e,oe,pe,fe,Ue,He,$e,ze,Qe,gt,it,At,Ve,Me,Y,p,x,yt,o,Q,e,l,v,We,U,F,r,f,n,P,i,me,y,g,A,t,O,S,s,Te,qe,Ie,se,Re,Ye,ot,Xe,ge,Ke,Ae,T,je,ke,st,at,H,V,ye,rt,lt,M,D,h,R,Je,Ze,b,d,u,a,k,ae,K,j,J,ct,G,W,dt,be,ut,ht,z,Be,X,pt,re,ft,m,Pe,ve,mt};
