var Rc="180";var Cc=0,Ao=1,Ic=2;var wo=1,Pc=2,$i=3,Q=0,Ui=1,h=2,gs=0,Ar=1,Ro=2,Co=3,Io=4,Lc=5,er=100,Dc=101,Uc=102,Nc=103,Fc=104,Oc=200,Bc=201,zc=202,kc=203,Hc=204,Gc=205,Vc=206,Wc=207,Xc=208,qc=209,Yc=210,Zc=211,Jc=212,$c=213,Kc=214,ga=0,_a=1,xa=2,wr=3,va=4,ya=5,Ma=6,Sa=7,Qc=0,jc=1,th=2,ls=0,eh=1,nh=2,ih=3,We=4,sh=5,rh=6,ah=7;var nr=301,Cs=302,j=303,ba=304,Rr=306,fe=1000,qe=1001,Ke=1002,M=1003,ee=1004;var te=1005;var A=1006,Ae=1007;var I=1008;var a=1009,oh=1010,lh=1011,Cr=1012,Po=1013,ir=1014,v=1015,x=1016,Lo=1017,Do=1018,sr=1020,Me=35902,Ie=35899,ch=1021,me=1022,S=1023,Ea=1026,Ir=1027,H=1028,Uo=1029,z=1030,No=1031;var Fo=1033,ne=33776,V=33777,ie=33778,ge=33779,Te=35840,Oo=35841,se=35842,ye=35843,Re=36196,_e=37492,Ee=37496,W=37808,Bo=37809,zo=37810,ko=37811,re=37812,Ho=37813,Go=37814,Vo=37815,Wo=37816,Xo=37817,qo=37818,Yo=37819,Zo=37820,Jo=37821,oe=36492,$o=36494,Be=36495,De=36283,Le=36284,Pe=36285,Fe=36286;var lt=2300,Xe=2301;var ct=0,ke=1,ve=2;var hh=3201;var uh=0,dh=1,F="",u="srgb",m="srgb-linear",Ko="linear",fi="srgb";var fh=512,ph=513,mh=514,Qo=515,gh=516,_h=517,xh=518,vh=519;var jo="300 es",tl=2000;class _s{addEventListener(ut,ft){if(this._listeners===void 0)this._listeners={};let pt=this._listeners;if(pt[ut]===void 0)pt[ut]=[];if(pt[ut].indexOf(ft)===-1)pt[ut].push(ft)}hasEventListener(ut,ft){let pt=this._listeners;if(pt===void 0)return!1;return pt[ut]!==void 0&&pt[ut].indexOf(ft)!==-1}removeEventListener(ut,ft){let pt=this._listeners;if(pt===void 0)return;let mt=pt[ut];if(mt!==void 0){let gt=mt.indexOf(ft);if(gt!==-1)mt.splice(gt,1)}}dispatchEvent(ut){let ft=this._listeners;if(ft===void 0)return;let pt=ft[ut.type];if(pt!==void 0){ut.target=this;let mt=pt.slice(0);for(let gt=0,_t=mt.length;gt<_t;gt++)mt[gt].call(this,ut);ut.target=null}}}var Ei=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kl=1234567,vr=Math.PI/180,ws=180/Math.PI;function ki(){let ut=Math.random()*4294967295|0,ft=Math.random()*4294967295|0,pt=Math.random()*4294967295|0,mt=Math.random()*4294967295|0;return(Ei[ut&255]+Ei[ut>>8&255]+Ei[ut>>16&255]+Ei[ut>>24&255]+"-"+Ei[ft&255]+Ei[ft>>8&255]+"-"+Ei[ft>>16&15|64]+Ei[ft>>24&255]+"-"+Ei[pt&63|128]+Ei[pt>>8&255]+"-"+Ei[pt>>16&255]+Ei[pt>>24&255]+Ei[mt&255]+Ei[mt>>8&255]+Ei[mt>>16&255]+Ei[mt>>24&255]).toLowerCase()}function jn(ut,ft,pt){return Math.max(ft,Math.min(pt,ut))}function el(ut,ft){return(ut%ft+ft)%ft}function bu(ut,ft,pt,mt,gt){return mt+(ut-ft)*(gt-mt)/(pt-ft)}function Eu(ut,ft,pt){if(ut!==ft)return(pt-ut)/(ft-ut);else return 0}function yr(ut,ft,pt){return(1-pt)*ut+pt*ft}function Tu(ut,ft,pt,mt){return yr(ut,ft,1-Math.exp(-pt*mt))}function Au(ut,ft=1){return ft-Math.abs(el(ut,ft*2)-ft)}function wu(ut,ft,pt){if(ut<=ft)return 0;if(ut>=pt)return 1;return ut=(ut-ft)/(pt-ft),ut*ut*(3-2*ut)}function Ru(ut,ft,pt){if(ut<=ft)return 0;if(ut>=pt)return 1;return ut=(ut-ft)/(pt-ft),ut*ut*ut*(ut*(ut*6-15)+10)}function Cu(ut,ft){return ut+Math.floor(Math.random()*(ft-ut+1))}function Iu(ut,ft){return ut+Math.random()*(ft-ut)}function Pu(ut){return ut*(0.5-Math.random())}function Lu(ut){if(ut!==void 0)kl=ut;let ft=kl+=1831565813;return ft=Math.imul(ft^ft>>>15,ft|1),ft^=ft+Math.imul(ft^ft>>>7,ft|61),((ft^ft>>>14)>>>0)/4294967296}function Du(ut){return ut*vr}function Uu(ut){return ut*ws}function Nu(ut){return(ut&ut-1)===0&&ut!==0}function Fu(ut){return Math.pow(2,Math.ceil(Math.log(ut)/Math.LN2))}function Ou(ut){return Math.pow(2,Math.floor(Math.log(ut)/Math.LN2))}function Bu(ut,ft,pt,mt,gt){let{cos:_t,sin:xt}=Math,vt=_t(pt/2),yt=xt(pt/2),Mt=_t((ft+mt)/2),St=xt((ft+mt)/2),bt=_t((ft-mt)/2),Et=xt((ft-mt)/2),At=_t((mt-ft)/2),Ct=xt((mt-ft)/2);switch(gt){case"XYX":ut.set(vt*St,yt*bt,yt*Et,vt*Mt);break;case"YZY":ut.set(yt*Et,vt*St,yt*bt,vt*Mt);break;case"ZXZ":ut.set(yt*bt,yt*Et,vt*St,vt*Mt);break;case"XZX":ut.set(vt*St,yt*Ct,yt*At,vt*Mt);break;case"YXY":ut.set(yt*At,vt*St,yt*Ct,vt*Mt);break;case"ZYZ":ut.set(yt*Ct,yt*At,vt*St,vt*Mt);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+gt)}}function Xi(ut,ft){switch(ft.constructor){case Float32Array:return ut;case Uint32Array:return ut/4294967295;case Uint16Array:return ut/65535;case Uint8Array:return ut/255;case Int32Array:return Math.max(ut/2147483647,-1);case Int16Array:return Math.max(ut/32767,-1);case Int8Array:return Math.max(ut/127,-1);default:throw Error("Invalid component type.")}}function ai(ut,ft){switch(ft.constructor){case Float32Array:return ut;case Uint32Array:return Math.round(ut*4294967295);case Uint16Array:return Math.round(ut*65535);case Uint8Array:return Math.round(ut*255);case Int32Array:return Math.round(ut*2147483647);case Int16Array:return Math.round(ut*32767);case Int8Array:return Math.round(ut*127);default:throw Error("Invalid component type.")}}var dt={DEG2RAD:vr,RAD2DEG:ws,generateUUID:ki,clamp:jn,euclideanModulo:el,mapLinear:bu,inverseLerp:Eu,lerp:yr,damp:Tu,pingpong:Au,smoothstep:wu,smootherstep:Ru,randInt:Cu,randFloat:Iu,randFloatSpread:Pu,seededRandom:Lu,degToRad:Du,radToDeg:Uu,isPowerOfTwo:Nu,ceilPowerOfTwo:Fu,floorPowerOfTwo:Ou,setQuaternionFromProperEuler:Bu,normalize:ai,denormalize:Xi};class t{constructor(ut=0,ft=0){t.prototype.isVector2=!0,this.x=ut,this.y=ft}get width(){return this.x}set width(ut){this.x=ut}get height(){return this.y}set height(ut){this.y=ut}set(ut,ft){return this.x=ut,this.y=ft,this}setScalar(ut){return this.x=ut,this.y=ut,this}setX(ut){return this.x=ut,this}setY(ut){return this.y=ut,this}setComponent(ut,ft){switch(ut){case 0:this.x=ft;break;case 1:this.y=ft;break;default:throw Error("index is out of range: "+ut)}return this}getComponent(ut){switch(ut){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+ut)}}clone(){return new this.constructor(this.x,this.y)}copy(ut){return this.x=ut.x,this.y=ut.y,this}add(ut){return this.x+=ut.x,this.y+=ut.y,this}addScalar(ut){return this.x+=ut,this.y+=ut,this}addVectors(ut,ft){return this.x=ut.x+ft.x,this.y=ut.y+ft.y,this}addScaledVector(ut,ft){return this.x+=ut.x*ft,this.y+=ut.y*ft,this}sub(ut){return this.x-=ut.x,this.y-=ut.y,this}subScalar(ut){return this.x-=ut,this.y-=ut,this}subVectors(ut,ft){return this.x=ut.x-ft.x,this.y=ut.y-ft.y,this}multiply(ut){return this.x*=ut.x,this.y*=ut.y,this}multiplyScalar(ut){return this.x*=ut,this.y*=ut,this}divide(ut){return this.x/=ut.x,this.y/=ut.y,this}divideScalar(ut){return this.multiplyScalar(1/ut)}applyMatrix3(ut){let ft=this.x,pt=this.y,mt=ut.elements;return this.x=mt[0]*ft+mt[3]*pt+mt[6],this.y=mt[1]*ft+mt[4]*pt+mt[7],this}min(ut){return this.x=Math.min(this.x,ut.x),this.y=Math.min(this.y,ut.y),this}max(ut){return this.x=Math.max(this.x,ut.x),this.y=Math.max(this.y,ut.y),this}clamp(ut,ft){return this.x=jn(this.x,ut.x,ft.x),this.y=jn(this.y,ut.y,ft.y),this}clampScalar(ut,ft){return this.x=jn(this.x,ut,ft),this.y=jn(this.y,ut,ft),this}clampLength(ut,ft){let pt=this.length();return this.divideScalar(pt||1).multiplyScalar(jn(pt,ut,ft))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(ut){return this.x*ut.x+this.y*ut.y}cross(ut){return this.x*ut.y-this.y*ut.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(ut){let ft=Math.sqrt(this.lengthSq()*ut.lengthSq());if(ft===0)return Math.PI/2;let pt=this.dot(ut)/ft;return Math.acos(jn(pt,-1,1))}distanceTo(ut){return Math.sqrt(this.distanceToSquared(ut))}distanceToSquared(ut){let ft=this.x-ut.x,pt=this.y-ut.y;return ft*ft+pt*pt}manhattanDistanceTo(ut){return Math.abs(this.x-ut.x)+Math.abs(this.y-ut.y)}setLength(ut){return this.normalize().multiplyScalar(ut)}lerp(ut,ft){return this.x+=(ut.x-this.x)*ft,this.y+=(ut.y-this.y)*ft,this}lerpVectors(ut,ft,pt){return this.x=ut.x+(ft.x-ut.x)*pt,this.y=ut.y+(ft.y-ut.y)*pt,this}equals(ut){return ut.x===this.x&&ut.y===this.y}fromArray(ut,ft=0){return this.x=ut[ft],this.y=ut[ft+1],this}toArray(ut=[],ft=0){return ut[ft]=this.x,ut[ft+1]=this.y,ut}fromBufferAttribute(ut,ft){return this.x=ut.getX(ft),this.y=ut.getY(ft),this}rotateAround(ut,ft){let pt=Math.cos(ft),mt=Math.sin(ft),gt=this.x-ut.x,_t=this.y-ut.y;return this.x=gt*pt-_t*mt+ut.x,this.y=gt*mt+_t*pt+ut.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class L{constructor(ut=0,ft=0,pt=0,mt=1){this.isQuaternion=!0,this._x=ut,this._y=ft,this._z=pt,this._w=mt}static slerpFlat(ut,ft,pt,mt,gt,_t,xt){let vt=pt[mt+0],yt=pt[mt+1],Mt=pt[mt+2],St=pt[mt+3],bt=gt[_t+0],Et=gt[_t+1],At=gt[_t+2],Ct=gt[_t+3];if(xt===0){ut[ft+0]=vt,ut[ft+1]=yt,ut[ft+2]=Mt,ut[ft+3]=St;return}if(xt===1){ut[ft+0]=bt,ut[ft+1]=Et,ut[ft+2]=At,ut[ft+3]=Ct;return}if(St!==Ct||vt!==bt||yt!==Et||Mt!==At){let It=1-xt,Tt=vt*bt+yt*Et+Mt*At+St*Ct,wt=Tt>=0?1:-1,Bt=1-Tt*Tt;if(Bt>Number.EPSILON){let Ft=Math.sqrt(Bt),Vt=Math.atan2(Ft,Tt*wt);It=Math.sin(It*Vt)/Ft,xt=Math.sin(xt*Vt)/Ft}let Lt=xt*wt;if(vt=vt*It+bt*Lt,yt=yt*It+Et*Lt,Mt=Mt*It+At*Lt,St=St*It+Ct*Lt,It===1-xt){let Ft=1/Math.sqrt(vt*vt+yt*yt+Mt*Mt+St*St);vt*=Ft,yt*=Ft,Mt*=Ft,St*=Ft}}ut[ft]=vt,ut[ft+1]=yt,ut[ft+2]=Mt,ut[ft+3]=St}static multiplyQuaternionsFlat(ut,ft,pt,mt,gt,_t){let xt=pt[mt],vt=pt[mt+1],yt=pt[mt+2],Mt=pt[mt+3],St=gt[_t],bt=gt[_t+1],Et=gt[_t+2],At=gt[_t+3];return ut[ft]=xt*At+Mt*St+vt*Et-yt*bt,ut[ft+1]=vt*At+Mt*bt+yt*St-xt*Et,ut[ft+2]=yt*At+Mt*Et+xt*bt-vt*St,ut[ft+3]=Mt*At-xt*St-vt*bt-yt*Et,ut}get x(){return this._x}set x(ut){this._x=ut,this._onChangeCallback()}get y(){return this._y}set y(ut){this._y=ut,this._onChangeCallback()}get z(){return this._z}set z(ut){this._z=ut,this._onChangeCallback()}get w(){return this._w}set w(ut){this._w=ut,this._onChangeCallback()}set(ut,ft,pt,mt){return this._x=ut,this._y=ft,this._z=pt,this._w=mt,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(ut){return this._x=ut.x,this._y=ut.y,this._z=ut.z,this._w=ut.w,this._onChangeCallback(),this}setFromEuler(ut,ft=!0){let{_x:pt,_y:mt,_z:gt,_order:_t}=ut,{cos:xt,sin:vt}=Math,yt=xt(pt/2),Mt=xt(mt/2),St=xt(gt/2),bt=vt(pt/2),Et=vt(mt/2),At=vt(gt/2);switch(_t){case"XYZ":this._x=bt*Mt*St+yt*Et*At,this._y=yt*Et*St-bt*Mt*At,this._z=yt*Mt*At+bt*Et*St,this._w=yt*Mt*St-bt*Et*At;break;case"YXZ":this._x=bt*Mt*St+yt*Et*At,this._y=yt*Et*St-bt*Mt*At,this._z=yt*Mt*At-bt*Et*St,this._w=yt*Mt*St+bt*Et*At;break;case"ZXY":this._x=bt*Mt*St-yt*Et*At,this._y=yt*Et*St+bt*Mt*At,this._z=yt*Mt*At+bt*Et*St,this._w=yt*Mt*St-bt*Et*At;break;case"ZYX":this._x=bt*Mt*St-yt*Et*At,this._y=yt*Et*St+bt*Mt*At,this._z=yt*Mt*At-bt*Et*St,this._w=yt*Mt*St+bt*Et*At;break;case"YZX":this._x=bt*Mt*St+yt*Et*At,this._y=yt*Et*St+bt*Mt*At,this._z=yt*Mt*At-bt*Et*St,this._w=yt*Mt*St-bt*Et*At;break;case"XZY":this._x=bt*Mt*St-yt*Et*At,this._y=yt*Et*St-bt*Mt*At,this._z=yt*Mt*At+bt*Et*St,this._w=yt*Mt*St+bt*Et*At;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+_t)}if(ft===!0)this._onChangeCallback();return this}setFromAxisAngle(ut,ft){let pt=ft/2,mt=Math.sin(pt);return this._x=ut.x*mt,this._y=ut.y*mt,this._z=ut.z*mt,this._w=Math.cos(pt),this._onChangeCallback(),this}setFromRotationMatrix(ut){let ft=ut.elements,pt=ft[0],mt=ft[4],gt=ft[8],_t=ft[1],xt=ft[5],vt=ft[9],yt=ft[2],Mt=ft[6],St=ft[10],bt=pt+xt+St;if(bt>0){let Et=0.5/Math.sqrt(bt+1);this._w=0.25/Et,this._x=(Mt-vt)*Et,this._y=(gt-yt)*Et,this._z=(_t-mt)*Et}else if(pt>xt&&pt>St){let Et=2*Math.sqrt(1+pt-xt-St);this._w=(Mt-vt)/Et,this._x=0.25*Et,this._y=(mt+_t)/Et,this._z=(gt+yt)/Et}else if(xt>St){let Et=2*Math.sqrt(1+xt-pt-St);this._w=(gt-yt)/Et,this._x=(mt+_t)/Et,this._y=0.25*Et,this._z=(vt+Mt)/Et}else{let Et=2*Math.sqrt(1+St-pt-xt);this._w=(_t-mt)/Et,this._x=(gt+yt)/Et,this._y=(vt+Mt)/Et,this._z=0.25*Et}return this._onChangeCallback(),this}setFromUnitVectors(ut,ft){let pt=ut.dot(ft)+1;if(pt<0.00000001)if(pt=0,Math.abs(ut.x)>Math.abs(ut.z))this._x=-ut.y,this._y=ut.x,this._z=0,this._w=pt;else this._x=0,this._y=-ut.z,this._z=ut.y,this._w=pt;else this._x=ut.y*ft.z-ut.z*ft.y,this._y=ut.z*ft.x-ut.x*ft.z,this._z=ut.x*ft.y-ut.y*ft.x,this._w=pt;return this.normalize()}angleTo(ut){return 2*Math.acos(Math.abs(jn(this.dot(ut),-1,1)))}rotateTowards(ut,ft){let pt=this.angleTo(ut);if(pt===0)return this;let mt=Math.min(1,ft/pt);return this.slerp(ut,mt),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(ut){return this._x*ut._x+this._y*ut._y+this._z*ut._z+this._w*ut._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let ut=this.length();if(ut===0)this._x=0,this._y=0,this._z=0,this._w=1;else ut=1/ut,this._x=this._x*ut,this._y=this._y*ut,this._z=this._z*ut,this._w=this._w*ut;return this._onChangeCallback(),this}multiply(ut){return this.multiplyQuaternions(this,ut)}premultiply(ut){return this.multiplyQuaternions(ut,this)}multiplyQuaternions(ut,ft){let{_x:pt,_y:mt,_z:gt,_w:_t}=ut,{_x:xt,_y:vt,_z:yt,_w:Mt}=ft;return this._x=pt*Mt+_t*xt+mt*yt-gt*vt,this._y=mt*Mt+_t*vt+gt*xt-pt*yt,this._z=gt*Mt+_t*yt+pt*vt-mt*xt,this._w=_t*Mt-pt*xt-mt*vt-gt*yt,this._onChangeCallback(),this}slerp(ut,ft){if(ft===0)return this;if(ft===1)return this.copy(ut);let pt=this._x,mt=this._y,gt=this._z,_t=this._w,xt=_t*ut._w+pt*ut._x+mt*ut._y+gt*ut._z;if(xt<0)this._w=-ut._w,this._x=-ut._x,this._y=-ut._y,this._z=-ut._z,xt=-xt;else this.copy(ut);if(xt>=1)return this._w=_t,this._x=pt,this._y=mt,this._z=gt,this;let vt=1-xt*xt;if(vt<=Number.EPSILON){let Et=1-ft;return this._w=Et*_t+ft*this._w,this._x=Et*pt+ft*this._x,this._y=Et*mt+ft*this._y,this._z=Et*gt+ft*this._z,this.normalize(),this}let yt=Math.sqrt(vt),Mt=Math.atan2(yt,xt),St=Math.sin((1-ft)*Mt)/yt,bt=Math.sin(ft*Mt)/yt;return this._w=_t*St+this._w*bt,this._x=pt*St+this._x*bt,this._y=mt*St+this._y*bt,this._z=gt*St+this._z*bt,this._onChangeCallback(),this}slerpQuaternions(ut,ft,pt){return this.copy(ut).slerp(ft,pt)}random(){let ut=2*Math.PI*Math.random(),ft=2*Math.PI*Math.random(),pt=Math.random(),mt=Math.sqrt(1-pt),gt=Math.sqrt(pt);return this.set(mt*Math.sin(ut),mt*Math.cos(ut),gt*Math.sin(ft),gt*Math.cos(ft))}equals(ut){return ut._x===this._x&&ut._y===this._y&&ut._z===this._z&&ut._w===this._w}fromArray(ut,ft=0){return this._x=ut[ft],this._y=ut[ft+1],this._z=ut[ft+2],this._w=ut[ft+3],this._onChangeCallback(),this}toArray(ut=[],ft=0){return ut[ft]=this._x,ut[ft+1]=this._y,ut[ft+2]=this._z,ut[ft+3]=this._w,ut}fromBufferAttribute(ut,ft){return this._x=ut.getX(ft),this._y=ut.getY(ft),this._z=ut.getZ(ft),this._w=ut.getW(ft),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(ut){return this._onChangeCallback=ut,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class e{constructor(ut=0,ft=0,pt=0){e.prototype.isVector3=!0,this.x=ut,this.y=ft,this.z=pt}set(ut,ft,pt){if(pt===void 0)pt=this.z;return this.x=ut,this.y=ft,this.z=pt,this}setScalar(ut){return this.x=ut,this.y=ut,this.z=ut,this}setX(ut){return this.x=ut,this}setY(ut){return this.y=ut,this}setZ(ut){return this.z=ut,this}setComponent(ut,ft){switch(ut){case 0:this.x=ft;break;case 1:this.y=ft;break;case 2:this.z=ft;break;default:throw Error("index is out of range: "+ut)}return this}getComponent(ut){switch(ut){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+ut)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(ut){return this.x=ut.x,this.y=ut.y,this.z=ut.z,this}add(ut){return this.x+=ut.x,this.y+=ut.y,this.z+=ut.z,this}addScalar(ut){return this.x+=ut,this.y+=ut,this.z+=ut,this}addVectors(ut,ft){return this.x=ut.x+ft.x,this.y=ut.y+ft.y,this.z=ut.z+ft.z,this}addScaledVector(ut,ft){return this.x+=ut.x*ft,this.y+=ut.y*ft,this.z+=ut.z*ft,this}sub(ut){return this.x-=ut.x,this.y-=ut.y,this.z-=ut.z,this}subScalar(ut){return this.x-=ut,this.y-=ut,this.z-=ut,this}subVectors(ut,ft){return this.x=ut.x-ft.x,this.y=ut.y-ft.y,this.z=ut.z-ft.z,this}multiply(ut){return this.x*=ut.x,this.y*=ut.y,this.z*=ut.z,this}multiplyScalar(ut){return this.x*=ut,this.y*=ut,this.z*=ut,this}multiplyVectors(ut,ft){return this.x=ut.x*ft.x,this.y=ut.y*ft.y,this.z=ut.z*ft.z,this}applyEuler(ut){return this.applyQuaternion(Hl.setFromEuler(ut))}applyAxisAngle(ut,ft){return this.applyQuaternion(Hl.setFromAxisAngle(ut,ft))}applyMatrix3(ut){let ft=this.x,pt=this.y,mt=this.z,gt=ut.elements;return this.x=gt[0]*ft+gt[3]*pt+gt[6]*mt,this.y=gt[1]*ft+gt[4]*pt+gt[7]*mt,this.z=gt[2]*ft+gt[5]*pt+gt[8]*mt,this}applyNormalMatrix(ut){return this.applyMatrix3(ut).normalize()}applyMatrix4(ut){let ft=this.x,pt=this.y,mt=this.z,gt=ut.elements,_t=1/(gt[3]*ft+gt[7]*pt+gt[11]*mt+gt[15]);return this.x=(gt[0]*ft+gt[4]*pt+gt[8]*mt+gt[12])*_t,this.y=(gt[1]*ft+gt[5]*pt+gt[9]*mt+gt[13])*_t,this.z=(gt[2]*ft+gt[6]*pt+gt[10]*mt+gt[14])*_t,this}applyQuaternion(ut){let ft=this.x,pt=this.y,mt=this.z,{x:gt,y:_t,z:xt,w:vt}=ut,yt=2*(_t*mt-xt*pt),Mt=2*(xt*ft-gt*mt),St=2*(gt*pt-_t*ft);return this.x=ft+vt*yt+_t*St-xt*Mt,this.y=pt+vt*Mt+xt*yt-gt*St,this.z=mt+vt*St+gt*Mt-_t*yt,this}project(ut){return this.applyMatrix4(ut.matrixWorldInverse).applyMatrix4(ut.projectionMatrix)}unproject(ut){return this.applyMatrix4(ut.projectionMatrixInverse).applyMatrix4(ut.matrixWorld)}transformDirection(ut){let ft=this.x,pt=this.y,mt=this.z,gt=ut.elements;return this.x=gt[0]*ft+gt[4]*pt+gt[8]*mt,this.y=gt[1]*ft+gt[5]*pt+gt[9]*mt,this.z=gt[2]*ft+gt[6]*pt+gt[10]*mt,this.normalize()}divide(ut){return this.x/=ut.x,this.y/=ut.y,this.z/=ut.z,this}divideScalar(ut){return this.multiplyScalar(1/ut)}min(ut){return this.x=Math.min(this.x,ut.x),this.y=Math.min(this.y,ut.y),this.z=Math.min(this.z,ut.z),this}max(ut){return this.x=Math.max(this.x,ut.x),this.y=Math.max(this.y,ut.y),this.z=Math.max(this.z,ut.z),this}clamp(ut,ft){return this.x=jn(this.x,ut.x,ft.x),this.y=jn(this.y,ut.y,ft.y),this.z=jn(this.z,ut.z,ft.z),this}clampScalar(ut,ft){return this.x=jn(this.x,ut,ft),this.y=jn(this.y,ut,ft),this.z=jn(this.z,ut,ft),this}clampLength(ut,ft){let pt=this.length();return this.divideScalar(pt||1).multiplyScalar(jn(pt,ut,ft))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(ut){return this.x*ut.x+this.y*ut.y+this.z*ut.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(ut){return this.normalize().multiplyScalar(ut)}lerp(ut,ft){return this.x+=(ut.x-this.x)*ft,this.y+=(ut.y-this.y)*ft,this.z+=(ut.z-this.z)*ft,this}lerpVectors(ut,ft,pt){return this.x=ut.x+(ft.x-ut.x)*pt,this.y=ut.y+(ft.y-ut.y)*pt,this.z=ut.z+(ft.z-ut.z)*pt,this}cross(ut){return this.crossVectors(this,ut)}crossVectors(ut,ft){let{x:pt,y:mt,z:gt}=ut,{x:_t,y:xt,z:vt}=ft;return this.x=mt*vt-gt*xt,this.y=gt*_t-pt*vt,this.z=pt*xt-mt*_t,this}projectOnVector(ut){let ft=ut.lengthSq();if(ft===0)return this.set(0,0,0);let pt=ut.dot(this)/ft;return this.copy(ut).multiplyScalar(pt)}projectOnPlane(ut){return Wa.copy(this).projectOnVector(ut),this.sub(Wa)}reflect(ut){return this.sub(Wa.copy(ut).multiplyScalar(2*this.dot(ut)))}angleTo(ut){let ft=Math.sqrt(this.lengthSq()*ut.lengthSq());if(ft===0)return Math.PI/2;let pt=this.dot(ut)/ft;return Math.acos(jn(pt,-1,1))}distanceTo(ut){return Math.sqrt(this.distanceToSquared(ut))}distanceToSquared(ut){let ft=this.x-ut.x,pt=this.y-ut.y,mt=this.z-ut.z;return ft*ft+pt*pt+mt*mt}manhattanDistanceTo(ut){return Math.abs(this.x-ut.x)+Math.abs(this.y-ut.y)+Math.abs(this.z-ut.z)}setFromSpherical(ut){return this.setFromSphericalCoords(ut.radius,ut.phi,ut.theta)}setFromSphericalCoords(ut,ft,pt){let mt=Math.sin(ft)*ut;return this.x=mt*Math.sin(pt),this.y=Math.cos(ft)*ut,this.z=mt*Math.cos(pt),this}setFromCylindrical(ut){return this.setFromCylindricalCoords(ut.radius,ut.theta,ut.y)}setFromCylindricalCoords(ut,ft,pt){return this.x=ut*Math.sin(ft),this.y=pt,this.z=ut*Math.cos(ft),this}setFromMatrixPosition(ut){let ft=ut.elements;return this.x=ft[12],this.y=ft[13],this.z=ft[14],this}setFromMatrixScale(ut){let ft=this.setFromMatrixColumn(ut,0).length(),pt=this.setFromMatrixColumn(ut,1).length(),mt=this.setFromMatrixColumn(ut,2).length();return this.x=ft,this.y=pt,this.z=mt,this}setFromMatrixColumn(ut,ft){return this.fromArray(ut.elements,ft*4)}setFromMatrix3Column(ut,ft){return this.fromArray(ut.elements,ft*3)}setFromEuler(ut){return this.x=ut._x,this.y=ut._y,this.z=ut._z,this}setFromColor(ut){return this.x=ut.r,this.y=ut.g,this.z=ut.b,this}equals(ut){return ut.x===this.x&&ut.y===this.y&&ut.z===this.z}fromArray(ut,ft=0){return this.x=ut[ft],this.y=ut[ft+1],this.z=ut[ft+2],this}toArray(ut=[],ft=0){return ut[ft]=this.x,ut[ft+1]=this.y,ut[ft+2]=this.z,ut}fromBufferAttribute(ut,ft){return this.x=ut.getX(ft),this.y=ut.getY(ft),this.z=ut.getZ(ft),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let ut=Math.random()*Math.PI*2,ft=Math.random()*2-1,pt=Math.sqrt(1-ft*ft);return this.x=pt*Math.cos(ut),this.y=ft,this.z=pt*Math.sin(ut),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Wa=new e,Hl=new L;class Kn{constructor(ut,ft,pt,mt,gt,_t,xt,vt,yt){if(Kn.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],ut!==void 0)this.set(ut,ft,pt,mt,gt,_t,xt,vt,yt)}set(ut,ft,pt,mt,gt,_t,xt,vt,yt){let Mt=this.elements;return Mt[0]=ut,Mt[1]=mt,Mt[2]=xt,Mt[3]=ft,Mt[4]=gt,Mt[5]=vt,Mt[6]=pt,Mt[7]=_t,Mt[8]=yt,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(ut){let ft=this.elements,pt=ut.elements;return ft[0]=pt[0],ft[1]=pt[1],ft[2]=pt[2],ft[3]=pt[3],ft[4]=pt[4],ft[5]=pt[5],ft[6]=pt[6],ft[7]=pt[7],ft[8]=pt[8],this}extractBasis(ut,ft,pt){return ut.setFromMatrix3Column(this,0),ft.setFromMatrix3Column(this,1),pt.setFromMatrix3Column(this,2),this}setFromMatrix4(ut){let ft=ut.elements;return this.set(ft[0],ft[4],ft[8],ft[1],ft[5],ft[9],ft[2],ft[6],ft[10]),this}multiply(ut){return this.multiplyMatrices(this,ut)}premultiply(ut){return this.multiplyMatrices(ut,this)}multiplyMatrices(ut,ft){let pt=ut.elements,mt=ft.elements,gt=this.elements,_t=pt[0],xt=pt[3],vt=pt[6],yt=pt[1],Mt=pt[4],St=pt[7],bt=pt[2],Et=pt[5],At=pt[8],Ct=mt[0],It=mt[3],Tt=mt[6],wt=mt[1],Bt=mt[4],Lt=mt[7],Ft=mt[2],Vt=mt[5],zt=mt[8];return gt[0]=_t*Ct+xt*wt+vt*Ft,gt[3]=_t*It+xt*Bt+vt*Vt,gt[6]=_t*Tt+xt*Lt+vt*zt,gt[1]=yt*Ct+Mt*wt+St*Ft,gt[4]=yt*It+Mt*Bt+St*Vt,gt[7]=yt*Tt+Mt*Lt+St*zt,gt[2]=bt*Ct+Et*wt+At*Ft,gt[5]=bt*It+Et*Bt+At*Vt,gt[8]=bt*Tt+Et*Lt+At*zt,this}multiplyScalar(ut){let ft=this.elements;return ft[0]*=ut,ft[3]*=ut,ft[6]*=ut,ft[1]*=ut,ft[4]*=ut,ft[7]*=ut,ft[2]*=ut,ft[5]*=ut,ft[8]*=ut,this}determinant(){let ut=this.elements,ft=ut[0],pt=ut[1],mt=ut[2],gt=ut[3],_t=ut[4],xt=ut[5],vt=ut[6],yt=ut[7],Mt=ut[8];return ft*_t*Mt-ft*xt*yt-pt*gt*Mt+pt*xt*vt+mt*gt*yt-mt*_t*vt}invert(){let ut=this.elements,ft=ut[0],pt=ut[1],mt=ut[2],gt=ut[3],_t=ut[4],xt=ut[5],vt=ut[6],yt=ut[7],Mt=ut[8],St=Mt*_t-xt*yt,bt=xt*vt-Mt*gt,Et=yt*gt-_t*vt,At=ft*St+pt*bt+mt*Et;if(At===0)return this.set(0,0,0,0,0,0,0,0,0);let Ct=1/At;return ut[0]=St*Ct,ut[1]=(mt*yt-Mt*pt)*Ct,ut[2]=(xt*pt-mt*_t)*Ct,ut[3]=bt*Ct,ut[4]=(Mt*ft-mt*vt)*Ct,ut[5]=(mt*gt-xt*ft)*Ct,ut[6]=Et*Ct,ut[7]=(pt*vt-yt*ft)*Ct,ut[8]=(_t*ft-pt*gt)*Ct,this}transpose(){let ut,ft=this.elements;return ut=ft[1],ft[1]=ft[3],ft[3]=ut,ut=ft[2],ft[2]=ft[6],ft[6]=ut,ut=ft[5],ft[5]=ft[7],ft[7]=ut,this}getNormalMatrix(ut){return this.setFromMatrix4(ut).invert().transpose()}transposeIntoArray(ut){let ft=this.elements;return ut[0]=ft[0],ut[1]=ft[3],ut[2]=ft[6],ut[3]=ft[1],ut[4]=ft[4],ut[5]=ft[7],ut[6]=ft[2],ut[7]=ft[5],ut[8]=ft[8],this}setUvTransform(ut,ft,pt,mt,gt,_t,xt){let vt=Math.cos(gt),yt=Math.sin(gt);return this.set(pt*vt,pt*yt,-pt*(vt*_t+yt*xt)+_t+ut,-mt*yt,mt*vt,-mt*(-yt*_t+vt*xt)+xt+ft,0,0,1),this}scale(ut,ft){return this.premultiply(Xa.makeScale(ut,ft)),this}rotate(ut){return this.premultiply(Xa.makeRotation(-ut)),this}translate(ut,ft){return this.premultiply(Xa.makeTranslation(ut,ft)),this}makeTranslation(ut,ft){if(ut.isVector2)this.set(1,0,ut.x,0,1,ut.y,0,0,1);else this.set(1,0,ut,0,1,ft,0,0,1);return this}makeRotation(ut){let ft=Math.cos(ut),pt=Math.sin(ut);return this.set(ft,-pt,0,pt,ft,0,0,0,1),this}makeScale(ut,ft){return this.set(ut,0,0,0,ft,0,0,0,1),this}equals(ut){let ft=this.elements,pt=ut.elements;for(let mt=0;mt<9;mt++)if(ft[mt]!==pt[mt])return!1;return!0}fromArray(ut,ft=0){for(let pt=0;pt<9;pt++)this.elements[pt]=ut[pt+ft];return this}toArray(ut=[],ft=0){let pt=this.elements;return ut[ft]=pt[0],ut[ft+1]=pt[1],ut[ft+2]=pt[2],ut[ft+3]=pt[3],ut[ft+4]=pt[4],ut[ft+5]=pt[5],ut[ft+6]=pt[6],ut[ft+7]=pt[7],ut[ft+8]=pt[8],ut}clone(){return new this.constructor().fromArray(this.elements)}}var Xa=new Kn;function nl(ut){for(let ft=ut.length-1;ft>=0;--ft)if(ut[ft]>=65535)return!0;return!1}function Qs(ut){return document.createElementNS("http://www.w3.org/1999/xhtml",ut)}function yh(){let ut=Qs("canvas");return ut.style.display="block",ut}var Gl={};function js(ut){if(ut in Gl)return;Gl[ut]=!0,console.warn(ut)}function Mh(ut,ft,pt){return new Promise(function(mt,gt){function _t(){switch(ut.clientWaitSync(ft,ut.SYNC_FLUSH_COMMANDS_BIT,0)){case ut.WAIT_FAILED:gt();break;case ut.TIMEOUT_EXPIRED:setTimeout(_t,pt);break;default:mt()}}setTimeout(_t,pt)})}var Vl=new Kn().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Wl=new Kn().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function zu(){let ut={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(gt,_t,xt){if(this.enabled===!1||_t===xt||!_t||!xt)return gt;if(this.spaces[_t].transfer==="srgb")gt.r=os(gt.r),gt.g=os(gt.g),gt.b=os(gt.b);if(this.spaces[_t].primaries!==this.spaces[xt].primaries)gt.applyMatrix3(this.spaces[_t].toXYZ),gt.applyMatrix3(this.spaces[xt].fromXYZ);if(this.spaces[xt].transfer==="srgb")gt.r=Ks(gt.r),gt.g=Ks(gt.g),gt.b=Ks(gt.b);return gt},workingToColorSpace:function(gt,_t){return this.convert(gt,this.workingColorSpace,_t)},colorSpaceToWorking:function(gt,_t){return this.convert(gt,_t,this.workingColorSpace)},getPrimaries:function(gt){return this.spaces[gt].primaries},getTransfer:function(gt){if(gt==="")return"linear";return this.spaces[gt].transfer},getToneMappingMode:function(gt){return this.spaces[gt].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(gt,_t=this.workingColorSpace){return gt.fromArray(this.spaces[_t].luminanceCoefficients)},define:function(gt){Object.assign(this.spaces,gt)},_getMatrix:function(gt,_t,xt){return gt.copy(this.spaces[_t].toXYZ).multiply(this.spaces[xt].fromXYZ)},_getDrawingBufferColorSpace:function(gt){return this.spaces[gt].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(gt=this.workingColorSpace){return this.spaces[gt].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(gt,_t){return js("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),ut.workingToColorSpace(gt,_t)},toWorkingColorSpace:function(gt,_t){return js("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),ut.colorSpaceToWorking(gt,_t)}},ft=[0.64,0.33,0.3,0.6,0.15,0.06],pt=[0.2126,0.7152,0.0722],mt=[0.3127,0.329];return ut.define({["srgb-linear"]:{primaries:ft,whitePoint:mt,transfer:"linear",toXYZ:Vl,fromXYZ:Wl,luminanceCoefficients:pt,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:ft,whitePoint:mt,transfer:"srgb",toXYZ:Vl,fromXYZ:Wl,luminanceCoefficients:pt,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),ut}var o=zu();function os(ut){return ut<0.04045?ut*0.0773993808:Math.pow(ut*0.9478672986+0.0521327014,2.4)}function Ks(ut){return ut<0.0031308?ut*12.92:1.055*Math.pow(ut,0.41666)-0.055}var Os;class il{static getDataURL(ut,ft="image/png"){if(/^data:/i.test(ut.src))return ut.src;if(typeof HTMLCanvasElement>"u")return ut.src;let pt;if(ut instanceof HTMLCanvasElement)pt=ut;else{if(Os===void 0)Os=Qs("canvas");Os.width=ut.width,Os.height=ut.height;let mt=Os.getContext("2d");if(ut instanceof ImageData)mt.putImageData(ut,0,0);else mt.drawImage(ut,0,0,ut.width,ut.height);pt=Os}return pt.toDataURL(ft)}static sRGBToLinear(ut){if(typeof HTMLImageElement<"u"&&ut instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&ut instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&ut instanceof ImageBitmap){let ft=Qs("canvas");ft.width=ut.width,ft.height=ut.height;let pt=ft.getContext("2d");pt.drawImage(ut,0,0,ut.width,ut.height);let mt=pt.getImageData(0,0,ut.width,ut.height),gt=mt.data;for(let _t=0;_t<gt.length;_t++)gt[_t]=os(gt[_t]/255)*255;return pt.putImageData(mt,0,0),ft}else if(ut.data){let ft=ut.data.slice(0);for(let pt=0;pt<ft.length;pt++)if(ft instanceof Uint8Array||ft instanceof Uint8ClampedArray)ft[pt]=Math.floor(os(ft[pt]/255)*255);else ft[pt]=os(ft[pt]);return{data:ft,width:ut.width,height:ut.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),ut}}var ku=0;class Pr{constructor(ut=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=ki(),this.data=ut,this.dataReady=!0,this.version=0}getSize(ut){let ft=this.data;if(typeof HTMLVideoElement<"u"&&ft instanceof HTMLVideoElement)ut.set(ft.videoWidth,ft.videoHeight,0);else if(ft instanceof VideoFrame)ut.set(ft.displayHeight,ft.displayWidth,0);else if(ft!==null)ut.set(ft.width,ft.height,ft.depth||0);else ut.set(0,0,0);return ut}set needsUpdate(ut){if(ut===!0)this.version++}toJSON(ut){let ft=ut===void 0||typeof ut==="string";if(!ft&&ut.images[this.uuid]!==void 0)return ut.images[this.uuid];let pt={uuid:this.uuid,url:""},mt=this.data;if(mt!==null){let gt;if(Array.isArray(mt)){gt=[];for(let _t=0,xt=mt.length;_t<xt;_t++)if(mt[_t].isDataTexture)gt.push(qa(mt[_t].image));else gt.push(qa(mt[_t]))}else gt=qa(mt);pt.url=gt}if(!ft)ut.images[this.uuid]=pt;return pt}}function qa(ut){if(typeof HTMLImageElement<"u"&&ut instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&ut instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&ut instanceof ImageBitmap)return il.getDataURL(ut);else if(ut.data)return{data:Array.from(ut.data),width:ut.width,height:ut.height,type:ut.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var Hu=0,Ya=new e;class p extends _s{constructor(ut=p.DEFAULT_IMAGE,ft=p.DEFAULT_MAPPING,pt=1001,mt=1001,gt=1006,_t=1008,xt=1023,vt=1009,yt=p.DEFAULT_ANISOTROPY,Mt=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=ki(),this.name="",this.source=new Pr(ut),this.mipmaps=[],this.mapping=ft,this.channel=0,this.wrapS=pt,this.wrapT=mt,this.magFilter=gt,this.minFilter=_t,this.anisotropy=yt,this.format=xt,this.internalFormat=null,this.type=vt,this.offset=new t(0,0),this.repeat=new t(1,1),this.center=new t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=Mt,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=ut&&ut.depth&&ut.depth>1?!0:!1,this.pmremVersion=0}get width(){return this.source.getSize(Ya).x}get height(){return this.source.getSize(Ya).y}get depth(){return this.source.getSize(Ya).z}get image(){return this.source.data}set image(ut=null){this.source.data=ut}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(ut,ft){this.updateRanges.push({start:ut,count:ft})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(ut){return this.name=ut.name,this.source=ut.source,this.mipmaps=ut.mipmaps.slice(0),this.mapping=ut.mapping,this.channel=ut.channel,this.wrapS=ut.wrapS,this.wrapT=ut.wrapT,this.magFilter=ut.magFilter,this.minFilter=ut.minFilter,this.anisotropy=ut.anisotropy,this.format=ut.format,this.internalFormat=ut.internalFormat,this.type=ut.type,this.offset.copy(ut.offset),this.repeat.copy(ut.repeat),this.center.copy(ut.center),this.rotation=ut.rotation,this.matrixAutoUpdate=ut.matrixAutoUpdate,this.matrix.copy(ut.matrix),this.generateMipmaps=ut.generateMipmaps,this.premultiplyAlpha=ut.premultiplyAlpha,this.flipY=ut.flipY,this.unpackAlignment=ut.unpackAlignment,this.colorSpace=ut.colorSpace,this.renderTarget=ut.renderTarget,this.isRenderTargetTexture=ut.isRenderTargetTexture,this.isArrayTexture=ut.isArrayTexture,this.userData=JSON.parse(JSON.stringify(ut.userData)),this.needsUpdate=!0,this}setValues(ut){for(let ft in ut){let pt=ut[ft];if(pt===void 0){console.warn(`THREE.Texture.setValues(): parameter '${ft}' has value of undefined.`);continue}let mt=this[ft];if(mt===void 0){console.warn(`THREE.Texture.setValues(): property '${ft}' does not exist.`);continue}if(mt&&pt&&(mt.isVector2&&pt.isVector2))mt.copy(pt);else if(mt&&pt&&(mt.isVector3&&pt.isVector3))mt.copy(pt);else if(mt&&pt&&(mt.isMatrix3&&pt.isMatrix3))mt.copy(pt);else this[ft]=pt}}toJSON(ut){let ft=ut===void 0||typeof ut==="string";if(!ft&&ut.textures[this.uuid]!==void 0)return ut.textures[this.uuid];let pt={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(ut).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)pt.userData=this.userData;if(!ft)ut.textures[this.uuid]=pt;return pt}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(ut){if(this.mapping!==300)return ut;if(ut.applyMatrix3(this.matrix),ut.x<0||ut.x>1)switch(this.wrapS){case 1000:ut.x=ut.x-Math.floor(ut.x);break;case 1001:ut.x=ut.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(ut.x)%2)===1)ut.x=Math.ceil(ut.x)-ut.x;else ut.x=ut.x-Math.floor(ut.x);break}if(ut.y<0||ut.y>1)switch(this.wrapT){case 1000:ut.y=ut.y-Math.floor(ut.y);break;case 1001:ut.y=ut.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(ut.y)%2)===1)ut.y=Math.ceil(ut.y)-ut.y;else ut.y=ut.y-Math.floor(ut.y);break}if(this.flipY)ut.y=1-ut.y;return ut}set needsUpdate(ut){if(ut===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(ut){if(ut===!0)this.pmremVersion++}}p.DEFAULT_IMAGE=null;p.DEFAULT_MAPPING=300;p.DEFAULT_ANISOTROPY=1;class ri{constructor(ut=0,ft=0,pt=0,mt=1){ri.prototype.isVector4=!0,this.x=ut,this.y=ft,this.z=pt,this.w=mt}get width(){return this.z}set width(ut){this.z=ut}get height(){return this.w}set height(ut){this.w=ut}set(ut,ft,pt,mt){return this.x=ut,this.y=ft,this.z=pt,this.w=mt,this}setScalar(ut){return this.x=ut,this.y=ut,this.z=ut,this.w=ut,this}setX(ut){return this.x=ut,this}setY(ut){return this.y=ut,this}setZ(ut){return this.z=ut,this}setW(ut){return this.w=ut,this}setComponent(ut,ft){switch(ut){case 0:this.x=ft;break;case 1:this.y=ft;break;case 2:this.z=ft;break;case 3:this.w=ft;break;default:throw Error("index is out of range: "+ut)}return this}getComponent(ut){switch(ut){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+ut)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(ut){return this.x=ut.x,this.y=ut.y,this.z=ut.z,this.w=ut.w!==void 0?ut.w:1,this}add(ut){return this.x+=ut.x,this.y+=ut.y,this.z+=ut.z,this.w+=ut.w,this}addScalar(ut){return this.x+=ut,this.y+=ut,this.z+=ut,this.w+=ut,this}addVectors(ut,ft){return this.x=ut.x+ft.x,this.y=ut.y+ft.y,this.z=ut.z+ft.z,this.w=ut.w+ft.w,this}addScaledVector(ut,ft){return this.x+=ut.x*ft,this.y+=ut.y*ft,this.z+=ut.z*ft,this.w+=ut.w*ft,this}sub(ut){return this.x-=ut.x,this.y-=ut.y,this.z-=ut.z,this.w-=ut.w,this}subScalar(ut){return this.x-=ut,this.y-=ut,this.z-=ut,this.w-=ut,this}subVectors(ut,ft){return this.x=ut.x-ft.x,this.y=ut.y-ft.y,this.z=ut.z-ft.z,this.w=ut.w-ft.w,this}multiply(ut){return this.x*=ut.x,this.y*=ut.y,this.z*=ut.z,this.w*=ut.w,this}multiplyScalar(ut){return this.x*=ut,this.y*=ut,this.z*=ut,this.w*=ut,this}applyMatrix4(ut){let ft=this.x,pt=this.y,mt=this.z,gt=this.w,_t=ut.elements;return this.x=_t[0]*ft+_t[4]*pt+_t[8]*mt+_t[12]*gt,this.y=_t[1]*ft+_t[5]*pt+_t[9]*mt+_t[13]*gt,this.z=_t[2]*ft+_t[6]*pt+_t[10]*mt+_t[14]*gt,this.w=_t[3]*ft+_t[7]*pt+_t[11]*mt+_t[15]*gt,this}divide(ut){return this.x/=ut.x,this.y/=ut.y,this.z/=ut.z,this.w/=ut.w,this}divideScalar(ut){return this.multiplyScalar(1/ut)}setAxisAngleFromQuaternion(ut){this.w=2*Math.acos(ut.w);let ft=Math.sqrt(1-ut.w*ut.w);if(ft<0.0001)this.x=1,this.y=0,this.z=0;else this.x=ut.x/ft,this.y=ut.y/ft,this.z=ut.z/ft;return this}setAxisAngleFromRotationMatrix(ut){let ft,pt,mt,gt,_t=0.01,xt=0.1,vt=ut.elements,yt=vt[0],Mt=vt[4],St=vt[8],bt=vt[1],Et=vt[5],At=vt[9],Ct=vt[2],It=vt[6],Tt=vt[10];if(Math.abs(Mt-bt)<0.01&&Math.abs(St-Ct)<0.01&&Math.abs(At-It)<0.01){if(Math.abs(Mt+bt)<0.1&&Math.abs(St+Ct)<0.1&&Math.abs(At+It)<0.1&&Math.abs(yt+Et+Tt-3)<0.1)return this.set(1,0,0,0),this;ft=Math.PI;let Bt=(yt+1)/2,Lt=(Et+1)/2,Ft=(Tt+1)/2,Vt=(Mt+bt)/4,zt=(St+Ct)/4,Ht=(At+It)/4;if(Bt>Lt&&Bt>Ft)if(Bt<0.01)pt=0,mt=0.707106781,gt=0.707106781;else pt=Math.sqrt(Bt),mt=Vt/pt,gt=zt/pt;else if(Lt>Ft)if(Lt<0.01)pt=0.707106781,mt=0,gt=0.707106781;else mt=Math.sqrt(Lt),pt=Vt/mt,gt=Ht/mt;else if(Ft<0.01)pt=0.707106781,mt=0.707106781,gt=0;else gt=Math.sqrt(Ft),pt=zt/gt,mt=Ht/gt;return this.set(pt,mt,gt,ft),this}let wt=Math.sqrt((It-At)*(It-At)+(St-Ct)*(St-Ct)+(bt-Mt)*(bt-Mt));if(Math.abs(wt)<0.001)wt=1;return this.x=(It-At)/wt,this.y=(St-Ct)/wt,this.z=(bt-Mt)/wt,this.w=Math.acos((yt+Et+Tt-1)/2),this}setFromMatrixPosition(ut){let ft=ut.elements;return this.x=ft[12],this.y=ft[13],this.z=ft[14],this.w=ft[15],this}min(ut){return this.x=Math.min(this.x,ut.x),this.y=Math.min(this.y,ut.y),this.z=Math.min(this.z,ut.z),this.w=Math.min(this.w,ut.w),this}max(ut){return this.x=Math.max(this.x,ut.x),this.y=Math.max(this.y,ut.y),this.z=Math.max(this.z,ut.z),this.w=Math.max(this.w,ut.w),this}clamp(ut,ft){return this.x=jn(this.x,ut.x,ft.x),this.y=jn(this.y,ut.y,ft.y),this.z=jn(this.z,ut.z,ft.z),this.w=jn(this.w,ut.w,ft.w),this}clampScalar(ut,ft){return this.x=jn(this.x,ut,ft),this.y=jn(this.y,ut,ft),this.z=jn(this.z,ut,ft),this.w=jn(this.w,ut,ft),this}clampLength(ut,ft){let pt=this.length();return this.divideScalar(pt||1).multiplyScalar(jn(pt,ut,ft))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(ut){return this.x*ut.x+this.y*ut.y+this.z*ut.z+this.w*ut.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(ut){return this.normalize().multiplyScalar(ut)}lerp(ut,ft){return this.x+=(ut.x-this.x)*ft,this.y+=(ut.y-this.y)*ft,this.z+=(ut.z-this.z)*ft,this.w+=(ut.w-this.w)*ft,this}lerpVectors(ut,ft,pt){return this.x=ut.x+(ft.x-ut.x)*pt,this.y=ut.y+(ft.y-ut.y)*pt,this.z=ut.z+(ft.z-ut.z)*pt,this.w=ut.w+(ft.w-ut.w)*pt,this}equals(ut){return ut.x===this.x&&ut.y===this.y&&ut.z===this.z&&ut.w===this.w}fromArray(ut,ft=0){return this.x=ut[ft],this.y=ut[ft+1],this.z=ut[ft+2],this.w=ut[ft+3],this}toArray(ut=[],ft=0){return ut[ft]=this.x,ut[ft+1]=this.y,ut[ft+2]=this.z,ut[ft+3]=this.w,ut}fromBufferAttribute(ut,ft){return this.x=ut.getX(ft),this.y=ut.getY(ft),this.z=ut.getZ(ft),this.w=ut.getW(ft),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class sl extends _s{constructor(ut=1,ft=1,pt={}){super();pt=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},pt),this.isRenderTarget=!0,this.width=ut,this.height=ft,this.depth=pt.depth,this.scissor=new ri(0,0,ut,ft),this.scissorTest=!1,this.viewport=new ri(0,0,ut,ft);let mt={width:ut,height:ft,depth:pt.depth},gt=new p(mt);this.textures=[];let _t=pt.count;for(let xt=0;xt<_t;xt++)this.textures[xt]=gt.clone(),this.textures[xt].isRenderTargetTexture=!0,this.textures[xt].renderTarget=this;this._setTextureOptions(pt),this.depthBuffer=pt.depthBuffer,this.stencilBuffer=pt.stencilBuffer,this.resolveDepthBuffer=pt.resolveDepthBuffer,this.resolveStencilBuffer=pt.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=pt.depthTexture,this.samples=pt.samples,this.multiview=pt.multiview}_setTextureOptions(ut={}){let ft={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(ut.mapping!==void 0)ft.mapping=ut.mapping;if(ut.wrapS!==void 0)ft.wrapS=ut.wrapS;if(ut.wrapT!==void 0)ft.wrapT=ut.wrapT;if(ut.wrapR!==void 0)ft.wrapR=ut.wrapR;if(ut.magFilter!==void 0)ft.magFilter=ut.magFilter;if(ut.minFilter!==void 0)ft.minFilter=ut.minFilter;if(ut.format!==void 0)ft.format=ut.format;if(ut.type!==void 0)ft.type=ut.type;if(ut.anisotropy!==void 0)ft.anisotropy=ut.anisotropy;if(ut.colorSpace!==void 0)ft.colorSpace=ut.colorSpace;if(ut.flipY!==void 0)ft.flipY=ut.flipY;if(ut.generateMipmaps!==void 0)ft.generateMipmaps=ut.generateMipmaps;if(ut.internalFormat!==void 0)ft.internalFormat=ut.internalFormat;for(let pt=0;pt<this.textures.length;pt++)this.textures[pt].setValues(ft)}get texture(){return this.textures[0]}set texture(ut){this.textures[0]=ut}set depthTexture(ut){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(ut!==null)ut.renderTarget=this;this._depthTexture=ut}get depthTexture(){return this._depthTexture}setSize(ut,ft,pt=1){if(this.width!==ut||this.height!==ft||this.depth!==pt){this.width=ut,this.height=ft,this.depth=pt;for(let mt=0,gt=this.textures.length;mt<gt;mt++)this.textures[mt].image.width=ut,this.textures[mt].image.height=ft,this.textures[mt].image.depth=pt,this.textures[mt].isArrayTexture=this.textures[mt].image.depth>1;this.dispose()}this.viewport.set(0,0,ut,ft),this.scissor.set(0,0,ut,ft)}clone(){return new this.constructor().copy(this)}copy(ut){this.width=ut.width,this.height=ut.height,this.depth=ut.depth,this.scissor.copy(ut.scissor),this.scissorTest=ut.scissorTest,this.viewport.copy(ut.viewport),this.textures.length=0;for(let ft=0,pt=ut.textures.length;ft<pt;ft++){this.textures[ft]=ut.textures[ft].clone(),this.textures[ft].isRenderTargetTexture=!0,this.textures[ft].renderTarget=this;let mt=Object.assign({},ut.textures[ft].image);this.textures[ft].source=new Pr(mt)}if(this.depthBuffer=ut.depthBuffer,this.stencilBuffer=ut.stencilBuffer,this.resolveDepthBuffer=ut.resolveDepthBuffer,this.resolveStencilBuffer=ut.resolveStencilBuffer,ut.depthTexture!==null)this.depthTexture=ut.depthTexture.clone();return this.samples=ut.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cs extends sl{constructor(ut=1,ft=1,pt={}){super(ut,ft,pt);this.isWebGLRenderTarget=!0}}class Ta extends p{constructor(ut=null,ft=1,pt=1,mt=1){super(null);this.isDataArrayTexture=!0,this.image={data:ut,width:ft,height:pt,depth:mt},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(ut){this.layerUpdates.add(ut)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ne extends p{constructor(ut=null,ft=1,pt=1,mt=1){super(null);this.isData3DTexture=!0,this.image={data:ut,width:ft,height:pt,depth:mt},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class D{constructor(ut=new e(1/0,1/0,1/0),ft=new e(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=ut,this.max=ft}set(ut,ft){return this.min.copy(ut),this.max.copy(ft),this}setFromArray(ut){this.makeEmpty();for(let ft=0,pt=ut.length;ft<pt;ft+=3)this.expandByPoint(Gi.fromArray(ut,ft));return this}setFromBufferAttribute(ut){this.makeEmpty();for(let ft=0,pt=ut.count;ft<pt;ft++)this.expandByPoint(Gi.fromBufferAttribute(ut,ft));return this}setFromPoints(ut){this.makeEmpty();for(let ft=0,pt=ut.length;ft<pt;ft++)this.expandByPoint(ut[ft]);return this}setFromCenterAndSize(ut,ft){let pt=Gi.copy(ft).multiplyScalar(0.5);return this.min.copy(ut).sub(pt),this.max.copy(ut).add(pt),this}setFromObject(ut,ft=!1){return this.makeEmpty(),this.expandByObject(ut,ft)}clone(){return new this.constructor().copy(this)}copy(ut){return this.min.copy(ut.min),this.max.copy(ut.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(ut){return this.isEmpty()?ut.set(0,0,0):ut.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(ut){return this.isEmpty()?ut.set(0,0,0):ut.subVectors(this.max,this.min)}expandByPoint(ut){return this.min.min(ut),this.max.max(ut),this}expandByVector(ut){return this.min.sub(ut),this.max.add(ut),this}expandByScalar(ut){return this.min.addScalar(-ut),this.max.addScalar(ut),this}expandByObject(ut,ft=!1){ut.updateWorldMatrix(!1,!1);let pt=ut.geometry;if(pt!==void 0){let gt=pt.getAttribute("position");if(ft===!0&&gt!==void 0&&ut.isInstancedMesh!==!0)for(let _t=0,xt=gt.count;_t<xt;_t++){if(ut.isMesh===!0)ut.getVertexPosition(_t,Gi);else Gi.fromBufferAttribute(gt,_t);Gi.applyMatrix4(ut.matrixWorld),this.expandByPoint(Gi)}else{if(ut.boundingBox!==void 0){if(ut.boundingBox===null)ut.computeBoundingBox();kr.copy(ut.boundingBox)}else{if(pt.boundingBox===null)pt.computeBoundingBox();kr.copy(pt.boundingBox)}kr.applyMatrix4(ut.matrixWorld),this.union(kr)}}let mt=ut.children;for(let gt=0,_t=mt.length;gt<_t;gt++)this.expandByObject(mt[gt],ft);return this}containsPoint(ut){return ut.x>=this.min.x&&ut.x<=this.max.x&&ut.y>=this.min.y&&ut.y<=this.max.y&&ut.z>=this.min.z&&ut.z<=this.max.z}containsBox(ut){return this.min.x<=ut.min.x&&ut.max.x<=this.max.x&&this.min.y<=ut.min.y&&ut.max.y<=this.max.y&&this.min.z<=ut.min.z&&ut.max.z<=this.max.z}getParameter(ut,ft){return ft.set((ut.x-this.min.x)/(this.max.x-this.min.x),(ut.y-this.min.y)/(this.max.y-this.min.y),(ut.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(ut){return ut.max.x>=this.min.x&&ut.min.x<=this.max.x&&ut.max.y>=this.min.y&&ut.min.y<=this.max.y&&ut.max.z>=this.min.z&&ut.min.z<=this.max.z}intersectsSphere(ut){return this.clampPoint(ut.center,Gi),Gi.distanceToSquared(ut.center)<=ut.radius*ut.radius}intersectsPlane(ut){let ft,pt;if(ut.normal.x>0)ft=ut.normal.x*this.min.x,pt=ut.normal.x*this.max.x;else ft=ut.normal.x*this.max.x,pt=ut.normal.x*this.min.x;if(ut.normal.y>0)ft+=ut.normal.y*this.min.y,pt+=ut.normal.y*this.max.y;else ft+=ut.normal.y*this.max.y,pt+=ut.normal.y*this.min.y;if(ut.normal.z>0)ft+=ut.normal.z*this.min.z,pt+=ut.normal.z*this.max.z;else ft+=ut.normal.z*this.max.z,pt+=ut.normal.z*this.min.z;return ft<=-ut.constant&&pt>=-ut.constant}intersectsTriangle(ut){if(this.isEmpty())return!1;this.getCenter(hr),Hr.subVectors(this.max,hr),Bs.subVectors(ut.a,hr),zs.subVectors(ut.b,hr),ks.subVectors(ut.c,hr),hs.subVectors(zs,Bs),us.subVectors(ks,zs),Ss.subVectors(Bs,ks);let ft=[0,-hs.z,hs.y,0,-us.z,us.y,0,-Ss.z,Ss.y,hs.z,0,-hs.x,us.z,0,-us.x,Ss.z,0,-Ss.x,-hs.y,hs.x,0,-us.y,us.x,0,-Ss.y,Ss.x,0];if(!Za(ft,Bs,zs,ks,Hr))return!1;if(ft=[1,0,0,0,1,0,0,0,1],!Za(ft,Bs,zs,ks,Hr))return!1;return Gr.crossVectors(hs,us),ft=[Gr.x,Gr.y,Gr.z],Za(ft,Bs,zs,ks,Hr)}clampPoint(ut,ft){return ft.copy(ut).clamp(this.min,this.max)}distanceToPoint(ut){return this.clampPoint(ut,Gi).distanceTo(ut)}getBoundingSphere(ut){if(this.isEmpty())ut.makeEmpty();else this.getCenter(ut.center),ut.radius=this.getSize(Gi).length()*0.5;return ut}intersect(ut){if(this.min.max(ut.min),this.max.min(ut.max),this.isEmpty())this.makeEmpty();return this}union(ut){return this.min.min(ut.min),this.max.max(ut.max),this}applyMatrix4(ut){if(this.isEmpty())return this;return ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(ut),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(ut),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(ut),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(ut),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(ut),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(ut),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(ut),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(ut),this.setFromPoints(ji),this}translate(ut){return this.min.add(ut),this.max.add(ut),this}equals(ut){return ut.min.equals(this.min)&&ut.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(ut){return this.min.fromArray(ut.min),this.max.fromArray(ut.max),this}}var ji=[new e,new e,new e,new e,new e,new e,new e,new e],Gi=new e,kr=new D,Bs=new e,zs=new e,ks=new e,hs=new e,us=new e,Ss=new e,hr=new e,Hr=new e,Gr=new e,bs=new e;function Za(ut,ft,pt,mt,gt){for(let _t=0,xt=ut.length-3;_t<=xt;_t+=3){bs.fromArray(ut,_t);let vt=gt.x*Math.abs(bs.x)+gt.y*Math.abs(bs.y)+gt.z*Math.abs(bs.z),yt=ft.dot(bs),Mt=pt.dot(bs),St=mt.dot(bs);if(Math.max(-Math.max(yt,Mt,St),Math.min(yt,Mt,St))>vt)return!1}return!0}var Gu=new D,ur=new e,Ja=new e;class T{constructor(ut=new e,ft=-1){this.isSphere=!0,this.center=ut,this.radius=ft}set(ut,ft){return this.center.copy(ut),this.radius=ft,this}setFromPoints(ut,ft){let pt=this.center;if(ft!==void 0)pt.copy(ft);else Gu.setFromPoints(ut).getCenter(pt);let mt=0;for(let gt=0,_t=ut.length;gt<_t;gt++)mt=Math.max(mt,pt.distanceToSquared(ut[gt]));return this.radius=Math.sqrt(mt),this}copy(ut){return this.center.copy(ut.center),this.radius=ut.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(ut){return ut.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(ut){return ut.distanceTo(this.center)-this.radius}intersectsSphere(ut){let ft=this.radius+ut.radius;return ut.center.distanceToSquared(this.center)<=ft*ft}intersectsBox(ut){return ut.intersectsSphere(this)}intersectsPlane(ut){return Math.abs(ut.distanceToPoint(this.center))<=this.radius}clampPoint(ut,ft){let pt=this.center.distanceToSquared(ut);if(ft.copy(ut),pt>this.radius*this.radius)ft.sub(this.center).normalize(),ft.multiplyScalar(this.radius).add(this.center);return ft}getBoundingBox(ut){if(this.isEmpty())return ut.makeEmpty(),ut;return ut.set(this.center,this.center),ut.expandByScalar(this.radius),ut}applyMatrix4(ut){return this.center.applyMatrix4(ut),this.radius=this.radius*ut.getMaxScaleOnAxis(),this}translate(ut){return this.center.add(ut),this}expandByPoint(ut){if(this.isEmpty())return this.center.copy(ut),this.radius=0,this;ur.subVectors(ut,this.center);let ft=ur.lengthSq();if(ft>this.radius*this.radius){let pt=Math.sqrt(ft),mt=(pt-this.radius)*0.5;this.center.addScaledVector(ur,mt/pt),this.radius+=mt}return this}union(ut){if(ut.isEmpty())return this;if(this.isEmpty())return this.copy(ut),this;if(this.center.equals(ut.center)===!0)this.radius=Math.max(this.radius,ut.radius);else Ja.subVectors(ut.center,this.center).setLength(ut.radius),this.expandByPoint(ur.copy(ut.center).add(Ja)),this.expandByPoint(ur.copy(ut.center).sub(Ja));return this}equals(ut){return ut.center.equals(this.center)&&ut.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(ut){return this.radius=ut.radius,this.center.fromArray(ut.center),this}}var ts=new e,$a=new e,Vr=new e,ds=new e,Ka=new e,Wr=new e,Qa=new e;class Is{constructor(ut=new e,ft=new e(0,0,-1)){this.origin=ut,this.direction=ft}set(ut,ft){return this.origin.copy(ut),this.direction.copy(ft),this}copy(ut){return this.origin.copy(ut.origin),this.direction.copy(ut.direction),this}at(ut,ft){return ft.copy(this.origin).addScaledVector(this.direction,ut)}lookAt(ut){return this.direction.copy(ut).sub(this.origin).normalize(),this}recast(ut){return this.origin.copy(this.at(ut,ts)),this}closestPointToPoint(ut,ft){ft.subVectors(ut,this.origin);let pt=ft.dot(this.direction);if(pt<0)return ft.copy(this.origin);return ft.copy(this.origin).addScaledVector(this.direction,pt)}distanceToPoint(ut){return Math.sqrt(this.distanceSqToPoint(ut))}distanceSqToPoint(ut){let ft=ts.subVectors(ut,this.origin).dot(this.direction);if(ft<0)return this.origin.distanceToSquared(ut);return ts.copy(this.origin).addScaledVector(this.direction,ft),ts.distanceToSquared(ut)}distanceSqToSegment(ut,ft,pt,mt){$a.copy(ut).add(ft).multiplyScalar(0.5),Vr.copy(ft).sub(ut).normalize(),ds.copy(this.origin).sub($a);let gt=ut.distanceTo(ft)*0.5,_t=-this.direction.dot(Vr),xt=ds.dot(this.direction),vt=-ds.dot(Vr),yt=ds.lengthSq(),Mt=Math.abs(1-_t*_t),St,bt,Et,At;if(Mt>0)if(St=_t*vt-xt,bt=_t*xt-vt,At=gt*Mt,St>=0)if(bt>=-At)if(bt<=At){let Ct=1/Mt;St*=Ct,bt*=Ct,Et=St*(St+_t*bt+2*xt)+bt*(_t*St+bt+2*vt)+yt}else bt=gt,St=Math.max(0,-(_t*bt+xt)),Et=-St*St+bt*(bt+2*vt)+yt;else bt=-gt,St=Math.max(0,-(_t*bt+xt)),Et=-St*St+bt*(bt+2*vt)+yt;else if(bt<=-At)St=Math.max(0,-(-_t*gt+xt)),bt=St>0?-gt:Math.min(Math.max(-gt,-vt),gt),Et=-St*St+bt*(bt+2*vt)+yt;else if(bt<=At)St=0,bt=Math.min(Math.max(-gt,-vt),gt),Et=bt*(bt+2*vt)+yt;else St=Math.max(0,-(_t*gt+xt)),bt=St>0?gt:Math.min(Math.max(-gt,-vt),gt),Et=-St*St+bt*(bt+2*vt)+yt;else bt=_t>0?-gt:gt,St=Math.max(0,-(_t*bt+xt)),Et=-St*St+bt*(bt+2*vt)+yt;if(pt)pt.copy(this.origin).addScaledVector(this.direction,St);if(mt)mt.copy($a).addScaledVector(Vr,bt);return Et}intersectSphere(ut,ft){ts.subVectors(ut.center,this.origin);let pt=ts.dot(this.direction),mt=ts.dot(ts)-pt*pt,gt=ut.radius*ut.radius;if(mt>gt)return null;let _t=Math.sqrt(gt-mt),xt=pt-_t,vt=pt+_t;if(vt<0)return null;if(xt<0)return this.at(vt,ft);return this.at(xt,ft)}intersectsSphere(ut){if(ut.radius<0)return!1;return this.distanceSqToPoint(ut.center)<=ut.radius*ut.radius}distanceToPlane(ut){let ft=ut.normal.dot(this.direction);if(ft===0){if(ut.distanceToPoint(this.origin)===0)return 0;return null}let pt=-(this.origin.dot(ut.normal)+ut.constant)/ft;return pt>=0?pt:null}intersectPlane(ut,ft){let pt=this.distanceToPlane(ut);if(pt===null)return null;return this.at(pt,ft)}intersectsPlane(ut){let ft=ut.distanceToPoint(this.origin);if(ft===0)return!0;if(ut.normal.dot(this.direction)*ft<0)return!0;return!1}intersectBox(ut,ft){let pt,mt,gt,_t,xt,vt,yt=1/this.direction.x,Mt=1/this.direction.y,St=1/this.direction.z,bt=this.origin;if(yt>=0)pt=(ut.min.x-bt.x)*yt,mt=(ut.max.x-bt.x)*yt;else pt=(ut.max.x-bt.x)*yt,mt=(ut.min.x-bt.x)*yt;if(Mt>=0)gt=(ut.min.y-bt.y)*Mt,_t=(ut.max.y-bt.y)*Mt;else gt=(ut.max.y-bt.y)*Mt,_t=(ut.min.y-bt.y)*Mt;if(pt>_t||gt>mt)return null;if(gt>pt||isNaN(pt))pt=gt;if(_t<mt||isNaN(mt))mt=_t;if(St>=0)xt=(ut.min.z-bt.z)*St,vt=(ut.max.z-bt.z)*St;else xt=(ut.max.z-bt.z)*St,vt=(ut.min.z-bt.z)*St;if(pt>vt||xt>mt)return null;if(xt>pt||pt!==pt)pt=xt;if(vt<mt||mt!==mt)mt=vt;if(mt<0)return null;return this.at(pt>=0?pt:mt,ft)}intersectsBox(ut){return this.intersectBox(ut,ts)!==null}intersectTriangle(ut,ft,pt,mt,gt){Ka.subVectors(ft,ut),Wr.subVectors(pt,ut),Qa.crossVectors(Ka,Wr);let _t=this.direction.dot(Qa),xt;if(_t>0){if(mt)return null;xt=1}else if(_t<0)xt=-1,_t=-_t;else return null;ds.subVectors(this.origin,ut);let vt=xt*this.direction.dot(Wr.crossVectors(ds,Wr));if(vt<0)return null;let yt=xt*this.direction.dot(Ka.cross(ds));if(yt<0)return null;if(vt+yt>_t)return null;let Mt=-xt*ds.dot(Qa);if(Mt<0)return null;return this.at(Mt/_t,gt)}applyMatrix4(ut){return this.origin.applyMatrix4(ut),this.direction.transformDirection(ut),this}equals(ut){return ut.origin.equals(this.origin)&&ut.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class s{constructor(ut,ft,pt,mt,gt,_t,xt,vt,yt,Mt,St,bt,Et,At,Ct,It){if(s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],ut!==void 0)this.set(ut,ft,pt,mt,gt,_t,xt,vt,yt,Mt,St,bt,Et,At,Ct,It)}set(ut,ft,pt,mt,gt,_t,xt,vt,yt,Mt,St,bt,Et,At,Ct,It){let Tt=this.elements;return Tt[0]=ut,Tt[4]=ft,Tt[8]=pt,Tt[12]=mt,Tt[1]=gt,Tt[5]=_t,Tt[9]=xt,Tt[13]=vt,Tt[2]=yt,Tt[6]=Mt,Tt[10]=St,Tt[14]=bt,Tt[3]=Et,Tt[7]=At,Tt[11]=Ct,Tt[15]=It,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(ut){let ft=this.elements,pt=ut.elements;return ft[0]=pt[0],ft[1]=pt[1],ft[2]=pt[2],ft[3]=pt[3],ft[4]=pt[4],ft[5]=pt[5],ft[6]=pt[6],ft[7]=pt[7],ft[8]=pt[8],ft[9]=pt[9],ft[10]=pt[10],ft[11]=pt[11],ft[12]=pt[12],ft[13]=pt[13],ft[14]=pt[14],ft[15]=pt[15],this}copyPosition(ut){let ft=this.elements,pt=ut.elements;return ft[12]=pt[12],ft[13]=pt[13],ft[14]=pt[14],this}setFromMatrix3(ut){let ft=ut.elements;return this.set(ft[0],ft[3],ft[6],0,ft[1],ft[4],ft[7],0,ft[2],ft[5],ft[8],0,0,0,0,1),this}extractBasis(ut,ft,pt){return ut.setFromMatrixColumn(this,0),ft.setFromMatrixColumn(this,1),pt.setFromMatrixColumn(this,2),this}makeBasis(ut,ft,pt){return this.set(ut.x,ft.x,pt.x,0,ut.y,ft.y,pt.y,0,ut.z,ft.z,pt.z,0,0,0,0,1),this}extractRotation(ut){let ft=this.elements,pt=ut.elements,mt=1/Hs.setFromMatrixColumn(ut,0).length(),gt=1/Hs.setFromMatrixColumn(ut,1).length(),_t=1/Hs.setFromMatrixColumn(ut,2).length();return ft[0]=pt[0]*mt,ft[1]=pt[1]*mt,ft[2]=pt[2]*mt,ft[3]=0,ft[4]=pt[4]*gt,ft[5]=pt[5]*gt,ft[6]=pt[6]*gt,ft[7]=0,ft[8]=pt[8]*_t,ft[9]=pt[9]*_t,ft[10]=pt[10]*_t,ft[11]=0,ft[12]=0,ft[13]=0,ft[14]=0,ft[15]=1,this}makeRotationFromEuler(ut){let ft=this.elements,{x:pt,y:mt,z:gt}=ut,_t=Math.cos(pt),xt=Math.sin(pt),vt=Math.cos(mt),yt=Math.sin(mt),Mt=Math.cos(gt),St=Math.sin(gt);if(ut.order==="XYZ"){let bt=_t*Mt,Et=_t*St,At=xt*Mt,Ct=xt*St;ft[0]=vt*Mt,ft[4]=-vt*St,ft[8]=yt,ft[1]=Et+At*yt,ft[5]=bt-Ct*yt,ft[9]=-xt*vt,ft[2]=Ct-bt*yt,ft[6]=At+Et*yt,ft[10]=_t*vt}else if(ut.order==="YXZ"){let bt=vt*Mt,Et=vt*St,At=yt*Mt,Ct=yt*St;ft[0]=bt+Ct*xt,ft[4]=At*xt-Et,ft[8]=_t*yt,ft[1]=_t*St,ft[5]=_t*Mt,ft[9]=-xt,ft[2]=Et*xt-At,ft[6]=Ct+bt*xt,ft[10]=_t*vt}else if(ut.order==="ZXY"){let bt=vt*Mt,Et=vt*St,At=yt*Mt,Ct=yt*St;ft[0]=bt-Ct*xt,ft[4]=-_t*St,ft[8]=At+Et*xt,ft[1]=Et+At*xt,ft[5]=_t*Mt,ft[9]=Ct-bt*xt,ft[2]=-_t*yt,ft[6]=xt,ft[10]=_t*vt}else if(ut.order==="ZYX"){let bt=_t*Mt,Et=_t*St,At=xt*Mt,Ct=xt*St;ft[0]=vt*Mt,ft[4]=At*yt-Et,ft[8]=bt*yt+Ct,ft[1]=vt*St,ft[5]=Ct*yt+bt,ft[9]=Et*yt-At,ft[2]=-yt,ft[6]=xt*vt,ft[10]=_t*vt}else if(ut.order==="YZX"){let bt=_t*vt,Et=_t*yt,At=xt*vt,Ct=xt*yt;ft[0]=vt*Mt,ft[4]=Ct-bt*St,ft[8]=At*St+Et,ft[1]=St,ft[5]=_t*Mt,ft[9]=-xt*Mt,ft[2]=-yt*Mt,ft[6]=Et*St+At,ft[10]=bt-Ct*St}else if(ut.order==="XZY"){let bt=_t*vt,Et=_t*yt,At=xt*vt,Ct=xt*yt;ft[0]=vt*Mt,ft[4]=-St,ft[8]=yt*Mt,ft[1]=bt*St+Ct,ft[5]=_t*Mt,ft[9]=Et*St-At,ft[2]=At*St-Et,ft[6]=xt*Mt,ft[10]=Ct*St+bt}return ft[3]=0,ft[7]=0,ft[11]=0,ft[12]=0,ft[13]=0,ft[14]=0,ft[15]=1,this}makeRotationFromQuaternion(ut){return this.compose(Vu,ut,Wu)}lookAt(ut,ft,pt){let mt=this.elements;if(Li.subVectors(ut,ft),Li.lengthSq()===0)Li.z=1;if(Li.normalize(),fs.crossVectors(pt,Li),fs.lengthSq()===0){if(Math.abs(pt.z)===1)Li.x+=0.0001;else Li.z+=0.0001;Li.normalize(),fs.crossVectors(pt,Li)}return fs.normalize(),Xr.crossVectors(Li,fs),mt[0]=fs.x,mt[4]=Xr.x,mt[8]=Li.x,mt[1]=fs.y,mt[5]=Xr.y,mt[9]=Li.y,mt[2]=fs.z,mt[6]=Xr.z,mt[10]=Li.z,this}multiply(ut){return this.multiplyMatrices(this,ut)}premultiply(ut){return this.multiplyMatrices(ut,this)}multiplyMatrices(ut,ft){let pt=ut.elements,mt=ft.elements,gt=this.elements,_t=pt[0],xt=pt[4],vt=pt[8],yt=pt[12],Mt=pt[1],St=pt[5],bt=pt[9],Et=pt[13],At=pt[2],Ct=pt[6],It=pt[10],Tt=pt[14],wt=pt[3],Bt=pt[7],Lt=pt[11],Ft=pt[15],Vt=mt[0],zt=mt[4],Ht=mt[8],$t=mt[12],Ut=mt[1],Dt=mt[5],kt=mt[9],Kt=mt[13],jt=mt[2],Zt=mt[6],on=mt[10],tn=mt[14],dn=mt[3],Qt=mt[7],Sn=mt[11],bn=mt[15];return gt[0]=_t*Vt+xt*Ut+vt*jt+yt*dn,gt[4]=_t*zt+xt*Dt+vt*Zt+yt*Qt,gt[8]=_t*Ht+xt*kt+vt*on+yt*Sn,gt[12]=_t*$t+xt*Kt+vt*tn+yt*bn,gt[1]=Mt*Vt+St*Ut+bt*jt+Et*dn,gt[5]=Mt*zt+St*Dt+bt*Zt+Et*Qt,gt[9]=Mt*Ht+St*kt+bt*on+Et*Sn,gt[13]=Mt*$t+St*Kt+bt*tn+Et*bn,gt[2]=At*Vt+Ct*Ut+It*jt+Tt*dn,gt[6]=At*zt+Ct*Dt+It*Zt+Tt*Qt,gt[10]=At*Ht+Ct*kt+It*on+Tt*Sn,gt[14]=At*$t+Ct*Kt+It*tn+Tt*bn,gt[3]=wt*Vt+Bt*Ut+Lt*jt+Ft*dn,gt[7]=wt*zt+Bt*Dt+Lt*Zt+Ft*Qt,gt[11]=wt*Ht+Bt*kt+Lt*on+Ft*Sn,gt[15]=wt*$t+Bt*Kt+Lt*tn+Ft*bn,this}multiplyScalar(ut){let ft=this.elements;return ft[0]*=ut,ft[4]*=ut,ft[8]*=ut,ft[12]*=ut,ft[1]*=ut,ft[5]*=ut,ft[9]*=ut,ft[13]*=ut,ft[2]*=ut,ft[6]*=ut,ft[10]*=ut,ft[14]*=ut,ft[3]*=ut,ft[7]*=ut,ft[11]*=ut,ft[15]*=ut,this}determinant(){let ut=this.elements,ft=ut[0],pt=ut[4],mt=ut[8],gt=ut[12],_t=ut[1],xt=ut[5],vt=ut[9],yt=ut[13],Mt=ut[2],St=ut[6],bt=ut[10],Et=ut[14],At=ut[3],Ct=ut[7],It=ut[11],Tt=ut[15];return At*(+gt*vt*St-mt*yt*St-gt*xt*bt+pt*yt*bt+mt*xt*Et-pt*vt*Et)+Ct*(+ft*vt*Et-ft*yt*bt+gt*_t*bt-mt*_t*Et+mt*yt*Mt-gt*vt*Mt)+It*(+ft*yt*St-ft*xt*Et-gt*_t*St+pt*_t*Et+gt*xt*Mt-pt*yt*Mt)+Tt*(-mt*xt*Mt-ft*vt*St+ft*xt*bt+mt*_t*St-pt*_t*bt+pt*vt*Mt)}transpose(){let ut=this.elements,ft;return ft=ut[1],ut[1]=ut[4],ut[4]=ft,ft=ut[2],ut[2]=ut[8],ut[8]=ft,ft=ut[6],ut[6]=ut[9],ut[9]=ft,ft=ut[3],ut[3]=ut[12],ut[12]=ft,ft=ut[7],ut[7]=ut[13],ut[13]=ft,ft=ut[11],ut[11]=ut[14],ut[14]=ft,this}setPosition(ut,ft,pt){let mt=this.elements;if(ut.isVector3)mt[12]=ut.x,mt[13]=ut.y,mt[14]=ut.z;else mt[12]=ut,mt[13]=ft,mt[14]=pt;return this}invert(){let ut=this.elements,ft=ut[0],pt=ut[1],mt=ut[2],gt=ut[3],_t=ut[4],xt=ut[5],vt=ut[6],yt=ut[7],Mt=ut[8],St=ut[9],bt=ut[10],Et=ut[11],At=ut[12],Ct=ut[13],It=ut[14],Tt=ut[15],wt=St*It*yt-Ct*bt*yt+Ct*vt*Et-xt*It*Et-St*vt*Tt+xt*bt*Tt,Bt=At*bt*yt-Mt*It*yt-At*vt*Et+_t*It*Et+Mt*vt*Tt-_t*bt*Tt,Lt=Mt*Ct*yt-At*St*yt+At*xt*Et-_t*Ct*Et-Mt*xt*Tt+_t*St*Tt,Ft=At*St*vt-Mt*Ct*vt-At*xt*bt+_t*Ct*bt+Mt*xt*It-_t*St*It,Vt=ft*wt+pt*Bt+mt*Lt+gt*Ft;if(Vt===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let zt=1/Vt;return ut[0]=wt*zt,ut[1]=(Ct*bt*gt-St*It*gt-Ct*mt*Et+pt*It*Et+St*mt*Tt-pt*bt*Tt)*zt,ut[2]=(xt*It*gt-Ct*vt*gt+Ct*mt*yt-pt*It*yt-xt*mt*Tt+pt*vt*Tt)*zt,ut[3]=(St*vt*gt-xt*bt*gt-St*mt*yt+pt*bt*yt+xt*mt*Et-pt*vt*Et)*zt,ut[4]=Bt*zt,ut[5]=(Mt*It*gt-At*bt*gt+At*mt*Et-ft*It*Et-Mt*mt*Tt+ft*bt*Tt)*zt,ut[6]=(At*vt*gt-_t*It*gt-At*mt*yt+ft*It*yt+_t*mt*Tt-ft*vt*Tt)*zt,ut[7]=(_t*bt*gt-Mt*vt*gt+Mt*mt*yt-ft*bt*yt-_t*mt*Et+ft*vt*Et)*zt,ut[8]=Lt*zt,ut[9]=(At*St*gt-Mt*Ct*gt-At*pt*Et+ft*Ct*Et+Mt*pt*Tt-ft*St*Tt)*zt,ut[10]=(_t*Ct*gt-At*xt*gt+At*pt*yt-ft*Ct*yt-_t*pt*Tt+ft*xt*Tt)*zt,ut[11]=(Mt*xt*gt-_t*St*gt-Mt*pt*yt+ft*St*yt+_t*pt*Et-ft*xt*Et)*zt,ut[12]=Ft*zt,ut[13]=(Mt*Ct*mt-At*St*mt+At*pt*bt-ft*Ct*bt-Mt*pt*It+ft*St*It)*zt,ut[14]=(At*xt*mt-_t*Ct*mt-At*pt*vt+ft*Ct*vt+_t*pt*It-ft*xt*It)*zt,ut[15]=(_t*St*mt-Mt*xt*mt+Mt*pt*vt-ft*St*vt-_t*pt*bt+ft*xt*bt)*zt,this}scale(ut){let ft=this.elements,{x:pt,y:mt,z:gt}=ut;return ft[0]*=pt,ft[4]*=mt,ft[8]*=gt,ft[1]*=pt,ft[5]*=mt,ft[9]*=gt,ft[2]*=pt,ft[6]*=mt,ft[10]*=gt,ft[3]*=pt,ft[7]*=mt,ft[11]*=gt,this}getMaxScaleOnAxis(){let ut=this.elements,ft=ut[0]*ut[0]+ut[1]*ut[1]+ut[2]*ut[2],pt=ut[4]*ut[4]+ut[5]*ut[5]+ut[6]*ut[6],mt=ut[8]*ut[8]+ut[9]*ut[9]+ut[10]*ut[10];return Math.sqrt(Math.max(ft,pt,mt))}makeTranslation(ut,ft,pt){if(ut.isVector3)this.set(1,0,0,ut.x,0,1,0,ut.y,0,0,1,ut.z,0,0,0,1);else this.set(1,0,0,ut,0,1,0,ft,0,0,1,pt,0,0,0,1);return this}makeRotationX(ut){let ft=Math.cos(ut),pt=Math.sin(ut);return this.set(1,0,0,0,0,ft,-pt,0,0,pt,ft,0,0,0,0,1),this}makeRotationY(ut){let ft=Math.cos(ut),pt=Math.sin(ut);return this.set(ft,0,pt,0,0,1,0,0,-pt,0,ft,0,0,0,0,1),this}makeRotationZ(ut){let ft=Math.cos(ut),pt=Math.sin(ut);return this.set(ft,-pt,0,0,pt,ft,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(ut,ft){let pt=Math.cos(ft),mt=Math.sin(ft),gt=1-pt,{x:_t,y:xt,z:vt}=ut,yt=gt*_t,Mt=gt*xt;return this.set(yt*_t+pt,yt*xt-mt*vt,yt*vt+mt*xt,0,yt*xt+mt*vt,Mt*xt+pt,Mt*vt-mt*_t,0,yt*vt-mt*xt,Mt*vt+mt*_t,gt*vt*vt+pt,0,0,0,0,1),this}makeScale(ut,ft,pt){return this.set(ut,0,0,0,0,ft,0,0,0,0,pt,0,0,0,0,1),this}makeShear(ut,ft,pt,mt,gt,_t){return this.set(1,pt,gt,0,ut,1,_t,0,ft,mt,1,0,0,0,0,1),this}compose(ut,ft,pt){let mt=this.elements,{_x:gt,_y:_t,_z:xt,_w:vt}=ft,yt=gt+gt,Mt=_t+_t,St=xt+xt,bt=gt*yt,Et=gt*Mt,At=gt*St,Ct=_t*Mt,It=_t*St,Tt=xt*St,wt=vt*yt,Bt=vt*Mt,Lt=vt*St,{x:Ft,y:Vt,z:zt}=pt;return mt[0]=(1-(Ct+Tt))*Ft,mt[1]=(Et+Lt)*Ft,mt[2]=(At-Bt)*Ft,mt[3]=0,mt[4]=(Et-Lt)*Vt,mt[5]=(1-(bt+Tt))*Vt,mt[6]=(It+wt)*Vt,mt[7]=0,mt[8]=(At+Bt)*zt,mt[9]=(It-wt)*zt,mt[10]=(1-(bt+Ct))*zt,mt[11]=0,mt[12]=ut.x,mt[13]=ut.y,mt[14]=ut.z,mt[15]=1,this}decompose(ut,ft,pt){let mt=this.elements,gt=Hs.set(mt[0],mt[1],mt[2]).length(),_t=Hs.set(mt[4],mt[5],mt[6]).length(),xt=Hs.set(mt[8],mt[9],mt[10]).length();if(this.determinant()<0)gt=-gt;ut.x=mt[12],ut.y=mt[13],ut.z=mt[14],Vi.copy(this);let yt=1/gt,Mt=1/_t,St=1/xt;return Vi.elements[0]*=yt,Vi.elements[1]*=yt,Vi.elements[2]*=yt,Vi.elements[4]*=Mt,Vi.elements[5]*=Mt,Vi.elements[6]*=Mt,Vi.elements[8]*=St,Vi.elements[9]*=St,Vi.elements[10]*=St,ft.setFromRotationMatrix(Vi),pt.x=gt,pt.y=_t,pt.z=xt,this}makePerspective(ut,ft,pt,mt,gt,_t,xt=2000,vt=!1){let yt=this.elements,Mt=2*gt/(ft-ut),St=2*gt/(pt-mt),bt=(ft+ut)/(ft-ut),Et=(pt+mt)/(pt-mt),At,Ct;if(vt)At=gt/(_t-gt),Ct=_t*gt/(_t-gt);else if(xt===2000)At=-(_t+gt)/(_t-gt),Ct=-2*_t*gt/(_t-gt);else if(xt===2001)At=-_t/(_t-gt),Ct=-_t*gt/(_t-gt);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+xt);return yt[0]=Mt,yt[4]=0,yt[8]=bt,yt[12]=0,yt[1]=0,yt[5]=St,yt[9]=Et,yt[13]=0,yt[2]=0,yt[6]=0,yt[10]=At,yt[14]=Ct,yt[3]=0,yt[7]=0,yt[11]=-1,yt[15]=0,this}makeOrthographic(ut,ft,pt,mt,gt,_t,xt=2000,vt=!1){let yt=this.elements,Mt=2/(ft-ut),St=2/(pt-mt),bt=-(ft+ut)/(ft-ut),Et=-(pt+mt)/(pt-mt),At,Ct;if(vt)At=1/(_t-gt),Ct=_t/(_t-gt);else if(xt===2000)At=-2/(_t-gt),Ct=-(_t+gt)/(_t-gt);else if(xt===2001)At=-1/(_t-gt),Ct=-gt/(_t-gt);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+xt);return yt[0]=Mt,yt[4]=0,yt[8]=0,yt[12]=bt,yt[1]=0,yt[5]=St,yt[9]=0,yt[13]=Et,yt[2]=0,yt[6]=0,yt[10]=At,yt[14]=Ct,yt[3]=0,yt[7]=0,yt[11]=0,yt[15]=1,this}equals(ut){let ft=this.elements,pt=ut.elements;for(let mt=0;mt<16;mt++)if(ft[mt]!==pt[mt])return!1;return!0}fromArray(ut,ft=0){for(let pt=0;pt<16;pt++)this.elements[pt]=ut[pt+ft];return this}toArray(ut=[],ft=0){let pt=this.elements;return ut[ft]=pt[0],ut[ft+1]=pt[1],ut[ft+2]=pt[2],ut[ft+3]=pt[3],ut[ft+4]=pt[4],ut[ft+5]=pt[5],ut[ft+6]=pt[6],ut[ft+7]=pt[7],ut[ft+8]=pt[8],ut[ft+9]=pt[9],ut[ft+10]=pt[10],ut[ft+11]=pt[11],ut[ft+12]=pt[12],ut[ft+13]=pt[13],ut[ft+14]=pt[14],ut[ft+15]=pt[15],ut}}var Hs=new e,Vi=new s,Vu=new e(0,0,0),Wu=new e(1,1,1),fs=new e,Xr=new e,Li=new e,Xl=new s,ql=new L;class qi{constructor(ut=0,ft=0,pt=0,mt=qi.DEFAULT_ORDER){this.isEuler=!0,this._x=ut,this._y=ft,this._z=pt,this._order=mt}get x(){return this._x}set x(ut){this._x=ut,this._onChangeCallback()}get y(){return this._y}set y(ut){this._y=ut,this._onChangeCallback()}get z(){return this._z}set z(ut){this._z=ut,this._onChangeCallback()}get order(){return this._order}set order(ut){this._order=ut,this._onChangeCallback()}set(ut,ft,pt,mt=this._order){return this._x=ut,this._y=ft,this._z=pt,this._order=mt,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(ut){return this._x=ut._x,this._y=ut._y,this._z=ut._z,this._order=ut._order,this._onChangeCallback(),this}setFromRotationMatrix(ut,ft=this._order,pt=!0){let mt=ut.elements,gt=mt[0],_t=mt[4],xt=mt[8],vt=mt[1],yt=mt[5],Mt=mt[9],St=mt[2],bt=mt[6],Et=mt[10];switch(ft){case"XYZ":if(this._y=Math.asin(jn(xt,-1,1)),Math.abs(xt)<0.9999999)this._x=Math.atan2(-Mt,Et),this._z=Math.atan2(-_t,gt);else this._x=Math.atan2(bt,yt),this._z=0;break;case"YXZ":if(this._x=Math.asin(-jn(Mt,-1,1)),Math.abs(Mt)<0.9999999)this._y=Math.atan2(xt,Et),this._z=Math.atan2(vt,yt);else this._y=Math.atan2(-St,gt),this._z=0;break;case"ZXY":if(this._x=Math.asin(jn(bt,-1,1)),Math.abs(bt)<0.9999999)this._y=Math.atan2(-St,Et),this._z=Math.atan2(-_t,yt);else this._y=0,this._z=Math.atan2(vt,gt);break;case"ZYX":if(this._y=Math.asin(-jn(St,-1,1)),Math.abs(St)<0.9999999)this._x=Math.atan2(bt,Et),this._z=Math.atan2(vt,gt);else this._x=0,this._z=Math.atan2(-_t,yt);break;case"YZX":if(this._z=Math.asin(jn(vt,-1,1)),Math.abs(vt)<0.9999999)this._x=Math.atan2(-Mt,yt),this._y=Math.atan2(-St,gt);else this._x=0,this._y=Math.atan2(xt,Et);break;case"XZY":if(this._z=Math.asin(-jn(_t,-1,1)),Math.abs(_t)<0.9999999)this._x=Math.atan2(bt,yt),this._y=Math.atan2(xt,gt);else this._x=Math.atan2(-Mt,Et),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+ft)}if(this._order=ft,pt===!0)this._onChangeCallback();return this}setFromQuaternion(ut,ft,pt){return Xl.makeRotationFromQuaternion(ut),this.setFromRotationMatrix(Xl,ft,pt)}setFromVector3(ut,ft=this._order){return this.set(ut.x,ut.y,ut.z,ft)}reorder(ut){return ql.setFromEuler(this),this.setFromQuaternion(ql,ut)}equals(ut){return ut._x===this._x&&ut._y===this._y&&ut._z===this._z&&ut._order===this._order}fromArray(ut){if(this._x=ut[0],this._y=ut[1],this._z=ut[2],ut[3]!==void 0)this._order=ut[3];return this._onChangeCallback(),this}toArray(ut=[],ft=0){return ut[ft]=this._x,ut[ft+1]=this._y,ut[ft+2]=this._z,ut[ft+3]=this._order,ut}_onChange(ut){return this._onChangeCallback=ut,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qi.DEFAULT_ORDER="XYZ";class Lr{constructor(){this.mask=1}set(ut){this.mask=(1<<ut|0)>>>0}enable(ut){this.mask|=1<<ut|0}enableAll(){this.mask=-1}toggle(ut){this.mask^=1<<ut|0}disable(ut){this.mask&=~(1<<ut|0)}disableAll(){this.mask=0}test(ut){return(this.mask&ut.mask)!==0}isEnabled(ut){return(this.mask&(1<<ut|0))!==0}}var Xu=0,Yl=new e,Gs=new L,es=new s,qr=new e,dr=new e,qu=new e,Yu=new L,Zl=new e(1,0,0),Jl=new e(0,1,0),$l=new e(0,0,1),Kl={type:"added"},Zu={type:"removed"},Vs={type:"childadded",child:null},ja={type:"childremoved",child:null};class d extends _s{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=d.DEFAULT_UP.clone();let ut=new e,ft=new qi,pt=new L,mt=new e(1,1,1);function gt(){pt.setFromEuler(ft,!1)}function _t(){ft.setFromQuaternion(pt,void 0,!1)}ft._onChange(gt),pt._onChange(_t),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:ut},rotation:{configurable:!0,enumerable:!0,value:ft},quaternion:{configurable:!0,enumerable:!0,value:pt},scale:{configurable:!0,enumerable:!0,value:mt},modelViewMatrix:{value:new s},normalMatrix:{value:new Kn}}),this.matrix=new s,this.matrixWorld=new s,this.matrixAutoUpdate=d.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=d.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(ut){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(ut),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(ut){return this.quaternion.premultiply(ut),this}setRotationFromAxisAngle(ut,ft){this.quaternion.setFromAxisAngle(ut,ft)}setRotationFromEuler(ut){this.quaternion.setFromEuler(ut,!0)}setRotationFromMatrix(ut){this.quaternion.setFromRotationMatrix(ut)}setRotationFromQuaternion(ut){this.quaternion.copy(ut)}rotateOnAxis(ut,ft){return Gs.setFromAxisAngle(ut,ft),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(ut,ft){return Gs.setFromAxisAngle(ut,ft),this.quaternion.premultiply(Gs),this}rotateX(ut){return this.rotateOnAxis(Zl,ut)}rotateY(ut){return this.rotateOnAxis(Jl,ut)}rotateZ(ut){return this.rotateOnAxis($l,ut)}translateOnAxis(ut,ft){return Yl.copy(ut).applyQuaternion(this.quaternion),this.position.add(Yl.multiplyScalar(ft)),this}translateX(ut){return this.translateOnAxis(Zl,ut)}translateY(ut){return this.translateOnAxis(Jl,ut)}translateZ(ut){return this.translateOnAxis($l,ut)}localToWorld(ut){return this.updateWorldMatrix(!0,!1),ut.applyMatrix4(this.matrixWorld)}worldToLocal(ut){return this.updateWorldMatrix(!0,!1),ut.applyMatrix4(es.copy(this.matrixWorld).invert())}lookAt(ut,ft,pt){if(ut.isVector3)qr.copy(ut);else qr.set(ut,ft,pt);let mt=this.parent;if(this.updateWorldMatrix(!0,!1),dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)es.lookAt(dr,qr,this.up);else es.lookAt(qr,dr,this.up);if(this.quaternion.setFromRotationMatrix(es),mt)es.extractRotation(mt.matrixWorld),Gs.setFromRotationMatrix(es),this.quaternion.premultiply(Gs.invert())}add(ut){if(arguments.length>1){for(let ft=0;ft<arguments.length;ft++)this.add(arguments[ft]);return this}if(ut===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",ut),this;if(ut&&ut.isObject3D)ut.removeFromParent(),ut.parent=this,this.children.push(ut),ut.dispatchEvent(Kl),Vs.child=ut,this.dispatchEvent(Vs),Vs.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",ut);return this}remove(ut){if(arguments.length>1){for(let pt=0;pt<arguments.length;pt++)this.remove(arguments[pt]);return this}let ft=this.children.indexOf(ut);if(ft!==-1)ut.parent=null,this.children.splice(ft,1),ut.dispatchEvent(Zu),ja.child=ut,this.dispatchEvent(ja),ja.child=null;return this}removeFromParent(){let ut=this.parent;if(ut!==null)ut.remove(this);return this}clear(){return this.remove(...this.children)}attach(ut){if(this.updateWorldMatrix(!0,!1),es.copy(this.matrixWorld).invert(),ut.parent!==null)ut.parent.updateWorldMatrix(!0,!1),es.multiply(ut.parent.matrixWorld);return ut.applyMatrix4(es),ut.removeFromParent(),ut.parent=this,this.children.push(ut),ut.updateWorldMatrix(!1,!0),ut.dispatchEvent(Kl),Vs.child=ut,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(ut){return this.getObjectByProperty("id",ut)}getObjectByName(ut){return this.getObjectByProperty("name",ut)}getObjectByProperty(ut,ft){if(this[ut]===ft)return this;for(let pt=0,mt=this.children.length;pt<mt;pt++){let _t=this.children[pt].getObjectByProperty(ut,ft);if(_t!==void 0)return _t}return}getObjectsByProperty(ut,ft,pt=[]){if(this[ut]===ft)pt.push(this);let mt=this.children;for(let gt=0,_t=mt.length;gt<_t;gt++)mt[gt].getObjectsByProperty(ut,ft,pt);return pt}getWorldPosition(ut){return this.updateWorldMatrix(!0,!1),ut.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(ut){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,ut,qu),ut}getWorldScale(ut){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,Yu,ut),ut}getWorldDirection(ut){this.updateWorldMatrix(!0,!1);let ft=this.matrixWorld.elements;return ut.set(ft[8],ft[9],ft[10]).normalize()}raycast(){}traverse(ut){ut(this);let ft=this.children;for(let pt=0,mt=ft.length;pt<mt;pt++)ft[pt].traverse(ut)}traverseVisible(ut){if(this.visible===!1)return;ut(this);let ft=this.children;for(let pt=0,mt=ft.length;pt<mt;pt++)ft[pt].traverseVisible(ut)}traverseAncestors(ut){let ft=this.parent;if(ft!==null)ut(ft),ft.traverseAncestors(ut)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(ut){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||ut){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,ut=!0}let ft=this.children;for(let pt=0,mt=ft.length;pt<mt;pt++)ft[pt].updateMatrixWorld(ut)}updateWorldMatrix(ut,ft){let pt=this.parent;if(ut===!0&&pt!==null)pt.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(ft===!0){let mt=this.children;for(let gt=0,_t=mt.length;gt<_t;gt++)mt[gt].updateWorldMatrix(!1,!0)}}toJSON(ut){let ft=ut===void 0||typeof ut==="string",pt={};if(ft)ut={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},pt.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let mt={};if(mt.uuid=this.uuid,mt.type=this.type,this.name!=="")mt.name=this.name;if(this.castShadow===!0)mt.castShadow=!0;if(this.receiveShadow===!0)mt.receiveShadow=!0;if(this.visible===!1)mt.visible=!1;if(this.frustumCulled===!1)mt.frustumCulled=!1;if(this.renderOrder!==0)mt.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)mt.userData=this.userData;if(mt.layers=this.layers.mask,mt.matrix=this.matrix.toArray(),mt.up=this.up.toArray(),this.matrixAutoUpdate===!1)mt.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(mt.type="InstancedMesh",mt.count=this.count,mt.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)mt.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(mt.type="BatchedMesh",mt.perObjectFrustumCulled=this.perObjectFrustumCulled,mt.sortObjects=this.sortObjects,mt.drawRanges=this._drawRanges,mt.reservedRanges=this._reservedRanges,mt.geometryInfo=this._geometryInfo.map((xt)=>({...xt,boundingBox:xt.boundingBox?xt.boundingBox.toJSON():void 0,boundingSphere:xt.boundingSphere?xt.boundingSphere.toJSON():void 0})),mt.instanceInfo=this._instanceInfo.map((xt)=>({...xt})),mt.availableInstanceIds=this._availableInstanceIds.slice(),mt.availableGeometryIds=this._availableGeometryIds.slice(),mt.nextIndexStart=this._nextIndexStart,mt.nextVertexStart=this._nextVertexStart,mt.geometryCount=this._geometryCount,mt.maxInstanceCount=this._maxInstanceCount,mt.maxVertexCount=this._maxVertexCount,mt.maxIndexCount=this._maxIndexCount,mt.geometryInitialized=this._geometryInitialized,mt.matricesTexture=this._matricesTexture.toJSON(ut),mt.indirectTexture=this._indirectTexture.toJSON(ut),this._colorsTexture!==null)mt.colorsTexture=this._colorsTexture.toJSON(ut);if(this.boundingSphere!==null)mt.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)mt.boundingBox=this.boundingBox.toJSON()}function gt(xt,vt){if(xt[vt.uuid]===void 0)xt[vt.uuid]=vt.toJSON(ut);return vt.uuid}if(this.isScene){if(this.background){if(this.background.isColor)mt.background=this.background.toJSON();else if(this.background.isTexture)mt.background=this.background.toJSON(ut).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)mt.environment=this.environment.toJSON(ut).uuid}else if(this.isMesh||this.isLine||this.isPoints){mt.geometry=gt(ut.geometries,this.geometry);let xt=this.geometry.parameters;if(xt!==void 0&&xt.shapes!==void 0){let vt=xt.shapes;if(Array.isArray(vt))for(let yt=0,Mt=vt.length;yt<Mt;yt++){let St=vt[yt];gt(ut.shapes,St)}else gt(ut.shapes,vt)}}if(this.isSkinnedMesh){if(mt.bindMode=this.bindMode,mt.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)gt(ut.skeletons,this.skeleton),mt.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let xt=[];for(let vt=0,yt=this.material.length;vt<yt;vt++)xt.push(gt(ut.materials,this.material[vt]));mt.material=xt}else mt.material=gt(ut.materials,this.material);if(this.children.length>0){mt.children=[];for(let xt=0;xt<this.children.length;xt++)mt.children.push(this.children[xt].toJSON(ut).object)}if(this.animations.length>0){mt.animations=[];for(let xt=0;xt<this.animations.length;xt++){let vt=this.animations[xt];mt.animations.push(gt(ut.animations,vt))}}if(ft){let xt=_t(ut.geometries),vt=_t(ut.materials),yt=_t(ut.textures),Mt=_t(ut.images),St=_t(ut.shapes),bt=_t(ut.skeletons),Et=_t(ut.animations),At=_t(ut.nodes);if(xt.length>0)pt.geometries=xt;if(vt.length>0)pt.materials=vt;if(yt.length>0)pt.textures=yt;if(Mt.length>0)pt.images=Mt;if(St.length>0)pt.shapes=St;if(bt.length>0)pt.skeletons=bt;if(Et.length>0)pt.animations=Et;if(At.length>0)pt.nodes=At}return pt.object=mt,pt;function _t(xt){let vt=[];for(let yt in xt){let Mt=xt[yt];delete Mt.metadata,vt.push(Mt)}return vt}}clone(ut){return new this.constructor().copy(this,ut)}copy(ut,ft=!0){if(this.name=ut.name,this.up.copy(ut.up),this.position.copy(ut.position),this.rotation.order=ut.rotation.order,this.quaternion.copy(ut.quaternion),this.scale.copy(ut.scale),this.matrix.copy(ut.matrix),this.matrixWorld.copy(ut.matrixWorld),this.matrixAutoUpdate=ut.matrixAutoUpdate,this.matrixWorldAutoUpdate=ut.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=ut.matrixWorldNeedsUpdate,this.layers.mask=ut.layers.mask,this.visible=ut.visible,this.castShadow=ut.castShadow,this.receiveShadow=ut.receiveShadow,this.frustumCulled=ut.frustumCulled,this.renderOrder=ut.renderOrder,this.animations=ut.animations.slice(),this.userData=JSON.parse(JSON.stringify(ut.userData)),ft===!0)for(let pt=0;pt<ut.children.length;pt++){let mt=ut.children[pt];this.add(mt.clone())}return this}}d.DEFAULT_UP=new e(0,1,0);d.DEFAULT_MATRIX_AUTO_UPDATE=!0;d.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wi=new e,ns=new e,to=new e,is=new e,Ws=new e,Xs=new e,Ql=new e,eo=new e,no=new e,io=new e,so=new ri,ro=new ri,ao=new ri;class zi{constructor(ut=new e,ft=new e,pt=new e){this.a=ut,this.b=ft,this.c=pt}static getNormal(ut,ft,pt,mt){mt.subVectors(pt,ft),Wi.subVectors(ut,ft),mt.cross(Wi);let gt=mt.lengthSq();if(gt>0)return mt.multiplyScalar(1/Math.sqrt(gt));return mt.set(0,0,0)}static getBarycoord(ut,ft,pt,mt,gt){Wi.subVectors(mt,ft),ns.subVectors(pt,ft),to.subVectors(ut,ft);let _t=Wi.dot(Wi),xt=Wi.dot(ns),vt=Wi.dot(to),yt=ns.dot(ns),Mt=ns.dot(to),St=_t*yt-xt*xt;if(St===0)return gt.set(0,0,0),null;let bt=1/St,Et=(yt*vt-xt*Mt)*bt,At=(_t*Mt-xt*vt)*bt;return gt.set(1-Et-At,At,Et)}static containsPoint(ut,ft,pt,mt){if(this.getBarycoord(ut,ft,pt,mt,is)===null)return!1;return is.x>=0&&is.y>=0&&is.x+is.y<=1}static getInterpolation(ut,ft,pt,mt,gt,_t,xt,vt){if(this.getBarycoord(ut,ft,pt,mt,is)===null){if(vt.x=0,vt.y=0,"z"in vt)vt.z=0;if("w"in vt)vt.w=0;return null}return vt.setScalar(0),vt.addScaledVector(gt,is.x),vt.addScaledVector(_t,is.y),vt.addScaledVector(xt,is.z),vt}static getInterpolatedAttribute(ut,ft,pt,mt,gt,_t){return so.setScalar(0),ro.setScalar(0),ao.setScalar(0),so.fromBufferAttribute(ut,ft),ro.fromBufferAttribute(ut,pt),ao.fromBufferAttribute(ut,mt),_t.setScalar(0),_t.addScaledVector(so,gt.x),_t.addScaledVector(ro,gt.y),_t.addScaledVector(ao,gt.z),_t}static isFrontFacing(ut,ft,pt,mt){return Wi.subVectors(pt,ft),ns.subVectors(ut,ft),Wi.cross(ns).dot(mt)<0?!0:!1}set(ut,ft,pt){return this.a.copy(ut),this.b.copy(ft),this.c.copy(pt),this}setFromPointsAndIndices(ut,ft,pt,mt){return this.a.copy(ut[ft]),this.b.copy(ut[pt]),this.c.copy(ut[mt]),this}setFromAttributeAndIndices(ut,ft,pt,mt){return this.a.fromBufferAttribute(ut,ft),this.b.fromBufferAttribute(ut,pt),this.c.fromBufferAttribute(ut,mt),this}clone(){return new this.constructor().copy(this)}copy(ut){return this.a.copy(ut.a),this.b.copy(ut.b),this.c.copy(ut.c),this}getArea(){return Wi.subVectors(this.c,this.b),ns.subVectors(this.a,this.b),Wi.cross(ns).length()*0.5}getMidpoint(ut){return ut.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(ut){return zi.getNormal(this.a,this.b,this.c,ut)}getPlane(ut){return ut.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(ut,ft){return zi.getBarycoord(ut,this.a,this.b,this.c,ft)}getInterpolation(ut,ft,pt,mt,gt){return zi.getInterpolation(ut,this.a,this.b,this.c,ft,pt,mt,gt)}containsPoint(ut){return zi.containsPoint(ut,this.a,this.b,this.c)}isFrontFacing(ut){return zi.isFrontFacing(this.a,this.b,this.c,ut)}intersectsBox(ut){return ut.intersectsTriangle(this)}closestPointToPoint(ut,ft){let pt=this.a,mt=this.b,gt=this.c,_t,xt;Ws.subVectors(mt,pt),Xs.subVectors(gt,pt),eo.subVectors(ut,pt);let vt=Ws.dot(eo),yt=Xs.dot(eo);if(vt<=0&&yt<=0)return ft.copy(pt);no.subVectors(ut,mt);let Mt=Ws.dot(no),St=Xs.dot(no);if(Mt>=0&&St<=Mt)return ft.copy(mt);let bt=vt*St-Mt*yt;if(bt<=0&&vt>=0&&Mt<=0)return _t=vt/(vt-Mt),ft.copy(pt).addScaledVector(Ws,_t);io.subVectors(ut,gt);let Et=Ws.dot(io),At=Xs.dot(io);if(At>=0&&Et<=At)return ft.copy(gt);let Ct=Et*yt-vt*At;if(Ct<=0&&yt>=0&&At<=0)return xt=yt/(yt-At),ft.copy(pt).addScaledVector(Xs,xt);let It=Mt*At-Et*St;if(It<=0&&St-Mt>=0&&Et-At>=0)return Ql.subVectors(gt,mt),xt=(St-Mt)/(St-Mt+(Et-At)),ft.copy(mt).addScaledVector(Ql,xt);let Tt=1/(It+Ct+bt);return _t=Ct*Tt,xt=bt*Tt,ft.copy(pt).addScaledVector(Ws,_t).addScaledVector(Xs,xt)}equals(ut){return ut.a.equals(this.a)&&ut.b.equals(this.b)&&ut.c.equals(this.c)}}var Sh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},Yr={h:0,s:0,l:0};function oo(ut,ft,pt){if(pt<0)pt+=1;if(pt>1)pt-=1;if(pt<0.16666666666666666)return ut+(ft-ut)*6*pt;if(pt<0.5)return ft;if(pt<0.6666666666666666)return ut+(ft-ut)*6*(0.6666666666666666-pt);return ut}class i{constructor(ut,ft,pt){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(ut,ft,pt)}set(ut,ft,pt){if(ft===void 0&&pt===void 0){let mt=ut;if(mt&&mt.isColor)this.copy(mt);else if(typeof mt==="number")this.setHex(mt);else if(typeof mt==="string")this.setStyle(mt)}else this.setRGB(ut,ft,pt);return this}setScalar(ut){return this.r=ut,this.g=ut,this.b=ut,this}setHex(ut,ft="srgb"){return ut=Math.floor(ut),this.r=(ut>>16&255)/255,this.g=(ut>>8&255)/255,this.b=(ut&255)/255,o.colorSpaceToWorking(this,ft),this}setRGB(ut,ft,pt,mt=o.workingColorSpace){return this.r=ut,this.g=ft,this.b=pt,o.colorSpaceToWorking(this,mt),this}setHSL(ut,ft,pt,mt=o.workingColorSpace){if(ut=el(ut,1),ft=jn(ft,0,1),pt=jn(pt,0,1),ft===0)this.r=this.g=this.b=pt;else{let gt=pt<=0.5?pt*(1+ft):pt+ft-pt*ft,_t=2*pt-gt;this.r=oo(_t,gt,ut+0.3333333333333333),this.g=oo(_t,gt,ut),this.b=oo(_t,gt,ut-0.3333333333333333)}return o.colorSpaceToWorking(this,mt),this}setStyle(ut,ft="srgb"){function pt(gt){if(gt===void 0)return;if(parseFloat(gt)<1)console.warn("THREE.Color: Alpha component of "+ut+" will be ignored.")}let mt;if(mt=/^(\w+)\(([^\)]*)\)/.exec(ut)){let gt,_t=mt[1],xt=mt[2];switch(_t){case"rgb":case"rgba":if(gt=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(xt))return pt(gt[4]),this.setRGB(Math.min(255,parseInt(gt[1],10))/255,Math.min(255,parseInt(gt[2],10))/255,Math.min(255,parseInt(gt[3],10))/255,ft);if(gt=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(xt))return pt(gt[4]),this.setRGB(Math.min(100,parseInt(gt[1],10))/100,Math.min(100,parseInt(gt[2],10))/100,Math.min(100,parseInt(gt[3],10))/100,ft);break;case"hsl":case"hsla":if(gt=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(xt))return pt(gt[4]),this.setHSL(parseFloat(gt[1])/360,parseFloat(gt[2])/100,parseFloat(gt[3])/100,ft);break;default:console.warn("THREE.Color: Unknown color model "+ut)}}else if(mt=/^\#([A-Fa-f\d]+)$/.exec(ut)){let gt=mt[1],_t=gt.length;if(_t===3)return this.setRGB(parseInt(gt.charAt(0),16)/15,parseInt(gt.charAt(1),16)/15,parseInt(gt.charAt(2),16)/15,ft);else if(_t===6)return this.setHex(parseInt(gt,16),ft);else console.warn("THREE.Color: Invalid hex color "+ut)}else if(ut&&ut.length>0)return this.setColorName(ut,ft);return this}setColorName(ut,ft="srgb"){let pt=Sh[ut.toLowerCase()];if(pt!==void 0)this.setHex(pt,ft);else console.warn("THREE.Color: Unknown color "+ut);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(ut){return this.r=ut.r,this.g=ut.g,this.b=ut.b,this}copySRGBToLinear(ut){return this.r=os(ut.r),this.g=os(ut.g),this.b=os(ut.b),this}copyLinearToSRGB(ut){return this.r=Ks(ut.r),this.g=Ks(ut.g),this.b=Ks(ut.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(ut="srgb"){return o.workingToColorSpace(Ti.copy(this),ut),Math.round(jn(Ti.r*255,0,255))*65536+Math.round(jn(Ti.g*255,0,255))*256+Math.round(jn(Ti.b*255,0,255))}getHexString(ut="srgb"){return("000000"+this.getHex(ut).toString(16)).slice(-6)}getHSL(ut,ft=o.workingColorSpace){o.workingToColorSpace(Ti.copy(this),ft);let{r:pt,g:mt,b:gt}=Ti,_t=Math.max(pt,mt,gt),xt=Math.min(pt,mt,gt),vt,yt,Mt=(xt+_t)/2;if(xt===_t)vt=0,yt=0;else{let St=_t-xt;switch(yt=Mt<=0.5?St/(_t+xt):St/(2-_t-xt),_t){case pt:vt=(mt-gt)/St+(mt<gt?6:0);break;case mt:vt=(gt-pt)/St+2;break;case gt:vt=(pt-mt)/St+4;break}vt/=6}return ut.h=vt,ut.s=yt,ut.l=Mt,ut}getRGB(ut,ft=o.workingColorSpace){return o.workingToColorSpace(Ti.copy(this),ft),ut.r=Ti.r,ut.g=Ti.g,ut.b=Ti.b,ut}getStyle(ut="srgb"){o.workingToColorSpace(Ti.copy(this),ut);let{r:ft,g:pt,b:mt}=Ti;if(ut!=="srgb")return`color(${ut} ${ft.toFixed(3)} ${pt.toFixed(3)} ${mt.toFixed(3)})`;return`rgb(${Math.round(ft*255)},${Math.round(pt*255)},${Math.round(mt*255)})`}offsetHSL(ut,ft,pt){return this.getHSL(ps),this.setHSL(ps.h+ut,ps.s+ft,ps.l+pt)}add(ut){return this.r+=ut.r,this.g+=ut.g,this.b+=ut.b,this}addColors(ut,ft){return this.r=ut.r+ft.r,this.g=ut.g+ft.g,this.b=ut.b+ft.b,this}addScalar(ut){return this.r+=ut,this.g+=ut,this.b+=ut,this}sub(ut){return this.r=Math.max(0,this.r-ut.r),this.g=Math.max(0,this.g-ut.g),this.b=Math.max(0,this.b-ut.b),this}multiply(ut){return this.r*=ut.r,this.g*=ut.g,this.b*=ut.b,this}multiplyScalar(ut){return this.r*=ut,this.g*=ut,this.b*=ut,this}lerp(ut,ft){return this.r+=(ut.r-this.r)*ft,this.g+=(ut.g-this.g)*ft,this.b+=(ut.b-this.b)*ft,this}lerpColors(ut,ft,pt){return this.r=ut.r+(ft.r-ut.r)*pt,this.g=ut.g+(ft.g-ut.g)*pt,this.b=ut.b+(ft.b-ut.b)*pt,this}lerpHSL(ut,ft){this.getHSL(ps),ut.getHSL(Yr);let pt=yr(ps.h,Yr.h,ft),mt=yr(ps.s,Yr.s,ft),gt=yr(ps.l,Yr.l,ft);return this.setHSL(pt,mt,gt),this}setFromVector3(ut){return this.r=ut.x,this.g=ut.y,this.b=ut.z,this}applyMatrix3(ut){let ft=this.r,pt=this.g,mt=this.b,gt=ut.elements;return this.r=gt[0]*ft+gt[3]*pt+gt[6]*mt,this.g=gt[1]*ft+gt[4]*pt+gt[7]*mt,this.b=gt[2]*ft+gt[5]*pt+gt[8]*mt,this}equals(ut){return ut.r===this.r&&ut.g===this.g&&ut.b===this.b}fromArray(ut,ft=0){return this.r=ut[ft],this.g=ut[ft+1],this.b=ut[ft+2],this}toArray(ut=[],ft=0){return ut[ft]=this.r,ut[ft+1]=this.g,ut[ft+2]=this.b,ut}fromBufferAttribute(ut,ft){return this.r=ut.getX(ft),this.g=ut.getY(ft),this.b=ut.getZ(ft),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Ti=new i;i.NAMES=Sh;var Ju=0;class R extends _s{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new i(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(ut){if(this._alphaTest>0!==ut>0)this.version++;this._alphaTest=ut}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(ut){if(ut===void 0)return;for(let ft in ut){let pt=ut[ft];if(pt===void 0){console.warn(`THREE.Material: parameter '${ft}' has value of undefined.`);continue}let mt=this[ft];if(mt===void 0){console.warn(`THREE.Material: '${ft}' is not a property of THREE.${this.type}.`);continue}if(mt&&mt.isColor)mt.set(pt);else if(mt&&mt.isVector3&&(pt&&pt.isVector3))mt.copy(pt);else this[ft]=pt}}toJSON(ut){let ft=ut===void 0||typeof ut==="string";if(ft)ut={textures:{},images:{}};let pt={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(pt.uuid=this.uuid,pt.type=this.type,this.name!=="")pt.name=this.name;if(this.color&&this.color.isColor)pt.color=this.color.getHex();if(this.roughness!==void 0)pt.roughness=this.roughness;if(this.metalness!==void 0)pt.metalness=this.metalness;if(this.sheen!==void 0)pt.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)pt.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)pt.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)pt.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)pt.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)pt.specular=this.specular.getHex();if(this.specularIntensity!==void 0)pt.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)pt.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)pt.shininess=this.shininess;if(this.clearcoat!==void 0)pt.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)pt.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)pt.clearcoatMap=this.clearcoatMap.toJSON(ut).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)pt.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(ut).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)pt.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(ut).uuid,pt.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)pt.sheenColorMap=this.sheenColorMap.toJSON(ut).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)pt.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(ut).uuid;if(this.dispersion!==void 0)pt.dispersion=this.dispersion;if(this.iridescence!==void 0)pt.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)pt.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)pt.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)pt.iridescenceMap=this.iridescenceMap.toJSON(ut).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)pt.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(ut).uuid;if(this.anisotropy!==void 0)pt.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)pt.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)pt.anisotropyMap=this.anisotropyMap.toJSON(ut).uuid;if(this.map&&this.map.isTexture)pt.map=this.map.toJSON(ut).uuid;if(this.matcap&&this.matcap.isTexture)pt.matcap=this.matcap.toJSON(ut).uuid;if(this.alphaMap&&this.alphaMap.isTexture)pt.alphaMap=this.alphaMap.toJSON(ut).uuid;if(this.lightMap&&this.lightMap.isTexture)pt.lightMap=this.lightMap.toJSON(ut).uuid,pt.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)pt.aoMap=this.aoMap.toJSON(ut).uuid,pt.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)pt.bumpMap=this.bumpMap.toJSON(ut).uuid,pt.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)pt.normalMap=this.normalMap.toJSON(ut).uuid,pt.normalMapType=this.normalMapType,pt.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)pt.displacementMap=this.displacementMap.toJSON(ut).uuid,pt.displacementScale=this.displacementScale,pt.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)pt.roughnessMap=this.roughnessMap.toJSON(ut).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)pt.metalnessMap=this.metalnessMap.toJSON(ut).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)pt.emissiveMap=this.emissiveMap.toJSON(ut).uuid;if(this.specularMap&&this.specularMap.isTexture)pt.specularMap=this.specularMap.toJSON(ut).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)pt.specularIntensityMap=this.specularIntensityMap.toJSON(ut).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)pt.specularColorMap=this.specularColorMap.toJSON(ut).uuid;if(this.envMap&&this.envMap.isTexture){if(pt.envMap=this.envMap.toJSON(ut).uuid,this.combine!==void 0)pt.combine=this.combine}if(this.envMapRotation!==void 0)pt.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)pt.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)pt.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)pt.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)pt.gradientMap=this.gradientMap.toJSON(ut).uuid;if(this.transmission!==void 0)pt.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)pt.transmissionMap=this.transmissionMap.toJSON(ut).uuid;if(this.thickness!==void 0)pt.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)pt.thicknessMap=this.thicknessMap.toJSON(ut).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)pt.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)pt.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)pt.size=this.size;if(this.shadowSide!==null)pt.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)pt.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)pt.blending=this.blending;if(this.side!==0)pt.side=this.side;if(this.vertexColors===!0)pt.vertexColors=!0;if(this.opacity<1)pt.opacity=this.opacity;if(this.transparent===!0)pt.transparent=!0;if(this.blendSrc!==204)pt.blendSrc=this.blendSrc;if(this.blendDst!==205)pt.blendDst=this.blendDst;if(this.blendEquation!==100)pt.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)pt.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)pt.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)pt.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)pt.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)pt.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)pt.depthFunc=this.depthFunc;if(this.depthTest===!1)pt.depthTest=this.depthTest;if(this.depthWrite===!1)pt.depthWrite=this.depthWrite;if(this.colorWrite===!1)pt.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)pt.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)pt.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)pt.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)pt.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)pt.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)pt.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)pt.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)pt.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)pt.rotation=this.rotation;if(this.polygonOffset===!0)pt.polygonOffset=!0;if(this.polygonOffsetFactor!==0)pt.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)pt.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)pt.linewidth=this.linewidth;if(this.dashSize!==void 0)pt.dashSize=this.dashSize;if(this.gapSize!==void 0)pt.gapSize=this.gapSize;if(this.scale!==void 0)pt.scale=this.scale;if(this.dithering===!0)pt.dithering=!0;if(this.alphaTest>0)pt.alphaTest=this.alphaTest;if(this.alphaHash===!0)pt.alphaHash=!0;if(this.alphaToCoverage===!0)pt.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)pt.premultipliedAlpha=!0;if(this.forceSinglePass===!0)pt.forceSinglePass=!0;if(this.wireframe===!0)pt.wireframe=!0;if(this.wireframeLinewidth>1)pt.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")pt.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")pt.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)pt.flatShading=!0;if(this.visible===!1)pt.visible=!1;if(this.toneMapped===!1)pt.toneMapped=!1;if(this.fog===!1)pt.fog=!1;if(Object.keys(this.userData).length>0)pt.userData=this.userData;function mt(gt){let _t=[];for(let xt in gt){let vt=gt[xt];delete vt.metadata,_t.push(vt)}return _t}if(ft){let gt=mt(ut.textures),_t=mt(ut.images);if(gt.length>0)pt.textures=gt;if(_t.length>0)pt.images=_t}return pt}clone(){return new this.constructor().copy(this)}copy(ut){this.name=ut.name,this.blending=ut.blending,this.side=ut.side,this.vertexColors=ut.vertexColors,this.opacity=ut.opacity,this.transparent=ut.transparent,this.blendSrc=ut.blendSrc,this.blendDst=ut.blendDst,this.blendEquation=ut.blendEquation,this.blendSrcAlpha=ut.blendSrcAlpha,this.blendDstAlpha=ut.blendDstAlpha,this.blendEquationAlpha=ut.blendEquationAlpha,this.blendColor.copy(ut.blendColor),this.blendAlpha=ut.blendAlpha,this.depthFunc=ut.depthFunc,this.depthTest=ut.depthTest,this.depthWrite=ut.depthWrite,this.stencilWriteMask=ut.stencilWriteMask,this.stencilFunc=ut.stencilFunc,this.stencilRef=ut.stencilRef,this.stencilFuncMask=ut.stencilFuncMask,this.stencilFail=ut.stencilFail,this.stencilZFail=ut.stencilZFail,this.stencilZPass=ut.stencilZPass,this.stencilWrite=ut.stencilWrite;let ft=ut.clippingPlanes,pt=null;if(ft!==null){let mt=ft.length;pt=Array(mt);for(let gt=0;gt!==mt;++gt)pt[gt]=ft[gt].clone()}return this.clippingPlanes=pt,this.clipIntersection=ut.clipIntersection,this.clipShadows=ut.clipShadows,this.shadowSide=ut.shadowSide,this.colorWrite=ut.colorWrite,this.precision=ut.precision,this.polygonOffset=ut.polygonOffset,this.polygonOffsetFactor=ut.polygonOffsetFactor,this.polygonOffsetUnits=ut.polygonOffsetUnits,this.dithering=ut.dithering,this.alphaTest=ut.alphaTest,this.alphaHash=ut.alphaHash,this.alphaToCoverage=ut.alphaToCoverage,this.premultipliedAlpha=ut.premultipliedAlpha,this.forceSinglePass=ut.forceSinglePass,this.visible=ut.visible,this.toneMapped=ut.toneMapped,this.userData=JSON.parse(JSON.stringify(ut.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(ut){if(ut===!0)this.version++}}class r extends R{constructor(ut){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new i(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(ut)}copy(ut){return super.copy(ut),this.color.copy(ut.color),this.map=ut.map,this.lightMap=ut.lightMap,this.lightMapIntensity=ut.lightMapIntensity,this.aoMap=ut.aoMap,this.aoMapIntensity=ut.aoMapIntensity,this.specularMap=ut.specularMap,this.alphaMap=ut.alphaMap,this.envMap=ut.envMap,this.envMapRotation.copy(ut.envMapRotation),this.combine=ut.combine,this.reflectivity=ut.reflectivity,this.refractionRatio=ut.refractionRatio,this.wireframe=ut.wireframe,this.wireframeLinewidth=ut.wireframeLinewidth,this.wireframeLinecap=ut.wireframeLinecap,this.wireframeLinejoin=ut.wireframeLinejoin,this.fog=ut.fog,this}}var as=$u();function $u(){let ut=new ArrayBuffer(4),ft=new Float32Array(ut),pt=new Uint32Array(ut),mt=new Uint32Array(512),gt=new Uint32Array(512);for(let yt=0;yt<256;++yt){let Mt=yt-127;if(Mt<-27)mt[yt]=0,mt[yt|256]=32768,gt[yt]=24,gt[yt|256]=24;else if(Mt<-14)mt[yt]=1024>>-Mt-14,mt[yt|256]=1024>>-Mt-14|32768,gt[yt]=-Mt-1,gt[yt|256]=-Mt-1;else if(Mt<=15)mt[yt]=Mt+15<<10,mt[yt|256]=Mt+15<<10|32768,gt[yt]=13,gt[yt|256]=13;else if(Mt<128)mt[yt]=31744,mt[yt|256]=64512,gt[yt]=24,gt[yt|256]=24;else mt[yt]=31744,mt[yt|256]=64512,gt[yt]=13,gt[yt|256]=13}let _t=new Uint32Array(2048),xt=new Uint32Array(64),vt=new Uint32Array(64);for(let yt=1;yt<1024;++yt){let Mt=yt<<13,St=0;while((Mt&8388608)===0)Mt<<=1,St-=8388608;Mt&=-8388609,St+=947912704,_t[yt]=Mt|St}for(let yt=1024;yt<2048;++yt)_t[yt]=939524096+(yt-1024<<13);for(let yt=1;yt<31;++yt)xt[yt]=yt<<23;xt[31]=1199570944,xt[32]=2147483648;for(let yt=33;yt<63;++yt)xt[yt]=2147483648+(yt-32<<23);xt[63]=3347054592;for(let yt=1;yt<64;++yt)if(yt!==32)vt[yt]=1024;return{floatView:ft,uint32View:pt,baseTable:mt,shiftTable:gt,mantissaTable:_t,exponentTable:xt,offsetTable:vt}}function Ku(ut){if(Math.abs(ut)>65504)console.warn("THREE.DataUtils.toHalfFloat(): Value out of range.");ut=jn(ut,-65504,65504),as.floatView[0]=ut;let ft=as.uint32View[0],pt=ft>>23&511;return as.baseTable[pt]+((ft&8388607)>>as.shiftTable[pt])}function Qu(ut){let ft=ut>>10;return as.uint32View[0]=as.mantissaTable[as.offsetTable[ft]+(ut&1023)]+as.exponentTable[ft],as.floatView[0]}class ae{static toHalfFloat(ut){return Ku(ut)}static fromHalfFloat(ut){return Qu(ut)}}var yi=new e,Zr=new t,ju=0;class f{constructor(ut,ft,pt=!1){if(Array.isArray(ut))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ju++}),this.name="",this.array=ut,this.itemSize=ft,this.count=ut!==void 0?ut.length/ft:0,this.normalized=pt,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(ut){if(ut===!0)this.version++}setUsage(ut){return this.usage=ut,this}addUpdateRange(ut,ft){this.updateRanges.push({start:ut,count:ft})}clearUpdateRanges(){this.updateRanges.length=0}copy(ut){return this.name=ut.name,this.array=new ut.array.constructor(ut.array),this.itemSize=ut.itemSize,this.count=ut.count,this.normalized=ut.normalized,this.usage=ut.usage,this.gpuType=ut.gpuType,this}copyAt(ut,ft,pt){ut*=this.itemSize,pt*=ft.itemSize;for(let mt=0,gt=this.itemSize;mt<gt;mt++)this.array[ut+mt]=ft.array[pt+mt];return this}copyArray(ut){return this.array.set(ut),this}applyMatrix3(ut){if(this.itemSize===2)for(let ft=0,pt=this.count;ft<pt;ft++)Zr.fromBufferAttribute(this,ft),Zr.applyMatrix3(ut),this.setXY(ft,Zr.x,Zr.y);else if(this.itemSize===3)for(let ft=0,pt=this.count;ft<pt;ft++)yi.fromBufferAttribute(this,ft),yi.applyMatrix3(ut),this.setXYZ(ft,yi.x,yi.y,yi.z);return this}applyMatrix4(ut){for(let ft=0,pt=this.count;ft<pt;ft++)yi.fromBufferAttribute(this,ft),yi.applyMatrix4(ut),this.setXYZ(ft,yi.x,yi.y,yi.z);return this}applyNormalMatrix(ut){for(let ft=0,pt=this.count;ft<pt;ft++)yi.fromBufferAttribute(this,ft),yi.applyNormalMatrix(ut),this.setXYZ(ft,yi.x,yi.y,yi.z);return this}transformDirection(ut){for(let ft=0,pt=this.count;ft<pt;ft++)yi.fromBufferAttribute(this,ft),yi.transformDirection(ut),this.setXYZ(ft,yi.x,yi.y,yi.z);return this}set(ut,ft=0){return this.array.set(ut,ft),this}getComponent(ut,ft){let pt=this.array[ut*this.itemSize+ft];if(this.normalized)pt=Xi(pt,this.array);return pt}setComponent(ut,ft,pt){if(this.normalized)pt=ai(pt,this.array);return this.array[ut*this.itemSize+ft]=pt,this}getX(ut){let ft=this.array[ut*this.itemSize];if(this.normalized)ft=Xi(ft,this.array);return ft}setX(ut,ft){if(this.normalized)ft=ai(ft,this.array);return this.array[ut*this.itemSize]=ft,this}getY(ut){let ft=this.array[ut*this.itemSize+1];if(this.normalized)ft=Xi(ft,this.array);return ft}setY(ut,ft){if(this.normalized)ft=ai(ft,this.array);return this.array[ut*this.itemSize+1]=ft,this}getZ(ut){let ft=this.array[ut*this.itemSize+2];if(this.normalized)ft=Xi(ft,this.array);return ft}setZ(ut,ft){if(this.normalized)ft=ai(ft,this.array);return this.array[ut*this.itemSize+2]=ft,this}getW(ut){let ft=this.array[ut*this.itemSize+3];if(this.normalized)ft=Xi(ft,this.array);return ft}setW(ut,ft){if(this.normalized)ft=ai(ft,this.array);return this.array[ut*this.itemSize+3]=ft,this}setXY(ut,ft,pt){if(ut*=this.itemSize,this.normalized)ft=ai(ft,this.array),pt=ai(pt,this.array);return this.array[ut+0]=ft,this.array[ut+1]=pt,this}setXYZ(ut,ft,pt,mt){if(ut*=this.itemSize,this.normalized)ft=ai(ft,this.array),pt=ai(pt,this.array),mt=ai(mt,this.array);return this.array[ut+0]=ft,this.array[ut+1]=pt,this.array[ut+2]=mt,this}setXYZW(ut,ft,pt,mt,gt){if(ut*=this.itemSize,this.normalized)ft=ai(ft,this.array),pt=ai(pt,this.array),mt=ai(mt,this.array),gt=ai(gt,this.array);return this.array[ut+0]=ft,this.array[ut+1]=pt,this.array[ut+2]=mt,this.array[ut+3]=gt,this}onUpload(ut){return this.onUploadCallback=ut,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let ut={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")ut.name=this.name;if(this.usage!==35044)ut.usage=this.usage;return ut}}class Aa extends f{constructor(ut,ft,pt){super(new Uint16Array(ut),ft,pt)}}class wa extends f{constructor(ut,ft,pt){super(new Uint32Array(ut),ft,pt)}}class mi extends f{constructor(ut,ft,pt){super(new Float32Array(ut),ft,pt)}}var td=0,Bi=new s,lo=new d,qs=new e,Di=new D,fr=new D,bi=new e;class g extends _s{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(ut){if(Array.isArray(ut))this.index=new((nl(ut))?wa:Aa)(ut,1);else this.index=ut;return this}setIndirect(ut){return this.indirect=ut,this}getIndirect(){return this.indirect}getAttribute(ut){return this.attributes[ut]}setAttribute(ut,ft){return this.attributes[ut]=ft,this}deleteAttribute(ut){return delete this.attributes[ut],this}hasAttribute(ut){return this.attributes[ut]!==void 0}addGroup(ut,ft,pt=0){this.groups.push({start:ut,count:ft,materialIndex:pt})}clearGroups(){this.groups=[]}setDrawRange(ut,ft){this.drawRange.start=ut,this.drawRange.count=ft}applyMatrix4(ut){let ft=this.attributes.position;if(ft!==void 0)ft.applyMatrix4(ut),ft.needsUpdate=!0;let pt=this.attributes.normal;if(pt!==void 0){let gt=new Kn().getNormalMatrix(ut);pt.applyNormalMatrix(gt),pt.needsUpdate=!0}let mt=this.attributes.tangent;if(mt!==void 0)mt.transformDirection(ut),mt.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(ut){return Bi.makeRotationFromQuaternion(ut),this.applyMatrix4(Bi),this}rotateX(ut){return Bi.makeRotationX(ut),this.applyMatrix4(Bi),this}rotateY(ut){return Bi.makeRotationY(ut),this.applyMatrix4(Bi),this}rotateZ(ut){return Bi.makeRotationZ(ut),this.applyMatrix4(Bi),this}translate(ut,ft,pt){return Bi.makeTranslation(ut,ft,pt),this.applyMatrix4(Bi),this}scale(ut,ft,pt){return Bi.makeScale(ut,ft,pt),this.applyMatrix4(Bi),this}lookAt(ut){return lo.lookAt(ut),lo.updateMatrix(),this.applyMatrix4(lo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(ut){let ft=this.getAttribute("position");if(ft===void 0){let pt=[];for(let mt=0,gt=ut.length;mt<gt;mt++){let _t=ut[mt];pt.push(_t.x,_t.y,_t.z||0)}this.setAttribute("position",new mi(pt,3))}else{let pt=Math.min(ut.length,ft.count);for(let mt=0;mt<pt;mt++){let gt=ut[mt];ft.setXYZ(mt,gt.x,gt.y,gt.z||0)}if(ut.length>ft.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");ft.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new D;let ut=this.attributes.position,ft=this.morphAttributes.position;if(ut&&ut.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new e(-1/0,-1/0,-1/0),new e(1/0,1/0,1/0));return}if(ut!==void 0){if(this.boundingBox.setFromBufferAttribute(ut),ft)for(let pt=0,mt=ft.length;pt<mt;pt++){let gt=ft[pt];if(Di.setFromBufferAttribute(gt),this.morphTargetsRelative)bi.addVectors(this.boundingBox.min,Di.min),this.boundingBox.expandByPoint(bi),bi.addVectors(this.boundingBox.max,Di.max),this.boundingBox.expandByPoint(bi);else this.boundingBox.expandByPoint(Di.min),this.boundingBox.expandByPoint(Di.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new T;let ut=this.attributes.position,ft=this.morphAttributes.position;if(ut&&ut.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new e,1/0);return}if(ut){let pt=this.boundingSphere.center;if(Di.setFromBufferAttribute(ut),ft)for(let gt=0,_t=ft.length;gt<_t;gt++){let xt=ft[gt];if(fr.setFromBufferAttribute(xt),this.morphTargetsRelative)bi.addVectors(Di.min,fr.min),Di.expandByPoint(bi),bi.addVectors(Di.max,fr.max),Di.expandByPoint(bi);else Di.expandByPoint(fr.min),Di.expandByPoint(fr.max)}Di.getCenter(pt);let mt=0;for(let gt=0,_t=ut.count;gt<_t;gt++)bi.fromBufferAttribute(ut,gt),mt=Math.max(mt,pt.distanceToSquared(bi));if(ft)for(let gt=0,_t=ft.length;gt<_t;gt++){let xt=ft[gt],vt=this.morphTargetsRelative;for(let yt=0,Mt=xt.count;yt<Mt;yt++){if(bi.fromBufferAttribute(xt,yt),vt)qs.fromBufferAttribute(ut,yt),bi.add(qs);mt=Math.max(mt,pt.distanceToSquared(bi))}}if(this.boundingSphere.radius=Math.sqrt(mt),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let ut=this.index,ft=this.attributes;if(ut===null||ft.position===void 0||ft.normal===void 0||ft.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:pt,normal:mt,uv:gt}=ft;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new f(new Float32Array(4*pt.count),4));let _t=this.getAttribute("tangent"),xt=[],vt=[];for(let Ht=0;Ht<pt.count;Ht++)xt[Ht]=new e,vt[Ht]=new e;let yt=new e,Mt=new e,St=new e,bt=new t,Et=new t,At=new t,Ct=new e,It=new e;function Tt(Ht,$t,Ut){yt.fromBufferAttribute(pt,Ht),Mt.fromBufferAttribute(pt,$t),St.fromBufferAttribute(pt,Ut),bt.fromBufferAttribute(gt,Ht),Et.fromBufferAttribute(gt,$t),At.fromBufferAttribute(gt,Ut),Mt.sub(yt),St.sub(yt),Et.sub(bt),At.sub(bt);let Dt=1/(Et.x*At.y-At.x*Et.y);if(!isFinite(Dt))return;Ct.copy(Mt).multiplyScalar(At.y).addScaledVector(St,-Et.y).multiplyScalar(Dt),It.copy(St).multiplyScalar(Et.x).addScaledVector(Mt,-At.x).multiplyScalar(Dt),xt[Ht].add(Ct),xt[$t].add(Ct),xt[Ut].add(Ct),vt[Ht].add(It),vt[$t].add(It),vt[Ut].add(It)}let wt=this.groups;if(wt.length===0)wt=[{start:0,count:ut.count}];for(let Ht=0,$t=wt.length;Ht<$t;++Ht){let Ut=wt[Ht],{start:Dt,count:kt}=Ut;for(let Kt=Dt,jt=Dt+kt;Kt<jt;Kt+=3)Tt(ut.getX(Kt+0),ut.getX(Kt+1),ut.getX(Kt+2))}let Bt=new e,Lt=new e,Ft=new e,Vt=new e;function zt(Ht){Ft.fromBufferAttribute(mt,Ht),Vt.copy(Ft);let $t=xt[Ht];Bt.copy($t),Bt.sub(Ft.multiplyScalar(Ft.dot($t))).normalize(),Lt.crossVectors(Vt,$t);let Dt=Lt.dot(vt[Ht])<0?-1:1;_t.setXYZW(Ht,Bt.x,Bt.y,Bt.z,Dt)}for(let Ht=0,$t=wt.length;Ht<$t;++Ht){let Ut=wt[Ht],{start:Dt,count:kt}=Ut;for(let Kt=Dt,jt=Dt+kt;Kt<jt;Kt+=3)zt(ut.getX(Kt+0)),zt(ut.getX(Kt+1)),zt(ut.getX(Kt+2))}}computeVertexNormals(){let ut=this.index,ft=this.getAttribute("position");if(ft!==void 0){let pt=this.getAttribute("normal");if(pt===void 0)pt=new f(new Float32Array(ft.count*3),3),this.setAttribute("normal",pt);else for(let bt=0,Et=pt.count;bt<Et;bt++)pt.setXYZ(bt,0,0,0);let mt=new e,gt=new e,_t=new e,xt=new e,vt=new e,yt=new e,Mt=new e,St=new e;if(ut)for(let bt=0,Et=ut.count;bt<Et;bt+=3){let At=ut.getX(bt+0),Ct=ut.getX(bt+1),It=ut.getX(bt+2);mt.fromBufferAttribute(ft,At),gt.fromBufferAttribute(ft,Ct),_t.fromBufferAttribute(ft,It),Mt.subVectors(_t,gt),St.subVectors(mt,gt),Mt.cross(St),xt.fromBufferAttribute(pt,At),vt.fromBufferAttribute(pt,Ct),yt.fromBufferAttribute(pt,It),xt.add(Mt),vt.add(Mt),yt.add(Mt),pt.setXYZ(At,xt.x,xt.y,xt.z),pt.setXYZ(Ct,vt.x,vt.y,vt.z),pt.setXYZ(It,yt.x,yt.y,yt.z)}else for(let bt=0,Et=ft.count;bt<Et;bt+=3)mt.fromBufferAttribute(ft,bt+0),gt.fromBufferAttribute(ft,bt+1),_t.fromBufferAttribute(ft,bt+2),Mt.subVectors(_t,gt),St.subVectors(mt,gt),Mt.cross(St),pt.setXYZ(bt+0,Mt.x,Mt.y,Mt.z),pt.setXYZ(bt+1,Mt.x,Mt.y,Mt.z),pt.setXYZ(bt+2,Mt.x,Mt.y,Mt.z);this.normalizeNormals(),pt.needsUpdate=!0}}normalizeNormals(){let ut=this.attributes.normal;for(let ft=0,pt=ut.count;ft<pt;ft++)bi.fromBufferAttribute(ut,ft),bi.normalize(),ut.setXYZ(ft,bi.x,bi.y,bi.z)}toNonIndexed(){function ut(xt,vt){let{array:yt,itemSize:Mt,normalized:St}=xt,bt=new yt.constructor(vt.length*Mt),Et=0,At=0;for(let Ct=0,It=vt.length;Ct<It;Ct++){if(xt.isInterleavedBufferAttribute)Et=vt[Ct]*xt.data.stride+xt.offset;else Et=vt[Ct]*Mt;for(let Tt=0;Tt<Mt;Tt++)bt[At++]=yt[Et++]}return new f(bt,Mt,St)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let ft=new g,pt=this.index.array,mt=this.attributes;for(let xt in mt){let vt=mt[xt],yt=ut(vt,pt);ft.setAttribute(xt,yt)}let gt=this.morphAttributes;for(let xt in gt){let vt=[],yt=gt[xt];for(let Mt=0,St=yt.length;Mt<St;Mt++){let bt=yt[Mt],Et=ut(bt,pt);vt.push(Et)}ft.morphAttributes[xt]=vt}ft.morphTargetsRelative=this.morphTargetsRelative;let _t=this.groups;for(let xt=0,vt=_t.length;xt<vt;xt++){let yt=_t[xt];ft.addGroup(yt.start,yt.count,yt.materialIndex)}return ft}toJSON(){let ut={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(ut.uuid=this.uuid,ut.type=this.type,this.name!=="")ut.name=this.name;if(Object.keys(this.userData).length>0)ut.userData=this.userData;if(this.parameters!==void 0){let vt=this.parameters;for(let yt in vt)if(vt[yt]!==void 0)ut[yt]=vt[yt];return ut}ut.data={attributes:{}};let ft=this.index;if(ft!==null)ut.data.index={type:ft.array.constructor.name,array:Array.prototype.slice.call(ft.array)};let pt=this.attributes;for(let vt in pt){let yt=pt[vt];ut.data.attributes[vt]=yt.toJSON(ut.data)}let mt={},gt=!1;for(let vt in this.morphAttributes){let yt=this.morphAttributes[vt],Mt=[];for(let St=0,bt=yt.length;St<bt;St++){let Et=yt[St];Mt.push(Et.toJSON(ut.data))}if(Mt.length>0)mt[vt]=Mt,gt=!0}if(gt)ut.data.morphAttributes=mt,ut.data.morphTargetsRelative=this.morphTargetsRelative;let _t=this.groups;if(_t.length>0)ut.data.groups=JSON.parse(JSON.stringify(_t));let xt=this.boundingSphere;if(xt!==null)ut.data.boundingSphere=xt.toJSON();return ut}clone(){return new this.constructor().copy(this)}copy(ut){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let ft={};this.name=ut.name;let pt=ut.index;if(pt!==null)this.setIndex(pt.clone());let mt=ut.attributes;for(let yt in mt){let Mt=mt[yt];this.setAttribute(yt,Mt.clone(ft))}let gt=ut.morphAttributes;for(let yt in gt){let Mt=[],St=gt[yt];for(let bt=0,Et=St.length;bt<Et;bt++)Mt.push(St[bt].clone(ft));this.morphAttributes[yt]=Mt}this.morphTargetsRelative=ut.morphTargetsRelative;let _t=ut.groups;for(let yt=0,Mt=_t.length;yt<Mt;yt++){let St=_t[yt];this.addGroup(St.start,St.count,St.materialIndex)}let xt=ut.boundingBox;if(xt!==null)this.boundingBox=xt.clone();let vt=ut.boundingSphere;if(vt!==null)this.boundingSphere=vt.clone();return this.drawRange.start=ut.drawRange.start,this.drawRange.count=ut.drawRange.count,this.userData=ut.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var jl=new s,Es=new Is,Jr=new T,tc=new e,$r=new e,Kr=new e,Qr=new e,co=new e,jr=new e,ec=new e,ta=new e;class n extends d{constructor(ut=new g,ft=new r){super();this.isMesh=!0,this.type="Mesh",this.geometry=ut,this.material=ft,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(ut,ft){if(super.copy(ut,ft),ut.morphTargetInfluences!==void 0)this.morphTargetInfluences=ut.morphTargetInfluences.slice();if(ut.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},ut.morphTargetDictionary);return this.material=Array.isArray(ut.material)?ut.material.slice():ut.material,this.geometry=ut.geometry,this}updateMorphTargets(){let ft=this.geometry.morphAttributes,pt=Object.keys(ft);if(pt.length>0){let mt=ft[pt[0]];if(mt!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let gt=0,_t=mt.length;gt<_t;gt++){let xt=mt[gt].name||String(gt);this.morphTargetInfluences.push(0),this.morphTargetDictionary[xt]=gt}}}}getVertexPosition(ut,ft){let pt=this.geometry,mt=pt.attributes.position,gt=pt.morphAttributes.position,_t=pt.morphTargetsRelative;ft.fromBufferAttribute(mt,ut);let xt=this.morphTargetInfluences;if(gt&&xt){jr.set(0,0,0);for(let vt=0,yt=gt.length;vt<yt;vt++){let Mt=xt[vt],St=gt[vt];if(Mt===0)continue;if(co.fromBufferAttribute(St,ut),_t)jr.addScaledVector(co,Mt);else jr.addScaledVector(co.sub(ft),Mt)}ft.add(jr)}return ft}raycast(ut,ft){let pt=this.geometry,mt=this.material,gt=this.matrixWorld;if(mt===void 0)return;if(pt.boundingSphere===null)pt.computeBoundingSphere();if(Jr.copy(pt.boundingSphere),Jr.applyMatrix4(gt),Es.copy(ut.ray).recast(ut.near),Jr.containsPoint(Es.origin)===!1){if(Es.intersectSphere(Jr,tc)===null)return;if(Es.origin.distanceToSquared(tc)>(ut.far-ut.near)**2)return}if(jl.copy(gt).invert(),Es.copy(ut.ray).applyMatrix4(jl),pt.boundingBox!==null){if(Es.intersectsBox(pt.boundingBox)===!1)return}this._computeIntersections(ut,ft,Es)}_computeIntersections(ut,ft,pt){let mt,gt=this.geometry,_t=this.material,xt=gt.index,vt=gt.attributes.position,yt=gt.attributes.uv,Mt=gt.attributes.uv1,St=gt.attributes.normal,{groups:bt,drawRange:Et}=gt;if(xt!==null)if(Array.isArray(_t))for(let At=0,Ct=bt.length;At<Ct;At++){let It=bt[At],Tt=_t[It.materialIndex],wt=Math.max(It.start,Et.start),Bt=Math.min(xt.count,Math.min(It.start+It.count,Et.start+Et.count));for(let Lt=wt,Ft=Bt;Lt<Ft;Lt+=3){let Vt=xt.getX(Lt),zt=xt.getX(Lt+1),Ht=xt.getX(Lt+2);if(mt=ea(this,Tt,ut,pt,yt,Mt,St,Vt,zt,Ht),mt)mt.faceIndex=Math.floor(Lt/3),mt.face.materialIndex=It.materialIndex,ft.push(mt)}}else{let At=Math.max(0,Et.start),Ct=Math.min(xt.count,Et.start+Et.count);for(let It=At,Tt=Ct;It<Tt;It+=3){let wt=xt.getX(It),Bt=xt.getX(It+1),Lt=xt.getX(It+2);if(mt=ea(this,_t,ut,pt,yt,Mt,St,wt,Bt,Lt),mt)mt.faceIndex=Math.floor(It/3),ft.push(mt)}}else if(vt!==void 0)if(Array.isArray(_t))for(let At=0,Ct=bt.length;At<Ct;At++){let It=bt[At],Tt=_t[It.materialIndex],wt=Math.max(It.start,Et.start),Bt=Math.min(vt.count,Math.min(It.start+It.count,Et.start+Et.count));for(let Lt=wt,Ft=Bt;Lt<Ft;Lt+=3){let Vt=Lt,zt=Lt+1,Ht=Lt+2;if(mt=ea(this,Tt,ut,pt,yt,Mt,St,Vt,zt,Ht),mt)mt.faceIndex=Math.floor(Lt/3),mt.face.materialIndex=It.materialIndex,ft.push(mt)}}else{let At=Math.max(0,Et.start),Ct=Math.min(vt.count,Et.start+Et.count);for(let It=At,Tt=Ct;It<Tt;It+=3){let wt=It,Bt=It+1,Lt=It+2;if(mt=ea(this,_t,ut,pt,yt,Mt,St,wt,Bt,Lt),mt)mt.faceIndex=Math.floor(It/3),ft.push(mt)}}}}function ed(ut,ft,pt,mt,gt,_t,xt,vt){let yt;if(ft.side===1)yt=mt.intersectTriangle(xt,_t,gt,!0,vt);else yt=mt.intersectTriangle(gt,_t,xt,ft.side===0,vt);if(yt===null)return null;ta.copy(vt),ta.applyMatrix4(ut.matrixWorld);let Mt=pt.ray.origin.distanceTo(ta);if(Mt<pt.near||Mt>pt.far)return null;return{distance:Mt,point:ta.clone(),object:ut}}function ea(ut,ft,pt,mt,gt,_t,xt,vt,yt,Mt){ut.getVertexPosition(vt,$r),ut.getVertexPosition(yt,Kr),ut.getVertexPosition(Mt,Qr);let St=ed(ut,ft,pt,mt,$r,Kr,Qr,ec);if(St){let bt=new e;if(zi.getBarycoord(ec,$r,Kr,Qr,bt),gt)St.uv=zi.getInterpolatedAttribute(gt,vt,yt,Mt,bt,new t);if(_t)St.uv1=zi.getInterpolatedAttribute(_t,vt,yt,Mt,bt,new t);if(xt){if(St.normal=zi.getInterpolatedAttribute(xt,vt,yt,Mt,bt,new e),St.normal.dot(mt.direction)>0)St.normal.multiplyScalar(-1)}let Et={a:vt,b:yt,c:Mt,normal:new e,materialIndex:0};zi.getNormal($r,Kr,Qr,Et.normal),St.face=Et,St.barycoord=bt}return St}class k extends g{constructor(ut=1,ft=1,pt=1,mt=1,gt=1,_t=1){super();this.type="BoxGeometry",this.parameters={width:ut,height:ft,depth:pt,widthSegments:mt,heightSegments:gt,depthSegments:_t};let xt=this;mt=Math.floor(mt),gt=Math.floor(gt),_t=Math.floor(_t);let vt=[],yt=[],Mt=[],St=[],bt=0,Et=0;At("z","y","x",-1,-1,pt,ft,ut,_t,gt,0),At("z","y","x",1,-1,pt,ft,-ut,_t,gt,1),At("x","z","y",1,1,ut,pt,ft,mt,_t,2),At("x","z","y",1,-1,ut,pt,-ft,mt,_t,3),At("x","y","z",1,-1,ut,ft,pt,mt,gt,4),At("x","y","z",-1,-1,ut,ft,-pt,mt,gt,5),this.setIndex(vt),this.setAttribute("position",new mi(yt,3)),this.setAttribute("normal",new mi(Mt,3)),this.setAttribute("uv",new mi(St,2));function At(Ct,It,Tt,wt,Bt,Lt,Ft,Vt,zt,Ht,$t){let Ut=Lt/zt,Dt=Ft/Ht,kt=Lt/2,Kt=Ft/2,jt=Vt/2,Zt=zt+1,on=Ht+1,tn=0,dn=0,Qt=new e;for(let Sn=0;Sn<on;Sn++){let bn=Sn*Dt-Kt;for(let kn=0;kn<Zt;kn++){let Zn=kn*Ut-kt;Qt[Ct]=Zn*wt,Qt[It]=bn*Bt,Qt[Tt]=jt,yt.push(Qt.x,Qt.y,Qt.z),Qt[Ct]=0,Qt[It]=0,Qt[Tt]=Vt>0?1:-1,Mt.push(Qt.x,Qt.y,Qt.z),St.push(kn/zt),St.push(1-Sn/Ht),tn+=1}}for(let Sn=0;Sn<Ht;Sn++)for(let bn=0;bn<zt;bn++){let kn=bt+bn+Zt*Sn,Zn=bt+bn+Zt*(Sn+1),di=bt+(bn+1)+Zt*(Sn+1),ii=bt+(bn+1)+Zt*Sn;vt.push(kn,Zn,ii),vt.push(Zn,di,ii),dn+=6}xt.addGroup(Et,dn,$t),Et+=dn,bt+=tn}}copy(ut){return super.copy(ut),this.parameters=Object.assign({},ut.parameters),this}static fromJSON(ut){return new k(ut.width,ut.height,ut.depth,ut.widthSegments,ut.heightSegments,ut.depthSegments)}}function Ps(ut){let ft={};for(let pt in ut){ft[pt]={};for(let mt in ut[pt]){let gt=ut[pt][mt];if(gt&&(gt.isColor||gt.isMatrix3||gt.isMatrix4||gt.isVector2||gt.isVector3||gt.isVector4||gt.isTexture||gt.isQuaternion))if(gt.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),ft[pt][mt]=null;else ft[pt][mt]=gt.clone();else if(Array.isArray(gt))ft[pt][mt]=gt.slice();else ft[pt][mt]=gt}}return ft}function Ai(ut){let ft={};for(let pt=0;pt<ut.length;pt++){let mt=Ps(ut[pt]);for(let gt in mt)ft[gt]=mt[gt]}return ft}function nd(ut){let ft=[];for(let pt=0;pt<ut.length;pt++)ft.push(ut[pt].clone());return ft}function rl(ut){let ft=ut.getRenderTarget();if(ft===null)return ut.outputColorSpace;if(ft.isXRRenderTarget===!0)return ft.texture.colorSpace;return o.workingColorSpace}var bh={clone:Ps,merge:Ai},id=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ki extends R{constructor(ut){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=id,this.fragmentShader=sd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,ut!==void 0)this.setValues(ut)}copy(ut){return super.copy(ut),this.fragmentShader=ut.fragmentShader,this.vertexShader=ut.vertexShader,this.uniforms=Ps(ut.uniforms),this.uniformsGroups=nd(ut.uniformsGroups),this.defines=Object.assign({},ut.defines),this.wireframe=ut.wireframe,this.wireframeLinewidth=ut.wireframeLinewidth,this.fog=ut.fog,this.lights=ut.lights,this.clipping=ut.clipping,this.extensions=Object.assign({},ut.extensions),this.glslVersion=ut.glslVersion,this}toJSON(ut){let ft=super.toJSON(ut);ft.glslVersion=this.glslVersion,ft.uniforms={};for(let mt in this.uniforms){let _t=this.uniforms[mt].value;if(_t&&_t.isTexture)ft.uniforms[mt]={type:"t",value:_t.toJSON(ut).uuid};else if(_t&&_t.isColor)ft.uniforms[mt]={type:"c",value:_t.getHex()};else if(_t&&_t.isVector2)ft.uniforms[mt]={type:"v2",value:_t.toArray()};else if(_t&&_t.isVector3)ft.uniforms[mt]={type:"v3",value:_t.toArray()};else if(_t&&_t.isVector4)ft.uniforms[mt]={type:"v4",value:_t.toArray()};else if(_t&&_t.isMatrix3)ft.uniforms[mt]={type:"m3",value:_t.toArray()};else if(_t&&_t.isMatrix4)ft.uniforms[mt]={type:"m4",value:_t.toArray()};else ft.uniforms[mt]={value:_t}}if(Object.keys(this.defines).length>0)ft.defines=this.defines;ft.vertexShader=this.vertexShader,ft.fragmentShader=this.fragmentShader,ft.lights=this.lights,ft.clipping=this.clipping;let pt={};for(let mt in this.extensions)if(this.extensions[mt]===!0)pt[mt]=!0;if(Object.keys(pt).length>0)ft.extensions=pt;return ft}}class Ra extends d{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new s,this.projectionMatrix=new s,this.projectionMatrixInverse=new s,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(ut,ft){return super.copy(ut,ft),this.matrixWorldInverse.copy(ut.matrixWorldInverse),this.projectionMatrix.copy(ut.projectionMatrix),this.projectionMatrixInverse.copy(ut.projectionMatrixInverse),this.coordinateSystem=ut.coordinateSystem,this}getWorldDirection(ut){return super.getWorldDirection(ut).negate()}updateMatrixWorld(ut){super.updateMatrixWorld(ut),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(ut,ft){super.updateWorldMatrix(ut,ft),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var ms=new e,nc=new t,ic=new t;class E extends Ra{constructor(ut=50,ft=1,pt=0.1,mt=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=ut,this.zoom=1,this.near=pt,this.far=mt,this.focus=10,this.aspect=ft,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(ut,ft){return super.copy(ut,ft),this.fov=ut.fov,this.zoom=ut.zoom,this.near=ut.near,this.far=ut.far,this.focus=ut.focus,this.aspect=ut.aspect,this.view=ut.view===null?null:Object.assign({},ut.view),this.filmGauge=ut.filmGauge,this.filmOffset=ut.filmOffset,this}setFocalLength(ut){let ft=0.5*this.getFilmHeight()/ut;this.fov=ws*2*Math.atan(ft),this.updateProjectionMatrix()}getFocalLength(){let ut=Math.tan(vr*0.5*this.fov);return 0.5*this.getFilmHeight()/ut}getEffectiveFOV(){return ws*2*Math.atan(Math.tan(vr*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(ut,ft,pt){ms.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),ft.set(ms.x,ms.y).multiplyScalar(-ut/ms.z),ms.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),pt.set(ms.x,ms.y).multiplyScalar(-ut/ms.z)}getViewSize(ut,ft){return this.getViewBounds(ut,nc,ic),ft.subVectors(ic,nc)}setViewOffset(ut,ft,pt,mt,gt,_t){if(this.aspect=ut/ft,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=ut,this.view.fullHeight=ft,this.view.offsetX=pt,this.view.offsetY=mt,this.view.width=gt,this.view.height=_t,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let ut=this.near,ft=ut*Math.tan(vr*0.5*this.fov)/this.zoom,pt=2*ft,mt=this.aspect*pt,gt=-0.5*mt,_t=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:vt,fullHeight:yt}=_t;gt+=_t.offsetX*mt/vt,ft-=_t.offsetY*pt/yt,mt*=_t.width/vt,pt*=_t.height/yt}let xt=this.filmOffset;if(xt!==0)gt+=ut*xt/this.getFilmWidth();this.projectionMatrix.makePerspective(gt,gt+mt,ft,ft-pt,ut,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(ut){let ft=super.toJSON(ut);if(ft.object.fov=this.fov,ft.object.zoom=this.zoom,ft.object.near=this.near,ft.object.far=this.far,ft.object.focus=this.focus,ft.object.aspect=this.aspect,this.view!==null)ft.object.view=Object.assign({},this.view);return ft.object.filmGauge=this.filmGauge,ft.object.filmOffset=this.filmOffset,ft}}var Ys=-90,Zs=1;class al extends d{constructor(ut,ft,pt){super();this.type="CubeCamera",this.renderTarget=pt,this.coordinateSystem=null,this.activeMipmapLevel=0;let mt=new E(Ys,Zs,ut,ft);mt.layers=this.layers,this.add(mt);let gt=new E(Ys,Zs,ut,ft);gt.layers=this.layers,this.add(gt);let _t=new E(Ys,Zs,ut,ft);_t.layers=this.layers,this.add(_t);let xt=new E(Ys,Zs,ut,ft);xt.layers=this.layers,this.add(xt);let vt=new E(Ys,Zs,ut,ft);vt.layers=this.layers,this.add(vt);let yt=new E(Ys,Zs,ut,ft);yt.layers=this.layers,this.add(yt)}updateCoordinateSystem(){let ut=this.coordinateSystem,ft=this.children.concat(),[pt,mt,gt,_t,xt,vt]=ft;for(let yt of ft)this.remove(yt);if(ut===2000)pt.up.set(0,1,0),pt.lookAt(1,0,0),mt.up.set(0,1,0),mt.lookAt(-1,0,0),gt.up.set(0,0,-1),gt.lookAt(0,1,0),_t.up.set(0,0,1),_t.lookAt(0,-1,0),xt.up.set(0,1,0),xt.lookAt(0,0,1),vt.up.set(0,1,0),vt.lookAt(0,0,-1);else if(ut===2001)pt.up.set(0,-1,0),pt.lookAt(-1,0,0),mt.up.set(0,-1,0),mt.lookAt(1,0,0),gt.up.set(0,0,1),gt.lookAt(0,1,0),_t.up.set(0,0,-1),_t.lookAt(0,-1,0),xt.up.set(0,-1,0),xt.lookAt(0,0,1),vt.up.set(0,-1,0),vt.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+ut);for(let yt of ft)this.add(yt),yt.updateMatrixWorld()}update(ut,ft){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:pt,activeMipmapLevel:mt}=this;if(this.coordinateSystem!==ut.coordinateSystem)this.coordinateSystem=ut.coordinateSystem,this.updateCoordinateSystem();let[gt,_t,xt,vt,yt,Mt]=this.children,St=ut.getRenderTarget(),bt=ut.getActiveCubeFace(),Et=ut.getActiveMipmapLevel(),At=ut.xr.enabled;ut.xr.enabled=!1;let Ct=pt.texture.generateMipmaps;pt.texture.generateMipmaps=!1,ut.setRenderTarget(pt,0,mt),ut.render(ft,gt),ut.setRenderTarget(pt,1,mt),ut.render(ft,_t),ut.setRenderTarget(pt,2,mt),ut.render(ft,xt),ut.setRenderTarget(pt,3,mt),ut.render(ft,vt),ut.setRenderTarget(pt,4,mt),ut.render(ft,yt),pt.texture.generateMipmaps=Ct,ut.setRenderTarget(pt,5,mt),ut.render(ft,Mt),ut.setRenderTarget(St,bt,Et),ut.xr.enabled=At,pt.texture.needsPMREMUpdate=!0}}class Ca extends p{constructor(ut=[],ft=301,pt,mt,gt,_t,xt,vt,yt,Mt){super(ut,ft,pt,mt,gt,_t,xt,vt,yt,Mt);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(ut){this.image=ut}}class ol extends cs{constructor(ut=1,ft={}){super(ut,ut,ft);this.isWebGLCubeRenderTarget=!0;let pt={width:ut,height:ut,depth:1},mt=[pt,pt,pt,pt,pt,pt];this.texture=new Ca(mt),this._setTextureOptions(ft),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(ut,ft){this.texture.type=ft.type,this.texture.colorSpace=ft.colorSpace,this.texture.generateMipmaps=ft.generateMipmaps,this.texture.minFilter=ft.minFilter,this.texture.magFilter=ft.magFilter;let pt={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},mt=new k(5,5,5),gt=new Ki({name:"CubemapFromEquirect",uniforms:Ps(pt.uniforms),vertexShader:pt.vertexShader,fragmentShader:pt.fragmentShader,side:1,blending:0});gt.uniforms.tEquirect.value=ft;let _t=new n(mt,gt),xt=ft.minFilter;if(ft.minFilter===1008)ft.minFilter=1006;return new al(1,10,this).update(ut,_t),ft.minFilter=xt,_t.geometry.dispose(),_t.material.dispose(),this}clear(ut,ft=!0,pt=!0,mt=!0){let gt=ut.getRenderTarget();for(let _t=0;_t<6;_t++)ut.setRenderTarget(this,_t),ut.clear(ft,pt,mt);ut.setRenderTarget(gt)}}class l extends d{constructor(){super();this.isGroup=!0,this.type="Group"}}var rd={type:"move"};class Dr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new l,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new l,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new e,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new e;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new l,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new e,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new e;return this._grip}dispatchEvent(ut){if(this._targetRay!==null)this._targetRay.dispatchEvent(ut);if(this._grip!==null)this._grip.dispatchEvent(ut);if(this._hand!==null)this._hand.dispatchEvent(ut);return this}connect(ut){if(ut&&ut.hand){let ft=this._hand;if(ft)for(let pt of ut.hand.values())this._getHandJoint(ft,pt)}return this.dispatchEvent({type:"connected",data:ut}),this}disconnect(ut){if(this.dispatchEvent({type:"disconnected",data:ut}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(ut,ft,pt){let mt=null,gt=null,_t=null,xt=this._targetRay,vt=this._grip,yt=this._hand;if(ut&&ft.session.visibilityState!=="visible-blurred"){if(yt&&ut.hand){_t=!0;for(let Ct of ut.hand.values()){let It=ft.getJointPose(Ct,pt),Tt=this._getHandJoint(yt,Ct);if(It!==null)Tt.matrix.fromArray(It.transform.matrix),Tt.matrix.decompose(Tt.position,Tt.rotation,Tt.scale),Tt.matrixWorldNeedsUpdate=!0,Tt.jointRadius=It.radius;Tt.visible=It!==null}let Mt=yt.joints["index-finger-tip"],St=yt.joints["thumb-tip"],bt=Mt.position.distanceTo(St.position),Et=0.02,At=0.005;if(yt.inputState.pinching&&bt>Et+At)yt.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:ut.handedness,target:this});else if(!yt.inputState.pinching&&bt<=Et-At)yt.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:ut.handedness,target:this})}else if(vt!==null&&ut.gripSpace){if(gt=ft.getPose(ut.gripSpace,pt),gt!==null){if(vt.matrix.fromArray(gt.transform.matrix),vt.matrix.decompose(vt.position,vt.rotation,vt.scale),vt.matrixWorldNeedsUpdate=!0,gt.linearVelocity)vt.hasLinearVelocity=!0,vt.linearVelocity.copy(gt.linearVelocity);else vt.hasLinearVelocity=!1;if(gt.angularVelocity)vt.hasAngularVelocity=!0,vt.angularVelocity.copy(gt.angularVelocity);else vt.hasAngularVelocity=!1}}if(xt!==null){if(mt=ft.getPose(ut.targetRaySpace,pt),mt===null&&gt!==null)mt=gt;if(mt!==null){if(xt.matrix.fromArray(mt.transform.matrix),xt.matrix.decompose(xt.position,xt.rotation,xt.scale),xt.matrixWorldNeedsUpdate=!0,mt.linearVelocity)xt.hasLinearVelocity=!0,xt.linearVelocity.copy(mt.linearVelocity);else xt.hasLinearVelocity=!1;if(mt.angularVelocity)xt.hasAngularVelocity=!0,xt.angularVelocity.copy(mt.angularVelocity);else xt.hasAngularVelocity=!1;this.dispatchEvent(rd)}}}if(xt!==null)xt.visible=mt!==null;if(vt!==null)vt.visible=gt!==null;if(yt!==null)yt.visible=_t!==null;return this}_getHandJoint(ut,ft){if(ut.joints[ft.jointName]===void 0){let pt=new l;pt.matrixAutoUpdate=!1,pt.visible=!1,ut.joints[ft.jointName]=pt,ut.add(pt)}return ut.joints[ft.jointName]}}class Ue{constructor(ut,ft=1,pt=1000){this.isFog=!0,this.name="",this.color=new i(ut),this.near=ft,this.far=pt}clone(){return new Ue(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ye extends d{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(ut,ft){if(super.copy(ut,ft),ut.background!==null)this.background=ut.background.clone();if(ut.environment!==null)this.environment=ut.environment.clone();if(ut.fog!==null)this.fog=ut.fog.clone();if(this.backgroundBlurriness=ut.backgroundBlurriness,this.backgroundIntensity=ut.backgroundIntensity,this.backgroundRotation.copy(ut.backgroundRotation),this.environmentIntensity=ut.environmentIntensity,this.environmentRotation.copy(ut.environmentRotation),ut.overrideMaterial!==null)this.overrideMaterial=ut.overrideMaterial.clone();return this.matrixAutoUpdate=ut.matrixAutoUpdate,this}toJSON(ut){let ft=super.toJSON(ut);if(this.fog!==null)ft.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)ft.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)ft.object.backgroundIntensity=this.backgroundIntensity;if(ft.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)ft.object.environmentIntensity=this.environmentIntensity;return ft.object.environmentRotation=this.environmentRotation.toArray(),ft}}class Oe{constructor(ut,ft){this.isInterleavedBuffer=!0,this.array=ut,this.stride=ft,this.count=ut!==void 0?ut.length/ft:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=ki()}onUploadCallback(){}set needsUpdate(ut){if(ut===!0)this.version++}setUsage(ut){return this.usage=ut,this}addUpdateRange(ut,ft){this.updateRanges.push({start:ut,count:ft})}clearUpdateRanges(){this.updateRanges.length=0}copy(ut){return this.array=new ut.array.constructor(ut.array),this.count=ut.count,this.stride=ut.stride,this.usage=ut.usage,this}copyAt(ut,ft,pt){ut*=this.stride,pt*=ft.stride;for(let mt=0,gt=this.stride;mt<gt;mt++)this.array[ut+mt]=ft.array[pt+mt];return this}set(ut,ft=0){return this.array.set(ut,ft),this}clone(ut){if(ut.arrayBuffers===void 0)ut.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=ki();if(ut.arrayBuffers[this.array.buffer._uuid]===void 0)ut.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let ft=new this.array.constructor(ut.arrayBuffers[this.array.buffer._uuid]),pt=new this.constructor(ft,this.stride);return pt.setUsage(this.usage),pt}onUpload(ut){return this.onUploadCallback=ut,this}toJSON(ut){if(ut.arrayBuffers===void 0)ut.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=ki();if(ut.arrayBuffers[this.array.buffer._uuid]===void 0)ut.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var Ri=new e;class xe{constructor(ut,ft,pt,mt=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=ut,this.itemSize=ft,this.offset=pt,this.normalized=mt}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(ut){this.data.needsUpdate=ut}applyMatrix4(ut){for(let ft=0,pt=this.data.count;ft<pt;ft++)Ri.fromBufferAttribute(this,ft),Ri.applyMatrix4(ut),this.setXYZ(ft,Ri.x,Ri.y,Ri.z);return this}applyNormalMatrix(ut){for(let ft=0,pt=this.count;ft<pt;ft++)Ri.fromBufferAttribute(this,ft),Ri.applyNormalMatrix(ut),this.setXYZ(ft,Ri.x,Ri.y,Ri.z);return this}transformDirection(ut){for(let ft=0,pt=this.count;ft<pt;ft++)Ri.fromBufferAttribute(this,ft),Ri.transformDirection(ut),this.setXYZ(ft,Ri.x,Ri.y,Ri.z);return this}getComponent(ut,ft){let pt=this.array[ut*this.data.stride+this.offset+ft];if(this.normalized)pt=Xi(pt,this.array);return pt}setComponent(ut,ft,pt){if(this.normalized)pt=ai(pt,this.array);return this.data.array[ut*this.data.stride+this.offset+ft]=pt,this}setX(ut,ft){if(this.normalized)ft=ai(ft,this.array);return this.data.array[ut*this.data.stride+this.offset]=ft,this}setY(ut,ft){if(this.normalized)ft=ai(ft,this.array);return this.data.array[ut*this.data.stride+this.offset+1]=ft,this}setZ(ut,ft){if(this.normalized)ft=ai(ft,this.array);return this.data.array[ut*this.data.stride+this.offset+2]=ft,this}setW(ut,ft){if(this.normalized)ft=ai(ft,this.array);return this.data.array[ut*this.data.stride+this.offset+3]=ft,this}getX(ut){let ft=this.data.array[ut*this.data.stride+this.offset];if(this.normalized)ft=Xi(ft,this.array);return ft}getY(ut){let ft=this.data.array[ut*this.data.stride+this.offset+1];if(this.normalized)ft=Xi(ft,this.array);return ft}getZ(ut){let ft=this.data.array[ut*this.data.stride+this.offset+2];if(this.normalized)ft=Xi(ft,this.array);return ft}getW(ut){let ft=this.data.array[ut*this.data.stride+this.offset+3];if(this.normalized)ft=Xi(ft,this.array);return ft}setXY(ut,ft,pt){if(ut=ut*this.data.stride+this.offset,this.normalized)ft=ai(ft,this.array),pt=ai(pt,this.array);return this.data.array[ut+0]=ft,this.data.array[ut+1]=pt,this}setXYZ(ut,ft,pt,mt){if(ut=ut*this.data.stride+this.offset,this.normalized)ft=ai(ft,this.array),pt=ai(pt,this.array),mt=ai(mt,this.array);return this.data.array[ut+0]=ft,this.data.array[ut+1]=pt,this.data.array[ut+2]=mt,this}setXYZW(ut,ft,pt,mt,gt){if(ut=ut*this.data.stride+this.offset,this.normalized)ft=ai(ft,this.array),pt=ai(pt,this.array),mt=ai(mt,this.array),gt=ai(gt,this.array);return this.data.array[ut+0]=ft,this.data.array[ut+1]=pt,this.data.array[ut+2]=mt,this.data.array[ut+3]=gt,this}clone(ut){if(ut===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let ft=[];for(let pt=0;pt<this.count;pt++){let mt=pt*this.data.stride+this.offset;for(let gt=0;gt<this.itemSize;gt++)ft.push(this.data.array[mt+gt])}return new f(new this.array.constructor(ft),this.itemSize,this.normalized)}else{if(ut.interleavedBuffers===void 0)ut.interleavedBuffers={};if(ut.interleavedBuffers[this.data.uuid]===void 0)ut.interleavedBuffers[this.data.uuid]=this.data.clone(ut);return new xe(ut.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(ut){if(ut===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let ft=[];for(let pt=0;pt<this.count;pt++){let mt=pt*this.data.stride+this.offset;for(let gt=0;gt<this.itemSize;gt++)ft.push(this.data.array[mt+gt])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:ft,normalized:this.normalized}}else{if(ut.interleavedBuffers===void 0)ut.interleavedBuffers={};if(ut.interleavedBuffers[this.data.uuid]===void 0)ut.interleavedBuffers[this.data.uuid]=this.data.toJSON(ut);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}var sc=new e,rc=new ri,ac=new ri,ad=new e,oc=new s,na=new e,ho=new T,lc=new s,uo=new Is;class $e extends n{constructor(ut,ft){super(ut,ft);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new s,this.bindMatrixInverse=new s,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let ut=this.geometry;if(this.boundingBox===null)this.boundingBox=new D;this.boundingBox.makeEmpty();let ft=ut.getAttribute("position");for(let pt=0;pt<ft.count;pt++)this.getVertexPosition(pt,na),this.boundingBox.expandByPoint(na)}computeBoundingSphere(){let ut=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new T;this.boundingSphere.makeEmpty();let ft=ut.getAttribute("position");for(let pt=0;pt<ft.count;pt++)this.getVertexPosition(pt,na),this.boundingSphere.expandByPoint(na)}copy(ut,ft){if(super.copy(ut,ft),this.bindMode=ut.bindMode,this.bindMatrix.copy(ut.bindMatrix),this.bindMatrixInverse.copy(ut.bindMatrixInverse),this.skeleton=ut.skeleton,ut.boundingBox!==null)this.boundingBox=ut.boundingBox.clone();if(ut.boundingSphere!==null)this.boundingSphere=ut.boundingSphere.clone();return this}raycast(ut,ft){let pt=this.material,mt=this.matrixWorld;if(pt===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(ho.copy(this.boundingSphere),ho.applyMatrix4(mt),ut.ray.intersectsSphere(ho)===!1)return;if(lc.copy(mt).invert(),uo.copy(ut.ray).applyMatrix4(lc),this.boundingBox!==null){if(uo.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(ut,ft,uo)}getVertexPosition(ut,ft){return super.getVertexPosition(ut,ft),this.applyBoneTransform(ut,ft),ft}bind(ut,ft){if(this.skeleton=ut,ft===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),ft=this.matrixWorld;this.bindMatrix.copy(ft),this.bindMatrixInverse.copy(ft).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let ut=new ri,ft=this.geometry.attributes.skinWeight;for(let pt=0,mt=ft.count;pt<mt;pt++){ut.fromBufferAttribute(ft,pt);let gt=1/ut.manhattanLength();if(gt!==1/0)ut.multiplyScalar(gt);else ut.set(1,0,0,0);ft.setXYZW(pt,ut.x,ut.y,ut.z,ut.w)}}updateMatrixWorld(ut){if(super.updateMatrixWorld(ut),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(ut,ft){let pt=this.skeleton,mt=this.geometry;rc.fromBufferAttribute(mt.attributes.skinIndex,ut),ac.fromBufferAttribute(mt.attributes.skinWeight,ut),sc.copy(ft).applyMatrix4(this.bindMatrix),ft.set(0,0,0);for(let gt=0;gt<4;gt++){let _t=ac.getComponent(gt);if(_t!==0){let xt=rc.getComponent(gt);oc.multiplyMatrices(pt.bones[xt].matrixWorld,pt.boneInverses[xt]),ft.addScaledVector(ad.copy(sc).applyMatrix4(oc),_t)}}return ft.applyMatrix4(this.bindMatrixInverse)}}class Ge extends d{constructor(){super();this.isBone=!0,this.type="Bone"}}class le extends p{constructor(ut=null,ft=1,pt=1,mt,gt,_t,xt,vt,yt=1003,Mt=1003,St,bt){super(null,_t,xt,vt,yt,Mt,mt,gt,St,bt);this.isDataTexture=!0,this.image={data:ut,width:ft,height:pt},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var cc=new s,od=new s;class Qe{constructor(ut=[],ft=[]){this.uuid=ki(),this.bones=ut.slice(0),this.boneInverses=ft,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let ut=this.bones,ft=this.boneInverses;if(this.boneMatrices=new Float32Array(ut.length*16),ft.length===0)this.calculateInverses();else if(ut.length!==ft.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let pt=0,mt=this.bones.length;pt<mt;pt++)this.boneInverses.push(new s)}}calculateInverses(){this.boneInverses.length=0;for(let ut=0,ft=this.bones.length;ut<ft;ut++){let pt=new s;if(this.bones[ut])pt.copy(this.bones[ut].matrixWorld).invert();this.boneInverses.push(pt)}}pose(){for(let ut=0,ft=this.bones.length;ut<ft;ut++){let pt=this.bones[ut];if(pt)pt.matrixWorld.copy(this.boneInverses[ut]).invert()}for(let ut=0,ft=this.bones.length;ut<ft;ut++){let pt=this.bones[ut];if(pt){if(pt.parent&&pt.parent.isBone)pt.matrix.copy(pt.parent.matrixWorld).invert(),pt.matrix.multiply(pt.matrixWorld);else pt.matrix.copy(pt.matrixWorld);pt.matrix.decompose(pt.position,pt.quaternion,pt.scale)}}}update(){let ut=this.bones,ft=this.boneInverses,pt=this.boneMatrices,mt=this.boneTexture;for(let gt=0,_t=ut.length;gt<_t;gt++){let xt=ut[gt]?ut[gt].matrixWorld:od;cc.multiplyMatrices(xt,ft[gt]),cc.toArray(pt,gt*16)}if(mt!==null)mt.needsUpdate=!0}clone(){return new Qe(this.bones,this.boneInverses)}computeBoneTexture(){let ut=Math.sqrt(this.bones.length*4);ut=Math.ceil(ut/4)*4,ut=Math.max(ut,4);let ft=new Float32Array(ut*ut*4);ft.set(this.boneMatrices);let pt=new le(ft,ut,ut,1023,1015);return pt.needsUpdate=!0,this.boneMatrices=ft,this.boneTexture=pt,this}getBoneByName(ut){for(let ft=0,pt=this.bones.length;ft<pt;ft++){let mt=this.bones[ft];if(mt.name===ut)return mt}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null}fromJSON(ut,ft){this.uuid=ut.uuid;for(let pt=0,mt=ut.bones.length;pt<mt;pt++){let gt=ut.bones[pt],_t=ft[gt];if(_t===void 0)console.warn("THREE.Skeleton: No bone found with UUID:",gt),_t=new Ge;this.bones.push(_t),this.boneInverses.push(new s().fromArray(ut.boneInverses[pt]))}return this.init(),this}toJSON(){let ut={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};ut.uuid=this.uuid;let ft=this.bones,pt=this.boneInverses;for(let mt=0,gt=ft.length;mt<gt;mt++){let _t=ft[mt];ut.bones.push(_t.uuid);let xt=pt[mt];ut.boneInverses.push(xt.toArray())}return ut}}class ce extends f{constructor(ut,ft,pt,mt=1){super(ut,ft,pt);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=mt}copy(ut){return super.copy(ut),this.meshPerAttribute=ut.meshPerAttribute,this}toJSON(){let ut=super.toJSON();return ut.meshPerAttribute=this.meshPerAttribute,ut.isInstancedBufferAttribute=!0,ut}}var Js=new s,hc=new s,ia=[],uc=new D,ld=new s,pr=new n,mr=new T;class Je extends n{constructor(ut,ft,pt){super(ut,ft);this.isInstancedMesh=!0,this.instanceMatrix=new ce(new Float32Array(pt*16),16),this.instanceColor=null,this.morphTexture=null,this.count=pt,this.boundingBox=null,this.boundingSphere=null;for(let mt=0;mt<pt;mt++)this.setMatrixAt(mt,ld)}computeBoundingBox(){let ut=this.geometry,ft=this.count;if(this.boundingBox===null)this.boundingBox=new D;if(ut.boundingBox===null)ut.computeBoundingBox();this.boundingBox.makeEmpty();for(let pt=0;pt<ft;pt++)this.getMatrixAt(pt,Js),uc.copy(ut.boundingBox).applyMatrix4(Js),this.boundingBox.union(uc)}computeBoundingSphere(){let ut=this.geometry,ft=this.count;if(this.boundingSphere===null)this.boundingSphere=new T;if(ut.boundingSphere===null)ut.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let pt=0;pt<ft;pt++)this.getMatrixAt(pt,Js),mr.copy(ut.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(mr)}copy(ut,ft){if(super.copy(ut,ft),this.instanceMatrix.copy(ut.instanceMatrix),ut.morphTexture!==null)this.morphTexture=ut.morphTexture.clone();if(ut.instanceColor!==null)this.instanceColor=ut.instanceColor.clone();if(this.count=ut.count,ut.boundingBox!==null)this.boundingBox=ut.boundingBox.clone();if(ut.boundingSphere!==null)this.boundingSphere=ut.boundingSphere.clone();return this}getColorAt(ut,ft){ft.fromArray(this.instanceColor.array,ut*3)}getMatrixAt(ut,ft){ft.fromArray(this.instanceMatrix.array,ut*16)}getMorphAt(ut,ft){let pt=ft.morphTargetInfluences,mt=this.morphTexture.source.data.data,gt=pt.length+1,_t=ut*gt+1;for(let xt=0;xt<pt.length;xt++)pt[xt]=mt[_t+xt]}raycast(ut,ft){let pt=this.matrixWorld,mt=this.count;if(pr.geometry=this.geometry,pr.material=this.material,pr.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(mr.copy(this.boundingSphere),mr.applyMatrix4(pt),ut.ray.intersectsSphere(mr)===!1)return;for(let gt=0;gt<mt;gt++){this.getMatrixAt(gt,Js),hc.multiplyMatrices(pt,Js),pr.matrixWorld=hc,pr.raycast(ut,ia);for(let _t=0,xt=ia.length;_t<xt;_t++){let vt=ia[_t];vt.instanceId=gt,vt.object=this,ft.push(vt)}ia.length=0}}setColorAt(ut,ft){if(this.instanceColor===null)this.instanceColor=new ce(new Float32Array(this.instanceMatrix.count*3).fill(1),3);ft.toArray(this.instanceColor.array,ut*3)}setMatrixAt(ut,ft){ft.toArray(this.instanceMatrix.array,ut*16)}setMorphAt(ut,ft){let pt=ft.morphTargetInfluences,mt=pt.length+1;if(this.morphTexture===null)this.morphTexture=new le(new Float32Array(mt*this.count),mt,this.count,1028,1015);let gt=this.morphTexture.source.data.data,_t=0;for(let yt=0;yt<pt.length;yt++)_t+=pt[yt];let xt=this.geometry.morphTargetsRelative?1:1-_t,vt=mt*ut;gt[vt]=xt,gt.set(pt,vt+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var fo=new e,cd=new e,hd=new Kn;class rs{constructor(ut=new e(1,0,0),ft=0){this.isPlane=!0,this.normal=ut,this.constant=ft}set(ut,ft){return this.normal.copy(ut),this.constant=ft,this}setComponents(ut,ft,pt,mt){return this.normal.set(ut,ft,pt),this.constant=mt,this}setFromNormalAndCoplanarPoint(ut,ft){return this.normal.copy(ut),this.constant=-ft.dot(this.normal),this}setFromCoplanarPoints(ut,ft,pt){let mt=fo.subVectors(pt,ft).cross(cd.subVectors(ut,ft)).normalize();return this.setFromNormalAndCoplanarPoint(mt,ut),this}copy(ut){return this.normal.copy(ut.normal),this.constant=ut.constant,this}normalize(){let ut=1/this.normal.length();return this.normal.multiplyScalar(ut),this.constant*=ut,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(ut){return this.normal.dot(ut)+this.constant}distanceToSphere(ut){return this.distanceToPoint(ut.center)-ut.radius}projectPoint(ut,ft){return ft.copy(ut).addScaledVector(this.normal,-this.distanceToPoint(ut))}intersectLine(ut,ft){let pt=ut.delta(fo),mt=this.normal.dot(pt);if(mt===0){if(this.distanceToPoint(ut.start)===0)return ft.copy(ut.start);return null}let gt=-(ut.start.dot(this.normal)+this.constant)/mt;if(gt<0||gt>1)return null;return ft.copy(ut.start).addScaledVector(pt,gt)}intersectsLine(ut){let ft=this.distanceToPoint(ut.start),pt=this.distanceToPoint(ut.end);return ft<0&&pt>0||pt<0&&ft>0}intersectsBox(ut){return ut.intersectsPlane(this)}intersectsSphere(ut){return ut.intersectsPlane(this)}coplanarPoint(ut){return ut.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(ut,ft){let pt=ft||hd.getNormalMatrix(ut),mt=this.coplanarPoint(fo).applyMatrix4(ut),gt=this.normal.applyMatrix3(pt).normalize();return this.constant=-mt.dot(gt),this}translate(ut){return this.constant-=ut.dot(this.normal),this}equals(ut){return ut.normal.equals(this.normal)&&ut.constant===this.constant}clone(){return new this.constructor().copy(this)}}var Ts=new T,ud=new t(0.5,0.5),sa=new e;class Ur{constructor(ut=new rs,ft=new rs,pt=new rs,mt=new rs,gt=new rs,_t=new rs){this.planes=[ut,ft,pt,mt,gt,_t]}set(ut,ft,pt,mt,gt,_t){let xt=this.planes;return xt[0].copy(ut),xt[1].copy(ft),xt[2].copy(pt),xt[3].copy(mt),xt[4].copy(gt),xt[5].copy(_t),this}copy(ut){let ft=this.planes;for(let pt=0;pt<6;pt++)ft[pt].copy(ut.planes[pt]);return this}setFromProjectionMatrix(ut,ft=2000,pt=!1){let mt=this.planes,gt=ut.elements,_t=gt[0],xt=gt[1],vt=gt[2],yt=gt[3],Mt=gt[4],St=gt[5],bt=gt[6],Et=gt[7],At=gt[8],Ct=gt[9],It=gt[10],Tt=gt[11],wt=gt[12],Bt=gt[13],Lt=gt[14],Ft=gt[15];if(mt[0].setComponents(yt-_t,Et-Mt,Tt-At,Ft-wt).normalize(),mt[1].setComponents(yt+_t,Et+Mt,Tt+At,Ft+wt).normalize(),mt[2].setComponents(yt+xt,Et+St,Tt+Ct,Ft+Bt).normalize(),mt[3].setComponents(yt-xt,Et-St,Tt-Ct,Ft-Bt).normalize(),pt)mt[4].setComponents(vt,bt,It,Lt).normalize(),mt[5].setComponents(yt-vt,Et-bt,Tt-It,Ft-Lt).normalize();else if(mt[4].setComponents(yt-vt,Et-bt,Tt-It,Ft-Lt).normalize(),ft===2000)mt[5].setComponents(yt+vt,Et+bt,Tt+It,Ft+Lt).normalize();else if(ft===2001)mt[5].setComponents(vt,bt,It,Lt).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+ft);return this}intersectsObject(ut){if(ut.boundingSphere!==void 0){if(ut.boundingSphere===null)ut.computeBoundingSphere();Ts.copy(ut.boundingSphere).applyMatrix4(ut.matrixWorld)}else{let ft=ut.geometry;if(ft.boundingSphere===null)ft.computeBoundingSphere();Ts.copy(ft.boundingSphere).applyMatrix4(ut.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(ut){Ts.center.set(0,0,0);let ft=ud.distanceTo(ut.center);return Ts.radius=0.7071067811865476+ft,Ts.applyMatrix4(ut.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(ut){let ft=this.planes,pt=ut.center,mt=-ut.radius;for(let gt=0;gt<6;gt++)if(ft[gt].distanceToPoint(pt)<mt)return!1;return!0}intersectsBox(ut){let ft=this.planes;for(let pt=0;pt<6;pt++){let mt=ft[pt];if(sa.x=mt.normal.x>0?ut.max.x:ut.min.x,sa.y=mt.normal.y>0?ut.max.y:ut.min.y,sa.z=mt.normal.z>0?ut.max.z:ut.min.z,mt.distanceToPoint(sa)<0)return!1}return!0}containsPoint(ut){let ft=this.planes;for(let pt=0;pt<6;pt++)if(ft[pt].distanceToPoint(ut)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class He extends R{constructor(ut){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new i(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(ut)}copy(ut){return super.copy(ut),this.color.copy(ut.color),this.map=ut.map,this.linewidth=ut.linewidth,this.linecap=ut.linecap,this.linejoin=ut.linejoin,this.fog=ut.fog,this}}var fa=new e,pa=new e,dc=new s,gr=new Is,ra=new T,po=new e,fc=new e;class be extends d{constructor(ut=new g,ft=new He){super();this.isLine=!0,this.type="Line",this.geometry=ut,this.material=ft,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(ut,ft){return super.copy(ut,ft),this.material=Array.isArray(ut.material)?ut.material.slice():ut.material,this.geometry=ut.geometry,this}computeLineDistances(){let ut=this.geometry;if(ut.index===null){let ft=ut.attributes.position,pt=[0];for(let mt=1,gt=ft.count;mt<gt;mt++)fa.fromBufferAttribute(ft,mt-1),pa.fromBufferAttribute(ft,mt),pt[mt]=pt[mt-1],pt[mt]+=fa.distanceTo(pa);ut.setAttribute("lineDistance",new mi(pt,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(ut,ft){let pt=this.geometry,mt=this.matrixWorld,gt=ut.params.Line.threshold,_t=pt.drawRange;if(pt.boundingSphere===null)pt.computeBoundingSphere();if(ra.copy(pt.boundingSphere),ra.applyMatrix4(mt),ra.radius+=gt,ut.ray.intersectsSphere(ra)===!1)return;dc.copy(mt).invert(),gr.copy(ut.ray).applyMatrix4(dc);let xt=gt/((this.scale.x+this.scale.y+this.scale.z)/3),vt=xt*xt,yt=this.isLineSegments?2:1,Mt=pt.index,bt=pt.attributes.position;if(Mt!==null){let Et=Math.max(0,_t.start),At=Math.min(Mt.count,_t.start+_t.count);for(let Ct=Et,It=At-1;Ct<It;Ct+=yt){let Tt=Mt.getX(Ct),wt=Mt.getX(Ct+1),Bt=aa(this,ut,gr,vt,Tt,wt,Ct);if(Bt)ft.push(Bt)}if(this.isLineLoop){let Ct=Mt.getX(At-1),It=Mt.getX(Et),Tt=aa(this,ut,gr,vt,Ct,It,At-1);if(Tt)ft.push(Tt)}}else{let Et=Math.max(0,_t.start),At=Math.min(bt.count,_t.start+_t.count);for(let Ct=Et,It=At-1;Ct<It;Ct+=yt){let Tt=aa(this,ut,gr,vt,Ct,Ct+1,Ct);if(Tt)ft.push(Tt)}if(this.isLineLoop){let Ct=aa(this,ut,gr,vt,At-1,Et,At-1);if(Ct)ft.push(Ct)}}}updateMorphTargets(){let ft=this.geometry.morphAttributes,pt=Object.keys(ft);if(pt.length>0){let mt=ft[pt[0]];if(mt!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let gt=0,_t=mt.length;gt<_t;gt++){let xt=mt[gt].name||String(gt);this.morphTargetInfluences.push(0),this.morphTargetDictionary[xt]=gt}}}}}function aa(ut,ft,pt,mt,gt,_t,xt){let vt=ut.geometry.attributes.position;if(fa.fromBufferAttribute(vt,gt),pa.fromBufferAttribute(vt,_t),pt.distanceSqToSegment(fa,pa,po,fc)>mt)return;po.applyMatrix4(ut.matrixWorld);let Mt=ft.ray.origin.distanceTo(po);if(Mt<ft.near||Mt>ft.far)return;return{distance:Mt,point:fc.clone().applyMatrix4(ut.matrixWorld),index:xt,face:null,faceIndex:null,barycoord:null,object:ut}}var pc=new e,mc=new e;class Ze extends be{constructor(ut,ft){super(ut,ft);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let ut=this.geometry;if(ut.index===null){let ft=ut.attributes.position,pt=[];for(let mt=0,gt=ft.count;mt<gt;mt+=2)pc.fromBufferAttribute(ft,mt),mc.fromBufferAttribute(ft,mt+1),pt[mt]=mt===0?0:pt[mt-1],pt[mt+1]=pt[mt]+pc.distanceTo(mc);ut.setAttribute("lineDistance",new mi(pt,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class je extends be{constructor(ut,ft){super(ut,ft);this.isLineLoop=!0,this.type="LineLoop"}}class q extends R{constructor(ut){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new i(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(ut)}copy(ut){return super.copy(ut),this.color.copy(ut.color),this.map=ut.map,this.alphaMap=ut.alphaMap,this.size=ut.size,this.sizeAttenuation=ut.sizeAttenuation,this.fog=ut.fog,this}}var gc=new s,Mo=new Is,oa=new T,la=new e;class de extends d{constructor(ut=new g,ft=new q){super();this.isPoints=!0,this.type="Points",this.geometry=ut,this.material=ft,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(ut,ft){return super.copy(ut,ft),this.material=Array.isArray(ut.material)?ut.material.slice():ut.material,this.geometry=ut.geometry,this}raycast(ut,ft){let pt=this.geometry,mt=this.matrixWorld,gt=ut.params.Points.threshold,_t=pt.drawRange;if(pt.boundingSphere===null)pt.computeBoundingSphere();if(oa.copy(pt.boundingSphere),oa.applyMatrix4(mt),oa.radius+=gt,ut.ray.intersectsSphere(oa)===!1)return;gc.copy(mt).invert(),Mo.copy(ut.ray).applyMatrix4(gc);let xt=gt/((this.scale.x+this.scale.y+this.scale.z)/3),vt=xt*xt,yt=pt.index,St=pt.attributes.position;if(yt!==null){let bt=Math.max(0,_t.start),Et=Math.min(yt.count,_t.start+_t.count);for(let At=bt,Ct=Et;At<Ct;At++){let It=yt.getX(At);la.fromBufferAttribute(St,It),_c(la,It,vt,mt,ut,ft,this)}}else{let bt=Math.max(0,_t.start),Et=Math.min(St.count,_t.start+_t.count);for(let At=bt,Ct=Et;At<Ct;At++)la.fromBufferAttribute(St,At),_c(la,At,vt,mt,ut,ft,this)}}updateMorphTargets(){let ft=this.geometry.morphAttributes,pt=Object.keys(ft);if(pt.length>0){let mt=ft[pt[0]];if(mt!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let gt=0,_t=mt.length;gt<_t;gt++){let xt=mt[gt].name||String(gt);this.morphTargetInfluences.push(0),this.morphTargetDictionary[xt]=gt}}}}}function _c(ut,ft,pt,mt,gt,_t,xt){let vt=Mo.distanceSqToPoint(ut);if(vt<pt){let yt=new e;Mo.closestPointToPoint(ut,yt),yt.applyMatrix4(mt);let Mt=gt.ray.origin.distanceTo(yt);if(Mt<gt.near||Mt>gt.far)return;_t.push({distance:Mt,distanceToRay:Math.sqrt(vt),point:yt,index:ft,face:null,faceIndex:null,barycoord:null,object:xt})}}class he extends p{constructor(ut,ft,pt,mt,gt,_t,xt,vt,yt,Mt,St,bt){super(null,_t,xt,vt,yt,Mt,mt,gt,St,bt);this.isCompressedTexture=!0,this.image={width:ft,height:pt},this.mipmaps=ut,this.flipY=!1,this.generateMipmaps=!1}}class et extends he{constructor(ut,ft,pt,mt,gt,_t){super(ut,ft,pt,gt,_t);this.isCompressedArrayTexture=!0,this.image.depth=mt,this.wrapR=1001,this.layerUpdates=new Set}addLayerUpdate(ut){this.layerUpdates.add(ut)}clearLayerUpdates(){this.layerUpdates.clear()}}class tt extends he{constructor(ut,ft,pt){super(void 0,ut[0].width,ut[0].height,ft,pt,301);this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=ut}}class K extends p{constructor(ut,ft,pt,mt,gt,_t,xt,vt,yt){super(ut,ft,pt,mt,gt,_t,xt,vt,yt);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ia extends p{constructor(ut,ft,pt=1014,mt,gt,_t,xt=1003,vt=1003,yt,Mt=1026,St=1){if(Mt!==1026&&Mt!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let bt={width:ut,height:ft,depth:St};super(bt,mt,gt,_t,xt,vt,Mt,pt,yt);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(ut){return super.copy(ut),this.source=new Pr(Object.assign({},ut.image)),this.compareFunction=ut.compareFunction,this}toJSON(ut){let ft=super.toJSON(ut);if(this.compareFunction!==null)ft.compareFunction=this.compareFunction;return ft}}class Pa extends p{constructor(ut=null){super();this.sourceTexture=ut,this.isExternalTexture=!0}copy(ut){return super.copy(ut),this.sourceTexture=ut.sourceTexture,this}}class Se extends g{constructor(ut=1,ft=32,pt=0,mt=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:ut,segments:ft,thetaStart:pt,thetaLength:mt},ft=Math.max(3,ft);let gt=[],_t=[],xt=[],vt=[],yt=new e,Mt=new t;_t.push(0,0,0),xt.push(0,0,1),vt.push(0.5,0.5);for(let St=0,bt=3;St<=ft;St++,bt+=3){let Et=pt+St/ft*mt;yt.x=ut*Math.cos(Et),yt.y=ut*Math.sin(Et),_t.push(yt.x,yt.y,yt.z),xt.push(0,0,1),Mt.x=(_t[bt]/ut+1)/2,Mt.y=(_t[bt+1]/ut+1)/2,vt.push(Mt.x,Mt.y)}for(let St=1;St<=ft;St++)gt.push(St,St+1,0);this.setIndex(gt),this.setAttribute("position",new mi(_t,3)),this.setAttribute("normal",new mi(xt,3)),this.setAttribute("uv",new mi(vt,2))}copy(ut){return super.copy(ut),this.parameters=Object.assign({},ut.parameters),this}static fromJSON(ut){return new Se(ut.radius,ut.segments,ut.thetaStart,ut.thetaLength)}}class y extends g{constructor(ut=1,ft=1,pt=1,mt=32,gt=1,_t=!1,xt=0,vt=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:ut,radiusBottom:ft,height:pt,radialSegments:mt,heightSegments:gt,openEnded:_t,thetaStart:xt,thetaLength:vt};let yt=this;mt=Math.floor(mt),gt=Math.floor(gt);let Mt=[],St=[],bt=[],Et=[],At=0,Ct=[],It=pt/2,Tt=0;if(wt(),_t===!1){if(ut>0)Bt(!0);if(ft>0)Bt(!1)}this.setIndex(Mt),this.setAttribute("position",new mi(St,3)),this.setAttribute("normal",new mi(bt,3)),this.setAttribute("uv",new mi(Et,2));function wt(){let Lt=new e,Ft=new e,Vt=0,zt=(ft-ut)/pt;for(let Ht=0;Ht<=gt;Ht++){let $t=[],Ut=Ht/gt,Dt=Ut*(ft-ut)+ut;for(let kt=0;kt<=mt;kt++){let Kt=kt/mt,jt=Kt*vt+xt,Zt=Math.sin(jt),on=Math.cos(jt);Ft.x=Dt*Zt,Ft.y=-Ut*pt+It,Ft.z=Dt*on,St.push(Ft.x,Ft.y,Ft.z),Lt.set(Zt,zt,on).normalize(),bt.push(Lt.x,Lt.y,Lt.z),Et.push(Kt,1-Ut),$t.push(At++)}Ct.push($t)}for(let Ht=0;Ht<mt;Ht++)for(let $t=0;$t<gt;$t++){let Ut=Ct[$t][Ht],Dt=Ct[$t+1][Ht],kt=Ct[$t+1][Ht+1],Kt=Ct[$t][Ht+1];if(ut>0||$t!==0)Mt.push(Ut,Dt,Kt),Vt+=3;if(ft>0||$t!==gt-1)Mt.push(Dt,kt,Kt),Vt+=3}yt.addGroup(Tt,Vt,0),Tt+=Vt}function Bt(Lt){let Ft=At,Vt=new t,zt=new e,Ht=0,$t=Lt===!0?ut:ft,Ut=Lt===!0?1:-1;for(let kt=1;kt<=mt;kt++)St.push(0,It*Ut,0),bt.push(0,Ut,0),Et.push(0.5,0.5),At++;let Dt=At;for(let kt=0;kt<=mt;kt++){let jt=kt/mt*vt+xt,Zt=Math.cos(jt),on=Math.sin(jt);zt.x=$t*on,zt.y=It*Ut,zt.z=$t*Zt,St.push(zt.x,zt.y,zt.z),bt.push(0,Ut,0),Vt.x=Zt*0.5+0.5,Vt.y=on*0.5*Ut+0.5,Et.push(Vt.x,Vt.y),At++}for(let kt=0;kt<mt;kt++){let Kt=Ft+kt,jt=Dt+kt;if(Lt===!0)Mt.push(jt,jt+1,Kt);else Mt.push(jt+1,jt,Kt);Ht+=3}yt.addGroup(Tt,Ht,Lt===!0?1:2),Tt+=Ht}}copy(ut){return super.copy(ut),this.parameters=Object.assign({},ut.parameters),this}static fromJSON(ut){return new y(ut.radiusTop,ut.radiusBottom,ut.height,ut.radialSegments,ut.heightSegments,ut.openEnded,ut.thetaStart,ut.thetaLength)}}class ue extends y{constructor(ut=1,ft=1,pt=32,mt=1,gt=!1,_t=0,xt=Math.PI*2){super(0,ut,ft,pt,mt,gt,_t,xt);this.type="ConeGeometry",this.parameters={radius:ut,height:ft,radialSegments:pt,heightSegments:mt,openEnded:gt,thetaStart:_t,thetaLength:xt}}static fromJSON(ut){return new ue(ut.radius,ut.height,ut.radialSegments,ut.heightSegments,ut.openEnded,ut.thetaStart,ut.thetaLength)}}class Hi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(ut,ft){let pt=this.getUtoTmapping(ut);return this.getPoint(pt,ft)}getPoints(ut=5){let ft=[];for(let pt=0;pt<=ut;pt++)ft.push(this.getPoint(pt/ut));return ft}getSpacedPoints(ut=5){let ft=[];for(let pt=0;pt<=ut;pt++)ft.push(this.getPointAt(pt/ut));return ft}getLength(){let ut=this.getLengths();return ut[ut.length-1]}getLengths(ut=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===ut+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let ft=[],pt,mt=this.getPoint(0),gt=0;ft.push(0);for(let _t=1;_t<=ut;_t++)pt=this.getPoint(_t/ut),gt+=pt.distanceTo(mt),ft.push(gt),mt=pt;return this.cacheArcLengths=ft,ft}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(ut,ft=null){let pt=this.getLengths(),mt=0,gt=pt.length,_t;if(ft)_t=ft;else _t=ut*pt[gt-1];let xt=0,vt=gt-1,yt;while(xt<=vt)if(mt=Math.floor(xt+(vt-xt)/2),yt=pt[mt]-_t,yt<0)xt=mt+1;else if(yt>0)vt=mt-1;else{vt=mt;break}if(mt=vt,pt[mt]===_t)return mt/(gt-1);let Mt=pt[mt],bt=pt[mt+1]-Mt,Et=(_t-Mt)/bt;return(mt+Et)/(gt-1)}getTangent(ut,ft){let mt=ut-0.0001,gt=ut+0.0001;if(mt<0)mt=0;if(gt>1)gt=1;let _t=this.getPoint(mt),xt=this.getPoint(gt),vt=ft||(_t.isVector2?new t:new e);return vt.copy(xt).sub(_t).normalize(),vt}getTangentAt(ut,ft){let pt=this.getUtoTmapping(ut);return this.getTangent(pt,ft)}computeFrenetFrames(ut,ft=!1){let pt=new e,mt=[],gt=[],_t=[],xt=new e,vt=new s;for(let Et=0;Et<=ut;Et++){let At=Et/ut;mt[Et]=this.getTangentAt(At,new e)}gt[0]=new e,_t[0]=new e;let yt=Number.MAX_VALUE,Mt=Math.abs(mt[0].x),St=Math.abs(mt[0].y),bt=Math.abs(mt[0].z);if(Mt<=yt)yt=Mt,pt.set(1,0,0);if(St<=yt)yt=St,pt.set(0,1,0);if(bt<=yt)pt.set(0,0,1);xt.crossVectors(mt[0],pt).normalize(),gt[0].crossVectors(mt[0],xt),_t[0].crossVectors(mt[0],gt[0]);for(let Et=1;Et<=ut;Et++){if(gt[Et]=gt[Et-1].clone(),_t[Et]=_t[Et-1].clone(),xt.crossVectors(mt[Et-1],mt[Et]),xt.length()>Number.EPSILON){xt.normalize();let At=Math.acos(jn(mt[Et-1].dot(mt[Et]),-1,1));gt[Et].applyMatrix4(vt.makeRotationAxis(xt,At))}_t[Et].crossVectors(mt[Et],gt[Et])}if(ft===!0){let Et=Math.acos(jn(gt[0].dot(gt[ut]),-1,1));if(Et/=ut,mt[0].dot(xt.crossVectors(gt[0],gt[ut]))>0)Et=-Et;for(let At=1;At<=ut;At++)gt[At].applyMatrix4(vt.makeRotationAxis(mt[At],Et*At)),_t[At].crossVectors(mt[At],gt[At])}return{tangents:mt,normals:gt,binormals:_t}}clone(){return new this.constructor().copy(this)}copy(ut){return this.arcLengthDivisions=ut.arcLengthDivisions,this}toJSON(){let ut={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return ut.arcLengthDivisions=this.arcLengthDivisions,ut.type=this.type,ut}fromJSON(ut){return this.arcLengthDivisions=ut.arcLengthDivisions,this}}class Nr extends Hi{constructor(ut=0,ft=0,pt=1,mt=1,gt=0,_t=Math.PI*2,xt=!1,vt=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=ut,this.aY=ft,this.xRadius=pt,this.yRadius=mt,this.aStartAngle=gt,this.aEndAngle=_t,this.aClockwise=xt,this.aRotation=vt}getPoint(ut,ft=new t){let pt=ft,mt=Math.PI*2,gt=this.aEndAngle-this.aStartAngle,_t=Math.abs(gt)<Number.EPSILON;while(gt<0)gt+=mt;while(gt>mt)gt-=mt;if(gt<Number.EPSILON)if(_t)gt=0;else gt=mt;if(this.aClockwise===!0&&!_t)if(gt===mt)gt=-mt;else gt=gt-mt;let xt=this.aStartAngle+ut*gt,vt=this.aX+this.xRadius*Math.cos(xt),yt=this.aY+this.yRadius*Math.sin(xt);if(this.aRotation!==0){let Mt=Math.cos(this.aRotation),St=Math.sin(this.aRotation),bt=vt-this.aX,Et=yt-this.aY;vt=bt*Mt-Et*St+this.aX,yt=bt*St+Et*Mt+this.aY}return pt.set(vt,yt)}copy(ut){return super.copy(ut),this.aX=ut.aX,this.aY=ut.aY,this.xRadius=ut.xRadius,this.yRadius=ut.yRadius,this.aStartAngle=ut.aStartAngle,this.aEndAngle=ut.aEndAngle,this.aClockwise=ut.aClockwise,this.aRotation=ut.aRotation,this}toJSON(){let ut=super.toJSON();return ut.aX=this.aX,ut.aY=this.aY,ut.xRadius=this.xRadius,ut.yRadius=this.yRadius,ut.aStartAngle=this.aStartAngle,ut.aEndAngle=this.aEndAngle,ut.aClockwise=this.aClockwise,ut.aRotation=this.aRotation,ut}fromJSON(ut){return super.fromJSON(ut),this.aX=ut.aX,this.aY=ut.aY,this.xRadius=ut.xRadius,this.yRadius=ut.yRadius,this.aStartAngle=ut.aStartAngle,this.aEndAngle=ut.aEndAngle,this.aClockwise=ut.aClockwise,this.aRotation=ut.aRotation,this}}class ll extends Nr{constructor(ut,ft,pt,mt,gt,_t){super(ut,ft,pt,pt,mt,gt,_t);this.isArcCurve=!0,this.type="ArcCurve"}}function cl(){let ut=0,ft=0,pt=0,mt=0;function gt(_t,xt,vt,yt){ut=_t,ft=vt,pt=-3*_t+3*xt-2*vt-yt,mt=2*_t-2*xt+vt+yt}return{initCatmullRom:function(_t,xt,vt,yt,Mt){gt(xt,vt,Mt*(vt-_t),Mt*(yt-xt))},initNonuniformCatmullRom:function(_t,xt,vt,yt,Mt,St,bt){let Et=(xt-_t)/Mt-(vt-_t)/(Mt+St)+(vt-xt)/St,At=(vt-xt)/St-(yt-xt)/(St+bt)+(yt-vt)/bt;Et*=St,At*=St,gt(xt,vt,Et,At)},calc:function(_t){let xt=_t*_t,vt=xt*_t;return ut+ft*_t+pt*xt+mt*vt}}}var ca=new e,mo=new cl,go=new cl,_o=new cl;class hl extends Hi{constructor(ut=[],ft=!1,pt="centripetal",mt=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=ut,this.closed=ft,this.curveType=pt,this.tension=mt}getPoint(ut,ft=new e){let pt=ft,mt=this.points,gt=mt.length,_t=(gt-(this.closed?0:1))*ut,xt=Math.floor(_t),vt=_t-xt;if(this.closed)xt+=xt>0?0:(Math.floor(Math.abs(xt)/gt)+1)*gt;else if(vt===0&&xt===gt-1)xt=gt-2,vt=1;let yt,Mt;if(this.closed||xt>0)yt=mt[(xt-1)%gt];else ca.subVectors(mt[0],mt[1]).add(mt[0]),yt=ca;let St=mt[xt%gt],bt=mt[(xt+1)%gt];if(this.closed||xt+2<gt)Mt=mt[(xt+2)%gt];else ca.subVectors(mt[gt-1],mt[gt-2]).add(mt[gt-1]),Mt=ca;if(this.curveType==="centripetal"||this.curveType==="chordal"){let Et=this.curveType==="chordal"?0.5:0.25,At=Math.pow(yt.distanceToSquared(St),Et),Ct=Math.pow(St.distanceToSquared(bt),Et),It=Math.pow(bt.distanceToSquared(Mt),Et);if(Ct<0.0001)Ct=1;if(At<0.0001)At=Ct;if(It<0.0001)It=Ct;mo.initNonuniformCatmullRom(yt.x,St.x,bt.x,Mt.x,At,Ct,It),go.initNonuniformCatmullRom(yt.y,St.y,bt.y,Mt.y,At,Ct,It),_o.initNonuniformCatmullRom(yt.z,St.z,bt.z,Mt.z,At,Ct,It)}else if(this.curveType==="catmullrom")mo.initCatmullRom(yt.x,St.x,bt.x,Mt.x,this.tension),go.initCatmullRom(yt.y,St.y,bt.y,Mt.y,this.tension),_o.initCatmullRom(yt.z,St.z,bt.z,Mt.z,this.tension);return pt.set(mo.calc(vt),go.calc(vt),_o.calc(vt)),pt}copy(ut){super.copy(ut),this.points=[];for(let ft=0,pt=ut.points.length;ft<pt;ft++){let mt=ut.points[ft];this.points.push(mt.clone())}return this.closed=ut.closed,this.curveType=ut.curveType,this.tension=ut.tension,this}toJSON(){let ut=super.toJSON();ut.points=[];for(let ft=0,pt=this.points.length;ft<pt;ft++){let mt=this.points[ft];ut.points.push(mt.toArray())}return ut.closed=this.closed,ut.curveType=this.curveType,ut.tension=this.tension,ut}fromJSON(ut){super.fromJSON(ut),this.points=[];for(let ft=0,pt=ut.points.length;ft<pt;ft++){let mt=ut.points[ft];this.points.push(new e().fromArray(mt))}return this.closed=ut.closed,this.curveType=ut.curveType,this.tension=ut.tension,this}}function xc(ut,ft,pt,mt,gt){let _t=(mt-ft)*0.5,xt=(gt-pt)*0.5,vt=ut*ut,yt=ut*vt;return(2*pt-2*mt+_t+xt)*yt+(-3*pt+3*mt-2*_t-xt)*vt+_t*ut+pt}function dd(ut,ft){let pt=1-ut;return pt*pt*ft}function fd(ut,ft){return 2*(1-ut)*ut*ft}function pd(ut,ft){return ut*ut*ft}function Mr(ut,ft,pt,mt){return dd(ut,ft)+fd(ut,pt)+pd(ut,mt)}function md(ut,ft){let pt=1-ut;return pt*pt*pt*ft}function gd(ut,ft){let pt=1-ut;return 3*pt*pt*ut*ft}function _d(ut,ft){return 3*(1-ut)*ut*ut*ft}function xd(ut,ft){return ut*ut*ut*ft}function Sr(ut,ft,pt,mt,gt){return md(ut,ft)+gd(ut,pt)+_d(ut,mt)+xd(ut,gt)}class La extends Hi{constructor(ut=new t,ft=new t,pt=new t,mt=new t){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=ut,this.v1=ft,this.v2=pt,this.v3=mt}getPoint(ut,ft=new t){let pt=ft,mt=this.v0,gt=this.v1,_t=this.v2,xt=this.v3;return pt.set(Sr(ut,mt.x,gt.x,_t.x,xt.x),Sr(ut,mt.y,gt.y,_t.y,xt.y)),pt}copy(ut){return super.copy(ut),this.v0.copy(ut.v0),this.v1.copy(ut.v1),this.v2.copy(ut.v2),this.v3.copy(ut.v3),this}toJSON(){let ut=super.toJSON();return ut.v0=this.v0.toArray(),ut.v1=this.v1.toArray(),ut.v2=this.v2.toArray(),ut.v3=this.v3.toArray(),ut}fromJSON(ut){return super.fromJSON(ut),this.v0.fromArray(ut.v0),this.v1.fromArray(ut.v1),this.v2.fromArray(ut.v2),this.v3.fromArray(ut.v3),this}}class ul extends Hi{constructor(ut=new e,ft=new e,pt=new e,mt=new e){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=ut,this.v1=ft,this.v2=pt,this.v3=mt}getPoint(ut,ft=new e){let pt=ft,mt=this.v0,gt=this.v1,_t=this.v2,xt=this.v3;return pt.set(Sr(ut,mt.x,gt.x,_t.x,xt.x),Sr(ut,mt.y,gt.y,_t.y,xt.y),Sr(ut,mt.z,gt.z,_t.z,xt.z)),pt}copy(ut){return super.copy(ut),this.v0.copy(ut.v0),this.v1.copy(ut.v1),this.v2.copy(ut.v2),this.v3.copy(ut.v3),this}toJSON(){let ut=super.toJSON();return ut.v0=this.v0.toArray(),ut.v1=this.v1.toArray(),ut.v2=this.v2.toArray(),ut.v3=this.v3.toArray(),ut}fromJSON(ut){return super.fromJSON(ut),this.v0.fromArray(ut.v0),this.v1.fromArray(ut.v1),this.v2.fromArray(ut.v2),this.v3.fromArray(ut.v3),this}}class Da extends Hi{constructor(ut=new t,ft=new t){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=ut,this.v2=ft}getPoint(ut,ft=new t){let pt=ft;if(ut===1)pt.copy(this.v2);else pt.copy(this.v2).sub(this.v1),pt.multiplyScalar(ut).add(this.v1);return pt}getPointAt(ut,ft){return this.getPoint(ut,ft)}getTangent(ut,ft=new t){return ft.subVectors(this.v2,this.v1).normalize()}getTangentAt(ut,ft){return this.getTangent(ut,ft)}copy(ut){return super.copy(ut),this.v1.copy(ut.v1),this.v2.copy(ut.v2),this}toJSON(){let ut=super.toJSON();return ut.v1=this.v1.toArray(),ut.v2=this.v2.toArray(),ut}fromJSON(ut){return super.fromJSON(ut),this.v1.fromArray(ut.v1),this.v2.fromArray(ut.v2),this}}class dl extends Hi{constructor(ut=new e,ft=new e){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=ut,this.v2=ft}getPoint(ut,ft=new e){let pt=ft;if(ut===1)pt.copy(this.v2);else pt.copy(this.v2).sub(this.v1),pt.multiplyScalar(ut).add(this.v1);return pt}getPointAt(ut,ft){return this.getPoint(ut,ft)}getTangent(ut,ft=new e){return ft.subVectors(this.v2,this.v1).normalize()}getTangentAt(ut,ft){return this.getTangent(ut,ft)}copy(ut){return super.copy(ut),this.v1.copy(ut.v1),this.v2.copy(ut.v2),this}toJSON(){let ut=super.toJSON();return ut.v1=this.v1.toArray(),ut.v2=this.v2.toArray(),ut}fromJSON(ut){return super.fromJSON(ut),this.v1.fromArray(ut.v1),this.v2.fromArray(ut.v2),this}}class Ua extends Hi{constructor(ut=new t,ft=new t,pt=new t){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=ut,this.v1=ft,this.v2=pt}getPoint(ut,ft=new t){let pt=ft,mt=this.v0,gt=this.v1,_t=this.v2;return pt.set(Mr(ut,mt.x,gt.x,_t.x),Mr(ut,mt.y,gt.y,_t.y)),pt}copy(ut){return super.copy(ut),this.v0.copy(ut.v0),this.v1.copy(ut.v1),this.v2.copy(ut.v2),this}toJSON(){let ut=super.toJSON();return ut.v0=this.v0.toArray(),ut.v1=this.v1.toArray(),ut.v2=this.v2.toArray(),ut}fromJSON(ut){return super.fromJSON(ut),this.v0.fromArray(ut.v0),this.v1.fromArray(ut.v1),this.v2.fromArray(ut.v2),this}}class fl extends Hi{constructor(ut=new e,ft=new e,pt=new e){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=ut,this.v1=ft,this.v2=pt}getPoint(ut,ft=new e){let pt=ft,mt=this.v0,gt=this.v1,_t=this.v2;return pt.set(Mr(ut,mt.x,gt.x,_t.x),Mr(ut,mt.y,gt.y,_t.y),Mr(ut,mt.z,gt.z,_t.z)),pt}copy(ut){return super.copy(ut),this.v0.copy(ut.v0),this.v1.copy(ut.v1),this.v2.copy(ut.v2),this}toJSON(){let ut=super.toJSON();return ut.v0=this.v0.toArray(),ut.v1=this.v1.toArray(),ut.v2=this.v2.toArray(),ut}fromJSON(ut){return super.fromJSON(ut),this.v0.fromArray(ut.v0),this.v1.fromArray(ut.v1),this.v2.fromArray(ut.v2),this}}class Na extends Hi{constructor(ut=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=ut}getPoint(ut,ft=new t){let pt=ft,mt=this.points,gt=(mt.length-1)*ut,_t=Math.floor(gt),xt=gt-_t,vt=mt[_t===0?_t:_t-1],yt=mt[_t],Mt=mt[_t>mt.length-2?mt.length-1:_t+1],St=mt[_t>mt.length-3?mt.length-1:_t+2];return pt.set(xc(xt,vt.x,yt.x,Mt.x,St.x),xc(xt,vt.y,yt.y,Mt.y,St.y)),pt}copy(ut){super.copy(ut),this.points=[];for(let ft=0,pt=ut.points.length;ft<pt;ft++){let mt=ut.points[ft];this.points.push(mt.clone())}return this}toJSON(){let ut=super.toJSON();ut.points=[];for(let ft=0,pt=this.points.length;ft<pt;ft++){let mt=this.points[ft];ut.points.push(mt.toArray())}return ut}fromJSON(ut){super.fromJSON(ut),this.points=[];for(let ft=0,pt=ut.points.length;ft<pt;ft++){let mt=ut.points[ft];this.points.push(new t().fromArray(mt))}return this}}var So=Object.freeze({__proto__:null,ArcCurve:ll,CatmullRomCurve3:hl,CubicBezierCurve:La,CubicBezierCurve3:ul,EllipseCurve:Nr,LineCurve:Da,LineCurve3:dl,QuadraticBezierCurve:Ua,QuadraticBezierCurve3:fl,SplineCurve:Na});class pl extends Hi{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(ut){this.curves.push(ut)}closePath(){let ut=this.curves[0].getPoint(0),ft=this.curves[this.curves.length-1].getPoint(1);if(!ut.equals(ft)){let pt=ut.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new So[pt](ft,ut))}return this}getPoint(ut,ft){let pt=ut*this.getLength(),mt=this.getCurveLengths(),gt=0;while(gt<mt.length){if(mt[gt]>=pt){let _t=mt[gt]-pt,xt=this.curves[gt],vt=xt.getLength(),yt=vt===0?0:1-_t/vt;return xt.getPointAt(yt,ft)}gt++}return null}getLength(){let ut=this.getCurveLengths();return ut[ut.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let ut=[],ft=0;for(let pt=0,mt=this.curves.length;pt<mt;pt++)ft+=this.curves[pt].getLength(),ut.push(ft);return this.cacheLengths=ut,ut}getSpacedPoints(ut=40){let ft=[];for(let pt=0;pt<=ut;pt++)ft.push(this.getPoint(pt/ut));if(this.autoClose)ft.push(ft[0]);return ft}getPoints(ut=12){let ft=[],pt;for(let mt=0,gt=this.curves;mt<gt.length;mt++){let _t=gt[mt],xt=_t.isEllipseCurve?ut*2:_t.isLineCurve||_t.isLineCurve3?1:_t.isSplineCurve?ut*_t.points.length:ut,vt=_t.getPoints(xt);for(let yt=0;yt<vt.length;yt++){let Mt=vt[yt];if(pt&&pt.equals(Mt))continue;ft.push(Mt),pt=Mt}}if(this.autoClose&&ft.length>1&&!ft[ft.length-1].equals(ft[0]))ft.push(ft[0]);return ft}copy(ut){super.copy(ut),this.curves=[];for(let ft=0,pt=ut.curves.length;ft<pt;ft++){let mt=ut.curves[ft];this.curves.push(mt.clone())}return this.autoClose=ut.autoClose,this}toJSON(){let ut=super.toJSON();ut.autoClose=this.autoClose,ut.curves=[];for(let ft=0,pt=this.curves.length;ft<pt;ft++){let mt=this.curves[ft];ut.curves.push(mt.toJSON())}return ut}fromJSON(ut){super.fromJSON(ut),this.autoClose=ut.autoClose,this.curves=[];for(let ft=0,pt=ut.curves.length;ft<pt;ft++){let mt=ut.curves[ft];this.curves.push(new So[mt.type]().fromJSON(mt))}return this}}class ma extends pl{constructor(ut){super();if(this.type="Path",this.currentPoint=new t,ut)this.setFromPoints(ut)}setFromPoints(ut){this.moveTo(ut[0].x,ut[0].y);for(let ft=1,pt=ut.length;ft<pt;ft++)this.lineTo(ut[ft].x,ut[ft].y);return this}moveTo(ut,ft){return this.currentPoint.set(ut,ft),this}lineTo(ut,ft){let pt=new Da(this.currentPoint.clone(),new t(ut,ft));return this.curves.push(pt),this.currentPoint.set(ut,ft),this}quadraticCurveTo(ut,ft,pt,mt){let gt=new Ua(this.currentPoint.clone(),new t(ut,ft),new t(pt,mt));return this.curves.push(gt),this.currentPoint.set(pt,mt),this}bezierCurveTo(ut,ft,pt,mt,gt,_t){let xt=new La(this.currentPoint.clone(),new t(ut,ft),new t(pt,mt),new t(gt,_t));return this.curves.push(xt),this.currentPoint.set(gt,_t),this}splineThru(ut){let ft=[this.currentPoint.clone()].concat(ut),pt=new Na(ft);return this.curves.push(pt),this.currentPoint.copy(ut[ut.length-1]),this}arc(ut,ft,pt,mt,gt,_t){let xt=this.currentPoint.x,vt=this.currentPoint.y;return this.absarc(ut+xt,ft+vt,pt,mt,gt,_t),this}absarc(ut,ft,pt,mt,gt,_t){return this.absellipse(ut,ft,pt,pt,mt,gt,_t),this}ellipse(ut,ft,pt,mt,gt,_t,xt,vt){let yt=this.currentPoint.x,Mt=this.currentPoint.y;return this.absellipse(ut+yt,ft+Mt,pt,mt,gt,_t,xt,vt),this}absellipse(ut,ft,pt,mt,gt,_t,xt,vt){let yt=new Nr(ut,ft,pt,mt,gt,_t,xt,vt);if(this.curves.length>0){let St=yt.getPoint(0);if(!St.equals(this.currentPoint))this.lineTo(St.x,St.y)}this.curves.push(yt);let Mt=yt.getPoint(1);return this.currentPoint.copy(Mt),this}copy(ut){return super.copy(ut),this.currentPoint.copy(ut.currentPoint),this}toJSON(){let ut=super.toJSON();return ut.currentPoint=this.currentPoint.toArray(),ut}fromJSON(ut){return super.fromJSON(ut),this.currentPoint.fromArray(ut.currentPoint),this}}class ze extends ma{constructor(ut){super(ut);this.uuid=ki(),this.type="Shape",this.holes=[]}getPointsHoles(ut){let ft=[];for(let pt=0,mt=this.holes.length;pt<mt;pt++)ft[pt]=this.holes[pt].getPoints(ut);return ft}extractPoints(ut){return{shape:this.getPoints(ut),holes:this.getPointsHoles(ut)}}copy(ut){super.copy(ut),this.holes=[];for(let ft=0,pt=ut.holes.length;ft<pt;ft++){let mt=ut.holes[ft];this.holes.push(mt.clone())}return this}toJSON(){let ut=super.toJSON();ut.uuid=this.uuid,ut.holes=[];for(let ft=0,pt=this.holes.length;ft<pt;ft++){let mt=this.holes[ft];ut.holes.push(mt.toJSON())}return ut}fromJSON(ut){super.fromJSON(ut),this.uuid=ut.uuid,this.holes=[];for(let ft=0,pt=ut.holes.length;ft<pt;ft++){let mt=ut.holes[ft];this.holes.push(new ma().fromJSON(mt))}return this}}function vd(ut,ft,pt=2){let mt=ft&&ft.length,gt=mt?ft[0]*pt:ut.length,_t=Eh(ut,0,gt,pt,!0),xt=[];if(!_t||_t.next===_t.prev)return xt;let vt,yt,Mt;if(mt)_t=Ed(ut,ft,_t,pt);if(ut.length>80*pt){vt=1/0,yt=1/0;let St=-1/0,bt=-1/0;for(let Et=pt;Et<gt;Et+=pt){let At=ut[Et],Ct=ut[Et+1];if(At<vt)vt=At;if(Ct<yt)yt=Ct;if(At>St)St=At;if(Ct>bt)bt=Ct}Mt=Math.max(St-vt,bt-yt),Mt=Mt!==0?32767/Mt:0}return br(_t,xt,pt,vt,yt,Mt,0),xt}function Eh(ut,ft,pt,mt,gt){let _t;if(gt===Nd(ut,ft,pt,mt)>0)for(let xt=ft;xt<pt;xt+=mt)_t=vc(xt/mt|0,ut[xt],ut[xt+1],_t);else for(let xt=pt-mt;xt>=ft;xt-=mt)_t=vc(xt/mt|0,ut[xt],ut[xt+1],_t);if(_t&&tr(_t,_t.next))Tr(_t),_t=_t.next;return _t}function Rs(ut,ft){if(!ut)return ut;if(!ft)ft=ut;let pt=ut,mt;do if(mt=!1,!pt.steiner&&(tr(pt,pt.next)||xi(pt.prev,pt,pt.next)===0)){if(Tr(pt),pt=ft=pt.prev,pt===pt.next)break;mt=!0}else pt=pt.next;while(mt||pt!==ft);return ft}function br(ut,ft,pt,mt,gt,_t,xt){if(!ut)return;if(!xt&&_t)Cd(ut,mt,gt,_t);let vt=ut;while(ut.prev!==ut.next){let yt=ut.prev,Mt=ut.next;if(_t?Md(ut,mt,gt,_t):yd(ut)){ft.push(yt.i,ut.i,Mt.i),Tr(ut),ut=Mt.next,vt=Mt.next;continue}if(ut=Mt,ut===vt){if(!xt)br(Rs(ut),ft,pt,mt,gt,_t,1);else if(xt===1)ut=Sd(Rs(ut),ft),br(ut,ft,pt,mt,gt,_t,2);else if(xt===2)bd(ut,ft,pt,mt,gt,_t);break}}}function yd(ut){let ft=ut.prev,pt=ut,mt=ut.next;if(xi(ft,pt,mt)>=0)return!1;let gt=ft.x,_t=pt.x,xt=mt.x,vt=ft.y,yt=pt.y,Mt=mt.y,St=Math.min(gt,_t,xt),bt=Math.min(vt,yt,Mt),Et=Math.max(gt,_t,xt),At=Math.max(vt,yt,Mt),Ct=mt.next;while(Ct!==ft){if(Ct.x>=St&&Ct.x<=Et&&Ct.y>=bt&&Ct.y<=At&&xr(gt,vt,_t,yt,xt,Mt,Ct.x,Ct.y)&&xi(Ct.prev,Ct,Ct.next)>=0)return!1;Ct=Ct.next}return!0}function Md(ut,ft,pt,mt){let gt=ut.prev,_t=ut,xt=ut.next;if(xi(gt,_t,xt)>=0)return!1;let vt=gt.x,yt=_t.x,Mt=xt.x,St=gt.y,bt=_t.y,Et=xt.y,At=Math.min(vt,yt,Mt),Ct=Math.min(St,bt,Et),It=Math.max(vt,yt,Mt),Tt=Math.max(St,bt,Et),wt=bo(At,Ct,ft,pt,mt),Bt=bo(It,Tt,ft,pt,mt),{prevZ:Lt,nextZ:Ft}=ut;while(Lt&&Lt.z>=wt&&Ft&&Ft.z<=Bt){if(Lt.x>=At&&Lt.x<=It&&Lt.y>=Ct&&Lt.y<=Tt&&Lt!==gt&&Lt!==xt&&xr(vt,St,yt,bt,Mt,Et,Lt.x,Lt.y)&&xi(Lt.prev,Lt,Lt.next)>=0)return!1;if(Lt=Lt.prevZ,Ft.x>=At&&Ft.x<=It&&Ft.y>=Ct&&Ft.y<=Tt&&Ft!==gt&&Ft!==xt&&xr(vt,St,yt,bt,Mt,Et,Ft.x,Ft.y)&&xi(Ft.prev,Ft,Ft.next)>=0)return!1;Ft=Ft.nextZ}while(Lt&&Lt.z>=wt){if(Lt.x>=At&&Lt.x<=It&&Lt.y>=Ct&&Lt.y<=Tt&&Lt!==gt&&Lt!==xt&&xr(vt,St,yt,bt,Mt,Et,Lt.x,Lt.y)&&xi(Lt.prev,Lt,Lt.next)>=0)return!1;Lt=Lt.prevZ}while(Ft&&Ft.z<=Bt){if(Ft.x>=At&&Ft.x<=It&&Ft.y>=Ct&&Ft.y<=Tt&&Ft!==gt&&Ft!==xt&&xr(vt,St,yt,bt,Mt,Et,Ft.x,Ft.y)&&xi(Ft.prev,Ft,Ft.next)>=0)return!1;Ft=Ft.nextZ}return!0}function Sd(ut,ft){let pt=ut;do{let mt=pt.prev,gt=pt.next.next;if(!tr(mt,gt)&&Ah(mt,pt,pt.next,gt)&&Er(mt,gt)&&Er(gt,mt))ft.push(mt.i,pt.i,gt.i),Tr(pt),Tr(pt.next),pt=ut=gt;pt=pt.next}while(pt!==ut);return Rs(pt)}function bd(ut,ft,pt,mt,gt,_t){let xt=ut;do{let vt=xt.next.next;while(vt!==xt.prev){if(xt.i!==vt.i&&Ld(xt,vt)){let yt=wh(xt,vt);xt=Rs(xt,xt.next),yt=Rs(yt,yt.next),br(xt,ft,pt,mt,gt,_t,0),br(yt,ft,pt,mt,gt,_t,0);return}vt=vt.next}xt=xt.next}while(xt!==ut)}function Ed(ut,ft,pt,mt){let gt=[];for(let _t=0,xt=ft.length;_t<xt;_t++){let vt=ft[_t]*mt,yt=_t<xt-1?ft[_t+1]*mt:ut.length,Mt=Eh(ut,vt,yt,mt,!1);if(Mt===Mt.next)Mt.steiner=!0;gt.push(Pd(Mt))}gt.sort(Td);for(let _t=0;_t<gt.length;_t++)pt=Ad(gt[_t],pt);return pt}function Td(ut,ft){let pt=ut.x-ft.x;if(pt===0){if(pt=ut.y-ft.y,pt===0){let mt=(ut.next.y-ut.y)/(ut.next.x-ut.x),gt=(ft.next.y-ft.y)/(ft.next.x-ft.x);pt=mt-gt}}return pt}function Ad(ut,ft){let pt=wd(ut,ft);if(!pt)return ft;let mt=wh(pt,ut);return Rs(mt,mt.next),Rs(pt,pt.next)}function wd(ut,ft){let pt=ft,{x:mt,y:gt}=ut,_t=-1/0,xt;if(tr(ut,pt))return pt;do{if(tr(ut,pt.next))return pt.next;else if(gt<=pt.y&&gt>=pt.next.y&&pt.next.y!==pt.y){let bt=pt.x+(gt-pt.y)*(pt.next.x-pt.x)/(pt.next.y-pt.y);if(bt<=mt&&bt>_t){if(_t=bt,xt=pt.x<pt.next.x?pt:pt.next,bt===mt)return xt}}pt=pt.next}while(pt!==ft);if(!xt)return null;let vt=xt,yt=xt.x,Mt=xt.y,St=1/0;pt=xt;do{if(mt>=pt.x&&pt.x>=yt&&mt!==pt.x&&Th(gt<Mt?mt:_t,gt,yt,Mt,gt<Mt?_t:mt,gt,pt.x,pt.y)){let bt=Math.abs(gt-pt.y)/(mt-pt.x);if(Er(pt,ut)&&(bt<St||bt===St&&(pt.x>xt.x||pt.x===xt.x&&Rd(xt,pt))))xt=pt,St=bt}pt=pt.next}while(pt!==vt);return xt}function Rd(ut,ft){return xi(ut.prev,ut,ft.prev)<0&&xi(ft.next,ut,ut.next)<0}function Cd(ut,ft,pt,mt){let gt=ut;do{if(gt.z===0)gt.z=bo(gt.x,gt.y,ft,pt,mt);gt.prevZ=gt.prev,gt.nextZ=gt.next,gt=gt.next}while(gt!==ut);gt.prevZ.nextZ=null,gt.prevZ=null,Id(gt)}function Id(ut){let ft,pt=1;do{let mt=ut,gt;ut=null;let _t=null;ft=0;while(mt){ft++;let xt=mt,vt=0;for(let Mt=0;Mt<pt;Mt++)if(vt++,xt=xt.nextZ,!xt)break;let yt=pt;while(vt>0||yt>0&&xt){if(vt!==0&&(yt===0||!xt||mt.z<=xt.z))gt=mt,mt=mt.nextZ,vt--;else gt=xt,xt=xt.nextZ,yt--;if(_t)_t.nextZ=gt;else ut=gt;gt.prevZ=_t,_t=gt}mt=xt}_t.nextZ=null,pt*=2}while(ft>1);return ut}function bo(ut,ft,pt,mt,gt){return ut=(ut-pt)*gt|0,ft=(ft-mt)*gt|0,ut=(ut|ut<<8)&16711935,ut=(ut|ut<<4)&252645135,ut=(ut|ut<<2)&858993459,ut=(ut|ut<<1)&1431655765,ft=(ft|ft<<8)&16711935,ft=(ft|ft<<4)&252645135,ft=(ft|ft<<2)&858993459,ft=(ft|ft<<1)&1431655765,ut|ft<<1}function Pd(ut){let ft=ut,pt=ut;do{if(ft.x<pt.x||ft.x===pt.x&&ft.y<pt.y)pt=ft;ft=ft.next}while(ft!==ut);return pt}function Th(ut,ft,pt,mt,gt,_t,xt,vt){return(gt-xt)*(ft-vt)>=(ut-xt)*(_t-vt)&&(ut-xt)*(mt-vt)>=(pt-xt)*(ft-vt)&&(pt-xt)*(_t-vt)>=(gt-xt)*(mt-vt)}function xr(ut,ft,pt,mt,gt,_t,xt,vt){return!(ut===xt&&ft===vt)&&Th(ut,ft,pt,mt,gt,_t,xt,vt)}function Ld(ut,ft){return ut.next.i!==ft.i&&ut.prev.i!==ft.i&&!Dd(ut,ft)&&(Er(ut,ft)&&Er(ft,ut)&&Ud(ut,ft)&&(xi(ut.prev,ut,ft.prev)||xi(ut,ft.prev,ft))||tr(ut,ft)&&xi(ut.prev,ut,ut.next)>0&&xi(ft.prev,ft,ft.next)>0)}function xi(ut,ft,pt){return(ft.y-ut.y)*(pt.x-ft.x)-(ft.x-ut.x)*(pt.y-ft.y)}function tr(ut,ft){return ut.x===ft.x&&ut.y===ft.y}function Ah(ut,ft,pt,mt){let gt=ua(xi(ut,ft,pt)),_t=ua(xi(ut,ft,mt)),xt=ua(xi(pt,mt,ut)),vt=ua(xi(pt,mt,ft));if(gt!==_t&&xt!==vt)return!0;if(gt===0&&ha(ut,pt,ft))return!0;if(_t===0&&ha(ut,mt,ft))return!0;if(xt===0&&ha(pt,ut,mt))return!0;if(vt===0&&ha(pt,ft,mt))return!0;return!1}function ha(ut,ft,pt){return ft.x<=Math.max(ut.x,pt.x)&&ft.x>=Math.min(ut.x,pt.x)&&ft.y<=Math.max(ut.y,pt.y)&&ft.y>=Math.min(ut.y,pt.y)}function ua(ut){return ut>0?1:ut<0?-1:0}function Dd(ut,ft){let pt=ut;do{if(pt.i!==ut.i&&pt.next.i!==ut.i&&pt.i!==ft.i&&pt.next.i!==ft.i&&Ah(pt,pt.next,ut,ft))return!0;pt=pt.next}while(pt!==ut);return!1}function Er(ut,ft){return xi(ut.prev,ut,ut.next)<0?xi(ut,ft,ut.next)>=0&&xi(ut,ut.prev,ft)>=0:xi(ut,ft,ut.prev)<0||xi(ut,ut.next,ft)<0}function Ud(ut,ft){let pt=ut,mt=!1,gt=(ut.x+ft.x)/2,_t=(ut.y+ft.y)/2;do{if(pt.y>_t!==pt.next.y>_t&&pt.next.y!==pt.y&&gt<(pt.next.x-pt.x)*(_t-pt.y)/(pt.next.y-pt.y)+pt.x)mt=!mt;pt=pt.next}while(pt!==ut);return mt}function wh(ut,ft){let pt=Eo(ut.i,ut.x,ut.y),mt=Eo(ft.i,ft.x,ft.y),gt=ut.next,_t=ft.prev;return ut.next=ft,ft.prev=ut,pt.next=gt,gt.prev=pt,mt.next=pt,pt.prev=mt,_t.next=mt,mt.prev=_t,mt}function vc(ut,ft,pt,mt){let gt=Eo(ut,ft,pt);if(!mt)gt.prev=gt,gt.next=gt;else gt.next=mt.next,gt.prev=mt,mt.next.prev=gt,mt.next=gt;return gt}function Tr(ut){if(ut.next.prev=ut.prev,ut.prev.next=ut.next,ut.prevZ)ut.prevZ.nextZ=ut.nextZ;if(ut.nextZ)ut.nextZ.prevZ=ut.prevZ}function Eo(ut,ft,pt){return{i:ut,x:ft,y:pt,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Nd(ut,ft,pt,mt){let gt=0;for(let _t=ft,xt=pt-mt;_t<pt;_t+=mt)gt+=(ut[xt]-ut[_t])*(ut[_t+1]+ut[xt+1]),xt=_t;return gt}class Rh{static triangulate(ut,ft,pt=2){return vd(ut,ft,pt)}}class As{static area(ut){let ft=ut.length,pt=0;for(let mt=ft-1,gt=0;gt<ft;mt=gt++)pt+=ut[mt].x*ut[gt].y-ut[gt].x*ut[mt].y;return pt*0.5}static isClockWise(ut){return As.area(ut)<0}static triangulateShape(ut,ft){let pt=[],mt=[],gt=[];yc(ut),Mc(pt,ut);let _t=ut.length;ft.forEach(yc);for(let vt=0;vt<ft.length;vt++)mt.push(_t),_t+=ft[vt].length,Mc(pt,ft[vt]);let xt=Rh.triangulate(pt,mt);for(let vt=0;vt<xt.length;vt+=3)gt.push(xt.slice(vt,vt+3));return gt}}function yc(ut){let ft=ut.length;if(ft>2&&ut[ft-1].equals(ut[0]))ut.pop()}function Mc(ut,ft){for(let pt=0;pt<ft.length;pt++)ut.push(ft[pt].x),ut.push(ft[pt].y)}class Ve extends g{constructor(ut=new ze([new t(0.5,0.5),new t(-0.5,0.5),new t(-0.5,-0.5),new t(0.5,-0.5)]),ft={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:ut,options:ft},ut=Array.isArray(ut)?ut:[ut];let pt=this,mt=[],gt=[];for(let xt=0,vt=ut.length;xt<vt;xt++){let yt=ut[xt];_t(yt)}this.setAttribute("position",new mi(mt,3)),this.setAttribute("uv",new mi(gt,2)),this.computeVertexNormals();function _t(xt){let vt=[],yt=ft.curveSegments!==void 0?ft.curveSegments:12,Mt=ft.steps!==void 0?ft.steps:1,St=ft.depth!==void 0?ft.depth:1,bt=ft.bevelEnabled!==void 0?ft.bevelEnabled:!0,Et=ft.bevelThickness!==void 0?ft.bevelThickness:0.2,At=ft.bevelSize!==void 0?ft.bevelSize:Et-0.1,Ct=ft.bevelOffset!==void 0?ft.bevelOffset:0,It=ft.bevelSegments!==void 0?ft.bevelSegments:3,Tt=ft.extrudePath,wt=ft.UVGenerator!==void 0?ft.UVGenerator:Fd,Bt,Lt=!1,Ft,Vt,zt,Ht;if(Tt)Bt=Tt.getSpacedPoints(Mt),Lt=!0,bt=!1,Ft=Tt.computeFrenetFrames(Mt,!1),Vt=new e,zt=new e,Ht=new e;if(!bt)It=0,Et=0,At=0,Ct=0;let $t=xt.extractPoints(yt),{shape:Ut,holes:Dt}=$t;if(!As.isClockWise(Ut)){Ut=Ut.reverse();for(let hn=0,ln=Dt.length;hn<ln;hn++){let an=Dt[hn];if(As.isClockWise(an))Dt[hn]=an.reverse()}}function Kt(hn){let sn=hn[0];for(let yn=1;yn<=hn.length;yn++){let _n=yn%hn.length,pn=hn[_n],Jn=pn.x-sn.x,$n=pn.y-sn.y,Qn=Jn*Jn+$n*$n,Nt=Math.max(Math.abs(pn.x),Math.abs(pn.y),Math.abs(sn.x),Math.abs(sn.y)),Rt=0.000000000000000000010000000000000001*Nt*Nt;if(Qn<=Rt){hn.splice(_n,1),yn--;continue}sn=pn}}Kt(Ut),Dt.forEach(Kt);let jt=Dt.length,Zt=Ut;for(let hn=0;hn<jt;hn++){let ln=Dt[hn];Ut=Ut.concat(ln)}function on(hn,ln,an){if(!ln)console.error("THREE.ExtrudeGeometry: vec does not exist");return hn.clone().addScaledVector(ln,an)}let tn=Ut.length;function dn(hn,ln,an){let sn,yn,_n,pn=hn.x-ln.x,Jn=hn.y-ln.y,$n=an.x-hn.x,Qn=an.y-hn.y,Nt=pn*pn+Jn*Jn,Rt=pn*Qn-Jn*$n;if(Math.abs(Rt)>Number.EPSILON){let Wt=Math.sqrt(Nt),nn=Math.sqrt($n*$n+Qn*Qn),un=ln.x-Jn/Wt,en=ln.y+pn/Wt,In=an.x-Qn/nn,xn=an.y+$n/nn,Un=((In-un)*Qn-(xn-en)*$n)/(pn*Qn-Jn*$n);sn=un+pn*Un-hn.x,yn=en+Jn*Un-hn.y;let Vn=sn*sn+yn*yn;if(Vn<=2)return new t(sn,yn);else _n=Math.sqrt(Vn/2)}else{let Wt=!1;if(pn>Number.EPSILON){if($n>Number.EPSILON)Wt=!0}else if(pn<-Number.EPSILON){if($n<-Number.EPSILON)Wt=!0}else if(Math.sign(Jn)===Math.sign(Qn))Wt=!0;if(Wt)sn=-Jn,yn=pn,_n=Math.sqrt(Nt);else sn=pn,yn=Jn,_n=Math.sqrt(Nt/2)}return new t(sn/_n,yn/_n)}let Qt=[];for(let hn=0,ln=Zt.length,an=ln-1,sn=hn+1;hn<ln;hn++,an++,sn++){if(an===ln)an=0;if(sn===ln)sn=0;Qt[hn]=dn(Zt[hn],Zt[an],Zt[sn])}let Sn=[],bn,kn=Qt.concat();for(let hn=0,ln=jt;hn<ln;hn++){let an=Dt[hn];bn=[];for(let sn=0,yn=an.length,_n=yn-1,pn=sn+1;sn<yn;sn++,_n++,pn++){if(_n===yn)_n=0;if(pn===yn)pn=0;bn[sn]=dn(an[sn],an[_n],an[pn])}Sn.push(bn),kn=kn.concat(bn)}let Zn;if(It===0)Zn=As.triangulateShape(Zt,Dt);else{let hn=[],ln=[];for(let an=0;an<It;an++){let sn=an/It,yn=Et*Math.cos(sn*Math.PI/2),_n=At*Math.sin(sn*Math.PI/2)+Ct;for(let pn=0,Jn=Zt.length;pn<Jn;pn++){let $n=on(Zt[pn],Qt[pn],_n);if(Pn($n.x,$n.y,-yn),sn===0)hn.push($n)}for(let pn=0,Jn=jt;pn<Jn;pn++){let $n=Dt[pn];bn=Sn[pn];let Qn=[];for(let Nt=0,Rt=$n.length;Nt<Rt;Nt++){let Wt=on($n[Nt],bn[Nt],_n);if(Pn(Wt.x,Wt.y,-yn),sn===0)Qn.push(Wt)}if(sn===0)ln.push(Qn)}}Zn=As.triangulateShape(hn,ln)}let di=Zn.length,ii=At+Ct;for(let hn=0;hn<tn;hn++){let ln=bt?on(Ut[hn],kn[hn],ii):Ut[hn];if(!Lt)Pn(ln.x,ln.y,0);else zt.copy(Ft.normals[0]).multiplyScalar(ln.x),Vt.copy(Ft.binormals[0]).multiplyScalar(ln.y),Ht.copy(Bt[0]).add(zt).add(Vt),Pn(Ht.x,Ht.y,Ht.z)}for(let hn=1;hn<=Mt;hn++)for(let ln=0;ln<tn;ln++){let an=bt?on(Ut[ln],kn[ln],ii):Ut[ln];if(!Lt)Pn(an.x,an.y,St/Mt*hn);else zt.copy(Ft.normals[hn]).multiplyScalar(an.x),Vt.copy(Ft.binormals[hn]).multiplyScalar(an.y),Ht.copy(Bt[hn]).add(zt).add(Vt),Pn(Ht.x,Ht.y,Ht.z)}for(let hn=It-1;hn>=0;hn--){let ln=hn/It,an=Et*Math.cos(ln*Math.PI/2),sn=At*Math.sin(ln*Math.PI/2)+Ct;for(let yn=0,_n=Zt.length;yn<_n;yn++){let pn=on(Zt[yn],Qt[yn],sn);Pn(pn.x,pn.y,St+an)}for(let yn=0,_n=Dt.length;yn<_n;yn++){let pn=Dt[yn];bn=Sn[yn];for(let Jn=0,$n=pn.length;Jn<$n;Jn++){let Qn=on(pn[Jn],bn[Jn],sn);if(!Lt)Pn(Qn.x,Qn.y,St+an);else Pn(Qn.x,Qn.y+Bt[Mt-1].y,Bt[Mt-1].x+an)}}}rn(),En();function rn(){let hn=mt.length/3;if(bt){let ln=0,an=tn*ln;for(let sn=0;sn<di;sn++){let yn=Zn[sn];Gn(yn[2]+an,yn[1]+an,yn[0]+an)}ln=Mt+It*2,an=tn*ln;for(let sn=0;sn<di;sn++){let yn=Zn[sn];Gn(yn[0]+an,yn[1]+an,yn[2]+an)}}else{for(let ln=0;ln<di;ln++){let an=Zn[ln];Gn(an[2],an[1],an[0])}for(let ln=0;ln<di;ln++){let an=Zn[ln];Gn(an[0]+tn*Mt,an[1]+tn*Mt,an[2]+tn*Mt)}}pt.addGroup(hn,mt.length/3-hn,0)}function En(){let hn=mt.length/3,ln=0;vn(Zt,ln),ln+=Zt.length;for(let an=0,sn=Dt.length;an<sn;an++){let yn=Dt[an];vn(yn,ln),ln+=yn.length}pt.addGroup(hn,mt.length/3-hn,1)}function vn(hn,ln){let an=hn.length;while(--an>=0){let sn=an,yn=an-1;if(yn<0)yn=hn.length-1;for(let _n=0,pn=Mt+It*2;_n<pn;_n++){let Jn=tn*_n,$n=tn*(_n+1),Qn=ln+sn+Jn,Nt=ln+yn+Jn,Rt=ln+yn+$n,Wt=ln+sn+$n;Xn(Qn,Nt,Rt,Wt)}}}function Pn(hn,ln,an){vt.push(hn),vt.push(ln),vt.push(an)}function Gn(hn,ln,an){oi(hn),oi(ln),oi(an);let sn=mt.length/3,yn=wt.generateTopUV(pt,mt,sn-3,sn-2,sn-1);Ot(yn[0]),Ot(yn[1]),Ot(yn[2])}function Xn(hn,ln,an,sn){oi(hn),oi(ln),oi(sn),oi(ln),oi(an),oi(sn);let yn=mt.length/3,_n=wt.generateSideWallUV(pt,mt,yn-6,yn-3,yn-2,yn-1);Ot(_n[0]),Ot(_n[1]),Ot(_n[3]),Ot(_n[1]),Ot(_n[2]),Ot(_n[3])}function oi(hn){mt.push(vt[hn*3+0]),mt.push(vt[hn*3+1]),mt.push(vt[hn*3+2])}function Ot(hn){gt.push(hn.x),gt.push(hn.y)}}}copy(ut){return super.copy(ut),this.parameters=Object.assign({},ut.parameters),this}toJSON(){let ut=super.toJSON(),ft=this.parameters.shapes,pt=this.parameters.options;return Od(ft,pt,ut)}static fromJSON(ut,ft){let pt=[];for(let gt=0,_t=ut.shapes.length;gt<_t;gt++){let xt=ft[ut.shapes[gt]];pt.push(xt)}let mt=ut.options.extrudePath;if(mt!==void 0)ut.options.extrudePath=new So[mt.type]().fromJSON(mt);return new Ve(pt,ut.options)}}var Fd={generateTopUV:function(ut,ft,pt,mt,gt){let _t=ft[pt*3],xt=ft[pt*3+1],vt=ft[mt*3],yt=ft[mt*3+1],Mt=ft[gt*3],St=ft[gt*3+1];return[new t(_t,xt),new t(vt,yt),new t(Mt,St)]},generateSideWallUV:function(ut,ft,pt,mt,gt,_t){let xt=ft[pt*3],vt=ft[pt*3+1],yt=ft[pt*3+2],Mt=ft[mt*3],St=ft[mt*3+1],bt=ft[mt*3+2],Et=ft[gt*3],At=ft[gt*3+1],Ct=ft[gt*3+2],It=ft[_t*3],Tt=ft[_t*3+1],wt=ft[_t*3+2];if(Math.abs(vt-St)<Math.abs(xt-Mt))return[new t(xt,1-yt),new t(Mt,1-bt),new t(Et,1-Ct),new t(It,1-wt)];else return[new t(vt,1-yt),new t(St,1-bt),new t(At,1-Ct),new t(Tt,1-wt)]}};function Od(ut,ft,pt){if(pt.shapes=[],Array.isArray(ut))for(let mt=0,gt=ut.length;mt<gt;mt++){let _t=ut[mt];pt.shapes.push(_t.uuid)}else pt.shapes.push(ut.uuid);if(pt.options=Object.assign({},ft),ft.extrudePath!==void 0)pt.options.extrudePath=ft.extrudePath.toJSON();return pt}class b extends g{constructor(ut=1,ft=1,pt=1,mt=1){super();this.type="PlaneGeometry",this.parameters={width:ut,height:ft,widthSegments:pt,heightSegments:mt};let gt=ut/2,_t=ft/2,xt=Math.floor(pt),vt=Math.floor(mt),yt=xt+1,Mt=vt+1,St=ut/xt,bt=ft/vt,Et=[],At=[],Ct=[],It=[];for(let Tt=0;Tt<Mt;Tt++){let wt=Tt*bt-_t;for(let Bt=0;Bt<yt;Bt++){let Lt=Bt*St-gt;At.push(Lt,-wt,0),Ct.push(0,0,1),It.push(Bt/xt),It.push(1-Tt/vt)}}for(let Tt=0;Tt<vt;Tt++)for(let wt=0;wt<xt;wt++){let Bt=wt+yt*Tt,Lt=wt+yt*(Tt+1),Ft=wt+1+yt*(Tt+1),Vt=wt+1+yt*Tt;Et.push(Bt,Lt,Vt),Et.push(Lt,Ft,Vt)}this.setIndex(Et),this.setAttribute("position",new mi(At,3)),this.setAttribute("normal",new mi(Ct,3)),this.setAttribute("uv",new mi(It,2))}copy(ut){return super.copy(ut),this.parameters=Object.assign({},ut.parameters),this}static fromJSON(ut){return new b(ut.width,ut.height,ut.widthSegments,ut.heightSegments)}}class N extends g{constructor(ut=1,ft=32,pt=16,mt=0,gt=Math.PI*2,_t=0,xt=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:ut,widthSegments:ft,heightSegments:pt,phiStart:mt,phiLength:gt,thetaStart:_t,thetaLength:xt},ft=Math.max(3,Math.floor(ft)),pt=Math.max(2,Math.floor(pt));let vt=Math.min(_t+xt,Math.PI),yt=0,Mt=[],St=new e,bt=new e,Et=[],At=[],Ct=[],It=[];for(let Tt=0;Tt<=pt;Tt++){let wt=[],Bt=Tt/pt,Lt=0;if(Tt===0&&_t===0)Lt=0.5/ft;else if(Tt===pt&&vt===Math.PI)Lt=-0.5/ft;for(let Ft=0;Ft<=ft;Ft++){let Vt=Ft/ft;St.x=-ut*Math.cos(mt+Vt*gt)*Math.sin(_t+Bt*xt),St.y=ut*Math.cos(_t+Bt*xt),St.z=ut*Math.sin(mt+Vt*gt)*Math.sin(_t+Bt*xt),At.push(St.x,St.y,St.z),bt.copy(St).normalize(),Ct.push(bt.x,bt.y,bt.z),It.push(Vt+Lt,1-Bt),wt.push(yt++)}Mt.push(wt)}for(let Tt=0;Tt<pt;Tt++)for(let wt=0;wt<ft;wt++){let Bt=Mt[Tt][wt+1],Lt=Mt[Tt][wt],Ft=Mt[Tt+1][wt],Vt=Mt[Tt+1][wt+1];if(Tt!==0||_t>0)Et.push(Bt,Lt,Vt);if(Tt!==pt-1||vt<Math.PI)Et.push(Lt,Ft,Vt)}this.setIndex(Et),this.setAttribute("position",new mi(At,3)),this.setAttribute("normal",new mi(Ct,3)),this.setAttribute("uv",new mi(It,2))}copy(ut){return super.copy(ut),this.parameters=Object.assign({},ut.parameters),this}static fromJSON(ut){return new N(ut.radius,ut.widthSegments,ut.heightSegments,ut.phiStart,ut.phiLength,ut.thetaStart,ut.thetaLength)}}class w extends g{constructor(ut=1,ft=0.4,pt=12,mt=48,gt=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:ut,tube:ft,radialSegments:pt,tubularSegments:mt,arc:gt},pt=Math.floor(pt),mt=Math.floor(mt);let _t=[],xt=[],vt=[],yt=[],Mt=new e,St=new e,bt=new e;for(let Et=0;Et<=pt;Et++)for(let At=0;At<=mt;At++){let Ct=At/mt*gt,It=Et/pt*Math.PI*2;St.x=(ut+ft*Math.cos(It))*Math.cos(Ct),St.y=(ut+ft*Math.cos(It))*Math.sin(Ct),St.z=ft*Math.sin(It),xt.push(St.x,St.y,St.z),Mt.x=ut*Math.cos(Ct),Mt.y=ut*Math.sin(Ct),bt.subVectors(St,Mt).normalize(),vt.push(bt.x,bt.y,bt.z),yt.push(At/mt),yt.push(Et/pt)}for(let Et=1;Et<=pt;Et++)for(let At=1;At<=mt;At++){let Ct=(mt+1)*Et+At-1,It=(mt+1)*(Et-1)+At-1,Tt=(mt+1)*(Et-1)+At,wt=(mt+1)*Et+At;_t.push(Ct,It,wt),_t.push(It,Tt,wt)}this.setIndex(_t),this.setAttribute("position",new mi(xt,3)),this.setAttribute("normal",new mi(vt,3)),this.setAttribute("uv",new mi(yt,2))}copy(ut){return super.copy(ut),this.parameters=Object.assign({},ut.parameters),this}static fromJSON(ut){return new w(ut.radius,ut.tube,ut.radialSegments,ut.tubularSegments,ut.arc)}}class C extends R{constructor(ut){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new i(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new i(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(ut)}copy(ut){return super.copy(ut),this.defines={STANDARD:""},this.color.copy(ut.color),this.roughness=ut.roughness,this.metalness=ut.metalness,this.map=ut.map,this.lightMap=ut.lightMap,this.lightMapIntensity=ut.lightMapIntensity,this.aoMap=ut.aoMap,this.aoMapIntensity=ut.aoMapIntensity,this.emissive.copy(ut.emissive),this.emissiveMap=ut.emissiveMap,this.emissiveIntensity=ut.emissiveIntensity,this.bumpMap=ut.bumpMap,this.bumpScale=ut.bumpScale,this.normalMap=ut.normalMap,this.normalMapType=ut.normalMapType,this.normalScale.copy(ut.normalScale),this.displacementMap=ut.displacementMap,this.displacementScale=ut.displacementScale,this.displacementBias=ut.displacementBias,this.roughnessMap=ut.roughnessMap,this.metalnessMap=ut.metalnessMap,this.alphaMap=ut.alphaMap,this.envMap=ut.envMap,this.envMapRotation.copy(ut.envMapRotation),this.envMapIntensity=ut.envMapIntensity,this.wireframe=ut.wireframe,this.wireframeLinewidth=ut.wireframeLinewidth,this.wireframeLinecap=ut.wireframeLinecap,this.wireframeLinejoin=ut.wireframeLinejoin,this.flatShading=ut.flatShading,this.fog=ut.fog,this}}class _ extends C{constructor(ut){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new t(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return jn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(ft){this.ior=(1+0.4*ft)/(1-0.4*ft)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new i(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new i(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new i(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(ut)}get anisotropy(){return this._anisotropy}set anisotropy(ut){if(this._anisotropy>0!==ut>0)this.version++;this._anisotropy=ut}get clearcoat(){return this._clearcoat}set clearcoat(ut){if(this._clearcoat>0!==ut>0)this.version++;this._clearcoat=ut}get iridescence(){return this._iridescence}set iridescence(ut){if(this._iridescence>0!==ut>0)this.version++;this._iridescence=ut}get dispersion(){return this._dispersion}set dispersion(ut){if(this._dispersion>0!==ut>0)this.version++;this._dispersion=ut}get sheen(){return this._sheen}set sheen(ut){if(this._sheen>0!==ut>0)this.version++;this._sheen=ut}get transmission(){return this._transmission}set transmission(ut){if(this._transmission>0!==ut>0)this.version++;this._transmission=ut}copy(ut){return super.copy(ut),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=ut.anisotropy,this.anisotropyRotation=ut.anisotropyRotation,this.anisotropyMap=ut.anisotropyMap,this.clearcoat=ut.clearcoat,this.clearcoatMap=ut.clearcoatMap,this.clearcoatRoughness=ut.clearcoatRoughness,this.clearcoatRoughnessMap=ut.clearcoatRoughnessMap,this.clearcoatNormalMap=ut.clearcoatNormalMap,this.clearcoatNormalScale.copy(ut.clearcoatNormalScale),this.dispersion=ut.dispersion,this.ior=ut.ior,this.iridescence=ut.iridescence,this.iridescenceMap=ut.iridescenceMap,this.iridescenceIOR=ut.iridescenceIOR,this.iridescenceThicknessRange=[...ut.iridescenceThicknessRange],this.iridescenceThicknessMap=ut.iridescenceThicknessMap,this.sheen=ut.sheen,this.sheenColor.copy(ut.sheenColor),this.sheenColorMap=ut.sheenColorMap,this.sheenRoughness=ut.sheenRoughness,this.sheenRoughnessMap=ut.sheenRoughnessMap,this.transmission=ut.transmission,this.transmissionMap=ut.transmissionMap,this.thickness=ut.thickness,this.thicknessMap=ut.thicknessMap,this.attenuationDistance=ut.attenuationDistance,this.attenuationColor.copy(ut.attenuationColor),this.specularIntensity=ut.specularIntensity,this.specularIntensityMap=ut.specularIntensityMap,this.specularColor.copy(ut.specularColor),this.specularColorMap=ut.specularColorMap,this}}class ml extends R{constructor(ut){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(ut)}copy(ut){return super.copy(ut),this.depthPacking=ut.depthPacking,this.map=ut.map,this.alphaMap=ut.alphaMap,this.displacementMap=ut.displacementMap,this.displacementScale=ut.displacementScale,this.displacementBias=ut.displacementBias,this.wireframe=ut.wireframe,this.wireframeLinewidth=ut.wireframeLinewidth,this}}class gl extends R{constructor(ut){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(ut)}copy(ut){return super.copy(ut),this.map=ut.map,this.alphaMap=ut.alphaMap,this.displacementMap=ut.displacementMap,this.displacementScale=ut.displacementScale,this.displacementBias=ut.displacementBias,this}}function da(ut,ft){if(!ut||ut.constructor===ft)return ut;if(typeof ft.BYTES_PER_ELEMENT==="number")return new ft(ut);return Array.prototype.slice.call(ut)}function Bd(ut){return ArrayBuffer.isView(ut)&&!(ut instanceof DataView)}function zd(ut){function ft(gt,_t){return ut[gt]-ut[_t]}let pt=ut.length,mt=Array(pt);for(let gt=0;gt!==pt;++gt)mt[gt]=gt;return mt.sort(ft),mt}function Sc(ut,ft,pt){let mt=ut.length,gt=new ut.constructor(mt);for(let _t=0,xt=0;xt!==mt;++_t){let vt=pt[_t]*ft;for(let yt=0;yt!==ft;++yt)gt[xt++]=ut[vt+yt]}return gt}function Ch(ut,ft,pt,mt){let gt=1,_t=ut[0];while(_t!==void 0&&_t[mt]===void 0)_t=ut[gt++];if(_t===void 0)return;let xt=_t[mt];if(xt===void 0)return;if(Array.isArray(xt))do{if(xt=_t[mt],xt!==void 0)ft.push(_t.time),pt.push(...xt);_t=ut[gt++]}while(_t!==void 0);else if(xt.toArray!==void 0)do{if(xt=_t[mt],xt!==void 0)ft.push(_t.time),xt.toArray(pt,pt.length);_t=ut[gt++]}while(_t!==void 0);else do{if(xt=_t[mt],xt!==void 0)ft.push(_t.time),pt.push(xt);_t=ut[gt++]}while(_t!==void 0)}class X{constructor(ut,ft,pt,mt){this.parameterPositions=ut,this._cachedIndex=0,this.resultBuffer=mt!==void 0?mt:new ft.constructor(pt),this.sampleValues=ft,this.valueSize=pt,this.settings=null,this.DefaultSettings_={}}evaluate(ut){let ft=this.parameterPositions,pt=this._cachedIndex,mt=ft[pt],gt=ft[pt-1];n:{t:{let _t;e:{i:if(!(ut<mt)){for(let xt=pt+2;;){if(mt===void 0){if(ut<gt)break i;return pt=ft.length,this._cachedIndex=pt,this.copySampleValue_(pt-1)}if(pt===xt)break;if(gt=mt,mt=ft[++pt],ut<mt)break t}_t=ft.length;break e}if(!(ut>=gt)){let xt=ft[1];if(ut<xt)pt=2,gt=xt;for(let vt=pt-2;;){if(gt===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(pt===vt)break;if(mt=gt,gt=ft[--pt-1],ut>=gt)break t}_t=pt,pt=0;break e}break n}while(pt<_t){let xt=pt+_t>>>1;if(ut<ft[xt])_t=xt;else pt=xt+1}if(mt=ft[pt],gt=ft[pt-1],gt===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(mt===void 0)return pt=ft.length,this._cachedIndex=pt,this.copySampleValue_(pt-1)}this._cachedIndex=pt,this.intervalChanged_(pt,gt,mt)}return this.interpolate_(pt,gt,ut,mt)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(ut){let ft=this.resultBuffer,pt=this.sampleValues,mt=this.valueSize,gt=ut*mt;for(let _t=0;_t!==mt;++_t)ft[_t]=pt[gt+_t];return ft}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class _l extends X{constructor(ut,ft,pt,mt){super(ut,ft,pt,mt);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(ut,ft,pt){let mt=this.parameterPositions,gt=ut-2,_t=ut+1,xt=mt[gt],vt=mt[_t];if(xt===void 0)switch(this.getSettings_().endingStart){case 2401:gt=ut,xt=2*ft-pt;break;case 2402:gt=mt.length-2,xt=ft+mt[gt]-mt[gt+1];break;default:gt=ut,xt=pt}if(vt===void 0)switch(this.getSettings_().endingEnd){case 2401:_t=ut,vt=2*pt-ft;break;case 2402:_t=1,vt=pt+mt[1]-mt[0];break;default:_t=ut-1,vt=ft}let yt=(pt-ft)*0.5,Mt=this.valueSize;this._weightPrev=yt/(ft-xt),this._weightNext=yt/(vt-pt),this._offsetPrev=gt*Mt,this._offsetNext=_t*Mt}interpolate_(ut,ft,pt,mt){let gt=this.resultBuffer,_t=this.sampleValues,xt=this.valueSize,vt=ut*xt,yt=vt-xt,Mt=this._offsetPrev,St=this._offsetNext,bt=this._weightPrev,Et=this._weightNext,At=(pt-ft)/(mt-ft),Ct=At*At,It=Ct*At,Tt=-bt*It+2*bt*Ct-bt*At,wt=(1+bt)*It+(-1.5-2*bt)*Ct+(-0.5+bt)*At+1,Bt=(-1-Et)*It+(1.5+Et)*Ct+0.5*At,Lt=Et*It-Et*Ct;for(let Ft=0;Ft!==xt;++Ft)gt[Ft]=Tt*_t[Mt+Ft]+wt*_t[yt+Ft]+Bt*_t[vt+Ft]+Lt*_t[St+Ft];return gt}}class xl extends X{constructor(ut,ft,pt,mt){super(ut,ft,pt,mt)}interpolate_(ut,ft,pt,mt){let gt=this.resultBuffer,_t=this.sampleValues,xt=this.valueSize,vt=ut*xt,yt=vt-xt,Mt=(pt-ft)/(mt-ft),St=1-Mt;for(let bt=0;bt!==xt;++bt)gt[bt]=_t[yt+bt]*St+_t[vt+bt]*Mt;return gt}}class vl extends X{constructor(ut,ft,pt,mt){super(ut,ft,pt,mt)}interpolate_(ut){return this.copySampleValue_(ut-1)}}class Ni{constructor(ut,ft,pt,mt){if(ut===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(ft===void 0||ft.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+ut);this.name=ut,this.times=da(ft,this.TimeBufferType),this.values=da(pt,this.ValueBufferType),this.setInterpolation(mt||this.DefaultInterpolation)}static toJSON(ut){let ft=ut.constructor,pt;if(ft.toJSON!==this.toJSON)pt=ft.toJSON(ut);else{pt={name:ut.name,times:da(ut.times,Array),values:da(ut.values,Array)};let mt=ut.getInterpolation();if(mt!==ut.DefaultInterpolation)pt.interpolation=mt}return pt.type=ut.ValueTypeName,pt}InterpolantFactoryMethodDiscrete(ut){return new vl(this.times,this.values,this.getValueSize(),ut)}InterpolantFactoryMethodLinear(ut){return new xl(this.times,this.values,this.getValueSize(),ut)}InterpolantFactoryMethodSmooth(ut){return new _l(this.times,this.values,this.getValueSize(),ut)}setInterpolation(ut){let ft;switch(ut){case 2300:ft=this.InterpolantFactoryMethodDiscrete;break;case 2301:ft=this.InterpolantFactoryMethodLinear;break;case 2302:ft=this.InterpolantFactoryMethodSmooth;break}if(ft===void 0){let pt="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(ut!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(pt);return console.warn("THREE.KeyframeTrack:",pt),this}return this.createInterpolant=ft,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(ut){if(ut!==0){let ft=this.times;for(let pt=0,mt=ft.length;pt!==mt;++pt)ft[pt]+=ut}return this}scale(ut){if(ut!==1){let ft=this.times;for(let pt=0,mt=ft.length;pt!==mt;++pt)ft[pt]*=ut}return this}trim(ut,ft){let pt=this.times,mt=pt.length,gt=0,_t=mt-1;while(gt!==mt&&pt[gt]<ut)++gt;while(_t!==-1&&pt[_t]>ft)--_t;if(++_t,gt!==0||_t!==mt){if(gt>=_t)_t=Math.max(_t,1),gt=_t-1;let xt=this.getValueSize();this.times=pt.slice(gt,_t),this.values=this.values.slice(gt*xt,_t*xt)}return this}validate(){let ut=!0,ft=this.getValueSize();if(ft-Math.floor(ft)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),ut=!1;let pt=this.times,mt=this.values,gt=pt.length;if(gt===0)console.error("THREE.KeyframeTrack: Track is empty.",this),ut=!1;let _t=null;for(let xt=0;xt!==gt;xt++){let vt=pt[xt];if(typeof vt==="number"&&isNaN(vt)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,xt,vt),ut=!1;break}if(_t!==null&&_t>vt){console.error("THREE.KeyframeTrack: Out of order keys.",this,xt,vt,_t),ut=!1;break}_t=vt}if(mt!==void 0){if(Bd(mt))for(let xt=0,vt=mt.length;xt!==vt;++xt){let yt=mt[xt];if(isNaN(yt)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,xt,yt),ut=!1;break}}}return ut}optimize(){let ut=this.times.slice(),ft=this.values.slice(),pt=this.getValueSize(),mt=this.getInterpolation()===2302,gt=ut.length-1,_t=1;for(let xt=1;xt<gt;++xt){let vt=!1,yt=ut[xt],Mt=ut[xt+1];if(yt!==Mt&&(xt!==1||yt!==ut[0]))if(!mt){let St=xt*pt,bt=St-pt,Et=St+pt;for(let At=0;At!==pt;++At){let Ct=ft[St+At];if(Ct!==ft[bt+At]||Ct!==ft[Et+At]){vt=!0;break}}}else vt=!0;if(vt){if(xt!==_t){ut[_t]=ut[xt];let St=xt*pt,bt=_t*pt;for(let Et=0;Et!==pt;++Et)ft[bt+Et]=ft[St+Et]}++_t}}if(gt>0){ut[_t]=ut[gt];for(let xt=gt*pt,vt=_t*pt,yt=0;yt!==pt;++yt)ft[vt+yt]=ft[xt+yt];++_t}if(_t!==ut.length)this.times=ut.slice(0,_t),this.values=ft.slice(0,_t*pt);else this.times=ut,this.values=ft;return this}clone(){let ut=this.times.slice(),ft=this.values.slice(),mt=new this.constructor(this.name,ut,ft);return mt.createInterpolant=this.createInterpolant,mt}}Ni.prototype.ValueTypeName="";Ni.prototype.TimeBufferType=Float32Array;Ni.prototype.ValueBufferType=Float32Array;Ni.prototype.DefaultInterpolation=2301;class xs extends Ni{constructor(ut,ft,pt){super(ut,ft,pt)}}xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=2300;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;class Fa extends Ni{constructor(ut,ft,pt,mt){super(ut,ft,pt,mt)}}Fa.prototype.ValueTypeName="color";class U extends Ni{constructor(ut,ft,pt,mt){super(ut,ft,pt,mt)}}U.prototype.ValueTypeName="number";class yl extends X{constructor(ut,ft,pt,mt){super(ut,ft,pt,mt)}interpolate_(ut,ft,pt,mt){let gt=this.resultBuffer,_t=this.sampleValues,xt=this.valueSize,vt=(pt-ft)/(mt-ft),yt=ut*xt;for(let Mt=yt+xt;yt!==Mt;yt+=4)L.slerpFlat(gt,0,_t,yt-xt,_t,yt,vt);return gt}}class O extends Ni{constructor(ut,ft,pt,mt){super(ut,ft,pt,mt)}InterpolantFactoryMethodLinear(ut){return new yl(this.times,this.values,this.getValueSize(),ut)}}O.prototype.ValueTypeName="quaternion";O.prototype.InterpolantFactoryMethodSmooth=void 0;class vs extends Ni{constructor(ut,ft,pt){super(ut,ft,pt)}}vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=2300;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;class G extends Ni{constructor(ut,ft,pt,mt){super(ut,ft,pt,mt)}}G.prototype.ValueTypeName="vector";class nt{constructor(ut="",ft=-1,pt=[],mt=2500){if(this.name=ut,this.tracks=pt,this.duration=ft,this.blendMode=mt,this.uuid=ki(),this.userData={},this.duration<0)this.resetDuration()}static parse(ut){let ft=[],pt=ut.tracks,mt=1/(ut.fps||1);for(let _t=0,xt=pt.length;_t!==xt;++_t)ft.push(Hd(pt[_t]).scale(mt));let gt=new this(ut.name,ut.duration,ft,ut.blendMode);return gt.uuid=ut.uuid,gt.userData=JSON.parse(ut.userData||"{}"),gt}static toJSON(ut){let ft=[],pt=ut.tracks,mt={name:ut.name,duration:ut.duration,tracks:ft,uuid:ut.uuid,blendMode:ut.blendMode,userData:JSON.stringify(ut.userData)};for(let gt=0,_t=pt.length;gt!==_t;++gt)ft.push(Ni.toJSON(pt[gt]));return mt}static CreateFromMorphTargetSequence(ut,ft,pt,mt){let gt=ft.length,_t=[];for(let xt=0;xt<gt;xt++){let vt=[],yt=[];vt.push((xt+gt-1)%gt,xt,(xt+1)%gt),yt.push(0,1,0);let Mt=zd(vt);if(vt=Sc(vt,1,Mt),yt=Sc(yt,1,Mt),!mt&&vt[0]===0)vt.push(gt),yt.push(yt[0]);_t.push(new U(".morphTargetInfluences["+ft[xt].name+"]",vt,yt).scale(1/pt))}return new this(ut,-1,_t)}static findByName(ut,ft){let pt=ut;if(!Array.isArray(ut)){let mt=ut;pt=mt.geometry&&mt.geometry.animations||mt.animations}for(let mt=0;mt<pt.length;mt++)if(pt[mt].name===ft)return pt[mt];return null}static CreateClipsFromMorphTargetSequences(ut,ft,pt){let mt={},gt=/^([\w-]*?)([\d]+)$/;for(let xt=0,vt=ut.length;xt<vt;xt++){let yt=ut[xt],Mt=yt.name.match(gt);if(Mt&&Mt.length>1){let St=Mt[1],bt=mt[St];if(!bt)mt[St]=bt=[];bt.push(yt)}}let _t=[];for(let xt in mt)_t.push(this.CreateFromMorphTargetSequence(xt,mt[xt],ft,pt));return _t}static parseAnimation(ut,ft){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!ut)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let pt=function(St,bt,Et,At,Ct){if(Et.length!==0){let It=[],Tt=[];if(Ch(Et,It,Tt,At),It.length!==0)Ct.push(new St(bt,It,Tt))}},mt=[],gt=ut.name||"default",_t=ut.fps||30,xt=ut.blendMode,vt=ut.length||-1,yt=ut.hierarchy||[];for(let St=0;St<yt.length;St++){let bt=yt[St].keys;if(!bt||bt.length===0)continue;if(bt[0].morphTargets){let Et={},At;for(At=0;At<bt.length;At++)if(bt[At].morphTargets)for(let Ct=0;Ct<bt[At].morphTargets.length;Ct++)Et[bt[At].morphTargets[Ct]]=-1;for(let Ct in Et){let It=[],Tt=[];for(let wt=0;wt!==bt[At].morphTargets.length;++wt){let Bt=bt[At];It.push(Bt.time),Tt.push(Bt.morphTarget===Ct?1:0)}mt.push(new U(".morphTargetInfluence["+Ct+"]",It,Tt))}vt=Et.length*_t}else{let Et=".bones["+ft[St].name+"]";pt(G,Et+".position",bt,"pos",mt),pt(O,Et+".quaternion",bt,"rot",mt),pt(G,Et+".scale",bt,"scl",mt)}}if(mt.length===0)return null;return new this(gt,vt,mt,xt)}resetDuration(){let ut=this.tracks,ft=0;for(let pt=0,mt=ut.length;pt!==mt;++pt){let gt=this.tracks[pt];ft=Math.max(ft,gt.times[gt.times.length-1])}return this.duration=ft,this}trim(){for(let ut=0;ut<this.tracks.length;ut++)this.tracks[ut].trim(0,this.duration);return this}validate(){let ut=!0;for(let ft=0;ft<this.tracks.length;ft++)ut=ut&&this.tracks[ft].validate();return ut}optimize(){for(let ut=0;ut<this.tracks.length;ut++)this.tracks[ut].optimize();return this}clone(){let ut=[];for(let pt=0;pt<this.tracks.length;pt++)ut.push(this.tracks[pt].clone());let ft=new this.constructor(this.name,this.duration,ut,this.blendMode);return ft.userData=JSON.parse(JSON.stringify(this.userData)),ft}toJSON(){return this.constructor.toJSON(this)}}function kd(ut){switch(ut.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return U;case"vector":case"vector2":case"vector3":case"vector4":return G;case"color":return Fa;case"quaternion":return O;case"bool":case"boolean":return xs;case"string":return vs}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+ut)}function Hd(ut){if(ut.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let ft=kd(ut.type);if(ut.times===void 0){let pt=[],mt=[];Ch(ut.keys,pt,mt,"value"),ut.times=pt,ut.values=mt}if(ft.parse!==void 0)return ft.parse(ut);else return new ft(ut.name,ut.times,ut.values,ut.interpolation)}var Ji={enabled:!1,files:{},add:function(ut,ft){if(this.enabled===!1)return;this.files[ut]=ft},get:function(ut){if(this.enabled===!1)return;return this.files[ut]},remove:function(ut){delete this.files[ut]},clear:function(){this.files={}}};class Ml{constructor(ut,ft,pt){let mt=this,gt=!1,_t=0,xt=0,vt=void 0,yt=[];this.onStart=void 0,this.onLoad=ut,this.onProgress=ft,this.onError=pt,this.abortController=new AbortController,this.itemStart=function(Mt){if(xt++,gt===!1){if(mt.onStart!==void 0)mt.onStart(Mt,_t,xt)}gt=!0},this.itemEnd=function(Mt){if(_t++,mt.onProgress!==void 0)mt.onProgress(Mt,_t,xt);if(_t===xt){if(gt=!1,mt.onLoad!==void 0)mt.onLoad()}},this.itemError=function(Mt){if(mt.onError!==void 0)mt.onError(Mt)},this.resolveURL=function(Mt){if(vt)return vt(Mt);return Mt},this.setURLModifier=function(Mt){return vt=Mt,this},this.addHandler=function(Mt,St){return yt.push(Mt,St),this},this.removeHandler=function(Mt){let St=yt.indexOf(Mt);if(St!==-1)yt.splice(St,2);return this},this.getHandler=function(Mt){for(let St=0,bt=yt.length;St<bt;St+=2){let Et=yt[St],At=yt[St+1];if(Et.global)Et.lastIndex=0;if(Et.test(Mt))return At}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}var Ih=new Ml;class B{constructor(ut){this.manager=ut!==void 0?ut:Ih,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(ut,ft){let pt=this;return new Promise(function(mt,gt){pt.load(ut,mt,ft,gt)})}parse(){}setCrossOrigin(ut){return this.crossOrigin=ut,this}setWithCredentials(ut){return this.withCredentials=ut,this}setPath(ut){return this.path=ut,this}setResourcePath(ut){return this.resourcePath=ut,this}setRequestHeader(ut){return this.requestHeader=ut,this}abort(){return this}}B.DEFAULT_MATERIAL_NAME="__DEFAULT";var ss={};class Ph extends Error{constructor(ut,ft){super(ut);this.response=ft}}class P extends B{constructor(ut){super(ut);this.mimeType="",this.responseType="",this._abortController=new AbortController}load(ut,ft,pt,mt){if(ut===void 0)ut="";if(this.path!==void 0)ut=this.path+ut;ut=this.manager.resolveURL(ut);let gt=Ji.get(`file:${ut}`);if(gt!==void 0)return this.manager.itemStart(ut),setTimeout(()=>{if(ft)ft(gt);this.manager.itemEnd(ut)},0),gt;if(ss[ut]!==void 0){ss[ut].push({onLoad:ft,onProgress:pt,onError:mt});return}ss[ut]=[],ss[ut].push({onLoad:ft,onProgress:pt,onError:mt});let _t=new Request(ut,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),xt=this.mimeType,vt=this.responseType;fetch(_t).then((yt)=>{if(yt.status===200||yt.status===0){if(yt.status===0)console.warn("THREE.FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||yt.body===void 0||yt.body.getReader===void 0)return yt;let Mt=ss[ut],St=yt.body.getReader(),bt=yt.headers.get("X-File-Size")||yt.headers.get("Content-Length"),Et=bt?parseInt(bt):0,At=Et!==0,Ct=0,It=new ReadableStream({start(Tt){wt();function wt(){St.read().then(({done:Bt,value:Lt})=>{if(Bt)Tt.close();else{Ct+=Lt.byteLength;let Ft=new ProgressEvent("progress",{lengthComputable:At,loaded:Ct,total:Et});for(let Vt=0,zt=Mt.length;Vt<zt;Vt++){let Ht=Mt[Vt];if(Ht.onProgress)Ht.onProgress(Ft)}Tt.enqueue(Lt),wt()}},(Bt)=>{Tt.error(Bt)})}}});return new Response(It)}else throw new Ph(`fetch for "${yt.url}" responded with ${yt.status}: ${yt.statusText}`,yt)}).then((yt)=>{switch(vt){case"arraybuffer":return yt.arrayBuffer();case"blob":return yt.blob();case"document":return yt.text().then((Mt)=>new DOMParser().parseFromString(Mt,xt));case"json":return yt.json();default:if(xt==="")return yt.text();else{let St=/charset="?([^;"\s]*)"?/i.exec(xt),bt=St&&St[1]?St[1].toLowerCase():void 0,Et=new TextDecoder(bt);return yt.arrayBuffer().then((At)=>Et.decode(At))}}}).then((yt)=>{Ji.add(`file:${ut}`,yt);let Mt=ss[ut];delete ss[ut];for(let St=0,bt=Mt.length;St<bt;St++){let Et=Mt[St];if(Et.onLoad)Et.onLoad(yt)}}).catch((yt)=>{let Mt=ss[ut];if(Mt===void 0)throw this.manager.itemError(ut),yt;delete ss[ut];for(let St=0,bt=Mt.length;St<bt;St++){let Et=Mt[St];if(Et.onError)Et.onError(yt)}this.manager.itemError(ut)}).finally(()=>{this.manager.itemEnd(ut)}),this.manager.itemStart(ut)}setResponseType(ut){return this.responseType=ut,this}setMimeType(ut){return this.mimeType=ut,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var $s=new WeakMap;class Sl extends B{constructor(ut){super(ut)}load(ut,ft,pt,mt){if(this.path!==void 0)ut=this.path+ut;ut=this.manager.resolveURL(ut);let gt=this,_t=Ji.get(`image:${ut}`);if(_t!==void 0){if(_t.complete===!0)gt.manager.itemStart(ut),setTimeout(function(){if(ft)ft(_t);gt.manager.itemEnd(ut)},0);else{let St=$s.get(_t);if(St===void 0)St=[],$s.set(_t,St);St.push({onLoad:ft,onError:mt})}return _t}let xt=Qs("img");function vt(){if(Mt(),ft)ft(this);let St=$s.get(this)||[];for(let bt=0;bt<St.length;bt++){let Et=St[bt];if(Et.onLoad)Et.onLoad(this)}$s.delete(this),gt.manager.itemEnd(ut)}function yt(St){if(Mt(),mt)mt(St);Ji.remove(`image:${ut}`);let bt=$s.get(this)||[];for(let Et=0;Et<bt.length;Et++){let At=bt[Et];if(At.onError)At.onError(St)}$s.delete(this),gt.manager.itemError(ut),gt.manager.itemEnd(ut)}function Mt(){xt.removeEventListener("load",vt,!1),xt.removeEventListener("error",yt,!1)}if(xt.addEventListener("load",vt,!1),xt.addEventListener("error",yt,!1),ut.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)xt.crossOrigin=this.crossOrigin}return Ji.add(`image:${ut}`,xt),gt.manager.itemStart(ut),xt.src=ut,xt}}class it extends B{constructor(ut){super(ut)}load(ut,ft,pt,mt){let gt=this,_t=new le,xt=new P(this.manager);return xt.setResponseType("arraybuffer"),xt.setRequestHeader(this.requestHeader),xt.setPath(this.path),xt.setWithCredentials(gt.withCredentials),xt.load(ut,function(vt){let yt;try{yt=gt.parse(vt)}catch(Mt){if(mt!==void 0)mt(Mt);else{console.error(Mt);return}}if(yt.image!==void 0)_t.image=yt.image;else if(yt.data!==void 0)_t.image.width=yt.width,_t.image.height=yt.height,_t.image.data=yt.data;if(_t.wrapS=yt.wrapS!==void 0?yt.wrapS:1001,_t.wrapT=yt.wrapT!==void 0?yt.wrapT:1001,_t.magFilter=yt.magFilter!==void 0?yt.magFilter:1006,_t.minFilter=yt.minFilter!==void 0?yt.minFilter:1006,_t.anisotropy=yt.anisotropy!==void 0?yt.anisotropy:1,yt.colorSpace!==void 0)_t.colorSpace=yt.colorSpace;if(yt.flipY!==void 0)_t.flipY=yt.flipY;if(yt.format!==void 0)_t.format=yt.format;if(yt.type!==void 0)_t.type=yt.type;if(yt.mipmaps!==void 0)_t.mipmaps=yt.mipmaps,_t.minFilter=1008;if(yt.mipmapCount===1)_t.minFilter=1006;if(yt.generateMipmaps!==void 0)_t.generateMipmaps=yt.generateMipmaps;if(_t.needsUpdate=!0,ft)ft(_t,yt)},pt,mt),_t}}class pe extends B{constructor(ut){super(ut)}load(ut,ft,pt,mt){let gt=new p,_t=new Sl(this.manager);return _t.setCrossOrigin(this.crossOrigin),_t.setPath(this.path),_t.load(ut,function(xt){if(gt.image=xt,gt.needsUpdate=!0,ft!==void 0)ft(gt)},pt,mt),gt}}class rr extends d{constructor(ut,ft=1){super();this.isLight=!0,this.type="Light",this.color=new i(ut),this.intensity=ft}dispose(){}copy(ut,ft){return super.copy(ut,ft),this.color.copy(ut.color),this.intensity=ut.intensity,this}toJSON(ut){let ft=super.toJSON(ut);if(ft.object.color=this.color.getHex(),ft.object.intensity=this.intensity,this.groundColor!==void 0)ft.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)ft.object.distance=this.distance;if(this.angle!==void 0)ft.object.angle=this.angle;if(this.decay!==void 0)ft.object.decay=this.decay;if(this.penumbra!==void 0)ft.object.penumbra=this.penumbra;if(this.shadow!==void 0)ft.object.shadow=this.shadow.toJSON();if(this.target!==void 0)ft.object.target=this.target.uuid;return ft}}var xo=new s,bc=new e,Ec=new e;class Oa{constructor(ut){this.camera=ut,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new t(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new s,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ur,this._frameExtents=new t(1,1),this._viewportCount=1,this._viewports=[new ri(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(ut){let ft=this.camera,pt=this.matrix;if(bc.setFromMatrixPosition(ut.matrixWorld),ft.position.copy(bc),Ec.setFromMatrixPosition(ut.target.matrixWorld),ft.lookAt(Ec),ft.updateMatrixWorld(),xo.multiplyMatrices(ft.projectionMatrix,ft.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xo,ft.coordinateSystem,ft.reversedDepth),ft.reversedDepth)pt.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,1,0,0,0,0,1);else pt.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1);pt.multiply(xo)}getViewport(ut){return this._viewports[ut]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(ut){return this.camera=ut.camera.clone(),this.intensity=ut.intensity,this.bias=ut.bias,this.radius=ut.radius,this.autoUpdate=ut.autoUpdate,this.needsUpdate=ut.needsUpdate,this.normalBias=ut.normalBias,this.blurSamples=ut.blurSamples,this.mapSize.copy(ut.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let ut={};if(this.intensity!==1)ut.intensity=this.intensity;if(this.bias!==0)ut.bias=this.bias;if(this.normalBias!==0)ut.normalBias=this.normalBias;if(this.radius!==1)ut.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)ut.mapSize=this.mapSize.toArray();return ut.camera=this.camera.toJSON(!1).object,delete ut.camera.matrix,ut}}class Lh extends Oa{constructor(){super(new E(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(ut){let ft=this.camera,pt=ws*2*ut.angle*this.focus,mt=this.mapSize.width/this.mapSize.height*this.aspect,gt=ut.distance||ft.far;if(pt!==ft.fov||mt!==ft.aspect||gt!==ft.far)ft.fov=pt,ft.aspect=mt,ft.far=gt,ft.updateProjectionMatrix();super.updateMatrices(ut)}copy(ut){return super.copy(ut),this.focus=ut.focus,this}}class st extends rr{constructor(ut,ft,pt=0,mt=Math.PI/3,gt=0,_t=2){super(ut,ft);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(d.DEFAULT_UP),this.updateMatrix(),this.target=new d,this.distance=pt,this.angle=mt,this.penumbra=gt,this.decay=_t,this.map=null,this.shadow=new Lh}get power(){return this.intensity*Math.PI}set power(ut){this.intensity=ut/Math.PI}dispose(){this.shadow.dispose()}copy(ut,ft){return super.copy(ut,ft),this.distance=ut.distance,this.angle=ut.angle,this.penumbra=ut.penumbra,this.decay=ut.decay,this.target=ut.target.clone(),this.shadow=ut.shadow.clone(),this}}var Tc=new s,_r=new e,vo=new e;class Dh extends Oa{constructor(){super(new E(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new t(4,2),this._viewportCount=6,this._viewports=[new ri(2,1,1,1),new ri(0,1,1,1),new ri(3,1,1,1),new ri(1,1,1,1),new ri(3,0,1,1),new ri(1,0,1,1)],this._cubeDirections=[new e(1,0,0),new e(-1,0,0),new e(0,0,1),new e(0,0,-1),new e(0,1,0),new e(0,-1,0)],this._cubeUps=[new e(0,1,0),new e(0,1,0),new e(0,1,0),new e(0,1,0),new e(0,0,1),new e(0,0,-1)]}updateMatrices(ut,ft=0){let pt=this.camera,mt=this.matrix,gt=ut.distance||pt.far;if(gt!==pt.far)pt.far=gt,pt.updateProjectionMatrix();_r.setFromMatrixPosition(ut.matrixWorld),pt.position.copy(_r),vo.copy(pt.position),vo.add(this._cubeDirections[ft]),pt.up.copy(this._cubeUps[ft]),pt.lookAt(vo),pt.updateMatrixWorld(),mt.makeTranslation(-_r.x,-_r.y,-_r.z),Tc.multiplyMatrices(pt.projectionMatrix,pt.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tc,pt.coordinateSystem,pt.reversedDepth)}}class Y extends rr{constructor(ut,ft,pt=0,mt=2){super(ut,ft);this.isPointLight=!0,this.type="PointLight",this.distance=pt,this.decay=mt,this.shadow=new Dh}get power(){return this.intensity*4*Math.PI}set power(ut){this.intensity=ut/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(ut,ft){return super.copy(ut,ft),this.distance=ut.distance,this.decay=ut.decay,this.shadow=ut.shadow.clone(),this}}class we extends Ra{constructor(ut=-1,ft=1,pt=1,mt=-1,gt=0.1,_t=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=ut,this.right=ft,this.top=pt,this.bottom=mt,this.near=gt,this.far=_t,this.updateProjectionMatrix()}copy(ut,ft){return super.copy(ut,ft),this.left=ut.left,this.right=ut.right,this.top=ut.top,this.bottom=ut.bottom,this.near=ut.near,this.far=ut.far,this.zoom=ut.zoom,this.view=ut.view===null?null:Object.assign({},ut.view),this}setViewOffset(ut,ft,pt,mt,gt,_t){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=ut,this.view.fullHeight=ft,this.view.offsetX=pt,this.view.offsetY=mt,this.view.width=gt,this.view.height=_t,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let ut=(this.right-this.left)/(2*this.zoom),ft=(this.top-this.bottom)/(2*this.zoom),pt=(this.right+this.left)/2,mt=(this.top+this.bottom)/2,gt=pt-ut,_t=pt+ut,xt=mt+ft,vt=mt-ft;if(this.view!==null&&this.view.enabled){let yt=(this.right-this.left)/this.view.fullWidth/this.zoom,Mt=(this.top-this.bottom)/this.view.fullHeight/this.zoom;gt+=yt*this.view.offsetX,_t=gt+yt*this.view.width,xt-=Mt*this.view.offsetY,vt=xt-Mt*this.view.height}this.projectionMatrix.makeOrthographic(gt,_t,xt,vt,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(ut){let ft=super.toJSON(ut);if(ft.object.zoom=this.zoom,ft.object.left=this.left,ft.object.right=this.right,ft.object.top=this.top,ft.object.bottom=this.bottom,ft.object.near=this.near,ft.object.far=this.far,this.view!==null)ft.object.view=Object.assign({},this.view);return ft}}class Uh extends Oa{constructor(){super(new we(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class J extends rr{constructor(ut,ft){super(ut,ft);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(d.DEFAULT_UP),this.updateMatrix(),this.target=new d,this.shadow=new Uh}dispose(){this.shadow.dispose()}copy(ut){return super.copy(ut),this.target=ut.target.clone(),this.shadow=ut.shadow.clone(),this}}class rt extends rr{constructor(ut,ft){super(ut,ft);this.isAmbientLight=!0,this.type="AmbientLight"}}class Z{static extractUrlBase(ut){let ft=ut.lastIndexOf("/");if(ft===-1)return"./";return ut.slice(0,ft+1)}static resolveURL(ut,ft){if(typeof ut!=="string"||ut==="")return"";if(/^https?:\/\//i.test(ft)&&/^\//.test(ut))ft=ft.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(ut))return ut;if(/^data:.*,.*$/i.test(ut))return ut;if(/^blob:.*$/i.test(ut))return ut;return ft+ut}}var yo=new WeakMap;class ot extends B{constructor(ut){super(ut);if(this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")console.warn("THREE.ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(ut){return this.options=ut,this}load(ut,ft,pt,mt){if(ut===void 0)ut="";if(this.path!==void 0)ut=this.path+ut;ut=this.manager.resolveURL(ut);let gt=this,_t=Ji.get(`image-bitmap:${ut}`);if(_t!==void 0){if(gt.manager.itemStart(ut),_t.then){_t.then((yt)=>{if(yo.has(_t)===!0){if(mt)mt(yo.get(_t));gt.manager.itemError(ut),gt.manager.itemEnd(ut)}else{if(ft)ft(yt);return gt.manager.itemEnd(ut),yt}});return}return setTimeout(function(){if(ft)ft(_t);gt.manager.itemEnd(ut)},0),_t}let xt={};xt.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",xt.headers=this.requestHeader,xt.signal=typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let vt=fetch(ut,xt).then(function(yt){return yt.blob()}).then(function(yt){return createImageBitmap(yt,Object.assign(gt.options,{colorSpaceConversion:"none"}))}).then(function(yt){if(Ji.add(`image-bitmap:${ut}`,yt),ft)ft(yt);return gt.manager.itemEnd(ut),yt}).catch(function(yt){if(mt)mt(yt);yo.set(vt,yt),Ji.remove(`image-bitmap:${ut}`),gt.manager.itemError(ut),gt.manager.itemEnd(ut)});Ji.add(`image-bitmap:${ut}`,vt),gt.manager.itemStart(ut)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class bl extends E{constructor(ut=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=ut}}var El="\\[\\]\\.:\\/",Gd=new RegExp("["+El+"]","g"),Tl="[^"+El+"]",Vd="[^"+El.replace("\\.","")+"]",Wd=/((?:WC+[\/:])*)/.source.replace("WC",Tl),Xd=/(WCOD+)?/.source.replace("WCOD",Vd),qd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tl),Yd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tl),Zd=new RegExp("^"+Wd+Xd+qd+Yd+"$"),Jd=["material","materials","bones","map"];class Nh{constructor(ut,ft,pt){let mt=pt||c.parseTrackName(ft);this._targetGroup=ut,this._bindings=ut.subscribe_(ft,mt)}getValue(ut,ft){this.bind();let pt=this._targetGroup.nCachedObjects_,mt=this._bindings[pt];if(mt!==void 0)mt.getValue(ut,ft)}setValue(ut,ft){let pt=this._bindings;for(let mt=this._targetGroup.nCachedObjects_,gt=pt.length;mt!==gt;++mt)pt[mt].setValue(ut,ft)}bind(){let ut=this._bindings;for(let ft=this._targetGroup.nCachedObjects_,pt=ut.length;ft!==pt;++ft)ut[ft].bind()}unbind(){let ut=this._bindings;for(let ft=this._targetGroup.nCachedObjects_,pt=ut.length;ft!==pt;++ft)ut[ft].unbind()}}class c{constructor(ut,ft,pt){this.path=ft,this.parsedPath=pt||c.parseTrackName(ft),this.node=c.findNode(ut,this.parsedPath.nodeName),this.rootNode=ut,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(ut,ft,pt){if(!(ut&&ut.isAnimationObjectGroup))return new c(ut,ft,pt);else return new c.Composite(ut,ft,pt)}static sanitizeNodeName(ut){return ut.replace(/\s/g,"_").replace(Gd,"")}static parseTrackName(ut){let ft=Zd.exec(ut);if(ft===null)throw Error("PropertyBinding: Cannot parse trackName: "+ut);let pt={nodeName:ft[2],objectName:ft[3],objectIndex:ft[4],propertyName:ft[5],propertyIndex:ft[6]},mt=pt.nodeName&&pt.nodeName.lastIndexOf(".");if(mt!==void 0&&mt!==-1){let gt=pt.nodeName.substring(mt+1);if(Jd.indexOf(gt)!==-1)pt.nodeName=pt.nodeName.substring(0,mt),pt.objectName=gt}if(pt.propertyName===null||pt.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+ut);return pt}static findNode(ut,ft){if(ft===void 0||ft===""||ft==="."||ft===-1||ft===ut.name||ft===ut.uuid)return ut;if(ut.skeleton){let pt=ut.skeleton.getBoneByName(ft);if(pt!==void 0)return pt}if(ut.children){let pt=function(gt){for(let _t=0;_t<gt.length;_t++){let xt=gt[_t];if(xt.name===ft||xt.uuid===ft)return xt;let vt=pt(xt.children);if(vt)return vt}return null},mt=pt(ut.children);if(mt)return mt}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(ut,ft){ut[ft]=this.targetObject[this.propertyName]}_getValue_array(ut,ft){let pt=this.resolvedProperty;for(let mt=0,gt=pt.length;mt!==gt;++mt)ut[ft++]=pt[mt]}_getValue_arrayElement(ut,ft){ut[ft]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(ut,ft){this.resolvedProperty.toArray(ut,ft)}_setValue_direct(ut,ft){this.targetObject[this.propertyName]=ut[ft]}_setValue_direct_setNeedsUpdate(ut,ft){this.targetObject[this.propertyName]=ut[ft],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(ut,ft){this.targetObject[this.propertyName]=ut[ft],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(ut,ft){let pt=this.resolvedProperty;for(let mt=0,gt=pt.length;mt!==gt;++mt)pt[mt]=ut[ft++]}_setValue_array_setNeedsUpdate(ut,ft){let pt=this.resolvedProperty;for(let mt=0,gt=pt.length;mt!==gt;++mt)pt[mt]=ut[ft++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(ut,ft){let pt=this.resolvedProperty;for(let mt=0,gt=pt.length;mt!==gt;++mt)pt[mt]=ut[ft++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(ut,ft){this.resolvedProperty[this.propertyIndex]=ut[ft]}_setValue_arrayElement_setNeedsUpdate(ut,ft){this.resolvedProperty[this.propertyIndex]=ut[ft],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(ut,ft){this.resolvedProperty[this.propertyIndex]=ut[ft],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(ut,ft){this.resolvedProperty.fromArray(ut,ft)}_setValue_fromArray_setNeedsUpdate(ut,ft){this.resolvedProperty.fromArray(ut,ft),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(ut,ft){this.resolvedProperty.fromArray(ut,ft),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(ut,ft){this.bind(),this.getValue(ut,ft)}_setValue_unbound(ut,ft){this.bind(),this.setValue(ut,ft)}bind(){let ut=this.node,ft=this.parsedPath,{objectName:pt,propertyName:mt,propertyIndex:gt}=ft;if(!ut)ut=c.findNode(this.rootNode,ft.nodeName),this.node=ut;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!ut){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(pt){let yt=ft.objectIndex;switch(pt){case"materials":if(!ut.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!ut.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}ut=ut.material.materials;break;case"bones":if(!ut.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}ut=ut.skeleton.bones;for(let Mt=0;Mt<ut.length;Mt++)if(ut[Mt].name===yt){yt=Mt;break}break;case"map":if("map"in ut){ut=ut.map;break}if(!ut.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!ut.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}ut=ut.material.map;break;default:if(ut[pt]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}ut=ut[pt]}if(yt!==void 0){if(ut[yt]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,ut);return}ut=ut[yt]}}let _t=ut[mt];if(_t===void 0){let yt=ft.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+yt+"."+mt+" but it wasn't found.",ut);return}let xt=this.Versioning.None;if(this.targetObject=ut,ut.isMaterial===!0)xt=this.Versioning.NeedsUpdate;else if(ut.isObject3D===!0)xt=this.Versioning.MatrixWorldNeedsUpdate;let vt=this.BindingType.Direct;if(gt!==void 0){if(mt==="morphTargetInfluences"){if(!ut.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!ut.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(ut.morphTargetDictionary[gt]!==void 0)gt=ut.morphTargetDictionary[gt]}vt=this.BindingType.ArrayElement,this.resolvedProperty=_t,this.propertyIndex=gt}else if(_t.fromArray!==void 0&&_t.toArray!==void 0)vt=this.BindingType.HasFromToArray,this.resolvedProperty=_t;else if(Array.isArray(_t))vt=this.BindingType.EntireArray,this.resolvedProperty=_t;else this.propertyName=mt;this.getValue=this.GetterByBindingType[vt],this.setValue=this.SetterByBindingTypeAndVersioning[vt][xt]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}c.Composite=Nh;c.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};c.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};c.prototype.GetterByBindingType=[c.prototype._getValue_direct,c.prototype._getValue_array,c.prototype._getValue_arrayElement,c.prototype._getValue_toArray];c.prototype.SetterByBindingTypeAndVersioning=[[c.prototype._setValue_direct,c.prototype._setValue_direct_setNeedsUpdate,c.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[c.prototype._setValue_array,c.prototype._setValue_array_setNeedsUpdate,c.prototype._setValue_array_setMatrixWorldNeedsUpdate],[c.prototype._setValue_arrayElement,c.prototype._setValue_arrayElement_setNeedsUpdate,c.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[c.prototype._setValue_fromArray,c.prototype._setValue_fromArray_setNeedsUpdate,c.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var A_=new Float32Array(1);var Ac=new s;class at{constructor(ut,ft,pt=0,mt=1/0){this.ray=new Is(ut,ft),this.near=pt,this.far=mt,this.camera=null,this.layers=new Lr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(ut,ft){this.ray.set(ut,ft)}setFromCamera(ut,ft){if(ft.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(ft.matrixWorld),this.ray.direction.set(ut.x,ut.y,0.5).unproject(ft).sub(this.ray.origin).normalize(),this.camera=ft;else if(ft.isOrthographicCamera)this.ray.origin.set(ut.x,ut.y,(ft.near+ft.far)/(ft.near-ft.far)).unproject(ft),this.ray.direction.set(0,0,-1).transformDirection(ft.matrixWorld),this.camera=ft;else console.error("THREE.Raycaster: Unsupported camera type: "+ft.type)}setFromXRController(ut){return Ac.identity().extractRotation(ut.matrixWorld),this.ray.origin.setFromMatrixPosition(ut.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ac),this}intersectObject(ut,ft=!0,pt=[]){return To(ut,this,pt,ft),pt.sort(wc),pt}intersectObjects(ut,ft=!0,pt=[]){for(let mt=0,gt=ut.length;mt<gt;mt++)To(ut[mt],this,pt,ft);return pt.sort(wc),pt}}function wc(ut,ft){return ut.distance-ft.distance}function To(ut,ft,pt,mt){let gt=!0;if(ut.layers.test(ft.layers)){if(ut.raycast(ft,pt)===!1)gt=!1}if(gt===!0&&mt===!0){let _t=ut.children;for(let xt=0,vt=_t.length;xt<vt;xt++)To(_t[xt],ft,pt,!0)}}function Al(ut,ft,pt,mt){let gt=$d(mt);switch(pt){case 1021:return ut*ft;case 1028:return ut*ft/gt.components*gt.byteLength;case 1029:return ut*ft/gt.components*gt.byteLength;case 1030:return ut*ft*2/gt.components*gt.byteLength;case 1031:return ut*ft*2/gt.components*gt.byteLength;case 1022:return ut*ft*3/gt.components*gt.byteLength;case 1023:return ut*ft*4/gt.components*gt.byteLength;case 1033:return ut*ft*4/gt.components*gt.byteLength;case 33776:case 33777:return Math.floor((ut+3)/4)*Math.floor((ft+3)/4)*8;case 33778:case 33779:return Math.floor((ut+3)/4)*Math.floor((ft+3)/4)*16;case 35841:case 35843:return Math.max(ut,16)*Math.max(ft,8)/4;case 35840:case 35842:return Math.max(ut,8)*Math.max(ft,8)/2;case 36196:case 37492:return Math.floor((ut+3)/4)*Math.floor((ft+3)/4)*8;case 37496:return Math.floor((ut+3)/4)*Math.floor((ft+3)/4)*16;case 37808:return Math.floor((ut+3)/4)*Math.floor((ft+3)/4)*16;case 37809:return Math.floor((ut+4)/5)*Math.floor((ft+3)/4)*16;case 37810:return Math.floor((ut+4)/5)*Math.floor((ft+4)/5)*16;case 37811:return Math.floor((ut+5)/6)*Math.floor((ft+4)/5)*16;case 37812:return Math.floor((ut+5)/6)*Math.floor((ft+5)/6)*16;case 37813:return Math.floor((ut+7)/8)*Math.floor((ft+4)/5)*16;case 37814:return Math.floor((ut+7)/8)*Math.floor((ft+5)/6)*16;case 37815:return Math.floor((ut+7)/8)*Math.floor((ft+7)/8)*16;case 37816:return Math.floor((ut+9)/10)*Math.floor((ft+4)/5)*16;case 37817:return Math.floor((ut+9)/10)*Math.floor((ft+5)/6)*16;case 37818:return Math.floor((ut+9)/10)*Math.floor((ft+7)/8)*16;case 37819:return Math.floor((ut+9)/10)*Math.floor((ft+9)/10)*16;case 37820:return Math.floor((ut+11)/12)*Math.floor((ft+9)/10)*16;case 37821:return Math.floor((ut+11)/12)*Math.floor((ft+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(ut/4)*Math.ceil(ft/4)*16;case 36283:case 36284:return Math.ceil(ut/4)*Math.ceil(ft/4)*8;case 36285:case 36286:return Math.ceil(ut/4)*Math.ceil(ft/4)*16}throw Error(`Unable to determine texture byte length for ${pt} format.`)}function $d(ut){switch(ut){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${ut}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="180";function ru(){let ut=null,ft=!1,pt=null,mt=null;function gt(_t,xt){pt(_t,xt),mt=ut.requestAnimationFrame(gt)}return{start:function(){if(ft===!0)return;if(pt===null)return;mt=ut.requestAnimationFrame(gt),ft=!0},stop:function(){ut.cancelAnimationFrame(mt),ft=!1},setAnimationLoop:function(_t){pt=_t},setContext:function(_t){ut=_t}}}function Kd(ut){let ft=new WeakMap;function pt(vt,yt){let{array:Mt,usage:St}=vt,bt=Mt.byteLength,Et=ut.createBuffer();ut.bindBuffer(yt,Et),ut.bufferData(yt,Mt,St),vt.onUploadCallback();let At;if(Mt instanceof Float32Array)At=ut.FLOAT;else if(typeof Float16Array<"u"&&Mt instanceof Float16Array)At=ut.HALF_FLOAT;else if(Mt instanceof Uint16Array)if(vt.isFloat16BufferAttribute)At=ut.HALF_FLOAT;else At=ut.UNSIGNED_SHORT;else if(Mt instanceof Int16Array)At=ut.SHORT;else if(Mt instanceof Uint32Array)At=ut.UNSIGNED_INT;else if(Mt instanceof Int32Array)At=ut.INT;else if(Mt instanceof Int8Array)At=ut.BYTE;else if(Mt instanceof Uint8Array)At=ut.UNSIGNED_BYTE;else if(Mt instanceof Uint8ClampedArray)At=ut.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+Mt);return{buffer:Et,type:At,bytesPerElement:Mt.BYTES_PER_ELEMENT,version:vt.version,size:bt}}function mt(vt,yt,Mt){let{array:St,updateRanges:bt}=yt;if(ut.bindBuffer(Mt,vt),bt.length===0)ut.bufferSubData(Mt,0,St);else{bt.sort((At,Ct)=>At.start-Ct.start);let Et=0;for(let At=1;At<bt.length;At++){let Ct=bt[Et],It=bt[At];if(It.start<=Ct.start+Ct.count+1)Ct.count=Math.max(Ct.count,It.start+It.count-Ct.start);else++Et,bt[Et]=It}bt.length=Et+1;for(let At=0,Ct=bt.length;At<Ct;At++){let It=bt[At];ut.bufferSubData(Mt,It.start*St.BYTES_PER_ELEMENT,St,It.start,It.count)}yt.clearUpdateRanges()}yt.onUploadCallback()}function gt(vt){if(vt.isInterleavedBufferAttribute)vt=vt.data;return ft.get(vt)}function _t(vt){if(vt.isInterleavedBufferAttribute)vt=vt.data;let yt=ft.get(vt);if(yt)ut.deleteBuffer(yt.buffer),ft.delete(vt)}function xt(vt,yt){if(vt.isInterleavedBufferAttribute)vt=vt.data;if(vt.isGLBufferAttribute){let St=ft.get(vt);if(!St||St.version<vt.version)ft.set(vt,{buffer:vt.buffer,type:vt.type,bytesPerElement:vt.elementSize,version:vt.version});return}let Mt=ft.get(vt);if(Mt===void 0)ft.set(vt,pt(vt,yt));else if(Mt.version<vt.version){if(Mt.size!==vt.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");mt(Mt.buffer,vt,yt),Mt.version=vt.version}}return{get:gt,remove:_t,update:xt}}var Qd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jd=`#ifdef USE_ALPHAHASH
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
#endif`,tf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ef=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rf=`#ifdef USE_AOMAP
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
#endif`,af=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,of=`#ifdef USE_BATCHING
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
#endif`,lf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,uf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,df=`#ifdef USE_IRIDESCENCE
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
#endif`,ff=`#ifdef USE_BUMPMAP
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
#endif`,pf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_f=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Sf=`#define PI 3.141592653589793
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
} // validated`,bf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ef=`vec3 transformedNormal = objectNormal;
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
#endif`,Tf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Af=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cf="gl_FragColor = linearToOutputTexel( gl_FragColor );",If=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pf=`#ifdef USE_ENVMAP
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
#endif`,Lf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Df=`#ifdef USE_ENVMAP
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
#endif`,Uf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nf=`#ifdef USE_ENVMAP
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
#endif`,Ff=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Of=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kf=`#ifdef USE_GRADIENTMAP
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
}`,Hf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wf=`uniform bool receiveShadow;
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
#endif`,Xf=`#ifdef USE_ENVMAP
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
#endif`,qf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$f=`PhysicalMaterial material;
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
#endif`,Kf=`struct PhysicalMaterial {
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
}`,Qf=`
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
#endif`,jf=`#if defined( RE_IndirectDiffuse )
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
#endif`,tp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ep=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,np=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ip=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ap=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,op=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lp=`#if defined( USE_POINTS_UV )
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
#endif`,cp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,up=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pp=`#ifdef USE_MORPHTARGETS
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
#endif`,mp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_p=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mp=`#ifdef USE_NORMALMAP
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
#endif`,Sp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ep=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ap=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ip=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Op=`float getShadowMask() {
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
}`,Bp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zp=`#ifdef USE_SKINNING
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
#endif`,kp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hp=`#ifdef USE_SKINNING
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
#endif`,Gp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qp=`#ifdef USE_TRANSMISSION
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
#endif`,Yp=`#ifdef USE_TRANSMISSION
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
#endif`,Zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jp=`uniform sampler2D t2D;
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
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,em=`#ifdef ENVMAP_TYPE_CUBE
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
}`,nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,im=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sm=`#include <common>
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
}`,rm=`#if DEPTH_PACKING == 3200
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
}`,am=`#define DISTANCE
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
}`,om=`#define DISTANCE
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
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hm=`uniform float scale;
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
}`,um=`uniform vec3 diffuse;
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
}`,dm=`#include <common>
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
}`,fm=`uniform vec3 diffuse;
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
}`,pm=`#define LAMBERT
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
}`;var mm=`#define LAMBERT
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
}`,gm=`#define MATCAP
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
}`,_m=`#define MATCAP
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
}`,xm=`#define NORMAL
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
}`,vm=`#define NORMAL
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
}`,ym=`#define PHONG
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
}`,Mm=`#define PHONG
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
}`,Sm=`#define STANDARD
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
}`,bm=`#define STANDARD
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
}`,Em=`#define TOON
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
}`,Tm=`#define TOON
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
}`,Am=`uniform float size;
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
}`,wm=`uniform vec3 diffuse;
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
}`,Rm=`#include <common>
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
}`,Cm=`uniform vec3 color;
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
}`,Im=`uniform float rotation;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,ti={alphahash_fragment:Qd,alphahash_pars_fragment:jd,alphamap_fragment:tf,alphamap_pars_fragment:ef,alphatest_fragment:nf,alphatest_pars_fragment:sf,aomap_fragment:rf,aomap_pars_fragment:af,batching_pars_vertex:of,batching_vertex:lf,begin_vertex:cf,beginnormal_vertex:hf,bsdfs:uf,iridescence_fragment:df,bumpmap_pars_fragment:ff,clipping_planes_fragment:pf,clipping_planes_pars_fragment:mf,clipping_planes_pars_vertex:gf,clipping_planes_vertex:_f,color_fragment:xf,color_pars_fragment:vf,color_pars_vertex:yf,color_vertex:Mf,common:Sf,cube_uv_reflection_fragment:bf,defaultnormal_vertex:Ef,displacementmap_pars_vertex:Tf,displacementmap_vertex:Af,emissivemap_fragment:wf,emissivemap_pars_fragment:Rf,colorspace_fragment:Cf,colorspace_pars_fragment:If,envmap_fragment:Pf,envmap_common_pars_fragment:Lf,envmap_pars_fragment:Df,envmap_pars_vertex:Uf,envmap_physical_pars_fragment:Xf,envmap_vertex:Nf,fog_vertex:Ff,fog_pars_vertex:Of,fog_fragment:Bf,fog_pars_fragment:zf,gradientmap_pars_fragment:kf,lightmap_pars_fragment:Hf,lights_lambert_fragment:Gf,lights_lambert_pars_fragment:Vf,lights_pars_begin:Wf,lights_toon_fragment:qf,lights_toon_pars_fragment:Yf,lights_phong_fragment:Zf,lights_phong_pars_fragment:Jf,lights_physical_fragment:$f,lights_physical_pars_fragment:Kf,lights_fragment_begin:Qf,lights_fragment_maps:jf,lights_fragment_end:tp,logdepthbuf_fragment:ep,logdepthbuf_pars_fragment:np,logdepthbuf_pars_vertex:ip,logdepthbuf_vertex:sp,map_fragment:rp,map_pars_fragment:ap,map_particle_fragment:op,map_particle_pars_fragment:lp,metalnessmap_fragment:cp,metalnessmap_pars_fragment:hp,morphinstance_vertex:up,morphcolor_vertex:dp,morphnormal_vertex:fp,morphtarget_pars_vertex:pp,morphtarget_vertex:mp,normal_fragment_begin:gp,normal_fragment_maps:_p,normal_pars_fragment:xp,normal_pars_vertex:vp,normal_vertex:yp,normalmap_pars_fragment:Mp,clearcoat_normal_fragment_begin:Sp,clearcoat_normal_fragment_maps:bp,clearcoat_pars_fragment:Ep,iridescence_pars_fragment:Tp,opaque_fragment:Ap,packing:wp,premultiplied_alpha_fragment:Rp,project_vertex:Cp,dithering_fragment:Ip,dithering_pars_fragment:Pp,roughnessmap_fragment:Lp,roughnessmap_pars_fragment:Dp,shadowmap_pars_fragment:Up,shadowmap_pars_vertex:Np,shadowmap_vertex:Fp,shadowmask_pars_fragment:Op,skinbase_vertex:Bp,skinning_pars_vertex:zp,skinning_vertex:kp,skinnormal_vertex:Hp,specularmap_fragment:Gp,specularmap_pars_fragment:Vp,tonemapping_fragment:Wp,tonemapping_pars_fragment:Xp,transmission_fragment:qp,transmission_pars_fragment:Yp,uv_pars_fragment:Zp,uv_pars_vertex:Jp,uv_vertex:$p,worldpos_vertex:Kp,background_vert:Qp,background_frag:jp,backgroundCube_vert:tm,backgroundCube_frag:em,cube_vert:nm,cube_frag:im,depth_vert:sm,depth_frag:rm,distanceRGBA_vert:am,distanceRGBA_frag:om,equirect_vert:lm,equirect_frag:cm,linedashed_vert:hm,linedashed_frag:um,meshbasic_vert:dm,meshbasic_frag:fm,meshlambert_vert:pm,meshlambert_frag:mm,meshmatcap_vert:gm,meshmatcap_frag:_m,meshnormal_vert:xm,meshnormal_frag:vm,meshphong_vert:ym,meshphong_frag:Mm,meshphysical_vert:Sm,meshphysical_frag:bm,meshtoon_vert:Em,meshtoon_frag:Tm,points_vert:Am,points_frag:wm,shadow_vert:Rm,shadow_frag:Cm,sprite_vert:Im,sprite_frag:Pm},Tn={common:{diffuse:{value:new i(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kn},alphaMap:{value:null},alphaMapTransform:{value:new Kn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kn}},envmap:{envMap:{value:null},envMapRotation:{value:new Kn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kn},normalScale:{value:new t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new i(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new i(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kn},alphaTest:{value:0},uvTransform:{value:new Kn}},sprite:{diffuse:{value:new i(16777215)},opacity:{value:1},center:{value:new t(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kn},alphaMap:{value:null},alphaMapTransform:{value:new Kn},alphaTest:{value:0}}},Qi={basic:{uniforms:Ai([Tn.common,Tn.specularmap,Tn.envmap,Tn.aomap,Tn.lightmap,Tn.fog]),vertexShader:ti.meshbasic_vert,fragmentShader:ti.meshbasic_frag},lambert:{uniforms:Ai([Tn.common,Tn.specularmap,Tn.envmap,Tn.aomap,Tn.lightmap,Tn.emissivemap,Tn.bumpmap,Tn.normalmap,Tn.displacementmap,Tn.fog,Tn.lights,{emissive:{value:new i(0)}}]),vertexShader:ti.meshlambert_vert,fragmentShader:ti.meshlambert_frag},phong:{uniforms:Ai([Tn.common,Tn.specularmap,Tn.envmap,Tn.aomap,Tn.lightmap,Tn.emissivemap,Tn.bumpmap,Tn.normalmap,Tn.displacementmap,Tn.fog,Tn.lights,{emissive:{value:new i(0)},specular:{value:new i(1118481)},shininess:{value:30}}]),vertexShader:ti.meshphong_vert,fragmentShader:ti.meshphong_frag},standard:{uniforms:Ai([Tn.common,Tn.envmap,Tn.aomap,Tn.lightmap,Tn.emissivemap,Tn.bumpmap,Tn.normalmap,Tn.displacementmap,Tn.roughnessmap,Tn.metalnessmap,Tn.fog,Tn.lights,{emissive:{value:new i(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ti.meshphysical_vert,fragmentShader:ti.meshphysical_frag},toon:{uniforms:Ai([Tn.common,Tn.aomap,Tn.lightmap,Tn.emissivemap,Tn.bumpmap,Tn.normalmap,Tn.displacementmap,Tn.gradientmap,Tn.fog,Tn.lights,{emissive:{value:new i(0)}}]),vertexShader:ti.meshtoon_vert,fragmentShader:ti.meshtoon_frag},matcap:{uniforms:Ai([Tn.common,Tn.bumpmap,Tn.normalmap,Tn.displacementmap,Tn.fog,{matcap:{value:null}}]),vertexShader:ti.meshmatcap_vert,fragmentShader:ti.meshmatcap_frag},points:{uniforms:Ai([Tn.points,Tn.fog]),vertexShader:ti.points_vert,fragmentShader:ti.points_frag},dashed:{uniforms:Ai([Tn.common,Tn.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ti.linedashed_vert,fragmentShader:ti.linedashed_frag},depth:{uniforms:Ai([Tn.common,Tn.displacementmap]),vertexShader:ti.depth_vert,fragmentShader:ti.depth_frag},normal:{uniforms:Ai([Tn.common,Tn.bumpmap,Tn.normalmap,Tn.displacementmap,{opacity:{value:1}}]),vertexShader:ti.meshnormal_vert,fragmentShader:ti.meshnormal_frag},sprite:{uniforms:Ai([Tn.sprite,Tn.fog]),vertexShader:ti.sprite_vert,fragmentShader:ti.sprite_frag},background:{uniforms:{uvTransform:{value:new Kn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ti.background_vert,fragmentShader:ti.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kn}},vertexShader:ti.backgroundCube_vert,fragmentShader:ti.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ti.cube_vert,fragmentShader:ti.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ti.equirect_vert,fragmentShader:ti.equirect_frag},distanceRGBA:{uniforms:Ai([Tn.common,Tn.displacementmap,{referencePosition:{value:new e},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:ti.distanceRGBA_vert,fragmentShader:ti.distanceRGBA_frag},shadow:{uniforms:Ai([Tn.lights,Tn.fog,{color:{value:new i(0)},opacity:{value:1}}]),vertexShader:ti.shadow_vert,fragmentShader:ti.shadow_frag}};Qi.physical={uniforms:Ai([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kn},clearcoatNormalScale:{value:new t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kn},sheen:{value:0},sheenColor:{value:new i(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kn},transmissionSamplerSize:{value:new t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kn},attenuationDistance:{value:0},attenuationColor:{value:new i(0)},specularColor:{value:new i(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kn},anisotropyVector:{value:new t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kn}}]),vertexShader:ti.meshphysical_vert,fragmentShader:ti.meshphysical_frag};var Ba={r:0,b:0,g:0},Ls=new qi,Lm=new s;function Dm(ut,ft,pt,mt,gt,_t,xt){let vt=new i(0),yt=_t===!0?0:1,Mt,St,bt=null,Et=0,At=null;function Ct(Lt){let Ft=Lt.isScene===!0?Lt.background:null;if(Ft&&Ft.isTexture)Ft=(Lt.backgroundBlurriness>0?pt:ft).get(Ft);return Ft}function It(Lt){let Ft=!1,Vt=Ct(Lt);if(Vt===null)wt(vt,yt);else if(Vt&&Vt.isColor)wt(Vt,1),Ft=!0;let zt=ut.xr.getEnvironmentBlendMode();if(zt==="additive")mt.buffers.color.setClear(0,0,0,1,xt);else if(zt==="alpha-blend")mt.buffers.color.setClear(0,0,0,0,xt);if(ut.autoClear||Ft)mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),ut.clear(ut.autoClearColor,ut.autoClearDepth,ut.autoClearStencil)}function Tt(Lt,Ft){let Vt=Ct(Ft);if(Vt&&(Vt.isCubeTexture||Vt.mapping===Rr)){if(St===void 0)St=new n(new k(1,1,1),new Ki({name:"BackgroundCubeMaterial",uniforms:Ps(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),St.geometry.deleteAttribute("normal"),St.geometry.deleteAttribute("uv"),St.onBeforeRender=function(zt,Ht,$t){this.matrixWorld.copyPosition($t.matrixWorld)},Object.defineProperty(St.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),gt.update(St);if(Ls.copy(Ft.backgroundRotation),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,Vt.isCubeTexture&&Vt.isRenderTargetTexture===!1)Ls.y*=-1,Ls.z*=-1;if(St.material.uniforms.envMap.value=Vt,St.material.uniforms.flipEnvMap.value=Vt.isCubeTexture&&Vt.isRenderTargetTexture===!1?-1:1,St.material.uniforms.backgroundBlurriness.value=Ft.backgroundBlurriness,St.material.uniforms.backgroundIntensity.value=Ft.backgroundIntensity,St.material.uniforms.backgroundRotation.value.setFromMatrix4(Lm.makeRotationFromEuler(Ls)),St.material.toneMapped=o.getTransfer(Vt.colorSpace)!==fi,bt!==Vt||Et!==Vt.version||At!==ut.toneMapping)St.material.needsUpdate=!0,bt=Vt,Et=Vt.version,At=ut.toneMapping;St.layers.enableAll(),Lt.unshift(St,St.geometry,St.material,0,0,null)}else if(Vt&&Vt.isTexture){if(Mt===void 0)Mt=new n(new b(2,2),new Ki({name:"BackgroundMaterial",uniforms:Ps(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:Q,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),Mt.geometry.deleteAttribute("normal"),Object.defineProperty(Mt.material,"map",{get:function(){return this.uniforms.t2D.value}}),gt.update(Mt);if(Mt.material.uniforms.t2D.value=Vt,Mt.material.uniforms.backgroundIntensity.value=Ft.backgroundIntensity,Mt.material.toneMapped=o.getTransfer(Vt.colorSpace)!==fi,Vt.matrixAutoUpdate===!0)Vt.updateMatrix();if(Mt.material.uniforms.uvTransform.value.copy(Vt.matrix),bt!==Vt||Et!==Vt.version||At!==ut.toneMapping)Mt.material.needsUpdate=!0,bt=Vt,Et=Vt.version,At=ut.toneMapping;Mt.layers.enableAll(),Lt.unshift(Mt,Mt.geometry,Mt.material,0,0,null)}}function wt(Lt,Ft){Lt.getRGB(Ba,rl(ut)),mt.buffers.color.setClear(Ba.r,Ba.g,Ba.b,Ft,xt)}function Bt(){if(St!==void 0)St.geometry.dispose(),St.material.dispose(),St=void 0;if(Mt!==void 0)Mt.geometry.dispose(),Mt.material.dispose(),Mt=void 0}return{getClearColor:function(){return vt},setClearColor:function(Lt,Ft=1){vt.set(Lt),yt=Ft,wt(vt,yt)},getClearAlpha:function(){return yt},setClearAlpha:function(Lt){yt=Lt,wt(vt,yt)},render:It,addToRenderList:Tt,dispose:Bt}}function Um(ut,ft){let pt=ut.getParameter(ut.MAX_VERTEX_ATTRIBS),mt={},gt=Et(null),_t=gt,xt=!1;function vt(Dt,kt,Kt,jt,Zt){let on=!1,tn=bt(jt,Kt,kt);if(_t!==tn)_t=tn,Mt(_t.object);if(on=At(Dt,jt,Kt,Zt),on)Ct(Dt,jt,Kt,Zt);if(Zt!==null)ft.update(Zt,ut.ELEMENT_ARRAY_BUFFER);if(on||xt){if(xt=!1,Ft(Dt,kt,Kt,jt),Zt!==null)ut.bindBuffer(ut.ELEMENT_ARRAY_BUFFER,ft.get(Zt).buffer)}}function yt(){return ut.createVertexArray()}function Mt(Dt){return ut.bindVertexArray(Dt)}function St(Dt){return ut.deleteVertexArray(Dt)}function bt(Dt,kt,Kt){let jt=Kt.wireframe===!0,Zt=mt[Dt.id];if(Zt===void 0)Zt={},mt[Dt.id]=Zt;let on=Zt[kt.id];if(on===void 0)on={},Zt[kt.id]=on;let tn=on[jt];if(tn===void 0)tn=Et(yt()),on[jt]=tn;return tn}function Et(Dt){let kt=[],Kt=[],jt=[];for(let Zt=0;Zt<pt;Zt++)kt[Zt]=0,Kt[Zt]=0,jt[Zt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:kt,enabledAttributes:Kt,attributeDivisors:jt,object:Dt,attributes:{},index:null}}function At(Dt,kt,Kt,jt){let Zt=_t.attributes,on=kt.attributes,tn=0,dn=Kt.getAttributes();for(let Qt in dn)if(dn[Qt].location>=0){let bn=Zt[Qt],kn=on[Qt];if(kn===void 0){if(Qt==="instanceMatrix"&&Dt.instanceMatrix)kn=Dt.instanceMatrix;if(Qt==="instanceColor"&&Dt.instanceColor)kn=Dt.instanceColor}if(bn===void 0)return!0;if(bn.attribute!==kn)return!0;if(kn&&bn.data!==kn.data)return!0;tn++}if(_t.attributesNum!==tn)return!0;if(_t.index!==jt)return!0;return!1}function Ct(Dt,kt,Kt,jt){let Zt={},on=kt.attributes,tn=0,dn=Kt.getAttributes();for(let Qt in dn)if(dn[Qt].location>=0){let bn=on[Qt];if(bn===void 0){if(Qt==="instanceMatrix"&&Dt.instanceMatrix)bn=Dt.instanceMatrix;if(Qt==="instanceColor"&&Dt.instanceColor)bn=Dt.instanceColor}let kn={};if(kn.attribute=bn,bn&&bn.data)kn.data=bn.data;Zt[Qt]=kn,tn++}_t.attributes=Zt,_t.attributesNum=tn,_t.index=jt}function It(){let Dt=_t.newAttributes;for(let kt=0,Kt=Dt.length;kt<Kt;kt++)Dt[kt]=0}function Tt(Dt){wt(Dt,0)}function wt(Dt,kt){let Kt=_t.newAttributes,jt=_t.enabledAttributes,Zt=_t.attributeDivisors;if(Kt[Dt]=1,jt[Dt]===0)ut.enableVertexAttribArray(Dt),jt[Dt]=1;if(Zt[Dt]!==kt)ut.vertexAttribDivisor(Dt,kt),Zt[Dt]=kt}function Bt(){let Dt=_t.newAttributes,kt=_t.enabledAttributes;for(let Kt=0,jt=kt.length;Kt<jt;Kt++)if(kt[Kt]!==Dt[Kt])ut.disableVertexAttribArray(Kt),kt[Kt]=0}function Lt(Dt,kt,Kt,jt,Zt,on,tn){if(tn===!0)ut.vertexAttribIPointer(Dt,kt,Kt,Zt,on);else ut.vertexAttribPointer(Dt,kt,Kt,jt,Zt,on)}function Ft(Dt,kt,Kt,jt){It();let Zt=jt.attributes,on=Kt.getAttributes(),tn=kt.defaultAttributeValues;for(let dn in on){let Qt=on[dn];if(Qt.location>=0){let Sn=Zt[dn];if(Sn===void 0){if(dn==="instanceMatrix"&&Dt.instanceMatrix)Sn=Dt.instanceMatrix;if(dn==="instanceColor"&&Dt.instanceColor)Sn=Dt.instanceColor}if(Sn!==void 0){let bn=Sn.normalized,kn=Sn.itemSize,Zn=ft.get(Sn);if(Zn===void 0)continue;let{buffer:di,type:ii,bytesPerElement:rn}=Zn,En=ii===ut.INT||ii===ut.UNSIGNED_INT||Sn.gpuType===Po;if(Sn.isInterleavedBufferAttribute){let vn=Sn.data,Pn=vn.stride,Gn=Sn.offset;if(vn.isInstancedInterleavedBuffer){for(let Xn=0;Xn<Qt.locationSize;Xn++)wt(Qt.location+Xn,vn.meshPerAttribute);if(Dt.isInstancedMesh!==!0&&jt._maxInstanceCount===void 0)jt._maxInstanceCount=vn.meshPerAttribute*vn.count}else for(let Xn=0;Xn<Qt.locationSize;Xn++)Tt(Qt.location+Xn);ut.bindBuffer(ut.ARRAY_BUFFER,di);for(let Xn=0;Xn<Qt.locationSize;Xn++)Lt(Qt.location+Xn,kn/Qt.locationSize,ii,bn,Pn*rn,(Gn+kn/Qt.locationSize*Xn)*rn,En)}else{if(Sn.isInstancedBufferAttribute){for(let vn=0;vn<Qt.locationSize;vn++)wt(Qt.location+vn,Sn.meshPerAttribute);if(Dt.isInstancedMesh!==!0&&jt._maxInstanceCount===void 0)jt._maxInstanceCount=Sn.meshPerAttribute*Sn.count}else for(let vn=0;vn<Qt.locationSize;vn++)Tt(Qt.location+vn);ut.bindBuffer(ut.ARRAY_BUFFER,di);for(let vn=0;vn<Qt.locationSize;vn++)Lt(Qt.location+vn,kn/Qt.locationSize,ii,bn,kn*rn,kn/Qt.locationSize*vn*rn,En)}}else if(tn!==void 0){let bn=tn[dn];if(bn!==void 0)switch(bn.length){case 2:ut.vertexAttrib2fv(Qt.location,bn);break;case 3:ut.vertexAttrib3fv(Qt.location,bn);break;case 4:ut.vertexAttrib4fv(Qt.location,bn);break;default:ut.vertexAttrib1fv(Qt.location,bn)}}}}Bt()}function Vt(){$t();for(let Dt in mt){let kt=mt[Dt];for(let Kt in kt){let jt=kt[Kt];for(let Zt in jt)St(jt[Zt].object),delete jt[Zt];delete kt[Kt]}delete mt[Dt]}}function zt(Dt){if(mt[Dt.id]===void 0)return;let kt=mt[Dt.id];for(let Kt in kt){let jt=kt[Kt];for(let Zt in jt)St(jt[Zt].object),delete jt[Zt];delete kt[Kt]}delete mt[Dt.id]}function Ht(Dt){for(let kt in mt){let Kt=mt[kt];if(Kt[Dt.id]===void 0)continue;let jt=Kt[Dt.id];for(let Zt in jt)St(jt[Zt].object),delete jt[Zt];delete Kt[Dt.id]}}function $t(){if(Ut(),xt=!0,_t===gt)return;_t=gt,Mt(_t.object)}function Ut(){gt.geometry=null,gt.program=null,gt.wireframe=!1}return{setup:vt,reset:$t,resetDefaultState:Ut,dispose:Vt,releaseStatesOfGeometry:zt,releaseStatesOfProgram:Ht,initAttributes:It,enableAttribute:Tt,disableUnusedAttributes:Bt}}function Nm(ut,ft,pt){let mt;function gt(Mt){mt=Mt}function _t(Mt,St){ut.drawArrays(mt,Mt,St),pt.update(St,mt,1)}function xt(Mt,St,bt){if(bt===0)return;ut.drawArraysInstanced(mt,Mt,St,bt),pt.update(St,mt,bt)}function vt(Mt,St,bt){if(bt===0)return;ft.get("WEBGL_multi_draw").multiDrawArraysWEBGL(mt,Mt,0,St,0,bt);let At=0;for(let Ct=0;Ct<bt;Ct++)At+=St[Ct];pt.update(At,mt,1)}function yt(Mt,St,bt,Et){if(bt===0)return;let At=ft.get("WEBGL_multi_draw");if(At===null)for(let Ct=0;Ct<Mt.length;Ct++)xt(Mt[Ct],St[Ct],Et[Ct]);else{At.multiDrawArraysInstancedWEBGL(mt,Mt,0,St,0,Et,0,bt);let Ct=0;for(let It=0;It<bt;It++)Ct+=St[It]*Et[It];pt.update(Ct,mt,1)}}this.setMode=gt,this.render=_t,this.renderInstances=xt,this.renderMultiDraw=vt,this.renderMultiDrawInstances=yt}function Fm(ut,ft,pt,mt){let gt;function _t(){if(gt!==void 0)return gt;if(ft.has("EXT_texture_filter_anisotropic")===!0){let Ht=ft.get("EXT_texture_filter_anisotropic");gt=ut.getParameter(Ht.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else gt=0;return gt}function xt(Ht){if(Ht!==S&&mt.convert(Ht)!==ut.getParameter(ut.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function vt(Ht){let $t=Ht===x&&(ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float"));if(Ht!==a&&mt.convert(Ht)!==ut.getParameter(ut.IMPLEMENTATION_COLOR_READ_TYPE)&&Ht!==v&&!$t)return!1;return!0}function yt(Ht){if(Ht==="highp"){if(ut.getShaderPrecisionFormat(ut.VERTEX_SHADER,ut.HIGH_FLOAT).precision>0&&ut.getShaderPrecisionFormat(ut.FRAGMENT_SHADER,ut.HIGH_FLOAT).precision>0)return"highp";Ht="mediump"}if(Ht==="mediump"){if(ut.getShaderPrecisionFormat(ut.VERTEX_SHADER,ut.MEDIUM_FLOAT).precision>0&&ut.getShaderPrecisionFormat(ut.FRAGMENT_SHADER,ut.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let Mt=pt.precision!==void 0?pt.precision:"highp",St=yt(Mt);if(St!==Mt)console.warn("THREE.WebGLRenderer:",Mt,"not supported, using",St,"instead."),Mt=St;let bt=pt.logarithmicDepthBuffer===!0,Et=pt.reversedDepthBuffer===!0&&ft.has("EXT_clip_control"),At=ut.getParameter(ut.MAX_TEXTURE_IMAGE_UNITS),Ct=ut.getParameter(ut.MAX_VERTEX_TEXTURE_IMAGE_UNITS),It=ut.getParameter(ut.MAX_TEXTURE_SIZE),Tt=ut.getParameter(ut.MAX_CUBE_MAP_TEXTURE_SIZE),wt=ut.getParameter(ut.MAX_VERTEX_ATTRIBS),Bt=ut.getParameter(ut.MAX_VERTEX_UNIFORM_VECTORS),Lt=ut.getParameter(ut.MAX_VARYING_VECTORS),Ft=ut.getParameter(ut.MAX_FRAGMENT_UNIFORM_VECTORS),Vt=Ct>0,zt=ut.getParameter(ut.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:_t,getMaxPrecision:yt,textureFormatReadable:xt,textureTypeReadable:vt,precision:Mt,logarithmicDepthBuffer:bt,reversedDepthBuffer:Et,maxTextures:At,maxVertexTextures:Ct,maxTextureSize:It,maxCubemapSize:Tt,maxAttributes:wt,maxVertexUniforms:Bt,maxVaryings:Lt,maxFragmentUniforms:Ft,vertexTextures:Vt,maxSamples:zt}}function Om(ut){let ft=this,pt=null,mt=0,gt=!1,_t=!1,xt=new rs,vt=new Kn,yt={value:null,needsUpdate:!1};this.uniform=yt,this.numPlanes=0,this.numIntersection=0,this.init=function(bt,Et){let At=bt.length!==0||Et||mt!==0||gt;return gt=Et,mt=bt.length,At},this.beginShadows=function(){_t=!0,St(null)},this.endShadows=function(){_t=!1},this.setGlobalState=function(bt,Et){pt=St(bt,Et,0)},this.setState=function(bt,Et,At){let{clippingPlanes:Ct,clipIntersection:It,clipShadows:Tt}=bt,wt=ut.get(bt);if(!gt||Ct===null||Ct.length===0||_t&&!Tt)if(_t)St(null);else Mt();else{let Bt=_t?0:mt,Lt=Bt*4,Ft=wt.clippingState||null;yt.value=Ft,Ft=St(Ct,Et,Lt,At);for(let Vt=0;Vt!==Lt;++Vt)Ft[Vt]=pt[Vt];wt.clippingState=Ft,this.numIntersection=It?this.numPlanes:0,this.numPlanes+=Bt}};function Mt(){if(yt.value!==pt)yt.value=pt,yt.needsUpdate=mt>0;ft.numPlanes=mt,ft.numIntersection=0}function St(bt,Et,At,Ct){let It=bt!==null?bt.length:0,Tt=null;if(It!==0){if(Tt=yt.value,Ct!==!0||Tt===null){let wt=At+It*4,Bt=Et.matrixWorldInverse;if(vt.getNormalMatrix(Bt),Tt===null||Tt.length<wt)Tt=new Float32Array(wt);for(let Lt=0,Ft=At;Lt!==It;++Lt,Ft+=4)xt.copy(bt[Lt]).applyMatrix4(Bt,vt),xt.normal.toArray(Tt,Ft),Tt[Ft+3]=xt.constant}yt.value=Tt,yt.needsUpdate=!0}return ft.numPlanes=It,ft.numIntersection=0,Tt}}function Bm(ut){let ft=new WeakMap;function pt(xt,vt){if(vt===j)xt.mapping=nr;else if(vt===ba)xt.mapping=Cs;return xt}function mt(xt){if(xt&&xt.isTexture){let vt=xt.mapping;if(vt===j||vt===ba)if(ft.has(xt)){let yt=ft.get(xt).texture;return pt(yt,xt.mapping)}else{let yt=xt.image;if(yt&&yt.height>0){let Mt=new ol(yt.height);return Mt.fromEquirectangularTexture(ut,xt),ft.set(xt,Mt),xt.addEventListener("dispose",gt),pt(Mt.texture,xt.mapping)}else return null}}return xt}function gt(xt){let vt=xt.target;vt.removeEventListener("dispose",gt);let yt=ft.get(vt);if(yt!==void 0)ft.delete(vt),yt.dispose()}function _t(){ft=new WeakMap}return{get:mt,dispose:_t}}var or=4,Fh=[0.125,0.215,0.35,0.446,0.526,0.582],Ns=20,wl=new we,Oh=new i,Rl=null,Cl=0,Il=0,Pl=!1,Us=(1+Math.sqrt(5))/2,ar=1/Us,Bh=[new e(-Us,ar,0),new e(Us,ar,0),new e(-ar,0,Us),new e(ar,0,Us),new e(0,Us,-ar),new e(0,Us,ar),new e(-1,1,-1),new e(1,1,-1),new e(-1,1,1),new e(1,1,1)],zm=new e;class Ce{constructor(ut){this._renderer=ut,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(ut,ft=0,pt=0.1,mt=100,gt={}){let{size:_t=256,position:xt=zm}=gt;Rl=this._renderer.getRenderTarget(),Cl=this._renderer.getActiveCubeFace(),Il=this._renderer.getActiveMipmapLevel(),Pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(_t);let vt=this._allocateTargets();if(vt.depthBuffer=!0,this._sceneToCubeUV(ut,pt,mt,vt,xt),ft>0)this._blur(vt,0,0,ft);return this._applyPMREM(vt),this._cleanup(vt),vt}fromEquirectangular(ut,ft=null){return this._fromTexture(ut,ft)}fromCubemap(ut,ft=null){return this._fromTexture(ut,ft)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Hh(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=kh(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(ut){this._lodMax=Math.floor(Math.log2(ut)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let ut=0;ut<this._lodPlanes.length;ut++)this._lodPlanes[ut].dispose()}_cleanup(ut){this._renderer.setRenderTarget(Rl,Cl,Il),this._renderer.xr.enabled=Pl,ut.scissorTest=!1,za(ut,0,0,ut.width,ut.height)}_fromTexture(ut,ft){if(ut.mapping===nr||ut.mapping===Cs)this._setSize(ut.image.length===0?16:ut.image[0].width||ut.image[0].image.width);else this._setSize(ut.image.width/4);Rl=this._renderer.getRenderTarget(),Cl=this._renderer.getActiveCubeFace(),Il=this._renderer.getActiveMipmapLevel(),Pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let pt=ft||this._allocateTargets();return this._textureToCubeUV(ut,pt),this._applyPMREM(pt),this._cleanup(pt),pt}_allocateTargets(){let ut=3*Math.max(this._cubeSize,112),ft=4*this._cubeSize,pt={magFilter:A,minFilter:A,generateMipmaps:!1,type:x,format:S,colorSpace:m,depthBuffer:!1},mt=zh(ut,ft,pt);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==ut||this._pingPongRenderTarget.height!==ft){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=zh(ut,ft,pt);let{_lodMax:gt}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=km(gt)),this._blurMaterial=Hm(gt,ut,ft)}return mt}_compileMaterial(ut){let ft=new n(this._lodPlanes[0],ut);this._renderer.compile(ft,wl)}_sceneToCubeUV(ut,ft,pt,mt,gt){let vt=new E(90,1,ft,pt),yt=[1,-1,1,1,1,1],Mt=[1,1,1,-1,-1,-1],St=this._renderer,{autoClear:bt,toneMapping:Et}=St;if(St.getClearColor(Oh),St.toneMapping=ls,St.autoClear=!1,St.state.buffers.depth.getReversed())St.setRenderTarget(mt),St.clearDepth(),St.setRenderTarget(null);let Ct=new r({name:"PMREM.Background",side:Ui,depthWrite:!1,depthTest:!1}),It=new n(new k,Ct),Tt=!1,wt=ut.background;if(wt){if(wt.isColor)Ct.color.copy(wt),ut.background=null,Tt=!0}else Ct.color.copy(Oh),Tt=!0;for(let Bt=0;Bt<6;Bt++){let Lt=Bt%3;if(Lt===0)vt.up.set(0,yt[Bt],0),vt.position.set(gt.x,gt.y,gt.z),vt.lookAt(gt.x+Mt[Bt],gt.y,gt.z);else if(Lt===1)vt.up.set(0,0,yt[Bt]),vt.position.set(gt.x,gt.y,gt.z),vt.lookAt(gt.x,gt.y+Mt[Bt],gt.z);else vt.up.set(0,yt[Bt],0),vt.position.set(gt.x,gt.y,gt.z),vt.lookAt(gt.x,gt.y,gt.z+Mt[Bt]);let Ft=this._cubeSize;if(za(mt,Lt*Ft,Bt>2?Ft:0,Ft,Ft),St.setRenderTarget(mt),Tt)St.render(It,vt);St.render(ut,vt)}It.geometry.dispose(),It.material.dispose(),St.toneMapping=Et,St.autoClear=bt,ut.background=wt}_textureToCubeUV(ut,ft){let pt=this._renderer,mt=ut.mapping===nr||ut.mapping===Cs;if(mt){if(this._cubemapMaterial===null)this._cubemapMaterial=Hh();this._cubemapMaterial.uniforms.flipEnvMap.value=ut.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=kh();let gt=mt?this._cubemapMaterial:this._equirectMaterial,_t=new n(this._lodPlanes[0],gt),xt=gt.uniforms;xt.envMap.value=ut;let vt=this._cubeSize;za(ft,0,0,3*vt,2*vt),pt.setRenderTarget(ft),pt.render(_t,wl)}_applyPMREM(ut){let ft=this._renderer,pt=ft.autoClear;ft.autoClear=!1;let mt=this._lodPlanes.length;for(let gt=1;gt<mt;gt++){let _t=Math.sqrt(this._sigmas[gt]*this._sigmas[gt]-this._sigmas[gt-1]*this._sigmas[gt-1]),xt=Bh[(mt-gt-1)%Bh.length];this._blur(ut,gt-1,gt,_t,xt)}ft.autoClear=pt}_blur(ut,ft,pt,mt,gt){let _t=this._pingPongRenderTarget;this._halfBlur(ut,_t,ft,pt,mt,"latitudinal",gt),this._halfBlur(_t,ut,pt,pt,mt,"longitudinal",gt)}_halfBlur(ut,ft,pt,mt,gt,_t,xt){let vt=this._renderer,yt=this._blurMaterial;if(_t!=="latitudinal"&&_t!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let Mt=3,St=new n(this._lodPlanes[mt],yt),bt=yt.uniforms,Et=this._sizeLods[pt]-1,At=isFinite(gt)?Math.PI/(2*Et):2*Math.PI/(2*Ns-1),Ct=gt/At,It=isFinite(gt)?1+Math.floor(Mt*Ct):Ns;if(It>Ns)console.warn(`sigmaRadians, ${gt}, is too large and will clip, as it requested ${It} samples when the maximum is set to ${Ns}`);let Tt=[],wt=0;for(let zt=0;zt<Ns;++zt){let Ht=zt/Ct,$t=Math.exp(-Ht*Ht/2);if(Tt.push($t),zt===0)wt+=$t;else if(zt<It)wt+=2*$t}for(let zt=0;zt<Tt.length;zt++)Tt[zt]=Tt[zt]/wt;if(bt.envMap.value=ut.texture,bt.samples.value=It,bt.weights.value=Tt,bt.latitudinal.value=_t==="latitudinal",xt)bt.poleAxis.value=xt;let{_lodMax:Bt}=this;bt.dTheta.value=At,bt.mipInt.value=Bt-pt;let Lt=this._sizeLods[mt],Ft=3*Lt*(mt>Bt-or?mt-Bt+or:0),Vt=4*(this._cubeSize-Lt);za(ft,Ft,Vt,3*Lt,2*Lt),vt.setRenderTarget(ft),vt.render(St,wl)}}function km(ut){let ft=[],pt=[],mt=[],gt=ut,_t=ut-or+1+Fh.length;for(let xt=0;xt<_t;xt++){let vt=Math.pow(2,gt);pt.push(vt);let yt=1/vt;if(xt>ut-or)yt=Fh[xt-ut+or-1];else if(xt===0)yt=0;mt.push(yt);let Mt=1/(vt-2),St=-Mt,bt=1+Mt,Et=[St,St,bt,St,bt,bt,St,St,bt,bt,St,bt],At=6,Ct=6,It=3,Tt=2,wt=1,Bt=new Float32Array(It*Ct*At),Lt=new Float32Array(Tt*Ct*At),Ft=new Float32Array(wt*Ct*At);for(let zt=0;zt<At;zt++){let Ht=zt%3*2/3-1,$t=zt>2?0:-1,Ut=[Ht,$t,0,Ht+0.6666666666666666,$t,0,Ht+0.6666666666666666,$t+1,0,Ht,$t,0,Ht+0.6666666666666666,$t+1,0,Ht,$t+1,0];Bt.set(Ut,It*Ct*zt),Lt.set(Et,Tt*Ct*zt);let Dt=[zt,zt,zt,zt,zt,zt];Ft.set(Dt,wt*Ct*zt)}let Vt=new g;if(Vt.setAttribute("position",new f(Bt,It)),Vt.setAttribute("uv",new f(Lt,Tt)),Vt.setAttribute("faceIndex",new f(Ft,wt)),ft.push(Vt),gt>or)gt--}return{lodPlanes:ft,sizeLods:pt,sigmas:mt}}function zh(ut,ft,pt){let mt=new cs(ut,ft,pt);return mt.texture.mapping=Rr,mt.texture.name="PMREM.cubeUv",mt.scissorTest=!0,mt}function za(ut,ft,pt,mt,gt){ut.viewport.set(ft,pt,mt,gt),ut.scissor.set(ft,pt,mt,gt)}function Hm(ut,ft,pt){let mt=new Float32Array(Ns),gt=new e(0,1,0);return new Ki({name:"SphericalGaussianBlur",defines:{n:Ns,CUBEUV_TEXEL_WIDTH:1/ft,CUBEUV_TEXEL_HEIGHT:1/pt,CUBEUV_MAX_MIP:`${ut}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:mt},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:gt}},vertexShader:Ul(),fragmentShader:`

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
		`,blending:gs,depthTest:!1,depthWrite:!1})}function kh(){return new Ki({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ul(),fragmentShader:`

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
		`,blending:gs,depthTest:!1,depthWrite:!1})}function Hh(){return new Ki({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ul(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gs,depthTest:!1,depthWrite:!1})}function Ul(){return`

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
	`}function Gm(ut){let ft=new WeakMap,pt=null;function mt(vt){if(vt&&vt.isTexture){let yt=vt.mapping,Mt=yt===j||yt===ba,St=yt===nr||yt===Cs;if(Mt||St){let bt=ft.get(vt),Et=bt!==void 0?bt.texture.pmremVersion:0;if(vt.isRenderTargetTexture&&vt.pmremVersion!==Et){if(pt===null)pt=new Ce(ut);return bt=Mt?pt.fromEquirectangular(vt,bt):pt.fromCubemap(vt,bt),bt.texture.pmremVersion=vt.pmremVersion,ft.set(vt,bt),bt.texture}else if(bt!==void 0)return bt.texture;else{let At=vt.image;if(Mt&&At&&At.height>0||St&&At&&gt(At)){if(pt===null)pt=new Ce(ut);return bt=Mt?pt.fromEquirectangular(vt):pt.fromCubemap(vt),bt.texture.pmremVersion=vt.pmremVersion,ft.set(vt,bt),vt.addEventListener("dispose",_t),bt.texture}else return null}}}return vt}function gt(vt){let yt=0,Mt=6;for(let St=0;St<Mt;St++)if(vt[St]!==void 0)yt++;return yt===Mt}function _t(vt){let yt=vt.target;yt.removeEventListener("dispose",_t);let Mt=ft.get(yt);if(Mt!==void 0)ft.delete(yt),Mt.dispose()}function xt(){if(ft=new WeakMap,pt!==null)pt.dispose(),pt=null}return{get:mt,dispose:xt}}function Vm(ut){let ft={};function pt(mt){if(ft[mt]!==void 0)return ft[mt];let gt;switch(mt){case"WEBGL_depth_texture":gt=ut.getExtension("WEBGL_depth_texture")||ut.getExtension("MOZ_WEBGL_depth_texture")||ut.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":gt=ut.getExtension("EXT_texture_filter_anisotropic")||ut.getExtension("MOZ_EXT_texture_filter_anisotropic")||ut.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":gt=ut.getExtension("WEBGL_compressed_texture_s3tc")||ut.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||ut.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":gt=ut.getExtension("WEBGL_compressed_texture_pvrtc")||ut.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:gt=ut.getExtension(mt)}return ft[mt]=gt,gt}return{has:function(mt){return pt(mt)!==null},init:function(){pt("EXT_color_buffer_float"),pt("WEBGL_clip_cull_distance"),pt("OES_texture_float_linear"),pt("EXT_color_buffer_half_float"),pt("WEBGL_multisampled_render_to_texture"),pt("WEBGL_render_shared_exponent")},get:function(mt){let gt=pt(mt);if(gt===null)js("THREE.WebGLRenderer: "+mt+" extension not supported.");return gt}}}function Wm(ut,ft,pt,mt){let gt={},_t=new WeakMap;function xt(bt){let Et=bt.target;if(Et.index!==null)ft.remove(Et.index);for(let Ct in Et.attributes)ft.remove(Et.attributes[Ct]);Et.removeEventListener("dispose",xt),delete gt[Et.id];let At=_t.get(Et);if(At)ft.remove(At),_t.delete(Et);if(mt.releaseStatesOfGeometry(Et),Et.isInstancedBufferGeometry===!0)delete Et._maxInstanceCount;pt.memory.geometries--}function vt(bt,Et){if(gt[Et.id]===!0)return Et;return Et.addEventListener("dispose",xt),gt[Et.id]=!0,pt.memory.geometries++,Et}function yt(bt){let Et=bt.attributes;for(let At in Et)ft.update(Et[At],ut.ARRAY_BUFFER)}function Mt(bt){let Et=[],At=bt.index,Ct=bt.attributes.position,It=0;if(At!==null){let Bt=At.array;It=At.version;for(let Lt=0,Ft=Bt.length;Lt<Ft;Lt+=3){let Vt=Bt[Lt+0],zt=Bt[Lt+1],Ht=Bt[Lt+2];Et.push(Vt,zt,zt,Ht,Ht,Vt)}}else if(Ct!==void 0){let Bt=Ct.array;It=Ct.version;for(let Lt=0,Ft=Bt.length/3-1;Lt<Ft;Lt+=3){let Vt=Lt+0,zt=Lt+1,Ht=Lt+2;Et.push(Vt,zt,zt,Ht,Ht,Vt)}}else return;let Tt=new((nl(Et))?wa:Aa)(Et,1);Tt.version=It;let wt=_t.get(bt);if(wt)ft.remove(wt);_t.set(bt,Tt)}function St(bt){let Et=_t.get(bt);if(Et){let At=bt.index;if(At!==null){if(Et.version<At.version)Mt(bt)}}else Mt(bt);return _t.get(bt)}return{get:vt,update:yt,getWireframeAttribute:St}}function Xm(ut,ft,pt){let mt;function gt(Et){mt=Et}let _t,xt;function vt(Et){_t=Et.type,xt=Et.bytesPerElement}function yt(Et,At){ut.drawElements(mt,At,_t,Et*xt),pt.update(At,mt,1)}function Mt(Et,At,Ct){if(Ct===0)return;ut.drawElementsInstanced(mt,At,_t,Et*xt,Ct),pt.update(At,mt,Ct)}function St(Et,At,Ct){if(Ct===0)return;ft.get("WEBGL_multi_draw").multiDrawElementsWEBGL(mt,At,0,_t,Et,0,Ct);let Tt=0;for(let wt=0;wt<Ct;wt++)Tt+=At[wt];pt.update(Tt,mt,1)}function bt(Et,At,Ct,It){if(Ct===0)return;let Tt=ft.get("WEBGL_multi_draw");if(Tt===null)for(let wt=0;wt<Et.length;wt++)Mt(Et[wt]/xt,At[wt],It[wt]);else{Tt.multiDrawElementsInstancedWEBGL(mt,At,0,_t,Et,0,It,0,Ct);let wt=0;for(let Bt=0;Bt<Ct;Bt++)wt+=At[Bt]*It[Bt];pt.update(wt,mt,1)}}this.setMode=gt,this.setIndex=vt,this.render=yt,this.renderInstances=Mt,this.renderMultiDraw=St,this.renderMultiDrawInstances=bt}function qm(ut){let ft={geometries:0,textures:0},pt={frame:0,calls:0,triangles:0,points:0,lines:0};function mt(_t,xt,vt){switch(pt.calls++,xt){case ut.TRIANGLES:pt.triangles+=vt*(_t/3);break;case ut.LINES:pt.lines+=vt*(_t/2);break;case ut.LINE_STRIP:pt.lines+=vt*(_t-1);break;case ut.LINE_LOOP:pt.lines+=vt*_t;break;case ut.POINTS:pt.points+=vt*_t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",xt);break}}function gt(){pt.calls=0,pt.triangles=0,pt.points=0,pt.lines=0}return{memory:ft,render:pt,programs:null,autoReset:!0,reset:gt,update:mt}}function Ym(ut,ft,pt){let mt=new WeakMap,gt=new ri;function _t(xt,vt,yt){let Mt=xt.morphTargetInfluences,St=vt.morphAttributes.position||vt.morphAttributes.normal||vt.morphAttributes.color,bt=St!==void 0?St.length:0,Et=mt.get(vt);if(Et===void 0||Et.count!==bt){let Ut=function(){Ht.dispose(),mt.delete(vt),vt.removeEventListener("dispose",Ut)};if(Et!==void 0)Et.texture.dispose();let At=vt.morphAttributes.position!==void 0,Ct=vt.morphAttributes.normal!==void 0,It=vt.morphAttributes.color!==void 0,Tt=vt.morphAttributes.position||[],wt=vt.morphAttributes.normal||[],Bt=vt.morphAttributes.color||[],Lt=0;if(At===!0)Lt=1;if(Ct===!0)Lt=2;if(It===!0)Lt=3;let Ft=vt.attributes.position.count*Lt,Vt=1;if(Ft>ft.maxTextureSize)Vt=Math.ceil(Ft/ft.maxTextureSize),Ft=ft.maxTextureSize;let zt=new Float32Array(Ft*Vt*4*bt),Ht=new Ta(zt,Ft,Vt,bt);Ht.type=v,Ht.needsUpdate=!0;let $t=Lt*4;for(let Dt=0;Dt<bt;Dt++){let kt=Tt[Dt],Kt=wt[Dt],jt=Bt[Dt],Zt=Ft*Vt*4*Dt;for(let on=0;on<kt.count;on++){let tn=on*$t;if(At===!0)gt.fromBufferAttribute(kt,on),zt[Zt+tn+0]=gt.x,zt[Zt+tn+1]=gt.y,zt[Zt+tn+2]=gt.z,zt[Zt+tn+3]=0;if(Ct===!0)gt.fromBufferAttribute(Kt,on),zt[Zt+tn+4]=gt.x,zt[Zt+tn+5]=gt.y,zt[Zt+tn+6]=gt.z,zt[Zt+tn+7]=0;if(It===!0)gt.fromBufferAttribute(jt,on),zt[Zt+tn+8]=gt.x,zt[Zt+tn+9]=gt.y,zt[Zt+tn+10]=gt.z,zt[Zt+tn+11]=jt.itemSize===4?gt.w:1}}Et={count:bt,texture:Ht,size:new t(Ft,Vt)},mt.set(vt,Et),vt.addEventListener("dispose",Ut)}if(xt.isInstancedMesh===!0&&xt.morphTexture!==null)yt.getUniforms().setValue(ut,"morphTexture",xt.morphTexture,pt);else{let At=0;for(let It=0;It<Mt.length;It++)At+=Mt[It];let Ct=vt.morphTargetsRelative?1:1-At;yt.getUniforms().setValue(ut,"morphTargetBaseInfluence",Ct),yt.getUniforms().setValue(ut,"morphTargetInfluences",Mt)}yt.getUniforms().setValue(ut,"morphTargetsTexture",Et.texture,pt),yt.getUniforms().setValue(ut,"morphTargetsTextureSize",Et.size)}return{update:_t}}function Zm(ut,ft,pt,mt){let gt=new WeakMap;function _t(yt){let Mt=mt.render.frame,St=yt.geometry,bt=ft.get(yt,St);if(gt.get(bt)!==Mt)ft.update(bt),gt.set(bt,Mt);if(yt.isInstancedMesh){if(yt.hasEventListener("dispose",vt)===!1)yt.addEventListener("dispose",vt);if(gt.get(yt)!==Mt){if(pt.update(yt.instanceMatrix,ut.ARRAY_BUFFER),yt.instanceColor!==null)pt.update(yt.instanceColor,ut.ARRAY_BUFFER);gt.set(yt,Mt)}}if(yt.isSkinnedMesh){let Et=yt.skeleton;if(gt.get(Et)!==Mt)Et.update(),gt.set(Et,Mt)}return bt}function xt(){gt=new WeakMap}function vt(yt){let Mt=yt.target;if(Mt.removeEventListener("dispose",vt),pt.remove(Mt.instanceMatrix),Mt.instanceColor!==null)pt.remove(Mt.instanceColor)}return{update:_t,dispose:xt}}var au=new p,Gh=new Ia(1,1),ou=new Ta,lu=new Ne,cu=new Ca,Vh=[],Wh=[],Xh=new Float32Array(16),qh=new Float32Array(9),Yh=new Float32Array(4);function lr(ut,ft,pt){let mt=ut[0];if(mt<=0||mt>0)return ut;let gt=ft*pt,_t=Vh[gt];if(_t===void 0)_t=new Float32Array(gt),Vh[gt]=_t;if(ft!==0){mt.toArray(_t,0);for(let xt=1,vt=0;xt!==ft;++xt)vt+=pt,ut[xt].toArray(_t,vt)}return _t}function Mi(ut,ft){if(ut.length!==ft.length)return!1;for(let pt=0,mt=ut.length;pt<mt;pt++)if(ut[pt]!==ft[pt])return!1;return!0}function Si(ut,ft){for(let pt=0,mt=ft.length;pt<mt;pt++)ut[pt]=ft[pt]}function Ha(ut,ft){let pt=Wh[ft];if(pt===void 0)pt=new Int32Array(ft),Wh[ft]=pt;for(let mt=0;mt!==ft;++mt)pt[mt]=ut.allocateTextureUnit();return pt}function Jm(ut,ft){let pt=this.cache;if(pt[0]===ft)return;ut.uniform1f(this.addr,ft),pt[0]=ft}function $m(ut,ft){let pt=this.cache;if(ft.x!==void 0){if(pt[0]!==ft.x||pt[1]!==ft.y)ut.uniform2f(this.addr,ft.x,ft.y),pt[0]=ft.x,pt[1]=ft.y}else{if(Mi(pt,ft))return;ut.uniform2fv(this.addr,ft),Si(pt,ft)}}function Km(ut,ft){let pt=this.cache;if(ft.x!==void 0){if(pt[0]!==ft.x||pt[1]!==ft.y||pt[2]!==ft.z)ut.uniform3f(this.addr,ft.x,ft.y,ft.z),pt[0]=ft.x,pt[1]=ft.y,pt[2]=ft.z}else if(ft.r!==void 0){if(pt[0]!==ft.r||pt[1]!==ft.g||pt[2]!==ft.b)ut.uniform3f(this.addr,ft.r,ft.g,ft.b),pt[0]=ft.r,pt[1]=ft.g,pt[2]=ft.b}else{if(Mi(pt,ft))return;ut.uniform3fv(this.addr,ft),Si(pt,ft)}}function Qm(ut,ft){let pt=this.cache;if(ft.x!==void 0){if(pt[0]!==ft.x||pt[1]!==ft.y||pt[2]!==ft.z||pt[3]!==ft.w)ut.uniform4f(this.addr,ft.x,ft.y,ft.z,ft.w),pt[0]=ft.x,pt[1]=ft.y,pt[2]=ft.z,pt[3]=ft.w}else{if(Mi(pt,ft))return;ut.uniform4fv(this.addr,ft),Si(pt,ft)}}function jm(ut,ft){let pt=this.cache,mt=ft.elements;if(mt===void 0){if(Mi(pt,ft))return;ut.uniformMatrix2fv(this.addr,!1,ft),Si(pt,ft)}else{if(Mi(pt,mt))return;Yh.set(mt),ut.uniformMatrix2fv(this.addr,!1,Yh),Si(pt,mt)}}function tg(ut,ft){let pt=this.cache,mt=ft.elements;if(mt===void 0){if(Mi(pt,ft))return;ut.uniformMatrix3fv(this.addr,!1,ft),Si(pt,ft)}else{if(Mi(pt,mt))return;qh.set(mt),ut.uniformMatrix3fv(this.addr,!1,qh),Si(pt,mt)}}function eg(ut,ft){let pt=this.cache,mt=ft.elements;if(mt===void 0){if(Mi(pt,ft))return;ut.uniformMatrix4fv(this.addr,!1,ft),Si(pt,ft)}else{if(Mi(pt,mt))return;Xh.set(mt),ut.uniformMatrix4fv(this.addr,!1,Xh),Si(pt,mt)}}function ng(ut,ft){let pt=this.cache;if(pt[0]===ft)return;ut.uniform1i(this.addr,ft),pt[0]=ft}function ig(ut,ft){let pt=this.cache;if(ft.x!==void 0){if(pt[0]!==ft.x||pt[1]!==ft.y)ut.uniform2i(this.addr,ft.x,ft.y),pt[0]=ft.x,pt[1]=ft.y}else{if(Mi(pt,ft))return;ut.uniform2iv(this.addr,ft),Si(pt,ft)}}function sg(ut,ft){let pt=this.cache;if(ft.x!==void 0){if(pt[0]!==ft.x||pt[1]!==ft.y||pt[2]!==ft.z)ut.uniform3i(this.addr,ft.x,ft.y,ft.z),pt[0]=ft.x,pt[1]=ft.y,pt[2]=ft.z}else{if(Mi(pt,ft))return;ut.uniform3iv(this.addr,ft),Si(pt,ft)}}function rg(ut,ft){let pt=this.cache;if(ft.x!==void 0){if(pt[0]!==ft.x||pt[1]!==ft.y||pt[2]!==ft.z||pt[3]!==ft.w)ut.uniform4i(this.addr,ft.x,ft.y,ft.z,ft.w),pt[0]=ft.x,pt[1]=ft.y,pt[2]=ft.z,pt[3]=ft.w}else{if(Mi(pt,ft))return;ut.uniform4iv(this.addr,ft),Si(pt,ft)}}function ag(ut,ft){let pt=this.cache;if(pt[0]===ft)return;ut.uniform1ui(this.addr,ft),pt[0]=ft}function og(ut,ft){let pt=this.cache;if(ft.x!==void 0){if(pt[0]!==ft.x||pt[1]!==ft.y)ut.uniform2ui(this.addr,ft.x,ft.y),pt[0]=ft.x,pt[1]=ft.y}else{if(Mi(pt,ft))return;ut.uniform2uiv(this.addr,ft),Si(pt,ft)}}function lg(ut,ft){let pt=this.cache;if(ft.x!==void 0){if(pt[0]!==ft.x||pt[1]!==ft.y||pt[2]!==ft.z)ut.uniform3ui(this.addr,ft.x,ft.y,ft.z),pt[0]=ft.x,pt[1]=ft.y,pt[2]=ft.z}else{if(Mi(pt,ft))return;ut.uniform3uiv(this.addr,ft),Si(pt,ft)}}function cg(ut,ft){let pt=this.cache;if(ft.x!==void 0){if(pt[0]!==ft.x||pt[1]!==ft.y||pt[2]!==ft.z||pt[3]!==ft.w)ut.uniform4ui(this.addr,ft.x,ft.y,ft.z,ft.w),pt[0]=ft.x,pt[1]=ft.y,pt[2]=ft.z,pt[3]=ft.w}else{if(Mi(pt,ft))return;ut.uniform4uiv(this.addr,ft),Si(pt,ft)}}function hg(ut,ft,pt){let mt=this.cache,gt=pt.allocateTextureUnit();if(mt[0]!==gt)ut.uniform1i(this.addr,gt),mt[0]=gt;let _t;if(this.type===ut.SAMPLER_2D_SHADOW)Gh.compareFunction=Qo,_t=Gh;else _t=au;pt.setTexture2D(ft||_t,gt)}function ug(ut,ft,pt){let mt=this.cache,gt=pt.allocateTextureUnit();if(mt[0]!==gt)ut.uniform1i(this.addr,gt),mt[0]=gt;pt.setTexture3D(ft||lu,gt)}function dg(ut,ft,pt){let mt=this.cache,gt=pt.allocateTextureUnit();if(mt[0]!==gt)ut.uniform1i(this.addr,gt),mt[0]=gt;pt.setTextureCube(ft||cu,gt)}function fg(ut,ft,pt){let mt=this.cache,gt=pt.allocateTextureUnit();if(mt[0]!==gt)ut.uniform1i(this.addr,gt),mt[0]=gt;pt.setTexture2DArray(ft||ou,gt)}function pg(ut){switch(ut){case 5126:return Jm;case 35664:return $m;case 35665:return Km;case 35666:return Qm;case 35674:return jm;case 35675:return tg;case 35676:return eg;case 5124:case 35670:return ng;case 35667:case 35671:return ig;case 35668:case 35672:return sg;case 35669:case 35673:return rg;case 5125:return ag;case 36294:return og;case 36295:return lg;case 36296:return cg;case 35678:case 36198:case 36298:case 36306:case 35682:return hg;case 35679:case 36299:case 36307:return ug;case 35680:case 36300:case 36308:case 36293:return dg;case 36289:case 36303:case 36311:case 36292:return fg}}function mg(ut,ft){ut.uniform1fv(this.addr,ft)}function gg(ut,ft){let pt=lr(ft,this.size,2);ut.uniform2fv(this.addr,pt)}function _g(ut,ft){let pt=lr(ft,this.size,3);ut.uniform3fv(this.addr,pt)}function xg(ut,ft){let pt=lr(ft,this.size,4);ut.uniform4fv(this.addr,pt)}function vg(ut,ft){let pt=lr(ft,this.size,4);ut.uniformMatrix2fv(this.addr,!1,pt)}function yg(ut,ft){let pt=lr(ft,this.size,9);ut.uniformMatrix3fv(this.addr,!1,pt)}function Mg(ut,ft){let pt=lr(ft,this.size,16);ut.uniformMatrix4fv(this.addr,!1,pt)}function Sg(ut,ft){ut.uniform1iv(this.addr,ft)}function bg(ut,ft){ut.uniform2iv(this.addr,ft)}function Eg(ut,ft){ut.uniform3iv(this.addr,ft)}function Tg(ut,ft){ut.uniform4iv(this.addr,ft)}function Ag(ut,ft){ut.uniform1uiv(this.addr,ft)}function wg(ut,ft){ut.uniform2uiv(this.addr,ft)}function Rg(ut,ft){ut.uniform3uiv(this.addr,ft)}function Cg(ut,ft){ut.uniform4uiv(this.addr,ft)}function Ig(ut,ft,pt){let mt=this.cache,gt=ft.length,_t=Ha(pt,gt);if(!Mi(mt,_t))ut.uniform1iv(this.addr,_t),Si(mt,_t);for(let xt=0;xt!==gt;++xt)pt.setTexture2D(ft[xt]||au,_t[xt])}function Pg(ut,ft,pt){let mt=this.cache,gt=ft.length,_t=Ha(pt,gt);if(!Mi(mt,_t))ut.uniform1iv(this.addr,_t),Si(mt,_t);for(let xt=0;xt!==gt;++xt)pt.setTexture3D(ft[xt]||lu,_t[xt])}function Lg(ut,ft,pt){let mt=this.cache,gt=ft.length,_t=Ha(pt,gt);if(!Mi(mt,_t))ut.uniform1iv(this.addr,_t),Si(mt,_t);for(let xt=0;xt!==gt;++xt)pt.setTextureCube(ft[xt]||cu,_t[xt])}function Dg(ut,ft,pt){let mt=this.cache,gt=ft.length,_t=Ha(pt,gt);if(!Mi(mt,_t))ut.uniform1iv(this.addr,_t),Si(mt,_t);for(let xt=0;xt!==gt;++xt)pt.setTexture2DArray(ft[xt]||ou,_t[xt])}function Ug(ut){switch(ut){case 5126:return mg;case 35664:return gg;case 35665:return _g;case 35666:return xg;case 35674:return vg;case 35675:return yg;case 35676:return Mg;case 5124:case 35670:return Sg;case 35667:case 35671:return bg;case 35668:case 35672:return Eg;case 35669:case 35673:return Tg;case 5125:return Ag;case 36294:return wg;case 36295:return Rg;case 36296:return Cg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ig;case 35679:case 36299:case 36307:return Pg;case 35680:case 36300:case 36308:case 36293:return Lg;case 36289:case 36303:case 36311:case 36292:return Dg}}class hu{constructor(ut,ft,pt){this.id=ut,this.addr=pt,this.cache=[],this.type=ft.type,this.setValue=pg(ft.type)}}class uu{constructor(ut,ft,pt){this.id=ut,this.addr=pt,this.cache=[],this.type=ft.type,this.size=ft.size,this.setValue=Ug(ft.type)}}class du{constructor(ut){this.id=ut,this.seq=[],this.map={}}setValue(ut,ft,pt){let mt=this.seq;for(let gt=0,_t=mt.length;gt!==_t;++gt){let xt=mt[gt];xt.setValue(ut,ft[xt.id],pt)}}}var Ll=/(\w+)(\])?(\[|\.)?/g;function Zh(ut,ft){ut.seq.push(ft),ut.map[ft.id]=ft}function Ng(ut,ft,pt){let mt=ut.name,gt=mt.length;Ll.lastIndex=0;while(!0){let _t=Ll.exec(mt),xt=Ll.lastIndex,vt=_t[1],yt=_t[2]==="]",Mt=_t[3];if(yt)vt=vt|0;if(Mt===void 0||Mt==="["&&xt+2===gt){Zh(pt,Mt===void 0?new hu(vt,ut,ft):new uu(vt,ut,ft));break}else{let bt=pt.map[vt];if(bt===void 0)bt=new du(vt),Zh(pt,bt);pt=bt}}}class Or{constructor(ut,ft){this.seq=[],this.map={};let pt=ut.getProgramParameter(ft,ut.ACTIVE_UNIFORMS);for(let mt=0;mt<pt;++mt){let gt=ut.getActiveUniform(ft,mt),_t=ut.getUniformLocation(ft,gt.name);Ng(gt,_t,this)}}setValue(ut,ft,pt,mt){let gt=this.map[ft];if(gt!==void 0)gt.setValue(ut,pt,mt)}setOptional(ut,ft,pt){let mt=ft[pt];if(mt!==void 0)this.setValue(ut,pt,mt)}static upload(ut,ft,pt,mt){for(let gt=0,_t=ft.length;gt!==_t;++gt){let xt=ft[gt],vt=pt[xt.id];if(vt.needsUpdate!==!1)xt.setValue(ut,vt.value,mt)}}static seqWithValue(ut,ft){let pt=[];for(let mt=0,gt=ut.length;mt!==gt;++mt){let _t=ut[mt];if(_t.id in ft)pt.push(_t)}return pt}}function Jh(ut,ft,pt){let mt=ut.createShader(ft);return ut.shaderSource(mt,pt),ut.compileShader(mt),mt}var Fg=37297,Og=0;function Bg(ut,ft){let pt=ut.split(`
`),mt=[],gt=Math.max(ft-6,0),_t=Math.min(ft+6,pt.length);for(let xt=gt;xt<_t;xt++){let vt=xt+1;mt.push(`${vt===ft?">":" "} ${vt}: ${pt[xt]}`)}return mt.join(`
`)}var $h=new Kn;function zg(ut){o._getMatrix($h,o.workingColorSpace,ut);let ft=`mat3( ${$h.elements.map((pt)=>pt.toFixed(4))} )`;switch(o.getTransfer(ut)){case Ko:return[ft,"LinearTransferOETF"];case fi:return[ft,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",ut),[ft,"LinearTransferOETF"]}}function Kh(ut,ft,pt){let mt=ut.getShaderParameter(ft,ut.COMPILE_STATUS),_t=(ut.getShaderInfoLog(ft)||"").trim();if(mt&&_t==="")return"";let xt=/ERROR: 0:(\d+)/.exec(_t);if(xt){let vt=parseInt(xt[1]);return pt.toUpperCase()+`

`+_t+`

`+Bg(ut.getShaderSource(ft),vt)}else return _t}function kg(ut,ft){let pt=zg(ft);return[`vec4 ${ut}( vec4 value ) {`,`	return ${pt[1]}( vec4( value.rgb * ${pt[0]}, value.a ) );`,"}"].join(`
`)}function Hg(ut,ft){let pt;switch(ft){case eh:pt="Linear";break;case nh:pt="Reinhard";break;case ih:pt="Cineon";break;case We:pt="ACESFilmic";break;case rh:pt="AgX";break;case ah:pt="Neutral";break;case sh:pt="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",ft),pt="Linear"}return"vec3 "+ut+"( vec3 color ) { return "+pt+"ToneMapping( color ); }"}var ka=new e;function Gg(){o.getLuminanceCoefficients(ka);let ut=ka.x.toFixed(4),ft=ka.y.toFixed(4),pt=ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${ut}, ${ft}, ${pt} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Vg(ut){return[ut.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",ut.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fr).join(`
`)}function Wg(ut){let ft=[];for(let pt in ut){let mt=ut[pt];if(mt===!1)continue;ft.push("#define "+pt+" "+mt)}return ft.join(`
`)}function Xg(ut,ft){let pt={},mt=ut.getProgramParameter(ft,ut.ACTIVE_ATTRIBUTES);for(let gt=0;gt<mt;gt++){let _t=ut.getActiveAttrib(ft,gt),xt=_t.name,vt=1;if(_t.type===ut.FLOAT_MAT2)vt=2;if(_t.type===ut.FLOAT_MAT3)vt=3;if(_t.type===ut.FLOAT_MAT4)vt=4;pt[xt]={type:_t.type,location:ut.getAttribLocation(ft,xt),locationSize:vt}}return pt}function Fr(ut){return ut!==""}function Qh(ut,ft){let pt=ft.numSpotLightShadows+ft.numSpotLightMaps-ft.numSpotLightShadowsWithMaps;return ut.replace(/NUM_DIR_LIGHTS/g,ft.numDirLights).replace(/NUM_SPOT_LIGHTS/g,ft.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,ft.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,pt).replace(/NUM_RECT_AREA_LIGHTS/g,ft.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,ft.numPointLights).replace(/NUM_HEMI_LIGHTS/g,ft.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,ft.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,ft.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,ft.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,ft.numPointLightShadows)}function jh(ut,ft){return ut.replace(/NUM_CLIPPING_PLANES/g,ft.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,ft.numClippingPlanes-ft.numClipIntersection)}var qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dl(ut){return ut.replace(qg,Zg)}var Yg=new Map;function Zg(ut,ft){let pt=ti[ft];if(pt===void 0){let mt=Yg.get(ft);if(mt!==void 0)pt=ti[mt],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',ft,mt);else throw Error("Can not resolve #include <"+ft+">")}return Dl(pt)}var Jg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tu(ut){return ut.replace(Jg,$g)}function $g(ut,ft,pt,mt){let gt="";for(let _t=parseInt(ft);_t<parseInt(pt);_t++)gt+=mt.replace(/\[\s*i\s*\]/g,"[ "+_t+" ]").replace(/UNROLLED_LOOP_INDEX/g,_t);return gt}function eu(ut){let ft=`precision ${ut.precision} float;
	precision ${ut.precision} int;
	precision ${ut.precision} sampler2D;
	precision ${ut.precision} samplerCube;
	precision ${ut.precision} sampler3D;
	precision ${ut.precision} sampler2DArray;
	precision ${ut.precision} sampler2DShadow;
	precision ${ut.precision} samplerCubeShadow;
	precision ${ut.precision} sampler2DArrayShadow;
	precision ${ut.precision} isampler2D;
	precision ${ut.precision} isampler3D;
	precision ${ut.precision} isamplerCube;
	precision ${ut.precision} isampler2DArray;
	precision ${ut.precision} usampler2D;
	precision ${ut.precision} usampler3D;
	precision ${ut.precision} usamplerCube;
	precision ${ut.precision} usampler2DArray;
	`;if(ut.precision==="highp")ft+=`
#define HIGH_PRECISION`;else if(ut.precision==="mediump")ft+=`
#define MEDIUM_PRECISION`;else if(ut.precision==="lowp")ft+=`
#define LOW_PRECISION`;return ft}function Kg(ut){let ft="SHADOWMAP_TYPE_BASIC";if(ut.shadowMapType===wo)ft="SHADOWMAP_TYPE_PCF";else if(ut.shadowMapType===Pc)ft="SHADOWMAP_TYPE_PCF_SOFT";else if(ut.shadowMapType===$i)ft="SHADOWMAP_TYPE_VSM";return ft}function Qg(ut){let ft="ENVMAP_TYPE_CUBE";if(ut.envMap)switch(ut.envMapMode){case nr:case Cs:ft="ENVMAP_TYPE_CUBE";break;case Rr:ft="ENVMAP_TYPE_CUBE_UV";break}return ft}function jg(ut){let ft="ENVMAP_MODE_REFLECTION";if(ut.envMap)switch(ut.envMapMode){case Cs:ft="ENVMAP_MODE_REFRACTION";break}return ft}function t_(ut){let ft="ENVMAP_BLENDING_NONE";if(ut.envMap)switch(ut.combine){case Qc:ft="ENVMAP_BLENDING_MULTIPLY";break;case jc:ft="ENVMAP_BLENDING_MIX";break;case th:ft="ENVMAP_BLENDING_ADD";break}return ft}function e_(ut){let ft=ut.envMapCubeUVHeight;if(ft===null)return null;let pt=Math.log2(ft)-2,mt=1/ft;return{texelWidth:1/(3*Math.max(Math.pow(2,pt),112)),texelHeight:mt,maxMip:pt}}function n_(ut,ft,pt,mt){let gt=ut.getContext(),{defines:_t,vertexShader:xt,fragmentShader:vt}=pt,yt=Kg(pt),Mt=Qg(pt),St=jg(pt),bt=t_(pt),Et=e_(pt),At=Vg(pt),Ct=Wg(_t),It=gt.createProgram(),Tt,wt,Bt=pt.glslVersion?"#version "+pt.glslVersion+`
`:"";if(pt.isRawShaderMaterial){if(Tt=["#define SHADER_TYPE "+pt.shaderType,"#define SHADER_NAME "+pt.shaderName,Ct].filter(Fr).join(`
`),Tt.length>0)Tt+=`
`;if(wt=["#define SHADER_TYPE "+pt.shaderType,"#define SHADER_NAME "+pt.shaderName,Ct].filter(Fr).join(`
`),wt.length>0)wt+=`
`}else Tt=[eu(pt),"#define SHADER_TYPE "+pt.shaderType,"#define SHADER_NAME "+pt.shaderName,Ct,pt.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",pt.batching?"#define USE_BATCHING":"",pt.batchingColor?"#define USE_BATCHING_COLOR":"",pt.instancing?"#define USE_INSTANCING":"",pt.instancingColor?"#define USE_INSTANCING_COLOR":"",pt.instancingMorph?"#define USE_INSTANCING_MORPH":"",pt.useFog&&pt.fog?"#define USE_FOG":"",pt.useFog&&pt.fogExp2?"#define FOG_EXP2":"",pt.map?"#define USE_MAP":"",pt.envMap?"#define USE_ENVMAP":"",pt.envMap?"#define "+St:"",pt.lightMap?"#define USE_LIGHTMAP":"",pt.aoMap?"#define USE_AOMAP":"",pt.bumpMap?"#define USE_BUMPMAP":"",pt.normalMap?"#define USE_NORMALMAP":"",pt.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",pt.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",pt.displacementMap?"#define USE_DISPLACEMENTMAP":"",pt.emissiveMap?"#define USE_EMISSIVEMAP":"",pt.anisotropy?"#define USE_ANISOTROPY":"",pt.anisotropyMap?"#define USE_ANISOTROPYMAP":"",pt.clearcoatMap?"#define USE_CLEARCOATMAP":"",pt.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",pt.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",pt.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",pt.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",pt.specularMap?"#define USE_SPECULARMAP":"",pt.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",pt.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",pt.roughnessMap?"#define USE_ROUGHNESSMAP":"",pt.metalnessMap?"#define USE_METALNESSMAP":"",pt.alphaMap?"#define USE_ALPHAMAP":"",pt.alphaHash?"#define USE_ALPHAHASH":"",pt.transmission?"#define USE_TRANSMISSION":"",pt.transmissionMap?"#define USE_TRANSMISSIONMAP":"",pt.thicknessMap?"#define USE_THICKNESSMAP":"",pt.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",pt.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",pt.mapUv?"#define MAP_UV "+pt.mapUv:"",pt.alphaMapUv?"#define ALPHAMAP_UV "+pt.alphaMapUv:"",pt.lightMapUv?"#define LIGHTMAP_UV "+pt.lightMapUv:"",pt.aoMapUv?"#define AOMAP_UV "+pt.aoMapUv:"",pt.emissiveMapUv?"#define EMISSIVEMAP_UV "+pt.emissiveMapUv:"",pt.bumpMapUv?"#define BUMPMAP_UV "+pt.bumpMapUv:"",pt.normalMapUv?"#define NORMALMAP_UV "+pt.normalMapUv:"",pt.displacementMapUv?"#define DISPLACEMENTMAP_UV "+pt.displacementMapUv:"",pt.metalnessMapUv?"#define METALNESSMAP_UV "+pt.metalnessMapUv:"",pt.roughnessMapUv?"#define ROUGHNESSMAP_UV "+pt.roughnessMapUv:"",pt.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+pt.anisotropyMapUv:"",pt.clearcoatMapUv?"#define CLEARCOATMAP_UV "+pt.clearcoatMapUv:"",pt.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+pt.clearcoatNormalMapUv:"",pt.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+pt.clearcoatRoughnessMapUv:"",pt.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+pt.iridescenceMapUv:"",pt.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+pt.iridescenceThicknessMapUv:"",pt.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+pt.sheenColorMapUv:"",pt.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+pt.sheenRoughnessMapUv:"",pt.specularMapUv?"#define SPECULARMAP_UV "+pt.specularMapUv:"",pt.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+pt.specularColorMapUv:"",pt.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+pt.specularIntensityMapUv:"",pt.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+pt.transmissionMapUv:"",pt.thicknessMapUv?"#define THICKNESSMAP_UV "+pt.thicknessMapUv:"",pt.vertexTangents&&pt.flatShading===!1?"#define USE_TANGENT":"",pt.vertexColors?"#define USE_COLOR":"",pt.vertexAlphas?"#define USE_COLOR_ALPHA":"",pt.vertexUv1s?"#define USE_UV1":"",pt.vertexUv2s?"#define USE_UV2":"",pt.vertexUv3s?"#define USE_UV3":"",pt.pointsUvs?"#define USE_POINTS_UV":"",pt.flatShading?"#define FLAT_SHADED":"",pt.skinning?"#define USE_SKINNING":"",pt.morphTargets?"#define USE_MORPHTARGETS":"",pt.morphNormals&&pt.flatShading===!1?"#define USE_MORPHNORMALS":"",pt.morphColors?"#define USE_MORPHCOLORS":"",pt.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+pt.morphTextureStride:"",pt.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+pt.morphTargetsCount:"",pt.doubleSided?"#define DOUBLE_SIDED":"",pt.flipSided?"#define FLIP_SIDED":"",pt.shadowMapEnabled?"#define USE_SHADOWMAP":"",pt.shadowMapEnabled?"#define "+yt:"",pt.sizeAttenuation?"#define USE_SIZEATTENUATION":"",pt.numLightProbes>0?"#define USE_LIGHT_PROBES":"",pt.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",pt.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Fr).join(`
`),wt=[eu(pt),"#define SHADER_TYPE "+pt.shaderType,"#define SHADER_NAME "+pt.shaderName,Ct,pt.useFog&&pt.fog?"#define USE_FOG":"",pt.useFog&&pt.fogExp2?"#define FOG_EXP2":"",pt.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",pt.map?"#define USE_MAP":"",pt.matcap?"#define USE_MATCAP":"",pt.envMap?"#define USE_ENVMAP":"",pt.envMap?"#define "+Mt:"",pt.envMap?"#define "+St:"",pt.envMap?"#define "+bt:"",Et?"#define CUBEUV_TEXEL_WIDTH "+Et.texelWidth:"",Et?"#define CUBEUV_TEXEL_HEIGHT "+Et.texelHeight:"",Et?"#define CUBEUV_MAX_MIP "+Et.maxMip+".0":"",pt.lightMap?"#define USE_LIGHTMAP":"",pt.aoMap?"#define USE_AOMAP":"",pt.bumpMap?"#define USE_BUMPMAP":"",pt.normalMap?"#define USE_NORMALMAP":"",pt.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",pt.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",pt.emissiveMap?"#define USE_EMISSIVEMAP":"",pt.anisotropy?"#define USE_ANISOTROPY":"",pt.anisotropyMap?"#define USE_ANISOTROPYMAP":"",pt.clearcoat?"#define USE_CLEARCOAT":"",pt.clearcoatMap?"#define USE_CLEARCOATMAP":"",pt.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",pt.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",pt.dispersion?"#define USE_DISPERSION":"",pt.iridescence?"#define USE_IRIDESCENCE":"",pt.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",pt.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",pt.specularMap?"#define USE_SPECULARMAP":"",pt.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",pt.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",pt.roughnessMap?"#define USE_ROUGHNESSMAP":"",pt.metalnessMap?"#define USE_METALNESSMAP":"",pt.alphaMap?"#define USE_ALPHAMAP":"",pt.alphaTest?"#define USE_ALPHATEST":"",pt.alphaHash?"#define USE_ALPHAHASH":"",pt.sheen?"#define USE_SHEEN":"",pt.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",pt.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",pt.transmission?"#define USE_TRANSMISSION":"",pt.transmissionMap?"#define USE_TRANSMISSIONMAP":"",pt.thicknessMap?"#define USE_THICKNESSMAP":"",pt.vertexTangents&&pt.flatShading===!1?"#define USE_TANGENT":"",pt.vertexColors||pt.instancingColor||pt.batchingColor?"#define USE_COLOR":"",pt.vertexAlphas?"#define USE_COLOR_ALPHA":"",pt.vertexUv1s?"#define USE_UV1":"",pt.vertexUv2s?"#define USE_UV2":"",pt.vertexUv3s?"#define USE_UV3":"",pt.pointsUvs?"#define USE_POINTS_UV":"",pt.gradientMap?"#define USE_GRADIENTMAP":"",pt.flatShading?"#define FLAT_SHADED":"",pt.doubleSided?"#define DOUBLE_SIDED":"",pt.flipSided?"#define FLIP_SIDED":"",pt.shadowMapEnabled?"#define USE_SHADOWMAP":"",pt.shadowMapEnabled?"#define "+yt:"",pt.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",pt.numLightProbes>0?"#define USE_LIGHT_PROBES":"",pt.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",pt.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",pt.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",pt.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",pt.toneMapping!==ls?"#define TONE_MAPPING":"",pt.toneMapping!==ls?ti.tonemapping_pars_fragment:"",pt.toneMapping!==ls?Hg("toneMapping",pt.toneMapping):"",pt.dithering?"#define DITHERING":"",pt.opaque?"#define OPAQUE":"",ti.colorspace_pars_fragment,kg("linearToOutputTexel",pt.outputColorSpace),Gg(),pt.useDepthPacking?"#define DEPTH_PACKING "+pt.depthPacking:"",`
`].filter(Fr).join(`
`);if(xt=Dl(xt),xt=Qh(xt,pt),xt=jh(xt,pt),vt=Dl(vt),vt=Qh(vt,pt),vt=jh(vt,pt),xt=tu(xt),vt=tu(vt),pt.isRawShaderMaterial!==!0)Bt=`#version 300 es
`,Tt=[At,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+Tt,wt=["#define varying in",pt.glslVersion===jo?"":"layout(location = 0) out highp vec4 pc_fragColor;",pt.glslVersion===jo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+wt;let Lt=Bt+Tt+xt,Ft=Bt+wt+vt,Vt=Jh(gt,gt.VERTEX_SHADER,Lt),zt=Jh(gt,gt.FRAGMENT_SHADER,Ft);if(gt.attachShader(It,Vt),gt.attachShader(It,zt),pt.index0AttributeName!==void 0)gt.bindAttribLocation(It,0,pt.index0AttributeName);else if(pt.morphTargets===!0)gt.bindAttribLocation(It,0,"position");gt.linkProgram(It);function Ht(kt){if(ut.debug.checkShaderErrors){let Kt=gt.getProgramInfoLog(It)||"",jt=gt.getShaderInfoLog(Vt)||"",Zt=gt.getShaderInfoLog(zt)||"",on=Kt.trim(),tn=jt.trim(),dn=Zt.trim(),Qt=!0,Sn=!0;if(gt.getProgramParameter(It,gt.LINK_STATUS)===!1)if(Qt=!1,typeof ut.debug.onShaderError==="function")ut.debug.onShaderError(gt,It,Vt,zt);else{let bn=Kh(gt,Vt,"vertex"),kn=Kh(gt,zt,"fragment");console.error("THREE.WebGLProgram: Shader Error "+gt.getError()+" - VALIDATE_STATUS "+gt.getProgramParameter(It,gt.VALIDATE_STATUS)+`

Material Name: `+kt.name+`
Material Type: `+kt.type+`

Program Info Log: `+on+`
`+bn+`
`+kn)}else if(on!=="")console.warn("THREE.WebGLProgram: Program Info Log:",on);else if(tn===""||dn==="")Sn=!1;if(Sn)kt.diagnostics={runnable:Qt,programLog:on,vertexShader:{log:tn,prefix:Tt},fragmentShader:{log:dn,prefix:wt}}}gt.deleteShader(Vt),gt.deleteShader(zt),$t=new Or(gt,It),Ut=Xg(gt,It)}let $t;this.getUniforms=function(){if($t===void 0)Ht(this);return $t};let Ut;this.getAttributes=function(){if(Ut===void 0)Ht(this);return Ut};let Dt=pt.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(Dt===!1)Dt=gt.getProgramParameter(It,Fg);return Dt},this.destroy=function(){mt.releaseStatesOfProgram(this),gt.deleteProgram(It),this.program=void 0},this.type=pt.shaderType,this.name=pt.shaderName,this.id=Og++,this.cacheKey=ft,this.usedTimes=1,this.program=It,this.vertexShader=Vt,this.fragmentShader=zt,this}var i_=0;class fu{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(ut){let{vertexShader:ft,fragmentShader:pt}=ut,mt=this._getShaderStage(ft),gt=this._getShaderStage(pt),_t=this._getShaderCacheForMaterial(ut);if(_t.has(mt)===!1)_t.add(mt),mt.usedTimes++;if(_t.has(gt)===!1)_t.add(gt),gt.usedTimes++;return this}remove(ut){let ft=this.materialCache.get(ut);for(let pt of ft)if(pt.usedTimes--,pt.usedTimes===0)this.shaderCache.delete(pt.code);return this.materialCache.delete(ut),this}getVertexShaderID(ut){return this._getShaderStage(ut.vertexShader).id}getFragmentShaderID(ut){return this._getShaderStage(ut.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(ut){let ft=this.materialCache,pt=ft.get(ut);if(pt===void 0)pt=new Set,ft.set(ut,pt);return pt}_getShaderStage(ut){let ft=this.shaderCache,pt=ft.get(ut);if(pt===void 0)pt=new pu(ut),ft.set(ut,pt);return pt}}class pu{constructor(ut){this.id=i_++,this.code=ut,this.usedTimes=0}}function s_(ut,ft,pt,mt,gt,_t,xt){let vt=new Lr,yt=new fu,Mt=new Set,St=[],{logarithmicDepthBuffer:bt,vertexTextures:Et,precision:At}=gt,Ct={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function It(Ut){if(Mt.add(Ut),Ut===0)return"uv";return`uv${Ut}`}function Tt(Ut,Dt,kt,Kt,jt){let Zt=Kt.fog,on=jt.geometry,tn=Ut.isMeshStandardMaterial?Kt.environment:null,dn=(Ut.isMeshStandardMaterial?pt:ft).get(Ut.envMap||tn),Qt=!!dn&&dn.mapping===Rr?dn.image.height:null,Sn=Ct[Ut.type];if(Ut.precision!==null){if(At=gt.getMaxPrecision(Ut.precision),At!==Ut.precision)console.warn("THREE.WebGLProgram.getParameters:",Ut.precision,"not supported, using",At,"instead.")}let bn=on.morphAttributes.position||on.morphAttributes.normal||on.morphAttributes.color,kn=bn!==void 0?bn.length:0,Zn=0;if(on.morphAttributes.position!==void 0)Zn=1;if(on.morphAttributes.normal!==void 0)Zn=2;if(on.morphAttributes.color!==void 0)Zn=3;let di,ii,rn,En;if(Sn){let li=Qi[Sn];di=li.vertexShader,ii=li.fragmentShader}else di=Ut.vertexShader,ii=Ut.fragmentShader,yt.update(Ut),rn=yt.getVertexShaderID(Ut),En=yt.getFragmentShaderID(Ut);let vn=ut.getRenderTarget(),Pn=ut.state.buffers.depth.getReversed(),Gn=jt.isInstancedMesh===!0,Xn=jt.isBatchedMesh===!0,oi=!!Ut.map,Ot=!!Ut.matcap,hn=!!dn,ln=!!Ut.aoMap,an=!!Ut.lightMap,sn=!!Ut.bumpMap,yn=!!Ut.normalMap,_n=!!Ut.displacementMap,pn=!!Ut.emissiveMap,Jn=!!Ut.metalnessMap,$n=!!Ut.roughnessMap,Qn=Ut.anisotropy>0,Nt=Ut.clearcoat>0,Rt=Ut.dispersion>0,Wt=Ut.iridescence>0,nn=Ut.sheen>0,un=Ut.transmission>0,en=Qn&&!!Ut.anisotropyMap,In=Nt&&!!Ut.clearcoatMap,xn=Nt&&!!Ut.clearcoatNormalMap,Un=Nt&&!!Ut.clearcoatRoughnessMap,Vn=Wt&&!!Ut.iridescenceMap,gn=Wt&&!!Ut.iridescenceThicknessMap,Rn=nn&&!!Ut.sheenColorMap,On=nn&&!!Ut.sheenRoughnessMap,Bn=!!Ut.specularMap,Cn=!!Ut.specularColorMap,ei=!!Ut.specularIntensityMap,Gt=un&&!!Ut.transmissionMap,An=un&&!!Ut.thicknessMap,Mn=!!Ut.gradientMap,Dn=!!Ut.alphaMap,fn=Ut.alphaTest>0,cn=!!Ut.alphaHash,Fn=!!Ut.extensions,Yn=ls;if(Ut.toneMapped){if(vn===null||vn.isXRRenderTarget===!0)Yn=ut.toneMapping}let hi={shaderID:Sn,shaderType:Ut.type,shaderName:Ut.name,vertexShader:di,fragmentShader:ii,defines:Ut.defines,customVertexShaderID:rn,customFragmentShaderID:En,isRawShaderMaterial:Ut.isRawShaderMaterial===!0,glslVersion:Ut.glslVersion,precision:At,batching:Xn,batchingColor:Xn&&jt._colorsTexture!==null,instancing:Gn,instancingColor:Gn&&jt.instanceColor!==null,instancingMorph:Gn&&jt.morphTexture!==null,supportsVertexTextures:Et,outputColorSpace:vn===null?ut.outputColorSpace:vn.isXRRenderTarget===!0?vn.texture.colorSpace:m,alphaToCoverage:!!Ut.alphaToCoverage,map:oi,matcap:Ot,envMap:hn,envMapMode:hn&&dn.mapping,envMapCubeUVHeight:Qt,aoMap:ln,lightMap:an,bumpMap:sn,normalMap:yn,displacementMap:Et&&_n,emissiveMap:pn,normalMapObjectSpace:yn&&Ut.normalMapType===dh,normalMapTangentSpace:yn&&Ut.normalMapType===uh,metalnessMap:Jn,roughnessMap:$n,anisotropy:Qn,anisotropyMap:en,clearcoat:Nt,clearcoatMap:In,clearcoatNormalMap:xn,clearcoatRoughnessMap:Un,dispersion:Rt,iridescence:Wt,iridescenceMap:Vn,iridescenceThicknessMap:gn,sheen:nn,sheenColorMap:Rn,sheenRoughnessMap:On,specularMap:Bn,specularColorMap:Cn,specularIntensityMap:ei,transmission:un,transmissionMap:Gt,thicknessMap:An,gradientMap:Mn,opaque:Ut.transparent===!1&&Ut.blending===Ar&&Ut.alphaToCoverage===!1,alphaMap:Dn,alphaTest:fn,alphaHash:cn,combine:Ut.combine,mapUv:oi&&It(Ut.map.channel),aoMapUv:ln&&It(Ut.aoMap.channel),lightMapUv:an&&It(Ut.lightMap.channel),bumpMapUv:sn&&It(Ut.bumpMap.channel),normalMapUv:yn&&It(Ut.normalMap.channel),displacementMapUv:_n&&It(Ut.displacementMap.channel),emissiveMapUv:pn&&It(Ut.emissiveMap.channel),metalnessMapUv:Jn&&It(Ut.metalnessMap.channel),roughnessMapUv:$n&&It(Ut.roughnessMap.channel),anisotropyMapUv:en&&It(Ut.anisotropyMap.channel),clearcoatMapUv:In&&It(Ut.clearcoatMap.channel),clearcoatNormalMapUv:xn&&It(Ut.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Un&&It(Ut.clearcoatRoughnessMap.channel),iridescenceMapUv:Vn&&It(Ut.iridescenceMap.channel),iridescenceThicknessMapUv:gn&&It(Ut.iridescenceThicknessMap.channel),sheenColorMapUv:Rn&&It(Ut.sheenColorMap.channel),sheenRoughnessMapUv:On&&It(Ut.sheenRoughnessMap.channel),specularMapUv:Bn&&It(Ut.specularMap.channel),specularColorMapUv:Cn&&It(Ut.specularColorMap.channel),specularIntensityMapUv:ei&&It(Ut.specularIntensityMap.channel),transmissionMapUv:Gt&&It(Ut.transmissionMap.channel),thicknessMapUv:An&&It(Ut.thicknessMap.channel),alphaMapUv:Dn&&It(Ut.alphaMap.channel),vertexTangents:!!on.attributes.tangent&&(yn||Qn),vertexColors:Ut.vertexColors,vertexAlphas:Ut.vertexColors===!0&&!!on.attributes.color&&on.attributes.color.itemSize===4,pointsUvs:jt.isPoints===!0&&!!on.attributes.uv&&(oi||Dn),fog:!!Zt,useFog:Ut.fog===!0,fogExp2:!!Zt&&Zt.isFogExp2,flatShading:Ut.flatShading===!0&&Ut.wireframe===!1,sizeAttenuation:Ut.sizeAttenuation===!0,logarithmicDepthBuffer:bt,reversedDepthBuffer:Pn,skinning:jt.isSkinnedMesh===!0,morphTargets:on.morphAttributes.position!==void 0,morphNormals:on.morphAttributes.normal!==void 0,morphColors:on.morphAttributes.color!==void 0,morphTargetsCount:kn,morphTextureStride:Zn,numDirLights:Dt.directional.length,numPointLights:Dt.point.length,numSpotLights:Dt.spot.length,numSpotLightMaps:Dt.spotLightMap.length,numRectAreaLights:Dt.rectArea.length,numHemiLights:Dt.hemi.length,numDirLightShadows:Dt.directionalShadowMap.length,numPointLightShadows:Dt.pointShadowMap.length,numSpotLightShadows:Dt.spotShadowMap.length,numSpotLightShadowsWithMaps:Dt.numSpotLightShadowsWithMaps,numLightProbes:Dt.numLightProbes,numClippingPlanes:xt.numPlanes,numClipIntersection:xt.numIntersection,dithering:Ut.dithering,shadowMapEnabled:ut.shadowMap.enabled&&kt.length>0,shadowMapType:ut.shadowMap.type,toneMapping:Yn,decodeVideoTexture:oi&&Ut.map.isVideoTexture===!0&&o.getTransfer(Ut.map.colorSpace)===fi,decodeVideoTextureEmissive:pn&&Ut.emissiveMap.isVideoTexture===!0&&o.getTransfer(Ut.emissiveMap.colorSpace)===fi,premultipliedAlpha:Ut.premultipliedAlpha,doubleSided:Ut.side===h,flipSided:Ut.side===Ui,useDepthPacking:Ut.depthPacking>=0,depthPacking:Ut.depthPacking||0,index0AttributeName:Ut.index0AttributeName,extensionClipCullDistance:Fn&&Ut.extensions.clipCullDistance===!0&&mt.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fn&&Ut.extensions.multiDraw===!0||Xn)&&mt.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:mt.has("KHR_parallel_shader_compile"),customProgramCacheKey:Ut.customProgramCacheKey()};return hi.vertexUv1s=Mt.has(1),hi.vertexUv2s=Mt.has(2),hi.vertexUv3s=Mt.has(3),Mt.clear(),hi}function wt(Ut){let Dt=[];if(Ut.shaderID)Dt.push(Ut.shaderID);else Dt.push(Ut.customVertexShaderID),Dt.push(Ut.customFragmentShaderID);if(Ut.defines!==void 0)for(let kt in Ut.defines)Dt.push(kt),Dt.push(Ut.defines[kt]);if(Ut.isRawShaderMaterial===!1)Bt(Dt,Ut),Lt(Dt,Ut),Dt.push(ut.outputColorSpace);return Dt.push(Ut.customProgramCacheKey),Dt.join()}function Bt(Ut,Dt){Ut.push(Dt.precision),Ut.push(Dt.outputColorSpace),Ut.push(Dt.envMapMode),Ut.push(Dt.envMapCubeUVHeight),Ut.push(Dt.mapUv),Ut.push(Dt.alphaMapUv),Ut.push(Dt.lightMapUv),Ut.push(Dt.aoMapUv),Ut.push(Dt.bumpMapUv),Ut.push(Dt.normalMapUv),Ut.push(Dt.displacementMapUv),Ut.push(Dt.emissiveMapUv),Ut.push(Dt.metalnessMapUv),Ut.push(Dt.roughnessMapUv),Ut.push(Dt.anisotropyMapUv),Ut.push(Dt.clearcoatMapUv),Ut.push(Dt.clearcoatNormalMapUv),Ut.push(Dt.clearcoatRoughnessMapUv),Ut.push(Dt.iridescenceMapUv),Ut.push(Dt.iridescenceThicknessMapUv),Ut.push(Dt.sheenColorMapUv),Ut.push(Dt.sheenRoughnessMapUv),Ut.push(Dt.specularMapUv),Ut.push(Dt.specularColorMapUv),Ut.push(Dt.specularIntensityMapUv),Ut.push(Dt.transmissionMapUv),Ut.push(Dt.thicknessMapUv),Ut.push(Dt.combine),Ut.push(Dt.fogExp2),Ut.push(Dt.sizeAttenuation),Ut.push(Dt.morphTargetsCount),Ut.push(Dt.morphAttributeCount),Ut.push(Dt.numDirLights),Ut.push(Dt.numPointLights),Ut.push(Dt.numSpotLights),Ut.push(Dt.numSpotLightMaps),Ut.push(Dt.numHemiLights),Ut.push(Dt.numRectAreaLights),Ut.push(Dt.numDirLightShadows),Ut.push(Dt.numPointLightShadows),Ut.push(Dt.numSpotLightShadows),Ut.push(Dt.numSpotLightShadowsWithMaps),Ut.push(Dt.numLightProbes),Ut.push(Dt.shadowMapType),Ut.push(Dt.toneMapping),Ut.push(Dt.numClippingPlanes),Ut.push(Dt.numClipIntersection),Ut.push(Dt.depthPacking)}function Lt(Ut,Dt){if(vt.disableAll(),Dt.supportsVertexTextures)vt.enable(0);if(Dt.instancing)vt.enable(1);if(Dt.instancingColor)vt.enable(2);if(Dt.instancingMorph)vt.enable(3);if(Dt.matcap)vt.enable(4);if(Dt.envMap)vt.enable(5);if(Dt.normalMapObjectSpace)vt.enable(6);if(Dt.normalMapTangentSpace)vt.enable(7);if(Dt.clearcoat)vt.enable(8);if(Dt.iridescence)vt.enable(9);if(Dt.alphaTest)vt.enable(10);if(Dt.vertexColors)vt.enable(11);if(Dt.vertexAlphas)vt.enable(12);if(Dt.vertexUv1s)vt.enable(13);if(Dt.vertexUv2s)vt.enable(14);if(Dt.vertexUv3s)vt.enable(15);if(Dt.vertexTangents)vt.enable(16);if(Dt.anisotropy)vt.enable(17);if(Dt.alphaHash)vt.enable(18);if(Dt.batching)vt.enable(19);if(Dt.dispersion)vt.enable(20);if(Dt.batchingColor)vt.enable(21);if(Dt.gradientMap)vt.enable(22);if(Ut.push(vt.mask),vt.disableAll(),Dt.fog)vt.enable(0);if(Dt.useFog)vt.enable(1);if(Dt.flatShading)vt.enable(2);if(Dt.logarithmicDepthBuffer)vt.enable(3);if(Dt.reversedDepthBuffer)vt.enable(4);if(Dt.skinning)vt.enable(5);if(Dt.morphTargets)vt.enable(6);if(Dt.morphNormals)vt.enable(7);if(Dt.morphColors)vt.enable(8);if(Dt.premultipliedAlpha)vt.enable(9);if(Dt.shadowMapEnabled)vt.enable(10);if(Dt.doubleSided)vt.enable(11);if(Dt.flipSided)vt.enable(12);if(Dt.useDepthPacking)vt.enable(13);if(Dt.dithering)vt.enable(14);if(Dt.transmission)vt.enable(15);if(Dt.sheen)vt.enable(16);if(Dt.opaque)vt.enable(17);if(Dt.pointsUvs)vt.enable(18);if(Dt.decodeVideoTexture)vt.enable(19);if(Dt.decodeVideoTextureEmissive)vt.enable(20);if(Dt.alphaToCoverage)vt.enable(21);Ut.push(vt.mask)}function Ft(Ut){let Dt=Ct[Ut.type],kt;if(Dt){let Kt=Qi[Dt];kt=bh.clone(Kt.uniforms)}else kt=Ut.uniforms;return kt}function Vt(Ut,Dt){let kt;for(let Kt=0,jt=St.length;Kt<jt;Kt++){let Zt=St[Kt];if(Zt.cacheKey===Dt){kt=Zt,++kt.usedTimes;break}}if(kt===void 0)kt=new n_(ut,Dt,Ut,_t),St.push(kt);return kt}function zt(Ut){if(--Ut.usedTimes===0){let Dt=St.indexOf(Ut);St[Dt]=St[St.length-1],St.pop(),Ut.destroy()}}function Ht(Ut){yt.remove(Ut)}function $t(){yt.dispose()}return{getParameters:Tt,getProgramCacheKey:wt,getUniforms:Ft,acquireProgram:Vt,releaseProgram:zt,releaseShaderCache:Ht,programs:St,dispose:$t}}function r_(){let ut=new WeakMap;function ft(xt){return ut.has(xt)}function pt(xt){let vt=ut.get(xt);if(vt===void 0)vt={},ut.set(xt,vt);return vt}function mt(xt){ut.delete(xt)}function gt(xt,vt,yt){ut.get(xt)[vt]=yt}function _t(){ut=new WeakMap}return{has:ft,get:pt,remove:mt,update:gt,dispose:_t}}function a_(ut,ft){if(ut.groupOrder!==ft.groupOrder)return ut.groupOrder-ft.groupOrder;else if(ut.renderOrder!==ft.renderOrder)return ut.renderOrder-ft.renderOrder;else if(ut.material.id!==ft.material.id)return ut.material.id-ft.material.id;else if(ut.z!==ft.z)return ut.z-ft.z;else return ut.id-ft.id}function nu(ut,ft){if(ut.groupOrder!==ft.groupOrder)return ut.groupOrder-ft.groupOrder;else if(ut.renderOrder!==ft.renderOrder)return ut.renderOrder-ft.renderOrder;else if(ut.z!==ft.z)return ft.z-ut.z;else return ut.id-ft.id}function iu(){let ut=[],ft=0,pt=[],mt=[],gt=[];function _t(){ft=0,pt.length=0,mt.length=0,gt.length=0}function xt(bt,Et,At,Ct,It,Tt){let wt=ut[ft];if(wt===void 0)wt={id:bt.id,object:bt,geometry:Et,material:At,groupOrder:Ct,renderOrder:bt.renderOrder,z:It,group:Tt},ut[ft]=wt;else wt.id=bt.id,wt.object=bt,wt.geometry=Et,wt.material=At,wt.groupOrder=Ct,wt.renderOrder=bt.renderOrder,wt.z=It,wt.group=Tt;return ft++,wt}function vt(bt,Et,At,Ct,It,Tt){let wt=xt(bt,Et,At,Ct,It,Tt);if(At.transmission>0)mt.push(wt);else if(At.transparent===!0)gt.push(wt);else pt.push(wt)}function yt(bt,Et,At,Ct,It,Tt){let wt=xt(bt,Et,At,Ct,It,Tt);if(At.transmission>0)mt.unshift(wt);else if(At.transparent===!0)gt.unshift(wt);else pt.unshift(wt)}function Mt(bt,Et){if(pt.length>1)pt.sort(bt||a_);if(mt.length>1)mt.sort(Et||nu);if(gt.length>1)gt.sort(Et||nu)}function St(){for(let bt=ft,Et=ut.length;bt<Et;bt++){let At=ut[bt];if(At.id===null)break;At.id=null,At.object=null,At.geometry=null,At.material=null,At.group=null}}return{opaque:pt,transmissive:mt,transparent:gt,init:_t,push:vt,unshift:yt,finish:St,sort:Mt}}function o_(){let ut=new WeakMap;function ft(mt,gt){let _t=ut.get(mt),xt;if(_t===void 0)xt=new iu,ut.set(mt,[xt]);else if(gt>=_t.length)xt=new iu,_t.push(xt);else xt=_t[gt];return xt}function pt(){ut=new WeakMap}return{get:ft,dispose:pt}}function l_(){let ut={};return{get:function(ft){if(ut[ft.id]!==void 0)return ut[ft.id];let pt;switch(ft.type){case"DirectionalLight":pt={direction:new e,color:new i};break;case"SpotLight":pt={position:new e,direction:new e,color:new i,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":pt={position:new e,color:new i,distance:0,decay:0};break;case"HemisphereLight":pt={direction:new e,skyColor:new i,groundColor:new i};break;case"RectAreaLight":pt={color:new i,position:new e,halfWidth:new e,halfHeight:new e};break}return ut[ft.id]=pt,pt}}}function c_(){let ut={};return{get:function(ft){if(ut[ft.id]!==void 0)return ut[ft.id];let pt;switch(ft.type){case"DirectionalLight":pt={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new t};break;case"SpotLight":pt={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new t};break;case"PointLight":pt={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new t,shadowCameraNear:1,shadowCameraFar:1000};break}return ut[ft.id]=pt,pt}}}var h_=0;function u_(ut,ft){return(ft.castShadow?2:0)-(ut.castShadow?2:0)+(ft.map?1:0)-(ut.map?1:0)}function d_(ut){let ft=new l_,pt=c_(),mt={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let Mt=0;Mt<9;Mt++)mt.probe.push(new e);let gt=new e,_t=new s,xt=new s;function vt(Mt){let St=0,bt=0,Et=0;for(let Ut=0;Ut<9;Ut++)mt.probe[Ut].set(0,0,0);let At=0,Ct=0,It=0,Tt=0,wt=0,Bt=0,Lt=0,Ft=0,Vt=0,zt=0,Ht=0;Mt.sort(u_);for(let Ut=0,Dt=Mt.length;Ut<Dt;Ut++){let kt=Mt[Ut],{color:Kt,intensity:jt,distance:Zt}=kt,on=kt.shadow&&kt.shadow.map?kt.shadow.map.texture:null;if(kt.isAmbientLight)St+=Kt.r*jt,bt+=Kt.g*jt,Et+=Kt.b*jt;else if(kt.isLightProbe){for(let tn=0;tn<9;tn++)mt.probe[tn].addScaledVector(kt.sh.coefficients[tn],jt);Ht++}else if(kt.isDirectionalLight){let tn=ft.get(kt);if(tn.color.copy(kt.color).multiplyScalar(kt.intensity),kt.castShadow){let dn=kt.shadow,Qt=pt.get(kt);Qt.shadowIntensity=dn.intensity,Qt.shadowBias=dn.bias,Qt.shadowNormalBias=dn.normalBias,Qt.shadowRadius=dn.radius,Qt.shadowMapSize=dn.mapSize,mt.directionalShadow[At]=Qt,mt.directionalShadowMap[At]=on,mt.directionalShadowMatrix[At]=kt.shadow.matrix,Bt++}mt.directional[At]=tn,At++}else if(kt.isSpotLight){let tn=ft.get(kt);tn.position.setFromMatrixPosition(kt.matrixWorld),tn.color.copy(Kt).multiplyScalar(jt),tn.distance=Zt,tn.coneCos=Math.cos(kt.angle),tn.penumbraCos=Math.cos(kt.angle*(1-kt.penumbra)),tn.decay=kt.decay,mt.spot[It]=tn;let dn=kt.shadow;if(kt.map){if(mt.spotLightMap[Vt]=kt.map,Vt++,dn.updateMatrices(kt),kt.castShadow)zt++}if(mt.spotLightMatrix[It]=dn.matrix,kt.castShadow){let Qt=pt.get(kt);Qt.shadowIntensity=dn.intensity,Qt.shadowBias=dn.bias,Qt.shadowNormalBias=dn.normalBias,Qt.shadowRadius=dn.radius,Qt.shadowMapSize=dn.mapSize,mt.spotShadow[It]=Qt,mt.spotShadowMap[It]=on,Ft++}It++}else if(kt.isRectAreaLight){let tn=ft.get(kt);tn.color.copy(Kt).multiplyScalar(jt),tn.halfWidth.set(kt.width*0.5,0,0),tn.halfHeight.set(0,kt.height*0.5,0),mt.rectArea[Tt]=tn,Tt++}else if(kt.isPointLight){let tn=ft.get(kt);if(tn.color.copy(kt.color).multiplyScalar(kt.intensity),tn.distance=kt.distance,tn.decay=kt.decay,kt.castShadow){let dn=kt.shadow,Qt=pt.get(kt);Qt.shadowIntensity=dn.intensity,Qt.shadowBias=dn.bias,Qt.shadowNormalBias=dn.normalBias,Qt.shadowRadius=dn.radius,Qt.shadowMapSize=dn.mapSize,Qt.shadowCameraNear=dn.camera.near,Qt.shadowCameraFar=dn.camera.far,mt.pointShadow[Ct]=Qt,mt.pointShadowMap[Ct]=on,mt.pointShadowMatrix[Ct]=kt.shadow.matrix,Lt++}mt.point[Ct]=tn,Ct++}else if(kt.isHemisphereLight){let tn=ft.get(kt);tn.skyColor.copy(kt.color).multiplyScalar(jt),tn.groundColor.copy(kt.groundColor).multiplyScalar(jt),mt.hemi[wt]=tn,wt++}}if(Tt>0)if(ut.has("OES_texture_float_linear")===!0)mt.rectAreaLTC1=Tn.LTC_FLOAT_1,mt.rectAreaLTC2=Tn.LTC_FLOAT_2;else mt.rectAreaLTC1=Tn.LTC_HALF_1,mt.rectAreaLTC2=Tn.LTC_HALF_2;mt.ambient[0]=St,mt.ambient[1]=bt,mt.ambient[2]=Et;let $t=mt.hash;if($t.directionalLength!==At||$t.pointLength!==Ct||$t.spotLength!==It||$t.rectAreaLength!==Tt||$t.hemiLength!==wt||$t.numDirectionalShadows!==Bt||$t.numPointShadows!==Lt||$t.numSpotShadows!==Ft||$t.numSpotMaps!==Vt||$t.numLightProbes!==Ht)mt.directional.length=At,mt.spot.length=It,mt.rectArea.length=Tt,mt.point.length=Ct,mt.hemi.length=wt,mt.directionalShadow.length=Bt,mt.directionalShadowMap.length=Bt,mt.pointShadow.length=Lt,mt.pointShadowMap.length=Lt,mt.spotShadow.length=Ft,mt.spotShadowMap.length=Ft,mt.directionalShadowMatrix.length=Bt,mt.pointShadowMatrix.length=Lt,mt.spotLightMatrix.length=Ft+Vt-zt,mt.spotLightMap.length=Vt,mt.numSpotLightShadowsWithMaps=zt,mt.numLightProbes=Ht,$t.directionalLength=At,$t.pointLength=Ct,$t.spotLength=It,$t.rectAreaLength=Tt,$t.hemiLength=wt,$t.numDirectionalShadows=Bt,$t.numPointShadows=Lt,$t.numSpotShadows=Ft,$t.numSpotMaps=Vt,$t.numLightProbes=Ht,mt.version=h_++}function yt(Mt,St){let bt=0,Et=0,At=0,Ct=0,It=0,Tt=St.matrixWorldInverse;for(let wt=0,Bt=Mt.length;wt<Bt;wt++){let Lt=Mt[wt];if(Lt.isDirectionalLight){let Ft=mt.directional[bt];Ft.direction.setFromMatrixPosition(Lt.matrixWorld),gt.setFromMatrixPosition(Lt.target.matrixWorld),Ft.direction.sub(gt),Ft.direction.transformDirection(Tt),bt++}else if(Lt.isSpotLight){let Ft=mt.spot[At];Ft.position.setFromMatrixPosition(Lt.matrixWorld),Ft.position.applyMatrix4(Tt),Ft.direction.setFromMatrixPosition(Lt.matrixWorld),gt.setFromMatrixPosition(Lt.target.matrixWorld),Ft.direction.sub(gt),Ft.direction.transformDirection(Tt),At++}else if(Lt.isRectAreaLight){let Ft=mt.rectArea[Ct];Ft.position.setFromMatrixPosition(Lt.matrixWorld),Ft.position.applyMatrix4(Tt),xt.identity(),_t.copy(Lt.matrixWorld),_t.premultiply(Tt),xt.extractRotation(_t),Ft.halfWidth.set(Lt.width*0.5,0,0),Ft.halfHeight.set(0,Lt.height*0.5,0),Ft.halfWidth.applyMatrix4(xt),Ft.halfHeight.applyMatrix4(xt),Ct++}else if(Lt.isPointLight){let Ft=mt.point[Et];Ft.position.setFromMatrixPosition(Lt.matrixWorld),Ft.position.applyMatrix4(Tt),Et++}else if(Lt.isHemisphereLight){let Ft=mt.hemi[It];Ft.direction.setFromMatrixPosition(Lt.matrixWorld),Ft.direction.transformDirection(Tt),It++}}}return{setup:vt,setupView:yt,state:mt}}function su(ut){let ft=new d_(ut),pt=[],mt=[];function gt(St){Mt.camera=St,pt.length=0,mt.length=0}function _t(St){pt.push(St)}function xt(St){mt.push(St)}function vt(){ft.setup(pt)}function yt(St){ft.setupView(pt,St)}let Mt={lightsArray:pt,shadowsArray:mt,camera:null,lights:ft,transmissionRenderTarget:{}};return{init:gt,state:Mt,setupLights:vt,setupLightsView:yt,pushLight:_t,pushShadow:xt}}function f_(ut){let ft=new WeakMap;function pt(gt,_t=0){let xt=ft.get(gt),vt;if(xt===void 0)vt=new su(ut),ft.set(gt,[vt]);else if(_t>=xt.length)vt=new su(ut),xt.push(vt);else vt=xt[_t];return vt}function mt(){ft=new WeakMap}return{get:pt,dispose:mt}}var p_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m_=`uniform sampler2D shadow_pass;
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
}`;function g_(ut,ft,pt){let mt=new Ur,gt=new t,_t=new t,xt=new ri,vt=new ml({depthPacking:hh}),yt=new gl,Mt={},St=pt.maxTextureSize,bt={[Q]:Ui,[Ui]:Q,[h]:h},Et=new Ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new t},radius:{value:4}},vertexShader:p_,fragmentShader:m_}),At=Et.clone();At.defines.HORIZONTAL_PASS=1;let Ct=new g;Ct.setAttribute("position",new f(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let It=new n(Ct,Et),Tt=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wo;let wt=this.type;this.render=function(zt,Ht,$t){if(Tt.enabled===!1)return;if(Tt.autoUpdate===!1&&Tt.needsUpdate===!1)return;if(zt.length===0)return;let Ut=ut.getRenderTarget(),Dt=ut.getActiveCubeFace(),kt=ut.getActiveMipmapLevel(),Kt=ut.state;if(Kt.setBlending(gs),Kt.buffers.depth.getReversed()===!0)Kt.buffers.color.setClear(0,0,0,0);else Kt.buffers.color.setClear(1,1,1,1);Kt.buffers.depth.setTest(!0),Kt.setScissorTest(!1);let jt=wt!==$i&&this.type===$i,Zt=wt===$i&&this.type!==$i;for(let on=0,tn=zt.length;on<tn;on++){let dn=zt[on],Qt=dn.shadow;if(Qt===void 0){console.warn("THREE.WebGLShadowMap:",dn,"has no shadow.");continue}if(Qt.autoUpdate===!1&&Qt.needsUpdate===!1)continue;gt.copy(Qt.mapSize);let Sn=Qt.getFrameExtents();if(gt.multiply(Sn),_t.copy(Qt.mapSize),gt.x>St||gt.y>St){if(gt.x>St)_t.x=Math.floor(St/Sn.x),gt.x=_t.x*Sn.x,Qt.mapSize.x=_t.x;if(gt.y>St)_t.y=Math.floor(St/Sn.y),gt.y=_t.y*Sn.y,Qt.mapSize.y=_t.y}if(Qt.map===null||jt===!0||Zt===!0){let kn=this.type!==$i?{minFilter:M,magFilter:M}:{};if(Qt.map!==null)Qt.map.dispose();Qt.map=new cs(gt.x,gt.y,kn),Qt.map.texture.name=dn.name+".shadowMap",Qt.camera.updateProjectionMatrix()}ut.setRenderTarget(Qt.map),ut.clear();let bn=Qt.getViewportCount();for(let kn=0;kn<bn;kn++){let Zn=Qt.getViewport(kn);xt.set(_t.x*Zn.x,_t.y*Zn.y,_t.x*Zn.z,_t.y*Zn.w),Kt.viewport(xt),Qt.updateMatrices(dn,kn),mt=Qt.getFrustum(),Ft(Ht,$t,Qt.camera,dn,this.type)}if(Qt.isPointLightShadow!==!0&&this.type===$i)Bt(Qt,$t);Qt.needsUpdate=!1}wt=this.type,Tt.needsUpdate=!1,ut.setRenderTarget(Ut,Dt,kt)};function Bt(zt,Ht){let $t=ft.update(It);if(Et.defines.VSM_SAMPLES!==zt.blurSamples)Et.defines.VSM_SAMPLES=zt.blurSamples,At.defines.VSM_SAMPLES=zt.blurSamples,Et.needsUpdate=!0,At.needsUpdate=!0;if(zt.mapPass===null)zt.mapPass=new cs(gt.x,gt.y);Et.uniforms.shadow_pass.value=zt.map.texture,Et.uniforms.resolution.value=zt.mapSize,Et.uniforms.radius.value=zt.radius,ut.setRenderTarget(zt.mapPass),ut.clear(),ut.renderBufferDirect(Ht,null,$t,Et,It,null),At.uniforms.shadow_pass.value=zt.mapPass.texture,At.uniforms.resolution.value=zt.mapSize,At.uniforms.radius.value=zt.radius,ut.setRenderTarget(zt.map),ut.clear(),ut.renderBufferDirect(Ht,null,$t,At,It,null)}function Lt(zt,Ht,$t,Ut){let Dt=null,kt=$t.isPointLight===!0?zt.customDistanceMaterial:zt.customDepthMaterial;if(kt!==void 0)Dt=kt;else if(Dt=$t.isPointLight===!0?yt:vt,ut.localClippingEnabled&&Ht.clipShadows===!0&&Array.isArray(Ht.clippingPlanes)&&Ht.clippingPlanes.length!==0||Ht.displacementMap&&Ht.displacementScale!==0||Ht.alphaMap&&Ht.alphaTest>0||Ht.map&&Ht.alphaTest>0||Ht.alphaToCoverage===!0){let Kt=Dt.uuid,jt=Ht.uuid,Zt=Mt[Kt];if(Zt===void 0)Zt={},Mt[Kt]=Zt;let on=Zt[jt];if(on===void 0)on=Dt.clone(),Zt[jt]=on,Ht.addEventListener("dispose",Vt);Dt=on}if(Dt.visible=Ht.visible,Dt.wireframe=Ht.wireframe,Ut===$i)Dt.side=Ht.shadowSide!==null?Ht.shadowSide:Ht.side;else Dt.side=Ht.shadowSide!==null?Ht.shadowSide:bt[Ht.side];if(Dt.alphaMap=Ht.alphaMap,Dt.alphaTest=Ht.alphaToCoverage===!0?0.5:Ht.alphaTest,Dt.map=Ht.map,Dt.clipShadows=Ht.clipShadows,Dt.clippingPlanes=Ht.clippingPlanes,Dt.clipIntersection=Ht.clipIntersection,Dt.displacementMap=Ht.displacementMap,Dt.displacementScale=Ht.displacementScale,Dt.displacementBias=Ht.displacementBias,Dt.wireframeLinewidth=Ht.wireframeLinewidth,Dt.linewidth=Ht.linewidth,$t.isPointLight===!0&&Dt.isMeshDistanceMaterial===!0){let Kt=ut.properties.get(Dt);Kt.light=$t}return Dt}function Ft(zt,Ht,$t,Ut,Dt){if(zt.visible===!1)return;if(zt.layers.test(Ht.layers)&&(zt.isMesh||zt.isLine||zt.isPoints)){if((zt.castShadow||zt.receiveShadow&&Dt===$i)&&(!zt.frustumCulled||mt.intersectsObject(zt))){zt.modelViewMatrix.multiplyMatrices($t.matrixWorldInverse,zt.matrixWorld);let jt=ft.update(zt),Zt=zt.material;if(Array.isArray(Zt)){let on=jt.groups;for(let tn=0,dn=on.length;tn<dn;tn++){let Qt=on[tn],Sn=Zt[Qt.materialIndex];if(Sn&&Sn.visible){let bn=Lt(zt,Sn,Ut,Dt);zt.onBeforeShadow(ut,zt,Ht,$t,jt,bn,Qt),ut.renderBufferDirect($t,null,jt,bn,zt,Qt),zt.onAfterShadow(ut,zt,Ht,$t,jt,bn,Qt)}}}else if(Zt.visible){let on=Lt(zt,Zt,Ut,Dt);zt.onBeforeShadow(ut,zt,Ht,$t,jt,on,null),ut.renderBufferDirect($t,null,jt,on,zt,null),zt.onAfterShadow(ut,zt,Ht,$t,jt,on,null)}}}let Kt=zt.children;for(let jt=0,Zt=Kt.length;jt<Zt;jt++)Ft(Kt[jt],Ht,$t,Ut,Dt)}function Vt(zt){zt.target.removeEventListener("dispose",Vt);for(let $t in Mt){let Ut=Mt[$t],Dt=zt.target.uuid;if(Dt in Ut)Ut[Dt].dispose(),delete Ut[Dt]}}}var __={[ga]:_a,[xa]:Ma,[va]:Sa,[wr]:ya,[_a]:ga,[Ma]:xa,[Sa]:va,[ya]:wr};function x_(ut,ft){function pt(){let Gt=!1,An=new ri,Mn=null,Dn=new ri(0,0,0,0);return{setMask:function(fn){if(Mn!==fn&&!Gt)ut.colorMask(fn,fn,fn,fn),Mn=fn},setLocked:function(fn){Gt=fn},setClear:function(fn,cn,Fn,Yn,hi){if(hi===!0)fn*=Yn,cn*=Yn,Fn*=Yn;if(An.set(fn,cn,Fn,Yn),Dn.equals(An)===!1)ut.clearColor(fn,cn,Fn,Yn),Dn.copy(An)},reset:function(){Gt=!1,Mn=null,Dn.set(-1,0,0,0)}}}function mt(){let Gt=!1,An=!1,Mn=null,Dn=null,fn=null;return{setReversed:function(cn){if(An!==cn){let Fn=ft.get("EXT_clip_control");if(cn)Fn.clipControlEXT(Fn.LOWER_LEFT_EXT,Fn.ZERO_TO_ONE_EXT);else Fn.clipControlEXT(Fn.LOWER_LEFT_EXT,Fn.NEGATIVE_ONE_TO_ONE_EXT);An=cn;let Yn=fn;fn=null,this.setClear(Yn)}},getReversed:function(){return An},setTest:function(cn){if(cn)vn(ut.DEPTH_TEST);else Pn(ut.DEPTH_TEST)},setMask:function(cn){if(Mn!==cn&&!Gt)ut.depthMask(cn),Mn=cn},setFunc:function(cn){if(An)cn=__[cn];if(Dn!==cn){switch(cn){case ga:ut.depthFunc(ut.NEVER);break;case _a:ut.depthFunc(ut.ALWAYS);break;case xa:ut.depthFunc(ut.LESS);break;case wr:ut.depthFunc(ut.LEQUAL);break;case va:ut.depthFunc(ut.EQUAL);break;case ya:ut.depthFunc(ut.GEQUAL);break;case Ma:ut.depthFunc(ut.GREATER);break;case Sa:ut.depthFunc(ut.NOTEQUAL);break;default:ut.depthFunc(ut.LEQUAL)}Dn=cn}},setLocked:function(cn){Gt=cn},setClear:function(cn){if(fn!==cn){if(An)cn=1-cn;ut.clearDepth(cn),fn=cn}},reset:function(){Gt=!1,Mn=null,Dn=null,fn=null,An=!1}}}function gt(){let Gt=!1,An=null,Mn=null,Dn=null,fn=null,cn=null,Fn=null,Yn=null,hi=null;return{setTest:function(li){if(!Gt)if(li)vn(ut.STENCIL_TEST);else Pn(ut.STENCIL_TEST)},setMask:function(li){if(An!==li&&!Gt)ut.stencilMask(li),An=li},setFunc:function(li,Yi,Zi){if(Mn!==li||Dn!==Yi||fn!==Zi)ut.stencilFunc(li,Yi,Zi),Mn=li,Dn=Yi,fn=Zi},setOp:function(li,Yi,Zi){if(cn!==li||Fn!==Yi||Yn!==Zi)ut.stencilOp(li,Yi,Zi),cn=li,Fn=Yi,Yn=Zi},setLocked:function(li){Gt=li},setClear:function(li){if(hi!==li)ut.clearStencil(li),hi=li},reset:function(){Gt=!1,An=null,Mn=null,Dn=null,fn=null,cn=null,Fn=null,Yn=null,hi=null}}}let _t=new pt,xt=new mt,vt=new gt,yt=new WeakMap,Mt=new WeakMap,St={},bt={},Et=new WeakMap,At=[],Ct=null,It=!1,Tt=null,wt=null,Bt=null,Lt=null,Ft=null,Vt=null,zt=null,Ht=new i(0,0,0),$t=0,Ut=!1,Dt=null,kt=null,Kt=null,jt=null,Zt=null,on=ut.getParameter(ut.MAX_COMBINED_TEXTURE_IMAGE_UNITS),tn=!1,dn=0,Qt=ut.getParameter(ut.VERSION);if(Qt.indexOf("WebGL")!==-1)dn=parseFloat(/^WebGL (\d)/.exec(Qt)[1]),tn=dn>=1;else if(Qt.indexOf("OpenGL ES")!==-1)dn=parseFloat(/^OpenGL ES (\d)/.exec(Qt)[1]),tn=dn>=2;let Sn=null,bn={},kn=ut.getParameter(ut.SCISSOR_BOX),Zn=ut.getParameter(ut.VIEWPORT),di=new ri().fromArray(kn),ii=new ri().fromArray(Zn);function rn(Gt,An,Mn,Dn){let fn=new Uint8Array(4),cn=ut.createTexture();ut.bindTexture(Gt,cn),ut.texParameteri(Gt,ut.TEXTURE_MIN_FILTER,ut.NEAREST),ut.texParameteri(Gt,ut.TEXTURE_MAG_FILTER,ut.NEAREST);for(let Fn=0;Fn<Mn;Fn++)if(Gt===ut.TEXTURE_3D||Gt===ut.TEXTURE_2D_ARRAY)ut.texImage3D(An,0,ut.RGBA,1,1,Dn,0,ut.RGBA,ut.UNSIGNED_BYTE,fn);else ut.texImage2D(An+Fn,0,ut.RGBA,1,1,0,ut.RGBA,ut.UNSIGNED_BYTE,fn);return cn}let En={};En[ut.TEXTURE_2D]=rn(ut.TEXTURE_2D,ut.TEXTURE_2D,1),En[ut.TEXTURE_CUBE_MAP]=rn(ut.TEXTURE_CUBE_MAP,ut.TEXTURE_CUBE_MAP_POSITIVE_X,6),En[ut.TEXTURE_2D_ARRAY]=rn(ut.TEXTURE_2D_ARRAY,ut.TEXTURE_2D_ARRAY,1,1),En[ut.TEXTURE_3D]=rn(ut.TEXTURE_3D,ut.TEXTURE_3D,1,1),_t.setClear(0,0,0,1),xt.setClear(1),vt.setClear(0),vn(ut.DEPTH_TEST),xt.setFunc(wr),sn(!1),yn(Ao),vn(ut.CULL_FACE),ln(gs);function vn(Gt){if(St[Gt]!==!0)ut.enable(Gt),St[Gt]=!0}function Pn(Gt){if(St[Gt]!==!1)ut.disable(Gt),St[Gt]=!1}function Gn(Gt,An){if(bt[Gt]!==An){if(ut.bindFramebuffer(Gt,An),bt[Gt]=An,Gt===ut.DRAW_FRAMEBUFFER)bt[ut.FRAMEBUFFER]=An;if(Gt===ut.FRAMEBUFFER)bt[ut.DRAW_FRAMEBUFFER]=An;return!0}return!1}function Xn(Gt,An){let Mn=At,Dn=!1;if(Gt){if(Mn=Et.get(An),Mn===void 0)Mn=[],Et.set(An,Mn);let fn=Gt.textures;if(Mn.length!==fn.length||Mn[0]!==ut.COLOR_ATTACHMENT0){for(let cn=0,Fn=fn.length;cn<Fn;cn++)Mn[cn]=ut.COLOR_ATTACHMENT0+cn;Mn.length=fn.length,Dn=!0}}else if(Mn[0]!==ut.BACK)Mn[0]=ut.BACK,Dn=!0;if(Dn)ut.drawBuffers(Mn)}function oi(Gt){if(Ct!==Gt)return ut.useProgram(Gt),Ct=Gt,!0;return!1}let Ot={[er]:ut.FUNC_ADD,[Dc]:ut.FUNC_SUBTRACT,[Uc]:ut.FUNC_REVERSE_SUBTRACT};Ot[Nc]=ut.MIN,Ot[Fc]=ut.MAX;let hn={[Oc]:ut.ZERO,[Bc]:ut.ONE,[zc]:ut.SRC_COLOR,[Hc]:ut.SRC_ALPHA,[Yc]:ut.SRC_ALPHA_SATURATE,[Xc]:ut.DST_COLOR,[Vc]:ut.DST_ALPHA,[kc]:ut.ONE_MINUS_SRC_COLOR,[Gc]:ut.ONE_MINUS_SRC_ALPHA,[qc]:ut.ONE_MINUS_DST_COLOR,[Wc]:ut.ONE_MINUS_DST_ALPHA,[Zc]:ut.CONSTANT_COLOR,[Jc]:ut.ONE_MINUS_CONSTANT_COLOR,[$c]:ut.CONSTANT_ALPHA,[Kc]:ut.ONE_MINUS_CONSTANT_ALPHA};function ln(Gt,An,Mn,Dn,fn,cn,Fn,Yn,hi,li){if(Gt===gs){if(It===!0)Pn(ut.BLEND),It=!1;return}if(It===!1)vn(ut.BLEND),It=!0;if(Gt!==Lc){if(Gt!==Tt||li!==Ut){if(wt!==er||Ft!==er)ut.blendEquation(ut.FUNC_ADD),wt=er,Ft=er;if(li)switch(Gt){case Ar:ut.blendFuncSeparate(ut.ONE,ut.ONE_MINUS_SRC_ALPHA,ut.ONE,ut.ONE_MINUS_SRC_ALPHA);break;case Ro:ut.blendFunc(ut.ONE,ut.ONE);break;case Co:ut.blendFuncSeparate(ut.ZERO,ut.ONE_MINUS_SRC_COLOR,ut.ZERO,ut.ONE);break;case Io:ut.blendFuncSeparate(ut.DST_COLOR,ut.ONE_MINUS_SRC_ALPHA,ut.ZERO,ut.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Gt);break}else switch(Gt){case Ar:ut.blendFuncSeparate(ut.SRC_ALPHA,ut.ONE_MINUS_SRC_ALPHA,ut.ONE,ut.ONE_MINUS_SRC_ALPHA);break;case Ro:ut.blendFuncSeparate(ut.SRC_ALPHA,ut.ONE,ut.ONE,ut.ONE);break;case Co:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Io:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Gt);break}Bt=null,Lt=null,Vt=null,zt=null,Ht.set(0,0,0),$t=0,Tt=Gt,Ut=li}return}if(fn=fn||An,cn=cn||Mn,Fn=Fn||Dn,An!==wt||fn!==Ft)ut.blendEquationSeparate(Ot[An],Ot[fn]),wt=An,Ft=fn;if(Mn!==Bt||Dn!==Lt||cn!==Vt||Fn!==zt)ut.blendFuncSeparate(hn[Mn],hn[Dn],hn[cn],hn[Fn]),Bt=Mn,Lt=Dn,Vt=cn,zt=Fn;if(Yn.equals(Ht)===!1||hi!==$t)ut.blendColor(Yn.r,Yn.g,Yn.b,hi),Ht.copy(Yn),$t=hi;Tt=Gt,Ut=!1}function an(Gt,An){Gt.side===h?Pn(ut.CULL_FACE):vn(ut.CULL_FACE);let Mn=Gt.side===Ui;if(An)Mn=!Mn;sn(Mn),Gt.blending===Ar&&Gt.transparent===!1?ln(gs):ln(Gt.blending,Gt.blendEquation,Gt.blendSrc,Gt.blendDst,Gt.blendEquationAlpha,Gt.blendSrcAlpha,Gt.blendDstAlpha,Gt.blendColor,Gt.blendAlpha,Gt.premultipliedAlpha),xt.setFunc(Gt.depthFunc),xt.setTest(Gt.depthTest),xt.setMask(Gt.depthWrite),_t.setMask(Gt.colorWrite);let Dn=Gt.stencilWrite;if(vt.setTest(Dn),Dn)vt.setMask(Gt.stencilWriteMask),vt.setFunc(Gt.stencilFunc,Gt.stencilRef,Gt.stencilFuncMask),vt.setOp(Gt.stencilFail,Gt.stencilZFail,Gt.stencilZPass);pn(Gt.polygonOffset,Gt.polygonOffsetFactor,Gt.polygonOffsetUnits),Gt.alphaToCoverage===!0?vn(ut.SAMPLE_ALPHA_TO_COVERAGE):Pn(ut.SAMPLE_ALPHA_TO_COVERAGE)}function sn(Gt){if(Dt!==Gt){if(Gt)ut.frontFace(ut.CW);else ut.frontFace(ut.CCW);Dt=Gt}}function yn(Gt){if(Gt!==Cc){if(vn(ut.CULL_FACE),Gt!==kt)if(Gt===Ao)ut.cullFace(ut.BACK);else if(Gt===Ic)ut.cullFace(ut.FRONT);else ut.cullFace(ut.FRONT_AND_BACK)}else Pn(ut.CULL_FACE);kt=Gt}function _n(Gt){if(Gt!==Kt){if(tn)ut.lineWidth(Gt);Kt=Gt}}function pn(Gt,An,Mn){if(Gt){if(vn(ut.POLYGON_OFFSET_FILL),jt!==An||Zt!==Mn)ut.polygonOffset(An,Mn),jt=An,Zt=Mn}else Pn(ut.POLYGON_OFFSET_FILL)}function Jn(Gt){if(Gt)vn(ut.SCISSOR_TEST);else Pn(ut.SCISSOR_TEST)}function $n(Gt){if(Gt===void 0)Gt=ut.TEXTURE0+on-1;if(Sn!==Gt)ut.activeTexture(Gt),Sn=Gt}function Qn(Gt,An,Mn){if(Mn===void 0)if(Sn===null)Mn=ut.TEXTURE0+on-1;else Mn=Sn;let Dn=bn[Mn];if(Dn===void 0)Dn={type:void 0,texture:void 0},bn[Mn]=Dn;if(Dn.type!==Gt||Dn.texture!==An){if(Sn!==Mn)ut.activeTexture(Mn),Sn=Mn;ut.bindTexture(Gt,An||En[Gt]),Dn.type=Gt,Dn.texture=An}}function Nt(){let Gt=bn[Sn];if(Gt!==void 0&&Gt.type!==void 0)ut.bindTexture(Gt.type,null),Gt.type=void 0,Gt.texture=void 0}function Rt(){try{ut.compressedTexImage2D(...arguments)}catch(Gt){console.error("THREE.WebGLState:",Gt)}}function Wt(){try{ut.compressedTexImage3D(...arguments)}catch(Gt){console.error("THREE.WebGLState:",Gt)}}function nn(){try{ut.texSubImage2D(...arguments)}catch(Gt){console.error("THREE.WebGLState:",Gt)}}function un(){try{ut.texSubImage3D(...arguments)}catch(Gt){console.error("THREE.WebGLState:",Gt)}}function en(){try{ut.compressedTexSubImage2D(...arguments)}catch(Gt){console.error("THREE.WebGLState:",Gt)}}function In(){try{ut.compressedTexSubImage3D(...arguments)}catch(Gt){console.error("THREE.WebGLState:",Gt)}}function xn(){try{ut.texStorage2D(...arguments)}catch(Gt){console.error("THREE.WebGLState:",Gt)}}function Un(){try{ut.texStorage3D(...arguments)}catch(Gt){console.error("THREE.WebGLState:",Gt)}}function Vn(){try{ut.texImage2D(...arguments)}catch(Gt){console.error("THREE.WebGLState:",Gt)}}function gn(){try{ut.texImage3D(...arguments)}catch(Gt){console.error("THREE.WebGLState:",Gt)}}function Rn(Gt){if(di.equals(Gt)===!1)ut.scissor(Gt.x,Gt.y,Gt.z,Gt.w),di.copy(Gt)}function On(Gt){if(ii.equals(Gt)===!1)ut.viewport(Gt.x,Gt.y,Gt.z,Gt.w),ii.copy(Gt)}function Bn(Gt,An){let Mn=Mt.get(An);if(Mn===void 0)Mn=new WeakMap,Mt.set(An,Mn);let Dn=Mn.get(Gt);if(Dn===void 0)Dn=ut.getUniformBlockIndex(An,Gt.name),Mn.set(Gt,Dn)}function Cn(Gt,An){let Dn=Mt.get(An).get(Gt);if(yt.get(An)!==Dn)ut.uniformBlockBinding(An,Dn,Gt.__bindingPointIndex),yt.set(An,Dn)}function ei(){ut.disable(ut.BLEND),ut.disable(ut.CULL_FACE),ut.disable(ut.DEPTH_TEST),ut.disable(ut.POLYGON_OFFSET_FILL),ut.disable(ut.SCISSOR_TEST),ut.disable(ut.STENCIL_TEST),ut.disable(ut.SAMPLE_ALPHA_TO_COVERAGE),ut.blendEquation(ut.FUNC_ADD),ut.blendFunc(ut.ONE,ut.ZERO),ut.blendFuncSeparate(ut.ONE,ut.ZERO,ut.ONE,ut.ZERO),ut.blendColor(0,0,0,0),ut.colorMask(!0,!0,!0,!0),ut.clearColor(0,0,0,0),ut.depthMask(!0),ut.depthFunc(ut.LESS),xt.setReversed(!1),ut.clearDepth(1),ut.stencilMask(4294967295),ut.stencilFunc(ut.ALWAYS,0,4294967295),ut.stencilOp(ut.KEEP,ut.KEEP,ut.KEEP),ut.clearStencil(0),ut.cullFace(ut.BACK),ut.frontFace(ut.CCW),ut.polygonOffset(0,0),ut.activeTexture(ut.TEXTURE0),ut.bindFramebuffer(ut.FRAMEBUFFER,null),ut.bindFramebuffer(ut.DRAW_FRAMEBUFFER,null),ut.bindFramebuffer(ut.READ_FRAMEBUFFER,null),ut.useProgram(null),ut.lineWidth(1),ut.scissor(0,0,ut.canvas.width,ut.canvas.height),ut.viewport(0,0,ut.canvas.width,ut.canvas.height),St={},Sn=null,bn={},bt={},Et=new WeakMap,At=[],Ct=null,It=!1,Tt=null,wt=null,Bt=null,Lt=null,Ft=null,Vt=null,zt=null,Ht=new i(0,0,0),$t=0,Ut=!1,Dt=null,kt=null,Kt=null,jt=null,Zt=null,di.set(0,0,ut.canvas.width,ut.canvas.height),ii.set(0,0,ut.canvas.width,ut.canvas.height),_t.reset(),xt.reset(),vt.reset()}return{buffers:{color:_t,depth:xt,stencil:vt},enable:vn,disable:Pn,bindFramebuffer:Gn,drawBuffers:Xn,useProgram:oi,setBlending:ln,setMaterial:an,setFlipSided:sn,setCullFace:yn,setLineWidth:_n,setPolygonOffset:pn,setScissorTest:Jn,activeTexture:$n,bindTexture:Qn,unbindTexture:Nt,compressedTexImage2D:Rt,compressedTexImage3D:Wt,texImage2D:Vn,texImage3D:gn,updateUBOMapping:Bn,uniformBlockBinding:Cn,texStorage2D:xn,texStorage3D:Un,texSubImage2D:nn,texSubImage3D:un,compressedTexSubImage2D:en,compressedTexSubImage3D:In,scissor:Rn,viewport:On,reset:ei}}function v_(ut,ft,pt,mt,gt,_t,xt){let vt=ft.has("WEBGL_multisampled_render_to_texture")?ft.get("WEBGL_multisampled_render_to_texture"):null,yt=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),Mt=new t,St=new WeakMap,bt,Et=new WeakMap,At=!1;try{At=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(Nt){}function Ct(Nt,Rt){return At?new OffscreenCanvas(Nt,Rt):Qs("canvas")}function It(Nt,Rt,Wt){let nn=1,un=Qn(Nt);if(un.width>Wt||un.height>Wt)nn=Wt/Math.max(un.width,un.height);if(nn<1)if(typeof HTMLImageElement<"u"&&Nt instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Nt instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Nt instanceof ImageBitmap||typeof VideoFrame<"u"&&Nt instanceof VideoFrame){let en=Math.floor(nn*un.width),In=Math.floor(nn*un.height);if(bt===void 0)bt=Ct(en,In);let xn=Rt?Ct(en,In):bt;return xn.width=en,xn.height=In,xn.getContext("2d").drawImage(Nt,0,0,en,In),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+un.width+"x"+un.height+") to ("+en+"x"+In+")."),xn}else{if("data"in Nt)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+un.width+"x"+un.height+").");return Nt}return Nt}function Tt(Nt){return Nt.generateMipmaps}function wt(Nt){ut.generateMipmap(Nt)}function Bt(Nt){if(Nt.isWebGLCubeRenderTarget)return ut.TEXTURE_CUBE_MAP;if(Nt.isWebGL3DRenderTarget)return ut.TEXTURE_3D;if(Nt.isWebGLArrayRenderTarget||Nt.isCompressedArrayTexture)return ut.TEXTURE_2D_ARRAY;return ut.TEXTURE_2D}function Lt(Nt,Rt,Wt,nn,un=!1){if(Nt!==null){if(ut[Nt]!==void 0)return ut[Nt];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Nt+"'")}let en=Rt;if(Rt===ut.RED){if(Wt===ut.FLOAT)en=ut.R32F;if(Wt===ut.HALF_FLOAT)en=ut.R16F;if(Wt===ut.UNSIGNED_BYTE)en=ut.R8}if(Rt===ut.RED_INTEGER){if(Wt===ut.UNSIGNED_BYTE)en=ut.R8UI;if(Wt===ut.UNSIGNED_SHORT)en=ut.R16UI;if(Wt===ut.UNSIGNED_INT)en=ut.R32UI;if(Wt===ut.BYTE)en=ut.R8I;if(Wt===ut.SHORT)en=ut.R16I;if(Wt===ut.INT)en=ut.R32I}if(Rt===ut.RG){if(Wt===ut.FLOAT)en=ut.RG32F;if(Wt===ut.HALF_FLOAT)en=ut.RG16F;if(Wt===ut.UNSIGNED_BYTE)en=ut.RG8}if(Rt===ut.RG_INTEGER){if(Wt===ut.UNSIGNED_BYTE)en=ut.RG8UI;if(Wt===ut.UNSIGNED_SHORT)en=ut.RG16UI;if(Wt===ut.UNSIGNED_INT)en=ut.RG32UI;if(Wt===ut.BYTE)en=ut.RG8I;if(Wt===ut.SHORT)en=ut.RG16I;if(Wt===ut.INT)en=ut.RG32I}if(Rt===ut.RGB_INTEGER){if(Wt===ut.UNSIGNED_BYTE)en=ut.RGB8UI;if(Wt===ut.UNSIGNED_SHORT)en=ut.RGB16UI;if(Wt===ut.UNSIGNED_INT)en=ut.RGB32UI;if(Wt===ut.BYTE)en=ut.RGB8I;if(Wt===ut.SHORT)en=ut.RGB16I;if(Wt===ut.INT)en=ut.RGB32I}if(Rt===ut.RGBA_INTEGER){if(Wt===ut.UNSIGNED_BYTE)en=ut.RGBA8UI;if(Wt===ut.UNSIGNED_SHORT)en=ut.RGBA16UI;if(Wt===ut.UNSIGNED_INT)en=ut.RGBA32UI;if(Wt===ut.BYTE)en=ut.RGBA8I;if(Wt===ut.SHORT)en=ut.RGBA16I;if(Wt===ut.INT)en=ut.RGBA32I}if(Rt===ut.RGB){if(Wt===ut.UNSIGNED_INT_5_9_9_9_REV)en=ut.RGB9_E5;if(Wt===ut.UNSIGNED_INT_10F_11F_11F_REV)en=ut.R11F_G11F_B10F}if(Rt===ut.RGBA){let In=un?Ko:o.getTransfer(nn);if(Wt===ut.FLOAT)en=ut.RGBA32F;if(Wt===ut.HALF_FLOAT)en=ut.RGBA16F;if(Wt===ut.UNSIGNED_BYTE)en=In===fi?ut.SRGB8_ALPHA8:ut.RGBA8;if(Wt===ut.UNSIGNED_SHORT_4_4_4_4)en=ut.RGBA4;if(Wt===ut.UNSIGNED_SHORT_5_5_5_1)en=ut.RGB5_A1}if(en===ut.R16F||en===ut.R32F||en===ut.RG16F||en===ut.RG32F||en===ut.RGBA16F||en===ut.RGBA32F)ft.get("EXT_color_buffer_float");return en}function Ft(Nt,Rt){let Wt;if(Nt){if(Rt===null||Rt===ir||Rt===sr)Wt=ut.DEPTH24_STENCIL8;else if(Rt===v)Wt=ut.DEPTH32F_STENCIL8;else if(Rt===Cr)Wt=ut.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(Rt===null||Rt===ir||Rt===sr)Wt=ut.DEPTH_COMPONENT24;else if(Rt===v)Wt=ut.DEPTH_COMPONENT32F;else if(Rt===Cr)Wt=ut.DEPTH_COMPONENT16;return Wt}function Vt(Nt,Rt){if(Tt(Nt)===!0||Nt.isFramebufferTexture&&Nt.minFilter!==M&&Nt.minFilter!==A)return Math.log2(Math.max(Rt.width,Rt.height))+1;else if(Nt.mipmaps!==void 0&&Nt.mipmaps.length>0)return Nt.mipmaps.length;else if(Nt.isCompressedTexture&&Array.isArray(Nt.image))return Rt.mipmaps.length;else return 1}function zt(Nt){let Rt=Nt.target;if(Rt.removeEventListener("dispose",zt),$t(Rt),Rt.isVideoTexture)St.delete(Rt)}function Ht(Nt){let Rt=Nt.target;Rt.removeEventListener("dispose",Ht),Dt(Rt)}function $t(Nt){let Rt=mt.get(Nt);if(Rt.__webglInit===void 0)return;let Wt=Nt.source,nn=Et.get(Wt);if(nn){let un=nn[Rt.__cacheKey];if(un.usedTimes--,un.usedTimes===0)Ut(Nt);if(Object.keys(nn).length===0)Et.delete(Wt)}mt.remove(Nt)}function Ut(Nt){let Rt=mt.get(Nt);ut.deleteTexture(Rt.__webglTexture);let Wt=Nt.source,nn=Et.get(Wt);delete nn[Rt.__cacheKey],xt.memory.textures--}function Dt(Nt){let Rt=mt.get(Nt);if(Nt.depthTexture)Nt.depthTexture.dispose(),mt.remove(Nt.depthTexture);if(Nt.isWebGLCubeRenderTarget)for(let nn=0;nn<6;nn++){if(Array.isArray(Rt.__webglFramebuffer[nn]))for(let un=0;un<Rt.__webglFramebuffer[nn].length;un++)ut.deleteFramebuffer(Rt.__webglFramebuffer[nn][un]);else ut.deleteFramebuffer(Rt.__webglFramebuffer[nn]);if(Rt.__webglDepthbuffer)ut.deleteRenderbuffer(Rt.__webglDepthbuffer[nn])}else{if(Array.isArray(Rt.__webglFramebuffer))for(let nn=0;nn<Rt.__webglFramebuffer.length;nn++)ut.deleteFramebuffer(Rt.__webglFramebuffer[nn]);else ut.deleteFramebuffer(Rt.__webglFramebuffer);if(Rt.__webglDepthbuffer)ut.deleteRenderbuffer(Rt.__webglDepthbuffer);if(Rt.__webglMultisampledFramebuffer)ut.deleteFramebuffer(Rt.__webglMultisampledFramebuffer);if(Rt.__webglColorRenderbuffer){for(let nn=0;nn<Rt.__webglColorRenderbuffer.length;nn++)if(Rt.__webglColorRenderbuffer[nn])ut.deleteRenderbuffer(Rt.__webglColorRenderbuffer[nn])}if(Rt.__webglDepthRenderbuffer)ut.deleteRenderbuffer(Rt.__webglDepthRenderbuffer)}let Wt=Nt.textures;for(let nn=0,un=Wt.length;nn<un;nn++){let en=mt.get(Wt[nn]);if(en.__webglTexture)ut.deleteTexture(en.__webglTexture),xt.memory.textures--;mt.remove(Wt[nn])}mt.remove(Nt)}let kt=0;function Kt(){kt=0}function jt(){let Nt=kt;if(Nt>=gt.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+Nt+" texture units while this GPU supports only "+gt.maxTextures);return kt+=1,Nt}function Zt(Nt){let Rt=[];return Rt.push(Nt.wrapS),Rt.push(Nt.wrapT),Rt.push(Nt.wrapR||0),Rt.push(Nt.magFilter),Rt.push(Nt.minFilter),Rt.push(Nt.anisotropy),Rt.push(Nt.internalFormat),Rt.push(Nt.format),Rt.push(Nt.type),Rt.push(Nt.generateMipmaps),Rt.push(Nt.premultiplyAlpha),Rt.push(Nt.flipY),Rt.push(Nt.unpackAlignment),Rt.push(Nt.colorSpace),Rt.join()}function on(Nt,Rt){let Wt=mt.get(Nt);if(Nt.isVideoTexture)Jn(Nt);if(Nt.isRenderTargetTexture===!1&&Nt.isExternalTexture!==!0&&Nt.version>0&&Wt.__version!==Nt.version){let nn=Nt.image;if(nn===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nn.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{En(Wt,Nt,Rt);return}}else if(Nt.isExternalTexture)Wt.__webglTexture=Nt.sourceTexture?Nt.sourceTexture:null;pt.bindTexture(ut.TEXTURE_2D,Wt.__webglTexture,ut.TEXTURE0+Rt)}function tn(Nt,Rt){let Wt=mt.get(Nt);if(Nt.isRenderTargetTexture===!1&&Nt.version>0&&Wt.__version!==Nt.version){En(Wt,Nt,Rt);return}pt.bindTexture(ut.TEXTURE_2D_ARRAY,Wt.__webglTexture,ut.TEXTURE0+Rt)}function dn(Nt,Rt){let Wt=mt.get(Nt);if(Nt.isRenderTargetTexture===!1&&Nt.version>0&&Wt.__version!==Nt.version){En(Wt,Nt,Rt);return}pt.bindTexture(ut.TEXTURE_3D,Wt.__webglTexture,ut.TEXTURE0+Rt)}function Qt(Nt,Rt){let Wt=mt.get(Nt);if(Nt.version>0&&Wt.__version!==Nt.version){vn(Wt,Nt,Rt);return}pt.bindTexture(ut.TEXTURE_CUBE_MAP,Wt.__webglTexture,ut.TEXTURE0+Rt)}let Sn={[fe]:ut.REPEAT,[qe]:ut.CLAMP_TO_EDGE,[Ke]:ut.MIRRORED_REPEAT},bn={[M]:ut.NEAREST,[ee]:ut.NEAREST_MIPMAP_NEAREST,[te]:ut.NEAREST_MIPMAP_LINEAR,[A]:ut.LINEAR,[Ae]:ut.LINEAR_MIPMAP_NEAREST,[I]:ut.LINEAR_MIPMAP_LINEAR},kn={[fh]:ut.NEVER,[vh]:ut.ALWAYS,[ph]:ut.LESS,[Qo]:ut.LEQUAL,[mh]:ut.EQUAL,[xh]:ut.GEQUAL,[gh]:ut.GREATER,[_h]:ut.NOTEQUAL};function Zn(Nt,Rt){if(Rt.type===v&&ft.has("OES_texture_float_linear")===!1&&(Rt.magFilter===A||Rt.magFilter===Ae||Rt.magFilter===te||Rt.magFilter===I||Rt.minFilter===A||Rt.minFilter===Ae||Rt.minFilter===te||Rt.minFilter===I))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(ut.texParameteri(Nt,ut.TEXTURE_WRAP_S,Sn[Rt.wrapS]),ut.texParameteri(Nt,ut.TEXTURE_WRAP_T,Sn[Rt.wrapT]),Nt===ut.TEXTURE_3D||Nt===ut.TEXTURE_2D_ARRAY)ut.texParameteri(Nt,ut.TEXTURE_WRAP_R,Sn[Rt.wrapR]);if(ut.texParameteri(Nt,ut.TEXTURE_MAG_FILTER,bn[Rt.magFilter]),ut.texParameteri(Nt,ut.TEXTURE_MIN_FILTER,bn[Rt.minFilter]),Rt.compareFunction)ut.texParameteri(Nt,ut.TEXTURE_COMPARE_MODE,ut.COMPARE_REF_TO_TEXTURE),ut.texParameteri(Nt,ut.TEXTURE_COMPARE_FUNC,kn[Rt.compareFunction]);if(ft.has("EXT_texture_filter_anisotropic")===!0){if(Rt.magFilter===M)return;if(Rt.minFilter!==te&&Rt.minFilter!==I)return;if(Rt.type===v&&ft.has("OES_texture_float_linear")===!1)return;if(Rt.anisotropy>1||mt.get(Rt).__currentAnisotropy){let Wt=ft.get("EXT_texture_filter_anisotropic");ut.texParameterf(Nt,Wt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(Rt.anisotropy,gt.getMaxAnisotropy())),mt.get(Rt).__currentAnisotropy=Rt.anisotropy}}}function di(Nt,Rt){let Wt=!1;if(Nt.__webglInit===void 0)Nt.__webglInit=!0,Rt.addEventListener("dispose",zt);let nn=Rt.source,un=Et.get(nn);if(un===void 0)un={},Et.set(nn,un);let en=Zt(Rt);if(en!==Nt.__cacheKey){if(un[en]===void 0)un[en]={texture:ut.createTexture(),usedTimes:0},xt.memory.textures++,Wt=!0;un[en].usedTimes++;let In=un[Nt.__cacheKey];if(In!==void 0){if(un[Nt.__cacheKey].usedTimes--,In.usedTimes===0)Ut(Rt)}Nt.__cacheKey=en,Nt.__webglTexture=un[en].texture}return Wt}function ii(Nt,Rt,Wt){return Math.floor(Math.floor(Nt/Wt)/Rt)}function rn(Nt,Rt,Wt,nn){let en=Nt.updateRanges;if(en.length===0)pt.texSubImage2D(ut.TEXTURE_2D,0,0,0,Rt.width,Rt.height,Wt,nn,Rt.data);else{en.sort((gn,Rn)=>gn.start-Rn.start);let In=0;for(let gn=1;gn<en.length;gn++){let Rn=en[In],On=en[gn],Bn=Rn.start+Rn.count,Cn=ii(On.start,Rt.width,4),ei=ii(Rn.start,Rt.width,4);if(On.start<=Bn+1&&Cn===ei&&ii(On.start+On.count-1,Rt.width,4)===Cn)Rn.count=Math.max(Rn.count,On.start+On.count-Rn.start);else++In,en[In]=On}en.length=In+1;let xn=ut.getParameter(ut.UNPACK_ROW_LENGTH),Un=ut.getParameter(ut.UNPACK_SKIP_PIXELS),Vn=ut.getParameter(ut.UNPACK_SKIP_ROWS);ut.pixelStorei(ut.UNPACK_ROW_LENGTH,Rt.width);for(let gn=0,Rn=en.length;gn<Rn;gn++){let On=en[gn],Bn=Math.floor(On.start/4),Cn=Math.ceil(On.count/4),ei=Bn%Rt.width,Gt=Math.floor(Bn/Rt.width),An=Cn,Mn=1;ut.pixelStorei(ut.UNPACK_SKIP_PIXELS,ei),ut.pixelStorei(ut.UNPACK_SKIP_ROWS,Gt),pt.texSubImage2D(ut.TEXTURE_2D,0,ei,Gt,An,1,Wt,nn,Rt.data)}Nt.clearUpdateRanges(),ut.pixelStorei(ut.UNPACK_ROW_LENGTH,xn),ut.pixelStorei(ut.UNPACK_SKIP_PIXELS,Un),ut.pixelStorei(ut.UNPACK_SKIP_ROWS,Vn)}}function En(Nt,Rt,Wt){let nn=ut.TEXTURE_2D;if(Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)nn=ut.TEXTURE_2D_ARRAY;if(Rt.isData3DTexture)nn=ut.TEXTURE_3D;let un=di(Nt,Rt),en=Rt.source;pt.bindTexture(nn,Nt.__webglTexture,ut.TEXTURE0+Wt);let In=mt.get(en);if(en.version!==In.__version||un===!0){pt.activeTexture(ut.TEXTURE0+Wt);let xn=o.getPrimaries(o.workingColorSpace),Un=Rt.colorSpace===F?null:o.getPrimaries(Rt.colorSpace),Vn=Rt.colorSpace===F||xn===Un?ut.NONE:ut.BROWSER_DEFAULT_WEBGL;ut.pixelStorei(ut.UNPACK_FLIP_Y_WEBGL,Rt.flipY),ut.pixelStorei(ut.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Rt.premultiplyAlpha),ut.pixelStorei(ut.UNPACK_ALIGNMENT,Rt.unpackAlignment),ut.pixelStorei(ut.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vn);let gn=It(Rt.image,!1,gt.maxTextureSize);gn=$n(Rt,gn);let Rn=_t.convert(Rt.format,Rt.colorSpace),On=_t.convert(Rt.type),Bn=Lt(Rt.internalFormat,Rn,On,Rt.colorSpace,Rt.isVideoTexture);Zn(nn,Rt);let Cn,ei=Rt.mipmaps,Gt=Rt.isVideoTexture!==!0,An=In.__version===void 0||un===!0,Mn=en.dataReady,Dn=Vt(Rt,gn);if(Rt.isDepthTexture){if(Bn=Ft(Rt.format===Ir,Rt.type),An)if(Gt)pt.texStorage2D(ut.TEXTURE_2D,1,Bn,gn.width,gn.height);else pt.texImage2D(ut.TEXTURE_2D,0,Bn,gn.width,gn.height,0,Rn,On,null)}else if(Rt.isDataTexture)if(ei.length>0){if(Gt&&An)pt.texStorage2D(ut.TEXTURE_2D,Dn,Bn,ei[0].width,ei[0].height);for(let fn=0,cn=ei.length;fn<cn;fn++)if(Cn=ei[fn],Gt){if(Mn)pt.texSubImage2D(ut.TEXTURE_2D,fn,0,0,Cn.width,Cn.height,Rn,On,Cn.data)}else pt.texImage2D(ut.TEXTURE_2D,fn,Bn,Cn.width,Cn.height,0,Rn,On,Cn.data);Rt.generateMipmaps=!1}else if(Gt){if(An)pt.texStorage2D(ut.TEXTURE_2D,Dn,Bn,gn.width,gn.height);if(Mn)rn(Rt,gn,Rn,On)}else pt.texImage2D(ut.TEXTURE_2D,0,Bn,gn.width,gn.height,0,Rn,On,gn.data);else if(Rt.isCompressedTexture)if(Rt.isCompressedArrayTexture){if(Gt&&An)pt.texStorage3D(ut.TEXTURE_2D_ARRAY,Dn,Bn,ei[0].width,ei[0].height,gn.depth);for(let fn=0,cn=ei.length;fn<cn;fn++)if(Cn=ei[fn],Rt.format!==S)if(Rn!==null)if(Gt){if(Mn)if(Rt.layerUpdates.size>0){let Fn=Al(Cn.width,Cn.height,Rt.format,Rt.type);for(let Yn of Rt.layerUpdates){let hi=Cn.data.subarray(Yn*Fn/Cn.data.BYTES_PER_ELEMENT,(Yn+1)*Fn/Cn.data.BYTES_PER_ELEMENT);pt.compressedTexSubImage3D(ut.TEXTURE_2D_ARRAY,fn,0,0,Yn,Cn.width,Cn.height,1,Rn,hi)}Rt.clearLayerUpdates()}else pt.compressedTexSubImage3D(ut.TEXTURE_2D_ARRAY,fn,0,0,0,Cn.width,Cn.height,gn.depth,Rn,Cn.data)}else pt.compressedTexImage3D(ut.TEXTURE_2D_ARRAY,fn,Bn,Cn.width,Cn.height,gn.depth,0,Cn.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Gt){if(Mn)pt.texSubImage3D(ut.TEXTURE_2D_ARRAY,fn,0,0,0,Cn.width,Cn.height,gn.depth,Rn,On,Cn.data)}else pt.texImage3D(ut.TEXTURE_2D_ARRAY,fn,Bn,Cn.width,Cn.height,gn.depth,0,Rn,On,Cn.data)}else{if(Gt&&An)pt.texStorage2D(ut.TEXTURE_2D,Dn,Bn,ei[0].width,ei[0].height);for(let fn=0,cn=ei.length;fn<cn;fn++)if(Cn=ei[fn],Rt.format!==S)if(Rn!==null)if(Gt){if(Mn)pt.compressedTexSubImage2D(ut.TEXTURE_2D,fn,0,0,Cn.width,Cn.height,Rn,Cn.data)}else pt.compressedTexImage2D(ut.TEXTURE_2D,fn,Bn,Cn.width,Cn.height,0,Cn.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Gt){if(Mn)pt.texSubImage2D(ut.TEXTURE_2D,fn,0,0,Cn.width,Cn.height,Rn,On,Cn.data)}else pt.texImage2D(ut.TEXTURE_2D,fn,Bn,Cn.width,Cn.height,0,Rn,On,Cn.data)}else if(Rt.isDataArrayTexture)if(Gt){if(An)pt.texStorage3D(ut.TEXTURE_2D_ARRAY,Dn,Bn,gn.width,gn.height,gn.depth);if(Mn)if(Rt.layerUpdates.size>0){let fn=Al(gn.width,gn.height,Rt.format,Rt.type);for(let cn of Rt.layerUpdates){let Fn=gn.data.subarray(cn*fn/gn.data.BYTES_PER_ELEMENT,(cn+1)*fn/gn.data.BYTES_PER_ELEMENT);pt.texSubImage3D(ut.TEXTURE_2D_ARRAY,0,0,0,cn,gn.width,gn.height,1,Rn,On,Fn)}Rt.clearLayerUpdates()}else pt.texSubImage3D(ut.TEXTURE_2D_ARRAY,0,0,0,0,gn.width,gn.height,gn.depth,Rn,On,gn.data)}else pt.texImage3D(ut.TEXTURE_2D_ARRAY,0,Bn,gn.width,gn.height,gn.depth,0,Rn,On,gn.data);else if(Rt.isData3DTexture)if(Gt){if(An)pt.texStorage3D(ut.TEXTURE_3D,Dn,Bn,gn.width,gn.height,gn.depth);if(Mn)pt.texSubImage3D(ut.TEXTURE_3D,0,0,0,0,gn.width,gn.height,gn.depth,Rn,On,gn.data)}else pt.texImage3D(ut.TEXTURE_3D,0,Bn,gn.width,gn.height,gn.depth,0,Rn,On,gn.data);else if(Rt.isFramebufferTexture){if(An)if(Gt)pt.texStorage2D(ut.TEXTURE_2D,Dn,Bn,gn.width,gn.height);else{let fn=gn.width,cn=gn.height;for(let Fn=0;Fn<Dn;Fn++)pt.texImage2D(ut.TEXTURE_2D,Fn,Bn,fn,cn,0,Rn,On,null),fn>>=1,cn>>=1}}else if(ei.length>0){if(Gt&&An){let fn=Qn(ei[0]);pt.texStorage2D(ut.TEXTURE_2D,Dn,Bn,fn.width,fn.height)}for(let fn=0,cn=ei.length;fn<cn;fn++)if(Cn=ei[fn],Gt){if(Mn)pt.texSubImage2D(ut.TEXTURE_2D,fn,0,0,Rn,On,Cn)}else pt.texImage2D(ut.TEXTURE_2D,fn,Bn,Rn,On,Cn);Rt.generateMipmaps=!1}else if(Gt){if(An){let fn=Qn(gn);pt.texStorage2D(ut.TEXTURE_2D,Dn,Bn,fn.width,fn.height)}if(Mn)pt.texSubImage2D(ut.TEXTURE_2D,0,0,0,Rn,On,gn)}else pt.texImage2D(ut.TEXTURE_2D,0,Bn,Rn,On,gn);if(Tt(Rt))wt(nn);if(In.__version=en.version,Rt.onUpdate)Rt.onUpdate(Rt)}Nt.__version=Rt.version}function vn(Nt,Rt,Wt){if(Rt.image.length!==6)return;let nn=di(Nt,Rt),un=Rt.source;pt.bindTexture(ut.TEXTURE_CUBE_MAP,Nt.__webglTexture,ut.TEXTURE0+Wt);let en=mt.get(un);if(un.version!==en.__version||nn===!0){pt.activeTexture(ut.TEXTURE0+Wt);let In=o.getPrimaries(o.workingColorSpace),xn=Rt.colorSpace===F?null:o.getPrimaries(Rt.colorSpace),Un=Rt.colorSpace===F||In===xn?ut.NONE:ut.BROWSER_DEFAULT_WEBGL;ut.pixelStorei(ut.UNPACK_FLIP_Y_WEBGL,Rt.flipY),ut.pixelStorei(ut.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Rt.premultiplyAlpha),ut.pixelStorei(ut.UNPACK_ALIGNMENT,Rt.unpackAlignment),ut.pixelStorei(ut.UNPACK_COLORSPACE_CONVERSION_WEBGL,Un);let Vn=Rt.isCompressedTexture||Rt.image[0].isCompressedTexture,gn=Rt.image[0]&&Rt.image[0].isDataTexture,Rn=[];for(let cn=0;cn<6;cn++){if(!Vn&&!gn)Rn[cn]=It(Rt.image[cn],!0,gt.maxCubemapSize);else Rn[cn]=gn?Rt.image[cn].image:Rt.image[cn];Rn[cn]=$n(Rt,Rn[cn])}let On=Rn[0],Bn=_t.convert(Rt.format,Rt.colorSpace),Cn=_t.convert(Rt.type),ei=Lt(Rt.internalFormat,Bn,Cn,Rt.colorSpace),Gt=Rt.isVideoTexture!==!0,An=en.__version===void 0||nn===!0,Mn=un.dataReady,Dn=Vt(Rt,On);Zn(ut.TEXTURE_CUBE_MAP,Rt);let fn;if(Vn){if(Gt&&An)pt.texStorage2D(ut.TEXTURE_CUBE_MAP,Dn,ei,On.width,On.height);for(let cn=0;cn<6;cn++){fn=Rn[cn].mipmaps;for(let Fn=0;Fn<fn.length;Fn++){let Yn=fn[Fn];if(Rt.format!==S)if(Bn!==null)if(Gt){if(Mn)pt.compressedTexSubImage2D(ut.TEXTURE_CUBE_MAP_POSITIVE_X+cn,Fn,0,0,Yn.width,Yn.height,Bn,Yn.data)}else pt.compressedTexImage2D(ut.TEXTURE_CUBE_MAP_POSITIVE_X+cn,Fn,ei,Yn.width,Yn.height,0,Yn.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Gt){if(Mn)pt.texSubImage2D(ut.TEXTURE_CUBE_MAP_POSITIVE_X+cn,Fn,0,0,Yn.width,Yn.height,Bn,Cn,Yn.data)}else pt.texImage2D(ut.TEXTURE_CUBE_MAP_POSITIVE_X+cn,Fn,ei,Yn.width,Yn.height,0,Bn,Cn,Yn.data)}}}else{if(fn=Rt.mipmaps,Gt&&An){if(fn.length>0)Dn++;let cn=Qn(Rn[0]);pt.texStorage2D(ut.TEXTURE_CUBE_MAP,Dn,ei,cn.width,cn.height)}for(let cn=0;cn<6;cn++)if(gn){if(Gt){if(Mn)pt.texSubImage2D(ut.TEXTURE_CUBE_MAP_POSITIVE_X+cn,0,0,0,Rn[cn].width,Rn[cn].height,Bn,Cn,Rn[cn].data)}else pt.texImage2D(ut.TEXTURE_CUBE_MAP_POSITIVE_X+cn,0,ei,Rn[cn].width,Rn[cn].height,0,Bn,Cn,Rn[cn].data);for(let Fn=0;Fn<fn.length;Fn++){let hi=fn[Fn].image[cn].image;if(Gt){if(Mn)pt.texSubImage2D(ut.TEXTURE_CUBE_MAP_POSITIVE_X+cn,Fn+1,0,0,hi.width,hi.height,Bn,Cn,hi.data)}else pt.texImage2D(ut.TEXTURE_CUBE_MAP_POSITIVE_X+cn,Fn+1,ei,hi.width,hi.height,0,Bn,Cn,hi.data)}}else{if(Gt){if(Mn)pt.texSubImage2D(ut.TEXTURE_CUBE_MAP_POSITIVE_X+cn,0,0,0,Bn,Cn,Rn[cn])}else pt.texImage2D(ut.TEXTURE_CUBE_MAP_POSITIVE_X+cn,0,ei,Bn,Cn,Rn[cn]);for(let Fn=0;Fn<fn.length;Fn++){let Yn=fn[Fn];if(Gt){if(Mn)pt.texSubImage2D(ut.TEXTURE_CUBE_MAP_POSITIVE_X+cn,Fn+1,0,0,Bn,Cn,Yn.image[cn])}else pt.texImage2D(ut.TEXTURE_CUBE_MAP_POSITIVE_X+cn,Fn+1,ei,Bn,Cn,Yn.image[cn])}}}if(Tt(Rt))wt(ut.TEXTURE_CUBE_MAP);if(en.__version=un.version,Rt.onUpdate)Rt.onUpdate(Rt)}Nt.__version=Rt.version}function Pn(Nt,Rt,Wt,nn,un,en){let In=_t.convert(Wt.format,Wt.colorSpace),xn=_t.convert(Wt.type),Un=Lt(Wt.internalFormat,In,xn,Wt.colorSpace),Vn=mt.get(Rt),gn=mt.get(Wt);if(gn.__renderTarget=Rt,!Vn.__hasExternalTextures){let Rn=Math.max(1,Rt.width>>en),On=Math.max(1,Rt.height>>en);if(un===ut.TEXTURE_3D||un===ut.TEXTURE_2D_ARRAY)pt.texImage3D(un,en,Un,Rn,On,Rt.depth,0,In,xn,null);else pt.texImage2D(un,en,Un,Rn,On,0,In,xn,null)}if(pt.bindFramebuffer(ut.FRAMEBUFFER,Nt),pn(Rt))vt.framebufferTexture2DMultisampleEXT(ut.FRAMEBUFFER,nn,un,gn.__webglTexture,0,_n(Rt));else if(un===ut.TEXTURE_2D||un>=ut.TEXTURE_CUBE_MAP_POSITIVE_X&&un<=ut.TEXTURE_CUBE_MAP_NEGATIVE_Z)ut.framebufferTexture2D(ut.FRAMEBUFFER,nn,un,gn.__webglTexture,en);pt.bindFramebuffer(ut.FRAMEBUFFER,null)}function Gn(Nt,Rt,Wt){if(ut.bindRenderbuffer(ut.RENDERBUFFER,Nt),Rt.depthBuffer){let nn=Rt.depthTexture,un=nn&&nn.isDepthTexture?nn.type:null,en=Ft(Rt.stencilBuffer,un),In=Rt.stencilBuffer?ut.DEPTH_STENCIL_ATTACHMENT:ut.DEPTH_ATTACHMENT,xn=_n(Rt);if(pn(Rt))vt.renderbufferStorageMultisampleEXT(ut.RENDERBUFFER,xn,en,Rt.width,Rt.height);else if(Wt)ut.renderbufferStorageMultisample(ut.RENDERBUFFER,xn,en,Rt.width,Rt.height);else ut.renderbufferStorage(ut.RENDERBUFFER,en,Rt.width,Rt.height);ut.framebufferRenderbuffer(ut.FRAMEBUFFER,In,ut.RENDERBUFFER,Nt)}else{let nn=Rt.textures;for(let un=0;un<nn.length;un++){let en=nn[un],In=_t.convert(en.format,en.colorSpace),xn=_t.convert(en.type),Un=Lt(en.internalFormat,In,xn,en.colorSpace),Vn=_n(Rt);if(Wt&&pn(Rt)===!1)ut.renderbufferStorageMultisample(ut.RENDERBUFFER,Vn,Un,Rt.width,Rt.height);else if(pn(Rt))vt.renderbufferStorageMultisampleEXT(ut.RENDERBUFFER,Vn,Un,Rt.width,Rt.height);else ut.renderbufferStorage(ut.RENDERBUFFER,Un,Rt.width,Rt.height)}}ut.bindRenderbuffer(ut.RENDERBUFFER,null)}function Xn(Nt,Rt){if(Rt&&Rt.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(pt.bindFramebuffer(ut.FRAMEBUFFER,Nt),!(Rt.depthTexture&&Rt.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nn=mt.get(Rt.depthTexture);if(nn.__renderTarget=Rt,!nn.__webglTexture||Rt.depthTexture.image.width!==Rt.width||Rt.depthTexture.image.height!==Rt.height)Rt.depthTexture.image.width=Rt.width,Rt.depthTexture.image.height=Rt.height,Rt.depthTexture.needsUpdate=!0;on(Rt.depthTexture,0);let un=nn.__webglTexture,en=_n(Rt);if(Rt.depthTexture.format===Ea)if(pn(Rt))vt.framebufferTexture2DMultisampleEXT(ut.FRAMEBUFFER,ut.DEPTH_ATTACHMENT,ut.TEXTURE_2D,un,0,en);else ut.framebufferTexture2D(ut.FRAMEBUFFER,ut.DEPTH_ATTACHMENT,ut.TEXTURE_2D,un,0);else if(Rt.depthTexture.format===Ir)if(pn(Rt))vt.framebufferTexture2DMultisampleEXT(ut.FRAMEBUFFER,ut.DEPTH_STENCIL_ATTACHMENT,ut.TEXTURE_2D,un,0,en);else ut.framebufferTexture2D(ut.FRAMEBUFFER,ut.DEPTH_STENCIL_ATTACHMENT,ut.TEXTURE_2D,un,0);else throw Error("Unknown depthTexture format")}function oi(Nt){let Rt=mt.get(Nt),Wt=Nt.isWebGLCubeRenderTarget===!0;if(Rt.__boundDepthTexture!==Nt.depthTexture){let nn=Nt.depthTexture;if(Rt.__depthDisposeCallback)Rt.__depthDisposeCallback();if(nn){let un=()=>{delete Rt.__boundDepthTexture,delete Rt.__depthDisposeCallback,nn.removeEventListener("dispose",un)};nn.addEventListener("dispose",un),Rt.__depthDisposeCallback=un}Rt.__boundDepthTexture=nn}if(Nt.depthTexture&&!Rt.__autoAllocateDepthBuffer){if(Wt)throw Error("target.depthTexture not supported in Cube render targets");let nn=Nt.texture.mipmaps;if(nn&&nn.length>0)Xn(Rt.__webglFramebuffer[0],Nt);else Xn(Rt.__webglFramebuffer,Nt)}else if(Wt){Rt.__webglDepthbuffer=[];for(let nn=0;nn<6;nn++)if(pt.bindFramebuffer(ut.FRAMEBUFFER,Rt.__webglFramebuffer[nn]),Rt.__webglDepthbuffer[nn]===void 0)Rt.__webglDepthbuffer[nn]=ut.createRenderbuffer(),Gn(Rt.__webglDepthbuffer[nn],Nt,!1);else{let un=Nt.stencilBuffer?ut.DEPTH_STENCIL_ATTACHMENT:ut.DEPTH_ATTACHMENT,en=Rt.__webglDepthbuffer[nn];ut.bindRenderbuffer(ut.RENDERBUFFER,en),ut.framebufferRenderbuffer(ut.FRAMEBUFFER,un,ut.RENDERBUFFER,en)}}else{let nn=Nt.texture.mipmaps;if(nn&&nn.length>0)pt.bindFramebuffer(ut.FRAMEBUFFER,Rt.__webglFramebuffer[0]);else pt.bindFramebuffer(ut.FRAMEBUFFER,Rt.__webglFramebuffer);if(Rt.__webglDepthbuffer===void 0)Rt.__webglDepthbuffer=ut.createRenderbuffer(),Gn(Rt.__webglDepthbuffer,Nt,!1);else{let un=Nt.stencilBuffer?ut.DEPTH_STENCIL_ATTACHMENT:ut.DEPTH_ATTACHMENT,en=Rt.__webglDepthbuffer;ut.bindRenderbuffer(ut.RENDERBUFFER,en),ut.framebufferRenderbuffer(ut.FRAMEBUFFER,un,ut.RENDERBUFFER,en)}}pt.bindFramebuffer(ut.FRAMEBUFFER,null)}function Ot(Nt,Rt,Wt){let nn=mt.get(Nt);if(Rt!==void 0)Pn(nn.__webglFramebuffer,Nt,Nt.texture,ut.COLOR_ATTACHMENT0,ut.TEXTURE_2D,0);if(Wt!==void 0)oi(Nt)}function hn(Nt){let Rt=Nt.texture,Wt=mt.get(Nt),nn=mt.get(Rt);Nt.addEventListener("dispose",Ht);let un=Nt.textures,en=Nt.isWebGLCubeRenderTarget===!0,In=un.length>1;if(!In){if(nn.__webglTexture===void 0)nn.__webglTexture=ut.createTexture();nn.__version=Rt.version,xt.memory.textures++}if(en){Wt.__webglFramebuffer=[];for(let xn=0;xn<6;xn++)if(Rt.mipmaps&&Rt.mipmaps.length>0){Wt.__webglFramebuffer[xn]=[];for(let Un=0;Un<Rt.mipmaps.length;Un++)Wt.__webglFramebuffer[xn][Un]=ut.createFramebuffer()}else Wt.__webglFramebuffer[xn]=ut.createFramebuffer()}else{if(Rt.mipmaps&&Rt.mipmaps.length>0){Wt.__webglFramebuffer=[];for(let xn=0;xn<Rt.mipmaps.length;xn++)Wt.__webglFramebuffer[xn]=ut.createFramebuffer()}else Wt.__webglFramebuffer=ut.createFramebuffer();if(In)for(let xn=0,Un=un.length;xn<Un;xn++){let Vn=mt.get(un[xn]);if(Vn.__webglTexture===void 0)Vn.__webglTexture=ut.createTexture(),xt.memory.textures++}if(Nt.samples>0&&pn(Nt)===!1){Wt.__webglMultisampledFramebuffer=ut.createFramebuffer(),Wt.__webglColorRenderbuffer=[],pt.bindFramebuffer(ut.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer);for(let xn=0;xn<un.length;xn++){let Un=un[xn];Wt.__webglColorRenderbuffer[xn]=ut.createRenderbuffer(),ut.bindRenderbuffer(ut.RENDERBUFFER,Wt.__webglColorRenderbuffer[xn]);let Vn=_t.convert(Un.format,Un.colorSpace),gn=_t.convert(Un.type),Rn=Lt(Un.internalFormat,Vn,gn,Un.colorSpace,Nt.isXRRenderTarget===!0),On=_n(Nt);ut.renderbufferStorageMultisample(ut.RENDERBUFFER,On,Rn,Nt.width,Nt.height),ut.framebufferRenderbuffer(ut.FRAMEBUFFER,ut.COLOR_ATTACHMENT0+xn,ut.RENDERBUFFER,Wt.__webglColorRenderbuffer[xn])}if(ut.bindRenderbuffer(ut.RENDERBUFFER,null),Nt.depthBuffer)Wt.__webglDepthRenderbuffer=ut.createRenderbuffer(),Gn(Wt.__webglDepthRenderbuffer,Nt,!0);pt.bindFramebuffer(ut.FRAMEBUFFER,null)}}if(en){pt.bindTexture(ut.TEXTURE_CUBE_MAP,nn.__webglTexture),Zn(ut.TEXTURE_CUBE_MAP,Rt);for(let xn=0;xn<6;xn++)if(Rt.mipmaps&&Rt.mipmaps.length>0)for(let Un=0;Un<Rt.mipmaps.length;Un++)Pn(Wt.__webglFramebuffer[xn][Un],Nt,Rt,ut.COLOR_ATTACHMENT0,ut.TEXTURE_CUBE_MAP_POSITIVE_X+xn,Un);else Pn(Wt.__webglFramebuffer[xn],Nt,Rt,ut.COLOR_ATTACHMENT0,ut.TEXTURE_CUBE_MAP_POSITIVE_X+xn,0);if(Tt(Rt))wt(ut.TEXTURE_CUBE_MAP);pt.unbindTexture()}else if(In){for(let xn=0,Un=un.length;xn<Un;xn++){let Vn=un[xn],gn=mt.get(Vn),Rn=ut.TEXTURE_2D;if(Nt.isWebGL3DRenderTarget||Nt.isWebGLArrayRenderTarget)Rn=Nt.isWebGL3DRenderTarget?ut.TEXTURE_3D:ut.TEXTURE_2D_ARRAY;if(pt.bindTexture(Rn,gn.__webglTexture),Zn(Rn,Vn),Pn(Wt.__webglFramebuffer,Nt,Vn,ut.COLOR_ATTACHMENT0+xn,Rn,0),Tt(Vn))wt(Rn)}pt.unbindTexture()}else{let xn=ut.TEXTURE_2D;if(Nt.isWebGL3DRenderTarget||Nt.isWebGLArrayRenderTarget)xn=Nt.isWebGL3DRenderTarget?ut.TEXTURE_3D:ut.TEXTURE_2D_ARRAY;if(pt.bindTexture(xn,nn.__webglTexture),Zn(xn,Rt),Rt.mipmaps&&Rt.mipmaps.length>0)for(let Un=0;Un<Rt.mipmaps.length;Un++)Pn(Wt.__webglFramebuffer[Un],Nt,Rt,ut.COLOR_ATTACHMENT0,xn,Un);else Pn(Wt.__webglFramebuffer,Nt,Rt,ut.COLOR_ATTACHMENT0,xn,0);if(Tt(Rt))wt(xn);pt.unbindTexture()}if(Nt.depthBuffer)oi(Nt)}function ln(Nt){let Rt=Nt.textures;for(let Wt=0,nn=Rt.length;Wt<nn;Wt++){let un=Rt[Wt];if(Tt(un)){let en=Bt(Nt),In=mt.get(un).__webglTexture;pt.bindTexture(en,In),wt(en),pt.unbindTexture()}}}let an=[],sn=[];function yn(Nt){if(Nt.samples>0){if(pn(Nt)===!1){let{textures:Rt,width:Wt,height:nn}=Nt,un=ut.COLOR_BUFFER_BIT,en=Nt.stencilBuffer?ut.DEPTH_STENCIL_ATTACHMENT:ut.DEPTH_ATTACHMENT,In=mt.get(Nt),xn=Rt.length>1;if(xn)for(let Vn=0;Vn<Rt.length;Vn++)pt.bindFramebuffer(ut.FRAMEBUFFER,In.__webglMultisampledFramebuffer),ut.framebufferRenderbuffer(ut.FRAMEBUFFER,ut.COLOR_ATTACHMENT0+Vn,ut.RENDERBUFFER,null),pt.bindFramebuffer(ut.FRAMEBUFFER,In.__webglFramebuffer),ut.framebufferTexture2D(ut.DRAW_FRAMEBUFFER,ut.COLOR_ATTACHMENT0+Vn,ut.TEXTURE_2D,null,0);pt.bindFramebuffer(ut.READ_FRAMEBUFFER,In.__webglMultisampledFramebuffer);let Un=Nt.texture.mipmaps;if(Un&&Un.length>0)pt.bindFramebuffer(ut.DRAW_FRAMEBUFFER,In.__webglFramebuffer[0]);else pt.bindFramebuffer(ut.DRAW_FRAMEBUFFER,In.__webglFramebuffer);for(let Vn=0;Vn<Rt.length;Vn++){if(Nt.resolveDepthBuffer){if(Nt.depthBuffer)un|=ut.DEPTH_BUFFER_BIT;if(Nt.stencilBuffer&&Nt.resolveStencilBuffer)un|=ut.STENCIL_BUFFER_BIT}if(xn){ut.framebufferRenderbuffer(ut.READ_FRAMEBUFFER,ut.COLOR_ATTACHMENT0,ut.RENDERBUFFER,In.__webglColorRenderbuffer[Vn]);let gn=mt.get(Rt[Vn]).__webglTexture;ut.framebufferTexture2D(ut.DRAW_FRAMEBUFFER,ut.COLOR_ATTACHMENT0,ut.TEXTURE_2D,gn,0)}if(ut.blitFramebuffer(0,0,Wt,nn,0,0,Wt,nn,un,ut.NEAREST),yt===!0){if(an.length=0,sn.length=0,an.push(ut.COLOR_ATTACHMENT0+Vn),Nt.depthBuffer&&Nt.resolveDepthBuffer===!1)an.push(en),sn.push(en),ut.invalidateFramebuffer(ut.DRAW_FRAMEBUFFER,sn);ut.invalidateFramebuffer(ut.READ_FRAMEBUFFER,an)}}if(pt.bindFramebuffer(ut.READ_FRAMEBUFFER,null),pt.bindFramebuffer(ut.DRAW_FRAMEBUFFER,null),xn)for(let Vn=0;Vn<Rt.length;Vn++){pt.bindFramebuffer(ut.FRAMEBUFFER,In.__webglMultisampledFramebuffer),ut.framebufferRenderbuffer(ut.FRAMEBUFFER,ut.COLOR_ATTACHMENT0+Vn,ut.RENDERBUFFER,In.__webglColorRenderbuffer[Vn]);let gn=mt.get(Rt[Vn]).__webglTexture;pt.bindFramebuffer(ut.FRAMEBUFFER,In.__webglFramebuffer),ut.framebufferTexture2D(ut.DRAW_FRAMEBUFFER,ut.COLOR_ATTACHMENT0+Vn,ut.TEXTURE_2D,gn,0)}pt.bindFramebuffer(ut.DRAW_FRAMEBUFFER,In.__webglMultisampledFramebuffer)}else if(Nt.depthBuffer&&Nt.resolveDepthBuffer===!1&&yt){let Rt=Nt.stencilBuffer?ut.DEPTH_STENCIL_ATTACHMENT:ut.DEPTH_ATTACHMENT;ut.invalidateFramebuffer(ut.DRAW_FRAMEBUFFER,[Rt])}}}function _n(Nt){return Math.min(gt.maxSamples,Nt.samples)}function pn(Nt){let Rt=mt.get(Nt);return Nt.samples>0&&ft.has("WEBGL_multisampled_render_to_texture")===!0&&Rt.__useRenderToTexture!==!1}function Jn(Nt){let Rt=xt.render.frame;if(St.get(Nt)!==Rt)St.set(Nt,Rt),Nt.update()}function $n(Nt,Rt){let{colorSpace:Wt,format:nn,type:un}=Nt;if(Nt.isCompressedTexture===!0||Nt.isVideoTexture===!0)return Rt;if(Wt!==m&&Wt!==F)if(o.getTransfer(Wt)===fi){if(nn!==S||un!==a)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",Wt);return Rt}function Qn(Nt){if(typeof HTMLImageElement<"u"&&Nt instanceof HTMLImageElement)Mt.width=Nt.naturalWidth||Nt.width,Mt.height=Nt.naturalHeight||Nt.height;else if(typeof VideoFrame<"u"&&Nt instanceof VideoFrame)Mt.width=Nt.displayWidth,Mt.height=Nt.displayHeight;else Mt.width=Nt.width,Mt.height=Nt.height;return Mt}this.allocateTextureUnit=jt,this.resetTextureUnits=Kt,this.setTexture2D=on,this.setTexture2DArray=tn,this.setTexture3D=dn,this.setTextureCube=Qt,this.rebindTextures=Ot,this.setupRenderTarget=hn,this.updateRenderTargetMipmap=ln,this.updateMultisampleRenderTarget=yn,this.setupDepthRenderbuffer=oi,this.setupFrameBufferTexture=Pn,this.useMultisampledRTT=pn}function y_(ut,ft){function pt(mt,gt=F){let _t,xt=o.getTransfer(gt);if(mt===a)return ut.UNSIGNED_BYTE;if(mt===Lo)return ut.UNSIGNED_SHORT_4_4_4_4;if(mt===Do)return ut.UNSIGNED_SHORT_5_5_5_1;if(mt===Me)return ut.UNSIGNED_INT_5_9_9_9_REV;if(mt===Ie)return ut.UNSIGNED_INT_10F_11F_11F_REV;if(mt===oh)return ut.BYTE;if(mt===lh)return ut.SHORT;if(mt===Cr)return ut.UNSIGNED_SHORT;if(mt===Po)return ut.INT;if(mt===ir)return ut.UNSIGNED_INT;if(mt===v)return ut.FLOAT;if(mt===x)return ut.HALF_FLOAT;if(mt===ch)return ut.ALPHA;if(mt===me)return ut.RGB;if(mt===S)return ut.RGBA;if(mt===Ea)return ut.DEPTH_COMPONENT;if(mt===Ir)return ut.DEPTH_STENCIL;if(mt===H)return ut.RED;if(mt===Uo)return ut.RED_INTEGER;if(mt===z)return ut.RG;if(mt===No)return ut.RG_INTEGER;if(mt===Fo)return ut.RGBA_INTEGER;if(mt===ne||mt===V||mt===ie||mt===ge)if(xt===fi)if(_t=ft.get("WEBGL_compressed_texture_s3tc_srgb"),_t!==null){if(mt===ne)return _t.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(mt===V)return _t.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(mt===ie)return _t.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(mt===ge)return _t.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(_t=ft.get("WEBGL_compressed_texture_s3tc"),_t!==null){if(mt===ne)return _t.COMPRESSED_RGB_S3TC_DXT1_EXT;if(mt===V)return _t.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(mt===ie)return _t.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(mt===ge)return _t.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(mt===Te||mt===Oo||mt===se||mt===ye)if(_t=ft.get("WEBGL_compressed_texture_pvrtc"),_t!==null){if(mt===Te)return _t.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(mt===Oo)return _t.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(mt===se)return _t.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(mt===ye)return _t.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(mt===Re||mt===_e||mt===Ee)if(_t=ft.get("WEBGL_compressed_texture_etc"),_t!==null){if(mt===Re||mt===_e)return xt===fi?_t.COMPRESSED_SRGB8_ETC2:_t.COMPRESSED_RGB8_ETC2;if(mt===Ee)return xt===fi?_t.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:_t.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(mt===W||mt===Bo||mt===zo||mt===ko||mt===re||mt===Ho||mt===Go||mt===Vo||mt===Wo||mt===Xo||mt===qo||mt===Yo||mt===Zo||mt===Jo)if(_t=ft.get("WEBGL_compressed_texture_astc"),_t!==null){if(mt===W)return xt===fi?_t.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:_t.COMPRESSED_RGBA_ASTC_4x4_KHR;if(mt===Bo)return xt===fi?_t.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:_t.COMPRESSED_RGBA_ASTC_5x4_KHR;if(mt===zo)return xt===fi?_t.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:_t.COMPRESSED_RGBA_ASTC_5x5_KHR;if(mt===ko)return xt===fi?_t.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:_t.COMPRESSED_RGBA_ASTC_6x5_KHR;if(mt===re)return xt===fi?_t.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:_t.COMPRESSED_RGBA_ASTC_6x6_KHR;if(mt===Ho)return xt===fi?_t.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:_t.COMPRESSED_RGBA_ASTC_8x5_KHR;if(mt===Go)return xt===fi?_t.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:_t.COMPRESSED_RGBA_ASTC_8x6_KHR;if(mt===Vo)return xt===fi?_t.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:_t.COMPRESSED_RGBA_ASTC_8x8_KHR;if(mt===Wo)return xt===fi?_t.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:_t.COMPRESSED_RGBA_ASTC_10x5_KHR;if(mt===Xo)return xt===fi?_t.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:_t.COMPRESSED_RGBA_ASTC_10x6_KHR;if(mt===qo)return xt===fi?_t.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:_t.COMPRESSED_RGBA_ASTC_10x8_KHR;if(mt===Yo)return xt===fi?_t.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:_t.COMPRESSED_RGBA_ASTC_10x10_KHR;if(mt===Zo)return xt===fi?_t.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:_t.COMPRESSED_RGBA_ASTC_12x10_KHR;if(mt===Jo)return xt===fi?_t.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:_t.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(mt===oe||mt===$o||mt===Be)if(_t=ft.get("EXT_texture_compression_bptc"),_t!==null){if(mt===oe)return xt===fi?_t.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:_t.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(mt===$o)return _t.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(mt===Be)return _t.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(mt===De||mt===Le||mt===Pe||mt===Fe)if(_t=ft.get("EXT_texture_compression_rgtc"),_t!==null){if(mt===De)return _t.COMPRESSED_RED_RGTC1_EXT;if(mt===Le)return _t.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(mt===Pe)return _t.COMPRESSED_RED_GREEN_RGTC2_EXT;if(mt===Fe)return _t.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(mt===sr)return ut.UNSIGNED_INT_24_8;return ut[mt]!==void 0?ut[mt]:null}return{convert:pt}}var M_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S_=`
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

}`;class mu{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(ut,ft){if(this.texture===null){let pt=new Pa(ut.texture);if(ut.depthNear!==ft.depthNear||ut.depthFar!==ft.depthFar)this.depthNear=ut.depthNear,this.depthFar=ut.depthFar;this.texture=pt}}getMesh(ut){if(this.texture!==null){if(this.mesh===null){let ft=ut.cameras[0].viewport,pt=new Ki({vertexShader:M_,fragmentShader:S_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:ft.z},depthHeight:{value:ft.w}}});this.mesh=new n(new b(20,20),pt)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class gu extends _s{constructor(ut,ft){super();let pt=this,mt=null,gt=1,_t=null,xt="local-floor",vt=1,yt=null,Mt=null,St=null,bt=null,Et=null,At=null,Ct=typeof XRWebGLBinding<"u",It=new mu,Tt={},wt=ft.getContextAttributes(),Bt=null,Lt=null,Ft=[],Vt=[],zt=new t,Ht=null,$t=new E;$t.viewport=new ri;let Ut=new E;Ut.viewport=new ri;let Dt=[$t,Ut],kt=new bl,Kt=null,jt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(rn){let En=Ft[rn];if(En===void 0)En=new Dr,Ft[rn]=En;return En.getTargetRaySpace()},this.getControllerGrip=function(rn){let En=Ft[rn];if(En===void 0)En=new Dr,Ft[rn]=En;return En.getGripSpace()},this.getHand=function(rn){let En=Ft[rn];if(En===void 0)En=new Dr,Ft[rn]=En;return En.getHandSpace()};function Zt(rn){let En=Vt.indexOf(rn.inputSource);if(En===-1)return;let vn=Ft[En];if(vn!==void 0)vn.update(rn.inputSource,rn.frame,yt||_t),vn.dispatchEvent({type:rn.type,data:rn.inputSource})}function on(){mt.removeEventListener("select",Zt),mt.removeEventListener("selectstart",Zt),mt.removeEventListener("selectend",Zt),mt.removeEventListener("squeeze",Zt),mt.removeEventListener("squeezestart",Zt),mt.removeEventListener("squeezeend",Zt),mt.removeEventListener("end",on),mt.removeEventListener("inputsourceschange",tn);for(let rn=0;rn<Ft.length;rn++){let En=Vt[rn];if(En===null)continue;Vt[rn]=null,Ft[rn].disconnect(En)}Kt=null,jt=null,It.reset();for(let rn in Tt)delete Tt[rn];ut.setRenderTarget(Bt),Et=null,bt=null,St=null,mt=null,Lt=null,ii.stop(),pt.isPresenting=!1,ut.setPixelRatio(Ht),ut.setSize(zt.width,zt.height,!1),pt.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(rn){if(gt=rn,pt.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(rn){if(xt=rn,pt.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return yt||_t},this.setReferenceSpace=function(rn){yt=rn},this.getBaseLayer=function(){return bt!==null?bt:Et},this.getBinding=function(){if(St===null&&Ct)St=new XRWebGLBinding(mt,ft);return St},this.getFrame=function(){return At},this.getSession=function(){return mt},this.setSession=async function(rn){if(mt=rn,mt!==null){if(Bt=ut.getRenderTarget(),mt.addEventListener("select",Zt),mt.addEventListener("selectstart",Zt),mt.addEventListener("selectend",Zt),mt.addEventListener("squeeze",Zt),mt.addEventListener("squeezestart",Zt),mt.addEventListener("squeezeend",Zt),mt.addEventListener("end",on),mt.addEventListener("inputsourceschange",tn),wt.xrCompatible!==!0)await ft.makeXRCompatible();if(Ht=ut.getPixelRatio(),ut.getSize(zt),!(Ct&&("createProjectionLayer"in XRWebGLBinding.prototype))){let vn={antialias:wt.antialias,alpha:!0,depth:wt.depth,stencil:wt.stencil,framebufferScaleFactor:gt};Et=new XRWebGLLayer(mt,ft,vn),mt.updateRenderState({baseLayer:Et}),ut.setPixelRatio(1),ut.setSize(Et.framebufferWidth,Et.framebufferHeight,!1),Lt=new cs(Et.framebufferWidth,Et.framebufferHeight,{format:S,type:a,colorSpace:ut.outputColorSpace,stencilBuffer:wt.stencil,resolveDepthBuffer:Et.ignoreDepthValues===!1,resolveStencilBuffer:Et.ignoreDepthValues===!1})}else{let vn=null,Pn=null,Gn=null;if(wt.depth)Gn=wt.stencil?ft.DEPTH24_STENCIL8:ft.DEPTH_COMPONENT24,vn=wt.stencil?Ir:Ea,Pn=wt.stencil?sr:ir;let Xn={colorFormat:ft.RGBA8,depthFormat:Gn,scaleFactor:gt};St=this.getBinding(),bt=St.createProjectionLayer(Xn),mt.updateRenderState({layers:[bt]}),ut.setPixelRatio(1),ut.setSize(bt.textureWidth,bt.textureHeight,!1),Lt=new cs(bt.textureWidth,bt.textureHeight,{format:S,type:a,depthTexture:new Ia(bt.textureWidth,bt.textureHeight,Pn,void 0,void 0,void 0,void 0,void 0,void 0,vn),stencilBuffer:wt.stencil,colorSpace:ut.outputColorSpace,samples:wt.antialias?4:0,resolveDepthBuffer:bt.ignoreDepthValues===!1,resolveStencilBuffer:bt.ignoreDepthValues===!1})}Lt.isXRRenderTarget=!0,this.setFoveation(vt),yt=null,_t=await mt.requestReferenceSpace(xt),ii.setContext(mt),ii.start(),pt.isPresenting=!0,pt.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(mt!==null)return mt.environmentBlendMode},this.getDepthTexture=function(){return It.getDepthTexture()};function tn(rn){for(let En=0;En<rn.removed.length;En++){let vn=rn.removed[En],Pn=Vt.indexOf(vn);if(Pn>=0)Vt[Pn]=null,Ft[Pn].disconnect(vn)}for(let En=0;En<rn.added.length;En++){let vn=rn.added[En],Pn=Vt.indexOf(vn);if(Pn===-1){for(let Xn=0;Xn<Ft.length;Xn++)if(Xn>=Vt.length){Vt.push(vn),Pn=Xn;break}else if(Vt[Xn]===null){Vt[Xn]=vn,Pn=Xn;break}if(Pn===-1)break}let Gn=Ft[Pn];if(Gn)Gn.connect(vn)}}let dn=new e,Qt=new e;function Sn(rn,En,vn){dn.setFromMatrixPosition(En.matrixWorld),Qt.setFromMatrixPosition(vn.matrixWorld);let Pn=dn.distanceTo(Qt),Gn=En.projectionMatrix.elements,Xn=vn.projectionMatrix.elements,oi=Gn[14]/(Gn[10]-1),Ot=Gn[14]/(Gn[10]+1),hn=(Gn[9]+1)/Gn[5],ln=(Gn[9]-1)/Gn[5],an=(Gn[8]-1)/Gn[0],sn=(Xn[8]+1)/Xn[0],yn=oi*an,_n=oi*sn,pn=Pn/(-an+sn),Jn=pn*-an;if(En.matrixWorld.decompose(rn.position,rn.quaternion,rn.scale),rn.translateX(Jn),rn.translateZ(pn),rn.matrixWorld.compose(rn.position,rn.quaternion,rn.scale),rn.matrixWorldInverse.copy(rn.matrixWorld).invert(),Gn[10]===-1)rn.projectionMatrix.copy(En.projectionMatrix),rn.projectionMatrixInverse.copy(En.projectionMatrixInverse);else{let $n=oi+pn,Qn=Ot+pn,Nt=yn-Jn,Rt=_n+(Pn-Jn),Wt=hn*Ot/Qn*$n,nn=ln*Ot/Qn*$n;rn.projectionMatrix.makePerspective(Nt,Rt,Wt,nn,$n,Qn),rn.projectionMatrixInverse.copy(rn.projectionMatrix).invert()}}function bn(rn,En){if(En===null)rn.matrixWorld.copy(rn.matrix);else rn.matrixWorld.multiplyMatrices(En.matrixWorld,rn.matrix);rn.matrixWorldInverse.copy(rn.matrixWorld).invert()}this.updateCamera=function(rn){if(mt===null)return;let{near:En,far:vn}=rn;if(It.texture!==null){if(It.depthNear>0)En=It.depthNear;if(It.depthFar>0)vn=It.depthFar}if(kt.near=Ut.near=$t.near=En,kt.far=Ut.far=$t.far=vn,Kt!==kt.near||jt!==kt.far)mt.updateRenderState({depthNear:kt.near,depthFar:kt.far}),Kt=kt.near,jt=kt.far;kt.layers.mask=rn.layers.mask|6,$t.layers.mask=kt.layers.mask&3,Ut.layers.mask=kt.layers.mask&5;let Pn=rn.parent,Gn=kt.cameras;bn(kt,Pn);for(let Xn=0;Xn<Gn.length;Xn++)bn(Gn[Xn],Pn);if(Gn.length===2)Sn(kt,$t,Ut);else kt.projectionMatrix.copy($t.projectionMatrix);kn(rn,kt,Pn)};function kn(rn,En,vn){if(vn===null)rn.matrix.copy(En.matrixWorld);else rn.matrix.copy(vn.matrixWorld),rn.matrix.invert(),rn.matrix.multiply(En.matrixWorld);if(rn.matrix.decompose(rn.position,rn.quaternion,rn.scale),rn.updateMatrixWorld(!0),rn.projectionMatrix.copy(En.projectionMatrix),rn.projectionMatrixInverse.copy(En.projectionMatrixInverse),rn.isPerspectiveCamera)rn.fov=ws*2*Math.atan(1/rn.projectionMatrix.elements[5]),rn.zoom=1}this.getCamera=function(){return kt},this.getFoveation=function(){if(bt===null&&Et===null)return;return vt},this.setFoveation=function(rn){if(vt=rn,bt!==null)bt.fixedFoveation=rn;if(Et!==null&&Et.fixedFoveation!==void 0)Et.fixedFoveation=rn},this.hasDepthSensing=function(){return It.texture!==null},this.getDepthSensingMesh=function(){return It.getMesh(kt)},this.getCameraTexture=function(rn){return Tt[rn]};let Zn=null;function di(rn,En){if(Mt=En.getViewerPose(yt||_t),At=En,Mt!==null){let vn=Mt.views;if(Et!==null)ut.setRenderTargetFramebuffer(Lt,Et.framebuffer),ut.setRenderTarget(Lt);let Pn=!1;if(vn.length!==kt.cameras.length)kt.cameras.length=0,Pn=!0;for(let Ot=0;Ot<vn.length;Ot++){let hn=vn[Ot],ln=null;if(Et!==null)ln=Et.getViewport(hn);else{let sn=St.getViewSubImage(bt,hn);if(ln=sn.viewport,Ot===0)ut.setRenderTargetTextures(Lt,sn.colorTexture,sn.depthStencilTexture),ut.setRenderTarget(Lt)}let an=Dt[Ot];if(an===void 0)an=new E,an.layers.enable(Ot),an.viewport=new ri,Dt[Ot]=an;if(an.matrix.fromArray(hn.transform.matrix),an.matrix.decompose(an.position,an.quaternion,an.scale),an.projectionMatrix.fromArray(hn.projectionMatrix),an.projectionMatrixInverse.copy(an.projectionMatrix).invert(),an.viewport.set(ln.x,ln.y,ln.width,ln.height),Ot===0)kt.matrix.copy(an.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale);if(Pn===!0)kt.cameras.push(an)}let Gn=mt.enabledFeatures;if(Gn&&Gn.includes("depth-sensing")&&mt.depthUsage=="gpu-optimized"&&Ct){St=pt.getBinding();let Ot=St.getDepthInformation(vn[0]);if(Ot&&Ot.isValid&&Ot.texture)It.init(Ot,mt.renderState)}if(Gn&&Gn.includes("camera-access")&&Ct){ut.state.unbindTexture(),St=pt.getBinding();for(let Ot=0;Ot<vn.length;Ot++){let hn=vn[Ot].camera;if(hn){let ln=Tt[hn];if(!ln)ln=new Pa,Tt[hn]=ln;let an=St.getCameraImage(hn);ln.sourceTexture=an}}}}for(let vn=0;vn<Ft.length;vn++){let Pn=Vt[vn],Gn=Ft[vn];if(Pn!==null&&Gn!==void 0)Gn.update(Pn,En,yt||_t)}if(Zn)Zn(rn,En);if(En.detectedPlanes)pt.dispatchEvent({type:"planesdetected",data:En});At=null}let ii=new ru;ii.setAnimationLoop(di),this.setAnimationLoop=function(rn){Zn=rn},this.dispose=function(){}}}var Ds=new qi,b_=new s;function E_(ut,ft){function pt(Tt,wt){if(Tt.matrixAutoUpdate===!0)Tt.updateMatrix();wt.value.copy(Tt.matrix)}function mt(Tt,wt){if(wt.color.getRGB(Tt.fogColor.value,rl(ut)),wt.isFog)Tt.fogNear.value=wt.near,Tt.fogFar.value=wt.far;else if(wt.isFogExp2)Tt.fogDensity.value=wt.density}function gt(Tt,wt,Bt,Lt,Ft){if(wt.isMeshBasicMaterial)_t(Tt,wt);else if(wt.isMeshLambertMaterial)_t(Tt,wt);else if(wt.isMeshToonMaterial)_t(Tt,wt),bt(Tt,wt);else if(wt.isMeshPhongMaterial)_t(Tt,wt),St(Tt,wt);else if(wt.isMeshStandardMaterial){if(_t(Tt,wt),Et(Tt,wt),wt.isMeshPhysicalMaterial)At(Tt,wt,Ft)}else if(wt.isMeshMatcapMaterial)_t(Tt,wt),Ct(Tt,wt);else if(wt.isMeshDepthMaterial)_t(Tt,wt);else if(wt.isMeshDistanceMaterial)_t(Tt,wt),It(Tt,wt);else if(wt.isMeshNormalMaterial)_t(Tt,wt);else if(wt.isLineBasicMaterial){if(xt(Tt,wt),wt.isLineDashedMaterial)vt(Tt,wt)}else if(wt.isPointsMaterial)yt(Tt,wt,Bt,Lt);else if(wt.isSpriteMaterial)Mt(Tt,wt);else if(wt.isShadowMaterial)Tt.color.value.copy(wt.color),Tt.opacity.value=wt.opacity;else if(wt.isShaderMaterial)wt.uniformsNeedUpdate=!1}function _t(Tt,wt){if(Tt.opacity.value=wt.opacity,wt.color)Tt.diffuse.value.copy(wt.color);if(wt.emissive)Tt.emissive.value.copy(wt.emissive).multiplyScalar(wt.emissiveIntensity);if(wt.map)Tt.map.value=wt.map,pt(wt.map,Tt.mapTransform);if(wt.alphaMap)Tt.alphaMap.value=wt.alphaMap,pt(wt.alphaMap,Tt.alphaMapTransform);if(wt.bumpMap){if(Tt.bumpMap.value=wt.bumpMap,pt(wt.bumpMap,Tt.bumpMapTransform),Tt.bumpScale.value=wt.bumpScale,wt.side===Ui)Tt.bumpScale.value*=-1}if(wt.normalMap){if(Tt.normalMap.value=wt.normalMap,pt(wt.normalMap,Tt.normalMapTransform),Tt.normalScale.value.copy(wt.normalScale),wt.side===Ui)Tt.normalScale.value.negate()}if(wt.displacementMap)Tt.displacementMap.value=wt.displacementMap,pt(wt.displacementMap,Tt.displacementMapTransform),Tt.displacementScale.value=wt.displacementScale,Tt.displacementBias.value=wt.displacementBias;if(wt.emissiveMap)Tt.emissiveMap.value=wt.emissiveMap,pt(wt.emissiveMap,Tt.emissiveMapTransform);if(wt.specularMap)Tt.specularMap.value=wt.specularMap,pt(wt.specularMap,Tt.specularMapTransform);if(wt.alphaTest>0)Tt.alphaTest.value=wt.alphaTest;let Bt=ft.get(wt),{envMap:Lt,envMapRotation:Ft}=Bt;if(Lt){if(Tt.envMap.value=Lt,Ds.copy(Ft),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1)Ds.y*=-1,Ds.z*=-1;Tt.envMapRotation.value.setFromMatrix4(b_.makeRotationFromEuler(Ds)),Tt.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1,Tt.reflectivity.value=wt.reflectivity,Tt.ior.value=wt.ior,Tt.refractionRatio.value=wt.refractionRatio}if(wt.lightMap)Tt.lightMap.value=wt.lightMap,Tt.lightMapIntensity.value=wt.lightMapIntensity,pt(wt.lightMap,Tt.lightMapTransform);if(wt.aoMap)Tt.aoMap.value=wt.aoMap,Tt.aoMapIntensity.value=wt.aoMapIntensity,pt(wt.aoMap,Tt.aoMapTransform)}function xt(Tt,wt){if(Tt.diffuse.value.copy(wt.color),Tt.opacity.value=wt.opacity,wt.map)Tt.map.value=wt.map,pt(wt.map,Tt.mapTransform)}function vt(Tt,wt){Tt.dashSize.value=wt.dashSize,Tt.totalSize.value=wt.dashSize+wt.gapSize,Tt.scale.value=wt.scale}function yt(Tt,wt,Bt,Lt){if(Tt.diffuse.value.copy(wt.color),Tt.opacity.value=wt.opacity,Tt.size.value=wt.size*Bt,Tt.scale.value=Lt*0.5,wt.map)Tt.map.value=wt.map,pt(wt.map,Tt.uvTransform);if(wt.alphaMap)Tt.alphaMap.value=wt.alphaMap,pt(wt.alphaMap,Tt.alphaMapTransform);if(wt.alphaTest>0)Tt.alphaTest.value=wt.alphaTest}function Mt(Tt,wt){if(Tt.diffuse.value.copy(wt.color),Tt.opacity.value=wt.opacity,Tt.rotation.value=wt.rotation,wt.map)Tt.map.value=wt.map,pt(wt.map,Tt.mapTransform);if(wt.alphaMap)Tt.alphaMap.value=wt.alphaMap,pt(wt.alphaMap,Tt.alphaMapTransform);if(wt.alphaTest>0)Tt.alphaTest.value=wt.alphaTest}function St(Tt,wt){Tt.specular.value.copy(wt.specular),Tt.shininess.value=Math.max(wt.shininess,0.0001)}function bt(Tt,wt){if(wt.gradientMap)Tt.gradientMap.value=wt.gradientMap}function Et(Tt,wt){if(Tt.metalness.value=wt.metalness,wt.metalnessMap)Tt.metalnessMap.value=wt.metalnessMap,pt(wt.metalnessMap,Tt.metalnessMapTransform);if(Tt.roughness.value=wt.roughness,wt.roughnessMap)Tt.roughnessMap.value=wt.roughnessMap,pt(wt.roughnessMap,Tt.roughnessMapTransform);if(wt.envMap)Tt.envMapIntensity.value=wt.envMapIntensity}function At(Tt,wt,Bt){if(Tt.ior.value=wt.ior,wt.sheen>0){if(Tt.sheenColor.value.copy(wt.sheenColor).multiplyScalar(wt.sheen),Tt.sheenRoughness.value=wt.sheenRoughness,wt.sheenColorMap)Tt.sheenColorMap.value=wt.sheenColorMap,pt(wt.sheenColorMap,Tt.sheenColorMapTransform);if(wt.sheenRoughnessMap)Tt.sheenRoughnessMap.value=wt.sheenRoughnessMap,pt(wt.sheenRoughnessMap,Tt.sheenRoughnessMapTransform)}if(wt.clearcoat>0){if(Tt.clearcoat.value=wt.clearcoat,Tt.clearcoatRoughness.value=wt.clearcoatRoughness,wt.clearcoatMap)Tt.clearcoatMap.value=wt.clearcoatMap,pt(wt.clearcoatMap,Tt.clearcoatMapTransform);if(wt.clearcoatRoughnessMap)Tt.clearcoatRoughnessMap.value=wt.clearcoatRoughnessMap,pt(wt.clearcoatRoughnessMap,Tt.clearcoatRoughnessMapTransform);if(wt.clearcoatNormalMap){if(Tt.clearcoatNormalMap.value=wt.clearcoatNormalMap,pt(wt.clearcoatNormalMap,Tt.clearcoatNormalMapTransform),Tt.clearcoatNormalScale.value.copy(wt.clearcoatNormalScale),wt.side===Ui)Tt.clearcoatNormalScale.value.negate()}}if(wt.dispersion>0)Tt.dispersion.value=wt.dispersion;if(wt.iridescence>0){if(Tt.iridescence.value=wt.iridescence,Tt.iridescenceIOR.value=wt.iridescenceIOR,Tt.iridescenceThicknessMinimum.value=wt.iridescenceThicknessRange[0],Tt.iridescenceThicknessMaximum.value=wt.iridescenceThicknessRange[1],wt.iridescenceMap)Tt.iridescenceMap.value=wt.iridescenceMap,pt(wt.iridescenceMap,Tt.iridescenceMapTransform);if(wt.iridescenceThicknessMap)Tt.iridescenceThicknessMap.value=wt.iridescenceThicknessMap,pt(wt.iridescenceThicknessMap,Tt.iridescenceThicknessMapTransform)}if(wt.transmission>0){if(Tt.transmission.value=wt.transmission,Tt.transmissionSamplerMap.value=Bt.texture,Tt.transmissionSamplerSize.value.set(Bt.width,Bt.height),wt.transmissionMap)Tt.transmissionMap.value=wt.transmissionMap,pt(wt.transmissionMap,Tt.transmissionMapTransform);if(Tt.thickness.value=wt.thickness,wt.thicknessMap)Tt.thicknessMap.value=wt.thicknessMap,pt(wt.thicknessMap,Tt.thicknessMapTransform);Tt.attenuationDistance.value=wt.attenuationDistance,Tt.attenuationColor.value.copy(wt.attenuationColor)}if(wt.anisotropy>0){if(Tt.anisotropyVector.value.set(wt.anisotropy*Math.cos(wt.anisotropyRotation),wt.anisotropy*Math.sin(wt.anisotropyRotation)),wt.anisotropyMap)Tt.anisotropyMap.value=wt.anisotropyMap,pt(wt.anisotropyMap,Tt.anisotropyMapTransform)}if(Tt.specularIntensity.value=wt.specularIntensity,Tt.specularColor.value.copy(wt.specularColor),wt.specularColorMap)Tt.specularColorMap.value=wt.specularColorMap,pt(wt.specularColorMap,Tt.specularColorMapTransform);if(wt.specularIntensityMap)Tt.specularIntensityMap.value=wt.specularIntensityMap,pt(wt.specularIntensityMap,Tt.specularIntensityMapTransform)}function Ct(Tt,wt){if(wt.matcap)Tt.matcap.value=wt.matcap}function It(Tt,wt){let Bt=ft.get(wt).light;Tt.referencePosition.value.setFromMatrixPosition(Bt.matrixWorld),Tt.nearDistance.value=Bt.shadow.camera.near,Tt.farDistance.value=Bt.shadow.camera.far}return{refreshFogUniforms:mt,refreshMaterialUniforms:gt}}function T_(ut,ft,pt,mt){let gt={},_t={},xt=[],vt=ut.getParameter(ut.MAX_UNIFORM_BUFFER_BINDINGS);function yt(Bt,Lt){let Ft=Lt.program;mt.uniformBlockBinding(Bt,Ft)}function Mt(Bt,Lt){let Ft=gt[Bt.id];if(Ft===void 0)Ct(Bt),Ft=St(Bt),gt[Bt.id]=Ft,Bt.addEventListener("dispose",Tt);let Vt=Lt.program;mt.updateUBOMapping(Bt,Vt);let zt=ft.render.frame;if(_t[Bt.id]!==zt)Et(Bt),_t[Bt.id]=zt}function St(Bt){let Lt=bt();Bt.__bindingPointIndex=Lt;let Ft=ut.createBuffer(),{__size:Vt,usage:zt}=Bt;return ut.bindBuffer(ut.UNIFORM_BUFFER,Ft),ut.bufferData(ut.UNIFORM_BUFFER,Vt,zt),ut.bindBuffer(ut.UNIFORM_BUFFER,null),ut.bindBufferBase(ut.UNIFORM_BUFFER,Lt,Ft),Ft}function bt(){for(let Bt=0;Bt<vt;Bt++)if(xt.indexOf(Bt)===-1)return xt.push(Bt),Bt;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function Et(Bt){let Lt=gt[Bt.id],{uniforms:Ft,__cache:Vt}=Bt;ut.bindBuffer(ut.UNIFORM_BUFFER,Lt);for(let zt=0,Ht=Ft.length;zt<Ht;zt++){let $t=Array.isArray(Ft[zt])?Ft[zt]:[Ft[zt]];for(let Ut=0,Dt=$t.length;Ut<Dt;Ut++){let kt=$t[Ut];if(At(kt,zt,Ut,Vt)===!0){let Kt=kt.__offset,jt=Array.isArray(kt.value)?kt.value:[kt.value],Zt=0;for(let on=0;on<jt.length;on++){let tn=jt[on],dn=It(tn);if(typeof tn==="number"||typeof tn==="boolean")kt.__data[0]=tn,ut.bufferSubData(ut.UNIFORM_BUFFER,Kt+Zt,kt.__data);else if(tn.isMatrix3)kt.__data[0]=tn.elements[0],kt.__data[1]=tn.elements[1],kt.__data[2]=tn.elements[2],kt.__data[3]=0,kt.__data[4]=tn.elements[3],kt.__data[5]=tn.elements[4],kt.__data[6]=tn.elements[5],kt.__data[7]=0,kt.__data[8]=tn.elements[6],kt.__data[9]=tn.elements[7],kt.__data[10]=tn.elements[8],kt.__data[11]=0;else tn.toArray(kt.__data,Zt),Zt+=dn.storage/Float32Array.BYTES_PER_ELEMENT}ut.bufferSubData(ut.UNIFORM_BUFFER,Kt,kt.__data)}}}ut.bindBuffer(ut.UNIFORM_BUFFER,null)}function At(Bt,Lt,Ft,Vt){let zt=Bt.value,Ht=Lt+"_"+Ft;if(Vt[Ht]===void 0){if(typeof zt==="number"||typeof zt==="boolean")Vt[Ht]=zt;else Vt[Ht]=zt.clone();return!0}else{let $t=Vt[Ht];if(typeof zt==="number"||typeof zt==="boolean"){if($t!==zt)return Vt[Ht]=zt,!0}else if($t.equals(zt)===!1)return $t.copy(zt),!0}return!1}function Ct(Bt){let Lt=Bt.uniforms,Ft=0,Vt=16;for(let Ht=0,$t=Lt.length;Ht<$t;Ht++){let Ut=Array.isArray(Lt[Ht])?Lt[Ht]:[Lt[Ht]];for(let Dt=0,kt=Ut.length;Dt<kt;Dt++){let Kt=Ut[Dt],jt=Array.isArray(Kt.value)?Kt.value:[Kt.value];for(let Zt=0,on=jt.length;Zt<on;Zt++){let tn=jt[Zt],dn=It(tn),Qt=Ft%Vt,Sn=Qt%dn.boundary,bn=Qt+Sn;if(Ft+=Sn,bn!==0&&Vt-bn<dn.storage)Ft+=Vt-bn;Kt.__data=new Float32Array(dn.storage/Float32Array.BYTES_PER_ELEMENT),Kt.__offset=Ft,Ft+=dn.storage}}}let zt=Ft%Vt;if(zt>0)Ft+=Vt-zt;return Bt.__size=Ft,Bt.__cache={},this}function It(Bt){let Lt={boundary:0,storage:0};if(typeof Bt==="number"||typeof Bt==="boolean")Lt.boundary=4,Lt.storage=4;else if(Bt.isVector2)Lt.boundary=8,Lt.storage=8;else if(Bt.isVector3||Bt.isColor)Lt.boundary=16,Lt.storage=12;else if(Bt.isVector4)Lt.boundary=16,Lt.storage=16;else if(Bt.isMatrix3)Lt.boundary=48,Lt.storage=48;else if(Bt.isMatrix4)Lt.boundary=64,Lt.storage=64;else if(Bt.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",Bt);return Lt}function Tt(Bt){let Lt=Bt.target;Lt.removeEventListener("dispose",Tt);let Ft=xt.indexOf(Lt.__bindingPointIndex);xt.splice(Ft,1),ut.deleteBuffer(gt[Lt.id]),delete gt[Lt.id],delete _t[Lt.id]}function wt(){for(let Bt in gt)ut.deleteBuffer(gt[Bt]);xt=[],gt={},_t={}}return{bind:yt,update:Mt,dispose:wt}}class ht{constructor(ut={}){let{canvas:ft=yh(),context:pt=null,depth:mt=!0,stencil:gt=!1,alpha:_t=!1,antialias:xt=!1,premultipliedAlpha:vt=!0,preserveDrawingBuffer:yt=!1,powerPreference:Mt="default",failIfMajorPerformanceCaveat:St=!1,reversedDepthBuffer:bt=!1}=ut;this.isWebGLRenderer=!0;let Et;if(pt!==null){if(typeof WebGLRenderingContext<"u"&&pt instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");Et=pt.getContextAttributes().alpha}else Et=_t;let At=new Uint32Array(4),Ct=new Int32Array(4),It=null,Tt=null,wt=[],Bt=[];this.domElement=ft,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ls,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let Lt=this,Ft=!1;this._outputColorSpace=u;let Vt=0,zt=0,Ht=null,$t=-1,Ut=null,Dt=new ri,kt=new ri,Kt=null,jt=new i(0),Zt=0,{width:on,height:tn}=ft,dn=1,Qt=null,Sn=null,bn=new ri(0,0,on,tn),kn=new ri(0,0,on,tn),Zn=!1,di=new Ur,ii=!1,rn=!1,En=new s,vn=new e,Pn=new ri,Gn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xn=!1;function oi(){return Ht===null?dn:1}let Ot=pt;function hn(Pt,Xt){return ft.getContext(Pt,Xt)}try{let Pt={alpha:!0,depth:mt,stencil:gt,antialias:xt,premultipliedAlpha:vt,preserveDrawingBuffer:yt,powerPreference:Mt,failIfMajorPerformanceCaveat:St};if("setAttribute"in ft)ft.setAttribute("data-engine",`three.js r${Rc}`);if(ft.addEventListener("webglcontextlost",An,!1),ft.addEventListener("webglcontextrestored",Mn,!1),ft.addEventListener("webglcontextcreationerror",Dn,!1),Ot===null){if(Ot=hn("webgl2",Pt),Ot===null)if(hn("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(Pt){throw console.error("THREE.WebGLRenderer: "+Pt.message),Pt}let ln,an,sn,yn,_n,pn,Jn,$n,Qn,Nt,Rt,Wt,nn,un,en,In,xn,Un,Vn,gn,Rn,On,Bn,Cn;function ei(){if(ln=new Vm(Ot),ln.init(),On=new y_(Ot,ln),an=new Fm(Ot,ln,ut,On),sn=new x_(Ot,ln),an.reversedDepthBuffer&&bt)sn.buffers.depth.setReversed(!0);yn=new qm(Ot),_n=new r_,pn=new v_(Ot,ln,sn,_n,an,On,yn),Jn=new Bm(Lt),$n=new Gm(Lt),Qn=new Kd(Ot),Bn=new Um(Ot,Qn),Nt=new Wm(Ot,Qn,yn,Bn),Rt=new Zm(Ot,Nt,Qn,yn),Vn=new Ym(Ot,an,pn),In=new Om(_n),Wt=new s_(Lt,Jn,$n,ln,an,Bn,In),nn=new E_(Lt,_n),un=new o_,en=new f_(ln),Un=new Dm(Lt,Jn,$n,sn,Rt,Et,vt),xn=new g_(Lt,Rt,an),Cn=new T_(Ot,yn,an,sn),gn=new Nm(Ot,ln,yn),Rn=new Xm(Ot,ln,yn),yn.programs=Wt.programs,Lt.capabilities=an,Lt.extensions=ln,Lt.properties=_n,Lt.renderLists=un,Lt.shadowMap=xn,Lt.state=sn,Lt.info=yn}ei();let Gt=new gu(Lt,Ot);this.xr=Gt,this.getContext=function(){return Ot},this.getContextAttributes=function(){return Ot.getContextAttributes()},this.forceContextLoss=function(){let Pt=ln.get("WEBGL_lose_context");if(Pt)Pt.loseContext()},this.forceContextRestore=function(){let Pt=ln.get("WEBGL_lose_context");if(Pt)Pt.restoreContext()},this.getPixelRatio=function(){return dn},this.setPixelRatio=function(Pt){if(Pt===void 0)return;dn=Pt,this.setSize(on,tn,!1)},this.getSize=function(Pt){return Pt.set(on,tn)},this.setSize=function(Pt,Xt,Yt=!0){if(Gt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(on=Pt,tn=Xt,ft.width=Math.floor(Pt*dn),ft.height=Math.floor(Xt*dn),Yt===!0)ft.style.width=Pt+"px",ft.style.height=Xt+"px";this.setViewport(0,0,Pt,Xt)},this.getDrawingBufferSize=function(Pt){return Pt.set(on*dn,tn*dn).floor()},this.setDrawingBufferSize=function(Pt,Xt,Yt){on=Pt,tn=Xt,dn=Yt,ft.width=Math.floor(Pt*Yt),ft.height=Math.floor(Xt*Yt),this.setViewport(0,0,Pt,Xt)},this.getCurrentViewport=function(Pt){return Pt.copy(Dt)},this.getViewport=function(Pt){return Pt.copy(bn)},this.setViewport=function(Pt,Xt,Yt,Jt){if(Pt.isVector4)bn.set(Pt.x,Pt.y,Pt.z,Pt.w);else bn.set(Pt,Xt,Yt,Jt);sn.viewport(Dt.copy(bn).multiplyScalar(dn).round())},this.getScissor=function(Pt){return Pt.copy(kn)},this.setScissor=function(Pt,Xt,Yt,Jt){if(Pt.isVector4)kn.set(Pt.x,Pt.y,Pt.z,Pt.w);else kn.set(Pt,Xt,Yt,Jt);sn.scissor(kt.copy(kn).multiplyScalar(dn).round())},this.getScissorTest=function(){return Zn},this.setScissorTest=function(Pt){sn.setScissorTest(Zn=Pt)},this.setOpaqueSort=function(Pt){Qt=Pt},this.setTransparentSort=function(Pt){Sn=Pt},this.getClearColor=function(Pt){return Pt.copy(Un.getClearColor())},this.setClearColor=function(){Un.setClearColor(...arguments)},this.getClearAlpha=function(){return Un.getClearAlpha()},this.setClearAlpha=function(){Un.setClearAlpha(...arguments)},this.clear=function(Pt=!0,Xt=!0,Yt=!0){let Jt=0;if(Pt){let qt=!1;if(Ht!==null){let mn=Ht.texture.format;qt=mn===Fo||mn===No||mn===Uo}if(qt){let mn=Ht.texture.type,wn=mn===a||mn===ir||mn===Cr||mn===sr||mn===Lo||mn===Do,Nn=Un.getClearColor(),Ln=Un.getClearAlpha(),{r:Wn,g:qn,b:zn}=Nn;if(wn)At[0]=Wn,At[1]=qn,At[2]=zn,At[3]=Ln,Ot.clearBufferuiv(Ot.COLOR,0,At);else Ct[0]=Wn,Ct[1]=qn,Ct[2]=zn,Ct[3]=Ln,Ot.clearBufferiv(Ot.COLOR,0,Ct)}else Jt|=Ot.COLOR_BUFFER_BIT}if(Xt)Jt|=Ot.DEPTH_BUFFER_BIT;if(Yt)Jt|=Ot.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);Ot.clear(Jt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){ft.removeEventListener("webglcontextlost",An,!1),ft.removeEventListener("webglcontextrestored",Mn,!1),ft.removeEventListener("webglcontextcreationerror",Dn,!1),Un.dispose(),un.dispose(),en.dispose(),_n.dispose(),Jn.dispose(),$n.dispose(),Rt.dispose(),Bn.dispose(),Cn.dispose(),Wt.dispose(),Gt.dispose(),Gt.removeEventListener("sessionstart",Yi),Gt.removeEventListener("sessionend",Zi),ys.stop()};function An(Pt){Pt.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),Ft=!0}function Mn(){console.log("THREE.WebGLRenderer: Context Restored."),Ft=!1;let Pt=yn.autoReset,Xt=xn.enabled,Yt=xn.autoUpdate,Jt=xn.needsUpdate,qt=xn.type;ei(),yn.autoReset=Pt,xn.enabled=Xt,xn.autoUpdate=Yt,xn.needsUpdate=Jt,xn.type=qt}function Dn(Pt){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",Pt.statusMessage)}function fn(Pt){let Xt=Pt.target;Xt.removeEventListener("dispose",fn),cn(Xt)}function cn(Pt){Fn(Pt),_n.remove(Pt)}function Fn(Pt){let Xt=_n.get(Pt).programs;if(Xt!==void 0){if(Xt.forEach(function(Yt){Wt.releaseProgram(Yt)}),Pt.isShaderMaterial)Wt.releaseShaderCache(Pt)}}this.renderBufferDirect=function(Pt,Xt,Yt,Jt,qt,mn){if(Xt===null)Xt=Gn;let wn=qt.isMesh&&qt.matrixWorld.determinant()<0,Nn=_u(Pt,Xt,Yt,Jt,qt);sn.setMaterial(Jt,wn);let Ln=Yt.index,Wn=1;if(Jt.wireframe===!0){if(Ln=Nt.getWireframeAttribute(Yt),Ln===void 0)return;Wn=2}let qn=Yt.drawRange,zn=Yt.attributes.position,ni=qn.start*Wn,ci=(qn.start+qn.count)*Wn;if(mn!==null)ni=Math.max(ni,mn.start*Wn),ci=Math.min(ci,(mn.start+mn.count)*Wn);if(Ln!==null)ni=Math.max(ni,0),ci=Math.min(ci,Ln.count);else if(zn!==void 0&&zn!==null)ni=Math.max(ni,0),ci=Math.min(ci,zn.count);let vi=ci-ni;if(vi<0||vi===1/0)return;Bn.setup(qt,Jt,Nn,Yt,Ln);let pi,ui=gn;if(Ln!==null)pi=Qn.get(Ln),ui=Rn,ui.setIndex(pi);if(qt.isMesh)if(Jt.wireframe===!0)sn.setLineWidth(Jt.wireframeLinewidth*oi()),ui.setMode(Ot.LINES);else ui.setMode(Ot.TRIANGLES);else if(qt.isLine){let Hn=Jt.linewidth;if(Hn===void 0)Hn=1;if(sn.setLineWidth(Hn*oi()),qt.isLineSegments)ui.setMode(Ot.LINES);else if(qt.isLineLoop)ui.setMode(Ot.LINE_LOOP);else ui.setMode(Ot.LINE_STRIP)}else if(qt.isPoints)ui.setMode(Ot.POINTS);else if(qt.isSprite)ui.setMode(Ot.TRIANGLES);if(qt.isBatchedMesh)if(qt._multiDrawInstances!==null)js("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ui.renderMultiDrawInstances(qt._multiDrawStarts,qt._multiDrawCounts,qt._multiDrawCount,qt._multiDrawInstances);else if(!ln.get("WEBGL_multi_draw")){let{_multiDrawStarts:Hn,_multiDrawCounts:gi,_multiDrawCount:si}=qt,Ii=Ln?Qn.get(Ln).bytesPerElement:1,Fs=_n.get(Jt).currentProgram.getUniforms();for(let Pi=0;Pi<si;Pi++)Fs.setValue(Ot,"_gl_DrawID",Pi),ui.render(Hn[Pi]/Ii,gi[Pi])}else ui.renderMultiDraw(qt._multiDrawStarts,qt._multiDrawCounts,qt._multiDrawCount);else if(qt.isInstancedMesh)ui.renderInstances(ni,vi,qt.count);else if(Yt.isInstancedBufferGeometry){let Hn=Yt._maxInstanceCount!==void 0?Yt._maxInstanceCount:1/0,gi=Math.min(Yt.instanceCount,Hn);ui.renderInstances(ni,vi,gi)}else ui.render(ni,vi)};function Yn(Pt,Xt,Yt){if(Pt.transparent===!0&&Pt.side===h&&Pt.forceSinglePass===!1)Pt.side=Ui,Pt.needsUpdate=!0,zr(Pt,Xt,Yt),Pt.side=Q,Pt.needsUpdate=!0,zr(Pt,Xt,Yt),Pt.side=h;else zr(Pt,Xt,Yt)}this.compile=function(Pt,Xt,Yt=null){if(Yt===null)Yt=Pt;if(Tt=en.get(Yt),Tt.init(Xt),Bt.push(Tt),Yt.traverseVisible(function(qt){if(qt.isLight&&qt.layers.test(Xt.layers)){if(Tt.pushLight(qt),qt.castShadow)Tt.pushShadow(qt)}}),Pt!==Yt)Pt.traverseVisible(function(qt){if(qt.isLight&&qt.layers.test(Xt.layers)){if(Tt.pushLight(qt),qt.castShadow)Tt.pushShadow(qt)}});Tt.setupLights();let Jt=new Set;return Pt.traverse(function(qt){if(!(qt.isMesh||qt.isPoints||qt.isLine||qt.isSprite))return;let mn=qt.material;if(mn)if(Array.isArray(mn))for(let wn=0;wn<mn.length;wn++){let Nn=mn[wn];Yn(Nn,Yt,qt),Jt.add(Nn)}else Yn(mn,Yt,qt),Jt.add(mn)}),Tt=Bt.pop(),Jt},this.compileAsync=function(Pt,Xt,Yt=null){let Jt=this.compile(Pt,Xt,Yt);return new Promise((qt)=>{function mn(){if(Jt.forEach(function(wn){if(_n.get(wn).currentProgram.isReady())Jt.delete(wn)}),Jt.size===0){qt(Pt);return}setTimeout(mn,10)}if(ln.get("KHR_parallel_shader_compile")!==null)mn();else setTimeout(mn,10)})};let hi=null;function li(Pt){if(hi)hi(Pt)}function Yi(){ys.stop()}function Zi(){ys.start()}let ys=new ru;if(ys.setAnimationLoop(li),typeof self<"u")ys.setContext(self);this.setAnimationLoop=function(Pt){hi=Pt,Gt.setAnimationLoop(Pt),Pt===null?ys.stop():ys.start()},Gt.addEventListener("sessionstart",Yi),Gt.addEventListener("sessionend",Zi),this.render=function(Pt,Xt){if(Xt!==void 0&&Xt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Ft===!0)return;if(Pt.matrixWorldAutoUpdate===!0)Pt.updateMatrixWorld();if(Xt.parent===null&&Xt.matrixWorldAutoUpdate===!0)Xt.updateMatrixWorld();if(Gt.enabled===!0&&Gt.isPresenting===!0){if(Gt.cameraAutoUpdate===!0)Gt.updateCamera(Xt);Xt=Gt.getCamera()}if(Pt.isScene===!0)Pt.onBeforeRender(Lt,Pt,Xt,Ht);if(Tt=en.get(Pt,Bt.length),Tt.init(Xt),Bt.push(Tt),En.multiplyMatrices(Xt.projectionMatrix,Xt.matrixWorldInverse),di.setFromProjectionMatrix(En,tl,Xt.reversedDepth),rn=this.localClippingEnabled,ii=In.init(this.clippingPlanes,rn),It=un.get(Pt,wt.length),It.init(),wt.push(It),Gt.enabled===!0&&Gt.isPresenting===!0){let mn=Lt.xr.getDepthSensingMesh();if(mn!==null)Ga(mn,Xt,-1/0,Lt.sortObjects)}if(Ga(Pt,Xt,0,Lt.sortObjects),It.finish(),Lt.sortObjects===!0)It.sort(Qt,Sn);if(Xn=Gt.enabled===!1||Gt.isPresenting===!1||Gt.hasDepthSensing()===!1,Xn)Un.addToRenderList(It,Pt);if(this.info.render.frame++,ii===!0)In.beginShadows();let Yt=Tt.state.shadowsArray;if(xn.render(Yt,Pt,Xt),ii===!0)In.endShadows();if(this.info.autoReset===!0)this.info.reset();let Jt=It.opaque,qt=It.transmissive;if(Tt.setupLights(),Xt.isArrayCamera){let mn=Xt.cameras;if(qt.length>0)for(let wn=0,Nn=mn.length;wn<Nn;wn++){let Ln=mn[wn];Fl(Jt,qt,Pt,Ln)}if(Xn)Un.render(Pt);for(let wn=0,Nn=mn.length;wn<Nn;wn++){let Ln=mn[wn];Nl(It,Pt,Ln,Ln.viewport)}}else{if(qt.length>0)Fl(Jt,qt,Pt,Xt);if(Xn)Un.render(Pt);Nl(It,Pt,Xt)}if(Ht!==null&&zt===0)pn.updateMultisampleRenderTarget(Ht),pn.updateRenderTargetMipmap(Ht);if(Pt.isScene===!0)Pt.onAfterRender(Lt,Pt,Xt);if(Bn.resetDefaultState(),$t=-1,Ut=null,Bt.pop(),Bt.length>0){if(Tt=Bt[Bt.length-1],ii===!0)In.setGlobalState(Lt.clippingPlanes,Tt.state.camera)}else Tt=null;if(wt.pop(),wt.length>0)It=wt[wt.length-1];else It=null};function Ga(Pt,Xt,Yt,Jt){if(Pt.visible===!1)return;if(Pt.layers.test(Xt.layers)){if(Pt.isGroup)Yt=Pt.renderOrder;else if(Pt.isLOD){if(Pt.autoUpdate===!0)Pt.update(Xt)}else if(Pt.isLight){if(Tt.pushLight(Pt),Pt.castShadow)Tt.pushShadow(Pt)}else if(Pt.isSprite){if(!Pt.frustumCulled||di.intersectsSprite(Pt)){if(Jt)Pn.setFromMatrixPosition(Pt.matrixWorld).applyMatrix4(En);let wn=Rt.update(Pt),Nn=Pt.material;if(Nn.visible)It.push(Pt,wn,Nn,Yt,Pn.z,null)}}else if(Pt.isMesh||Pt.isLine||Pt.isPoints){if(!Pt.frustumCulled||di.intersectsObject(Pt)){let wn=Rt.update(Pt),Nn=Pt.material;if(Jt){if(Pt.boundingSphere!==void 0){if(Pt.boundingSphere===null)Pt.computeBoundingSphere();Pn.copy(Pt.boundingSphere.center)}else{if(wn.boundingSphere===null)wn.computeBoundingSphere();Pn.copy(wn.boundingSphere.center)}Pn.applyMatrix4(Pt.matrixWorld).applyMatrix4(En)}if(Array.isArray(Nn)){let Ln=wn.groups;for(let Wn=0,qn=Ln.length;Wn<qn;Wn++){let zn=Ln[Wn],ni=Nn[zn.materialIndex];if(ni&&ni.visible)It.push(Pt,wn,ni,Yt,Pn.z,zn)}}else if(Nn.visible)It.push(Pt,wn,Nn,Yt,Pn.z,null)}}}let mn=Pt.children;for(let wn=0,Nn=mn.length;wn<Nn;wn++)Ga(mn[wn],Xt,Yt,Jt)}function Nl(Pt,Xt,Yt,Jt){let{opaque:qt,transmissive:mn,transparent:wn}=Pt;if(Tt.setupLightsView(Yt),ii===!0)In.setGlobalState(Lt.clippingPlanes,Yt);if(Jt)sn.viewport(Dt.copy(Jt));if(qt.length>0)Br(qt,Xt,Yt);if(mn.length>0)Br(mn,Xt,Yt);if(wn.length>0)Br(wn,Xt,Yt);sn.buffers.depth.setTest(!0),sn.buffers.depth.setMask(!0),sn.buffers.color.setMask(!0),sn.setPolygonOffset(!1)}function Fl(Pt,Xt,Yt,Jt){if((Yt.isScene===!0?Yt.overrideMaterial:null)!==null)return;if(Tt.state.transmissionRenderTarget[Jt.id]===void 0)Tt.state.transmissionRenderTarget[Jt.id]=new cs(1,1,{generateMipmaps:!0,type:ln.has("EXT_color_buffer_half_float")||ln.has("EXT_color_buffer_float")?x:a,minFilter:I,samples:4,stencilBuffer:gt,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:o.workingColorSpace});let mn=Tt.state.transmissionRenderTarget[Jt.id],wn=Jt.viewport||Dt;mn.setSize(wn.z*Lt.transmissionResolutionScale,wn.w*Lt.transmissionResolutionScale);let Nn=Lt.getRenderTarget(),Ln=Lt.getActiveCubeFace(),Wn=Lt.getActiveMipmapLevel();if(Lt.setRenderTarget(mn),Lt.getClearColor(jt),Zt=Lt.getClearAlpha(),Zt<1)Lt.setClearColor(16777215,0.5);if(Lt.clear(),Xn)Un.render(Yt);let qn=Lt.toneMapping;Lt.toneMapping=ls;let zn=Jt.viewport;if(Jt.viewport!==void 0)Jt.viewport=void 0;if(Tt.setupLightsView(Jt),ii===!0)In.setGlobalState(Lt.clippingPlanes,Jt);if(Br(Pt,Yt,Jt),pn.updateMultisampleRenderTarget(mn),pn.updateRenderTargetMipmap(mn),ln.has("WEBGL_multisampled_render_to_texture")===!1){let ni=!1;for(let ci=0,vi=Xt.length;ci<vi;ci++){let pi=Xt[ci],{object:ui,geometry:Hn,material:gi,group:si}=pi;if(gi.side===h&&ui.layers.test(Jt.layers)){let Ii=gi.side;gi.side=Ui,gi.needsUpdate=!0,Ol(ui,Yt,Jt,Hn,gi,si),gi.side=Ii,gi.needsUpdate=!0,ni=!0}}if(ni===!0)pn.updateMultisampleRenderTarget(mn),pn.updateRenderTargetMipmap(mn)}if(Lt.setRenderTarget(Nn,Ln,Wn),Lt.setClearColor(jt,Zt),zn!==void 0)Jt.viewport=zn;Lt.toneMapping=qn}function Br(Pt,Xt,Yt){let Jt=Xt.isScene===!0?Xt.overrideMaterial:null;for(let qt=0,mn=Pt.length;qt<mn;qt++){let wn=Pt[qt],{object:Nn,geometry:Ln,group:Wn,material:qn}=wn;if(qn.allowOverride===!0&&Jt!==null)qn=Jt;if(Nn.layers.test(Yt.layers))Ol(Nn,Xt,Yt,Ln,qn,Wn)}}function Ol(Pt,Xt,Yt,Jt,qt,mn){if(Pt.onBeforeRender(Lt,Xt,Yt,Jt,qt,mn),Pt.modelViewMatrix.multiplyMatrices(Yt.matrixWorldInverse,Pt.matrixWorld),Pt.normalMatrix.getNormalMatrix(Pt.modelViewMatrix),qt.onBeforeRender(Lt,Xt,Yt,Jt,Pt,mn),qt.transparent===!0&&qt.side===h&&qt.forceSinglePass===!1)qt.side=Ui,qt.needsUpdate=!0,Lt.renderBufferDirect(Yt,Xt,Jt,qt,Pt,mn),qt.side=Q,qt.needsUpdate=!0,Lt.renderBufferDirect(Yt,Xt,Jt,qt,Pt,mn),qt.side=h;else Lt.renderBufferDirect(Yt,Xt,Jt,qt,Pt,mn);Pt.onAfterRender(Lt,Xt,Yt,Jt,qt,mn)}function zr(Pt,Xt,Yt){if(Xt.isScene!==!0)Xt=Gn;let Jt=_n.get(Pt),qt=Tt.state.lights,mn=Tt.state.shadowsArray,wn=qt.state.version,Nn=Wt.getParameters(Pt,qt.state,mn,Xt,Yt),Ln=Wt.getProgramCacheKey(Nn),Wn=Jt.programs;if(Jt.environment=Pt.isMeshStandardMaterial?Xt.environment:null,Jt.fog=Xt.fog,Jt.envMap=(Pt.isMeshStandardMaterial?$n:Jn).get(Pt.envMap||Jt.environment),Jt.envMapRotation=Jt.environment!==null&&Pt.envMap===null?Xt.environmentRotation:Pt.envMapRotation,Wn===void 0)Pt.addEventListener("dispose",fn),Wn=new Map,Jt.programs=Wn;let qn=Wn.get(Ln);if(qn!==void 0){if(Jt.currentProgram===qn&&Jt.lightsStateVersion===wn)return zl(Pt,Nn),qn}else Nn.uniforms=Wt.getUniforms(Pt),Pt.onBeforeCompile(Nn,Lt),qn=Wt.acquireProgram(Nn,Ln),Wn.set(Ln,qn),Jt.uniforms=Nn.uniforms;let zn=Jt.uniforms;if(!Pt.isShaderMaterial&&!Pt.isRawShaderMaterial||Pt.clipping===!0)zn.clippingPlanes=In.uniform;if(zl(Pt,Nn),Jt.needsLights=vu(Pt),Jt.lightsStateVersion=wn,Jt.needsLights)zn.ambientLightColor.value=qt.state.ambient,zn.lightProbe.value=qt.state.probe,zn.directionalLights.value=qt.state.directional,zn.directionalLightShadows.value=qt.state.directionalShadow,zn.spotLights.value=qt.state.spot,zn.spotLightShadows.value=qt.state.spotShadow,zn.rectAreaLights.value=qt.state.rectArea,zn.ltc_1.value=qt.state.rectAreaLTC1,zn.ltc_2.value=qt.state.rectAreaLTC2,zn.pointLights.value=qt.state.point,zn.pointLightShadows.value=qt.state.pointShadow,zn.hemisphereLights.value=qt.state.hemi,zn.directionalShadowMap.value=qt.state.directionalShadowMap,zn.directionalShadowMatrix.value=qt.state.directionalShadowMatrix,zn.spotShadowMap.value=qt.state.spotShadowMap,zn.spotLightMatrix.value=qt.state.spotLightMatrix,zn.spotLightMap.value=qt.state.spotLightMap,zn.pointShadowMap.value=qt.state.pointShadowMap,zn.pointShadowMatrix.value=qt.state.pointShadowMatrix;return Jt.currentProgram=qn,Jt.uniformsList=null,qn}function Bl(Pt){if(Pt.uniformsList===null){let Xt=Pt.currentProgram.getUniforms();Pt.uniformsList=Or.seqWithValue(Xt.seq,Pt.uniforms)}return Pt.uniformsList}function zl(Pt,Xt){let Yt=_n.get(Pt);Yt.outputColorSpace=Xt.outputColorSpace,Yt.batching=Xt.batching,Yt.batchingColor=Xt.batchingColor,Yt.instancing=Xt.instancing,Yt.instancingColor=Xt.instancingColor,Yt.instancingMorph=Xt.instancingMorph,Yt.skinning=Xt.skinning,Yt.morphTargets=Xt.morphTargets,Yt.morphNormals=Xt.morphNormals,Yt.morphColors=Xt.morphColors,Yt.morphTargetsCount=Xt.morphTargetsCount,Yt.numClippingPlanes=Xt.numClippingPlanes,Yt.numIntersection=Xt.numClipIntersection,Yt.vertexAlphas=Xt.vertexAlphas,Yt.vertexTangents=Xt.vertexTangents,Yt.toneMapping=Xt.toneMapping}function _u(Pt,Xt,Yt,Jt,qt){if(Xt.isScene!==!0)Xt=Gn;pn.resetTextureUnits();let mn=Xt.fog,wn=Jt.isMeshStandardMaterial?Xt.environment:null,Nn=Ht===null?Lt.outputColorSpace:Ht.isXRRenderTarget===!0?Ht.texture.colorSpace:m,Ln=(Jt.isMeshStandardMaterial?$n:Jn).get(Jt.envMap||wn),Wn=Jt.vertexColors===!0&&!!Yt.attributes.color&&Yt.attributes.color.itemSize===4,qn=!!Yt.attributes.tangent&&(!!Jt.normalMap||Jt.anisotropy>0),zn=!!Yt.morphAttributes.position,ni=!!Yt.morphAttributes.normal,ci=!!Yt.morphAttributes.color,vi=ls;if(Jt.toneMapped){if(Ht===null||Ht.isXRRenderTarget===!0)vi=Lt.toneMapping}let pi=Yt.morphAttributes.position||Yt.morphAttributes.normal||Yt.morphAttributes.color,ui=pi!==void 0?pi.length:0,Hn=_n.get(Jt),gi=Tt.state.lights;if(ii===!0){if(rn===!0||Pt!==Ut){let wi=Pt===Ut&&Jt.id===$t;In.setState(Jt,Pt,wi)}}let si=!1;if(Jt.version===Hn.__version){if(Hn.needsLights&&Hn.lightsStateVersion!==gi.state.version)si=!0;else if(Hn.outputColorSpace!==Nn)si=!0;else if(qt.isBatchedMesh&&Hn.batching===!1)si=!0;else if(!qt.isBatchedMesh&&Hn.batching===!0)si=!0;else if(qt.isBatchedMesh&&Hn.batchingColor===!0&&qt.colorTexture===null)si=!0;else if(qt.isBatchedMesh&&Hn.batchingColor===!1&&qt.colorTexture!==null)si=!0;else if(qt.isInstancedMesh&&Hn.instancing===!1)si=!0;else if(!qt.isInstancedMesh&&Hn.instancing===!0)si=!0;else if(qt.isSkinnedMesh&&Hn.skinning===!1)si=!0;else if(!qt.isSkinnedMesh&&Hn.skinning===!0)si=!0;else if(qt.isInstancedMesh&&Hn.instancingColor===!0&&qt.instanceColor===null)si=!0;else if(qt.isInstancedMesh&&Hn.instancingColor===!1&&qt.instanceColor!==null)si=!0;else if(qt.isInstancedMesh&&Hn.instancingMorph===!0&&qt.morphTexture===null)si=!0;else if(qt.isInstancedMesh&&Hn.instancingMorph===!1&&qt.morphTexture!==null)si=!0;else if(Hn.envMap!==Ln)si=!0;else if(Jt.fog===!0&&Hn.fog!==mn)si=!0;else if(Hn.numClippingPlanes!==void 0&&(Hn.numClippingPlanes!==In.numPlanes||Hn.numIntersection!==In.numIntersection))si=!0;else if(Hn.vertexAlphas!==Wn)si=!0;else if(Hn.vertexTangents!==qn)si=!0;else if(Hn.morphTargets!==zn)si=!0;else if(Hn.morphNormals!==ni)si=!0;else if(Hn.morphColors!==ci)si=!0;else if(Hn.toneMapping!==vi)si=!0;else if(Hn.morphTargetsCount!==ui)si=!0}else si=!0,Hn.__version=Jt.version;let Ii=Hn.currentProgram;if(si===!0)Ii=zr(Jt,Xt,qt);let Fs=!1,Pi=!1,cr=!1,_i=Ii.getUniforms(),Fi=Hn.uniforms;if(sn.useProgram(Ii.program))Fs=!0,Pi=!0,cr=!0;if(Jt.id!==$t)$t=Jt.id,Pi=!0;if(Fs||Ut!==Pt){if(sn.buffers.depth.getReversed()&&Pt.reversedDepth!==!0)Pt._reversedDepth=!0,Pt.updateProjectionMatrix();_i.setValue(Ot,"projectionMatrix",Pt.projectionMatrix),_i.setValue(Ot,"viewMatrix",Pt.matrixWorldInverse);let Ci=_i.map.cameraPosition;if(Ci!==void 0)Ci.setValue(Ot,vn.setFromMatrixPosition(Pt.matrixWorld));if(an.logarithmicDepthBuffer)_i.setValue(Ot,"logDepthBufFC",2/(Math.log(Pt.far+1)/Math.LN2));if(Jt.isMeshPhongMaterial||Jt.isMeshToonMaterial||Jt.isMeshLambertMaterial||Jt.isMeshBasicMaterial||Jt.isMeshStandardMaterial||Jt.isShaderMaterial)_i.setValue(Ot,"isOrthographic",Pt.isOrthographicCamera===!0);if(Ut!==Pt)Ut=Pt,Pi=!0,cr=!0}if(qt.isSkinnedMesh){_i.setOptional(Ot,qt,"bindMatrix"),_i.setOptional(Ot,qt,"bindMatrixInverse");let wi=qt.skeleton;if(wi){if(wi.boneTexture===null)wi.computeBoneTexture();_i.setValue(Ot,"boneTexture",wi.boneTexture,pn)}}if(qt.isBatchedMesh){if(_i.setOptional(Ot,qt,"batchingTexture"),_i.setValue(Ot,"batchingTexture",qt._matricesTexture,pn),_i.setOptional(Ot,qt,"batchingIdTexture"),_i.setValue(Ot,"batchingIdTexture",qt._indirectTexture,pn),_i.setOptional(Ot,qt,"batchingColorTexture"),qt._colorsTexture!==null)_i.setValue(Ot,"batchingColorTexture",qt._colorsTexture,pn)}let Oi=Yt.morphAttributes;if(Oi.position!==void 0||Oi.normal!==void 0||Oi.color!==void 0)Vn.update(qt,Yt,Ii);if(Pi||Hn.receiveShadow!==qt.receiveShadow)Hn.receiveShadow=qt.receiveShadow,_i.setValue(Ot,"receiveShadow",qt.receiveShadow);if(Jt.isMeshGouraudMaterial&&Jt.envMap!==null)Fi.envMap.value=Ln,Fi.flipEnvMap.value=Ln.isCubeTexture&&Ln.isRenderTargetTexture===!1?-1:1;if(Jt.isMeshStandardMaterial&&Jt.envMap===null&&Xt.environment!==null)Fi.envMapIntensity.value=Xt.environmentIntensity;if(Pi){if(_i.setValue(Ot,"toneMappingExposure",Lt.toneMappingExposure),Hn.needsLights)xu(Fi,cr);if(mn&&Jt.fog===!0)nn.refreshFogUniforms(Fi,mn);nn.refreshMaterialUniforms(Fi,Jt,dn,tn,Tt.state.transmissionRenderTarget[Pt.id]),Or.upload(Ot,Bl(Hn),Fi,pn)}if(Jt.isShaderMaterial&&Jt.uniformsNeedUpdate===!0)Or.upload(Ot,Bl(Hn),Fi,pn),Jt.uniformsNeedUpdate=!1;if(Jt.isSpriteMaterial)_i.setValue(Ot,"center",qt.center);if(_i.setValue(Ot,"modelViewMatrix",qt.modelViewMatrix),_i.setValue(Ot,"normalMatrix",qt.normalMatrix),_i.setValue(Ot,"modelMatrix",qt.matrixWorld),Jt.isShaderMaterial||Jt.isRawShaderMaterial){let wi=Jt.uniformsGroups;for(let Ci=0,Va=wi.length;Ci<Va;Ci++){let Ms=wi[Ci];Cn.update(Ms,Ii),Cn.bind(Ms,Ii)}}return Ii}function xu(Pt,Xt){Pt.ambientLightColor.needsUpdate=Xt,Pt.lightProbe.needsUpdate=Xt,Pt.directionalLights.needsUpdate=Xt,Pt.directionalLightShadows.needsUpdate=Xt,Pt.pointLights.needsUpdate=Xt,Pt.pointLightShadows.needsUpdate=Xt,Pt.spotLights.needsUpdate=Xt,Pt.spotLightShadows.needsUpdate=Xt,Pt.rectAreaLights.needsUpdate=Xt,Pt.hemisphereLights.needsUpdate=Xt}function vu(Pt){return Pt.isMeshLambertMaterial||Pt.isMeshToonMaterial||Pt.isMeshPhongMaterial||Pt.isMeshStandardMaterial||Pt.isShadowMaterial||Pt.isShaderMaterial&&Pt.lights===!0}this.getActiveCubeFace=function(){return Vt},this.getActiveMipmapLevel=function(){return zt},this.getRenderTarget=function(){return Ht},this.setRenderTargetTextures=function(Pt,Xt,Yt){let Jt=_n.get(Pt);if(Jt.__autoAllocateDepthBuffer=Pt.resolveDepthBuffer===!1,Jt.__autoAllocateDepthBuffer===!1)Jt.__useRenderToTexture=!1;_n.get(Pt.texture).__webglTexture=Xt,_n.get(Pt.depthTexture).__webglTexture=Jt.__autoAllocateDepthBuffer?void 0:Yt,Jt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(Pt,Xt){let Yt=_n.get(Pt);Yt.__webglFramebuffer=Xt,Yt.__useDefaultFramebuffer=Xt===void 0};let yu=Ot.createFramebuffer();this.setRenderTarget=function(Pt,Xt=0,Yt=0){Ht=Pt,Vt=Xt,zt=Yt;let Jt=!0,qt=null,mn=!1,wn=!1;if(Pt){let Ln=_n.get(Pt);if(Ln.__useDefaultFramebuffer!==void 0)sn.bindFramebuffer(Ot.FRAMEBUFFER,null),Jt=!1;else if(Ln.__webglFramebuffer===void 0)pn.setupRenderTarget(Pt);else if(Ln.__hasExternalTextures)pn.rebindTextures(Pt,_n.get(Pt.texture).__webglTexture,_n.get(Pt.depthTexture).__webglTexture);else if(Pt.depthBuffer){let zn=Pt.depthTexture;if(Ln.__boundDepthTexture!==zn){if(zn!==null&&_n.has(zn)&&(Pt.width!==zn.image.width||Pt.height!==zn.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pn.setupDepthRenderbuffer(Pt)}}let Wn=Pt.texture;if(Wn.isData3DTexture||Wn.isDataArrayTexture||Wn.isCompressedArrayTexture)wn=!0;let qn=_n.get(Pt).__webglFramebuffer;if(Pt.isWebGLCubeRenderTarget){if(Array.isArray(qn[Xt]))qt=qn[Xt][Yt];else qt=qn[Xt];mn=!0}else if(Pt.samples>0&&pn.useMultisampledRTT(Pt)===!1)qt=_n.get(Pt).__webglMultisampledFramebuffer;else if(Array.isArray(qn))qt=qn[Yt];else qt=qn;Dt.copy(Pt.viewport),kt.copy(Pt.scissor),Kt=Pt.scissorTest}else Dt.copy(bn).multiplyScalar(dn).floor(),kt.copy(kn).multiplyScalar(dn).floor(),Kt=Zn;if(Yt!==0)qt=yu;if(sn.bindFramebuffer(Ot.FRAMEBUFFER,qt)&&Jt)sn.drawBuffers(Pt,qt);if(sn.viewport(Dt),sn.scissor(kt),sn.setScissorTest(Kt),mn){let Ln=_n.get(Pt.texture);Ot.framebufferTexture2D(Ot.FRAMEBUFFER,Ot.COLOR_ATTACHMENT0,Ot.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,Ln.__webglTexture,Yt)}else if(wn){let Ln=Xt;for(let Wn=0;Wn<Pt.textures.length;Wn++){let qn=_n.get(Pt.textures[Wn]);Ot.framebufferTextureLayer(Ot.FRAMEBUFFER,Ot.COLOR_ATTACHMENT0+Wn,qn.__webglTexture,Yt,Ln)}}else if(Pt!==null&&Yt!==0){let Ln=_n.get(Pt.texture);Ot.framebufferTexture2D(Ot.FRAMEBUFFER,Ot.COLOR_ATTACHMENT0,Ot.TEXTURE_2D,Ln.__webglTexture,Yt)}$t=-1},this.readRenderTargetPixels=function(Pt,Xt,Yt,Jt,qt,mn,wn,Nn=0){if(!(Pt&&Pt.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ln=_n.get(Pt).__webglFramebuffer;if(Pt.isWebGLCubeRenderTarget&&wn!==void 0)Ln=Ln[wn];if(Ln){sn.bindFramebuffer(Ot.FRAMEBUFFER,Ln);try{let Wn=Pt.textures[Nn],{format:qn,type:zn}=Wn;if(!an.textureFormatReadable(qn)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!an.textureTypeReadable(zn)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(Xt>=0&&Xt<=Pt.width-Jt&&(Yt>=0&&Yt<=Pt.height-qt)){if(Pt.textures.length>1)Ot.readBuffer(Ot.COLOR_ATTACHMENT0+Nn);Ot.readPixels(Xt,Yt,Jt,qt,On.convert(qn),On.convert(zn),mn)}}finally{let Wn=Ht!==null?_n.get(Ht).__webglFramebuffer:null;sn.bindFramebuffer(Ot.FRAMEBUFFER,Wn)}}},this.readRenderTargetPixelsAsync=async function(Pt,Xt,Yt,Jt,qt,mn,wn,Nn=0){if(!(Pt&&Pt.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ln=_n.get(Pt).__webglFramebuffer;if(Pt.isWebGLCubeRenderTarget&&wn!==void 0)Ln=Ln[wn];if(Ln)if(Xt>=0&&Xt<=Pt.width-Jt&&(Yt>=0&&Yt<=Pt.height-qt)){sn.bindFramebuffer(Ot.FRAMEBUFFER,Ln);let Wn=Pt.textures[Nn],{format:qn,type:zn}=Wn;if(!an.textureFormatReadable(qn))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!an.textureTypeReadable(zn))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ni=Ot.createBuffer();if(Ot.bindBuffer(Ot.PIXEL_PACK_BUFFER,ni),Ot.bufferData(Ot.PIXEL_PACK_BUFFER,mn.byteLength,Ot.STREAM_READ),Pt.textures.length>1)Ot.readBuffer(Ot.COLOR_ATTACHMENT0+Nn);Ot.readPixels(Xt,Yt,Jt,qt,On.convert(qn),On.convert(zn),0);let ci=Ht!==null?_n.get(Ht).__webglFramebuffer:null;sn.bindFramebuffer(Ot.FRAMEBUFFER,ci);let vi=Ot.fenceSync(Ot.SYNC_GPU_COMMANDS_COMPLETE,0);return Ot.flush(),await Mh(Ot,vi,4),Ot.bindBuffer(Ot.PIXEL_PACK_BUFFER,ni),Ot.getBufferSubData(Ot.PIXEL_PACK_BUFFER,0,mn),Ot.deleteBuffer(ni),Ot.deleteSync(vi),mn}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(Pt,Xt=null,Yt=0){let Jt=Math.pow(2,-Yt),qt=Math.floor(Pt.image.width*Jt),mn=Math.floor(Pt.image.height*Jt),wn=Xt!==null?Xt.x:0,Nn=Xt!==null?Xt.y:0;pn.setTexture2D(Pt,0),Ot.copyTexSubImage2D(Ot.TEXTURE_2D,Yt,0,0,wn,Nn,qt,mn),sn.unbindTexture()};let Mu=Ot.createFramebuffer(),Su=Ot.createFramebuffer();if(this.copyTextureToTexture=function(Pt,Xt,Yt=null,Jt=null,qt=0,mn=null){if(mn===null)if(qt!==0)js("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),mn=qt,qt=0;else mn=0;let wn,Nn,Ln,Wn,qn,zn,ni,ci,vi,pi=Pt.isCompressedTexture?Pt.mipmaps[mn]:Pt.image;if(Yt!==null)wn=Yt.max.x-Yt.min.x,Nn=Yt.max.y-Yt.min.y,Ln=Yt.isBox3?Yt.max.z-Yt.min.z:1,Wn=Yt.min.x,qn=Yt.min.y,zn=Yt.isBox3?Yt.min.z:0;else{let Oi=Math.pow(2,-qt);if(wn=Math.floor(pi.width*Oi),Nn=Math.floor(pi.height*Oi),Pt.isDataArrayTexture)Ln=pi.depth;else if(Pt.isData3DTexture)Ln=Math.floor(pi.depth*Oi);else Ln=1;Wn=0,qn=0,zn=0}if(Jt!==null)ni=Jt.x,ci=Jt.y,vi=Jt.z;else ni=0,ci=0,vi=0;let ui=On.convert(Xt.format),Hn=On.convert(Xt.type),gi;if(Xt.isData3DTexture)pn.setTexture3D(Xt,0),gi=Ot.TEXTURE_3D;else if(Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)pn.setTexture2DArray(Xt,0),gi=Ot.TEXTURE_2D_ARRAY;else pn.setTexture2D(Xt,0),gi=Ot.TEXTURE_2D;Ot.pixelStorei(Ot.UNPACK_FLIP_Y_WEBGL,Xt.flipY),Ot.pixelStorei(Ot.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Xt.premultiplyAlpha),Ot.pixelStorei(Ot.UNPACK_ALIGNMENT,Xt.unpackAlignment);let si=Ot.getParameter(Ot.UNPACK_ROW_LENGTH),Ii=Ot.getParameter(Ot.UNPACK_IMAGE_HEIGHT),Fs=Ot.getParameter(Ot.UNPACK_SKIP_PIXELS),Pi=Ot.getParameter(Ot.UNPACK_SKIP_ROWS),cr=Ot.getParameter(Ot.UNPACK_SKIP_IMAGES);Ot.pixelStorei(Ot.UNPACK_ROW_LENGTH,pi.width),Ot.pixelStorei(Ot.UNPACK_IMAGE_HEIGHT,pi.height),Ot.pixelStorei(Ot.UNPACK_SKIP_PIXELS,Wn),Ot.pixelStorei(Ot.UNPACK_SKIP_ROWS,qn),Ot.pixelStorei(Ot.UNPACK_SKIP_IMAGES,zn);let _i=Pt.isDataArrayTexture||Pt.isData3DTexture,Fi=Xt.isDataArrayTexture||Xt.isData3DTexture;if(Pt.isDepthTexture){let Oi=_n.get(Pt),wi=_n.get(Xt),Ci=_n.get(Oi.__renderTarget),Va=_n.get(wi.__renderTarget);sn.bindFramebuffer(Ot.READ_FRAMEBUFFER,Ci.__webglFramebuffer),sn.bindFramebuffer(Ot.DRAW_FRAMEBUFFER,Va.__webglFramebuffer);for(let Ms=0;Ms<Ln;Ms++){if(_i)Ot.framebufferTextureLayer(Ot.READ_FRAMEBUFFER,Ot.COLOR_ATTACHMENT0,_n.get(Pt).__webglTexture,qt,zn+Ms),Ot.framebufferTextureLayer(Ot.DRAW_FRAMEBUFFER,Ot.COLOR_ATTACHMENT0,_n.get(Xt).__webglTexture,mn,vi+Ms);Ot.blitFramebuffer(Wn,qn,wn,Nn,ni,ci,wn,Nn,Ot.DEPTH_BUFFER_BIT,Ot.NEAREST)}sn.bindFramebuffer(Ot.READ_FRAMEBUFFER,null),sn.bindFramebuffer(Ot.DRAW_FRAMEBUFFER,null)}else if(qt!==0||Pt.isRenderTargetTexture||_n.has(Pt)){let Oi=_n.get(Pt),wi=_n.get(Xt);sn.bindFramebuffer(Ot.READ_FRAMEBUFFER,Mu),sn.bindFramebuffer(Ot.DRAW_FRAMEBUFFER,Su);for(let Ci=0;Ci<Ln;Ci++){if(_i)Ot.framebufferTextureLayer(Ot.READ_FRAMEBUFFER,Ot.COLOR_ATTACHMENT0,Oi.__webglTexture,qt,zn+Ci);else Ot.framebufferTexture2D(Ot.READ_FRAMEBUFFER,Ot.COLOR_ATTACHMENT0,Ot.TEXTURE_2D,Oi.__webglTexture,qt);if(Fi)Ot.framebufferTextureLayer(Ot.DRAW_FRAMEBUFFER,Ot.COLOR_ATTACHMENT0,wi.__webglTexture,mn,vi+Ci);else Ot.framebufferTexture2D(Ot.DRAW_FRAMEBUFFER,Ot.COLOR_ATTACHMENT0,Ot.TEXTURE_2D,wi.__webglTexture,mn);if(qt!==0)Ot.blitFramebuffer(Wn,qn,wn,Nn,ni,ci,wn,Nn,Ot.COLOR_BUFFER_BIT,Ot.NEAREST);else if(Fi)Ot.copyTexSubImage3D(gi,mn,ni,ci,vi+Ci,Wn,qn,wn,Nn);else Ot.copyTexSubImage2D(gi,mn,ni,ci,Wn,qn,wn,Nn)}sn.bindFramebuffer(Ot.READ_FRAMEBUFFER,null),sn.bindFramebuffer(Ot.DRAW_FRAMEBUFFER,null)}else if(Fi)if(Pt.isDataTexture||Pt.isData3DTexture)Ot.texSubImage3D(gi,mn,ni,ci,vi,wn,Nn,Ln,ui,Hn,pi.data);else if(Xt.isCompressedArrayTexture)Ot.compressedTexSubImage3D(gi,mn,ni,ci,vi,wn,Nn,Ln,ui,pi.data);else Ot.texSubImage3D(gi,mn,ni,ci,vi,wn,Nn,Ln,ui,Hn,pi);else if(Pt.isDataTexture)Ot.texSubImage2D(Ot.TEXTURE_2D,mn,ni,ci,wn,Nn,ui,Hn,pi.data);else if(Pt.isCompressedTexture)Ot.compressedTexSubImage2D(Ot.TEXTURE_2D,mn,ni,ci,pi.width,pi.height,ui,pi.data);else Ot.texSubImage2D(Ot.TEXTURE_2D,mn,ni,ci,wn,Nn,ui,Hn,pi);if(Ot.pixelStorei(Ot.UNPACK_ROW_LENGTH,si),Ot.pixelStorei(Ot.UNPACK_IMAGE_HEIGHT,Ii),Ot.pixelStorei(Ot.UNPACK_SKIP_PIXELS,Fs),Ot.pixelStorei(Ot.UNPACK_SKIP_ROWS,Pi),Ot.pixelStorei(Ot.UNPACK_SKIP_IMAGES,cr),mn===0&&Xt.generateMipmaps)Ot.generateMipmap(gi);sn.unbindTexture()},this.initRenderTarget=function(Pt){if(_n.get(Pt).__webglFramebuffer===void 0)pn.setupRenderTarget(Pt)},this.initTexture=function(Pt){if(Pt.isCubeTexture)pn.setTextureCube(Pt,0);else if(Pt.isData3DTexture)pn.setTexture3D(Pt,0);else if(Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)pn.setTexture2DArray(Pt,0);else pn.setTexture2D(Pt,0);sn.unbindTexture()},this.resetState=function(){Vt=0,zt=0,Ht=null,sn.reset(),Bn.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return tl}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(ut){this._outputColorSpace=ut;let ft=this.getContext();ft.drawingBufferColorSpace=o._getDrawingBufferColorSpace(ut),ft.unpackColorSpace=o._getUnpackColorSpace()}}
export{Q,h,We,j,fe,qe,Ke,M,ee,te,A,Ae,I,a,v,x,Me,Ie,me,S,H,z,ne,V,ie,ge,Te,se,ye,Re,_e,Ee,W,re,oe,Be,De,Le,Pe,Fe,lt,Xe,ct,ke,ve,F,u,m,dt,t,L,e,o,p,Ne,D,T,s,d,i,R,r,ae,f,g,n,k,E,l,Ue,Ye,Oe,xe,$e,Ge,le,Qe,ce,Je,He,be,Ze,je,q,de,he,et,tt,K,Se,y,ue,ze,Ve,b,N,w,C,_,X,U,O,G,nt,B,P,it,pe,st,Y,we,J,rt,Z,ot,c,at,Ce,ht};
