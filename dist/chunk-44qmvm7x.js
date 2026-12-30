var oc="180";var lc=0,po=1,cc=2;var mo=1,hc=2,$i=3,Z=0,T=1,w=2,gs=0,Er=1,go=2,_o=3,xo=4,uc=5,ir=100,dc=101,fc=102,pc=103,mc=104,gc=200,_c=201,xc=202,vc=203,yc=204,Mc=205,Sc=206,bc=207,Ec=208,Tc=209,Ac=210,wc=211,Rc=212,Cc=213,Ic=214,da=0,fa=1,pa=2,Tr=3,ma=4,ga=5,_a=6,xa=7,Pc=0,Lc=1,Dc=2,ls=0,Uc=1,Nc=2,Fc=3,De=4,Oc=5,Bc=6,zc=7;var sr=301,ws=302,ae=303,va=304,Ar=306,q=1000,Je=1001,je=1002,P=1003,le=1004;var ce=1005;var E=1006,Ee=1007;var D=1008;var l=1009,kc=1010,Hc=1011,wr=1012,vo=1013,rr=1014,_=1015,x=1016,yo=1017,Mo=1018,ar=1020,Le=35902,ke=35899,Gc=1021,ve=1022,C=1023,ya=1026,Rr=1027,ee=1028,So=1029,te=1030,bo=1031;var Eo=1033,de=33776,ne=33777,he=33778,Se=33779,Fe=35840,To=35841,ue=35842,_e=35843,Ne=36196,xe=37492,we=37496,ie=37808,Ao=37809,wo=37810,Ro=37811,pe=37812,Co=37813,Io=37814,Po=37815,Lo=37816,Do=37817,Uo=37818,No=37819,Fo=37820,Oo=37821,fe=36492,Bo=36494,Oe=36495,Ue=36283,Ge=36284,He=36285,Qe=36286;var pt=2300,Ze=2301;var ft=0,ze=1,Ce=2;var Vc=3201;var Wc=0,Xc=1,z="",c="srgb",v="srgb-linear",zo="linear",hi="srgb";var qc=512,Yc=513,Zc=514,ko=515,Jc=516,$c=517,Kc=518,Qc=519;var Ho="300 es",Go=2000;class _s{addEventListener(gt,_t){if(this._listeners===void 0)this._listeners={};let xt=this._listeners;if(xt[gt]===void 0)xt[gt]=[];if(xt[gt].indexOf(_t)===-1)xt[gt].push(_t)}hasEventListener(gt,_t){let xt=this._listeners;if(xt===void 0)return!1;return xt[gt]!==void 0&&xt[gt].indexOf(_t)!==-1}removeEventListener(gt,_t){let xt=this._listeners;if(xt===void 0)return;let vt=xt[gt];if(vt!==void 0){let yt=vt.indexOf(_t);if(yt!==-1)vt.splice(yt,1)}}dispatchEvent(gt){let _t=this._listeners;if(_t===void 0)return;let xt=_t[gt.type];if(xt!==void 0){gt.target=this;let vt=xt.slice(0);for(let yt=0,Mt=vt.length;yt<Mt;yt++)vt[yt].call(this,gt);gt.target=null}}}var Ai=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ml=1234567,Sr=Math.PI/180,As=180/Math.PI;function Xi(){let gt=Math.random()*4294967295|0,_t=Math.random()*4294967295|0,xt=Math.random()*4294967295|0,vt=Math.random()*4294967295|0;return(Ai[gt&255]+Ai[gt>>8&255]+Ai[gt>>16&255]+Ai[gt>>24&255]+"-"+Ai[_t&255]+Ai[_t>>8&255]+"-"+Ai[_t>>16&15|64]+Ai[_t>>24&255]+"-"+Ai[xt&63|128]+Ai[xt>>8&255]+"-"+Ai[xt>>16&255]+Ai[xt>>24&255]+Ai[vt&255]+Ai[vt>>8&255]+Ai[vt>>16&255]+Ai[vt>>24&255]).toLowerCase()}function jn(gt,_t,xt){return Math.max(_t,Math.min(xt,gt))}function Vo(gt,_t){return(gt%_t+_t)%_t}function Qh(gt,_t,xt,vt,yt){return vt+(gt-_t)*(yt-vt)/(xt-_t)}function jh(gt,_t,xt){if(gt!==_t)return(xt-gt)/(_t-gt);else return 0}function br(gt,_t,xt){return(1-xt)*gt+xt*_t}function tu(gt,_t,xt,vt){return br(gt,_t,1-Math.exp(-xt*vt))}function eu(gt,_t=1){return _t-Math.abs(Vo(gt,_t*2)-_t)}function nu(gt,_t,xt){if(gt<=_t)return 0;if(gt>=xt)return 1;return gt=(gt-_t)/(xt-_t),gt*gt*(3-2*gt)}function iu(gt,_t,xt){if(gt<=_t)return 0;if(gt>=xt)return 1;return gt=(gt-_t)/(xt-_t),gt*gt*gt*(gt*(gt*6-15)+10)}function su(gt,_t){return gt+Math.floor(Math.random()*(_t-gt+1))}function ru(gt,_t){return gt+Math.random()*(_t-gt)}function au(gt){return gt*(0.5-Math.random())}function ou(gt){if(gt!==void 0)Ml=gt;let _t=Ml+=1831565813;return _t=Math.imul(_t^_t>>>15,_t|1),_t^=_t+Math.imul(_t^_t>>>7,_t|61),((_t^_t>>>14)>>>0)/4294967296}function lu(gt){return gt*Sr}function cu(gt){return gt*As}function hu(gt){return(gt&gt-1)===0&&gt!==0}function uu(gt){return Math.pow(2,Math.ceil(Math.log(gt)/Math.LN2))}function du(gt){return Math.pow(2,Math.floor(Math.log(gt)/Math.LN2))}function fu(gt,_t,xt,vt,yt){let{cos:Mt,sin:St}=Math,bt=Mt(xt/2),Et=St(xt/2),Tt=Mt((_t+vt)/2),At=St((_t+vt)/2),wt=Mt((_t-vt)/2),Rt=St((_t-vt)/2),Pt=Mt((vt-_t)/2),Ut=St((vt-_t)/2);switch(yt){case"XYX":gt.set(bt*At,Et*wt,Et*Rt,bt*Tt);break;case"YZY":gt.set(Et*Rt,bt*At,Et*wt,bt*Tt);break;case"ZXZ":gt.set(Et*wt,Et*Rt,bt*At,bt*Tt);break;case"XZX":gt.set(bt*At,Et*Ut,Et*Pt,bt*Tt);break;case"YXY":gt.set(Et*Pt,bt*At,Et*Ut,bt*Tt);break;case"ZYZ":gt.set(Et*Ut,Et*Pt,bt*At,bt*Tt);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+yt)}}function Wi(gt,_t){switch(_t.constructor){case Float32Array:return gt;case Uint32Array:return gt/4294967295;case Uint16Array:return gt/65535;case Uint8Array:return gt/255;case Int32Array:return Math.max(gt/2147483647,-1);case Int16Array:return Math.max(gt/32767,-1);case Int8Array:return Math.max(gt/127,-1);default:throw Error("Invalid component type.")}}function ri(gt,_t){switch(_t.constructor){case Float32Array:return gt;case Uint32Array:return Math.round(gt*4294967295);case Uint16Array:return Math.round(gt*65535);case Uint8Array:return Math.round(gt*255);case Int32Array:return Math.round(gt*2147483647);case Int16Array:return Math.round(gt*32767);case Int8Array:return Math.round(gt*127);default:throw Error("Invalid component type.")}}var mt={DEG2RAD:Sr,RAD2DEG:As,generateUUID:Xi,clamp:jn,euclideanModulo:Vo,mapLinear:Qh,inverseLerp:jh,lerp:br,damp:tu,pingpong:eu,smoothstep:nu,smootherstep:iu,randInt:su,randFloat:ru,randFloatSpread:au,seededRandom:ou,degToRad:lu,radToDeg:cu,isPowerOfTwo:hu,ceilPowerOfTwo:uu,floorPowerOfTwo:du,setQuaternionFromProperEuler:fu,normalize:ri,denormalize:Wi};class i{constructor(gt=0,_t=0){i.prototype.isVector2=!0,this.x=gt,this.y=_t}get width(){return this.x}set width(gt){this.x=gt}get height(){return this.y}set height(gt){this.y=gt}set(gt,_t){return this.x=gt,this.y=_t,this}setScalar(gt){return this.x=gt,this.y=gt,this}setX(gt){return this.x=gt,this}setY(gt){return this.y=gt,this}setComponent(gt,_t){switch(gt){case 0:this.x=_t;break;case 1:this.y=_t;break;default:throw Error("index is out of range: "+gt)}return this}getComponent(gt){switch(gt){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+gt)}}clone(){return new this.constructor(this.x,this.y)}copy(gt){return this.x=gt.x,this.y=gt.y,this}add(gt){return this.x+=gt.x,this.y+=gt.y,this}addScalar(gt){return this.x+=gt,this.y+=gt,this}addVectors(gt,_t){return this.x=gt.x+_t.x,this.y=gt.y+_t.y,this}addScaledVector(gt,_t){return this.x+=gt.x*_t,this.y+=gt.y*_t,this}sub(gt){return this.x-=gt.x,this.y-=gt.y,this}subScalar(gt){return this.x-=gt,this.y-=gt,this}subVectors(gt,_t){return this.x=gt.x-_t.x,this.y=gt.y-_t.y,this}multiply(gt){return this.x*=gt.x,this.y*=gt.y,this}multiplyScalar(gt){return this.x*=gt,this.y*=gt,this}divide(gt){return this.x/=gt.x,this.y/=gt.y,this}divideScalar(gt){return this.multiplyScalar(1/gt)}applyMatrix3(gt){let _t=this.x,xt=this.y,vt=gt.elements;return this.x=vt[0]*_t+vt[3]*xt+vt[6],this.y=vt[1]*_t+vt[4]*xt+vt[7],this}min(gt){return this.x=Math.min(this.x,gt.x),this.y=Math.min(this.y,gt.y),this}max(gt){return this.x=Math.max(this.x,gt.x),this.y=Math.max(this.y,gt.y),this}clamp(gt,_t){return this.x=jn(this.x,gt.x,_t.x),this.y=jn(this.y,gt.y,_t.y),this}clampScalar(gt,_t){return this.x=jn(this.x,gt,_t),this.y=jn(this.y,gt,_t),this}clampLength(gt,_t){let xt=this.length();return this.divideScalar(xt||1).multiplyScalar(jn(xt,gt,_t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(gt){return this.x*gt.x+this.y*gt.y}cross(gt){return this.x*gt.y-this.y*gt.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(gt){let _t=Math.sqrt(this.lengthSq()*gt.lengthSq());if(_t===0)return Math.PI/2;let xt=this.dot(gt)/_t;return Math.acos(jn(xt,-1,1))}distanceTo(gt){return Math.sqrt(this.distanceToSquared(gt))}distanceToSquared(gt){let _t=this.x-gt.x,xt=this.y-gt.y;return _t*_t+xt*xt}manhattanDistanceTo(gt){return Math.abs(this.x-gt.x)+Math.abs(this.y-gt.y)}setLength(gt){return this.normalize().multiplyScalar(gt)}lerp(gt,_t){return this.x+=(gt.x-this.x)*_t,this.y+=(gt.y-this.y)*_t,this}lerpVectors(gt,_t,xt){return this.x=gt.x+(_t.x-gt.x)*xt,this.y=gt.y+(_t.y-gt.y)*xt,this}equals(gt){return gt.x===this.x&&gt.y===this.y}fromArray(gt,_t=0){return this.x=gt[_t],this.y=gt[_t+1],this}toArray(gt=[],_t=0){return gt[_t]=this.x,gt[_t+1]=this.y,gt}fromBufferAttribute(gt,_t){return this.x=gt.getX(_t),this.y=gt.getY(_t),this}rotateAround(gt,_t){let xt=Math.cos(_t),vt=Math.sin(_t),yt=this.x-gt.x,Mt=this.y-gt.y;return this.x=yt*xt-Mt*vt+gt.x,this.y=yt*vt+Mt*xt+gt.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class U{constructor(gt=0,_t=0,xt=0,vt=1){this.isQuaternion=!0,this._x=gt,this._y=_t,this._z=xt,this._w=vt}static slerpFlat(gt,_t,xt,vt,yt,Mt,St){let bt=xt[vt+0],Et=xt[vt+1],Tt=xt[vt+2],At=xt[vt+3],wt=yt[Mt+0],Rt=yt[Mt+1],Pt=yt[Mt+2],Ut=yt[Mt+3];if(St===0){gt[_t+0]=bt,gt[_t+1]=Et,gt[_t+2]=Tt,gt[_t+3]=At;return}if(St===1){gt[_t+0]=wt,gt[_t+1]=Rt,gt[_t+2]=Pt,gt[_t+3]=Ut;return}if(At!==Ut||bt!==wt||Et!==Rt||Tt!==Pt){let Ft=1-St,It=bt*wt+Et*Rt+Tt*Pt+At*Ut,Ct=It>=0?1:-1,kt=1-It*It;if(kt>Number.EPSILON){let Ht=Math.sqrt(kt),Yt=Math.atan2(Ht,It*Ct);Ft=Math.sin(Ft*Yt)/Ht,St=Math.sin(St*Yt)/Ht}let Nt=St*Ct;if(bt=bt*Ft+wt*Nt,Et=Et*Ft+Rt*Nt,Tt=Tt*Ft+Pt*Nt,At=At*Ft+Ut*Nt,Ft===1-St){let Ht=1/Math.sqrt(bt*bt+Et*Et+Tt*Tt+At*At);bt*=Ht,Et*=Ht,Tt*=Ht,At*=Ht}}gt[_t]=bt,gt[_t+1]=Et,gt[_t+2]=Tt,gt[_t+3]=At}static multiplyQuaternionsFlat(gt,_t,xt,vt,yt,Mt){let St=xt[vt],bt=xt[vt+1],Et=xt[vt+2],Tt=xt[vt+3],At=yt[Mt],wt=yt[Mt+1],Rt=yt[Mt+2],Pt=yt[Mt+3];return gt[_t]=St*Pt+Tt*At+bt*Rt-Et*wt,gt[_t+1]=bt*Pt+Tt*wt+Et*At-St*Rt,gt[_t+2]=Et*Pt+Tt*Rt+St*wt-bt*At,gt[_t+3]=Tt*Pt-St*At-bt*wt-Et*Rt,gt}get x(){return this._x}set x(gt){this._x=gt,this._onChangeCallback()}get y(){return this._y}set y(gt){this._y=gt,this._onChangeCallback()}get z(){return this._z}set z(gt){this._z=gt,this._onChangeCallback()}get w(){return this._w}set w(gt){this._w=gt,this._onChangeCallback()}set(gt,_t,xt,vt){return this._x=gt,this._y=_t,this._z=xt,this._w=vt,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(gt){return this._x=gt.x,this._y=gt.y,this._z=gt.z,this._w=gt.w,this._onChangeCallback(),this}setFromEuler(gt,_t=!0){let{_x:xt,_y:vt,_z:yt,_order:Mt}=gt,{cos:St,sin:bt}=Math,Et=St(xt/2),Tt=St(vt/2),At=St(yt/2),wt=bt(xt/2),Rt=bt(vt/2),Pt=bt(yt/2);switch(Mt){case"XYZ":this._x=wt*Tt*At+Et*Rt*Pt,this._y=Et*Rt*At-wt*Tt*Pt,this._z=Et*Tt*Pt+wt*Rt*At,this._w=Et*Tt*At-wt*Rt*Pt;break;case"YXZ":this._x=wt*Tt*At+Et*Rt*Pt,this._y=Et*Rt*At-wt*Tt*Pt,this._z=Et*Tt*Pt-wt*Rt*At,this._w=Et*Tt*At+wt*Rt*Pt;break;case"ZXY":this._x=wt*Tt*At-Et*Rt*Pt,this._y=Et*Rt*At+wt*Tt*Pt,this._z=Et*Tt*Pt+wt*Rt*At,this._w=Et*Tt*At-wt*Rt*Pt;break;case"ZYX":this._x=wt*Tt*At-Et*Rt*Pt,this._y=Et*Rt*At+wt*Tt*Pt,this._z=Et*Tt*Pt-wt*Rt*At,this._w=Et*Tt*At+wt*Rt*Pt;break;case"YZX":this._x=wt*Tt*At+Et*Rt*Pt,this._y=Et*Rt*At+wt*Tt*Pt,this._z=Et*Tt*Pt-wt*Rt*At,this._w=Et*Tt*At-wt*Rt*Pt;break;case"XZY":this._x=wt*Tt*At-Et*Rt*Pt,this._y=Et*Rt*At-wt*Tt*Pt,this._z=Et*Tt*Pt+wt*Rt*At,this._w=Et*Tt*At+wt*Rt*Pt;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+Mt)}if(_t===!0)this._onChangeCallback();return this}setFromAxisAngle(gt,_t){let xt=_t/2,vt=Math.sin(xt);return this._x=gt.x*vt,this._y=gt.y*vt,this._z=gt.z*vt,this._w=Math.cos(xt),this._onChangeCallback(),this}setFromRotationMatrix(gt){let _t=gt.elements,xt=_t[0],vt=_t[4],yt=_t[8],Mt=_t[1],St=_t[5],bt=_t[9],Et=_t[2],Tt=_t[6],At=_t[10],wt=xt+St+At;if(wt>0){let Rt=0.5/Math.sqrt(wt+1);this._w=0.25/Rt,this._x=(Tt-bt)*Rt,this._y=(yt-Et)*Rt,this._z=(Mt-vt)*Rt}else if(xt>St&&xt>At){let Rt=2*Math.sqrt(1+xt-St-At);this._w=(Tt-bt)/Rt,this._x=0.25*Rt,this._y=(vt+Mt)/Rt,this._z=(yt+Et)/Rt}else if(St>At){let Rt=2*Math.sqrt(1+St-xt-At);this._w=(yt-Et)/Rt,this._x=(vt+Mt)/Rt,this._y=0.25*Rt,this._z=(bt+Tt)/Rt}else{let Rt=2*Math.sqrt(1+At-xt-St);this._w=(Mt-vt)/Rt,this._x=(yt+Et)/Rt,this._y=(bt+Tt)/Rt,this._z=0.25*Rt}return this._onChangeCallback(),this}setFromUnitVectors(gt,_t){let xt=gt.dot(_t)+1;if(xt<0.00000001)if(xt=0,Math.abs(gt.x)>Math.abs(gt.z))this._x=-gt.y,this._y=gt.x,this._z=0,this._w=xt;else this._x=0,this._y=-gt.z,this._z=gt.y,this._w=xt;else this._x=gt.y*_t.z-gt.z*_t.y,this._y=gt.z*_t.x-gt.x*_t.z,this._z=gt.x*_t.y-gt.y*_t.x,this._w=xt;return this.normalize()}angleTo(gt){return 2*Math.acos(Math.abs(jn(this.dot(gt),-1,1)))}rotateTowards(gt,_t){let xt=this.angleTo(gt);if(xt===0)return this;let vt=Math.min(1,_t/xt);return this.slerp(gt,vt),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(gt){return this._x*gt._x+this._y*gt._y+this._z*gt._z+this._w*gt._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let gt=this.length();if(gt===0)this._x=0,this._y=0,this._z=0,this._w=1;else gt=1/gt,this._x=this._x*gt,this._y=this._y*gt,this._z=this._z*gt,this._w=this._w*gt;return this._onChangeCallback(),this}multiply(gt){return this.multiplyQuaternions(this,gt)}premultiply(gt){return this.multiplyQuaternions(gt,this)}multiplyQuaternions(gt,_t){let{_x:xt,_y:vt,_z:yt,_w:Mt}=gt,{_x:St,_y:bt,_z:Et,_w:Tt}=_t;return this._x=xt*Tt+Mt*St+vt*Et-yt*bt,this._y=vt*Tt+Mt*bt+yt*St-xt*Et,this._z=yt*Tt+Mt*Et+xt*bt-vt*St,this._w=Mt*Tt-xt*St-vt*bt-yt*Et,this._onChangeCallback(),this}slerp(gt,_t){if(_t===0)return this;if(_t===1)return this.copy(gt);let xt=this._x,vt=this._y,yt=this._z,Mt=this._w,St=Mt*gt._w+xt*gt._x+vt*gt._y+yt*gt._z;if(St<0)this._w=-gt._w,this._x=-gt._x,this._y=-gt._y,this._z=-gt._z,St=-St;else this.copy(gt);if(St>=1)return this._w=Mt,this._x=xt,this._y=vt,this._z=yt,this;let bt=1-St*St;if(bt<=Number.EPSILON){let Rt=1-_t;return this._w=Rt*Mt+_t*this._w,this._x=Rt*xt+_t*this._x,this._y=Rt*vt+_t*this._y,this._z=Rt*yt+_t*this._z,this.normalize(),this}let Et=Math.sqrt(bt),Tt=Math.atan2(Et,St),At=Math.sin((1-_t)*Tt)/Et,wt=Math.sin(_t*Tt)/Et;return this._w=Mt*At+this._w*wt,this._x=xt*At+this._x*wt,this._y=vt*At+this._y*wt,this._z=yt*At+this._z*wt,this._onChangeCallback(),this}slerpQuaternions(gt,_t,xt){return this.copy(gt).slerp(_t,xt)}random(){let gt=2*Math.PI*Math.random(),_t=2*Math.PI*Math.random(),xt=Math.random(),vt=Math.sqrt(1-xt),yt=Math.sqrt(xt);return this.set(vt*Math.sin(gt),vt*Math.cos(gt),yt*Math.sin(_t),yt*Math.cos(_t))}equals(gt){return gt._x===this._x&&gt._y===this._y&&gt._z===this._z&&gt._w===this._w}fromArray(gt,_t=0){return this._x=gt[_t],this._y=gt[_t+1],this._z=gt[_t+2],this._w=gt[_t+3],this._onChangeCallback(),this}toArray(gt=[],_t=0){return gt[_t]=this._x,gt[_t+1]=this._y,gt[_t+2]=this._z,gt[_t+3]=this._w,gt}fromBufferAttribute(gt,_t){return this._x=gt.getX(_t),this._y=gt.getY(_t),this._z=gt.getZ(_t),this._w=gt.getW(_t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(gt){return this._onChangeCallback=gt,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class e{constructor(gt=0,_t=0,xt=0){e.prototype.isVector3=!0,this.x=gt,this.y=_t,this.z=xt}set(gt,_t,xt){if(xt===void 0)xt=this.z;return this.x=gt,this.y=_t,this.z=xt,this}setScalar(gt){return this.x=gt,this.y=gt,this.z=gt,this}setX(gt){return this.x=gt,this}setY(gt){return this.y=gt,this}setZ(gt){return this.z=gt,this}setComponent(gt,_t){switch(gt){case 0:this.x=_t;break;case 1:this.y=_t;break;case 2:this.z=_t;break;default:throw Error("index is out of range: "+gt)}return this}getComponent(gt){switch(gt){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+gt)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(gt){return this.x=gt.x,this.y=gt.y,this.z=gt.z,this}add(gt){return this.x+=gt.x,this.y+=gt.y,this.z+=gt.z,this}addScalar(gt){return this.x+=gt,this.y+=gt,this.z+=gt,this}addVectors(gt,_t){return this.x=gt.x+_t.x,this.y=gt.y+_t.y,this.z=gt.z+_t.z,this}addScaledVector(gt,_t){return this.x+=gt.x*_t,this.y+=gt.y*_t,this.z+=gt.z*_t,this}sub(gt){return this.x-=gt.x,this.y-=gt.y,this.z-=gt.z,this}subScalar(gt){return this.x-=gt,this.y-=gt,this.z-=gt,this}subVectors(gt,_t){return this.x=gt.x-_t.x,this.y=gt.y-_t.y,this.z=gt.z-_t.z,this}multiply(gt){return this.x*=gt.x,this.y*=gt.y,this.z*=gt.z,this}multiplyScalar(gt){return this.x*=gt,this.y*=gt,this.z*=gt,this}multiplyVectors(gt,_t){return this.x=gt.x*_t.x,this.y=gt.y*_t.y,this.z=gt.z*_t.z,this}applyEuler(gt){return this.applyQuaternion(Sl.setFromEuler(gt))}applyAxisAngle(gt,_t){return this.applyQuaternion(Sl.setFromAxisAngle(gt,_t))}applyMatrix3(gt){let _t=this.x,xt=this.y,vt=this.z,yt=gt.elements;return this.x=yt[0]*_t+yt[3]*xt+yt[6]*vt,this.y=yt[1]*_t+yt[4]*xt+yt[7]*vt,this.z=yt[2]*_t+yt[5]*xt+yt[8]*vt,this}applyNormalMatrix(gt){return this.applyMatrix3(gt).normalize()}applyMatrix4(gt){let _t=this.x,xt=this.y,vt=this.z,yt=gt.elements,Mt=1/(yt[3]*_t+yt[7]*xt+yt[11]*vt+yt[15]);return this.x=(yt[0]*_t+yt[4]*xt+yt[8]*vt+yt[12])*Mt,this.y=(yt[1]*_t+yt[5]*xt+yt[9]*vt+yt[13])*Mt,this.z=(yt[2]*_t+yt[6]*xt+yt[10]*vt+yt[14])*Mt,this}applyQuaternion(gt){let _t=this.x,xt=this.y,vt=this.z,{x:yt,y:Mt,z:St,w:bt}=gt,Et=2*(Mt*vt-St*xt),Tt=2*(St*_t-yt*vt),At=2*(yt*xt-Mt*_t);return this.x=_t+bt*Et+Mt*At-St*Tt,this.y=xt+bt*Tt+St*Et-yt*At,this.z=vt+bt*At+yt*Tt-Mt*Et,this}project(gt){return this.applyMatrix4(gt.matrixWorldInverse).applyMatrix4(gt.projectionMatrix)}unproject(gt){return this.applyMatrix4(gt.projectionMatrixInverse).applyMatrix4(gt.matrixWorld)}transformDirection(gt){let _t=this.x,xt=this.y,vt=this.z,yt=gt.elements;return this.x=yt[0]*_t+yt[4]*xt+yt[8]*vt,this.y=yt[1]*_t+yt[5]*xt+yt[9]*vt,this.z=yt[2]*_t+yt[6]*xt+yt[10]*vt,this.normalize()}divide(gt){return this.x/=gt.x,this.y/=gt.y,this.z/=gt.z,this}divideScalar(gt){return this.multiplyScalar(1/gt)}min(gt){return this.x=Math.min(this.x,gt.x),this.y=Math.min(this.y,gt.y),this.z=Math.min(this.z,gt.z),this}max(gt){return this.x=Math.max(this.x,gt.x),this.y=Math.max(this.y,gt.y),this.z=Math.max(this.z,gt.z),this}clamp(gt,_t){return this.x=jn(this.x,gt.x,_t.x),this.y=jn(this.y,gt.y,_t.y),this.z=jn(this.z,gt.z,_t.z),this}clampScalar(gt,_t){return this.x=jn(this.x,gt,_t),this.y=jn(this.y,gt,_t),this.z=jn(this.z,gt,_t),this}clampLength(gt,_t){let xt=this.length();return this.divideScalar(xt||1).multiplyScalar(jn(xt,gt,_t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(gt){return this.x*gt.x+this.y*gt.y+this.z*gt.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(gt){return this.normalize().multiplyScalar(gt)}lerp(gt,_t){return this.x+=(gt.x-this.x)*_t,this.y+=(gt.y-this.y)*_t,this.z+=(gt.z-this.z)*_t,this}lerpVectors(gt,_t,xt){return this.x=gt.x+(_t.x-gt.x)*xt,this.y=gt.y+(_t.y-gt.y)*xt,this.z=gt.z+(_t.z-gt.z)*xt,this}cross(gt){return this.crossVectors(this,gt)}crossVectors(gt,_t){let{x:xt,y:vt,z:yt}=gt,{x:Mt,y:St,z:bt}=_t;return this.x=vt*bt-yt*St,this.y=yt*Mt-xt*bt,this.z=xt*St-vt*Mt,this}projectOnVector(gt){let _t=gt.lengthSq();if(_t===0)return this.set(0,0,0);let xt=gt.dot(this)/_t;return this.copy(gt).multiplyScalar(xt)}projectOnPlane(gt){return Oa.copy(this).projectOnVector(gt),this.sub(Oa)}reflect(gt){return this.sub(Oa.copy(gt).multiplyScalar(2*this.dot(gt)))}angleTo(gt){let _t=Math.sqrt(this.lengthSq()*gt.lengthSq());if(_t===0)return Math.PI/2;let xt=this.dot(gt)/_t;return Math.acos(jn(xt,-1,1))}distanceTo(gt){return Math.sqrt(this.distanceToSquared(gt))}distanceToSquared(gt){let _t=this.x-gt.x,xt=this.y-gt.y,vt=this.z-gt.z;return _t*_t+xt*xt+vt*vt}manhattanDistanceTo(gt){return Math.abs(this.x-gt.x)+Math.abs(this.y-gt.y)+Math.abs(this.z-gt.z)}setFromSpherical(gt){return this.setFromSphericalCoords(gt.radius,gt.phi,gt.theta)}setFromSphericalCoords(gt,_t,xt){let vt=Math.sin(_t)*gt;return this.x=vt*Math.sin(xt),this.y=Math.cos(_t)*gt,this.z=vt*Math.cos(xt),this}setFromCylindrical(gt){return this.setFromCylindricalCoords(gt.radius,gt.theta,gt.y)}setFromCylindricalCoords(gt,_t,xt){return this.x=gt*Math.sin(_t),this.y=xt,this.z=gt*Math.cos(_t),this}setFromMatrixPosition(gt){let _t=gt.elements;return this.x=_t[12],this.y=_t[13],this.z=_t[14],this}setFromMatrixScale(gt){let _t=this.setFromMatrixColumn(gt,0).length(),xt=this.setFromMatrixColumn(gt,1).length(),vt=this.setFromMatrixColumn(gt,2).length();return this.x=_t,this.y=xt,this.z=vt,this}setFromMatrixColumn(gt,_t){return this.fromArray(gt.elements,_t*4)}setFromMatrix3Column(gt,_t){return this.fromArray(gt.elements,_t*3)}setFromEuler(gt){return this.x=gt._x,this.y=gt._y,this.z=gt._z,this}setFromColor(gt){return this.x=gt.r,this.y=gt.g,this.z=gt.b,this}equals(gt){return gt.x===this.x&&gt.y===this.y&&gt.z===this.z}fromArray(gt,_t=0){return this.x=gt[_t],this.y=gt[_t+1],this.z=gt[_t+2],this}toArray(gt=[],_t=0){return gt[_t]=this.x,gt[_t+1]=this.y,gt[_t+2]=this.z,gt}fromBufferAttribute(gt,_t){return this.x=gt.getX(_t),this.y=gt.getY(_t),this.z=gt.getZ(_t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let gt=Math.random()*Math.PI*2,_t=Math.random()*2-1,xt=Math.sqrt(1-_t*_t);return this.x=xt*Math.cos(gt),this.y=_t,this.z=xt*Math.sin(gt),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Oa=new e,Sl=new U;class $n{constructor(gt,_t,xt,vt,yt,Mt,St,bt,Et){if($n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],gt!==void 0)this.set(gt,_t,xt,vt,yt,Mt,St,bt,Et)}set(gt,_t,xt,vt,yt,Mt,St,bt,Et){let Tt=this.elements;return Tt[0]=gt,Tt[1]=vt,Tt[2]=St,Tt[3]=_t,Tt[4]=yt,Tt[5]=bt,Tt[6]=xt,Tt[7]=Mt,Tt[8]=Et,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(gt){let _t=this.elements,xt=gt.elements;return _t[0]=xt[0],_t[1]=xt[1],_t[2]=xt[2],_t[3]=xt[3],_t[4]=xt[4],_t[5]=xt[5],_t[6]=xt[6],_t[7]=xt[7],_t[8]=xt[8],this}extractBasis(gt,_t,xt){return gt.setFromMatrix3Column(this,0),_t.setFromMatrix3Column(this,1),xt.setFromMatrix3Column(this,2),this}setFromMatrix4(gt){let _t=gt.elements;return this.set(_t[0],_t[4],_t[8],_t[1],_t[5],_t[9],_t[2],_t[6],_t[10]),this}multiply(gt){return this.multiplyMatrices(this,gt)}premultiply(gt){return this.multiplyMatrices(gt,this)}multiplyMatrices(gt,_t){let xt=gt.elements,vt=_t.elements,yt=this.elements,Mt=xt[0],St=xt[3],bt=xt[6],Et=xt[1],Tt=xt[4],At=xt[7],wt=xt[2],Rt=xt[5],Pt=xt[8],Ut=vt[0],Ft=vt[3],It=vt[6],Ct=vt[1],kt=vt[4],Nt=vt[7],Ht=vt[2],Yt=vt[5],Gt=vt[8];return yt[0]=Mt*Ut+St*Ct+bt*Ht,yt[3]=Mt*Ft+St*kt+bt*Yt,yt[6]=Mt*It+St*Nt+bt*Gt,yt[1]=Et*Ut+Tt*Ct+At*Ht,yt[4]=Et*Ft+Tt*kt+At*Yt,yt[7]=Et*It+Tt*Nt+At*Gt,yt[2]=wt*Ut+Rt*Ct+Pt*Ht,yt[5]=wt*Ft+Rt*kt+Pt*Yt,yt[8]=wt*It+Rt*Nt+Pt*Gt,this}multiplyScalar(gt){let _t=this.elements;return _t[0]*=gt,_t[3]*=gt,_t[6]*=gt,_t[1]*=gt,_t[4]*=gt,_t[7]*=gt,_t[2]*=gt,_t[5]*=gt,_t[8]*=gt,this}determinant(){let gt=this.elements,_t=gt[0],xt=gt[1],vt=gt[2],yt=gt[3],Mt=gt[4],St=gt[5],bt=gt[6],Et=gt[7],Tt=gt[8];return _t*Mt*Tt-_t*St*Et-xt*yt*Tt+xt*St*bt+vt*yt*Et-vt*Mt*bt}invert(){let gt=this.elements,_t=gt[0],xt=gt[1],vt=gt[2],yt=gt[3],Mt=gt[4],St=gt[5],bt=gt[6],Et=gt[7],Tt=gt[8],At=Tt*Mt-St*Et,wt=St*bt-Tt*yt,Rt=Et*yt-Mt*bt,Pt=_t*At+xt*wt+vt*Rt;if(Pt===0)return this.set(0,0,0,0,0,0,0,0,0);let Ut=1/Pt;return gt[0]=At*Ut,gt[1]=(vt*Et-Tt*xt)*Ut,gt[2]=(St*xt-vt*Mt)*Ut,gt[3]=wt*Ut,gt[4]=(Tt*_t-vt*bt)*Ut,gt[5]=(vt*yt-St*_t)*Ut,gt[6]=Rt*Ut,gt[7]=(xt*bt-Et*_t)*Ut,gt[8]=(Mt*_t-xt*yt)*Ut,this}transpose(){let gt,_t=this.elements;return gt=_t[1],_t[1]=_t[3],_t[3]=gt,gt=_t[2],_t[2]=_t[6],_t[6]=gt,gt=_t[5],_t[5]=_t[7],_t[7]=gt,this}getNormalMatrix(gt){return this.setFromMatrix4(gt).invert().transpose()}transposeIntoArray(gt){let _t=this.elements;return gt[0]=_t[0],gt[1]=_t[3],gt[2]=_t[6],gt[3]=_t[1],gt[4]=_t[4],gt[5]=_t[7],gt[6]=_t[2],gt[7]=_t[5],gt[8]=_t[8],this}setUvTransform(gt,_t,xt,vt,yt,Mt,St){let bt=Math.cos(yt),Et=Math.sin(yt);return this.set(xt*bt,xt*Et,-xt*(bt*Mt+Et*St)+Mt+gt,-vt*Et,vt*bt,-vt*(-Et*Mt+bt*St)+St+_t,0,0,1),this}scale(gt,_t){return this.premultiply(Ba.makeScale(gt,_t)),this}rotate(gt){return this.premultiply(Ba.makeRotation(-gt)),this}translate(gt,_t){return this.premultiply(Ba.makeTranslation(gt,_t)),this}makeTranslation(gt,_t){if(gt.isVector2)this.set(1,0,gt.x,0,1,gt.y,0,0,1);else this.set(1,0,gt,0,1,_t,0,0,1);return this}makeRotation(gt){let _t=Math.cos(gt),xt=Math.sin(gt);return this.set(_t,-xt,0,xt,_t,0,0,0,1),this}makeScale(gt,_t){return this.set(gt,0,0,0,_t,0,0,0,1),this}equals(gt){let _t=this.elements,xt=gt.elements;for(let vt=0;vt<9;vt++)if(_t[vt]!==xt[vt])return!1;return!0}fromArray(gt,_t=0){for(let xt=0;xt<9;xt++)this.elements[xt]=gt[xt+_t];return this}toArray(gt=[],_t=0){let xt=this.elements;return gt[_t]=xt[0],gt[_t+1]=xt[1],gt[_t+2]=xt[2],gt[_t+3]=xt[3],gt[_t+4]=xt[4],gt[_t+5]=xt[5],gt[_t+6]=xt[6],gt[_t+7]=xt[7],gt[_t+8]=xt[8],gt}clone(){return new this.constructor().fromArray(this.elements)}}var Ba=new $n;function Wo(gt){for(let _t=gt.length-1;_t>=0;--_t)if(gt[_t]>=65535)return!0;return!1}function er(gt){return document.createElementNS("http://www.w3.org/1999/xhtml",gt)}function jc(){let gt=er("canvas");return gt.style.display="block",gt}var bl={};function nr(gt){if(gt in bl)return;bl[gt]=!0,console.warn(gt)}function th(gt,_t,xt){return new Promise(function(vt,yt){function Mt(){switch(gt.clientWaitSync(_t,gt.SYNC_FLUSH_COMMANDS_BIT,0)){case gt.WAIT_FAILED:yt();break;case gt.TIMEOUT_EXPIRED:setTimeout(Mt,xt);break;default:vt()}}setTimeout(Mt,xt)})}var El=new $n().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Tl=new $n().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function pu(){let gt={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(yt,Mt,St){if(this.enabled===!1||Mt===St||!Mt||!St)return yt;if(this.spaces[Mt].transfer==="srgb")yt.r=os(yt.r),yt.g=os(yt.g),yt.b=os(yt.b);if(this.spaces[Mt].primaries!==this.spaces[St].primaries)yt.applyMatrix3(this.spaces[Mt].toXYZ),yt.applyMatrix3(this.spaces[St].fromXYZ);if(this.spaces[St].transfer==="srgb")yt.r=tr(yt.r),yt.g=tr(yt.g),yt.b=tr(yt.b);return yt},workingToColorSpace:function(yt,Mt){return this.convert(yt,this.workingColorSpace,Mt)},colorSpaceToWorking:function(yt,Mt){return this.convert(yt,Mt,this.workingColorSpace)},getPrimaries:function(yt){return this.spaces[yt].primaries},getTransfer:function(yt){if(yt==="")return"linear";return this.spaces[yt].transfer},getToneMappingMode:function(yt){return this.spaces[yt].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(yt,Mt=this.workingColorSpace){return yt.fromArray(this.spaces[Mt].luminanceCoefficients)},define:function(yt){Object.assign(this.spaces,yt)},_getMatrix:function(yt,Mt,St){return yt.copy(this.spaces[Mt].toXYZ).multiply(this.spaces[St].fromXYZ)},_getDrawingBufferColorSpace:function(yt){return this.spaces[yt].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(yt=this.workingColorSpace){return this.spaces[yt].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(yt,Mt){return nr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),gt.workingToColorSpace(yt,Mt)},toWorkingColorSpace:function(yt,Mt){return nr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),gt.colorSpaceToWorking(yt,Mt)}},_t=[0.64,0.33,0.3,0.6,0.15,0.06],xt=[0.2126,0.7152,0.0722],vt=[0.3127,0.329];return gt.define({["srgb-linear"]:{primaries:_t,whitePoint:vt,transfer:"linear",toXYZ:El,fromXYZ:Tl,luminanceCoefficients:xt,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:_t,whitePoint:vt,transfer:"srgb",toXYZ:El,fromXYZ:Tl,luminanceCoefficients:xt,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),gt}var o=pu();function os(gt){return gt<0.04045?gt*0.0773993808:Math.pow(gt*0.9478672986+0.0521327014,2.4)}function tr(gt){return gt<0.0031308?gt*12.92:1.055*Math.pow(gt,0.41666)-0.055}var Fs;class Xo{static getDataURL(gt,_t="image/png"){if(/^data:/i.test(gt.src))return gt.src;if(typeof HTMLCanvasElement>"u")return gt.src;let xt;if(gt instanceof HTMLCanvasElement)xt=gt;else{if(Fs===void 0)Fs=er("canvas");Fs.width=gt.width,Fs.height=gt.height;let vt=Fs.getContext("2d");if(gt instanceof ImageData)vt.putImageData(gt,0,0);else vt.drawImage(gt,0,0,gt.width,gt.height);xt=Fs}return xt.toDataURL(_t)}static sRGBToLinear(gt){if(typeof HTMLImageElement<"u"&&gt instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&gt instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&gt instanceof ImageBitmap){let _t=er("canvas");_t.width=gt.width,_t.height=gt.height;let xt=_t.getContext("2d");xt.drawImage(gt,0,0,gt.width,gt.height);let vt=xt.getImageData(0,0,gt.width,gt.height),yt=vt.data;for(let Mt=0;Mt<yt.length;Mt++)yt[Mt]=os(yt[Mt]/255)*255;return xt.putImageData(vt,0,0),_t}else if(gt.data){let _t=gt.data.slice(0);for(let xt=0;xt<_t.length;xt++)if(_t instanceof Uint8Array||_t instanceof Uint8ClampedArray)_t[xt]=Math.floor(os(_t[xt]/255)*255);else _t[xt]=os(_t[xt]);return{data:_t,width:gt.width,height:gt.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),gt}}var mu=0;class Cr{constructor(gt=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=Xi(),this.data=gt,this.dataReady=!0,this.version=0}getSize(gt){let _t=this.data;if(typeof HTMLVideoElement<"u"&&_t instanceof HTMLVideoElement)gt.set(_t.videoWidth,_t.videoHeight,0);else if(_t instanceof VideoFrame)gt.set(_t.displayHeight,_t.displayWidth,0);else if(_t!==null)gt.set(_t.width,_t.height,_t.depth||0);else gt.set(0,0,0);return gt}set needsUpdate(gt){if(gt===!0)this.version++}toJSON(gt){let _t=gt===void 0||typeof gt==="string";if(!_t&&gt.images[this.uuid]!==void 0)return gt.images[this.uuid];let xt={uuid:this.uuid,url:""},vt=this.data;if(vt!==null){let yt;if(Array.isArray(vt)){yt=[];for(let Mt=0,St=vt.length;Mt<St;Mt++)if(vt[Mt].isDataTexture)yt.push(za(vt[Mt].image));else yt.push(za(vt[Mt]))}else yt=za(vt);xt.url=yt}if(!_t)gt.images[this.uuid]=xt;return xt}}function za(gt){if(typeof HTMLImageElement<"u"&&gt instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&gt instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&gt instanceof ImageBitmap)return Xo.getDataURL(gt);else if(gt.data)return{data:Array.from(gt.data),width:gt.width,height:gt.height,type:gt.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var gu=0,ka=new e;class b extends _s{constructor(gt=b.DEFAULT_IMAGE,_t=b.DEFAULT_MAPPING,xt=1001,vt=1001,yt=1006,Mt=1008,St=1023,bt=1009,Et=b.DEFAULT_ANISOTROPY,Tt=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=Xi(),this.name="",this.source=new Cr(gt),this.mipmaps=[],this.mapping=_t,this.channel=0,this.wrapS=xt,this.wrapT=vt,this.magFilter=yt,this.minFilter=Mt,this.anisotropy=Et,this.format=St,this.internalFormat=null,this.type=bt,this.offset=new i(0,0),this.repeat=new i(1,1),this.center=new i(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $n,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=Tt,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=gt&&gt.depth&&gt.depth>1?!0:!1,this.pmremVersion=0}get width(){return this.source.getSize(ka).x}get height(){return this.source.getSize(ka).y}get depth(){return this.source.getSize(ka).z}get image(){return this.source.data}set image(gt=null){this.source.data=gt}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(gt,_t){this.updateRanges.push({start:gt,count:_t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(gt){return this.name=gt.name,this.source=gt.source,this.mipmaps=gt.mipmaps.slice(0),this.mapping=gt.mapping,this.channel=gt.channel,this.wrapS=gt.wrapS,this.wrapT=gt.wrapT,this.magFilter=gt.magFilter,this.minFilter=gt.minFilter,this.anisotropy=gt.anisotropy,this.format=gt.format,this.internalFormat=gt.internalFormat,this.type=gt.type,this.offset.copy(gt.offset),this.repeat.copy(gt.repeat),this.center.copy(gt.center),this.rotation=gt.rotation,this.matrixAutoUpdate=gt.matrixAutoUpdate,this.matrix.copy(gt.matrix),this.generateMipmaps=gt.generateMipmaps,this.premultiplyAlpha=gt.premultiplyAlpha,this.flipY=gt.flipY,this.unpackAlignment=gt.unpackAlignment,this.colorSpace=gt.colorSpace,this.renderTarget=gt.renderTarget,this.isRenderTargetTexture=gt.isRenderTargetTexture,this.isArrayTexture=gt.isArrayTexture,this.userData=JSON.parse(JSON.stringify(gt.userData)),this.needsUpdate=!0,this}setValues(gt){for(let _t in gt){let xt=gt[_t];if(xt===void 0){console.warn(`THREE.Texture.setValues(): parameter '${_t}' has value of undefined.`);continue}let vt=this[_t];if(vt===void 0){console.warn(`THREE.Texture.setValues(): property '${_t}' does not exist.`);continue}if(vt&&xt&&(vt.isVector2&&xt.isVector2))vt.copy(xt);else if(vt&&xt&&(vt.isVector3&&xt.isVector3))vt.copy(xt);else if(vt&&xt&&(vt.isMatrix3&&xt.isMatrix3))vt.copy(xt);else this[_t]=xt}}toJSON(gt){let _t=gt===void 0||typeof gt==="string";if(!_t&&gt.textures[this.uuid]!==void 0)return gt.textures[this.uuid];let xt={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(gt).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)xt.userData=this.userData;if(!_t)gt.textures[this.uuid]=xt;return xt}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(gt){if(this.mapping!==300)return gt;if(gt.applyMatrix3(this.matrix),gt.x<0||gt.x>1)switch(this.wrapS){case 1000:gt.x=gt.x-Math.floor(gt.x);break;case 1001:gt.x=gt.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(gt.x)%2)===1)gt.x=Math.ceil(gt.x)-gt.x;else gt.x=gt.x-Math.floor(gt.x);break}if(gt.y<0||gt.y>1)switch(this.wrapT){case 1000:gt.y=gt.y-Math.floor(gt.y);break;case 1001:gt.y=gt.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(gt.y)%2)===1)gt.y=Math.ceil(gt.y)-gt.y;else gt.y=gt.y-Math.floor(gt.y);break}if(this.flipY)gt.y=1-gt.y;return gt}set needsUpdate(gt){if(gt===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(gt){if(gt===!0)this.pmremVersion++}}b.DEFAULT_IMAGE=null;b.DEFAULT_MAPPING=300;b.DEFAULT_ANISOTROPY=1;class si{constructor(gt=0,_t=0,xt=0,vt=1){si.prototype.isVector4=!0,this.x=gt,this.y=_t,this.z=xt,this.w=vt}get width(){return this.z}set width(gt){this.z=gt}get height(){return this.w}set height(gt){this.w=gt}set(gt,_t,xt,vt){return this.x=gt,this.y=_t,this.z=xt,this.w=vt,this}setScalar(gt){return this.x=gt,this.y=gt,this.z=gt,this.w=gt,this}setX(gt){return this.x=gt,this}setY(gt){return this.y=gt,this}setZ(gt){return this.z=gt,this}setW(gt){return this.w=gt,this}setComponent(gt,_t){switch(gt){case 0:this.x=_t;break;case 1:this.y=_t;break;case 2:this.z=_t;break;case 3:this.w=_t;break;default:throw Error("index is out of range: "+gt)}return this}getComponent(gt){switch(gt){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+gt)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(gt){return this.x=gt.x,this.y=gt.y,this.z=gt.z,this.w=gt.w!==void 0?gt.w:1,this}add(gt){return this.x+=gt.x,this.y+=gt.y,this.z+=gt.z,this.w+=gt.w,this}addScalar(gt){return this.x+=gt,this.y+=gt,this.z+=gt,this.w+=gt,this}addVectors(gt,_t){return this.x=gt.x+_t.x,this.y=gt.y+_t.y,this.z=gt.z+_t.z,this.w=gt.w+_t.w,this}addScaledVector(gt,_t){return this.x+=gt.x*_t,this.y+=gt.y*_t,this.z+=gt.z*_t,this.w+=gt.w*_t,this}sub(gt){return this.x-=gt.x,this.y-=gt.y,this.z-=gt.z,this.w-=gt.w,this}subScalar(gt){return this.x-=gt,this.y-=gt,this.z-=gt,this.w-=gt,this}subVectors(gt,_t){return this.x=gt.x-_t.x,this.y=gt.y-_t.y,this.z=gt.z-_t.z,this.w=gt.w-_t.w,this}multiply(gt){return this.x*=gt.x,this.y*=gt.y,this.z*=gt.z,this.w*=gt.w,this}multiplyScalar(gt){return this.x*=gt,this.y*=gt,this.z*=gt,this.w*=gt,this}applyMatrix4(gt){let _t=this.x,xt=this.y,vt=this.z,yt=this.w,Mt=gt.elements;return this.x=Mt[0]*_t+Mt[4]*xt+Mt[8]*vt+Mt[12]*yt,this.y=Mt[1]*_t+Mt[5]*xt+Mt[9]*vt+Mt[13]*yt,this.z=Mt[2]*_t+Mt[6]*xt+Mt[10]*vt+Mt[14]*yt,this.w=Mt[3]*_t+Mt[7]*xt+Mt[11]*vt+Mt[15]*yt,this}divide(gt){return this.x/=gt.x,this.y/=gt.y,this.z/=gt.z,this.w/=gt.w,this}divideScalar(gt){return this.multiplyScalar(1/gt)}setAxisAngleFromQuaternion(gt){this.w=2*Math.acos(gt.w);let _t=Math.sqrt(1-gt.w*gt.w);if(_t<0.0001)this.x=1,this.y=0,this.z=0;else this.x=gt.x/_t,this.y=gt.y/_t,this.z=gt.z/_t;return this}setAxisAngleFromRotationMatrix(gt){let _t,xt,vt,yt,Mt=0.01,St=0.1,bt=gt.elements,Et=bt[0],Tt=bt[4],At=bt[8],wt=bt[1],Rt=bt[5],Pt=bt[9],Ut=bt[2],Ft=bt[6],It=bt[10];if(Math.abs(Tt-wt)<0.01&&Math.abs(At-Ut)<0.01&&Math.abs(Pt-Ft)<0.01){if(Math.abs(Tt+wt)<0.1&&Math.abs(At+Ut)<0.1&&Math.abs(Pt+Ft)<0.1&&Math.abs(Et+Rt+It-3)<0.1)return this.set(1,0,0,0),this;_t=Math.PI;let kt=(Et+1)/2,Nt=(Rt+1)/2,Ht=(It+1)/2,Yt=(Tt+wt)/4,Gt=(At+Ut)/4,Vt=(Pt+Ft)/4;if(kt>Nt&&kt>Ht)if(kt<0.01)xt=0,vt=0.707106781,yt=0.707106781;else xt=Math.sqrt(kt),vt=Yt/xt,yt=Gt/xt;else if(Nt>Ht)if(Nt<0.01)xt=0.707106781,vt=0,yt=0.707106781;else vt=Math.sqrt(Nt),xt=Yt/vt,yt=Vt/vt;else if(Ht<0.01)xt=0.707106781,vt=0.707106781,yt=0;else yt=Math.sqrt(Ht),xt=Gt/yt,vt=Vt/yt;return this.set(xt,vt,yt,_t),this}let Ct=Math.sqrt((Ft-Pt)*(Ft-Pt)+(At-Ut)*(At-Ut)+(wt-Tt)*(wt-Tt));if(Math.abs(Ct)<0.001)Ct=1;return this.x=(Ft-Pt)/Ct,this.y=(At-Ut)/Ct,this.z=(wt-Tt)/Ct,this.w=Math.acos((Et+Rt+It-1)/2),this}setFromMatrixPosition(gt){let _t=gt.elements;return this.x=_t[12],this.y=_t[13],this.z=_t[14],this.w=_t[15],this}min(gt){return this.x=Math.min(this.x,gt.x),this.y=Math.min(this.y,gt.y),this.z=Math.min(this.z,gt.z),this.w=Math.min(this.w,gt.w),this}max(gt){return this.x=Math.max(this.x,gt.x),this.y=Math.max(this.y,gt.y),this.z=Math.max(this.z,gt.z),this.w=Math.max(this.w,gt.w),this}clamp(gt,_t){return this.x=jn(this.x,gt.x,_t.x),this.y=jn(this.y,gt.y,_t.y),this.z=jn(this.z,gt.z,_t.z),this.w=jn(this.w,gt.w,_t.w),this}clampScalar(gt,_t){return this.x=jn(this.x,gt,_t),this.y=jn(this.y,gt,_t),this.z=jn(this.z,gt,_t),this.w=jn(this.w,gt,_t),this}clampLength(gt,_t){let xt=this.length();return this.divideScalar(xt||1).multiplyScalar(jn(xt,gt,_t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(gt){return this.x*gt.x+this.y*gt.y+this.z*gt.z+this.w*gt.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(gt){return this.normalize().multiplyScalar(gt)}lerp(gt,_t){return this.x+=(gt.x-this.x)*_t,this.y+=(gt.y-this.y)*_t,this.z+=(gt.z-this.z)*_t,this.w+=(gt.w-this.w)*_t,this}lerpVectors(gt,_t,xt){return this.x=gt.x+(_t.x-gt.x)*xt,this.y=gt.y+(_t.y-gt.y)*xt,this.z=gt.z+(_t.z-gt.z)*xt,this.w=gt.w+(_t.w-gt.w)*xt,this}equals(gt){return gt.x===this.x&&gt.y===this.y&&gt.z===this.z&&gt.w===this.w}fromArray(gt,_t=0){return this.x=gt[_t],this.y=gt[_t+1],this.z=gt[_t+2],this.w=gt[_t+3],this}toArray(gt=[],_t=0){return gt[_t]=this.x,gt[_t+1]=this.y,gt[_t+2]=this.z,gt[_t+3]=this.w,gt}fromBufferAttribute(gt,_t){return this.x=gt.getX(_t),this.y=gt.getY(_t),this.z=gt.getZ(_t),this.w=gt.getW(_t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qo extends _s{constructor(gt=1,_t=1,xt={}){super();xt=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},xt),this.isRenderTarget=!0,this.width=gt,this.height=_t,this.depth=xt.depth,this.scissor=new si(0,0,gt,_t),this.scissorTest=!1,this.viewport=new si(0,0,gt,_t);let vt={width:gt,height:_t,depth:xt.depth},yt=new b(vt);this.textures=[];let Mt=xt.count;for(let St=0;St<Mt;St++)this.textures[St]=yt.clone(),this.textures[St].isRenderTargetTexture=!0,this.textures[St].renderTarget=this;this._setTextureOptions(xt),this.depthBuffer=xt.depthBuffer,this.stencilBuffer=xt.stencilBuffer,this.resolveDepthBuffer=xt.resolveDepthBuffer,this.resolveStencilBuffer=xt.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=xt.depthTexture,this.samples=xt.samples,this.multiview=xt.multiview}_setTextureOptions(gt={}){let _t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(gt.mapping!==void 0)_t.mapping=gt.mapping;if(gt.wrapS!==void 0)_t.wrapS=gt.wrapS;if(gt.wrapT!==void 0)_t.wrapT=gt.wrapT;if(gt.wrapR!==void 0)_t.wrapR=gt.wrapR;if(gt.magFilter!==void 0)_t.magFilter=gt.magFilter;if(gt.minFilter!==void 0)_t.minFilter=gt.minFilter;if(gt.format!==void 0)_t.format=gt.format;if(gt.type!==void 0)_t.type=gt.type;if(gt.anisotropy!==void 0)_t.anisotropy=gt.anisotropy;if(gt.colorSpace!==void 0)_t.colorSpace=gt.colorSpace;if(gt.flipY!==void 0)_t.flipY=gt.flipY;if(gt.generateMipmaps!==void 0)_t.generateMipmaps=gt.generateMipmaps;if(gt.internalFormat!==void 0)_t.internalFormat=gt.internalFormat;for(let xt=0;xt<this.textures.length;xt++)this.textures[xt].setValues(_t)}get texture(){return this.textures[0]}set texture(gt){this.textures[0]=gt}set depthTexture(gt){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(gt!==null)gt.renderTarget=this;this._depthTexture=gt}get depthTexture(){return this._depthTexture}setSize(gt,_t,xt=1){if(this.width!==gt||this.height!==_t||this.depth!==xt){this.width=gt,this.height=_t,this.depth=xt;for(let vt=0,yt=this.textures.length;vt<yt;vt++)this.textures[vt].image.width=gt,this.textures[vt].image.height=_t,this.textures[vt].image.depth=xt,this.textures[vt].isArrayTexture=this.textures[vt].image.depth>1;this.dispose()}this.viewport.set(0,0,gt,_t),this.scissor.set(0,0,gt,_t)}clone(){return new this.constructor().copy(this)}copy(gt){this.width=gt.width,this.height=gt.height,this.depth=gt.depth,this.scissor.copy(gt.scissor),this.scissorTest=gt.scissorTest,this.viewport.copy(gt.viewport),this.textures.length=0;for(let _t=0,xt=gt.textures.length;_t<xt;_t++){this.textures[_t]=gt.textures[_t].clone(),this.textures[_t].isRenderTargetTexture=!0,this.textures[_t].renderTarget=this;let vt=Object.assign({},gt.textures[_t].image);this.textures[_t].source=new Cr(vt)}if(this.depthBuffer=gt.depthBuffer,this.stencilBuffer=gt.stencilBuffer,this.resolveDepthBuffer=gt.resolveDepthBuffer,this.resolveStencilBuffer=gt.resolveStencilBuffer,gt.depthTexture!==null)this.depthTexture=gt.depthTexture.clone();return this.samples=gt.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cs extends qo{constructor(gt=1,_t=1,xt={}){super(gt,_t,xt);this.isWebGLRenderTarget=!0}}class Ma extends b{constructor(gt=null,_t=1,xt=1,vt=1){super(null);this.isDataArrayTexture=!0,this.image={data:gt,width:_t,height:xt,depth:vt},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(gt){this.layerUpdates.add(gt)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ve extends b{constructor(gt=null,_t=1,xt=1,vt=1){super(null);this.isData3DTexture=!0,this.image={data:gt,width:_t,height:xt,depth:vt},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class O{constructor(gt=new e(1/0,1/0,1/0),_t=new e(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=gt,this.max=_t}set(gt,_t){return this.min.copy(gt),this.max.copy(_t),this}setFromArray(gt){this.makeEmpty();for(let _t=0,xt=gt.length;_t<xt;_t+=3)this.expandByPoint(Hi.fromArray(gt,_t));return this}setFromBufferAttribute(gt){this.makeEmpty();for(let _t=0,xt=gt.count;_t<xt;_t++)this.expandByPoint(Hi.fromBufferAttribute(gt,_t));return this}setFromPoints(gt){this.makeEmpty();for(let _t=0,xt=gt.length;_t<xt;_t++)this.expandByPoint(gt[_t]);return this}setFromCenterAndSize(gt,_t){let xt=Hi.copy(_t).multiplyScalar(0.5);return this.min.copy(gt).sub(xt),this.max.copy(gt).add(xt),this}setFromObject(gt,_t=!1){return this.makeEmpty(),this.expandByObject(gt,_t)}clone(){return new this.constructor().copy(this)}copy(gt){return this.min.copy(gt.min),this.max.copy(gt.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(gt){return this.isEmpty()?gt.set(0,0,0):gt.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(gt){return this.isEmpty()?gt.set(0,0,0):gt.subVectors(this.max,this.min)}expandByPoint(gt){return this.min.min(gt),this.max.max(gt),this}expandByVector(gt){return this.min.sub(gt),this.max.add(gt),this}expandByScalar(gt){return this.min.addScalar(-gt),this.max.addScalar(gt),this}expandByObject(gt,_t=!1){gt.updateWorldMatrix(!1,!1);let xt=gt.geometry;if(xt!==void 0){let yt=xt.getAttribute("position");if(_t===!0&&yt!==void 0&&gt.isInstancedMesh!==!0)for(let Mt=0,St=yt.count;Mt<St;Mt++){if(gt.isMesh===!0)gt.getVertexPosition(Mt,Hi);else Hi.fromBufferAttribute(yt,Mt);Hi.applyMatrix4(gt.matrixWorld),this.expandByPoint(Hi)}else{if(gt.boundingBox!==void 0){if(gt.boundingBox===null)gt.computeBoundingBox();Or.copy(gt.boundingBox)}else{if(xt.boundingBox===null)xt.computeBoundingBox();Or.copy(xt.boundingBox)}Or.applyMatrix4(gt.matrixWorld),this.union(Or)}}let vt=gt.children;for(let yt=0,Mt=vt.length;yt<Mt;yt++)this.expandByObject(vt[yt],_t);return this}containsPoint(gt){return gt.x>=this.min.x&&gt.x<=this.max.x&&gt.y>=this.min.y&&gt.y<=this.max.y&&gt.z>=this.min.z&&gt.z<=this.max.z}containsBox(gt){return this.min.x<=gt.min.x&&gt.max.x<=this.max.x&&this.min.y<=gt.min.y&&gt.max.y<=this.max.y&&this.min.z<=gt.min.z&&gt.max.z<=this.max.z}getParameter(gt,_t){return _t.set((gt.x-this.min.x)/(this.max.x-this.min.x),(gt.y-this.min.y)/(this.max.y-this.min.y),(gt.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(gt){return gt.max.x>=this.min.x&&gt.min.x<=this.max.x&&gt.max.y>=this.min.y&&gt.min.y<=this.max.y&&gt.max.z>=this.min.z&&gt.min.z<=this.max.z}intersectsSphere(gt){return this.clampPoint(gt.center,Hi),Hi.distanceToSquared(gt.center)<=gt.radius*gt.radius}intersectsPlane(gt){let _t,xt;if(gt.normal.x>0)_t=gt.normal.x*this.min.x,xt=gt.normal.x*this.max.x;else _t=gt.normal.x*this.max.x,xt=gt.normal.x*this.min.x;if(gt.normal.y>0)_t+=gt.normal.y*this.min.y,xt+=gt.normal.y*this.max.y;else _t+=gt.normal.y*this.max.y,xt+=gt.normal.y*this.min.y;if(gt.normal.z>0)_t+=gt.normal.z*this.min.z,xt+=gt.normal.z*this.max.z;else _t+=gt.normal.z*this.max.z,xt+=gt.normal.z*this.min.z;return _t<=-gt.constant&&xt>=-gt.constant}intersectsTriangle(gt){if(this.isEmpty())return!1;this.getCenter(ur),Br.subVectors(this.max,ur),Os.subVectors(gt.a,ur),Bs.subVectors(gt.b,ur),zs.subVectors(gt.c,ur),hs.subVectors(Bs,Os),us.subVectors(zs,Bs),Ss.subVectors(Os,zs);let _t=[0,-hs.z,hs.y,0,-us.z,us.y,0,-Ss.z,Ss.y,hs.z,0,-hs.x,us.z,0,-us.x,Ss.z,0,-Ss.x,-hs.y,hs.x,0,-us.y,us.x,0,-Ss.y,Ss.x,0];if(!Ha(_t,Os,Bs,zs,Br))return!1;if(_t=[1,0,0,0,1,0,0,0,1],!Ha(_t,Os,Bs,zs,Br))return!1;return zr.crossVectors(hs,us),_t=[zr.x,zr.y,zr.z],Ha(_t,Os,Bs,zs,Br)}clampPoint(gt,_t){return _t.copy(gt).clamp(this.min,this.max)}distanceToPoint(gt){return this.clampPoint(gt,Hi).distanceTo(gt)}getBoundingSphere(gt){if(this.isEmpty())gt.makeEmpty();else this.getCenter(gt.center),gt.radius=this.getSize(Hi).length()*0.5;return gt}intersect(gt){if(this.min.max(gt.min),this.max.min(gt.max),this.isEmpty())this.makeEmpty();return this}union(gt){return this.min.min(gt.min),this.max.max(gt.max),this}applyMatrix4(gt){if(this.isEmpty())return this;return ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(gt),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(gt),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(gt),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(gt),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(gt),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(gt),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(gt),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(gt),this.setFromPoints(ji),this}translate(gt){return this.min.add(gt),this.max.add(gt),this}equals(gt){return gt.min.equals(this.min)&&gt.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(gt){return this.min.fromArray(gt.min),this.max.fromArray(gt.max),this}}var ji=[new e,new e,new e,new e,new e,new e,new e,new e],Hi=new e,Or=new O,Os=new e,Bs=new e,zs=new e,hs=new e,us=new e,Ss=new e,ur=new e,Br=new e,zr=new e,bs=new e;function Ha(gt,_t,xt,vt,yt){for(let Mt=0,St=gt.length-3;Mt<=St;Mt+=3){bs.fromArray(gt,Mt);let bt=yt.x*Math.abs(bs.x)+yt.y*Math.abs(bs.y)+yt.z*Math.abs(bs.z),Et=_t.dot(bs),Tt=xt.dot(bs),At=vt.dot(bs);if(Math.max(-Math.max(Et,Tt,At),Math.min(Et,Tt,At))>bt)return!1}return!0}var _u=new O,dr=new e,Ga=new e;class L{constructor(gt=new e,_t=-1){this.isSphere=!0,this.center=gt,this.radius=_t}set(gt,_t){return this.center.copy(gt),this.radius=_t,this}setFromPoints(gt,_t){let xt=this.center;if(_t!==void 0)xt.copy(_t);else _u.setFromPoints(gt).getCenter(xt);let vt=0;for(let yt=0,Mt=gt.length;yt<Mt;yt++)vt=Math.max(vt,xt.distanceToSquared(gt[yt]));return this.radius=Math.sqrt(vt),this}copy(gt){return this.center.copy(gt.center),this.radius=gt.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(gt){return gt.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(gt){return gt.distanceTo(this.center)-this.radius}intersectsSphere(gt){let _t=this.radius+gt.radius;return gt.center.distanceToSquared(this.center)<=_t*_t}intersectsBox(gt){return gt.intersectsSphere(this)}intersectsPlane(gt){return Math.abs(gt.distanceToPoint(this.center))<=this.radius}clampPoint(gt,_t){let xt=this.center.distanceToSquared(gt);if(_t.copy(gt),xt>this.radius*this.radius)_t.sub(this.center).normalize(),_t.multiplyScalar(this.radius).add(this.center);return _t}getBoundingBox(gt){if(this.isEmpty())return gt.makeEmpty(),gt;return gt.set(this.center,this.center),gt.expandByScalar(this.radius),gt}applyMatrix4(gt){return this.center.applyMatrix4(gt),this.radius=this.radius*gt.getMaxScaleOnAxis(),this}translate(gt){return this.center.add(gt),this}expandByPoint(gt){if(this.isEmpty())return this.center.copy(gt),this.radius=0,this;dr.subVectors(gt,this.center);let _t=dr.lengthSq();if(_t>this.radius*this.radius){let xt=Math.sqrt(_t),vt=(xt-this.radius)*0.5;this.center.addScaledVector(dr,vt/xt),this.radius+=vt}return this}union(gt){if(gt.isEmpty())return this;if(this.isEmpty())return this.copy(gt),this;if(this.center.equals(gt.center)===!0)this.radius=Math.max(this.radius,gt.radius);else Ga.subVectors(gt.center,this.center).setLength(gt.radius),this.expandByPoint(dr.copy(gt.center).add(Ga)),this.expandByPoint(dr.copy(gt.center).sub(Ga));return this}equals(gt){return gt.center.equals(this.center)&&gt.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(gt){return this.radius=gt.radius,this.center.fromArray(gt.center),this}}var ts=new e,Va=new e,kr=new e,ds=new e,Wa=new e,Hr=new e,Xa=new e;class Rs{constructor(gt=new e,_t=new e(0,0,-1)){this.origin=gt,this.direction=_t}set(gt,_t){return this.origin.copy(gt),this.direction.copy(_t),this}copy(gt){return this.origin.copy(gt.origin),this.direction.copy(gt.direction),this}at(gt,_t){return _t.copy(this.origin).addScaledVector(this.direction,gt)}lookAt(gt){return this.direction.copy(gt).sub(this.origin).normalize(),this}recast(gt){return this.origin.copy(this.at(gt,ts)),this}closestPointToPoint(gt,_t){_t.subVectors(gt,this.origin);let xt=_t.dot(this.direction);if(xt<0)return _t.copy(this.origin);return _t.copy(this.origin).addScaledVector(this.direction,xt)}distanceToPoint(gt){return Math.sqrt(this.distanceSqToPoint(gt))}distanceSqToPoint(gt){let _t=ts.subVectors(gt,this.origin).dot(this.direction);if(_t<0)return this.origin.distanceToSquared(gt);return ts.copy(this.origin).addScaledVector(this.direction,_t),ts.distanceToSquared(gt)}distanceSqToSegment(gt,_t,xt,vt){Va.copy(gt).add(_t).multiplyScalar(0.5),kr.copy(_t).sub(gt).normalize(),ds.copy(this.origin).sub(Va);let yt=gt.distanceTo(_t)*0.5,Mt=-this.direction.dot(kr),St=ds.dot(this.direction),bt=-ds.dot(kr),Et=ds.lengthSq(),Tt=Math.abs(1-Mt*Mt),At,wt,Rt,Pt;if(Tt>0)if(At=Mt*bt-St,wt=Mt*St-bt,Pt=yt*Tt,At>=0)if(wt>=-Pt)if(wt<=Pt){let Ut=1/Tt;At*=Ut,wt*=Ut,Rt=At*(At+Mt*wt+2*St)+wt*(Mt*At+wt+2*bt)+Et}else wt=yt,At=Math.max(0,-(Mt*wt+St)),Rt=-At*At+wt*(wt+2*bt)+Et;else wt=-yt,At=Math.max(0,-(Mt*wt+St)),Rt=-At*At+wt*(wt+2*bt)+Et;else if(wt<=-Pt)At=Math.max(0,-(-Mt*yt+St)),wt=At>0?-yt:Math.min(Math.max(-yt,-bt),yt),Rt=-At*At+wt*(wt+2*bt)+Et;else if(wt<=Pt)At=0,wt=Math.min(Math.max(-yt,-bt),yt),Rt=wt*(wt+2*bt)+Et;else At=Math.max(0,-(Mt*yt+St)),wt=At>0?yt:Math.min(Math.max(-yt,-bt),yt),Rt=-At*At+wt*(wt+2*bt)+Et;else wt=Mt>0?-yt:yt,At=Math.max(0,-(Mt*wt+St)),Rt=-At*At+wt*(wt+2*bt)+Et;if(xt)xt.copy(this.origin).addScaledVector(this.direction,At);if(vt)vt.copy(Va).addScaledVector(kr,wt);return Rt}intersectSphere(gt,_t){ts.subVectors(gt.center,this.origin);let xt=ts.dot(this.direction),vt=ts.dot(ts)-xt*xt,yt=gt.radius*gt.radius;if(vt>yt)return null;let Mt=Math.sqrt(yt-vt),St=xt-Mt,bt=xt+Mt;if(bt<0)return null;if(St<0)return this.at(bt,_t);return this.at(St,_t)}intersectsSphere(gt){if(gt.radius<0)return!1;return this.distanceSqToPoint(gt.center)<=gt.radius*gt.radius}distanceToPlane(gt){let _t=gt.normal.dot(this.direction);if(_t===0){if(gt.distanceToPoint(this.origin)===0)return 0;return null}let xt=-(this.origin.dot(gt.normal)+gt.constant)/_t;return xt>=0?xt:null}intersectPlane(gt,_t){let xt=this.distanceToPlane(gt);if(xt===null)return null;return this.at(xt,_t)}intersectsPlane(gt){let _t=gt.distanceToPoint(this.origin);if(_t===0)return!0;if(gt.normal.dot(this.direction)*_t<0)return!0;return!1}intersectBox(gt,_t){let xt,vt,yt,Mt,St,bt,Et=1/this.direction.x,Tt=1/this.direction.y,At=1/this.direction.z,wt=this.origin;if(Et>=0)xt=(gt.min.x-wt.x)*Et,vt=(gt.max.x-wt.x)*Et;else xt=(gt.max.x-wt.x)*Et,vt=(gt.min.x-wt.x)*Et;if(Tt>=0)yt=(gt.min.y-wt.y)*Tt,Mt=(gt.max.y-wt.y)*Tt;else yt=(gt.max.y-wt.y)*Tt,Mt=(gt.min.y-wt.y)*Tt;if(xt>Mt||yt>vt)return null;if(yt>xt||isNaN(xt))xt=yt;if(Mt<vt||isNaN(vt))vt=Mt;if(At>=0)St=(gt.min.z-wt.z)*At,bt=(gt.max.z-wt.z)*At;else St=(gt.max.z-wt.z)*At,bt=(gt.min.z-wt.z)*At;if(xt>bt||St>vt)return null;if(St>xt||xt!==xt)xt=St;if(bt<vt||vt!==vt)vt=bt;if(vt<0)return null;return this.at(xt>=0?xt:vt,_t)}intersectsBox(gt){return this.intersectBox(gt,ts)!==null}intersectTriangle(gt,_t,xt,vt,yt){Wa.subVectors(_t,gt),Hr.subVectors(xt,gt),Xa.crossVectors(Wa,Hr);let Mt=this.direction.dot(Xa),St;if(Mt>0){if(vt)return null;St=1}else if(Mt<0)St=-1,Mt=-Mt;else return null;ds.subVectors(this.origin,gt);let bt=St*this.direction.dot(Hr.crossVectors(ds,Hr));if(bt<0)return null;let Et=St*this.direction.dot(Wa.cross(ds));if(Et<0)return null;if(bt+Et>Mt)return null;let Tt=-St*ds.dot(Xa);if(Tt<0)return null;return this.at(Tt/Mt,yt)}applyMatrix4(gt){return this.origin.applyMatrix4(gt),this.direction.transformDirection(gt),this}equals(gt){return gt.origin.equals(this.origin)&&gt.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class r{constructor(gt,_t,xt,vt,yt,Mt,St,bt,Et,Tt,At,wt,Rt,Pt,Ut,Ft){if(r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],gt!==void 0)this.set(gt,_t,xt,vt,yt,Mt,St,bt,Et,Tt,At,wt,Rt,Pt,Ut,Ft)}set(gt,_t,xt,vt,yt,Mt,St,bt,Et,Tt,At,wt,Rt,Pt,Ut,Ft){let It=this.elements;return It[0]=gt,It[4]=_t,It[8]=xt,It[12]=vt,It[1]=yt,It[5]=Mt,It[9]=St,It[13]=bt,It[2]=Et,It[6]=Tt,It[10]=At,It[14]=wt,It[3]=Rt,It[7]=Pt,It[11]=Ut,It[15]=Ft,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(gt){let _t=this.elements,xt=gt.elements;return _t[0]=xt[0],_t[1]=xt[1],_t[2]=xt[2],_t[3]=xt[3],_t[4]=xt[4],_t[5]=xt[5],_t[6]=xt[6],_t[7]=xt[7],_t[8]=xt[8],_t[9]=xt[9],_t[10]=xt[10],_t[11]=xt[11],_t[12]=xt[12],_t[13]=xt[13],_t[14]=xt[14],_t[15]=xt[15],this}copyPosition(gt){let _t=this.elements,xt=gt.elements;return _t[12]=xt[12],_t[13]=xt[13],_t[14]=xt[14],this}setFromMatrix3(gt){let _t=gt.elements;return this.set(_t[0],_t[3],_t[6],0,_t[1],_t[4],_t[7],0,_t[2],_t[5],_t[8],0,0,0,0,1),this}extractBasis(gt,_t,xt){return gt.setFromMatrixColumn(this,0),_t.setFromMatrixColumn(this,1),xt.setFromMatrixColumn(this,2),this}makeBasis(gt,_t,xt){return this.set(gt.x,_t.x,xt.x,0,gt.y,_t.y,xt.y,0,gt.z,_t.z,xt.z,0,0,0,0,1),this}extractRotation(gt){let _t=this.elements,xt=gt.elements,vt=1/ks.setFromMatrixColumn(gt,0).length(),yt=1/ks.setFromMatrixColumn(gt,1).length(),Mt=1/ks.setFromMatrixColumn(gt,2).length();return _t[0]=xt[0]*vt,_t[1]=xt[1]*vt,_t[2]=xt[2]*vt,_t[3]=0,_t[4]=xt[4]*yt,_t[5]=xt[5]*yt,_t[6]=xt[6]*yt,_t[7]=0,_t[8]=xt[8]*Mt,_t[9]=xt[9]*Mt,_t[10]=xt[10]*Mt,_t[11]=0,_t[12]=0,_t[13]=0,_t[14]=0,_t[15]=1,this}makeRotationFromEuler(gt){let _t=this.elements,{x:xt,y:vt,z:yt}=gt,Mt=Math.cos(xt),St=Math.sin(xt),bt=Math.cos(vt),Et=Math.sin(vt),Tt=Math.cos(yt),At=Math.sin(yt);if(gt.order==="XYZ"){let wt=Mt*Tt,Rt=Mt*At,Pt=St*Tt,Ut=St*At;_t[0]=bt*Tt,_t[4]=-bt*At,_t[8]=Et,_t[1]=Rt+Pt*Et,_t[5]=wt-Ut*Et,_t[9]=-St*bt,_t[2]=Ut-wt*Et,_t[6]=Pt+Rt*Et,_t[10]=Mt*bt}else if(gt.order==="YXZ"){let wt=bt*Tt,Rt=bt*At,Pt=Et*Tt,Ut=Et*At;_t[0]=wt+Ut*St,_t[4]=Pt*St-Rt,_t[8]=Mt*Et,_t[1]=Mt*At,_t[5]=Mt*Tt,_t[9]=-St,_t[2]=Rt*St-Pt,_t[6]=Ut+wt*St,_t[10]=Mt*bt}else if(gt.order==="ZXY"){let wt=bt*Tt,Rt=bt*At,Pt=Et*Tt,Ut=Et*At;_t[0]=wt-Ut*St,_t[4]=-Mt*At,_t[8]=Pt+Rt*St,_t[1]=Rt+Pt*St,_t[5]=Mt*Tt,_t[9]=Ut-wt*St,_t[2]=-Mt*Et,_t[6]=St,_t[10]=Mt*bt}else if(gt.order==="ZYX"){let wt=Mt*Tt,Rt=Mt*At,Pt=St*Tt,Ut=St*At;_t[0]=bt*Tt,_t[4]=Pt*Et-Rt,_t[8]=wt*Et+Ut,_t[1]=bt*At,_t[5]=Ut*Et+wt,_t[9]=Rt*Et-Pt,_t[2]=-Et,_t[6]=St*bt,_t[10]=Mt*bt}else if(gt.order==="YZX"){let wt=Mt*bt,Rt=Mt*Et,Pt=St*bt,Ut=St*Et;_t[0]=bt*Tt,_t[4]=Ut-wt*At,_t[8]=Pt*At+Rt,_t[1]=At,_t[5]=Mt*Tt,_t[9]=-St*Tt,_t[2]=-Et*Tt,_t[6]=Rt*At+Pt,_t[10]=wt-Ut*At}else if(gt.order==="XZY"){let wt=Mt*bt,Rt=Mt*Et,Pt=St*bt,Ut=St*Et;_t[0]=bt*Tt,_t[4]=-At,_t[8]=Et*Tt,_t[1]=wt*At+Ut,_t[5]=Mt*Tt,_t[9]=Rt*At-Pt,_t[2]=Pt*At-Rt,_t[6]=St*Tt,_t[10]=Ut*At+wt}return _t[3]=0,_t[7]=0,_t[11]=0,_t[12]=0,_t[13]=0,_t[14]=0,_t[15]=1,this}makeRotationFromQuaternion(gt){return this.compose(xu,gt,vu)}lookAt(gt,_t,xt){let vt=this.elements;if(Ui.subVectors(gt,_t),Ui.lengthSq()===0)Ui.z=1;if(Ui.normalize(),fs.crossVectors(xt,Ui),fs.lengthSq()===0){if(Math.abs(xt.z)===1)Ui.x+=0.0001;else Ui.z+=0.0001;Ui.normalize(),fs.crossVectors(xt,Ui)}return fs.normalize(),Gr.crossVectors(Ui,fs),vt[0]=fs.x,vt[4]=Gr.x,vt[8]=Ui.x,vt[1]=fs.y,vt[5]=Gr.y,vt[9]=Ui.y,vt[2]=fs.z,vt[6]=Gr.z,vt[10]=Ui.z,this}multiply(gt){return this.multiplyMatrices(this,gt)}premultiply(gt){return this.multiplyMatrices(gt,this)}multiplyMatrices(gt,_t){let xt=gt.elements,vt=_t.elements,yt=this.elements,Mt=xt[0],St=xt[4],bt=xt[8],Et=xt[12],Tt=xt[1],At=xt[5],wt=xt[9],Rt=xt[13],Pt=xt[2],Ut=xt[6],Ft=xt[10],It=xt[14],Ct=xt[3],kt=xt[7],Nt=xt[11],Ht=xt[15],Yt=vt[0],Gt=vt[4],Vt=vt[8],Kt=vt[12],Ot=vt[1],Bt=vt[5],Wt=vt[9],en=vt[13],rn=vt[2],tn=vt[6],hn=vt[10],an=vt[14],fn=vt[3],nn=vt[7],Mn=vt[11],An=vt[15];return yt[0]=Mt*Yt+St*Ot+bt*rn+Et*fn,yt[4]=Mt*Gt+St*Bt+bt*tn+Et*nn,yt[8]=Mt*Vt+St*Wt+bt*hn+Et*Mn,yt[12]=Mt*Kt+St*en+bt*an+Et*An,yt[1]=Tt*Yt+At*Ot+wt*rn+Rt*fn,yt[5]=Tt*Gt+At*Bt+wt*tn+Rt*nn,yt[9]=Tt*Vt+At*Wt+wt*hn+Rt*Mn,yt[13]=Tt*Kt+At*en+wt*an+Rt*An,yt[2]=Pt*Yt+Ut*Ot+Ft*rn+It*fn,yt[6]=Pt*Gt+Ut*Bt+Ft*tn+It*nn,yt[10]=Pt*Vt+Ut*Wt+Ft*hn+It*Mn,yt[14]=Pt*Kt+Ut*en+Ft*an+It*An,yt[3]=Ct*Yt+kt*Ot+Nt*rn+Ht*fn,yt[7]=Ct*Gt+kt*Bt+Nt*tn+Ht*nn,yt[11]=Ct*Vt+kt*Wt+Nt*hn+Ht*Mn,yt[15]=Ct*Kt+kt*en+Nt*an+Ht*An,this}multiplyScalar(gt){let _t=this.elements;return _t[0]*=gt,_t[4]*=gt,_t[8]*=gt,_t[12]*=gt,_t[1]*=gt,_t[5]*=gt,_t[9]*=gt,_t[13]*=gt,_t[2]*=gt,_t[6]*=gt,_t[10]*=gt,_t[14]*=gt,_t[3]*=gt,_t[7]*=gt,_t[11]*=gt,_t[15]*=gt,this}determinant(){let gt=this.elements,_t=gt[0],xt=gt[4],vt=gt[8],yt=gt[12],Mt=gt[1],St=gt[5],bt=gt[9],Et=gt[13],Tt=gt[2],At=gt[6],wt=gt[10],Rt=gt[14],Pt=gt[3],Ut=gt[7],Ft=gt[11],It=gt[15];return Pt*(+yt*bt*At-vt*Et*At-yt*St*wt+xt*Et*wt+vt*St*Rt-xt*bt*Rt)+Ut*(+_t*bt*Rt-_t*Et*wt+yt*Mt*wt-vt*Mt*Rt+vt*Et*Tt-yt*bt*Tt)+Ft*(+_t*Et*At-_t*St*Rt-yt*Mt*At+xt*Mt*Rt+yt*St*Tt-xt*Et*Tt)+It*(-vt*St*Tt-_t*bt*At+_t*St*wt+vt*Mt*At-xt*Mt*wt+xt*bt*Tt)}transpose(){let gt=this.elements,_t;return _t=gt[1],gt[1]=gt[4],gt[4]=_t,_t=gt[2],gt[2]=gt[8],gt[8]=_t,_t=gt[6],gt[6]=gt[9],gt[9]=_t,_t=gt[3],gt[3]=gt[12],gt[12]=_t,_t=gt[7],gt[7]=gt[13],gt[13]=_t,_t=gt[11],gt[11]=gt[14],gt[14]=_t,this}setPosition(gt,_t,xt){let vt=this.elements;if(gt.isVector3)vt[12]=gt.x,vt[13]=gt.y,vt[14]=gt.z;else vt[12]=gt,vt[13]=_t,vt[14]=xt;return this}invert(){let gt=this.elements,_t=gt[0],xt=gt[1],vt=gt[2],yt=gt[3],Mt=gt[4],St=gt[5],bt=gt[6],Et=gt[7],Tt=gt[8],At=gt[9],wt=gt[10],Rt=gt[11],Pt=gt[12],Ut=gt[13],Ft=gt[14],It=gt[15],Ct=At*Ft*Et-Ut*wt*Et+Ut*bt*Rt-St*Ft*Rt-At*bt*It+St*wt*It,kt=Pt*wt*Et-Tt*Ft*Et-Pt*bt*Rt+Mt*Ft*Rt+Tt*bt*It-Mt*wt*It,Nt=Tt*Ut*Et-Pt*At*Et+Pt*St*Rt-Mt*Ut*Rt-Tt*St*It+Mt*At*It,Ht=Pt*At*bt-Tt*Ut*bt-Pt*St*wt+Mt*Ut*wt+Tt*St*Ft-Mt*At*Ft,Yt=_t*Ct+xt*kt+vt*Nt+yt*Ht;if(Yt===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Gt=1/Yt;return gt[0]=Ct*Gt,gt[1]=(Ut*wt*yt-At*Ft*yt-Ut*vt*Rt+xt*Ft*Rt+At*vt*It-xt*wt*It)*Gt,gt[2]=(St*Ft*yt-Ut*bt*yt+Ut*vt*Et-xt*Ft*Et-St*vt*It+xt*bt*It)*Gt,gt[3]=(At*bt*yt-St*wt*yt-At*vt*Et+xt*wt*Et+St*vt*Rt-xt*bt*Rt)*Gt,gt[4]=kt*Gt,gt[5]=(Tt*Ft*yt-Pt*wt*yt+Pt*vt*Rt-_t*Ft*Rt-Tt*vt*It+_t*wt*It)*Gt,gt[6]=(Pt*bt*yt-Mt*Ft*yt-Pt*vt*Et+_t*Ft*Et+Mt*vt*It-_t*bt*It)*Gt,gt[7]=(Mt*wt*yt-Tt*bt*yt+Tt*vt*Et-_t*wt*Et-Mt*vt*Rt+_t*bt*Rt)*Gt,gt[8]=Nt*Gt,gt[9]=(Pt*At*yt-Tt*Ut*yt-Pt*xt*Rt+_t*Ut*Rt+Tt*xt*It-_t*At*It)*Gt,gt[10]=(Mt*Ut*yt-Pt*St*yt+Pt*xt*Et-_t*Ut*Et-Mt*xt*It+_t*St*It)*Gt,gt[11]=(Tt*St*yt-Mt*At*yt-Tt*xt*Et+_t*At*Et+Mt*xt*Rt-_t*St*Rt)*Gt,gt[12]=Ht*Gt,gt[13]=(Tt*Ut*vt-Pt*At*vt+Pt*xt*wt-_t*Ut*wt-Tt*xt*Ft+_t*At*Ft)*Gt,gt[14]=(Pt*St*vt-Mt*Ut*vt-Pt*xt*bt+_t*Ut*bt+Mt*xt*Ft-_t*St*Ft)*Gt,gt[15]=(Mt*At*vt-Tt*St*vt+Tt*xt*bt-_t*At*bt-Mt*xt*wt+_t*St*wt)*Gt,this}scale(gt){let _t=this.elements,{x:xt,y:vt,z:yt}=gt;return _t[0]*=xt,_t[4]*=vt,_t[8]*=yt,_t[1]*=xt,_t[5]*=vt,_t[9]*=yt,_t[2]*=xt,_t[6]*=vt,_t[10]*=yt,_t[3]*=xt,_t[7]*=vt,_t[11]*=yt,this}getMaxScaleOnAxis(){let gt=this.elements,_t=gt[0]*gt[0]+gt[1]*gt[1]+gt[2]*gt[2],xt=gt[4]*gt[4]+gt[5]*gt[5]+gt[6]*gt[6],vt=gt[8]*gt[8]+gt[9]*gt[9]+gt[10]*gt[10];return Math.sqrt(Math.max(_t,xt,vt))}makeTranslation(gt,_t,xt){if(gt.isVector3)this.set(1,0,0,gt.x,0,1,0,gt.y,0,0,1,gt.z,0,0,0,1);else this.set(1,0,0,gt,0,1,0,_t,0,0,1,xt,0,0,0,1);return this}makeRotationX(gt){let _t=Math.cos(gt),xt=Math.sin(gt);return this.set(1,0,0,0,0,_t,-xt,0,0,xt,_t,0,0,0,0,1),this}makeRotationY(gt){let _t=Math.cos(gt),xt=Math.sin(gt);return this.set(_t,0,xt,0,0,1,0,0,-xt,0,_t,0,0,0,0,1),this}makeRotationZ(gt){let _t=Math.cos(gt),xt=Math.sin(gt);return this.set(_t,-xt,0,0,xt,_t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(gt,_t){let xt=Math.cos(_t),vt=Math.sin(_t),yt=1-xt,{x:Mt,y:St,z:bt}=gt,Et=yt*Mt,Tt=yt*St;return this.set(Et*Mt+xt,Et*St-vt*bt,Et*bt+vt*St,0,Et*St+vt*bt,Tt*St+xt,Tt*bt-vt*Mt,0,Et*bt-vt*St,Tt*bt+vt*Mt,yt*bt*bt+xt,0,0,0,0,1),this}makeScale(gt,_t,xt){return this.set(gt,0,0,0,0,_t,0,0,0,0,xt,0,0,0,0,1),this}makeShear(gt,_t,xt,vt,yt,Mt){return this.set(1,xt,yt,0,gt,1,Mt,0,_t,vt,1,0,0,0,0,1),this}compose(gt,_t,xt){let vt=this.elements,{_x:yt,_y:Mt,_z:St,_w:bt}=_t,Et=yt+yt,Tt=Mt+Mt,At=St+St,wt=yt*Et,Rt=yt*Tt,Pt=yt*At,Ut=Mt*Tt,Ft=Mt*At,It=St*At,Ct=bt*Et,kt=bt*Tt,Nt=bt*At,{x:Ht,y:Yt,z:Gt}=xt;return vt[0]=(1-(Ut+It))*Ht,vt[1]=(Rt+Nt)*Ht,vt[2]=(Pt-kt)*Ht,vt[3]=0,vt[4]=(Rt-Nt)*Yt,vt[5]=(1-(wt+It))*Yt,vt[6]=(Ft+Ct)*Yt,vt[7]=0,vt[8]=(Pt+kt)*Gt,vt[9]=(Ft-Ct)*Gt,vt[10]=(1-(wt+Ut))*Gt,vt[11]=0,vt[12]=gt.x,vt[13]=gt.y,vt[14]=gt.z,vt[15]=1,this}decompose(gt,_t,xt){let vt=this.elements,yt=ks.set(vt[0],vt[1],vt[2]).length(),Mt=ks.set(vt[4],vt[5],vt[6]).length(),St=ks.set(vt[8],vt[9],vt[10]).length();if(this.determinant()<0)yt=-yt;gt.x=vt[12],gt.y=vt[13],gt.z=vt[14],Gi.copy(this);let Et=1/yt,Tt=1/Mt,At=1/St;return Gi.elements[0]*=Et,Gi.elements[1]*=Et,Gi.elements[2]*=Et,Gi.elements[4]*=Tt,Gi.elements[5]*=Tt,Gi.elements[6]*=Tt,Gi.elements[8]*=At,Gi.elements[9]*=At,Gi.elements[10]*=At,_t.setFromRotationMatrix(Gi),xt.x=yt,xt.y=Mt,xt.z=St,this}makePerspective(gt,_t,xt,vt,yt,Mt,St=2000,bt=!1){let Et=this.elements,Tt=2*yt/(_t-gt),At=2*yt/(xt-vt),wt=(_t+gt)/(_t-gt),Rt=(xt+vt)/(xt-vt),Pt,Ut;if(bt)Pt=yt/(Mt-yt),Ut=Mt*yt/(Mt-yt);else if(St===2000)Pt=-(Mt+yt)/(Mt-yt),Ut=-2*Mt*yt/(Mt-yt);else if(St===2001)Pt=-Mt/(Mt-yt),Ut=-Mt*yt/(Mt-yt);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+St);return Et[0]=Tt,Et[4]=0,Et[8]=wt,Et[12]=0,Et[1]=0,Et[5]=At,Et[9]=Rt,Et[13]=0,Et[2]=0,Et[6]=0,Et[10]=Pt,Et[14]=Ut,Et[3]=0,Et[7]=0,Et[11]=-1,Et[15]=0,this}makeOrthographic(gt,_t,xt,vt,yt,Mt,St=2000,bt=!1){let Et=this.elements,Tt=2/(_t-gt),At=2/(xt-vt),wt=-(_t+gt)/(_t-gt),Rt=-(xt+vt)/(xt-vt),Pt,Ut;if(bt)Pt=1/(Mt-yt),Ut=Mt/(Mt-yt);else if(St===2000)Pt=-2/(Mt-yt),Ut=-(Mt+yt)/(Mt-yt);else if(St===2001)Pt=-1/(Mt-yt),Ut=-yt/(Mt-yt);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+St);return Et[0]=Tt,Et[4]=0,Et[8]=0,Et[12]=wt,Et[1]=0,Et[5]=At,Et[9]=0,Et[13]=Rt,Et[2]=0,Et[6]=0,Et[10]=Pt,Et[14]=Ut,Et[3]=0,Et[7]=0,Et[11]=0,Et[15]=1,this}equals(gt){let _t=this.elements,xt=gt.elements;for(let vt=0;vt<16;vt++)if(_t[vt]!==xt[vt])return!1;return!0}fromArray(gt,_t=0){for(let xt=0;xt<16;xt++)this.elements[xt]=gt[xt+_t];return this}toArray(gt=[],_t=0){let xt=this.elements;return gt[_t]=xt[0],gt[_t+1]=xt[1],gt[_t+2]=xt[2],gt[_t+3]=xt[3],gt[_t+4]=xt[4],gt[_t+5]=xt[5],gt[_t+6]=xt[6],gt[_t+7]=xt[7],gt[_t+8]=xt[8],gt[_t+9]=xt[9],gt[_t+10]=xt[10],gt[_t+11]=xt[11],gt[_t+12]=xt[12],gt[_t+13]=xt[13],gt[_t+14]=xt[14],gt[_t+15]=xt[15],gt}}var ks=new e,Gi=new r,xu=new e(0,0,0),vu=new e(1,1,1),fs=new e,Gr=new e,Ui=new e,Al=new r,wl=new U;class qi{constructor(gt=0,_t=0,xt=0,vt=qi.DEFAULT_ORDER){this.isEuler=!0,this._x=gt,this._y=_t,this._z=xt,this._order=vt}get x(){return this._x}set x(gt){this._x=gt,this._onChangeCallback()}get y(){return this._y}set y(gt){this._y=gt,this._onChangeCallback()}get z(){return this._z}set z(gt){this._z=gt,this._onChangeCallback()}get order(){return this._order}set order(gt){this._order=gt,this._onChangeCallback()}set(gt,_t,xt,vt=this._order){return this._x=gt,this._y=_t,this._z=xt,this._order=vt,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(gt){return this._x=gt._x,this._y=gt._y,this._z=gt._z,this._order=gt._order,this._onChangeCallback(),this}setFromRotationMatrix(gt,_t=this._order,xt=!0){let vt=gt.elements,yt=vt[0],Mt=vt[4],St=vt[8],bt=vt[1],Et=vt[5],Tt=vt[9],At=vt[2],wt=vt[6],Rt=vt[10];switch(_t){case"XYZ":if(this._y=Math.asin(jn(St,-1,1)),Math.abs(St)<0.9999999)this._x=Math.atan2(-Tt,Rt),this._z=Math.atan2(-Mt,yt);else this._x=Math.atan2(wt,Et),this._z=0;break;case"YXZ":if(this._x=Math.asin(-jn(Tt,-1,1)),Math.abs(Tt)<0.9999999)this._y=Math.atan2(St,Rt),this._z=Math.atan2(bt,Et);else this._y=Math.atan2(-At,yt),this._z=0;break;case"ZXY":if(this._x=Math.asin(jn(wt,-1,1)),Math.abs(wt)<0.9999999)this._y=Math.atan2(-At,Rt),this._z=Math.atan2(-Mt,Et);else this._y=0,this._z=Math.atan2(bt,yt);break;case"ZYX":if(this._y=Math.asin(-jn(At,-1,1)),Math.abs(At)<0.9999999)this._x=Math.atan2(wt,Rt),this._z=Math.atan2(bt,yt);else this._x=0,this._z=Math.atan2(-Mt,Et);break;case"YZX":if(this._z=Math.asin(jn(bt,-1,1)),Math.abs(bt)<0.9999999)this._x=Math.atan2(-Tt,Et),this._y=Math.atan2(-At,yt);else this._x=0,this._y=Math.atan2(St,Rt);break;case"XZY":if(this._z=Math.asin(-jn(Mt,-1,1)),Math.abs(Mt)<0.9999999)this._x=Math.atan2(wt,Et),this._y=Math.atan2(St,yt);else this._x=Math.atan2(-Tt,Rt),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+_t)}if(this._order=_t,xt===!0)this._onChangeCallback();return this}setFromQuaternion(gt,_t,xt){return Al.makeRotationFromQuaternion(gt),this.setFromRotationMatrix(Al,_t,xt)}setFromVector3(gt,_t=this._order){return this.set(gt.x,gt.y,gt.z,_t)}reorder(gt){return wl.setFromEuler(this),this.setFromQuaternion(wl,gt)}equals(gt){return gt._x===this._x&&gt._y===this._y&&gt._z===this._z&&gt._order===this._order}fromArray(gt){if(this._x=gt[0],this._y=gt[1],this._z=gt[2],gt[3]!==void 0)this._order=gt[3];return this._onChangeCallback(),this}toArray(gt=[],_t=0){return gt[_t]=this._x,gt[_t+1]=this._y,gt[_t+2]=this._z,gt[_t+3]=this._order,gt}_onChange(gt){return this._onChangeCallback=gt,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qi.DEFAULT_ORDER="XYZ";class Ir{constructor(){this.mask=1}set(gt){this.mask=(1<<gt|0)>>>0}enable(gt){this.mask|=1<<gt|0}enableAll(){this.mask=-1}toggle(gt){this.mask^=1<<gt|0}disable(gt){this.mask&=~(1<<gt|0)}disableAll(){this.mask=0}test(gt){return(this.mask&gt.mask)!==0}isEnabled(gt){return(this.mask&(1<<gt|0))!==0}}var yu=0,Rl=new e,Hs=new U,es=new r,Vr=new e,fr=new e,Mu=new e,Su=new U,Cl=new e(1,0,0),Il=new e(0,1,0),Pl=new e(0,0,1),Ll={type:"added"},bu={type:"removed"},Gs={type:"childadded",child:null},qa={type:"childremoved",child:null};class h extends _s{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=h.DEFAULT_UP.clone();let gt=new e,_t=new qi,xt=new U,vt=new e(1,1,1);function yt(){xt.setFromEuler(_t,!1)}function Mt(){_t.setFromQuaternion(xt,void 0,!1)}_t._onChange(yt),xt._onChange(Mt),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:gt},rotation:{configurable:!0,enumerable:!0,value:_t},quaternion:{configurable:!0,enumerable:!0,value:xt},scale:{configurable:!0,enumerable:!0,value:vt},modelViewMatrix:{value:new r},normalMatrix:{value:new $n}}),this.matrix=new r,this.matrixWorld=new r,this.matrixAutoUpdate=h.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=h.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(gt){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(gt),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(gt){return this.quaternion.premultiply(gt),this}setRotationFromAxisAngle(gt,_t){this.quaternion.setFromAxisAngle(gt,_t)}setRotationFromEuler(gt){this.quaternion.setFromEuler(gt,!0)}setRotationFromMatrix(gt){this.quaternion.setFromRotationMatrix(gt)}setRotationFromQuaternion(gt){this.quaternion.copy(gt)}rotateOnAxis(gt,_t){return Hs.setFromAxisAngle(gt,_t),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(gt,_t){return Hs.setFromAxisAngle(gt,_t),this.quaternion.premultiply(Hs),this}rotateX(gt){return this.rotateOnAxis(Cl,gt)}rotateY(gt){return this.rotateOnAxis(Il,gt)}rotateZ(gt){return this.rotateOnAxis(Pl,gt)}translateOnAxis(gt,_t){return Rl.copy(gt).applyQuaternion(this.quaternion),this.position.add(Rl.multiplyScalar(_t)),this}translateX(gt){return this.translateOnAxis(Cl,gt)}translateY(gt){return this.translateOnAxis(Il,gt)}translateZ(gt){return this.translateOnAxis(Pl,gt)}localToWorld(gt){return this.updateWorldMatrix(!0,!1),gt.applyMatrix4(this.matrixWorld)}worldToLocal(gt){return this.updateWorldMatrix(!0,!1),gt.applyMatrix4(es.copy(this.matrixWorld).invert())}lookAt(gt,_t,xt){if(gt.isVector3)Vr.copy(gt);else Vr.set(gt,_t,xt);let vt=this.parent;if(this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)es.lookAt(fr,Vr,this.up);else es.lookAt(Vr,fr,this.up);if(this.quaternion.setFromRotationMatrix(es),vt)es.extractRotation(vt.matrixWorld),Hs.setFromRotationMatrix(es),this.quaternion.premultiply(Hs.invert())}add(gt){if(arguments.length>1){for(let _t=0;_t<arguments.length;_t++)this.add(arguments[_t]);return this}if(gt===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",gt),this;if(gt&&gt.isObject3D)gt.removeFromParent(),gt.parent=this,this.children.push(gt),gt.dispatchEvent(Ll),Gs.child=gt,this.dispatchEvent(Gs),Gs.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",gt);return this}remove(gt){if(arguments.length>1){for(let xt=0;xt<arguments.length;xt++)this.remove(arguments[xt]);return this}let _t=this.children.indexOf(gt);if(_t!==-1)gt.parent=null,this.children.splice(_t,1),gt.dispatchEvent(bu),qa.child=gt,this.dispatchEvent(qa),qa.child=null;return this}removeFromParent(){let gt=this.parent;if(gt!==null)gt.remove(this);return this}clear(){return this.remove(...this.children)}attach(gt){if(this.updateWorldMatrix(!0,!1),es.copy(this.matrixWorld).invert(),gt.parent!==null)gt.parent.updateWorldMatrix(!0,!1),es.multiply(gt.parent.matrixWorld);return gt.applyMatrix4(es),gt.removeFromParent(),gt.parent=this,this.children.push(gt),gt.updateWorldMatrix(!1,!0),gt.dispatchEvent(Ll),Gs.child=gt,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(gt){return this.getObjectByProperty("id",gt)}getObjectByName(gt){return this.getObjectByProperty("name",gt)}getObjectByProperty(gt,_t){if(this[gt]===_t)return this;for(let xt=0,vt=this.children.length;xt<vt;xt++){let Mt=this.children[xt].getObjectByProperty(gt,_t);if(Mt!==void 0)return Mt}return}getObjectsByProperty(gt,_t,xt=[]){if(this[gt]===_t)xt.push(this);let vt=this.children;for(let yt=0,Mt=vt.length;yt<Mt;yt++)vt[yt].getObjectsByProperty(gt,_t,xt);return xt}getWorldPosition(gt){return this.updateWorldMatrix(!0,!1),gt.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(gt){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,gt,Mu),gt}getWorldScale(gt){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,Su,gt),gt}getWorldDirection(gt){this.updateWorldMatrix(!0,!1);let _t=this.matrixWorld.elements;return gt.set(_t[8],_t[9],_t[10]).normalize()}raycast(){}traverse(gt){gt(this);let _t=this.children;for(let xt=0,vt=_t.length;xt<vt;xt++)_t[xt].traverse(gt)}traverseVisible(gt){if(this.visible===!1)return;gt(this);let _t=this.children;for(let xt=0,vt=_t.length;xt<vt;xt++)_t[xt].traverseVisible(gt)}traverseAncestors(gt){let _t=this.parent;if(_t!==null)gt(_t),_t.traverseAncestors(gt)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(gt){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||gt){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,gt=!0}let _t=this.children;for(let xt=0,vt=_t.length;xt<vt;xt++)_t[xt].updateMatrixWorld(gt)}updateWorldMatrix(gt,_t){let xt=this.parent;if(gt===!0&&xt!==null)xt.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(_t===!0){let vt=this.children;for(let yt=0,Mt=vt.length;yt<Mt;yt++)vt[yt].updateWorldMatrix(!1,!0)}}toJSON(gt){let _t=gt===void 0||typeof gt==="string",xt={};if(_t)gt={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},xt.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let vt={};if(vt.uuid=this.uuid,vt.type=this.type,this.name!=="")vt.name=this.name;if(this.castShadow===!0)vt.castShadow=!0;if(this.receiveShadow===!0)vt.receiveShadow=!0;if(this.visible===!1)vt.visible=!1;if(this.frustumCulled===!1)vt.frustumCulled=!1;if(this.renderOrder!==0)vt.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)vt.userData=this.userData;if(vt.layers=this.layers.mask,vt.matrix=this.matrix.toArray(),vt.up=this.up.toArray(),this.matrixAutoUpdate===!1)vt.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(vt.type="InstancedMesh",vt.count=this.count,vt.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)vt.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(vt.type="BatchedMesh",vt.perObjectFrustumCulled=this.perObjectFrustumCulled,vt.sortObjects=this.sortObjects,vt.drawRanges=this._drawRanges,vt.reservedRanges=this._reservedRanges,vt.geometryInfo=this._geometryInfo.map((St)=>({...St,boundingBox:St.boundingBox?St.boundingBox.toJSON():void 0,boundingSphere:St.boundingSphere?St.boundingSphere.toJSON():void 0})),vt.instanceInfo=this._instanceInfo.map((St)=>({...St})),vt.availableInstanceIds=this._availableInstanceIds.slice(),vt.availableGeometryIds=this._availableGeometryIds.slice(),vt.nextIndexStart=this._nextIndexStart,vt.nextVertexStart=this._nextVertexStart,vt.geometryCount=this._geometryCount,vt.maxInstanceCount=this._maxInstanceCount,vt.maxVertexCount=this._maxVertexCount,vt.maxIndexCount=this._maxIndexCount,vt.geometryInitialized=this._geometryInitialized,vt.matricesTexture=this._matricesTexture.toJSON(gt),vt.indirectTexture=this._indirectTexture.toJSON(gt),this._colorsTexture!==null)vt.colorsTexture=this._colorsTexture.toJSON(gt);if(this.boundingSphere!==null)vt.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)vt.boundingBox=this.boundingBox.toJSON()}function yt(St,bt){if(St[bt.uuid]===void 0)St[bt.uuid]=bt.toJSON(gt);return bt.uuid}if(this.isScene){if(this.background){if(this.background.isColor)vt.background=this.background.toJSON();else if(this.background.isTexture)vt.background=this.background.toJSON(gt).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)vt.environment=this.environment.toJSON(gt).uuid}else if(this.isMesh||this.isLine||this.isPoints){vt.geometry=yt(gt.geometries,this.geometry);let St=this.geometry.parameters;if(St!==void 0&&St.shapes!==void 0){let bt=St.shapes;if(Array.isArray(bt))for(let Et=0,Tt=bt.length;Et<Tt;Et++){let At=bt[Et];yt(gt.shapes,At)}else yt(gt.shapes,bt)}}if(this.isSkinnedMesh){if(vt.bindMode=this.bindMode,vt.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)yt(gt.skeletons,this.skeleton),vt.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let St=[];for(let bt=0,Et=this.material.length;bt<Et;bt++)St.push(yt(gt.materials,this.material[bt]));vt.material=St}else vt.material=yt(gt.materials,this.material);if(this.children.length>0){vt.children=[];for(let St=0;St<this.children.length;St++)vt.children.push(this.children[St].toJSON(gt).object)}if(this.animations.length>0){vt.animations=[];for(let St=0;St<this.animations.length;St++){let bt=this.animations[St];vt.animations.push(yt(gt.animations,bt))}}if(_t){let St=Mt(gt.geometries),bt=Mt(gt.materials),Et=Mt(gt.textures),Tt=Mt(gt.images),At=Mt(gt.shapes),wt=Mt(gt.skeletons),Rt=Mt(gt.animations),Pt=Mt(gt.nodes);if(St.length>0)xt.geometries=St;if(bt.length>0)xt.materials=bt;if(Et.length>0)xt.textures=Et;if(Tt.length>0)xt.images=Tt;if(At.length>0)xt.shapes=At;if(wt.length>0)xt.skeletons=wt;if(Rt.length>0)xt.animations=Rt;if(Pt.length>0)xt.nodes=Pt}return xt.object=vt,xt;function Mt(St){let bt=[];for(let Et in St){let Tt=St[Et];delete Tt.metadata,bt.push(Tt)}return bt}}clone(gt){return new this.constructor().copy(this,gt)}copy(gt,_t=!0){if(this.name=gt.name,this.up.copy(gt.up),this.position.copy(gt.position),this.rotation.order=gt.rotation.order,this.quaternion.copy(gt.quaternion),this.scale.copy(gt.scale),this.matrix.copy(gt.matrix),this.matrixWorld.copy(gt.matrixWorld),this.matrixAutoUpdate=gt.matrixAutoUpdate,this.matrixWorldAutoUpdate=gt.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=gt.matrixWorldNeedsUpdate,this.layers.mask=gt.layers.mask,this.visible=gt.visible,this.castShadow=gt.castShadow,this.receiveShadow=gt.receiveShadow,this.frustumCulled=gt.frustumCulled,this.renderOrder=gt.renderOrder,this.animations=gt.animations.slice(),this.userData=JSON.parse(JSON.stringify(gt.userData)),_t===!0)for(let xt=0;xt<gt.children.length;xt++){let vt=gt.children[xt];this.add(vt.clone())}return this}}h.DEFAULT_UP=new e(0,1,0);h.DEFAULT_MATRIX_AUTO_UPDATE=!0;h.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vi=new e,ns=new e,Ya=new e,is=new e,Vs=new e,Ws=new e,Dl=new e,Za=new e,Ja=new e,$a=new e,Ka=new si,Qa=new si,ja=new si;class Fi{constructor(gt=new e,_t=new e,xt=new e){this.a=gt,this.b=_t,this.c=xt}static getNormal(gt,_t,xt,vt){vt.subVectors(xt,_t),Vi.subVectors(gt,_t),vt.cross(Vi);let yt=vt.lengthSq();if(yt>0)return vt.multiplyScalar(1/Math.sqrt(yt));return vt.set(0,0,0)}static getBarycoord(gt,_t,xt,vt,yt){Vi.subVectors(vt,_t),ns.subVectors(xt,_t),Ya.subVectors(gt,_t);let Mt=Vi.dot(Vi),St=Vi.dot(ns),bt=Vi.dot(Ya),Et=ns.dot(ns),Tt=ns.dot(Ya),At=Mt*Et-St*St;if(At===0)return yt.set(0,0,0),null;let wt=1/At,Rt=(Et*bt-St*Tt)*wt,Pt=(Mt*Tt-St*bt)*wt;return yt.set(1-Rt-Pt,Pt,Rt)}static containsPoint(gt,_t,xt,vt){if(this.getBarycoord(gt,_t,xt,vt,is)===null)return!1;return is.x>=0&&is.y>=0&&is.x+is.y<=1}static getInterpolation(gt,_t,xt,vt,yt,Mt,St,bt){if(this.getBarycoord(gt,_t,xt,vt,is)===null){if(bt.x=0,bt.y=0,"z"in bt)bt.z=0;if("w"in bt)bt.w=0;return null}return bt.setScalar(0),bt.addScaledVector(yt,is.x),bt.addScaledVector(Mt,is.y),bt.addScaledVector(St,is.z),bt}static getInterpolatedAttribute(gt,_t,xt,vt,yt,Mt){return Ka.setScalar(0),Qa.setScalar(0),ja.setScalar(0),Ka.fromBufferAttribute(gt,_t),Qa.fromBufferAttribute(gt,xt),ja.fromBufferAttribute(gt,vt),Mt.setScalar(0),Mt.addScaledVector(Ka,yt.x),Mt.addScaledVector(Qa,yt.y),Mt.addScaledVector(ja,yt.z),Mt}static isFrontFacing(gt,_t,xt,vt){return Vi.subVectors(xt,_t),ns.subVectors(gt,_t),Vi.cross(ns).dot(vt)<0?!0:!1}set(gt,_t,xt){return this.a.copy(gt),this.b.copy(_t),this.c.copy(xt),this}setFromPointsAndIndices(gt,_t,xt,vt){return this.a.copy(gt[_t]),this.b.copy(gt[xt]),this.c.copy(gt[vt]),this}setFromAttributeAndIndices(gt,_t,xt,vt){return this.a.fromBufferAttribute(gt,_t),this.b.fromBufferAttribute(gt,xt),this.c.fromBufferAttribute(gt,vt),this}clone(){return new this.constructor().copy(this)}copy(gt){return this.a.copy(gt.a),this.b.copy(gt.b),this.c.copy(gt.c),this}getArea(){return Vi.subVectors(this.c,this.b),ns.subVectors(this.a,this.b),Vi.cross(ns).length()*0.5}getMidpoint(gt){return gt.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(gt){return Fi.getNormal(this.a,this.b,this.c,gt)}getPlane(gt){return gt.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(gt,_t){return Fi.getBarycoord(gt,this.a,this.b,this.c,_t)}getInterpolation(gt,_t,xt,vt,yt){return Fi.getInterpolation(gt,this.a,this.b,this.c,_t,xt,vt,yt)}containsPoint(gt){return Fi.containsPoint(gt,this.a,this.b,this.c)}isFrontFacing(gt){return Fi.isFrontFacing(this.a,this.b,this.c,gt)}intersectsBox(gt){return gt.intersectsTriangle(this)}closestPointToPoint(gt,_t){let xt=this.a,vt=this.b,yt=this.c,Mt,St;Vs.subVectors(vt,xt),Ws.subVectors(yt,xt),Za.subVectors(gt,xt);let bt=Vs.dot(Za),Et=Ws.dot(Za);if(bt<=0&&Et<=0)return _t.copy(xt);Ja.subVectors(gt,vt);let Tt=Vs.dot(Ja),At=Ws.dot(Ja);if(Tt>=0&&At<=Tt)return _t.copy(vt);let wt=bt*At-Tt*Et;if(wt<=0&&bt>=0&&Tt<=0)return Mt=bt/(bt-Tt),_t.copy(xt).addScaledVector(Vs,Mt);$a.subVectors(gt,yt);let Rt=Vs.dot($a),Pt=Ws.dot($a);if(Pt>=0&&Rt<=Pt)return _t.copy(yt);let Ut=Rt*Et-bt*Pt;if(Ut<=0&&Et>=0&&Pt<=0)return St=Et/(Et-Pt),_t.copy(xt).addScaledVector(Ws,St);let Ft=Tt*Pt-Rt*At;if(Ft<=0&&At-Tt>=0&&Rt-Pt>=0)return Dl.subVectors(yt,vt),St=(At-Tt)/(At-Tt+(Rt-Pt)),_t.copy(vt).addScaledVector(Dl,St);let It=1/(Ft+Ut+wt);return Mt=Ut*It,St=wt*It,_t.copy(xt).addScaledVector(Vs,Mt).addScaledVector(Ws,St)}equals(gt){return gt.a.equals(this.a)&&gt.b.equals(this.b)&&gt.c.equals(this.c)}}var eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},Wr={h:0,s:0,l:0};function to(gt,_t,xt){if(xt<0)xt+=1;if(xt>1)xt-=1;if(xt<0.16666666666666666)return gt+(_t-gt)*6*xt;if(xt<0.5)return _t;if(xt<0.6666666666666666)return gt+(_t-gt)*6*(0.6666666666666666-xt);return gt}class n{constructor(gt,_t,xt){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(gt,_t,xt)}set(gt,_t,xt){if(_t===void 0&&xt===void 0){let vt=gt;if(vt&&vt.isColor)this.copy(vt);else if(typeof vt==="number")this.setHex(vt);else if(typeof vt==="string")this.setStyle(vt)}else this.setRGB(gt,_t,xt);return this}setScalar(gt){return this.r=gt,this.g=gt,this.b=gt,this}setHex(gt,_t="srgb"){return gt=Math.floor(gt),this.r=(gt>>16&255)/255,this.g=(gt>>8&255)/255,this.b=(gt&255)/255,o.colorSpaceToWorking(this,_t),this}setRGB(gt,_t,xt,vt=o.workingColorSpace){return this.r=gt,this.g=_t,this.b=xt,o.colorSpaceToWorking(this,vt),this}setHSL(gt,_t,xt,vt=o.workingColorSpace){if(gt=Vo(gt,1),_t=jn(_t,0,1),xt=jn(xt,0,1),_t===0)this.r=this.g=this.b=xt;else{let yt=xt<=0.5?xt*(1+_t):xt+_t-xt*_t,Mt=2*xt-yt;this.r=to(Mt,yt,gt+0.3333333333333333),this.g=to(Mt,yt,gt),this.b=to(Mt,yt,gt-0.3333333333333333)}return o.colorSpaceToWorking(this,vt),this}setStyle(gt,_t="srgb"){function xt(yt){if(yt===void 0)return;if(parseFloat(yt)<1)console.warn("THREE.Color: Alpha component of "+gt+" will be ignored.")}let vt;if(vt=/^(\w+)\(([^\)]*)\)/.exec(gt)){let yt,Mt=vt[1],St=vt[2];switch(Mt){case"rgb":case"rgba":if(yt=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(St))return xt(yt[4]),this.setRGB(Math.min(255,parseInt(yt[1],10))/255,Math.min(255,parseInt(yt[2],10))/255,Math.min(255,parseInt(yt[3],10))/255,_t);if(yt=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(St))return xt(yt[4]),this.setRGB(Math.min(100,parseInt(yt[1],10))/100,Math.min(100,parseInt(yt[2],10))/100,Math.min(100,parseInt(yt[3],10))/100,_t);break;case"hsl":case"hsla":if(yt=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(St))return xt(yt[4]),this.setHSL(parseFloat(yt[1])/360,parseFloat(yt[2])/100,parseFloat(yt[3])/100,_t);break;default:console.warn("THREE.Color: Unknown color model "+gt)}}else if(vt=/^\#([A-Fa-f\d]+)$/.exec(gt)){let yt=vt[1],Mt=yt.length;if(Mt===3)return this.setRGB(parseInt(yt.charAt(0),16)/15,parseInt(yt.charAt(1),16)/15,parseInt(yt.charAt(2),16)/15,_t);else if(Mt===6)return this.setHex(parseInt(yt,16),_t);else console.warn("THREE.Color: Invalid hex color "+gt)}else if(gt&&gt.length>0)return this.setColorName(gt,_t);return this}setColorName(gt,_t="srgb"){let xt=eh[gt.toLowerCase()];if(xt!==void 0)this.setHex(xt,_t);else console.warn("THREE.Color: Unknown color "+gt);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(gt){return this.r=gt.r,this.g=gt.g,this.b=gt.b,this}copySRGBToLinear(gt){return this.r=os(gt.r),this.g=os(gt.g),this.b=os(gt.b),this}copyLinearToSRGB(gt){return this.r=tr(gt.r),this.g=tr(gt.g),this.b=tr(gt.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(gt="srgb"){return o.workingToColorSpace(wi.copy(this),gt),Math.round(jn(wi.r*255,0,255))*65536+Math.round(jn(wi.g*255,0,255))*256+Math.round(jn(wi.b*255,0,255))}getHexString(gt="srgb"){return("000000"+this.getHex(gt).toString(16)).slice(-6)}getHSL(gt,_t=o.workingColorSpace){o.workingToColorSpace(wi.copy(this),_t);let{r:xt,g:vt,b:yt}=wi,Mt=Math.max(xt,vt,yt),St=Math.min(xt,vt,yt),bt,Et,Tt=(St+Mt)/2;if(St===Mt)bt=0,Et=0;else{let At=Mt-St;switch(Et=Tt<=0.5?At/(Mt+St):At/(2-Mt-St),Mt){case xt:bt=(vt-yt)/At+(vt<yt?6:0);break;case vt:bt=(yt-xt)/At+2;break;case yt:bt=(xt-vt)/At+4;break}bt/=6}return gt.h=bt,gt.s=Et,gt.l=Tt,gt}getRGB(gt,_t=o.workingColorSpace){return o.workingToColorSpace(wi.copy(this),_t),gt.r=wi.r,gt.g=wi.g,gt.b=wi.b,gt}getStyle(gt="srgb"){o.workingToColorSpace(wi.copy(this),gt);let{r:_t,g:xt,b:vt}=wi;if(gt!=="srgb")return`color(${gt} ${_t.toFixed(3)} ${xt.toFixed(3)} ${vt.toFixed(3)})`;return`rgb(${Math.round(_t*255)},${Math.round(xt*255)},${Math.round(vt*255)})`}offsetHSL(gt,_t,xt){return this.getHSL(ps),this.setHSL(ps.h+gt,ps.s+_t,ps.l+xt)}add(gt){return this.r+=gt.r,this.g+=gt.g,this.b+=gt.b,this}addColors(gt,_t){return this.r=gt.r+_t.r,this.g=gt.g+_t.g,this.b=gt.b+_t.b,this}addScalar(gt){return this.r+=gt,this.g+=gt,this.b+=gt,this}sub(gt){return this.r=Math.max(0,this.r-gt.r),this.g=Math.max(0,this.g-gt.g),this.b=Math.max(0,this.b-gt.b),this}multiply(gt){return this.r*=gt.r,this.g*=gt.g,this.b*=gt.b,this}multiplyScalar(gt){return this.r*=gt,this.g*=gt,this.b*=gt,this}lerp(gt,_t){return this.r+=(gt.r-this.r)*_t,this.g+=(gt.g-this.g)*_t,this.b+=(gt.b-this.b)*_t,this}lerpColors(gt,_t,xt){return this.r=gt.r+(_t.r-gt.r)*xt,this.g=gt.g+(_t.g-gt.g)*xt,this.b=gt.b+(_t.b-gt.b)*xt,this}lerpHSL(gt,_t){this.getHSL(ps),gt.getHSL(Wr);let xt=br(ps.h,Wr.h,_t),vt=br(ps.s,Wr.s,_t),yt=br(ps.l,Wr.l,_t);return this.setHSL(xt,vt,yt),this}setFromVector3(gt){return this.r=gt.x,this.g=gt.y,this.b=gt.z,this}applyMatrix3(gt){let _t=this.r,xt=this.g,vt=this.b,yt=gt.elements;return this.r=yt[0]*_t+yt[3]*xt+yt[6]*vt,this.g=yt[1]*_t+yt[4]*xt+yt[7]*vt,this.b=yt[2]*_t+yt[5]*xt+yt[8]*vt,this}equals(gt){return gt.r===this.r&&gt.g===this.g&&gt.b===this.b}fromArray(gt,_t=0){return this.r=gt[_t],this.g=gt[_t+1],this.b=gt[_t+2],this}toArray(gt=[],_t=0){return gt[_t]=this.r,gt[_t+1]=this.g,gt[_t+2]=this.b,gt}fromBufferAttribute(gt,_t){return this.r=gt.getX(_t),this.g=gt.getY(_t),this.b=gt.getZ(_t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var wi=new n;n.NAMES=eh;var Eu=0;class B extends _s{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=Xi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new n(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(gt){if(this._alphaTest>0!==gt>0)this.version++;this._alphaTest=gt}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(gt){if(gt===void 0)return;for(let _t in gt){let xt=gt[_t];if(xt===void 0){console.warn(`THREE.Material: parameter '${_t}' has value of undefined.`);continue}let vt=this[_t];if(vt===void 0){console.warn(`THREE.Material: '${_t}' is not a property of THREE.${this.type}.`);continue}if(vt&&vt.isColor)vt.set(xt);else if(vt&&vt.isVector3&&(xt&&xt.isVector3))vt.copy(xt);else this[_t]=xt}}toJSON(gt){let _t=gt===void 0||typeof gt==="string";if(_t)gt={textures:{},images:{}};let xt={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(xt.uuid=this.uuid,xt.type=this.type,this.name!=="")xt.name=this.name;if(this.color&&this.color.isColor)xt.color=this.color.getHex();if(this.roughness!==void 0)xt.roughness=this.roughness;if(this.metalness!==void 0)xt.metalness=this.metalness;if(this.sheen!==void 0)xt.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)xt.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)xt.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)xt.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)xt.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)xt.specular=this.specular.getHex();if(this.specularIntensity!==void 0)xt.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)xt.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)xt.shininess=this.shininess;if(this.clearcoat!==void 0)xt.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)xt.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)xt.clearcoatMap=this.clearcoatMap.toJSON(gt).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)xt.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(gt).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)xt.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(gt).uuid,xt.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)xt.sheenColorMap=this.sheenColorMap.toJSON(gt).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)xt.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(gt).uuid;if(this.dispersion!==void 0)xt.dispersion=this.dispersion;if(this.iridescence!==void 0)xt.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)xt.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)xt.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)xt.iridescenceMap=this.iridescenceMap.toJSON(gt).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)xt.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(gt).uuid;if(this.anisotropy!==void 0)xt.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)xt.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)xt.anisotropyMap=this.anisotropyMap.toJSON(gt).uuid;if(this.map&&this.map.isTexture)xt.map=this.map.toJSON(gt).uuid;if(this.matcap&&this.matcap.isTexture)xt.matcap=this.matcap.toJSON(gt).uuid;if(this.alphaMap&&this.alphaMap.isTexture)xt.alphaMap=this.alphaMap.toJSON(gt).uuid;if(this.lightMap&&this.lightMap.isTexture)xt.lightMap=this.lightMap.toJSON(gt).uuid,xt.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)xt.aoMap=this.aoMap.toJSON(gt).uuid,xt.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)xt.bumpMap=this.bumpMap.toJSON(gt).uuid,xt.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)xt.normalMap=this.normalMap.toJSON(gt).uuid,xt.normalMapType=this.normalMapType,xt.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)xt.displacementMap=this.displacementMap.toJSON(gt).uuid,xt.displacementScale=this.displacementScale,xt.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)xt.roughnessMap=this.roughnessMap.toJSON(gt).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)xt.metalnessMap=this.metalnessMap.toJSON(gt).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)xt.emissiveMap=this.emissiveMap.toJSON(gt).uuid;if(this.specularMap&&this.specularMap.isTexture)xt.specularMap=this.specularMap.toJSON(gt).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)xt.specularIntensityMap=this.specularIntensityMap.toJSON(gt).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)xt.specularColorMap=this.specularColorMap.toJSON(gt).uuid;if(this.envMap&&this.envMap.isTexture){if(xt.envMap=this.envMap.toJSON(gt).uuid,this.combine!==void 0)xt.combine=this.combine}if(this.envMapRotation!==void 0)xt.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)xt.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)xt.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)xt.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)xt.gradientMap=this.gradientMap.toJSON(gt).uuid;if(this.transmission!==void 0)xt.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)xt.transmissionMap=this.transmissionMap.toJSON(gt).uuid;if(this.thickness!==void 0)xt.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)xt.thicknessMap=this.thicknessMap.toJSON(gt).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)xt.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)xt.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)xt.size=this.size;if(this.shadowSide!==null)xt.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)xt.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)xt.blending=this.blending;if(this.side!==0)xt.side=this.side;if(this.vertexColors===!0)xt.vertexColors=!0;if(this.opacity<1)xt.opacity=this.opacity;if(this.transparent===!0)xt.transparent=!0;if(this.blendSrc!==204)xt.blendSrc=this.blendSrc;if(this.blendDst!==205)xt.blendDst=this.blendDst;if(this.blendEquation!==100)xt.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)xt.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)xt.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)xt.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)xt.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)xt.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)xt.depthFunc=this.depthFunc;if(this.depthTest===!1)xt.depthTest=this.depthTest;if(this.depthWrite===!1)xt.depthWrite=this.depthWrite;if(this.colorWrite===!1)xt.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)xt.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)xt.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)xt.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)xt.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)xt.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)xt.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)xt.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)xt.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)xt.rotation=this.rotation;if(this.polygonOffset===!0)xt.polygonOffset=!0;if(this.polygonOffsetFactor!==0)xt.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)xt.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)xt.linewidth=this.linewidth;if(this.dashSize!==void 0)xt.dashSize=this.dashSize;if(this.gapSize!==void 0)xt.gapSize=this.gapSize;if(this.scale!==void 0)xt.scale=this.scale;if(this.dithering===!0)xt.dithering=!0;if(this.alphaTest>0)xt.alphaTest=this.alphaTest;if(this.alphaHash===!0)xt.alphaHash=!0;if(this.alphaToCoverage===!0)xt.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)xt.premultipliedAlpha=!0;if(this.forceSinglePass===!0)xt.forceSinglePass=!0;if(this.wireframe===!0)xt.wireframe=!0;if(this.wireframeLinewidth>1)xt.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")xt.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")xt.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)xt.flatShading=!0;if(this.visible===!1)xt.visible=!1;if(this.toneMapped===!1)xt.toneMapped=!1;if(this.fog===!1)xt.fog=!1;if(Object.keys(this.userData).length>0)xt.userData=this.userData;function vt(yt){let Mt=[];for(let St in yt){let bt=yt[St];delete bt.metadata,Mt.push(bt)}return Mt}if(_t){let yt=vt(gt.textures),Mt=vt(gt.images);if(yt.length>0)xt.textures=yt;if(Mt.length>0)xt.images=Mt}return xt}clone(){return new this.constructor().copy(this)}copy(gt){this.name=gt.name,this.blending=gt.blending,this.side=gt.side,this.vertexColors=gt.vertexColors,this.opacity=gt.opacity,this.transparent=gt.transparent,this.blendSrc=gt.blendSrc,this.blendDst=gt.blendDst,this.blendEquation=gt.blendEquation,this.blendSrcAlpha=gt.blendSrcAlpha,this.blendDstAlpha=gt.blendDstAlpha,this.blendEquationAlpha=gt.blendEquationAlpha,this.blendColor.copy(gt.blendColor),this.blendAlpha=gt.blendAlpha,this.depthFunc=gt.depthFunc,this.depthTest=gt.depthTest,this.depthWrite=gt.depthWrite,this.stencilWriteMask=gt.stencilWriteMask,this.stencilFunc=gt.stencilFunc,this.stencilRef=gt.stencilRef,this.stencilFuncMask=gt.stencilFuncMask,this.stencilFail=gt.stencilFail,this.stencilZFail=gt.stencilZFail,this.stencilZPass=gt.stencilZPass,this.stencilWrite=gt.stencilWrite;let _t=gt.clippingPlanes,xt=null;if(_t!==null){let vt=_t.length;xt=Array(vt);for(let yt=0;yt!==vt;++yt)xt[yt]=_t[yt].clone()}return this.clippingPlanes=xt,this.clipIntersection=gt.clipIntersection,this.clipShadows=gt.clipShadows,this.shadowSide=gt.shadowSide,this.colorWrite=gt.colorWrite,this.precision=gt.precision,this.polygonOffset=gt.polygonOffset,this.polygonOffsetFactor=gt.polygonOffsetFactor,this.polygonOffsetUnits=gt.polygonOffsetUnits,this.dithering=gt.dithering,this.alphaTest=gt.alphaTest,this.alphaHash=gt.alphaHash,this.alphaToCoverage=gt.alphaToCoverage,this.premultipliedAlpha=gt.premultipliedAlpha,this.forceSinglePass=gt.forceSinglePass,this.visible=gt.visible,this.toneMapped=gt.toneMapped,this.userData=JSON.parse(JSON.stringify(gt.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(gt){if(gt===!0)this.version++}}class s extends B{constructor(gt){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new n(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(gt)}copy(gt){return super.copy(gt),this.color.copy(gt.color),this.map=gt.map,this.lightMap=gt.lightMap,this.lightMapIntensity=gt.lightMapIntensity,this.aoMap=gt.aoMap,this.aoMapIntensity=gt.aoMapIntensity,this.specularMap=gt.specularMap,this.alphaMap=gt.alphaMap,this.envMap=gt.envMap,this.envMapRotation.copy(gt.envMapRotation),this.combine=gt.combine,this.reflectivity=gt.reflectivity,this.refractionRatio=gt.refractionRatio,this.wireframe=gt.wireframe,this.wireframeLinewidth=gt.wireframeLinewidth,this.wireframeLinecap=gt.wireframeLinecap,this.wireframeLinejoin=gt.wireframeLinejoin,this.fog=gt.fog,this}}var as=Tu();function Tu(){let gt=new ArrayBuffer(4),_t=new Float32Array(gt),xt=new Uint32Array(gt),vt=new Uint32Array(512),yt=new Uint32Array(512);for(let Et=0;Et<256;++Et){let Tt=Et-127;if(Tt<-27)vt[Et]=0,vt[Et|256]=32768,yt[Et]=24,yt[Et|256]=24;else if(Tt<-14)vt[Et]=1024>>-Tt-14,vt[Et|256]=1024>>-Tt-14|32768,yt[Et]=-Tt-1,yt[Et|256]=-Tt-1;else if(Tt<=15)vt[Et]=Tt+15<<10,vt[Et|256]=Tt+15<<10|32768,yt[Et]=13,yt[Et|256]=13;else if(Tt<128)vt[Et]=31744,vt[Et|256]=64512,yt[Et]=24,yt[Et|256]=24;else vt[Et]=31744,vt[Et|256]=64512,yt[Et]=13,yt[Et|256]=13}let Mt=new Uint32Array(2048),St=new Uint32Array(64),bt=new Uint32Array(64);for(let Et=1;Et<1024;++Et){let Tt=Et<<13,At=0;while((Tt&8388608)===0)Tt<<=1,At-=8388608;Tt&=-8388609,At+=947912704,Mt[Et]=Tt|At}for(let Et=1024;Et<2048;++Et)Mt[Et]=939524096+(Et-1024<<13);for(let Et=1;Et<31;++Et)St[Et]=Et<<23;St[31]=1199570944,St[32]=2147483648;for(let Et=33;Et<63;++Et)St[Et]=2147483648+(Et-32<<23);St[63]=3347054592;for(let Et=1;Et<64;++Et)if(Et!==32)bt[Et]=1024;return{floatView:_t,uint32View:xt,baseTable:vt,shiftTable:yt,mantissaTable:Mt,exponentTable:St,offsetTable:bt}}function Au(gt){if(Math.abs(gt)>65504)console.warn("THREE.DataUtils.toHalfFloat(): Value out of range.");gt=jn(gt,-65504,65504),as.floatView[0]=gt;let _t=as.uint32View[0],xt=_t>>23&511;return as.baseTable[xt]+((_t&8388607)>>as.shiftTable[xt])}function wu(gt){let _t=gt>>10;return as.uint32View[0]=as.mantissaTable[as.offsetTable[_t]+(gt&1023)]+as.exponentTable[_t],as.floatView[0]}class me{static toHalfFloat(gt){return Au(gt)}static fromHalfFloat(gt){return wu(gt)}}var vi=new e,Xr=new i,Ru=0;class g{constructor(gt,_t,xt=!1){if(Array.isArray(gt))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ru++}),this.name="",this.array=gt,this.itemSize=_t,this.count=gt!==void 0?gt.length/_t:0,this.normalized=xt,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(gt){if(gt===!0)this.version++}setUsage(gt){return this.usage=gt,this}addUpdateRange(gt,_t){this.updateRanges.push({start:gt,count:_t})}clearUpdateRanges(){this.updateRanges.length=0}copy(gt){return this.name=gt.name,this.array=new gt.array.constructor(gt.array),this.itemSize=gt.itemSize,this.count=gt.count,this.normalized=gt.normalized,this.usage=gt.usage,this.gpuType=gt.gpuType,this}copyAt(gt,_t,xt){gt*=this.itemSize,xt*=_t.itemSize;for(let vt=0,yt=this.itemSize;vt<yt;vt++)this.array[gt+vt]=_t.array[xt+vt];return this}copyArray(gt){return this.array.set(gt),this}applyMatrix3(gt){if(this.itemSize===2)for(let _t=0,xt=this.count;_t<xt;_t++)Xr.fromBufferAttribute(this,_t),Xr.applyMatrix3(gt),this.setXY(_t,Xr.x,Xr.y);else if(this.itemSize===3)for(let _t=0,xt=this.count;_t<xt;_t++)vi.fromBufferAttribute(this,_t),vi.applyMatrix3(gt),this.setXYZ(_t,vi.x,vi.y,vi.z);return this}applyMatrix4(gt){for(let _t=0,xt=this.count;_t<xt;_t++)vi.fromBufferAttribute(this,_t),vi.applyMatrix4(gt),this.setXYZ(_t,vi.x,vi.y,vi.z);return this}applyNormalMatrix(gt){for(let _t=0,xt=this.count;_t<xt;_t++)vi.fromBufferAttribute(this,_t),vi.applyNormalMatrix(gt),this.setXYZ(_t,vi.x,vi.y,vi.z);return this}transformDirection(gt){for(let _t=0,xt=this.count;_t<xt;_t++)vi.fromBufferAttribute(this,_t),vi.transformDirection(gt),this.setXYZ(_t,vi.x,vi.y,vi.z);return this}set(gt,_t=0){return this.array.set(gt,_t),this}getComponent(gt,_t){let xt=this.array[gt*this.itemSize+_t];if(this.normalized)xt=Wi(xt,this.array);return xt}setComponent(gt,_t,xt){if(this.normalized)xt=ri(xt,this.array);return this.array[gt*this.itemSize+_t]=xt,this}getX(gt){let _t=this.array[gt*this.itemSize];if(this.normalized)_t=Wi(_t,this.array);return _t}setX(gt,_t){if(this.normalized)_t=ri(_t,this.array);return this.array[gt*this.itemSize]=_t,this}getY(gt){let _t=this.array[gt*this.itemSize+1];if(this.normalized)_t=Wi(_t,this.array);return _t}setY(gt,_t){if(this.normalized)_t=ri(_t,this.array);return this.array[gt*this.itemSize+1]=_t,this}getZ(gt){let _t=this.array[gt*this.itemSize+2];if(this.normalized)_t=Wi(_t,this.array);return _t}setZ(gt,_t){if(this.normalized)_t=ri(_t,this.array);return this.array[gt*this.itemSize+2]=_t,this}getW(gt){let _t=this.array[gt*this.itemSize+3];if(this.normalized)_t=Wi(_t,this.array);return _t}setW(gt,_t){if(this.normalized)_t=ri(_t,this.array);return this.array[gt*this.itemSize+3]=_t,this}setXY(gt,_t,xt){if(gt*=this.itemSize,this.normalized)_t=ri(_t,this.array),xt=ri(xt,this.array);return this.array[gt+0]=_t,this.array[gt+1]=xt,this}setXYZ(gt,_t,xt,vt){if(gt*=this.itemSize,this.normalized)_t=ri(_t,this.array),xt=ri(xt,this.array),vt=ri(vt,this.array);return this.array[gt+0]=_t,this.array[gt+1]=xt,this.array[gt+2]=vt,this}setXYZW(gt,_t,xt,vt,yt){if(gt*=this.itemSize,this.normalized)_t=ri(_t,this.array),xt=ri(xt,this.array),vt=ri(vt,this.array),yt=ri(yt,this.array);return this.array[gt+0]=_t,this.array[gt+1]=xt,this.array[gt+2]=vt,this.array[gt+3]=yt,this}onUpload(gt){return this.onUploadCallback=gt,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let gt={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")gt.name=this.name;if(this.usage!==35044)gt.usage=this.usage;return gt}}class Sa extends g{constructor(gt,_t,xt){super(new Uint16Array(gt),_t,xt)}}class ba extends g{constructor(gt,_t,xt){super(new Uint32Array(gt),_t,xt)}}class u extends g{constructor(gt,_t,xt){super(new Float32Array(gt),_t,xt)}}var Cu=0,ki=new r,eo=new h,Xs=new e,Ni=new O,pr=new O,Ei=new e;class m extends _s{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(gt){if(Array.isArray(gt))this.index=new((Wo(gt))?ba:Sa)(gt,1);else this.index=gt;return this}setIndirect(gt){return this.indirect=gt,this}getIndirect(){return this.indirect}getAttribute(gt){return this.attributes[gt]}setAttribute(gt,_t){return this.attributes[gt]=_t,this}deleteAttribute(gt){return delete this.attributes[gt],this}hasAttribute(gt){return this.attributes[gt]!==void 0}addGroup(gt,_t,xt=0){this.groups.push({start:gt,count:_t,materialIndex:xt})}clearGroups(){this.groups=[]}setDrawRange(gt,_t){this.drawRange.start=gt,this.drawRange.count=_t}applyMatrix4(gt){let _t=this.attributes.position;if(_t!==void 0)_t.applyMatrix4(gt),_t.needsUpdate=!0;let xt=this.attributes.normal;if(xt!==void 0){let yt=new $n().getNormalMatrix(gt);xt.applyNormalMatrix(yt),xt.needsUpdate=!0}let vt=this.attributes.tangent;if(vt!==void 0)vt.transformDirection(gt),vt.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(gt){return ki.makeRotationFromQuaternion(gt),this.applyMatrix4(ki),this}rotateX(gt){return ki.makeRotationX(gt),this.applyMatrix4(ki),this}rotateY(gt){return ki.makeRotationY(gt),this.applyMatrix4(ki),this}rotateZ(gt){return ki.makeRotationZ(gt),this.applyMatrix4(ki),this}translate(gt,_t,xt){return ki.makeTranslation(gt,_t,xt),this.applyMatrix4(ki),this}scale(gt,_t,xt){return ki.makeScale(gt,_t,xt),this.applyMatrix4(ki),this}lookAt(gt){return eo.lookAt(gt),eo.updateMatrix(),this.applyMatrix4(eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(gt){let _t=this.getAttribute("position");if(_t===void 0){let xt=[];for(let vt=0,yt=gt.length;vt<yt;vt++){let Mt=gt[vt];xt.push(Mt.x,Mt.y,Mt.z||0)}this.setAttribute("position",new u(xt,3))}else{let xt=Math.min(gt.length,_t.count);for(let vt=0;vt<xt;vt++){let yt=gt[vt];_t.setXYZ(vt,yt.x,yt.y,yt.z||0)}if(gt.length>_t.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");_t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new O;let gt=this.attributes.position,_t=this.morphAttributes.position;if(gt&&gt.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new e(-1/0,-1/0,-1/0),new e(1/0,1/0,1/0));return}if(gt!==void 0){if(this.boundingBox.setFromBufferAttribute(gt),_t)for(let xt=0,vt=_t.length;xt<vt;xt++){let yt=_t[xt];if(Ni.setFromBufferAttribute(yt),this.morphTargetsRelative)Ei.addVectors(this.boundingBox.min,Ni.min),this.boundingBox.expandByPoint(Ei),Ei.addVectors(this.boundingBox.max,Ni.max),this.boundingBox.expandByPoint(Ei);else this.boundingBox.expandByPoint(Ni.min),this.boundingBox.expandByPoint(Ni.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new L;let gt=this.attributes.position,_t=this.morphAttributes.position;if(gt&&gt.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new e,1/0);return}if(gt){let xt=this.boundingSphere.center;if(Ni.setFromBufferAttribute(gt),_t)for(let yt=0,Mt=_t.length;yt<Mt;yt++){let St=_t[yt];if(pr.setFromBufferAttribute(St),this.morphTargetsRelative)Ei.addVectors(Ni.min,pr.min),Ni.expandByPoint(Ei),Ei.addVectors(Ni.max,pr.max),Ni.expandByPoint(Ei);else Ni.expandByPoint(pr.min),Ni.expandByPoint(pr.max)}Ni.getCenter(xt);let vt=0;for(let yt=0,Mt=gt.count;yt<Mt;yt++)Ei.fromBufferAttribute(gt,yt),vt=Math.max(vt,xt.distanceToSquared(Ei));if(_t)for(let yt=0,Mt=_t.length;yt<Mt;yt++){let St=_t[yt],bt=this.morphTargetsRelative;for(let Et=0,Tt=St.count;Et<Tt;Et++){if(Ei.fromBufferAttribute(St,Et),bt)Xs.fromBufferAttribute(gt,Et),Ei.add(Xs);vt=Math.max(vt,xt.distanceToSquared(Ei))}}if(this.boundingSphere.radius=Math.sqrt(vt),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let gt=this.index,_t=this.attributes;if(gt===null||_t.position===void 0||_t.normal===void 0||_t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:xt,normal:vt,uv:yt}=_t;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new g(new Float32Array(4*xt.count),4));let Mt=this.getAttribute("tangent"),St=[],bt=[];for(let Vt=0;Vt<xt.count;Vt++)St[Vt]=new e,bt[Vt]=new e;let Et=new e,Tt=new e,At=new e,wt=new i,Rt=new i,Pt=new i,Ut=new e,Ft=new e;function It(Vt,Kt,Ot){Et.fromBufferAttribute(xt,Vt),Tt.fromBufferAttribute(xt,Kt),At.fromBufferAttribute(xt,Ot),wt.fromBufferAttribute(yt,Vt),Rt.fromBufferAttribute(yt,Kt),Pt.fromBufferAttribute(yt,Ot),Tt.sub(Et),At.sub(Et),Rt.sub(wt),Pt.sub(wt);let Bt=1/(Rt.x*Pt.y-Pt.x*Rt.y);if(!isFinite(Bt))return;Ut.copy(Tt).multiplyScalar(Pt.y).addScaledVector(At,-Rt.y).multiplyScalar(Bt),Ft.copy(At).multiplyScalar(Rt.x).addScaledVector(Tt,-Pt.x).multiplyScalar(Bt),St[Vt].add(Ut),St[Kt].add(Ut),St[Ot].add(Ut),bt[Vt].add(Ft),bt[Kt].add(Ft),bt[Ot].add(Ft)}let Ct=this.groups;if(Ct.length===0)Ct=[{start:0,count:gt.count}];for(let Vt=0,Kt=Ct.length;Vt<Kt;++Vt){let Ot=Ct[Vt],{start:Bt,count:Wt}=Ot;for(let en=Bt,rn=Bt+Wt;en<rn;en+=3)It(gt.getX(en+0),gt.getX(en+1),gt.getX(en+2))}let kt=new e,Nt=new e,Ht=new e,Yt=new e;function Gt(Vt){Ht.fromBufferAttribute(vt,Vt),Yt.copy(Ht);let Kt=St[Vt];kt.copy(Kt),kt.sub(Ht.multiplyScalar(Ht.dot(Kt))).normalize(),Nt.crossVectors(Yt,Kt);let Bt=Nt.dot(bt[Vt])<0?-1:1;Mt.setXYZW(Vt,kt.x,kt.y,kt.z,Bt)}for(let Vt=0,Kt=Ct.length;Vt<Kt;++Vt){let Ot=Ct[Vt],{start:Bt,count:Wt}=Ot;for(let en=Bt,rn=Bt+Wt;en<rn;en+=3)Gt(gt.getX(en+0)),Gt(gt.getX(en+1)),Gt(gt.getX(en+2))}}computeVertexNormals(){let gt=this.index,_t=this.getAttribute("position");if(_t!==void 0){let xt=this.getAttribute("normal");if(xt===void 0)xt=new g(new Float32Array(_t.count*3),3),this.setAttribute("normal",xt);else for(let wt=0,Rt=xt.count;wt<Rt;wt++)xt.setXYZ(wt,0,0,0);let vt=new e,yt=new e,Mt=new e,St=new e,bt=new e,Et=new e,Tt=new e,At=new e;if(gt)for(let wt=0,Rt=gt.count;wt<Rt;wt+=3){let Pt=gt.getX(wt+0),Ut=gt.getX(wt+1),Ft=gt.getX(wt+2);vt.fromBufferAttribute(_t,Pt),yt.fromBufferAttribute(_t,Ut),Mt.fromBufferAttribute(_t,Ft),Tt.subVectors(Mt,yt),At.subVectors(vt,yt),Tt.cross(At),St.fromBufferAttribute(xt,Pt),bt.fromBufferAttribute(xt,Ut),Et.fromBufferAttribute(xt,Ft),St.add(Tt),bt.add(Tt),Et.add(Tt),xt.setXYZ(Pt,St.x,St.y,St.z),xt.setXYZ(Ut,bt.x,bt.y,bt.z),xt.setXYZ(Ft,Et.x,Et.y,Et.z)}else for(let wt=0,Rt=_t.count;wt<Rt;wt+=3)vt.fromBufferAttribute(_t,wt+0),yt.fromBufferAttribute(_t,wt+1),Mt.fromBufferAttribute(_t,wt+2),Tt.subVectors(Mt,yt),At.subVectors(vt,yt),Tt.cross(At),xt.setXYZ(wt+0,Tt.x,Tt.y,Tt.z),xt.setXYZ(wt+1,Tt.x,Tt.y,Tt.z),xt.setXYZ(wt+2,Tt.x,Tt.y,Tt.z);this.normalizeNormals(),xt.needsUpdate=!0}}normalizeNormals(){let gt=this.attributes.normal;for(let _t=0,xt=gt.count;_t<xt;_t++)Ei.fromBufferAttribute(gt,_t),Ei.normalize(),gt.setXYZ(_t,Ei.x,Ei.y,Ei.z)}toNonIndexed(){function gt(St,bt){let{array:Et,itemSize:Tt,normalized:At}=St,wt=new Et.constructor(bt.length*Tt),Rt=0,Pt=0;for(let Ut=0,Ft=bt.length;Ut<Ft;Ut++){if(St.isInterleavedBufferAttribute)Rt=bt[Ut]*St.data.stride+St.offset;else Rt=bt[Ut]*Tt;for(let It=0;It<Tt;It++)wt[Pt++]=Et[Rt++]}return new g(wt,Tt,At)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let _t=new m,xt=this.index.array,vt=this.attributes;for(let St in vt){let bt=vt[St],Et=gt(bt,xt);_t.setAttribute(St,Et)}let yt=this.morphAttributes;for(let St in yt){let bt=[],Et=yt[St];for(let Tt=0,At=Et.length;Tt<At;Tt++){let wt=Et[Tt],Rt=gt(wt,xt);bt.push(Rt)}_t.morphAttributes[St]=bt}_t.morphTargetsRelative=this.morphTargetsRelative;let Mt=this.groups;for(let St=0,bt=Mt.length;St<bt;St++){let Et=Mt[St];_t.addGroup(Et.start,Et.count,Et.materialIndex)}return _t}toJSON(){let gt={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(gt.uuid=this.uuid,gt.type=this.type,this.name!=="")gt.name=this.name;if(Object.keys(this.userData).length>0)gt.userData=this.userData;if(this.parameters!==void 0){let bt=this.parameters;for(let Et in bt)if(bt[Et]!==void 0)gt[Et]=bt[Et];return gt}gt.data={attributes:{}};let _t=this.index;if(_t!==null)gt.data.index={type:_t.array.constructor.name,array:Array.prototype.slice.call(_t.array)};let xt=this.attributes;for(let bt in xt){let Et=xt[bt];gt.data.attributes[bt]=Et.toJSON(gt.data)}let vt={},yt=!1;for(let bt in this.morphAttributes){let Et=this.morphAttributes[bt],Tt=[];for(let At=0,wt=Et.length;At<wt;At++){let Rt=Et[At];Tt.push(Rt.toJSON(gt.data))}if(Tt.length>0)vt[bt]=Tt,yt=!0}if(yt)gt.data.morphAttributes=vt,gt.data.morphTargetsRelative=this.morphTargetsRelative;let Mt=this.groups;if(Mt.length>0)gt.data.groups=JSON.parse(JSON.stringify(Mt));let St=this.boundingSphere;if(St!==null)gt.data.boundingSphere=St.toJSON();return gt}clone(){return new this.constructor().copy(this)}copy(gt){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let _t={};this.name=gt.name;let xt=gt.index;if(xt!==null)this.setIndex(xt.clone());let vt=gt.attributes;for(let Et in vt){let Tt=vt[Et];this.setAttribute(Et,Tt.clone(_t))}let yt=gt.morphAttributes;for(let Et in yt){let Tt=[],At=yt[Et];for(let wt=0,Rt=At.length;wt<Rt;wt++)Tt.push(At[wt].clone(_t));this.morphAttributes[Et]=Tt}this.morphTargetsRelative=gt.morphTargetsRelative;let Mt=gt.groups;for(let Et=0,Tt=Mt.length;Et<Tt;Et++){let At=Mt[Et];this.addGroup(At.start,At.count,At.materialIndex)}let St=gt.boundingBox;if(St!==null)this.boundingBox=St.clone();let bt=gt.boundingSphere;if(bt!==null)this.boundingSphere=bt.clone();return this.drawRange.start=gt.drawRange.start,this.drawRange.count=gt.drawRange.count,this.userData=gt.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Ul=new r,Es=new Rs,qr=new L,Nl=new e,Yr=new e,Zr=new e,Jr=new e,no=new e,$r=new e,Fl=new e,Kr=new e;class t extends h{constructor(gt=new m,_t=new s){super();this.isMesh=!0,this.type="Mesh",this.geometry=gt,this.material=_t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(gt,_t){if(super.copy(gt,_t),gt.morphTargetInfluences!==void 0)this.morphTargetInfluences=gt.morphTargetInfluences.slice();if(gt.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},gt.morphTargetDictionary);return this.material=Array.isArray(gt.material)?gt.material.slice():gt.material,this.geometry=gt.geometry,this}updateMorphTargets(){let _t=this.geometry.morphAttributes,xt=Object.keys(_t);if(xt.length>0){let vt=_t[xt[0]];if(vt!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let yt=0,Mt=vt.length;yt<Mt;yt++){let St=vt[yt].name||String(yt);this.morphTargetInfluences.push(0),this.morphTargetDictionary[St]=yt}}}}getVertexPosition(gt,_t){let xt=this.geometry,vt=xt.attributes.position,yt=xt.morphAttributes.position,Mt=xt.morphTargetsRelative;_t.fromBufferAttribute(vt,gt);let St=this.morphTargetInfluences;if(yt&&St){$r.set(0,0,0);for(let bt=0,Et=yt.length;bt<Et;bt++){let Tt=St[bt],At=yt[bt];if(Tt===0)continue;if(no.fromBufferAttribute(At,gt),Mt)$r.addScaledVector(no,Tt);else $r.addScaledVector(no.sub(_t),Tt)}_t.add($r)}return _t}raycast(gt,_t){let xt=this.geometry,vt=this.material,yt=this.matrixWorld;if(vt===void 0)return;if(xt.boundingSphere===null)xt.computeBoundingSphere();if(qr.copy(xt.boundingSphere),qr.applyMatrix4(yt),Es.copy(gt.ray).recast(gt.near),qr.containsPoint(Es.origin)===!1){if(Es.intersectSphere(qr,Nl)===null)return;if(Es.origin.distanceToSquared(Nl)>(gt.far-gt.near)**2)return}if(Ul.copy(yt).invert(),Es.copy(gt.ray).applyMatrix4(Ul),xt.boundingBox!==null){if(Es.intersectsBox(xt.boundingBox)===!1)return}this._computeIntersections(gt,_t,Es)}_computeIntersections(gt,_t,xt){let vt,yt=this.geometry,Mt=this.material,St=yt.index,bt=yt.attributes.position,Et=yt.attributes.uv,Tt=yt.attributes.uv1,At=yt.attributes.normal,{groups:wt,drawRange:Rt}=yt;if(St!==null)if(Array.isArray(Mt))for(let Pt=0,Ut=wt.length;Pt<Ut;Pt++){let Ft=wt[Pt],It=Mt[Ft.materialIndex],Ct=Math.max(Ft.start,Rt.start),kt=Math.min(St.count,Math.min(Ft.start+Ft.count,Rt.start+Rt.count));for(let Nt=Ct,Ht=kt;Nt<Ht;Nt+=3){let Yt=St.getX(Nt),Gt=St.getX(Nt+1),Vt=St.getX(Nt+2);if(vt=Qr(this,It,gt,xt,Et,Tt,At,Yt,Gt,Vt),vt)vt.faceIndex=Math.floor(Nt/3),vt.face.materialIndex=Ft.materialIndex,_t.push(vt)}}else{let Pt=Math.max(0,Rt.start),Ut=Math.min(St.count,Rt.start+Rt.count);for(let Ft=Pt,It=Ut;Ft<It;Ft+=3){let Ct=St.getX(Ft),kt=St.getX(Ft+1),Nt=St.getX(Ft+2);if(vt=Qr(this,Mt,gt,xt,Et,Tt,At,Ct,kt,Nt),vt)vt.faceIndex=Math.floor(Ft/3),_t.push(vt)}}else if(bt!==void 0)if(Array.isArray(Mt))for(let Pt=0,Ut=wt.length;Pt<Ut;Pt++){let Ft=wt[Pt],It=Mt[Ft.materialIndex],Ct=Math.max(Ft.start,Rt.start),kt=Math.min(bt.count,Math.min(Ft.start+Ft.count,Rt.start+Rt.count));for(let Nt=Ct,Ht=kt;Nt<Ht;Nt+=3){let Yt=Nt,Gt=Nt+1,Vt=Nt+2;if(vt=Qr(this,It,gt,xt,Et,Tt,At,Yt,Gt,Vt),vt)vt.faceIndex=Math.floor(Nt/3),vt.face.materialIndex=Ft.materialIndex,_t.push(vt)}}else{let Pt=Math.max(0,Rt.start),Ut=Math.min(bt.count,Rt.start+Rt.count);for(let Ft=Pt,It=Ut;Ft<It;Ft+=3){let Ct=Ft,kt=Ft+1,Nt=Ft+2;if(vt=Qr(this,Mt,gt,xt,Et,Tt,At,Ct,kt,Nt),vt)vt.faceIndex=Math.floor(Ft/3),_t.push(vt)}}}}function Iu(gt,_t,xt,vt,yt,Mt,St,bt){let Et;if(_t.side===1)Et=vt.intersectTriangle(St,Mt,yt,!0,bt);else Et=vt.intersectTriangle(yt,Mt,St,_t.side===0,bt);if(Et===null)return null;Kr.copy(bt),Kr.applyMatrix4(gt.matrixWorld);let Tt=xt.ray.origin.distanceTo(Kr);if(Tt<xt.near||Tt>xt.far)return null;return{distance:Tt,point:Kr.clone(),object:gt}}function Qr(gt,_t,xt,vt,yt,Mt,St,bt,Et,Tt){gt.getVertexPosition(bt,Yr),gt.getVertexPosition(Et,Zr),gt.getVertexPosition(Tt,Jr);let At=Iu(gt,_t,xt,vt,Yr,Zr,Jr,Fl);if(At){let wt=new e;if(Fi.getBarycoord(Fl,Yr,Zr,Jr,wt),yt)At.uv=Fi.getInterpolatedAttribute(yt,bt,Et,Tt,wt,new i);if(Mt)At.uv1=Fi.getInterpolatedAttribute(Mt,bt,Et,Tt,wt,new i);if(St){if(At.normal=Fi.getInterpolatedAttribute(St,bt,Et,Tt,wt,new e),At.normal.dot(vt.direction)>0)At.normal.multiplyScalar(-1)}let Rt={a:bt,b:Et,c:Tt,normal:new e,materialIndex:0};Fi.getNormal(Yr,Zr,Jr,Rt.normal),At.face=Rt,At.barycoord=wt}return At}class G extends m{constructor(gt=1,_t=1,xt=1,vt=1,yt=1,Mt=1){super();this.type="BoxGeometry",this.parameters={width:gt,height:_t,depth:xt,widthSegments:vt,heightSegments:yt,depthSegments:Mt};let St=this;vt=Math.floor(vt),yt=Math.floor(yt),Mt=Math.floor(Mt);let bt=[],Et=[],Tt=[],At=[],wt=0,Rt=0;Pt("z","y","x",-1,-1,xt,_t,gt,Mt,yt,0),Pt("z","y","x",1,-1,xt,_t,-gt,Mt,yt,1),Pt("x","z","y",1,1,gt,xt,_t,vt,Mt,2),Pt("x","z","y",1,-1,gt,xt,-_t,vt,Mt,3),Pt("x","y","z",1,-1,gt,_t,xt,vt,yt,4),Pt("x","y","z",-1,-1,gt,_t,-xt,vt,yt,5),this.setIndex(bt),this.setAttribute("position",new u(Et,3)),this.setAttribute("normal",new u(Tt,3)),this.setAttribute("uv",new u(At,2));function Pt(Ut,Ft,It,Ct,kt,Nt,Ht,Yt,Gt,Vt,Kt){let Ot=Nt/Gt,Bt=Ht/Vt,Wt=Nt/2,en=Ht/2,rn=Yt/2,tn=Gt+1,hn=Vt+1,an=0,fn=0,nn=new e;for(let Mn=0;Mn<hn;Mn++){let An=Mn*Bt-en;for(let Wn=0;Wn<tn;Wn++){let ei=Wn*Ot-Wt;nn[Ut]=ei*Ct,nn[Ft]=An*kt,nn[It]=rn,Et.push(nn.x,nn.y,nn.z),nn[Ut]=0,nn[Ft]=0,nn[It]=Yt>0?1:-1,Tt.push(nn.x,nn.y,nn.z),At.push(Wn/Gt),At.push(1-Mn/Vt),an+=1}}for(let Mn=0;Mn<Vt;Mn++)for(let An=0;An<Gt;An++){let Wn=wt+An+tn*Mn,ei=wt+An+tn*(Mn+1),_i=wt+(An+1)+tn*(Mn+1),ni=wt+(An+1)+tn*Mn;bt.push(Wn,ei,ni),bt.push(ei,_i,ni),fn+=6}St.addGroup(Rt,fn,Kt),Rt+=fn,wt+=an}}copy(gt){return super.copy(gt),this.parameters=Object.assign({},gt.parameters),this}static fromJSON(gt){return new G(gt.width,gt.height,gt.depth,gt.widthSegments,gt.heightSegments,gt.depthSegments)}}function Cs(gt){let _t={};for(let xt in gt){_t[xt]={};for(let vt in gt[xt]){let yt=gt[xt][vt];if(yt&&(yt.isColor||yt.isMatrix3||yt.isMatrix4||yt.isVector2||yt.isVector3||yt.isVector4||yt.isTexture||yt.isQuaternion))if(yt.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),_t[xt][vt]=null;else _t[xt][vt]=yt.clone();else if(Array.isArray(yt))_t[xt][vt]=yt.slice();else _t[xt][vt]=yt}}return _t}function Ri(gt){let _t={};for(let xt=0;xt<gt.length;xt++){let vt=Cs(gt[xt]);for(let yt in vt)_t[yt]=vt[yt]}return _t}function Pu(gt){let _t=[];for(let xt=0;xt<gt.length;xt++)_t.push(gt[xt].clone());return _t}function Yo(gt){let _t=gt.getRenderTarget();if(_t===null)return gt.outputColorSpace;if(_t.isXRRenderTarget===!0)return _t.texture.colorSpace;return o.workingColorSpace}var nh={clone:Cs,merge:Ri},Lu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Du=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ki extends B{constructor(gt){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lu,this.fragmentShader=Du,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,gt!==void 0)this.setValues(gt)}copy(gt){return super.copy(gt),this.fragmentShader=gt.fragmentShader,this.vertexShader=gt.vertexShader,this.uniforms=Cs(gt.uniforms),this.uniformsGroups=Pu(gt.uniformsGroups),this.defines=Object.assign({},gt.defines),this.wireframe=gt.wireframe,this.wireframeLinewidth=gt.wireframeLinewidth,this.fog=gt.fog,this.lights=gt.lights,this.clipping=gt.clipping,this.extensions=Object.assign({},gt.extensions),this.glslVersion=gt.glslVersion,this}toJSON(gt){let _t=super.toJSON(gt);_t.glslVersion=this.glslVersion,_t.uniforms={};for(let vt in this.uniforms){let Mt=this.uniforms[vt].value;if(Mt&&Mt.isTexture)_t.uniforms[vt]={type:"t",value:Mt.toJSON(gt).uuid};else if(Mt&&Mt.isColor)_t.uniforms[vt]={type:"c",value:Mt.getHex()};else if(Mt&&Mt.isVector2)_t.uniforms[vt]={type:"v2",value:Mt.toArray()};else if(Mt&&Mt.isVector3)_t.uniforms[vt]={type:"v3",value:Mt.toArray()};else if(Mt&&Mt.isVector4)_t.uniforms[vt]={type:"v4",value:Mt.toArray()};else if(Mt&&Mt.isMatrix3)_t.uniforms[vt]={type:"m3",value:Mt.toArray()};else if(Mt&&Mt.isMatrix4)_t.uniforms[vt]={type:"m4",value:Mt.toArray()};else _t.uniforms[vt]={value:Mt}}if(Object.keys(this.defines).length>0)_t.defines=this.defines;_t.vertexShader=this.vertexShader,_t.fragmentShader=this.fragmentShader,_t.lights=this.lights,_t.clipping=this.clipping;let xt={};for(let vt in this.extensions)if(this.extensions[vt]===!0)xt[vt]=!0;if(Object.keys(xt).length>0)_t.extensions=xt;return _t}}class Ea extends h{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new r,this.projectionMatrix=new r,this.projectionMatrixInverse=new r,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(gt,_t){return super.copy(gt,_t),this.matrixWorldInverse.copy(gt.matrixWorldInverse),this.projectionMatrix.copy(gt.projectionMatrix),this.projectionMatrixInverse.copy(gt.projectionMatrixInverse),this.coordinateSystem=gt.coordinateSystem,this}getWorldDirection(gt){return super.getWorldDirection(gt).negate()}updateMatrixWorld(gt){super.updateMatrixWorld(gt),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(gt,_t){super.updateWorldMatrix(gt,_t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var ms=new e,Ol=new i,Bl=new i;class S extends Ea{constructor(gt=50,_t=1,xt=0.1,vt=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=gt,this.zoom=1,this.near=xt,this.far=vt,this.focus=10,this.aspect=_t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(gt,_t){return super.copy(gt,_t),this.fov=gt.fov,this.zoom=gt.zoom,this.near=gt.near,this.far=gt.far,this.focus=gt.focus,this.aspect=gt.aspect,this.view=gt.view===null?null:Object.assign({},gt.view),this.filmGauge=gt.filmGauge,this.filmOffset=gt.filmOffset,this}setFocalLength(gt){let _t=0.5*this.getFilmHeight()/gt;this.fov=As*2*Math.atan(_t),this.updateProjectionMatrix()}getFocalLength(){let gt=Math.tan(Sr*0.5*this.fov);return 0.5*this.getFilmHeight()/gt}getEffectiveFOV(){return As*2*Math.atan(Math.tan(Sr*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(gt,_t,xt){ms.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),_t.set(ms.x,ms.y).multiplyScalar(-gt/ms.z),ms.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),xt.set(ms.x,ms.y).multiplyScalar(-gt/ms.z)}getViewSize(gt,_t){return this.getViewBounds(gt,Ol,Bl),_t.subVectors(Bl,Ol)}setViewOffset(gt,_t,xt,vt,yt,Mt){if(this.aspect=gt/_t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=gt,this.view.fullHeight=_t,this.view.offsetX=xt,this.view.offsetY=vt,this.view.width=yt,this.view.height=Mt,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let gt=this.near,_t=gt*Math.tan(Sr*0.5*this.fov)/this.zoom,xt=2*_t,vt=this.aspect*xt,yt=-0.5*vt,Mt=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:bt,fullHeight:Et}=Mt;yt+=Mt.offsetX*vt/bt,_t-=Mt.offsetY*xt/Et,vt*=Mt.width/bt,xt*=Mt.height/Et}let St=this.filmOffset;if(St!==0)yt+=gt*St/this.getFilmWidth();this.projectionMatrix.makePerspective(yt,yt+vt,_t,_t-xt,gt,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(gt){let _t=super.toJSON(gt);if(_t.object.fov=this.fov,_t.object.zoom=this.zoom,_t.object.near=this.near,_t.object.far=this.far,_t.object.focus=this.focus,_t.object.aspect=this.aspect,this.view!==null)_t.object.view=Object.assign({},this.view);return _t.object.filmGauge=this.filmGauge,_t.object.filmOffset=this.filmOffset,_t}}var qs=-90,Ys=1;class Zo extends h{constructor(gt,_t,xt){super();this.type="CubeCamera",this.renderTarget=xt,this.coordinateSystem=null,this.activeMipmapLevel=0;let vt=new S(qs,Ys,gt,_t);vt.layers=this.layers,this.add(vt);let yt=new S(qs,Ys,gt,_t);yt.layers=this.layers,this.add(yt);let Mt=new S(qs,Ys,gt,_t);Mt.layers=this.layers,this.add(Mt);let St=new S(qs,Ys,gt,_t);St.layers=this.layers,this.add(St);let bt=new S(qs,Ys,gt,_t);bt.layers=this.layers,this.add(bt);let Et=new S(qs,Ys,gt,_t);Et.layers=this.layers,this.add(Et)}updateCoordinateSystem(){let gt=this.coordinateSystem,_t=this.children.concat(),[xt,vt,yt,Mt,St,bt]=_t;for(let Et of _t)this.remove(Et);if(gt===2000)xt.up.set(0,1,0),xt.lookAt(1,0,0),vt.up.set(0,1,0),vt.lookAt(-1,0,0),yt.up.set(0,0,-1),yt.lookAt(0,1,0),Mt.up.set(0,0,1),Mt.lookAt(0,-1,0),St.up.set(0,1,0),St.lookAt(0,0,1),bt.up.set(0,1,0),bt.lookAt(0,0,-1);else if(gt===2001)xt.up.set(0,-1,0),xt.lookAt(-1,0,0),vt.up.set(0,-1,0),vt.lookAt(1,0,0),yt.up.set(0,0,1),yt.lookAt(0,1,0),Mt.up.set(0,0,-1),Mt.lookAt(0,-1,0),St.up.set(0,-1,0),St.lookAt(0,0,1),bt.up.set(0,-1,0),bt.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+gt);for(let Et of _t)this.add(Et),Et.updateMatrixWorld()}update(gt,_t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:xt,activeMipmapLevel:vt}=this;if(this.coordinateSystem!==gt.coordinateSystem)this.coordinateSystem=gt.coordinateSystem,this.updateCoordinateSystem();let[yt,Mt,St,bt,Et,Tt]=this.children,At=gt.getRenderTarget(),wt=gt.getActiveCubeFace(),Rt=gt.getActiveMipmapLevel(),Pt=gt.xr.enabled;gt.xr.enabled=!1;let Ut=xt.texture.generateMipmaps;xt.texture.generateMipmaps=!1,gt.setRenderTarget(xt,0,vt),gt.render(_t,yt),gt.setRenderTarget(xt,1,vt),gt.render(_t,Mt),gt.setRenderTarget(xt,2,vt),gt.render(_t,St),gt.setRenderTarget(xt,3,vt),gt.render(_t,bt),gt.setRenderTarget(xt,4,vt),gt.render(_t,Et),xt.texture.generateMipmaps=Ut,gt.setRenderTarget(xt,5,vt),gt.render(_t,Tt),gt.setRenderTarget(At,wt,Rt),gt.xr.enabled=Pt,xt.texture.needsPMREMUpdate=!0}}class Ta extends b{constructor(gt=[],_t=301,xt,vt,yt,Mt,St,bt,Et,Tt){super(gt,_t,xt,vt,yt,Mt,St,bt,Et,Tt);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(gt){this.image=gt}}class Jo extends cs{constructor(gt=1,_t={}){super(gt,gt,_t);this.isWebGLCubeRenderTarget=!0;let xt={width:gt,height:gt,depth:1},vt=[xt,xt,xt,xt,xt,xt];this.texture=new Ta(vt),this._setTextureOptions(_t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(gt,_t){this.texture.type=_t.type,this.texture.colorSpace=_t.colorSpace,this.texture.generateMipmaps=_t.generateMipmaps,this.texture.minFilter=_t.minFilter,this.texture.magFilter=_t.magFilter;let xt={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},vt=new G(5,5,5),yt=new Ki({name:"CubemapFromEquirect",uniforms:Cs(xt.uniforms),vertexShader:xt.vertexShader,fragmentShader:xt.fragmentShader,side:1,blending:0});yt.uniforms.tEquirect.value=_t;let Mt=new t(vt,yt),St=_t.minFilter;if(_t.minFilter===1008)_t.minFilter=1006;return new Zo(1,10,this).update(gt,Mt),_t.minFilter=St,Mt.geometry.dispose(),Mt.material.dispose(),this}clear(gt,_t=!0,xt=!0,vt=!0){let yt=gt.getRenderTarget();for(let Mt=0;Mt<6;Mt++)gt.setRenderTarget(this,Mt),gt.clear(_t,xt,vt);gt.setRenderTarget(yt)}}class a extends h{constructor(){super();this.isGroup=!0,this.type="Group"}}var Uu={type:"move"};class Pr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new a,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new a,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new e,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new e;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new a,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new e,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new e;return this._grip}dispatchEvent(gt){if(this._targetRay!==null)this._targetRay.dispatchEvent(gt);if(this._grip!==null)this._grip.dispatchEvent(gt);if(this._hand!==null)this._hand.dispatchEvent(gt);return this}connect(gt){if(gt&&gt.hand){let _t=this._hand;if(_t)for(let xt of gt.hand.values())this._getHandJoint(_t,xt)}return this.dispatchEvent({type:"connected",data:gt}),this}disconnect(gt){if(this.dispatchEvent({type:"disconnected",data:gt}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(gt,_t,xt){let vt=null,yt=null,Mt=null,St=this._targetRay,bt=this._grip,Et=this._hand;if(gt&&_t.session.visibilityState!=="visible-blurred"){if(Et&&gt.hand){Mt=!0;for(let Ut of gt.hand.values()){let Ft=_t.getJointPose(Ut,xt),It=this._getHandJoint(Et,Ut);if(Ft!==null)It.matrix.fromArray(Ft.transform.matrix),It.matrix.decompose(It.position,It.rotation,It.scale),It.matrixWorldNeedsUpdate=!0,It.jointRadius=Ft.radius;It.visible=Ft!==null}let Tt=Et.joints["index-finger-tip"],At=Et.joints["thumb-tip"],wt=Tt.position.distanceTo(At.position),Rt=0.02,Pt=0.005;if(Et.inputState.pinching&&wt>Rt+Pt)Et.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:gt.handedness,target:this});else if(!Et.inputState.pinching&&wt<=Rt-Pt)Et.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:gt.handedness,target:this})}else if(bt!==null&&gt.gripSpace){if(yt=_t.getPose(gt.gripSpace,xt),yt!==null){if(bt.matrix.fromArray(yt.transform.matrix),bt.matrix.decompose(bt.position,bt.rotation,bt.scale),bt.matrixWorldNeedsUpdate=!0,yt.linearVelocity)bt.hasLinearVelocity=!0,bt.linearVelocity.copy(yt.linearVelocity);else bt.hasLinearVelocity=!1;if(yt.angularVelocity)bt.hasAngularVelocity=!0,bt.angularVelocity.copy(yt.angularVelocity);else bt.hasAngularVelocity=!1}}if(St!==null){if(vt=_t.getPose(gt.targetRaySpace,xt),vt===null&&yt!==null)vt=yt;if(vt!==null){if(St.matrix.fromArray(vt.transform.matrix),St.matrix.decompose(St.position,St.rotation,St.scale),St.matrixWorldNeedsUpdate=!0,vt.linearVelocity)St.hasLinearVelocity=!0,St.linearVelocity.copy(vt.linearVelocity);else St.hasLinearVelocity=!1;if(vt.angularVelocity)St.hasAngularVelocity=!0,St.angularVelocity.copy(vt.angularVelocity);else St.hasAngularVelocity=!1;this.dispatchEvent(Uu)}}}if(St!==null)St.visible=vt!==null;if(bt!==null)bt.visible=yt!==null;if(Et!==null)Et.visible=Mt!==null;return this}_getHandJoint(gt,_t){if(gt.joints[_t.jointName]===void 0){let xt=new a;xt.matrixAutoUpdate=!1,xt.visible=!1,gt.joints[_t.jointName]=xt,gt.add(xt)}return gt.joints[_t.jointName]}}class Me{constructor(gt,_t=1,xt=1000){this.isFog=!0,this.name="",this.color=new n(gt),this.near=_t,this.far=xt}clone(){return new Me(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class $e extends h{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(gt,_t){if(super.copy(gt,_t),gt.background!==null)this.background=gt.background.clone();if(gt.environment!==null)this.environment=gt.environment.clone();if(gt.fog!==null)this.fog=gt.fog.clone();if(this.backgroundBlurriness=gt.backgroundBlurriness,this.backgroundIntensity=gt.backgroundIntensity,this.backgroundRotation.copy(gt.backgroundRotation),this.environmentIntensity=gt.environmentIntensity,this.environmentRotation.copy(gt.environmentRotation),gt.overrideMaterial!==null)this.overrideMaterial=gt.overrideMaterial.clone();return this.matrixAutoUpdate=gt.matrixAutoUpdate,this}toJSON(gt){let _t=super.toJSON(gt);if(this.fog!==null)_t.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)_t.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)_t.object.backgroundIntensity=this.backgroundIntensity;if(_t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)_t.object.environmentIntensity=this.environmentIntensity;return _t.object.environmentRotation=this.environmentRotation.toArray(),_t}}class Ie{constructor(gt,_t){this.isInterleavedBuffer=!0,this.array=gt,this.stride=_t,this.count=gt!==void 0?gt.length/_t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Xi()}onUploadCallback(){}set needsUpdate(gt){if(gt===!0)this.version++}setUsage(gt){return this.usage=gt,this}addUpdateRange(gt,_t){this.updateRanges.push({start:gt,count:_t})}clearUpdateRanges(){this.updateRanges.length=0}copy(gt){return this.array=new gt.array.constructor(gt.array),this.count=gt.count,this.stride=gt.stride,this.usage=gt.usage,this}copyAt(gt,_t,xt){gt*=this.stride,xt*=_t.stride;for(let vt=0,yt=this.stride;vt<yt;vt++)this.array[gt+vt]=_t.array[xt+vt];return this}set(gt,_t=0){return this.array.set(gt,_t),this}clone(gt){if(gt.arrayBuffers===void 0)gt.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=Xi();if(gt.arrayBuffers[this.array.buffer._uuid]===void 0)gt.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let _t=new this.array.constructor(gt.arrayBuffers[this.array.buffer._uuid]),xt=new this.constructor(_t,this.stride);return xt.setUsage(this.usage),xt}onUpload(gt){return this.onUploadCallback=gt,this}toJSON(gt){if(gt.arrayBuffers===void 0)gt.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=Xi();if(gt.arrayBuffers[this.array.buffer._uuid]===void 0)gt.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var Ii=new e;class se{constructor(gt,_t,xt,vt=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=gt,this.itemSize=_t,this.offset=xt,this.normalized=vt}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(gt){this.data.needsUpdate=gt}applyMatrix4(gt){for(let _t=0,xt=this.data.count;_t<xt;_t++)Ii.fromBufferAttribute(this,_t),Ii.applyMatrix4(gt),this.setXYZ(_t,Ii.x,Ii.y,Ii.z);return this}applyNormalMatrix(gt){for(let _t=0,xt=this.count;_t<xt;_t++)Ii.fromBufferAttribute(this,_t),Ii.applyNormalMatrix(gt),this.setXYZ(_t,Ii.x,Ii.y,Ii.z);return this}transformDirection(gt){for(let _t=0,xt=this.count;_t<xt;_t++)Ii.fromBufferAttribute(this,_t),Ii.transformDirection(gt),this.setXYZ(_t,Ii.x,Ii.y,Ii.z);return this}getComponent(gt,_t){let xt=this.array[gt*this.data.stride+this.offset+_t];if(this.normalized)xt=Wi(xt,this.array);return xt}setComponent(gt,_t,xt){if(this.normalized)xt=ri(xt,this.array);return this.data.array[gt*this.data.stride+this.offset+_t]=xt,this}setX(gt,_t){if(this.normalized)_t=ri(_t,this.array);return this.data.array[gt*this.data.stride+this.offset]=_t,this}setY(gt,_t){if(this.normalized)_t=ri(_t,this.array);return this.data.array[gt*this.data.stride+this.offset+1]=_t,this}setZ(gt,_t){if(this.normalized)_t=ri(_t,this.array);return this.data.array[gt*this.data.stride+this.offset+2]=_t,this}setW(gt,_t){if(this.normalized)_t=ri(_t,this.array);return this.data.array[gt*this.data.stride+this.offset+3]=_t,this}getX(gt){let _t=this.data.array[gt*this.data.stride+this.offset];if(this.normalized)_t=Wi(_t,this.array);return _t}getY(gt){let _t=this.data.array[gt*this.data.stride+this.offset+1];if(this.normalized)_t=Wi(_t,this.array);return _t}getZ(gt){let _t=this.data.array[gt*this.data.stride+this.offset+2];if(this.normalized)_t=Wi(_t,this.array);return _t}getW(gt){let _t=this.data.array[gt*this.data.stride+this.offset+3];if(this.normalized)_t=Wi(_t,this.array);return _t}setXY(gt,_t,xt){if(gt=gt*this.data.stride+this.offset,this.normalized)_t=ri(_t,this.array),xt=ri(xt,this.array);return this.data.array[gt+0]=_t,this.data.array[gt+1]=xt,this}setXYZ(gt,_t,xt,vt){if(gt=gt*this.data.stride+this.offset,this.normalized)_t=ri(_t,this.array),xt=ri(xt,this.array),vt=ri(vt,this.array);return this.data.array[gt+0]=_t,this.data.array[gt+1]=xt,this.data.array[gt+2]=vt,this}setXYZW(gt,_t,xt,vt,yt){if(gt=gt*this.data.stride+this.offset,this.normalized)_t=ri(_t,this.array),xt=ri(xt,this.array),vt=ri(vt,this.array),yt=ri(yt,this.array);return this.data.array[gt+0]=_t,this.data.array[gt+1]=xt,this.data.array[gt+2]=vt,this.data.array[gt+3]=yt,this}clone(gt){if(gt===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let _t=[];for(let xt=0;xt<this.count;xt++){let vt=xt*this.data.stride+this.offset;for(let yt=0;yt<this.itemSize;yt++)_t.push(this.data.array[vt+yt])}return new g(new this.array.constructor(_t),this.itemSize,this.normalized)}else{if(gt.interleavedBuffers===void 0)gt.interleavedBuffers={};if(gt.interleavedBuffers[this.data.uuid]===void 0)gt.interleavedBuffers[this.data.uuid]=this.data.clone(gt);return new se(gt.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(gt){if(gt===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let _t=[];for(let xt=0;xt<this.count;xt++){let vt=xt*this.data.stride+this.offset;for(let yt=0;yt<this.itemSize;yt++)_t.push(this.data.array[vt+yt])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:_t,normalized:this.normalized}}else{if(gt.interleavedBuffers===void 0)gt.interleavedBuffers={};if(gt.interleavedBuffers[this.data.uuid]===void 0)gt.interleavedBuffers[this.data.uuid]=this.data.toJSON(gt);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}class We extends B{constructor(gt){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new n(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(gt)}copy(gt){return super.copy(gt),this.color.copy(gt.color),this.map=gt.map,this.alphaMap=gt.alphaMap,this.rotation=gt.rotation,this.sizeAttenuation=gt.sizeAttenuation,this.fog=gt.fog,this}}var Zs,mr=new e,Js=new e,$s=new e,Ks=new i,gr=new i,ih=new r,jr=new e,_r=new e,ta=new e,zl=new i,io=new i,kl=new i;class et extends h{constructor(gt=new We){super();if(this.isSprite=!0,this.type="Sprite",Zs===void 0){Zs=new m;let _t=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),xt=new Ie(_t,5);Zs.setIndex([0,1,2,0,2,3]),Zs.setAttribute("position",new se(xt,3,0,!1)),Zs.setAttribute("uv",new se(xt,2,3,!1))}this.geometry=Zs,this.material=gt,this.center=new i(0.5,0.5),this.count=1}raycast(gt,_t){if(gt.camera===null)console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(Js.setFromMatrixScale(this.matrixWorld),ih.copy(gt.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(gt.camera.matrixWorldInverse,this.matrixWorld),$s.setFromMatrixPosition(this.modelViewMatrix),gt.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)Js.multiplyScalar(-$s.z);let xt=this.material.rotation,vt,yt;if(xt!==0)yt=Math.cos(xt),vt=Math.sin(xt);let Mt=this.center;ea(jr.set(-0.5,-0.5,0),$s,Mt,Js,vt,yt),ea(_r.set(0.5,-0.5,0),$s,Mt,Js,vt,yt),ea(ta.set(0.5,0.5,0),$s,Mt,Js,vt,yt),zl.set(0,0),io.set(1,0),kl.set(1,1);let St=gt.ray.intersectTriangle(jr,_r,ta,!1,mr);if(St===null){if(ea(_r.set(-0.5,0.5,0),$s,Mt,Js,vt,yt),io.set(0,1),St=gt.ray.intersectTriangle(jr,ta,_r,!1,mr),St===null)return}let bt=gt.ray.origin.distanceTo(mr);if(bt<gt.near||bt>gt.far)return;_t.push({distance:bt,point:mr.clone(),uv:Fi.getInterpolation(mr,jr,_r,ta,zl,io,kl,new i),face:null,object:this})}copy(gt,_t){if(super.copy(gt,_t),gt.center!==void 0)this.center.copy(gt.center);return this.material=gt.material,this}}function ea(gt,_t,xt,vt,yt,Mt){if(Ks.subVectors(gt,xt).addScalar(0.5).multiply(vt),yt!==void 0)gr.x=Mt*Ks.x-yt*Ks.y,gr.y=yt*Ks.x+Mt*Ks.y;else gr.copy(Ks);gt.copy(_t),gt.x+=gr.x,gt.y+=gr.y,gt.applyMatrix4(ih)}var Hl=new e,Gl=new si,Vl=new si,Nu=new e,Wl=new r,na=new e,so=new L,Xl=new r,ro=new Rs;class tt extends t{constructor(gt,_t){super(gt,_t);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new r,this.bindMatrixInverse=new r,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let gt=this.geometry;if(this.boundingBox===null)this.boundingBox=new O;this.boundingBox.makeEmpty();let _t=gt.getAttribute("position");for(let xt=0;xt<_t.count;xt++)this.getVertexPosition(xt,na),this.boundingBox.expandByPoint(na)}computeBoundingSphere(){let gt=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new L;this.boundingSphere.makeEmpty();let _t=gt.getAttribute("position");for(let xt=0;xt<_t.count;xt++)this.getVertexPosition(xt,na),this.boundingSphere.expandByPoint(na)}copy(gt,_t){if(super.copy(gt,_t),this.bindMode=gt.bindMode,this.bindMatrix.copy(gt.bindMatrix),this.bindMatrixInverse.copy(gt.bindMatrixInverse),this.skeleton=gt.skeleton,gt.boundingBox!==null)this.boundingBox=gt.boundingBox.clone();if(gt.boundingSphere!==null)this.boundingSphere=gt.boundingSphere.clone();return this}raycast(gt,_t){let xt=this.material,vt=this.matrixWorld;if(xt===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(so.copy(this.boundingSphere),so.applyMatrix4(vt),gt.ray.intersectsSphere(so)===!1)return;if(Xl.copy(vt).invert(),ro.copy(gt.ray).applyMatrix4(Xl),this.boundingBox!==null){if(ro.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(gt,_t,ro)}getVertexPosition(gt,_t){return super.getVertexPosition(gt,_t),this.applyBoneTransform(gt,_t),_t}bind(gt,_t){if(this.skeleton=gt,_t===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),_t=this.matrixWorld;this.bindMatrix.copy(_t),this.bindMatrixInverse.copy(_t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let gt=new si,_t=this.geometry.attributes.skinWeight;for(let xt=0,vt=_t.count;xt<vt;xt++){gt.fromBufferAttribute(_t,xt);let yt=1/gt.manhattanLength();if(yt!==1/0)gt.multiplyScalar(yt);else gt.set(1,0,0,0);_t.setXYZW(xt,gt.x,gt.y,gt.z,gt.w)}}updateMatrixWorld(gt){if(super.updateMatrixWorld(gt),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(gt,_t){let xt=this.skeleton,vt=this.geometry;Gl.fromBufferAttribute(vt.attributes.skinIndex,gt),Vl.fromBufferAttribute(vt.attributes.skinWeight,gt),Hl.copy(_t).applyMatrix4(this.bindMatrix),_t.set(0,0,0);for(let yt=0;yt<4;yt++){let Mt=Vl.getComponent(yt);if(Mt!==0){let St=Gl.getComponent(yt);Wl.multiplyMatrices(xt.bones[St].matrixWorld,xt.boneInverses[St]),_t.addScaledVector(Nu.copy(Hl).applyMatrix4(Wl),Mt)}}return _t.applyMatrix4(this.bindMatrixInverse)}}class qe extends h{constructor(){super();this.isBone=!0,this.type="Bone"}}class ge extends b{constructor(gt=null,_t=1,xt=1,vt,yt,Mt,St,bt,Et=1003,Tt=1003,At,wt){super(null,Mt,St,bt,Et,Tt,vt,yt,At,wt);this.isDataTexture=!0,this.image={data:gt,width:_t,height:xt},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var ql=new r,Fu=new r;class Ke{constructor(gt=[],_t=[]){this.uuid=Xi(),this.bones=gt.slice(0),this.boneInverses=_t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let gt=this.bones,_t=this.boneInverses;if(this.boneMatrices=new Float32Array(gt.length*16),_t.length===0)this.calculateInverses();else if(gt.length!==_t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let xt=0,vt=this.bones.length;xt<vt;xt++)this.boneInverses.push(new r)}}calculateInverses(){this.boneInverses.length=0;for(let gt=0,_t=this.bones.length;gt<_t;gt++){let xt=new r;if(this.bones[gt])xt.copy(this.bones[gt].matrixWorld).invert();this.boneInverses.push(xt)}}pose(){for(let gt=0,_t=this.bones.length;gt<_t;gt++){let xt=this.bones[gt];if(xt)xt.matrixWorld.copy(this.boneInverses[gt]).invert()}for(let gt=0,_t=this.bones.length;gt<_t;gt++){let xt=this.bones[gt];if(xt){if(xt.parent&&xt.parent.isBone)xt.matrix.copy(xt.parent.matrixWorld).invert(),xt.matrix.multiply(xt.matrixWorld);else xt.matrix.copy(xt.matrixWorld);xt.matrix.decompose(xt.position,xt.quaternion,xt.scale)}}}update(){let gt=this.bones,_t=this.boneInverses,xt=this.boneMatrices,vt=this.boneTexture;for(let yt=0,Mt=gt.length;yt<Mt;yt++){let St=gt[yt]?gt[yt].matrixWorld:Fu;ql.multiplyMatrices(St,_t[yt]),ql.toArray(xt,yt*16)}if(vt!==null)vt.needsUpdate=!0}clone(){return new Ke(this.bones,this.boneInverses)}computeBoneTexture(){let gt=Math.sqrt(this.bones.length*4);gt=Math.ceil(gt/4)*4,gt=Math.max(gt,4);let _t=new Float32Array(gt*gt*4);_t.set(this.boneMatrices);let xt=new ge(_t,gt,gt,1023,1015);return xt.needsUpdate=!0,this.boneMatrices=_t,this.boneTexture=xt,this}getBoneByName(gt){for(let _t=0,xt=this.bones.length;_t<xt;_t++){let vt=this.bones[_t];if(vt.name===gt)return vt}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null}fromJSON(gt,_t){this.uuid=gt.uuid;for(let xt=0,vt=gt.bones.length;xt<vt;xt++){let yt=gt.bones[xt],Mt=_t[yt];if(Mt===void 0)console.warn("THREE.Skeleton: No bone found with UUID:",yt),Mt=new qe;this.bones.push(Mt),this.boneInverses.push(new r().fromArray(gt.boneInverses[xt]))}return this.init(),this}toJSON(){let gt={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};gt.uuid=this.uuid;let _t=this.bones,xt=this.boneInverses;for(let vt=0,yt=_t.length;vt<yt;vt++){let Mt=_t[vt];gt.bones.push(Mt.uuid);let St=xt[vt];gt.boneInverses.push(St.toArray())}return gt}}class Ae extends g{constructor(gt,_t,xt,vt=1){super(gt,_t,xt);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=vt}copy(gt){return super.copy(gt),this.meshPerAttribute=gt.meshPerAttribute,this}toJSON(){let gt=super.toJSON();return gt.meshPerAttribute=this.meshPerAttribute,gt.isInstancedBufferAttribute=!0,gt}}var Qs=new r,Yl=new r,ia=[],Zl=new O,Ou=new r,xr=new t,vr=new L;class k extends t{constructor(gt,_t,xt){super(gt,_t);this.isInstancedMesh=!0,this.instanceMatrix=new Ae(new Float32Array(xt*16),16),this.instanceColor=null,this.morphTexture=null,this.count=xt,this.boundingBox=null,this.boundingSphere=null;for(let vt=0;vt<xt;vt++)this.setMatrixAt(vt,Ou)}computeBoundingBox(){let gt=this.geometry,_t=this.count;if(this.boundingBox===null)this.boundingBox=new O;if(gt.boundingBox===null)gt.computeBoundingBox();this.boundingBox.makeEmpty();for(let xt=0;xt<_t;xt++)this.getMatrixAt(xt,Qs),Zl.copy(gt.boundingBox).applyMatrix4(Qs),this.boundingBox.union(Zl)}computeBoundingSphere(){let gt=this.geometry,_t=this.count;if(this.boundingSphere===null)this.boundingSphere=new L;if(gt.boundingSphere===null)gt.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let xt=0;xt<_t;xt++)this.getMatrixAt(xt,Qs),vr.copy(gt.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(vr)}copy(gt,_t){if(super.copy(gt,_t),this.instanceMatrix.copy(gt.instanceMatrix),gt.morphTexture!==null)this.morphTexture=gt.morphTexture.clone();if(gt.instanceColor!==null)this.instanceColor=gt.instanceColor.clone();if(this.count=gt.count,gt.boundingBox!==null)this.boundingBox=gt.boundingBox.clone();if(gt.boundingSphere!==null)this.boundingSphere=gt.boundingSphere.clone();return this}getColorAt(gt,_t){_t.fromArray(this.instanceColor.array,gt*3)}getMatrixAt(gt,_t){_t.fromArray(this.instanceMatrix.array,gt*16)}getMorphAt(gt,_t){let xt=_t.morphTargetInfluences,vt=this.morphTexture.source.data.data,yt=xt.length+1,Mt=gt*yt+1;for(let St=0;St<xt.length;St++)xt[St]=vt[Mt+St]}raycast(gt,_t){let xt=this.matrixWorld,vt=this.count;if(xr.geometry=this.geometry,xr.material=this.material,xr.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(vr.copy(this.boundingSphere),vr.applyMatrix4(xt),gt.ray.intersectsSphere(vr)===!1)return;for(let yt=0;yt<vt;yt++){this.getMatrixAt(yt,Qs),Yl.multiplyMatrices(xt,Qs),xr.matrixWorld=Yl,xr.raycast(gt,ia);for(let Mt=0,St=ia.length;Mt<St;Mt++){let bt=ia[Mt];bt.instanceId=yt,bt.object=this,_t.push(bt)}ia.length=0}}setColorAt(gt,_t){if(this.instanceColor===null)this.instanceColor=new Ae(new Float32Array(this.instanceMatrix.count*3).fill(1),3);_t.toArray(this.instanceColor.array,gt*3)}setMatrixAt(gt,_t){_t.toArray(this.instanceMatrix.array,gt*16)}setMorphAt(gt,_t){let xt=_t.morphTargetInfluences,vt=xt.length+1;if(this.morphTexture===null)this.morphTexture=new ge(new Float32Array(vt*this.count),vt,this.count,1028,1015);let yt=this.morphTexture.source.data.data,Mt=0;for(let Et=0;Et<xt.length;Et++)Mt+=xt[Et];let St=this.geometry.morphTargetsRelative?1:1-Mt,bt=vt*gt;yt[bt]=St,yt.set(xt,bt+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var ao=new e,Bu=new e,zu=new $n;class rs{constructor(gt=new e(1,0,0),_t=0){this.isPlane=!0,this.normal=gt,this.constant=_t}set(gt,_t){return this.normal.copy(gt),this.constant=_t,this}setComponents(gt,_t,xt,vt){return this.normal.set(gt,_t,xt),this.constant=vt,this}setFromNormalAndCoplanarPoint(gt,_t){return this.normal.copy(gt),this.constant=-_t.dot(this.normal),this}setFromCoplanarPoints(gt,_t,xt){let vt=ao.subVectors(xt,_t).cross(Bu.subVectors(gt,_t)).normalize();return this.setFromNormalAndCoplanarPoint(vt,gt),this}copy(gt){return this.normal.copy(gt.normal),this.constant=gt.constant,this}normalize(){let gt=1/this.normal.length();return this.normal.multiplyScalar(gt),this.constant*=gt,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(gt){return this.normal.dot(gt)+this.constant}distanceToSphere(gt){return this.distanceToPoint(gt.center)-gt.radius}projectPoint(gt,_t){return _t.copy(gt).addScaledVector(this.normal,-this.distanceToPoint(gt))}intersectLine(gt,_t){let xt=gt.delta(ao),vt=this.normal.dot(xt);if(vt===0){if(this.distanceToPoint(gt.start)===0)return _t.copy(gt.start);return null}let yt=-(gt.start.dot(this.normal)+this.constant)/vt;if(yt<0||yt>1)return null;return _t.copy(gt.start).addScaledVector(xt,yt)}intersectsLine(gt){let _t=this.distanceToPoint(gt.start),xt=this.distanceToPoint(gt.end);return _t<0&&xt>0||xt<0&&_t>0}intersectsBox(gt){return gt.intersectsPlane(this)}intersectsSphere(gt){return gt.intersectsPlane(this)}coplanarPoint(gt){return gt.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(gt,_t){let xt=_t||zu.getNormalMatrix(gt),vt=this.coplanarPoint(ao).applyMatrix4(gt),yt=this.normal.applyMatrix3(xt).normalize();return this.constant=-vt.dot(yt),this}translate(gt){return this.constant-=gt.dot(this.normal),this}equals(gt){return gt.normal.equals(this.normal)&&gt.constant===this.constant}clone(){return new this.constructor().copy(this)}}var Ts=new L,ku=new i(0.5,0.5),sa=new e;class Lr{constructor(gt=new rs,_t=new rs,xt=new rs,vt=new rs,yt=new rs,Mt=new rs){this.planes=[gt,_t,xt,vt,yt,Mt]}set(gt,_t,xt,vt,yt,Mt){let St=this.planes;return St[0].copy(gt),St[1].copy(_t),St[2].copy(xt),St[3].copy(vt),St[4].copy(yt),St[5].copy(Mt),this}copy(gt){let _t=this.planes;for(let xt=0;xt<6;xt++)_t[xt].copy(gt.planes[xt]);return this}setFromProjectionMatrix(gt,_t=2000,xt=!1){let vt=this.planes,yt=gt.elements,Mt=yt[0],St=yt[1],bt=yt[2],Et=yt[3],Tt=yt[4],At=yt[5],wt=yt[6],Rt=yt[7],Pt=yt[8],Ut=yt[9],Ft=yt[10],It=yt[11],Ct=yt[12],kt=yt[13],Nt=yt[14],Ht=yt[15];if(vt[0].setComponents(Et-Mt,Rt-Tt,It-Pt,Ht-Ct).normalize(),vt[1].setComponents(Et+Mt,Rt+Tt,It+Pt,Ht+Ct).normalize(),vt[2].setComponents(Et+St,Rt+At,It+Ut,Ht+kt).normalize(),vt[3].setComponents(Et-St,Rt-At,It-Ut,Ht-kt).normalize(),xt)vt[4].setComponents(bt,wt,Ft,Nt).normalize(),vt[5].setComponents(Et-bt,Rt-wt,It-Ft,Ht-Nt).normalize();else if(vt[4].setComponents(Et-bt,Rt-wt,It-Ft,Ht-Nt).normalize(),_t===2000)vt[5].setComponents(Et+bt,Rt+wt,It+Ft,Ht+Nt).normalize();else if(_t===2001)vt[5].setComponents(bt,wt,Ft,Nt).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+_t);return this}intersectsObject(gt){if(gt.boundingSphere!==void 0){if(gt.boundingSphere===null)gt.computeBoundingSphere();Ts.copy(gt.boundingSphere).applyMatrix4(gt.matrixWorld)}else{let _t=gt.geometry;if(_t.boundingSphere===null)_t.computeBoundingSphere();Ts.copy(_t.boundingSphere).applyMatrix4(gt.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(gt){Ts.center.set(0,0,0);let _t=ku.distanceTo(gt.center);return Ts.radius=0.7071067811865476+_t,Ts.applyMatrix4(gt.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(gt){let _t=this.planes,xt=gt.center,vt=-gt.radius;for(let yt=0;yt<6;yt++)if(_t[yt].distanceToPoint(xt)<vt)return!1;return!0}intersectsBox(gt){let _t=this.planes;for(let xt=0;xt<6;xt++){let vt=_t[xt];if(sa.x=vt.normal.x>0?gt.max.x:gt.min.x,sa.y=vt.normal.y>0?gt.max.y:gt.min.y,sa.z=vt.normal.z>0?gt.max.z:gt.min.z,vt.distanceToPoint(sa)<0)return!1}return!0}containsPoint(gt){let _t=this.planes;for(let xt=0;xt<6;xt++)if(_t[xt].distanceToPoint(gt)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Xe extends B{constructor(gt){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new n(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(gt)}copy(gt){return super.copy(gt),this.color.copy(gt.color),this.map=gt.map,this.linewidth=gt.linewidth,this.linecap=gt.linecap,this.linejoin=gt.linejoin,this.fog=gt.fog,this}}var ha=new e,ua=new e,Jl=new r,yr=new Rs,ra=new L,oo=new e,$l=new e;class Te extends h{constructor(gt=new m,_t=new Xe){super();this.isLine=!0,this.type="Line",this.geometry=gt,this.material=_t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(gt,_t){return super.copy(gt,_t),this.material=Array.isArray(gt.material)?gt.material.slice():gt.material,this.geometry=gt.geometry,this}computeLineDistances(){let gt=this.geometry;if(gt.index===null){let _t=gt.attributes.position,xt=[0];for(let vt=1,yt=_t.count;vt<yt;vt++)ha.fromBufferAttribute(_t,vt-1),ua.fromBufferAttribute(_t,vt),xt[vt]=xt[vt-1],xt[vt]+=ha.distanceTo(ua);gt.setAttribute("lineDistance",new u(xt,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(gt,_t){let xt=this.geometry,vt=this.matrixWorld,yt=gt.params.Line.threshold,Mt=xt.drawRange;if(xt.boundingSphere===null)xt.computeBoundingSphere();if(ra.copy(xt.boundingSphere),ra.applyMatrix4(vt),ra.radius+=yt,gt.ray.intersectsSphere(ra)===!1)return;Jl.copy(vt).invert(),yr.copy(gt.ray).applyMatrix4(Jl);let St=yt/((this.scale.x+this.scale.y+this.scale.z)/3),bt=St*St,Et=this.isLineSegments?2:1,Tt=xt.index,wt=xt.attributes.position;if(Tt!==null){let Rt=Math.max(0,Mt.start),Pt=Math.min(Tt.count,Mt.start+Mt.count);for(let Ut=Rt,Ft=Pt-1;Ut<Ft;Ut+=Et){let It=Tt.getX(Ut),Ct=Tt.getX(Ut+1),kt=aa(this,gt,yr,bt,It,Ct,Ut);if(kt)_t.push(kt)}if(this.isLineLoop){let Ut=Tt.getX(Pt-1),Ft=Tt.getX(Rt),It=aa(this,gt,yr,bt,Ut,Ft,Pt-1);if(It)_t.push(It)}}else{let Rt=Math.max(0,Mt.start),Pt=Math.min(wt.count,Mt.start+Mt.count);for(let Ut=Rt,Ft=Pt-1;Ut<Ft;Ut+=Et){let It=aa(this,gt,yr,bt,Ut,Ut+1,Ut);if(It)_t.push(It)}if(this.isLineLoop){let Ut=aa(this,gt,yr,bt,Pt-1,Rt,Pt-1);if(Ut)_t.push(Ut)}}}updateMorphTargets(){let _t=this.geometry.morphAttributes,xt=Object.keys(_t);if(xt.length>0){let vt=_t[xt[0]];if(vt!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let yt=0,Mt=vt.length;yt<Mt;yt++){let St=vt[yt].name||String(yt);this.morphTargetInfluences.push(0),this.morphTargetDictionary[St]=yt}}}}}function aa(gt,_t,xt,vt,yt,Mt,St){let bt=gt.geometry.attributes.position;if(ha.fromBufferAttribute(bt,yt),ua.fromBufferAttribute(bt,Mt),xt.distanceSqToSegment(ha,ua,oo,$l)>vt)return;oo.applyMatrix4(gt.matrixWorld);let Tt=_t.ray.origin.distanceTo(oo);if(Tt<_t.near||Tt>_t.far)return;return{distance:Tt,point:$l.clone().applyMatrix4(gt.matrixWorld),index:St,face:null,faceIndex:null,barycoord:null,object:gt}}var Kl=new e,Ql=new e;class nt extends Te{constructor(gt,_t){super(gt,_t);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let gt=this.geometry;if(gt.index===null){let _t=gt.attributes.position,xt=[];for(let vt=0,yt=_t.count;vt<yt;vt+=2)Kl.fromBufferAttribute(_t,vt),Ql.fromBufferAttribute(_t,vt+1),xt[vt]=vt===0?0:xt[vt-1],xt[vt+1]=xt[vt]+Kl.distanceTo(Ql);gt.setAttribute("lineDistance",new u(xt,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class it extends Te{constructor(gt,_t){super(gt,_t);this.isLineLoop=!0,this.type="LineLoop"}}class H extends B{constructor(gt){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new n(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(gt)}copy(gt){return super.copy(gt),this.color.copy(gt.color),this.map=gt.map,this.alphaMap=gt.alphaMap,this.size=gt.size,this.sizeAttenuation=gt.sizeAttenuation,this.fog=gt.fog,this}}var jl=new r,uo=new Rs,oa=new L,la=new e;class V extends h{constructor(gt=new m,_t=new H){super();this.isPoints=!0,this.type="Points",this.geometry=gt,this.material=_t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(gt,_t){return super.copy(gt,_t),this.material=Array.isArray(gt.material)?gt.material.slice():gt.material,this.geometry=gt.geometry,this}raycast(gt,_t){let xt=this.geometry,vt=this.matrixWorld,yt=gt.params.Points.threshold,Mt=xt.drawRange;if(xt.boundingSphere===null)xt.computeBoundingSphere();if(oa.copy(xt.boundingSphere),oa.applyMatrix4(vt),oa.radius+=yt,gt.ray.intersectsSphere(oa)===!1)return;jl.copy(vt).invert(),uo.copy(gt.ray).applyMatrix4(jl);let St=yt/((this.scale.x+this.scale.y+this.scale.z)/3),bt=St*St,Et=xt.index,At=xt.attributes.position;if(Et!==null){let wt=Math.max(0,Mt.start),Rt=Math.min(Et.count,Mt.start+Mt.count);for(let Pt=wt,Ut=Rt;Pt<Ut;Pt++){let Ft=Et.getX(Pt);la.fromBufferAttribute(At,Ft),tc(la,Ft,bt,vt,gt,_t,this)}}else{let wt=Math.max(0,Mt.start),Rt=Math.min(At.count,Mt.start+Mt.count);for(let Pt=wt,Ut=Rt;Pt<Ut;Pt++)la.fromBufferAttribute(At,Pt),tc(la,Pt,bt,vt,gt,_t,this)}}updateMorphTargets(){let _t=this.geometry.morphAttributes,xt=Object.keys(_t);if(xt.length>0){let vt=_t[xt[0]];if(vt!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let yt=0,Mt=vt.length;yt<Mt;yt++){let St=vt[yt].name||String(yt);this.morphTargetInfluences.push(0),this.morphTargetDictionary[St]=yt}}}}}function tc(gt,_t,xt,vt,yt,Mt,St){let bt=uo.distanceSqToPoint(gt);if(bt<xt){let Et=new e;uo.closestPointToPoint(gt,Et),Et.applyMatrix4(vt);let Tt=yt.ray.origin.distanceTo(Et);if(Tt<yt.near||Tt>yt.far)return;Mt.push({distance:Tt,distanceToRay:Math.sqrt(bt),point:Et,index:_t,face:null,faceIndex:null,barycoord:null,object:St})}}class ye extends b{constructor(gt,_t,xt,vt,yt,Mt,St,bt,Et,Tt,At,wt){super(null,Mt,St,bt,Et,Tt,vt,yt,At,wt);this.isCompressedTexture=!0,this.image={width:_t,height:xt},this.mipmaps=gt,this.flipY=!1,this.generateMipmaps=!1}}class st extends ye{constructor(gt,_t,xt,vt,yt,Mt){super(gt,_t,xt,yt,Mt);this.isCompressedArrayTexture=!0,this.image.depth=vt,this.wrapR=1001,this.layerUpdates=new Set}addLayerUpdate(gt){this.layerUpdates.add(gt)}clearLayerUpdates(){this.layerUpdates.clear()}}class rt extends ye{constructor(gt,_t,xt){super(void 0,gt[0].width,gt[0].height,_t,xt,301);this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=gt}}class I extends b{constructor(gt,_t,xt,vt,yt,Mt,St,bt,Et){super(gt,_t,xt,vt,yt,Mt,St,bt,Et);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Aa extends b{constructor(gt,_t,xt=1014,vt,yt,Mt,St=1003,bt=1003,Et,Tt=1026,At=1){if(Tt!==1026&&Tt!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let wt={width:gt,height:_t,depth:At};super(wt,vt,yt,Mt,St,bt,Tt,xt,Et);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(gt){return super.copy(gt),this.source=new Cr(Object.assign({},gt.image)),this.compareFunction=gt.compareFunction,this}toJSON(gt){let _t=super.toJSON(gt);if(this.compareFunction!==null)_t.compareFunction=this.compareFunction;return _t}}class wa extends b{constructor(gt=null){super();this.sourceTexture=gt,this.isExternalTexture=!0}copy(gt){return super.copy(gt),this.sourceTexture=gt.sourceTexture,this}}class F extends m{constructor(gt=1,_t=32,xt=0,vt=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:gt,segments:_t,thetaStart:xt,thetaLength:vt},_t=Math.max(3,_t);let yt=[],Mt=[],St=[],bt=[],Et=new e,Tt=new i;Mt.push(0,0,0),St.push(0,0,1),bt.push(0.5,0.5);for(let At=0,wt=3;At<=_t;At++,wt+=3){let Rt=xt+At/_t*vt;Et.x=gt*Math.cos(Rt),Et.y=gt*Math.sin(Rt),Mt.push(Et.x,Et.y,Et.z),St.push(0,0,1),Tt.x=(Mt[wt]/gt+1)/2,Tt.y=(Mt[wt+1]/gt+1)/2,bt.push(Tt.x,Tt.y)}for(let At=1;At<=_t;At++)yt.push(At,At+1,0);this.setIndex(yt),this.setAttribute("position",new u(Mt,3)),this.setAttribute("normal",new u(St,3)),this.setAttribute("uv",new u(bt,2))}copy(gt){return super.copy(gt),this.parameters=Object.assign({},gt.parameters),this}static fromJSON(gt){return new F(gt.radius,gt.segments,gt.thetaStart,gt.thetaLength)}}class f extends m{constructor(gt=1,_t=1,xt=1,vt=32,yt=1,Mt=!1,St=0,bt=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:gt,radiusBottom:_t,height:xt,radialSegments:vt,heightSegments:yt,openEnded:Mt,thetaStart:St,thetaLength:bt};let Et=this;vt=Math.floor(vt),yt=Math.floor(yt);let Tt=[],At=[],wt=[],Rt=[],Pt=0,Ut=[],Ft=xt/2,It=0;if(Ct(),Mt===!1){if(gt>0)kt(!0);if(_t>0)kt(!1)}this.setIndex(Tt),this.setAttribute("position",new u(At,3)),this.setAttribute("normal",new u(wt,3)),this.setAttribute("uv",new u(Rt,2));function Ct(){let Nt=new e,Ht=new e,Yt=0,Gt=(_t-gt)/xt;for(let Vt=0;Vt<=yt;Vt++){let Kt=[],Ot=Vt/yt,Bt=Ot*(_t-gt)+gt;for(let Wt=0;Wt<=vt;Wt++){let en=Wt/vt,rn=en*bt+St,tn=Math.sin(rn),hn=Math.cos(rn);Ht.x=Bt*tn,Ht.y=-Ot*xt+Ft,Ht.z=Bt*hn,At.push(Ht.x,Ht.y,Ht.z),Nt.set(tn,Gt,hn).normalize(),wt.push(Nt.x,Nt.y,Nt.z),Rt.push(en,1-Ot),Kt.push(Pt++)}Ut.push(Kt)}for(let Vt=0;Vt<vt;Vt++)for(let Kt=0;Kt<yt;Kt++){let Ot=Ut[Kt][Vt],Bt=Ut[Kt+1][Vt],Wt=Ut[Kt+1][Vt+1],en=Ut[Kt][Vt+1];if(gt>0||Kt!==0)Tt.push(Ot,Bt,en),Yt+=3;if(_t>0||Kt!==yt-1)Tt.push(Bt,Wt,en),Yt+=3}Et.addGroup(It,Yt,0),It+=Yt}function kt(Nt){let Ht=Pt,Yt=new i,Gt=new e,Vt=0,Kt=Nt===!0?gt:_t,Ot=Nt===!0?1:-1;for(let Wt=1;Wt<=vt;Wt++)At.push(0,Ft*Ot,0),wt.push(0,Ot,0),Rt.push(0.5,0.5),Pt++;let Bt=Pt;for(let Wt=0;Wt<=vt;Wt++){let rn=Wt/vt*bt+St,tn=Math.cos(rn),hn=Math.sin(rn);Gt.x=Kt*hn,Gt.y=Ft*Ot,Gt.z=Kt*tn,At.push(Gt.x,Gt.y,Gt.z),wt.push(0,Ot,0),Yt.x=tn*0.5+0.5,Yt.y=hn*0.5*Ot+0.5,Rt.push(Yt.x,Yt.y),Pt++}for(let Wt=0;Wt<vt;Wt++){let en=Ht+Wt,rn=Bt+Wt;if(Nt===!0)Tt.push(rn,rn+1,en);else Tt.push(rn+1,rn,en);Vt+=3}Et.addGroup(It,Vt,Nt===!0?1:2),It+=Vt}}copy(gt){return super.copy(gt),this.parameters=Object.assign({},gt.parameters),this}static fromJSON(gt){return new f(gt.radiusTop,gt.radiusBottom,gt.height,gt.radialSegments,gt.heightSegments,gt.openEnded,gt.thetaStart,gt.thetaLength)}}class W extends f{constructor(gt=1,_t=1,xt=32,vt=1,yt=!1,Mt=0,St=Math.PI*2){super(0,gt,_t,xt,vt,yt,Mt,St);this.type="ConeGeometry",this.parameters={radius:gt,height:_t,radialSegments:xt,heightSegments:vt,openEnded:yt,thetaStart:Mt,thetaLength:St}}static fromJSON(gt){return new W(gt.radius,gt.height,gt.radialSegments,gt.heightSegments,gt.openEnded,gt.thetaStart,gt.thetaLength)}}class Ra extends m{constructor(gt=[],_t=[],xt=1,vt=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:gt,indices:_t,radius:xt,detail:vt};let yt=[],Mt=[];if(St(vt),Et(xt),Tt(),this.setAttribute("position",new u(yt,3)),this.setAttribute("normal",new u(yt.slice(),3)),this.setAttribute("uv",new u(Mt,2)),vt===0)this.computeVertexNormals();else this.normalizeNormals();function St(Ct){let kt=new e,Nt=new e,Ht=new e;for(let Yt=0;Yt<_t.length;Yt+=3)Rt(_t[Yt+0],kt),Rt(_t[Yt+1],Nt),Rt(_t[Yt+2],Ht),bt(kt,Nt,Ht,Ct)}function bt(Ct,kt,Nt,Ht){let Yt=Ht+1,Gt=[];for(let Vt=0;Vt<=Yt;Vt++){Gt[Vt]=[];let Kt=Ct.clone().lerp(Nt,Vt/Yt),Ot=kt.clone().lerp(Nt,Vt/Yt),Bt=Yt-Vt;for(let Wt=0;Wt<=Bt;Wt++)if(Wt===0&&Vt===Yt)Gt[Vt][Wt]=Kt;else Gt[Vt][Wt]=Kt.clone().lerp(Ot,Wt/Bt)}for(let Vt=0;Vt<Yt;Vt++)for(let Kt=0;Kt<2*(Yt-Vt)-1;Kt++){let Ot=Math.floor(Kt/2);if(Kt%2===0)wt(Gt[Vt][Ot+1]),wt(Gt[Vt+1][Ot]),wt(Gt[Vt][Ot]);else wt(Gt[Vt][Ot+1]),wt(Gt[Vt+1][Ot+1]),wt(Gt[Vt+1][Ot])}}function Et(Ct){let kt=new e;for(let Nt=0;Nt<yt.length;Nt+=3)kt.x=yt[Nt+0],kt.y=yt[Nt+1],kt.z=yt[Nt+2],kt.normalize().multiplyScalar(Ct),yt[Nt+0]=kt.x,yt[Nt+1]=kt.y,yt[Nt+2]=kt.z}function Tt(){let Ct=new e;for(let kt=0;kt<yt.length;kt+=3){Ct.x=yt[kt+0],Ct.y=yt[kt+1],Ct.z=yt[kt+2];let Nt=Ft(Ct)/2/Math.PI+0.5,Ht=It(Ct)/Math.PI+0.5;Mt.push(Nt,1-Ht)}Pt(),At()}function At(){for(let Ct=0;Ct<Mt.length;Ct+=6){let kt=Mt[Ct+0],Nt=Mt[Ct+2],Ht=Mt[Ct+4],Yt=Math.max(kt,Nt,Ht),Gt=Math.min(kt,Nt,Ht);if(Yt>0.9&&Gt<0.1){if(kt<0.2)Mt[Ct+0]+=1;if(Nt<0.2)Mt[Ct+2]+=1;if(Ht<0.2)Mt[Ct+4]+=1}}}function wt(Ct){yt.push(Ct.x,Ct.y,Ct.z)}function Rt(Ct,kt){let Nt=Ct*3;kt.x=gt[Nt+0],kt.y=gt[Nt+1],kt.z=gt[Nt+2]}function Pt(){let Ct=new e,kt=new e,Nt=new e,Ht=new e,Yt=new i,Gt=new i,Vt=new i;for(let Kt=0,Ot=0;Kt<yt.length;Kt+=9,Ot+=6){Ct.set(yt[Kt+0],yt[Kt+1],yt[Kt+2]),kt.set(yt[Kt+3],yt[Kt+4],yt[Kt+5]),Nt.set(yt[Kt+6],yt[Kt+7],yt[Kt+8]),Yt.set(Mt[Ot+0],Mt[Ot+1]),Gt.set(Mt[Ot+2],Mt[Ot+3]),Vt.set(Mt[Ot+4],Mt[Ot+5]),Ht.copy(Ct).add(kt).add(Nt).divideScalar(3);let Bt=Ft(Ht);Ut(Yt,Ot+0,Ct,Bt),Ut(Gt,Ot+2,kt,Bt),Ut(Vt,Ot+4,Nt,Bt)}}function Ut(Ct,kt,Nt,Ht){if(Ht<0&&Ct.x===1)Mt[kt]=Ct.x-1;if(Nt.x===0&&Nt.z===0)Mt[kt]=Ht/2/Math.PI+0.5}function Ft(Ct){return Math.atan2(Ct.z,-Ct.x)}function It(Ct){return Math.atan2(-Ct.y,Math.sqrt(Ct.x*Ct.x+Ct.z*Ct.z))}}copy(gt){return super.copy(gt),this.parameters=Object.assign({},gt.parameters),this}static fromJSON(gt){return new Ra(gt.vertices,gt.indices,gt.radius,gt.details)}}class Ye extends Ra{constructor(gt=1,_t=0){let xt=(1+Math.sqrt(5))/2,vt=1/xt,yt=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-vt,-xt,0,-vt,xt,0,vt,-xt,0,vt,xt,-vt,-xt,0,-vt,xt,0,vt,-xt,0,vt,xt,0,-xt,0,-vt,xt,0,-vt,-xt,0,vt,xt,0,vt],Mt=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(yt,Mt,gt,_t);this.type="DodecahedronGeometry",this.parameters={radius:gt,detail:_t}}static fromJSON(gt){return new Ye(gt.radius,gt.detail)}}class A extends m{constructor(gt=1,_t=1,xt=1,vt=1){super();this.type="PlaneGeometry",this.parameters={width:gt,height:_t,widthSegments:xt,heightSegments:vt};let yt=gt/2,Mt=_t/2,St=Math.floor(xt),bt=Math.floor(vt),Et=St+1,Tt=bt+1,At=gt/St,wt=_t/bt,Rt=[],Pt=[],Ut=[],Ft=[];for(let It=0;It<Tt;It++){let Ct=It*wt-Mt;for(let kt=0;kt<Et;kt++){let Nt=kt*At-yt;Pt.push(Nt,-Ct,0),Ut.push(0,0,1),Ft.push(kt/St),Ft.push(1-It/bt)}}for(let It=0;It<bt;It++)for(let Ct=0;Ct<St;Ct++){let kt=Ct+Et*It,Nt=Ct+Et*(It+1),Ht=Ct+1+Et*(It+1),Yt=Ct+1+Et*It;Rt.push(kt,Nt,Yt),Rt.push(Nt,Ht,Yt)}this.setIndex(Rt),this.setAttribute("position",new u(Pt,3)),this.setAttribute("normal",new u(Ut,3)),this.setAttribute("uv",new u(Ft,2))}copy(gt){return super.copy(gt),this.parameters=Object.assign({},gt.parameters),this}static fromJSON(gt){return new A(gt.width,gt.height,gt.widthSegments,gt.heightSegments)}}class y extends m{constructor(gt=1,_t=32,xt=16,vt=0,yt=Math.PI*2,Mt=0,St=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:gt,widthSegments:_t,heightSegments:xt,phiStart:vt,phiLength:yt,thetaStart:Mt,thetaLength:St},_t=Math.max(3,Math.floor(_t)),xt=Math.max(2,Math.floor(xt));let bt=Math.min(Mt+St,Math.PI),Et=0,Tt=[],At=new e,wt=new e,Rt=[],Pt=[],Ut=[],Ft=[];for(let It=0;It<=xt;It++){let Ct=[],kt=It/xt,Nt=0;if(It===0&&Mt===0)Nt=0.5/_t;else if(It===xt&&bt===Math.PI)Nt=-0.5/_t;for(let Ht=0;Ht<=_t;Ht++){let Yt=Ht/_t;At.x=-gt*Math.cos(vt+Yt*yt)*Math.sin(Mt+kt*St),At.y=gt*Math.cos(Mt+kt*St),At.z=gt*Math.sin(vt+Yt*yt)*Math.sin(Mt+kt*St),Pt.push(At.x,At.y,At.z),wt.copy(At).normalize(),Ut.push(wt.x,wt.y,wt.z),Ft.push(Yt+Nt,1-kt),Ct.push(Et++)}Tt.push(Ct)}for(let It=0;It<xt;It++)for(let Ct=0;Ct<_t;Ct++){let kt=Tt[It][Ct+1],Nt=Tt[It][Ct],Ht=Tt[It+1][Ct],Yt=Tt[It+1][Ct+1];if(It!==0||Mt>0)Rt.push(kt,Nt,Yt);if(It!==xt-1||bt<Math.PI)Rt.push(Nt,Ht,Yt)}this.setIndex(Rt),this.setAttribute("position",new u(Pt,3)),this.setAttribute("normal",new u(Ut,3)),this.setAttribute("uv",new u(Ft,2))}copy(gt){return super.copy(gt),this.parameters=Object.assign({},gt.parameters),this}static fromJSON(gt){return new y(gt.radius,gt.widthSegments,gt.heightSegments,gt.phiStart,gt.phiLength,gt.thetaStart,gt.thetaLength)}}class R extends m{constructor(gt=1,_t=0.4,xt=12,vt=48,yt=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:gt,tube:_t,radialSegments:xt,tubularSegments:vt,arc:yt},xt=Math.floor(xt),vt=Math.floor(vt);let Mt=[],St=[],bt=[],Et=[],Tt=new e,At=new e,wt=new e;for(let Rt=0;Rt<=xt;Rt++)for(let Pt=0;Pt<=vt;Pt++){let Ut=Pt/vt*yt,Ft=Rt/xt*Math.PI*2;At.x=(gt+_t*Math.cos(Ft))*Math.cos(Ut),At.y=(gt+_t*Math.cos(Ft))*Math.sin(Ut),At.z=_t*Math.sin(Ft),St.push(At.x,At.y,At.z),Tt.x=gt*Math.cos(Ut),Tt.y=gt*Math.sin(Ut),wt.subVectors(At,Tt).normalize(),bt.push(wt.x,wt.y,wt.z),Et.push(Pt/vt),Et.push(Rt/xt)}for(let Rt=1;Rt<=xt;Rt++)for(let Pt=1;Pt<=vt;Pt++){let Ut=(vt+1)*Rt+Pt-1,Ft=(vt+1)*(Rt-1)+Pt-1,It=(vt+1)*(Rt-1)+Pt,Ct=(vt+1)*Rt+Pt;Mt.push(Ut,Ft,Ct),Mt.push(Ft,It,Ct)}this.setIndex(Mt),this.setAttribute("position",new u(St,3)),this.setAttribute("normal",new u(bt,3)),this.setAttribute("uv",new u(Et,2))}copy(gt){return super.copy(gt),this.parameters=Object.assign({},gt.parameters),this}static fromJSON(gt){return new R(gt.radius,gt.tube,gt.radialSegments,gt.tubularSegments,gt.arc)}}class p extends B{constructor(gt){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new n(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new n(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new i(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(gt)}copy(gt){return super.copy(gt),this.defines={STANDARD:""},this.color.copy(gt.color),this.roughness=gt.roughness,this.metalness=gt.metalness,this.map=gt.map,this.lightMap=gt.lightMap,this.lightMapIntensity=gt.lightMapIntensity,this.aoMap=gt.aoMap,this.aoMapIntensity=gt.aoMapIntensity,this.emissive.copy(gt.emissive),this.emissiveMap=gt.emissiveMap,this.emissiveIntensity=gt.emissiveIntensity,this.bumpMap=gt.bumpMap,this.bumpScale=gt.bumpScale,this.normalMap=gt.normalMap,this.normalMapType=gt.normalMapType,this.normalScale.copy(gt.normalScale),this.displacementMap=gt.displacementMap,this.displacementScale=gt.displacementScale,this.displacementBias=gt.displacementBias,this.roughnessMap=gt.roughnessMap,this.metalnessMap=gt.metalnessMap,this.alphaMap=gt.alphaMap,this.envMap=gt.envMap,this.envMapRotation.copy(gt.envMapRotation),this.envMapIntensity=gt.envMapIntensity,this.wireframe=gt.wireframe,this.wireframeLinewidth=gt.wireframeLinewidth,this.wireframeLinecap=gt.wireframeLinecap,this.wireframeLinejoin=gt.wireframeLinejoin,this.flatShading=gt.flatShading,this.fog=gt.fog,this}}class M extends p{constructor(gt){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new i(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return jn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(_t){this.ior=(1+0.4*_t)/(1-0.4*_t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new n(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new n(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new n(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(gt)}get anisotropy(){return this._anisotropy}set anisotropy(gt){if(this._anisotropy>0!==gt>0)this.version++;this._anisotropy=gt}get clearcoat(){return this._clearcoat}set clearcoat(gt){if(this._clearcoat>0!==gt>0)this.version++;this._clearcoat=gt}get iridescence(){return this._iridescence}set iridescence(gt){if(this._iridescence>0!==gt>0)this.version++;this._iridescence=gt}get dispersion(){return this._dispersion}set dispersion(gt){if(this._dispersion>0!==gt>0)this.version++;this._dispersion=gt}get sheen(){return this._sheen}set sheen(gt){if(this._sheen>0!==gt>0)this.version++;this._sheen=gt}get transmission(){return this._transmission}set transmission(gt){if(this._transmission>0!==gt>0)this.version++;this._transmission=gt}copy(gt){return super.copy(gt),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=gt.anisotropy,this.anisotropyRotation=gt.anisotropyRotation,this.anisotropyMap=gt.anisotropyMap,this.clearcoat=gt.clearcoat,this.clearcoatMap=gt.clearcoatMap,this.clearcoatRoughness=gt.clearcoatRoughness,this.clearcoatRoughnessMap=gt.clearcoatRoughnessMap,this.clearcoatNormalMap=gt.clearcoatNormalMap,this.clearcoatNormalScale.copy(gt.clearcoatNormalScale),this.dispersion=gt.dispersion,this.ior=gt.ior,this.iridescence=gt.iridescence,this.iridescenceMap=gt.iridescenceMap,this.iridescenceIOR=gt.iridescenceIOR,this.iridescenceThicknessRange=[...gt.iridescenceThicknessRange],this.iridescenceThicknessMap=gt.iridescenceThicknessMap,this.sheen=gt.sheen,this.sheenColor.copy(gt.sheenColor),this.sheenColorMap=gt.sheenColorMap,this.sheenRoughness=gt.sheenRoughness,this.sheenRoughnessMap=gt.sheenRoughnessMap,this.transmission=gt.transmission,this.transmissionMap=gt.transmissionMap,this.thickness=gt.thickness,this.thicknessMap=gt.thicknessMap,this.attenuationDistance=gt.attenuationDistance,this.attenuationColor.copy(gt.attenuationColor),this.specularIntensity=gt.specularIntensity,this.specularIntensityMap=gt.specularIntensityMap,this.specularColor.copy(gt.specularColor),this.specularColorMap=gt.specularColorMap,this}}class $o extends B{constructor(gt){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(gt)}copy(gt){return super.copy(gt),this.depthPacking=gt.depthPacking,this.map=gt.map,this.alphaMap=gt.alphaMap,this.displacementMap=gt.displacementMap,this.displacementScale=gt.displacementScale,this.displacementBias=gt.displacementBias,this.wireframe=gt.wireframe,this.wireframeLinewidth=gt.wireframeLinewidth,this}}class Ko extends B{constructor(gt){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(gt)}copy(gt){return super.copy(gt),this.map=gt.map,this.alphaMap=gt.alphaMap,this.displacementMap=gt.displacementMap,this.displacementScale=gt.displacementScale,this.displacementBias=gt.displacementBias,this}}function ca(gt,_t){if(!gt||gt.constructor===_t)return gt;if(typeof _t.BYTES_PER_ELEMENT==="number")return new _t(gt);return Array.prototype.slice.call(gt)}function Hu(gt){return ArrayBuffer.isView(gt)&&!(gt instanceof DataView)}function Gu(gt){function _t(yt,Mt){return gt[yt]-gt[Mt]}let xt=gt.length,vt=Array(xt);for(let yt=0;yt!==xt;++yt)vt[yt]=yt;return vt.sort(_t),vt}function ec(gt,_t,xt){let vt=gt.length,yt=new gt.constructor(vt);for(let Mt=0,St=0;St!==vt;++Mt){let bt=xt[Mt]*_t;for(let Et=0;Et!==_t;++Et)yt[St++]=gt[bt+Et]}return yt}function sh(gt,_t,xt,vt){let yt=1,Mt=gt[0];while(Mt!==void 0&&Mt[vt]===void 0)Mt=gt[yt++];if(Mt===void 0)return;let St=Mt[vt];if(St===void 0)return;if(Array.isArray(St))do{if(St=Mt[vt],St!==void 0)_t.push(Mt.time),xt.push(...St);Mt=gt[yt++]}while(Mt!==void 0);else if(St.toArray!==void 0)do{if(St=Mt[vt],St!==void 0)_t.push(Mt.time),St.toArray(xt,xt.length);Mt=gt[yt++]}while(Mt!==void 0);else do{if(St=Mt[vt],St!==void 0)_t.push(Mt.time),xt.push(St);Mt=gt[yt++]}while(Mt!==void 0)}class re{constructor(gt,_t,xt,vt){this.parameterPositions=gt,this._cachedIndex=0,this.resultBuffer=vt!==void 0?vt:new _t.constructor(xt),this.sampleValues=_t,this.valueSize=xt,this.settings=null,this.DefaultSettings_={}}evaluate(gt){let _t=this.parameterPositions,xt=this._cachedIndex,vt=_t[xt],yt=_t[xt-1];n:{t:{let Mt;e:{i:if(!(gt<vt)){for(let St=xt+2;;){if(vt===void 0){if(gt<yt)break i;return xt=_t.length,this._cachedIndex=xt,this.copySampleValue_(xt-1)}if(xt===St)break;if(yt=vt,vt=_t[++xt],gt<vt)break t}Mt=_t.length;break e}if(!(gt>=yt)){let St=_t[1];if(gt<St)xt=2,yt=St;for(let bt=xt-2;;){if(yt===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(xt===bt)break;if(vt=yt,yt=_t[--xt-1],gt>=yt)break t}Mt=xt,xt=0;break e}break n}while(xt<Mt){let St=xt+Mt>>>1;if(gt<_t[St])Mt=St;else xt=St+1}if(vt=_t[xt],yt=_t[xt-1],yt===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(vt===void 0)return xt=_t.length,this._cachedIndex=xt,this.copySampleValue_(xt-1)}this._cachedIndex=xt,this.intervalChanged_(xt,yt,vt)}return this.interpolate_(xt,yt,gt,vt)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(gt){let _t=this.resultBuffer,xt=this.sampleValues,vt=this.valueSize,yt=gt*vt;for(let Mt=0;Mt!==vt;++Mt)_t[Mt]=xt[yt+Mt];return _t}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class Qo extends re{constructor(gt,_t,xt,vt){super(gt,_t,xt,vt);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(gt,_t,xt){let vt=this.parameterPositions,yt=gt-2,Mt=gt+1,St=vt[yt],bt=vt[Mt];if(St===void 0)switch(this.getSettings_().endingStart){case 2401:yt=gt,St=2*_t-xt;break;case 2402:yt=vt.length-2,St=_t+vt[yt]-vt[yt+1];break;default:yt=gt,St=xt}if(bt===void 0)switch(this.getSettings_().endingEnd){case 2401:Mt=gt,bt=2*xt-_t;break;case 2402:Mt=1,bt=xt+vt[1]-vt[0];break;default:Mt=gt-1,bt=_t}let Et=(xt-_t)*0.5,Tt=this.valueSize;this._weightPrev=Et/(_t-St),this._weightNext=Et/(bt-xt),this._offsetPrev=yt*Tt,this._offsetNext=Mt*Tt}interpolate_(gt,_t,xt,vt){let yt=this.resultBuffer,Mt=this.sampleValues,St=this.valueSize,bt=gt*St,Et=bt-St,Tt=this._offsetPrev,At=this._offsetNext,wt=this._weightPrev,Rt=this._weightNext,Pt=(xt-_t)/(vt-_t),Ut=Pt*Pt,Ft=Ut*Pt,It=-wt*Ft+2*wt*Ut-wt*Pt,Ct=(1+wt)*Ft+(-1.5-2*wt)*Ut+(-0.5+wt)*Pt+1,kt=(-1-Rt)*Ft+(1.5+Rt)*Ut+0.5*Pt,Nt=Rt*Ft-Rt*Ut;for(let Ht=0;Ht!==St;++Ht)yt[Ht]=It*Mt[Tt+Ht]+Ct*Mt[Et+Ht]+kt*Mt[bt+Ht]+Nt*Mt[At+Ht];return yt}}class jo extends re{constructor(gt,_t,xt,vt){super(gt,_t,xt,vt)}interpolate_(gt,_t,xt,vt){let yt=this.resultBuffer,Mt=this.sampleValues,St=this.valueSize,bt=gt*St,Et=bt-St,Tt=(xt-_t)/(vt-_t),At=1-Tt;for(let wt=0;wt!==St;++wt)yt[wt]=Mt[Et+wt]*At+Mt[bt+wt]*Tt;return yt}}class tl extends re{constructor(gt,_t,xt,vt){super(gt,_t,xt,vt)}interpolate_(gt){return this.copySampleValue_(gt-1)}}class Oi{constructor(gt,_t,xt,vt){if(gt===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(_t===void 0||_t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+gt);this.name=gt,this.times=ca(_t,this.TimeBufferType),this.values=ca(xt,this.ValueBufferType),this.setInterpolation(vt||this.DefaultInterpolation)}static toJSON(gt){let _t=gt.constructor,xt;if(_t.toJSON!==this.toJSON)xt=_t.toJSON(gt);else{xt={name:gt.name,times:ca(gt.times,Array),values:ca(gt.values,Array)};let vt=gt.getInterpolation();if(vt!==gt.DefaultInterpolation)xt.interpolation=vt}return xt.type=gt.ValueTypeName,xt}InterpolantFactoryMethodDiscrete(gt){return new tl(this.times,this.values,this.getValueSize(),gt)}InterpolantFactoryMethodLinear(gt){return new jo(this.times,this.values,this.getValueSize(),gt)}InterpolantFactoryMethodSmooth(gt){return new Qo(this.times,this.values,this.getValueSize(),gt)}setInterpolation(gt){let _t;switch(gt){case 2300:_t=this.InterpolantFactoryMethodDiscrete;break;case 2301:_t=this.InterpolantFactoryMethodLinear;break;case 2302:_t=this.InterpolantFactoryMethodSmooth;break}if(_t===void 0){let xt="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(gt!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(xt);return console.warn("THREE.KeyframeTrack:",xt),this}return this.createInterpolant=_t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(gt){if(gt!==0){let _t=this.times;for(let xt=0,vt=_t.length;xt!==vt;++xt)_t[xt]+=gt}return this}scale(gt){if(gt!==1){let _t=this.times;for(let xt=0,vt=_t.length;xt!==vt;++xt)_t[xt]*=gt}return this}trim(gt,_t){let xt=this.times,vt=xt.length,yt=0,Mt=vt-1;while(yt!==vt&&xt[yt]<gt)++yt;while(Mt!==-1&&xt[Mt]>_t)--Mt;if(++Mt,yt!==0||Mt!==vt){if(yt>=Mt)Mt=Math.max(Mt,1),yt=Mt-1;let St=this.getValueSize();this.times=xt.slice(yt,Mt),this.values=this.values.slice(yt*St,Mt*St)}return this}validate(){let gt=!0,_t=this.getValueSize();if(_t-Math.floor(_t)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),gt=!1;let xt=this.times,vt=this.values,yt=xt.length;if(yt===0)console.error("THREE.KeyframeTrack: Track is empty.",this),gt=!1;let Mt=null;for(let St=0;St!==yt;St++){let bt=xt[St];if(typeof bt==="number"&&isNaN(bt)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,St,bt),gt=!1;break}if(Mt!==null&&Mt>bt){console.error("THREE.KeyframeTrack: Out of order keys.",this,St,bt,Mt),gt=!1;break}Mt=bt}if(vt!==void 0){if(Hu(vt))for(let St=0,bt=vt.length;St!==bt;++St){let Et=vt[St];if(isNaN(Et)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,St,Et),gt=!1;break}}}return gt}optimize(){let gt=this.times.slice(),_t=this.values.slice(),xt=this.getValueSize(),vt=this.getInterpolation()===2302,yt=gt.length-1,Mt=1;for(let St=1;St<yt;++St){let bt=!1,Et=gt[St],Tt=gt[St+1];if(Et!==Tt&&(St!==1||Et!==gt[0]))if(!vt){let At=St*xt,wt=At-xt,Rt=At+xt;for(let Pt=0;Pt!==xt;++Pt){let Ut=_t[At+Pt];if(Ut!==_t[wt+Pt]||Ut!==_t[Rt+Pt]){bt=!0;break}}}else bt=!0;if(bt){if(St!==Mt){gt[Mt]=gt[St];let At=St*xt,wt=Mt*xt;for(let Rt=0;Rt!==xt;++Rt)_t[wt+Rt]=_t[At+Rt]}++Mt}}if(yt>0){gt[Mt]=gt[yt];for(let St=yt*xt,bt=Mt*xt,Et=0;Et!==xt;++Et)_t[bt+Et]=_t[St+Et];++Mt}if(Mt!==gt.length)this.times=gt.slice(0,Mt),this.values=_t.slice(0,Mt*xt);else this.times=gt,this.values=_t;return this}clone(){let gt=this.times.slice(),_t=this.values.slice(),vt=new this.constructor(this.name,gt,_t);return vt.createInterpolant=this.createInterpolant,vt}}Oi.prototype.ValueTypeName="";Oi.prototype.TimeBufferType=Float32Array;Oi.prototype.ValueBufferType=Float32Array;Oi.prototype.DefaultInterpolation=2301;class xs extends Oi{constructor(gt,_t,xt){super(gt,_t,xt)}}xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=2300;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;class Ca extends Oi{constructor(gt,_t,xt,vt){super(gt,_t,xt,vt)}}Ca.prototype.ValueTypeName="color";class K extends Oi{constructor(gt,_t,xt,vt){super(gt,_t,xt,vt)}}K.prototype.ValueTypeName="number";class el extends re{constructor(gt,_t,xt,vt){super(gt,_t,xt,vt)}interpolate_(gt,_t,xt,vt){let yt=this.resultBuffer,Mt=this.sampleValues,St=this.valueSize,bt=(xt-_t)/(vt-_t),Et=gt*St;for(let Tt=Et+St;Et!==Tt;Et+=4)U.slerpFlat(yt,0,Mt,Et-St,Mt,Et,bt);return yt}}class X extends Oi{constructor(gt,_t,xt,vt){super(gt,_t,xt,vt)}InterpolantFactoryMethodLinear(gt){return new el(this.times,this.values,this.getValueSize(),gt)}}X.prototype.ValueTypeName="quaternion";X.prototype.InterpolantFactoryMethodSmooth=void 0;class vs extends Oi{constructor(gt,_t,xt){super(gt,_t,xt)}}vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=2300;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;class Y extends Oi{constructor(gt,_t,xt,vt){super(gt,_t,xt,vt)}}Y.prototype.ValueTypeName="vector";class ot{constructor(gt="",_t=-1,xt=[],vt=2500){if(this.name=gt,this.tracks=xt,this.duration=_t,this.blendMode=vt,this.uuid=Xi(),this.userData={},this.duration<0)this.resetDuration()}static parse(gt){let _t=[],xt=gt.tracks,vt=1/(gt.fps||1);for(let Mt=0,St=xt.length;Mt!==St;++Mt)_t.push(Wu(xt[Mt]).scale(vt));let yt=new this(gt.name,gt.duration,_t,gt.blendMode);return yt.uuid=gt.uuid,yt.userData=JSON.parse(gt.userData||"{}"),yt}static toJSON(gt){let _t=[],xt=gt.tracks,vt={name:gt.name,duration:gt.duration,tracks:_t,uuid:gt.uuid,blendMode:gt.blendMode,userData:JSON.stringify(gt.userData)};for(let yt=0,Mt=xt.length;yt!==Mt;++yt)_t.push(Oi.toJSON(xt[yt]));return vt}static CreateFromMorphTargetSequence(gt,_t,xt,vt){let yt=_t.length,Mt=[];for(let St=0;St<yt;St++){let bt=[],Et=[];bt.push((St+yt-1)%yt,St,(St+1)%yt),Et.push(0,1,0);let Tt=Gu(bt);if(bt=ec(bt,1,Tt),Et=ec(Et,1,Tt),!vt&&bt[0]===0)bt.push(yt),Et.push(Et[0]);Mt.push(new K(".morphTargetInfluences["+_t[St].name+"]",bt,Et).scale(1/xt))}return new this(gt,-1,Mt)}static findByName(gt,_t){let xt=gt;if(!Array.isArray(gt)){let vt=gt;xt=vt.geometry&&vt.geometry.animations||vt.animations}for(let vt=0;vt<xt.length;vt++)if(xt[vt].name===_t)return xt[vt];return null}static CreateClipsFromMorphTargetSequences(gt,_t,xt){let vt={},yt=/^([\w-]*?)([\d]+)$/;for(let St=0,bt=gt.length;St<bt;St++){let Et=gt[St],Tt=Et.name.match(yt);if(Tt&&Tt.length>1){let At=Tt[1],wt=vt[At];if(!wt)vt[At]=wt=[];wt.push(Et)}}let Mt=[];for(let St in vt)Mt.push(this.CreateFromMorphTargetSequence(St,vt[St],_t,xt));return Mt}static parseAnimation(gt,_t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!gt)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let xt=function(At,wt,Rt,Pt,Ut){if(Rt.length!==0){let Ft=[],It=[];if(sh(Rt,Ft,It,Pt),Ft.length!==0)Ut.push(new At(wt,Ft,It))}},vt=[],yt=gt.name||"default",Mt=gt.fps||30,St=gt.blendMode,bt=gt.length||-1,Et=gt.hierarchy||[];for(let At=0;At<Et.length;At++){let wt=Et[At].keys;if(!wt||wt.length===0)continue;if(wt[0].morphTargets){let Rt={},Pt;for(Pt=0;Pt<wt.length;Pt++)if(wt[Pt].morphTargets)for(let Ut=0;Ut<wt[Pt].morphTargets.length;Ut++)Rt[wt[Pt].morphTargets[Ut]]=-1;for(let Ut in Rt){let Ft=[],It=[];for(let Ct=0;Ct!==wt[Pt].morphTargets.length;++Ct){let kt=wt[Pt];Ft.push(kt.time),It.push(kt.morphTarget===Ut?1:0)}vt.push(new K(".morphTargetInfluence["+Ut+"]",Ft,It))}bt=Rt.length*Mt}else{let Rt=".bones["+_t[At].name+"]";xt(Y,Rt+".position",wt,"pos",vt),xt(X,Rt+".quaternion",wt,"rot",vt),xt(Y,Rt+".scale",wt,"scl",vt)}}if(vt.length===0)return null;return new this(yt,bt,vt,St)}resetDuration(){let gt=this.tracks,_t=0;for(let xt=0,vt=gt.length;xt!==vt;++xt){let yt=this.tracks[xt];_t=Math.max(_t,yt.times[yt.times.length-1])}return this.duration=_t,this}trim(){for(let gt=0;gt<this.tracks.length;gt++)this.tracks[gt].trim(0,this.duration);return this}validate(){let gt=!0;for(let _t=0;_t<this.tracks.length;_t++)gt=gt&&this.tracks[_t].validate();return gt}optimize(){for(let gt=0;gt<this.tracks.length;gt++)this.tracks[gt].optimize();return this}clone(){let gt=[];for(let xt=0;xt<this.tracks.length;xt++)gt.push(this.tracks[xt].clone());let _t=new this.constructor(this.name,this.duration,gt,this.blendMode);return _t.userData=JSON.parse(JSON.stringify(this.userData)),_t}toJSON(){return this.constructor.toJSON(this)}}function Vu(gt){switch(gt.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return K;case"vector":case"vector2":case"vector3":case"vector4":return Y;case"color":return Ca;case"quaternion":return X;case"bool":case"boolean":return xs;case"string":return vs}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+gt)}function Wu(gt){if(gt.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let _t=Vu(gt.type);if(gt.times===void 0){let xt=[],vt=[];sh(gt.keys,xt,vt,"value"),gt.times=xt,gt.values=vt}if(_t.parse!==void 0)return _t.parse(gt);else return new _t(gt.name,gt.times,gt.values,gt.interpolation)}var Ji={enabled:!1,files:{},add:function(gt,_t){if(this.enabled===!1)return;this.files[gt]=_t},get:function(gt){if(this.enabled===!1)return;return this.files[gt]},remove:function(gt){delete this.files[gt]},clear:function(){this.files={}}};class nl{constructor(gt,_t,xt){let vt=this,yt=!1,Mt=0,St=0,bt=void 0,Et=[];this.onStart=void 0,this.onLoad=gt,this.onProgress=_t,this.onError=xt,this.abortController=new AbortController,this.itemStart=function(Tt){if(St++,yt===!1){if(vt.onStart!==void 0)vt.onStart(Tt,Mt,St)}yt=!0},this.itemEnd=function(Tt){if(Mt++,vt.onProgress!==void 0)vt.onProgress(Tt,Mt,St);if(Mt===St){if(yt=!1,vt.onLoad!==void 0)vt.onLoad()}},this.itemError=function(Tt){if(vt.onError!==void 0)vt.onError(Tt)},this.resolveURL=function(Tt){if(bt)return bt(Tt);return Tt},this.setURLModifier=function(Tt){return bt=Tt,this},this.addHandler=function(Tt,At){return Et.push(Tt,At),this},this.removeHandler=function(Tt){let At=Et.indexOf(Tt);if(At!==-1)Et.splice(At,2);return this},this.getHandler=function(Tt){for(let At=0,wt=Et.length;At<wt;At+=2){let Rt=Et[At],Pt=Et[At+1];if(Rt.global)Rt.lastIndex=0;if(Rt.test(Tt))return Pt}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}var rh=new nl;class N{constructor(gt){this.manager=gt!==void 0?gt:rh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(gt,_t){let xt=this;return new Promise(function(vt,yt){xt.load(gt,vt,_t,yt)})}parse(){}setCrossOrigin(gt){return this.crossOrigin=gt,this}setWithCredentials(gt){return this.withCredentials=gt,this}setPath(gt){return this.path=gt,this}setResourcePath(gt){return this.resourcePath=gt,this}setRequestHeader(gt){return this.requestHeader=gt,this}abort(){return this}}N.DEFAULT_MATERIAL_NAME="__DEFAULT";var ss={};class ah extends Error{constructor(gt,_t){super(gt);this.response=_t}}class Q extends N{constructor(gt){super(gt);this.mimeType="",this.responseType="",this._abortController=new AbortController}load(gt,_t,xt,vt){if(gt===void 0)gt="";if(this.path!==void 0)gt=this.path+gt;gt=this.manager.resolveURL(gt);let yt=Ji.get(`file:${gt}`);if(yt!==void 0)return this.manager.itemStart(gt),setTimeout(()=>{if(_t)_t(yt);this.manager.itemEnd(gt)},0),yt;if(ss[gt]!==void 0){ss[gt].push({onLoad:_t,onProgress:xt,onError:vt});return}ss[gt]=[],ss[gt].push({onLoad:_t,onProgress:xt,onError:vt});let Mt=new Request(gt,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),St=this.mimeType,bt=this.responseType;fetch(Mt).then((Et)=>{if(Et.status===200||Et.status===0){if(Et.status===0)console.warn("THREE.FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||Et.body===void 0||Et.body.getReader===void 0)return Et;let Tt=ss[gt],At=Et.body.getReader(),wt=Et.headers.get("X-File-Size")||Et.headers.get("Content-Length"),Rt=wt?parseInt(wt):0,Pt=Rt!==0,Ut=0,Ft=new ReadableStream({start(It){Ct();function Ct(){At.read().then(({done:kt,value:Nt})=>{if(kt)It.close();else{Ut+=Nt.byteLength;let Ht=new ProgressEvent("progress",{lengthComputable:Pt,loaded:Ut,total:Rt});for(let Yt=0,Gt=Tt.length;Yt<Gt;Yt++){let Vt=Tt[Yt];if(Vt.onProgress)Vt.onProgress(Ht)}It.enqueue(Nt),Ct()}},(kt)=>{It.error(kt)})}}});return new Response(Ft)}else throw new ah(`fetch for "${Et.url}" responded with ${Et.status}: ${Et.statusText}`,Et)}).then((Et)=>{switch(bt){case"arraybuffer":return Et.arrayBuffer();case"blob":return Et.blob();case"document":return Et.text().then((Tt)=>new DOMParser().parseFromString(Tt,St));case"json":return Et.json();default:if(St==="")return Et.text();else{let At=/charset="?([^;"\s]*)"?/i.exec(St),wt=At&&At[1]?At[1].toLowerCase():void 0,Rt=new TextDecoder(wt);return Et.arrayBuffer().then((Pt)=>Rt.decode(Pt))}}}).then((Et)=>{Ji.add(`file:${gt}`,Et);let Tt=ss[gt];delete ss[gt];for(let At=0,wt=Tt.length;At<wt;At++){let Rt=Tt[At];if(Rt.onLoad)Rt.onLoad(Et)}}).catch((Et)=>{let Tt=ss[gt];if(Tt===void 0)throw this.manager.itemError(gt),Et;delete ss[gt];for(let At=0,wt=Tt.length;At<wt;At++){let Rt=Tt[At];if(Rt.onError)Rt.onError(Et)}this.manager.itemError(gt)}).finally(()=>{this.manager.itemEnd(gt)}),this.manager.itemStart(gt)}setResponseType(gt){return this.responseType=gt,this}setMimeType(gt){return this.mimeType=gt,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var js=new WeakMap;class il extends N{constructor(gt){super(gt)}load(gt,_t,xt,vt){if(this.path!==void 0)gt=this.path+gt;gt=this.manager.resolveURL(gt);let yt=this,Mt=Ji.get(`image:${gt}`);if(Mt!==void 0){if(Mt.complete===!0)yt.manager.itemStart(gt),setTimeout(function(){if(_t)_t(Mt);yt.manager.itemEnd(gt)},0);else{let At=js.get(Mt);if(At===void 0)At=[],js.set(Mt,At);At.push({onLoad:_t,onError:vt})}return Mt}let St=er("img");function bt(){if(Tt(),_t)_t(this);let At=js.get(this)||[];for(let wt=0;wt<At.length;wt++){let Rt=At[wt];if(Rt.onLoad)Rt.onLoad(this)}js.delete(this),yt.manager.itemEnd(gt)}function Et(At){if(Tt(),vt)vt(At);Ji.remove(`image:${gt}`);let wt=js.get(this)||[];for(let Rt=0;Rt<wt.length;Rt++){let Pt=wt[Rt];if(Pt.onError)Pt.onError(At)}js.delete(this),yt.manager.itemError(gt),yt.manager.itemEnd(gt)}function Tt(){St.removeEventListener("load",bt,!1),St.removeEventListener("error",Et,!1)}if(St.addEventListener("load",bt,!1),St.addEventListener("error",Et,!1),gt.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)St.crossOrigin=this.crossOrigin}return Ji.add(`image:${gt}`,St),yt.manager.itemStart(gt),St.src=gt,St}}class at extends N{constructor(gt){super(gt)}load(gt,_t,xt,vt){let yt=this,Mt=new ge,St=new Q(this.manager);return St.setResponseType("arraybuffer"),St.setRequestHeader(this.requestHeader),St.setPath(this.path),St.setWithCredentials(yt.withCredentials),St.load(gt,function(bt){let Et;try{Et=yt.parse(bt)}catch(Tt){if(vt!==void 0)vt(Tt);else{console.error(Tt);return}}if(Et.image!==void 0)Mt.image=Et.image;else if(Et.data!==void 0)Mt.image.width=Et.width,Mt.image.height=Et.height,Mt.image.data=Et.data;if(Mt.wrapS=Et.wrapS!==void 0?Et.wrapS:1001,Mt.wrapT=Et.wrapT!==void 0?Et.wrapT:1001,Mt.magFilter=Et.magFilter!==void 0?Et.magFilter:1006,Mt.minFilter=Et.minFilter!==void 0?Et.minFilter:1006,Mt.anisotropy=Et.anisotropy!==void 0?Et.anisotropy:1,Et.colorSpace!==void 0)Mt.colorSpace=Et.colorSpace;if(Et.flipY!==void 0)Mt.flipY=Et.flipY;if(Et.format!==void 0)Mt.format=Et.format;if(Et.type!==void 0)Mt.type=Et.type;if(Et.mipmaps!==void 0)Mt.mipmaps=Et.mipmaps,Mt.minFilter=1008;if(Et.mipmapCount===1)Mt.minFilter=1006;if(Et.generateMipmaps!==void 0)Mt.generateMipmaps=Et.generateMipmaps;if(Mt.needsUpdate=!0,_t)_t(Mt,Et)},xt,vt),Mt}}class be extends N{constructor(gt){super(gt)}load(gt,_t,xt,vt){let yt=new b,Mt=new il(this.manager);return Mt.setCrossOrigin(this.crossOrigin),Mt.setPath(this.path),Mt.load(gt,function(St){if(yt.image=St,yt.needsUpdate=!0,_t!==void 0)_t(yt)},xt,vt),yt}}class Is extends h{constructor(gt,_t=1){super();this.isLight=!0,this.type="Light",this.color=new n(gt),this.intensity=_t}dispose(){}copy(gt,_t){return super.copy(gt,_t),this.color.copy(gt.color),this.intensity=gt.intensity,this}toJSON(gt){let _t=super.toJSON(gt);if(_t.object.color=this.color.getHex(),_t.object.intensity=this.intensity,this.groundColor!==void 0)_t.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)_t.object.distance=this.distance;if(this.angle!==void 0)_t.object.angle=this.angle;if(this.decay!==void 0)_t.object.decay=this.decay;if(this.penumbra!==void 0)_t.object.penumbra=this.penumbra;if(this.shadow!==void 0)_t.object.shadow=this.shadow.toJSON();if(this.target!==void 0)_t.object.target=this.target.uuid;return _t}}class lt extends Is{constructor(gt,_t,xt){super(gt,xt);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(h.DEFAULT_UP),this.updateMatrix(),this.groundColor=new n(_t)}copy(gt,_t){return super.copy(gt,_t),this.groundColor.copy(gt.groundColor),this}}var lo=new r,nc=new e,ic=new e;class Ia{constructor(gt){this.camera=gt,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new i(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new r,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lr,this._frameExtents=new i(1,1),this._viewportCount=1,this._viewports=[new si(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(gt){let _t=this.camera,xt=this.matrix;if(nc.setFromMatrixPosition(gt.matrixWorld),_t.position.copy(nc),ic.setFromMatrixPosition(gt.target.matrixWorld),_t.lookAt(ic),_t.updateMatrixWorld(),lo.multiplyMatrices(_t.projectionMatrix,_t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lo,_t.coordinateSystem,_t.reversedDepth),_t.reversedDepth)xt.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,1,0,0,0,0,1);else xt.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1);xt.multiply(lo)}getViewport(gt){return this._viewports[gt]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(gt){return this.camera=gt.camera.clone(),this.intensity=gt.intensity,this.bias=gt.bias,this.radius=gt.radius,this.autoUpdate=gt.autoUpdate,this.needsUpdate=gt.needsUpdate,this.normalBias=gt.normalBias,this.blurSamples=gt.blurSamples,this.mapSize.copy(gt.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let gt={};if(this.intensity!==1)gt.intensity=this.intensity;if(this.bias!==0)gt.bias=this.bias;if(this.normalBias!==0)gt.normalBias=this.normalBias;if(this.radius!==1)gt.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)gt.mapSize=this.mapSize.toArray();return gt.camera=this.camera.toJSON(!1).object,delete gt.camera.matrix,gt}}class oh extends Ia{constructor(){super(new S(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(gt){let _t=this.camera,xt=As*2*gt.angle*this.focus,vt=this.mapSize.width/this.mapSize.height*this.aspect,yt=gt.distance||_t.far;if(xt!==_t.fov||vt!==_t.aspect||yt!==_t.far)_t.fov=xt,_t.aspect=vt,_t.far=yt,_t.updateProjectionMatrix();super.updateMatrices(gt)}copy(gt){return super.copy(gt),this.focus=gt.focus,this}}class ct extends Is{constructor(gt,_t,xt=0,vt=Math.PI/3,yt=0,Mt=2){super(gt,_t);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(h.DEFAULT_UP),this.updateMatrix(),this.target=new h,this.distance=xt,this.angle=vt,this.penumbra=yt,this.decay=Mt,this.map=null,this.shadow=new oh}get power(){return this.intensity*Math.PI}set power(gt){this.intensity=gt/Math.PI}dispose(){this.shadow.dispose()}copy(gt,_t){return super.copy(gt,_t),this.distance=gt.distance,this.angle=gt.angle,this.penumbra=gt.penumbra,this.decay=gt.decay,this.target=gt.target.clone(),this.shadow=gt.shadow.clone(),this}}var sc=new r,Mr=new e,co=new e;class lh extends Ia{constructor(){super(new S(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new i(4,2),this._viewportCount=6,this._viewports=[new si(2,1,1,1),new si(0,1,1,1),new si(3,1,1,1),new si(1,1,1,1),new si(3,0,1,1),new si(1,0,1,1)],this._cubeDirections=[new e(1,0,0),new e(-1,0,0),new e(0,0,1),new e(0,0,-1),new e(0,1,0),new e(0,-1,0)],this._cubeUps=[new e(0,1,0),new e(0,1,0),new e(0,1,0),new e(0,1,0),new e(0,0,1),new e(0,0,-1)]}updateMatrices(gt,_t=0){let xt=this.camera,vt=this.matrix,yt=gt.distance||xt.far;if(yt!==xt.far)xt.far=yt,xt.updateProjectionMatrix();Mr.setFromMatrixPosition(gt.matrixWorld),xt.position.copy(Mr),co.copy(xt.position),co.add(this._cubeDirections[_t]),xt.up.copy(this._cubeUps[_t]),xt.lookAt(co),xt.updateMatrixWorld(),vt.makeTranslation(-Mr.x,-Mr.y,-Mr.z),sc.multiplyMatrices(xt.projectionMatrix,xt.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sc,xt.coordinateSystem,xt.reversedDepth)}}class J extends Is{constructor(gt,_t,xt=0,vt=2){super(gt,_t);this.isPointLight=!0,this.type="PointLight",this.distance=xt,this.decay=vt,this.shadow=new lh}get power(){return this.intensity*4*Math.PI}set power(gt){this.intensity=gt/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(gt,_t){return super.copy(gt,_t),this.distance=gt.distance,this.decay=gt.decay,this.shadow=gt.shadow.clone(),this}}class Re extends Ea{constructor(gt=-1,_t=1,xt=1,vt=-1,yt=0.1,Mt=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=gt,this.right=_t,this.top=xt,this.bottom=vt,this.near=yt,this.far=Mt,this.updateProjectionMatrix()}copy(gt,_t){return super.copy(gt,_t),this.left=gt.left,this.right=gt.right,this.top=gt.top,this.bottom=gt.bottom,this.near=gt.near,this.far=gt.far,this.zoom=gt.zoom,this.view=gt.view===null?null:Object.assign({},gt.view),this}setViewOffset(gt,_t,xt,vt,yt,Mt){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=gt,this.view.fullHeight=_t,this.view.offsetX=xt,this.view.offsetY=vt,this.view.width=yt,this.view.height=Mt,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let gt=(this.right-this.left)/(2*this.zoom),_t=(this.top-this.bottom)/(2*this.zoom),xt=(this.right+this.left)/2,vt=(this.top+this.bottom)/2,yt=xt-gt,Mt=xt+gt,St=vt+_t,bt=vt-_t;if(this.view!==null&&this.view.enabled){let Et=(this.right-this.left)/this.view.fullWidth/this.zoom,Tt=(this.top-this.bottom)/this.view.fullHeight/this.zoom;yt+=Et*this.view.offsetX,Mt=yt+Et*this.view.width,St-=Tt*this.view.offsetY,bt=St-Tt*this.view.height}this.projectionMatrix.makeOrthographic(yt,Mt,St,bt,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(gt){let _t=super.toJSON(gt);if(_t.object.zoom=this.zoom,_t.object.left=this.left,_t.object.right=this.right,_t.object.top=this.top,_t.object.bottom=this.bottom,_t.object.near=this.near,_t.object.far=this.far,this.view!==null)_t.object.view=Object.assign({},this.view);return _t}}class ch extends Ia{constructor(){super(new Re(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class j extends Is{constructor(gt,_t){super(gt,_t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(h.DEFAULT_UP),this.updateMatrix(),this.target=new h,this.shadow=new ch}dispose(){this.shadow.dispose()}copy(gt){return super.copy(gt),this.target=gt.target.clone(),this.shadow=gt.shadow.clone(),this}}class dt extends Is{constructor(gt,_t){super(gt,_t);this.isAmbientLight=!0,this.type="AmbientLight"}}class oe{static extractUrlBase(gt){let _t=gt.lastIndexOf("/");if(_t===-1)return"./";return gt.slice(0,_t+1)}static resolveURL(gt,_t){if(typeof gt!=="string"||gt==="")return"";if(/^https?:\/\//i.test(_t)&&/^\//.test(gt))_t=_t.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(gt))return gt;if(/^data:.*,.*$/i.test(gt))return gt;if(/^blob:.*$/i.test(gt))return gt;return _t+gt}}var ho=new WeakMap;class ht extends N{constructor(gt){super(gt);if(this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")console.warn("THREE.ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(gt){return this.options=gt,this}load(gt,_t,xt,vt){if(gt===void 0)gt="";if(this.path!==void 0)gt=this.path+gt;gt=this.manager.resolveURL(gt);let yt=this,Mt=Ji.get(`image-bitmap:${gt}`);if(Mt!==void 0){if(yt.manager.itemStart(gt),Mt.then){Mt.then((Et)=>{if(ho.has(Mt)===!0){if(vt)vt(ho.get(Mt));yt.manager.itemError(gt),yt.manager.itemEnd(gt)}else{if(_t)_t(Et);return yt.manager.itemEnd(gt),Et}});return}return setTimeout(function(){if(_t)_t(Mt);yt.manager.itemEnd(gt)},0),Mt}let St={};St.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",St.headers=this.requestHeader,St.signal=typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let bt=fetch(gt,St).then(function(Et){return Et.blob()}).then(function(Et){return createImageBitmap(Et,Object.assign(yt.options,{colorSpaceConversion:"none"}))}).then(function(Et){if(Ji.add(`image-bitmap:${gt}`,Et),_t)_t(Et);return yt.manager.itemEnd(gt),Et}).catch(function(Et){if(vt)vt(Et);ho.set(bt,Et),Ji.remove(`image-bitmap:${gt}`),yt.manager.itemError(gt),yt.manager.itemEnd(gt)});Ji.add(`image-bitmap:${gt}`,bt),yt.manager.itemStart(gt)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class sl extends S{constructor(gt=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=gt}}var rl="\\[\\]\\.:\\/",Xu=new RegExp("["+rl+"]","g"),al="[^"+rl+"]",qu="[^"+rl.replace("\\.","")+"]",Yu=/((?:WC+[\/:])*)/.source.replace("WC",al),Zu=/(WCOD+)?/.source.replace("WCOD",qu),Ju=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",al),$u=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",al),Ku=new RegExp("^"+Yu+Zu+Ju+$u+"$"),Qu=["material","materials","bones","map"];class hh{constructor(gt,_t,xt){let vt=xt||d.parseTrackName(_t);this._targetGroup=gt,this._bindings=gt.subscribe_(_t,vt)}getValue(gt,_t){this.bind();let xt=this._targetGroup.nCachedObjects_,vt=this._bindings[xt];if(vt!==void 0)vt.getValue(gt,_t)}setValue(gt,_t){let xt=this._bindings;for(let vt=this._targetGroup.nCachedObjects_,yt=xt.length;vt!==yt;++vt)xt[vt].setValue(gt,_t)}bind(){let gt=this._bindings;for(let _t=this._targetGroup.nCachedObjects_,xt=gt.length;_t!==xt;++_t)gt[_t].bind()}unbind(){let gt=this._bindings;for(let _t=this._targetGroup.nCachedObjects_,xt=gt.length;_t!==xt;++_t)gt[_t].unbind()}}class d{constructor(gt,_t,xt){this.path=_t,this.parsedPath=xt||d.parseTrackName(_t),this.node=d.findNode(gt,this.parsedPath.nodeName),this.rootNode=gt,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(gt,_t,xt){if(!(gt&&gt.isAnimationObjectGroup))return new d(gt,_t,xt);else return new d.Composite(gt,_t,xt)}static sanitizeNodeName(gt){return gt.replace(/\s/g,"_").replace(Xu,"")}static parseTrackName(gt){let _t=Ku.exec(gt);if(_t===null)throw Error("PropertyBinding: Cannot parse trackName: "+gt);let xt={nodeName:_t[2],objectName:_t[3],objectIndex:_t[4],propertyName:_t[5],propertyIndex:_t[6]},vt=xt.nodeName&&xt.nodeName.lastIndexOf(".");if(vt!==void 0&&vt!==-1){let yt=xt.nodeName.substring(vt+1);if(Qu.indexOf(yt)!==-1)xt.nodeName=xt.nodeName.substring(0,vt),xt.objectName=yt}if(xt.propertyName===null||xt.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+gt);return xt}static findNode(gt,_t){if(_t===void 0||_t===""||_t==="."||_t===-1||_t===gt.name||_t===gt.uuid)return gt;if(gt.skeleton){let xt=gt.skeleton.getBoneByName(_t);if(xt!==void 0)return xt}if(gt.children){let xt=function(yt){for(let Mt=0;Mt<yt.length;Mt++){let St=yt[Mt];if(St.name===_t||St.uuid===_t)return St;let bt=xt(St.children);if(bt)return bt}return null},vt=xt(gt.children);if(vt)return vt}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(gt,_t){gt[_t]=this.targetObject[this.propertyName]}_getValue_array(gt,_t){let xt=this.resolvedProperty;for(let vt=0,yt=xt.length;vt!==yt;++vt)gt[_t++]=xt[vt]}_getValue_arrayElement(gt,_t){gt[_t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(gt,_t){this.resolvedProperty.toArray(gt,_t)}_setValue_direct(gt,_t){this.targetObject[this.propertyName]=gt[_t]}_setValue_direct_setNeedsUpdate(gt,_t){this.targetObject[this.propertyName]=gt[_t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(gt,_t){this.targetObject[this.propertyName]=gt[_t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(gt,_t){let xt=this.resolvedProperty;for(let vt=0,yt=xt.length;vt!==yt;++vt)xt[vt]=gt[_t++]}_setValue_array_setNeedsUpdate(gt,_t){let xt=this.resolvedProperty;for(let vt=0,yt=xt.length;vt!==yt;++vt)xt[vt]=gt[_t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(gt,_t){let xt=this.resolvedProperty;for(let vt=0,yt=xt.length;vt!==yt;++vt)xt[vt]=gt[_t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(gt,_t){this.resolvedProperty[this.propertyIndex]=gt[_t]}_setValue_arrayElement_setNeedsUpdate(gt,_t){this.resolvedProperty[this.propertyIndex]=gt[_t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(gt,_t){this.resolvedProperty[this.propertyIndex]=gt[_t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(gt,_t){this.resolvedProperty.fromArray(gt,_t)}_setValue_fromArray_setNeedsUpdate(gt,_t){this.resolvedProperty.fromArray(gt,_t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(gt,_t){this.resolvedProperty.fromArray(gt,_t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(gt,_t){this.bind(),this.getValue(gt,_t)}_setValue_unbound(gt,_t){this.bind(),this.setValue(gt,_t)}bind(){let gt=this.node,_t=this.parsedPath,{objectName:xt,propertyName:vt,propertyIndex:yt}=_t;if(!gt)gt=d.findNode(this.rootNode,_t.nodeName),this.node=gt;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!gt){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(xt){let Et=_t.objectIndex;switch(xt){case"materials":if(!gt.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!gt.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}gt=gt.material.materials;break;case"bones":if(!gt.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}gt=gt.skeleton.bones;for(let Tt=0;Tt<gt.length;Tt++)if(gt[Tt].name===Et){Et=Tt;break}break;case"map":if("map"in gt){gt=gt.map;break}if(!gt.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!gt.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}gt=gt.material.map;break;default:if(gt[xt]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}gt=gt[xt]}if(Et!==void 0){if(gt[Et]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,gt);return}gt=gt[Et]}}let Mt=gt[vt];if(Mt===void 0){let Et=_t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+Et+"."+vt+" but it wasn't found.",gt);return}let St=this.Versioning.None;if(this.targetObject=gt,gt.isMaterial===!0)St=this.Versioning.NeedsUpdate;else if(gt.isObject3D===!0)St=this.Versioning.MatrixWorldNeedsUpdate;let bt=this.BindingType.Direct;if(yt!==void 0){if(vt==="morphTargetInfluences"){if(!gt.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!gt.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(gt.morphTargetDictionary[yt]!==void 0)yt=gt.morphTargetDictionary[yt]}bt=this.BindingType.ArrayElement,this.resolvedProperty=Mt,this.propertyIndex=yt}else if(Mt.fromArray!==void 0&&Mt.toArray!==void 0)bt=this.BindingType.HasFromToArray,this.resolvedProperty=Mt;else if(Array.isArray(Mt))bt=this.BindingType.EntireArray,this.resolvedProperty=Mt;else this.propertyName=vt;this.getValue=this.GetterByBindingType[bt],this.setValue=this.SetterByBindingTypeAndVersioning[bt][St]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}d.Composite=hh;d.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};d.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};d.prototype.GetterByBindingType=[d.prototype._getValue_direct,d.prototype._getValue_array,d.prototype._getValue_arrayElement,d.prototype._getValue_toArray];d.prototype.SetterByBindingTypeAndVersioning=[[d.prototype._setValue_direct,d.prototype._setValue_direct_setNeedsUpdate,d.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[d.prototype._setValue_array,d.prototype._setValue_array_setNeedsUpdate,d.prototype._setValue_array_setMatrixWorldNeedsUpdate],[d.prototype._setValue_arrayElement,d.prototype._setValue_arrayElement_setNeedsUpdate,d.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[d.prototype._setValue_fromArray,d.prototype._setValue_fromArray_setNeedsUpdate,d.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cg=new Float32Array(1);var rc=new r;class Be{constructor(gt,_t,xt=0,vt=1/0){this.ray=new Rs(gt,_t),this.near=xt,this.far=vt,this.camera=null,this.layers=new Ir,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(gt,_t){this.ray.set(gt,_t)}setFromCamera(gt,_t){if(_t.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(_t.matrixWorld),this.ray.direction.set(gt.x,gt.y,0.5).unproject(_t).sub(this.ray.origin).normalize(),this.camera=_t;else if(_t.isOrthographicCamera)this.ray.origin.set(gt.x,gt.y,(_t.near+_t.far)/(_t.near-_t.far)).unproject(_t),this.ray.direction.set(0,0,-1).transformDirection(_t.matrixWorld),this.camera=_t;else console.error("THREE.Raycaster: Unsupported camera type: "+_t.type)}setFromXRController(gt){return rc.identity().extractRotation(gt.matrixWorld),this.ray.origin.setFromMatrixPosition(gt.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rc),this}intersectObject(gt,_t=!0,xt=[]){return fo(gt,this,xt,_t),xt.sort(ac),xt}intersectObjects(gt,_t=!0,xt=[]){for(let vt=0,yt=gt.length;vt<yt;vt++)fo(gt[vt],this,xt,_t);return xt.sort(ac),xt}}function ac(gt,_t){return gt.distance-_t.distance}function fo(gt,_t,xt,vt){let yt=!0;if(gt.layers.test(_t.layers)){if(gt.raycast(_t,xt)===!1)yt=!1}if(yt===!0&&vt===!0){let Mt=gt.children;for(let St=0,bt=Mt.length;St<bt;St++)fo(Mt[St],_t,xt,!0)}}function ol(gt,_t,xt,vt){let yt=ju(vt);switch(xt){case 1021:return gt*_t;case 1028:return gt*_t/yt.components*yt.byteLength;case 1029:return gt*_t/yt.components*yt.byteLength;case 1030:return gt*_t*2/yt.components*yt.byteLength;case 1031:return gt*_t*2/yt.components*yt.byteLength;case 1022:return gt*_t*3/yt.components*yt.byteLength;case 1023:return gt*_t*4/yt.components*yt.byteLength;case 1033:return gt*_t*4/yt.components*yt.byteLength;case 33776:case 33777:return Math.floor((gt+3)/4)*Math.floor((_t+3)/4)*8;case 33778:case 33779:return Math.floor((gt+3)/4)*Math.floor((_t+3)/4)*16;case 35841:case 35843:return Math.max(gt,16)*Math.max(_t,8)/4;case 35840:case 35842:return Math.max(gt,8)*Math.max(_t,8)/2;case 36196:case 37492:return Math.floor((gt+3)/4)*Math.floor((_t+3)/4)*8;case 37496:return Math.floor((gt+3)/4)*Math.floor((_t+3)/4)*16;case 37808:return Math.floor((gt+3)/4)*Math.floor((_t+3)/4)*16;case 37809:return Math.floor((gt+4)/5)*Math.floor((_t+3)/4)*16;case 37810:return Math.floor((gt+4)/5)*Math.floor((_t+4)/5)*16;case 37811:return Math.floor((gt+5)/6)*Math.floor((_t+4)/5)*16;case 37812:return Math.floor((gt+5)/6)*Math.floor((_t+5)/6)*16;case 37813:return Math.floor((gt+7)/8)*Math.floor((_t+4)/5)*16;case 37814:return Math.floor((gt+7)/8)*Math.floor((_t+5)/6)*16;case 37815:return Math.floor((gt+7)/8)*Math.floor((_t+7)/8)*16;case 37816:return Math.floor((gt+9)/10)*Math.floor((_t+4)/5)*16;case 37817:return Math.floor((gt+9)/10)*Math.floor((_t+5)/6)*16;case 37818:return Math.floor((gt+9)/10)*Math.floor((_t+7)/8)*16;case 37819:return Math.floor((gt+9)/10)*Math.floor((_t+9)/10)*16;case 37820:return Math.floor((gt+11)/12)*Math.floor((_t+9)/10)*16;case 37821:return Math.floor((gt+11)/12)*Math.floor((_t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(gt/4)*Math.ceil(_t/4)*16;case 36283:case 36284:return Math.ceil(gt/4)*Math.ceil(_t/4)*8;case 36285:case 36286:return Math.ceil(gt/4)*Math.ceil(_t/4)*16}throw Error(`Unable to determine texture byte length for ${xt} format.`)}function ju(gt){switch(gt){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${gt}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="180";function Uh(){let gt=null,_t=!1,xt=null,vt=null;function yt(Mt,St){xt(Mt,St),vt=gt.requestAnimationFrame(yt)}return{start:function(){if(_t===!0)return;if(xt===null)return;vt=gt.requestAnimationFrame(yt),_t=!0},stop:function(){gt.cancelAnimationFrame(vt),_t=!1},setAnimationLoop:function(Mt){xt=Mt},setContext:function(Mt){gt=Mt}}}function td(gt){let _t=new WeakMap;function xt(bt,Et){let{array:Tt,usage:At}=bt,wt=Tt.byteLength,Rt=gt.createBuffer();gt.bindBuffer(Et,Rt),gt.bufferData(Et,Tt,At),bt.onUploadCallback();let Pt;if(Tt instanceof Float32Array)Pt=gt.FLOAT;else if(typeof Float16Array<"u"&&Tt instanceof Float16Array)Pt=gt.HALF_FLOAT;else if(Tt instanceof Uint16Array)if(bt.isFloat16BufferAttribute)Pt=gt.HALF_FLOAT;else Pt=gt.UNSIGNED_SHORT;else if(Tt instanceof Int16Array)Pt=gt.SHORT;else if(Tt instanceof Uint32Array)Pt=gt.UNSIGNED_INT;else if(Tt instanceof Int32Array)Pt=gt.INT;else if(Tt instanceof Int8Array)Pt=gt.BYTE;else if(Tt instanceof Uint8Array)Pt=gt.UNSIGNED_BYTE;else if(Tt instanceof Uint8ClampedArray)Pt=gt.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+Tt);return{buffer:Rt,type:Pt,bytesPerElement:Tt.BYTES_PER_ELEMENT,version:bt.version,size:wt}}function vt(bt,Et,Tt){let{array:At,updateRanges:wt}=Et;if(gt.bindBuffer(Tt,bt),wt.length===0)gt.bufferSubData(Tt,0,At);else{wt.sort((Pt,Ut)=>Pt.start-Ut.start);let Rt=0;for(let Pt=1;Pt<wt.length;Pt++){let Ut=wt[Rt],Ft=wt[Pt];if(Ft.start<=Ut.start+Ut.count+1)Ut.count=Math.max(Ut.count,Ft.start+Ft.count-Ut.start);else++Rt,wt[Rt]=Ft}wt.length=Rt+1;for(let Pt=0,Ut=wt.length;Pt<Ut;Pt++){let Ft=wt[Pt];gt.bufferSubData(Tt,Ft.start*At.BYTES_PER_ELEMENT,At,Ft.start,Ft.count)}Et.clearUpdateRanges()}Et.onUploadCallback()}function yt(bt){if(bt.isInterleavedBufferAttribute)bt=bt.data;return _t.get(bt)}function Mt(bt){if(bt.isInterleavedBufferAttribute)bt=bt.data;let Et=_t.get(bt);if(Et)gt.deleteBuffer(Et.buffer),_t.delete(bt)}function St(bt,Et){if(bt.isInterleavedBufferAttribute)bt=bt.data;if(bt.isGLBufferAttribute){let At=_t.get(bt);if(!At||At.version<bt.version)_t.set(bt,{buffer:bt.buffer,type:bt.type,bytesPerElement:bt.elementSize,version:bt.version});return}let Tt=_t.get(bt);if(Tt===void 0)_t.set(bt,xt(bt,Et));else if(Tt.version<bt.version){if(Tt.size!==bt.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");vt(Tt.buffer,bt,Et),Tt.version=bt.version}}return{get:yt,remove:Mt,update:St}}var ed=`#ifdef USE_ALPHAHASH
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
}`,Kn={alphahash_fragment:ed,alphahash_pars_fragment:nd,alphamap_fragment:id,alphamap_pars_fragment:sd,alphatest_fragment:rd,alphatest_pars_fragment:ad,aomap_fragment:od,aomap_pars_fragment:ld,batching_pars_vertex:cd,batching_vertex:hd,begin_vertex:ud,beginnormal_vertex:dd,bsdfs:fd,iridescence_fragment:pd,bumpmap_pars_fragment:md,clipping_planes_fragment:gd,clipping_planes_pars_fragment:_d,clipping_planes_pars_vertex:xd,clipping_planes_vertex:vd,color_fragment:yd,color_pars_fragment:Md,color_pars_vertex:Sd,color_vertex:bd,common:Ed,cube_uv_reflection_fragment:Td,defaultnormal_vertex:Ad,displacementmap_pars_vertex:wd,displacementmap_vertex:Rd,emissivemap_fragment:Cd,emissivemap_pars_fragment:Id,colorspace_fragment:Pd,colorspace_pars_fragment:Ld,envmap_fragment:Dd,envmap_common_pars_fragment:Ud,envmap_pars_fragment:Nd,envmap_pars_vertex:Fd,envmap_physical_pars_fragment:Yd,envmap_vertex:Od,fog_vertex:Bd,fog_pars_vertex:zd,fog_fragment:kd,fog_pars_fragment:Hd,gradientmap_pars_fragment:Gd,lightmap_pars_fragment:Vd,lights_lambert_fragment:Wd,lights_lambert_pars_fragment:Xd,lights_pars_begin:qd,lights_toon_fragment:Zd,lights_toon_pars_fragment:Jd,lights_phong_fragment:$d,lights_phong_pars_fragment:Kd,lights_physical_fragment:Qd,lights_physical_pars_fragment:jd,lights_fragment_begin:tf,lights_fragment_maps:ef,lights_fragment_end:nf,logdepthbuf_fragment:sf,logdepthbuf_pars_fragment:rf,logdepthbuf_pars_vertex:af,logdepthbuf_vertex:of,map_fragment:lf,map_pars_fragment:cf,map_particle_fragment:hf,map_particle_pars_fragment:uf,metalnessmap_fragment:df,metalnessmap_pars_fragment:ff,morphinstance_vertex:pf,morphcolor_vertex:mf,morphnormal_vertex:gf,morphtarget_pars_vertex:_f,morphtarget_vertex:xf,normal_fragment_begin:vf,normal_fragment_maps:yf,normal_pars_fragment:Mf,normal_pars_vertex:Sf,normal_vertex:bf,normalmap_pars_fragment:Ef,clearcoat_normal_fragment_begin:Tf,clearcoat_normal_fragment_maps:Af,clearcoat_pars_fragment:wf,iridescence_pars_fragment:Rf,opaque_fragment:Cf,packing:If,premultiplied_alpha_fragment:Pf,project_vertex:Lf,dithering_fragment:Df,dithering_pars_fragment:Uf,roughnessmap_fragment:Nf,roughnessmap_pars_fragment:Ff,shadowmap_pars_fragment:Of,shadowmap_pars_vertex:Bf,shadowmap_vertex:zf,shadowmask_pars_fragment:kf,skinbase_vertex:Hf,skinning_pars_vertex:Gf,skinning_vertex:Vf,skinnormal_vertex:Wf,specularmap_fragment:Xf,specularmap_pars_fragment:qf,tonemapping_fragment:Yf,tonemapping_pars_fragment:Zf,transmission_fragment:Jf,transmission_pars_fragment:$f,uv_pars_fragment:Kf,uv_pars_vertex:Qf,uv_vertex:jf,worldpos_vertex:tp,background_vert:ep,background_frag:np,backgroundCube_vert:ip,backgroundCube_frag:sp,cube_vert:rp,cube_frag:ap,depth_vert:op,depth_frag:lp,distanceRGBA_vert:cp,distanceRGBA_frag:hp,equirect_vert:up,equirect_frag:dp,linedashed_vert:fp,linedashed_frag:pp,meshbasic_vert:mp,meshbasic_frag:gp,meshlambert_vert:_p,meshlambert_frag:xp,meshmatcap_vert:vp,meshmatcap_frag:yp,meshnormal_vert:Mp,meshnormal_frag:Sp,meshphong_vert:bp,meshphong_frag:Ep,meshphysical_vert:Tp,meshphysical_frag:Ap,meshtoon_vert:wp,meshtoon_frag:Rp,points_vert:Cp,points_frag:Ip,shadow_vert:Pp,shadow_frag:Lp,sprite_vert:Dp,sprite_frag:Up},vn={common:{diffuse:{value:new n(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $n},alphaMap:{value:null},alphaMapTransform:{value:new $n},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $n}},envmap:{envMap:{value:null},envMapRotation:{value:new $n},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $n}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $n}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $n},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $n},normalScale:{value:new i(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $n},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $n}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $n}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $n}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new n(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new n(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $n},alphaTest:{value:0},uvTransform:{value:new $n}},sprite:{diffuse:{value:new n(16777215)},opacity:{value:1},center:{value:new i(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $n},alphaMap:{value:null},alphaMapTransform:{value:new $n},alphaTest:{value:0}}},Qi={basic:{uniforms:Ri([vn.common,vn.specularmap,vn.envmap,vn.aomap,vn.lightmap,vn.fog]),vertexShader:Kn.meshbasic_vert,fragmentShader:Kn.meshbasic_frag},lambert:{uniforms:Ri([vn.common,vn.specularmap,vn.envmap,vn.aomap,vn.lightmap,vn.emissivemap,vn.bumpmap,vn.normalmap,vn.displacementmap,vn.fog,vn.lights,{emissive:{value:new n(0)}}]),vertexShader:Kn.meshlambert_vert,fragmentShader:Kn.meshlambert_frag},phong:{uniforms:Ri([vn.common,vn.specularmap,vn.envmap,vn.aomap,vn.lightmap,vn.emissivemap,vn.bumpmap,vn.normalmap,vn.displacementmap,vn.fog,vn.lights,{emissive:{value:new n(0)},specular:{value:new n(1118481)},shininess:{value:30}}]),vertexShader:Kn.meshphong_vert,fragmentShader:Kn.meshphong_frag},standard:{uniforms:Ri([vn.common,vn.envmap,vn.aomap,vn.lightmap,vn.emissivemap,vn.bumpmap,vn.normalmap,vn.displacementmap,vn.roughnessmap,vn.metalnessmap,vn.fog,vn.lights,{emissive:{value:new n(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kn.meshphysical_vert,fragmentShader:Kn.meshphysical_frag},toon:{uniforms:Ri([vn.common,vn.aomap,vn.lightmap,vn.emissivemap,vn.bumpmap,vn.normalmap,vn.displacementmap,vn.gradientmap,vn.fog,vn.lights,{emissive:{value:new n(0)}}]),vertexShader:Kn.meshtoon_vert,fragmentShader:Kn.meshtoon_frag},matcap:{uniforms:Ri([vn.common,vn.bumpmap,vn.normalmap,vn.displacementmap,vn.fog,{matcap:{value:null}}]),vertexShader:Kn.meshmatcap_vert,fragmentShader:Kn.meshmatcap_frag},points:{uniforms:Ri([vn.points,vn.fog]),vertexShader:Kn.points_vert,fragmentShader:Kn.points_frag},dashed:{uniforms:Ri([vn.common,vn.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kn.linedashed_vert,fragmentShader:Kn.linedashed_frag},depth:{uniforms:Ri([vn.common,vn.displacementmap]),vertexShader:Kn.depth_vert,fragmentShader:Kn.depth_frag},normal:{uniforms:Ri([vn.common,vn.bumpmap,vn.normalmap,vn.displacementmap,{opacity:{value:1}}]),vertexShader:Kn.meshnormal_vert,fragmentShader:Kn.meshnormal_frag},sprite:{uniforms:Ri([vn.sprite,vn.fog]),vertexShader:Kn.sprite_vert,fragmentShader:Kn.sprite_frag},background:{uniforms:{uvTransform:{value:new $n},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kn.background_vert,fragmentShader:Kn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $n}},vertexShader:Kn.backgroundCube_vert,fragmentShader:Kn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kn.cube_vert,fragmentShader:Kn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kn.equirect_vert,fragmentShader:Kn.equirect_frag},distanceRGBA:{uniforms:Ri([vn.common,vn.displacementmap,{referencePosition:{value:new e},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Kn.distanceRGBA_vert,fragmentShader:Kn.distanceRGBA_frag},shadow:{uniforms:Ri([vn.lights,vn.fog,{color:{value:new n(0)},opacity:{value:1}}]),vertexShader:Kn.shadow_vert,fragmentShader:Kn.shadow_frag}};Qi.physical={uniforms:Ri([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $n},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $n},clearcoatNormalScale:{value:new i(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $n},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $n},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $n},sheen:{value:0},sheenColor:{value:new n(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $n},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $n},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $n},transmissionSamplerSize:{value:new i},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $n},attenuationDistance:{value:0},attenuationColor:{value:new n(0)},specularColor:{value:new n(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $n},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $n},anisotropyVector:{value:new i},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $n}}]),vertexShader:Kn.meshphysical_vert,fragmentShader:Kn.meshphysical_frag};var Pa={r:0,b:0,g:0},Ps=new qi,Np=new r;function Fp(gt,_t,xt,vt,yt,Mt,St){let bt=new n(0),Et=Mt===!0?0:1,Tt,At,wt=null,Rt=0,Pt=null;function Ut(Nt){let Ht=Nt.isScene===!0?Nt.background:null;if(Ht&&Ht.isTexture)Ht=(Nt.backgroundBlurriness>0?xt:_t).get(Ht);return Ht}function Ft(Nt){let Ht=!1,Yt=Ut(Nt);if(Yt===null)Ct(bt,Et);else if(Yt&&Yt.isColor)Ct(Yt,1),Ht=!0;let Gt=gt.xr.getEnvironmentBlendMode();if(Gt==="additive")vt.buffers.color.setClear(0,0,0,1,St);else if(Gt==="alpha-blend")vt.buffers.color.setClear(0,0,0,0,St);if(gt.autoClear||Ht)vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),gt.clear(gt.autoClearColor,gt.autoClearDepth,gt.autoClearStencil)}function It(Nt,Ht){let Yt=Ut(Ht);if(Yt&&(Yt.isCubeTexture||Yt.mapping===Ar)){if(At===void 0)At=new t(new G(1,1,1),new Ki({name:"BackgroundCubeMaterial",uniforms:Cs(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:T,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),At.geometry.deleteAttribute("normal"),At.geometry.deleteAttribute("uv"),At.onBeforeRender=function(Gt,Vt,Kt){this.matrixWorld.copyPosition(Kt.matrixWorld)},Object.defineProperty(At.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),yt.update(At);if(Ps.copy(Ht.backgroundRotation),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,Yt.isCubeTexture&&Yt.isRenderTargetTexture===!1)Ps.y*=-1,Ps.z*=-1;if(At.material.uniforms.envMap.value=Yt,At.material.uniforms.flipEnvMap.value=Yt.isCubeTexture&&Yt.isRenderTargetTexture===!1?-1:1,At.material.uniforms.backgroundBlurriness.value=Ht.backgroundBlurriness,At.material.uniforms.backgroundIntensity.value=Ht.backgroundIntensity,At.material.uniforms.backgroundRotation.value.setFromMatrix4(Np.makeRotationFromEuler(Ps)),At.material.toneMapped=o.getTransfer(Yt.colorSpace)!==hi,wt!==Yt||Rt!==Yt.version||Pt!==gt.toneMapping)At.material.needsUpdate=!0,wt=Yt,Rt=Yt.version,Pt=gt.toneMapping;At.layers.enableAll(),Nt.unshift(At,At.geometry,At.material,0,0,null)}else if(Yt&&Yt.isTexture){if(Tt===void 0)Tt=new t(new A(2,2),new Ki({name:"BackgroundMaterial",uniforms:Cs(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:Z,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),Tt.geometry.deleteAttribute("normal"),Object.defineProperty(Tt.material,"map",{get:function(){return this.uniforms.t2D.value}}),yt.update(Tt);if(Tt.material.uniforms.t2D.value=Yt,Tt.material.uniforms.backgroundIntensity.value=Ht.backgroundIntensity,Tt.material.toneMapped=o.getTransfer(Yt.colorSpace)!==hi,Yt.matrixAutoUpdate===!0)Yt.updateMatrix();if(Tt.material.uniforms.uvTransform.value.copy(Yt.matrix),wt!==Yt||Rt!==Yt.version||Pt!==gt.toneMapping)Tt.material.needsUpdate=!0,wt=Yt,Rt=Yt.version,Pt=gt.toneMapping;Tt.layers.enableAll(),Nt.unshift(Tt,Tt.geometry,Tt.material,0,0,null)}}function Ct(Nt,Ht){Nt.getRGB(Pa,Yo(gt)),vt.buffers.color.setClear(Pa.r,Pa.g,Pa.b,Ht,St)}function kt(){if(At!==void 0)At.geometry.dispose(),At.material.dispose(),At=void 0;if(Tt!==void 0)Tt.geometry.dispose(),Tt.material.dispose(),Tt=void 0}return{getClearColor:function(){return bt},setClearColor:function(Nt,Ht=1){bt.set(Nt),Et=Ht,Ct(bt,Et)},getClearAlpha:function(){return Et},setClearAlpha:function(Nt){Et=Nt,Ct(bt,Et)},render:Ft,addToRenderList:It,dispose:kt}}function Op(gt,_t){let xt=gt.getParameter(gt.MAX_VERTEX_ATTRIBS),vt={},yt=Rt(null),Mt=yt,St=!1;function bt(Bt,Wt,en,rn,tn){let hn=!1,an=wt(rn,en,Wt);if(Mt!==an)Mt=an,Tt(Mt.object);if(hn=Pt(Bt,rn,en,tn),hn)Ut(Bt,rn,en,tn);if(tn!==null)_t.update(tn,gt.ELEMENT_ARRAY_BUFFER);if(hn||St){if(St=!1,Ht(Bt,Wt,en,rn),tn!==null)gt.bindBuffer(gt.ELEMENT_ARRAY_BUFFER,_t.get(tn).buffer)}}function Et(){return gt.createVertexArray()}function Tt(Bt){return gt.bindVertexArray(Bt)}function At(Bt){return gt.deleteVertexArray(Bt)}function wt(Bt,Wt,en){let rn=en.wireframe===!0,tn=vt[Bt.id];if(tn===void 0)tn={},vt[Bt.id]=tn;let hn=tn[Wt.id];if(hn===void 0)hn={},tn[Wt.id]=hn;let an=hn[rn];if(an===void 0)an=Rt(Et()),hn[rn]=an;return an}function Rt(Bt){let Wt=[],en=[],rn=[];for(let tn=0;tn<xt;tn++)Wt[tn]=0,en[tn]=0,rn[tn]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Wt,enabledAttributes:en,attributeDivisors:rn,object:Bt,attributes:{},index:null}}function Pt(Bt,Wt,en,rn){let tn=Mt.attributes,hn=Wt.attributes,an=0,fn=en.getAttributes();for(let nn in fn)if(fn[nn].location>=0){let An=tn[nn],Wn=hn[nn];if(Wn===void 0){if(nn==="instanceMatrix"&&Bt.instanceMatrix)Wn=Bt.instanceMatrix;if(nn==="instanceColor"&&Bt.instanceColor)Wn=Bt.instanceColor}if(An===void 0)return!0;if(An.attribute!==Wn)return!0;if(Wn&&An.data!==Wn.data)return!0;an++}if(Mt.attributesNum!==an)return!0;if(Mt.index!==rn)return!0;return!1}function Ut(Bt,Wt,en,rn){let tn={},hn=Wt.attributes,an=0,fn=en.getAttributes();for(let nn in fn)if(fn[nn].location>=0){let An=hn[nn];if(An===void 0){if(nn==="instanceMatrix"&&Bt.instanceMatrix)An=Bt.instanceMatrix;if(nn==="instanceColor"&&Bt.instanceColor)An=Bt.instanceColor}let Wn={};if(Wn.attribute=An,An&&An.data)Wn.data=An.data;tn[nn]=Wn,an++}Mt.attributes=tn,Mt.attributesNum=an,Mt.index=rn}function Ft(){let Bt=Mt.newAttributes;for(let Wt=0,en=Bt.length;Wt<en;Wt++)Bt[Wt]=0}function It(Bt){Ct(Bt,0)}function Ct(Bt,Wt){let en=Mt.newAttributes,rn=Mt.enabledAttributes,tn=Mt.attributeDivisors;if(en[Bt]=1,rn[Bt]===0)gt.enableVertexAttribArray(Bt),rn[Bt]=1;if(tn[Bt]!==Wt)gt.vertexAttribDivisor(Bt,Wt),tn[Bt]=Wt}function kt(){let Bt=Mt.newAttributes,Wt=Mt.enabledAttributes;for(let en=0,rn=Wt.length;en<rn;en++)if(Wt[en]!==Bt[en])gt.disableVertexAttribArray(en),Wt[en]=0}function Nt(Bt,Wt,en,rn,tn,hn,an){if(an===!0)gt.vertexAttribIPointer(Bt,Wt,en,tn,hn);else gt.vertexAttribPointer(Bt,Wt,en,rn,tn,hn)}function Ht(Bt,Wt,en,rn){Ft();let tn=rn.attributes,hn=en.getAttributes(),an=Wt.defaultAttributeValues;for(let fn in hn){let nn=hn[fn];if(nn.location>=0){let Mn=tn[fn];if(Mn===void 0){if(fn==="instanceMatrix"&&Bt.instanceMatrix)Mn=Bt.instanceMatrix;if(fn==="instanceColor"&&Bt.instanceColor)Mn=Bt.instanceColor}if(Mn!==void 0){let An=Mn.normalized,Wn=Mn.itemSize,ei=_t.get(Mn);if(ei===void 0)continue;let{buffer:_i,type:ni,bytesPerElement:ln}=ei,yn=ni===gt.INT||ni===gt.UNSIGNED_INT||Mn.gpuType===vo;if(Mn.isInterleavedBufferAttribute){let _n=Mn.data,Un=_n.stride,qn=Mn.offset;if(_n.isInstancedInterleavedBuffer){for(let Yn=0;Yn<nn.locationSize;Yn++)Ct(nn.location+Yn,_n.meshPerAttribute);if(Bt.isInstancedMesh!==!0&&rn._maxInstanceCount===void 0)rn._maxInstanceCount=_n.meshPerAttribute*_n.count}else for(let Yn=0;Yn<nn.locationSize;Yn++)It(nn.location+Yn);gt.bindBuffer(gt.ARRAY_BUFFER,_i);for(let Yn=0;Yn<nn.locationSize;Yn++)Nt(nn.location+Yn,Wn/nn.locationSize,ni,An,Un*ln,(qn+Wn/nn.locationSize*Yn)*ln,yn)}else{if(Mn.isInstancedBufferAttribute){for(let _n=0;_n<nn.locationSize;_n++)Ct(nn.location+_n,Mn.meshPerAttribute);if(Bt.isInstancedMesh!==!0&&rn._maxInstanceCount===void 0)rn._maxInstanceCount=Mn.meshPerAttribute*Mn.count}else for(let _n=0;_n<nn.locationSize;_n++)It(nn.location+_n);gt.bindBuffer(gt.ARRAY_BUFFER,_i);for(let _n=0;_n<nn.locationSize;_n++)Nt(nn.location+_n,Wn/nn.locationSize,ni,An,Wn*ln,Wn/nn.locationSize*_n*ln,yn)}}else if(an!==void 0){let An=an[fn];if(An!==void 0)switch(An.length){case 2:gt.vertexAttrib2fv(nn.location,An);break;case 3:gt.vertexAttrib3fv(nn.location,An);break;case 4:gt.vertexAttrib4fv(nn.location,An);break;default:gt.vertexAttrib1fv(nn.location,An)}}}}kt()}function Yt(){Kt();for(let Bt in vt){let Wt=vt[Bt];for(let en in Wt){let rn=Wt[en];for(let tn in rn)At(rn[tn].object),delete rn[tn];delete Wt[en]}delete vt[Bt]}}function Gt(Bt){if(vt[Bt.id]===void 0)return;let Wt=vt[Bt.id];for(let en in Wt){let rn=Wt[en];for(let tn in rn)At(rn[tn].object),delete rn[tn];delete Wt[en]}delete vt[Bt.id]}function Vt(Bt){for(let Wt in vt){let en=vt[Wt];if(en[Bt.id]===void 0)continue;let rn=en[Bt.id];for(let tn in rn)At(rn[tn].object),delete rn[tn];delete en[Bt.id]}}function Kt(){if(Ot(),St=!0,Mt===yt)return;Mt=yt,Tt(Mt.object)}function Ot(){yt.geometry=null,yt.program=null,yt.wireframe=!1}return{setup:bt,reset:Kt,resetDefaultState:Ot,dispose:Yt,releaseStatesOfGeometry:Gt,releaseStatesOfProgram:Vt,initAttributes:Ft,enableAttribute:It,disableUnusedAttributes:kt}}function Bp(gt,_t,xt){let vt;function yt(Tt){vt=Tt}function Mt(Tt,At){gt.drawArrays(vt,Tt,At),xt.update(At,vt,1)}function St(Tt,At,wt){if(wt===0)return;gt.drawArraysInstanced(vt,Tt,At,wt),xt.update(At,vt,wt)}function bt(Tt,At,wt){if(wt===0)return;_t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(vt,Tt,0,At,0,wt);let Pt=0;for(let Ut=0;Ut<wt;Ut++)Pt+=At[Ut];xt.update(Pt,vt,1)}function Et(Tt,At,wt,Rt){if(wt===0)return;let Pt=_t.get("WEBGL_multi_draw");if(Pt===null)for(let Ut=0;Ut<Tt.length;Ut++)St(Tt[Ut],At[Ut],Rt[Ut]);else{Pt.multiDrawArraysInstancedWEBGL(vt,Tt,0,At,0,Rt,0,wt);let Ut=0;for(let Ft=0;Ft<wt;Ft++)Ut+=At[Ft]*Rt[Ft];xt.update(Ut,vt,1)}}this.setMode=yt,this.render=Mt,this.renderInstances=St,this.renderMultiDraw=bt,this.renderMultiDrawInstances=Et}function zp(gt,_t,xt,vt){let yt;function Mt(){if(yt!==void 0)return yt;if(_t.has("EXT_texture_filter_anisotropic")===!0){let Vt=_t.get("EXT_texture_filter_anisotropic");yt=gt.getParameter(Vt.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else yt=0;return yt}function St(Vt){if(Vt!==C&&vt.convert(Vt)!==gt.getParameter(gt.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function bt(Vt){let Kt=Vt===x&&(_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float"));if(Vt!==l&&vt.convert(Vt)!==gt.getParameter(gt.IMPLEMENTATION_COLOR_READ_TYPE)&&Vt!==_&&!Kt)return!1;return!0}function Et(Vt){if(Vt==="highp"){if(gt.getShaderPrecisionFormat(gt.VERTEX_SHADER,gt.HIGH_FLOAT).precision>0&&gt.getShaderPrecisionFormat(gt.FRAGMENT_SHADER,gt.HIGH_FLOAT).precision>0)return"highp";Vt="mediump"}if(Vt==="mediump"){if(gt.getShaderPrecisionFormat(gt.VERTEX_SHADER,gt.MEDIUM_FLOAT).precision>0&&gt.getShaderPrecisionFormat(gt.FRAGMENT_SHADER,gt.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let Tt=xt.precision!==void 0?xt.precision:"highp",At=Et(Tt);if(At!==Tt)console.warn("THREE.WebGLRenderer:",Tt,"not supported, using",At,"instead."),Tt=At;let wt=xt.logarithmicDepthBuffer===!0,Rt=xt.reversedDepthBuffer===!0&&_t.has("EXT_clip_control"),Pt=gt.getParameter(gt.MAX_TEXTURE_IMAGE_UNITS),Ut=gt.getParameter(gt.MAX_VERTEX_TEXTURE_IMAGE_UNITS),Ft=gt.getParameter(gt.MAX_TEXTURE_SIZE),It=gt.getParameter(gt.MAX_CUBE_MAP_TEXTURE_SIZE),Ct=gt.getParameter(gt.MAX_VERTEX_ATTRIBS),kt=gt.getParameter(gt.MAX_VERTEX_UNIFORM_VECTORS),Nt=gt.getParameter(gt.MAX_VARYING_VECTORS),Ht=gt.getParameter(gt.MAX_FRAGMENT_UNIFORM_VECTORS),Yt=Ut>0,Gt=gt.getParameter(gt.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:Mt,getMaxPrecision:Et,textureFormatReadable:St,textureTypeReadable:bt,precision:Tt,logarithmicDepthBuffer:wt,reversedDepthBuffer:Rt,maxTextures:Pt,maxVertexTextures:Ut,maxTextureSize:Ft,maxCubemapSize:It,maxAttributes:Ct,maxVertexUniforms:kt,maxVaryings:Nt,maxFragmentUniforms:Ht,vertexTextures:Yt,maxSamples:Gt}}function kp(gt){let _t=this,xt=null,vt=0,yt=!1,Mt=!1,St=new rs,bt=new $n,Et={value:null,needsUpdate:!1};this.uniform=Et,this.numPlanes=0,this.numIntersection=0,this.init=function(wt,Rt){let Pt=wt.length!==0||Rt||vt!==0||yt;return yt=Rt,vt=wt.length,Pt},this.beginShadows=function(){Mt=!0,At(null)},this.endShadows=function(){Mt=!1},this.setGlobalState=function(wt,Rt){xt=At(wt,Rt,0)},this.setState=function(wt,Rt,Pt){let{clippingPlanes:Ut,clipIntersection:Ft,clipShadows:It}=wt,Ct=gt.get(wt);if(!yt||Ut===null||Ut.length===0||Mt&&!It)if(Mt)At(null);else Tt();else{let kt=Mt?0:vt,Nt=kt*4,Ht=Ct.clippingState||null;Et.value=Ht,Ht=At(Ut,Rt,Nt,Pt);for(let Yt=0;Yt!==Nt;++Yt)Ht[Yt]=xt[Yt];Ct.clippingState=Ht,this.numIntersection=Ft?this.numPlanes:0,this.numPlanes+=kt}};function Tt(){if(Et.value!==xt)Et.value=xt,Et.needsUpdate=vt>0;_t.numPlanes=vt,_t.numIntersection=0}function At(wt,Rt,Pt,Ut){let Ft=wt!==null?wt.length:0,It=null;if(Ft!==0){if(It=Et.value,Ut!==!0||It===null){let Ct=Pt+Ft*4,kt=Rt.matrixWorldInverse;if(bt.getNormalMatrix(kt),It===null||It.length<Ct)It=new Float32Array(Ct);for(let Nt=0,Ht=Pt;Nt!==Ft;++Nt,Ht+=4)St.copy(wt[Nt]).applyMatrix4(kt,bt),St.normal.toArray(It,Ht),It[Ht+3]=St.constant}Et.value=It,Et.needsUpdate=!0}return _t.numPlanes=Ft,_t.numIntersection=0,It}}function Hp(gt){let _t=new WeakMap;function xt(St,bt){if(bt===ae)St.mapping=sr;else if(bt===va)St.mapping=ws;return St}function vt(St){if(St&&St.isTexture){let bt=St.mapping;if(bt===ae||bt===va)if(_t.has(St)){let Et=_t.get(St).texture;return xt(Et,St.mapping)}else{let Et=St.image;if(Et&&Et.height>0){let Tt=new Jo(Et.height);return Tt.fromEquirectangularTexture(gt,St),_t.set(St,Tt),St.addEventListener("dispose",yt),xt(Tt.texture,St.mapping)}else return null}}return St}function yt(St){let bt=St.target;bt.removeEventListener("dispose",yt);let Et=_t.get(bt);if(Et!==void 0)_t.delete(bt),Et.dispose()}function Mt(){_t=new WeakMap}return{get:vt,dispose:Mt}}var lr=4,uh=[0.125,0.215,0.35,0.446,0.526,0.582],Us=20,ll=new Re,dh=new n,cl=null,hl=0,ul=0,dl=!1,Ds=(1+Math.sqrt(5))/2,or=1/Ds,fh=[new e(-Ds,or,0),new e(Ds,or,0),new e(-or,0,Ds),new e(or,0,Ds),new e(0,Ds,-or),new e(0,Ds,or),new e(-1,1,-1),new e(1,1,-1),new e(-1,1,1),new e(1,1,1)],Gp=new e;class Pe{constructor(gt){this._renderer=gt,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(gt,_t=0,xt=0.1,vt=100,yt={}){let{size:Mt=256,position:St=Gp}=yt;cl=this._renderer.getRenderTarget(),hl=this._renderer.getActiveCubeFace(),ul=this._renderer.getActiveMipmapLevel(),dl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(Mt);let bt=this._allocateTargets();if(bt.depthBuffer=!0,this._sceneToCubeUV(gt,xt,vt,bt,St),_t>0)this._blur(bt,0,0,_t);return this._applyPMREM(bt),this._cleanup(bt),bt}fromEquirectangular(gt,_t=null){return this._fromTexture(gt,_t)}fromCubemap(gt,_t=null){return this._fromTexture(gt,_t)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=gh(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=mh(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(gt){this._lodMax=Math.floor(Math.log2(gt)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let gt=0;gt<this._lodPlanes.length;gt++)this._lodPlanes[gt].dispose()}_cleanup(gt){this._renderer.setRenderTarget(cl,hl,ul),this._renderer.xr.enabled=dl,gt.scissorTest=!1,La(gt,0,0,gt.width,gt.height)}_fromTexture(gt,_t){if(gt.mapping===sr||gt.mapping===ws)this._setSize(gt.image.length===0?16:gt.image[0].width||gt.image[0].image.width);else this._setSize(gt.image.width/4);cl=this._renderer.getRenderTarget(),hl=this._renderer.getActiveCubeFace(),ul=this._renderer.getActiveMipmapLevel(),dl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let xt=_t||this._allocateTargets();return this._textureToCubeUV(gt,xt),this._applyPMREM(xt),this._cleanup(xt),xt}_allocateTargets(){let gt=3*Math.max(this._cubeSize,112),_t=4*this._cubeSize,xt={magFilter:E,minFilter:E,generateMipmaps:!1,type:x,format:C,colorSpace:v,depthBuffer:!1},vt=ph(gt,_t,xt);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==gt||this._pingPongRenderTarget.height!==_t){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=ph(gt,_t,xt);let{_lodMax:yt}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vp(yt)),this._blurMaterial=Wp(yt,gt,_t)}return vt}_compileMaterial(gt){let _t=new t(this._lodPlanes[0],gt);this._renderer.compile(_t,ll)}_sceneToCubeUV(gt,_t,xt,vt,yt){let bt=new S(90,1,_t,xt),Et=[1,-1,1,1,1,1],Tt=[1,1,1,-1,-1,-1],At=this._renderer,{autoClear:wt,toneMapping:Rt}=At;if(At.getClearColor(dh),At.toneMapping=ls,At.autoClear=!1,At.state.buffers.depth.getReversed())At.setRenderTarget(vt),At.clearDepth(),At.setRenderTarget(null);let Ut=new s({name:"PMREM.Background",side:T,depthWrite:!1,depthTest:!1}),Ft=new t(new G,Ut),It=!1,Ct=gt.background;if(Ct){if(Ct.isColor)Ut.color.copy(Ct),gt.background=null,It=!0}else Ut.color.copy(dh),It=!0;for(let kt=0;kt<6;kt++){let Nt=kt%3;if(Nt===0)bt.up.set(0,Et[kt],0),bt.position.set(yt.x,yt.y,yt.z),bt.lookAt(yt.x+Tt[kt],yt.y,yt.z);else if(Nt===1)bt.up.set(0,0,Et[kt]),bt.position.set(yt.x,yt.y,yt.z),bt.lookAt(yt.x,yt.y+Tt[kt],yt.z);else bt.up.set(0,Et[kt],0),bt.position.set(yt.x,yt.y,yt.z),bt.lookAt(yt.x,yt.y,yt.z+Tt[kt]);let Ht=this._cubeSize;if(La(vt,Nt*Ht,kt>2?Ht:0,Ht,Ht),At.setRenderTarget(vt),It)At.render(Ft,bt);At.render(gt,bt)}Ft.geometry.dispose(),Ft.material.dispose(),At.toneMapping=Rt,At.autoClear=wt,gt.background=Ct}_textureToCubeUV(gt,_t){let xt=this._renderer,vt=gt.mapping===sr||gt.mapping===ws;if(vt){if(this._cubemapMaterial===null)this._cubemapMaterial=gh();this._cubemapMaterial.uniforms.flipEnvMap.value=gt.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=mh();let yt=vt?this._cubemapMaterial:this._equirectMaterial,Mt=new t(this._lodPlanes[0],yt),St=yt.uniforms;St.envMap.value=gt;let bt=this._cubeSize;La(_t,0,0,3*bt,2*bt),xt.setRenderTarget(_t),xt.render(Mt,ll)}_applyPMREM(gt){let _t=this._renderer,xt=_t.autoClear;_t.autoClear=!1;let vt=this._lodPlanes.length;for(let yt=1;yt<vt;yt++){let Mt=Math.sqrt(this._sigmas[yt]*this._sigmas[yt]-this._sigmas[yt-1]*this._sigmas[yt-1]),St=fh[(vt-yt-1)%fh.length];this._blur(gt,yt-1,yt,Mt,St)}_t.autoClear=xt}_blur(gt,_t,xt,vt,yt){let Mt=this._pingPongRenderTarget;this._halfBlur(gt,Mt,_t,xt,vt,"latitudinal",yt),this._halfBlur(Mt,gt,xt,xt,vt,"longitudinal",yt)}_halfBlur(gt,_t,xt,vt,yt,Mt,St){let bt=this._renderer,Et=this._blurMaterial;if(Mt!=="latitudinal"&&Mt!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let Tt=3,At=new t(this._lodPlanes[vt],Et),wt=Et.uniforms,Rt=this._sizeLods[xt]-1,Pt=isFinite(yt)?Math.PI/(2*Rt):2*Math.PI/(2*Us-1),Ut=yt/Pt,Ft=isFinite(yt)?1+Math.floor(Tt*Ut):Us;if(Ft>Us)console.warn(`sigmaRadians, ${yt}, is too large and will clip, as it requested ${Ft} samples when the maximum is set to ${Us}`);let It=[],Ct=0;for(let Gt=0;Gt<Us;++Gt){let Vt=Gt/Ut,Kt=Math.exp(-Vt*Vt/2);if(It.push(Kt),Gt===0)Ct+=Kt;else if(Gt<Ft)Ct+=2*Kt}for(let Gt=0;Gt<It.length;Gt++)It[Gt]=It[Gt]/Ct;if(wt.envMap.value=gt.texture,wt.samples.value=Ft,wt.weights.value=It,wt.latitudinal.value=Mt==="latitudinal",St)wt.poleAxis.value=St;let{_lodMax:kt}=this;wt.dTheta.value=Pt,wt.mipInt.value=kt-xt;let Nt=this._sizeLods[vt],Ht=3*Nt*(vt>kt-lr?vt-kt+lr:0),Yt=4*(this._cubeSize-Nt);La(_t,Ht,Yt,3*Nt,2*Nt),bt.setRenderTarget(_t),bt.render(At,ll)}}function Vp(gt){let _t=[],xt=[],vt=[],yt=gt,Mt=gt-lr+1+uh.length;for(let St=0;St<Mt;St++){let bt=Math.pow(2,yt);xt.push(bt);let Et=1/bt;if(St>gt-lr)Et=uh[St-gt+lr-1];else if(St===0)Et=0;vt.push(Et);let Tt=1/(bt-2),At=-Tt,wt=1+Tt,Rt=[At,At,wt,At,wt,wt,At,At,wt,wt,At,wt],Pt=6,Ut=6,Ft=3,It=2,Ct=1,kt=new Float32Array(Ft*Ut*Pt),Nt=new Float32Array(It*Ut*Pt),Ht=new Float32Array(Ct*Ut*Pt);for(let Gt=0;Gt<Pt;Gt++){let Vt=Gt%3*2/3-1,Kt=Gt>2?0:-1,Ot=[Vt,Kt,0,Vt+0.6666666666666666,Kt,0,Vt+0.6666666666666666,Kt+1,0,Vt,Kt,0,Vt+0.6666666666666666,Kt+1,0,Vt,Kt+1,0];kt.set(Ot,Ft*Ut*Gt),Nt.set(Rt,It*Ut*Gt);let Bt=[Gt,Gt,Gt,Gt,Gt,Gt];Ht.set(Bt,Ct*Ut*Gt)}let Yt=new m;if(Yt.setAttribute("position",new g(kt,Ft)),Yt.setAttribute("uv",new g(Nt,It)),Yt.setAttribute("faceIndex",new g(Ht,Ct)),_t.push(Yt),yt>lr)yt--}return{lodPlanes:_t,sizeLods:xt,sigmas:vt}}function ph(gt,_t,xt){let vt=new cs(gt,_t,xt);return vt.texture.mapping=Ar,vt.texture.name="PMREM.cubeUv",vt.scissorTest=!0,vt}function La(gt,_t,xt,vt,yt){gt.viewport.set(_t,xt,vt,yt),gt.scissor.set(_t,xt,vt,yt)}function Wp(gt,_t,xt){let vt=new Float32Array(Us),yt=new e(0,1,0);return new Ki({name:"SphericalGaussianBlur",defines:{n:Us,CUBEUV_TEXEL_WIDTH:1/_t,CUBEUV_TEXEL_HEIGHT:1/xt,CUBEUV_MAX_MIP:`${gt}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:vt},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:yt}},vertexShader:ml(),fragmentShader:`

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
		`,blending:gs,depthTest:!1,depthWrite:!1})}function mh(){return new Ki({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ml(),fragmentShader:`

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
		`,blending:gs,depthTest:!1,depthWrite:!1})}function gh(){return new Ki({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gs,depthTest:!1,depthWrite:!1})}function ml(){return`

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
	`}function Xp(gt){let _t=new WeakMap,xt=null;function vt(bt){if(bt&&bt.isTexture){let Et=bt.mapping,Tt=Et===ae||Et===va,At=Et===sr||Et===ws;if(Tt||At){let wt=_t.get(bt),Rt=wt!==void 0?wt.texture.pmremVersion:0;if(bt.isRenderTargetTexture&&bt.pmremVersion!==Rt){if(xt===null)xt=new Pe(gt);return wt=Tt?xt.fromEquirectangular(bt,wt):xt.fromCubemap(bt,wt),wt.texture.pmremVersion=bt.pmremVersion,_t.set(bt,wt),wt.texture}else if(wt!==void 0)return wt.texture;else{let Pt=bt.image;if(Tt&&Pt&&Pt.height>0||At&&Pt&&yt(Pt)){if(xt===null)xt=new Pe(gt);return wt=Tt?xt.fromEquirectangular(bt):xt.fromCubemap(bt),wt.texture.pmremVersion=bt.pmremVersion,_t.set(bt,wt),bt.addEventListener("dispose",Mt),wt.texture}else return null}}}return bt}function yt(bt){let Et=0,Tt=6;for(let At=0;At<Tt;At++)if(bt[At]!==void 0)Et++;return Et===Tt}function Mt(bt){let Et=bt.target;Et.removeEventListener("dispose",Mt);let Tt=_t.get(Et);if(Tt!==void 0)_t.delete(Et),Tt.dispose()}function St(){if(_t=new WeakMap,xt!==null)xt.dispose(),xt=null}return{get:vt,dispose:St}}function qp(gt){let _t={};function xt(vt){if(_t[vt]!==void 0)return _t[vt];let yt;switch(vt){case"WEBGL_depth_texture":yt=gt.getExtension("WEBGL_depth_texture")||gt.getExtension("MOZ_WEBGL_depth_texture")||gt.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":yt=gt.getExtension("EXT_texture_filter_anisotropic")||gt.getExtension("MOZ_EXT_texture_filter_anisotropic")||gt.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":yt=gt.getExtension("WEBGL_compressed_texture_s3tc")||gt.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||gt.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":yt=gt.getExtension("WEBGL_compressed_texture_pvrtc")||gt.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:yt=gt.getExtension(vt)}return _t[vt]=yt,yt}return{has:function(vt){return xt(vt)!==null},init:function(){xt("EXT_color_buffer_float"),xt("WEBGL_clip_cull_distance"),xt("OES_texture_float_linear"),xt("EXT_color_buffer_half_float"),xt("WEBGL_multisampled_render_to_texture"),xt("WEBGL_render_shared_exponent")},get:function(vt){let yt=xt(vt);if(yt===null)nr("THREE.WebGLRenderer: "+vt+" extension not supported.");return yt}}}function Yp(gt,_t,xt,vt){let yt={},Mt=new WeakMap;function St(wt){let Rt=wt.target;if(Rt.index!==null)_t.remove(Rt.index);for(let Ut in Rt.attributes)_t.remove(Rt.attributes[Ut]);Rt.removeEventListener("dispose",St),delete yt[Rt.id];let Pt=Mt.get(Rt);if(Pt)_t.remove(Pt),Mt.delete(Rt);if(vt.releaseStatesOfGeometry(Rt),Rt.isInstancedBufferGeometry===!0)delete Rt._maxInstanceCount;xt.memory.geometries--}function bt(wt,Rt){if(yt[Rt.id]===!0)return Rt;return Rt.addEventListener("dispose",St),yt[Rt.id]=!0,xt.memory.geometries++,Rt}function Et(wt){let Rt=wt.attributes;for(let Pt in Rt)_t.update(Rt[Pt],gt.ARRAY_BUFFER)}function Tt(wt){let Rt=[],Pt=wt.index,Ut=wt.attributes.position,Ft=0;if(Pt!==null){let kt=Pt.array;Ft=Pt.version;for(let Nt=0,Ht=kt.length;Nt<Ht;Nt+=3){let Yt=kt[Nt+0],Gt=kt[Nt+1],Vt=kt[Nt+2];Rt.push(Yt,Gt,Gt,Vt,Vt,Yt)}}else if(Ut!==void 0){let kt=Ut.array;Ft=Ut.version;for(let Nt=0,Ht=kt.length/3-1;Nt<Ht;Nt+=3){let Yt=Nt+0,Gt=Nt+1,Vt=Nt+2;Rt.push(Yt,Gt,Gt,Vt,Vt,Yt)}}else return;let It=new((Wo(Rt))?ba:Sa)(Rt,1);It.version=Ft;let Ct=Mt.get(wt);if(Ct)_t.remove(Ct);Mt.set(wt,It)}function At(wt){let Rt=Mt.get(wt);if(Rt){let Pt=wt.index;if(Pt!==null){if(Rt.version<Pt.version)Tt(wt)}}else Tt(wt);return Mt.get(wt)}return{get:bt,update:Et,getWireframeAttribute:At}}function Zp(gt,_t,xt){let vt;function yt(Rt){vt=Rt}let Mt,St;function bt(Rt){Mt=Rt.type,St=Rt.bytesPerElement}function Et(Rt,Pt){gt.drawElements(vt,Pt,Mt,Rt*St),xt.update(Pt,vt,1)}function Tt(Rt,Pt,Ut){if(Ut===0)return;gt.drawElementsInstanced(vt,Pt,Mt,Rt*St,Ut),xt.update(Pt,vt,Ut)}function At(Rt,Pt,Ut){if(Ut===0)return;_t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(vt,Pt,0,Mt,Rt,0,Ut);let It=0;for(let Ct=0;Ct<Ut;Ct++)It+=Pt[Ct];xt.update(It,vt,1)}function wt(Rt,Pt,Ut,Ft){if(Ut===0)return;let It=_t.get("WEBGL_multi_draw");if(It===null)for(let Ct=0;Ct<Rt.length;Ct++)Tt(Rt[Ct]/St,Pt[Ct],Ft[Ct]);else{It.multiDrawElementsInstancedWEBGL(vt,Pt,0,Mt,Rt,0,Ft,0,Ut);let Ct=0;for(let kt=0;kt<Ut;kt++)Ct+=Pt[kt]*Ft[kt];xt.update(Ct,vt,1)}}this.setMode=yt,this.setIndex=bt,this.render=Et,this.renderInstances=Tt,this.renderMultiDraw=At,this.renderMultiDrawInstances=wt}function Jp(gt){let _t={geometries:0,textures:0},xt={frame:0,calls:0,triangles:0,points:0,lines:0};function vt(Mt,St,bt){switch(xt.calls++,St){case gt.TRIANGLES:xt.triangles+=bt*(Mt/3);break;case gt.LINES:xt.lines+=bt*(Mt/2);break;case gt.LINE_STRIP:xt.lines+=bt*(Mt-1);break;case gt.LINE_LOOP:xt.lines+=bt*Mt;break;case gt.POINTS:xt.points+=bt*Mt;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",St);break}}function yt(){xt.calls=0,xt.triangles=0,xt.points=0,xt.lines=0}return{memory:_t,render:xt,programs:null,autoReset:!0,reset:yt,update:vt}}function $p(gt,_t,xt){let vt=new WeakMap,yt=new si;function Mt(St,bt,Et){let Tt=St.morphTargetInfluences,At=bt.morphAttributes.position||bt.morphAttributes.normal||bt.morphAttributes.color,wt=At!==void 0?At.length:0,Rt=vt.get(bt);if(Rt===void 0||Rt.count!==wt){let Ot=function(){Vt.dispose(),vt.delete(bt),bt.removeEventListener("dispose",Ot)};if(Rt!==void 0)Rt.texture.dispose();let Pt=bt.morphAttributes.position!==void 0,Ut=bt.morphAttributes.normal!==void 0,Ft=bt.morphAttributes.color!==void 0,It=bt.morphAttributes.position||[],Ct=bt.morphAttributes.normal||[],kt=bt.morphAttributes.color||[],Nt=0;if(Pt===!0)Nt=1;if(Ut===!0)Nt=2;if(Ft===!0)Nt=3;let Ht=bt.attributes.position.count*Nt,Yt=1;if(Ht>_t.maxTextureSize)Yt=Math.ceil(Ht/_t.maxTextureSize),Ht=_t.maxTextureSize;let Gt=new Float32Array(Ht*Yt*4*wt),Vt=new Ma(Gt,Ht,Yt,wt);Vt.type=_,Vt.needsUpdate=!0;let Kt=Nt*4;for(let Bt=0;Bt<wt;Bt++){let Wt=It[Bt],en=Ct[Bt],rn=kt[Bt],tn=Ht*Yt*4*Bt;for(let hn=0;hn<Wt.count;hn++){let an=hn*Kt;if(Pt===!0)yt.fromBufferAttribute(Wt,hn),Gt[tn+an+0]=yt.x,Gt[tn+an+1]=yt.y,Gt[tn+an+2]=yt.z,Gt[tn+an+3]=0;if(Ut===!0)yt.fromBufferAttribute(en,hn),Gt[tn+an+4]=yt.x,Gt[tn+an+5]=yt.y,Gt[tn+an+6]=yt.z,Gt[tn+an+7]=0;if(Ft===!0)yt.fromBufferAttribute(rn,hn),Gt[tn+an+8]=yt.x,Gt[tn+an+9]=yt.y,Gt[tn+an+10]=yt.z,Gt[tn+an+11]=rn.itemSize===4?yt.w:1}}Rt={count:wt,texture:Vt,size:new i(Ht,Yt)},vt.set(bt,Rt),bt.addEventListener("dispose",Ot)}if(St.isInstancedMesh===!0&&St.morphTexture!==null)Et.getUniforms().setValue(gt,"morphTexture",St.morphTexture,xt);else{let Pt=0;for(let Ft=0;Ft<Tt.length;Ft++)Pt+=Tt[Ft];let Ut=bt.morphTargetsRelative?1:1-Pt;Et.getUniforms().setValue(gt,"morphTargetBaseInfluence",Ut),Et.getUniforms().setValue(gt,"morphTargetInfluences",Tt)}Et.getUniforms().setValue(gt,"morphTargetsTexture",Rt.texture,xt),Et.getUniforms().setValue(gt,"morphTargetsTextureSize",Rt.size)}return{update:Mt}}function Kp(gt,_t,xt,vt){let yt=new WeakMap;function Mt(Et){let Tt=vt.render.frame,At=Et.geometry,wt=_t.get(Et,At);if(yt.get(wt)!==Tt)_t.update(wt),yt.set(wt,Tt);if(Et.isInstancedMesh){if(Et.hasEventListener("dispose",bt)===!1)Et.addEventListener("dispose",bt);if(yt.get(Et)!==Tt){if(xt.update(Et.instanceMatrix,gt.ARRAY_BUFFER),Et.instanceColor!==null)xt.update(Et.instanceColor,gt.ARRAY_BUFFER);yt.set(Et,Tt)}}if(Et.isSkinnedMesh){let Rt=Et.skeleton;if(yt.get(Rt)!==Tt)Rt.update(),yt.set(Rt,Tt)}return wt}function St(){yt=new WeakMap}function bt(Et){let Tt=Et.target;if(Tt.removeEventListener("dispose",bt),xt.remove(Tt.instanceMatrix),Tt.instanceColor!==null)xt.remove(Tt.instanceColor)}return{update:Mt,dispose:St}}var Nh=new b,_h=new Aa(1,1),Fh=new Ma,Oh=new Ve,Bh=new Ta,xh=[],vh=[],yh=new Float32Array(16),Mh=new Float32Array(9),Sh=new Float32Array(4);function cr(gt,_t,xt){let vt=gt[0];if(vt<=0||vt>0)return gt;let yt=_t*xt,Mt=xh[yt];if(Mt===void 0)Mt=new Float32Array(yt),xh[yt]=Mt;if(_t!==0){vt.toArray(Mt,0);for(let St=1,bt=0;St!==_t;++St)bt+=xt,gt[St].toArray(Mt,bt)}return Mt}function yi(gt,_t){if(gt.length!==_t.length)return!1;for(let xt=0,vt=gt.length;xt<vt;xt++)if(gt[xt]!==_t[xt])return!1;return!0}function Mi(gt,_t){for(let xt=0,vt=_t.length;xt<vt;xt++)gt[xt]=_t[xt]}function Ua(gt,_t){let xt=vh[_t];if(xt===void 0)xt=new Int32Array(_t),vh[_t]=xt;for(let vt=0;vt!==_t;++vt)xt[vt]=gt.allocateTextureUnit();return xt}function Qp(gt,_t){let xt=this.cache;if(xt[0]===_t)return;gt.uniform1f(this.addr,_t),xt[0]=_t}function jp(gt,_t){let xt=this.cache;if(_t.x!==void 0){if(xt[0]!==_t.x||xt[1]!==_t.y)gt.uniform2f(this.addr,_t.x,_t.y),xt[0]=_t.x,xt[1]=_t.y}else{if(yi(xt,_t))return;gt.uniform2fv(this.addr,_t),Mi(xt,_t)}}function tm(gt,_t){let xt=this.cache;if(_t.x!==void 0){if(xt[0]!==_t.x||xt[1]!==_t.y||xt[2]!==_t.z)gt.uniform3f(this.addr,_t.x,_t.y,_t.z),xt[0]=_t.x,xt[1]=_t.y,xt[2]=_t.z}else if(_t.r!==void 0){if(xt[0]!==_t.r||xt[1]!==_t.g||xt[2]!==_t.b)gt.uniform3f(this.addr,_t.r,_t.g,_t.b),xt[0]=_t.r,xt[1]=_t.g,xt[2]=_t.b}else{if(yi(xt,_t))return;gt.uniform3fv(this.addr,_t),Mi(xt,_t)}}function em(gt,_t){let xt=this.cache;if(_t.x!==void 0){if(xt[0]!==_t.x||xt[1]!==_t.y||xt[2]!==_t.z||xt[3]!==_t.w)gt.uniform4f(this.addr,_t.x,_t.y,_t.z,_t.w),xt[0]=_t.x,xt[1]=_t.y,xt[2]=_t.z,xt[3]=_t.w}else{if(yi(xt,_t))return;gt.uniform4fv(this.addr,_t),Mi(xt,_t)}}function nm(gt,_t){let xt=this.cache,vt=_t.elements;if(vt===void 0){if(yi(xt,_t))return;gt.uniformMatrix2fv(this.addr,!1,_t),Mi(xt,_t)}else{if(yi(xt,vt))return;Sh.set(vt),gt.uniformMatrix2fv(this.addr,!1,Sh),Mi(xt,vt)}}function im(gt,_t){let xt=this.cache,vt=_t.elements;if(vt===void 0){if(yi(xt,_t))return;gt.uniformMatrix3fv(this.addr,!1,_t),Mi(xt,_t)}else{if(yi(xt,vt))return;Mh.set(vt),gt.uniformMatrix3fv(this.addr,!1,Mh),Mi(xt,vt)}}function sm(gt,_t){let xt=this.cache,vt=_t.elements;if(vt===void 0){if(yi(xt,_t))return;gt.uniformMatrix4fv(this.addr,!1,_t),Mi(xt,_t)}else{if(yi(xt,vt))return;yh.set(vt),gt.uniformMatrix4fv(this.addr,!1,yh),Mi(xt,vt)}}function rm(gt,_t){let xt=this.cache;if(xt[0]===_t)return;gt.uniform1i(this.addr,_t),xt[0]=_t}function am(gt,_t){let xt=this.cache;if(_t.x!==void 0){if(xt[0]!==_t.x||xt[1]!==_t.y)gt.uniform2i(this.addr,_t.x,_t.y),xt[0]=_t.x,xt[1]=_t.y}else{if(yi(xt,_t))return;gt.uniform2iv(this.addr,_t),Mi(xt,_t)}}function om(gt,_t){let xt=this.cache;if(_t.x!==void 0){if(xt[0]!==_t.x||xt[1]!==_t.y||xt[2]!==_t.z)gt.uniform3i(this.addr,_t.x,_t.y,_t.z),xt[0]=_t.x,xt[1]=_t.y,xt[2]=_t.z}else{if(yi(xt,_t))return;gt.uniform3iv(this.addr,_t),Mi(xt,_t)}}function lm(gt,_t){let xt=this.cache;if(_t.x!==void 0){if(xt[0]!==_t.x||xt[1]!==_t.y||xt[2]!==_t.z||xt[3]!==_t.w)gt.uniform4i(this.addr,_t.x,_t.y,_t.z,_t.w),xt[0]=_t.x,xt[1]=_t.y,xt[2]=_t.z,xt[3]=_t.w}else{if(yi(xt,_t))return;gt.uniform4iv(this.addr,_t),Mi(xt,_t)}}function cm(gt,_t){let xt=this.cache;if(xt[0]===_t)return;gt.uniform1ui(this.addr,_t),xt[0]=_t}function hm(gt,_t){let xt=this.cache;if(_t.x!==void 0){if(xt[0]!==_t.x||xt[1]!==_t.y)gt.uniform2ui(this.addr,_t.x,_t.y),xt[0]=_t.x,xt[1]=_t.y}else{if(yi(xt,_t))return;gt.uniform2uiv(this.addr,_t),Mi(xt,_t)}}function um(gt,_t){let xt=this.cache;if(_t.x!==void 0){if(xt[0]!==_t.x||xt[1]!==_t.y||xt[2]!==_t.z)gt.uniform3ui(this.addr,_t.x,_t.y,_t.z),xt[0]=_t.x,xt[1]=_t.y,xt[2]=_t.z}else{if(yi(xt,_t))return;gt.uniform3uiv(this.addr,_t),Mi(xt,_t)}}function dm(gt,_t){let xt=this.cache;if(_t.x!==void 0){if(xt[0]!==_t.x||xt[1]!==_t.y||xt[2]!==_t.z||xt[3]!==_t.w)gt.uniform4ui(this.addr,_t.x,_t.y,_t.z,_t.w),xt[0]=_t.x,xt[1]=_t.y,xt[2]=_t.z,xt[3]=_t.w}else{if(yi(xt,_t))return;gt.uniform4uiv(this.addr,_t),Mi(xt,_t)}}function fm(gt,_t,xt){let vt=this.cache,yt=xt.allocateTextureUnit();if(vt[0]!==yt)gt.uniform1i(this.addr,yt),vt[0]=yt;let Mt;if(this.type===gt.SAMPLER_2D_SHADOW)_h.compareFunction=ko,Mt=_h;else Mt=Nh;xt.setTexture2D(_t||Mt,yt)}function pm(gt,_t,xt){let vt=this.cache,yt=xt.allocateTextureUnit();if(vt[0]!==yt)gt.uniform1i(this.addr,yt),vt[0]=yt;xt.setTexture3D(_t||Oh,yt)}function mm(gt,_t,xt){let vt=this.cache,yt=xt.allocateTextureUnit();if(vt[0]!==yt)gt.uniform1i(this.addr,yt),vt[0]=yt;xt.setTextureCube(_t||Bh,yt)}function gm(gt,_t,xt){let vt=this.cache,yt=xt.allocateTextureUnit();if(vt[0]!==yt)gt.uniform1i(this.addr,yt),vt[0]=yt;xt.setTexture2DArray(_t||Fh,yt)}function _m(gt){switch(gt){case 5126:return Qp;case 35664:return jp;case 35665:return tm;case 35666:return em;case 35674:return nm;case 35675:return im;case 35676:return sm;case 5124:case 35670:return rm;case 35667:case 35671:return am;case 35668:case 35672:return om;case 35669:case 35673:return lm;case 5125:return cm;case 36294:return hm;case 36295:return um;case 36296:return dm;case 35678:case 36198:case 36298:case 36306:case 35682:return fm;case 35679:case 36299:case 36307:return pm;case 35680:case 36300:case 36308:case 36293:return mm;case 36289:case 36303:case 36311:case 36292:return gm}}function xm(gt,_t){gt.uniform1fv(this.addr,_t)}function vm(gt,_t){let xt=cr(_t,this.size,2);gt.uniform2fv(this.addr,xt)}function ym(gt,_t){let xt=cr(_t,this.size,3);gt.uniform3fv(this.addr,xt)}function Mm(gt,_t){let xt=cr(_t,this.size,4);gt.uniform4fv(this.addr,xt)}function Sm(gt,_t){let xt=cr(_t,this.size,4);gt.uniformMatrix2fv(this.addr,!1,xt)}function bm(gt,_t){let xt=cr(_t,this.size,9);gt.uniformMatrix3fv(this.addr,!1,xt)}function Em(gt,_t){let xt=cr(_t,this.size,16);gt.uniformMatrix4fv(this.addr,!1,xt)}function Tm(gt,_t){gt.uniform1iv(this.addr,_t)}function Am(gt,_t){gt.uniform2iv(this.addr,_t)}function wm(gt,_t){gt.uniform3iv(this.addr,_t)}function Rm(gt,_t){gt.uniform4iv(this.addr,_t)}function Cm(gt,_t){gt.uniform1uiv(this.addr,_t)}function Im(gt,_t){gt.uniform2uiv(this.addr,_t)}function Pm(gt,_t){gt.uniform3uiv(this.addr,_t)}function Lm(gt,_t){gt.uniform4uiv(this.addr,_t)}function Dm(gt,_t,xt){let vt=this.cache,yt=_t.length,Mt=Ua(xt,yt);if(!yi(vt,Mt))gt.uniform1iv(this.addr,Mt),Mi(vt,Mt);for(let St=0;St!==yt;++St)xt.setTexture2D(_t[St]||Nh,Mt[St])}function Um(gt,_t,xt){let vt=this.cache,yt=_t.length,Mt=Ua(xt,yt);if(!yi(vt,Mt))gt.uniform1iv(this.addr,Mt),Mi(vt,Mt);for(let St=0;St!==yt;++St)xt.setTexture3D(_t[St]||Oh,Mt[St])}function Nm(gt,_t,xt){let vt=this.cache,yt=_t.length,Mt=Ua(xt,yt);if(!yi(vt,Mt))gt.uniform1iv(this.addr,Mt),Mi(vt,Mt);for(let St=0;St!==yt;++St)xt.setTextureCube(_t[St]||Bh,Mt[St])}function Fm(gt,_t,xt){let vt=this.cache,yt=_t.length,Mt=Ua(xt,yt);if(!yi(vt,Mt))gt.uniform1iv(this.addr,Mt),Mi(vt,Mt);for(let St=0;St!==yt;++St)xt.setTexture2DArray(_t[St]||Fh,Mt[St])}function Om(gt){switch(gt){case 5126:return xm;case 35664:return vm;case 35665:return ym;case 35666:return Mm;case 35674:return Sm;case 35675:return bm;case 35676:return Em;case 5124:case 35670:return Tm;case 35667:case 35671:return Am;case 35668:case 35672:return wm;case 35669:case 35673:return Rm;case 5125:return Cm;case 36294:return Im;case 36295:return Pm;case 36296:return Lm;case 35678:case 36198:case 36298:case 36306:case 35682:return Dm;case 35679:case 36299:case 36307:return Um;case 35680:case 36300:case 36308:case 36293:return Nm;case 36289:case 36303:case 36311:case 36292:return Fm}}class zh{constructor(gt,_t,xt){this.id=gt,this.addr=xt,this.cache=[],this.type=_t.type,this.setValue=_m(_t.type)}}class kh{constructor(gt,_t,xt){this.id=gt,this.addr=xt,this.cache=[],this.type=_t.type,this.size=_t.size,this.setValue=Om(_t.type)}}class Hh{constructor(gt){this.id=gt,this.seq=[],this.map={}}setValue(gt,_t,xt){let vt=this.seq;for(let yt=0,Mt=vt.length;yt!==Mt;++yt){let St=vt[yt];St.setValue(gt,_t[St.id],xt)}}}var fl=/(\w+)(\])?(\[|\.)?/g;function bh(gt,_t){gt.seq.push(_t),gt.map[_t.id]=_t}function Bm(gt,_t,xt){let vt=gt.name,yt=vt.length;fl.lastIndex=0;while(!0){let Mt=fl.exec(vt),St=fl.lastIndex,bt=Mt[1],Et=Mt[2]==="]",Tt=Mt[3];if(Et)bt=bt|0;if(Tt===void 0||Tt==="["&&St+2===yt){bh(xt,Tt===void 0?new zh(bt,gt,_t):new kh(bt,gt,_t));break}else{let wt=xt.map[bt];if(wt===void 0)wt=new Hh(bt),bh(xt,wt);xt=wt}}}class Ur{constructor(gt,_t){this.seq=[],this.map={};let xt=gt.getProgramParameter(_t,gt.ACTIVE_UNIFORMS);for(let vt=0;vt<xt;++vt){let yt=gt.getActiveUniform(_t,vt),Mt=gt.getUniformLocation(_t,yt.name);Bm(yt,Mt,this)}}setValue(gt,_t,xt,vt){let yt=this.map[_t];if(yt!==void 0)yt.setValue(gt,xt,vt)}setOptional(gt,_t,xt){let vt=_t[xt];if(vt!==void 0)this.setValue(gt,xt,vt)}static upload(gt,_t,xt,vt){for(let yt=0,Mt=_t.length;yt!==Mt;++yt){let St=_t[yt],bt=xt[St.id];if(bt.needsUpdate!==!1)St.setValue(gt,bt.value,vt)}}static seqWithValue(gt,_t){let xt=[];for(let vt=0,yt=gt.length;vt!==yt;++vt){let Mt=gt[vt];if(Mt.id in _t)xt.push(Mt)}return xt}}function Eh(gt,_t,xt){let vt=gt.createShader(_t);return gt.shaderSource(vt,xt),gt.compileShader(vt),vt}var zm=37297,km=0;function Hm(gt,_t){let xt=gt.split(`
`),vt=[],yt=Math.max(_t-6,0),Mt=Math.min(_t+6,xt.length);for(let St=yt;St<Mt;St++){let bt=St+1;vt.push(`${bt===_t?">":" "} ${bt}: ${xt[St]}`)}return vt.join(`
`)}var Th=new $n;function Gm(gt){o._getMatrix(Th,o.workingColorSpace,gt);let _t=`mat3( ${Th.elements.map((xt)=>xt.toFixed(4))} )`;switch(o.getTransfer(gt)){case zo:return[_t,"LinearTransferOETF"];case hi:return[_t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",gt),[_t,"LinearTransferOETF"]}}function Ah(gt,_t,xt){let vt=gt.getShaderParameter(_t,gt.COMPILE_STATUS),Mt=(gt.getShaderInfoLog(_t)||"").trim();if(vt&&Mt==="")return"";let St=/ERROR: 0:(\d+)/.exec(Mt);if(St){let bt=parseInt(St[1]);return xt.toUpperCase()+`

`+Mt+`

`+Hm(gt.getShaderSource(_t),bt)}else return Mt}function Vm(gt,_t){let xt=Gm(_t);return[`vec4 ${gt}( vec4 value ) {`,`	return ${xt[1]}( vec4( value.rgb * ${xt[0]}, value.a ) );`,"}"].join(`
`)}function Wm(gt,_t){let xt;switch(_t){case Uc:xt="Linear";break;case Nc:xt="Reinhard";break;case Fc:xt="Cineon";break;case De:xt="ACESFilmic";break;case Bc:xt="AgX";break;case zc:xt="Neutral";break;case Oc:xt="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",_t),xt="Linear"}return"vec3 "+gt+"( vec3 color ) { return "+xt+"ToneMapping( color ); }"}var Da=new e;function Xm(){o.getLuminanceCoefficients(Da);let gt=Da.x.toFixed(4),_t=Da.y.toFixed(4),xt=Da.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${gt}, ${_t}, ${xt} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function qm(gt){return[gt.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",gt.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dr).join(`
`)}function Ym(gt){let _t=[];for(let xt in gt){let vt=gt[xt];if(vt===!1)continue;_t.push("#define "+xt+" "+vt)}return _t.join(`
`)}function Zm(gt,_t){let xt={},vt=gt.getProgramParameter(_t,gt.ACTIVE_ATTRIBUTES);for(let yt=0;yt<vt;yt++){let Mt=gt.getActiveAttrib(_t,yt),St=Mt.name,bt=1;if(Mt.type===gt.FLOAT_MAT2)bt=2;if(Mt.type===gt.FLOAT_MAT3)bt=3;if(Mt.type===gt.FLOAT_MAT4)bt=4;xt[St]={type:Mt.type,location:gt.getAttribLocation(_t,St),locationSize:bt}}return xt}function Dr(gt){return gt!==""}function wh(gt,_t){let xt=_t.numSpotLightShadows+_t.numSpotLightMaps-_t.numSpotLightShadowsWithMaps;return gt.replace(/NUM_DIR_LIGHTS/g,_t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,_t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,_t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,xt).replace(/NUM_RECT_AREA_LIGHTS/g,_t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,_t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,_t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,_t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,_t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,_t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,_t.numPointLightShadows)}function Rh(gt,_t){return gt.replace(/NUM_CLIPPING_PLANES/g,_t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,_t.numClippingPlanes-_t.numClipIntersection)}var Jm=/^[ \t]*#include +<([\w\d./]+)>/gm;function pl(gt){return gt.replace(Jm,Km)}var $m=new Map;function Km(gt,_t){let xt=Kn[_t];if(xt===void 0){let vt=$m.get(_t);if(vt!==void 0)xt=Kn[vt],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',_t,vt);else throw Error("Can not resolve #include <"+_t+">")}return pl(xt)}var Qm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ch(gt){return gt.replace(Qm,jm)}function jm(gt,_t,xt,vt){let yt="";for(let Mt=parseInt(_t);Mt<parseInt(xt);Mt++)yt+=vt.replace(/\[\s*i\s*\]/g,"[ "+Mt+" ]").replace(/UNROLLED_LOOP_INDEX/g,Mt);return yt}function Ih(gt){let _t=`precision ${gt.precision} float;
	precision ${gt.precision} int;
	precision ${gt.precision} sampler2D;
	precision ${gt.precision} samplerCube;
	precision ${gt.precision} sampler3D;
	precision ${gt.precision} sampler2DArray;
	precision ${gt.precision} sampler2DShadow;
	precision ${gt.precision} samplerCubeShadow;
	precision ${gt.precision} sampler2DArrayShadow;
	precision ${gt.precision} isampler2D;
	precision ${gt.precision} isampler3D;
	precision ${gt.precision} isamplerCube;
	precision ${gt.precision} isampler2DArray;
	precision ${gt.precision} usampler2D;
	precision ${gt.precision} usampler3D;
	precision ${gt.precision} usamplerCube;
	precision ${gt.precision} usampler2DArray;
	`;if(gt.precision==="highp")_t+=`
#define HIGH_PRECISION`;else if(gt.precision==="mediump")_t+=`
#define MEDIUM_PRECISION`;else if(gt.precision==="lowp")_t+=`
#define LOW_PRECISION`;return _t}function tg(gt){let _t="SHADOWMAP_TYPE_BASIC";if(gt.shadowMapType===mo)_t="SHADOWMAP_TYPE_PCF";else if(gt.shadowMapType===hc)_t="SHADOWMAP_TYPE_PCF_SOFT";else if(gt.shadowMapType===$i)_t="SHADOWMAP_TYPE_VSM";return _t}function eg(gt){let _t="ENVMAP_TYPE_CUBE";if(gt.envMap)switch(gt.envMapMode){case sr:case ws:_t="ENVMAP_TYPE_CUBE";break;case Ar:_t="ENVMAP_TYPE_CUBE_UV";break}return _t}function ng(gt){let _t="ENVMAP_MODE_REFLECTION";if(gt.envMap)switch(gt.envMapMode){case ws:_t="ENVMAP_MODE_REFRACTION";break}return _t}function ig(gt){let _t="ENVMAP_BLENDING_NONE";if(gt.envMap)switch(gt.combine){case Pc:_t="ENVMAP_BLENDING_MULTIPLY";break;case Lc:_t="ENVMAP_BLENDING_MIX";break;case Dc:_t="ENVMAP_BLENDING_ADD";break}return _t}function sg(gt){let _t=gt.envMapCubeUVHeight;if(_t===null)return null;let xt=Math.log2(_t)-2,vt=1/_t;return{texelWidth:1/(3*Math.max(Math.pow(2,xt),112)),texelHeight:vt,maxMip:xt}}function rg(gt,_t,xt,vt){let yt=gt.getContext(),{defines:Mt,vertexShader:St,fragmentShader:bt}=xt,Et=tg(xt),Tt=eg(xt),At=ng(xt),wt=ig(xt),Rt=sg(xt),Pt=qm(xt),Ut=Ym(Mt),Ft=yt.createProgram(),It,Ct,kt=xt.glslVersion?"#version "+xt.glslVersion+`
`:"";if(xt.isRawShaderMaterial){if(It=["#define SHADER_TYPE "+xt.shaderType,"#define SHADER_NAME "+xt.shaderName,Ut].filter(Dr).join(`
`),It.length>0)It+=`
`;if(Ct=["#define SHADER_TYPE "+xt.shaderType,"#define SHADER_NAME "+xt.shaderName,Ut].filter(Dr).join(`
`),Ct.length>0)Ct+=`
`}else It=[Ih(xt),"#define SHADER_TYPE "+xt.shaderType,"#define SHADER_NAME "+xt.shaderName,Ut,xt.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",xt.batching?"#define USE_BATCHING":"",xt.batchingColor?"#define USE_BATCHING_COLOR":"",xt.instancing?"#define USE_INSTANCING":"",xt.instancingColor?"#define USE_INSTANCING_COLOR":"",xt.instancingMorph?"#define USE_INSTANCING_MORPH":"",xt.useFog&&xt.fog?"#define USE_FOG":"",xt.useFog&&xt.fogExp2?"#define FOG_EXP2":"",xt.map?"#define USE_MAP":"",xt.envMap?"#define USE_ENVMAP":"",xt.envMap?"#define "+At:"",xt.lightMap?"#define USE_LIGHTMAP":"",xt.aoMap?"#define USE_AOMAP":"",xt.bumpMap?"#define USE_BUMPMAP":"",xt.normalMap?"#define USE_NORMALMAP":"",xt.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",xt.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",xt.displacementMap?"#define USE_DISPLACEMENTMAP":"",xt.emissiveMap?"#define USE_EMISSIVEMAP":"",xt.anisotropy?"#define USE_ANISOTROPY":"",xt.anisotropyMap?"#define USE_ANISOTROPYMAP":"",xt.clearcoatMap?"#define USE_CLEARCOATMAP":"",xt.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",xt.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",xt.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",xt.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",xt.specularMap?"#define USE_SPECULARMAP":"",xt.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",xt.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",xt.roughnessMap?"#define USE_ROUGHNESSMAP":"",xt.metalnessMap?"#define USE_METALNESSMAP":"",xt.alphaMap?"#define USE_ALPHAMAP":"",xt.alphaHash?"#define USE_ALPHAHASH":"",xt.transmission?"#define USE_TRANSMISSION":"",xt.transmissionMap?"#define USE_TRANSMISSIONMAP":"",xt.thicknessMap?"#define USE_THICKNESSMAP":"",xt.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",xt.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",xt.mapUv?"#define MAP_UV "+xt.mapUv:"",xt.alphaMapUv?"#define ALPHAMAP_UV "+xt.alphaMapUv:"",xt.lightMapUv?"#define LIGHTMAP_UV "+xt.lightMapUv:"",xt.aoMapUv?"#define AOMAP_UV "+xt.aoMapUv:"",xt.emissiveMapUv?"#define EMISSIVEMAP_UV "+xt.emissiveMapUv:"",xt.bumpMapUv?"#define BUMPMAP_UV "+xt.bumpMapUv:"",xt.normalMapUv?"#define NORMALMAP_UV "+xt.normalMapUv:"",xt.displacementMapUv?"#define DISPLACEMENTMAP_UV "+xt.displacementMapUv:"",xt.metalnessMapUv?"#define METALNESSMAP_UV "+xt.metalnessMapUv:"",xt.roughnessMapUv?"#define ROUGHNESSMAP_UV "+xt.roughnessMapUv:"",xt.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+xt.anisotropyMapUv:"",xt.clearcoatMapUv?"#define CLEARCOATMAP_UV "+xt.clearcoatMapUv:"",xt.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+xt.clearcoatNormalMapUv:"",xt.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+xt.clearcoatRoughnessMapUv:"",xt.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+xt.iridescenceMapUv:"",xt.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+xt.iridescenceThicknessMapUv:"",xt.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+xt.sheenColorMapUv:"",xt.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+xt.sheenRoughnessMapUv:"",xt.specularMapUv?"#define SPECULARMAP_UV "+xt.specularMapUv:"",xt.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+xt.specularColorMapUv:"",xt.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+xt.specularIntensityMapUv:"",xt.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+xt.transmissionMapUv:"",xt.thicknessMapUv?"#define THICKNESSMAP_UV "+xt.thicknessMapUv:"",xt.vertexTangents&&xt.flatShading===!1?"#define USE_TANGENT":"",xt.vertexColors?"#define USE_COLOR":"",xt.vertexAlphas?"#define USE_COLOR_ALPHA":"",xt.vertexUv1s?"#define USE_UV1":"",xt.vertexUv2s?"#define USE_UV2":"",xt.vertexUv3s?"#define USE_UV3":"",xt.pointsUvs?"#define USE_POINTS_UV":"",xt.flatShading?"#define FLAT_SHADED":"",xt.skinning?"#define USE_SKINNING":"",xt.morphTargets?"#define USE_MORPHTARGETS":"",xt.morphNormals&&xt.flatShading===!1?"#define USE_MORPHNORMALS":"",xt.morphColors?"#define USE_MORPHCOLORS":"",xt.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+xt.morphTextureStride:"",xt.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+xt.morphTargetsCount:"",xt.doubleSided?"#define DOUBLE_SIDED":"",xt.flipSided?"#define FLIP_SIDED":"",xt.shadowMapEnabled?"#define USE_SHADOWMAP":"",xt.shadowMapEnabled?"#define "+Et:"",xt.sizeAttenuation?"#define USE_SIZEATTENUATION":"",xt.numLightProbes>0?"#define USE_LIGHT_PROBES":"",xt.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",xt.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Dr).join(`
`),Ct=[Ih(xt),"#define SHADER_TYPE "+xt.shaderType,"#define SHADER_NAME "+xt.shaderName,Ut,xt.useFog&&xt.fog?"#define USE_FOG":"",xt.useFog&&xt.fogExp2?"#define FOG_EXP2":"",xt.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",xt.map?"#define USE_MAP":"",xt.matcap?"#define USE_MATCAP":"",xt.envMap?"#define USE_ENVMAP":"",xt.envMap?"#define "+Tt:"",xt.envMap?"#define "+At:"",xt.envMap?"#define "+wt:"",Rt?"#define CUBEUV_TEXEL_WIDTH "+Rt.texelWidth:"",Rt?"#define CUBEUV_TEXEL_HEIGHT "+Rt.texelHeight:"",Rt?"#define CUBEUV_MAX_MIP "+Rt.maxMip+".0":"",xt.lightMap?"#define USE_LIGHTMAP":"",xt.aoMap?"#define USE_AOMAP":"",xt.bumpMap?"#define USE_BUMPMAP":"",xt.normalMap?"#define USE_NORMALMAP":"",xt.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",xt.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",xt.emissiveMap?"#define USE_EMISSIVEMAP":"",xt.anisotropy?"#define USE_ANISOTROPY":"",xt.anisotropyMap?"#define USE_ANISOTROPYMAP":"",xt.clearcoat?"#define USE_CLEARCOAT":"",xt.clearcoatMap?"#define USE_CLEARCOATMAP":"",xt.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",xt.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",xt.dispersion?"#define USE_DISPERSION":"",xt.iridescence?"#define USE_IRIDESCENCE":"",xt.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",xt.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",xt.specularMap?"#define USE_SPECULARMAP":"",xt.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",xt.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",xt.roughnessMap?"#define USE_ROUGHNESSMAP":"",xt.metalnessMap?"#define USE_METALNESSMAP":"",xt.alphaMap?"#define USE_ALPHAMAP":"",xt.alphaTest?"#define USE_ALPHATEST":"",xt.alphaHash?"#define USE_ALPHAHASH":"",xt.sheen?"#define USE_SHEEN":"",xt.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",xt.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",xt.transmission?"#define USE_TRANSMISSION":"",xt.transmissionMap?"#define USE_TRANSMISSIONMAP":"",xt.thicknessMap?"#define USE_THICKNESSMAP":"",xt.vertexTangents&&xt.flatShading===!1?"#define USE_TANGENT":"",xt.vertexColors||xt.instancingColor||xt.batchingColor?"#define USE_COLOR":"",xt.vertexAlphas?"#define USE_COLOR_ALPHA":"",xt.vertexUv1s?"#define USE_UV1":"",xt.vertexUv2s?"#define USE_UV2":"",xt.vertexUv3s?"#define USE_UV3":"",xt.pointsUvs?"#define USE_POINTS_UV":"",xt.gradientMap?"#define USE_GRADIENTMAP":"",xt.flatShading?"#define FLAT_SHADED":"",xt.doubleSided?"#define DOUBLE_SIDED":"",xt.flipSided?"#define FLIP_SIDED":"",xt.shadowMapEnabled?"#define USE_SHADOWMAP":"",xt.shadowMapEnabled?"#define "+Et:"",xt.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",xt.numLightProbes>0?"#define USE_LIGHT_PROBES":"",xt.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",xt.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",xt.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",xt.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",xt.toneMapping!==ls?"#define TONE_MAPPING":"",xt.toneMapping!==ls?Kn.tonemapping_pars_fragment:"",xt.toneMapping!==ls?Wm("toneMapping",xt.toneMapping):"",xt.dithering?"#define DITHERING":"",xt.opaque?"#define OPAQUE":"",Kn.colorspace_pars_fragment,Vm("linearToOutputTexel",xt.outputColorSpace),Xm(),xt.useDepthPacking?"#define DEPTH_PACKING "+xt.depthPacking:"",`
`].filter(Dr).join(`
`);if(St=pl(St),St=wh(St,xt),St=Rh(St,xt),bt=pl(bt),bt=wh(bt,xt),bt=Rh(bt,xt),St=Ch(St),bt=Ch(bt),xt.isRawShaderMaterial!==!0)kt=`#version 300 es
`,It=[Pt,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+It,Ct=["#define varying in",xt.glslVersion===Ho?"":"layout(location = 0) out highp vec4 pc_fragColor;",xt.glslVersion===Ho?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+Ct;let Nt=kt+It+St,Ht=kt+Ct+bt,Yt=Eh(yt,yt.VERTEX_SHADER,Nt),Gt=Eh(yt,yt.FRAGMENT_SHADER,Ht);if(yt.attachShader(Ft,Yt),yt.attachShader(Ft,Gt),xt.index0AttributeName!==void 0)yt.bindAttribLocation(Ft,0,xt.index0AttributeName);else if(xt.morphTargets===!0)yt.bindAttribLocation(Ft,0,"position");yt.linkProgram(Ft);function Vt(Wt){if(gt.debug.checkShaderErrors){let en=yt.getProgramInfoLog(Ft)||"",rn=yt.getShaderInfoLog(Yt)||"",tn=yt.getShaderInfoLog(Gt)||"",hn=en.trim(),an=rn.trim(),fn=tn.trim(),nn=!0,Mn=!0;if(yt.getProgramParameter(Ft,yt.LINK_STATUS)===!1)if(nn=!1,typeof gt.debug.onShaderError==="function")gt.debug.onShaderError(yt,Ft,Yt,Gt);else{let An=Ah(yt,Yt,"vertex"),Wn=Ah(yt,Gt,"fragment");console.error("THREE.WebGLProgram: Shader Error "+yt.getError()+" - VALIDATE_STATUS "+yt.getProgramParameter(Ft,yt.VALIDATE_STATUS)+`

Material Name: `+Wt.name+`
Material Type: `+Wt.type+`

Program Info Log: `+hn+`
`+An+`
`+Wn)}else if(hn!=="")console.warn("THREE.WebGLProgram: Program Info Log:",hn);else if(an===""||fn==="")Mn=!1;if(Mn)Wt.diagnostics={runnable:nn,programLog:hn,vertexShader:{log:an,prefix:It},fragmentShader:{log:fn,prefix:Ct}}}yt.deleteShader(Yt),yt.deleteShader(Gt),Kt=new Ur(yt,Ft),Ot=Zm(yt,Ft)}let Kt;this.getUniforms=function(){if(Kt===void 0)Vt(this);return Kt};let Ot;this.getAttributes=function(){if(Ot===void 0)Vt(this);return Ot};let Bt=xt.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(Bt===!1)Bt=yt.getProgramParameter(Ft,zm);return Bt},this.destroy=function(){vt.releaseStatesOfProgram(this),yt.deleteProgram(Ft),this.program=void 0},this.type=xt.shaderType,this.name=xt.shaderName,this.id=km++,this.cacheKey=_t,this.usedTimes=1,this.program=Ft,this.vertexShader=Yt,this.fragmentShader=Gt,this}var ag=0;class Gh{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(gt){let{vertexShader:_t,fragmentShader:xt}=gt,vt=this._getShaderStage(_t),yt=this._getShaderStage(xt),Mt=this._getShaderCacheForMaterial(gt);if(Mt.has(vt)===!1)Mt.add(vt),vt.usedTimes++;if(Mt.has(yt)===!1)Mt.add(yt),yt.usedTimes++;return this}remove(gt){let _t=this.materialCache.get(gt);for(let xt of _t)if(xt.usedTimes--,xt.usedTimes===0)this.shaderCache.delete(xt.code);return this.materialCache.delete(gt),this}getVertexShaderID(gt){return this._getShaderStage(gt.vertexShader).id}getFragmentShaderID(gt){return this._getShaderStage(gt.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(gt){let _t=this.materialCache,xt=_t.get(gt);if(xt===void 0)xt=new Set,_t.set(gt,xt);return xt}_getShaderStage(gt){let _t=this.shaderCache,xt=_t.get(gt);if(xt===void 0)xt=new Vh(gt),_t.set(gt,xt);return xt}}class Vh{constructor(gt){this.id=ag++,this.code=gt,this.usedTimes=0}}function og(gt,_t,xt,vt,yt,Mt,St){let bt=new Ir,Et=new Gh,Tt=new Set,At=[],{logarithmicDepthBuffer:wt,vertexTextures:Rt,precision:Pt}=yt,Ut={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function Ft(Ot){if(Tt.add(Ot),Ot===0)return"uv";return`uv${Ot}`}function It(Ot,Bt,Wt,en,rn){let tn=en.fog,hn=rn.geometry,an=Ot.isMeshStandardMaterial?en.environment:null,fn=(Ot.isMeshStandardMaterial?xt:_t).get(Ot.envMap||an),nn=!!fn&&fn.mapping===Ar?fn.image.height:null,Mn=Ut[Ot.type];if(Ot.precision!==null){if(Pt=yt.getMaxPrecision(Ot.precision),Pt!==Ot.precision)console.warn("THREE.WebGLProgram.getParameters:",Ot.precision,"not supported, using",Pt,"instead.")}let An=hn.morphAttributes.position||hn.morphAttributes.normal||hn.morphAttributes.color,Wn=An!==void 0?An.length:0,ei=0;if(hn.morphAttributes.position!==void 0)ei=1;if(hn.morphAttributes.normal!==void 0)ei=2;if(hn.morphAttributes.color!==void 0)ei=3;let _i,ni,ln,yn;if(Mn){let ai=Qi[Mn];_i=ai.vertexShader,ni=ai.fragmentShader}else _i=Ot.vertexShader,ni=Ot.fragmentShader,Et.update(Ot),ln=Et.getVertexShaderID(Ot),yn=Et.getFragmentShaderID(Ot);let _n=gt.getRenderTarget(),Un=gt.state.buffers.depth.getReversed(),qn=rn.isInstancedMesh===!0,Yn=rn.isBatchedMesh===!0,Si=!!Ot.map,Xt=!!Ot.matcap,di=!!fn,Jn=!!Ot.aoMap,Xn=!!Ot.lightMap,Ln=!!Ot.bumpMap,fi=!!Ot.normalMap,On=!!Ot.displacementMap,kn=!!Ot.emissiveMap,Ti=!!Ot.metalnessMap,bi=!!Ot.roughnessMap,xi=Ot.anisotropy>0,zt=Ot.clearcoat>0,Lt=Ot.dispersion>0,$t=Ot.iridescence>0,on=Ot.sheen>0,un=Ot.transmission>0,sn=xi&&!!Ot.anisotropyMap,Rn=zt&&!!Ot.clearcoatMap,gn=zt&&!!Ot.clearcoatNormalMap,Dn=zt&&!!Ot.clearcoatRoughnessMap,Gn=$t&&!!Ot.iridescenceMap,mn=$t&&!!Ot.iridescenceThicknessMap,En=on&&!!Ot.sheenColorMap,Nn=on&&!!Ot.sheenRoughnessMap,Fn=!!Ot.specularMap,Tn=!!Ot.specularColorMap,Qn=!!Ot.specularIntensityMap,qt=un&&!!Ot.transmissionMap,Sn=un&&!!Ot.thicknessMap,xn=!!Ot.gradientMap,Cn=!!Ot.alphaMap,dn=Ot.alphaTest>0,cn=!!Ot.alphaHash,Pn=!!Ot.extensions,Zn=ls;if(Ot.toneMapped){if(_n===null||_n.isXRRenderTarget===!0)Zn=gt.toneMapping}let li={shaderID:Mn,shaderType:Ot.type,shaderName:Ot.name,vertexShader:_i,fragmentShader:ni,defines:Ot.defines,customVertexShaderID:ln,customFragmentShaderID:yn,isRawShaderMaterial:Ot.isRawShaderMaterial===!0,glslVersion:Ot.glslVersion,precision:Pt,batching:Yn,batchingColor:Yn&&rn._colorsTexture!==null,instancing:qn,instancingColor:qn&&rn.instanceColor!==null,instancingMorph:qn&&rn.morphTexture!==null,supportsVertexTextures:Rt,outputColorSpace:_n===null?gt.outputColorSpace:_n.isXRRenderTarget===!0?_n.texture.colorSpace:v,alphaToCoverage:!!Ot.alphaToCoverage,map:Si,matcap:Xt,envMap:di,envMapMode:di&&fn.mapping,envMapCubeUVHeight:nn,aoMap:Jn,lightMap:Xn,bumpMap:Ln,normalMap:fi,displacementMap:Rt&&On,emissiveMap:kn,normalMapObjectSpace:fi&&Ot.normalMapType===Xc,normalMapTangentSpace:fi&&Ot.normalMapType===Wc,metalnessMap:Ti,roughnessMap:bi,anisotropy:xi,anisotropyMap:sn,clearcoat:zt,clearcoatMap:Rn,clearcoatNormalMap:gn,clearcoatRoughnessMap:Dn,dispersion:Lt,iridescence:$t,iridescenceMap:Gn,iridescenceThicknessMap:mn,sheen:on,sheenColorMap:En,sheenRoughnessMap:Nn,specularMap:Fn,specularColorMap:Tn,specularIntensityMap:Qn,transmission:un,transmissionMap:qt,thicknessMap:Sn,gradientMap:xn,opaque:Ot.transparent===!1&&Ot.blending===Er&&Ot.alphaToCoverage===!1,alphaMap:Cn,alphaTest:dn,alphaHash:cn,combine:Ot.combine,mapUv:Si&&Ft(Ot.map.channel),aoMapUv:Jn&&Ft(Ot.aoMap.channel),lightMapUv:Xn&&Ft(Ot.lightMap.channel),bumpMapUv:Ln&&Ft(Ot.bumpMap.channel),normalMapUv:fi&&Ft(Ot.normalMap.channel),displacementMapUv:On&&Ft(Ot.displacementMap.channel),emissiveMapUv:kn&&Ft(Ot.emissiveMap.channel),metalnessMapUv:Ti&&Ft(Ot.metalnessMap.channel),roughnessMapUv:bi&&Ft(Ot.roughnessMap.channel),anisotropyMapUv:sn&&Ft(Ot.anisotropyMap.channel),clearcoatMapUv:Rn&&Ft(Ot.clearcoatMap.channel),clearcoatNormalMapUv:gn&&Ft(Ot.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Dn&&Ft(Ot.clearcoatRoughnessMap.channel),iridescenceMapUv:Gn&&Ft(Ot.iridescenceMap.channel),iridescenceThicknessMapUv:mn&&Ft(Ot.iridescenceThicknessMap.channel),sheenColorMapUv:En&&Ft(Ot.sheenColorMap.channel),sheenRoughnessMapUv:Nn&&Ft(Ot.sheenRoughnessMap.channel),specularMapUv:Fn&&Ft(Ot.specularMap.channel),specularColorMapUv:Tn&&Ft(Ot.specularColorMap.channel),specularIntensityMapUv:Qn&&Ft(Ot.specularIntensityMap.channel),transmissionMapUv:qt&&Ft(Ot.transmissionMap.channel),thicknessMapUv:Sn&&Ft(Ot.thicknessMap.channel),alphaMapUv:Cn&&Ft(Ot.alphaMap.channel),vertexTangents:!!hn.attributes.tangent&&(fi||xi),vertexColors:Ot.vertexColors,vertexAlphas:Ot.vertexColors===!0&&!!hn.attributes.color&&hn.attributes.color.itemSize===4,pointsUvs:rn.isPoints===!0&&!!hn.attributes.uv&&(Si||Cn),fog:!!tn,useFog:Ot.fog===!0,fogExp2:!!tn&&tn.isFogExp2,flatShading:Ot.flatShading===!0&&Ot.wireframe===!1,sizeAttenuation:Ot.sizeAttenuation===!0,logarithmicDepthBuffer:wt,reversedDepthBuffer:Un,skinning:rn.isSkinnedMesh===!0,morphTargets:hn.morphAttributes.position!==void 0,morphNormals:hn.morphAttributes.normal!==void 0,morphColors:hn.morphAttributes.color!==void 0,morphTargetsCount:Wn,morphTextureStride:ei,numDirLights:Bt.directional.length,numPointLights:Bt.point.length,numSpotLights:Bt.spot.length,numSpotLightMaps:Bt.spotLightMap.length,numRectAreaLights:Bt.rectArea.length,numHemiLights:Bt.hemi.length,numDirLightShadows:Bt.directionalShadowMap.length,numPointLightShadows:Bt.pointShadowMap.length,numSpotLightShadows:Bt.spotShadowMap.length,numSpotLightShadowsWithMaps:Bt.numSpotLightShadowsWithMaps,numLightProbes:Bt.numLightProbes,numClippingPlanes:St.numPlanes,numClipIntersection:St.numIntersection,dithering:Ot.dithering,shadowMapEnabled:gt.shadowMap.enabled&&Wt.length>0,shadowMapType:gt.shadowMap.type,toneMapping:Zn,decodeVideoTexture:Si&&Ot.map.isVideoTexture===!0&&o.getTransfer(Ot.map.colorSpace)===hi,decodeVideoTextureEmissive:kn&&Ot.emissiveMap.isVideoTexture===!0&&o.getTransfer(Ot.emissiveMap.colorSpace)===hi,premultipliedAlpha:Ot.premultipliedAlpha,doubleSided:Ot.side===w,flipSided:Ot.side===T,useDepthPacking:Ot.depthPacking>=0,depthPacking:Ot.depthPacking||0,index0AttributeName:Ot.index0AttributeName,extensionClipCullDistance:Pn&&Ot.extensions.clipCullDistance===!0&&vt.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pn&&Ot.extensions.multiDraw===!0||Yn)&&vt.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:vt.has("KHR_parallel_shader_compile"),customProgramCacheKey:Ot.customProgramCacheKey()};return li.vertexUv1s=Tt.has(1),li.vertexUv2s=Tt.has(2),li.vertexUv3s=Tt.has(3),Tt.clear(),li}function Ct(Ot){let Bt=[];if(Ot.shaderID)Bt.push(Ot.shaderID);else Bt.push(Ot.customVertexShaderID),Bt.push(Ot.customFragmentShaderID);if(Ot.defines!==void 0)for(let Wt in Ot.defines)Bt.push(Wt),Bt.push(Ot.defines[Wt]);if(Ot.isRawShaderMaterial===!1)kt(Bt,Ot),Nt(Bt,Ot),Bt.push(gt.outputColorSpace);return Bt.push(Ot.customProgramCacheKey),Bt.join()}function kt(Ot,Bt){Ot.push(Bt.precision),Ot.push(Bt.outputColorSpace),Ot.push(Bt.envMapMode),Ot.push(Bt.envMapCubeUVHeight),Ot.push(Bt.mapUv),Ot.push(Bt.alphaMapUv),Ot.push(Bt.lightMapUv),Ot.push(Bt.aoMapUv),Ot.push(Bt.bumpMapUv),Ot.push(Bt.normalMapUv),Ot.push(Bt.displacementMapUv),Ot.push(Bt.emissiveMapUv),Ot.push(Bt.metalnessMapUv),Ot.push(Bt.roughnessMapUv),Ot.push(Bt.anisotropyMapUv),Ot.push(Bt.clearcoatMapUv),Ot.push(Bt.clearcoatNormalMapUv),Ot.push(Bt.clearcoatRoughnessMapUv),Ot.push(Bt.iridescenceMapUv),Ot.push(Bt.iridescenceThicknessMapUv),Ot.push(Bt.sheenColorMapUv),Ot.push(Bt.sheenRoughnessMapUv),Ot.push(Bt.specularMapUv),Ot.push(Bt.specularColorMapUv),Ot.push(Bt.specularIntensityMapUv),Ot.push(Bt.transmissionMapUv),Ot.push(Bt.thicknessMapUv),Ot.push(Bt.combine),Ot.push(Bt.fogExp2),Ot.push(Bt.sizeAttenuation),Ot.push(Bt.morphTargetsCount),Ot.push(Bt.morphAttributeCount),Ot.push(Bt.numDirLights),Ot.push(Bt.numPointLights),Ot.push(Bt.numSpotLights),Ot.push(Bt.numSpotLightMaps),Ot.push(Bt.numHemiLights),Ot.push(Bt.numRectAreaLights),Ot.push(Bt.numDirLightShadows),Ot.push(Bt.numPointLightShadows),Ot.push(Bt.numSpotLightShadows),Ot.push(Bt.numSpotLightShadowsWithMaps),Ot.push(Bt.numLightProbes),Ot.push(Bt.shadowMapType),Ot.push(Bt.toneMapping),Ot.push(Bt.numClippingPlanes),Ot.push(Bt.numClipIntersection),Ot.push(Bt.depthPacking)}function Nt(Ot,Bt){if(bt.disableAll(),Bt.supportsVertexTextures)bt.enable(0);if(Bt.instancing)bt.enable(1);if(Bt.instancingColor)bt.enable(2);if(Bt.instancingMorph)bt.enable(3);if(Bt.matcap)bt.enable(4);if(Bt.envMap)bt.enable(5);if(Bt.normalMapObjectSpace)bt.enable(6);if(Bt.normalMapTangentSpace)bt.enable(7);if(Bt.clearcoat)bt.enable(8);if(Bt.iridescence)bt.enable(9);if(Bt.alphaTest)bt.enable(10);if(Bt.vertexColors)bt.enable(11);if(Bt.vertexAlphas)bt.enable(12);if(Bt.vertexUv1s)bt.enable(13);if(Bt.vertexUv2s)bt.enable(14);if(Bt.vertexUv3s)bt.enable(15);if(Bt.vertexTangents)bt.enable(16);if(Bt.anisotropy)bt.enable(17);if(Bt.alphaHash)bt.enable(18);if(Bt.batching)bt.enable(19);if(Bt.dispersion)bt.enable(20);if(Bt.batchingColor)bt.enable(21);if(Bt.gradientMap)bt.enable(22);if(Ot.push(bt.mask),bt.disableAll(),Bt.fog)bt.enable(0);if(Bt.useFog)bt.enable(1);if(Bt.flatShading)bt.enable(2);if(Bt.logarithmicDepthBuffer)bt.enable(3);if(Bt.reversedDepthBuffer)bt.enable(4);if(Bt.skinning)bt.enable(5);if(Bt.morphTargets)bt.enable(6);if(Bt.morphNormals)bt.enable(7);if(Bt.morphColors)bt.enable(8);if(Bt.premultipliedAlpha)bt.enable(9);if(Bt.shadowMapEnabled)bt.enable(10);if(Bt.doubleSided)bt.enable(11);if(Bt.flipSided)bt.enable(12);if(Bt.useDepthPacking)bt.enable(13);if(Bt.dithering)bt.enable(14);if(Bt.transmission)bt.enable(15);if(Bt.sheen)bt.enable(16);if(Bt.opaque)bt.enable(17);if(Bt.pointsUvs)bt.enable(18);if(Bt.decodeVideoTexture)bt.enable(19);if(Bt.decodeVideoTextureEmissive)bt.enable(20);if(Bt.alphaToCoverage)bt.enable(21);Ot.push(bt.mask)}function Ht(Ot){let Bt=Ut[Ot.type],Wt;if(Bt){let en=Qi[Bt];Wt=nh.clone(en.uniforms)}else Wt=Ot.uniforms;return Wt}function Yt(Ot,Bt){let Wt;for(let en=0,rn=At.length;en<rn;en++){let tn=At[en];if(tn.cacheKey===Bt){Wt=tn,++Wt.usedTimes;break}}if(Wt===void 0)Wt=new rg(gt,Bt,Ot,Mt),At.push(Wt);return Wt}function Gt(Ot){if(--Ot.usedTimes===0){let Bt=At.indexOf(Ot);At[Bt]=At[At.length-1],At.pop(),Ot.destroy()}}function Vt(Ot){Et.remove(Ot)}function Kt(){Et.dispose()}return{getParameters:It,getProgramCacheKey:Ct,getUniforms:Ht,acquireProgram:Yt,releaseProgram:Gt,releaseShaderCache:Vt,programs:At,dispose:Kt}}function lg(){let gt=new WeakMap;function _t(St){return gt.has(St)}function xt(St){let bt=gt.get(St);if(bt===void 0)bt={},gt.set(St,bt);return bt}function vt(St){gt.delete(St)}function yt(St,bt,Et){gt.get(St)[bt]=Et}function Mt(){gt=new WeakMap}return{has:_t,get:xt,remove:vt,update:yt,dispose:Mt}}function cg(gt,_t){if(gt.groupOrder!==_t.groupOrder)return gt.groupOrder-_t.groupOrder;else if(gt.renderOrder!==_t.renderOrder)return gt.renderOrder-_t.renderOrder;else if(gt.material.id!==_t.material.id)return gt.material.id-_t.material.id;else if(gt.z!==_t.z)return gt.z-_t.z;else return gt.id-_t.id}function Ph(gt,_t){if(gt.groupOrder!==_t.groupOrder)return gt.groupOrder-_t.groupOrder;else if(gt.renderOrder!==_t.renderOrder)return gt.renderOrder-_t.renderOrder;else if(gt.z!==_t.z)return _t.z-gt.z;else return gt.id-_t.id}function Lh(){let gt=[],_t=0,xt=[],vt=[],yt=[];function Mt(){_t=0,xt.length=0,vt.length=0,yt.length=0}function St(wt,Rt,Pt,Ut,Ft,It){let Ct=gt[_t];if(Ct===void 0)Ct={id:wt.id,object:wt,geometry:Rt,material:Pt,groupOrder:Ut,renderOrder:wt.renderOrder,z:Ft,group:It},gt[_t]=Ct;else Ct.id=wt.id,Ct.object=wt,Ct.geometry=Rt,Ct.material=Pt,Ct.groupOrder=Ut,Ct.renderOrder=wt.renderOrder,Ct.z=Ft,Ct.group=It;return _t++,Ct}function bt(wt,Rt,Pt,Ut,Ft,It){let Ct=St(wt,Rt,Pt,Ut,Ft,It);if(Pt.transmission>0)vt.push(Ct);else if(Pt.transparent===!0)yt.push(Ct);else xt.push(Ct)}function Et(wt,Rt,Pt,Ut,Ft,It){let Ct=St(wt,Rt,Pt,Ut,Ft,It);if(Pt.transmission>0)vt.unshift(Ct);else if(Pt.transparent===!0)yt.unshift(Ct);else xt.unshift(Ct)}function Tt(wt,Rt){if(xt.length>1)xt.sort(wt||cg);if(vt.length>1)vt.sort(Rt||Ph);if(yt.length>1)yt.sort(Rt||Ph)}function At(){for(let wt=_t,Rt=gt.length;wt<Rt;wt++){let Pt=gt[wt];if(Pt.id===null)break;Pt.id=null,Pt.object=null,Pt.geometry=null,Pt.material=null,Pt.group=null}}return{opaque:xt,transmissive:vt,transparent:yt,init:Mt,push:bt,unshift:Et,finish:At,sort:Tt}}function hg(){let gt=new WeakMap;function _t(vt,yt){let Mt=gt.get(vt),St;if(Mt===void 0)St=new Lh,gt.set(vt,[St]);else if(yt>=Mt.length)St=new Lh,Mt.push(St);else St=Mt[yt];return St}function xt(){gt=new WeakMap}return{get:_t,dispose:xt}}function ug(){let gt={};return{get:function(_t){if(gt[_t.id]!==void 0)return gt[_t.id];let xt;switch(_t.type){case"DirectionalLight":xt={direction:new e,color:new n};break;case"SpotLight":xt={position:new e,direction:new e,color:new n,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":xt={position:new e,color:new n,distance:0,decay:0};break;case"HemisphereLight":xt={direction:new e,skyColor:new n,groundColor:new n};break;case"RectAreaLight":xt={color:new n,position:new e,halfWidth:new e,halfHeight:new e};break}return gt[_t.id]=xt,xt}}}function dg(){let gt={};return{get:function(_t){if(gt[_t.id]!==void 0)return gt[_t.id];let xt;switch(_t.type){case"DirectionalLight":xt={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i};break;case"SpotLight":xt={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i};break;case"PointLight":xt={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i,shadowCameraNear:1,shadowCameraFar:1000};break}return gt[_t.id]=xt,xt}}}var fg=0;function pg(gt,_t){return(_t.castShadow?2:0)-(gt.castShadow?2:0)+(_t.map?1:0)-(gt.map?1:0)}function mg(gt){let _t=new ug,xt=dg(),vt={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let Tt=0;Tt<9;Tt++)vt.probe.push(new e);let yt=new e,Mt=new r,St=new r;function bt(Tt){let At=0,wt=0,Rt=0;for(let Ot=0;Ot<9;Ot++)vt.probe[Ot].set(0,0,0);let Pt=0,Ut=0,Ft=0,It=0,Ct=0,kt=0,Nt=0,Ht=0,Yt=0,Gt=0,Vt=0;Tt.sort(pg);for(let Ot=0,Bt=Tt.length;Ot<Bt;Ot++){let Wt=Tt[Ot],{color:en,intensity:rn,distance:tn}=Wt,hn=Wt.shadow&&Wt.shadow.map?Wt.shadow.map.texture:null;if(Wt.isAmbientLight)At+=en.r*rn,wt+=en.g*rn,Rt+=en.b*rn;else if(Wt.isLightProbe){for(let an=0;an<9;an++)vt.probe[an].addScaledVector(Wt.sh.coefficients[an],rn);Vt++}else if(Wt.isDirectionalLight){let an=_t.get(Wt);if(an.color.copy(Wt.color).multiplyScalar(Wt.intensity),Wt.castShadow){let fn=Wt.shadow,nn=xt.get(Wt);nn.shadowIntensity=fn.intensity,nn.shadowBias=fn.bias,nn.shadowNormalBias=fn.normalBias,nn.shadowRadius=fn.radius,nn.shadowMapSize=fn.mapSize,vt.directionalShadow[Pt]=nn,vt.directionalShadowMap[Pt]=hn,vt.directionalShadowMatrix[Pt]=Wt.shadow.matrix,kt++}vt.directional[Pt]=an,Pt++}else if(Wt.isSpotLight){let an=_t.get(Wt);an.position.setFromMatrixPosition(Wt.matrixWorld),an.color.copy(en).multiplyScalar(rn),an.distance=tn,an.coneCos=Math.cos(Wt.angle),an.penumbraCos=Math.cos(Wt.angle*(1-Wt.penumbra)),an.decay=Wt.decay,vt.spot[Ft]=an;let fn=Wt.shadow;if(Wt.map){if(vt.spotLightMap[Yt]=Wt.map,Yt++,fn.updateMatrices(Wt),Wt.castShadow)Gt++}if(vt.spotLightMatrix[Ft]=fn.matrix,Wt.castShadow){let nn=xt.get(Wt);nn.shadowIntensity=fn.intensity,nn.shadowBias=fn.bias,nn.shadowNormalBias=fn.normalBias,nn.shadowRadius=fn.radius,nn.shadowMapSize=fn.mapSize,vt.spotShadow[Ft]=nn,vt.spotShadowMap[Ft]=hn,Ht++}Ft++}else if(Wt.isRectAreaLight){let an=_t.get(Wt);an.color.copy(en).multiplyScalar(rn),an.halfWidth.set(Wt.width*0.5,0,0),an.halfHeight.set(0,Wt.height*0.5,0),vt.rectArea[It]=an,It++}else if(Wt.isPointLight){let an=_t.get(Wt);if(an.color.copy(Wt.color).multiplyScalar(Wt.intensity),an.distance=Wt.distance,an.decay=Wt.decay,Wt.castShadow){let fn=Wt.shadow,nn=xt.get(Wt);nn.shadowIntensity=fn.intensity,nn.shadowBias=fn.bias,nn.shadowNormalBias=fn.normalBias,nn.shadowRadius=fn.radius,nn.shadowMapSize=fn.mapSize,nn.shadowCameraNear=fn.camera.near,nn.shadowCameraFar=fn.camera.far,vt.pointShadow[Ut]=nn,vt.pointShadowMap[Ut]=hn,vt.pointShadowMatrix[Ut]=Wt.shadow.matrix,Nt++}vt.point[Ut]=an,Ut++}else if(Wt.isHemisphereLight){let an=_t.get(Wt);an.skyColor.copy(Wt.color).multiplyScalar(rn),an.groundColor.copy(Wt.groundColor).multiplyScalar(rn),vt.hemi[Ct]=an,Ct++}}if(It>0)if(gt.has("OES_texture_float_linear")===!0)vt.rectAreaLTC1=vn.LTC_FLOAT_1,vt.rectAreaLTC2=vn.LTC_FLOAT_2;else vt.rectAreaLTC1=vn.LTC_HALF_1,vt.rectAreaLTC2=vn.LTC_HALF_2;vt.ambient[0]=At,vt.ambient[1]=wt,vt.ambient[2]=Rt;let Kt=vt.hash;if(Kt.directionalLength!==Pt||Kt.pointLength!==Ut||Kt.spotLength!==Ft||Kt.rectAreaLength!==It||Kt.hemiLength!==Ct||Kt.numDirectionalShadows!==kt||Kt.numPointShadows!==Nt||Kt.numSpotShadows!==Ht||Kt.numSpotMaps!==Yt||Kt.numLightProbes!==Vt)vt.directional.length=Pt,vt.spot.length=Ft,vt.rectArea.length=It,vt.point.length=Ut,vt.hemi.length=Ct,vt.directionalShadow.length=kt,vt.directionalShadowMap.length=kt,vt.pointShadow.length=Nt,vt.pointShadowMap.length=Nt,vt.spotShadow.length=Ht,vt.spotShadowMap.length=Ht,vt.directionalShadowMatrix.length=kt,vt.pointShadowMatrix.length=Nt,vt.spotLightMatrix.length=Ht+Yt-Gt,vt.spotLightMap.length=Yt,vt.numSpotLightShadowsWithMaps=Gt,vt.numLightProbes=Vt,Kt.directionalLength=Pt,Kt.pointLength=Ut,Kt.spotLength=Ft,Kt.rectAreaLength=It,Kt.hemiLength=Ct,Kt.numDirectionalShadows=kt,Kt.numPointShadows=Nt,Kt.numSpotShadows=Ht,Kt.numSpotMaps=Yt,Kt.numLightProbes=Vt,vt.version=fg++}function Et(Tt,At){let wt=0,Rt=0,Pt=0,Ut=0,Ft=0,It=At.matrixWorldInverse;for(let Ct=0,kt=Tt.length;Ct<kt;Ct++){let Nt=Tt[Ct];if(Nt.isDirectionalLight){let Ht=vt.directional[wt];Ht.direction.setFromMatrixPosition(Nt.matrixWorld),yt.setFromMatrixPosition(Nt.target.matrixWorld),Ht.direction.sub(yt),Ht.direction.transformDirection(It),wt++}else if(Nt.isSpotLight){let Ht=vt.spot[Pt];Ht.position.setFromMatrixPosition(Nt.matrixWorld),Ht.position.applyMatrix4(It),Ht.direction.setFromMatrixPosition(Nt.matrixWorld),yt.setFromMatrixPosition(Nt.target.matrixWorld),Ht.direction.sub(yt),Ht.direction.transformDirection(It),Pt++}else if(Nt.isRectAreaLight){let Ht=vt.rectArea[Ut];Ht.position.setFromMatrixPosition(Nt.matrixWorld),Ht.position.applyMatrix4(It),St.identity(),Mt.copy(Nt.matrixWorld),Mt.premultiply(It),St.extractRotation(Mt),Ht.halfWidth.set(Nt.width*0.5,0,0),Ht.halfHeight.set(0,Nt.height*0.5,0),Ht.halfWidth.applyMatrix4(St),Ht.halfHeight.applyMatrix4(St),Ut++}else if(Nt.isPointLight){let Ht=vt.point[Rt];Ht.position.setFromMatrixPosition(Nt.matrixWorld),Ht.position.applyMatrix4(It),Rt++}else if(Nt.isHemisphereLight){let Ht=vt.hemi[Ft];Ht.direction.setFromMatrixPosition(Nt.matrixWorld),Ht.direction.transformDirection(It),Ft++}}}return{setup:bt,setupView:Et,state:vt}}function Dh(gt){let _t=new mg(gt),xt=[],vt=[];function yt(At){Tt.camera=At,xt.length=0,vt.length=0}function Mt(At){xt.push(At)}function St(At){vt.push(At)}function bt(){_t.setup(xt)}function Et(At){_t.setupView(xt,At)}let Tt={lightsArray:xt,shadowsArray:vt,camera:null,lights:_t,transmissionRenderTarget:{}};return{init:yt,state:Tt,setupLights:bt,setupLightsView:Et,pushLight:Mt,pushShadow:St}}function gg(gt){let _t=new WeakMap;function xt(yt,Mt=0){let St=_t.get(yt),bt;if(St===void 0)bt=new Dh(gt),_t.set(yt,[bt]);else if(Mt>=St.length)bt=new Dh(gt),St.push(bt);else bt=St[Mt];return bt}function vt(){_t=new WeakMap}return{get:xt,dispose:vt}}var _g=`void main() {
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
}`;function vg(gt,_t,xt){let vt=new Lr,yt=new i,Mt=new i,St=new si,bt=new $o({depthPacking:Vc}),Et=new Ko,Tt={},At=xt.maxTextureSize,wt={[Z]:T,[T]:Z,[w]:w},Rt=new Ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new i},radius:{value:4}},vertexShader:_g,fragmentShader:xg}),Pt=Rt.clone();Pt.defines.HORIZONTAL_PASS=1;let Ut=new m;Ut.setAttribute("position",new g(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let Ft=new t(Ut,Rt),It=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mo;let Ct=this.type;this.render=function(Gt,Vt,Kt){if(It.enabled===!1)return;if(It.autoUpdate===!1&&It.needsUpdate===!1)return;if(Gt.length===0)return;let Ot=gt.getRenderTarget(),Bt=gt.getActiveCubeFace(),Wt=gt.getActiveMipmapLevel(),en=gt.state;if(en.setBlending(gs),en.buffers.depth.getReversed()===!0)en.buffers.color.setClear(0,0,0,0);else en.buffers.color.setClear(1,1,1,1);en.buffers.depth.setTest(!0),en.setScissorTest(!1);let rn=Ct!==$i&&this.type===$i,tn=Ct===$i&&this.type!==$i;for(let hn=0,an=Gt.length;hn<an;hn++){let fn=Gt[hn],nn=fn.shadow;if(nn===void 0){console.warn("THREE.WebGLShadowMap:",fn,"has no shadow.");continue}if(nn.autoUpdate===!1&&nn.needsUpdate===!1)continue;yt.copy(nn.mapSize);let Mn=nn.getFrameExtents();if(yt.multiply(Mn),Mt.copy(nn.mapSize),yt.x>At||yt.y>At){if(yt.x>At)Mt.x=Math.floor(At/Mn.x),yt.x=Mt.x*Mn.x,nn.mapSize.x=Mt.x;if(yt.y>At)Mt.y=Math.floor(At/Mn.y),yt.y=Mt.y*Mn.y,nn.mapSize.y=Mt.y}if(nn.map===null||rn===!0||tn===!0){let Wn=this.type!==$i?{minFilter:P,magFilter:P}:{};if(nn.map!==null)nn.map.dispose();nn.map=new cs(yt.x,yt.y,Wn),nn.map.texture.name=fn.name+".shadowMap",nn.camera.updateProjectionMatrix()}gt.setRenderTarget(nn.map),gt.clear();let An=nn.getViewportCount();for(let Wn=0;Wn<An;Wn++){let ei=nn.getViewport(Wn);St.set(Mt.x*ei.x,Mt.y*ei.y,Mt.x*ei.z,Mt.y*ei.w),en.viewport(St),nn.updateMatrices(fn,Wn),vt=nn.getFrustum(),Ht(Vt,Kt,nn.camera,fn,this.type)}if(nn.isPointLightShadow!==!0&&this.type===$i)kt(nn,Kt);nn.needsUpdate=!1}Ct=this.type,It.needsUpdate=!1,gt.setRenderTarget(Ot,Bt,Wt)};function kt(Gt,Vt){let Kt=_t.update(Ft);if(Rt.defines.VSM_SAMPLES!==Gt.blurSamples)Rt.defines.VSM_SAMPLES=Gt.blurSamples,Pt.defines.VSM_SAMPLES=Gt.blurSamples,Rt.needsUpdate=!0,Pt.needsUpdate=!0;if(Gt.mapPass===null)Gt.mapPass=new cs(yt.x,yt.y);Rt.uniforms.shadow_pass.value=Gt.map.texture,Rt.uniforms.resolution.value=Gt.mapSize,Rt.uniforms.radius.value=Gt.radius,gt.setRenderTarget(Gt.mapPass),gt.clear(),gt.renderBufferDirect(Vt,null,Kt,Rt,Ft,null),Pt.uniforms.shadow_pass.value=Gt.mapPass.texture,Pt.uniforms.resolution.value=Gt.mapSize,Pt.uniforms.radius.value=Gt.radius,gt.setRenderTarget(Gt.map),gt.clear(),gt.renderBufferDirect(Vt,null,Kt,Pt,Ft,null)}function Nt(Gt,Vt,Kt,Ot){let Bt=null,Wt=Kt.isPointLight===!0?Gt.customDistanceMaterial:Gt.customDepthMaterial;if(Wt!==void 0)Bt=Wt;else if(Bt=Kt.isPointLight===!0?Et:bt,gt.localClippingEnabled&&Vt.clipShadows===!0&&Array.isArray(Vt.clippingPlanes)&&Vt.clippingPlanes.length!==0||Vt.displacementMap&&Vt.displacementScale!==0||Vt.alphaMap&&Vt.alphaTest>0||Vt.map&&Vt.alphaTest>0||Vt.alphaToCoverage===!0){let en=Bt.uuid,rn=Vt.uuid,tn=Tt[en];if(tn===void 0)tn={},Tt[en]=tn;let hn=tn[rn];if(hn===void 0)hn=Bt.clone(),tn[rn]=hn,Vt.addEventListener("dispose",Yt);Bt=hn}if(Bt.visible=Vt.visible,Bt.wireframe=Vt.wireframe,Ot===$i)Bt.side=Vt.shadowSide!==null?Vt.shadowSide:Vt.side;else Bt.side=Vt.shadowSide!==null?Vt.shadowSide:wt[Vt.side];if(Bt.alphaMap=Vt.alphaMap,Bt.alphaTest=Vt.alphaToCoverage===!0?0.5:Vt.alphaTest,Bt.map=Vt.map,Bt.clipShadows=Vt.clipShadows,Bt.clippingPlanes=Vt.clippingPlanes,Bt.clipIntersection=Vt.clipIntersection,Bt.displacementMap=Vt.displacementMap,Bt.displacementScale=Vt.displacementScale,Bt.displacementBias=Vt.displacementBias,Bt.wireframeLinewidth=Vt.wireframeLinewidth,Bt.linewidth=Vt.linewidth,Kt.isPointLight===!0&&Bt.isMeshDistanceMaterial===!0){let en=gt.properties.get(Bt);en.light=Kt}return Bt}function Ht(Gt,Vt,Kt,Ot,Bt){if(Gt.visible===!1)return;if(Gt.layers.test(Vt.layers)&&(Gt.isMesh||Gt.isLine||Gt.isPoints)){if((Gt.castShadow||Gt.receiveShadow&&Bt===$i)&&(!Gt.frustumCulled||vt.intersectsObject(Gt))){Gt.modelViewMatrix.multiplyMatrices(Kt.matrixWorldInverse,Gt.matrixWorld);let rn=_t.update(Gt),tn=Gt.material;if(Array.isArray(tn)){let hn=rn.groups;for(let an=0,fn=hn.length;an<fn;an++){let nn=hn[an],Mn=tn[nn.materialIndex];if(Mn&&Mn.visible){let An=Nt(Gt,Mn,Ot,Bt);Gt.onBeforeShadow(gt,Gt,Vt,Kt,rn,An,nn),gt.renderBufferDirect(Kt,null,rn,An,Gt,nn),Gt.onAfterShadow(gt,Gt,Vt,Kt,rn,An,nn)}}}else if(tn.visible){let hn=Nt(Gt,tn,Ot,Bt);Gt.onBeforeShadow(gt,Gt,Vt,Kt,rn,hn,null),gt.renderBufferDirect(Kt,null,rn,hn,Gt,null),Gt.onAfterShadow(gt,Gt,Vt,Kt,rn,hn,null)}}}let en=Gt.children;for(let rn=0,tn=en.length;rn<tn;rn++)Ht(en[rn],Vt,Kt,Ot,Bt)}function Yt(Gt){Gt.target.removeEventListener("dispose",Yt);for(let Kt in Tt){let Ot=Tt[Kt],Bt=Gt.target.uuid;if(Bt in Ot)Ot[Bt].dispose(),delete Ot[Bt]}}}var yg={[da]:fa,[pa]:_a,[ma]:xa,[Tr]:ga,[fa]:da,[_a]:pa,[xa]:ma,[ga]:Tr};function Mg(gt,_t){function xt(){let qt=!1,Sn=new si,xn=null,Cn=new si(0,0,0,0);return{setMask:function(dn){if(xn!==dn&&!qt)gt.colorMask(dn,dn,dn,dn),xn=dn},setLocked:function(dn){qt=dn},setClear:function(dn,cn,Pn,Zn,li){if(li===!0)dn*=Zn,cn*=Zn,Pn*=Zn;if(Sn.set(dn,cn,Pn,Zn),Cn.equals(Sn)===!1)gt.clearColor(dn,cn,Pn,Zn),Cn.copy(Sn)},reset:function(){qt=!1,xn=null,Cn.set(-1,0,0,0)}}}function vt(){let qt=!1,Sn=!1,xn=null,Cn=null,dn=null;return{setReversed:function(cn){if(Sn!==cn){let Pn=_t.get("EXT_clip_control");if(cn)Pn.clipControlEXT(Pn.LOWER_LEFT_EXT,Pn.ZERO_TO_ONE_EXT);else Pn.clipControlEXT(Pn.LOWER_LEFT_EXT,Pn.NEGATIVE_ONE_TO_ONE_EXT);Sn=cn;let Zn=dn;dn=null,this.setClear(Zn)}},getReversed:function(){return Sn},setTest:function(cn){if(cn)_n(gt.DEPTH_TEST);else Un(gt.DEPTH_TEST)},setMask:function(cn){if(xn!==cn&&!qt)gt.depthMask(cn),xn=cn},setFunc:function(cn){if(Sn)cn=yg[cn];if(Cn!==cn){switch(cn){case da:gt.depthFunc(gt.NEVER);break;case fa:gt.depthFunc(gt.ALWAYS);break;case pa:gt.depthFunc(gt.LESS);break;case Tr:gt.depthFunc(gt.LEQUAL);break;case ma:gt.depthFunc(gt.EQUAL);break;case ga:gt.depthFunc(gt.GEQUAL);break;case _a:gt.depthFunc(gt.GREATER);break;case xa:gt.depthFunc(gt.NOTEQUAL);break;default:gt.depthFunc(gt.LEQUAL)}Cn=cn}},setLocked:function(cn){qt=cn},setClear:function(cn){if(dn!==cn){if(Sn)cn=1-cn;gt.clearDepth(cn),dn=cn}},reset:function(){qt=!1,xn=null,Cn=null,dn=null,Sn=!1}}}function yt(){let qt=!1,Sn=null,xn=null,Cn=null,dn=null,cn=null,Pn=null,Zn=null,li=null;return{setTest:function(ai){if(!qt)if(ai)_n(gt.STENCIL_TEST);else Un(gt.STENCIL_TEST)},setMask:function(ai){if(Sn!==ai&&!qt)gt.stencilMask(ai),Sn=ai},setFunc:function(ai,Yi,Zi){if(xn!==ai||Cn!==Yi||dn!==Zi)gt.stencilFunc(ai,Yi,Zi),xn=ai,Cn=Yi,dn=Zi},setOp:function(ai,Yi,Zi){if(cn!==ai||Pn!==Yi||Zn!==Zi)gt.stencilOp(ai,Yi,Zi),cn=ai,Pn=Yi,Zn=Zi},setLocked:function(ai){qt=ai},setClear:function(ai){if(li!==ai)gt.clearStencil(ai),li=ai},reset:function(){qt=!1,Sn=null,xn=null,Cn=null,dn=null,cn=null,Pn=null,Zn=null,li=null}}}let Mt=new xt,St=new vt,bt=new yt,Et=new WeakMap,Tt=new WeakMap,At={},wt={},Rt=new WeakMap,Pt=[],Ut=null,Ft=!1,It=null,Ct=null,kt=null,Nt=null,Ht=null,Yt=null,Gt=null,Vt=new n(0,0,0),Kt=0,Ot=!1,Bt=null,Wt=null,en=null,rn=null,tn=null,hn=gt.getParameter(gt.MAX_COMBINED_TEXTURE_IMAGE_UNITS),an=!1,fn=0,nn=gt.getParameter(gt.VERSION);if(nn.indexOf("WebGL")!==-1)fn=parseFloat(/^WebGL (\d)/.exec(nn)[1]),an=fn>=1;else if(nn.indexOf("OpenGL ES")!==-1)fn=parseFloat(/^OpenGL ES (\d)/.exec(nn)[1]),an=fn>=2;let Mn=null,An={},Wn=gt.getParameter(gt.SCISSOR_BOX),ei=gt.getParameter(gt.VIEWPORT),_i=new si().fromArray(Wn),ni=new si().fromArray(ei);function ln(qt,Sn,xn,Cn){let dn=new Uint8Array(4),cn=gt.createTexture();gt.bindTexture(qt,cn),gt.texParameteri(qt,gt.TEXTURE_MIN_FILTER,gt.NEAREST),gt.texParameteri(qt,gt.TEXTURE_MAG_FILTER,gt.NEAREST);for(let Pn=0;Pn<xn;Pn++)if(qt===gt.TEXTURE_3D||qt===gt.TEXTURE_2D_ARRAY)gt.texImage3D(Sn,0,gt.RGBA,1,1,Cn,0,gt.RGBA,gt.UNSIGNED_BYTE,dn);else gt.texImage2D(Sn+Pn,0,gt.RGBA,1,1,0,gt.RGBA,gt.UNSIGNED_BYTE,dn);return cn}let yn={};yn[gt.TEXTURE_2D]=ln(gt.TEXTURE_2D,gt.TEXTURE_2D,1),yn[gt.TEXTURE_CUBE_MAP]=ln(gt.TEXTURE_CUBE_MAP,gt.TEXTURE_CUBE_MAP_POSITIVE_X,6),yn[gt.TEXTURE_2D_ARRAY]=ln(gt.TEXTURE_2D_ARRAY,gt.TEXTURE_2D_ARRAY,1,1),yn[gt.TEXTURE_3D]=ln(gt.TEXTURE_3D,gt.TEXTURE_3D,1,1),Mt.setClear(0,0,0,1),St.setClear(1),bt.setClear(0),_n(gt.DEPTH_TEST),St.setFunc(Tr),Ln(!1),fi(po),_n(gt.CULL_FACE),Jn(gs);function _n(qt){if(At[qt]!==!0)gt.enable(qt),At[qt]=!0}function Un(qt){if(At[qt]!==!1)gt.disable(qt),At[qt]=!1}function qn(qt,Sn){if(wt[qt]!==Sn){if(gt.bindFramebuffer(qt,Sn),wt[qt]=Sn,qt===gt.DRAW_FRAMEBUFFER)wt[gt.FRAMEBUFFER]=Sn;if(qt===gt.FRAMEBUFFER)wt[gt.DRAW_FRAMEBUFFER]=Sn;return!0}return!1}function Yn(qt,Sn){let xn=Pt,Cn=!1;if(qt){if(xn=Rt.get(Sn),xn===void 0)xn=[],Rt.set(Sn,xn);let dn=qt.textures;if(xn.length!==dn.length||xn[0]!==gt.COLOR_ATTACHMENT0){for(let cn=0,Pn=dn.length;cn<Pn;cn++)xn[cn]=gt.COLOR_ATTACHMENT0+cn;xn.length=dn.length,Cn=!0}}else if(xn[0]!==gt.BACK)xn[0]=gt.BACK,Cn=!0;if(Cn)gt.drawBuffers(xn)}function Si(qt){if(Ut!==qt)return gt.useProgram(qt),Ut=qt,!0;return!1}let Xt={[ir]:gt.FUNC_ADD,[dc]:gt.FUNC_SUBTRACT,[fc]:gt.FUNC_REVERSE_SUBTRACT};Xt[pc]=gt.MIN,Xt[mc]=gt.MAX;let di={[gc]:gt.ZERO,[_c]:gt.ONE,[xc]:gt.SRC_COLOR,[yc]:gt.SRC_ALPHA,[Ac]:gt.SRC_ALPHA_SATURATE,[Ec]:gt.DST_COLOR,[Sc]:gt.DST_ALPHA,[vc]:gt.ONE_MINUS_SRC_COLOR,[Mc]:gt.ONE_MINUS_SRC_ALPHA,[Tc]:gt.ONE_MINUS_DST_COLOR,[bc]:gt.ONE_MINUS_DST_ALPHA,[wc]:gt.CONSTANT_COLOR,[Rc]:gt.ONE_MINUS_CONSTANT_COLOR,[Cc]:gt.CONSTANT_ALPHA,[Ic]:gt.ONE_MINUS_CONSTANT_ALPHA};function Jn(qt,Sn,xn,Cn,dn,cn,Pn,Zn,li,ai){if(qt===gs){if(Ft===!0)Un(gt.BLEND),Ft=!1;return}if(Ft===!1)_n(gt.BLEND),Ft=!0;if(qt!==uc){if(qt!==It||ai!==Ot){if(Ct!==ir||Ht!==ir)gt.blendEquation(gt.FUNC_ADD),Ct=ir,Ht=ir;if(ai)switch(qt){case Er:gt.blendFuncSeparate(gt.ONE,gt.ONE_MINUS_SRC_ALPHA,gt.ONE,gt.ONE_MINUS_SRC_ALPHA);break;case go:gt.blendFunc(gt.ONE,gt.ONE);break;case _o:gt.blendFuncSeparate(gt.ZERO,gt.ONE_MINUS_SRC_COLOR,gt.ZERO,gt.ONE);break;case xo:gt.blendFuncSeparate(gt.DST_COLOR,gt.ONE_MINUS_SRC_ALPHA,gt.ZERO,gt.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",qt);break}else switch(qt){case Er:gt.blendFuncSeparate(gt.SRC_ALPHA,gt.ONE_MINUS_SRC_ALPHA,gt.ONE,gt.ONE_MINUS_SRC_ALPHA);break;case go:gt.blendFuncSeparate(gt.SRC_ALPHA,gt.ONE,gt.ONE,gt.ONE);break;case _o:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xo:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",qt);break}kt=null,Nt=null,Yt=null,Gt=null,Vt.set(0,0,0),Kt=0,It=qt,Ot=ai}return}if(dn=dn||Sn,cn=cn||xn,Pn=Pn||Cn,Sn!==Ct||dn!==Ht)gt.blendEquationSeparate(Xt[Sn],Xt[dn]),Ct=Sn,Ht=dn;if(xn!==kt||Cn!==Nt||cn!==Yt||Pn!==Gt)gt.blendFuncSeparate(di[xn],di[Cn],di[cn],di[Pn]),kt=xn,Nt=Cn,Yt=cn,Gt=Pn;if(Zn.equals(Vt)===!1||li!==Kt)gt.blendColor(Zn.r,Zn.g,Zn.b,li),Vt.copy(Zn),Kt=li;It=qt,Ot=!1}function Xn(qt,Sn){qt.side===w?Un(gt.CULL_FACE):_n(gt.CULL_FACE);let xn=qt.side===T;if(Sn)xn=!xn;Ln(xn),qt.blending===Er&&qt.transparent===!1?Jn(gs):Jn(qt.blending,qt.blendEquation,qt.blendSrc,qt.blendDst,qt.blendEquationAlpha,qt.blendSrcAlpha,qt.blendDstAlpha,qt.blendColor,qt.blendAlpha,qt.premultipliedAlpha),St.setFunc(qt.depthFunc),St.setTest(qt.depthTest),St.setMask(qt.depthWrite),Mt.setMask(qt.colorWrite);let Cn=qt.stencilWrite;if(bt.setTest(Cn),Cn)bt.setMask(qt.stencilWriteMask),bt.setFunc(qt.stencilFunc,qt.stencilRef,qt.stencilFuncMask),bt.setOp(qt.stencilFail,qt.stencilZFail,qt.stencilZPass);kn(qt.polygonOffset,qt.polygonOffsetFactor,qt.polygonOffsetUnits),qt.alphaToCoverage===!0?_n(gt.SAMPLE_ALPHA_TO_COVERAGE):Un(gt.SAMPLE_ALPHA_TO_COVERAGE)}function Ln(qt){if(Bt!==qt){if(qt)gt.frontFace(gt.CW);else gt.frontFace(gt.CCW);Bt=qt}}function fi(qt){if(qt!==lc){if(_n(gt.CULL_FACE),qt!==Wt)if(qt===po)gt.cullFace(gt.BACK);else if(qt===cc)gt.cullFace(gt.FRONT);else gt.cullFace(gt.FRONT_AND_BACK)}else Un(gt.CULL_FACE);Wt=qt}function On(qt){if(qt!==en){if(an)gt.lineWidth(qt);en=qt}}function kn(qt,Sn,xn){if(qt){if(_n(gt.POLYGON_OFFSET_FILL),rn!==Sn||tn!==xn)gt.polygonOffset(Sn,xn),rn=Sn,tn=xn}else Un(gt.POLYGON_OFFSET_FILL)}function Ti(qt){if(qt)_n(gt.SCISSOR_TEST);else Un(gt.SCISSOR_TEST)}function bi(qt){if(qt===void 0)qt=gt.TEXTURE0+hn-1;if(Mn!==qt)gt.activeTexture(qt),Mn=qt}function xi(qt,Sn,xn){if(xn===void 0)if(Mn===null)xn=gt.TEXTURE0+hn-1;else xn=Mn;let Cn=An[xn];if(Cn===void 0)Cn={type:void 0,texture:void 0},An[xn]=Cn;if(Cn.type!==qt||Cn.texture!==Sn){if(Mn!==xn)gt.activeTexture(xn),Mn=xn;gt.bindTexture(qt,Sn||yn[qt]),Cn.type=qt,Cn.texture=Sn}}function zt(){let qt=An[Mn];if(qt!==void 0&&qt.type!==void 0)gt.bindTexture(qt.type,null),qt.type=void 0,qt.texture=void 0}function Lt(){try{gt.compressedTexImage2D(...arguments)}catch(qt){console.error("THREE.WebGLState:",qt)}}function $t(){try{gt.compressedTexImage3D(...arguments)}catch(qt){console.error("THREE.WebGLState:",qt)}}function on(){try{gt.texSubImage2D(...arguments)}catch(qt){console.error("THREE.WebGLState:",qt)}}function un(){try{gt.texSubImage3D(...arguments)}catch(qt){console.error("THREE.WebGLState:",qt)}}function sn(){try{gt.compressedTexSubImage2D(...arguments)}catch(qt){console.error("THREE.WebGLState:",qt)}}function Rn(){try{gt.compressedTexSubImage3D(...arguments)}catch(qt){console.error("THREE.WebGLState:",qt)}}function gn(){try{gt.texStorage2D(...arguments)}catch(qt){console.error("THREE.WebGLState:",qt)}}function Dn(){try{gt.texStorage3D(...arguments)}catch(qt){console.error("THREE.WebGLState:",qt)}}function Gn(){try{gt.texImage2D(...arguments)}catch(qt){console.error("THREE.WebGLState:",qt)}}function mn(){try{gt.texImage3D(...arguments)}catch(qt){console.error("THREE.WebGLState:",qt)}}function En(qt){if(_i.equals(qt)===!1)gt.scissor(qt.x,qt.y,qt.z,qt.w),_i.copy(qt)}function Nn(qt){if(ni.equals(qt)===!1)gt.viewport(qt.x,qt.y,qt.z,qt.w),ni.copy(qt)}function Fn(qt,Sn){let xn=Tt.get(Sn);if(xn===void 0)xn=new WeakMap,Tt.set(Sn,xn);let Cn=xn.get(qt);if(Cn===void 0)Cn=gt.getUniformBlockIndex(Sn,qt.name),xn.set(qt,Cn)}function Tn(qt,Sn){let Cn=Tt.get(Sn).get(qt);if(Et.get(Sn)!==Cn)gt.uniformBlockBinding(Sn,Cn,qt.__bindingPointIndex),Et.set(Sn,Cn)}function Qn(){gt.disable(gt.BLEND),gt.disable(gt.CULL_FACE),gt.disable(gt.DEPTH_TEST),gt.disable(gt.POLYGON_OFFSET_FILL),gt.disable(gt.SCISSOR_TEST),gt.disable(gt.STENCIL_TEST),gt.disable(gt.SAMPLE_ALPHA_TO_COVERAGE),gt.blendEquation(gt.FUNC_ADD),gt.blendFunc(gt.ONE,gt.ZERO),gt.blendFuncSeparate(gt.ONE,gt.ZERO,gt.ONE,gt.ZERO),gt.blendColor(0,0,0,0),gt.colorMask(!0,!0,!0,!0),gt.clearColor(0,0,0,0),gt.depthMask(!0),gt.depthFunc(gt.LESS),St.setReversed(!1),gt.clearDepth(1),gt.stencilMask(4294967295),gt.stencilFunc(gt.ALWAYS,0,4294967295),gt.stencilOp(gt.KEEP,gt.KEEP,gt.KEEP),gt.clearStencil(0),gt.cullFace(gt.BACK),gt.frontFace(gt.CCW),gt.polygonOffset(0,0),gt.activeTexture(gt.TEXTURE0),gt.bindFramebuffer(gt.FRAMEBUFFER,null),gt.bindFramebuffer(gt.DRAW_FRAMEBUFFER,null),gt.bindFramebuffer(gt.READ_FRAMEBUFFER,null),gt.useProgram(null),gt.lineWidth(1),gt.scissor(0,0,gt.canvas.width,gt.canvas.height),gt.viewport(0,0,gt.canvas.width,gt.canvas.height),At={},Mn=null,An={},wt={},Rt=new WeakMap,Pt=[],Ut=null,Ft=!1,It=null,Ct=null,kt=null,Nt=null,Ht=null,Yt=null,Gt=null,Vt=new n(0,0,0),Kt=0,Ot=!1,Bt=null,Wt=null,en=null,rn=null,tn=null,_i.set(0,0,gt.canvas.width,gt.canvas.height),ni.set(0,0,gt.canvas.width,gt.canvas.height),Mt.reset(),St.reset(),bt.reset()}return{buffers:{color:Mt,depth:St,stencil:bt},enable:_n,disable:Un,bindFramebuffer:qn,drawBuffers:Yn,useProgram:Si,setBlending:Jn,setMaterial:Xn,setFlipSided:Ln,setCullFace:fi,setLineWidth:On,setPolygonOffset:kn,setScissorTest:Ti,activeTexture:bi,bindTexture:xi,unbindTexture:zt,compressedTexImage2D:Lt,compressedTexImage3D:$t,texImage2D:Gn,texImage3D:mn,updateUBOMapping:Fn,uniformBlockBinding:Tn,texStorage2D:gn,texStorage3D:Dn,texSubImage2D:on,texSubImage3D:un,compressedTexSubImage2D:sn,compressedTexSubImage3D:Rn,scissor:En,viewport:Nn,reset:Qn}}function Sg(gt,_t,xt,vt,yt,Mt,St){let bt=_t.has("WEBGL_multisampled_render_to_texture")?_t.get("WEBGL_multisampled_render_to_texture"):null,Et=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),Tt=new i,At=new WeakMap,wt,Rt=new WeakMap,Pt=!1;try{Pt=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(zt){}function Ut(zt,Lt){return Pt?new OffscreenCanvas(zt,Lt):er("canvas")}function Ft(zt,Lt,$t){let on=1,un=xi(zt);if(un.width>$t||un.height>$t)on=$t/Math.max(un.width,un.height);if(on<1)if(typeof HTMLImageElement<"u"&&zt instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&zt instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&zt instanceof ImageBitmap||typeof VideoFrame<"u"&&zt instanceof VideoFrame){let sn=Math.floor(on*un.width),Rn=Math.floor(on*un.height);if(wt===void 0)wt=Ut(sn,Rn);let gn=Lt?Ut(sn,Rn):wt;return gn.width=sn,gn.height=Rn,gn.getContext("2d").drawImage(zt,0,0,sn,Rn),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+un.width+"x"+un.height+") to ("+sn+"x"+Rn+")."),gn}else{if("data"in zt)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+un.width+"x"+un.height+").");return zt}return zt}function It(zt){return zt.generateMipmaps}function Ct(zt){gt.generateMipmap(zt)}function kt(zt){if(zt.isWebGLCubeRenderTarget)return gt.TEXTURE_CUBE_MAP;if(zt.isWebGL3DRenderTarget)return gt.TEXTURE_3D;if(zt.isWebGLArrayRenderTarget||zt.isCompressedArrayTexture)return gt.TEXTURE_2D_ARRAY;return gt.TEXTURE_2D}function Nt(zt,Lt,$t,on,un=!1){if(zt!==null){if(gt[zt]!==void 0)return gt[zt];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+zt+"'")}let sn=Lt;if(Lt===gt.RED){if($t===gt.FLOAT)sn=gt.R32F;if($t===gt.HALF_FLOAT)sn=gt.R16F;if($t===gt.UNSIGNED_BYTE)sn=gt.R8}if(Lt===gt.RED_INTEGER){if($t===gt.UNSIGNED_BYTE)sn=gt.R8UI;if($t===gt.UNSIGNED_SHORT)sn=gt.R16UI;if($t===gt.UNSIGNED_INT)sn=gt.R32UI;if($t===gt.BYTE)sn=gt.R8I;if($t===gt.SHORT)sn=gt.R16I;if($t===gt.INT)sn=gt.R32I}if(Lt===gt.RG){if($t===gt.FLOAT)sn=gt.RG32F;if($t===gt.HALF_FLOAT)sn=gt.RG16F;if($t===gt.UNSIGNED_BYTE)sn=gt.RG8}if(Lt===gt.RG_INTEGER){if($t===gt.UNSIGNED_BYTE)sn=gt.RG8UI;if($t===gt.UNSIGNED_SHORT)sn=gt.RG16UI;if($t===gt.UNSIGNED_INT)sn=gt.RG32UI;if($t===gt.BYTE)sn=gt.RG8I;if($t===gt.SHORT)sn=gt.RG16I;if($t===gt.INT)sn=gt.RG32I}if(Lt===gt.RGB_INTEGER){if($t===gt.UNSIGNED_BYTE)sn=gt.RGB8UI;if($t===gt.UNSIGNED_SHORT)sn=gt.RGB16UI;if($t===gt.UNSIGNED_INT)sn=gt.RGB32UI;if($t===gt.BYTE)sn=gt.RGB8I;if($t===gt.SHORT)sn=gt.RGB16I;if($t===gt.INT)sn=gt.RGB32I}if(Lt===gt.RGBA_INTEGER){if($t===gt.UNSIGNED_BYTE)sn=gt.RGBA8UI;if($t===gt.UNSIGNED_SHORT)sn=gt.RGBA16UI;if($t===gt.UNSIGNED_INT)sn=gt.RGBA32UI;if($t===gt.BYTE)sn=gt.RGBA8I;if($t===gt.SHORT)sn=gt.RGBA16I;if($t===gt.INT)sn=gt.RGBA32I}if(Lt===gt.RGB){if($t===gt.UNSIGNED_INT_5_9_9_9_REV)sn=gt.RGB9_E5;if($t===gt.UNSIGNED_INT_10F_11F_11F_REV)sn=gt.R11F_G11F_B10F}if(Lt===gt.RGBA){let Rn=un?zo:o.getTransfer(on);if($t===gt.FLOAT)sn=gt.RGBA32F;if($t===gt.HALF_FLOAT)sn=gt.RGBA16F;if($t===gt.UNSIGNED_BYTE)sn=Rn===hi?gt.SRGB8_ALPHA8:gt.RGBA8;if($t===gt.UNSIGNED_SHORT_4_4_4_4)sn=gt.RGBA4;if($t===gt.UNSIGNED_SHORT_5_5_5_1)sn=gt.RGB5_A1}if(sn===gt.R16F||sn===gt.R32F||sn===gt.RG16F||sn===gt.RG32F||sn===gt.RGBA16F||sn===gt.RGBA32F)_t.get("EXT_color_buffer_float");return sn}function Ht(zt,Lt){let $t;if(zt){if(Lt===null||Lt===rr||Lt===ar)$t=gt.DEPTH24_STENCIL8;else if(Lt===_)$t=gt.DEPTH32F_STENCIL8;else if(Lt===wr)$t=gt.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(Lt===null||Lt===rr||Lt===ar)$t=gt.DEPTH_COMPONENT24;else if(Lt===_)$t=gt.DEPTH_COMPONENT32F;else if(Lt===wr)$t=gt.DEPTH_COMPONENT16;return $t}function Yt(zt,Lt){if(It(zt)===!0||zt.isFramebufferTexture&&zt.minFilter!==P&&zt.minFilter!==E)return Math.log2(Math.max(Lt.width,Lt.height))+1;else if(zt.mipmaps!==void 0&&zt.mipmaps.length>0)return zt.mipmaps.length;else if(zt.isCompressedTexture&&Array.isArray(zt.image))return Lt.mipmaps.length;else return 1}function Gt(zt){let Lt=zt.target;if(Lt.removeEventListener("dispose",Gt),Kt(Lt),Lt.isVideoTexture)At.delete(Lt)}function Vt(zt){let Lt=zt.target;Lt.removeEventListener("dispose",Vt),Bt(Lt)}function Kt(zt){let Lt=vt.get(zt);if(Lt.__webglInit===void 0)return;let $t=zt.source,on=Rt.get($t);if(on){let un=on[Lt.__cacheKey];if(un.usedTimes--,un.usedTimes===0)Ot(zt);if(Object.keys(on).length===0)Rt.delete($t)}vt.remove(zt)}function Ot(zt){let Lt=vt.get(zt);gt.deleteTexture(Lt.__webglTexture);let $t=zt.source,on=Rt.get($t);delete on[Lt.__cacheKey],St.memory.textures--}function Bt(zt){let Lt=vt.get(zt);if(zt.depthTexture)zt.depthTexture.dispose(),vt.remove(zt.depthTexture);if(zt.isWebGLCubeRenderTarget)for(let on=0;on<6;on++){if(Array.isArray(Lt.__webglFramebuffer[on]))for(let un=0;un<Lt.__webglFramebuffer[on].length;un++)gt.deleteFramebuffer(Lt.__webglFramebuffer[on][un]);else gt.deleteFramebuffer(Lt.__webglFramebuffer[on]);if(Lt.__webglDepthbuffer)gt.deleteRenderbuffer(Lt.__webglDepthbuffer[on])}else{if(Array.isArray(Lt.__webglFramebuffer))for(let on=0;on<Lt.__webglFramebuffer.length;on++)gt.deleteFramebuffer(Lt.__webglFramebuffer[on]);else gt.deleteFramebuffer(Lt.__webglFramebuffer);if(Lt.__webglDepthbuffer)gt.deleteRenderbuffer(Lt.__webglDepthbuffer);if(Lt.__webglMultisampledFramebuffer)gt.deleteFramebuffer(Lt.__webglMultisampledFramebuffer);if(Lt.__webglColorRenderbuffer){for(let on=0;on<Lt.__webglColorRenderbuffer.length;on++)if(Lt.__webglColorRenderbuffer[on])gt.deleteRenderbuffer(Lt.__webglColorRenderbuffer[on])}if(Lt.__webglDepthRenderbuffer)gt.deleteRenderbuffer(Lt.__webglDepthRenderbuffer)}let $t=zt.textures;for(let on=0,un=$t.length;on<un;on++){let sn=vt.get($t[on]);if(sn.__webglTexture)gt.deleteTexture(sn.__webglTexture),St.memory.textures--;vt.remove($t[on])}vt.remove(zt)}let Wt=0;function en(){Wt=0}function rn(){let zt=Wt;if(zt>=yt.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+zt+" texture units while this GPU supports only "+yt.maxTextures);return Wt+=1,zt}function tn(zt){let Lt=[];return Lt.push(zt.wrapS),Lt.push(zt.wrapT),Lt.push(zt.wrapR||0),Lt.push(zt.magFilter),Lt.push(zt.minFilter),Lt.push(zt.anisotropy),Lt.push(zt.internalFormat),Lt.push(zt.format),Lt.push(zt.type),Lt.push(zt.generateMipmaps),Lt.push(zt.premultiplyAlpha),Lt.push(zt.flipY),Lt.push(zt.unpackAlignment),Lt.push(zt.colorSpace),Lt.join()}function hn(zt,Lt){let $t=vt.get(zt);if(zt.isVideoTexture)Ti(zt);if(zt.isRenderTargetTexture===!1&&zt.isExternalTexture!==!0&&zt.version>0&&$t.__version!==zt.version){let on=zt.image;if(on===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(on.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{yn($t,zt,Lt);return}}else if(zt.isExternalTexture)$t.__webglTexture=zt.sourceTexture?zt.sourceTexture:null;xt.bindTexture(gt.TEXTURE_2D,$t.__webglTexture,gt.TEXTURE0+Lt)}function an(zt,Lt){let $t=vt.get(zt);if(zt.isRenderTargetTexture===!1&&zt.version>0&&$t.__version!==zt.version){yn($t,zt,Lt);return}xt.bindTexture(gt.TEXTURE_2D_ARRAY,$t.__webglTexture,gt.TEXTURE0+Lt)}function fn(zt,Lt){let $t=vt.get(zt);if(zt.isRenderTargetTexture===!1&&zt.version>0&&$t.__version!==zt.version){yn($t,zt,Lt);return}xt.bindTexture(gt.TEXTURE_3D,$t.__webglTexture,gt.TEXTURE0+Lt)}function nn(zt,Lt){let $t=vt.get(zt);if(zt.version>0&&$t.__version!==zt.version){_n($t,zt,Lt);return}xt.bindTexture(gt.TEXTURE_CUBE_MAP,$t.__webglTexture,gt.TEXTURE0+Lt)}let Mn={[q]:gt.REPEAT,[Je]:gt.CLAMP_TO_EDGE,[je]:gt.MIRRORED_REPEAT},An={[P]:gt.NEAREST,[le]:gt.NEAREST_MIPMAP_NEAREST,[ce]:gt.NEAREST_MIPMAP_LINEAR,[E]:gt.LINEAR,[Ee]:gt.LINEAR_MIPMAP_NEAREST,[D]:gt.LINEAR_MIPMAP_LINEAR},Wn={[qc]:gt.NEVER,[Qc]:gt.ALWAYS,[Yc]:gt.LESS,[ko]:gt.LEQUAL,[Zc]:gt.EQUAL,[Kc]:gt.GEQUAL,[Jc]:gt.GREATER,[$c]:gt.NOTEQUAL};function ei(zt,Lt){if(Lt.type===_&&_t.has("OES_texture_float_linear")===!1&&(Lt.magFilter===E||Lt.magFilter===Ee||Lt.magFilter===ce||Lt.magFilter===D||Lt.minFilter===E||Lt.minFilter===Ee||Lt.minFilter===ce||Lt.minFilter===D))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(gt.texParameteri(zt,gt.TEXTURE_WRAP_S,Mn[Lt.wrapS]),gt.texParameteri(zt,gt.TEXTURE_WRAP_T,Mn[Lt.wrapT]),zt===gt.TEXTURE_3D||zt===gt.TEXTURE_2D_ARRAY)gt.texParameteri(zt,gt.TEXTURE_WRAP_R,Mn[Lt.wrapR]);if(gt.texParameteri(zt,gt.TEXTURE_MAG_FILTER,An[Lt.magFilter]),gt.texParameteri(zt,gt.TEXTURE_MIN_FILTER,An[Lt.minFilter]),Lt.compareFunction)gt.texParameteri(zt,gt.TEXTURE_COMPARE_MODE,gt.COMPARE_REF_TO_TEXTURE),gt.texParameteri(zt,gt.TEXTURE_COMPARE_FUNC,Wn[Lt.compareFunction]);if(_t.has("EXT_texture_filter_anisotropic")===!0){if(Lt.magFilter===P)return;if(Lt.minFilter!==ce&&Lt.minFilter!==D)return;if(Lt.type===_&&_t.has("OES_texture_float_linear")===!1)return;if(Lt.anisotropy>1||vt.get(Lt).__currentAnisotropy){let $t=_t.get("EXT_texture_filter_anisotropic");gt.texParameterf(zt,$t.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(Lt.anisotropy,yt.getMaxAnisotropy())),vt.get(Lt).__currentAnisotropy=Lt.anisotropy}}}function _i(zt,Lt){let $t=!1;if(zt.__webglInit===void 0)zt.__webglInit=!0,Lt.addEventListener("dispose",Gt);let on=Lt.source,un=Rt.get(on);if(un===void 0)un={},Rt.set(on,un);let sn=tn(Lt);if(sn!==zt.__cacheKey){if(un[sn]===void 0)un[sn]={texture:gt.createTexture(),usedTimes:0},St.memory.textures++,$t=!0;un[sn].usedTimes++;let Rn=un[zt.__cacheKey];if(Rn!==void 0){if(un[zt.__cacheKey].usedTimes--,Rn.usedTimes===0)Ot(Lt)}zt.__cacheKey=sn,zt.__webglTexture=un[sn].texture}return $t}function ni(zt,Lt,$t){return Math.floor(Math.floor(zt/$t)/Lt)}function ln(zt,Lt,$t,on){let sn=zt.updateRanges;if(sn.length===0)xt.texSubImage2D(gt.TEXTURE_2D,0,0,0,Lt.width,Lt.height,$t,on,Lt.data);else{sn.sort((mn,En)=>mn.start-En.start);let Rn=0;for(let mn=1;mn<sn.length;mn++){let En=sn[Rn],Nn=sn[mn],Fn=En.start+En.count,Tn=ni(Nn.start,Lt.width,4),Qn=ni(En.start,Lt.width,4);if(Nn.start<=Fn+1&&Tn===Qn&&ni(Nn.start+Nn.count-1,Lt.width,4)===Tn)En.count=Math.max(En.count,Nn.start+Nn.count-En.start);else++Rn,sn[Rn]=Nn}sn.length=Rn+1;let gn=gt.getParameter(gt.UNPACK_ROW_LENGTH),Dn=gt.getParameter(gt.UNPACK_SKIP_PIXELS),Gn=gt.getParameter(gt.UNPACK_SKIP_ROWS);gt.pixelStorei(gt.UNPACK_ROW_LENGTH,Lt.width);for(let mn=0,En=sn.length;mn<En;mn++){let Nn=sn[mn],Fn=Math.floor(Nn.start/4),Tn=Math.ceil(Nn.count/4),Qn=Fn%Lt.width,qt=Math.floor(Fn/Lt.width),Sn=Tn,xn=1;gt.pixelStorei(gt.UNPACK_SKIP_PIXELS,Qn),gt.pixelStorei(gt.UNPACK_SKIP_ROWS,qt),xt.texSubImage2D(gt.TEXTURE_2D,0,Qn,qt,Sn,1,$t,on,Lt.data)}zt.clearUpdateRanges(),gt.pixelStorei(gt.UNPACK_ROW_LENGTH,gn),gt.pixelStorei(gt.UNPACK_SKIP_PIXELS,Dn),gt.pixelStorei(gt.UNPACK_SKIP_ROWS,Gn)}}function yn(zt,Lt,$t){let on=gt.TEXTURE_2D;if(Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)on=gt.TEXTURE_2D_ARRAY;if(Lt.isData3DTexture)on=gt.TEXTURE_3D;let un=_i(zt,Lt),sn=Lt.source;xt.bindTexture(on,zt.__webglTexture,gt.TEXTURE0+$t);let Rn=vt.get(sn);if(sn.version!==Rn.__version||un===!0){xt.activeTexture(gt.TEXTURE0+$t);let gn=o.getPrimaries(o.workingColorSpace),Dn=Lt.colorSpace===z?null:o.getPrimaries(Lt.colorSpace),Gn=Lt.colorSpace===z||gn===Dn?gt.NONE:gt.BROWSER_DEFAULT_WEBGL;gt.pixelStorei(gt.UNPACK_FLIP_Y_WEBGL,Lt.flipY),gt.pixelStorei(gt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Lt.premultiplyAlpha),gt.pixelStorei(gt.UNPACK_ALIGNMENT,Lt.unpackAlignment),gt.pixelStorei(gt.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gn);let mn=Ft(Lt.image,!1,yt.maxTextureSize);mn=bi(Lt,mn);let En=Mt.convert(Lt.format,Lt.colorSpace),Nn=Mt.convert(Lt.type),Fn=Nt(Lt.internalFormat,En,Nn,Lt.colorSpace,Lt.isVideoTexture);ei(on,Lt);let Tn,Qn=Lt.mipmaps,qt=Lt.isVideoTexture!==!0,Sn=Rn.__version===void 0||un===!0,xn=sn.dataReady,Cn=Yt(Lt,mn);if(Lt.isDepthTexture){if(Fn=Ht(Lt.format===Rr,Lt.type),Sn)if(qt)xt.texStorage2D(gt.TEXTURE_2D,1,Fn,mn.width,mn.height);else xt.texImage2D(gt.TEXTURE_2D,0,Fn,mn.width,mn.height,0,En,Nn,null)}else if(Lt.isDataTexture)if(Qn.length>0){if(qt&&Sn)xt.texStorage2D(gt.TEXTURE_2D,Cn,Fn,Qn[0].width,Qn[0].height);for(let dn=0,cn=Qn.length;dn<cn;dn++)if(Tn=Qn[dn],qt){if(xn)xt.texSubImage2D(gt.TEXTURE_2D,dn,0,0,Tn.width,Tn.height,En,Nn,Tn.data)}else xt.texImage2D(gt.TEXTURE_2D,dn,Fn,Tn.width,Tn.height,0,En,Nn,Tn.data);Lt.generateMipmaps=!1}else if(qt){if(Sn)xt.texStorage2D(gt.TEXTURE_2D,Cn,Fn,mn.width,mn.height);if(xn)ln(Lt,mn,En,Nn)}else xt.texImage2D(gt.TEXTURE_2D,0,Fn,mn.width,mn.height,0,En,Nn,mn.data);else if(Lt.isCompressedTexture)if(Lt.isCompressedArrayTexture){if(qt&&Sn)xt.texStorage3D(gt.TEXTURE_2D_ARRAY,Cn,Fn,Qn[0].width,Qn[0].height,mn.depth);for(let dn=0,cn=Qn.length;dn<cn;dn++)if(Tn=Qn[dn],Lt.format!==C)if(En!==null)if(qt){if(xn)if(Lt.layerUpdates.size>0){let Pn=ol(Tn.width,Tn.height,Lt.format,Lt.type);for(let Zn of Lt.layerUpdates){let li=Tn.data.subarray(Zn*Pn/Tn.data.BYTES_PER_ELEMENT,(Zn+1)*Pn/Tn.data.BYTES_PER_ELEMENT);xt.compressedTexSubImage3D(gt.TEXTURE_2D_ARRAY,dn,0,0,Zn,Tn.width,Tn.height,1,En,li)}Lt.clearLayerUpdates()}else xt.compressedTexSubImage3D(gt.TEXTURE_2D_ARRAY,dn,0,0,0,Tn.width,Tn.height,mn.depth,En,Tn.data)}else xt.compressedTexImage3D(gt.TEXTURE_2D_ARRAY,dn,Fn,Tn.width,Tn.height,mn.depth,0,Tn.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(qt){if(xn)xt.texSubImage3D(gt.TEXTURE_2D_ARRAY,dn,0,0,0,Tn.width,Tn.height,mn.depth,En,Nn,Tn.data)}else xt.texImage3D(gt.TEXTURE_2D_ARRAY,dn,Fn,Tn.width,Tn.height,mn.depth,0,En,Nn,Tn.data)}else{if(qt&&Sn)xt.texStorage2D(gt.TEXTURE_2D,Cn,Fn,Qn[0].width,Qn[0].height);for(let dn=0,cn=Qn.length;dn<cn;dn++)if(Tn=Qn[dn],Lt.format!==C)if(En!==null)if(qt){if(xn)xt.compressedTexSubImage2D(gt.TEXTURE_2D,dn,0,0,Tn.width,Tn.height,En,Tn.data)}else xt.compressedTexImage2D(gt.TEXTURE_2D,dn,Fn,Tn.width,Tn.height,0,Tn.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(qt){if(xn)xt.texSubImage2D(gt.TEXTURE_2D,dn,0,0,Tn.width,Tn.height,En,Nn,Tn.data)}else xt.texImage2D(gt.TEXTURE_2D,dn,Fn,Tn.width,Tn.height,0,En,Nn,Tn.data)}else if(Lt.isDataArrayTexture)if(qt){if(Sn)xt.texStorage3D(gt.TEXTURE_2D_ARRAY,Cn,Fn,mn.width,mn.height,mn.depth);if(xn)if(Lt.layerUpdates.size>0){let dn=ol(mn.width,mn.height,Lt.format,Lt.type);for(let cn of Lt.layerUpdates){let Pn=mn.data.subarray(cn*dn/mn.data.BYTES_PER_ELEMENT,(cn+1)*dn/mn.data.BYTES_PER_ELEMENT);xt.texSubImage3D(gt.TEXTURE_2D_ARRAY,0,0,0,cn,mn.width,mn.height,1,En,Nn,Pn)}Lt.clearLayerUpdates()}else xt.texSubImage3D(gt.TEXTURE_2D_ARRAY,0,0,0,0,mn.width,mn.height,mn.depth,En,Nn,mn.data)}else xt.texImage3D(gt.TEXTURE_2D_ARRAY,0,Fn,mn.width,mn.height,mn.depth,0,En,Nn,mn.data);else if(Lt.isData3DTexture)if(qt){if(Sn)xt.texStorage3D(gt.TEXTURE_3D,Cn,Fn,mn.width,mn.height,mn.depth);if(xn)xt.texSubImage3D(gt.TEXTURE_3D,0,0,0,0,mn.width,mn.height,mn.depth,En,Nn,mn.data)}else xt.texImage3D(gt.TEXTURE_3D,0,Fn,mn.width,mn.height,mn.depth,0,En,Nn,mn.data);else if(Lt.isFramebufferTexture){if(Sn)if(qt)xt.texStorage2D(gt.TEXTURE_2D,Cn,Fn,mn.width,mn.height);else{let dn=mn.width,cn=mn.height;for(let Pn=0;Pn<Cn;Pn++)xt.texImage2D(gt.TEXTURE_2D,Pn,Fn,dn,cn,0,En,Nn,null),dn>>=1,cn>>=1}}else if(Qn.length>0){if(qt&&Sn){let dn=xi(Qn[0]);xt.texStorage2D(gt.TEXTURE_2D,Cn,Fn,dn.width,dn.height)}for(let dn=0,cn=Qn.length;dn<cn;dn++)if(Tn=Qn[dn],qt){if(xn)xt.texSubImage2D(gt.TEXTURE_2D,dn,0,0,En,Nn,Tn)}else xt.texImage2D(gt.TEXTURE_2D,dn,Fn,En,Nn,Tn);Lt.generateMipmaps=!1}else if(qt){if(Sn){let dn=xi(mn);xt.texStorage2D(gt.TEXTURE_2D,Cn,Fn,dn.width,dn.height)}if(xn)xt.texSubImage2D(gt.TEXTURE_2D,0,0,0,En,Nn,mn)}else xt.texImage2D(gt.TEXTURE_2D,0,Fn,En,Nn,mn);if(It(Lt))Ct(on);if(Rn.__version=sn.version,Lt.onUpdate)Lt.onUpdate(Lt)}zt.__version=Lt.version}function _n(zt,Lt,$t){if(Lt.image.length!==6)return;let on=_i(zt,Lt),un=Lt.source;xt.bindTexture(gt.TEXTURE_CUBE_MAP,zt.__webglTexture,gt.TEXTURE0+$t);let sn=vt.get(un);if(un.version!==sn.__version||on===!0){xt.activeTexture(gt.TEXTURE0+$t);let Rn=o.getPrimaries(o.workingColorSpace),gn=Lt.colorSpace===z?null:o.getPrimaries(Lt.colorSpace),Dn=Lt.colorSpace===z||Rn===gn?gt.NONE:gt.BROWSER_DEFAULT_WEBGL;gt.pixelStorei(gt.UNPACK_FLIP_Y_WEBGL,Lt.flipY),gt.pixelStorei(gt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Lt.premultiplyAlpha),gt.pixelStorei(gt.UNPACK_ALIGNMENT,Lt.unpackAlignment),gt.pixelStorei(gt.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dn);let Gn=Lt.isCompressedTexture||Lt.image[0].isCompressedTexture,mn=Lt.image[0]&&Lt.image[0].isDataTexture,En=[];for(let cn=0;cn<6;cn++){if(!Gn&&!mn)En[cn]=Ft(Lt.image[cn],!0,yt.maxCubemapSize);else En[cn]=mn?Lt.image[cn].image:Lt.image[cn];En[cn]=bi(Lt,En[cn])}let Nn=En[0],Fn=Mt.convert(Lt.format,Lt.colorSpace),Tn=Mt.convert(Lt.type),Qn=Nt(Lt.internalFormat,Fn,Tn,Lt.colorSpace),qt=Lt.isVideoTexture!==!0,Sn=sn.__version===void 0||on===!0,xn=un.dataReady,Cn=Yt(Lt,Nn);ei(gt.TEXTURE_CUBE_MAP,Lt);let dn;if(Gn){if(qt&&Sn)xt.texStorage2D(gt.TEXTURE_CUBE_MAP,Cn,Qn,Nn.width,Nn.height);for(let cn=0;cn<6;cn++){dn=En[cn].mipmaps;for(let Pn=0;Pn<dn.length;Pn++){let Zn=dn[Pn];if(Lt.format!==C)if(Fn!==null)if(qt){if(xn)xt.compressedTexSubImage2D(gt.TEXTURE_CUBE_MAP_POSITIVE_X+cn,Pn,0,0,Zn.width,Zn.height,Fn,Zn.data)}else xt.compressedTexImage2D(gt.TEXTURE_CUBE_MAP_POSITIVE_X+cn,Pn,Qn,Zn.width,Zn.height,0,Zn.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(qt){if(xn)xt.texSubImage2D(gt.TEXTURE_CUBE_MAP_POSITIVE_X+cn,Pn,0,0,Zn.width,Zn.height,Fn,Tn,Zn.data)}else xt.texImage2D(gt.TEXTURE_CUBE_MAP_POSITIVE_X+cn,Pn,Qn,Zn.width,Zn.height,0,Fn,Tn,Zn.data)}}}else{if(dn=Lt.mipmaps,qt&&Sn){if(dn.length>0)Cn++;let cn=xi(En[0]);xt.texStorage2D(gt.TEXTURE_CUBE_MAP,Cn,Qn,cn.width,cn.height)}for(let cn=0;cn<6;cn++)if(mn){if(qt){if(xn)xt.texSubImage2D(gt.TEXTURE_CUBE_MAP_POSITIVE_X+cn,0,0,0,En[cn].width,En[cn].height,Fn,Tn,En[cn].data)}else xt.texImage2D(gt.TEXTURE_CUBE_MAP_POSITIVE_X+cn,0,Qn,En[cn].width,En[cn].height,0,Fn,Tn,En[cn].data);for(let Pn=0;Pn<dn.length;Pn++){let li=dn[Pn].image[cn].image;if(qt){if(xn)xt.texSubImage2D(gt.TEXTURE_CUBE_MAP_POSITIVE_X+cn,Pn+1,0,0,li.width,li.height,Fn,Tn,li.data)}else xt.texImage2D(gt.TEXTURE_CUBE_MAP_POSITIVE_X+cn,Pn+1,Qn,li.width,li.height,0,Fn,Tn,li.data)}}else{if(qt){if(xn)xt.texSubImage2D(gt.TEXTURE_CUBE_MAP_POSITIVE_X+cn,0,0,0,Fn,Tn,En[cn])}else xt.texImage2D(gt.TEXTURE_CUBE_MAP_POSITIVE_X+cn,0,Qn,Fn,Tn,En[cn]);for(let Pn=0;Pn<dn.length;Pn++){let Zn=dn[Pn];if(qt){if(xn)xt.texSubImage2D(gt.TEXTURE_CUBE_MAP_POSITIVE_X+cn,Pn+1,0,0,Fn,Tn,Zn.image[cn])}else xt.texImage2D(gt.TEXTURE_CUBE_MAP_POSITIVE_X+cn,Pn+1,Qn,Fn,Tn,Zn.image[cn])}}}if(It(Lt))Ct(gt.TEXTURE_CUBE_MAP);if(sn.__version=un.version,Lt.onUpdate)Lt.onUpdate(Lt)}zt.__version=Lt.version}function Un(zt,Lt,$t,on,un,sn){let Rn=Mt.convert($t.format,$t.colorSpace),gn=Mt.convert($t.type),Dn=Nt($t.internalFormat,Rn,gn,$t.colorSpace),Gn=vt.get(Lt),mn=vt.get($t);if(mn.__renderTarget=Lt,!Gn.__hasExternalTextures){let En=Math.max(1,Lt.width>>sn),Nn=Math.max(1,Lt.height>>sn);if(un===gt.TEXTURE_3D||un===gt.TEXTURE_2D_ARRAY)xt.texImage3D(un,sn,Dn,En,Nn,Lt.depth,0,Rn,gn,null);else xt.texImage2D(un,sn,Dn,En,Nn,0,Rn,gn,null)}if(xt.bindFramebuffer(gt.FRAMEBUFFER,zt),kn(Lt))bt.framebufferTexture2DMultisampleEXT(gt.FRAMEBUFFER,on,un,mn.__webglTexture,0,On(Lt));else if(un===gt.TEXTURE_2D||un>=gt.TEXTURE_CUBE_MAP_POSITIVE_X&&un<=gt.TEXTURE_CUBE_MAP_NEGATIVE_Z)gt.framebufferTexture2D(gt.FRAMEBUFFER,on,un,mn.__webglTexture,sn);xt.bindFramebuffer(gt.FRAMEBUFFER,null)}function qn(zt,Lt,$t){if(gt.bindRenderbuffer(gt.RENDERBUFFER,zt),Lt.depthBuffer){let on=Lt.depthTexture,un=on&&on.isDepthTexture?on.type:null,sn=Ht(Lt.stencilBuffer,un),Rn=Lt.stencilBuffer?gt.DEPTH_STENCIL_ATTACHMENT:gt.DEPTH_ATTACHMENT,gn=On(Lt);if(kn(Lt))bt.renderbufferStorageMultisampleEXT(gt.RENDERBUFFER,gn,sn,Lt.width,Lt.height);else if($t)gt.renderbufferStorageMultisample(gt.RENDERBUFFER,gn,sn,Lt.width,Lt.height);else gt.renderbufferStorage(gt.RENDERBUFFER,sn,Lt.width,Lt.height);gt.framebufferRenderbuffer(gt.FRAMEBUFFER,Rn,gt.RENDERBUFFER,zt)}else{let on=Lt.textures;for(let un=0;un<on.length;un++){let sn=on[un],Rn=Mt.convert(sn.format,sn.colorSpace),gn=Mt.convert(sn.type),Dn=Nt(sn.internalFormat,Rn,gn,sn.colorSpace),Gn=On(Lt);if($t&&kn(Lt)===!1)gt.renderbufferStorageMultisample(gt.RENDERBUFFER,Gn,Dn,Lt.width,Lt.height);else if(kn(Lt))bt.renderbufferStorageMultisampleEXT(gt.RENDERBUFFER,Gn,Dn,Lt.width,Lt.height);else gt.renderbufferStorage(gt.RENDERBUFFER,Dn,Lt.width,Lt.height)}}gt.bindRenderbuffer(gt.RENDERBUFFER,null)}function Yn(zt,Lt){if(Lt&&Lt.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(xt.bindFramebuffer(gt.FRAMEBUFFER,zt),!(Lt.depthTexture&&Lt.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let on=vt.get(Lt.depthTexture);if(on.__renderTarget=Lt,!on.__webglTexture||Lt.depthTexture.image.width!==Lt.width||Lt.depthTexture.image.height!==Lt.height)Lt.depthTexture.image.width=Lt.width,Lt.depthTexture.image.height=Lt.height,Lt.depthTexture.needsUpdate=!0;hn(Lt.depthTexture,0);let un=on.__webglTexture,sn=On(Lt);if(Lt.depthTexture.format===ya)if(kn(Lt))bt.framebufferTexture2DMultisampleEXT(gt.FRAMEBUFFER,gt.DEPTH_ATTACHMENT,gt.TEXTURE_2D,un,0,sn);else gt.framebufferTexture2D(gt.FRAMEBUFFER,gt.DEPTH_ATTACHMENT,gt.TEXTURE_2D,un,0);else if(Lt.depthTexture.format===Rr)if(kn(Lt))bt.framebufferTexture2DMultisampleEXT(gt.FRAMEBUFFER,gt.DEPTH_STENCIL_ATTACHMENT,gt.TEXTURE_2D,un,0,sn);else gt.framebufferTexture2D(gt.FRAMEBUFFER,gt.DEPTH_STENCIL_ATTACHMENT,gt.TEXTURE_2D,un,0);else throw Error("Unknown depthTexture format")}function Si(zt){let Lt=vt.get(zt),$t=zt.isWebGLCubeRenderTarget===!0;if(Lt.__boundDepthTexture!==zt.depthTexture){let on=zt.depthTexture;if(Lt.__depthDisposeCallback)Lt.__depthDisposeCallback();if(on){let un=()=>{delete Lt.__boundDepthTexture,delete Lt.__depthDisposeCallback,on.removeEventListener("dispose",un)};on.addEventListener("dispose",un),Lt.__depthDisposeCallback=un}Lt.__boundDepthTexture=on}if(zt.depthTexture&&!Lt.__autoAllocateDepthBuffer){if($t)throw Error("target.depthTexture not supported in Cube render targets");let on=zt.texture.mipmaps;if(on&&on.length>0)Yn(Lt.__webglFramebuffer[0],zt);else Yn(Lt.__webglFramebuffer,zt)}else if($t){Lt.__webglDepthbuffer=[];for(let on=0;on<6;on++)if(xt.bindFramebuffer(gt.FRAMEBUFFER,Lt.__webglFramebuffer[on]),Lt.__webglDepthbuffer[on]===void 0)Lt.__webglDepthbuffer[on]=gt.createRenderbuffer(),qn(Lt.__webglDepthbuffer[on],zt,!1);else{let un=zt.stencilBuffer?gt.DEPTH_STENCIL_ATTACHMENT:gt.DEPTH_ATTACHMENT,sn=Lt.__webglDepthbuffer[on];gt.bindRenderbuffer(gt.RENDERBUFFER,sn),gt.framebufferRenderbuffer(gt.FRAMEBUFFER,un,gt.RENDERBUFFER,sn)}}else{let on=zt.texture.mipmaps;if(on&&on.length>0)xt.bindFramebuffer(gt.FRAMEBUFFER,Lt.__webglFramebuffer[0]);else xt.bindFramebuffer(gt.FRAMEBUFFER,Lt.__webglFramebuffer);if(Lt.__webglDepthbuffer===void 0)Lt.__webglDepthbuffer=gt.createRenderbuffer(),qn(Lt.__webglDepthbuffer,zt,!1);else{let un=zt.stencilBuffer?gt.DEPTH_STENCIL_ATTACHMENT:gt.DEPTH_ATTACHMENT,sn=Lt.__webglDepthbuffer;gt.bindRenderbuffer(gt.RENDERBUFFER,sn),gt.framebufferRenderbuffer(gt.FRAMEBUFFER,un,gt.RENDERBUFFER,sn)}}xt.bindFramebuffer(gt.FRAMEBUFFER,null)}function Xt(zt,Lt,$t){let on=vt.get(zt);if(Lt!==void 0)Un(on.__webglFramebuffer,zt,zt.texture,gt.COLOR_ATTACHMENT0,gt.TEXTURE_2D,0);if($t!==void 0)Si(zt)}function di(zt){let Lt=zt.texture,$t=vt.get(zt),on=vt.get(Lt);zt.addEventListener("dispose",Vt);let un=zt.textures,sn=zt.isWebGLCubeRenderTarget===!0,Rn=un.length>1;if(!Rn){if(on.__webglTexture===void 0)on.__webglTexture=gt.createTexture();on.__version=Lt.version,St.memory.textures++}if(sn){$t.__webglFramebuffer=[];for(let gn=0;gn<6;gn++)if(Lt.mipmaps&&Lt.mipmaps.length>0){$t.__webglFramebuffer[gn]=[];for(let Dn=0;Dn<Lt.mipmaps.length;Dn++)$t.__webglFramebuffer[gn][Dn]=gt.createFramebuffer()}else $t.__webglFramebuffer[gn]=gt.createFramebuffer()}else{if(Lt.mipmaps&&Lt.mipmaps.length>0){$t.__webglFramebuffer=[];for(let gn=0;gn<Lt.mipmaps.length;gn++)$t.__webglFramebuffer[gn]=gt.createFramebuffer()}else $t.__webglFramebuffer=gt.createFramebuffer();if(Rn)for(let gn=0,Dn=un.length;gn<Dn;gn++){let Gn=vt.get(un[gn]);if(Gn.__webglTexture===void 0)Gn.__webglTexture=gt.createTexture(),St.memory.textures++}if(zt.samples>0&&kn(zt)===!1){$t.__webglMultisampledFramebuffer=gt.createFramebuffer(),$t.__webglColorRenderbuffer=[],xt.bindFramebuffer(gt.FRAMEBUFFER,$t.__webglMultisampledFramebuffer);for(let gn=0;gn<un.length;gn++){let Dn=un[gn];$t.__webglColorRenderbuffer[gn]=gt.createRenderbuffer(),gt.bindRenderbuffer(gt.RENDERBUFFER,$t.__webglColorRenderbuffer[gn]);let Gn=Mt.convert(Dn.format,Dn.colorSpace),mn=Mt.convert(Dn.type),En=Nt(Dn.internalFormat,Gn,mn,Dn.colorSpace,zt.isXRRenderTarget===!0),Nn=On(zt);gt.renderbufferStorageMultisample(gt.RENDERBUFFER,Nn,En,zt.width,zt.height),gt.framebufferRenderbuffer(gt.FRAMEBUFFER,gt.COLOR_ATTACHMENT0+gn,gt.RENDERBUFFER,$t.__webglColorRenderbuffer[gn])}if(gt.bindRenderbuffer(gt.RENDERBUFFER,null),zt.depthBuffer)$t.__webglDepthRenderbuffer=gt.createRenderbuffer(),qn($t.__webglDepthRenderbuffer,zt,!0);xt.bindFramebuffer(gt.FRAMEBUFFER,null)}}if(sn){xt.bindTexture(gt.TEXTURE_CUBE_MAP,on.__webglTexture),ei(gt.TEXTURE_CUBE_MAP,Lt);for(let gn=0;gn<6;gn++)if(Lt.mipmaps&&Lt.mipmaps.length>0)for(let Dn=0;Dn<Lt.mipmaps.length;Dn++)Un($t.__webglFramebuffer[gn][Dn],zt,Lt,gt.COLOR_ATTACHMENT0,gt.TEXTURE_CUBE_MAP_POSITIVE_X+gn,Dn);else Un($t.__webglFramebuffer[gn],zt,Lt,gt.COLOR_ATTACHMENT0,gt.TEXTURE_CUBE_MAP_POSITIVE_X+gn,0);if(It(Lt))Ct(gt.TEXTURE_CUBE_MAP);xt.unbindTexture()}else if(Rn){for(let gn=0,Dn=un.length;gn<Dn;gn++){let Gn=un[gn],mn=vt.get(Gn),En=gt.TEXTURE_2D;if(zt.isWebGL3DRenderTarget||zt.isWebGLArrayRenderTarget)En=zt.isWebGL3DRenderTarget?gt.TEXTURE_3D:gt.TEXTURE_2D_ARRAY;if(xt.bindTexture(En,mn.__webglTexture),ei(En,Gn),Un($t.__webglFramebuffer,zt,Gn,gt.COLOR_ATTACHMENT0+gn,En,0),It(Gn))Ct(En)}xt.unbindTexture()}else{let gn=gt.TEXTURE_2D;if(zt.isWebGL3DRenderTarget||zt.isWebGLArrayRenderTarget)gn=zt.isWebGL3DRenderTarget?gt.TEXTURE_3D:gt.TEXTURE_2D_ARRAY;if(xt.bindTexture(gn,on.__webglTexture),ei(gn,Lt),Lt.mipmaps&&Lt.mipmaps.length>0)for(let Dn=0;Dn<Lt.mipmaps.length;Dn++)Un($t.__webglFramebuffer[Dn],zt,Lt,gt.COLOR_ATTACHMENT0,gn,Dn);else Un($t.__webglFramebuffer,zt,Lt,gt.COLOR_ATTACHMENT0,gn,0);if(It(Lt))Ct(gn);xt.unbindTexture()}if(zt.depthBuffer)Si(zt)}function Jn(zt){let Lt=zt.textures;for(let $t=0,on=Lt.length;$t<on;$t++){let un=Lt[$t];if(It(un)){let sn=kt(zt),Rn=vt.get(un).__webglTexture;xt.bindTexture(sn,Rn),Ct(sn),xt.unbindTexture()}}}let Xn=[],Ln=[];function fi(zt){if(zt.samples>0){if(kn(zt)===!1){let{textures:Lt,width:$t,height:on}=zt,un=gt.COLOR_BUFFER_BIT,sn=zt.stencilBuffer?gt.DEPTH_STENCIL_ATTACHMENT:gt.DEPTH_ATTACHMENT,Rn=vt.get(zt),gn=Lt.length>1;if(gn)for(let Gn=0;Gn<Lt.length;Gn++)xt.bindFramebuffer(gt.FRAMEBUFFER,Rn.__webglMultisampledFramebuffer),gt.framebufferRenderbuffer(gt.FRAMEBUFFER,gt.COLOR_ATTACHMENT0+Gn,gt.RENDERBUFFER,null),xt.bindFramebuffer(gt.FRAMEBUFFER,Rn.__webglFramebuffer),gt.framebufferTexture2D(gt.DRAW_FRAMEBUFFER,gt.COLOR_ATTACHMENT0+Gn,gt.TEXTURE_2D,null,0);xt.bindFramebuffer(gt.READ_FRAMEBUFFER,Rn.__webglMultisampledFramebuffer);let Dn=zt.texture.mipmaps;if(Dn&&Dn.length>0)xt.bindFramebuffer(gt.DRAW_FRAMEBUFFER,Rn.__webglFramebuffer[0]);else xt.bindFramebuffer(gt.DRAW_FRAMEBUFFER,Rn.__webglFramebuffer);for(let Gn=0;Gn<Lt.length;Gn++){if(zt.resolveDepthBuffer){if(zt.depthBuffer)un|=gt.DEPTH_BUFFER_BIT;if(zt.stencilBuffer&&zt.resolveStencilBuffer)un|=gt.STENCIL_BUFFER_BIT}if(gn){gt.framebufferRenderbuffer(gt.READ_FRAMEBUFFER,gt.COLOR_ATTACHMENT0,gt.RENDERBUFFER,Rn.__webglColorRenderbuffer[Gn]);let mn=vt.get(Lt[Gn]).__webglTexture;gt.framebufferTexture2D(gt.DRAW_FRAMEBUFFER,gt.COLOR_ATTACHMENT0,gt.TEXTURE_2D,mn,0)}if(gt.blitFramebuffer(0,0,$t,on,0,0,$t,on,un,gt.NEAREST),Et===!0){if(Xn.length=0,Ln.length=0,Xn.push(gt.COLOR_ATTACHMENT0+Gn),zt.depthBuffer&&zt.resolveDepthBuffer===!1)Xn.push(sn),Ln.push(sn),gt.invalidateFramebuffer(gt.DRAW_FRAMEBUFFER,Ln);gt.invalidateFramebuffer(gt.READ_FRAMEBUFFER,Xn)}}if(xt.bindFramebuffer(gt.READ_FRAMEBUFFER,null),xt.bindFramebuffer(gt.DRAW_FRAMEBUFFER,null),gn)for(let Gn=0;Gn<Lt.length;Gn++){xt.bindFramebuffer(gt.FRAMEBUFFER,Rn.__webglMultisampledFramebuffer),gt.framebufferRenderbuffer(gt.FRAMEBUFFER,gt.COLOR_ATTACHMENT0+Gn,gt.RENDERBUFFER,Rn.__webglColorRenderbuffer[Gn]);let mn=vt.get(Lt[Gn]).__webglTexture;xt.bindFramebuffer(gt.FRAMEBUFFER,Rn.__webglFramebuffer),gt.framebufferTexture2D(gt.DRAW_FRAMEBUFFER,gt.COLOR_ATTACHMENT0+Gn,gt.TEXTURE_2D,mn,0)}xt.bindFramebuffer(gt.DRAW_FRAMEBUFFER,Rn.__webglMultisampledFramebuffer)}else if(zt.depthBuffer&&zt.resolveDepthBuffer===!1&&Et){let Lt=zt.stencilBuffer?gt.DEPTH_STENCIL_ATTACHMENT:gt.DEPTH_ATTACHMENT;gt.invalidateFramebuffer(gt.DRAW_FRAMEBUFFER,[Lt])}}}function On(zt){return Math.min(yt.maxSamples,zt.samples)}function kn(zt){let Lt=vt.get(zt);return zt.samples>0&&_t.has("WEBGL_multisampled_render_to_texture")===!0&&Lt.__useRenderToTexture!==!1}function Ti(zt){let Lt=St.render.frame;if(At.get(zt)!==Lt)At.set(zt,Lt),zt.update()}function bi(zt,Lt){let{colorSpace:$t,format:on,type:un}=zt;if(zt.isCompressedTexture===!0||zt.isVideoTexture===!0)return Lt;if($t!==v&&$t!==z)if(o.getTransfer($t)===hi){if(on!==C||un!==l)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",$t);return Lt}function xi(zt){if(typeof HTMLImageElement<"u"&&zt instanceof HTMLImageElement)Tt.width=zt.naturalWidth||zt.width,Tt.height=zt.naturalHeight||zt.height;else if(typeof VideoFrame<"u"&&zt instanceof VideoFrame)Tt.width=zt.displayWidth,Tt.height=zt.displayHeight;else Tt.width=zt.width,Tt.height=zt.height;return Tt}this.allocateTextureUnit=rn,this.resetTextureUnits=en,this.setTexture2D=hn,this.setTexture2DArray=an,this.setTexture3D=fn,this.setTextureCube=nn,this.rebindTextures=Xt,this.setupRenderTarget=di,this.updateRenderTargetMipmap=Jn,this.updateMultisampleRenderTarget=fi,this.setupDepthRenderbuffer=Si,this.setupFrameBufferTexture=Un,this.useMultisampledRTT=kn}function bg(gt,_t){function xt(vt,yt=z){let Mt,St=o.getTransfer(yt);if(vt===l)return gt.UNSIGNED_BYTE;if(vt===yo)return gt.UNSIGNED_SHORT_4_4_4_4;if(vt===Mo)return gt.UNSIGNED_SHORT_5_5_5_1;if(vt===Le)return gt.UNSIGNED_INT_5_9_9_9_REV;if(vt===ke)return gt.UNSIGNED_INT_10F_11F_11F_REV;if(vt===kc)return gt.BYTE;if(vt===Hc)return gt.SHORT;if(vt===wr)return gt.UNSIGNED_SHORT;if(vt===vo)return gt.INT;if(vt===rr)return gt.UNSIGNED_INT;if(vt===_)return gt.FLOAT;if(vt===x)return gt.HALF_FLOAT;if(vt===Gc)return gt.ALPHA;if(vt===ve)return gt.RGB;if(vt===C)return gt.RGBA;if(vt===ya)return gt.DEPTH_COMPONENT;if(vt===Rr)return gt.DEPTH_STENCIL;if(vt===ee)return gt.RED;if(vt===So)return gt.RED_INTEGER;if(vt===te)return gt.RG;if(vt===bo)return gt.RG_INTEGER;if(vt===Eo)return gt.RGBA_INTEGER;if(vt===de||vt===ne||vt===he||vt===Se)if(St===hi)if(Mt=_t.get("WEBGL_compressed_texture_s3tc_srgb"),Mt!==null){if(vt===de)return Mt.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(vt===ne)return Mt.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(vt===he)return Mt.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(vt===Se)return Mt.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(Mt=_t.get("WEBGL_compressed_texture_s3tc"),Mt!==null){if(vt===de)return Mt.COMPRESSED_RGB_S3TC_DXT1_EXT;if(vt===ne)return Mt.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(vt===he)return Mt.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(vt===Se)return Mt.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(vt===Fe||vt===To||vt===ue||vt===_e)if(Mt=_t.get("WEBGL_compressed_texture_pvrtc"),Mt!==null){if(vt===Fe)return Mt.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(vt===To)return Mt.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(vt===ue)return Mt.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(vt===_e)return Mt.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(vt===Ne||vt===xe||vt===we)if(Mt=_t.get("WEBGL_compressed_texture_etc"),Mt!==null){if(vt===Ne||vt===xe)return St===hi?Mt.COMPRESSED_SRGB8_ETC2:Mt.COMPRESSED_RGB8_ETC2;if(vt===we)return St===hi?Mt.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:Mt.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(vt===ie||vt===Ao||vt===wo||vt===Ro||vt===pe||vt===Co||vt===Io||vt===Po||vt===Lo||vt===Do||vt===Uo||vt===No||vt===Fo||vt===Oo)if(Mt=_t.get("WEBGL_compressed_texture_astc"),Mt!==null){if(vt===ie)return St===hi?Mt.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:Mt.COMPRESSED_RGBA_ASTC_4x4_KHR;if(vt===Ao)return St===hi?Mt.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:Mt.COMPRESSED_RGBA_ASTC_5x4_KHR;if(vt===wo)return St===hi?Mt.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:Mt.COMPRESSED_RGBA_ASTC_5x5_KHR;if(vt===Ro)return St===hi?Mt.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:Mt.COMPRESSED_RGBA_ASTC_6x5_KHR;if(vt===pe)return St===hi?Mt.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:Mt.COMPRESSED_RGBA_ASTC_6x6_KHR;if(vt===Co)return St===hi?Mt.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:Mt.COMPRESSED_RGBA_ASTC_8x5_KHR;if(vt===Io)return St===hi?Mt.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:Mt.COMPRESSED_RGBA_ASTC_8x6_KHR;if(vt===Po)return St===hi?Mt.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:Mt.COMPRESSED_RGBA_ASTC_8x8_KHR;if(vt===Lo)return St===hi?Mt.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:Mt.COMPRESSED_RGBA_ASTC_10x5_KHR;if(vt===Do)return St===hi?Mt.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:Mt.COMPRESSED_RGBA_ASTC_10x6_KHR;if(vt===Uo)return St===hi?Mt.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:Mt.COMPRESSED_RGBA_ASTC_10x8_KHR;if(vt===No)return St===hi?Mt.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:Mt.COMPRESSED_RGBA_ASTC_10x10_KHR;if(vt===Fo)return St===hi?Mt.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:Mt.COMPRESSED_RGBA_ASTC_12x10_KHR;if(vt===Oo)return St===hi?Mt.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:Mt.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(vt===fe||vt===Bo||vt===Oe)if(Mt=_t.get("EXT_texture_compression_bptc"),Mt!==null){if(vt===fe)return St===hi?Mt.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:Mt.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(vt===Bo)return Mt.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(vt===Oe)return Mt.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(vt===Ue||vt===Ge||vt===He||vt===Qe)if(Mt=_t.get("EXT_texture_compression_rgtc"),Mt!==null){if(vt===Ue)return Mt.COMPRESSED_RED_RGTC1_EXT;if(vt===Ge)return Mt.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(vt===He)return Mt.COMPRESSED_RED_GREEN_RGTC2_EXT;if(vt===Qe)return Mt.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(vt===ar)return gt.UNSIGNED_INT_24_8;return gt[vt]!==void 0?gt[vt]:null}return{convert:xt}}var Eg=`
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

}`;class Wh{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(gt,_t){if(this.texture===null){let xt=new wa(gt.texture);if(gt.depthNear!==_t.depthNear||gt.depthFar!==_t.depthFar)this.depthNear=gt.depthNear,this.depthFar=gt.depthFar;this.texture=xt}}getMesh(gt){if(this.texture!==null){if(this.mesh===null){let _t=gt.cameras[0].viewport,xt=new Ki({vertexShader:Eg,fragmentShader:Tg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:_t.z},depthHeight:{value:_t.w}}});this.mesh=new t(new A(20,20),xt)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Xh extends _s{constructor(gt,_t){super();let xt=this,vt=null,yt=1,Mt=null,St="local-floor",bt=1,Et=null,Tt=null,At=null,wt=null,Rt=null,Pt=null,Ut=typeof XRWebGLBinding<"u",Ft=new Wh,It={},Ct=_t.getContextAttributes(),kt=null,Nt=null,Ht=[],Yt=[],Gt=new i,Vt=null,Kt=new S;Kt.viewport=new si;let Ot=new S;Ot.viewport=new si;let Bt=[Kt,Ot],Wt=new sl,en=null,rn=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ln){let yn=Ht[ln];if(yn===void 0)yn=new Pr,Ht[ln]=yn;return yn.getTargetRaySpace()},this.getControllerGrip=function(ln){let yn=Ht[ln];if(yn===void 0)yn=new Pr,Ht[ln]=yn;return yn.getGripSpace()},this.getHand=function(ln){let yn=Ht[ln];if(yn===void 0)yn=new Pr,Ht[ln]=yn;return yn.getHandSpace()};function tn(ln){let yn=Yt.indexOf(ln.inputSource);if(yn===-1)return;let _n=Ht[yn];if(_n!==void 0)_n.update(ln.inputSource,ln.frame,Et||Mt),_n.dispatchEvent({type:ln.type,data:ln.inputSource})}function hn(){vt.removeEventListener("select",tn),vt.removeEventListener("selectstart",tn),vt.removeEventListener("selectend",tn),vt.removeEventListener("squeeze",tn),vt.removeEventListener("squeezestart",tn),vt.removeEventListener("squeezeend",tn),vt.removeEventListener("end",hn),vt.removeEventListener("inputsourceschange",an);for(let ln=0;ln<Ht.length;ln++){let yn=Yt[ln];if(yn===null)continue;Yt[ln]=null,Ht[ln].disconnect(yn)}en=null,rn=null,Ft.reset();for(let ln in It)delete It[ln];gt.setRenderTarget(kt),Rt=null,wt=null,At=null,vt=null,Nt=null,ni.stop(),xt.isPresenting=!1,gt.setPixelRatio(Vt),gt.setSize(Gt.width,Gt.height,!1),xt.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ln){if(yt=ln,xt.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ln){if(St=ln,xt.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return Et||Mt},this.setReferenceSpace=function(ln){Et=ln},this.getBaseLayer=function(){return wt!==null?wt:Rt},this.getBinding=function(){if(At===null&&Ut)At=new XRWebGLBinding(vt,_t);return At},this.getFrame=function(){return Pt},this.getSession=function(){return vt},this.setSession=async function(ln){if(vt=ln,vt!==null){if(kt=gt.getRenderTarget(),vt.addEventListener("select",tn),vt.addEventListener("selectstart",tn),vt.addEventListener("selectend",tn),vt.addEventListener("squeeze",tn),vt.addEventListener("squeezestart",tn),vt.addEventListener("squeezeend",tn),vt.addEventListener("end",hn),vt.addEventListener("inputsourceschange",an),Ct.xrCompatible!==!0)await _t.makeXRCompatible();if(Vt=gt.getPixelRatio(),gt.getSize(Gt),!(Ut&&("createProjectionLayer"in XRWebGLBinding.prototype))){let _n={antialias:Ct.antialias,alpha:!0,depth:Ct.depth,stencil:Ct.stencil,framebufferScaleFactor:yt};Rt=new XRWebGLLayer(vt,_t,_n),vt.updateRenderState({baseLayer:Rt}),gt.setPixelRatio(1),gt.setSize(Rt.framebufferWidth,Rt.framebufferHeight,!1),Nt=new cs(Rt.framebufferWidth,Rt.framebufferHeight,{format:C,type:l,colorSpace:gt.outputColorSpace,stencilBuffer:Ct.stencil,resolveDepthBuffer:Rt.ignoreDepthValues===!1,resolveStencilBuffer:Rt.ignoreDepthValues===!1})}else{let _n=null,Un=null,qn=null;if(Ct.depth)qn=Ct.stencil?_t.DEPTH24_STENCIL8:_t.DEPTH_COMPONENT24,_n=Ct.stencil?Rr:ya,Un=Ct.stencil?ar:rr;let Yn={colorFormat:_t.RGBA8,depthFormat:qn,scaleFactor:yt};At=this.getBinding(),wt=At.createProjectionLayer(Yn),vt.updateRenderState({layers:[wt]}),gt.setPixelRatio(1),gt.setSize(wt.textureWidth,wt.textureHeight,!1),Nt=new cs(wt.textureWidth,wt.textureHeight,{format:C,type:l,depthTexture:new Aa(wt.textureWidth,wt.textureHeight,Un,void 0,void 0,void 0,void 0,void 0,void 0,_n),stencilBuffer:Ct.stencil,colorSpace:gt.outputColorSpace,samples:Ct.antialias?4:0,resolveDepthBuffer:wt.ignoreDepthValues===!1,resolveStencilBuffer:wt.ignoreDepthValues===!1})}Nt.isXRRenderTarget=!0,this.setFoveation(bt),Et=null,Mt=await vt.requestReferenceSpace(St),ni.setContext(vt),ni.start(),xt.isPresenting=!0,xt.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(vt!==null)return vt.environmentBlendMode},this.getDepthTexture=function(){return Ft.getDepthTexture()};function an(ln){for(let yn=0;yn<ln.removed.length;yn++){let _n=ln.removed[yn],Un=Yt.indexOf(_n);if(Un>=0)Yt[Un]=null,Ht[Un].disconnect(_n)}for(let yn=0;yn<ln.added.length;yn++){let _n=ln.added[yn],Un=Yt.indexOf(_n);if(Un===-1){for(let Yn=0;Yn<Ht.length;Yn++)if(Yn>=Yt.length){Yt.push(_n),Un=Yn;break}else if(Yt[Yn]===null){Yt[Yn]=_n,Un=Yn;break}if(Un===-1)break}let qn=Ht[Un];if(qn)qn.connect(_n)}}let fn=new e,nn=new e;function Mn(ln,yn,_n){fn.setFromMatrixPosition(yn.matrixWorld),nn.setFromMatrixPosition(_n.matrixWorld);let Un=fn.distanceTo(nn),qn=yn.projectionMatrix.elements,Yn=_n.projectionMatrix.elements,Si=qn[14]/(qn[10]-1),Xt=qn[14]/(qn[10]+1),di=(qn[9]+1)/qn[5],Jn=(qn[9]-1)/qn[5],Xn=(qn[8]-1)/qn[0],Ln=(Yn[8]+1)/Yn[0],fi=Si*Xn,On=Si*Ln,kn=Un/(-Xn+Ln),Ti=kn*-Xn;if(yn.matrixWorld.decompose(ln.position,ln.quaternion,ln.scale),ln.translateX(Ti),ln.translateZ(kn),ln.matrixWorld.compose(ln.position,ln.quaternion,ln.scale),ln.matrixWorldInverse.copy(ln.matrixWorld).invert(),qn[10]===-1)ln.projectionMatrix.copy(yn.projectionMatrix),ln.projectionMatrixInverse.copy(yn.projectionMatrixInverse);else{let bi=Si+kn,xi=Xt+kn,zt=fi-Ti,Lt=On+(Un-Ti),$t=di*Xt/xi*bi,on=Jn*Xt/xi*bi;ln.projectionMatrix.makePerspective(zt,Lt,$t,on,bi,xi),ln.projectionMatrixInverse.copy(ln.projectionMatrix).invert()}}function An(ln,yn){if(yn===null)ln.matrixWorld.copy(ln.matrix);else ln.matrixWorld.multiplyMatrices(yn.matrixWorld,ln.matrix);ln.matrixWorldInverse.copy(ln.matrixWorld).invert()}this.updateCamera=function(ln){if(vt===null)return;let{near:yn,far:_n}=ln;if(Ft.texture!==null){if(Ft.depthNear>0)yn=Ft.depthNear;if(Ft.depthFar>0)_n=Ft.depthFar}if(Wt.near=Ot.near=Kt.near=yn,Wt.far=Ot.far=Kt.far=_n,en!==Wt.near||rn!==Wt.far)vt.updateRenderState({depthNear:Wt.near,depthFar:Wt.far}),en=Wt.near,rn=Wt.far;Wt.layers.mask=ln.layers.mask|6,Kt.layers.mask=Wt.layers.mask&3,Ot.layers.mask=Wt.layers.mask&5;let Un=ln.parent,qn=Wt.cameras;An(Wt,Un);for(let Yn=0;Yn<qn.length;Yn++)An(qn[Yn],Un);if(qn.length===2)Mn(Wt,Kt,Ot);else Wt.projectionMatrix.copy(Kt.projectionMatrix);Wn(ln,Wt,Un)};function Wn(ln,yn,_n){if(_n===null)ln.matrix.copy(yn.matrixWorld);else ln.matrix.copy(_n.matrixWorld),ln.matrix.invert(),ln.matrix.multiply(yn.matrixWorld);if(ln.matrix.decompose(ln.position,ln.quaternion,ln.scale),ln.updateMatrixWorld(!0),ln.projectionMatrix.copy(yn.projectionMatrix),ln.projectionMatrixInverse.copy(yn.projectionMatrixInverse),ln.isPerspectiveCamera)ln.fov=As*2*Math.atan(1/ln.projectionMatrix.elements[5]),ln.zoom=1}this.getCamera=function(){return Wt},this.getFoveation=function(){if(wt===null&&Rt===null)return;return bt},this.setFoveation=function(ln){if(bt=ln,wt!==null)wt.fixedFoveation=ln;if(Rt!==null&&Rt.fixedFoveation!==void 0)Rt.fixedFoveation=ln},this.hasDepthSensing=function(){return Ft.texture!==null},this.getDepthSensingMesh=function(){return Ft.getMesh(Wt)},this.getCameraTexture=function(ln){return It[ln]};let ei=null;function _i(ln,yn){if(Tt=yn.getViewerPose(Et||Mt),Pt=yn,Tt!==null){let _n=Tt.views;if(Rt!==null)gt.setRenderTargetFramebuffer(Nt,Rt.framebuffer),gt.setRenderTarget(Nt);let Un=!1;if(_n.length!==Wt.cameras.length)Wt.cameras.length=0,Un=!0;for(let Xt=0;Xt<_n.length;Xt++){let di=_n[Xt],Jn=null;if(Rt!==null)Jn=Rt.getViewport(di);else{let Ln=At.getViewSubImage(wt,di);if(Jn=Ln.viewport,Xt===0)gt.setRenderTargetTextures(Nt,Ln.colorTexture,Ln.depthStencilTexture),gt.setRenderTarget(Nt)}let Xn=Bt[Xt];if(Xn===void 0)Xn=new S,Xn.layers.enable(Xt),Xn.viewport=new si,Bt[Xt]=Xn;if(Xn.matrix.fromArray(di.transform.matrix),Xn.matrix.decompose(Xn.position,Xn.quaternion,Xn.scale),Xn.projectionMatrix.fromArray(di.projectionMatrix),Xn.projectionMatrixInverse.copy(Xn.projectionMatrix).invert(),Xn.viewport.set(Jn.x,Jn.y,Jn.width,Jn.height),Xt===0)Wt.matrix.copy(Xn.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale);if(Un===!0)Wt.cameras.push(Xn)}let qn=vt.enabledFeatures;if(qn&&qn.includes("depth-sensing")&&vt.depthUsage=="gpu-optimized"&&Ut){At=xt.getBinding();let Xt=At.getDepthInformation(_n[0]);if(Xt&&Xt.isValid&&Xt.texture)Ft.init(Xt,vt.renderState)}if(qn&&qn.includes("camera-access")&&Ut){gt.state.unbindTexture(),At=xt.getBinding();for(let Xt=0;Xt<_n.length;Xt++){let di=_n[Xt].camera;if(di){let Jn=It[di];if(!Jn)Jn=new wa,It[di]=Jn;let Xn=At.getCameraImage(di);Jn.sourceTexture=Xn}}}}for(let _n=0;_n<Ht.length;_n++){let Un=Yt[_n],qn=Ht[_n];if(Un!==null&&qn!==void 0)qn.update(Un,yn,Et||Mt)}if(ei)ei(ln,yn);if(yn.detectedPlanes)xt.dispatchEvent({type:"planesdetected",data:yn});Pt=null}let ni=new Uh;ni.setAnimationLoop(_i),this.setAnimationLoop=function(ln){ei=ln},this.dispose=function(){}}}var Ls=new qi,Ag=new r;function wg(gt,_t){function xt(It,Ct){if(It.matrixAutoUpdate===!0)It.updateMatrix();Ct.value.copy(It.matrix)}function vt(It,Ct){if(Ct.color.getRGB(It.fogColor.value,Yo(gt)),Ct.isFog)It.fogNear.value=Ct.near,It.fogFar.value=Ct.far;else if(Ct.isFogExp2)It.fogDensity.value=Ct.density}function yt(It,Ct,kt,Nt,Ht){if(Ct.isMeshBasicMaterial)Mt(It,Ct);else if(Ct.isMeshLambertMaterial)Mt(It,Ct);else if(Ct.isMeshToonMaterial)Mt(It,Ct),wt(It,Ct);else if(Ct.isMeshPhongMaterial)Mt(It,Ct),At(It,Ct);else if(Ct.isMeshStandardMaterial){if(Mt(It,Ct),Rt(It,Ct),Ct.isMeshPhysicalMaterial)Pt(It,Ct,Ht)}else if(Ct.isMeshMatcapMaterial)Mt(It,Ct),Ut(It,Ct);else if(Ct.isMeshDepthMaterial)Mt(It,Ct);else if(Ct.isMeshDistanceMaterial)Mt(It,Ct),Ft(It,Ct);else if(Ct.isMeshNormalMaterial)Mt(It,Ct);else if(Ct.isLineBasicMaterial){if(St(It,Ct),Ct.isLineDashedMaterial)bt(It,Ct)}else if(Ct.isPointsMaterial)Et(It,Ct,kt,Nt);else if(Ct.isSpriteMaterial)Tt(It,Ct);else if(Ct.isShadowMaterial)It.color.value.copy(Ct.color),It.opacity.value=Ct.opacity;else if(Ct.isShaderMaterial)Ct.uniformsNeedUpdate=!1}function Mt(It,Ct){if(It.opacity.value=Ct.opacity,Ct.color)It.diffuse.value.copy(Ct.color);if(Ct.emissive)It.emissive.value.copy(Ct.emissive).multiplyScalar(Ct.emissiveIntensity);if(Ct.map)It.map.value=Ct.map,xt(Ct.map,It.mapTransform);if(Ct.alphaMap)It.alphaMap.value=Ct.alphaMap,xt(Ct.alphaMap,It.alphaMapTransform);if(Ct.bumpMap){if(It.bumpMap.value=Ct.bumpMap,xt(Ct.bumpMap,It.bumpMapTransform),It.bumpScale.value=Ct.bumpScale,Ct.side===T)It.bumpScale.value*=-1}if(Ct.normalMap){if(It.normalMap.value=Ct.normalMap,xt(Ct.normalMap,It.normalMapTransform),It.normalScale.value.copy(Ct.normalScale),Ct.side===T)It.normalScale.value.negate()}if(Ct.displacementMap)It.displacementMap.value=Ct.displacementMap,xt(Ct.displacementMap,It.displacementMapTransform),It.displacementScale.value=Ct.displacementScale,It.displacementBias.value=Ct.displacementBias;if(Ct.emissiveMap)It.emissiveMap.value=Ct.emissiveMap,xt(Ct.emissiveMap,It.emissiveMapTransform);if(Ct.specularMap)It.specularMap.value=Ct.specularMap,xt(Ct.specularMap,It.specularMapTransform);if(Ct.alphaTest>0)It.alphaTest.value=Ct.alphaTest;let kt=_t.get(Ct),{envMap:Nt,envMapRotation:Ht}=kt;if(Nt){if(It.envMap.value=Nt,Ls.copy(Ht),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1)Ls.y*=-1,Ls.z*=-1;It.envMapRotation.value.setFromMatrix4(Ag.makeRotationFromEuler(Ls)),It.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1,It.reflectivity.value=Ct.reflectivity,It.ior.value=Ct.ior,It.refractionRatio.value=Ct.refractionRatio}if(Ct.lightMap)It.lightMap.value=Ct.lightMap,It.lightMapIntensity.value=Ct.lightMapIntensity,xt(Ct.lightMap,It.lightMapTransform);if(Ct.aoMap)It.aoMap.value=Ct.aoMap,It.aoMapIntensity.value=Ct.aoMapIntensity,xt(Ct.aoMap,It.aoMapTransform)}function St(It,Ct){if(It.diffuse.value.copy(Ct.color),It.opacity.value=Ct.opacity,Ct.map)It.map.value=Ct.map,xt(Ct.map,It.mapTransform)}function bt(It,Ct){It.dashSize.value=Ct.dashSize,It.totalSize.value=Ct.dashSize+Ct.gapSize,It.scale.value=Ct.scale}function Et(It,Ct,kt,Nt){if(It.diffuse.value.copy(Ct.color),It.opacity.value=Ct.opacity,It.size.value=Ct.size*kt,It.scale.value=Nt*0.5,Ct.map)It.map.value=Ct.map,xt(Ct.map,It.uvTransform);if(Ct.alphaMap)It.alphaMap.value=Ct.alphaMap,xt(Ct.alphaMap,It.alphaMapTransform);if(Ct.alphaTest>0)It.alphaTest.value=Ct.alphaTest}function Tt(It,Ct){if(It.diffuse.value.copy(Ct.color),It.opacity.value=Ct.opacity,It.rotation.value=Ct.rotation,Ct.map)It.map.value=Ct.map,xt(Ct.map,It.mapTransform);if(Ct.alphaMap)It.alphaMap.value=Ct.alphaMap,xt(Ct.alphaMap,It.alphaMapTransform);if(Ct.alphaTest>0)It.alphaTest.value=Ct.alphaTest}function At(It,Ct){It.specular.value.copy(Ct.specular),It.shininess.value=Math.max(Ct.shininess,0.0001)}function wt(It,Ct){if(Ct.gradientMap)It.gradientMap.value=Ct.gradientMap}function Rt(It,Ct){if(It.metalness.value=Ct.metalness,Ct.metalnessMap)It.metalnessMap.value=Ct.metalnessMap,xt(Ct.metalnessMap,It.metalnessMapTransform);if(It.roughness.value=Ct.roughness,Ct.roughnessMap)It.roughnessMap.value=Ct.roughnessMap,xt(Ct.roughnessMap,It.roughnessMapTransform);if(Ct.envMap)It.envMapIntensity.value=Ct.envMapIntensity}function Pt(It,Ct,kt){if(It.ior.value=Ct.ior,Ct.sheen>0){if(It.sheenColor.value.copy(Ct.sheenColor).multiplyScalar(Ct.sheen),It.sheenRoughness.value=Ct.sheenRoughness,Ct.sheenColorMap)It.sheenColorMap.value=Ct.sheenColorMap,xt(Ct.sheenColorMap,It.sheenColorMapTransform);if(Ct.sheenRoughnessMap)It.sheenRoughnessMap.value=Ct.sheenRoughnessMap,xt(Ct.sheenRoughnessMap,It.sheenRoughnessMapTransform)}if(Ct.clearcoat>0){if(It.clearcoat.value=Ct.clearcoat,It.clearcoatRoughness.value=Ct.clearcoatRoughness,Ct.clearcoatMap)It.clearcoatMap.value=Ct.clearcoatMap,xt(Ct.clearcoatMap,It.clearcoatMapTransform);if(Ct.clearcoatRoughnessMap)It.clearcoatRoughnessMap.value=Ct.clearcoatRoughnessMap,xt(Ct.clearcoatRoughnessMap,It.clearcoatRoughnessMapTransform);if(Ct.clearcoatNormalMap){if(It.clearcoatNormalMap.value=Ct.clearcoatNormalMap,xt(Ct.clearcoatNormalMap,It.clearcoatNormalMapTransform),It.clearcoatNormalScale.value.copy(Ct.clearcoatNormalScale),Ct.side===T)It.clearcoatNormalScale.value.negate()}}if(Ct.dispersion>0)It.dispersion.value=Ct.dispersion;if(Ct.iridescence>0){if(It.iridescence.value=Ct.iridescence,It.iridescenceIOR.value=Ct.iridescenceIOR,It.iridescenceThicknessMinimum.value=Ct.iridescenceThicknessRange[0],It.iridescenceThicknessMaximum.value=Ct.iridescenceThicknessRange[1],Ct.iridescenceMap)It.iridescenceMap.value=Ct.iridescenceMap,xt(Ct.iridescenceMap,It.iridescenceMapTransform);if(Ct.iridescenceThicknessMap)It.iridescenceThicknessMap.value=Ct.iridescenceThicknessMap,xt(Ct.iridescenceThicknessMap,It.iridescenceThicknessMapTransform)}if(Ct.transmission>0){if(It.transmission.value=Ct.transmission,It.transmissionSamplerMap.value=kt.texture,It.transmissionSamplerSize.value.set(kt.width,kt.height),Ct.transmissionMap)It.transmissionMap.value=Ct.transmissionMap,xt(Ct.transmissionMap,It.transmissionMapTransform);if(It.thickness.value=Ct.thickness,Ct.thicknessMap)It.thicknessMap.value=Ct.thicknessMap,xt(Ct.thicknessMap,It.thicknessMapTransform);It.attenuationDistance.value=Ct.attenuationDistance,It.attenuationColor.value.copy(Ct.attenuationColor)}if(Ct.anisotropy>0){if(It.anisotropyVector.value.set(Ct.anisotropy*Math.cos(Ct.anisotropyRotation),Ct.anisotropy*Math.sin(Ct.anisotropyRotation)),Ct.anisotropyMap)It.anisotropyMap.value=Ct.anisotropyMap,xt(Ct.anisotropyMap,It.anisotropyMapTransform)}if(It.specularIntensity.value=Ct.specularIntensity,It.specularColor.value.copy(Ct.specularColor),Ct.specularColorMap)It.specularColorMap.value=Ct.specularColorMap,xt(Ct.specularColorMap,It.specularColorMapTransform);if(Ct.specularIntensityMap)It.specularIntensityMap.value=Ct.specularIntensityMap,xt(Ct.specularIntensityMap,It.specularIntensityMapTransform)}function Ut(It,Ct){if(Ct.matcap)It.matcap.value=Ct.matcap}function Ft(It,Ct){let kt=_t.get(Ct).light;It.referencePosition.value.setFromMatrixPosition(kt.matrixWorld),It.nearDistance.value=kt.shadow.camera.near,It.farDistance.value=kt.shadow.camera.far}return{refreshFogUniforms:vt,refreshMaterialUniforms:yt}}function Rg(gt,_t,xt,vt){let yt={},Mt={},St=[],bt=gt.getParameter(gt.MAX_UNIFORM_BUFFER_BINDINGS);function Et(kt,Nt){let Ht=Nt.program;vt.uniformBlockBinding(kt,Ht)}function Tt(kt,Nt){let Ht=yt[kt.id];if(Ht===void 0)Ut(kt),Ht=At(kt),yt[kt.id]=Ht,kt.addEventListener("dispose",It);let Yt=Nt.program;vt.updateUBOMapping(kt,Yt);let Gt=_t.render.frame;if(Mt[kt.id]!==Gt)Rt(kt),Mt[kt.id]=Gt}function At(kt){let Nt=wt();kt.__bindingPointIndex=Nt;let Ht=gt.createBuffer(),{__size:Yt,usage:Gt}=kt;return gt.bindBuffer(gt.UNIFORM_BUFFER,Ht),gt.bufferData(gt.UNIFORM_BUFFER,Yt,Gt),gt.bindBuffer(gt.UNIFORM_BUFFER,null),gt.bindBufferBase(gt.UNIFORM_BUFFER,Nt,Ht),Ht}function wt(){for(let kt=0;kt<bt;kt++)if(St.indexOf(kt)===-1)return St.push(kt),kt;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function Rt(kt){let Nt=yt[kt.id],{uniforms:Ht,__cache:Yt}=kt;gt.bindBuffer(gt.UNIFORM_BUFFER,Nt);for(let Gt=0,Vt=Ht.length;Gt<Vt;Gt++){let Kt=Array.isArray(Ht[Gt])?Ht[Gt]:[Ht[Gt]];for(let Ot=0,Bt=Kt.length;Ot<Bt;Ot++){let Wt=Kt[Ot];if(Pt(Wt,Gt,Ot,Yt)===!0){let en=Wt.__offset,rn=Array.isArray(Wt.value)?Wt.value:[Wt.value],tn=0;for(let hn=0;hn<rn.length;hn++){let an=rn[hn],fn=Ft(an);if(typeof an==="number"||typeof an==="boolean")Wt.__data[0]=an,gt.bufferSubData(gt.UNIFORM_BUFFER,en+tn,Wt.__data);else if(an.isMatrix3)Wt.__data[0]=an.elements[0],Wt.__data[1]=an.elements[1],Wt.__data[2]=an.elements[2],Wt.__data[3]=0,Wt.__data[4]=an.elements[3],Wt.__data[5]=an.elements[4],Wt.__data[6]=an.elements[5],Wt.__data[7]=0,Wt.__data[8]=an.elements[6],Wt.__data[9]=an.elements[7],Wt.__data[10]=an.elements[8],Wt.__data[11]=0;else an.toArray(Wt.__data,tn),tn+=fn.storage/Float32Array.BYTES_PER_ELEMENT}gt.bufferSubData(gt.UNIFORM_BUFFER,en,Wt.__data)}}}gt.bindBuffer(gt.UNIFORM_BUFFER,null)}function Pt(kt,Nt,Ht,Yt){let Gt=kt.value,Vt=Nt+"_"+Ht;if(Yt[Vt]===void 0){if(typeof Gt==="number"||typeof Gt==="boolean")Yt[Vt]=Gt;else Yt[Vt]=Gt.clone();return!0}else{let Kt=Yt[Vt];if(typeof Gt==="number"||typeof Gt==="boolean"){if(Kt!==Gt)return Yt[Vt]=Gt,!0}else if(Kt.equals(Gt)===!1)return Kt.copy(Gt),!0}return!1}function Ut(kt){let Nt=kt.uniforms,Ht=0,Yt=16;for(let Vt=0,Kt=Nt.length;Vt<Kt;Vt++){let Ot=Array.isArray(Nt[Vt])?Nt[Vt]:[Nt[Vt]];for(let Bt=0,Wt=Ot.length;Bt<Wt;Bt++){let en=Ot[Bt],rn=Array.isArray(en.value)?en.value:[en.value];for(let tn=0,hn=rn.length;tn<hn;tn++){let an=rn[tn],fn=Ft(an),nn=Ht%Yt,Mn=nn%fn.boundary,An=nn+Mn;if(Ht+=Mn,An!==0&&Yt-An<fn.storage)Ht+=Yt-An;en.__data=new Float32Array(fn.storage/Float32Array.BYTES_PER_ELEMENT),en.__offset=Ht,Ht+=fn.storage}}}let Gt=Ht%Yt;if(Gt>0)Ht+=Yt-Gt;return kt.__size=Ht,kt.__cache={},this}function Ft(kt){let Nt={boundary:0,storage:0};if(typeof kt==="number"||typeof kt==="boolean")Nt.boundary=4,Nt.storage=4;else if(kt.isVector2)Nt.boundary=8,Nt.storage=8;else if(kt.isVector3||kt.isColor)Nt.boundary=16,Nt.storage=12;else if(kt.isVector4)Nt.boundary=16,Nt.storage=16;else if(kt.isMatrix3)Nt.boundary=48,Nt.storage=48;else if(kt.isMatrix4)Nt.boundary=64,Nt.storage=64;else if(kt.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",kt);return Nt}function It(kt){let Nt=kt.target;Nt.removeEventListener("dispose",It);let Ht=St.indexOf(Nt.__bindingPointIndex);St.splice(Ht,1),gt.deleteBuffer(yt[Nt.id]),delete yt[Nt.id],delete Mt[Nt.id]}function Ct(){for(let kt in yt)gt.deleteBuffer(yt[kt]);St=[],yt={},Mt={}}return{bind:Et,update:Tt,dispose:Ct}}class ut{constructor(gt={}){let{canvas:_t=jc(),context:xt=null,depth:vt=!0,stencil:yt=!1,alpha:Mt=!1,antialias:St=!1,premultipliedAlpha:bt=!0,preserveDrawingBuffer:Et=!1,powerPreference:Tt="default",failIfMajorPerformanceCaveat:At=!1,reversedDepthBuffer:wt=!1}=gt;this.isWebGLRenderer=!0;let Rt;if(xt!==null){if(typeof WebGLRenderingContext<"u"&&xt instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");Rt=xt.getContextAttributes().alpha}else Rt=Mt;let Pt=new Uint32Array(4),Ut=new Int32Array(4),Ft=null,It=null,Ct=[],kt=[];this.domElement=_t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ls,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let Nt=this,Ht=!1;this._outputColorSpace=c;let Yt=0,Gt=0,Vt=null,Kt=-1,Ot=null,Bt=new si,Wt=new si,en=null,rn=new n(0),tn=0,{width:hn,height:an}=_t,fn=1,nn=null,Mn=null,An=new si(0,0,hn,an),Wn=new si(0,0,hn,an),ei=!1,_i=new Lr,ni=!1,ln=!1,yn=new r,_n=new e,Un=new si,qn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yn=!1;function Si(){return Vt===null?fn:1}let Xt=xt;function di(Dt,Zt){return _t.getContext(Dt,Zt)}try{let Dt={alpha:!0,depth:vt,stencil:yt,antialias:St,premultipliedAlpha:bt,preserveDrawingBuffer:Et,powerPreference:Tt,failIfMajorPerformanceCaveat:At};if("setAttribute"in _t)_t.setAttribute("data-engine",`three.js r${oc}`);if(_t.addEventListener("webglcontextlost",Sn,!1),_t.addEventListener("webglcontextrestored",xn,!1),_t.addEventListener("webglcontextcreationerror",Cn,!1),Xt===null){if(Xt=di("webgl2",Dt),Xt===null)if(di("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(Dt){throw console.error("THREE.WebGLRenderer: "+Dt.message),Dt}let Jn,Xn,Ln,fi,On,kn,Ti,bi,xi,zt,Lt,$t,on,un,sn,Rn,gn,Dn,Gn,mn,En,Nn,Fn,Tn;function Qn(){if(Jn=new qp(Xt),Jn.init(),Nn=new bg(Xt,Jn),Xn=new zp(Xt,Jn,gt,Nn),Ln=new Mg(Xt,Jn),Xn.reversedDepthBuffer&&wt)Ln.buffers.depth.setReversed(!0);fi=new Jp(Xt),On=new lg,kn=new Sg(Xt,Jn,Ln,On,Xn,Nn,fi),Ti=new Hp(Nt),bi=new Xp(Nt),xi=new td(Xt),Fn=new Op(Xt,xi),zt=new Yp(Xt,xi,fi,Fn),Lt=new Kp(Xt,zt,xi,fi),Gn=new $p(Xt,Xn,kn),Rn=new kp(On),$t=new og(Nt,Ti,bi,Jn,Xn,Fn,Rn),on=new wg(Nt,On),un=new hg,sn=new gg(Jn),Dn=new Fp(Nt,Ti,bi,Ln,Lt,Rt,bt),gn=new vg(Nt,Lt,Xn),Tn=new Rg(Xt,fi,Xn,Ln),mn=new Bp(Xt,Jn,fi),En=new Zp(Xt,Jn,fi),fi.programs=$t.programs,Nt.capabilities=Xn,Nt.extensions=Jn,Nt.properties=On,Nt.renderLists=un,Nt.shadowMap=gn,Nt.state=Ln,Nt.info=fi}Qn();let qt=new Xh(Nt,Xt);this.xr=qt,this.getContext=function(){return Xt},this.getContextAttributes=function(){return Xt.getContextAttributes()},this.forceContextLoss=function(){let Dt=Jn.get("WEBGL_lose_context");if(Dt)Dt.loseContext()},this.forceContextRestore=function(){let Dt=Jn.get("WEBGL_lose_context");if(Dt)Dt.restoreContext()},this.getPixelRatio=function(){return fn},this.setPixelRatio=function(Dt){if(Dt===void 0)return;fn=Dt,this.setSize(hn,an,!1)},this.getSize=function(Dt){return Dt.set(hn,an)},this.setSize=function(Dt,Zt,Qt=!0){if(qt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(hn=Dt,an=Zt,_t.width=Math.floor(Dt*fn),_t.height=Math.floor(Zt*fn),Qt===!0)_t.style.width=Dt+"px",_t.style.height=Zt+"px";this.setViewport(0,0,Dt,Zt)},this.getDrawingBufferSize=function(Dt){return Dt.set(hn*fn,an*fn).floor()},this.setDrawingBufferSize=function(Dt,Zt,Qt){hn=Dt,an=Zt,fn=Qt,_t.width=Math.floor(Dt*Qt),_t.height=Math.floor(Zt*Qt),this.setViewport(0,0,Dt,Zt)},this.getCurrentViewport=function(Dt){return Dt.copy(Bt)},this.getViewport=function(Dt){return Dt.copy(An)},this.setViewport=function(Dt,Zt,Qt,jt){if(Dt.isVector4)An.set(Dt.x,Dt.y,Dt.z,Dt.w);else An.set(Dt,Zt,Qt,jt);Ln.viewport(Bt.copy(An).multiplyScalar(fn).round())},this.getScissor=function(Dt){return Dt.copy(Wn)},this.setScissor=function(Dt,Zt,Qt,jt){if(Dt.isVector4)Wn.set(Dt.x,Dt.y,Dt.z,Dt.w);else Wn.set(Dt,Zt,Qt,jt);Ln.scissor(Wt.copy(Wn).multiplyScalar(fn).round())},this.getScissorTest=function(){return ei},this.setScissorTest=function(Dt){Ln.setScissorTest(ei=Dt)},this.setOpaqueSort=function(Dt){nn=Dt},this.setTransparentSort=function(Dt){Mn=Dt},this.getClearColor=function(Dt){return Dt.copy(Dn.getClearColor())},this.setClearColor=function(){Dn.setClearColor(...arguments)},this.getClearAlpha=function(){return Dn.getClearAlpha()},this.setClearAlpha=function(){Dn.setClearAlpha(...arguments)},this.clear=function(Dt=!0,Zt=!0,Qt=!0){let jt=0;if(Dt){let Jt=!1;if(Vt!==null){let pn=Vt.texture.format;Jt=pn===Eo||pn===bo||pn===So}if(Jt){let pn=Vt.texture.type,bn=pn===l||pn===rr||pn===wr||pn===ar||pn===yo||pn===Mo,In=Dn.getClearColor(),wn=Dn.getClearAlpha(),{r:Hn,g:Vn,b:Bn}=In;if(bn)Pt[0]=Hn,Pt[1]=Vn,Pt[2]=Bn,Pt[3]=wn,Xt.clearBufferuiv(Xt.COLOR,0,Pt);else Ut[0]=Hn,Ut[1]=Vn,Ut[2]=Bn,Ut[3]=wn,Xt.clearBufferiv(Xt.COLOR,0,Ut)}else jt|=Xt.COLOR_BUFFER_BIT}if(Zt)jt|=Xt.DEPTH_BUFFER_BIT;if(Qt)jt|=Xt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);Xt.clear(jt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){_t.removeEventListener("webglcontextlost",Sn,!1),_t.removeEventListener("webglcontextrestored",xn,!1),_t.removeEventListener("webglcontextcreationerror",Cn,!1),Dn.dispose(),un.dispose(),sn.dispose(),On.dispose(),Ti.dispose(),bi.dispose(),Lt.dispose(),Fn.dispose(),Tn.dispose(),$t.dispose(),qt.dispose(),qt.removeEventListener("sessionstart",Yi),qt.removeEventListener("sessionend",Zi),ys.stop()};function Sn(Dt){Dt.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),Ht=!0}function xn(){console.log("THREE.WebGLRenderer: Context Restored."),Ht=!1;let Dt=fi.autoReset,Zt=gn.enabled,Qt=gn.autoUpdate,jt=gn.needsUpdate,Jt=gn.type;Qn(),fi.autoReset=Dt,gn.enabled=Zt,gn.autoUpdate=Qt,gn.needsUpdate=jt,gn.type=Jt}function Cn(Dt){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",Dt.statusMessage)}function dn(Dt){let Zt=Dt.target;Zt.removeEventListener("dispose",dn),cn(Zt)}function cn(Dt){Pn(Dt),On.remove(Dt)}function Pn(Dt){let Zt=On.get(Dt).programs;if(Zt!==void 0){if(Zt.forEach(function(Qt){$t.releaseProgram(Qt)}),Dt.isShaderMaterial)$t.releaseShaderCache(Dt)}}this.renderBufferDirect=function(Dt,Zt,Qt,jt,Jt,pn){if(Zt===null)Zt=qn;let bn=Jt.isMesh&&Jt.matrixWorld.determinant()<0,In=qh(Dt,Zt,Qt,jt,Jt);Ln.setMaterial(jt,bn);let wn=Qt.index,Hn=1;if(jt.wireframe===!0){if(wn=zt.getWireframeAttribute(Qt),wn===void 0)return;Hn=2}let Vn=Qt.drawRange,Bn=Qt.attributes.position,ti=Vn.start*Hn,oi=(Vn.start+Vn.count)*Hn;if(pn!==null)ti=Math.max(ti,pn.start*Hn),oi=Math.min(oi,(pn.start+pn.count)*Hn);if(wn!==null)ti=Math.max(ti,0),oi=Math.min(oi,wn.count);else if(Bn!==void 0&&Bn!==null)ti=Math.max(ti,0),oi=Math.min(oi,Bn.count);let gi=oi-ti;if(gi<0||gi===1/0)return;Fn.setup(Jt,jt,In,Qt,wn);let ui,ci=mn;if(wn!==null)ui=xi.get(wn),ci=En,ci.setIndex(ui);if(Jt.isMesh)if(jt.wireframe===!0)Ln.setLineWidth(jt.wireframeLinewidth*Si()),ci.setMode(Xt.LINES);else ci.setMode(Xt.TRIANGLES);else if(Jt.isLine){let zn=jt.linewidth;if(zn===void 0)zn=1;if(Ln.setLineWidth(zn*Si()),Jt.isLineSegments)ci.setMode(Xt.LINES);else if(Jt.isLineLoop)ci.setMode(Xt.LINE_LOOP);else ci.setMode(Xt.LINE_STRIP)}else if(Jt.isPoints)ci.setMode(Xt.POINTS);else if(Jt.isSprite)ci.setMode(Xt.TRIANGLES);if(Jt.isBatchedMesh)if(Jt._multiDrawInstances!==null)nr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ci.renderMultiDrawInstances(Jt._multiDrawStarts,Jt._multiDrawCounts,Jt._multiDrawCount,Jt._multiDrawInstances);else if(!Jn.get("WEBGL_multi_draw")){let{_multiDrawStarts:zn,_multiDrawCounts:pi,_multiDrawCount:ii}=Jt,Li=wn?xi.get(wn).bytesPerElement:1,Ns=On.get(jt).currentProgram.getUniforms();for(let Di=0;Di<ii;Di++)Ns.setValue(Xt,"_gl_DrawID",Di),ci.render(zn[Di]/Li,pi[Di])}else ci.renderMultiDraw(Jt._multiDrawStarts,Jt._multiDrawCounts,Jt._multiDrawCount);else if(Jt.isInstancedMesh)ci.renderInstances(ti,gi,Jt.count);else if(Qt.isInstancedBufferGeometry){let zn=Qt._maxInstanceCount!==void 0?Qt._maxInstanceCount:1/0,pi=Math.min(Qt.instanceCount,zn);ci.renderInstances(ti,gi,pi)}else ci.render(ti,gi)};function Zn(Dt,Zt,Qt){if(Dt.transparent===!0&&Dt.side===w&&Dt.forceSinglePass===!1)Dt.side=T,Dt.needsUpdate=!0,Fr(Dt,Zt,Qt),Dt.side=Z,Dt.needsUpdate=!0,Fr(Dt,Zt,Qt),Dt.side=w;else Fr(Dt,Zt,Qt)}this.compile=function(Dt,Zt,Qt=null){if(Qt===null)Qt=Dt;if(It=sn.get(Qt),It.init(Zt),kt.push(It),Qt.traverseVisible(function(Jt){if(Jt.isLight&&Jt.layers.test(Zt.layers)){if(It.pushLight(Jt),Jt.castShadow)It.pushShadow(Jt)}}),Dt!==Qt)Dt.traverseVisible(function(Jt){if(Jt.isLight&&Jt.layers.test(Zt.layers)){if(It.pushLight(Jt),Jt.castShadow)It.pushShadow(Jt)}});It.setupLights();let jt=new Set;return Dt.traverse(function(Jt){if(!(Jt.isMesh||Jt.isPoints||Jt.isLine||Jt.isSprite))return;let pn=Jt.material;if(pn)if(Array.isArray(pn))for(let bn=0;bn<pn.length;bn++){let In=pn[bn];Zn(In,Qt,Jt),jt.add(In)}else Zn(pn,Qt,Jt),jt.add(pn)}),It=kt.pop(),jt},this.compileAsync=function(Dt,Zt,Qt=null){let jt=this.compile(Dt,Zt,Qt);return new Promise((Jt)=>{function pn(){if(jt.forEach(function(bn){if(On.get(bn).currentProgram.isReady())jt.delete(bn)}),jt.size===0){Jt(Dt);return}setTimeout(pn,10)}if(Jn.get("KHR_parallel_shader_compile")!==null)pn();else setTimeout(pn,10)})};let li=null;function ai(Dt){if(li)li(Dt)}function Yi(){ys.stop()}function Zi(){ys.start()}let ys=new Uh;if(ys.setAnimationLoop(ai),typeof self<"u")ys.setContext(self);this.setAnimationLoop=function(Dt){li=Dt,qt.setAnimationLoop(Dt),Dt===null?ys.stop():ys.start()},qt.addEventListener("sessionstart",Yi),qt.addEventListener("sessionend",Zi),this.render=function(Dt,Zt){if(Zt!==void 0&&Zt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Ht===!0)return;if(Dt.matrixWorldAutoUpdate===!0)Dt.updateMatrixWorld();if(Zt.parent===null&&Zt.matrixWorldAutoUpdate===!0)Zt.updateMatrixWorld();if(qt.enabled===!0&&qt.isPresenting===!0){if(qt.cameraAutoUpdate===!0)qt.updateCamera(Zt);Zt=qt.getCamera()}if(Dt.isScene===!0)Dt.onBeforeRender(Nt,Dt,Zt,Vt);if(It=sn.get(Dt,kt.length),It.init(Zt),kt.push(It),yn.multiplyMatrices(Zt.projectionMatrix,Zt.matrixWorldInverse),_i.setFromProjectionMatrix(yn,Go,Zt.reversedDepth),ln=this.localClippingEnabled,ni=Rn.init(this.clippingPlanes,ln),Ft=un.get(Dt,Ct.length),Ft.init(),Ct.push(Ft),qt.enabled===!0&&qt.isPresenting===!0){let pn=Nt.xr.getDepthSensingMesh();if(pn!==null)Na(pn,Zt,-1/0,Nt.sortObjects)}if(Na(Dt,Zt,0,Nt.sortObjects),Ft.finish(),Nt.sortObjects===!0)Ft.sort(nn,Mn);if(Yn=qt.enabled===!1||qt.isPresenting===!1||qt.hasDepthSensing()===!1,Yn)Dn.addToRenderList(Ft,Dt);if(this.info.render.frame++,ni===!0)Rn.beginShadows();let Qt=It.state.shadowsArray;if(gn.render(Qt,Dt,Zt),ni===!0)Rn.endShadows();if(this.info.autoReset===!0)this.info.reset();let jt=Ft.opaque,Jt=Ft.transmissive;if(It.setupLights(),Zt.isArrayCamera){let pn=Zt.cameras;if(Jt.length>0)for(let bn=0,In=pn.length;bn<In;bn++){let wn=pn[bn];_l(jt,Jt,Dt,wn)}if(Yn)Dn.render(Dt);for(let bn=0,In=pn.length;bn<In;bn++){let wn=pn[bn];gl(Ft,Dt,wn,wn.viewport)}}else{if(Jt.length>0)_l(jt,Jt,Dt,Zt);if(Yn)Dn.render(Dt);gl(Ft,Dt,Zt)}if(Vt!==null&&Gt===0)kn.updateMultisampleRenderTarget(Vt),kn.updateRenderTargetMipmap(Vt);if(Dt.isScene===!0)Dt.onAfterRender(Nt,Dt,Zt);if(Fn.resetDefaultState(),Kt=-1,Ot=null,kt.pop(),kt.length>0){if(It=kt[kt.length-1],ni===!0)Rn.setGlobalState(Nt.clippingPlanes,It.state.camera)}else It=null;if(Ct.pop(),Ct.length>0)Ft=Ct[Ct.length-1];else Ft=null};function Na(Dt,Zt,Qt,jt){if(Dt.visible===!1)return;if(Dt.layers.test(Zt.layers)){if(Dt.isGroup)Qt=Dt.renderOrder;else if(Dt.isLOD){if(Dt.autoUpdate===!0)Dt.update(Zt)}else if(Dt.isLight){if(It.pushLight(Dt),Dt.castShadow)It.pushShadow(Dt)}else if(Dt.isSprite){if(!Dt.frustumCulled||_i.intersectsSprite(Dt)){if(jt)Un.setFromMatrixPosition(Dt.matrixWorld).applyMatrix4(yn);let bn=Lt.update(Dt),In=Dt.material;if(In.visible)Ft.push(Dt,bn,In,Qt,Un.z,null)}}else if(Dt.isMesh||Dt.isLine||Dt.isPoints){if(!Dt.frustumCulled||_i.intersectsObject(Dt)){let bn=Lt.update(Dt),In=Dt.material;if(jt){if(Dt.boundingSphere!==void 0){if(Dt.boundingSphere===null)Dt.computeBoundingSphere();Un.copy(Dt.boundingSphere.center)}else{if(bn.boundingSphere===null)bn.computeBoundingSphere();Un.copy(bn.boundingSphere.center)}Un.applyMatrix4(Dt.matrixWorld).applyMatrix4(yn)}if(Array.isArray(In)){let wn=bn.groups;for(let Hn=0,Vn=wn.length;Hn<Vn;Hn++){let Bn=wn[Hn],ti=In[Bn.materialIndex];if(ti&&ti.visible)Ft.push(Dt,bn,ti,Qt,Un.z,Bn)}}else if(In.visible)Ft.push(Dt,bn,In,Qt,Un.z,null)}}}let pn=Dt.children;for(let bn=0,In=pn.length;bn<In;bn++)Na(pn[bn],Zt,Qt,jt)}function gl(Dt,Zt,Qt,jt){let{opaque:Jt,transmissive:pn,transparent:bn}=Dt;if(It.setupLightsView(Qt),ni===!0)Rn.setGlobalState(Nt.clippingPlanes,Qt);if(jt)Ln.viewport(Bt.copy(jt));if(Jt.length>0)Nr(Jt,Zt,Qt);if(pn.length>0)Nr(pn,Zt,Qt);if(bn.length>0)Nr(bn,Zt,Qt);Ln.buffers.depth.setTest(!0),Ln.buffers.depth.setMask(!0),Ln.buffers.color.setMask(!0),Ln.setPolygonOffset(!1)}function _l(Dt,Zt,Qt,jt){if((Qt.isScene===!0?Qt.overrideMaterial:null)!==null)return;if(It.state.transmissionRenderTarget[jt.id]===void 0)It.state.transmissionRenderTarget[jt.id]=new cs(1,1,{generateMipmaps:!0,type:Jn.has("EXT_color_buffer_half_float")||Jn.has("EXT_color_buffer_float")?x:l,minFilter:D,samples:4,stencilBuffer:yt,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:o.workingColorSpace});let pn=It.state.transmissionRenderTarget[jt.id],bn=jt.viewport||Bt;pn.setSize(bn.z*Nt.transmissionResolutionScale,bn.w*Nt.transmissionResolutionScale);let In=Nt.getRenderTarget(),wn=Nt.getActiveCubeFace(),Hn=Nt.getActiveMipmapLevel();if(Nt.setRenderTarget(pn),Nt.getClearColor(rn),tn=Nt.getClearAlpha(),tn<1)Nt.setClearColor(16777215,0.5);if(Nt.clear(),Yn)Dn.render(Qt);let Vn=Nt.toneMapping;Nt.toneMapping=ls;let Bn=jt.viewport;if(jt.viewport!==void 0)jt.viewport=void 0;if(It.setupLightsView(jt),ni===!0)Rn.setGlobalState(Nt.clippingPlanes,jt);if(Nr(Dt,Qt,jt),kn.updateMultisampleRenderTarget(pn),kn.updateRenderTargetMipmap(pn),Jn.has("WEBGL_multisampled_render_to_texture")===!1){let ti=!1;for(let oi=0,gi=Zt.length;oi<gi;oi++){let ui=Zt[oi],{object:ci,geometry:zn,material:pi,group:ii}=ui;if(pi.side===w&&ci.layers.test(jt.layers)){let Li=pi.side;pi.side=T,pi.needsUpdate=!0,xl(ci,Qt,jt,zn,pi,ii),pi.side=Li,pi.needsUpdate=!0,ti=!0}}if(ti===!0)kn.updateMultisampleRenderTarget(pn),kn.updateRenderTargetMipmap(pn)}if(Nt.setRenderTarget(In,wn,Hn),Nt.setClearColor(rn,tn),Bn!==void 0)jt.viewport=Bn;Nt.toneMapping=Vn}function Nr(Dt,Zt,Qt){let jt=Zt.isScene===!0?Zt.overrideMaterial:null;for(let Jt=0,pn=Dt.length;Jt<pn;Jt++){let bn=Dt[Jt],{object:In,geometry:wn,group:Hn,material:Vn}=bn;if(Vn.allowOverride===!0&&jt!==null)Vn=jt;if(In.layers.test(Qt.layers))xl(In,Zt,Qt,wn,Vn,Hn)}}function xl(Dt,Zt,Qt,jt,Jt,pn){if(Dt.onBeforeRender(Nt,Zt,Qt,jt,Jt,pn),Dt.modelViewMatrix.multiplyMatrices(Qt.matrixWorldInverse,Dt.matrixWorld),Dt.normalMatrix.getNormalMatrix(Dt.modelViewMatrix),Jt.onBeforeRender(Nt,Zt,Qt,jt,Dt,pn),Jt.transparent===!0&&Jt.side===w&&Jt.forceSinglePass===!1)Jt.side=T,Jt.needsUpdate=!0,Nt.renderBufferDirect(Qt,Zt,jt,Jt,Dt,pn),Jt.side=Z,Jt.needsUpdate=!0,Nt.renderBufferDirect(Qt,Zt,jt,Jt,Dt,pn),Jt.side=w;else Nt.renderBufferDirect(Qt,Zt,jt,Jt,Dt,pn);Dt.onAfterRender(Nt,Zt,Qt,jt,Jt,pn)}function Fr(Dt,Zt,Qt){if(Zt.isScene!==!0)Zt=qn;let jt=On.get(Dt),Jt=It.state.lights,pn=It.state.shadowsArray,bn=Jt.state.version,In=$t.getParameters(Dt,Jt.state,pn,Zt,Qt),wn=$t.getProgramCacheKey(In),Hn=jt.programs;if(jt.environment=Dt.isMeshStandardMaterial?Zt.environment:null,jt.fog=Zt.fog,jt.envMap=(Dt.isMeshStandardMaterial?bi:Ti).get(Dt.envMap||jt.environment),jt.envMapRotation=jt.environment!==null&&Dt.envMap===null?Zt.environmentRotation:Dt.envMapRotation,Hn===void 0)Dt.addEventListener("dispose",dn),Hn=new Map,jt.programs=Hn;let Vn=Hn.get(wn);if(Vn!==void 0){if(jt.currentProgram===Vn&&jt.lightsStateVersion===bn)return yl(Dt,In),Vn}else In.uniforms=$t.getUniforms(Dt),Dt.onBeforeCompile(In,Nt),Vn=$t.acquireProgram(In,wn),Hn.set(wn,Vn),jt.uniforms=In.uniforms;let Bn=jt.uniforms;if(!Dt.isShaderMaterial&&!Dt.isRawShaderMaterial||Dt.clipping===!0)Bn.clippingPlanes=Rn.uniform;if(yl(Dt,In),jt.needsLights=Zh(Dt),jt.lightsStateVersion=bn,jt.needsLights)Bn.ambientLightColor.value=Jt.state.ambient,Bn.lightProbe.value=Jt.state.probe,Bn.directionalLights.value=Jt.state.directional,Bn.directionalLightShadows.value=Jt.state.directionalShadow,Bn.spotLights.value=Jt.state.spot,Bn.spotLightShadows.value=Jt.state.spotShadow,Bn.rectAreaLights.value=Jt.state.rectArea,Bn.ltc_1.value=Jt.state.rectAreaLTC1,Bn.ltc_2.value=Jt.state.rectAreaLTC2,Bn.pointLights.value=Jt.state.point,Bn.pointLightShadows.value=Jt.state.pointShadow,Bn.hemisphereLights.value=Jt.state.hemi,Bn.directionalShadowMap.value=Jt.state.directionalShadowMap,Bn.directionalShadowMatrix.value=Jt.state.directionalShadowMatrix,Bn.spotShadowMap.value=Jt.state.spotShadowMap,Bn.spotLightMatrix.value=Jt.state.spotLightMatrix,Bn.spotLightMap.value=Jt.state.spotLightMap,Bn.pointShadowMap.value=Jt.state.pointShadowMap,Bn.pointShadowMatrix.value=Jt.state.pointShadowMatrix;return jt.currentProgram=Vn,jt.uniformsList=null,Vn}function vl(Dt){if(Dt.uniformsList===null){let Zt=Dt.currentProgram.getUniforms();Dt.uniformsList=Ur.seqWithValue(Zt.seq,Dt.uniforms)}return Dt.uniformsList}function yl(Dt,Zt){let Qt=On.get(Dt);Qt.outputColorSpace=Zt.outputColorSpace,Qt.batching=Zt.batching,Qt.batchingColor=Zt.batchingColor,Qt.instancing=Zt.instancing,Qt.instancingColor=Zt.instancingColor,Qt.instancingMorph=Zt.instancingMorph,Qt.skinning=Zt.skinning,Qt.morphTargets=Zt.morphTargets,Qt.morphNormals=Zt.morphNormals,Qt.morphColors=Zt.morphColors,Qt.morphTargetsCount=Zt.morphTargetsCount,Qt.numClippingPlanes=Zt.numClippingPlanes,Qt.numIntersection=Zt.numClipIntersection,Qt.vertexAlphas=Zt.vertexAlphas,Qt.vertexTangents=Zt.vertexTangents,Qt.toneMapping=Zt.toneMapping}function qh(Dt,Zt,Qt,jt,Jt){if(Zt.isScene!==!0)Zt=qn;kn.resetTextureUnits();let pn=Zt.fog,bn=jt.isMeshStandardMaterial?Zt.environment:null,In=Vt===null?Nt.outputColorSpace:Vt.isXRRenderTarget===!0?Vt.texture.colorSpace:v,wn=(jt.isMeshStandardMaterial?bi:Ti).get(jt.envMap||bn),Hn=jt.vertexColors===!0&&!!Qt.attributes.color&&Qt.attributes.color.itemSize===4,Vn=!!Qt.attributes.tangent&&(!!jt.normalMap||jt.anisotropy>0),Bn=!!Qt.morphAttributes.position,ti=!!Qt.morphAttributes.normal,oi=!!Qt.morphAttributes.color,gi=ls;if(jt.toneMapped){if(Vt===null||Vt.isXRRenderTarget===!0)gi=Nt.toneMapping}let ui=Qt.morphAttributes.position||Qt.morphAttributes.normal||Qt.morphAttributes.color,ci=ui!==void 0?ui.length:0,zn=On.get(jt),pi=It.state.lights;if(ni===!0){if(ln===!0||Dt!==Ot){let Ci=Dt===Ot&&jt.id===Kt;Rn.setState(jt,Dt,Ci)}}let ii=!1;if(jt.version===zn.__version){if(zn.needsLights&&zn.lightsStateVersion!==pi.state.version)ii=!0;else if(zn.outputColorSpace!==In)ii=!0;else if(Jt.isBatchedMesh&&zn.batching===!1)ii=!0;else if(!Jt.isBatchedMesh&&zn.batching===!0)ii=!0;else if(Jt.isBatchedMesh&&zn.batchingColor===!0&&Jt.colorTexture===null)ii=!0;else if(Jt.isBatchedMesh&&zn.batchingColor===!1&&Jt.colorTexture!==null)ii=!0;else if(Jt.isInstancedMesh&&zn.instancing===!1)ii=!0;else if(!Jt.isInstancedMesh&&zn.instancing===!0)ii=!0;else if(Jt.isSkinnedMesh&&zn.skinning===!1)ii=!0;else if(!Jt.isSkinnedMesh&&zn.skinning===!0)ii=!0;else if(Jt.isInstancedMesh&&zn.instancingColor===!0&&Jt.instanceColor===null)ii=!0;else if(Jt.isInstancedMesh&&zn.instancingColor===!1&&Jt.instanceColor!==null)ii=!0;else if(Jt.isInstancedMesh&&zn.instancingMorph===!0&&Jt.morphTexture===null)ii=!0;else if(Jt.isInstancedMesh&&zn.instancingMorph===!1&&Jt.morphTexture!==null)ii=!0;else if(zn.envMap!==wn)ii=!0;else if(jt.fog===!0&&zn.fog!==pn)ii=!0;else if(zn.numClippingPlanes!==void 0&&(zn.numClippingPlanes!==Rn.numPlanes||zn.numIntersection!==Rn.numIntersection))ii=!0;else if(zn.vertexAlphas!==Hn)ii=!0;else if(zn.vertexTangents!==Vn)ii=!0;else if(zn.morphTargets!==Bn)ii=!0;else if(zn.morphNormals!==ti)ii=!0;else if(zn.morphColors!==oi)ii=!0;else if(zn.toneMapping!==gi)ii=!0;else if(zn.morphTargetsCount!==ci)ii=!0}else ii=!0,zn.__version=jt.version;let Li=zn.currentProgram;if(ii===!0)Li=Fr(jt,Zt,Jt);let Ns=!1,Di=!1,hr=!1,mi=Li.getUniforms(),Bi=zn.uniforms;if(Ln.useProgram(Li.program))Ns=!0,Di=!0,hr=!0;if(jt.id!==Kt)Kt=jt.id,Di=!0;if(Ns||Ot!==Dt){if(Ln.buffers.depth.getReversed()&&Dt.reversedDepth!==!0)Dt._reversedDepth=!0,Dt.updateProjectionMatrix();mi.setValue(Xt,"projectionMatrix",Dt.projectionMatrix),mi.setValue(Xt,"viewMatrix",Dt.matrixWorldInverse);let Pi=mi.map.cameraPosition;if(Pi!==void 0)Pi.setValue(Xt,_n.setFromMatrixPosition(Dt.matrixWorld));if(Xn.logarithmicDepthBuffer)mi.setValue(Xt,"logDepthBufFC",2/(Math.log(Dt.far+1)/Math.LN2));if(jt.isMeshPhongMaterial||jt.isMeshToonMaterial||jt.isMeshLambertMaterial||jt.isMeshBasicMaterial||jt.isMeshStandardMaterial||jt.isShaderMaterial)mi.setValue(Xt,"isOrthographic",Dt.isOrthographicCamera===!0);if(Ot!==Dt)Ot=Dt,Di=!0,hr=!0}if(Jt.isSkinnedMesh){mi.setOptional(Xt,Jt,"bindMatrix"),mi.setOptional(Xt,Jt,"bindMatrixInverse");let Ci=Jt.skeleton;if(Ci){if(Ci.boneTexture===null)Ci.computeBoneTexture();mi.setValue(Xt,"boneTexture",Ci.boneTexture,kn)}}if(Jt.isBatchedMesh){if(mi.setOptional(Xt,Jt,"batchingTexture"),mi.setValue(Xt,"batchingTexture",Jt._matricesTexture,kn),mi.setOptional(Xt,Jt,"batchingIdTexture"),mi.setValue(Xt,"batchingIdTexture",Jt._indirectTexture,kn),mi.setOptional(Xt,Jt,"batchingColorTexture"),Jt._colorsTexture!==null)mi.setValue(Xt,"batchingColorTexture",Jt._colorsTexture,kn)}let zi=Qt.morphAttributes;if(zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)Gn.update(Jt,Qt,Li);if(Di||zn.receiveShadow!==Jt.receiveShadow)zn.receiveShadow=Jt.receiveShadow,mi.setValue(Xt,"receiveShadow",Jt.receiveShadow);if(jt.isMeshGouraudMaterial&&jt.envMap!==null)Bi.envMap.value=wn,Bi.flipEnvMap.value=wn.isCubeTexture&&wn.isRenderTargetTexture===!1?-1:1;if(jt.isMeshStandardMaterial&&jt.envMap===null&&Zt.environment!==null)Bi.envMapIntensity.value=Zt.environmentIntensity;if(Di){if(mi.setValue(Xt,"toneMappingExposure",Nt.toneMappingExposure),zn.needsLights)Yh(Bi,hr);if(pn&&jt.fog===!0)on.refreshFogUniforms(Bi,pn);on.refreshMaterialUniforms(Bi,jt,fn,an,It.state.transmissionRenderTarget[Dt.id]),Ur.upload(Xt,vl(zn),Bi,kn)}if(jt.isShaderMaterial&&jt.uniformsNeedUpdate===!0)Ur.upload(Xt,vl(zn),Bi,kn),jt.uniformsNeedUpdate=!1;if(jt.isSpriteMaterial)mi.setValue(Xt,"center",Jt.center);if(mi.setValue(Xt,"modelViewMatrix",Jt.modelViewMatrix),mi.setValue(Xt,"normalMatrix",Jt.normalMatrix),mi.setValue(Xt,"modelMatrix",Jt.matrixWorld),jt.isShaderMaterial||jt.isRawShaderMaterial){let Ci=jt.uniformsGroups;for(let Pi=0,Fa=Ci.length;Pi<Fa;Pi++){let Ms=Ci[Pi];Tn.update(Ms,Li),Tn.bind(Ms,Li)}}return Li}function Yh(Dt,Zt){Dt.ambientLightColor.needsUpdate=Zt,Dt.lightProbe.needsUpdate=Zt,Dt.directionalLights.needsUpdate=Zt,Dt.directionalLightShadows.needsUpdate=Zt,Dt.pointLights.needsUpdate=Zt,Dt.pointLightShadows.needsUpdate=Zt,Dt.spotLights.needsUpdate=Zt,Dt.spotLightShadows.needsUpdate=Zt,Dt.rectAreaLights.needsUpdate=Zt,Dt.hemisphereLights.needsUpdate=Zt}function Zh(Dt){return Dt.isMeshLambertMaterial||Dt.isMeshToonMaterial||Dt.isMeshPhongMaterial||Dt.isMeshStandardMaterial||Dt.isShadowMaterial||Dt.isShaderMaterial&&Dt.lights===!0}this.getActiveCubeFace=function(){return Yt},this.getActiveMipmapLevel=function(){return Gt},this.getRenderTarget=function(){return Vt},this.setRenderTargetTextures=function(Dt,Zt,Qt){let jt=On.get(Dt);if(jt.__autoAllocateDepthBuffer=Dt.resolveDepthBuffer===!1,jt.__autoAllocateDepthBuffer===!1)jt.__useRenderToTexture=!1;On.get(Dt.texture).__webglTexture=Zt,On.get(Dt.depthTexture).__webglTexture=jt.__autoAllocateDepthBuffer?void 0:Qt,jt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(Dt,Zt){let Qt=On.get(Dt);Qt.__webglFramebuffer=Zt,Qt.__useDefaultFramebuffer=Zt===void 0};let Jh=Xt.createFramebuffer();this.setRenderTarget=function(Dt,Zt=0,Qt=0){Vt=Dt,Yt=Zt,Gt=Qt;let jt=!0,Jt=null,pn=!1,bn=!1;if(Dt){let wn=On.get(Dt);if(wn.__useDefaultFramebuffer!==void 0)Ln.bindFramebuffer(Xt.FRAMEBUFFER,null),jt=!1;else if(wn.__webglFramebuffer===void 0)kn.setupRenderTarget(Dt);else if(wn.__hasExternalTextures)kn.rebindTextures(Dt,On.get(Dt.texture).__webglTexture,On.get(Dt.depthTexture).__webglTexture);else if(Dt.depthBuffer){let Bn=Dt.depthTexture;if(wn.__boundDepthTexture!==Bn){if(Bn!==null&&On.has(Bn)&&(Dt.width!==Bn.image.width||Dt.height!==Bn.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");kn.setupDepthRenderbuffer(Dt)}}let Hn=Dt.texture;if(Hn.isData3DTexture||Hn.isDataArrayTexture||Hn.isCompressedArrayTexture)bn=!0;let Vn=On.get(Dt).__webglFramebuffer;if(Dt.isWebGLCubeRenderTarget){if(Array.isArray(Vn[Zt]))Jt=Vn[Zt][Qt];else Jt=Vn[Zt];pn=!0}else if(Dt.samples>0&&kn.useMultisampledRTT(Dt)===!1)Jt=On.get(Dt).__webglMultisampledFramebuffer;else if(Array.isArray(Vn))Jt=Vn[Qt];else Jt=Vn;Bt.copy(Dt.viewport),Wt.copy(Dt.scissor),en=Dt.scissorTest}else Bt.copy(An).multiplyScalar(fn).floor(),Wt.copy(Wn).multiplyScalar(fn).floor(),en=ei;if(Qt!==0)Jt=Jh;if(Ln.bindFramebuffer(Xt.FRAMEBUFFER,Jt)&&jt)Ln.drawBuffers(Dt,Jt);if(Ln.viewport(Bt),Ln.scissor(Wt),Ln.setScissorTest(en),pn){let wn=On.get(Dt.texture);Xt.framebufferTexture2D(Xt.FRAMEBUFFER,Xt.COLOR_ATTACHMENT0,Xt.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,wn.__webglTexture,Qt)}else if(bn){let wn=Zt;for(let Hn=0;Hn<Dt.textures.length;Hn++){let Vn=On.get(Dt.textures[Hn]);Xt.framebufferTextureLayer(Xt.FRAMEBUFFER,Xt.COLOR_ATTACHMENT0+Hn,Vn.__webglTexture,Qt,wn)}}else if(Dt!==null&&Qt!==0){let wn=On.get(Dt.texture);Xt.framebufferTexture2D(Xt.FRAMEBUFFER,Xt.COLOR_ATTACHMENT0,Xt.TEXTURE_2D,wn.__webglTexture,Qt)}Kt=-1},this.readRenderTargetPixels=function(Dt,Zt,Qt,jt,Jt,pn,bn,In=0){if(!(Dt&&Dt.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wn=On.get(Dt).__webglFramebuffer;if(Dt.isWebGLCubeRenderTarget&&bn!==void 0)wn=wn[bn];if(wn){Ln.bindFramebuffer(Xt.FRAMEBUFFER,wn);try{let Hn=Dt.textures[In],{format:Vn,type:Bn}=Hn;if(!Xn.textureFormatReadable(Vn)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xn.textureTypeReadable(Bn)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(Zt>=0&&Zt<=Dt.width-jt&&(Qt>=0&&Qt<=Dt.height-Jt)){if(Dt.textures.length>1)Xt.readBuffer(Xt.COLOR_ATTACHMENT0+In);Xt.readPixels(Zt,Qt,jt,Jt,Nn.convert(Vn),Nn.convert(Bn),pn)}}finally{let Hn=Vt!==null?On.get(Vt).__webglFramebuffer:null;Ln.bindFramebuffer(Xt.FRAMEBUFFER,Hn)}}},this.readRenderTargetPixelsAsync=async function(Dt,Zt,Qt,jt,Jt,pn,bn,In=0){if(!(Dt&&Dt.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wn=On.get(Dt).__webglFramebuffer;if(Dt.isWebGLCubeRenderTarget&&bn!==void 0)wn=wn[bn];if(wn)if(Zt>=0&&Zt<=Dt.width-jt&&(Qt>=0&&Qt<=Dt.height-Jt)){Ln.bindFramebuffer(Xt.FRAMEBUFFER,wn);let Hn=Dt.textures[In],{format:Vn,type:Bn}=Hn;if(!Xn.textureFormatReadable(Vn))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xn.textureTypeReadable(Bn))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ti=Xt.createBuffer();if(Xt.bindBuffer(Xt.PIXEL_PACK_BUFFER,ti),Xt.bufferData(Xt.PIXEL_PACK_BUFFER,pn.byteLength,Xt.STREAM_READ),Dt.textures.length>1)Xt.readBuffer(Xt.COLOR_ATTACHMENT0+In);Xt.readPixels(Zt,Qt,jt,Jt,Nn.convert(Vn),Nn.convert(Bn),0);let oi=Vt!==null?On.get(Vt).__webglFramebuffer:null;Ln.bindFramebuffer(Xt.FRAMEBUFFER,oi);let gi=Xt.fenceSync(Xt.SYNC_GPU_COMMANDS_COMPLETE,0);return Xt.flush(),await th(Xt,gi,4),Xt.bindBuffer(Xt.PIXEL_PACK_BUFFER,ti),Xt.getBufferSubData(Xt.PIXEL_PACK_BUFFER,0,pn),Xt.deleteBuffer(ti),Xt.deleteSync(gi),pn}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(Dt,Zt=null,Qt=0){let jt=Math.pow(2,-Qt),Jt=Math.floor(Dt.image.width*jt),pn=Math.floor(Dt.image.height*jt),bn=Zt!==null?Zt.x:0,In=Zt!==null?Zt.y:0;kn.setTexture2D(Dt,0),Xt.copyTexSubImage2D(Xt.TEXTURE_2D,Qt,0,0,bn,In,Jt,pn),Ln.unbindTexture()};let $h=Xt.createFramebuffer(),Kh=Xt.createFramebuffer();if(this.copyTextureToTexture=function(Dt,Zt,Qt=null,jt=null,Jt=0,pn=null){if(pn===null)if(Jt!==0)nr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pn=Jt,Jt=0;else pn=0;let bn,In,wn,Hn,Vn,Bn,ti,oi,gi,ui=Dt.isCompressedTexture?Dt.mipmaps[pn]:Dt.image;if(Qt!==null)bn=Qt.max.x-Qt.min.x,In=Qt.max.y-Qt.min.y,wn=Qt.isBox3?Qt.max.z-Qt.min.z:1,Hn=Qt.min.x,Vn=Qt.min.y,Bn=Qt.isBox3?Qt.min.z:0;else{let zi=Math.pow(2,-Jt);if(bn=Math.floor(ui.width*zi),In=Math.floor(ui.height*zi),Dt.isDataArrayTexture)wn=ui.depth;else if(Dt.isData3DTexture)wn=Math.floor(ui.depth*zi);else wn=1;Hn=0,Vn=0,Bn=0}if(jt!==null)ti=jt.x,oi=jt.y,gi=jt.z;else ti=0,oi=0,gi=0;let ci=Nn.convert(Zt.format),zn=Nn.convert(Zt.type),pi;if(Zt.isData3DTexture)kn.setTexture3D(Zt,0),pi=Xt.TEXTURE_3D;else if(Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)kn.setTexture2DArray(Zt,0),pi=Xt.TEXTURE_2D_ARRAY;else kn.setTexture2D(Zt,0),pi=Xt.TEXTURE_2D;Xt.pixelStorei(Xt.UNPACK_FLIP_Y_WEBGL,Zt.flipY),Xt.pixelStorei(Xt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Zt.premultiplyAlpha),Xt.pixelStorei(Xt.UNPACK_ALIGNMENT,Zt.unpackAlignment);let ii=Xt.getParameter(Xt.UNPACK_ROW_LENGTH),Li=Xt.getParameter(Xt.UNPACK_IMAGE_HEIGHT),Ns=Xt.getParameter(Xt.UNPACK_SKIP_PIXELS),Di=Xt.getParameter(Xt.UNPACK_SKIP_ROWS),hr=Xt.getParameter(Xt.UNPACK_SKIP_IMAGES);Xt.pixelStorei(Xt.UNPACK_ROW_LENGTH,ui.width),Xt.pixelStorei(Xt.UNPACK_IMAGE_HEIGHT,ui.height),Xt.pixelStorei(Xt.UNPACK_SKIP_PIXELS,Hn),Xt.pixelStorei(Xt.UNPACK_SKIP_ROWS,Vn),Xt.pixelStorei(Xt.UNPACK_SKIP_IMAGES,Bn);let mi=Dt.isDataArrayTexture||Dt.isData3DTexture,Bi=Zt.isDataArrayTexture||Zt.isData3DTexture;if(Dt.isDepthTexture){let zi=On.get(Dt),Ci=On.get(Zt),Pi=On.get(zi.__renderTarget),Fa=On.get(Ci.__renderTarget);Ln.bindFramebuffer(Xt.READ_FRAMEBUFFER,Pi.__webglFramebuffer),Ln.bindFramebuffer(Xt.DRAW_FRAMEBUFFER,Fa.__webglFramebuffer);for(let Ms=0;Ms<wn;Ms++){if(mi)Xt.framebufferTextureLayer(Xt.READ_FRAMEBUFFER,Xt.COLOR_ATTACHMENT0,On.get(Dt).__webglTexture,Jt,Bn+Ms),Xt.framebufferTextureLayer(Xt.DRAW_FRAMEBUFFER,Xt.COLOR_ATTACHMENT0,On.get(Zt).__webglTexture,pn,gi+Ms);Xt.blitFramebuffer(Hn,Vn,bn,In,ti,oi,bn,In,Xt.DEPTH_BUFFER_BIT,Xt.NEAREST)}Ln.bindFramebuffer(Xt.READ_FRAMEBUFFER,null),Ln.bindFramebuffer(Xt.DRAW_FRAMEBUFFER,null)}else if(Jt!==0||Dt.isRenderTargetTexture||On.has(Dt)){let zi=On.get(Dt),Ci=On.get(Zt);Ln.bindFramebuffer(Xt.READ_FRAMEBUFFER,$h),Ln.bindFramebuffer(Xt.DRAW_FRAMEBUFFER,Kh);for(let Pi=0;Pi<wn;Pi++){if(mi)Xt.framebufferTextureLayer(Xt.READ_FRAMEBUFFER,Xt.COLOR_ATTACHMENT0,zi.__webglTexture,Jt,Bn+Pi);else Xt.framebufferTexture2D(Xt.READ_FRAMEBUFFER,Xt.COLOR_ATTACHMENT0,Xt.TEXTURE_2D,zi.__webglTexture,Jt);if(Bi)Xt.framebufferTextureLayer(Xt.DRAW_FRAMEBUFFER,Xt.COLOR_ATTACHMENT0,Ci.__webglTexture,pn,gi+Pi);else Xt.framebufferTexture2D(Xt.DRAW_FRAMEBUFFER,Xt.COLOR_ATTACHMENT0,Xt.TEXTURE_2D,Ci.__webglTexture,pn);if(Jt!==0)Xt.blitFramebuffer(Hn,Vn,bn,In,ti,oi,bn,In,Xt.COLOR_BUFFER_BIT,Xt.NEAREST);else if(Bi)Xt.copyTexSubImage3D(pi,pn,ti,oi,gi+Pi,Hn,Vn,bn,In);else Xt.copyTexSubImage2D(pi,pn,ti,oi,Hn,Vn,bn,In)}Ln.bindFramebuffer(Xt.READ_FRAMEBUFFER,null),Ln.bindFramebuffer(Xt.DRAW_FRAMEBUFFER,null)}else if(Bi)if(Dt.isDataTexture||Dt.isData3DTexture)Xt.texSubImage3D(pi,pn,ti,oi,gi,bn,In,wn,ci,zn,ui.data);else if(Zt.isCompressedArrayTexture)Xt.compressedTexSubImage3D(pi,pn,ti,oi,gi,bn,In,wn,ci,ui.data);else Xt.texSubImage3D(pi,pn,ti,oi,gi,bn,In,wn,ci,zn,ui);else if(Dt.isDataTexture)Xt.texSubImage2D(Xt.TEXTURE_2D,pn,ti,oi,bn,In,ci,zn,ui.data);else if(Dt.isCompressedTexture)Xt.compressedTexSubImage2D(Xt.TEXTURE_2D,pn,ti,oi,ui.width,ui.height,ci,ui.data);else Xt.texSubImage2D(Xt.TEXTURE_2D,pn,ti,oi,bn,In,ci,zn,ui);if(Xt.pixelStorei(Xt.UNPACK_ROW_LENGTH,ii),Xt.pixelStorei(Xt.UNPACK_IMAGE_HEIGHT,Li),Xt.pixelStorei(Xt.UNPACK_SKIP_PIXELS,Ns),Xt.pixelStorei(Xt.UNPACK_SKIP_ROWS,Di),Xt.pixelStorei(Xt.UNPACK_SKIP_IMAGES,hr),pn===0&&Zt.generateMipmaps)Xt.generateMipmap(pi);Ln.unbindTexture()},this.initRenderTarget=function(Dt){if(On.get(Dt).__webglFramebuffer===void 0)kn.setupRenderTarget(Dt)},this.initTexture=function(Dt){if(Dt.isCubeTexture)kn.setTextureCube(Dt,0);else if(Dt.isData3DTexture)kn.setTexture3D(Dt,0);else if(Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)kn.setTexture2DArray(Dt,0);else kn.setTexture2D(Dt,0);Ln.unbindTexture()},this.resetState=function(){Yt=0,Gt=0,Vt=null,Ln.reset(),Fn.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Go}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(gt){this._outputColorSpace=gt;let _t=this.getContext();_t.drawingBufferColorSpace=o._getDrawingBufferColorSpace(gt),_t.unpackColorSpace=o._getUnpackColorSpace()}}
export{Z,T,w,De,ae,q,Je,je,P,le,ce,E,Ee,D,l,_,x,Le,ke,ve,C,ee,te,de,ne,he,Se,Fe,ue,_e,Ne,xe,we,ie,pe,fe,Oe,Ue,Ge,He,Qe,pt,Ze,ft,ze,Ce,z,c,v,mt,i,U,e,o,b,Ve,O,L,r,h,n,B,s,me,g,u,m,t,G,S,a,Me,$e,Ie,se,We,et,tt,qe,ge,Ke,Ae,k,Xe,Te,nt,it,H,V,ye,st,rt,I,F,f,W,Ye,A,y,R,p,M,re,K,X,Y,ot,N,Q,at,be,lt,ct,J,Re,j,dt,oe,ht,d,Be,Pe,ut};
