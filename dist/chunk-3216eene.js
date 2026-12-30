var rc="180";var ac=0,uo=1,oc=2;var fo=1,lc=2,Ji=3,K=0,Ni=1,w=2,ms=0,br=1,po=2,mo=3,go=4,cc=5,nr=100,hc=101,uc=102,dc=103,fc=104,pc=200,mc=201,gc=202,_c=203,xc=204,vc=205,yc=206,Mc=207,Sc=208,bc=209,Ec=210,Tc=211,Ac=212,wc=213,Rc=214,ua=0,da=1,fa=2,Er=3,pa=4,ma=5,ga=6,_a=7,Cc=0,Ic=1,Pc=2,os=0,Lc=1,Dc=2,Uc=3,Be=4,Nc=5,Fc=6,Oc=7;var ir=301,As=302,se=303,xa=304,Tr=306,Ae=1000,Ke=1001,Xe=1002,R=1003,re=1004;var oe=1005;var b=1006,ye=1007;var B=1008;var a=1009,Bc=1010,zc=1011,Ar=1012,_o=1013,sr=1014,_=1015,S=1016,xo=1017,vo=1018,rr=1020,De=35902,Pe=35899,kc=1021,be=1022,C=1023,va=1026,wr=1027,X=1028,yo=1029,Y=1030,Mo=1031;var So=1033,ae=33776,J=33777,le=33778,Ee=33779,Le=35840,bo=35841,ce=35842,ve=35843,ke=36196,_e=37492,Se=37496,j=37808,Eo=37809,To=37810,Ao=37811,de=37812,wo=37813,Ro=37814,Co=37815,Io=37816,Po=37817,Lo=37818,Do=37819,Uo=37820,No=37821,he=36492,Fo=36494,Fe=36495,Ne=36283,Oe=36284,Ue=36285,Ge=36286;var ht=2300,Ye=2301;var ut=0,He=1,xe=2;var Hc=3201;var Gc=0,Vc=1,O="",d="srgb",E="srgb-linear",Oo="linear",li="srgb";var Wc=512,Xc=513,qc=514,Bo=515,Yc=516,Zc=517,Jc=518,$c=519;var zo="300 es",ko=2000;class gs{addEventListener(ft,mt){if(this._listeners===void 0)this._listeners={};let gt=this._listeners;if(gt[ft]===void 0)gt[ft]=[];if(gt[ft].indexOf(mt)===-1)gt[ft].push(mt)}hasEventListener(ft,mt){let gt=this._listeners;if(gt===void 0)return!1;return gt[ft]!==void 0&&gt[ft].indexOf(mt)!==-1}removeEventListener(ft,mt){let gt=this._listeners;if(gt===void 0)return;let _t=gt[ft];if(_t!==void 0){let xt=_t.indexOf(mt);if(xt!==-1)_t.splice(xt,1)}}dispatchEvent(ft){let mt=this._listeners;if(mt===void 0)return;let gt=mt[ft.type];if(gt!==void 0){ft.target=this;let _t=gt.slice(0);for(let xt=0,vt=_t.length;xt<vt;xt++)_t[xt].call(this,ft);ft.target=null}}}var Ei=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vl=1234567,Mr=Math.PI/180,Ts=180/Math.PI;function Wi(){let ft=Math.random()*4294967295|0,mt=Math.random()*4294967295|0,gt=Math.random()*4294967295|0,_t=Math.random()*4294967295|0;return(Ei[ft&255]+Ei[ft>>8&255]+Ei[ft>>16&255]+Ei[ft>>24&255]+"-"+Ei[mt&255]+Ei[mt>>8&255]+"-"+Ei[mt>>16&15|64]+Ei[mt>>24&255]+"-"+Ei[gt&63|128]+Ei[gt>>8&255]+"-"+Ei[gt>>16&255]+Ei[gt>>24&255]+Ei[_t&255]+Ei[_t>>8&255]+Ei[_t>>16&255]+Ei[_t>>24&255]).toLowerCase()}function Kn(ft,mt,gt){return Math.max(mt,Math.min(gt,ft))}function Ho(ft,mt){return(ft%mt+mt)%mt}function $h(ft,mt,gt,_t,xt){return _t+(ft-mt)*(xt-_t)/(gt-mt)}function Kh(ft,mt,gt){if(ft!==mt)return(gt-ft)/(mt-ft);else return 0}function Sr(ft,mt,gt){return(1-gt)*ft+gt*mt}function Qh(ft,mt,gt,_t){return Sr(ft,mt,1-Math.exp(-gt*_t))}function jh(ft,mt=1){return mt-Math.abs(Ho(ft,mt*2)-mt)}function tu(ft,mt,gt){if(ft<=mt)return 0;if(ft>=gt)return 1;return ft=(ft-mt)/(gt-mt),ft*ft*(3-2*ft)}function eu(ft,mt,gt){if(ft<=mt)return 0;if(ft>=gt)return 1;return ft=(ft-mt)/(gt-mt),ft*ft*ft*(ft*(ft*6-15)+10)}function nu(ft,mt){return ft+Math.floor(Math.random()*(mt-ft+1))}function iu(ft,mt){return ft+Math.random()*(mt-ft)}function su(ft){return ft*(0.5-Math.random())}function ru(ft){if(ft!==void 0)vl=ft;let mt=vl+=1831565813;return mt=Math.imul(mt^mt>>>15,mt|1),mt^=mt+Math.imul(mt^mt>>>7,mt|61),((mt^mt>>>14)>>>0)/4294967296}function au(ft){return ft*Mr}function ou(ft){return ft*Ts}function lu(ft){return(ft&ft-1)===0&&ft!==0}function cu(ft){return Math.pow(2,Math.ceil(Math.log(ft)/Math.LN2))}function hu(ft){return Math.pow(2,Math.floor(Math.log(ft)/Math.LN2))}function uu(ft,mt,gt,_t,xt){let{cos:vt,sin:yt}=Math,Mt=vt(gt/2),St=yt(gt/2),bt=vt((mt+_t)/2),Et=yt((mt+_t)/2),Tt=vt((mt-_t)/2),At=yt((mt-_t)/2),Ct=vt((_t-mt)/2),Lt=yt((_t-mt)/2);switch(xt){case"XYX":ft.set(Mt*Et,St*Tt,St*At,Mt*bt);break;case"YZY":ft.set(St*At,Mt*Et,St*Tt,Mt*bt);break;case"ZXZ":ft.set(St*Tt,St*At,Mt*Et,Mt*bt);break;case"XZX":ft.set(Mt*Et,St*Lt,St*Ct,Mt*bt);break;case"YXY":ft.set(St*Ct,Mt*Et,St*Lt,Mt*bt);break;case"ZYZ":ft.set(St*Lt,St*Ct,Mt*Et,Mt*bt);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+xt)}}function Vi(ft,mt){switch(mt.constructor){case Float32Array:return ft;case Uint32Array:return ft/4294967295;case Uint16Array:return ft/65535;case Uint8Array:return ft/255;case Int32Array:return Math.max(ft/2147483647,-1);case Int16Array:return Math.max(ft/32767,-1);case Int8Array:return Math.max(ft/127,-1);default:throw Error("Invalid component type.")}}function ii(ft,mt){switch(mt.constructor){case Float32Array:return ft;case Uint32Array:return Math.round(ft*4294967295);case Uint16Array:return Math.round(ft*65535);case Uint8Array:return Math.round(ft*255);case Int32Array:return Math.round(ft*2147483647);case Int16Array:return Math.round(ft*32767);case Int8Array:return Math.round(ft*127);default:throw Error("Invalid component type.")}}var pt={DEG2RAD:Mr,RAD2DEG:Ts,generateUUID:Wi,clamp:Kn,euclideanModulo:Ho,mapLinear:$h,inverseLerp:Kh,lerp:Sr,damp:Qh,pingpong:jh,smoothstep:tu,smootherstep:eu,randInt:nu,randFloat:iu,randFloatSpread:su,seededRandom:ru,degToRad:au,radToDeg:ou,isPowerOfTwo:lu,ceilPowerOfTwo:cu,floorPowerOfTwo:hu,setQuaternionFromProperEuler:uu,normalize:ii,denormalize:Vi};class i{constructor(ft=0,mt=0){i.prototype.isVector2=!0,this.x=ft,this.y=mt}get width(){return this.x}set width(ft){this.x=ft}get height(){return this.y}set height(ft){this.y=ft}set(ft,mt){return this.x=ft,this.y=mt,this}setScalar(ft){return this.x=ft,this.y=ft,this}setX(ft){return this.x=ft,this}setY(ft){return this.y=ft,this}setComponent(ft,mt){switch(ft){case 0:this.x=mt;break;case 1:this.y=mt;break;default:throw Error("index is out of range: "+ft)}return this}getComponent(ft){switch(ft){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+ft)}}clone(){return new this.constructor(this.x,this.y)}copy(ft){return this.x=ft.x,this.y=ft.y,this}add(ft){return this.x+=ft.x,this.y+=ft.y,this}addScalar(ft){return this.x+=ft,this.y+=ft,this}addVectors(ft,mt){return this.x=ft.x+mt.x,this.y=ft.y+mt.y,this}addScaledVector(ft,mt){return this.x+=ft.x*mt,this.y+=ft.y*mt,this}sub(ft){return this.x-=ft.x,this.y-=ft.y,this}subScalar(ft){return this.x-=ft,this.y-=ft,this}subVectors(ft,mt){return this.x=ft.x-mt.x,this.y=ft.y-mt.y,this}multiply(ft){return this.x*=ft.x,this.y*=ft.y,this}multiplyScalar(ft){return this.x*=ft,this.y*=ft,this}divide(ft){return this.x/=ft.x,this.y/=ft.y,this}divideScalar(ft){return this.multiplyScalar(1/ft)}applyMatrix3(ft){let mt=this.x,gt=this.y,_t=ft.elements;return this.x=_t[0]*mt+_t[3]*gt+_t[6],this.y=_t[1]*mt+_t[4]*gt+_t[7],this}min(ft){return this.x=Math.min(this.x,ft.x),this.y=Math.min(this.y,ft.y),this}max(ft){return this.x=Math.max(this.x,ft.x),this.y=Math.max(this.y,ft.y),this}clamp(ft,mt){return this.x=Kn(this.x,ft.x,mt.x),this.y=Kn(this.y,ft.y,mt.y),this}clampScalar(ft,mt){return this.x=Kn(this.x,ft,mt),this.y=Kn(this.y,ft,mt),this}clampLength(ft,mt){let gt=this.length();return this.divideScalar(gt||1).multiplyScalar(Kn(gt,ft,mt))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(ft){return this.x*ft.x+this.y*ft.y}cross(ft){return this.x*ft.y-this.y*ft.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(ft){let mt=Math.sqrt(this.lengthSq()*ft.lengthSq());if(mt===0)return Math.PI/2;let gt=this.dot(ft)/mt;return Math.acos(Kn(gt,-1,1))}distanceTo(ft){return Math.sqrt(this.distanceToSquared(ft))}distanceToSquared(ft){let mt=this.x-ft.x,gt=this.y-ft.y;return mt*mt+gt*gt}manhattanDistanceTo(ft){return Math.abs(this.x-ft.x)+Math.abs(this.y-ft.y)}setLength(ft){return this.normalize().multiplyScalar(ft)}lerp(ft,mt){return this.x+=(ft.x-this.x)*mt,this.y+=(ft.y-this.y)*mt,this}lerpVectors(ft,mt,gt){return this.x=ft.x+(mt.x-ft.x)*gt,this.y=ft.y+(mt.y-ft.y)*gt,this}equals(ft){return ft.x===this.x&&ft.y===this.y}fromArray(ft,mt=0){return this.x=ft[mt],this.y=ft[mt+1],this}toArray(ft=[],mt=0){return ft[mt]=this.x,ft[mt+1]=this.y,ft}fromBufferAttribute(ft,mt){return this.x=ft.getX(mt),this.y=ft.getY(mt),this}rotateAround(ft,mt){let gt=Math.cos(mt),_t=Math.sin(mt),xt=this.x-ft.x,vt=this.y-ft.y;return this.x=xt*gt-vt*_t+ft.x,this.y=xt*_t+vt*gt+ft.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class F{constructor(ft=0,mt=0,gt=0,_t=1){this.isQuaternion=!0,this._x=ft,this._y=mt,this._z=gt,this._w=_t}static slerpFlat(ft,mt,gt,_t,xt,vt,yt){let Mt=gt[_t+0],St=gt[_t+1],bt=gt[_t+2],Et=gt[_t+3],Tt=xt[vt+0],At=xt[vt+1],Ct=xt[vt+2],Lt=xt[vt+3];if(yt===0){ft[mt+0]=Mt,ft[mt+1]=St,ft[mt+2]=bt,ft[mt+3]=Et;return}if(yt===1){ft[mt+0]=Tt,ft[mt+1]=At,ft[mt+2]=Ct,ft[mt+3]=Lt;return}if(Et!==Lt||Mt!==Tt||St!==At||bt!==Ct){let Dt=1-yt,wt=Mt*Tt+St*At+bt*Ct+Et*Lt,Rt=wt>=0?1:-1,Ht=1-wt*wt;if(Ht>Number.EPSILON){let Bt=Math.sqrt(Ht),Xt=Math.atan2(Bt,wt*Rt);Dt=Math.sin(Dt*Xt)/Bt,yt=Math.sin(yt*Xt)/Bt}let Ut=yt*Rt;if(Mt=Mt*Dt+Tt*Ut,St=St*Dt+At*Ut,bt=bt*Dt+Ct*Ut,Et=Et*Dt+Lt*Ut,Dt===1-yt){let Bt=1/Math.sqrt(Mt*Mt+St*St+bt*bt+Et*Et);Mt*=Bt,St*=Bt,bt*=Bt,Et*=Bt}}ft[mt]=Mt,ft[mt+1]=St,ft[mt+2]=bt,ft[mt+3]=Et}static multiplyQuaternionsFlat(ft,mt,gt,_t,xt,vt){let yt=gt[_t],Mt=gt[_t+1],St=gt[_t+2],bt=gt[_t+3],Et=xt[vt],Tt=xt[vt+1],At=xt[vt+2],Ct=xt[vt+3];return ft[mt]=yt*Ct+bt*Et+Mt*At-St*Tt,ft[mt+1]=Mt*Ct+bt*Tt+St*Et-yt*At,ft[mt+2]=St*Ct+bt*At+yt*Tt-Mt*Et,ft[mt+3]=bt*Ct-yt*Et-Mt*Tt-St*At,ft}get x(){return this._x}set x(ft){this._x=ft,this._onChangeCallback()}get y(){return this._y}set y(ft){this._y=ft,this._onChangeCallback()}get z(){return this._z}set z(ft){this._z=ft,this._onChangeCallback()}get w(){return this._w}set w(ft){this._w=ft,this._onChangeCallback()}set(ft,mt,gt,_t){return this._x=ft,this._y=mt,this._z=gt,this._w=_t,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(ft){return this._x=ft.x,this._y=ft.y,this._z=ft.z,this._w=ft.w,this._onChangeCallback(),this}setFromEuler(ft,mt=!0){let{_x:gt,_y:_t,_z:xt,_order:vt}=ft,{cos:yt,sin:Mt}=Math,St=yt(gt/2),bt=yt(_t/2),Et=yt(xt/2),Tt=Mt(gt/2),At=Mt(_t/2),Ct=Mt(xt/2);switch(vt){case"XYZ":this._x=Tt*bt*Et+St*At*Ct,this._y=St*At*Et-Tt*bt*Ct,this._z=St*bt*Ct+Tt*At*Et,this._w=St*bt*Et-Tt*At*Ct;break;case"YXZ":this._x=Tt*bt*Et+St*At*Ct,this._y=St*At*Et-Tt*bt*Ct,this._z=St*bt*Ct-Tt*At*Et,this._w=St*bt*Et+Tt*At*Ct;break;case"ZXY":this._x=Tt*bt*Et-St*At*Ct,this._y=St*At*Et+Tt*bt*Ct,this._z=St*bt*Ct+Tt*At*Et,this._w=St*bt*Et-Tt*At*Ct;break;case"ZYX":this._x=Tt*bt*Et-St*At*Ct,this._y=St*At*Et+Tt*bt*Ct,this._z=St*bt*Ct-Tt*At*Et,this._w=St*bt*Et+Tt*At*Ct;break;case"YZX":this._x=Tt*bt*Et+St*At*Ct,this._y=St*At*Et+Tt*bt*Ct,this._z=St*bt*Ct-Tt*At*Et,this._w=St*bt*Et-Tt*At*Ct;break;case"XZY":this._x=Tt*bt*Et-St*At*Ct,this._y=St*At*Et-Tt*bt*Ct,this._z=St*bt*Ct+Tt*At*Et,this._w=St*bt*Et+Tt*At*Ct;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+vt)}if(mt===!0)this._onChangeCallback();return this}setFromAxisAngle(ft,mt){let gt=mt/2,_t=Math.sin(gt);return this._x=ft.x*_t,this._y=ft.y*_t,this._z=ft.z*_t,this._w=Math.cos(gt),this._onChangeCallback(),this}setFromRotationMatrix(ft){let mt=ft.elements,gt=mt[0],_t=mt[4],xt=mt[8],vt=mt[1],yt=mt[5],Mt=mt[9],St=mt[2],bt=mt[6],Et=mt[10],Tt=gt+yt+Et;if(Tt>0){let At=0.5/Math.sqrt(Tt+1);this._w=0.25/At,this._x=(bt-Mt)*At,this._y=(xt-St)*At,this._z=(vt-_t)*At}else if(gt>yt&&gt>Et){let At=2*Math.sqrt(1+gt-yt-Et);this._w=(bt-Mt)/At,this._x=0.25*At,this._y=(_t+vt)/At,this._z=(xt+St)/At}else if(yt>Et){let At=2*Math.sqrt(1+yt-gt-Et);this._w=(xt-St)/At,this._x=(_t+vt)/At,this._y=0.25*At,this._z=(Mt+bt)/At}else{let At=2*Math.sqrt(1+Et-gt-yt);this._w=(vt-_t)/At,this._x=(xt+St)/At,this._y=(Mt+bt)/At,this._z=0.25*At}return this._onChangeCallback(),this}setFromUnitVectors(ft,mt){let gt=ft.dot(mt)+1;if(gt<0.00000001)if(gt=0,Math.abs(ft.x)>Math.abs(ft.z))this._x=-ft.y,this._y=ft.x,this._z=0,this._w=gt;else this._x=0,this._y=-ft.z,this._z=ft.y,this._w=gt;else this._x=ft.y*mt.z-ft.z*mt.y,this._y=ft.z*mt.x-ft.x*mt.z,this._z=ft.x*mt.y-ft.y*mt.x,this._w=gt;return this.normalize()}angleTo(ft){return 2*Math.acos(Math.abs(Kn(this.dot(ft),-1,1)))}rotateTowards(ft,mt){let gt=this.angleTo(ft);if(gt===0)return this;let _t=Math.min(1,mt/gt);return this.slerp(ft,_t),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(ft){return this._x*ft._x+this._y*ft._y+this._z*ft._z+this._w*ft._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let ft=this.length();if(ft===0)this._x=0,this._y=0,this._z=0,this._w=1;else ft=1/ft,this._x=this._x*ft,this._y=this._y*ft,this._z=this._z*ft,this._w=this._w*ft;return this._onChangeCallback(),this}multiply(ft){return this.multiplyQuaternions(this,ft)}premultiply(ft){return this.multiplyQuaternions(ft,this)}multiplyQuaternions(ft,mt){let{_x:gt,_y:_t,_z:xt,_w:vt}=ft,{_x:yt,_y:Mt,_z:St,_w:bt}=mt;return this._x=gt*bt+vt*yt+_t*St-xt*Mt,this._y=_t*bt+vt*Mt+xt*yt-gt*St,this._z=xt*bt+vt*St+gt*Mt-_t*yt,this._w=vt*bt-gt*yt-_t*Mt-xt*St,this._onChangeCallback(),this}slerp(ft,mt){if(mt===0)return this;if(mt===1)return this.copy(ft);let gt=this._x,_t=this._y,xt=this._z,vt=this._w,yt=vt*ft._w+gt*ft._x+_t*ft._y+xt*ft._z;if(yt<0)this._w=-ft._w,this._x=-ft._x,this._y=-ft._y,this._z=-ft._z,yt=-yt;else this.copy(ft);if(yt>=1)return this._w=vt,this._x=gt,this._y=_t,this._z=xt,this;let Mt=1-yt*yt;if(Mt<=Number.EPSILON){let At=1-mt;return this._w=At*vt+mt*this._w,this._x=At*gt+mt*this._x,this._y=At*_t+mt*this._y,this._z=At*xt+mt*this._z,this.normalize(),this}let St=Math.sqrt(Mt),bt=Math.atan2(St,yt),Et=Math.sin((1-mt)*bt)/St,Tt=Math.sin(mt*bt)/St;return this._w=vt*Et+this._w*Tt,this._x=gt*Et+this._x*Tt,this._y=_t*Et+this._y*Tt,this._z=xt*Et+this._z*Tt,this._onChangeCallback(),this}slerpQuaternions(ft,mt,gt){return this.copy(ft).slerp(mt,gt)}random(){let ft=2*Math.PI*Math.random(),mt=2*Math.PI*Math.random(),gt=Math.random(),_t=Math.sqrt(1-gt),xt=Math.sqrt(gt);return this.set(_t*Math.sin(ft),_t*Math.cos(ft),xt*Math.sin(mt),xt*Math.cos(mt))}equals(ft){return ft._x===this._x&&ft._y===this._y&&ft._z===this._z&&ft._w===this._w}fromArray(ft,mt=0){return this._x=ft[mt],this._y=ft[mt+1],this._z=ft[mt+2],this._w=ft[mt+3],this._onChangeCallback(),this}toArray(ft=[],mt=0){return ft[mt]=this._x,ft[mt+1]=this._y,ft[mt+2]=this._z,ft[mt+3]=this._w,ft}fromBufferAttribute(ft,mt){return this._x=ft.getX(mt),this._y=ft.getY(mt),this._z=ft.getZ(mt),this._w=ft.getW(mt),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(ft){return this._onChangeCallback=ft,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class e{constructor(ft=0,mt=0,gt=0){e.prototype.isVector3=!0,this.x=ft,this.y=mt,this.z=gt}set(ft,mt,gt){if(gt===void 0)gt=this.z;return this.x=ft,this.y=mt,this.z=gt,this}setScalar(ft){return this.x=ft,this.y=ft,this.z=ft,this}setX(ft){return this.x=ft,this}setY(ft){return this.y=ft,this}setZ(ft){return this.z=ft,this}setComponent(ft,mt){switch(ft){case 0:this.x=mt;break;case 1:this.y=mt;break;case 2:this.z=mt;break;default:throw Error("index is out of range: "+ft)}return this}getComponent(ft){switch(ft){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+ft)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(ft){return this.x=ft.x,this.y=ft.y,this.z=ft.z,this}add(ft){return this.x+=ft.x,this.y+=ft.y,this.z+=ft.z,this}addScalar(ft){return this.x+=ft,this.y+=ft,this.z+=ft,this}addVectors(ft,mt){return this.x=ft.x+mt.x,this.y=ft.y+mt.y,this.z=ft.z+mt.z,this}addScaledVector(ft,mt){return this.x+=ft.x*mt,this.y+=ft.y*mt,this.z+=ft.z*mt,this}sub(ft){return this.x-=ft.x,this.y-=ft.y,this.z-=ft.z,this}subScalar(ft){return this.x-=ft,this.y-=ft,this.z-=ft,this}subVectors(ft,mt){return this.x=ft.x-mt.x,this.y=ft.y-mt.y,this.z=ft.z-mt.z,this}multiply(ft){return this.x*=ft.x,this.y*=ft.y,this.z*=ft.z,this}multiplyScalar(ft){return this.x*=ft,this.y*=ft,this.z*=ft,this}multiplyVectors(ft,mt){return this.x=ft.x*mt.x,this.y=ft.y*mt.y,this.z=ft.z*mt.z,this}applyEuler(ft){return this.applyQuaternion(yl.setFromEuler(ft))}applyAxisAngle(ft,mt){return this.applyQuaternion(yl.setFromAxisAngle(ft,mt))}applyMatrix3(ft){let mt=this.x,gt=this.y,_t=this.z,xt=ft.elements;return this.x=xt[0]*mt+xt[3]*gt+xt[6]*_t,this.y=xt[1]*mt+xt[4]*gt+xt[7]*_t,this.z=xt[2]*mt+xt[5]*gt+xt[8]*_t,this}applyNormalMatrix(ft){return this.applyMatrix3(ft).normalize()}applyMatrix4(ft){let mt=this.x,gt=this.y,_t=this.z,xt=ft.elements,vt=1/(xt[3]*mt+xt[7]*gt+xt[11]*_t+xt[15]);return this.x=(xt[0]*mt+xt[4]*gt+xt[8]*_t+xt[12])*vt,this.y=(xt[1]*mt+xt[5]*gt+xt[9]*_t+xt[13])*vt,this.z=(xt[2]*mt+xt[6]*gt+xt[10]*_t+xt[14])*vt,this}applyQuaternion(ft){let mt=this.x,gt=this.y,_t=this.z,{x:xt,y:vt,z:yt,w:Mt}=ft,St=2*(vt*_t-yt*gt),bt=2*(yt*mt-xt*_t),Et=2*(xt*gt-vt*mt);return this.x=mt+Mt*St+vt*Et-yt*bt,this.y=gt+Mt*bt+yt*St-xt*Et,this.z=_t+Mt*Et+xt*bt-vt*St,this}project(ft){return this.applyMatrix4(ft.matrixWorldInverse).applyMatrix4(ft.projectionMatrix)}unproject(ft){return this.applyMatrix4(ft.projectionMatrixInverse).applyMatrix4(ft.matrixWorld)}transformDirection(ft){let mt=this.x,gt=this.y,_t=this.z,xt=ft.elements;return this.x=xt[0]*mt+xt[4]*gt+xt[8]*_t,this.y=xt[1]*mt+xt[5]*gt+xt[9]*_t,this.z=xt[2]*mt+xt[6]*gt+xt[10]*_t,this.normalize()}divide(ft){return this.x/=ft.x,this.y/=ft.y,this.z/=ft.z,this}divideScalar(ft){return this.multiplyScalar(1/ft)}min(ft){return this.x=Math.min(this.x,ft.x),this.y=Math.min(this.y,ft.y),this.z=Math.min(this.z,ft.z),this}max(ft){return this.x=Math.max(this.x,ft.x),this.y=Math.max(this.y,ft.y),this.z=Math.max(this.z,ft.z),this}clamp(ft,mt){return this.x=Kn(this.x,ft.x,mt.x),this.y=Kn(this.y,ft.y,mt.y),this.z=Kn(this.z,ft.z,mt.z),this}clampScalar(ft,mt){return this.x=Kn(this.x,ft,mt),this.y=Kn(this.y,ft,mt),this.z=Kn(this.z,ft,mt),this}clampLength(ft,mt){let gt=this.length();return this.divideScalar(gt||1).multiplyScalar(Kn(gt,ft,mt))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(ft){return this.x*ft.x+this.y*ft.y+this.z*ft.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(ft){return this.normalize().multiplyScalar(ft)}lerp(ft,mt){return this.x+=(ft.x-this.x)*mt,this.y+=(ft.y-this.y)*mt,this.z+=(ft.z-this.z)*mt,this}lerpVectors(ft,mt,gt){return this.x=ft.x+(mt.x-ft.x)*gt,this.y=ft.y+(mt.y-ft.y)*gt,this.z=ft.z+(mt.z-ft.z)*gt,this}cross(ft){return this.crossVectors(this,ft)}crossVectors(ft,mt){let{x:gt,y:_t,z:xt}=ft,{x:vt,y:yt,z:Mt}=mt;return this.x=_t*Mt-xt*yt,this.y=xt*vt-gt*Mt,this.z=gt*yt-_t*vt,this}projectOnVector(ft){let mt=ft.lengthSq();if(mt===0)return this.set(0,0,0);let gt=ft.dot(this)/mt;return this.copy(ft).multiplyScalar(gt)}projectOnPlane(ft){return Na.copy(this).projectOnVector(ft),this.sub(Na)}reflect(ft){return this.sub(Na.copy(ft).multiplyScalar(2*this.dot(ft)))}angleTo(ft){let mt=Math.sqrt(this.lengthSq()*ft.lengthSq());if(mt===0)return Math.PI/2;let gt=this.dot(ft)/mt;return Math.acos(Kn(gt,-1,1))}distanceTo(ft){return Math.sqrt(this.distanceToSquared(ft))}distanceToSquared(ft){let mt=this.x-ft.x,gt=this.y-ft.y,_t=this.z-ft.z;return mt*mt+gt*gt+_t*_t}manhattanDistanceTo(ft){return Math.abs(this.x-ft.x)+Math.abs(this.y-ft.y)+Math.abs(this.z-ft.z)}setFromSpherical(ft){return this.setFromSphericalCoords(ft.radius,ft.phi,ft.theta)}setFromSphericalCoords(ft,mt,gt){let _t=Math.sin(mt)*ft;return this.x=_t*Math.sin(gt),this.y=Math.cos(mt)*ft,this.z=_t*Math.cos(gt),this}setFromCylindrical(ft){return this.setFromCylindricalCoords(ft.radius,ft.theta,ft.y)}setFromCylindricalCoords(ft,mt,gt){return this.x=ft*Math.sin(mt),this.y=gt,this.z=ft*Math.cos(mt),this}setFromMatrixPosition(ft){let mt=ft.elements;return this.x=mt[12],this.y=mt[13],this.z=mt[14],this}setFromMatrixScale(ft){let mt=this.setFromMatrixColumn(ft,0).length(),gt=this.setFromMatrixColumn(ft,1).length(),_t=this.setFromMatrixColumn(ft,2).length();return this.x=mt,this.y=gt,this.z=_t,this}setFromMatrixColumn(ft,mt){return this.fromArray(ft.elements,mt*4)}setFromMatrix3Column(ft,mt){return this.fromArray(ft.elements,mt*3)}setFromEuler(ft){return this.x=ft._x,this.y=ft._y,this.z=ft._z,this}setFromColor(ft){return this.x=ft.r,this.y=ft.g,this.z=ft.b,this}equals(ft){return ft.x===this.x&&ft.y===this.y&&ft.z===this.z}fromArray(ft,mt=0){return this.x=ft[mt],this.y=ft[mt+1],this.z=ft[mt+2],this}toArray(ft=[],mt=0){return ft[mt]=this.x,ft[mt+1]=this.y,ft[mt+2]=this.z,ft}fromBufferAttribute(ft,mt){return this.x=ft.getX(mt),this.y=ft.getY(mt),this.z=ft.getZ(mt),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let ft=Math.random()*Math.PI*2,mt=Math.random()*2-1,gt=Math.sqrt(1-mt*mt);return this.x=gt*Math.cos(ft),this.y=mt,this.z=gt*Math.sin(ft),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Na=new e,yl=new F;class Zn{constructor(ft,mt,gt,_t,xt,vt,yt,Mt,St){if(Zn.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],ft!==void 0)this.set(ft,mt,gt,_t,xt,vt,yt,Mt,St)}set(ft,mt,gt,_t,xt,vt,yt,Mt,St){let bt=this.elements;return bt[0]=ft,bt[1]=_t,bt[2]=yt,bt[3]=mt,bt[4]=xt,bt[5]=Mt,bt[6]=gt,bt[7]=vt,bt[8]=St,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(ft){let mt=this.elements,gt=ft.elements;return mt[0]=gt[0],mt[1]=gt[1],mt[2]=gt[2],mt[3]=gt[3],mt[4]=gt[4],mt[5]=gt[5],mt[6]=gt[6],mt[7]=gt[7],mt[8]=gt[8],this}extractBasis(ft,mt,gt){return ft.setFromMatrix3Column(this,0),mt.setFromMatrix3Column(this,1),gt.setFromMatrix3Column(this,2),this}setFromMatrix4(ft){let mt=ft.elements;return this.set(mt[0],mt[4],mt[8],mt[1],mt[5],mt[9],mt[2],mt[6],mt[10]),this}multiply(ft){return this.multiplyMatrices(this,ft)}premultiply(ft){return this.multiplyMatrices(ft,this)}multiplyMatrices(ft,mt){let gt=ft.elements,_t=mt.elements,xt=this.elements,vt=gt[0],yt=gt[3],Mt=gt[6],St=gt[1],bt=gt[4],Et=gt[7],Tt=gt[2],At=gt[5],Ct=gt[8],Lt=_t[0],Dt=_t[3],wt=_t[6],Rt=_t[1],Ht=_t[4],Ut=_t[7],Bt=_t[2],Xt=_t[5],kt=_t[8];return xt[0]=vt*Lt+yt*Rt+Mt*Bt,xt[3]=vt*Dt+yt*Ht+Mt*Xt,xt[6]=vt*wt+yt*Ut+Mt*kt,xt[1]=St*Lt+bt*Rt+Et*Bt,xt[4]=St*Dt+bt*Ht+Et*Xt,xt[7]=St*wt+bt*Ut+Et*kt,xt[2]=Tt*Lt+At*Rt+Ct*Bt,xt[5]=Tt*Dt+At*Ht+Ct*Xt,xt[8]=Tt*wt+At*Ut+Ct*kt,this}multiplyScalar(ft){let mt=this.elements;return mt[0]*=ft,mt[3]*=ft,mt[6]*=ft,mt[1]*=ft,mt[4]*=ft,mt[7]*=ft,mt[2]*=ft,mt[5]*=ft,mt[8]*=ft,this}determinant(){let ft=this.elements,mt=ft[0],gt=ft[1],_t=ft[2],xt=ft[3],vt=ft[4],yt=ft[5],Mt=ft[6],St=ft[7],bt=ft[8];return mt*vt*bt-mt*yt*St-gt*xt*bt+gt*yt*Mt+_t*xt*St-_t*vt*Mt}invert(){let ft=this.elements,mt=ft[0],gt=ft[1],_t=ft[2],xt=ft[3],vt=ft[4],yt=ft[5],Mt=ft[6],St=ft[7],bt=ft[8],Et=bt*vt-yt*St,Tt=yt*Mt-bt*xt,At=St*xt-vt*Mt,Ct=mt*Et+gt*Tt+_t*At;if(Ct===0)return this.set(0,0,0,0,0,0,0,0,0);let Lt=1/Ct;return ft[0]=Et*Lt,ft[1]=(_t*St-bt*gt)*Lt,ft[2]=(yt*gt-_t*vt)*Lt,ft[3]=Tt*Lt,ft[4]=(bt*mt-_t*Mt)*Lt,ft[5]=(_t*xt-yt*mt)*Lt,ft[6]=At*Lt,ft[7]=(gt*Mt-St*mt)*Lt,ft[8]=(vt*mt-gt*xt)*Lt,this}transpose(){let ft,mt=this.elements;return ft=mt[1],mt[1]=mt[3],mt[3]=ft,ft=mt[2],mt[2]=mt[6],mt[6]=ft,ft=mt[5],mt[5]=mt[7],mt[7]=ft,this}getNormalMatrix(ft){return this.setFromMatrix4(ft).invert().transpose()}transposeIntoArray(ft){let mt=this.elements;return ft[0]=mt[0],ft[1]=mt[3],ft[2]=mt[6],ft[3]=mt[1],ft[4]=mt[4],ft[5]=mt[7],ft[6]=mt[2],ft[7]=mt[5],ft[8]=mt[8],this}setUvTransform(ft,mt,gt,_t,xt,vt,yt){let Mt=Math.cos(xt),St=Math.sin(xt);return this.set(gt*Mt,gt*St,-gt*(Mt*vt+St*yt)+vt+ft,-_t*St,_t*Mt,-_t*(-St*vt+Mt*yt)+yt+mt,0,0,1),this}scale(ft,mt){return this.premultiply(Fa.makeScale(ft,mt)),this}rotate(ft){return this.premultiply(Fa.makeRotation(-ft)),this}translate(ft,mt){return this.premultiply(Fa.makeTranslation(ft,mt)),this}makeTranslation(ft,mt){if(ft.isVector2)this.set(1,0,ft.x,0,1,ft.y,0,0,1);else this.set(1,0,ft,0,1,mt,0,0,1);return this}makeRotation(ft){let mt=Math.cos(ft),gt=Math.sin(ft);return this.set(mt,-gt,0,gt,mt,0,0,0,1),this}makeScale(ft,mt){return this.set(ft,0,0,0,mt,0,0,0,1),this}equals(ft){let mt=this.elements,gt=ft.elements;for(let _t=0;_t<9;_t++)if(mt[_t]!==gt[_t])return!1;return!0}fromArray(ft,mt=0){for(let gt=0;gt<9;gt++)this.elements[gt]=ft[gt+mt];return this}toArray(ft=[],mt=0){let gt=this.elements;return ft[mt]=gt[0],ft[mt+1]=gt[1],ft[mt+2]=gt[2],ft[mt+3]=gt[3],ft[mt+4]=gt[4],ft[mt+5]=gt[5],ft[mt+6]=gt[6],ft[mt+7]=gt[7],ft[mt+8]=gt[8],ft}clone(){return new this.constructor().fromArray(this.elements)}}var Fa=new Zn;function Go(ft){for(let mt=ft.length-1;mt>=0;--mt)if(ft[mt]>=65535)return!0;return!1}function tr(ft){return document.createElementNS("http://www.w3.org/1999/xhtml",ft)}function Kc(){let ft=tr("canvas");return ft.style.display="block",ft}var Ml={};function er(ft){if(ft in Ml)return;Ml[ft]=!0,console.warn(ft)}function Qc(ft,mt,gt){return new Promise(function(_t,xt){function vt(){switch(ft.clientWaitSync(mt,ft.SYNC_FLUSH_COMMANDS_BIT,0)){case ft.WAIT_FAILED:xt();break;case ft.TIMEOUT_EXPIRED:setTimeout(vt,gt);break;default:_t()}}setTimeout(vt,gt)})}var Sl=new Zn().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),bl=new Zn().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function du(){let ft={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(xt,vt,yt){if(this.enabled===!1||vt===yt||!vt||!yt)return xt;if(this.spaces[vt].transfer==="srgb")xt.r=as(xt.r),xt.g=as(xt.g),xt.b=as(xt.b);if(this.spaces[vt].primaries!==this.spaces[yt].primaries)xt.applyMatrix3(this.spaces[vt].toXYZ),xt.applyMatrix3(this.spaces[yt].fromXYZ);if(this.spaces[yt].transfer==="srgb")xt.r=js(xt.r),xt.g=js(xt.g),xt.b=js(xt.b);return xt},workingToColorSpace:function(xt,vt){return this.convert(xt,this.workingColorSpace,vt)},colorSpaceToWorking:function(xt,vt){return this.convert(xt,vt,this.workingColorSpace)},getPrimaries:function(xt){return this.spaces[xt].primaries},getTransfer:function(xt){if(xt==="")return"linear";return this.spaces[xt].transfer},getToneMappingMode:function(xt){return this.spaces[xt].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(xt,vt=this.workingColorSpace){return xt.fromArray(this.spaces[vt].luminanceCoefficients)},define:function(xt){Object.assign(this.spaces,xt)},_getMatrix:function(xt,vt,yt){return xt.copy(this.spaces[vt].toXYZ).multiply(this.spaces[yt].fromXYZ)},_getDrawingBufferColorSpace:function(xt){return this.spaces[xt].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(xt=this.workingColorSpace){return this.spaces[xt].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(xt,vt){return er("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),ft.workingToColorSpace(xt,vt)},toWorkingColorSpace:function(xt,vt){return er("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),ft.colorSpaceToWorking(xt,vt)}},mt=[0.64,0.33,0.3,0.6,0.15,0.06],gt=[0.2126,0.7152,0.0722],_t=[0.3127,0.329];return ft.define({["srgb-linear"]:{primaries:mt,whitePoint:_t,transfer:"linear",toXYZ:Sl,fromXYZ:bl,luminanceCoefficients:gt,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:mt,whitePoint:_t,transfer:"srgb",toXYZ:Sl,fromXYZ:bl,luminanceCoefficients:gt,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),ft}var o=du();function as(ft){return ft<0.04045?ft*0.0773993808:Math.pow(ft*0.9478672986+0.0521327014,2.4)}function js(ft){return ft<0.0031308?ft*12.92:1.055*Math.pow(ft,0.41666)-0.055}var Ns;class Vo{static getDataURL(ft,mt="image/png"){if(/^data:/i.test(ft.src))return ft.src;if(typeof HTMLCanvasElement>"u")return ft.src;let gt;if(ft instanceof HTMLCanvasElement)gt=ft;else{if(Ns===void 0)Ns=tr("canvas");Ns.width=ft.width,Ns.height=ft.height;let _t=Ns.getContext("2d");if(ft instanceof ImageData)_t.putImageData(ft,0,0);else _t.drawImage(ft,0,0,ft.width,ft.height);gt=Ns}return gt.toDataURL(mt)}static sRGBToLinear(ft){if(typeof HTMLImageElement<"u"&&ft instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&ft instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&ft instanceof ImageBitmap){let mt=tr("canvas");mt.width=ft.width,mt.height=ft.height;let gt=mt.getContext("2d");gt.drawImage(ft,0,0,ft.width,ft.height);let _t=gt.getImageData(0,0,ft.width,ft.height),xt=_t.data;for(let vt=0;vt<xt.length;vt++)xt[vt]=as(xt[vt]/255)*255;return gt.putImageData(_t,0,0),mt}else if(ft.data){let mt=ft.data.slice(0);for(let gt=0;gt<mt.length;gt++)if(mt instanceof Uint8Array||mt instanceof Uint8ClampedArray)mt[gt]=Math.floor(as(mt[gt]/255)*255);else mt[gt]=as(mt[gt]);return{data:mt,width:ft.width,height:ft.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),ft}}var fu=0;class Rr{constructor(ft=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=Wi(),this.data=ft,this.dataReady=!0,this.version=0}getSize(ft){let mt=this.data;if(typeof HTMLVideoElement<"u"&&mt instanceof HTMLVideoElement)ft.set(mt.videoWidth,mt.videoHeight,0);else if(mt instanceof VideoFrame)ft.set(mt.displayHeight,mt.displayWidth,0);else if(mt!==null)ft.set(mt.width,mt.height,mt.depth||0);else ft.set(0,0,0);return ft}set needsUpdate(ft){if(ft===!0)this.version++}toJSON(ft){let mt=ft===void 0||typeof ft==="string";if(!mt&&ft.images[this.uuid]!==void 0)return ft.images[this.uuid];let gt={uuid:this.uuid,url:""},_t=this.data;if(_t!==null){let xt;if(Array.isArray(_t)){xt=[];for(let vt=0,yt=_t.length;vt<yt;vt++)if(_t[vt].isDataTexture)xt.push(Oa(_t[vt].image));else xt.push(Oa(_t[vt]))}else xt=Oa(_t);gt.url=xt}if(!mt)ft.images[this.uuid]=gt;return gt}}function Oa(ft){if(typeof HTMLImageElement<"u"&&ft instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&ft instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&ft instanceof ImageBitmap)return Vo.getDataURL(ft);else if(ft.data)return{data:Array.from(ft.data),width:ft.width,height:ft.height,type:ft.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var pu=0,Ba=new e;class m extends gs{constructor(ft=m.DEFAULT_IMAGE,mt=m.DEFAULT_MAPPING,gt=1001,_t=1001,xt=1006,vt=1008,yt=1023,Mt=1009,St=m.DEFAULT_ANISOTROPY,bt=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=Wi(),this.name="",this.source=new Rr(ft),this.mipmaps=[],this.mapping=mt,this.channel=0,this.wrapS=gt,this.wrapT=_t,this.magFilter=xt,this.minFilter=vt,this.anisotropy=St,this.format=yt,this.internalFormat=null,this.type=Mt,this.offset=new i(0,0),this.repeat=new i(1,1),this.center=new i(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=bt,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=ft&&ft.depth&&ft.depth>1?!0:!1,this.pmremVersion=0}get width(){return this.source.getSize(Ba).x}get height(){return this.source.getSize(Ba).y}get depth(){return this.source.getSize(Ba).z}get image(){return this.source.data}set image(ft=null){this.source.data=ft}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(ft,mt){this.updateRanges.push({start:ft,count:mt})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(ft){return this.name=ft.name,this.source=ft.source,this.mipmaps=ft.mipmaps.slice(0),this.mapping=ft.mapping,this.channel=ft.channel,this.wrapS=ft.wrapS,this.wrapT=ft.wrapT,this.magFilter=ft.magFilter,this.minFilter=ft.minFilter,this.anisotropy=ft.anisotropy,this.format=ft.format,this.internalFormat=ft.internalFormat,this.type=ft.type,this.offset.copy(ft.offset),this.repeat.copy(ft.repeat),this.center.copy(ft.center),this.rotation=ft.rotation,this.matrixAutoUpdate=ft.matrixAutoUpdate,this.matrix.copy(ft.matrix),this.generateMipmaps=ft.generateMipmaps,this.premultiplyAlpha=ft.premultiplyAlpha,this.flipY=ft.flipY,this.unpackAlignment=ft.unpackAlignment,this.colorSpace=ft.colorSpace,this.renderTarget=ft.renderTarget,this.isRenderTargetTexture=ft.isRenderTargetTexture,this.isArrayTexture=ft.isArrayTexture,this.userData=JSON.parse(JSON.stringify(ft.userData)),this.needsUpdate=!0,this}setValues(ft){for(let mt in ft){let gt=ft[mt];if(gt===void 0){console.warn(`THREE.Texture.setValues(): parameter '${mt}' has value of undefined.`);continue}let _t=this[mt];if(_t===void 0){console.warn(`THREE.Texture.setValues(): property '${mt}' does not exist.`);continue}if(_t&&gt&&(_t.isVector2&&gt.isVector2))_t.copy(gt);else if(_t&&gt&&(_t.isVector3&&gt.isVector3))_t.copy(gt);else if(_t&&gt&&(_t.isMatrix3&&gt.isMatrix3))_t.copy(gt);else this[mt]=gt}}toJSON(ft){let mt=ft===void 0||typeof ft==="string";if(!mt&&ft.textures[this.uuid]!==void 0)return ft.textures[this.uuid];let gt={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(ft).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)gt.userData=this.userData;if(!mt)ft.textures[this.uuid]=gt;return gt}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(ft){if(this.mapping!==300)return ft;if(ft.applyMatrix3(this.matrix),ft.x<0||ft.x>1)switch(this.wrapS){case 1000:ft.x=ft.x-Math.floor(ft.x);break;case 1001:ft.x=ft.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(ft.x)%2)===1)ft.x=Math.ceil(ft.x)-ft.x;else ft.x=ft.x-Math.floor(ft.x);break}if(ft.y<0||ft.y>1)switch(this.wrapT){case 1000:ft.y=ft.y-Math.floor(ft.y);break;case 1001:ft.y=ft.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(ft.y)%2)===1)ft.y=Math.ceil(ft.y)-ft.y;else ft.y=ft.y-Math.floor(ft.y);break}if(this.flipY)ft.y=1-ft.y;return ft}set needsUpdate(ft){if(ft===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(ft){if(ft===!0)this.pmremVersion++}}m.DEFAULT_IMAGE=null;m.DEFAULT_MAPPING=300;m.DEFAULT_ANISOTROPY=1;class ni{constructor(ft=0,mt=0,gt=0,_t=1){ni.prototype.isVector4=!0,this.x=ft,this.y=mt,this.z=gt,this.w=_t}get width(){return this.z}set width(ft){this.z=ft}get height(){return this.w}set height(ft){this.w=ft}set(ft,mt,gt,_t){return this.x=ft,this.y=mt,this.z=gt,this.w=_t,this}setScalar(ft){return this.x=ft,this.y=ft,this.z=ft,this.w=ft,this}setX(ft){return this.x=ft,this}setY(ft){return this.y=ft,this}setZ(ft){return this.z=ft,this}setW(ft){return this.w=ft,this}setComponent(ft,mt){switch(ft){case 0:this.x=mt;break;case 1:this.y=mt;break;case 2:this.z=mt;break;case 3:this.w=mt;break;default:throw Error("index is out of range: "+ft)}return this}getComponent(ft){switch(ft){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+ft)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(ft){return this.x=ft.x,this.y=ft.y,this.z=ft.z,this.w=ft.w!==void 0?ft.w:1,this}add(ft){return this.x+=ft.x,this.y+=ft.y,this.z+=ft.z,this.w+=ft.w,this}addScalar(ft){return this.x+=ft,this.y+=ft,this.z+=ft,this.w+=ft,this}addVectors(ft,mt){return this.x=ft.x+mt.x,this.y=ft.y+mt.y,this.z=ft.z+mt.z,this.w=ft.w+mt.w,this}addScaledVector(ft,mt){return this.x+=ft.x*mt,this.y+=ft.y*mt,this.z+=ft.z*mt,this.w+=ft.w*mt,this}sub(ft){return this.x-=ft.x,this.y-=ft.y,this.z-=ft.z,this.w-=ft.w,this}subScalar(ft){return this.x-=ft,this.y-=ft,this.z-=ft,this.w-=ft,this}subVectors(ft,mt){return this.x=ft.x-mt.x,this.y=ft.y-mt.y,this.z=ft.z-mt.z,this.w=ft.w-mt.w,this}multiply(ft){return this.x*=ft.x,this.y*=ft.y,this.z*=ft.z,this.w*=ft.w,this}multiplyScalar(ft){return this.x*=ft,this.y*=ft,this.z*=ft,this.w*=ft,this}applyMatrix4(ft){let mt=this.x,gt=this.y,_t=this.z,xt=this.w,vt=ft.elements;return this.x=vt[0]*mt+vt[4]*gt+vt[8]*_t+vt[12]*xt,this.y=vt[1]*mt+vt[5]*gt+vt[9]*_t+vt[13]*xt,this.z=vt[2]*mt+vt[6]*gt+vt[10]*_t+vt[14]*xt,this.w=vt[3]*mt+vt[7]*gt+vt[11]*_t+vt[15]*xt,this}divide(ft){return this.x/=ft.x,this.y/=ft.y,this.z/=ft.z,this.w/=ft.w,this}divideScalar(ft){return this.multiplyScalar(1/ft)}setAxisAngleFromQuaternion(ft){this.w=2*Math.acos(ft.w);let mt=Math.sqrt(1-ft.w*ft.w);if(mt<0.0001)this.x=1,this.y=0,this.z=0;else this.x=ft.x/mt,this.y=ft.y/mt,this.z=ft.z/mt;return this}setAxisAngleFromRotationMatrix(ft){let mt,gt,_t,xt,vt=0.01,yt=0.1,Mt=ft.elements,St=Mt[0],bt=Mt[4],Et=Mt[8],Tt=Mt[1],At=Mt[5],Ct=Mt[9],Lt=Mt[2],Dt=Mt[6],wt=Mt[10];if(Math.abs(bt-Tt)<0.01&&Math.abs(Et-Lt)<0.01&&Math.abs(Ct-Dt)<0.01){if(Math.abs(bt+Tt)<0.1&&Math.abs(Et+Lt)<0.1&&Math.abs(Ct+Dt)<0.1&&Math.abs(St+At+wt-3)<0.1)return this.set(1,0,0,0),this;mt=Math.PI;let Ht=(St+1)/2,Ut=(At+1)/2,Bt=(wt+1)/2,Xt=(bt+Tt)/4,kt=(Et+Lt)/4,Wt=(Ct+Dt)/4;if(Ht>Ut&&Ht>Bt)if(Ht<0.01)gt=0,_t=0.707106781,xt=0.707106781;else gt=Math.sqrt(Ht),_t=Xt/gt,xt=kt/gt;else if(Ut>Bt)if(Ut<0.01)gt=0.707106781,_t=0,xt=0.707106781;else _t=Math.sqrt(Ut),gt=Xt/_t,xt=Wt/_t;else if(Bt<0.01)gt=0.707106781,_t=0.707106781,xt=0;else xt=Math.sqrt(Bt),gt=kt/xt,_t=Wt/xt;return this.set(gt,_t,xt,mt),this}let Rt=Math.sqrt((Dt-Ct)*(Dt-Ct)+(Et-Lt)*(Et-Lt)+(Tt-bt)*(Tt-bt));if(Math.abs(Rt)<0.001)Rt=1;return this.x=(Dt-Ct)/Rt,this.y=(Et-Lt)/Rt,this.z=(Tt-bt)/Rt,this.w=Math.acos((St+At+wt-1)/2),this}setFromMatrixPosition(ft){let mt=ft.elements;return this.x=mt[12],this.y=mt[13],this.z=mt[14],this.w=mt[15],this}min(ft){return this.x=Math.min(this.x,ft.x),this.y=Math.min(this.y,ft.y),this.z=Math.min(this.z,ft.z),this.w=Math.min(this.w,ft.w),this}max(ft){return this.x=Math.max(this.x,ft.x),this.y=Math.max(this.y,ft.y),this.z=Math.max(this.z,ft.z),this.w=Math.max(this.w,ft.w),this}clamp(ft,mt){return this.x=Kn(this.x,ft.x,mt.x),this.y=Kn(this.y,ft.y,mt.y),this.z=Kn(this.z,ft.z,mt.z),this.w=Kn(this.w,ft.w,mt.w),this}clampScalar(ft,mt){return this.x=Kn(this.x,ft,mt),this.y=Kn(this.y,ft,mt),this.z=Kn(this.z,ft,mt),this.w=Kn(this.w,ft,mt),this}clampLength(ft,mt){let gt=this.length();return this.divideScalar(gt||1).multiplyScalar(Kn(gt,ft,mt))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(ft){return this.x*ft.x+this.y*ft.y+this.z*ft.z+this.w*ft.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(ft){return this.normalize().multiplyScalar(ft)}lerp(ft,mt){return this.x+=(ft.x-this.x)*mt,this.y+=(ft.y-this.y)*mt,this.z+=(ft.z-this.z)*mt,this.w+=(ft.w-this.w)*mt,this}lerpVectors(ft,mt,gt){return this.x=ft.x+(mt.x-ft.x)*gt,this.y=ft.y+(mt.y-ft.y)*gt,this.z=ft.z+(mt.z-ft.z)*gt,this.w=ft.w+(mt.w-ft.w)*gt,this}equals(ft){return ft.x===this.x&&ft.y===this.y&&ft.z===this.z&&ft.w===this.w}fromArray(ft,mt=0){return this.x=ft[mt],this.y=ft[mt+1],this.z=ft[mt+2],this.w=ft[mt+3],this}toArray(ft=[],mt=0){return ft[mt]=this.x,ft[mt+1]=this.y,ft[mt+2]=this.z,ft[mt+3]=this.w,ft}fromBufferAttribute(ft,mt){return this.x=ft.getX(mt),this.y=ft.getY(mt),this.z=ft.getZ(mt),this.w=ft.getW(mt),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Wo extends gs{constructor(ft=1,mt=1,gt={}){super();gt=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},gt),this.isRenderTarget=!0,this.width=ft,this.height=mt,this.depth=gt.depth,this.scissor=new ni(0,0,ft,mt),this.scissorTest=!1,this.viewport=new ni(0,0,ft,mt);let _t={width:ft,height:mt,depth:gt.depth},xt=new m(_t);this.textures=[];let vt=gt.count;for(let yt=0;yt<vt;yt++)this.textures[yt]=xt.clone(),this.textures[yt].isRenderTargetTexture=!0,this.textures[yt].renderTarget=this;this._setTextureOptions(gt),this.depthBuffer=gt.depthBuffer,this.stencilBuffer=gt.stencilBuffer,this.resolveDepthBuffer=gt.resolveDepthBuffer,this.resolveStencilBuffer=gt.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=gt.depthTexture,this.samples=gt.samples,this.multiview=gt.multiview}_setTextureOptions(ft={}){let mt={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(ft.mapping!==void 0)mt.mapping=ft.mapping;if(ft.wrapS!==void 0)mt.wrapS=ft.wrapS;if(ft.wrapT!==void 0)mt.wrapT=ft.wrapT;if(ft.wrapR!==void 0)mt.wrapR=ft.wrapR;if(ft.magFilter!==void 0)mt.magFilter=ft.magFilter;if(ft.minFilter!==void 0)mt.minFilter=ft.minFilter;if(ft.format!==void 0)mt.format=ft.format;if(ft.type!==void 0)mt.type=ft.type;if(ft.anisotropy!==void 0)mt.anisotropy=ft.anisotropy;if(ft.colorSpace!==void 0)mt.colorSpace=ft.colorSpace;if(ft.flipY!==void 0)mt.flipY=ft.flipY;if(ft.generateMipmaps!==void 0)mt.generateMipmaps=ft.generateMipmaps;if(ft.internalFormat!==void 0)mt.internalFormat=ft.internalFormat;for(let gt=0;gt<this.textures.length;gt++)this.textures[gt].setValues(mt)}get texture(){return this.textures[0]}set texture(ft){this.textures[0]=ft}set depthTexture(ft){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(ft!==null)ft.renderTarget=this;this._depthTexture=ft}get depthTexture(){return this._depthTexture}setSize(ft,mt,gt=1){if(this.width!==ft||this.height!==mt||this.depth!==gt){this.width=ft,this.height=mt,this.depth=gt;for(let _t=0,xt=this.textures.length;_t<xt;_t++)this.textures[_t].image.width=ft,this.textures[_t].image.height=mt,this.textures[_t].image.depth=gt,this.textures[_t].isArrayTexture=this.textures[_t].image.depth>1;this.dispose()}this.viewport.set(0,0,ft,mt),this.scissor.set(0,0,ft,mt)}clone(){return new this.constructor().copy(this)}copy(ft){this.width=ft.width,this.height=ft.height,this.depth=ft.depth,this.scissor.copy(ft.scissor),this.scissorTest=ft.scissorTest,this.viewport.copy(ft.viewport),this.textures.length=0;for(let mt=0,gt=ft.textures.length;mt<gt;mt++){this.textures[mt]=ft.textures[mt].clone(),this.textures[mt].isRenderTargetTexture=!0,this.textures[mt].renderTarget=this;let _t=Object.assign({},ft.textures[mt].image);this.textures[mt].source=new Rr(_t)}if(this.depthBuffer=ft.depthBuffer,this.stencilBuffer=ft.stencilBuffer,this.resolveDepthBuffer=ft.resolveDepthBuffer,this.resolveStencilBuffer=ft.resolveStencilBuffer,ft.depthTexture!==null)this.depthTexture=ft.depthTexture.clone();return this.samples=ft.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ls extends Wo{constructor(ft=1,mt=1,gt={}){super(ft,mt,gt);this.isWebGLRenderTarget=!0}}class ya extends m{constructor(ft=null,mt=1,gt=1,_t=1){super(null);this.isDataArrayTexture=!0,this.image={data:ft,width:mt,height:gt,depth:_t},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(ft){this.layerUpdates.add(ft)}clearLayerUpdates(){this.layerUpdates.clear()}}class Qe extends m{constructor(ft=null,mt=1,gt=1,_t=1){super(null);this.isData3DTexture=!0,this.image={data:ft,width:mt,height:gt,depth:_t},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class k{constructor(ft=new e(1/0,1/0,1/0),mt=new e(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=ft,this.max=mt}set(ft,mt){return this.min.copy(ft),this.max.copy(mt),this}setFromArray(ft){this.makeEmpty();for(let mt=0,gt=ft.length;mt<gt;mt+=3)this.expandByPoint(ki.fromArray(ft,mt));return this}setFromBufferAttribute(ft){this.makeEmpty();for(let mt=0,gt=ft.count;mt<gt;mt++)this.expandByPoint(ki.fromBufferAttribute(ft,mt));return this}setFromPoints(ft){this.makeEmpty();for(let mt=0,gt=ft.length;mt<gt;mt++)this.expandByPoint(ft[mt]);return this}setFromCenterAndSize(ft,mt){let gt=ki.copy(mt).multiplyScalar(0.5);return this.min.copy(ft).sub(gt),this.max.copy(ft).add(gt),this}setFromObject(ft,mt=!1){return this.makeEmpty(),this.expandByObject(ft,mt)}clone(){return new this.constructor().copy(this)}copy(ft){return this.min.copy(ft.min),this.max.copy(ft.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(ft){return this.isEmpty()?ft.set(0,0,0):ft.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(ft){return this.isEmpty()?ft.set(0,0,0):ft.subVectors(this.max,this.min)}expandByPoint(ft){return this.min.min(ft),this.max.max(ft),this}expandByVector(ft){return this.min.sub(ft),this.max.add(ft),this}expandByScalar(ft){return this.min.addScalar(-ft),this.max.addScalar(ft),this}expandByObject(ft,mt=!1){ft.updateWorldMatrix(!1,!1);let gt=ft.geometry;if(gt!==void 0){let xt=gt.getAttribute("position");if(mt===!0&&xt!==void 0&&ft.isInstancedMesh!==!0)for(let vt=0,yt=xt.count;vt<yt;vt++){if(ft.isMesh===!0)ft.getVertexPosition(vt,ki);else ki.fromBufferAttribute(xt,vt);ki.applyMatrix4(ft.matrixWorld),this.expandByPoint(ki)}else{if(ft.boundingBox!==void 0){if(ft.boundingBox===null)ft.computeBoundingBox();Fr.copy(ft.boundingBox)}else{if(gt.boundingBox===null)gt.computeBoundingBox();Fr.copy(gt.boundingBox)}Fr.applyMatrix4(ft.matrixWorld),this.union(Fr)}}let _t=ft.children;for(let xt=0,vt=_t.length;xt<vt;xt++)this.expandByObject(_t[xt],mt);return this}containsPoint(ft){return ft.x>=this.min.x&&ft.x<=this.max.x&&ft.y>=this.min.y&&ft.y<=this.max.y&&ft.z>=this.min.z&&ft.z<=this.max.z}containsBox(ft){return this.min.x<=ft.min.x&&ft.max.x<=this.max.x&&this.min.y<=ft.min.y&&ft.max.y<=this.max.y&&this.min.z<=ft.min.z&&ft.max.z<=this.max.z}getParameter(ft,mt){return mt.set((ft.x-this.min.x)/(this.max.x-this.min.x),(ft.y-this.min.y)/(this.max.y-this.min.y),(ft.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(ft){return ft.max.x>=this.min.x&&ft.min.x<=this.max.x&&ft.max.y>=this.min.y&&ft.min.y<=this.max.y&&ft.max.z>=this.min.z&&ft.min.z<=this.max.z}intersectsSphere(ft){return this.clampPoint(ft.center,ki),ki.distanceToSquared(ft.center)<=ft.radius*ft.radius}intersectsPlane(ft){let mt,gt;if(ft.normal.x>0)mt=ft.normal.x*this.min.x,gt=ft.normal.x*this.max.x;else mt=ft.normal.x*this.max.x,gt=ft.normal.x*this.min.x;if(ft.normal.y>0)mt+=ft.normal.y*this.min.y,gt+=ft.normal.y*this.max.y;else mt+=ft.normal.y*this.max.y,gt+=ft.normal.y*this.min.y;if(ft.normal.z>0)mt+=ft.normal.z*this.min.z,gt+=ft.normal.z*this.max.z;else mt+=ft.normal.z*this.max.z,gt+=ft.normal.z*this.min.z;return mt<=-ft.constant&&gt>=-ft.constant}intersectsTriangle(ft){if(this.isEmpty())return!1;this.getCenter(hr),Or.subVectors(this.max,hr),Fs.subVectors(ft.a,hr),Os.subVectors(ft.b,hr),Bs.subVectors(ft.c,hr),cs.subVectors(Os,Fs),hs.subVectors(Bs,Os),Ms.subVectors(Fs,Bs);let mt=[0,-cs.z,cs.y,0,-hs.z,hs.y,0,-Ms.z,Ms.y,cs.z,0,-cs.x,hs.z,0,-hs.x,Ms.z,0,-Ms.x,-cs.y,cs.x,0,-hs.y,hs.x,0,-Ms.y,Ms.x,0];if(!za(mt,Fs,Os,Bs,Or))return!1;if(mt=[1,0,0,0,1,0,0,0,1],!za(mt,Fs,Os,Bs,Or))return!1;return Br.crossVectors(cs,hs),mt=[Br.x,Br.y,Br.z],za(mt,Fs,Os,Bs,Or)}clampPoint(ft,mt){return mt.copy(ft).clamp(this.min,this.max)}distanceToPoint(ft){return this.clampPoint(ft,ki).distanceTo(ft)}getBoundingSphere(ft){if(this.isEmpty())ft.makeEmpty();else this.getCenter(ft.center),ft.radius=this.getSize(ki).length()*0.5;return ft}intersect(ft){if(this.min.max(ft.min),this.max.min(ft.max),this.isEmpty())this.makeEmpty();return this}union(ft){return this.min.min(ft.min),this.max.max(ft.max),this}applyMatrix4(ft){if(this.isEmpty())return this;return Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(ft),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(ft),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(ft),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(ft),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(ft),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(ft),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(ft),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(ft),this.setFromPoints(Qi),this}translate(ft){return this.min.add(ft),this.max.add(ft),this}equals(ft){return ft.min.equals(this.min)&&ft.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(ft){return this.min.fromArray(ft.min),this.max.fromArray(ft.max),this}}var Qi=[new e,new e,new e,new e,new e,new e,new e,new e],ki=new e,Fr=new k,Fs=new e,Os=new e,Bs=new e,cs=new e,hs=new e,Ms=new e,hr=new e,Or=new e,Br=new e,Ss=new e;function za(ft,mt,gt,_t,xt){for(let vt=0,yt=ft.length-3;vt<=yt;vt+=3){Ss.fromArray(ft,vt);let Mt=xt.x*Math.abs(Ss.x)+xt.y*Math.abs(Ss.y)+xt.z*Math.abs(Ss.z),St=mt.dot(Ss),bt=gt.dot(Ss),Et=_t.dot(Ss);if(Math.max(-Math.max(St,bt,Et),Math.min(St,bt,Et))>Mt)return!1}return!0}var mu=new k,ur=new e,ka=new e;class D{constructor(ft=new e,mt=-1){this.isSphere=!0,this.center=ft,this.radius=mt}set(ft,mt){return this.center.copy(ft),this.radius=mt,this}setFromPoints(ft,mt){let gt=this.center;if(mt!==void 0)gt.copy(mt);else mu.setFromPoints(ft).getCenter(gt);let _t=0;for(let xt=0,vt=ft.length;xt<vt;xt++)_t=Math.max(_t,gt.distanceToSquared(ft[xt]));return this.radius=Math.sqrt(_t),this}copy(ft){return this.center.copy(ft.center),this.radius=ft.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(ft){return ft.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(ft){return ft.distanceTo(this.center)-this.radius}intersectsSphere(ft){let mt=this.radius+ft.radius;return ft.center.distanceToSquared(this.center)<=mt*mt}intersectsBox(ft){return ft.intersectsSphere(this)}intersectsPlane(ft){return Math.abs(ft.distanceToPoint(this.center))<=this.radius}clampPoint(ft,mt){let gt=this.center.distanceToSquared(ft);if(mt.copy(ft),gt>this.radius*this.radius)mt.sub(this.center).normalize(),mt.multiplyScalar(this.radius).add(this.center);return mt}getBoundingBox(ft){if(this.isEmpty())return ft.makeEmpty(),ft;return ft.set(this.center,this.center),ft.expandByScalar(this.radius),ft}applyMatrix4(ft){return this.center.applyMatrix4(ft),this.radius=this.radius*ft.getMaxScaleOnAxis(),this}translate(ft){return this.center.add(ft),this}expandByPoint(ft){if(this.isEmpty())return this.center.copy(ft),this.radius=0,this;ur.subVectors(ft,this.center);let mt=ur.lengthSq();if(mt>this.radius*this.radius){let gt=Math.sqrt(mt),_t=(gt-this.radius)*0.5;this.center.addScaledVector(ur,_t/gt),this.radius+=_t}return this}union(ft){if(ft.isEmpty())return this;if(this.isEmpty())return this.copy(ft),this;if(this.center.equals(ft.center)===!0)this.radius=Math.max(this.radius,ft.radius);else ka.subVectors(ft.center,this.center).setLength(ft.radius),this.expandByPoint(ur.copy(ft.center).add(ka)),this.expandByPoint(ur.copy(ft.center).sub(ka));return this}equals(ft){return ft.center.equals(this.center)&&ft.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(ft){return this.radius=ft.radius,this.center.fromArray(ft.center),this}}var ji=new e,Ha=new e,zr=new e,us=new e,Ga=new e,kr=new e,Va=new e;class ws{constructor(ft=new e,mt=new e(0,0,-1)){this.origin=ft,this.direction=mt}set(ft,mt){return this.origin.copy(ft),this.direction.copy(mt),this}copy(ft){return this.origin.copy(ft.origin),this.direction.copy(ft.direction),this}at(ft,mt){return mt.copy(this.origin).addScaledVector(this.direction,ft)}lookAt(ft){return this.direction.copy(ft).sub(this.origin).normalize(),this}recast(ft){return this.origin.copy(this.at(ft,ji)),this}closestPointToPoint(ft,mt){mt.subVectors(ft,this.origin);let gt=mt.dot(this.direction);if(gt<0)return mt.copy(this.origin);return mt.copy(this.origin).addScaledVector(this.direction,gt)}distanceToPoint(ft){return Math.sqrt(this.distanceSqToPoint(ft))}distanceSqToPoint(ft){let mt=ji.subVectors(ft,this.origin).dot(this.direction);if(mt<0)return this.origin.distanceToSquared(ft);return ji.copy(this.origin).addScaledVector(this.direction,mt),ji.distanceToSquared(ft)}distanceSqToSegment(ft,mt,gt,_t){Ha.copy(ft).add(mt).multiplyScalar(0.5),zr.copy(mt).sub(ft).normalize(),us.copy(this.origin).sub(Ha);let xt=ft.distanceTo(mt)*0.5,vt=-this.direction.dot(zr),yt=us.dot(this.direction),Mt=-us.dot(zr),St=us.lengthSq(),bt=Math.abs(1-vt*vt),Et,Tt,At,Ct;if(bt>0)if(Et=vt*Mt-yt,Tt=vt*yt-Mt,Ct=xt*bt,Et>=0)if(Tt>=-Ct)if(Tt<=Ct){let Lt=1/bt;Et*=Lt,Tt*=Lt,At=Et*(Et+vt*Tt+2*yt)+Tt*(vt*Et+Tt+2*Mt)+St}else Tt=xt,Et=Math.max(0,-(vt*Tt+yt)),At=-Et*Et+Tt*(Tt+2*Mt)+St;else Tt=-xt,Et=Math.max(0,-(vt*Tt+yt)),At=-Et*Et+Tt*(Tt+2*Mt)+St;else if(Tt<=-Ct)Et=Math.max(0,-(-vt*xt+yt)),Tt=Et>0?-xt:Math.min(Math.max(-xt,-Mt),xt),At=-Et*Et+Tt*(Tt+2*Mt)+St;else if(Tt<=Ct)Et=0,Tt=Math.min(Math.max(-xt,-Mt),xt),At=Tt*(Tt+2*Mt)+St;else Et=Math.max(0,-(vt*xt+yt)),Tt=Et>0?xt:Math.min(Math.max(-xt,-Mt),xt),At=-Et*Et+Tt*(Tt+2*Mt)+St;else Tt=vt>0?-xt:xt,Et=Math.max(0,-(vt*Tt+yt)),At=-Et*Et+Tt*(Tt+2*Mt)+St;if(gt)gt.copy(this.origin).addScaledVector(this.direction,Et);if(_t)_t.copy(Ha).addScaledVector(zr,Tt);return At}intersectSphere(ft,mt){ji.subVectors(ft.center,this.origin);let gt=ji.dot(this.direction),_t=ji.dot(ji)-gt*gt,xt=ft.radius*ft.radius;if(_t>xt)return null;let vt=Math.sqrt(xt-_t),yt=gt-vt,Mt=gt+vt;if(Mt<0)return null;if(yt<0)return this.at(Mt,mt);return this.at(yt,mt)}intersectsSphere(ft){if(ft.radius<0)return!1;return this.distanceSqToPoint(ft.center)<=ft.radius*ft.radius}distanceToPlane(ft){let mt=ft.normal.dot(this.direction);if(mt===0){if(ft.distanceToPoint(this.origin)===0)return 0;return null}let gt=-(this.origin.dot(ft.normal)+ft.constant)/mt;return gt>=0?gt:null}intersectPlane(ft,mt){let gt=this.distanceToPlane(ft);if(gt===null)return null;return this.at(gt,mt)}intersectsPlane(ft){let mt=ft.distanceToPoint(this.origin);if(mt===0)return!0;if(ft.normal.dot(this.direction)*mt<0)return!0;return!1}intersectBox(ft,mt){let gt,_t,xt,vt,yt,Mt,St=1/this.direction.x,bt=1/this.direction.y,Et=1/this.direction.z,Tt=this.origin;if(St>=0)gt=(ft.min.x-Tt.x)*St,_t=(ft.max.x-Tt.x)*St;else gt=(ft.max.x-Tt.x)*St,_t=(ft.min.x-Tt.x)*St;if(bt>=0)xt=(ft.min.y-Tt.y)*bt,vt=(ft.max.y-Tt.y)*bt;else xt=(ft.max.y-Tt.y)*bt,vt=(ft.min.y-Tt.y)*bt;if(gt>vt||xt>_t)return null;if(xt>gt||isNaN(gt))gt=xt;if(vt<_t||isNaN(_t))_t=vt;if(Et>=0)yt=(ft.min.z-Tt.z)*Et,Mt=(ft.max.z-Tt.z)*Et;else yt=(ft.max.z-Tt.z)*Et,Mt=(ft.min.z-Tt.z)*Et;if(gt>Mt||yt>_t)return null;if(yt>gt||gt!==gt)gt=yt;if(Mt<_t||_t!==_t)_t=Mt;if(_t<0)return null;return this.at(gt>=0?gt:_t,mt)}intersectsBox(ft){return this.intersectBox(ft,ji)!==null}intersectTriangle(ft,mt,gt,_t,xt){Ga.subVectors(mt,ft),kr.subVectors(gt,ft),Va.crossVectors(Ga,kr);let vt=this.direction.dot(Va),yt;if(vt>0){if(_t)return null;yt=1}else if(vt<0)yt=-1,vt=-vt;else return null;us.subVectors(this.origin,ft);let Mt=yt*this.direction.dot(kr.crossVectors(us,kr));if(Mt<0)return null;let St=yt*this.direction.dot(Ga.cross(us));if(St<0)return null;if(Mt+St>vt)return null;let bt=-yt*us.dot(Va);if(bt<0)return null;return this.at(bt/vt,xt)}applyMatrix4(ft){return this.origin.applyMatrix4(ft),this.direction.transformDirection(ft),this}equals(ft){return ft.origin.equals(this.origin)&&ft.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class s{constructor(ft,mt,gt,_t,xt,vt,yt,Mt,St,bt,Et,Tt,At,Ct,Lt,Dt){if(s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],ft!==void 0)this.set(ft,mt,gt,_t,xt,vt,yt,Mt,St,bt,Et,Tt,At,Ct,Lt,Dt)}set(ft,mt,gt,_t,xt,vt,yt,Mt,St,bt,Et,Tt,At,Ct,Lt,Dt){let wt=this.elements;return wt[0]=ft,wt[4]=mt,wt[8]=gt,wt[12]=_t,wt[1]=xt,wt[5]=vt,wt[9]=yt,wt[13]=Mt,wt[2]=St,wt[6]=bt,wt[10]=Et,wt[14]=Tt,wt[3]=At,wt[7]=Ct,wt[11]=Lt,wt[15]=Dt,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(ft){let mt=this.elements,gt=ft.elements;return mt[0]=gt[0],mt[1]=gt[1],mt[2]=gt[2],mt[3]=gt[3],mt[4]=gt[4],mt[5]=gt[5],mt[6]=gt[6],mt[7]=gt[7],mt[8]=gt[8],mt[9]=gt[9],mt[10]=gt[10],mt[11]=gt[11],mt[12]=gt[12],mt[13]=gt[13],mt[14]=gt[14],mt[15]=gt[15],this}copyPosition(ft){let mt=this.elements,gt=ft.elements;return mt[12]=gt[12],mt[13]=gt[13],mt[14]=gt[14],this}setFromMatrix3(ft){let mt=ft.elements;return this.set(mt[0],mt[3],mt[6],0,mt[1],mt[4],mt[7],0,mt[2],mt[5],mt[8],0,0,0,0,1),this}extractBasis(ft,mt,gt){return ft.setFromMatrixColumn(this,0),mt.setFromMatrixColumn(this,1),gt.setFromMatrixColumn(this,2),this}makeBasis(ft,mt,gt){return this.set(ft.x,mt.x,gt.x,0,ft.y,mt.y,gt.y,0,ft.z,mt.z,gt.z,0,0,0,0,1),this}extractRotation(ft){let mt=this.elements,gt=ft.elements,_t=1/zs.setFromMatrixColumn(ft,0).length(),xt=1/zs.setFromMatrixColumn(ft,1).length(),vt=1/zs.setFromMatrixColumn(ft,2).length();return mt[0]=gt[0]*_t,mt[1]=gt[1]*_t,mt[2]=gt[2]*_t,mt[3]=0,mt[4]=gt[4]*xt,mt[5]=gt[5]*xt,mt[6]=gt[6]*xt,mt[7]=0,mt[8]=gt[8]*vt,mt[9]=gt[9]*vt,mt[10]=gt[10]*vt,mt[11]=0,mt[12]=0,mt[13]=0,mt[14]=0,mt[15]=1,this}makeRotationFromEuler(ft){let mt=this.elements,{x:gt,y:_t,z:xt}=ft,vt=Math.cos(gt),yt=Math.sin(gt),Mt=Math.cos(_t),St=Math.sin(_t),bt=Math.cos(xt),Et=Math.sin(xt);if(ft.order==="XYZ"){let Tt=vt*bt,At=vt*Et,Ct=yt*bt,Lt=yt*Et;mt[0]=Mt*bt,mt[4]=-Mt*Et,mt[8]=St,mt[1]=At+Ct*St,mt[5]=Tt-Lt*St,mt[9]=-yt*Mt,mt[2]=Lt-Tt*St,mt[6]=Ct+At*St,mt[10]=vt*Mt}else if(ft.order==="YXZ"){let Tt=Mt*bt,At=Mt*Et,Ct=St*bt,Lt=St*Et;mt[0]=Tt+Lt*yt,mt[4]=Ct*yt-At,mt[8]=vt*St,mt[1]=vt*Et,mt[5]=vt*bt,mt[9]=-yt,mt[2]=At*yt-Ct,mt[6]=Lt+Tt*yt,mt[10]=vt*Mt}else if(ft.order==="ZXY"){let Tt=Mt*bt,At=Mt*Et,Ct=St*bt,Lt=St*Et;mt[0]=Tt-Lt*yt,mt[4]=-vt*Et,mt[8]=Ct+At*yt,mt[1]=At+Ct*yt,mt[5]=vt*bt,mt[9]=Lt-Tt*yt,mt[2]=-vt*St,mt[6]=yt,mt[10]=vt*Mt}else if(ft.order==="ZYX"){let Tt=vt*bt,At=vt*Et,Ct=yt*bt,Lt=yt*Et;mt[0]=Mt*bt,mt[4]=Ct*St-At,mt[8]=Tt*St+Lt,mt[1]=Mt*Et,mt[5]=Lt*St+Tt,mt[9]=At*St-Ct,mt[2]=-St,mt[6]=yt*Mt,mt[10]=vt*Mt}else if(ft.order==="YZX"){let Tt=vt*Mt,At=vt*St,Ct=yt*Mt,Lt=yt*St;mt[0]=Mt*bt,mt[4]=Lt-Tt*Et,mt[8]=Ct*Et+At,mt[1]=Et,mt[5]=vt*bt,mt[9]=-yt*bt,mt[2]=-St*bt,mt[6]=At*Et+Ct,mt[10]=Tt-Lt*Et}else if(ft.order==="XZY"){let Tt=vt*Mt,At=vt*St,Ct=yt*Mt,Lt=yt*St;mt[0]=Mt*bt,mt[4]=-Et,mt[8]=St*bt,mt[1]=Tt*Et+Lt,mt[5]=vt*bt,mt[9]=At*Et-Ct,mt[2]=Ct*Et-At,mt[6]=yt*bt,mt[10]=Lt*Et+Tt}return mt[3]=0,mt[7]=0,mt[11]=0,mt[12]=0,mt[13]=0,mt[14]=0,mt[15]=1,this}makeRotationFromQuaternion(ft){return this.compose(gu,ft,_u)}lookAt(ft,mt,gt){let _t=this.elements;if(Li.subVectors(ft,mt),Li.lengthSq()===0)Li.z=1;if(Li.normalize(),ds.crossVectors(gt,Li),ds.lengthSq()===0){if(Math.abs(gt.z)===1)Li.x+=0.0001;else Li.z+=0.0001;Li.normalize(),ds.crossVectors(gt,Li)}return ds.normalize(),Hr.crossVectors(Li,ds),_t[0]=ds.x,_t[4]=Hr.x,_t[8]=Li.x,_t[1]=ds.y,_t[5]=Hr.y,_t[9]=Li.y,_t[2]=ds.z,_t[6]=Hr.z,_t[10]=Li.z,this}multiply(ft){return this.multiplyMatrices(this,ft)}premultiply(ft){return this.multiplyMatrices(ft,this)}multiplyMatrices(ft,mt){let gt=ft.elements,_t=mt.elements,xt=this.elements,vt=gt[0],yt=gt[4],Mt=gt[8],St=gt[12],bt=gt[1],Et=gt[5],Tt=gt[9],At=gt[13],Ct=gt[2],Lt=gt[6],Dt=gt[10],wt=gt[14],Rt=gt[3],Ht=gt[7],Ut=gt[11],Bt=gt[15],Xt=_t[0],kt=_t[4],Wt=_t[8],Kt=_t[12],Ft=_t[1],Nt=_t[5],Gt=_t[9],jt=_t[13],nn=_t[2],Qt=_t[6],ln=_t[10],sn=_t[14],un=_t[3],tn=_t[7],vn=_t[11],En=_t[15];return xt[0]=vt*Xt+yt*Ft+Mt*nn+St*un,xt[4]=vt*kt+yt*Nt+Mt*Qt+St*tn,xt[8]=vt*Wt+yt*Gt+Mt*ln+St*vn,xt[12]=vt*Kt+yt*jt+Mt*sn+St*En,xt[1]=bt*Xt+Et*Ft+Tt*nn+At*un,xt[5]=bt*kt+Et*Nt+Tt*Qt+At*tn,xt[9]=bt*Wt+Et*Gt+Tt*ln+At*vn,xt[13]=bt*Kt+Et*jt+Tt*sn+At*En,xt[2]=Ct*Xt+Lt*Ft+Dt*nn+wt*un,xt[6]=Ct*kt+Lt*Nt+Dt*Qt+wt*tn,xt[10]=Ct*Wt+Lt*Gt+Dt*ln+wt*vn,xt[14]=Ct*Kt+Lt*jt+Dt*sn+wt*En,xt[3]=Rt*Xt+Ht*Ft+Ut*nn+Bt*un,xt[7]=Rt*kt+Ht*Nt+Ut*Qt+Bt*tn,xt[11]=Rt*Wt+Ht*Gt+Ut*ln+Bt*vn,xt[15]=Rt*Kt+Ht*jt+Ut*sn+Bt*En,this}multiplyScalar(ft){let mt=this.elements;return mt[0]*=ft,mt[4]*=ft,mt[8]*=ft,mt[12]*=ft,mt[1]*=ft,mt[5]*=ft,mt[9]*=ft,mt[13]*=ft,mt[2]*=ft,mt[6]*=ft,mt[10]*=ft,mt[14]*=ft,mt[3]*=ft,mt[7]*=ft,mt[11]*=ft,mt[15]*=ft,this}determinant(){let ft=this.elements,mt=ft[0],gt=ft[4],_t=ft[8],xt=ft[12],vt=ft[1],yt=ft[5],Mt=ft[9],St=ft[13],bt=ft[2],Et=ft[6],Tt=ft[10],At=ft[14],Ct=ft[3],Lt=ft[7],Dt=ft[11],wt=ft[15];return Ct*(+xt*Mt*Et-_t*St*Et-xt*yt*Tt+gt*St*Tt+_t*yt*At-gt*Mt*At)+Lt*(+mt*Mt*At-mt*St*Tt+xt*vt*Tt-_t*vt*At+_t*St*bt-xt*Mt*bt)+Dt*(+mt*St*Et-mt*yt*At-xt*vt*Et+gt*vt*At+xt*yt*bt-gt*St*bt)+wt*(-_t*yt*bt-mt*Mt*Et+mt*yt*Tt+_t*vt*Et-gt*vt*Tt+gt*Mt*bt)}transpose(){let ft=this.elements,mt;return mt=ft[1],ft[1]=ft[4],ft[4]=mt,mt=ft[2],ft[2]=ft[8],ft[8]=mt,mt=ft[6],ft[6]=ft[9],ft[9]=mt,mt=ft[3],ft[3]=ft[12],ft[12]=mt,mt=ft[7],ft[7]=ft[13],ft[13]=mt,mt=ft[11],ft[11]=ft[14],ft[14]=mt,this}setPosition(ft,mt,gt){let _t=this.elements;if(ft.isVector3)_t[12]=ft.x,_t[13]=ft.y,_t[14]=ft.z;else _t[12]=ft,_t[13]=mt,_t[14]=gt;return this}invert(){let ft=this.elements,mt=ft[0],gt=ft[1],_t=ft[2],xt=ft[3],vt=ft[4],yt=ft[5],Mt=ft[6],St=ft[7],bt=ft[8],Et=ft[9],Tt=ft[10],At=ft[11],Ct=ft[12],Lt=ft[13],Dt=ft[14],wt=ft[15],Rt=Et*Dt*St-Lt*Tt*St+Lt*Mt*At-yt*Dt*At-Et*Mt*wt+yt*Tt*wt,Ht=Ct*Tt*St-bt*Dt*St-Ct*Mt*At+vt*Dt*At+bt*Mt*wt-vt*Tt*wt,Ut=bt*Lt*St-Ct*Et*St+Ct*yt*At-vt*Lt*At-bt*yt*wt+vt*Et*wt,Bt=Ct*Et*Mt-bt*Lt*Mt-Ct*yt*Tt+vt*Lt*Tt+bt*yt*Dt-vt*Et*Dt,Xt=mt*Rt+gt*Ht+_t*Ut+xt*Bt;if(Xt===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let kt=1/Xt;return ft[0]=Rt*kt,ft[1]=(Lt*Tt*xt-Et*Dt*xt-Lt*_t*At+gt*Dt*At+Et*_t*wt-gt*Tt*wt)*kt,ft[2]=(yt*Dt*xt-Lt*Mt*xt+Lt*_t*St-gt*Dt*St-yt*_t*wt+gt*Mt*wt)*kt,ft[3]=(Et*Mt*xt-yt*Tt*xt-Et*_t*St+gt*Tt*St+yt*_t*At-gt*Mt*At)*kt,ft[4]=Ht*kt,ft[5]=(bt*Dt*xt-Ct*Tt*xt+Ct*_t*At-mt*Dt*At-bt*_t*wt+mt*Tt*wt)*kt,ft[6]=(Ct*Mt*xt-vt*Dt*xt-Ct*_t*St+mt*Dt*St+vt*_t*wt-mt*Mt*wt)*kt,ft[7]=(vt*Tt*xt-bt*Mt*xt+bt*_t*St-mt*Tt*St-vt*_t*At+mt*Mt*At)*kt,ft[8]=Ut*kt,ft[9]=(Ct*Et*xt-bt*Lt*xt-Ct*gt*At+mt*Lt*At+bt*gt*wt-mt*Et*wt)*kt,ft[10]=(vt*Lt*xt-Ct*yt*xt+Ct*gt*St-mt*Lt*St-vt*gt*wt+mt*yt*wt)*kt,ft[11]=(bt*yt*xt-vt*Et*xt-bt*gt*St+mt*Et*St+vt*gt*At-mt*yt*At)*kt,ft[12]=Bt*kt,ft[13]=(bt*Lt*_t-Ct*Et*_t+Ct*gt*Tt-mt*Lt*Tt-bt*gt*Dt+mt*Et*Dt)*kt,ft[14]=(Ct*yt*_t-vt*Lt*_t-Ct*gt*Mt+mt*Lt*Mt+vt*gt*Dt-mt*yt*Dt)*kt,ft[15]=(vt*Et*_t-bt*yt*_t+bt*gt*Mt-mt*Et*Mt-vt*gt*Tt+mt*yt*Tt)*kt,this}scale(ft){let mt=this.elements,{x:gt,y:_t,z:xt}=ft;return mt[0]*=gt,mt[4]*=_t,mt[8]*=xt,mt[1]*=gt,mt[5]*=_t,mt[9]*=xt,mt[2]*=gt,mt[6]*=_t,mt[10]*=xt,mt[3]*=gt,mt[7]*=_t,mt[11]*=xt,this}getMaxScaleOnAxis(){let ft=this.elements,mt=ft[0]*ft[0]+ft[1]*ft[1]+ft[2]*ft[2],gt=ft[4]*ft[4]+ft[5]*ft[5]+ft[6]*ft[6],_t=ft[8]*ft[8]+ft[9]*ft[9]+ft[10]*ft[10];return Math.sqrt(Math.max(mt,gt,_t))}makeTranslation(ft,mt,gt){if(ft.isVector3)this.set(1,0,0,ft.x,0,1,0,ft.y,0,0,1,ft.z,0,0,0,1);else this.set(1,0,0,ft,0,1,0,mt,0,0,1,gt,0,0,0,1);return this}makeRotationX(ft){let mt=Math.cos(ft),gt=Math.sin(ft);return this.set(1,0,0,0,0,mt,-gt,0,0,gt,mt,0,0,0,0,1),this}makeRotationY(ft){let mt=Math.cos(ft),gt=Math.sin(ft);return this.set(mt,0,gt,0,0,1,0,0,-gt,0,mt,0,0,0,0,1),this}makeRotationZ(ft){let mt=Math.cos(ft),gt=Math.sin(ft);return this.set(mt,-gt,0,0,gt,mt,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(ft,mt){let gt=Math.cos(mt),_t=Math.sin(mt),xt=1-gt,{x:vt,y:yt,z:Mt}=ft,St=xt*vt,bt=xt*yt;return this.set(St*vt+gt,St*yt-_t*Mt,St*Mt+_t*yt,0,St*yt+_t*Mt,bt*yt+gt,bt*Mt-_t*vt,0,St*Mt-_t*yt,bt*Mt+_t*vt,xt*Mt*Mt+gt,0,0,0,0,1),this}makeScale(ft,mt,gt){return this.set(ft,0,0,0,0,mt,0,0,0,0,gt,0,0,0,0,1),this}makeShear(ft,mt,gt,_t,xt,vt){return this.set(1,gt,xt,0,ft,1,vt,0,mt,_t,1,0,0,0,0,1),this}compose(ft,mt,gt){let _t=this.elements,{_x:xt,_y:vt,_z:yt,_w:Mt}=mt,St=xt+xt,bt=vt+vt,Et=yt+yt,Tt=xt*St,At=xt*bt,Ct=xt*Et,Lt=vt*bt,Dt=vt*Et,wt=yt*Et,Rt=Mt*St,Ht=Mt*bt,Ut=Mt*Et,{x:Bt,y:Xt,z:kt}=gt;return _t[0]=(1-(Lt+wt))*Bt,_t[1]=(At+Ut)*Bt,_t[2]=(Ct-Ht)*Bt,_t[3]=0,_t[4]=(At-Ut)*Xt,_t[5]=(1-(Tt+wt))*Xt,_t[6]=(Dt+Rt)*Xt,_t[7]=0,_t[8]=(Ct+Ht)*kt,_t[9]=(Dt-Rt)*kt,_t[10]=(1-(Tt+Lt))*kt,_t[11]=0,_t[12]=ft.x,_t[13]=ft.y,_t[14]=ft.z,_t[15]=1,this}decompose(ft,mt,gt){let _t=this.elements,xt=zs.set(_t[0],_t[1],_t[2]).length(),vt=zs.set(_t[4],_t[5],_t[6]).length(),yt=zs.set(_t[8],_t[9],_t[10]).length();if(this.determinant()<0)xt=-xt;ft.x=_t[12],ft.y=_t[13],ft.z=_t[14],Hi.copy(this);let St=1/xt,bt=1/vt,Et=1/yt;return Hi.elements[0]*=St,Hi.elements[1]*=St,Hi.elements[2]*=St,Hi.elements[4]*=bt,Hi.elements[5]*=bt,Hi.elements[6]*=bt,Hi.elements[8]*=Et,Hi.elements[9]*=Et,Hi.elements[10]*=Et,mt.setFromRotationMatrix(Hi),gt.x=xt,gt.y=vt,gt.z=yt,this}makePerspective(ft,mt,gt,_t,xt,vt,yt=2000,Mt=!1){let St=this.elements,bt=2*xt/(mt-ft),Et=2*xt/(gt-_t),Tt=(mt+ft)/(mt-ft),At=(gt+_t)/(gt-_t),Ct,Lt;if(Mt)Ct=xt/(vt-xt),Lt=vt*xt/(vt-xt);else if(yt===2000)Ct=-(vt+xt)/(vt-xt),Lt=-2*vt*xt/(vt-xt);else if(yt===2001)Ct=-vt/(vt-xt),Lt=-vt*xt/(vt-xt);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+yt);return St[0]=bt,St[4]=0,St[8]=Tt,St[12]=0,St[1]=0,St[5]=Et,St[9]=At,St[13]=0,St[2]=0,St[6]=0,St[10]=Ct,St[14]=Lt,St[3]=0,St[7]=0,St[11]=-1,St[15]=0,this}makeOrthographic(ft,mt,gt,_t,xt,vt,yt=2000,Mt=!1){let St=this.elements,bt=2/(mt-ft),Et=2/(gt-_t),Tt=-(mt+ft)/(mt-ft),At=-(gt+_t)/(gt-_t),Ct,Lt;if(Mt)Ct=1/(vt-xt),Lt=vt/(vt-xt);else if(yt===2000)Ct=-2/(vt-xt),Lt=-(vt+xt)/(vt-xt);else if(yt===2001)Ct=-1/(vt-xt),Lt=-xt/(vt-xt);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+yt);return St[0]=bt,St[4]=0,St[8]=0,St[12]=Tt,St[1]=0,St[5]=Et,St[9]=0,St[13]=At,St[2]=0,St[6]=0,St[10]=Ct,St[14]=Lt,St[3]=0,St[7]=0,St[11]=0,St[15]=1,this}equals(ft){let mt=this.elements,gt=ft.elements;for(let _t=0;_t<16;_t++)if(mt[_t]!==gt[_t])return!1;return!0}fromArray(ft,mt=0){for(let gt=0;gt<16;gt++)this.elements[gt]=ft[gt+mt];return this}toArray(ft=[],mt=0){let gt=this.elements;return ft[mt]=gt[0],ft[mt+1]=gt[1],ft[mt+2]=gt[2],ft[mt+3]=gt[3],ft[mt+4]=gt[4],ft[mt+5]=gt[5],ft[mt+6]=gt[6],ft[mt+7]=gt[7],ft[mt+8]=gt[8],ft[mt+9]=gt[9],ft[mt+10]=gt[10],ft[mt+11]=gt[11],ft[mt+12]=gt[12],ft[mt+13]=gt[13],ft[mt+14]=gt[14],ft[mt+15]=gt[15],ft}}var zs=new e,Hi=new s,gu=new e(0,0,0),_u=new e(1,1,1),ds=new e,Hr=new e,Li=new e,El=new s,Tl=new F;class Xi{constructor(ft=0,mt=0,gt=0,_t=Xi.DEFAULT_ORDER){this.isEuler=!0,this._x=ft,this._y=mt,this._z=gt,this._order=_t}get x(){return this._x}set x(ft){this._x=ft,this._onChangeCallback()}get y(){return this._y}set y(ft){this._y=ft,this._onChangeCallback()}get z(){return this._z}set z(ft){this._z=ft,this._onChangeCallback()}get order(){return this._order}set order(ft){this._order=ft,this._onChangeCallback()}set(ft,mt,gt,_t=this._order){return this._x=ft,this._y=mt,this._z=gt,this._order=_t,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(ft){return this._x=ft._x,this._y=ft._y,this._z=ft._z,this._order=ft._order,this._onChangeCallback(),this}setFromRotationMatrix(ft,mt=this._order,gt=!0){let _t=ft.elements,xt=_t[0],vt=_t[4],yt=_t[8],Mt=_t[1],St=_t[5],bt=_t[9],Et=_t[2],Tt=_t[6],At=_t[10];switch(mt){case"XYZ":if(this._y=Math.asin(Kn(yt,-1,1)),Math.abs(yt)<0.9999999)this._x=Math.atan2(-bt,At),this._z=Math.atan2(-vt,xt);else this._x=Math.atan2(Tt,St),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Kn(bt,-1,1)),Math.abs(bt)<0.9999999)this._y=Math.atan2(yt,At),this._z=Math.atan2(Mt,St);else this._y=Math.atan2(-Et,xt),this._z=0;break;case"ZXY":if(this._x=Math.asin(Kn(Tt,-1,1)),Math.abs(Tt)<0.9999999)this._y=Math.atan2(-Et,At),this._z=Math.atan2(-vt,St);else this._y=0,this._z=Math.atan2(Mt,xt);break;case"ZYX":if(this._y=Math.asin(-Kn(Et,-1,1)),Math.abs(Et)<0.9999999)this._x=Math.atan2(Tt,At),this._z=Math.atan2(Mt,xt);else this._x=0,this._z=Math.atan2(-vt,St);break;case"YZX":if(this._z=Math.asin(Kn(Mt,-1,1)),Math.abs(Mt)<0.9999999)this._x=Math.atan2(-bt,St),this._y=Math.atan2(-Et,xt);else this._x=0,this._y=Math.atan2(yt,At);break;case"XZY":if(this._z=Math.asin(-Kn(vt,-1,1)),Math.abs(vt)<0.9999999)this._x=Math.atan2(Tt,St),this._y=Math.atan2(yt,xt);else this._x=Math.atan2(-bt,At),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+mt)}if(this._order=mt,gt===!0)this._onChangeCallback();return this}setFromQuaternion(ft,mt,gt){return El.makeRotationFromQuaternion(ft),this.setFromRotationMatrix(El,mt,gt)}setFromVector3(ft,mt=this._order){return this.set(ft.x,ft.y,ft.z,mt)}reorder(ft){return Tl.setFromEuler(this),this.setFromQuaternion(Tl,ft)}equals(ft){return ft._x===this._x&&ft._y===this._y&&ft._z===this._z&&ft._order===this._order}fromArray(ft){if(this._x=ft[0],this._y=ft[1],this._z=ft[2],ft[3]!==void 0)this._order=ft[3];return this._onChangeCallback(),this}toArray(ft=[],mt=0){return ft[mt]=this._x,ft[mt+1]=this._y,ft[mt+2]=this._z,ft[mt+3]=this._order,ft}_onChange(ft){return this._onChangeCallback=ft,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xi.DEFAULT_ORDER="XYZ";class Cr{constructor(){this.mask=1}set(ft){this.mask=(1<<ft|0)>>>0}enable(ft){this.mask|=1<<ft|0}enableAll(){this.mask=-1}toggle(ft){this.mask^=1<<ft|0}disable(ft){this.mask&=~(1<<ft|0)}disableAll(){this.mask=0}test(ft){return(this.mask&ft.mask)!==0}isEnabled(ft){return(this.mask&(1<<ft|0))!==0}}var xu=0,Al=new e,ks=new F,ts=new s,Gr=new e,dr=new e,vu=new e,yu=new F,wl=new e(1,0,0),Rl=new e(0,1,0),Cl=new e(0,0,1),Il={type:"added"},Mu={type:"removed"},Hs={type:"childadded",child:null},Wa={type:"childremoved",child:null};class h extends gs{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=Wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=h.DEFAULT_UP.clone();let ft=new e,mt=new Xi,gt=new F,_t=new e(1,1,1);function xt(){gt.setFromEuler(mt,!1)}function vt(){mt.setFromQuaternion(gt,void 0,!1)}mt._onChange(xt),gt._onChange(vt),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:ft},rotation:{configurable:!0,enumerable:!0,value:mt},quaternion:{configurable:!0,enumerable:!0,value:gt},scale:{configurable:!0,enumerable:!0,value:_t},modelViewMatrix:{value:new s},normalMatrix:{value:new Zn}}),this.matrix=new s,this.matrixWorld=new s,this.matrixAutoUpdate=h.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=h.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(ft){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(ft),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(ft){return this.quaternion.premultiply(ft),this}setRotationFromAxisAngle(ft,mt){this.quaternion.setFromAxisAngle(ft,mt)}setRotationFromEuler(ft){this.quaternion.setFromEuler(ft,!0)}setRotationFromMatrix(ft){this.quaternion.setFromRotationMatrix(ft)}setRotationFromQuaternion(ft){this.quaternion.copy(ft)}rotateOnAxis(ft,mt){return ks.setFromAxisAngle(ft,mt),this.quaternion.multiply(ks),this}rotateOnWorldAxis(ft,mt){return ks.setFromAxisAngle(ft,mt),this.quaternion.premultiply(ks),this}rotateX(ft){return this.rotateOnAxis(wl,ft)}rotateY(ft){return this.rotateOnAxis(Rl,ft)}rotateZ(ft){return this.rotateOnAxis(Cl,ft)}translateOnAxis(ft,mt){return Al.copy(ft).applyQuaternion(this.quaternion),this.position.add(Al.multiplyScalar(mt)),this}translateX(ft){return this.translateOnAxis(wl,ft)}translateY(ft){return this.translateOnAxis(Rl,ft)}translateZ(ft){return this.translateOnAxis(Cl,ft)}localToWorld(ft){return this.updateWorldMatrix(!0,!1),ft.applyMatrix4(this.matrixWorld)}worldToLocal(ft){return this.updateWorldMatrix(!0,!1),ft.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(ft,mt,gt){if(ft.isVector3)Gr.copy(ft);else Gr.set(ft,mt,gt);let _t=this.parent;if(this.updateWorldMatrix(!0,!1),dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)ts.lookAt(dr,Gr,this.up);else ts.lookAt(Gr,dr,this.up);if(this.quaternion.setFromRotationMatrix(ts),_t)ts.extractRotation(_t.matrixWorld),ks.setFromRotationMatrix(ts),this.quaternion.premultiply(ks.invert())}add(ft){if(arguments.length>1){for(let mt=0;mt<arguments.length;mt++)this.add(arguments[mt]);return this}if(ft===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",ft),this;if(ft&&ft.isObject3D)ft.removeFromParent(),ft.parent=this,this.children.push(ft),ft.dispatchEvent(Il),Hs.child=ft,this.dispatchEvent(Hs),Hs.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",ft);return this}remove(ft){if(arguments.length>1){for(let gt=0;gt<arguments.length;gt++)this.remove(arguments[gt]);return this}let mt=this.children.indexOf(ft);if(mt!==-1)ft.parent=null,this.children.splice(mt,1),ft.dispatchEvent(Mu),Wa.child=ft,this.dispatchEvent(Wa),Wa.child=null;return this}removeFromParent(){let ft=this.parent;if(ft!==null)ft.remove(this);return this}clear(){return this.remove(...this.children)}attach(ft){if(this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),ft.parent!==null)ft.parent.updateWorldMatrix(!0,!1),ts.multiply(ft.parent.matrixWorld);return ft.applyMatrix4(ts),ft.removeFromParent(),ft.parent=this,this.children.push(ft),ft.updateWorldMatrix(!1,!0),ft.dispatchEvent(Il),Hs.child=ft,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(ft){return this.getObjectByProperty("id",ft)}getObjectByName(ft){return this.getObjectByProperty("name",ft)}getObjectByProperty(ft,mt){if(this[ft]===mt)return this;for(let gt=0,_t=this.children.length;gt<_t;gt++){let vt=this.children[gt].getObjectByProperty(ft,mt);if(vt!==void 0)return vt}return}getObjectsByProperty(ft,mt,gt=[]){if(this[ft]===mt)gt.push(this);let _t=this.children;for(let xt=0,vt=_t.length;xt<vt;xt++)_t[xt].getObjectsByProperty(ft,mt,gt);return gt}getWorldPosition(ft){return this.updateWorldMatrix(!0,!1),ft.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(ft){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,ft,vu),ft}getWorldScale(ft){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,yu,ft),ft}getWorldDirection(ft){this.updateWorldMatrix(!0,!1);let mt=this.matrixWorld.elements;return ft.set(mt[8],mt[9],mt[10]).normalize()}raycast(){}traverse(ft){ft(this);let mt=this.children;for(let gt=0,_t=mt.length;gt<_t;gt++)mt[gt].traverse(ft)}traverseVisible(ft){if(this.visible===!1)return;ft(this);let mt=this.children;for(let gt=0,_t=mt.length;gt<_t;gt++)mt[gt].traverseVisible(ft)}traverseAncestors(ft){let mt=this.parent;if(mt!==null)ft(mt),mt.traverseAncestors(ft)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(ft){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||ft){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,ft=!0}let mt=this.children;for(let gt=0,_t=mt.length;gt<_t;gt++)mt[gt].updateMatrixWorld(ft)}updateWorldMatrix(ft,mt){let gt=this.parent;if(ft===!0&&gt!==null)gt.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(mt===!0){let _t=this.children;for(let xt=0,vt=_t.length;xt<vt;xt++)_t[xt].updateWorldMatrix(!1,!0)}}toJSON(ft){let mt=ft===void 0||typeof ft==="string",gt={};if(mt)ft={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},gt.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let _t={};if(_t.uuid=this.uuid,_t.type=this.type,this.name!=="")_t.name=this.name;if(this.castShadow===!0)_t.castShadow=!0;if(this.receiveShadow===!0)_t.receiveShadow=!0;if(this.visible===!1)_t.visible=!1;if(this.frustumCulled===!1)_t.frustumCulled=!1;if(this.renderOrder!==0)_t.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)_t.userData=this.userData;if(_t.layers=this.layers.mask,_t.matrix=this.matrix.toArray(),_t.up=this.up.toArray(),this.matrixAutoUpdate===!1)_t.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(_t.type="InstancedMesh",_t.count=this.count,_t.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)_t.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(_t.type="BatchedMesh",_t.perObjectFrustumCulled=this.perObjectFrustumCulled,_t.sortObjects=this.sortObjects,_t.drawRanges=this._drawRanges,_t.reservedRanges=this._reservedRanges,_t.geometryInfo=this._geometryInfo.map((yt)=>({...yt,boundingBox:yt.boundingBox?yt.boundingBox.toJSON():void 0,boundingSphere:yt.boundingSphere?yt.boundingSphere.toJSON():void 0})),_t.instanceInfo=this._instanceInfo.map((yt)=>({...yt})),_t.availableInstanceIds=this._availableInstanceIds.slice(),_t.availableGeometryIds=this._availableGeometryIds.slice(),_t.nextIndexStart=this._nextIndexStart,_t.nextVertexStart=this._nextVertexStart,_t.geometryCount=this._geometryCount,_t.maxInstanceCount=this._maxInstanceCount,_t.maxVertexCount=this._maxVertexCount,_t.maxIndexCount=this._maxIndexCount,_t.geometryInitialized=this._geometryInitialized,_t.matricesTexture=this._matricesTexture.toJSON(ft),_t.indirectTexture=this._indirectTexture.toJSON(ft),this._colorsTexture!==null)_t.colorsTexture=this._colorsTexture.toJSON(ft);if(this.boundingSphere!==null)_t.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)_t.boundingBox=this.boundingBox.toJSON()}function xt(yt,Mt){if(yt[Mt.uuid]===void 0)yt[Mt.uuid]=Mt.toJSON(ft);return Mt.uuid}if(this.isScene){if(this.background){if(this.background.isColor)_t.background=this.background.toJSON();else if(this.background.isTexture)_t.background=this.background.toJSON(ft).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)_t.environment=this.environment.toJSON(ft).uuid}else if(this.isMesh||this.isLine||this.isPoints){_t.geometry=xt(ft.geometries,this.geometry);let yt=this.geometry.parameters;if(yt!==void 0&&yt.shapes!==void 0){let Mt=yt.shapes;if(Array.isArray(Mt))for(let St=0,bt=Mt.length;St<bt;St++){let Et=Mt[St];xt(ft.shapes,Et)}else xt(ft.shapes,Mt)}}if(this.isSkinnedMesh){if(_t.bindMode=this.bindMode,_t.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)xt(ft.skeletons,this.skeleton),_t.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let yt=[];for(let Mt=0,St=this.material.length;Mt<St;Mt++)yt.push(xt(ft.materials,this.material[Mt]));_t.material=yt}else _t.material=xt(ft.materials,this.material);if(this.children.length>0){_t.children=[];for(let yt=0;yt<this.children.length;yt++)_t.children.push(this.children[yt].toJSON(ft).object)}if(this.animations.length>0){_t.animations=[];for(let yt=0;yt<this.animations.length;yt++){let Mt=this.animations[yt];_t.animations.push(xt(ft.animations,Mt))}}if(mt){let yt=vt(ft.geometries),Mt=vt(ft.materials),St=vt(ft.textures),bt=vt(ft.images),Et=vt(ft.shapes),Tt=vt(ft.skeletons),At=vt(ft.animations),Ct=vt(ft.nodes);if(yt.length>0)gt.geometries=yt;if(Mt.length>0)gt.materials=Mt;if(St.length>0)gt.textures=St;if(bt.length>0)gt.images=bt;if(Et.length>0)gt.shapes=Et;if(Tt.length>0)gt.skeletons=Tt;if(At.length>0)gt.animations=At;if(Ct.length>0)gt.nodes=Ct}return gt.object=_t,gt;function vt(yt){let Mt=[];for(let St in yt){let bt=yt[St];delete bt.metadata,Mt.push(bt)}return Mt}}clone(ft){return new this.constructor().copy(this,ft)}copy(ft,mt=!0){if(this.name=ft.name,this.up.copy(ft.up),this.position.copy(ft.position),this.rotation.order=ft.rotation.order,this.quaternion.copy(ft.quaternion),this.scale.copy(ft.scale),this.matrix.copy(ft.matrix),this.matrixWorld.copy(ft.matrixWorld),this.matrixAutoUpdate=ft.matrixAutoUpdate,this.matrixWorldAutoUpdate=ft.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=ft.matrixWorldNeedsUpdate,this.layers.mask=ft.layers.mask,this.visible=ft.visible,this.castShadow=ft.castShadow,this.receiveShadow=ft.receiveShadow,this.frustumCulled=ft.frustumCulled,this.renderOrder=ft.renderOrder,this.animations=ft.animations.slice(),this.userData=JSON.parse(JSON.stringify(ft.userData)),mt===!0)for(let gt=0;gt<ft.children.length;gt++){let _t=ft.children[gt];this.add(_t.clone())}return this}}h.DEFAULT_UP=new e(0,1,0);h.DEFAULT_MATRIX_AUTO_UPDATE=!0;h.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gi=new e,es=new e,Xa=new e,ns=new e,Gs=new e,Vs=new e,Pl=new e,qa=new e,Ya=new e,Za=new e,Ja=new ni,$a=new ni,Ka=new ni;class Ui{constructor(ft=new e,mt=new e,gt=new e){this.a=ft,this.b=mt,this.c=gt}static getNormal(ft,mt,gt,_t){_t.subVectors(gt,mt),Gi.subVectors(ft,mt),_t.cross(Gi);let xt=_t.lengthSq();if(xt>0)return _t.multiplyScalar(1/Math.sqrt(xt));return _t.set(0,0,0)}static getBarycoord(ft,mt,gt,_t,xt){Gi.subVectors(_t,mt),es.subVectors(gt,mt),Xa.subVectors(ft,mt);let vt=Gi.dot(Gi),yt=Gi.dot(es),Mt=Gi.dot(Xa),St=es.dot(es),bt=es.dot(Xa),Et=vt*St-yt*yt;if(Et===0)return xt.set(0,0,0),null;let Tt=1/Et,At=(St*Mt-yt*bt)*Tt,Ct=(vt*bt-yt*Mt)*Tt;return xt.set(1-At-Ct,Ct,At)}static containsPoint(ft,mt,gt,_t){if(this.getBarycoord(ft,mt,gt,_t,ns)===null)return!1;return ns.x>=0&&ns.y>=0&&ns.x+ns.y<=1}static getInterpolation(ft,mt,gt,_t,xt,vt,yt,Mt){if(this.getBarycoord(ft,mt,gt,_t,ns)===null){if(Mt.x=0,Mt.y=0,"z"in Mt)Mt.z=0;if("w"in Mt)Mt.w=0;return null}return Mt.setScalar(0),Mt.addScaledVector(xt,ns.x),Mt.addScaledVector(vt,ns.y),Mt.addScaledVector(yt,ns.z),Mt}static getInterpolatedAttribute(ft,mt,gt,_t,xt,vt){return Ja.setScalar(0),$a.setScalar(0),Ka.setScalar(0),Ja.fromBufferAttribute(ft,mt),$a.fromBufferAttribute(ft,gt),Ka.fromBufferAttribute(ft,_t),vt.setScalar(0),vt.addScaledVector(Ja,xt.x),vt.addScaledVector($a,xt.y),vt.addScaledVector(Ka,xt.z),vt}static isFrontFacing(ft,mt,gt,_t){return Gi.subVectors(gt,mt),es.subVectors(ft,mt),Gi.cross(es).dot(_t)<0?!0:!1}set(ft,mt,gt){return this.a.copy(ft),this.b.copy(mt),this.c.copy(gt),this}setFromPointsAndIndices(ft,mt,gt,_t){return this.a.copy(ft[mt]),this.b.copy(ft[gt]),this.c.copy(ft[_t]),this}setFromAttributeAndIndices(ft,mt,gt,_t){return this.a.fromBufferAttribute(ft,mt),this.b.fromBufferAttribute(ft,gt),this.c.fromBufferAttribute(ft,_t),this}clone(){return new this.constructor().copy(this)}copy(ft){return this.a.copy(ft.a),this.b.copy(ft.b),this.c.copy(ft.c),this}getArea(){return Gi.subVectors(this.c,this.b),es.subVectors(this.a,this.b),Gi.cross(es).length()*0.5}getMidpoint(ft){return ft.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(ft){return Ui.getNormal(this.a,this.b,this.c,ft)}getPlane(ft){return ft.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(ft,mt){return Ui.getBarycoord(ft,this.a,this.b,this.c,mt)}getInterpolation(ft,mt,gt,_t,xt){return Ui.getInterpolation(ft,this.a,this.b,this.c,mt,gt,_t,xt)}containsPoint(ft){return Ui.containsPoint(ft,this.a,this.b,this.c)}isFrontFacing(ft){return Ui.isFrontFacing(this.a,this.b,this.c,ft)}intersectsBox(ft){return ft.intersectsTriangle(this)}closestPointToPoint(ft,mt){let gt=this.a,_t=this.b,xt=this.c,vt,yt;Gs.subVectors(_t,gt),Vs.subVectors(xt,gt),qa.subVectors(ft,gt);let Mt=Gs.dot(qa),St=Vs.dot(qa);if(Mt<=0&&St<=0)return mt.copy(gt);Ya.subVectors(ft,_t);let bt=Gs.dot(Ya),Et=Vs.dot(Ya);if(bt>=0&&Et<=bt)return mt.copy(_t);let Tt=Mt*Et-bt*St;if(Tt<=0&&Mt>=0&&bt<=0)return vt=Mt/(Mt-bt),mt.copy(gt).addScaledVector(Gs,vt);Za.subVectors(ft,xt);let At=Gs.dot(Za),Ct=Vs.dot(Za);if(Ct>=0&&At<=Ct)return mt.copy(xt);let Lt=At*St-Mt*Ct;if(Lt<=0&&St>=0&&Ct<=0)return yt=St/(St-Ct),mt.copy(gt).addScaledVector(Vs,yt);let Dt=bt*Ct-At*Et;if(Dt<=0&&Et-bt>=0&&At-Ct>=0)return Pl.subVectors(xt,_t),yt=(Et-bt)/(Et-bt+(At-Ct)),mt.copy(_t).addScaledVector(Pl,yt);let wt=1/(Dt+Lt+Tt);return vt=Lt*wt,yt=Tt*wt,mt.copy(gt).addScaledVector(Gs,vt).addScaledVector(Vs,yt)}equals(ft){return ft.a.equals(this.a)&&ft.b.equals(this.b)&&ft.c.equals(this.c)}}var jc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fs={h:0,s:0,l:0},Vr={h:0,s:0,l:0};function Qa(ft,mt,gt){if(gt<0)gt+=1;if(gt>1)gt-=1;if(gt<0.16666666666666666)return ft+(mt-ft)*6*gt;if(gt<0.5)return mt;if(gt<0.6666666666666666)return ft+(mt-ft)*6*(0.6666666666666666-gt);return ft}class n{constructor(ft,mt,gt){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(ft,mt,gt)}set(ft,mt,gt){if(mt===void 0&&gt===void 0){let _t=ft;if(_t&&_t.isColor)this.copy(_t);else if(typeof _t==="number")this.setHex(_t);else if(typeof _t==="string")this.setStyle(_t)}else this.setRGB(ft,mt,gt);return this}setScalar(ft){return this.r=ft,this.g=ft,this.b=ft,this}setHex(ft,mt="srgb"){return ft=Math.floor(ft),this.r=(ft>>16&255)/255,this.g=(ft>>8&255)/255,this.b=(ft&255)/255,o.colorSpaceToWorking(this,mt),this}setRGB(ft,mt,gt,_t=o.workingColorSpace){return this.r=ft,this.g=mt,this.b=gt,o.colorSpaceToWorking(this,_t),this}setHSL(ft,mt,gt,_t=o.workingColorSpace){if(ft=Ho(ft,1),mt=Kn(mt,0,1),gt=Kn(gt,0,1),mt===0)this.r=this.g=this.b=gt;else{let xt=gt<=0.5?gt*(1+mt):gt+mt-gt*mt,vt=2*gt-xt;this.r=Qa(vt,xt,ft+0.3333333333333333),this.g=Qa(vt,xt,ft),this.b=Qa(vt,xt,ft-0.3333333333333333)}return o.colorSpaceToWorking(this,_t),this}setStyle(ft,mt="srgb"){function gt(xt){if(xt===void 0)return;if(parseFloat(xt)<1)console.warn("THREE.Color: Alpha component of "+ft+" will be ignored.")}let _t;if(_t=/^(\w+)\(([^\)]*)\)/.exec(ft)){let xt,vt=_t[1],yt=_t[2];switch(vt){case"rgb":case"rgba":if(xt=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(yt))return gt(xt[4]),this.setRGB(Math.min(255,parseInt(xt[1],10))/255,Math.min(255,parseInt(xt[2],10))/255,Math.min(255,parseInt(xt[3],10))/255,mt);if(xt=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(yt))return gt(xt[4]),this.setRGB(Math.min(100,parseInt(xt[1],10))/100,Math.min(100,parseInt(xt[2],10))/100,Math.min(100,parseInt(xt[3],10))/100,mt);break;case"hsl":case"hsla":if(xt=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(yt))return gt(xt[4]),this.setHSL(parseFloat(xt[1])/360,parseFloat(xt[2])/100,parseFloat(xt[3])/100,mt);break;default:console.warn("THREE.Color: Unknown color model "+ft)}}else if(_t=/^\#([A-Fa-f\d]+)$/.exec(ft)){let xt=_t[1],vt=xt.length;if(vt===3)return this.setRGB(parseInt(xt.charAt(0),16)/15,parseInt(xt.charAt(1),16)/15,parseInt(xt.charAt(2),16)/15,mt);else if(vt===6)return this.setHex(parseInt(xt,16),mt);else console.warn("THREE.Color: Invalid hex color "+ft)}else if(ft&&ft.length>0)return this.setColorName(ft,mt);return this}setColorName(ft,mt="srgb"){let gt=jc[ft.toLowerCase()];if(gt!==void 0)this.setHex(gt,mt);else console.warn("THREE.Color: Unknown color "+ft);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(ft){return this.r=ft.r,this.g=ft.g,this.b=ft.b,this}copySRGBToLinear(ft){return this.r=as(ft.r),this.g=as(ft.g),this.b=as(ft.b),this}copyLinearToSRGB(ft){return this.r=js(ft.r),this.g=js(ft.g),this.b=js(ft.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(ft="srgb"){return o.workingToColorSpace(Ti.copy(this),ft),Math.round(Kn(Ti.r*255,0,255))*65536+Math.round(Kn(Ti.g*255,0,255))*256+Math.round(Kn(Ti.b*255,0,255))}getHexString(ft="srgb"){return("000000"+this.getHex(ft).toString(16)).slice(-6)}getHSL(ft,mt=o.workingColorSpace){o.workingToColorSpace(Ti.copy(this),mt);let{r:gt,g:_t,b:xt}=Ti,vt=Math.max(gt,_t,xt),yt=Math.min(gt,_t,xt),Mt,St,bt=(yt+vt)/2;if(yt===vt)Mt=0,St=0;else{let Et=vt-yt;switch(St=bt<=0.5?Et/(vt+yt):Et/(2-vt-yt),vt){case gt:Mt=(_t-xt)/Et+(_t<xt?6:0);break;case _t:Mt=(xt-gt)/Et+2;break;case xt:Mt=(gt-_t)/Et+4;break}Mt/=6}return ft.h=Mt,ft.s=St,ft.l=bt,ft}getRGB(ft,mt=o.workingColorSpace){return o.workingToColorSpace(Ti.copy(this),mt),ft.r=Ti.r,ft.g=Ti.g,ft.b=Ti.b,ft}getStyle(ft="srgb"){o.workingToColorSpace(Ti.copy(this),ft);let{r:mt,g:gt,b:_t}=Ti;if(ft!=="srgb")return`color(${ft} ${mt.toFixed(3)} ${gt.toFixed(3)} ${_t.toFixed(3)})`;return`rgb(${Math.round(mt*255)},${Math.round(gt*255)},${Math.round(_t*255)})`}offsetHSL(ft,mt,gt){return this.getHSL(fs),this.setHSL(fs.h+ft,fs.s+mt,fs.l+gt)}add(ft){return this.r+=ft.r,this.g+=ft.g,this.b+=ft.b,this}addColors(ft,mt){return this.r=ft.r+mt.r,this.g=ft.g+mt.g,this.b=ft.b+mt.b,this}addScalar(ft){return this.r+=ft,this.g+=ft,this.b+=ft,this}sub(ft){return this.r=Math.max(0,this.r-ft.r),this.g=Math.max(0,this.g-ft.g),this.b=Math.max(0,this.b-ft.b),this}multiply(ft){return this.r*=ft.r,this.g*=ft.g,this.b*=ft.b,this}multiplyScalar(ft){return this.r*=ft,this.g*=ft,this.b*=ft,this}lerp(ft,mt){return this.r+=(ft.r-this.r)*mt,this.g+=(ft.g-this.g)*mt,this.b+=(ft.b-this.b)*mt,this}lerpColors(ft,mt,gt){return this.r=ft.r+(mt.r-ft.r)*gt,this.g=ft.g+(mt.g-ft.g)*gt,this.b=ft.b+(mt.b-ft.b)*gt,this}lerpHSL(ft,mt){this.getHSL(fs),ft.getHSL(Vr);let gt=Sr(fs.h,Vr.h,mt),_t=Sr(fs.s,Vr.s,mt),xt=Sr(fs.l,Vr.l,mt);return this.setHSL(gt,_t,xt),this}setFromVector3(ft){return this.r=ft.x,this.g=ft.y,this.b=ft.z,this}applyMatrix3(ft){let mt=this.r,gt=this.g,_t=this.b,xt=ft.elements;return this.r=xt[0]*mt+xt[3]*gt+xt[6]*_t,this.g=xt[1]*mt+xt[4]*gt+xt[7]*_t,this.b=xt[2]*mt+xt[5]*gt+xt[8]*_t,this}equals(ft){return ft.r===this.r&&ft.g===this.g&&ft.b===this.b}fromArray(ft,mt=0){return this.r=ft[mt],this.g=ft[mt+1],this.b=ft[mt+2],this}toArray(ft=[],mt=0){return ft[mt]=this.r,ft[mt+1]=this.g,ft[mt+2]=this.b,ft}fromBufferAttribute(ft,mt){return this.r=ft.getX(mt),this.g=ft.getY(mt),this.b=ft.getZ(mt),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Ti=new n;n.NAMES=jc;var Su=0;class I extends gs{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=Wi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new n(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(ft){if(this._alphaTest>0!==ft>0)this.version++;this._alphaTest=ft}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(ft){if(ft===void 0)return;for(let mt in ft){let gt=ft[mt];if(gt===void 0){console.warn(`THREE.Material: parameter '${mt}' has value of undefined.`);continue}let _t=this[mt];if(_t===void 0){console.warn(`THREE.Material: '${mt}' is not a property of THREE.${this.type}.`);continue}if(_t&&_t.isColor)_t.set(gt);else if(_t&&_t.isVector3&&(gt&&gt.isVector3))_t.copy(gt);else this[mt]=gt}}toJSON(ft){let mt=ft===void 0||typeof ft==="string";if(mt)ft={textures:{},images:{}};let gt={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(gt.uuid=this.uuid,gt.type=this.type,this.name!=="")gt.name=this.name;if(this.color&&this.color.isColor)gt.color=this.color.getHex();if(this.roughness!==void 0)gt.roughness=this.roughness;if(this.metalness!==void 0)gt.metalness=this.metalness;if(this.sheen!==void 0)gt.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)gt.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)gt.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)gt.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)gt.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)gt.specular=this.specular.getHex();if(this.specularIntensity!==void 0)gt.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)gt.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)gt.shininess=this.shininess;if(this.clearcoat!==void 0)gt.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)gt.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)gt.clearcoatMap=this.clearcoatMap.toJSON(ft).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)gt.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(ft).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)gt.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(ft).uuid,gt.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)gt.sheenColorMap=this.sheenColorMap.toJSON(ft).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)gt.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(ft).uuid;if(this.dispersion!==void 0)gt.dispersion=this.dispersion;if(this.iridescence!==void 0)gt.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)gt.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)gt.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)gt.iridescenceMap=this.iridescenceMap.toJSON(ft).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)gt.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(ft).uuid;if(this.anisotropy!==void 0)gt.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)gt.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)gt.anisotropyMap=this.anisotropyMap.toJSON(ft).uuid;if(this.map&&this.map.isTexture)gt.map=this.map.toJSON(ft).uuid;if(this.matcap&&this.matcap.isTexture)gt.matcap=this.matcap.toJSON(ft).uuid;if(this.alphaMap&&this.alphaMap.isTexture)gt.alphaMap=this.alphaMap.toJSON(ft).uuid;if(this.lightMap&&this.lightMap.isTexture)gt.lightMap=this.lightMap.toJSON(ft).uuid,gt.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)gt.aoMap=this.aoMap.toJSON(ft).uuid,gt.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)gt.bumpMap=this.bumpMap.toJSON(ft).uuid,gt.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)gt.normalMap=this.normalMap.toJSON(ft).uuid,gt.normalMapType=this.normalMapType,gt.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)gt.displacementMap=this.displacementMap.toJSON(ft).uuid,gt.displacementScale=this.displacementScale,gt.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)gt.roughnessMap=this.roughnessMap.toJSON(ft).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)gt.metalnessMap=this.metalnessMap.toJSON(ft).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)gt.emissiveMap=this.emissiveMap.toJSON(ft).uuid;if(this.specularMap&&this.specularMap.isTexture)gt.specularMap=this.specularMap.toJSON(ft).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)gt.specularIntensityMap=this.specularIntensityMap.toJSON(ft).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)gt.specularColorMap=this.specularColorMap.toJSON(ft).uuid;if(this.envMap&&this.envMap.isTexture){if(gt.envMap=this.envMap.toJSON(ft).uuid,this.combine!==void 0)gt.combine=this.combine}if(this.envMapRotation!==void 0)gt.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)gt.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)gt.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)gt.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)gt.gradientMap=this.gradientMap.toJSON(ft).uuid;if(this.transmission!==void 0)gt.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)gt.transmissionMap=this.transmissionMap.toJSON(ft).uuid;if(this.thickness!==void 0)gt.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)gt.thicknessMap=this.thicknessMap.toJSON(ft).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)gt.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)gt.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)gt.size=this.size;if(this.shadowSide!==null)gt.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)gt.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)gt.blending=this.blending;if(this.side!==0)gt.side=this.side;if(this.vertexColors===!0)gt.vertexColors=!0;if(this.opacity<1)gt.opacity=this.opacity;if(this.transparent===!0)gt.transparent=!0;if(this.blendSrc!==204)gt.blendSrc=this.blendSrc;if(this.blendDst!==205)gt.blendDst=this.blendDst;if(this.blendEquation!==100)gt.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)gt.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)gt.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)gt.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)gt.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)gt.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)gt.depthFunc=this.depthFunc;if(this.depthTest===!1)gt.depthTest=this.depthTest;if(this.depthWrite===!1)gt.depthWrite=this.depthWrite;if(this.colorWrite===!1)gt.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)gt.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)gt.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)gt.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)gt.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)gt.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)gt.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)gt.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)gt.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)gt.rotation=this.rotation;if(this.polygonOffset===!0)gt.polygonOffset=!0;if(this.polygonOffsetFactor!==0)gt.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)gt.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)gt.linewidth=this.linewidth;if(this.dashSize!==void 0)gt.dashSize=this.dashSize;if(this.gapSize!==void 0)gt.gapSize=this.gapSize;if(this.scale!==void 0)gt.scale=this.scale;if(this.dithering===!0)gt.dithering=!0;if(this.alphaTest>0)gt.alphaTest=this.alphaTest;if(this.alphaHash===!0)gt.alphaHash=!0;if(this.alphaToCoverage===!0)gt.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)gt.premultipliedAlpha=!0;if(this.forceSinglePass===!0)gt.forceSinglePass=!0;if(this.wireframe===!0)gt.wireframe=!0;if(this.wireframeLinewidth>1)gt.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")gt.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")gt.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)gt.flatShading=!0;if(this.visible===!1)gt.visible=!1;if(this.toneMapped===!1)gt.toneMapped=!1;if(this.fog===!1)gt.fog=!1;if(Object.keys(this.userData).length>0)gt.userData=this.userData;function _t(xt){let vt=[];for(let yt in xt){let Mt=xt[yt];delete Mt.metadata,vt.push(Mt)}return vt}if(mt){let xt=_t(ft.textures),vt=_t(ft.images);if(xt.length>0)gt.textures=xt;if(vt.length>0)gt.images=vt}return gt}clone(){return new this.constructor().copy(this)}copy(ft){this.name=ft.name,this.blending=ft.blending,this.side=ft.side,this.vertexColors=ft.vertexColors,this.opacity=ft.opacity,this.transparent=ft.transparent,this.blendSrc=ft.blendSrc,this.blendDst=ft.blendDst,this.blendEquation=ft.blendEquation,this.blendSrcAlpha=ft.blendSrcAlpha,this.blendDstAlpha=ft.blendDstAlpha,this.blendEquationAlpha=ft.blendEquationAlpha,this.blendColor.copy(ft.blendColor),this.blendAlpha=ft.blendAlpha,this.depthFunc=ft.depthFunc,this.depthTest=ft.depthTest,this.depthWrite=ft.depthWrite,this.stencilWriteMask=ft.stencilWriteMask,this.stencilFunc=ft.stencilFunc,this.stencilRef=ft.stencilRef,this.stencilFuncMask=ft.stencilFuncMask,this.stencilFail=ft.stencilFail,this.stencilZFail=ft.stencilZFail,this.stencilZPass=ft.stencilZPass,this.stencilWrite=ft.stencilWrite;let mt=ft.clippingPlanes,gt=null;if(mt!==null){let _t=mt.length;gt=Array(_t);for(let xt=0;xt!==_t;++xt)gt[xt]=mt[xt].clone()}return this.clippingPlanes=gt,this.clipIntersection=ft.clipIntersection,this.clipShadows=ft.clipShadows,this.shadowSide=ft.shadowSide,this.colorWrite=ft.colorWrite,this.precision=ft.precision,this.polygonOffset=ft.polygonOffset,this.polygonOffsetFactor=ft.polygonOffsetFactor,this.polygonOffsetUnits=ft.polygonOffsetUnits,this.dithering=ft.dithering,this.alphaTest=ft.alphaTest,this.alphaHash=ft.alphaHash,this.alphaToCoverage=ft.alphaToCoverage,this.premultipliedAlpha=ft.premultipliedAlpha,this.forceSinglePass=ft.forceSinglePass,this.visible=ft.visible,this.toneMapped=ft.toneMapped,this.userData=JSON.parse(JSON.stringify(ft.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(ft){if(ft===!0)this.version++}}class r extends I{constructor(ft){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new n(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(ft)}copy(ft){return super.copy(ft),this.color.copy(ft.color),this.map=ft.map,this.lightMap=ft.lightMap,this.lightMapIntensity=ft.lightMapIntensity,this.aoMap=ft.aoMap,this.aoMapIntensity=ft.aoMapIntensity,this.specularMap=ft.specularMap,this.alphaMap=ft.alphaMap,this.envMap=ft.envMap,this.envMapRotation.copy(ft.envMapRotation),this.combine=ft.combine,this.reflectivity=ft.reflectivity,this.refractionRatio=ft.refractionRatio,this.wireframe=ft.wireframe,this.wireframeLinewidth=ft.wireframeLinewidth,this.wireframeLinecap=ft.wireframeLinecap,this.wireframeLinejoin=ft.wireframeLinejoin,this.fog=ft.fog,this}}var rs=bu();function bu(){let ft=new ArrayBuffer(4),mt=new Float32Array(ft),gt=new Uint32Array(ft),_t=new Uint32Array(512),xt=new Uint32Array(512);for(let St=0;St<256;++St){let bt=St-127;if(bt<-27)_t[St]=0,_t[St|256]=32768,xt[St]=24,xt[St|256]=24;else if(bt<-14)_t[St]=1024>>-bt-14,_t[St|256]=1024>>-bt-14|32768,xt[St]=-bt-1,xt[St|256]=-bt-1;else if(bt<=15)_t[St]=bt+15<<10,_t[St|256]=bt+15<<10|32768,xt[St]=13,xt[St|256]=13;else if(bt<128)_t[St]=31744,_t[St|256]=64512,xt[St]=24,xt[St|256]=24;else _t[St]=31744,_t[St|256]=64512,xt[St]=13,xt[St|256]=13}let vt=new Uint32Array(2048),yt=new Uint32Array(64),Mt=new Uint32Array(64);for(let St=1;St<1024;++St){let bt=St<<13,Et=0;while((bt&8388608)===0)bt<<=1,Et-=8388608;bt&=-8388609,Et+=947912704,vt[St]=bt|Et}for(let St=1024;St<2048;++St)vt[St]=939524096+(St-1024<<13);for(let St=1;St<31;++St)yt[St]=St<<23;yt[31]=1199570944,yt[32]=2147483648;for(let St=33;St<63;++St)yt[St]=2147483648+(St-32<<23);yt[63]=3347054592;for(let St=1;St<64;++St)if(St!==32)Mt[St]=1024;return{floatView:mt,uint32View:gt,baseTable:_t,shiftTable:xt,mantissaTable:vt,exponentTable:yt,offsetTable:Mt}}function Eu(ft){if(Math.abs(ft)>65504)console.warn("THREE.DataUtils.toHalfFloat(): Value out of range.");ft=Kn(ft,-65504,65504),rs.floatView[0]=ft;let mt=rs.uint32View[0],gt=mt>>23&511;return rs.baseTable[gt]+((mt&8388607)>>rs.shiftTable[gt])}function Tu(ft){let mt=ft>>10;return rs.uint32View[0]=rs.mantissaTable[rs.offsetTable[mt]+(ft&1023)]+rs.exponentTable[mt],rs.floatView[0]}class ue{static toHalfFloat(ft){return Eu(ft)}static fromHalfFloat(ft){return Tu(ft)}}var _i=new e,Wr=new i,Au=0;class g{constructor(ft,mt,gt=!1){if(Array.isArray(ft))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Au++}),this.name="",this.array=ft,this.itemSize=mt,this.count=ft!==void 0?ft.length/mt:0,this.normalized=gt,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(ft){if(ft===!0)this.version++}setUsage(ft){return this.usage=ft,this}addUpdateRange(ft,mt){this.updateRanges.push({start:ft,count:mt})}clearUpdateRanges(){this.updateRanges.length=0}copy(ft){return this.name=ft.name,this.array=new ft.array.constructor(ft.array),this.itemSize=ft.itemSize,this.count=ft.count,this.normalized=ft.normalized,this.usage=ft.usage,this.gpuType=ft.gpuType,this}copyAt(ft,mt,gt){ft*=this.itemSize,gt*=mt.itemSize;for(let _t=0,xt=this.itemSize;_t<xt;_t++)this.array[ft+_t]=mt.array[gt+_t];return this}copyArray(ft){return this.array.set(ft),this}applyMatrix3(ft){if(this.itemSize===2)for(let mt=0,gt=this.count;mt<gt;mt++)Wr.fromBufferAttribute(this,mt),Wr.applyMatrix3(ft),this.setXY(mt,Wr.x,Wr.y);else if(this.itemSize===3)for(let mt=0,gt=this.count;mt<gt;mt++)_i.fromBufferAttribute(this,mt),_i.applyMatrix3(ft),this.setXYZ(mt,_i.x,_i.y,_i.z);return this}applyMatrix4(ft){for(let mt=0,gt=this.count;mt<gt;mt++)_i.fromBufferAttribute(this,mt),_i.applyMatrix4(ft),this.setXYZ(mt,_i.x,_i.y,_i.z);return this}applyNormalMatrix(ft){for(let mt=0,gt=this.count;mt<gt;mt++)_i.fromBufferAttribute(this,mt),_i.applyNormalMatrix(ft),this.setXYZ(mt,_i.x,_i.y,_i.z);return this}transformDirection(ft){for(let mt=0,gt=this.count;mt<gt;mt++)_i.fromBufferAttribute(this,mt),_i.transformDirection(ft),this.setXYZ(mt,_i.x,_i.y,_i.z);return this}set(ft,mt=0){return this.array.set(ft,mt),this}getComponent(ft,mt){let gt=this.array[ft*this.itemSize+mt];if(this.normalized)gt=Vi(gt,this.array);return gt}setComponent(ft,mt,gt){if(this.normalized)gt=ii(gt,this.array);return this.array[ft*this.itemSize+mt]=gt,this}getX(ft){let mt=this.array[ft*this.itemSize];if(this.normalized)mt=Vi(mt,this.array);return mt}setX(ft,mt){if(this.normalized)mt=ii(mt,this.array);return this.array[ft*this.itemSize]=mt,this}getY(ft){let mt=this.array[ft*this.itemSize+1];if(this.normalized)mt=Vi(mt,this.array);return mt}setY(ft,mt){if(this.normalized)mt=ii(mt,this.array);return this.array[ft*this.itemSize+1]=mt,this}getZ(ft){let mt=this.array[ft*this.itemSize+2];if(this.normalized)mt=Vi(mt,this.array);return mt}setZ(ft,mt){if(this.normalized)mt=ii(mt,this.array);return this.array[ft*this.itemSize+2]=mt,this}getW(ft){let mt=this.array[ft*this.itemSize+3];if(this.normalized)mt=Vi(mt,this.array);return mt}setW(ft,mt){if(this.normalized)mt=ii(mt,this.array);return this.array[ft*this.itemSize+3]=mt,this}setXY(ft,mt,gt){if(ft*=this.itemSize,this.normalized)mt=ii(mt,this.array),gt=ii(gt,this.array);return this.array[ft+0]=mt,this.array[ft+1]=gt,this}setXYZ(ft,mt,gt,_t){if(ft*=this.itemSize,this.normalized)mt=ii(mt,this.array),gt=ii(gt,this.array),_t=ii(_t,this.array);return this.array[ft+0]=mt,this.array[ft+1]=gt,this.array[ft+2]=_t,this}setXYZW(ft,mt,gt,_t,xt){if(ft*=this.itemSize,this.normalized)mt=ii(mt,this.array),gt=ii(gt,this.array),_t=ii(_t,this.array),xt=ii(xt,this.array);return this.array[ft+0]=mt,this.array[ft+1]=gt,this.array[ft+2]=_t,this.array[ft+3]=xt,this}onUpload(ft){return this.onUploadCallback=ft,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let ft={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")ft.name=this.name;if(this.usage!==35044)ft.usage=this.usage;return ft}}class Ma extends g{constructor(ft,mt,gt){super(new Uint16Array(ft),mt,gt)}}class Sa extends g{constructor(ft,mt,gt){super(new Uint32Array(ft),mt,gt)}}class u extends g{constructor(ft,mt,gt){super(new Float32Array(ft),mt,gt)}}var wu=0,zi=new s,ja=new h,Ws=new e,Di=new k,fr=new k,Si=new e;class A extends gs{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=Wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(ft){if(Array.isArray(ft))this.index=new((Go(ft))?Sa:Ma)(ft,1);else this.index=ft;return this}setIndirect(ft){return this.indirect=ft,this}getIndirect(){return this.indirect}getAttribute(ft){return this.attributes[ft]}setAttribute(ft,mt){return this.attributes[ft]=mt,this}deleteAttribute(ft){return delete this.attributes[ft],this}hasAttribute(ft){return this.attributes[ft]!==void 0}addGroup(ft,mt,gt=0){this.groups.push({start:ft,count:mt,materialIndex:gt})}clearGroups(){this.groups=[]}setDrawRange(ft,mt){this.drawRange.start=ft,this.drawRange.count=mt}applyMatrix4(ft){let mt=this.attributes.position;if(mt!==void 0)mt.applyMatrix4(ft),mt.needsUpdate=!0;let gt=this.attributes.normal;if(gt!==void 0){let xt=new Zn().getNormalMatrix(ft);gt.applyNormalMatrix(xt),gt.needsUpdate=!0}let _t=this.attributes.tangent;if(_t!==void 0)_t.transformDirection(ft),_t.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(ft){return zi.makeRotationFromQuaternion(ft),this.applyMatrix4(zi),this}rotateX(ft){return zi.makeRotationX(ft),this.applyMatrix4(zi),this}rotateY(ft){return zi.makeRotationY(ft),this.applyMatrix4(zi),this}rotateZ(ft){return zi.makeRotationZ(ft),this.applyMatrix4(zi),this}translate(ft,mt,gt){return zi.makeTranslation(ft,mt,gt),this.applyMatrix4(zi),this}scale(ft,mt,gt){return zi.makeScale(ft,mt,gt),this.applyMatrix4(zi),this}lookAt(ft){return ja.lookAt(ft),ja.updateMatrix(),this.applyMatrix4(ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(ft){let mt=this.getAttribute("position");if(mt===void 0){let gt=[];for(let _t=0,xt=ft.length;_t<xt;_t++){let vt=ft[_t];gt.push(vt.x,vt.y,vt.z||0)}this.setAttribute("position",new u(gt,3))}else{let gt=Math.min(ft.length,mt.count);for(let _t=0;_t<gt;_t++){let xt=ft[_t];mt.setXYZ(_t,xt.x,xt.y,xt.z||0)}if(ft.length>mt.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");mt.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new k;let ft=this.attributes.position,mt=this.morphAttributes.position;if(ft&&ft.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new e(-1/0,-1/0,-1/0),new e(1/0,1/0,1/0));return}if(ft!==void 0){if(this.boundingBox.setFromBufferAttribute(ft),mt)for(let gt=0,_t=mt.length;gt<_t;gt++){let xt=mt[gt];if(Di.setFromBufferAttribute(xt),this.morphTargetsRelative)Si.addVectors(this.boundingBox.min,Di.min),this.boundingBox.expandByPoint(Si),Si.addVectors(this.boundingBox.max,Di.max),this.boundingBox.expandByPoint(Si);else this.boundingBox.expandByPoint(Di.min),this.boundingBox.expandByPoint(Di.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new D;let ft=this.attributes.position,mt=this.morphAttributes.position;if(ft&&ft.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new e,1/0);return}if(ft){let gt=this.boundingSphere.center;if(Di.setFromBufferAttribute(ft),mt)for(let xt=0,vt=mt.length;xt<vt;xt++){let yt=mt[xt];if(fr.setFromBufferAttribute(yt),this.morphTargetsRelative)Si.addVectors(Di.min,fr.min),Di.expandByPoint(Si),Si.addVectors(Di.max,fr.max),Di.expandByPoint(Si);else Di.expandByPoint(fr.min),Di.expandByPoint(fr.max)}Di.getCenter(gt);let _t=0;for(let xt=0,vt=ft.count;xt<vt;xt++)Si.fromBufferAttribute(ft,xt),_t=Math.max(_t,gt.distanceToSquared(Si));if(mt)for(let xt=0,vt=mt.length;xt<vt;xt++){let yt=mt[xt],Mt=this.morphTargetsRelative;for(let St=0,bt=yt.count;St<bt;St++){if(Si.fromBufferAttribute(yt,St),Mt)Ws.fromBufferAttribute(ft,St),Si.add(Ws);_t=Math.max(_t,gt.distanceToSquared(Si))}}if(this.boundingSphere.radius=Math.sqrt(_t),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let ft=this.index,mt=this.attributes;if(ft===null||mt.position===void 0||mt.normal===void 0||mt.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:gt,normal:_t,uv:xt}=mt;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new g(new Float32Array(4*gt.count),4));let vt=this.getAttribute("tangent"),yt=[],Mt=[];for(let Wt=0;Wt<gt.count;Wt++)yt[Wt]=new e,Mt[Wt]=new e;let St=new e,bt=new e,Et=new e,Tt=new i,At=new i,Ct=new i,Lt=new e,Dt=new e;function wt(Wt,Kt,Ft){St.fromBufferAttribute(gt,Wt),bt.fromBufferAttribute(gt,Kt),Et.fromBufferAttribute(gt,Ft),Tt.fromBufferAttribute(xt,Wt),At.fromBufferAttribute(xt,Kt),Ct.fromBufferAttribute(xt,Ft),bt.sub(St),Et.sub(St),At.sub(Tt),Ct.sub(Tt);let Nt=1/(At.x*Ct.y-Ct.x*At.y);if(!isFinite(Nt))return;Lt.copy(bt).multiplyScalar(Ct.y).addScaledVector(Et,-At.y).multiplyScalar(Nt),Dt.copy(Et).multiplyScalar(At.x).addScaledVector(bt,-Ct.x).multiplyScalar(Nt),yt[Wt].add(Lt),yt[Kt].add(Lt),yt[Ft].add(Lt),Mt[Wt].add(Dt),Mt[Kt].add(Dt),Mt[Ft].add(Dt)}let Rt=this.groups;if(Rt.length===0)Rt=[{start:0,count:ft.count}];for(let Wt=0,Kt=Rt.length;Wt<Kt;++Wt){let Ft=Rt[Wt],{start:Nt,count:Gt}=Ft;for(let jt=Nt,nn=Nt+Gt;jt<nn;jt+=3)wt(ft.getX(jt+0),ft.getX(jt+1),ft.getX(jt+2))}let Ht=new e,Ut=new e,Bt=new e,Xt=new e;function kt(Wt){Bt.fromBufferAttribute(_t,Wt),Xt.copy(Bt);let Kt=yt[Wt];Ht.copy(Kt),Ht.sub(Bt.multiplyScalar(Bt.dot(Kt))).normalize(),Ut.crossVectors(Xt,Kt);let Nt=Ut.dot(Mt[Wt])<0?-1:1;vt.setXYZW(Wt,Ht.x,Ht.y,Ht.z,Nt)}for(let Wt=0,Kt=Rt.length;Wt<Kt;++Wt){let Ft=Rt[Wt],{start:Nt,count:Gt}=Ft;for(let jt=Nt,nn=Nt+Gt;jt<nn;jt+=3)kt(ft.getX(jt+0)),kt(ft.getX(jt+1)),kt(ft.getX(jt+2))}}computeVertexNormals(){let ft=this.index,mt=this.getAttribute("position");if(mt!==void 0){let gt=this.getAttribute("normal");if(gt===void 0)gt=new g(new Float32Array(mt.count*3),3),this.setAttribute("normal",gt);else for(let Tt=0,At=gt.count;Tt<At;Tt++)gt.setXYZ(Tt,0,0,0);let _t=new e,xt=new e,vt=new e,yt=new e,Mt=new e,St=new e,bt=new e,Et=new e;if(ft)for(let Tt=0,At=ft.count;Tt<At;Tt+=3){let Ct=ft.getX(Tt+0),Lt=ft.getX(Tt+1),Dt=ft.getX(Tt+2);_t.fromBufferAttribute(mt,Ct),xt.fromBufferAttribute(mt,Lt),vt.fromBufferAttribute(mt,Dt),bt.subVectors(vt,xt),Et.subVectors(_t,xt),bt.cross(Et),yt.fromBufferAttribute(gt,Ct),Mt.fromBufferAttribute(gt,Lt),St.fromBufferAttribute(gt,Dt),yt.add(bt),Mt.add(bt),St.add(bt),gt.setXYZ(Ct,yt.x,yt.y,yt.z),gt.setXYZ(Lt,Mt.x,Mt.y,Mt.z),gt.setXYZ(Dt,St.x,St.y,St.z)}else for(let Tt=0,At=mt.count;Tt<At;Tt+=3)_t.fromBufferAttribute(mt,Tt+0),xt.fromBufferAttribute(mt,Tt+1),vt.fromBufferAttribute(mt,Tt+2),bt.subVectors(vt,xt),Et.subVectors(_t,xt),bt.cross(Et),gt.setXYZ(Tt+0,bt.x,bt.y,bt.z),gt.setXYZ(Tt+1,bt.x,bt.y,bt.z),gt.setXYZ(Tt+2,bt.x,bt.y,bt.z);this.normalizeNormals(),gt.needsUpdate=!0}}normalizeNormals(){let ft=this.attributes.normal;for(let mt=0,gt=ft.count;mt<gt;mt++)Si.fromBufferAttribute(ft,mt),Si.normalize(),ft.setXYZ(mt,Si.x,Si.y,Si.z)}toNonIndexed(){function ft(yt,Mt){let{array:St,itemSize:bt,normalized:Et}=yt,Tt=new St.constructor(Mt.length*bt),At=0,Ct=0;for(let Lt=0,Dt=Mt.length;Lt<Dt;Lt++){if(yt.isInterleavedBufferAttribute)At=Mt[Lt]*yt.data.stride+yt.offset;else At=Mt[Lt]*bt;for(let wt=0;wt<bt;wt++)Tt[Ct++]=St[At++]}return new g(Tt,bt,Et)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let mt=new A,gt=this.index.array,_t=this.attributes;for(let yt in _t){let Mt=_t[yt],St=ft(Mt,gt);mt.setAttribute(yt,St)}let xt=this.morphAttributes;for(let yt in xt){let Mt=[],St=xt[yt];for(let bt=0,Et=St.length;bt<Et;bt++){let Tt=St[bt],At=ft(Tt,gt);Mt.push(At)}mt.morphAttributes[yt]=Mt}mt.morphTargetsRelative=this.morphTargetsRelative;let vt=this.groups;for(let yt=0,Mt=vt.length;yt<Mt;yt++){let St=vt[yt];mt.addGroup(St.start,St.count,St.materialIndex)}return mt}toJSON(){let ft={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(ft.uuid=this.uuid,ft.type=this.type,this.name!=="")ft.name=this.name;if(Object.keys(this.userData).length>0)ft.userData=this.userData;if(this.parameters!==void 0){let Mt=this.parameters;for(let St in Mt)if(Mt[St]!==void 0)ft[St]=Mt[St];return ft}ft.data={attributes:{}};let mt=this.index;if(mt!==null)ft.data.index={type:mt.array.constructor.name,array:Array.prototype.slice.call(mt.array)};let gt=this.attributes;for(let Mt in gt){let St=gt[Mt];ft.data.attributes[Mt]=St.toJSON(ft.data)}let _t={},xt=!1;for(let Mt in this.morphAttributes){let St=this.morphAttributes[Mt],bt=[];for(let Et=0,Tt=St.length;Et<Tt;Et++){let At=St[Et];bt.push(At.toJSON(ft.data))}if(bt.length>0)_t[Mt]=bt,xt=!0}if(xt)ft.data.morphAttributes=_t,ft.data.morphTargetsRelative=this.morphTargetsRelative;let vt=this.groups;if(vt.length>0)ft.data.groups=JSON.parse(JSON.stringify(vt));let yt=this.boundingSphere;if(yt!==null)ft.data.boundingSphere=yt.toJSON();return ft}clone(){return new this.constructor().copy(this)}copy(ft){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let mt={};this.name=ft.name;let gt=ft.index;if(gt!==null)this.setIndex(gt.clone());let _t=ft.attributes;for(let St in _t){let bt=_t[St];this.setAttribute(St,bt.clone(mt))}let xt=ft.morphAttributes;for(let St in xt){let bt=[],Et=xt[St];for(let Tt=0,At=Et.length;Tt<At;Tt++)bt.push(Et[Tt].clone(mt));this.morphAttributes[St]=bt}this.morphTargetsRelative=ft.morphTargetsRelative;let vt=ft.groups;for(let St=0,bt=vt.length;St<bt;St++){let Et=vt[St];this.addGroup(Et.start,Et.count,Et.materialIndex)}let yt=ft.boundingBox;if(yt!==null)this.boundingBox=yt.clone();let Mt=ft.boundingSphere;if(Mt!==null)this.boundingSphere=Mt.clone();return this.drawRange.start=ft.drawRange.start,this.drawRange.count=ft.drawRange.count,this.userData=ft.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Ll=new s,bs=new ws,Xr=new D,Dl=new e,qr=new e,Yr=new e,Zr=new e,to=new e,Jr=new e,Ul=new e,$r=new e;class t extends h{constructor(ft=new A,mt=new r){super();this.isMesh=!0,this.type="Mesh",this.geometry=ft,this.material=mt,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(ft,mt){if(super.copy(ft,mt),ft.morphTargetInfluences!==void 0)this.morphTargetInfluences=ft.morphTargetInfluences.slice();if(ft.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},ft.morphTargetDictionary);return this.material=Array.isArray(ft.material)?ft.material.slice():ft.material,this.geometry=ft.geometry,this}updateMorphTargets(){let mt=this.geometry.morphAttributes,gt=Object.keys(mt);if(gt.length>0){let _t=mt[gt[0]];if(_t!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let xt=0,vt=_t.length;xt<vt;xt++){let yt=_t[xt].name||String(xt);this.morphTargetInfluences.push(0),this.morphTargetDictionary[yt]=xt}}}}getVertexPosition(ft,mt){let gt=this.geometry,_t=gt.attributes.position,xt=gt.morphAttributes.position,vt=gt.morphTargetsRelative;mt.fromBufferAttribute(_t,ft);let yt=this.morphTargetInfluences;if(xt&&yt){Jr.set(0,0,0);for(let Mt=0,St=xt.length;Mt<St;Mt++){let bt=yt[Mt],Et=xt[Mt];if(bt===0)continue;if(to.fromBufferAttribute(Et,ft),vt)Jr.addScaledVector(to,bt);else Jr.addScaledVector(to.sub(mt),bt)}mt.add(Jr)}return mt}raycast(ft,mt){let gt=this.geometry,_t=this.material,xt=this.matrixWorld;if(_t===void 0)return;if(gt.boundingSphere===null)gt.computeBoundingSphere();if(Xr.copy(gt.boundingSphere),Xr.applyMatrix4(xt),bs.copy(ft.ray).recast(ft.near),Xr.containsPoint(bs.origin)===!1){if(bs.intersectSphere(Xr,Dl)===null)return;if(bs.origin.distanceToSquared(Dl)>(ft.far-ft.near)**2)return}if(Ll.copy(xt).invert(),bs.copy(ft.ray).applyMatrix4(Ll),gt.boundingBox!==null){if(bs.intersectsBox(gt.boundingBox)===!1)return}this._computeIntersections(ft,mt,bs)}_computeIntersections(ft,mt,gt){let _t,xt=this.geometry,vt=this.material,yt=xt.index,Mt=xt.attributes.position,St=xt.attributes.uv,bt=xt.attributes.uv1,Et=xt.attributes.normal,{groups:Tt,drawRange:At}=xt;if(yt!==null)if(Array.isArray(vt))for(let Ct=0,Lt=Tt.length;Ct<Lt;Ct++){let Dt=Tt[Ct],wt=vt[Dt.materialIndex],Rt=Math.max(Dt.start,At.start),Ht=Math.min(yt.count,Math.min(Dt.start+Dt.count,At.start+At.count));for(let Ut=Rt,Bt=Ht;Ut<Bt;Ut+=3){let Xt=yt.getX(Ut),kt=yt.getX(Ut+1),Wt=yt.getX(Ut+2);if(_t=Kr(this,wt,ft,gt,St,bt,Et,Xt,kt,Wt),_t)_t.faceIndex=Math.floor(Ut/3),_t.face.materialIndex=Dt.materialIndex,mt.push(_t)}}else{let Ct=Math.max(0,At.start),Lt=Math.min(yt.count,At.start+At.count);for(let Dt=Ct,wt=Lt;Dt<wt;Dt+=3){let Rt=yt.getX(Dt),Ht=yt.getX(Dt+1),Ut=yt.getX(Dt+2);if(_t=Kr(this,vt,ft,gt,St,bt,Et,Rt,Ht,Ut),_t)_t.faceIndex=Math.floor(Dt/3),mt.push(_t)}}else if(Mt!==void 0)if(Array.isArray(vt))for(let Ct=0,Lt=Tt.length;Ct<Lt;Ct++){let Dt=Tt[Ct],wt=vt[Dt.materialIndex],Rt=Math.max(Dt.start,At.start),Ht=Math.min(Mt.count,Math.min(Dt.start+Dt.count,At.start+At.count));for(let Ut=Rt,Bt=Ht;Ut<Bt;Ut+=3){let Xt=Ut,kt=Ut+1,Wt=Ut+2;if(_t=Kr(this,wt,ft,gt,St,bt,Et,Xt,kt,Wt),_t)_t.faceIndex=Math.floor(Ut/3),_t.face.materialIndex=Dt.materialIndex,mt.push(_t)}}else{let Ct=Math.max(0,At.start),Lt=Math.min(Mt.count,At.start+At.count);for(let Dt=Ct,wt=Lt;Dt<wt;Dt+=3){let Rt=Dt,Ht=Dt+1,Ut=Dt+2;if(_t=Kr(this,vt,ft,gt,St,bt,Et,Rt,Ht,Ut),_t)_t.faceIndex=Math.floor(Dt/3),mt.push(_t)}}}}function Ru(ft,mt,gt,_t,xt,vt,yt,Mt){let St;if(mt.side===1)St=_t.intersectTriangle(yt,vt,xt,!0,Mt);else St=_t.intersectTriangle(xt,vt,yt,mt.side===0,Mt);if(St===null)return null;$r.copy(Mt),$r.applyMatrix4(ft.matrixWorld);let bt=gt.ray.origin.distanceTo($r);if(bt<gt.near||bt>gt.far)return null;return{distance:bt,point:$r.clone(),object:ft}}function Kr(ft,mt,gt,_t,xt,vt,yt,Mt,St,bt){ft.getVertexPosition(Mt,qr),ft.getVertexPosition(St,Yr),ft.getVertexPosition(bt,Zr);let Et=Ru(ft,mt,gt,_t,qr,Yr,Zr,Ul);if(Et){let Tt=new e;if(Ui.getBarycoord(Ul,qr,Yr,Zr,Tt),xt)Et.uv=Ui.getInterpolatedAttribute(xt,Mt,St,bt,Tt,new i);if(vt)Et.uv1=Ui.getInterpolatedAttribute(vt,Mt,St,bt,Tt,new i);if(yt){if(Et.normal=Ui.getInterpolatedAttribute(yt,Mt,St,bt,Tt,new e),Et.normal.dot(_t.direction)>0)Et.normal.multiplyScalar(-1)}let At={a:Mt,b:St,c:bt,normal:new e,materialIndex:0};Ui.getNormal(qr,Yr,Zr,At.normal),Et.face=At,Et.barycoord=Tt}return Et}class U extends A{constructor(ft=1,mt=1,gt=1,_t=1,xt=1,vt=1){super();this.type="BoxGeometry",this.parameters={width:ft,height:mt,depth:gt,widthSegments:_t,heightSegments:xt,depthSegments:vt};let yt=this;_t=Math.floor(_t),xt=Math.floor(xt),vt=Math.floor(vt);let Mt=[],St=[],bt=[],Et=[],Tt=0,At=0;Ct("z","y","x",-1,-1,gt,mt,ft,vt,xt,0),Ct("z","y","x",1,-1,gt,mt,-ft,vt,xt,1),Ct("x","z","y",1,1,ft,gt,mt,_t,vt,2),Ct("x","z","y",1,-1,ft,gt,-mt,_t,vt,3),Ct("x","y","z",1,-1,ft,mt,gt,_t,xt,4),Ct("x","y","z",-1,-1,ft,mt,-gt,_t,xt,5),this.setIndex(Mt),this.setAttribute("position",new u(St,3)),this.setAttribute("normal",new u(bt,3)),this.setAttribute("uv",new u(Et,2));function Ct(Lt,Dt,wt,Rt,Ht,Ut,Bt,Xt,kt,Wt,Kt){let Ft=Ut/kt,Nt=Bt/Wt,Gt=Ut/2,jt=Bt/2,nn=Xt/2,Qt=kt+1,ln=Wt+1,sn=0,un=0,tn=new e;for(let vn=0;vn<ln;vn++){let En=vn*Nt-jt;for(let Gn=0;Gn<Qt;Gn++){let jn=Gn*Ft-Gt;tn[Lt]=jn*Rt,tn[Dt]=En*Ht,tn[wt]=nn,St.push(tn.x,tn.y,tn.z),tn[Lt]=0,tn[Dt]=0,tn[wt]=Xt>0?1:-1,bt.push(tn.x,tn.y,tn.z),Et.push(Gn/kt),Et.push(1-vn/Wt),sn+=1}}for(let vn=0;vn<Wt;vn++)for(let En=0;En<kt;En++){let Gn=Tt+En+Qt*vn,jn=Tt+En+Qt*(vn+1),mi=Tt+(En+1)+Qt*(vn+1),ti=Tt+(En+1)+Qt*vn;Mt.push(Gn,jn,ti),Mt.push(jn,mi,ti),un+=6}yt.addGroup(At,un,Kt),At+=un,Tt+=sn}}copy(ft){return super.copy(ft),this.parameters=Object.assign({},ft.parameters),this}static fromJSON(ft){return new U(ft.width,ft.height,ft.depth,ft.widthSegments,ft.heightSegments,ft.depthSegments)}}function Rs(ft){let mt={};for(let gt in ft){mt[gt]={};for(let _t in ft[gt]){let xt=ft[gt][_t];if(xt&&(xt.isColor||xt.isMatrix3||xt.isMatrix4||xt.isVector2||xt.isVector3||xt.isVector4||xt.isTexture||xt.isQuaternion))if(xt.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),mt[gt][_t]=null;else mt[gt][_t]=xt.clone();else if(Array.isArray(xt))mt[gt][_t]=xt.slice();else mt[gt][_t]=xt}}return mt}function Ai(ft){let mt={};for(let gt=0;gt<ft.length;gt++){let _t=Rs(ft[gt]);for(let xt in _t)mt[xt]=_t[xt]}return mt}function Cu(ft){let mt=[];for(let gt=0;gt<ft.length;gt++)mt.push(ft[gt].clone());return mt}function Xo(ft){let mt=ft.getRenderTarget();if(mt===null)return ft.outputColorSpace;if(mt.isXRRenderTarget===!0)return mt.texture.colorSpace;return o.workingColorSpace}var th={clone:Rs,merge:Ai},Iu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $i extends I{constructor(ft){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Iu,this.fragmentShader=Pu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,ft!==void 0)this.setValues(ft)}copy(ft){return super.copy(ft),this.fragmentShader=ft.fragmentShader,this.vertexShader=ft.vertexShader,this.uniforms=Rs(ft.uniforms),this.uniformsGroups=Cu(ft.uniformsGroups),this.defines=Object.assign({},ft.defines),this.wireframe=ft.wireframe,this.wireframeLinewidth=ft.wireframeLinewidth,this.fog=ft.fog,this.lights=ft.lights,this.clipping=ft.clipping,this.extensions=Object.assign({},ft.extensions),this.glslVersion=ft.glslVersion,this}toJSON(ft){let mt=super.toJSON(ft);mt.glslVersion=this.glslVersion,mt.uniforms={};for(let _t in this.uniforms){let vt=this.uniforms[_t].value;if(vt&&vt.isTexture)mt.uniforms[_t]={type:"t",value:vt.toJSON(ft).uuid};else if(vt&&vt.isColor)mt.uniforms[_t]={type:"c",value:vt.getHex()};else if(vt&&vt.isVector2)mt.uniforms[_t]={type:"v2",value:vt.toArray()};else if(vt&&vt.isVector3)mt.uniforms[_t]={type:"v3",value:vt.toArray()};else if(vt&&vt.isVector4)mt.uniforms[_t]={type:"v4",value:vt.toArray()};else if(vt&&vt.isMatrix3)mt.uniforms[_t]={type:"m3",value:vt.toArray()};else if(vt&&vt.isMatrix4)mt.uniforms[_t]={type:"m4",value:vt.toArray()};else mt.uniforms[_t]={value:vt}}if(Object.keys(this.defines).length>0)mt.defines=this.defines;mt.vertexShader=this.vertexShader,mt.fragmentShader=this.fragmentShader,mt.lights=this.lights,mt.clipping=this.clipping;let gt={};for(let _t in this.extensions)if(this.extensions[_t]===!0)gt[_t]=!0;if(Object.keys(gt).length>0)mt.extensions=gt;return mt}}class ba extends h{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new s,this.projectionMatrix=new s,this.projectionMatrixInverse=new s,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(ft,mt){return super.copy(ft,mt),this.matrixWorldInverse.copy(ft.matrixWorldInverse),this.projectionMatrix.copy(ft.projectionMatrix),this.projectionMatrixInverse.copy(ft.projectionMatrixInverse),this.coordinateSystem=ft.coordinateSystem,this}getWorldDirection(ft){return super.getWorldDirection(ft).negate()}updateMatrixWorld(ft){super.updateMatrixWorld(ft),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(ft,mt){super.updateWorldMatrix(ft,mt),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var ps=new e,Nl=new i,Fl=new i;class v extends ba{constructor(ft=50,mt=1,gt=0.1,_t=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=ft,this.zoom=1,this.near=gt,this.far=_t,this.focus=10,this.aspect=mt,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(ft,mt){return super.copy(ft,mt),this.fov=ft.fov,this.zoom=ft.zoom,this.near=ft.near,this.far=ft.far,this.focus=ft.focus,this.aspect=ft.aspect,this.view=ft.view===null?null:Object.assign({},ft.view),this.filmGauge=ft.filmGauge,this.filmOffset=ft.filmOffset,this}setFocalLength(ft){let mt=0.5*this.getFilmHeight()/ft;this.fov=Ts*2*Math.atan(mt),this.updateProjectionMatrix()}getFocalLength(){let ft=Math.tan(Mr*0.5*this.fov);return 0.5*this.getFilmHeight()/ft}getEffectiveFOV(){return Ts*2*Math.atan(Math.tan(Mr*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(ft,mt,gt){ps.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),mt.set(ps.x,ps.y).multiplyScalar(-ft/ps.z),ps.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),gt.set(ps.x,ps.y).multiplyScalar(-ft/ps.z)}getViewSize(ft,mt){return this.getViewBounds(ft,Nl,Fl),mt.subVectors(Fl,Nl)}setViewOffset(ft,mt,gt,_t,xt,vt){if(this.aspect=ft/mt,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=ft,this.view.fullHeight=mt,this.view.offsetX=gt,this.view.offsetY=_t,this.view.width=xt,this.view.height=vt,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let ft=this.near,mt=ft*Math.tan(Mr*0.5*this.fov)/this.zoom,gt=2*mt,_t=this.aspect*gt,xt=-0.5*_t,vt=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:Mt,fullHeight:St}=vt;xt+=vt.offsetX*_t/Mt,mt-=vt.offsetY*gt/St,_t*=vt.width/Mt,gt*=vt.height/St}let yt=this.filmOffset;if(yt!==0)xt+=ft*yt/this.getFilmWidth();this.projectionMatrix.makePerspective(xt,xt+_t,mt,mt-gt,ft,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(ft){let mt=super.toJSON(ft);if(mt.object.fov=this.fov,mt.object.zoom=this.zoom,mt.object.near=this.near,mt.object.far=this.far,mt.object.focus=this.focus,mt.object.aspect=this.aspect,this.view!==null)mt.object.view=Object.assign({},this.view);return mt.object.filmGauge=this.filmGauge,mt.object.filmOffset=this.filmOffset,mt}}var Xs=-90,qs=1;class qo extends h{constructor(ft,mt,gt){super();this.type="CubeCamera",this.renderTarget=gt,this.coordinateSystem=null,this.activeMipmapLevel=0;let _t=new v(Xs,qs,ft,mt);_t.layers=this.layers,this.add(_t);let xt=new v(Xs,qs,ft,mt);xt.layers=this.layers,this.add(xt);let vt=new v(Xs,qs,ft,mt);vt.layers=this.layers,this.add(vt);let yt=new v(Xs,qs,ft,mt);yt.layers=this.layers,this.add(yt);let Mt=new v(Xs,qs,ft,mt);Mt.layers=this.layers,this.add(Mt);let St=new v(Xs,qs,ft,mt);St.layers=this.layers,this.add(St)}updateCoordinateSystem(){let ft=this.coordinateSystem,mt=this.children.concat(),[gt,_t,xt,vt,yt,Mt]=mt;for(let St of mt)this.remove(St);if(ft===2000)gt.up.set(0,1,0),gt.lookAt(1,0,0),_t.up.set(0,1,0),_t.lookAt(-1,0,0),xt.up.set(0,0,-1),xt.lookAt(0,1,0),vt.up.set(0,0,1),vt.lookAt(0,-1,0),yt.up.set(0,1,0),yt.lookAt(0,0,1),Mt.up.set(0,1,0),Mt.lookAt(0,0,-1);else if(ft===2001)gt.up.set(0,-1,0),gt.lookAt(-1,0,0),_t.up.set(0,-1,0),_t.lookAt(1,0,0),xt.up.set(0,0,1),xt.lookAt(0,1,0),vt.up.set(0,0,-1),vt.lookAt(0,-1,0),yt.up.set(0,-1,0),yt.lookAt(0,0,1),Mt.up.set(0,-1,0),Mt.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+ft);for(let St of mt)this.add(St),St.updateMatrixWorld()}update(ft,mt){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:gt,activeMipmapLevel:_t}=this;if(this.coordinateSystem!==ft.coordinateSystem)this.coordinateSystem=ft.coordinateSystem,this.updateCoordinateSystem();let[xt,vt,yt,Mt,St,bt]=this.children,Et=ft.getRenderTarget(),Tt=ft.getActiveCubeFace(),At=ft.getActiveMipmapLevel(),Ct=ft.xr.enabled;ft.xr.enabled=!1;let Lt=gt.texture.generateMipmaps;gt.texture.generateMipmaps=!1,ft.setRenderTarget(gt,0,_t),ft.render(mt,xt),ft.setRenderTarget(gt,1,_t),ft.render(mt,vt),ft.setRenderTarget(gt,2,_t),ft.render(mt,yt),ft.setRenderTarget(gt,3,_t),ft.render(mt,Mt),ft.setRenderTarget(gt,4,_t),ft.render(mt,St),gt.texture.generateMipmaps=Lt,ft.setRenderTarget(gt,5,_t),ft.render(mt,bt),ft.setRenderTarget(Et,Tt,At),ft.xr.enabled=Ct,gt.texture.needsPMREMUpdate=!0}}class Ea extends m{constructor(ft=[],mt=301,gt,_t,xt,vt,yt,Mt,St,bt){super(ft,mt,gt,_t,xt,vt,yt,Mt,St,bt);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(ft){this.image=ft}}class Yo extends ls{constructor(ft=1,mt={}){super(ft,ft,mt);this.isWebGLCubeRenderTarget=!0;let gt={width:ft,height:ft,depth:1},_t=[gt,gt,gt,gt,gt,gt];this.texture=new Ea(_t),this._setTextureOptions(mt),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(ft,mt){this.texture.type=mt.type,this.texture.colorSpace=mt.colorSpace,this.texture.generateMipmaps=mt.generateMipmaps,this.texture.minFilter=mt.minFilter,this.texture.magFilter=mt.magFilter;let gt={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},_t=new U(5,5,5),xt=new $i({name:"CubemapFromEquirect",uniforms:Rs(gt.uniforms),vertexShader:gt.vertexShader,fragmentShader:gt.fragmentShader,side:1,blending:0});xt.uniforms.tEquirect.value=mt;let vt=new t(_t,xt),yt=mt.minFilter;if(mt.minFilter===1008)mt.minFilter=1006;return new qo(1,10,this).update(ft,vt),mt.minFilter=yt,vt.geometry.dispose(),vt.material.dispose(),this}clear(ft,mt=!0,gt=!0,_t=!0){let xt=ft.getRenderTarget();for(let vt=0;vt<6;vt++)ft.setRenderTarget(this,vt),ft.clear(mt,gt,_t);ft.setRenderTarget(xt)}}class l extends h{constructor(){super();this.isGroup=!0,this.type="Group"}}var Lu={type:"move"};class Ir{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new l,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new l,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new e,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new e;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new l,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new e,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new e;return this._grip}dispatchEvent(ft){if(this._targetRay!==null)this._targetRay.dispatchEvent(ft);if(this._grip!==null)this._grip.dispatchEvent(ft);if(this._hand!==null)this._hand.dispatchEvent(ft);return this}connect(ft){if(ft&&ft.hand){let mt=this._hand;if(mt)for(let gt of ft.hand.values())this._getHandJoint(mt,gt)}return this.dispatchEvent({type:"connected",data:ft}),this}disconnect(ft){if(this.dispatchEvent({type:"disconnected",data:ft}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(ft,mt,gt){let _t=null,xt=null,vt=null,yt=this._targetRay,Mt=this._grip,St=this._hand;if(ft&&mt.session.visibilityState!=="visible-blurred"){if(St&&ft.hand){vt=!0;for(let Lt of ft.hand.values()){let Dt=mt.getJointPose(Lt,gt),wt=this._getHandJoint(St,Lt);if(Dt!==null)wt.matrix.fromArray(Dt.transform.matrix),wt.matrix.decompose(wt.position,wt.rotation,wt.scale),wt.matrixWorldNeedsUpdate=!0,wt.jointRadius=Dt.radius;wt.visible=Dt!==null}let bt=St.joints["index-finger-tip"],Et=St.joints["thumb-tip"],Tt=bt.position.distanceTo(Et.position),At=0.02,Ct=0.005;if(St.inputState.pinching&&Tt>At+Ct)St.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:ft.handedness,target:this});else if(!St.inputState.pinching&&Tt<=At-Ct)St.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:ft.handedness,target:this})}else if(Mt!==null&&ft.gripSpace){if(xt=mt.getPose(ft.gripSpace,gt),xt!==null){if(Mt.matrix.fromArray(xt.transform.matrix),Mt.matrix.decompose(Mt.position,Mt.rotation,Mt.scale),Mt.matrixWorldNeedsUpdate=!0,xt.linearVelocity)Mt.hasLinearVelocity=!0,Mt.linearVelocity.copy(xt.linearVelocity);else Mt.hasLinearVelocity=!1;if(xt.angularVelocity)Mt.hasAngularVelocity=!0,Mt.angularVelocity.copy(xt.angularVelocity);else Mt.hasAngularVelocity=!1}}if(yt!==null){if(_t=mt.getPose(ft.targetRaySpace,gt),_t===null&&xt!==null)_t=xt;if(_t!==null){if(yt.matrix.fromArray(_t.transform.matrix),yt.matrix.decompose(yt.position,yt.rotation,yt.scale),yt.matrixWorldNeedsUpdate=!0,_t.linearVelocity)yt.hasLinearVelocity=!0,yt.linearVelocity.copy(_t.linearVelocity);else yt.hasLinearVelocity=!1;if(_t.angularVelocity)yt.hasAngularVelocity=!0,yt.angularVelocity.copy(_t.angularVelocity);else yt.hasAngularVelocity=!1;this.dispatchEvent(Lu)}}}if(yt!==null)yt.visible=_t!==null;if(Mt!==null)Mt.visible=xt!==null;if(St!==null)St.visible=vt!==null;return this}_getHandJoint(ft,mt){if(ft.joints[mt.jointName]===void 0){let gt=new l;gt.matrixAutoUpdate=!1,gt.visible=!1,ft.joints[mt.jointName]=gt,ft.add(gt)}return ft.joints[mt.jointName]}}class we{constructor(ft,mt=1,gt=1000){this.isFog=!0,this.name="",this.color=new n(ft),this.near=mt,this.far=gt}clone(){return new we(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ze extends h{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xi,this.environmentIntensity=1,this.environmentRotation=new Xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(ft,mt){if(super.copy(ft,mt),ft.background!==null)this.background=ft.background.clone();if(ft.environment!==null)this.environment=ft.environment.clone();if(ft.fog!==null)this.fog=ft.fog.clone();if(this.backgroundBlurriness=ft.backgroundBlurriness,this.backgroundIntensity=ft.backgroundIntensity,this.backgroundRotation.copy(ft.backgroundRotation),this.environmentIntensity=ft.environmentIntensity,this.environmentRotation.copy(ft.environmentRotation),ft.overrideMaterial!==null)this.overrideMaterial=ft.overrideMaterial.clone();return this.matrixAutoUpdate=ft.matrixAutoUpdate,this}toJSON(ft){let mt=super.toJSON(ft);if(this.fog!==null)mt.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)mt.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)mt.object.backgroundIntensity=this.backgroundIntensity;if(mt.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)mt.object.environmentIntensity=this.environmentIntensity;return mt.object.environmentRotation=this.environmentRotation.toArray(),mt}}class Ce{constructor(ft,mt){this.isInterleavedBuffer=!0,this.array=ft,this.stride=mt,this.count=ft!==void 0?ft.length/mt:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Wi()}onUploadCallback(){}set needsUpdate(ft){if(ft===!0)this.version++}setUsage(ft){return this.usage=ft,this}addUpdateRange(ft,mt){this.updateRanges.push({start:ft,count:mt})}clearUpdateRanges(){this.updateRanges.length=0}copy(ft){return this.array=new ft.array.constructor(ft.array),this.count=ft.count,this.stride=ft.stride,this.usage=ft.usage,this}copyAt(ft,mt,gt){ft*=this.stride,gt*=mt.stride;for(let _t=0,xt=this.stride;_t<xt;_t++)this.array[ft+_t]=mt.array[gt+_t];return this}set(ft,mt=0){return this.array.set(ft,mt),this}clone(ft){if(ft.arrayBuffers===void 0)ft.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=Wi();if(ft.arrayBuffers[this.array.buffer._uuid]===void 0)ft.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let mt=new this.array.constructor(ft.arrayBuffers[this.array.buffer._uuid]),gt=new this.constructor(mt,this.stride);return gt.setUsage(this.usage),gt}onUpload(ft){return this.onUploadCallback=ft,this}toJSON(ft){if(ft.arrayBuffers===void 0)ft.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=Wi();if(ft.arrayBuffers[this.array.buffer._uuid]===void 0)ft.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var Ri=new e;class Z{constructor(ft,mt,gt,_t=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=ft,this.itemSize=mt,this.offset=gt,this.normalized=_t}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(ft){this.data.needsUpdate=ft}applyMatrix4(ft){for(let mt=0,gt=this.data.count;mt<gt;mt++)Ri.fromBufferAttribute(this,mt),Ri.applyMatrix4(ft),this.setXYZ(mt,Ri.x,Ri.y,Ri.z);return this}applyNormalMatrix(ft){for(let mt=0,gt=this.count;mt<gt;mt++)Ri.fromBufferAttribute(this,mt),Ri.applyNormalMatrix(ft),this.setXYZ(mt,Ri.x,Ri.y,Ri.z);return this}transformDirection(ft){for(let mt=0,gt=this.count;mt<gt;mt++)Ri.fromBufferAttribute(this,mt),Ri.transformDirection(ft),this.setXYZ(mt,Ri.x,Ri.y,Ri.z);return this}getComponent(ft,mt){let gt=this.array[ft*this.data.stride+this.offset+mt];if(this.normalized)gt=Vi(gt,this.array);return gt}setComponent(ft,mt,gt){if(this.normalized)gt=ii(gt,this.array);return this.data.array[ft*this.data.stride+this.offset+mt]=gt,this}setX(ft,mt){if(this.normalized)mt=ii(mt,this.array);return this.data.array[ft*this.data.stride+this.offset]=mt,this}setY(ft,mt){if(this.normalized)mt=ii(mt,this.array);return this.data.array[ft*this.data.stride+this.offset+1]=mt,this}setZ(ft,mt){if(this.normalized)mt=ii(mt,this.array);return this.data.array[ft*this.data.stride+this.offset+2]=mt,this}setW(ft,mt){if(this.normalized)mt=ii(mt,this.array);return this.data.array[ft*this.data.stride+this.offset+3]=mt,this}getX(ft){let mt=this.data.array[ft*this.data.stride+this.offset];if(this.normalized)mt=Vi(mt,this.array);return mt}getY(ft){let mt=this.data.array[ft*this.data.stride+this.offset+1];if(this.normalized)mt=Vi(mt,this.array);return mt}getZ(ft){let mt=this.data.array[ft*this.data.stride+this.offset+2];if(this.normalized)mt=Vi(mt,this.array);return mt}getW(ft){let mt=this.data.array[ft*this.data.stride+this.offset+3];if(this.normalized)mt=Vi(mt,this.array);return mt}setXY(ft,mt,gt){if(ft=ft*this.data.stride+this.offset,this.normalized)mt=ii(mt,this.array),gt=ii(gt,this.array);return this.data.array[ft+0]=mt,this.data.array[ft+1]=gt,this}setXYZ(ft,mt,gt,_t){if(ft=ft*this.data.stride+this.offset,this.normalized)mt=ii(mt,this.array),gt=ii(gt,this.array),_t=ii(_t,this.array);return this.data.array[ft+0]=mt,this.data.array[ft+1]=gt,this.data.array[ft+2]=_t,this}setXYZW(ft,mt,gt,_t,xt){if(ft=ft*this.data.stride+this.offset,this.normalized)mt=ii(mt,this.array),gt=ii(gt,this.array),_t=ii(_t,this.array),xt=ii(xt,this.array);return this.data.array[ft+0]=mt,this.data.array[ft+1]=gt,this.data.array[ft+2]=_t,this.data.array[ft+3]=xt,this}clone(ft){if(ft===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let mt=[];for(let gt=0;gt<this.count;gt++){let _t=gt*this.data.stride+this.offset;for(let xt=0;xt<this.itemSize;xt++)mt.push(this.data.array[_t+xt])}return new g(new this.array.constructor(mt),this.itemSize,this.normalized)}else{if(ft.interleavedBuffers===void 0)ft.interleavedBuffers={};if(ft.interleavedBuffers[this.data.uuid]===void 0)ft.interleavedBuffers[this.data.uuid]=this.data.clone(ft);return new Z(ft.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(ft){if(ft===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let mt=[];for(let gt=0;gt<this.count;gt++){let _t=gt*this.data.stride+this.offset;for(let xt=0;xt<this.itemSize;xt++)mt.push(this.data.array[_t+xt])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:mt,normalized:this.normalized}}else{if(ft.interleavedBuffers===void 0)ft.interleavedBuffers={};if(ft.interleavedBuffers[this.data.uuid]===void 0)ft.interleavedBuffers[this.data.uuid]=this.data.toJSON(ft);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}class Ve extends I{constructor(ft){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new n(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(ft)}copy(ft){return super.copy(ft),this.color.copy(ft.color),this.map=ft.map,this.alphaMap=ft.alphaMap,this.rotation=ft.rotation,this.sizeAttenuation=ft.sizeAttenuation,this.fog=ft.fog,this}}var Ys,pr=new e,Zs=new e,Js=new e,$s=new i,mr=new i,eh=new s,Qr=new e,gr=new e,jr=new e,Ol=new i,eo=new i,Bl=new i;class Je extends h{constructor(ft=new Ve){super();if(this.isSprite=!0,this.type="Sprite",Ys===void 0){Ys=new A;let mt=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),gt=new Ce(mt,5);Ys.setIndex([0,1,2,0,2,3]),Ys.setAttribute("position",new Z(gt,3,0,!1)),Ys.setAttribute("uv",new Z(gt,2,3,!1))}this.geometry=Ys,this.material=ft,this.center=new i(0.5,0.5),this.count=1}raycast(ft,mt){if(ft.camera===null)console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(Zs.setFromMatrixScale(this.matrixWorld),eh.copy(ft.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(ft.camera.matrixWorldInverse,this.matrixWorld),Js.setFromMatrixPosition(this.modelViewMatrix),ft.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)Zs.multiplyScalar(-Js.z);let gt=this.material.rotation,_t,xt;if(gt!==0)xt=Math.cos(gt),_t=Math.sin(gt);let vt=this.center;ta(Qr.set(-0.5,-0.5,0),Js,vt,Zs,_t,xt),ta(gr.set(0.5,-0.5,0),Js,vt,Zs,_t,xt),ta(jr.set(0.5,0.5,0),Js,vt,Zs,_t,xt),Ol.set(0,0),eo.set(1,0),Bl.set(1,1);let yt=ft.ray.intersectTriangle(Qr,gr,jr,!1,pr);if(yt===null){if(ta(gr.set(-0.5,0.5,0),Js,vt,Zs,_t,xt),eo.set(0,1),yt=ft.ray.intersectTriangle(Qr,jr,gr,!1,pr),yt===null)return}let Mt=ft.ray.origin.distanceTo(pr);if(Mt<ft.near||Mt>ft.far)return;mt.push({distance:Mt,point:pr.clone(),uv:Ui.getInterpolation(pr,Qr,gr,jr,Ol,eo,Bl,new i),face:null,object:this})}copy(ft,mt){if(super.copy(ft,mt),ft.center!==void 0)this.center.copy(ft.center);return this.material=ft.material,this}}function ta(ft,mt,gt,_t,xt,vt){if($s.subVectors(ft,gt).addScalar(0.5).multiply(_t),xt!==void 0)mr.x=vt*$s.x-xt*$s.y,mr.y=xt*$s.x+vt*$s.y;else mr.copy($s);ft.copy(mt),ft.x+=mr.x,ft.y+=mr.y,ft.applyMatrix4(eh)}var zl=new e,kl=new ni,Hl=new ni,Du=new e,Gl=new s,ea=new e,no=new D,Vl=new s,io=new ws;class je extends t{constructor(ft,mt){super(ft,mt);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new s,this.bindMatrixInverse=new s,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let ft=this.geometry;if(this.boundingBox===null)this.boundingBox=new k;this.boundingBox.makeEmpty();let mt=ft.getAttribute("position");for(let gt=0;gt<mt.count;gt++)this.getVertexPosition(gt,ea),this.boundingBox.expandByPoint(ea)}computeBoundingSphere(){let ft=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new D;this.boundingSphere.makeEmpty();let mt=ft.getAttribute("position");for(let gt=0;gt<mt.count;gt++)this.getVertexPosition(gt,ea),this.boundingSphere.expandByPoint(ea)}copy(ft,mt){if(super.copy(ft,mt),this.bindMode=ft.bindMode,this.bindMatrix.copy(ft.bindMatrix),this.bindMatrixInverse.copy(ft.bindMatrixInverse),this.skeleton=ft.skeleton,ft.boundingBox!==null)this.boundingBox=ft.boundingBox.clone();if(ft.boundingSphere!==null)this.boundingSphere=ft.boundingSphere.clone();return this}raycast(ft,mt){let gt=this.material,_t=this.matrixWorld;if(gt===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(no.copy(this.boundingSphere),no.applyMatrix4(_t),ft.ray.intersectsSphere(no)===!1)return;if(Vl.copy(_t).invert(),io.copy(ft.ray).applyMatrix4(Vl),this.boundingBox!==null){if(io.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(ft,mt,io)}getVertexPosition(ft,mt){return super.getVertexPosition(ft,mt),this.applyBoneTransform(ft,mt),mt}bind(ft,mt){if(this.skeleton=ft,mt===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),mt=this.matrixWorld;this.bindMatrix.copy(mt),this.bindMatrixInverse.copy(mt).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let ft=new ni,mt=this.geometry.attributes.skinWeight;for(let gt=0,_t=mt.count;gt<_t;gt++){ft.fromBufferAttribute(mt,gt);let xt=1/ft.manhattanLength();if(xt!==1/0)ft.multiplyScalar(xt);else ft.set(1,0,0,0);mt.setXYZW(gt,ft.x,ft.y,ft.z,ft.w)}}updateMatrixWorld(ft){if(super.updateMatrixWorld(ft),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(ft,mt){let gt=this.skeleton,_t=this.geometry;kl.fromBufferAttribute(_t.attributes.skinIndex,ft),Hl.fromBufferAttribute(_t.attributes.skinWeight,ft),zl.copy(mt).applyMatrix4(this.bindMatrix),mt.set(0,0,0);for(let xt=0;xt<4;xt++){let vt=Hl.getComponent(xt);if(vt!==0){let yt=kl.getComponent(xt);Gl.multiplyMatrices(gt.bones[yt].matrixWorld,gt.boneInverses[yt]),mt.addScaledVector(Du.copy(zl).applyMatrix4(Gl),vt)}}return mt.applyMatrix4(this.bindMatrixInverse)}}class $e extends h{constructor(){super();this.isBone=!0,this.type="Bone"}}class pe extends m{constructor(ft=null,mt=1,gt=1,_t,xt,vt,yt,Mt,St=1003,bt=1003,Et,Tt){super(null,vt,yt,Mt,St,bt,_t,xt,Et,Tt);this.isDataTexture=!0,this.image={data:ft,width:mt,height:gt},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var Wl=new s,Uu=new s;class We{constructor(ft=[],mt=[]){this.uuid=Wi(),this.bones=ft.slice(0),this.boneInverses=mt,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let ft=this.bones,mt=this.boneInverses;if(this.boneMatrices=new Float32Array(ft.length*16),mt.length===0)this.calculateInverses();else if(ft.length!==mt.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let gt=0,_t=this.bones.length;gt<_t;gt++)this.boneInverses.push(new s)}}calculateInverses(){this.boneInverses.length=0;for(let ft=0,mt=this.bones.length;ft<mt;ft++){let gt=new s;if(this.bones[ft])gt.copy(this.bones[ft].matrixWorld).invert();this.boneInverses.push(gt)}}pose(){for(let ft=0,mt=this.bones.length;ft<mt;ft++){let gt=this.bones[ft];if(gt)gt.matrixWorld.copy(this.boneInverses[ft]).invert()}for(let ft=0,mt=this.bones.length;ft<mt;ft++){let gt=this.bones[ft];if(gt){if(gt.parent&&gt.parent.isBone)gt.matrix.copy(gt.parent.matrixWorld).invert(),gt.matrix.multiply(gt.matrixWorld);else gt.matrix.copy(gt.matrixWorld);gt.matrix.decompose(gt.position,gt.quaternion,gt.scale)}}}update(){let ft=this.bones,mt=this.boneInverses,gt=this.boneMatrices,_t=this.boneTexture;for(let xt=0,vt=ft.length;xt<vt;xt++){let yt=ft[xt]?ft[xt].matrixWorld:Uu;Wl.multiplyMatrices(yt,mt[xt]),Wl.toArray(gt,xt*16)}if(_t!==null)_t.needsUpdate=!0}clone(){return new We(this.bones,this.boneInverses)}computeBoneTexture(){let ft=Math.sqrt(this.bones.length*4);ft=Math.ceil(ft/4)*4,ft=Math.max(ft,4);let mt=new Float32Array(ft*ft*4);mt.set(this.boneMatrices);let gt=new pe(mt,ft,ft,1023,1015);return gt.needsUpdate=!0,this.boneMatrices=mt,this.boneTexture=gt,this}getBoneByName(ft){for(let mt=0,gt=this.bones.length;mt<gt;mt++){let _t=this.bones[mt];if(_t.name===ft)return _t}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null}fromJSON(ft,mt){this.uuid=ft.uuid;for(let gt=0,_t=ft.bones.length;gt<_t;gt++){let xt=ft.bones[gt],vt=mt[xt];if(vt===void 0)console.warn("THREE.Skeleton: No bone found with UUID:",xt),vt=new $e;this.bones.push(vt),this.boneInverses.push(new s().fromArray(ft.boneInverses[gt]))}return this.init(),this}toJSON(){let ft={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};ft.uuid=this.uuid;let mt=this.bones,gt=this.boneInverses;for(let _t=0,xt=mt.length;_t<xt;_t++){let vt=mt[_t];ft.bones.push(vt.uuid);let yt=gt[_t];ft.boneInverses.push(yt.toArray())}return ft}}class fe extends g{constructor(ft,mt,gt,_t=1){super(ft,mt,gt);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=_t}copy(ft){return super.copy(ft),this.meshPerAttribute=ft.meshPerAttribute,this}toJSON(){let ft=super.toJSON();return ft.meshPerAttribute=this.meshPerAttribute,ft.isInstancedBufferAttribute=!0,ft}}var Ks=new s,Xl=new s,na=[],ql=new k,Nu=new s,_r=new t,xr=new D;class Ze extends t{constructor(ft,mt,gt){super(ft,mt);this.isInstancedMesh=!0,this.instanceMatrix=new fe(new Float32Array(gt*16),16),this.instanceColor=null,this.morphTexture=null,this.count=gt,this.boundingBox=null,this.boundingSphere=null;for(let _t=0;_t<gt;_t++)this.setMatrixAt(_t,Nu)}computeBoundingBox(){let ft=this.geometry,mt=this.count;if(this.boundingBox===null)this.boundingBox=new k;if(ft.boundingBox===null)ft.computeBoundingBox();this.boundingBox.makeEmpty();for(let gt=0;gt<mt;gt++)this.getMatrixAt(gt,Ks),ql.copy(ft.boundingBox).applyMatrix4(Ks),this.boundingBox.union(ql)}computeBoundingSphere(){let ft=this.geometry,mt=this.count;if(this.boundingSphere===null)this.boundingSphere=new D;if(ft.boundingSphere===null)ft.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let gt=0;gt<mt;gt++)this.getMatrixAt(gt,Ks),xr.copy(ft.boundingSphere).applyMatrix4(Ks),this.boundingSphere.union(xr)}copy(ft,mt){if(super.copy(ft,mt),this.instanceMatrix.copy(ft.instanceMatrix),ft.morphTexture!==null)this.morphTexture=ft.morphTexture.clone();if(ft.instanceColor!==null)this.instanceColor=ft.instanceColor.clone();if(this.count=ft.count,ft.boundingBox!==null)this.boundingBox=ft.boundingBox.clone();if(ft.boundingSphere!==null)this.boundingSphere=ft.boundingSphere.clone();return this}getColorAt(ft,mt){mt.fromArray(this.instanceColor.array,ft*3)}getMatrixAt(ft,mt){mt.fromArray(this.instanceMatrix.array,ft*16)}getMorphAt(ft,mt){let gt=mt.morphTargetInfluences,_t=this.morphTexture.source.data.data,xt=gt.length+1,vt=ft*xt+1;for(let yt=0;yt<gt.length;yt++)gt[yt]=_t[vt+yt]}raycast(ft,mt){let gt=this.matrixWorld,_t=this.count;if(_r.geometry=this.geometry,_r.material=this.material,_r.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(xr.copy(this.boundingSphere),xr.applyMatrix4(gt),ft.ray.intersectsSphere(xr)===!1)return;for(let xt=0;xt<_t;xt++){this.getMatrixAt(xt,Ks),Xl.multiplyMatrices(gt,Ks),_r.matrixWorld=Xl,_r.raycast(ft,na);for(let vt=0,yt=na.length;vt<yt;vt++){let Mt=na[vt];Mt.instanceId=xt,Mt.object=this,mt.push(Mt)}na.length=0}}setColorAt(ft,mt){if(this.instanceColor===null)this.instanceColor=new fe(new Float32Array(this.instanceMatrix.count*3).fill(1),3);mt.toArray(this.instanceColor.array,ft*3)}setMatrixAt(ft,mt){mt.toArray(this.instanceMatrix.array,ft*16)}setMorphAt(ft,mt){let gt=mt.morphTargetInfluences,_t=gt.length+1;if(this.morphTexture===null)this.morphTexture=new pe(new Float32Array(_t*this.count),_t,this.count,1028,1015);let xt=this.morphTexture.source.data.data,vt=0;for(let St=0;St<gt.length;St++)vt+=gt[St];let yt=this.geometry.morphTargetsRelative?1:1-vt,Mt=_t*ft;xt[Mt]=yt,xt.set(gt,Mt+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var so=new e,Fu=new e,Ou=new Zn;class ss{constructor(ft=new e(1,0,0),mt=0){this.isPlane=!0,this.normal=ft,this.constant=mt}set(ft,mt){return this.normal.copy(ft),this.constant=mt,this}setComponents(ft,mt,gt,_t){return this.normal.set(ft,mt,gt),this.constant=_t,this}setFromNormalAndCoplanarPoint(ft,mt){return this.normal.copy(ft),this.constant=-mt.dot(this.normal),this}setFromCoplanarPoints(ft,mt,gt){let _t=so.subVectors(gt,mt).cross(Fu.subVectors(ft,mt)).normalize();return this.setFromNormalAndCoplanarPoint(_t,ft),this}copy(ft){return this.normal.copy(ft.normal),this.constant=ft.constant,this}normalize(){let ft=1/this.normal.length();return this.normal.multiplyScalar(ft),this.constant*=ft,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(ft){return this.normal.dot(ft)+this.constant}distanceToSphere(ft){return this.distanceToPoint(ft.center)-ft.radius}projectPoint(ft,mt){return mt.copy(ft).addScaledVector(this.normal,-this.distanceToPoint(ft))}intersectLine(ft,mt){let gt=ft.delta(so),_t=this.normal.dot(gt);if(_t===0){if(this.distanceToPoint(ft.start)===0)return mt.copy(ft.start);return null}let xt=-(ft.start.dot(this.normal)+this.constant)/_t;if(xt<0||xt>1)return null;return mt.copy(ft.start).addScaledVector(gt,xt)}intersectsLine(ft){let mt=this.distanceToPoint(ft.start),gt=this.distanceToPoint(ft.end);return mt<0&&gt>0||gt<0&&mt>0}intersectsBox(ft){return ft.intersectsPlane(this)}intersectsSphere(ft){return ft.intersectsPlane(this)}coplanarPoint(ft){return ft.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(ft,mt){let gt=mt||Ou.getNormalMatrix(ft),_t=this.coplanarPoint(so).applyMatrix4(ft),xt=this.normal.applyMatrix3(gt).normalize();return this.constant=-_t.dot(xt),this}translate(ft){return this.constant-=ft.dot(this.normal),this}equals(ft){return ft.normal.equals(this.normal)&&ft.constant===this.constant}clone(){return new this.constructor().copy(this)}}var Es=new D,Bu=new i(0.5,0.5),ia=new e;class Pr{constructor(ft=new ss,mt=new ss,gt=new ss,_t=new ss,xt=new ss,vt=new ss){this.planes=[ft,mt,gt,_t,xt,vt]}set(ft,mt,gt,_t,xt,vt){let yt=this.planes;return yt[0].copy(ft),yt[1].copy(mt),yt[2].copy(gt),yt[3].copy(_t),yt[4].copy(xt),yt[5].copy(vt),this}copy(ft){let mt=this.planes;for(let gt=0;gt<6;gt++)mt[gt].copy(ft.planes[gt]);return this}setFromProjectionMatrix(ft,mt=2000,gt=!1){let _t=this.planes,xt=ft.elements,vt=xt[0],yt=xt[1],Mt=xt[2],St=xt[3],bt=xt[4],Et=xt[5],Tt=xt[6],At=xt[7],Ct=xt[8],Lt=xt[9],Dt=xt[10],wt=xt[11],Rt=xt[12],Ht=xt[13],Ut=xt[14],Bt=xt[15];if(_t[0].setComponents(St-vt,At-bt,wt-Ct,Bt-Rt).normalize(),_t[1].setComponents(St+vt,At+bt,wt+Ct,Bt+Rt).normalize(),_t[2].setComponents(St+yt,At+Et,wt+Lt,Bt+Ht).normalize(),_t[3].setComponents(St-yt,At-Et,wt-Lt,Bt-Ht).normalize(),gt)_t[4].setComponents(Mt,Tt,Dt,Ut).normalize(),_t[5].setComponents(St-Mt,At-Tt,wt-Dt,Bt-Ut).normalize();else if(_t[4].setComponents(St-Mt,At-Tt,wt-Dt,Bt-Ut).normalize(),mt===2000)_t[5].setComponents(St+Mt,At+Tt,wt+Dt,Bt+Ut).normalize();else if(mt===2001)_t[5].setComponents(Mt,Tt,Dt,Ut).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+mt);return this}intersectsObject(ft){if(ft.boundingSphere!==void 0){if(ft.boundingSphere===null)ft.computeBoundingSphere();Es.copy(ft.boundingSphere).applyMatrix4(ft.matrixWorld)}else{let mt=ft.geometry;if(mt.boundingSphere===null)mt.computeBoundingSphere();Es.copy(mt.boundingSphere).applyMatrix4(ft.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(ft){Es.center.set(0,0,0);let mt=Bu.distanceTo(ft.center);return Es.radius=0.7071067811865476+mt,Es.applyMatrix4(ft.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(ft){let mt=this.planes,gt=ft.center,_t=-ft.radius;for(let xt=0;xt<6;xt++)if(mt[xt].distanceToPoint(gt)<_t)return!1;return!0}intersectsBox(ft){let mt=this.planes;for(let gt=0;gt<6;gt++){let _t=mt[gt];if(ia.x=_t.normal.x>0?ft.max.x:ft.min.x,ia.y=_t.normal.y>0?ft.max.y:ft.min.y,ia.z=_t.normal.z>0?ft.max.z:ft.min.z,_t.distanceToPoint(ia)<0)return!1}return!0}containsPoint(ft){let mt=this.planes;for(let gt=0;gt<6;gt++)if(mt[gt].distanceToPoint(ft)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class qe extends I{constructor(ft){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new n(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(ft)}copy(ft){return super.copy(ft),this.color.copy(ft.color),this.map=ft.map,this.linewidth=ft.linewidth,this.linecap=ft.linecap,this.linejoin=ft.linejoin,this.fog=ft.fog,this}}var ca=new e,ha=new e,Yl=new s,vr=new ws,sa=new D,ro=new e,Zl=new e;class Me extends h{constructor(ft=new A,mt=new qe){super();this.isLine=!0,this.type="Line",this.geometry=ft,this.material=mt,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(ft,mt){return super.copy(ft,mt),this.material=Array.isArray(ft.material)?ft.material.slice():ft.material,this.geometry=ft.geometry,this}computeLineDistances(){let ft=this.geometry;if(ft.index===null){let mt=ft.attributes.position,gt=[0];for(let _t=1,xt=mt.count;_t<xt;_t++)ca.fromBufferAttribute(mt,_t-1),ha.fromBufferAttribute(mt,_t),gt[_t]=gt[_t-1],gt[_t]+=ca.distanceTo(ha);ft.setAttribute("lineDistance",new u(gt,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(ft,mt){let gt=this.geometry,_t=this.matrixWorld,xt=ft.params.Line.threshold,vt=gt.drawRange;if(gt.boundingSphere===null)gt.computeBoundingSphere();if(sa.copy(gt.boundingSphere),sa.applyMatrix4(_t),sa.radius+=xt,ft.ray.intersectsSphere(sa)===!1)return;Yl.copy(_t).invert(),vr.copy(ft.ray).applyMatrix4(Yl);let yt=xt/((this.scale.x+this.scale.y+this.scale.z)/3),Mt=yt*yt,St=this.isLineSegments?2:1,bt=gt.index,Tt=gt.attributes.position;if(bt!==null){let At=Math.max(0,vt.start),Ct=Math.min(bt.count,vt.start+vt.count);for(let Lt=At,Dt=Ct-1;Lt<Dt;Lt+=St){let wt=bt.getX(Lt),Rt=bt.getX(Lt+1),Ht=ra(this,ft,vr,Mt,wt,Rt,Lt);if(Ht)mt.push(Ht)}if(this.isLineLoop){let Lt=bt.getX(Ct-1),Dt=bt.getX(At),wt=ra(this,ft,vr,Mt,Lt,Dt,Ct-1);if(wt)mt.push(wt)}}else{let At=Math.max(0,vt.start),Ct=Math.min(Tt.count,vt.start+vt.count);for(let Lt=At,Dt=Ct-1;Lt<Dt;Lt+=St){let wt=ra(this,ft,vr,Mt,Lt,Lt+1,Lt);if(wt)mt.push(wt)}if(this.isLineLoop){let Lt=ra(this,ft,vr,Mt,Ct-1,At,Ct-1);if(Lt)mt.push(Lt)}}}updateMorphTargets(){let mt=this.geometry.morphAttributes,gt=Object.keys(mt);if(gt.length>0){let _t=mt[gt[0]];if(_t!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let xt=0,vt=_t.length;xt<vt;xt++){let yt=_t[xt].name||String(xt);this.morphTargetInfluences.push(0),this.morphTargetDictionary[yt]=xt}}}}}function ra(ft,mt,gt,_t,xt,vt,yt){let Mt=ft.geometry.attributes.position;if(ca.fromBufferAttribute(Mt,xt),ha.fromBufferAttribute(Mt,vt),gt.distanceSqToSegment(ca,ha,ro,Zl)>_t)return;ro.applyMatrix4(ft.matrixWorld);let bt=mt.ray.origin.distanceTo(ro);if(bt<mt.near||bt>mt.far)return;return{distance:bt,point:Zl.clone().applyMatrix4(ft.matrixWorld),index:yt,face:null,faceIndex:null,barycoord:null,object:ft}}var Jl=new e,$l=new e;class et extends Me{constructor(ft,mt){super(ft,mt);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let ft=this.geometry;if(ft.index===null){let mt=ft.attributes.position,gt=[];for(let _t=0,xt=mt.count;_t<xt;_t+=2)Jl.fromBufferAttribute(mt,_t),$l.fromBufferAttribute(mt,_t+1),gt[_t]=_t===0?0:gt[_t-1],gt[_t+1]=gt[_t]+Jl.distanceTo($l);ft.setAttribute("lineDistance",new u(gt,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class tt extends Me{constructor(ft,mt){super(ft,mt);this.isLineLoop=!0,this.type="LineLoop"}}class H extends I{constructor(ft){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new n(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(ft)}copy(ft){return super.copy(ft),this.color.copy(ft.color),this.map=ft.map,this.alphaMap=ft.alphaMap,this.size=ft.size,this.sizeAttenuation=ft.sizeAttenuation,this.fog=ft.fog,this}}var Kl=new s,co=new ws,aa=new D,oa=new e;class ee extends h{constructor(ft=new A,mt=new H){super();this.isPoints=!0,this.type="Points",this.geometry=ft,this.material=mt,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(ft,mt){return super.copy(ft,mt),this.material=Array.isArray(ft.material)?ft.material.slice():ft.material,this.geometry=ft.geometry,this}raycast(ft,mt){let gt=this.geometry,_t=this.matrixWorld,xt=ft.params.Points.threshold,vt=gt.drawRange;if(gt.boundingSphere===null)gt.computeBoundingSphere();if(aa.copy(gt.boundingSphere),aa.applyMatrix4(_t),aa.radius+=xt,ft.ray.intersectsSphere(aa)===!1)return;Kl.copy(_t).invert(),co.copy(ft.ray).applyMatrix4(Kl);let yt=xt/((this.scale.x+this.scale.y+this.scale.z)/3),Mt=yt*yt,St=gt.index,Et=gt.attributes.position;if(St!==null){let Tt=Math.max(0,vt.start),At=Math.min(St.count,vt.start+vt.count);for(let Ct=Tt,Lt=At;Ct<Lt;Ct++){let Dt=St.getX(Ct);oa.fromBufferAttribute(Et,Dt),Ql(oa,Dt,Mt,_t,ft,mt,this)}}else{let Tt=Math.max(0,vt.start),At=Math.min(Et.count,vt.start+vt.count);for(let Ct=Tt,Lt=At;Ct<Lt;Ct++)oa.fromBufferAttribute(Et,Ct),Ql(oa,Ct,Mt,_t,ft,mt,this)}}updateMorphTargets(){let mt=this.geometry.morphAttributes,gt=Object.keys(mt);if(gt.length>0){let _t=mt[gt[0]];if(_t!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let xt=0,vt=_t.length;xt<vt;xt++){let yt=_t[xt].name||String(xt);this.morphTargetInfluences.push(0),this.morphTargetDictionary[yt]=xt}}}}}function Ql(ft,mt,gt,_t,xt,vt,yt){let Mt=co.distanceSqToPoint(ft);if(Mt<gt){let St=new e;co.closestPointToPoint(ft,St),St.applyMatrix4(_t);let bt=xt.ray.origin.distanceTo(St);if(bt<xt.near||bt>xt.far)return;vt.push({distance:bt,distanceToRay:Math.sqrt(Mt),point:St,index:mt,face:null,faceIndex:null,barycoord:null,object:yt})}}class me extends m{constructor(ft,mt,gt,_t,xt,vt,yt,Mt,St,bt,Et,Tt){super(null,vt,yt,Mt,St,bt,_t,xt,Et,Tt);this.isCompressedTexture=!0,this.image={width:mt,height:gt},this.mipmaps=ft,this.flipY=!1,this.generateMipmaps=!1}}class nt extends me{constructor(ft,mt,gt,_t,xt,vt){super(ft,mt,gt,xt,vt);this.isCompressedArrayTexture=!0,this.image.depth=_t,this.wrapR=1001,this.layerUpdates=new Set}addLayerUpdate(ft){this.layerUpdates.add(ft)}clearLayerUpdates(){this.layerUpdates.clear()}}class it extends me{constructor(ft,mt,gt){super(void 0,ft[0].width,ft[0].height,mt,gt,301);this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=ft}}class T extends m{constructor(ft,mt,gt,_t,xt,vt,yt,Mt,St){super(ft,mt,gt,_t,xt,vt,yt,Mt,St);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ta extends m{constructor(ft,mt,gt=1014,_t,xt,vt,yt=1003,Mt=1003,St,bt=1026,Et=1){if(bt!==1026&&bt!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let Tt={width:ft,height:mt,depth:Et};super(Tt,_t,xt,vt,yt,Mt,bt,gt,St);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(ft){return super.copy(ft),this.source=new Rr(Object.assign({},ft.image)),this.compareFunction=ft.compareFunction,this}toJSON(ft){let mt=super.toJSON(ft);if(this.compareFunction!==null)mt.compareFunction=this.compareFunction;return mt}}class Aa extends m{constructor(ft=null){super();this.sourceTexture=ft,this.isExternalTexture=!0}copy(ft){return super.copy(ft),this.sourceTexture=ft.sourceTexture,this}}class Q extends A{constructor(ft=1,mt=32,gt=0,_t=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:ft,segments:mt,thetaStart:gt,thetaLength:_t},mt=Math.max(3,mt);let xt=[],vt=[],yt=[],Mt=[],St=new e,bt=new i;vt.push(0,0,0),yt.push(0,0,1),Mt.push(0.5,0.5);for(let Et=0,Tt=3;Et<=mt;Et++,Tt+=3){let At=gt+Et/mt*_t;St.x=ft*Math.cos(At),St.y=ft*Math.sin(At),vt.push(St.x,St.y,St.z),yt.push(0,0,1),bt.x=(vt[Tt]/ft+1)/2,bt.y=(vt[Tt+1]/ft+1)/2,Mt.push(bt.x,bt.y)}for(let Et=1;Et<=mt;Et++)xt.push(Et,Et+1,0);this.setIndex(xt),this.setAttribute("position",new u(vt,3)),this.setAttribute("normal",new u(yt,3)),this.setAttribute("uv",new u(Mt,2))}copy(ft){return super.copy(ft),this.parameters=Object.assign({},ft.parameters),this}static fromJSON(ft){return new Q(ft.radius,ft.segments,ft.thetaStart,ft.thetaLength)}}class y extends A{constructor(ft=1,mt=1,gt=1,_t=32,xt=1,vt=!1,yt=0,Mt=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:ft,radiusBottom:mt,height:gt,radialSegments:_t,heightSegments:xt,openEnded:vt,thetaStart:yt,thetaLength:Mt};let St=this;_t=Math.floor(_t),xt=Math.floor(xt);let bt=[],Et=[],Tt=[],At=[],Ct=0,Lt=[],Dt=gt/2,wt=0;if(Rt(),vt===!1){if(ft>0)Ht(!0);if(mt>0)Ht(!1)}this.setIndex(bt),this.setAttribute("position",new u(Et,3)),this.setAttribute("normal",new u(Tt,3)),this.setAttribute("uv",new u(At,2));function Rt(){let Ut=new e,Bt=new e,Xt=0,kt=(mt-ft)/gt;for(let Wt=0;Wt<=xt;Wt++){let Kt=[],Ft=Wt/xt,Nt=Ft*(mt-ft)+ft;for(let Gt=0;Gt<=_t;Gt++){let jt=Gt/_t,nn=jt*Mt+yt,Qt=Math.sin(nn),ln=Math.cos(nn);Bt.x=Nt*Qt,Bt.y=-Ft*gt+Dt,Bt.z=Nt*ln,Et.push(Bt.x,Bt.y,Bt.z),Ut.set(Qt,kt,ln).normalize(),Tt.push(Ut.x,Ut.y,Ut.z),At.push(jt,1-Ft),Kt.push(Ct++)}Lt.push(Kt)}for(let Wt=0;Wt<_t;Wt++)for(let Kt=0;Kt<xt;Kt++){let Ft=Lt[Kt][Wt],Nt=Lt[Kt+1][Wt],Gt=Lt[Kt+1][Wt+1],jt=Lt[Kt][Wt+1];if(ft>0||Kt!==0)bt.push(Ft,Nt,jt),Xt+=3;if(mt>0||Kt!==xt-1)bt.push(Nt,Gt,jt),Xt+=3}St.addGroup(wt,Xt,0),wt+=Xt}function Ht(Ut){let Bt=Ct,Xt=new i,kt=new e,Wt=0,Kt=Ut===!0?ft:mt,Ft=Ut===!0?1:-1;for(let Gt=1;Gt<=_t;Gt++)Et.push(0,Dt*Ft,0),Tt.push(0,Ft,0),At.push(0.5,0.5),Ct++;let Nt=Ct;for(let Gt=0;Gt<=_t;Gt++){let nn=Gt/_t*Mt+yt,Qt=Math.cos(nn),ln=Math.sin(nn);kt.x=Kt*ln,kt.y=Dt*Ft,kt.z=Kt*Qt,Et.push(kt.x,kt.y,kt.z),Tt.push(0,Ft,0),Xt.x=Qt*0.5+0.5,Xt.y=ln*0.5*Ft+0.5,At.push(Xt.x,Xt.y),Ct++}for(let Gt=0;Gt<_t;Gt++){let jt=Bt+Gt,nn=Nt+Gt;if(Ut===!0)bt.push(nn,nn+1,jt);else bt.push(nn+1,nn,jt);Wt+=3}St.addGroup(wt,Wt,Ut===!0?1:2),wt+=Wt}}copy(ft){return super.copy(ft),this.parameters=Object.assign({},ft.parameters),this}static fromJSON(ft){return new y(ft.radiusTop,ft.radiusBottom,ft.height,ft.radialSegments,ft.heightSegments,ft.openEnded,ft.thetaStart,ft.thetaLength)}}class G extends y{constructor(ft=1,mt=1,gt=32,_t=1,xt=!1,vt=0,yt=Math.PI*2){super(0,ft,mt,gt,_t,xt,vt,yt);this.type="ConeGeometry",this.parameters={radius:ft,height:mt,radialSegments:gt,heightSegments:_t,openEnded:xt,thetaStart:vt,thetaLength:yt}}static fromJSON(ft){return new G(ft.radius,ft.height,ft.radialSegments,ft.heightSegments,ft.openEnded,ft.thetaStart,ft.thetaLength)}}class f extends A{constructor(ft=1,mt=1,gt=1,_t=1){super();this.type="PlaneGeometry",this.parameters={width:ft,height:mt,widthSegments:gt,heightSegments:_t};let xt=ft/2,vt=mt/2,yt=Math.floor(gt),Mt=Math.floor(_t),St=yt+1,bt=Mt+1,Et=ft/yt,Tt=mt/Mt,At=[],Ct=[],Lt=[],Dt=[];for(let wt=0;wt<bt;wt++){let Rt=wt*Tt-vt;for(let Ht=0;Ht<St;Ht++){let Ut=Ht*Et-xt;Ct.push(Ut,-Rt,0),Lt.push(0,0,1),Dt.push(Ht/yt),Dt.push(1-wt/Mt)}}for(let wt=0;wt<Mt;wt++)for(let Rt=0;Rt<yt;Rt++){let Ht=Rt+St*wt,Ut=Rt+St*(wt+1),Bt=Rt+1+St*(wt+1),Xt=Rt+1+St*wt;At.push(Ht,Ut,Xt),At.push(Ut,Bt,Xt)}this.setIndex(At),this.setAttribute("position",new u(Ct,3)),this.setAttribute("normal",new u(Lt,3)),this.setAttribute("uv",new u(Dt,2))}copy(ft){return super.copy(ft),this.parameters=Object.assign({},ft.parameters),this}static fromJSON(ft){return new f(ft.width,ft.height,ft.widthSegments,ft.heightSegments)}}class x extends A{constructor(ft=1,mt=32,gt=16,_t=0,xt=Math.PI*2,vt=0,yt=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:ft,widthSegments:mt,heightSegments:gt,phiStart:_t,phiLength:xt,thetaStart:vt,thetaLength:yt},mt=Math.max(3,Math.floor(mt)),gt=Math.max(2,Math.floor(gt));let Mt=Math.min(vt+yt,Math.PI),St=0,bt=[],Et=new e,Tt=new e,At=[],Ct=[],Lt=[],Dt=[];for(let wt=0;wt<=gt;wt++){let Rt=[],Ht=wt/gt,Ut=0;if(wt===0&&vt===0)Ut=0.5/mt;else if(wt===gt&&Mt===Math.PI)Ut=-0.5/mt;for(let Bt=0;Bt<=mt;Bt++){let Xt=Bt/mt;Et.x=-ft*Math.cos(_t+Xt*xt)*Math.sin(vt+Ht*yt),Et.y=ft*Math.cos(vt+Ht*yt),Et.z=ft*Math.sin(_t+Xt*xt)*Math.sin(vt+Ht*yt),Ct.push(Et.x,Et.y,Et.z),Tt.copy(Et).normalize(),Lt.push(Tt.x,Tt.y,Tt.z),Dt.push(Xt+Ut,1-Ht),Rt.push(St++)}bt.push(Rt)}for(let wt=0;wt<gt;wt++)for(let Rt=0;Rt<mt;Rt++){let Ht=bt[wt][Rt+1],Ut=bt[wt][Rt],Bt=bt[wt+1][Rt],Xt=bt[wt+1][Rt+1];if(wt!==0||vt>0)At.push(Ht,Ut,Xt);if(wt!==gt-1||Mt<Math.PI)At.push(Ut,Bt,Xt)}this.setIndex(At),this.setAttribute("position",new u(Ct,3)),this.setAttribute("normal",new u(Lt,3)),this.setAttribute("uv",new u(Dt,2))}copy(ft){return super.copy(ft),this.parameters=Object.assign({},ft.parameters),this}static fromJSON(ft){return new x(ft.radius,ft.widthSegments,ft.heightSegments,ft.phiStart,ft.phiLength,ft.thetaStart,ft.thetaLength)}}class M extends A{constructor(ft=1,mt=0.4,gt=12,_t=48,xt=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:ft,tube:mt,radialSegments:gt,tubularSegments:_t,arc:xt},gt=Math.floor(gt),_t=Math.floor(_t);let vt=[],yt=[],Mt=[],St=[],bt=new e,Et=new e,Tt=new e;for(let At=0;At<=gt;At++)for(let Ct=0;Ct<=_t;Ct++){let Lt=Ct/_t*xt,Dt=At/gt*Math.PI*2;Et.x=(ft+mt*Math.cos(Dt))*Math.cos(Lt),Et.y=(ft+mt*Math.cos(Dt))*Math.sin(Lt),Et.z=mt*Math.sin(Dt),yt.push(Et.x,Et.y,Et.z),bt.x=ft*Math.cos(Lt),bt.y=ft*Math.sin(Lt),Tt.subVectors(Et,bt).normalize(),Mt.push(Tt.x,Tt.y,Tt.z),St.push(Ct/_t),St.push(At/gt)}for(let At=1;At<=gt;At++)for(let Ct=1;Ct<=_t;Ct++){let Lt=(_t+1)*At+Ct-1,Dt=(_t+1)*(At-1)+Ct-1,wt=(_t+1)*(At-1)+Ct,Rt=(_t+1)*At+Ct;vt.push(Lt,Dt,Rt),vt.push(Dt,wt,Rt)}this.setIndex(vt),this.setAttribute("position",new u(yt,3)),this.setAttribute("normal",new u(Mt,3)),this.setAttribute("uv",new u(St,2))}copy(ft){return super.copy(ft),this.parameters=Object.assign({},ft.parameters),this}static fromJSON(ft){return new M(ft.radius,ft.tube,ft.radialSegments,ft.tubularSegments,ft.arc)}}class p extends I{constructor(ft){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new n(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new n(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new i(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(ft)}copy(ft){return super.copy(ft),this.defines={STANDARD:""},this.color.copy(ft.color),this.roughness=ft.roughness,this.metalness=ft.metalness,this.map=ft.map,this.lightMap=ft.lightMap,this.lightMapIntensity=ft.lightMapIntensity,this.aoMap=ft.aoMap,this.aoMapIntensity=ft.aoMapIntensity,this.emissive.copy(ft.emissive),this.emissiveMap=ft.emissiveMap,this.emissiveIntensity=ft.emissiveIntensity,this.bumpMap=ft.bumpMap,this.bumpScale=ft.bumpScale,this.normalMap=ft.normalMap,this.normalMapType=ft.normalMapType,this.normalScale.copy(ft.normalScale),this.displacementMap=ft.displacementMap,this.displacementScale=ft.displacementScale,this.displacementBias=ft.displacementBias,this.roughnessMap=ft.roughnessMap,this.metalnessMap=ft.metalnessMap,this.alphaMap=ft.alphaMap,this.envMap=ft.envMap,this.envMapRotation.copy(ft.envMapRotation),this.envMapIntensity=ft.envMapIntensity,this.wireframe=ft.wireframe,this.wireframeLinewidth=ft.wireframeLinewidth,this.wireframeLinecap=ft.wireframeLinecap,this.wireframeLinejoin=ft.wireframeLinejoin,this.flatShading=ft.flatShading,this.fog=ft.fog,this}}class P extends p{constructor(ft){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new i(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Kn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(mt){this.ior=(1+0.4*mt)/(1-0.4*mt)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new n(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new n(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new n(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(ft)}get anisotropy(){return this._anisotropy}set anisotropy(ft){if(this._anisotropy>0!==ft>0)this.version++;this._anisotropy=ft}get clearcoat(){return this._clearcoat}set clearcoat(ft){if(this._clearcoat>0!==ft>0)this.version++;this._clearcoat=ft}get iridescence(){return this._iridescence}set iridescence(ft){if(this._iridescence>0!==ft>0)this.version++;this._iridescence=ft}get dispersion(){return this._dispersion}set dispersion(ft){if(this._dispersion>0!==ft>0)this.version++;this._dispersion=ft}get sheen(){return this._sheen}set sheen(ft){if(this._sheen>0!==ft>0)this.version++;this._sheen=ft}get transmission(){return this._transmission}set transmission(ft){if(this._transmission>0!==ft>0)this.version++;this._transmission=ft}copy(ft){return super.copy(ft),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=ft.anisotropy,this.anisotropyRotation=ft.anisotropyRotation,this.anisotropyMap=ft.anisotropyMap,this.clearcoat=ft.clearcoat,this.clearcoatMap=ft.clearcoatMap,this.clearcoatRoughness=ft.clearcoatRoughness,this.clearcoatRoughnessMap=ft.clearcoatRoughnessMap,this.clearcoatNormalMap=ft.clearcoatNormalMap,this.clearcoatNormalScale.copy(ft.clearcoatNormalScale),this.dispersion=ft.dispersion,this.ior=ft.ior,this.iridescence=ft.iridescence,this.iridescenceMap=ft.iridescenceMap,this.iridescenceIOR=ft.iridescenceIOR,this.iridescenceThicknessRange=[...ft.iridescenceThicknessRange],this.iridescenceThicknessMap=ft.iridescenceThicknessMap,this.sheen=ft.sheen,this.sheenColor.copy(ft.sheenColor),this.sheenColorMap=ft.sheenColorMap,this.sheenRoughness=ft.sheenRoughness,this.sheenRoughnessMap=ft.sheenRoughnessMap,this.transmission=ft.transmission,this.transmissionMap=ft.transmissionMap,this.thickness=ft.thickness,this.thicknessMap=ft.thicknessMap,this.attenuationDistance=ft.attenuationDistance,this.attenuationColor.copy(ft.attenuationColor),this.specularIntensity=ft.specularIntensity,this.specularIntensityMap=ft.specularIntensityMap,this.specularColor.copy(ft.specularColor),this.specularColorMap=ft.specularColorMap,this}}class Zo extends I{constructor(ft){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(ft)}copy(ft){return super.copy(ft),this.depthPacking=ft.depthPacking,this.map=ft.map,this.alphaMap=ft.alphaMap,this.displacementMap=ft.displacementMap,this.displacementScale=ft.displacementScale,this.displacementBias=ft.displacementBias,this.wireframe=ft.wireframe,this.wireframeLinewidth=ft.wireframeLinewidth,this}}class Jo extends I{constructor(ft){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(ft)}copy(ft){return super.copy(ft),this.map=ft.map,this.alphaMap=ft.alphaMap,this.displacementMap=ft.displacementMap,this.displacementScale=ft.displacementScale,this.displacementBias=ft.displacementBias,this}}function la(ft,mt){if(!ft||ft.constructor===mt)return ft;if(typeof mt.BYTES_PER_ELEMENT==="number")return new mt(ft);return Array.prototype.slice.call(ft)}function zu(ft){return ArrayBuffer.isView(ft)&&!(ft instanceof DataView)}function ku(ft){function mt(xt,vt){return ft[xt]-ft[vt]}let gt=ft.length,_t=Array(gt);for(let xt=0;xt!==gt;++xt)_t[xt]=xt;return _t.sort(mt),_t}function jl(ft,mt,gt){let _t=ft.length,xt=new ft.constructor(_t);for(let vt=0,yt=0;yt!==_t;++vt){let Mt=gt[vt]*mt;for(let St=0;St!==mt;++St)xt[yt++]=ft[Mt+St]}return xt}function nh(ft,mt,gt,_t){let xt=1,vt=ft[0];while(vt!==void 0&&vt[_t]===void 0)vt=ft[xt++];if(vt===void 0)return;let yt=vt[_t];if(yt===void 0)return;if(Array.isArray(yt))do{if(yt=vt[_t],yt!==void 0)mt.push(vt.time),gt.push(...yt);vt=ft[xt++]}while(vt!==void 0);else if(yt.toArray!==void 0)do{if(yt=vt[_t],yt!==void 0)mt.push(vt.time),yt.toArray(gt,gt.length);vt=ft[xt++]}while(vt!==void 0);else do{if(yt=vt[_t],yt!==void 0)mt.push(vt.time),gt.push(yt);vt=ft[xt++]}while(vt!==void 0)}class te{constructor(ft,mt,gt,_t){this.parameterPositions=ft,this._cachedIndex=0,this.resultBuffer=_t!==void 0?_t:new mt.constructor(gt),this.sampleValues=mt,this.valueSize=gt,this.settings=null,this.DefaultSettings_={}}evaluate(ft){let mt=this.parameterPositions,gt=this._cachedIndex,_t=mt[gt],xt=mt[gt-1];n:{t:{let vt;e:{i:if(!(ft<_t)){for(let yt=gt+2;;){if(_t===void 0){if(ft<xt)break i;return gt=mt.length,this._cachedIndex=gt,this.copySampleValue_(gt-1)}if(gt===yt)break;if(xt=_t,_t=mt[++gt],ft<_t)break t}vt=mt.length;break e}if(!(ft>=xt)){let yt=mt[1];if(ft<yt)gt=2,xt=yt;for(let Mt=gt-2;;){if(xt===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(gt===Mt)break;if(_t=xt,xt=mt[--gt-1],ft>=xt)break t}vt=gt,gt=0;break e}break n}while(gt<vt){let yt=gt+vt>>>1;if(ft<mt[yt])vt=yt;else gt=yt+1}if(_t=mt[gt],xt=mt[gt-1],xt===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(_t===void 0)return gt=mt.length,this._cachedIndex=gt,this.copySampleValue_(gt-1)}this._cachedIndex=gt,this.intervalChanged_(gt,xt,_t)}return this.interpolate_(gt,xt,ft,_t)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(ft){let mt=this.resultBuffer,gt=this.sampleValues,_t=this.valueSize,xt=ft*_t;for(let vt=0;vt!==_t;++vt)mt[vt]=gt[xt+vt];return mt}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class $o extends te{constructor(ft,mt,gt,_t){super(ft,mt,gt,_t);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(ft,mt,gt){let _t=this.parameterPositions,xt=ft-2,vt=ft+1,yt=_t[xt],Mt=_t[vt];if(yt===void 0)switch(this.getSettings_().endingStart){case 2401:xt=ft,yt=2*mt-gt;break;case 2402:xt=_t.length-2,yt=mt+_t[xt]-_t[xt+1];break;default:xt=ft,yt=gt}if(Mt===void 0)switch(this.getSettings_().endingEnd){case 2401:vt=ft,Mt=2*gt-mt;break;case 2402:vt=1,Mt=gt+_t[1]-_t[0];break;default:vt=ft-1,Mt=mt}let St=(gt-mt)*0.5,bt=this.valueSize;this._weightPrev=St/(mt-yt),this._weightNext=St/(Mt-gt),this._offsetPrev=xt*bt,this._offsetNext=vt*bt}interpolate_(ft,mt,gt,_t){let xt=this.resultBuffer,vt=this.sampleValues,yt=this.valueSize,Mt=ft*yt,St=Mt-yt,bt=this._offsetPrev,Et=this._offsetNext,Tt=this._weightPrev,At=this._weightNext,Ct=(gt-mt)/(_t-mt),Lt=Ct*Ct,Dt=Lt*Ct,wt=-Tt*Dt+2*Tt*Lt-Tt*Ct,Rt=(1+Tt)*Dt+(-1.5-2*Tt)*Lt+(-0.5+Tt)*Ct+1,Ht=(-1-At)*Dt+(1.5+At)*Lt+0.5*Ct,Ut=At*Dt-At*Lt;for(let Bt=0;Bt!==yt;++Bt)xt[Bt]=wt*vt[bt+Bt]+Rt*vt[St+Bt]+Ht*vt[Mt+Bt]+Ut*vt[Et+Bt];return xt}}class Ko extends te{constructor(ft,mt,gt,_t){super(ft,mt,gt,_t)}interpolate_(ft,mt,gt,_t){let xt=this.resultBuffer,vt=this.sampleValues,yt=this.valueSize,Mt=ft*yt,St=Mt-yt,bt=(gt-mt)/(_t-mt),Et=1-bt;for(let Tt=0;Tt!==yt;++Tt)xt[Tt]=vt[St+Tt]*Et+vt[Mt+Tt]*bt;return xt}}class Qo extends te{constructor(ft,mt,gt,_t){super(ft,mt,gt,_t)}interpolate_(ft){return this.copySampleValue_(ft-1)}}class Fi{constructor(ft,mt,gt,_t){if(ft===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(mt===void 0||mt.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+ft);this.name=ft,this.times=la(mt,this.TimeBufferType),this.values=la(gt,this.ValueBufferType),this.setInterpolation(_t||this.DefaultInterpolation)}static toJSON(ft){let mt=ft.constructor,gt;if(mt.toJSON!==this.toJSON)gt=mt.toJSON(ft);else{gt={name:ft.name,times:la(ft.times,Array),values:la(ft.values,Array)};let _t=ft.getInterpolation();if(_t!==ft.DefaultInterpolation)gt.interpolation=_t}return gt.type=ft.ValueTypeName,gt}InterpolantFactoryMethodDiscrete(ft){return new Qo(this.times,this.values,this.getValueSize(),ft)}InterpolantFactoryMethodLinear(ft){return new Ko(this.times,this.values,this.getValueSize(),ft)}InterpolantFactoryMethodSmooth(ft){return new $o(this.times,this.values,this.getValueSize(),ft)}setInterpolation(ft){let mt;switch(ft){case 2300:mt=this.InterpolantFactoryMethodDiscrete;break;case 2301:mt=this.InterpolantFactoryMethodLinear;break;case 2302:mt=this.InterpolantFactoryMethodSmooth;break}if(mt===void 0){let gt="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(ft!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(gt);return console.warn("THREE.KeyframeTrack:",gt),this}return this.createInterpolant=mt,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(ft){if(ft!==0){let mt=this.times;for(let gt=0,_t=mt.length;gt!==_t;++gt)mt[gt]+=ft}return this}scale(ft){if(ft!==1){let mt=this.times;for(let gt=0,_t=mt.length;gt!==_t;++gt)mt[gt]*=ft}return this}trim(ft,mt){let gt=this.times,_t=gt.length,xt=0,vt=_t-1;while(xt!==_t&&gt[xt]<ft)++xt;while(vt!==-1&&gt[vt]>mt)--vt;if(++vt,xt!==0||vt!==_t){if(xt>=vt)vt=Math.max(vt,1),xt=vt-1;let yt=this.getValueSize();this.times=gt.slice(xt,vt),this.values=this.values.slice(xt*yt,vt*yt)}return this}validate(){let ft=!0,mt=this.getValueSize();if(mt-Math.floor(mt)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),ft=!1;let gt=this.times,_t=this.values,xt=gt.length;if(xt===0)console.error("THREE.KeyframeTrack: Track is empty.",this),ft=!1;let vt=null;for(let yt=0;yt!==xt;yt++){let Mt=gt[yt];if(typeof Mt==="number"&&isNaN(Mt)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,yt,Mt),ft=!1;break}if(vt!==null&&vt>Mt){console.error("THREE.KeyframeTrack: Out of order keys.",this,yt,Mt,vt),ft=!1;break}vt=Mt}if(_t!==void 0){if(zu(_t))for(let yt=0,Mt=_t.length;yt!==Mt;++yt){let St=_t[yt];if(isNaN(St)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,yt,St),ft=!1;break}}}return ft}optimize(){let ft=this.times.slice(),mt=this.values.slice(),gt=this.getValueSize(),_t=this.getInterpolation()===2302,xt=ft.length-1,vt=1;for(let yt=1;yt<xt;++yt){let Mt=!1,St=ft[yt],bt=ft[yt+1];if(St!==bt&&(yt!==1||St!==ft[0]))if(!_t){let Et=yt*gt,Tt=Et-gt,At=Et+gt;for(let Ct=0;Ct!==gt;++Ct){let Lt=mt[Et+Ct];if(Lt!==mt[Tt+Ct]||Lt!==mt[At+Ct]){Mt=!0;break}}}else Mt=!0;if(Mt){if(yt!==vt){ft[vt]=ft[yt];let Et=yt*gt,Tt=vt*gt;for(let At=0;At!==gt;++At)mt[Tt+At]=mt[Et+At]}++vt}}if(xt>0){ft[vt]=ft[xt];for(let yt=xt*gt,Mt=vt*gt,St=0;St!==gt;++St)mt[Mt+St]=mt[yt+St];++vt}if(vt!==ft.length)this.times=ft.slice(0,vt),this.values=mt.slice(0,vt*gt);else this.times=ft,this.values=mt;return this}clone(){let ft=this.times.slice(),mt=this.values.slice(),_t=new this.constructor(this.name,ft,mt);return _t.createInterpolant=this.createInterpolant,_t}}Fi.prototype.ValueTypeName="";Fi.prototype.TimeBufferType=Float32Array;Fi.prototype.ValueBufferType=Float32Array;Fi.prototype.DefaultInterpolation=2301;class _s extends Fi{constructor(ft,mt,gt){super(ft,mt,gt)}}_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=2300;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;class wa extends Fi{constructor(ft,mt,gt,_t){super(ft,mt,gt,_t)}}wa.prototype.ValueTypeName="color";class z extends Fi{constructor(ft,mt,gt,_t){super(ft,mt,gt,_t)}}z.prototype.ValueTypeName="number";class jo extends te{constructor(ft,mt,gt,_t){super(ft,mt,gt,_t)}interpolate_(ft,mt,gt,_t){let xt=this.resultBuffer,vt=this.sampleValues,yt=this.valueSize,Mt=(gt-mt)/(_t-mt),St=ft*yt;for(let bt=St+yt;St!==bt;St+=4)F.slerpFlat(xt,0,vt,St-yt,vt,St,Mt);return xt}}class V extends Fi{constructor(ft,mt,gt,_t){super(ft,mt,gt,_t)}InterpolantFactoryMethodLinear(ft){return new jo(this.times,this.values,this.getValueSize(),ft)}}V.prototype.ValueTypeName="quaternion";V.prototype.InterpolantFactoryMethodSmooth=void 0;class xs extends Fi{constructor(ft,mt,gt){super(ft,mt,gt)}}xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=2300;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;class W extends Fi{constructor(ft,mt,gt,_t){super(ft,mt,gt,_t)}}W.prototype.ValueTypeName="vector";class st{constructor(ft="",mt=-1,gt=[],_t=2500){if(this.name=ft,this.tracks=gt,this.duration=mt,this.blendMode=_t,this.uuid=Wi(),this.userData={},this.duration<0)this.resetDuration()}static parse(ft){let mt=[],gt=ft.tracks,_t=1/(ft.fps||1);for(let vt=0,yt=gt.length;vt!==yt;++vt)mt.push(Gu(gt[vt]).scale(_t));let xt=new this(ft.name,ft.duration,mt,ft.blendMode);return xt.uuid=ft.uuid,xt.userData=JSON.parse(ft.userData||"{}"),xt}static toJSON(ft){let mt=[],gt=ft.tracks,_t={name:ft.name,duration:ft.duration,tracks:mt,uuid:ft.uuid,blendMode:ft.blendMode,userData:JSON.stringify(ft.userData)};for(let xt=0,vt=gt.length;xt!==vt;++xt)mt.push(Fi.toJSON(gt[xt]));return _t}static CreateFromMorphTargetSequence(ft,mt,gt,_t){let xt=mt.length,vt=[];for(let yt=0;yt<xt;yt++){let Mt=[],St=[];Mt.push((yt+xt-1)%xt,yt,(yt+1)%xt),St.push(0,1,0);let bt=ku(Mt);if(Mt=jl(Mt,1,bt),St=jl(St,1,bt),!_t&&Mt[0]===0)Mt.push(xt),St.push(St[0]);vt.push(new z(".morphTargetInfluences["+mt[yt].name+"]",Mt,St).scale(1/gt))}return new this(ft,-1,vt)}static findByName(ft,mt){let gt=ft;if(!Array.isArray(ft)){let _t=ft;gt=_t.geometry&&_t.geometry.animations||_t.animations}for(let _t=0;_t<gt.length;_t++)if(gt[_t].name===mt)return gt[_t];return null}static CreateClipsFromMorphTargetSequences(ft,mt,gt){let _t={},xt=/^([\w-]*?)([\d]+)$/;for(let yt=0,Mt=ft.length;yt<Mt;yt++){let St=ft[yt],bt=St.name.match(xt);if(bt&&bt.length>1){let Et=bt[1],Tt=_t[Et];if(!Tt)_t[Et]=Tt=[];Tt.push(St)}}let vt=[];for(let yt in _t)vt.push(this.CreateFromMorphTargetSequence(yt,_t[yt],mt,gt));return vt}static parseAnimation(ft,mt){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!ft)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let gt=function(Et,Tt,At,Ct,Lt){if(At.length!==0){let Dt=[],wt=[];if(nh(At,Dt,wt,Ct),Dt.length!==0)Lt.push(new Et(Tt,Dt,wt))}},_t=[],xt=ft.name||"default",vt=ft.fps||30,yt=ft.blendMode,Mt=ft.length||-1,St=ft.hierarchy||[];for(let Et=0;Et<St.length;Et++){let Tt=St[Et].keys;if(!Tt||Tt.length===0)continue;if(Tt[0].morphTargets){let At={},Ct;for(Ct=0;Ct<Tt.length;Ct++)if(Tt[Ct].morphTargets)for(let Lt=0;Lt<Tt[Ct].morphTargets.length;Lt++)At[Tt[Ct].morphTargets[Lt]]=-1;for(let Lt in At){let Dt=[],wt=[];for(let Rt=0;Rt!==Tt[Ct].morphTargets.length;++Rt){let Ht=Tt[Ct];Dt.push(Ht.time),wt.push(Ht.morphTarget===Lt?1:0)}_t.push(new z(".morphTargetInfluence["+Lt+"]",Dt,wt))}Mt=At.length*vt}else{let At=".bones["+mt[Et].name+"]";gt(W,At+".position",Tt,"pos",_t),gt(V,At+".quaternion",Tt,"rot",_t),gt(W,At+".scale",Tt,"scl",_t)}}if(_t.length===0)return null;return new this(xt,Mt,_t,yt)}resetDuration(){let ft=this.tracks,mt=0;for(let gt=0,_t=ft.length;gt!==_t;++gt){let xt=this.tracks[gt];mt=Math.max(mt,xt.times[xt.times.length-1])}return this.duration=mt,this}trim(){for(let ft=0;ft<this.tracks.length;ft++)this.tracks[ft].trim(0,this.duration);return this}validate(){let ft=!0;for(let mt=0;mt<this.tracks.length;mt++)ft=ft&&this.tracks[mt].validate();return ft}optimize(){for(let ft=0;ft<this.tracks.length;ft++)this.tracks[ft].optimize();return this}clone(){let ft=[];for(let gt=0;gt<this.tracks.length;gt++)ft.push(this.tracks[gt].clone());let mt=new this.constructor(this.name,this.duration,ft,this.blendMode);return mt.userData=JSON.parse(JSON.stringify(this.userData)),mt}toJSON(){return this.constructor.toJSON(this)}}function Hu(ft){switch(ft.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return z;case"vector":case"vector2":case"vector3":case"vector4":return W;case"color":return wa;case"quaternion":return V;case"bool":case"boolean":return _s;case"string":return xs}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+ft)}function Gu(ft){if(ft.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let mt=Hu(ft.type);if(ft.times===void 0){let gt=[],_t=[];nh(ft.keys,gt,_t,"value"),ft.times=gt,ft.values=_t}if(mt.parse!==void 0)return mt.parse(ft);else return new mt(ft.name,ft.times,ft.values,ft.interpolation)}var Zi={enabled:!1,files:{},add:function(ft,mt){if(this.enabled===!1)return;this.files[ft]=mt},get:function(ft){if(this.enabled===!1)return;return this.files[ft]},remove:function(ft){delete this.files[ft]},clear:function(){this.files={}}};class tl{constructor(ft,mt,gt){let _t=this,xt=!1,vt=0,yt=0,Mt=void 0,St=[];this.onStart=void 0,this.onLoad=ft,this.onProgress=mt,this.onError=gt,this.abortController=new AbortController,this.itemStart=function(bt){if(yt++,xt===!1){if(_t.onStart!==void 0)_t.onStart(bt,vt,yt)}xt=!0},this.itemEnd=function(bt){if(vt++,_t.onProgress!==void 0)_t.onProgress(bt,vt,yt);if(vt===yt){if(xt=!1,_t.onLoad!==void 0)_t.onLoad()}},this.itemError=function(bt){if(_t.onError!==void 0)_t.onError(bt)},this.resolveURL=function(bt){if(Mt)return Mt(bt);return bt},this.setURLModifier=function(bt){return Mt=bt,this},this.addHandler=function(bt,Et){return St.push(bt,Et),this},this.removeHandler=function(bt){let Et=St.indexOf(bt);if(Et!==-1)St.splice(Et,2);return this},this.getHandler=function(bt){for(let Et=0,Tt=St.length;Et<Tt;Et+=2){let At=St[Et],Ct=St[Et+1];if(At.global)At.lastIndex=0;if(At.test(bt))return Ct}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}var ih=new tl;class L{constructor(ft){this.manager=ft!==void 0?ft:ih,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(ft,mt){let gt=this;return new Promise(function(_t,xt){gt.load(ft,_t,mt,xt)})}parse(){}setCrossOrigin(ft){return this.crossOrigin=ft,this}setWithCredentials(ft){return this.withCredentials=ft,this}setPath(ft){return this.path=ft,this}setResourcePath(ft){return this.resourcePath=ft,this}setRequestHeader(ft){return this.requestHeader=ft,this}abort(){return this}}L.DEFAULT_MATERIAL_NAME="__DEFAULT";var is={};class sh extends Error{constructor(ft,mt){super(ft);this.response=mt}}class N extends L{constructor(ft){super(ft);this.mimeType="",this.responseType="",this._abortController=new AbortController}load(ft,mt,gt,_t){if(ft===void 0)ft="";if(this.path!==void 0)ft=this.path+ft;ft=this.manager.resolveURL(ft);let xt=Zi.get(`file:${ft}`);if(xt!==void 0)return this.manager.itemStart(ft),setTimeout(()=>{if(mt)mt(xt);this.manager.itemEnd(ft)},0),xt;if(is[ft]!==void 0){is[ft].push({onLoad:mt,onProgress:gt,onError:_t});return}is[ft]=[],is[ft].push({onLoad:mt,onProgress:gt,onError:_t});let vt=new Request(ft,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),yt=this.mimeType,Mt=this.responseType;fetch(vt).then((St)=>{if(St.status===200||St.status===0){if(St.status===0)console.warn("THREE.FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||St.body===void 0||St.body.getReader===void 0)return St;let bt=is[ft],Et=St.body.getReader(),Tt=St.headers.get("X-File-Size")||St.headers.get("Content-Length"),At=Tt?parseInt(Tt):0,Ct=At!==0,Lt=0,Dt=new ReadableStream({start(wt){Rt();function Rt(){Et.read().then(({done:Ht,value:Ut})=>{if(Ht)wt.close();else{Lt+=Ut.byteLength;let Bt=new ProgressEvent("progress",{lengthComputable:Ct,loaded:Lt,total:At});for(let Xt=0,kt=bt.length;Xt<kt;Xt++){let Wt=bt[Xt];if(Wt.onProgress)Wt.onProgress(Bt)}wt.enqueue(Ut),Rt()}},(Ht)=>{wt.error(Ht)})}}});return new Response(Dt)}else throw new sh(`fetch for "${St.url}" responded with ${St.status}: ${St.statusText}`,St)}).then((St)=>{switch(Mt){case"arraybuffer":return St.arrayBuffer();case"blob":return St.blob();case"document":return St.text().then((bt)=>new DOMParser().parseFromString(bt,yt));case"json":return St.json();default:if(yt==="")return St.text();else{let Et=/charset="?([^;"\s]*)"?/i.exec(yt),Tt=Et&&Et[1]?Et[1].toLowerCase():void 0,At=new TextDecoder(Tt);return St.arrayBuffer().then((Ct)=>At.decode(Ct))}}}).then((St)=>{Zi.add(`file:${ft}`,St);let bt=is[ft];delete is[ft];for(let Et=0,Tt=bt.length;Et<Tt;Et++){let At=bt[Et];if(At.onLoad)At.onLoad(St)}}).catch((St)=>{let bt=is[ft];if(bt===void 0)throw this.manager.itemError(ft),St;delete is[ft];for(let Et=0,Tt=bt.length;Et<Tt;Et++){let At=bt[Et];if(At.onError)At.onError(St)}this.manager.itemError(ft)}).finally(()=>{this.manager.itemEnd(ft)}),this.manager.itemStart(ft)}setResponseType(ft){return this.responseType=ft,this}setMimeType(ft){return this.mimeType=ft,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var Qs=new WeakMap;class el extends L{constructor(ft){super(ft)}load(ft,mt,gt,_t){if(this.path!==void 0)ft=this.path+ft;ft=this.manager.resolveURL(ft);let xt=this,vt=Zi.get(`image:${ft}`);if(vt!==void 0){if(vt.complete===!0)xt.manager.itemStart(ft),setTimeout(function(){if(mt)mt(vt);xt.manager.itemEnd(ft)},0);else{let Et=Qs.get(vt);if(Et===void 0)Et=[],Qs.set(vt,Et);Et.push({onLoad:mt,onError:_t})}return vt}let yt=tr("img");function Mt(){if(bt(),mt)mt(this);let Et=Qs.get(this)||[];for(let Tt=0;Tt<Et.length;Tt++){let At=Et[Tt];if(At.onLoad)At.onLoad(this)}Qs.delete(this),xt.manager.itemEnd(ft)}function St(Et){if(bt(),_t)_t(Et);Zi.remove(`image:${ft}`);let Tt=Qs.get(this)||[];for(let At=0;At<Tt.length;At++){let Ct=Tt[At];if(Ct.onError)Ct.onError(Et)}Qs.delete(this),xt.manager.itemError(ft),xt.manager.itemEnd(ft)}function bt(){yt.removeEventListener("load",Mt,!1),yt.removeEventListener("error",St,!1)}if(yt.addEventListener("load",Mt,!1),yt.addEventListener("error",St,!1),ft.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)yt.crossOrigin=this.crossOrigin}return Zi.add(`image:${ft}`,yt),xt.manager.itemStart(ft),yt.src=ft,yt}}class rt extends L{constructor(ft){super(ft)}load(ft,mt,gt,_t){let xt=this,vt=new pe,yt=new N(this.manager);return yt.setResponseType("arraybuffer"),yt.setRequestHeader(this.requestHeader),yt.setPath(this.path),yt.setWithCredentials(xt.withCredentials),yt.load(ft,function(Mt){let St;try{St=xt.parse(Mt)}catch(bt){if(_t!==void 0)_t(bt);else{console.error(bt);return}}if(St.image!==void 0)vt.image=St.image;else if(St.data!==void 0)vt.image.width=St.width,vt.image.height=St.height,vt.image.data=St.data;if(vt.wrapS=St.wrapS!==void 0?St.wrapS:1001,vt.wrapT=St.wrapT!==void 0?St.wrapT:1001,vt.magFilter=St.magFilter!==void 0?St.magFilter:1006,vt.minFilter=St.minFilter!==void 0?St.minFilter:1006,vt.anisotropy=St.anisotropy!==void 0?St.anisotropy:1,St.colorSpace!==void 0)vt.colorSpace=St.colorSpace;if(St.flipY!==void 0)vt.flipY=St.flipY;if(St.format!==void 0)vt.format=St.format;if(St.type!==void 0)vt.type=St.type;if(St.mipmaps!==void 0)vt.mipmaps=St.mipmaps,vt.minFilter=1008;if(St.mipmapCount===1)vt.minFilter=1006;if(St.generateMipmaps!==void 0)vt.generateMipmaps=St.generateMipmaps;if(vt.needsUpdate=!0,mt)mt(vt,St)},gt,_t),vt}}class ge extends L{constructor(ft){super(ft)}load(ft,mt,gt,_t){let xt=new m,vt=new el(this.manager);return vt.setCrossOrigin(this.crossOrigin),vt.setPath(this.path),vt.load(ft,function(yt){if(xt.image=yt,xt.needsUpdate=!0,mt!==void 0)mt(xt)},gt,_t),xt}}class Cs extends h{constructor(ft,mt=1){super();this.isLight=!0,this.type="Light",this.color=new n(ft),this.intensity=mt}dispose(){}copy(ft,mt){return super.copy(ft,mt),this.color.copy(ft.color),this.intensity=ft.intensity,this}toJSON(ft){let mt=super.toJSON(ft);if(mt.object.color=this.color.getHex(),mt.object.intensity=this.intensity,this.groundColor!==void 0)mt.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)mt.object.distance=this.distance;if(this.angle!==void 0)mt.object.angle=this.angle;if(this.decay!==void 0)mt.object.decay=this.decay;if(this.penumbra!==void 0)mt.object.penumbra=this.penumbra;if(this.shadow!==void 0)mt.object.shadow=this.shadow.toJSON();if(this.target!==void 0)mt.object.target=this.target.uuid;return mt}}class ot extends Cs{constructor(ft,mt,gt){super(ft,gt);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(h.DEFAULT_UP),this.updateMatrix(),this.groundColor=new n(mt)}copy(ft,mt){return super.copy(ft,mt),this.groundColor.copy(ft.groundColor),this}}var ao=new s,tc=new e,ec=new e;class Ra{constructor(ft){this.camera=ft,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new i(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new s,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pr,this._frameExtents=new i(1,1),this._viewportCount=1,this._viewports=[new ni(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(ft){let mt=this.camera,gt=this.matrix;if(tc.setFromMatrixPosition(ft.matrixWorld),mt.position.copy(tc),ec.setFromMatrixPosition(ft.target.matrixWorld),mt.lookAt(ec),mt.updateMatrixWorld(),ao.multiplyMatrices(mt.projectionMatrix,mt.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ao,mt.coordinateSystem,mt.reversedDepth),mt.reversedDepth)gt.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,1,0,0,0,0,1);else gt.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1);gt.multiply(ao)}getViewport(ft){return this._viewports[ft]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(ft){return this.camera=ft.camera.clone(),this.intensity=ft.intensity,this.bias=ft.bias,this.radius=ft.radius,this.autoUpdate=ft.autoUpdate,this.needsUpdate=ft.needsUpdate,this.normalBias=ft.normalBias,this.blurSamples=ft.blurSamples,this.mapSize.copy(ft.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let ft={};if(this.intensity!==1)ft.intensity=this.intensity;if(this.bias!==0)ft.bias=this.bias;if(this.normalBias!==0)ft.normalBias=this.normalBias;if(this.radius!==1)ft.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)ft.mapSize=this.mapSize.toArray();return ft.camera=this.camera.toJSON(!1).object,delete ft.camera.matrix,ft}}class rh extends Ra{constructor(){super(new v(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(ft){let mt=this.camera,gt=Ts*2*ft.angle*this.focus,_t=this.mapSize.width/this.mapSize.height*this.aspect,xt=ft.distance||mt.far;if(gt!==mt.fov||_t!==mt.aspect||xt!==mt.far)mt.fov=gt,mt.aspect=_t,mt.far=xt,mt.updateProjectionMatrix();super.updateMatrices(ft)}copy(ft){return super.copy(ft),this.focus=ft.focus,this}}class at extends Cs{constructor(ft,mt,gt=0,_t=Math.PI/3,xt=0,vt=2){super(ft,mt);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(h.DEFAULT_UP),this.updateMatrix(),this.target=new h,this.distance=gt,this.angle=_t,this.penumbra=xt,this.decay=vt,this.map=null,this.shadow=new rh}get power(){return this.intensity*Math.PI}set power(ft){this.intensity=ft/Math.PI}dispose(){this.shadow.dispose()}copy(ft,mt){return super.copy(ft,mt),this.distance=ft.distance,this.angle=ft.angle,this.penumbra=ft.penumbra,this.decay=ft.decay,this.target=ft.target.clone(),this.shadow=ft.shadow.clone(),this}}var nc=new s,yr=new e,oo=new e;class ah extends Ra{constructor(){super(new v(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new i(4,2),this._viewportCount=6,this._viewports=[new ni(2,1,1,1),new ni(0,1,1,1),new ni(3,1,1,1),new ni(1,1,1,1),new ni(3,0,1,1),new ni(1,0,1,1)],this._cubeDirections=[new e(1,0,0),new e(-1,0,0),new e(0,0,1),new e(0,0,-1),new e(0,1,0),new e(0,-1,0)],this._cubeUps=[new e(0,1,0),new e(0,1,0),new e(0,1,0),new e(0,1,0),new e(0,0,1),new e(0,0,-1)]}updateMatrices(ft,mt=0){let gt=this.camera,_t=this.matrix,xt=ft.distance||gt.far;if(xt!==gt.far)gt.far=xt,gt.updateProjectionMatrix();yr.setFromMatrixPosition(ft.matrixWorld),gt.position.copy(yr),oo.copy(gt.position),oo.add(this._cubeDirections[mt]),gt.up.copy(this._cubeUps[mt]),gt.lookAt(oo),gt.updateMatrixWorld(),_t.makeTranslation(-yr.x,-yr.y,-yr.z),nc.multiplyMatrices(gt.projectionMatrix,gt.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nc,gt.coordinateSystem,gt.reversedDepth)}}class ne extends Cs{constructor(ft,mt,gt=0,_t=2){super(ft,mt);this.isPointLight=!0,this.type="PointLight",this.distance=gt,this.decay=_t,this.shadow=new ah}get power(){return this.intensity*4*Math.PI}set power(ft){this.intensity=ft/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(ft,mt){return super.copy(ft,mt),this.distance=ft.distance,this.decay=ft.decay,this.shadow=ft.shadow.clone(),this}}class Ie extends ba{constructor(ft=-1,mt=1,gt=1,_t=-1,xt=0.1,vt=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=ft,this.right=mt,this.top=gt,this.bottom=_t,this.near=xt,this.far=vt,this.updateProjectionMatrix()}copy(ft,mt){return super.copy(ft,mt),this.left=ft.left,this.right=ft.right,this.top=ft.top,this.bottom=ft.bottom,this.near=ft.near,this.far=ft.far,this.zoom=ft.zoom,this.view=ft.view===null?null:Object.assign({},ft.view),this}setViewOffset(ft,mt,gt,_t,xt,vt){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=ft,this.view.fullHeight=mt,this.view.offsetX=gt,this.view.offsetY=_t,this.view.width=xt,this.view.height=vt,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let ft=(this.right-this.left)/(2*this.zoom),mt=(this.top-this.bottom)/(2*this.zoom),gt=(this.right+this.left)/2,_t=(this.top+this.bottom)/2,xt=gt-ft,vt=gt+ft,yt=_t+mt,Mt=_t-mt;if(this.view!==null&&this.view.enabled){let St=(this.right-this.left)/this.view.fullWidth/this.zoom,bt=(this.top-this.bottom)/this.view.fullHeight/this.zoom;xt+=St*this.view.offsetX,vt=xt+St*this.view.width,yt-=bt*this.view.offsetY,Mt=yt-bt*this.view.height}this.projectionMatrix.makeOrthographic(xt,vt,yt,Mt,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(ft){let mt=super.toJSON(ft);if(mt.object.zoom=this.zoom,mt.object.left=this.left,mt.object.right=this.right,mt.object.top=this.top,mt.object.bottom=this.bottom,mt.object.near=this.near,mt.object.far=this.far,this.view!==null)mt.object.view=Object.assign({},this.view);return mt}}class oh extends Ra{constructor(){super(new Ie(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class q extends Cs{constructor(ft,mt){super(ft,mt);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(h.DEFAULT_UP),this.updateMatrix(),this.target=new h,this.shadow=new oh}dispose(){this.shadow.dispose()}copy(ft){return super.copy(ft),this.target=ft.target.clone(),this.shadow=ft.shadow.clone(),this}}class lt extends Cs{constructor(ft,mt){super(ft,mt);this.isAmbientLight=!0,this.type="AmbientLight"}}class ie{static extractUrlBase(ft){let mt=ft.lastIndexOf("/");if(mt===-1)return"./";return ft.slice(0,mt+1)}static resolveURL(ft,mt){if(typeof ft!=="string"||ft==="")return"";if(/^https?:\/\//i.test(mt)&&/^\//.test(ft))mt=mt.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(ft))return ft;if(/^data:.*,.*$/i.test(ft))return ft;if(/^blob:.*$/i.test(ft))return ft;return mt+ft}}var lo=new WeakMap;class ct extends L{constructor(ft){super(ft);if(this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")console.warn("THREE.ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(ft){return this.options=ft,this}load(ft,mt,gt,_t){if(ft===void 0)ft="";if(this.path!==void 0)ft=this.path+ft;ft=this.manager.resolveURL(ft);let xt=this,vt=Zi.get(`image-bitmap:${ft}`);if(vt!==void 0){if(xt.manager.itemStart(ft),vt.then){vt.then((St)=>{if(lo.has(vt)===!0){if(_t)_t(lo.get(vt));xt.manager.itemError(ft),xt.manager.itemEnd(ft)}else{if(mt)mt(St);return xt.manager.itemEnd(ft),St}});return}return setTimeout(function(){if(mt)mt(vt);xt.manager.itemEnd(ft)},0),vt}let yt={};yt.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",yt.headers=this.requestHeader,yt.signal=typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let Mt=fetch(ft,yt).then(function(St){return St.blob()}).then(function(St){return createImageBitmap(St,Object.assign(xt.options,{colorSpaceConversion:"none"}))}).then(function(St){if(Zi.add(`image-bitmap:${ft}`,St),mt)mt(St);return xt.manager.itemEnd(ft),St}).catch(function(St){if(_t)_t(St);lo.set(Mt,St),Zi.remove(`image-bitmap:${ft}`),xt.manager.itemError(ft),xt.manager.itemEnd(ft)});Zi.add(`image-bitmap:${ft}`,Mt),xt.manager.itemStart(ft)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class nl extends v{constructor(ft=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=ft}}var il="\\[\\]\\.:\\/",Vu=new RegExp("["+il+"]","g"),sl="[^"+il+"]",Wu="[^"+il.replace("\\.","")+"]",Xu=/((?:WC+[\/:])*)/.source.replace("WC",sl),qu=/(WCOD+)?/.source.replace("WCOD",Wu),Yu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sl),Zu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sl),Ju=new RegExp("^"+Xu+qu+Yu+Zu+"$"),$u=["material","materials","bones","map"];class lh{constructor(ft,mt,gt){let _t=gt||c.parseTrackName(mt);this._targetGroup=ft,this._bindings=ft.subscribe_(mt,_t)}getValue(ft,mt){this.bind();let gt=this._targetGroup.nCachedObjects_,_t=this._bindings[gt];if(_t!==void 0)_t.getValue(ft,mt)}setValue(ft,mt){let gt=this._bindings;for(let _t=this._targetGroup.nCachedObjects_,xt=gt.length;_t!==xt;++_t)gt[_t].setValue(ft,mt)}bind(){let ft=this._bindings;for(let mt=this._targetGroup.nCachedObjects_,gt=ft.length;mt!==gt;++mt)ft[mt].bind()}unbind(){let ft=this._bindings;for(let mt=this._targetGroup.nCachedObjects_,gt=ft.length;mt!==gt;++mt)ft[mt].unbind()}}class c{constructor(ft,mt,gt){this.path=mt,this.parsedPath=gt||c.parseTrackName(mt),this.node=c.findNode(ft,this.parsedPath.nodeName),this.rootNode=ft,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(ft,mt,gt){if(!(ft&&ft.isAnimationObjectGroup))return new c(ft,mt,gt);else return new c.Composite(ft,mt,gt)}static sanitizeNodeName(ft){return ft.replace(/\s/g,"_").replace(Vu,"")}static parseTrackName(ft){let mt=Ju.exec(ft);if(mt===null)throw Error("PropertyBinding: Cannot parse trackName: "+ft);let gt={nodeName:mt[2],objectName:mt[3],objectIndex:mt[4],propertyName:mt[5],propertyIndex:mt[6]},_t=gt.nodeName&&gt.nodeName.lastIndexOf(".");if(_t!==void 0&&_t!==-1){let xt=gt.nodeName.substring(_t+1);if($u.indexOf(xt)!==-1)gt.nodeName=gt.nodeName.substring(0,_t),gt.objectName=xt}if(gt.propertyName===null||gt.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+ft);return gt}static findNode(ft,mt){if(mt===void 0||mt===""||mt==="."||mt===-1||mt===ft.name||mt===ft.uuid)return ft;if(ft.skeleton){let gt=ft.skeleton.getBoneByName(mt);if(gt!==void 0)return gt}if(ft.children){let gt=function(xt){for(let vt=0;vt<xt.length;vt++){let yt=xt[vt];if(yt.name===mt||yt.uuid===mt)return yt;let Mt=gt(yt.children);if(Mt)return Mt}return null},_t=gt(ft.children);if(_t)return _t}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(ft,mt){ft[mt]=this.targetObject[this.propertyName]}_getValue_array(ft,mt){let gt=this.resolvedProperty;for(let _t=0,xt=gt.length;_t!==xt;++_t)ft[mt++]=gt[_t]}_getValue_arrayElement(ft,mt){ft[mt]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(ft,mt){this.resolvedProperty.toArray(ft,mt)}_setValue_direct(ft,mt){this.targetObject[this.propertyName]=ft[mt]}_setValue_direct_setNeedsUpdate(ft,mt){this.targetObject[this.propertyName]=ft[mt],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(ft,mt){this.targetObject[this.propertyName]=ft[mt],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(ft,mt){let gt=this.resolvedProperty;for(let _t=0,xt=gt.length;_t!==xt;++_t)gt[_t]=ft[mt++]}_setValue_array_setNeedsUpdate(ft,mt){let gt=this.resolvedProperty;for(let _t=0,xt=gt.length;_t!==xt;++_t)gt[_t]=ft[mt++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(ft,mt){let gt=this.resolvedProperty;for(let _t=0,xt=gt.length;_t!==xt;++_t)gt[_t]=ft[mt++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(ft,mt){this.resolvedProperty[this.propertyIndex]=ft[mt]}_setValue_arrayElement_setNeedsUpdate(ft,mt){this.resolvedProperty[this.propertyIndex]=ft[mt],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(ft,mt){this.resolvedProperty[this.propertyIndex]=ft[mt],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(ft,mt){this.resolvedProperty.fromArray(ft,mt)}_setValue_fromArray_setNeedsUpdate(ft,mt){this.resolvedProperty.fromArray(ft,mt),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(ft,mt){this.resolvedProperty.fromArray(ft,mt),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(ft,mt){this.bind(),this.getValue(ft,mt)}_setValue_unbound(ft,mt){this.bind(),this.setValue(ft,mt)}bind(){let ft=this.node,mt=this.parsedPath,{objectName:gt,propertyName:_t,propertyIndex:xt}=mt;if(!ft)ft=c.findNode(this.rootNode,mt.nodeName),this.node=ft;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!ft){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(gt){let St=mt.objectIndex;switch(gt){case"materials":if(!ft.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!ft.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}ft=ft.material.materials;break;case"bones":if(!ft.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}ft=ft.skeleton.bones;for(let bt=0;bt<ft.length;bt++)if(ft[bt].name===St){St=bt;break}break;case"map":if("map"in ft){ft=ft.map;break}if(!ft.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!ft.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}ft=ft.material.map;break;default:if(ft[gt]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}ft=ft[gt]}if(St!==void 0){if(ft[St]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,ft);return}ft=ft[St]}}let vt=ft[_t];if(vt===void 0){let St=mt.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+St+"."+_t+" but it wasn't found.",ft);return}let yt=this.Versioning.None;if(this.targetObject=ft,ft.isMaterial===!0)yt=this.Versioning.NeedsUpdate;else if(ft.isObject3D===!0)yt=this.Versioning.MatrixWorldNeedsUpdate;let Mt=this.BindingType.Direct;if(xt!==void 0){if(_t==="morphTargetInfluences"){if(!ft.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!ft.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(ft.morphTargetDictionary[xt]!==void 0)xt=ft.morphTargetDictionary[xt]}Mt=this.BindingType.ArrayElement,this.resolvedProperty=vt,this.propertyIndex=xt}else if(vt.fromArray!==void 0&&vt.toArray!==void 0)Mt=this.BindingType.HasFromToArray,this.resolvedProperty=vt;else if(Array.isArray(vt))Mt=this.BindingType.EntireArray,this.resolvedProperty=vt;else this.propertyName=_t;this.getValue=this.GetterByBindingType[Mt],this.setValue=this.SetterByBindingTypeAndVersioning[Mt][yt]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}c.Composite=lh;c.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};c.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};c.prototype.GetterByBindingType=[c.prototype._getValue_direct,c.prototype._getValue_array,c.prototype._getValue_arrayElement,c.prototype._getValue_toArray];c.prototype.SetterByBindingTypeAndVersioning=[[c.prototype._setValue_direct,c.prototype._setValue_direct_setNeedsUpdate,c.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[c.prototype._setValue_array,c.prototype._setValue_array_setNeedsUpdate,c.prototype._setValue_array_setMatrixWorldNeedsUpdate],[c.prototype._setValue_arrayElement,c.prototype._setValue_arrayElement_setNeedsUpdate,c.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[c.prototype._setValue_fromArray,c.prototype._setValue_fromArray_setNeedsUpdate,c.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wg=new Float32Array(1);var ic=new s;class Te{constructor(ft,mt,gt=0,_t=1/0){this.ray=new ws(ft,mt),this.near=gt,this.far=_t,this.camera=null,this.layers=new Cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(ft,mt){this.ray.set(ft,mt)}setFromCamera(ft,mt){if(mt.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(mt.matrixWorld),this.ray.direction.set(ft.x,ft.y,0.5).unproject(mt).sub(this.ray.origin).normalize(),this.camera=mt;else if(mt.isOrthographicCamera)this.ray.origin.set(ft.x,ft.y,(mt.near+mt.far)/(mt.near-mt.far)).unproject(mt),this.ray.direction.set(0,0,-1).transformDirection(mt.matrixWorld),this.camera=mt;else console.error("THREE.Raycaster: Unsupported camera type: "+mt.type)}setFromXRController(ft){return ic.identity().extractRotation(ft.matrixWorld),this.ray.origin.setFromMatrixPosition(ft.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ic),this}intersectObject(ft,mt=!0,gt=[]){return ho(ft,this,gt,mt),gt.sort(sc),gt}intersectObjects(ft,mt=!0,gt=[]){for(let _t=0,xt=ft.length;_t<xt;_t++)ho(ft[_t],this,gt,mt);return gt.sort(sc),gt}}function sc(ft,mt){return ft.distance-mt.distance}function ho(ft,mt,gt,_t){let xt=!0;if(ft.layers.test(mt.layers)){if(ft.raycast(mt,gt)===!1)xt=!1}if(xt===!0&&_t===!0){let vt=ft.children;for(let yt=0,Mt=vt.length;yt<Mt;yt++)ho(vt[yt],mt,gt,!0)}}function rl(ft,mt,gt,_t){let xt=Ku(_t);switch(gt){case 1021:return ft*mt;case 1028:return ft*mt/xt.components*xt.byteLength;case 1029:return ft*mt/xt.components*xt.byteLength;case 1030:return ft*mt*2/xt.components*xt.byteLength;case 1031:return ft*mt*2/xt.components*xt.byteLength;case 1022:return ft*mt*3/xt.components*xt.byteLength;case 1023:return ft*mt*4/xt.components*xt.byteLength;case 1033:return ft*mt*4/xt.components*xt.byteLength;case 33776:case 33777:return Math.floor((ft+3)/4)*Math.floor((mt+3)/4)*8;case 33778:case 33779:return Math.floor((ft+3)/4)*Math.floor((mt+3)/4)*16;case 35841:case 35843:return Math.max(ft,16)*Math.max(mt,8)/4;case 35840:case 35842:return Math.max(ft,8)*Math.max(mt,8)/2;case 36196:case 37492:return Math.floor((ft+3)/4)*Math.floor((mt+3)/4)*8;case 37496:return Math.floor((ft+3)/4)*Math.floor((mt+3)/4)*16;case 37808:return Math.floor((ft+3)/4)*Math.floor((mt+3)/4)*16;case 37809:return Math.floor((ft+4)/5)*Math.floor((mt+3)/4)*16;case 37810:return Math.floor((ft+4)/5)*Math.floor((mt+4)/5)*16;case 37811:return Math.floor((ft+5)/6)*Math.floor((mt+4)/5)*16;case 37812:return Math.floor((ft+5)/6)*Math.floor((mt+5)/6)*16;case 37813:return Math.floor((ft+7)/8)*Math.floor((mt+4)/5)*16;case 37814:return Math.floor((ft+7)/8)*Math.floor((mt+5)/6)*16;case 37815:return Math.floor((ft+7)/8)*Math.floor((mt+7)/8)*16;case 37816:return Math.floor((ft+9)/10)*Math.floor((mt+4)/5)*16;case 37817:return Math.floor((ft+9)/10)*Math.floor((mt+5)/6)*16;case 37818:return Math.floor((ft+9)/10)*Math.floor((mt+7)/8)*16;case 37819:return Math.floor((ft+9)/10)*Math.floor((mt+9)/10)*16;case 37820:return Math.floor((ft+11)/12)*Math.floor((mt+9)/10)*16;case 37821:return Math.floor((ft+11)/12)*Math.floor((mt+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(ft/4)*Math.ceil(mt/4)*16;case 36283:case 36284:return Math.ceil(ft/4)*Math.ceil(mt/4)*8;case 36285:case 36286:return Math.ceil(ft/4)*Math.ceil(mt/4)*16}throw Error(`Unable to determine texture byte length for ${gt} format.`)}function Ku(ft){switch(ft){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${ft}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="180";function Lh(){let ft=null,mt=!1,gt=null,_t=null;function xt(vt,yt){gt(vt,yt),_t=ft.requestAnimationFrame(xt)}return{start:function(){if(mt===!0)return;if(gt===null)return;_t=ft.requestAnimationFrame(xt),mt=!0},stop:function(){ft.cancelAnimationFrame(_t),mt=!1},setAnimationLoop:function(vt){gt=vt},setContext:function(vt){ft=vt}}}function Qu(ft){let mt=new WeakMap;function gt(Mt,St){let{array:bt,usage:Et}=Mt,Tt=bt.byteLength,At=ft.createBuffer();ft.bindBuffer(St,At),ft.bufferData(St,bt,Et),Mt.onUploadCallback();let Ct;if(bt instanceof Float32Array)Ct=ft.FLOAT;else if(typeof Float16Array<"u"&&bt instanceof Float16Array)Ct=ft.HALF_FLOAT;else if(bt instanceof Uint16Array)if(Mt.isFloat16BufferAttribute)Ct=ft.HALF_FLOAT;else Ct=ft.UNSIGNED_SHORT;else if(bt instanceof Int16Array)Ct=ft.SHORT;else if(bt instanceof Uint32Array)Ct=ft.UNSIGNED_INT;else if(bt instanceof Int32Array)Ct=ft.INT;else if(bt instanceof Int8Array)Ct=ft.BYTE;else if(bt instanceof Uint8Array)Ct=ft.UNSIGNED_BYTE;else if(bt instanceof Uint8ClampedArray)Ct=ft.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+bt);return{buffer:At,type:Ct,bytesPerElement:bt.BYTES_PER_ELEMENT,version:Mt.version,size:Tt}}function _t(Mt,St,bt){let{array:Et,updateRanges:Tt}=St;if(ft.bindBuffer(bt,Mt),Tt.length===0)ft.bufferSubData(bt,0,Et);else{Tt.sort((Ct,Lt)=>Ct.start-Lt.start);let At=0;for(let Ct=1;Ct<Tt.length;Ct++){let Lt=Tt[At],Dt=Tt[Ct];if(Dt.start<=Lt.start+Lt.count+1)Lt.count=Math.max(Lt.count,Dt.start+Dt.count-Lt.start);else++At,Tt[At]=Dt}Tt.length=At+1;for(let Ct=0,Lt=Tt.length;Ct<Lt;Ct++){let Dt=Tt[Ct];ft.bufferSubData(bt,Dt.start*Et.BYTES_PER_ELEMENT,Et,Dt.start,Dt.count)}St.clearUpdateRanges()}St.onUploadCallback()}function xt(Mt){if(Mt.isInterleavedBufferAttribute)Mt=Mt.data;return mt.get(Mt)}function vt(Mt){if(Mt.isInterleavedBufferAttribute)Mt=Mt.data;let St=mt.get(Mt);if(St)ft.deleteBuffer(St.buffer),mt.delete(Mt)}function yt(Mt,St){if(Mt.isInterleavedBufferAttribute)Mt=Mt.data;if(Mt.isGLBufferAttribute){let Et=mt.get(Mt);if(!Et||Et.version<Mt.version)mt.set(Mt,{buffer:Mt.buffer,type:Mt.type,bytesPerElement:Mt.elementSize,version:Mt.version});return}let bt=mt.get(Mt);if(bt===void 0)mt.set(Mt,gt(Mt,St));else if(bt.version<Mt.version){if(bt.size!==Mt.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");_t(bt.buffer,Mt,St),bt.version=Mt.version}}return{get:xt,remove:vt,update:yt}}var ju=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,td=`#ifdef USE_ALPHAHASH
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
#endif`,ed=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,id=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rd=`#ifdef USE_AOMAP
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
#endif`,ad=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,od=`#ifdef USE_BATCHING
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
#endif`,ld=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ud=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dd=`#ifdef USE_IRIDESCENCE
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
#endif`,fd=`#ifdef USE_BUMPMAP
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
#endif`,pd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_d=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Md=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Sd=`#define PI 3.141592653589793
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
} // validated`,bd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ed=`vec3 transformedNormal = objectNormal;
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
#endif`,Td=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ad=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Id=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pd=`#ifdef USE_ENVMAP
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
#endif`,Ld=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Dd=`#ifdef USE_ENVMAP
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
#endif`,Ud=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nd=`#ifdef USE_ENVMAP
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
#endif`,Fd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Od=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kd=`#ifdef USE_GRADIENTMAP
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
}`,Hd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wd=`uniform bool receiveShadow;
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
#endif`,Xd=`#ifdef USE_ENVMAP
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
#endif`,qd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$d=`PhysicalMaterial material;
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
#endif`,Kd=`struct PhysicalMaterial {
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
}`,Qd=`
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
#endif`,jd=`#if defined( RE_IndirectDiffuse )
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
#endif`,tf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ef=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,af=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,of=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cf=`#if defined( USE_POINTS_UV )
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
#endif`,hf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,df=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ff=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mf=`#ifdef USE_MORPHTARGETS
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
#endif`,gf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_f=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sf=`#ifdef USE_NORMALMAP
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
#endif`,bf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ef=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Af=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,If=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Df=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Uf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ff=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Of=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bf=`float getShadowMask() {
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
}`,zf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kf=`#ifdef USE_SKINNING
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
#endif`,Hf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gf=`#ifdef USE_SKINNING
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
#endif`,Vf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yf=`#ifdef USE_TRANSMISSION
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
#endif`,Zf=`#ifdef USE_TRANSMISSION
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
#endif`,Jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$f=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tp=`uniform sampler2D t2D;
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
}`,ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,np=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rp=`#include <common>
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
}`,ap=`#if DEPTH_PACKING == 3200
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
}`,op=`#define DISTANCE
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
}`,lp=`#define DISTANCE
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
}`,cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,up=`uniform float scale;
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
}`,dp=`uniform vec3 diffuse;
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
}`,fp=`#include <common>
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
}`,pp=`uniform vec3 diffuse;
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
}`,mp=`#define LAMBERT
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
}`;var gp=`#define LAMBERT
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
}`,_p=`#define MATCAP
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
}`,xp=`#define MATCAP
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
}`,vp=`#define NORMAL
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
}`,yp=`#define NORMAL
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
}`,Mp=`#define PHONG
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
}`,Sp=`#define PHONG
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
}`,bp=`#define STANDARD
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
}`,Ep=`#define STANDARD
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
}`,Tp=`#define TOON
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
}`,Ap=`#define TOON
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
}`,wp=`uniform float size;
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
}`,Rp=`uniform vec3 diffuse;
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
}`,Cp=`#include <common>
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
}`,Ip=`uniform vec3 color;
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
}`,Pp=`uniform float rotation;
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
}`,Lp=`uniform vec3 diffuse;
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
}`,Jn={alphahash_fragment:ju,alphahash_pars_fragment:td,alphamap_fragment:ed,alphamap_pars_fragment:nd,alphatest_fragment:id,alphatest_pars_fragment:sd,aomap_fragment:rd,aomap_pars_fragment:ad,batching_pars_vertex:od,batching_vertex:ld,begin_vertex:cd,beginnormal_vertex:hd,bsdfs:ud,iridescence_fragment:dd,bumpmap_pars_fragment:fd,clipping_planes_fragment:pd,clipping_planes_pars_fragment:md,clipping_planes_pars_vertex:gd,clipping_planes_vertex:_d,color_fragment:xd,color_pars_fragment:vd,color_pars_vertex:yd,color_vertex:Md,common:Sd,cube_uv_reflection_fragment:bd,defaultnormal_vertex:Ed,displacementmap_pars_vertex:Td,displacementmap_vertex:Ad,emissivemap_fragment:wd,emissivemap_pars_fragment:Rd,colorspace_fragment:Cd,colorspace_pars_fragment:Id,envmap_fragment:Pd,envmap_common_pars_fragment:Ld,envmap_pars_fragment:Dd,envmap_pars_vertex:Ud,envmap_physical_pars_fragment:Xd,envmap_vertex:Nd,fog_vertex:Fd,fog_pars_vertex:Od,fog_fragment:Bd,fog_pars_fragment:zd,gradientmap_pars_fragment:kd,lightmap_pars_fragment:Hd,lights_lambert_fragment:Gd,lights_lambert_pars_fragment:Vd,lights_pars_begin:Wd,lights_toon_fragment:qd,lights_toon_pars_fragment:Yd,lights_phong_fragment:Zd,lights_phong_pars_fragment:Jd,lights_physical_fragment:$d,lights_physical_pars_fragment:Kd,lights_fragment_begin:Qd,lights_fragment_maps:jd,lights_fragment_end:tf,logdepthbuf_fragment:ef,logdepthbuf_pars_fragment:nf,logdepthbuf_pars_vertex:sf,logdepthbuf_vertex:rf,map_fragment:af,map_pars_fragment:of,map_particle_fragment:lf,map_particle_pars_fragment:cf,metalnessmap_fragment:hf,metalnessmap_pars_fragment:uf,morphinstance_vertex:df,morphcolor_vertex:ff,morphnormal_vertex:pf,morphtarget_pars_vertex:mf,morphtarget_vertex:gf,normal_fragment_begin:_f,normal_fragment_maps:xf,normal_pars_fragment:vf,normal_pars_vertex:yf,normal_vertex:Mf,normalmap_pars_fragment:Sf,clearcoat_normal_fragment_begin:bf,clearcoat_normal_fragment_maps:Ef,clearcoat_pars_fragment:Tf,iridescence_pars_fragment:Af,opaque_fragment:wf,packing:Rf,premultiplied_alpha_fragment:Cf,project_vertex:If,dithering_fragment:Pf,dithering_pars_fragment:Lf,roughnessmap_fragment:Df,roughnessmap_pars_fragment:Uf,shadowmap_pars_fragment:Nf,shadowmap_pars_vertex:Ff,shadowmap_vertex:Of,shadowmask_pars_fragment:Bf,skinbase_vertex:zf,skinning_pars_vertex:kf,skinning_vertex:Hf,skinnormal_vertex:Gf,specularmap_fragment:Vf,specularmap_pars_fragment:Wf,tonemapping_fragment:Xf,tonemapping_pars_fragment:qf,transmission_fragment:Yf,transmission_pars_fragment:Zf,uv_pars_fragment:Jf,uv_pars_vertex:$f,uv_vertex:Kf,worldpos_vertex:Qf,background_vert:jf,background_frag:tp,backgroundCube_vert:ep,backgroundCube_frag:np,cube_vert:ip,cube_frag:sp,depth_vert:rp,depth_frag:ap,distanceRGBA_vert:op,distanceRGBA_frag:lp,equirect_vert:cp,equirect_frag:hp,linedashed_vert:up,linedashed_frag:dp,meshbasic_vert:fp,meshbasic_frag:pp,meshlambert_vert:mp,meshlambert_frag:gp,meshmatcap_vert:_p,meshmatcap_frag:xp,meshnormal_vert:vp,meshnormal_frag:yp,meshphong_vert:Mp,meshphong_frag:Sp,meshphysical_vert:bp,meshphysical_frag:Ep,meshtoon_vert:Tp,meshtoon_frag:Ap,points_vert:wp,points_frag:Rp,shadow_vert:Cp,shadow_frag:Ip,sprite_vert:Pp,sprite_frag:Lp},_n={common:{diffuse:{value:new n(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zn},alphaMap:{value:null},alphaMapTransform:{value:new Zn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zn}},envmap:{envMap:{value:null},envMapRotation:{value:new Zn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zn},normalScale:{value:new i(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new n(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new n(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zn},alphaTest:{value:0},uvTransform:{value:new Zn}},sprite:{diffuse:{value:new n(16777215)},opacity:{value:1},center:{value:new i(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zn},alphaMap:{value:null},alphaMapTransform:{value:new Zn},alphaTest:{value:0}}},Ki={basic:{uniforms:Ai([_n.common,_n.specularmap,_n.envmap,_n.aomap,_n.lightmap,_n.fog]),vertexShader:Jn.meshbasic_vert,fragmentShader:Jn.meshbasic_frag},lambert:{uniforms:Ai([_n.common,_n.specularmap,_n.envmap,_n.aomap,_n.lightmap,_n.emissivemap,_n.bumpmap,_n.normalmap,_n.displacementmap,_n.fog,_n.lights,{emissive:{value:new n(0)}}]),vertexShader:Jn.meshlambert_vert,fragmentShader:Jn.meshlambert_frag},phong:{uniforms:Ai([_n.common,_n.specularmap,_n.envmap,_n.aomap,_n.lightmap,_n.emissivemap,_n.bumpmap,_n.normalmap,_n.displacementmap,_n.fog,_n.lights,{emissive:{value:new n(0)},specular:{value:new n(1118481)},shininess:{value:30}}]),vertexShader:Jn.meshphong_vert,fragmentShader:Jn.meshphong_frag},standard:{uniforms:Ai([_n.common,_n.envmap,_n.aomap,_n.lightmap,_n.emissivemap,_n.bumpmap,_n.normalmap,_n.displacementmap,_n.roughnessmap,_n.metalnessmap,_n.fog,_n.lights,{emissive:{value:new n(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jn.meshphysical_vert,fragmentShader:Jn.meshphysical_frag},toon:{uniforms:Ai([_n.common,_n.aomap,_n.lightmap,_n.emissivemap,_n.bumpmap,_n.normalmap,_n.displacementmap,_n.gradientmap,_n.fog,_n.lights,{emissive:{value:new n(0)}}]),vertexShader:Jn.meshtoon_vert,fragmentShader:Jn.meshtoon_frag},matcap:{uniforms:Ai([_n.common,_n.bumpmap,_n.normalmap,_n.displacementmap,_n.fog,{matcap:{value:null}}]),vertexShader:Jn.meshmatcap_vert,fragmentShader:Jn.meshmatcap_frag},points:{uniforms:Ai([_n.points,_n.fog]),vertexShader:Jn.points_vert,fragmentShader:Jn.points_frag},dashed:{uniforms:Ai([_n.common,_n.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jn.linedashed_vert,fragmentShader:Jn.linedashed_frag},depth:{uniforms:Ai([_n.common,_n.displacementmap]),vertexShader:Jn.depth_vert,fragmentShader:Jn.depth_frag},normal:{uniforms:Ai([_n.common,_n.bumpmap,_n.normalmap,_n.displacementmap,{opacity:{value:1}}]),vertexShader:Jn.meshnormal_vert,fragmentShader:Jn.meshnormal_frag},sprite:{uniforms:Ai([_n.sprite,_n.fog]),vertexShader:Jn.sprite_vert,fragmentShader:Jn.sprite_frag},background:{uniforms:{uvTransform:{value:new Zn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jn.background_vert,fragmentShader:Jn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zn}},vertexShader:Jn.backgroundCube_vert,fragmentShader:Jn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jn.cube_vert,fragmentShader:Jn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jn.equirect_vert,fragmentShader:Jn.equirect_frag},distanceRGBA:{uniforms:Ai([_n.common,_n.displacementmap,{referencePosition:{value:new e},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Jn.distanceRGBA_vert,fragmentShader:Jn.distanceRGBA_frag},shadow:{uniforms:Ai([_n.lights,_n.fog,{color:{value:new n(0)},opacity:{value:1}}]),vertexShader:Jn.shadow_vert,fragmentShader:Jn.shadow_frag}};Ki.physical={uniforms:Ai([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zn},clearcoatNormalScale:{value:new i(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zn},sheen:{value:0},sheenColor:{value:new n(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zn},transmissionSamplerSize:{value:new i},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zn},attenuationDistance:{value:0},attenuationColor:{value:new n(0)},specularColor:{value:new n(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zn},anisotropyVector:{value:new i},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zn}}]),vertexShader:Jn.meshphysical_vert,fragmentShader:Jn.meshphysical_frag};var Ca={r:0,b:0,g:0},Is=new Xi,Dp=new s;function Up(ft,mt,gt,_t,xt,vt,yt){let Mt=new n(0),St=vt===!0?0:1,bt,Et,Tt=null,At=0,Ct=null;function Lt(Ut){let Bt=Ut.isScene===!0?Ut.background:null;if(Bt&&Bt.isTexture)Bt=(Ut.backgroundBlurriness>0?gt:mt).get(Bt);return Bt}function Dt(Ut){let Bt=!1,Xt=Lt(Ut);if(Xt===null)Rt(Mt,St);else if(Xt&&Xt.isColor)Rt(Xt,1),Bt=!0;let kt=ft.xr.getEnvironmentBlendMode();if(kt==="additive")_t.buffers.color.setClear(0,0,0,1,yt);else if(kt==="alpha-blend")_t.buffers.color.setClear(0,0,0,0,yt);if(ft.autoClear||Bt)_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),ft.clear(ft.autoClearColor,ft.autoClearDepth,ft.autoClearStencil)}function wt(Ut,Bt){let Xt=Lt(Bt);if(Xt&&(Xt.isCubeTexture||Xt.mapping===Tr)){if(Et===void 0)Et=new t(new U(1,1,1),new $i({name:"BackgroundCubeMaterial",uniforms:Rs(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),Et.geometry.deleteAttribute("normal"),Et.geometry.deleteAttribute("uv"),Et.onBeforeRender=function(kt,Wt,Kt){this.matrixWorld.copyPosition(Kt.matrixWorld)},Object.defineProperty(Et.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),xt.update(Et);if(Is.copy(Bt.backgroundRotation),Is.x*=-1,Is.y*=-1,Is.z*=-1,Xt.isCubeTexture&&Xt.isRenderTargetTexture===!1)Is.y*=-1,Is.z*=-1;if(Et.material.uniforms.envMap.value=Xt,Et.material.uniforms.flipEnvMap.value=Xt.isCubeTexture&&Xt.isRenderTargetTexture===!1?-1:1,Et.material.uniforms.backgroundBlurriness.value=Bt.backgroundBlurriness,Et.material.uniforms.backgroundIntensity.value=Bt.backgroundIntensity,Et.material.uniforms.backgroundRotation.value.setFromMatrix4(Dp.makeRotationFromEuler(Is)),Et.material.toneMapped=o.getTransfer(Xt.colorSpace)!==li,Tt!==Xt||At!==Xt.version||Ct!==ft.toneMapping)Et.material.needsUpdate=!0,Tt=Xt,At=Xt.version,Ct=ft.toneMapping;Et.layers.enableAll(),Ut.unshift(Et,Et.geometry,Et.material,0,0,null)}else if(Xt&&Xt.isTexture){if(bt===void 0)bt=new t(new f(2,2),new $i({name:"BackgroundMaterial",uniforms:Rs(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:K,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),bt.geometry.deleteAttribute("normal"),Object.defineProperty(bt.material,"map",{get:function(){return this.uniforms.t2D.value}}),xt.update(bt);if(bt.material.uniforms.t2D.value=Xt,bt.material.uniforms.backgroundIntensity.value=Bt.backgroundIntensity,bt.material.toneMapped=o.getTransfer(Xt.colorSpace)!==li,Xt.matrixAutoUpdate===!0)Xt.updateMatrix();if(bt.material.uniforms.uvTransform.value.copy(Xt.matrix),Tt!==Xt||At!==Xt.version||Ct!==ft.toneMapping)bt.material.needsUpdate=!0,Tt=Xt,At=Xt.version,Ct=ft.toneMapping;bt.layers.enableAll(),Ut.unshift(bt,bt.geometry,bt.material,0,0,null)}}function Rt(Ut,Bt){Ut.getRGB(Ca,Xo(ft)),_t.buffers.color.setClear(Ca.r,Ca.g,Ca.b,Bt,yt)}function Ht(){if(Et!==void 0)Et.geometry.dispose(),Et.material.dispose(),Et=void 0;if(bt!==void 0)bt.geometry.dispose(),bt.material.dispose(),bt=void 0}return{getClearColor:function(){return Mt},setClearColor:function(Ut,Bt=1){Mt.set(Ut),St=Bt,Rt(Mt,St)},getClearAlpha:function(){return St},setClearAlpha:function(Ut){St=Ut,Rt(Mt,St)},render:Dt,addToRenderList:wt,dispose:Ht}}function Np(ft,mt){let gt=ft.getParameter(ft.MAX_VERTEX_ATTRIBS),_t={},xt=At(null),vt=xt,yt=!1;function Mt(Nt,Gt,jt,nn,Qt){let ln=!1,sn=Tt(nn,jt,Gt);if(vt!==sn)vt=sn,bt(vt.object);if(ln=Ct(Nt,nn,jt,Qt),ln)Lt(Nt,nn,jt,Qt);if(Qt!==null)mt.update(Qt,ft.ELEMENT_ARRAY_BUFFER);if(ln||yt){if(yt=!1,Bt(Nt,Gt,jt,nn),Qt!==null)ft.bindBuffer(ft.ELEMENT_ARRAY_BUFFER,mt.get(Qt).buffer)}}function St(){return ft.createVertexArray()}function bt(Nt){return ft.bindVertexArray(Nt)}function Et(Nt){return ft.deleteVertexArray(Nt)}function Tt(Nt,Gt,jt){let nn=jt.wireframe===!0,Qt=_t[Nt.id];if(Qt===void 0)Qt={},_t[Nt.id]=Qt;let ln=Qt[Gt.id];if(ln===void 0)ln={},Qt[Gt.id]=ln;let sn=ln[nn];if(sn===void 0)sn=At(St()),ln[nn]=sn;return sn}function At(Nt){let Gt=[],jt=[],nn=[];for(let Qt=0;Qt<gt;Qt++)Gt[Qt]=0,jt[Qt]=0,nn[Qt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Gt,enabledAttributes:jt,attributeDivisors:nn,object:Nt,attributes:{},index:null}}function Ct(Nt,Gt,jt,nn){let Qt=vt.attributes,ln=Gt.attributes,sn=0,un=jt.getAttributes();for(let tn in un)if(un[tn].location>=0){let En=Qt[tn],Gn=ln[tn];if(Gn===void 0){if(tn==="instanceMatrix"&&Nt.instanceMatrix)Gn=Nt.instanceMatrix;if(tn==="instanceColor"&&Nt.instanceColor)Gn=Nt.instanceColor}if(En===void 0)return!0;if(En.attribute!==Gn)return!0;if(Gn&&En.data!==Gn.data)return!0;sn++}if(vt.attributesNum!==sn)return!0;if(vt.index!==nn)return!0;return!1}function Lt(Nt,Gt,jt,nn){let Qt={},ln=Gt.attributes,sn=0,un=jt.getAttributes();for(let tn in un)if(un[tn].location>=0){let En=ln[tn];if(En===void 0){if(tn==="instanceMatrix"&&Nt.instanceMatrix)En=Nt.instanceMatrix;if(tn==="instanceColor"&&Nt.instanceColor)En=Nt.instanceColor}let Gn={};if(Gn.attribute=En,En&&En.data)Gn.data=En.data;Qt[tn]=Gn,sn++}vt.attributes=Qt,vt.attributesNum=sn,vt.index=nn}function Dt(){let Nt=vt.newAttributes;for(let Gt=0,jt=Nt.length;Gt<jt;Gt++)Nt[Gt]=0}function wt(Nt){Rt(Nt,0)}function Rt(Nt,Gt){let jt=vt.newAttributes,nn=vt.enabledAttributes,Qt=vt.attributeDivisors;if(jt[Nt]=1,nn[Nt]===0)ft.enableVertexAttribArray(Nt),nn[Nt]=1;if(Qt[Nt]!==Gt)ft.vertexAttribDivisor(Nt,Gt),Qt[Nt]=Gt}function Ht(){let Nt=vt.newAttributes,Gt=vt.enabledAttributes;for(let jt=0,nn=Gt.length;jt<nn;jt++)if(Gt[jt]!==Nt[jt])ft.disableVertexAttribArray(jt),Gt[jt]=0}function Ut(Nt,Gt,jt,nn,Qt,ln,sn){if(sn===!0)ft.vertexAttribIPointer(Nt,Gt,jt,Qt,ln);else ft.vertexAttribPointer(Nt,Gt,jt,nn,Qt,ln)}function Bt(Nt,Gt,jt,nn){Dt();let Qt=nn.attributes,ln=jt.getAttributes(),sn=Gt.defaultAttributeValues;for(let un in ln){let tn=ln[un];if(tn.location>=0){let vn=Qt[un];if(vn===void 0){if(un==="instanceMatrix"&&Nt.instanceMatrix)vn=Nt.instanceMatrix;if(un==="instanceColor"&&Nt.instanceColor)vn=Nt.instanceColor}if(vn!==void 0){let En=vn.normalized,Gn=vn.itemSize,jn=mt.get(vn);if(jn===void 0)continue;let{buffer:mi,type:ti,bytesPerElement:an}=jn,xn=ti===ft.INT||ti===ft.UNSIGNED_INT||vn.gpuType===_o;if(vn.isInterleavedBufferAttribute){let mn=vn.data,Ln=mn.stride,Wn=vn.offset;if(mn.isInstancedInterleavedBuffer){for(let Xn=0;Xn<tn.locationSize;Xn++)Rt(tn.location+Xn,mn.meshPerAttribute);if(Nt.isInstancedMesh!==!0&&nn._maxInstanceCount===void 0)nn._maxInstanceCount=mn.meshPerAttribute*mn.count}else for(let Xn=0;Xn<tn.locationSize;Xn++)wt(tn.location+Xn);ft.bindBuffer(ft.ARRAY_BUFFER,mi);for(let Xn=0;Xn<tn.locationSize;Xn++)Ut(tn.location+Xn,Gn/tn.locationSize,ti,En,Ln*an,(Wn+Gn/tn.locationSize*Xn)*an,xn)}else{if(vn.isInstancedBufferAttribute){for(let mn=0;mn<tn.locationSize;mn++)Rt(tn.location+mn,vn.meshPerAttribute);if(Nt.isInstancedMesh!==!0&&nn._maxInstanceCount===void 0)nn._maxInstanceCount=vn.meshPerAttribute*vn.count}else for(let mn=0;mn<tn.locationSize;mn++)wt(tn.location+mn);ft.bindBuffer(ft.ARRAY_BUFFER,mi);for(let mn=0;mn<tn.locationSize;mn++)Ut(tn.location+mn,Gn/tn.locationSize,ti,En,Gn*an,Gn/tn.locationSize*mn*an,xn)}}else if(sn!==void 0){let En=sn[un];if(En!==void 0)switch(En.length){case 2:ft.vertexAttrib2fv(tn.location,En);break;case 3:ft.vertexAttrib3fv(tn.location,En);break;case 4:ft.vertexAttrib4fv(tn.location,En);break;default:ft.vertexAttrib1fv(tn.location,En)}}}}Ht()}function Xt(){Kt();for(let Nt in _t){let Gt=_t[Nt];for(let jt in Gt){let nn=Gt[jt];for(let Qt in nn)Et(nn[Qt].object),delete nn[Qt];delete Gt[jt]}delete _t[Nt]}}function kt(Nt){if(_t[Nt.id]===void 0)return;let Gt=_t[Nt.id];for(let jt in Gt){let nn=Gt[jt];for(let Qt in nn)Et(nn[Qt].object),delete nn[Qt];delete Gt[jt]}delete _t[Nt.id]}function Wt(Nt){for(let Gt in _t){let jt=_t[Gt];if(jt[Nt.id]===void 0)continue;let nn=jt[Nt.id];for(let Qt in nn)Et(nn[Qt].object),delete nn[Qt];delete jt[Nt.id]}}function Kt(){if(Ft(),yt=!0,vt===xt)return;vt=xt,bt(vt.object)}function Ft(){xt.geometry=null,xt.program=null,xt.wireframe=!1}return{setup:Mt,reset:Kt,resetDefaultState:Ft,dispose:Xt,releaseStatesOfGeometry:kt,releaseStatesOfProgram:Wt,initAttributes:Dt,enableAttribute:wt,disableUnusedAttributes:Ht}}function Fp(ft,mt,gt){let _t;function xt(bt){_t=bt}function vt(bt,Et){ft.drawArrays(_t,bt,Et),gt.update(Et,_t,1)}function yt(bt,Et,Tt){if(Tt===0)return;ft.drawArraysInstanced(_t,bt,Et,Tt),gt.update(Et,_t,Tt)}function Mt(bt,Et,Tt){if(Tt===0)return;mt.get("WEBGL_multi_draw").multiDrawArraysWEBGL(_t,bt,0,Et,0,Tt);let Ct=0;for(let Lt=0;Lt<Tt;Lt++)Ct+=Et[Lt];gt.update(Ct,_t,1)}function St(bt,Et,Tt,At){if(Tt===0)return;let Ct=mt.get("WEBGL_multi_draw");if(Ct===null)for(let Lt=0;Lt<bt.length;Lt++)yt(bt[Lt],Et[Lt],At[Lt]);else{Ct.multiDrawArraysInstancedWEBGL(_t,bt,0,Et,0,At,0,Tt);let Lt=0;for(let Dt=0;Dt<Tt;Dt++)Lt+=Et[Dt]*At[Dt];gt.update(Lt,_t,1)}}this.setMode=xt,this.render=vt,this.renderInstances=yt,this.renderMultiDraw=Mt,this.renderMultiDrawInstances=St}function Op(ft,mt,gt,_t){let xt;function vt(){if(xt!==void 0)return xt;if(mt.has("EXT_texture_filter_anisotropic")===!0){let Wt=mt.get("EXT_texture_filter_anisotropic");xt=ft.getParameter(Wt.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else xt=0;return xt}function yt(Wt){if(Wt!==C&&_t.convert(Wt)!==ft.getParameter(ft.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function Mt(Wt){let Kt=Wt===S&&(mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float"));if(Wt!==a&&_t.convert(Wt)!==ft.getParameter(ft.IMPLEMENTATION_COLOR_READ_TYPE)&&Wt!==_&&!Kt)return!1;return!0}function St(Wt){if(Wt==="highp"){if(ft.getShaderPrecisionFormat(ft.VERTEX_SHADER,ft.HIGH_FLOAT).precision>0&&ft.getShaderPrecisionFormat(ft.FRAGMENT_SHADER,ft.HIGH_FLOAT).precision>0)return"highp";Wt="mediump"}if(Wt==="mediump"){if(ft.getShaderPrecisionFormat(ft.VERTEX_SHADER,ft.MEDIUM_FLOAT).precision>0&&ft.getShaderPrecisionFormat(ft.FRAGMENT_SHADER,ft.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let bt=gt.precision!==void 0?gt.precision:"highp",Et=St(bt);if(Et!==bt)console.warn("THREE.WebGLRenderer:",bt,"not supported, using",Et,"instead."),bt=Et;let Tt=gt.logarithmicDepthBuffer===!0,At=gt.reversedDepthBuffer===!0&&mt.has("EXT_clip_control"),Ct=ft.getParameter(ft.MAX_TEXTURE_IMAGE_UNITS),Lt=ft.getParameter(ft.MAX_VERTEX_TEXTURE_IMAGE_UNITS),Dt=ft.getParameter(ft.MAX_TEXTURE_SIZE),wt=ft.getParameter(ft.MAX_CUBE_MAP_TEXTURE_SIZE),Rt=ft.getParameter(ft.MAX_VERTEX_ATTRIBS),Ht=ft.getParameter(ft.MAX_VERTEX_UNIFORM_VECTORS),Ut=ft.getParameter(ft.MAX_VARYING_VECTORS),Bt=ft.getParameter(ft.MAX_FRAGMENT_UNIFORM_VECTORS),Xt=Lt>0,kt=ft.getParameter(ft.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:vt,getMaxPrecision:St,textureFormatReadable:yt,textureTypeReadable:Mt,precision:bt,logarithmicDepthBuffer:Tt,reversedDepthBuffer:At,maxTextures:Ct,maxVertexTextures:Lt,maxTextureSize:Dt,maxCubemapSize:wt,maxAttributes:Rt,maxVertexUniforms:Ht,maxVaryings:Ut,maxFragmentUniforms:Bt,vertexTextures:Xt,maxSamples:kt}}function Bp(ft){let mt=this,gt=null,_t=0,xt=!1,vt=!1,yt=new ss,Mt=new Zn,St={value:null,needsUpdate:!1};this.uniform=St,this.numPlanes=0,this.numIntersection=0,this.init=function(Tt,At){let Ct=Tt.length!==0||At||_t!==0||xt;return xt=At,_t=Tt.length,Ct},this.beginShadows=function(){vt=!0,Et(null)},this.endShadows=function(){vt=!1},this.setGlobalState=function(Tt,At){gt=Et(Tt,At,0)},this.setState=function(Tt,At,Ct){let{clippingPlanes:Lt,clipIntersection:Dt,clipShadows:wt}=Tt,Rt=ft.get(Tt);if(!xt||Lt===null||Lt.length===0||vt&&!wt)if(vt)Et(null);else bt();else{let Ht=vt?0:_t,Ut=Ht*4,Bt=Rt.clippingState||null;St.value=Bt,Bt=Et(Lt,At,Ut,Ct);for(let Xt=0;Xt!==Ut;++Xt)Bt[Xt]=gt[Xt];Rt.clippingState=Bt,this.numIntersection=Dt?this.numPlanes:0,this.numPlanes+=Ht}};function bt(){if(St.value!==gt)St.value=gt,St.needsUpdate=_t>0;mt.numPlanes=_t,mt.numIntersection=0}function Et(Tt,At,Ct,Lt){let Dt=Tt!==null?Tt.length:0,wt=null;if(Dt!==0){if(wt=St.value,Lt!==!0||wt===null){let Rt=Ct+Dt*4,Ht=At.matrixWorldInverse;if(Mt.getNormalMatrix(Ht),wt===null||wt.length<Rt)wt=new Float32Array(Rt);for(let Ut=0,Bt=Ct;Ut!==Dt;++Ut,Bt+=4)yt.copy(Tt[Ut]).applyMatrix4(Ht,Mt),yt.normal.toArray(wt,Bt),wt[Bt+3]=yt.constant}St.value=wt,St.needsUpdate=!0}return mt.numPlanes=Dt,mt.numIntersection=0,wt}}function zp(ft){let mt=new WeakMap;function gt(yt,Mt){if(Mt===se)yt.mapping=ir;else if(Mt===xa)yt.mapping=As;return yt}function _t(yt){if(yt&&yt.isTexture){let Mt=yt.mapping;if(Mt===se||Mt===xa)if(mt.has(yt)){let St=mt.get(yt).texture;return gt(St,yt.mapping)}else{let St=yt.image;if(St&&St.height>0){let bt=new Yo(St.height);return bt.fromEquirectangularTexture(ft,yt),mt.set(yt,bt),yt.addEventListener("dispose",xt),gt(bt.texture,yt.mapping)}else return null}}return yt}function xt(yt){let Mt=yt.target;Mt.removeEventListener("dispose",xt);let St=mt.get(Mt);if(St!==void 0)mt.delete(Mt),St.dispose()}function vt(){mt=new WeakMap}return{get:_t,dispose:vt}}var or=4,ch=[0.125,0.215,0.35,0.446,0.526,0.582],Ds=20,al=new Ie,hh=new n,ol=null,ll=0,cl=0,hl=!1,Ls=(1+Math.sqrt(5))/2,ar=1/Ls,uh=[new e(-Ls,ar,0),new e(Ls,ar,0),new e(-ar,0,Ls),new e(ar,0,Ls),new e(0,Ls,-ar),new e(0,Ls,ar),new e(-1,1,-1),new e(1,1,-1),new e(-1,1,1),new e(1,1,1)],kp=new e;class Re{constructor(ft){this._renderer=ft,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(ft,mt=0,gt=0.1,_t=100,xt={}){let{size:vt=256,position:yt=kp}=xt;ol=this._renderer.getRenderTarget(),ll=this._renderer.getActiveCubeFace(),cl=this._renderer.getActiveMipmapLevel(),hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(vt);let Mt=this._allocateTargets();if(Mt.depthBuffer=!0,this._sceneToCubeUV(ft,gt,_t,Mt,yt),mt>0)this._blur(Mt,0,0,mt);return this._applyPMREM(Mt),this._cleanup(Mt),Mt}fromEquirectangular(ft,mt=null){return this._fromTexture(ft,mt)}fromCubemap(ft,mt=null){return this._fromTexture(ft,mt)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=ph(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=fh(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(ft){this._lodMax=Math.floor(Math.log2(ft)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let ft=0;ft<this._lodPlanes.length;ft++)this._lodPlanes[ft].dispose()}_cleanup(ft){this._renderer.setRenderTarget(ol,ll,cl),this._renderer.xr.enabled=hl,ft.scissorTest=!1,Ia(ft,0,0,ft.width,ft.height)}_fromTexture(ft,mt){if(ft.mapping===ir||ft.mapping===As)this._setSize(ft.image.length===0?16:ft.image[0].width||ft.image[0].image.width);else this._setSize(ft.image.width/4);ol=this._renderer.getRenderTarget(),ll=this._renderer.getActiveCubeFace(),cl=this._renderer.getActiveMipmapLevel(),hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let gt=mt||this._allocateTargets();return this._textureToCubeUV(ft,gt),this._applyPMREM(gt),this._cleanup(gt),gt}_allocateTargets(){let ft=3*Math.max(this._cubeSize,112),mt=4*this._cubeSize,gt={magFilter:b,minFilter:b,generateMipmaps:!1,type:S,format:C,colorSpace:E,depthBuffer:!1},_t=dh(ft,mt,gt);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==ft||this._pingPongRenderTarget.height!==mt){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=dh(ft,mt,gt);let{_lodMax:xt}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hp(xt)),this._blurMaterial=Gp(xt,ft,mt)}return _t}_compileMaterial(ft){let mt=new t(this._lodPlanes[0],ft);this._renderer.compile(mt,al)}_sceneToCubeUV(ft,mt,gt,_t,xt){let Mt=new v(90,1,mt,gt),St=[1,-1,1,1,1,1],bt=[1,1,1,-1,-1,-1],Et=this._renderer,{autoClear:Tt,toneMapping:At}=Et;if(Et.getClearColor(hh),Et.toneMapping=os,Et.autoClear=!1,Et.state.buffers.depth.getReversed())Et.setRenderTarget(_t),Et.clearDepth(),Et.setRenderTarget(null);let Lt=new r({name:"PMREM.Background",side:Ni,depthWrite:!1,depthTest:!1}),Dt=new t(new U,Lt),wt=!1,Rt=ft.background;if(Rt){if(Rt.isColor)Lt.color.copy(Rt),ft.background=null,wt=!0}else Lt.color.copy(hh),wt=!0;for(let Ht=0;Ht<6;Ht++){let Ut=Ht%3;if(Ut===0)Mt.up.set(0,St[Ht],0),Mt.position.set(xt.x,xt.y,xt.z),Mt.lookAt(xt.x+bt[Ht],xt.y,xt.z);else if(Ut===1)Mt.up.set(0,0,St[Ht]),Mt.position.set(xt.x,xt.y,xt.z),Mt.lookAt(xt.x,xt.y+bt[Ht],xt.z);else Mt.up.set(0,St[Ht],0),Mt.position.set(xt.x,xt.y,xt.z),Mt.lookAt(xt.x,xt.y,xt.z+bt[Ht]);let Bt=this._cubeSize;if(Ia(_t,Ut*Bt,Ht>2?Bt:0,Bt,Bt),Et.setRenderTarget(_t),wt)Et.render(Dt,Mt);Et.render(ft,Mt)}Dt.geometry.dispose(),Dt.material.dispose(),Et.toneMapping=At,Et.autoClear=Tt,ft.background=Rt}_textureToCubeUV(ft,mt){let gt=this._renderer,_t=ft.mapping===ir||ft.mapping===As;if(_t){if(this._cubemapMaterial===null)this._cubemapMaterial=ph();this._cubemapMaterial.uniforms.flipEnvMap.value=ft.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=fh();let xt=_t?this._cubemapMaterial:this._equirectMaterial,vt=new t(this._lodPlanes[0],xt),yt=xt.uniforms;yt.envMap.value=ft;let Mt=this._cubeSize;Ia(mt,0,0,3*Mt,2*Mt),gt.setRenderTarget(mt),gt.render(vt,al)}_applyPMREM(ft){let mt=this._renderer,gt=mt.autoClear;mt.autoClear=!1;let _t=this._lodPlanes.length;for(let xt=1;xt<_t;xt++){let vt=Math.sqrt(this._sigmas[xt]*this._sigmas[xt]-this._sigmas[xt-1]*this._sigmas[xt-1]),yt=uh[(_t-xt-1)%uh.length];this._blur(ft,xt-1,xt,vt,yt)}mt.autoClear=gt}_blur(ft,mt,gt,_t,xt){let vt=this._pingPongRenderTarget;this._halfBlur(ft,vt,mt,gt,_t,"latitudinal",xt),this._halfBlur(vt,ft,gt,gt,_t,"longitudinal",xt)}_halfBlur(ft,mt,gt,_t,xt,vt,yt){let Mt=this._renderer,St=this._blurMaterial;if(vt!=="latitudinal"&&vt!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let bt=3,Et=new t(this._lodPlanes[_t],St),Tt=St.uniforms,At=this._sizeLods[gt]-1,Ct=isFinite(xt)?Math.PI/(2*At):2*Math.PI/(2*Ds-1),Lt=xt/Ct,Dt=isFinite(xt)?1+Math.floor(bt*Lt):Ds;if(Dt>Ds)console.warn(`sigmaRadians, ${xt}, is too large and will clip, as it requested ${Dt} samples when the maximum is set to ${Ds}`);let wt=[],Rt=0;for(let kt=0;kt<Ds;++kt){let Wt=kt/Lt,Kt=Math.exp(-Wt*Wt/2);if(wt.push(Kt),kt===0)Rt+=Kt;else if(kt<Dt)Rt+=2*Kt}for(let kt=0;kt<wt.length;kt++)wt[kt]=wt[kt]/Rt;if(Tt.envMap.value=ft.texture,Tt.samples.value=Dt,Tt.weights.value=wt,Tt.latitudinal.value=vt==="latitudinal",yt)Tt.poleAxis.value=yt;let{_lodMax:Ht}=this;Tt.dTheta.value=Ct,Tt.mipInt.value=Ht-gt;let Ut=this._sizeLods[_t],Bt=3*Ut*(_t>Ht-or?_t-Ht+or:0),Xt=4*(this._cubeSize-Ut);Ia(mt,Bt,Xt,3*Ut,2*Ut),Mt.setRenderTarget(mt),Mt.render(Et,al)}}function Hp(ft){let mt=[],gt=[],_t=[],xt=ft,vt=ft-or+1+ch.length;for(let yt=0;yt<vt;yt++){let Mt=Math.pow(2,xt);gt.push(Mt);let St=1/Mt;if(yt>ft-or)St=ch[yt-ft+or-1];else if(yt===0)St=0;_t.push(St);let bt=1/(Mt-2),Et=-bt,Tt=1+bt,At=[Et,Et,Tt,Et,Tt,Tt,Et,Et,Tt,Tt,Et,Tt],Ct=6,Lt=6,Dt=3,wt=2,Rt=1,Ht=new Float32Array(Dt*Lt*Ct),Ut=new Float32Array(wt*Lt*Ct),Bt=new Float32Array(Rt*Lt*Ct);for(let kt=0;kt<Ct;kt++){let Wt=kt%3*2/3-1,Kt=kt>2?0:-1,Ft=[Wt,Kt,0,Wt+0.6666666666666666,Kt,0,Wt+0.6666666666666666,Kt+1,0,Wt,Kt,0,Wt+0.6666666666666666,Kt+1,0,Wt,Kt+1,0];Ht.set(Ft,Dt*Lt*kt),Ut.set(At,wt*Lt*kt);let Nt=[kt,kt,kt,kt,kt,kt];Bt.set(Nt,Rt*Lt*kt)}let Xt=new A;if(Xt.setAttribute("position",new g(Ht,Dt)),Xt.setAttribute("uv",new g(Ut,wt)),Xt.setAttribute("faceIndex",new g(Bt,Rt)),mt.push(Xt),xt>or)xt--}return{lodPlanes:mt,sizeLods:gt,sigmas:_t}}function dh(ft,mt,gt){let _t=new ls(ft,mt,gt);return _t.texture.mapping=Tr,_t.texture.name="PMREM.cubeUv",_t.scissorTest=!0,_t}function Ia(ft,mt,gt,_t,xt){ft.viewport.set(mt,gt,_t,xt),ft.scissor.set(mt,gt,_t,xt)}function Gp(ft,mt,gt){let _t=new Float32Array(Ds),xt=new e(0,1,0);return new $i({name:"SphericalGaussianBlur",defines:{n:Ds,CUBEUV_TEXEL_WIDTH:1/mt,CUBEUV_TEXEL_HEIGHT:1/gt,CUBEUV_MAX_MIP:`${ft}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:_t},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:xt}},vertexShader:fl(),fragmentShader:`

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
		`,blending:ms,depthTest:!1,depthWrite:!1})}function fh(){return new $i({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fl(),fragmentShader:`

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
		`,blending:ms,depthTest:!1,depthWrite:!1})}function ph(){return new $i({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ms,depthTest:!1,depthWrite:!1})}function fl(){return`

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
	`}function Vp(ft){let mt=new WeakMap,gt=null;function _t(Mt){if(Mt&&Mt.isTexture){let St=Mt.mapping,bt=St===se||St===xa,Et=St===ir||St===As;if(bt||Et){let Tt=mt.get(Mt),At=Tt!==void 0?Tt.texture.pmremVersion:0;if(Mt.isRenderTargetTexture&&Mt.pmremVersion!==At){if(gt===null)gt=new Re(ft);return Tt=bt?gt.fromEquirectangular(Mt,Tt):gt.fromCubemap(Mt,Tt),Tt.texture.pmremVersion=Mt.pmremVersion,mt.set(Mt,Tt),Tt.texture}else if(Tt!==void 0)return Tt.texture;else{let Ct=Mt.image;if(bt&&Ct&&Ct.height>0||Et&&Ct&&xt(Ct)){if(gt===null)gt=new Re(ft);return Tt=bt?gt.fromEquirectangular(Mt):gt.fromCubemap(Mt),Tt.texture.pmremVersion=Mt.pmremVersion,mt.set(Mt,Tt),Mt.addEventListener("dispose",vt),Tt.texture}else return null}}}return Mt}function xt(Mt){let St=0,bt=6;for(let Et=0;Et<bt;Et++)if(Mt[Et]!==void 0)St++;return St===bt}function vt(Mt){let St=Mt.target;St.removeEventListener("dispose",vt);let bt=mt.get(St);if(bt!==void 0)mt.delete(St),bt.dispose()}function yt(){if(mt=new WeakMap,gt!==null)gt.dispose(),gt=null}return{get:_t,dispose:yt}}function Wp(ft){let mt={};function gt(_t){if(mt[_t]!==void 0)return mt[_t];let xt;switch(_t){case"WEBGL_depth_texture":xt=ft.getExtension("WEBGL_depth_texture")||ft.getExtension("MOZ_WEBGL_depth_texture")||ft.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":xt=ft.getExtension("EXT_texture_filter_anisotropic")||ft.getExtension("MOZ_EXT_texture_filter_anisotropic")||ft.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":xt=ft.getExtension("WEBGL_compressed_texture_s3tc")||ft.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||ft.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":xt=ft.getExtension("WEBGL_compressed_texture_pvrtc")||ft.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:xt=ft.getExtension(_t)}return mt[_t]=xt,xt}return{has:function(_t){return gt(_t)!==null},init:function(){gt("EXT_color_buffer_float"),gt("WEBGL_clip_cull_distance"),gt("OES_texture_float_linear"),gt("EXT_color_buffer_half_float"),gt("WEBGL_multisampled_render_to_texture"),gt("WEBGL_render_shared_exponent")},get:function(_t){let xt=gt(_t);if(xt===null)er("THREE.WebGLRenderer: "+_t+" extension not supported.");return xt}}}function Xp(ft,mt,gt,_t){let xt={},vt=new WeakMap;function yt(Tt){let At=Tt.target;if(At.index!==null)mt.remove(At.index);for(let Lt in At.attributes)mt.remove(At.attributes[Lt]);At.removeEventListener("dispose",yt),delete xt[At.id];let Ct=vt.get(At);if(Ct)mt.remove(Ct),vt.delete(At);if(_t.releaseStatesOfGeometry(At),At.isInstancedBufferGeometry===!0)delete At._maxInstanceCount;gt.memory.geometries--}function Mt(Tt,At){if(xt[At.id]===!0)return At;return At.addEventListener("dispose",yt),xt[At.id]=!0,gt.memory.geometries++,At}function St(Tt){let At=Tt.attributes;for(let Ct in At)mt.update(At[Ct],ft.ARRAY_BUFFER)}function bt(Tt){let At=[],Ct=Tt.index,Lt=Tt.attributes.position,Dt=0;if(Ct!==null){let Ht=Ct.array;Dt=Ct.version;for(let Ut=0,Bt=Ht.length;Ut<Bt;Ut+=3){let Xt=Ht[Ut+0],kt=Ht[Ut+1],Wt=Ht[Ut+2];At.push(Xt,kt,kt,Wt,Wt,Xt)}}else if(Lt!==void 0){let Ht=Lt.array;Dt=Lt.version;for(let Ut=0,Bt=Ht.length/3-1;Ut<Bt;Ut+=3){let Xt=Ut+0,kt=Ut+1,Wt=Ut+2;At.push(Xt,kt,kt,Wt,Wt,Xt)}}else return;let wt=new((Go(At))?Sa:Ma)(At,1);wt.version=Dt;let Rt=vt.get(Tt);if(Rt)mt.remove(Rt);vt.set(Tt,wt)}function Et(Tt){let At=vt.get(Tt);if(At){let Ct=Tt.index;if(Ct!==null){if(At.version<Ct.version)bt(Tt)}}else bt(Tt);return vt.get(Tt)}return{get:Mt,update:St,getWireframeAttribute:Et}}function qp(ft,mt,gt){let _t;function xt(At){_t=At}let vt,yt;function Mt(At){vt=At.type,yt=At.bytesPerElement}function St(At,Ct){ft.drawElements(_t,Ct,vt,At*yt),gt.update(Ct,_t,1)}function bt(At,Ct,Lt){if(Lt===0)return;ft.drawElementsInstanced(_t,Ct,vt,At*yt,Lt),gt.update(Ct,_t,Lt)}function Et(At,Ct,Lt){if(Lt===0)return;mt.get("WEBGL_multi_draw").multiDrawElementsWEBGL(_t,Ct,0,vt,At,0,Lt);let wt=0;for(let Rt=0;Rt<Lt;Rt++)wt+=Ct[Rt];gt.update(wt,_t,1)}function Tt(At,Ct,Lt,Dt){if(Lt===0)return;let wt=mt.get("WEBGL_multi_draw");if(wt===null)for(let Rt=0;Rt<At.length;Rt++)bt(At[Rt]/yt,Ct[Rt],Dt[Rt]);else{wt.multiDrawElementsInstancedWEBGL(_t,Ct,0,vt,At,0,Dt,0,Lt);let Rt=0;for(let Ht=0;Ht<Lt;Ht++)Rt+=Ct[Ht]*Dt[Ht];gt.update(Rt,_t,1)}}this.setMode=xt,this.setIndex=Mt,this.render=St,this.renderInstances=bt,this.renderMultiDraw=Et,this.renderMultiDrawInstances=Tt}function Yp(ft){let mt={geometries:0,textures:0},gt={frame:0,calls:0,triangles:0,points:0,lines:0};function _t(vt,yt,Mt){switch(gt.calls++,yt){case ft.TRIANGLES:gt.triangles+=Mt*(vt/3);break;case ft.LINES:gt.lines+=Mt*(vt/2);break;case ft.LINE_STRIP:gt.lines+=Mt*(vt-1);break;case ft.LINE_LOOP:gt.lines+=Mt*vt;break;case ft.POINTS:gt.points+=Mt*vt;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",yt);break}}function xt(){gt.calls=0,gt.triangles=0,gt.points=0,gt.lines=0}return{memory:mt,render:gt,programs:null,autoReset:!0,reset:xt,update:_t}}function Zp(ft,mt,gt){let _t=new WeakMap,xt=new ni;function vt(yt,Mt,St){let bt=yt.morphTargetInfluences,Et=Mt.morphAttributes.position||Mt.morphAttributes.normal||Mt.morphAttributes.color,Tt=Et!==void 0?Et.length:0,At=_t.get(Mt);if(At===void 0||At.count!==Tt){let Ft=function(){Wt.dispose(),_t.delete(Mt),Mt.removeEventListener("dispose",Ft)};if(At!==void 0)At.texture.dispose();let Ct=Mt.morphAttributes.position!==void 0,Lt=Mt.morphAttributes.normal!==void 0,Dt=Mt.morphAttributes.color!==void 0,wt=Mt.morphAttributes.position||[],Rt=Mt.morphAttributes.normal||[],Ht=Mt.morphAttributes.color||[],Ut=0;if(Ct===!0)Ut=1;if(Lt===!0)Ut=2;if(Dt===!0)Ut=3;let Bt=Mt.attributes.position.count*Ut,Xt=1;if(Bt>mt.maxTextureSize)Xt=Math.ceil(Bt/mt.maxTextureSize),Bt=mt.maxTextureSize;let kt=new Float32Array(Bt*Xt*4*Tt),Wt=new ya(kt,Bt,Xt,Tt);Wt.type=_,Wt.needsUpdate=!0;let Kt=Ut*4;for(let Nt=0;Nt<Tt;Nt++){let Gt=wt[Nt],jt=Rt[Nt],nn=Ht[Nt],Qt=Bt*Xt*4*Nt;for(let ln=0;ln<Gt.count;ln++){let sn=ln*Kt;if(Ct===!0)xt.fromBufferAttribute(Gt,ln),kt[Qt+sn+0]=xt.x,kt[Qt+sn+1]=xt.y,kt[Qt+sn+2]=xt.z,kt[Qt+sn+3]=0;if(Lt===!0)xt.fromBufferAttribute(jt,ln),kt[Qt+sn+4]=xt.x,kt[Qt+sn+5]=xt.y,kt[Qt+sn+6]=xt.z,kt[Qt+sn+7]=0;if(Dt===!0)xt.fromBufferAttribute(nn,ln),kt[Qt+sn+8]=xt.x,kt[Qt+sn+9]=xt.y,kt[Qt+sn+10]=xt.z,kt[Qt+sn+11]=nn.itemSize===4?xt.w:1}}At={count:Tt,texture:Wt,size:new i(Bt,Xt)},_t.set(Mt,At),Mt.addEventListener("dispose",Ft)}if(yt.isInstancedMesh===!0&&yt.morphTexture!==null)St.getUniforms().setValue(ft,"morphTexture",yt.morphTexture,gt);else{let Ct=0;for(let Dt=0;Dt<bt.length;Dt++)Ct+=bt[Dt];let Lt=Mt.morphTargetsRelative?1:1-Ct;St.getUniforms().setValue(ft,"morphTargetBaseInfluence",Lt),St.getUniforms().setValue(ft,"morphTargetInfluences",bt)}St.getUniforms().setValue(ft,"morphTargetsTexture",At.texture,gt),St.getUniforms().setValue(ft,"morphTargetsTextureSize",At.size)}return{update:vt}}function Jp(ft,mt,gt,_t){let xt=new WeakMap;function vt(St){let bt=_t.render.frame,Et=St.geometry,Tt=mt.get(St,Et);if(xt.get(Tt)!==bt)mt.update(Tt),xt.set(Tt,bt);if(St.isInstancedMesh){if(St.hasEventListener("dispose",Mt)===!1)St.addEventListener("dispose",Mt);if(xt.get(St)!==bt){if(gt.update(St.instanceMatrix,ft.ARRAY_BUFFER),St.instanceColor!==null)gt.update(St.instanceColor,ft.ARRAY_BUFFER);xt.set(St,bt)}}if(St.isSkinnedMesh){let At=St.skeleton;if(xt.get(At)!==bt)At.update(),xt.set(At,bt)}return Tt}function yt(){xt=new WeakMap}function Mt(St){let bt=St.target;if(bt.removeEventListener("dispose",Mt),gt.remove(bt.instanceMatrix),bt.instanceColor!==null)gt.remove(bt.instanceColor)}return{update:vt,dispose:yt}}var Dh=new m,mh=new Ta(1,1),Uh=new ya,Nh=new Qe,Fh=new Ea,gh=[],_h=[],xh=new Float32Array(16),vh=new Float32Array(9),yh=new Float32Array(4);function lr(ft,mt,gt){let _t=ft[0];if(_t<=0||_t>0)return ft;let xt=mt*gt,vt=gh[xt];if(vt===void 0)vt=new Float32Array(xt),gh[xt]=vt;if(mt!==0){_t.toArray(vt,0);for(let yt=1,Mt=0;yt!==mt;++yt)Mt+=gt,ft[yt].toArray(vt,Mt)}return vt}function xi(ft,mt){if(ft.length!==mt.length)return!1;for(let gt=0,_t=ft.length;gt<_t;gt++)if(ft[gt]!==mt[gt])return!1;return!0}function vi(ft,mt){for(let gt=0,_t=mt.length;gt<_t;gt++)ft[gt]=mt[gt]}function La(ft,mt){let gt=_h[mt];if(gt===void 0)gt=new Int32Array(mt),_h[mt]=gt;for(let _t=0;_t!==mt;++_t)gt[_t]=ft.allocateTextureUnit();return gt}function $p(ft,mt){let gt=this.cache;if(gt[0]===mt)return;ft.uniform1f(this.addr,mt),gt[0]=mt}function Kp(ft,mt){let gt=this.cache;if(mt.x!==void 0){if(gt[0]!==mt.x||gt[1]!==mt.y)ft.uniform2f(this.addr,mt.x,mt.y),gt[0]=mt.x,gt[1]=mt.y}else{if(xi(gt,mt))return;ft.uniform2fv(this.addr,mt),vi(gt,mt)}}function Qp(ft,mt){let gt=this.cache;if(mt.x!==void 0){if(gt[0]!==mt.x||gt[1]!==mt.y||gt[2]!==mt.z)ft.uniform3f(this.addr,mt.x,mt.y,mt.z),gt[0]=mt.x,gt[1]=mt.y,gt[2]=mt.z}else if(mt.r!==void 0){if(gt[0]!==mt.r||gt[1]!==mt.g||gt[2]!==mt.b)ft.uniform3f(this.addr,mt.r,mt.g,mt.b),gt[0]=mt.r,gt[1]=mt.g,gt[2]=mt.b}else{if(xi(gt,mt))return;ft.uniform3fv(this.addr,mt),vi(gt,mt)}}function jp(ft,mt){let gt=this.cache;if(mt.x!==void 0){if(gt[0]!==mt.x||gt[1]!==mt.y||gt[2]!==mt.z||gt[3]!==mt.w)ft.uniform4f(this.addr,mt.x,mt.y,mt.z,mt.w),gt[0]=mt.x,gt[1]=mt.y,gt[2]=mt.z,gt[3]=mt.w}else{if(xi(gt,mt))return;ft.uniform4fv(this.addr,mt),vi(gt,mt)}}function tm(ft,mt){let gt=this.cache,_t=mt.elements;if(_t===void 0){if(xi(gt,mt))return;ft.uniformMatrix2fv(this.addr,!1,mt),vi(gt,mt)}else{if(xi(gt,_t))return;yh.set(_t),ft.uniformMatrix2fv(this.addr,!1,yh),vi(gt,_t)}}function em(ft,mt){let gt=this.cache,_t=mt.elements;if(_t===void 0){if(xi(gt,mt))return;ft.uniformMatrix3fv(this.addr,!1,mt),vi(gt,mt)}else{if(xi(gt,_t))return;vh.set(_t),ft.uniformMatrix3fv(this.addr,!1,vh),vi(gt,_t)}}function nm(ft,mt){let gt=this.cache,_t=mt.elements;if(_t===void 0){if(xi(gt,mt))return;ft.uniformMatrix4fv(this.addr,!1,mt),vi(gt,mt)}else{if(xi(gt,_t))return;xh.set(_t),ft.uniformMatrix4fv(this.addr,!1,xh),vi(gt,_t)}}function im(ft,mt){let gt=this.cache;if(gt[0]===mt)return;ft.uniform1i(this.addr,mt),gt[0]=mt}function sm(ft,mt){let gt=this.cache;if(mt.x!==void 0){if(gt[0]!==mt.x||gt[1]!==mt.y)ft.uniform2i(this.addr,mt.x,mt.y),gt[0]=mt.x,gt[1]=mt.y}else{if(xi(gt,mt))return;ft.uniform2iv(this.addr,mt),vi(gt,mt)}}function rm(ft,mt){let gt=this.cache;if(mt.x!==void 0){if(gt[0]!==mt.x||gt[1]!==mt.y||gt[2]!==mt.z)ft.uniform3i(this.addr,mt.x,mt.y,mt.z),gt[0]=mt.x,gt[1]=mt.y,gt[2]=mt.z}else{if(xi(gt,mt))return;ft.uniform3iv(this.addr,mt),vi(gt,mt)}}function am(ft,mt){let gt=this.cache;if(mt.x!==void 0){if(gt[0]!==mt.x||gt[1]!==mt.y||gt[2]!==mt.z||gt[3]!==mt.w)ft.uniform4i(this.addr,mt.x,mt.y,mt.z,mt.w),gt[0]=mt.x,gt[1]=mt.y,gt[2]=mt.z,gt[3]=mt.w}else{if(xi(gt,mt))return;ft.uniform4iv(this.addr,mt),vi(gt,mt)}}function om(ft,mt){let gt=this.cache;if(gt[0]===mt)return;ft.uniform1ui(this.addr,mt),gt[0]=mt}function lm(ft,mt){let gt=this.cache;if(mt.x!==void 0){if(gt[0]!==mt.x||gt[1]!==mt.y)ft.uniform2ui(this.addr,mt.x,mt.y),gt[0]=mt.x,gt[1]=mt.y}else{if(xi(gt,mt))return;ft.uniform2uiv(this.addr,mt),vi(gt,mt)}}function cm(ft,mt){let gt=this.cache;if(mt.x!==void 0){if(gt[0]!==mt.x||gt[1]!==mt.y||gt[2]!==mt.z)ft.uniform3ui(this.addr,mt.x,mt.y,mt.z),gt[0]=mt.x,gt[1]=mt.y,gt[2]=mt.z}else{if(xi(gt,mt))return;ft.uniform3uiv(this.addr,mt),vi(gt,mt)}}function hm(ft,mt){let gt=this.cache;if(mt.x!==void 0){if(gt[0]!==mt.x||gt[1]!==mt.y||gt[2]!==mt.z||gt[3]!==mt.w)ft.uniform4ui(this.addr,mt.x,mt.y,mt.z,mt.w),gt[0]=mt.x,gt[1]=mt.y,gt[2]=mt.z,gt[3]=mt.w}else{if(xi(gt,mt))return;ft.uniform4uiv(this.addr,mt),vi(gt,mt)}}function um(ft,mt,gt){let _t=this.cache,xt=gt.allocateTextureUnit();if(_t[0]!==xt)ft.uniform1i(this.addr,xt),_t[0]=xt;let vt;if(this.type===ft.SAMPLER_2D_SHADOW)mh.compareFunction=Bo,vt=mh;else vt=Dh;gt.setTexture2D(mt||vt,xt)}function dm(ft,mt,gt){let _t=this.cache,xt=gt.allocateTextureUnit();if(_t[0]!==xt)ft.uniform1i(this.addr,xt),_t[0]=xt;gt.setTexture3D(mt||Nh,xt)}function fm(ft,mt,gt){let _t=this.cache,xt=gt.allocateTextureUnit();if(_t[0]!==xt)ft.uniform1i(this.addr,xt),_t[0]=xt;gt.setTextureCube(mt||Fh,xt)}function pm(ft,mt,gt){let _t=this.cache,xt=gt.allocateTextureUnit();if(_t[0]!==xt)ft.uniform1i(this.addr,xt),_t[0]=xt;gt.setTexture2DArray(mt||Uh,xt)}function mm(ft){switch(ft){case 5126:return $p;case 35664:return Kp;case 35665:return Qp;case 35666:return jp;case 35674:return tm;case 35675:return em;case 35676:return nm;case 5124:case 35670:return im;case 35667:case 35671:return sm;case 35668:case 35672:return rm;case 35669:case 35673:return am;case 5125:return om;case 36294:return lm;case 36295:return cm;case 36296:return hm;case 35678:case 36198:case 36298:case 36306:case 35682:return um;case 35679:case 36299:case 36307:return dm;case 35680:case 36300:case 36308:case 36293:return fm;case 36289:case 36303:case 36311:case 36292:return pm}}function gm(ft,mt){ft.uniform1fv(this.addr,mt)}function _m(ft,mt){let gt=lr(mt,this.size,2);ft.uniform2fv(this.addr,gt)}function xm(ft,mt){let gt=lr(mt,this.size,3);ft.uniform3fv(this.addr,gt)}function vm(ft,mt){let gt=lr(mt,this.size,4);ft.uniform4fv(this.addr,gt)}function ym(ft,mt){let gt=lr(mt,this.size,4);ft.uniformMatrix2fv(this.addr,!1,gt)}function Mm(ft,mt){let gt=lr(mt,this.size,9);ft.uniformMatrix3fv(this.addr,!1,gt)}function Sm(ft,mt){let gt=lr(mt,this.size,16);ft.uniformMatrix4fv(this.addr,!1,gt)}function bm(ft,mt){ft.uniform1iv(this.addr,mt)}function Em(ft,mt){ft.uniform2iv(this.addr,mt)}function Tm(ft,mt){ft.uniform3iv(this.addr,mt)}function Am(ft,mt){ft.uniform4iv(this.addr,mt)}function wm(ft,mt){ft.uniform1uiv(this.addr,mt)}function Rm(ft,mt){ft.uniform2uiv(this.addr,mt)}function Cm(ft,mt){ft.uniform3uiv(this.addr,mt)}function Im(ft,mt){ft.uniform4uiv(this.addr,mt)}function Pm(ft,mt,gt){let _t=this.cache,xt=mt.length,vt=La(gt,xt);if(!xi(_t,vt))ft.uniform1iv(this.addr,vt),vi(_t,vt);for(let yt=0;yt!==xt;++yt)gt.setTexture2D(mt[yt]||Dh,vt[yt])}function Lm(ft,mt,gt){let _t=this.cache,xt=mt.length,vt=La(gt,xt);if(!xi(_t,vt))ft.uniform1iv(this.addr,vt),vi(_t,vt);for(let yt=0;yt!==xt;++yt)gt.setTexture3D(mt[yt]||Nh,vt[yt])}function Dm(ft,mt,gt){let _t=this.cache,xt=mt.length,vt=La(gt,xt);if(!xi(_t,vt))ft.uniform1iv(this.addr,vt),vi(_t,vt);for(let yt=0;yt!==xt;++yt)gt.setTextureCube(mt[yt]||Fh,vt[yt])}function Um(ft,mt,gt){let _t=this.cache,xt=mt.length,vt=La(gt,xt);if(!xi(_t,vt))ft.uniform1iv(this.addr,vt),vi(_t,vt);for(let yt=0;yt!==xt;++yt)gt.setTexture2DArray(mt[yt]||Uh,vt[yt])}function Nm(ft){switch(ft){case 5126:return gm;case 35664:return _m;case 35665:return xm;case 35666:return vm;case 35674:return ym;case 35675:return Mm;case 35676:return Sm;case 5124:case 35670:return bm;case 35667:case 35671:return Em;case 35668:case 35672:return Tm;case 35669:case 35673:return Am;case 5125:return wm;case 36294:return Rm;case 36295:return Cm;case 36296:return Im;case 35678:case 36198:case 36298:case 36306:case 35682:return Pm;case 35679:case 36299:case 36307:return Lm;case 35680:case 36300:case 36308:case 36293:return Dm;case 36289:case 36303:case 36311:case 36292:return Um}}class Oh{constructor(ft,mt,gt){this.id=ft,this.addr=gt,this.cache=[],this.type=mt.type,this.setValue=mm(mt.type)}}class Bh{constructor(ft,mt,gt){this.id=ft,this.addr=gt,this.cache=[],this.type=mt.type,this.size=mt.size,this.setValue=Nm(mt.type)}}class zh{constructor(ft){this.id=ft,this.seq=[],this.map={}}setValue(ft,mt,gt){let _t=this.seq;for(let xt=0,vt=_t.length;xt!==vt;++xt){let yt=_t[xt];yt.setValue(ft,mt[yt.id],gt)}}}var ul=/(\w+)(\])?(\[|\.)?/g;function Mh(ft,mt){ft.seq.push(mt),ft.map[mt.id]=mt}function Fm(ft,mt,gt){let _t=ft.name,xt=_t.length;ul.lastIndex=0;while(!0){let vt=ul.exec(_t),yt=ul.lastIndex,Mt=vt[1],St=vt[2]==="]",bt=vt[3];if(St)Mt=Mt|0;if(bt===void 0||bt==="["&&yt+2===xt){Mh(gt,bt===void 0?new Oh(Mt,ft,mt):new Bh(Mt,ft,mt));break}else{let Tt=gt.map[Mt];if(Tt===void 0)Tt=new zh(Mt),Mh(gt,Tt);gt=Tt}}}class Dr{constructor(ft,mt){this.seq=[],this.map={};let gt=ft.getProgramParameter(mt,ft.ACTIVE_UNIFORMS);for(let _t=0;_t<gt;++_t){let xt=ft.getActiveUniform(mt,_t),vt=ft.getUniformLocation(mt,xt.name);Fm(xt,vt,this)}}setValue(ft,mt,gt,_t){let xt=this.map[mt];if(xt!==void 0)xt.setValue(ft,gt,_t)}setOptional(ft,mt,gt){let _t=mt[gt];if(_t!==void 0)this.setValue(ft,gt,_t)}static upload(ft,mt,gt,_t){for(let xt=0,vt=mt.length;xt!==vt;++xt){let yt=mt[xt],Mt=gt[yt.id];if(Mt.needsUpdate!==!1)yt.setValue(ft,Mt.value,_t)}}static seqWithValue(ft,mt){let gt=[];for(let _t=0,xt=ft.length;_t!==xt;++_t){let vt=ft[_t];if(vt.id in mt)gt.push(vt)}return gt}}function Sh(ft,mt,gt){let _t=ft.createShader(mt);return ft.shaderSource(_t,gt),ft.compileShader(_t),_t}var Om=37297,Bm=0;function zm(ft,mt){let gt=ft.split(`
`),_t=[],xt=Math.max(mt-6,0),vt=Math.min(mt+6,gt.length);for(let yt=xt;yt<vt;yt++){let Mt=yt+1;_t.push(`${Mt===mt?">":" "} ${Mt}: ${gt[yt]}`)}return _t.join(`
`)}var bh=new Zn;function km(ft){o._getMatrix(bh,o.workingColorSpace,ft);let mt=`mat3( ${bh.elements.map((gt)=>gt.toFixed(4))} )`;switch(o.getTransfer(ft)){case Oo:return[mt,"LinearTransferOETF"];case li:return[mt,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",ft),[mt,"LinearTransferOETF"]}}function Eh(ft,mt,gt){let _t=ft.getShaderParameter(mt,ft.COMPILE_STATUS),vt=(ft.getShaderInfoLog(mt)||"").trim();if(_t&&vt==="")return"";let yt=/ERROR: 0:(\d+)/.exec(vt);if(yt){let Mt=parseInt(yt[1]);return gt.toUpperCase()+`

`+vt+`

`+zm(ft.getShaderSource(mt),Mt)}else return vt}function Hm(ft,mt){let gt=km(mt);return[`vec4 ${ft}( vec4 value ) {`,`	return ${gt[1]}( vec4( value.rgb * ${gt[0]}, value.a ) );`,"}"].join(`
`)}function Gm(ft,mt){let gt;switch(mt){case Lc:gt="Linear";break;case Dc:gt="Reinhard";break;case Uc:gt="Cineon";break;case Be:gt="ACESFilmic";break;case Fc:gt="AgX";break;case Oc:gt="Neutral";break;case Nc:gt="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",mt),gt="Linear"}return"vec3 "+ft+"( vec3 color ) { return "+gt+"ToneMapping( color ); }"}var Pa=new e;function Vm(){o.getLuminanceCoefficients(Pa);let ft=Pa.x.toFixed(4),mt=Pa.y.toFixed(4),gt=Pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${ft}, ${mt}, ${gt} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Wm(ft){return[ft.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",ft.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lr).join(`
`)}function Xm(ft){let mt=[];for(let gt in ft){let _t=ft[gt];if(_t===!1)continue;mt.push("#define "+gt+" "+_t)}return mt.join(`
`)}function qm(ft,mt){let gt={},_t=ft.getProgramParameter(mt,ft.ACTIVE_ATTRIBUTES);for(let xt=0;xt<_t;xt++){let vt=ft.getActiveAttrib(mt,xt),yt=vt.name,Mt=1;if(vt.type===ft.FLOAT_MAT2)Mt=2;if(vt.type===ft.FLOAT_MAT3)Mt=3;if(vt.type===ft.FLOAT_MAT4)Mt=4;gt[yt]={type:vt.type,location:ft.getAttribLocation(mt,yt),locationSize:Mt}}return gt}function Lr(ft){return ft!==""}function Th(ft,mt){let gt=mt.numSpotLightShadows+mt.numSpotLightMaps-mt.numSpotLightShadowsWithMaps;return ft.replace(/NUM_DIR_LIGHTS/g,mt.numDirLights).replace(/NUM_SPOT_LIGHTS/g,mt.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,mt.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,gt).replace(/NUM_RECT_AREA_LIGHTS/g,mt.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,mt.numPointLights).replace(/NUM_HEMI_LIGHTS/g,mt.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,mt.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,mt.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,mt.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,mt.numPointLightShadows)}function Ah(ft,mt){return ft.replace(/NUM_CLIPPING_PLANES/g,mt.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,mt.numClippingPlanes-mt.numClipIntersection)}var Ym=/^[ \t]*#include +<([\w\d./]+)>/gm;function dl(ft){return ft.replace(Ym,Jm)}var Zm=new Map;function Jm(ft,mt){let gt=Jn[mt];if(gt===void 0){let _t=Zm.get(mt);if(_t!==void 0)gt=Jn[_t],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',mt,_t);else throw Error("Can not resolve #include <"+mt+">")}return dl(gt)}var $m=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wh(ft){return ft.replace($m,Km)}function Km(ft,mt,gt,_t){let xt="";for(let vt=parseInt(mt);vt<parseInt(gt);vt++)xt+=_t.replace(/\[\s*i\s*\]/g,"[ "+vt+" ]").replace(/UNROLLED_LOOP_INDEX/g,vt);return xt}function Rh(ft){let mt=`precision ${ft.precision} float;
	precision ${ft.precision} int;
	precision ${ft.precision} sampler2D;
	precision ${ft.precision} samplerCube;
	precision ${ft.precision} sampler3D;
	precision ${ft.precision} sampler2DArray;
	precision ${ft.precision} sampler2DShadow;
	precision ${ft.precision} samplerCubeShadow;
	precision ${ft.precision} sampler2DArrayShadow;
	precision ${ft.precision} isampler2D;
	precision ${ft.precision} isampler3D;
	precision ${ft.precision} isamplerCube;
	precision ${ft.precision} isampler2DArray;
	precision ${ft.precision} usampler2D;
	precision ${ft.precision} usampler3D;
	precision ${ft.precision} usamplerCube;
	precision ${ft.precision} usampler2DArray;
	`;if(ft.precision==="highp")mt+=`
#define HIGH_PRECISION`;else if(ft.precision==="mediump")mt+=`
#define MEDIUM_PRECISION`;else if(ft.precision==="lowp")mt+=`
#define LOW_PRECISION`;return mt}function Qm(ft){let mt="SHADOWMAP_TYPE_BASIC";if(ft.shadowMapType===fo)mt="SHADOWMAP_TYPE_PCF";else if(ft.shadowMapType===lc)mt="SHADOWMAP_TYPE_PCF_SOFT";else if(ft.shadowMapType===Ji)mt="SHADOWMAP_TYPE_VSM";return mt}function jm(ft){let mt="ENVMAP_TYPE_CUBE";if(ft.envMap)switch(ft.envMapMode){case ir:case As:mt="ENVMAP_TYPE_CUBE";break;case Tr:mt="ENVMAP_TYPE_CUBE_UV";break}return mt}function tg(ft){let mt="ENVMAP_MODE_REFLECTION";if(ft.envMap)switch(ft.envMapMode){case As:mt="ENVMAP_MODE_REFRACTION";break}return mt}function eg(ft){let mt="ENVMAP_BLENDING_NONE";if(ft.envMap)switch(ft.combine){case Cc:mt="ENVMAP_BLENDING_MULTIPLY";break;case Ic:mt="ENVMAP_BLENDING_MIX";break;case Pc:mt="ENVMAP_BLENDING_ADD";break}return mt}function ng(ft){let mt=ft.envMapCubeUVHeight;if(mt===null)return null;let gt=Math.log2(mt)-2,_t=1/mt;return{texelWidth:1/(3*Math.max(Math.pow(2,gt),112)),texelHeight:_t,maxMip:gt}}function ig(ft,mt,gt,_t){let xt=ft.getContext(),{defines:vt,vertexShader:yt,fragmentShader:Mt}=gt,St=Qm(gt),bt=jm(gt),Et=tg(gt),Tt=eg(gt),At=ng(gt),Ct=Wm(gt),Lt=Xm(vt),Dt=xt.createProgram(),wt,Rt,Ht=gt.glslVersion?"#version "+gt.glslVersion+`
`:"";if(gt.isRawShaderMaterial){if(wt=["#define SHADER_TYPE "+gt.shaderType,"#define SHADER_NAME "+gt.shaderName,Lt].filter(Lr).join(`
`),wt.length>0)wt+=`
`;if(Rt=["#define SHADER_TYPE "+gt.shaderType,"#define SHADER_NAME "+gt.shaderName,Lt].filter(Lr).join(`
`),Rt.length>0)Rt+=`
`}else wt=[Rh(gt),"#define SHADER_TYPE "+gt.shaderType,"#define SHADER_NAME "+gt.shaderName,Lt,gt.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",gt.batching?"#define USE_BATCHING":"",gt.batchingColor?"#define USE_BATCHING_COLOR":"",gt.instancing?"#define USE_INSTANCING":"",gt.instancingColor?"#define USE_INSTANCING_COLOR":"",gt.instancingMorph?"#define USE_INSTANCING_MORPH":"",gt.useFog&&gt.fog?"#define USE_FOG":"",gt.useFog&&gt.fogExp2?"#define FOG_EXP2":"",gt.map?"#define USE_MAP":"",gt.envMap?"#define USE_ENVMAP":"",gt.envMap?"#define "+Et:"",gt.lightMap?"#define USE_LIGHTMAP":"",gt.aoMap?"#define USE_AOMAP":"",gt.bumpMap?"#define USE_BUMPMAP":"",gt.normalMap?"#define USE_NORMALMAP":"",gt.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",gt.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",gt.displacementMap?"#define USE_DISPLACEMENTMAP":"",gt.emissiveMap?"#define USE_EMISSIVEMAP":"",gt.anisotropy?"#define USE_ANISOTROPY":"",gt.anisotropyMap?"#define USE_ANISOTROPYMAP":"",gt.clearcoatMap?"#define USE_CLEARCOATMAP":"",gt.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",gt.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",gt.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",gt.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",gt.specularMap?"#define USE_SPECULARMAP":"",gt.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",gt.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",gt.roughnessMap?"#define USE_ROUGHNESSMAP":"",gt.metalnessMap?"#define USE_METALNESSMAP":"",gt.alphaMap?"#define USE_ALPHAMAP":"",gt.alphaHash?"#define USE_ALPHAHASH":"",gt.transmission?"#define USE_TRANSMISSION":"",gt.transmissionMap?"#define USE_TRANSMISSIONMAP":"",gt.thicknessMap?"#define USE_THICKNESSMAP":"",gt.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",gt.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",gt.mapUv?"#define MAP_UV "+gt.mapUv:"",gt.alphaMapUv?"#define ALPHAMAP_UV "+gt.alphaMapUv:"",gt.lightMapUv?"#define LIGHTMAP_UV "+gt.lightMapUv:"",gt.aoMapUv?"#define AOMAP_UV "+gt.aoMapUv:"",gt.emissiveMapUv?"#define EMISSIVEMAP_UV "+gt.emissiveMapUv:"",gt.bumpMapUv?"#define BUMPMAP_UV "+gt.bumpMapUv:"",gt.normalMapUv?"#define NORMALMAP_UV "+gt.normalMapUv:"",gt.displacementMapUv?"#define DISPLACEMENTMAP_UV "+gt.displacementMapUv:"",gt.metalnessMapUv?"#define METALNESSMAP_UV "+gt.metalnessMapUv:"",gt.roughnessMapUv?"#define ROUGHNESSMAP_UV "+gt.roughnessMapUv:"",gt.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+gt.anisotropyMapUv:"",gt.clearcoatMapUv?"#define CLEARCOATMAP_UV "+gt.clearcoatMapUv:"",gt.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+gt.clearcoatNormalMapUv:"",gt.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+gt.clearcoatRoughnessMapUv:"",gt.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+gt.iridescenceMapUv:"",gt.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+gt.iridescenceThicknessMapUv:"",gt.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+gt.sheenColorMapUv:"",gt.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+gt.sheenRoughnessMapUv:"",gt.specularMapUv?"#define SPECULARMAP_UV "+gt.specularMapUv:"",gt.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+gt.specularColorMapUv:"",gt.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+gt.specularIntensityMapUv:"",gt.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+gt.transmissionMapUv:"",gt.thicknessMapUv?"#define THICKNESSMAP_UV "+gt.thicknessMapUv:"",gt.vertexTangents&&gt.flatShading===!1?"#define USE_TANGENT":"",gt.vertexColors?"#define USE_COLOR":"",gt.vertexAlphas?"#define USE_COLOR_ALPHA":"",gt.vertexUv1s?"#define USE_UV1":"",gt.vertexUv2s?"#define USE_UV2":"",gt.vertexUv3s?"#define USE_UV3":"",gt.pointsUvs?"#define USE_POINTS_UV":"",gt.flatShading?"#define FLAT_SHADED":"",gt.skinning?"#define USE_SKINNING":"",gt.morphTargets?"#define USE_MORPHTARGETS":"",gt.morphNormals&&gt.flatShading===!1?"#define USE_MORPHNORMALS":"",gt.morphColors?"#define USE_MORPHCOLORS":"",gt.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+gt.morphTextureStride:"",gt.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+gt.morphTargetsCount:"",gt.doubleSided?"#define DOUBLE_SIDED":"",gt.flipSided?"#define FLIP_SIDED":"",gt.shadowMapEnabled?"#define USE_SHADOWMAP":"",gt.shadowMapEnabled?"#define "+St:"",gt.sizeAttenuation?"#define USE_SIZEATTENUATION":"",gt.numLightProbes>0?"#define USE_LIGHT_PROBES":"",gt.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",gt.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Lr).join(`
`),Rt=[Rh(gt),"#define SHADER_TYPE "+gt.shaderType,"#define SHADER_NAME "+gt.shaderName,Lt,gt.useFog&&gt.fog?"#define USE_FOG":"",gt.useFog&&gt.fogExp2?"#define FOG_EXP2":"",gt.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",gt.map?"#define USE_MAP":"",gt.matcap?"#define USE_MATCAP":"",gt.envMap?"#define USE_ENVMAP":"",gt.envMap?"#define "+bt:"",gt.envMap?"#define "+Et:"",gt.envMap?"#define "+Tt:"",At?"#define CUBEUV_TEXEL_WIDTH "+At.texelWidth:"",At?"#define CUBEUV_TEXEL_HEIGHT "+At.texelHeight:"",At?"#define CUBEUV_MAX_MIP "+At.maxMip+".0":"",gt.lightMap?"#define USE_LIGHTMAP":"",gt.aoMap?"#define USE_AOMAP":"",gt.bumpMap?"#define USE_BUMPMAP":"",gt.normalMap?"#define USE_NORMALMAP":"",gt.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",gt.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",gt.emissiveMap?"#define USE_EMISSIVEMAP":"",gt.anisotropy?"#define USE_ANISOTROPY":"",gt.anisotropyMap?"#define USE_ANISOTROPYMAP":"",gt.clearcoat?"#define USE_CLEARCOAT":"",gt.clearcoatMap?"#define USE_CLEARCOATMAP":"",gt.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",gt.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",gt.dispersion?"#define USE_DISPERSION":"",gt.iridescence?"#define USE_IRIDESCENCE":"",gt.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",gt.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",gt.specularMap?"#define USE_SPECULARMAP":"",gt.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",gt.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",gt.roughnessMap?"#define USE_ROUGHNESSMAP":"",gt.metalnessMap?"#define USE_METALNESSMAP":"",gt.alphaMap?"#define USE_ALPHAMAP":"",gt.alphaTest?"#define USE_ALPHATEST":"",gt.alphaHash?"#define USE_ALPHAHASH":"",gt.sheen?"#define USE_SHEEN":"",gt.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",gt.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",gt.transmission?"#define USE_TRANSMISSION":"",gt.transmissionMap?"#define USE_TRANSMISSIONMAP":"",gt.thicknessMap?"#define USE_THICKNESSMAP":"",gt.vertexTangents&&gt.flatShading===!1?"#define USE_TANGENT":"",gt.vertexColors||gt.instancingColor||gt.batchingColor?"#define USE_COLOR":"",gt.vertexAlphas?"#define USE_COLOR_ALPHA":"",gt.vertexUv1s?"#define USE_UV1":"",gt.vertexUv2s?"#define USE_UV2":"",gt.vertexUv3s?"#define USE_UV3":"",gt.pointsUvs?"#define USE_POINTS_UV":"",gt.gradientMap?"#define USE_GRADIENTMAP":"",gt.flatShading?"#define FLAT_SHADED":"",gt.doubleSided?"#define DOUBLE_SIDED":"",gt.flipSided?"#define FLIP_SIDED":"",gt.shadowMapEnabled?"#define USE_SHADOWMAP":"",gt.shadowMapEnabled?"#define "+St:"",gt.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",gt.numLightProbes>0?"#define USE_LIGHT_PROBES":"",gt.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",gt.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",gt.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",gt.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",gt.toneMapping!==os?"#define TONE_MAPPING":"",gt.toneMapping!==os?Jn.tonemapping_pars_fragment:"",gt.toneMapping!==os?Gm("toneMapping",gt.toneMapping):"",gt.dithering?"#define DITHERING":"",gt.opaque?"#define OPAQUE":"",Jn.colorspace_pars_fragment,Hm("linearToOutputTexel",gt.outputColorSpace),Vm(),gt.useDepthPacking?"#define DEPTH_PACKING "+gt.depthPacking:"",`
`].filter(Lr).join(`
`);if(yt=dl(yt),yt=Th(yt,gt),yt=Ah(yt,gt),Mt=dl(Mt),Mt=Th(Mt,gt),Mt=Ah(Mt,gt),yt=wh(yt),Mt=wh(Mt),gt.isRawShaderMaterial!==!0)Ht=`#version 300 es
`,wt=[Ct,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+wt,Rt=["#define varying in",gt.glslVersion===zo?"":"layout(location = 0) out highp vec4 pc_fragColor;",gt.glslVersion===zo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+Rt;let Ut=Ht+wt+yt,Bt=Ht+Rt+Mt,Xt=Sh(xt,xt.VERTEX_SHADER,Ut),kt=Sh(xt,xt.FRAGMENT_SHADER,Bt);if(xt.attachShader(Dt,Xt),xt.attachShader(Dt,kt),gt.index0AttributeName!==void 0)xt.bindAttribLocation(Dt,0,gt.index0AttributeName);else if(gt.morphTargets===!0)xt.bindAttribLocation(Dt,0,"position");xt.linkProgram(Dt);function Wt(Gt){if(ft.debug.checkShaderErrors){let jt=xt.getProgramInfoLog(Dt)||"",nn=xt.getShaderInfoLog(Xt)||"",Qt=xt.getShaderInfoLog(kt)||"",ln=jt.trim(),sn=nn.trim(),un=Qt.trim(),tn=!0,vn=!0;if(xt.getProgramParameter(Dt,xt.LINK_STATUS)===!1)if(tn=!1,typeof ft.debug.onShaderError==="function")ft.debug.onShaderError(xt,Dt,Xt,kt);else{let En=Eh(xt,Xt,"vertex"),Gn=Eh(xt,kt,"fragment");console.error("THREE.WebGLProgram: Shader Error "+xt.getError()+" - VALIDATE_STATUS "+xt.getProgramParameter(Dt,xt.VALIDATE_STATUS)+`

Material Name: `+Gt.name+`
Material Type: `+Gt.type+`

Program Info Log: `+ln+`
`+En+`
`+Gn)}else if(ln!=="")console.warn("THREE.WebGLProgram: Program Info Log:",ln);else if(sn===""||un==="")vn=!1;if(vn)Gt.diagnostics={runnable:tn,programLog:ln,vertexShader:{log:sn,prefix:wt},fragmentShader:{log:un,prefix:Rt}}}xt.deleteShader(Xt),xt.deleteShader(kt),Kt=new Dr(xt,Dt),Ft=qm(xt,Dt)}let Kt;this.getUniforms=function(){if(Kt===void 0)Wt(this);return Kt};let Ft;this.getAttributes=function(){if(Ft===void 0)Wt(this);return Ft};let Nt=gt.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(Nt===!1)Nt=xt.getProgramParameter(Dt,Om);return Nt},this.destroy=function(){_t.releaseStatesOfProgram(this),xt.deleteProgram(Dt),this.program=void 0},this.type=gt.shaderType,this.name=gt.shaderName,this.id=Bm++,this.cacheKey=mt,this.usedTimes=1,this.program=Dt,this.vertexShader=Xt,this.fragmentShader=kt,this}var sg=0;class kh{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(ft){let{vertexShader:mt,fragmentShader:gt}=ft,_t=this._getShaderStage(mt),xt=this._getShaderStage(gt),vt=this._getShaderCacheForMaterial(ft);if(vt.has(_t)===!1)vt.add(_t),_t.usedTimes++;if(vt.has(xt)===!1)vt.add(xt),xt.usedTimes++;return this}remove(ft){let mt=this.materialCache.get(ft);for(let gt of mt)if(gt.usedTimes--,gt.usedTimes===0)this.shaderCache.delete(gt.code);return this.materialCache.delete(ft),this}getVertexShaderID(ft){return this._getShaderStage(ft.vertexShader).id}getFragmentShaderID(ft){return this._getShaderStage(ft.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(ft){let mt=this.materialCache,gt=mt.get(ft);if(gt===void 0)gt=new Set,mt.set(ft,gt);return gt}_getShaderStage(ft){let mt=this.shaderCache,gt=mt.get(ft);if(gt===void 0)gt=new Hh(ft),mt.set(ft,gt);return gt}}class Hh{constructor(ft){this.id=sg++,this.code=ft,this.usedTimes=0}}function rg(ft,mt,gt,_t,xt,vt,yt){let Mt=new Cr,St=new kh,bt=new Set,Et=[],{logarithmicDepthBuffer:Tt,vertexTextures:At,precision:Ct}=xt,Lt={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function Dt(Ft){if(bt.add(Ft),Ft===0)return"uv";return`uv${Ft}`}function wt(Ft,Nt,Gt,jt,nn){let Qt=jt.fog,ln=nn.geometry,sn=Ft.isMeshStandardMaterial?jt.environment:null,un=(Ft.isMeshStandardMaterial?gt:mt).get(Ft.envMap||sn),tn=!!un&&un.mapping===Tr?un.image.height:null,vn=Lt[Ft.type];if(Ft.precision!==null){if(Ct=xt.getMaxPrecision(Ft.precision),Ct!==Ft.precision)console.warn("THREE.WebGLProgram.getParameters:",Ft.precision,"not supported, using",Ct,"instead.")}let En=ln.morphAttributes.position||ln.morphAttributes.normal||ln.morphAttributes.color,Gn=En!==void 0?En.length:0,jn=0;if(ln.morphAttributes.position!==void 0)jn=1;if(ln.morphAttributes.normal!==void 0)jn=2;if(ln.morphAttributes.color!==void 0)jn=3;let mi,ti,an,xn;if(vn){let si=Ki[vn];mi=si.vertexShader,ti=si.fragmentShader}else mi=Ft.vertexShader,ti=Ft.fragmentShader,St.update(Ft),an=St.getVertexShaderID(Ft),xn=St.getFragmentShaderID(Ft);let mn=ft.getRenderTarget(),Ln=ft.state.buffers.depth.getReversed(),Wn=nn.isInstancedMesh===!0,Xn=nn.isBatchedMesh===!0,yi=!!Ft.map,zt=!!Ft.matcap,hi=!!un,Yn=!!Ft.aoMap,Vn=!!Ft.lightMap,In=!!Ft.bumpMap,ui=!!Ft.normalMap,Nn=!!Ft.displacementMap,Bn=!!Ft.emissiveMap,bi=!!Ft.metalnessMap,Mi=!!Ft.roughnessMap,gi=Ft.anisotropy>0,Ot=Ft.clearcoat>0,It=Ft.dispersion>0,Zt=Ft.iridescence>0,rn=Ft.sheen>0,cn=Ft.transmission>0,en=gi&&!!Ft.anisotropyMap,An=Ot&&!!Ft.clearcoatMap,pn=Ot&&!!Ft.clearcoatNormalMap,Pn=Ot&&!!Ft.clearcoatRoughnessMap,kn=Zt&&!!Ft.iridescenceMap,fn=Zt&&!!Ft.iridescenceThicknessMap,Sn=rn&&!!Ft.sheenColorMap,Dn=rn&&!!Ft.sheenRoughnessMap,Un=!!Ft.specularMap,bn=!!Ft.specularColorMap,$n=!!Ft.specularIntensityMap,Vt=cn&&!!Ft.transmissionMap,yn=cn&&!!Ft.thicknessMap,gn=!!Ft.gradientMap,wn=!!Ft.alphaMap,hn=Ft.alphaTest>0,on=!!Ft.alphaHash,Cn=!!Ft.extensions,qn=os;if(Ft.toneMapped){if(mn===null||mn.isXRRenderTarget===!0)qn=ft.toneMapping}let ai={shaderID:vn,shaderType:Ft.type,shaderName:Ft.name,vertexShader:mi,fragmentShader:ti,defines:Ft.defines,customVertexShaderID:an,customFragmentShaderID:xn,isRawShaderMaterial:Ft.isRawShaderMaterial===!0,glslVersion:Ft.glslVersion,precision:Ct,batching:Xn,batchingColor:Xn&&nn._colorsTexture!==null,instancing:Wn,instancingColor:Wn&&nn.instanceColor!==null,instancingMorph:Wn&&nn.morphTexture!==null,supportsVertexTextures:At,outputColorSpace:mn===null?ft.outputColorSpace:mn.isXRRenderTarget===!0?mn.texture.colorSpace:E,alphaToCoverage:!!Ft.alphaToCoverage,map:yi,matcap:zt,envMap:hi,envMapMode:hi&&un.mapping,envMapCubeUVHeight:tn,aoMap:Yn,lightMap:Vn,bumpMap:In,normalMap:ui,displacementMap:At&&Nn,emissiveMap:Bn,normalMapObjectSpace:ui&&Ft.normalMapType===Vc,normalMapTangentSpace:ui&&Ft.normalMapType===Gc,metalnessMap:bi,roughnessMap:Mi,anisotropy:gi,anisotropyMap:en,clearcoat:Ot,clearcoatMap:An,clearcoatNormalMap:pn,clearcoatRoughnessMap:Pn,dispersion:It,iridescence:Zt,iridescenceMap:kn,iridescenceThicknessMap:fn,sheen:rn,sheenColorMap:Sn,sheenRoughnessMap:Dn,specularMap:Un,specularColorMap:bn,specularIntensityMap:$n,transmission:cn,transmissionMap:Vt,thicknessMap:yn,gradientMap:gn,opaque:Ft.transparent===!1&&Ft.blending===br&&Ft.alphaToCoverage===!1,alphaMap:wn,alphaTest:hn,alphaHash:on,combine:Ft.combine,mapUv:yi&&Dt(Ft.map.channel),aoMapUv:Yn&&Dt(Ft.aoMap.channel),lightMapUv:Vn&&Dt(Ft.lightMap.channel),bumpMapUv:In&&Dt(Ft.bumpMap.channel),normalMapUv:ui&&Dt(Ft.normalMap.channel),displacementMapUv:Nn&&Dt(Ft.displacementMap.channel),emissiveMapUv:Bn&&Dt(Ft.emissiveMap.channel),metalnessMapUv:bi&&Dt(Ft.metalnessMap.channel),roughnessMapUv:Mi&&Dt(Ft.roughnessMap.channel),anisotropyMapUv:en&&Dt(Ft.anisotropyMap.channel),clearcoatMapUv:An&&Dt(Ft.clearcoatMap.channel),clearcoatNormalMapUv:pn&&Dt(Ft.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pn&&Dt(Ft.clearcoatRoughnessMap.channel),iridescenceMapUv:kn&&Dt(Ft.iridescenceMap.channel),iridescenceThicknessMapUv:fn&&Dt(Ft.iridescenceThicknessMap.channel),sheenColorMapUv:Sn&&Dt(Ft.sheenColorMap.channel),sheenRoughnessMapUv:Dn&&Dt(Ft.sheenRoughnessMap.channel),specularMapUv:Un&&Dt(Ft.specularMap.channel),specularColorMapUv:bn&&Dt(Ft.specularColorMap.channel),specularIntensityMapUv:$n&&Dt(Ft.specularIntensityMap.channel),transmissionMapUv:Vt&&Dt(Ft.transmissionMap.channel),thicknessMapUv:yn&&Dt(Ft.thicknessMap.channel),alphaMapUv:wn&&Dt(Ft.alphaMap.channel),vertexTangents:!!ln.attributes.tangent&&(ui||gi),vertexColors:Ft.vertexColors,vertexAlphas:Ft.vertexColors===!0&&!!ln.attributes.color&&ln.attributes.color.itemSize===4,pointsUvs:nn.isPoints===!0&&!!ln.attributes.uv&&(yi||wn),fog:!!Qt,useFog:Ft.fog===!0,fogExp2:!!Qt&&Qt.isFogExp2,flatShading:Ft.flatShading===!0&&Ft.wireframe===!1,sizeAttenuation:Ft.sizeAttenuation===!0,logarithmicDepthBuffer:Tt,reversedDepthBuffer:Ln,skinning:nn.isSkinnedMesh===!0,morphTargets:ln.morphAttributes.position!==void 0,morphNormals:ln.morphAttributes.normal!==void 0,morphColors:ln.morphAttributes.color!==void 0,morphTargetsCount:Gn,morphTextureStride:jn,numDirLights:Nt.directional.length,numPointLights:Nt.point.length,numSpotLights:Nt.spot.length,numSpotLightMaps:Nt.spotLightMap.length,numRectAreaLights:Nt.rectArea.length,numHemiLights:Nt.hemi.length,numDirLightShadows:Nt.directionalShadowMap.length,numPointLightShadows:Nt.pointShadowMap.length,numSpotLightShadows:Nt.spotShadowMap.length,numSpotLightShadowsWithMaps:Nt.numSpotLightShadowsWithMaps,numLightProbes:Nt.numLightProbes,numClippingPlanes:yt.numPlanes,numClipIntersection:yt.numIntersection,dithering:Ft.dithering,shadowMapEnabled:ft.shadowMap.enabled&&Gt.length>0,shadowMapType:ft.shadowMap.type,toneMapping:qn,decodeVideoTexture:yi&&Ft.map.isVideoTexture===!0&&o.getTransfer(Ft.map.colorSpace)===li,decodeVideoTextureEmissive:Bn&&Ft.emissiveMap.isVideoTexture===!0&&o.getTransfer(Ft.emissiveMap.colorSpace)===li,premultipliedAlpha:Ft.premultipliedAlpha,doubleSided:Ft.side===w,flipSided:Ft.side===Ni,useDepthPacking:Ft.depthPacking>=0,depthPacking:Ft.depthPacking||0,index0AttributeName:Ft.index0AttributeName,extensionClipCullDistance:Cn&&Ft.extensions.clipCullDistance===!0&&_t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Cn&&Ft.extensions.multiDraw===!0||Xn)&&_t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:_t.has("KHR_parallel_shader_compile"),customProgramCacheKey:Ft.customProgramCacheKey()};return ai.vertexUv1s=bt.has(1),ai.vertexUv2s=bt.has(2),ai.vertexUv3s=bt.has(3),bt.clear(),ai}function Rt(Ft){let Nt=[];if(Ft.shaderID)Nt.push(Ft.shaderID);else Nt.push(Ft.customVertexShaderID),Nt.push(Ft.customFragmentShaderID);if(Ft.defines!==void 0)for(let Gt in Ft.defines)Nt.push(Gt),Nt.push(Ft.defines[Gt]);if(Ft.isRawShaderMaterial===!1)Ht(Nt,Ft),Ut(Nt,Ft),Nt.push(ft.outputColorSpace);return Nt.push(Ft.customProgramCacheKey),Nt.join()}function Ht(Ft,Nt){Ft.push(Nt.precision),Ft.push(Nt.outputColorSpace),Ft.push(Nt.envMapMode),Ft.push(Nt.envMapCubeUVHeight),Ft.push(Nt.mapUv),Ft.push(Nt.alphaMapUv),Ft.push(Nt.lightMapUv),Ft.push(Nt.aoMapUv),Ft.push(Nt.bumpMapUv),Ft.push(Nt.normalMapUv),Ft.push(Nt.displacementMapUv),Ft.push(Nt.emissiveMapUv),Ft.push(Nt.metalnessMapUv),Ft.push(Nt.roughnessMapUv),Ft.push(Nt.anisotropyMapUv),Ft.push(Nt.clearcoatMapUv),Ft.push(Nt.clearcoatNormalMapUv),Ft.push(Nt.clearcoatRoughnessMapUv),Ft.push(Nt.iridescenceMapUv),Ft.push(Nt.iridescenceThicknessMapUv),Ft.push(Nt.sheenColorMapUv),Ft.push(Nt.sheenRoughnessMapUv),Ft.push(Nt.specularMapUv),Ft.push(Nt.specularColorMapUv),Ft.push(Nt.specularIntensityMapUv),Ft.push(Nt.transmissionMapUv),Ft.push(Nt.thicknessMapUv),Ft.push(Nt.combine),Ft.push(Nt.fogExp2),Ft.push(Nt.sizeAttenuation),Ft.push(Nt.morphTargetsCount),Ft.push(Nt.morphAttributeCount),Ft.push(Nt.numDirLights),Ft.push(Nt.numPointLights),Ft.push(Nt.numSpotLights),Ft.push(Nt.numSpotLightMaps),Ft.push(Nt.numHemiLights),Ft.push(Nt.numRectAreaLights),Ft.push(Nt.numDirLightShadows),Ft.push(Nt.numPointLightShadows),Ft.push(Nt.numSpotLightShadows),Ft.push(Nt.numSpotLightShadowsWithMaps),Ft.push(Nt.numLightProbes),Ft.push(Nt.shadowMapType),Ft.push(Nt.toneMapping),Ft.push(Nt.numClippingPlanes),Ft.push(Nt.numClipIntersection),Ft.push(Nt.depthPacking)}function Ut(Ft,Nt){if(Mt.disableAll(),Nt.supportsVertexTextures)Mt.enable(0);if(Nt.instancing)Mt.enable(1);if(Nt.instancingColor)Mt.enable(2);if(Nt.instancingMorph)Mt.enable(3);if(Nt.matcap)Mt.enable(4);if(Nt.envMap)Mt.enable(5);if(Nt.normalMapObjectSpace)Mt.enable(6);if(Nt.normalMapTangentSpace)Mt.enable(7);if(Nt.clearcoat)Mt.enable(8);if(Nt.iridescence)Mt.enable(9);if(Nt.alphaTest)Mt.enable(10);if(Nt.vertexColors)Mt.enable(11);if(Nt.vertexAlphas)Mt.enable(12);if(Nt.vertexUv1s)Mt.enable(13);if(Nt.vertexUv2s)Mt.enable(14);if(Nt.vertexUv3s)Mt.enable(15);if(Nt.vertexTangents)Mt.enable(16);if(Nt.anisotropy)Mt.enable(17);if(Nt.alphaHash)Mt.enable(18);if(Nt.batching)Mt.enable(19);if(Nt.dispersion)Mt.enable(20);if(Nt.batchingColor)Mt.enable(21);if(Nt.gradientMap)Mt.enable(22);if(Ft.push(Mt.mask),Mt.disableAll(),Nt.fog)Mt.enable(0);if(Nt.useFog)Mt.enable(1);if(Nt.flatShading)Mt.enable(2);if(Nt.logarithmicDepthBuffer)Mt.enable(3);if(Nt.reversedDepthBuffer)Mt.enable(4);if(Nt.skinning)Mt.enable(5);if(Nt.morphTargets)Mt.enable(6);if(Nt.morphNormals)Mt.enable(7);if(Nt.morphColors)Mt.enable(8);if(Nt.premultipliedAlpha)Mt.enable(9);if(Nt.shadowMapEnabled)Mt.enable(10);if(Nt.doubleSided)Mt.enable(11);if(Nt.flipSided)Mt.enable(12);if(Nt.useDepthPacking)Mt.enable(13);if(Nt.dithering)Mt.enable(14);if(Nt.transmission)Mt.enable(15);if(Nt.sheen)Mt.enable(16);if(Nt.opaque)Mt.enable(17);if(Nt.pointsUvs)Mt.enable(18);if(Nt.decodeVideoTexture)Mt.enable(19);if(Nt.decodeVideoTextureEmissive)Mt.enable(20);if(Nt.alphaToCoverage)Mt.enable(21);Ft.push(Mt.mask)}function Bt(Ft){let Nt=Lt[Ft.type],Gt;if(Nt){let jt=Ki[Nt];Gt=th.clone(jt.uniforms)}else Gt=Ft.uniforms;return Gt}function Xt(Ft,Nt){let Gt;for(let jt=0,nn=Et.length;jt<nn;jt++){let Qt=Et[jt];if(Qt.cacheKey===Nt){Gt=Qt,++Gt.usedTimes;break}}if(Gt===void 0)Gt=new ig(ft,Nt,Ft,vt),Et.push(Gt);return Gt}function kt(Ft){if(--Ft.usedTimes===0){let Nt=Et.indexOf(Ft);Et[Nt]=Et[Et.length-1],Et.pop(),Ft.destroy()}}function Wt(Ft){St.remove(Ft)}function Kt(){St.dispose()}return{getParameters:wt,getProgramCacheKey:Rt,getUniforms:Bt,acquireProgram:Xt,releaseProgram:kt,releaseShaderCache:Wt,programs:Et,dispose:Kt}}function ag(){let ft=new WeakMap;function mt(yt){return ft.has(yt)}function gt(yt){let Mt=ft.get(yt);if(Mt===void 0)Mt={},ft.set(yt,Mt);return Mt}function _t(yt){ft.delete(yt)}function xt(yt,Mt,St){ft.get(yt)[Mt]=St}function vt(){ft=new WeakMap}return{has:mt,get:gt,remove:_t,update:xt,dispose:vt}}function og(ft,mt){if(ft.groupOrder!==mt.groupOrder)return ft.groupOrder-mt.groupOrder;else if(ft.renderOrder!==mt.renderOrder)return ft.renderOrder-mt.renderOrder;else if(ft.material.id!==mt.material.id)return ft.material.id-mt.material.id;else if(ft.z!==mt.z)return ft.z-mt.z;else return ft.id-mt.id}function Ch(ft,mt){if(ft.groupOrder!==mt.groupOrder)return ft.groupOrder-mt.groupOrder;else if(ft.renderOrder!==mt.renderOrder)return ft.renderOrder-mt.renderOrder;else if(ft.z!==mt.z)return mt.z-ft.z;else return ft.id-mt.id}function Ih(){let ft=[],mt=0,gt=[],_t=[],xt=[];function vt(){mt=0,gt.length=0,_t.length=0,xt.length=0}function yt(Tt,At,Ct,Lt,Dt,wt){let Rt=ft[mt];if(Rt===void 0)Rt={id:Tt.id,object:Tt,geometry:At,material:Ct,groupOrder:Lt,renderOrder:Tt.renderOrder,z:Dt,group:wt},ft[mt]=Rt;else Rt.id=Tt.id,Rt.object=Tt,Rt.geometry=At,Rt.material=Ct,Rt.groupOrder=Lt,Rt.renderOrder=Tt.renderOrder,Rt.z=Dt,Rt.group=wt;return mt++,Rt}function Mt(Tt,At,Ct,Lt,Dt,wt){let Rt=yt(Tt,At,Ct,Lt,Dt,wt);if(Ct.transmission>0)_t.push(Rt);else if(Ct.transparent===!0)xt.push(Rt);else gt.push(Rt)}function St(Tt,At,Ct,Lt,Dt,wt){let Rt=yt(Tt,At,Ct,Lt,Dt,wt);if(Ct.transmission>0)_t.unshift(Rt);else if(Ct.transparent===!0)xt.unshift(Rt);else gt.unshift(Rt)}function bt(Tt,At){if(gt.length>1)gt.sort(Tt||og);if(_t.length>1)_t.sort(At||Ch);if(xt.length>1)xt.sort(At||Ch)}function Et(){for(let Tt=mt,At=ft.length;Tt<At;Tt++){let Ct=ft[Tt];if(Ct.id===null)break;Ct.id=null,Ct.object=null,Ct.geometry=null,Ct.material=null,Ct.group=null}}return{opaque:gt,transmissive:_t,transparent:xt,init:vt,push:Mt,unshift:St,finish:Et,sort:bt}}function lg(){let ft=new WeakMap;function mt(_t,xt){let vt=ft.get(_t),yt;if(vt===void 0)yt=new Ih,ft.set(_t,[yt]);else if(xt>=vt.length)yt=new Ih,vt.push(yt);else yt=vt[xt];return yt}function gt(){ft=new WeakMap}return{get:mt,dispose:gt}}function cg(){let ft={};return{get:function(mt){if(ft[mt.id]!==void 0)return ft[mt.id];let gt;switch(mt.type){case"DirectionalLight":gt={direction:new e,color:new n};break;case"SpotLight":gt={position:new e,direction:new e,color:new n,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":gt={position:new e,color:new n,distance:0,decay:0};break;case"HemisphereLight":gt={direction:new e,skyColor:new n,groundColor:new n};break;case"RectAreaLight":gt={color:new n,position:new e,halfWidth:new e,halfHeight:new e};break}return ft[mt.id]=gt,gt}}}function hg(){let ft={};return{get:function(mt){if(ft[mt.id]!==void 0)return ft[mt.id];let gt;switch(mt.type){case"DirectionalLight":gt={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i};break;case"SpotLight":gt={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i};break;case"PointLight":gt={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new i,shadowCameraNear:1,shadowCameraFar:1000};break}return ft[mt.id]=gt,gt}}}var ug=0;function dg(ft,mt){return(mt.castShadow?2:0)-(ft.castShadow?2:0)+(mt.map?1:0)-(ft.map?1:0)}function fg(ft){let mt=new cg,gt=hg(),_t={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let bt=0;bt<9;bt++)_t.probe.push(new e);let xt=new e,vt=new s,yt=new s;function Mt(bt){let Et=0,Tt=0,At=0;for(let Ft=0;Ft<9;Ft++)_t.probe[Ft].set(0,0,0);let Ct=0,Lt=0,Dt=0,wt=0,Rt=0,Ht=0,Ut=0,Bt=0,Xt=0,kt=0,Wt=0;bt.sort(dg);for(let Ft=0,Nt=bt.length;Ft<Nt;Ft++){let Gt=bt[Ft],{color:jt,intensity:nn,distance:Qt}=Gt,ln=Gt.shadow&&Gt.shadow.map?Gt.shadow.map.texture:null;if(Gt.isAmbientLight)Et+=jt.r*nn,Tt+=jt.g*nn,At+=jt.b*nn;else if(Gt.isLightProbe){for(let sn=0;sn<9;sn++)_t.probe[sn].addScaledVector(Gt.sh.coefficients[sn],nn);Wt++}else if(Gt.isDirectionalLight){let sn=mt.get(Gt);if(sn.color.copy(Gt.color).multiplyScalar(Gt.intensity),Gt.castShadow){let un=Gt.shadow,tn=gt.get(Gt);tn.shadowIntensity=un.intensity,tn.shadowBias=un.bias,tn.shadowNormalBias=un.normalBias,tn.shadowRadius=un.radius,tn.shadowMapSize=un.mapSize,_t.directionalShadow[Ct]=tn,_t.directionalShadowMap[Ct]=ln,_t.directionalShadowMatrix[Ct]=Gt.shadow.matrix,Ht++}_t.directional[Ct]=sn,Ct++}else if(Gt.isSpotLight){let sn=mt.get(Gt);sn.position.setFromMatrixPosition(Gt.matrixWorld),sn.color.copy(jt).multiplyScalar(nn),sn.distance=Qt,sn.coneCos=Math.cos(Gt.angle),sn.penumbraCos=Math.cos(Gt.angle*(1-Gt.penumbra)),sn.decay=Gt.decay,_t.spot[Dt]=sn;let un=Gt.shadow;if(Gt.map){if(_t.spotLightMap[Xt]=Gt.map,Xt++,un.updateMatrices(Gt),Gt.castShadow)kt++}if(_t.spotLightMatrix[Dt]=un.matrix,Gt.castShadow){let tn=gt.get(Gt);tn.shadowIntensity=un.intensity,tn.shadowBias=un.bias,tn.shadowNormalBias=un.normalBias,tn.shadowRadius=un.radius,tn.shadowMapSize=un.mapSize,_t.spotShadow[Dt]=tn,_t.spotShadowMap[Dt]=ln,Bt++}Dt++}else if(Gt.isRectAreaLight){let sn=mt.get(Gt);sn.color.copy(jt).multiplyScalar(nn),sn.halfWidth.set(Gt.width*0.5,0,0),sn.halfHeight.set(0,Gt.height*0.5,0),_t.rectArea[wt]=sn,wt++}else if(Gt.isPointLight){let sn=mt.get(Gt);if(sn.color.copy(Gt.color).multiplyScalar(Gt.intensity),sn.distance=Gt.distance,sn.decay=Gt.decay,Gt.castShadow){let un=Gt.shadow,tn=gt.get(Gt);tn.shadowIntensity=un.intensity,tn.shadowBias=un.bias,tn.shadowNormalBias=un.normalBias,tn.shadowRadius=un.radius,tn.shadowMapSize=un.mapSize,tn.shadowCameraNear=un.camera.near,tn.shadowCameraFar=un.camera.far,_t.pointShadow[Lt]=tn,_t.pointShadowMap[Lt]=ln,_t.pointShadowMatrix[Lt]=Gt.shadow.matrix,Ut++}_t.point[Lt]=sn,Lt++}else if(Gt.isHemisphereLight){let sn=mt.get(Gt);sn.skyColor.copy(Gt.color).multiplyScalar(nn),sn.groundColor.copy(Gt.groundColor).multiplyScalar(nn),_t.hemi[Rt]=sn,Rt++}}if(wt>0)if(ft.has("OES_texture_float_linear")===!0)_t.rectAreaLTC1=_n.LTC_FLOAT_1,_t.rectAreaLTC2=_n.LTC_FLOAT_2;else _t.rectAreaLTC1=_n.LTC_HALF_1,_t.rectAreaLTC2=_n.LTC_HALF_2;_t.ambient[0]=Et,_t.ambient[1]=Tt,_t.ambient[2]=At;let Kt=_t.hash;if(Kt.directionalLength!==Ct||Kt.pointLength!==Lt||Kt.spotLength!==Dt||Kt.rectAreaLength!==wt||Kt.hemiLength!==Rt||Kt.numDirectionalShadows!==Ht||Kt.numPointShadows!==Ut||Kt.numSpotShadows!==Bt||Kt.numSpotMaps!==Xt||Kt.numLightProbes!==Wt)_t.directional.length=Ct,_t.spot.length=Dt,_t.rectArea.length=wt,_t.point.length=Lt,_t.hemi.length=Rt,_t.directionalShadow.length=Ht,_t.directionalShadowMap.length=Ht,_t.pointShadow.length=Ut,_t.pointShadowMap.length=Ut,_t.spotShadow.length=Bt,_t.spotShadowMap.length=Bt,_t.directionalShadowMatrix.length=Ht,_t.pointShadowMatrix.length=Ut,_t.spotLightMatrix.length=Bt+Xt-kt,_t.spotLightMap.length=Xt,_t.numSpotLightShadowsWithMaps=kt,_t.numLightProbes=Wt,Kt.directionalLength=Ct,Kt.pointLength=Lt,Kt.spotLength=Dt,Kt.rectAreaLength=wt,Kt.hemiLength=Rt,Kt.numDirectionalShadows=Ht,Kt.numPointShadows=Ut,Kt.numSpotShadows=Bt,Kt.numSpotMaps=Xt,Kt.numLightProbes=Wt,_t.version=ug++}function St(bt,Et){let Tt=0,At=0,Ct=0,Lt=0,Dt=0,wt=Et.matrixWorldInverse;for(let Rt=0,Ht=bt.length;Rt<Ht;Rt++){let Ut=bt[Rt];if(Ut.isDirectionalLight){let Bt=_t.directional[Tt];Bt.direction.setFromMatrixPosition(Ut.matrixWorld),xt.setFromMatrixPosition(Ut.target.matrixWorld),Bt.direction.sub(xt),Bt.direction.transformDirection(wt),Tt++}else if(Ut.isSpotLight){let Bt=_t.spot[Ct];Bt.position.setFromMatrixPosition(Ut.matrixWorld),Bt.position.applyMatrix4(wt),Bt.direction.setFromMatrixPosition(Ut.matrixWorld),xt.setFromMatrixPosition(Ut.target.matrixWorld),Bt.direction.sub(xt),Bt.direction.transformDirection(wt),Ct++}else if(Ut.isRectAreaLight){let Bt=_t.rectArea[Lt];Bt.position.setFromMatrixPosition(Ut.matrixWorld),Bt.position.applyMatrix4(wt),yt.identity(),vt.copy(Ut.matrixWorld),vt.premultiply(wt),yt.extractRotation(vt),Bt.halfWidth.set(Ut.width*0.5,0,0),Bt.halfHeight.set(0,Ut.height*0.5,0),Bt.halfWidth.applyMatrix4(yt),Bt.halfHeight.applyMatrix4(yt),Lt++}else if(Ut.isPointLight){let Bt=_t.point[At];Bt.position.setFromMatrixPosition(Ut.matrixWorld),Bt.position.applyMatrix4(wt),At++}else if(Ut.isHemisphereLight){let Bt=_t.hemi[Dt];Bt.direction.setFromMatrixPosition(Ut.matrixWorld),Bt.direction.transformDirection(wt),Dt++}}}return{setup:Mt,setupView:St,state:_t}}function Ph(ft){let mt=new fg(ft),gt=[],_t=[];function xt(Et){bt.camera=Et,gt.length=0,_t.length=0}function vt(Et){gt.push(Et)}function yt(Et){_t.push(Et)}function Mt(){mt.setup(gt)}function St(Et){mt.setupView(gt,Et)}let bt={lightsArray:gt,shadowsArray:_t,camera:null,lights:mt,transmissionRenderTarget:{}};return{init:xt,state:bt,setupLights:Mt,setupLightsView:St,pushLight:vt,pushShadow:yt}}function pg(ft){let mt=new WeakMap;function gt(xt,vt=0){let yt=mt.get(xt),Mt;if(yt===void 0)Mt=new Ph(ft),mt.set(xt,[Mt]);else if(vt>=yt.length)Mt=new Ph(ft),yt.push(Mt);else Mt=yt[vt];return Mt}function _t(){mt=new WeakMap}return{get:gt,dispose:_t}}var mg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gg=`uniform sampler2D shadow_pass;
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
}`;function _g(ft,mt,gt){let _t=new Pr,xt=new i,vt=new i,yt=new ni,Mt=new Zo({depthPacking:Hc}),St=new Jo,bt={},Et=gt.maxTextureSize,Tt={[K]:Ni,[Ni]:K,[w]:w},At=new $i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new i},radius:{value:4}},vertexShader:mg,fragmentShader:gg}),Ct=At.clone();Ct.defines.HORIZONTAL_PASS=1;let Lt=new A;Lt.setAttribute("position",new g(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let Dt=new t(Lt,At),wt=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fo;let Rt=this.type;this.render=function(kt,Wt,Kt){if(wt.enabled===!1)return;if(wt.autoUpdate===!1&&wt.needsUpdate===!1)return;if(kt.length===0)return;let Ft=ft.getRenderTarget(),Nt=ft.getActiveCubeFace(),Gt=ft.getActiveMipmapLevel(),jt=ft.state;if(jt.setBlending(ms),jt.buffers.depth.getReversed()===!0)jt.buffers.color.setClear(0,0,0,0);else jt.buffers.color.setClear(1,1,1,1);jt.buffers.depth.setTest(!0),jt.setScissorTest(!1);let nn=Rt!==Ji&&this.type===Ji,Qt=Rt===Ji&&this.type!==Ji;for(let ln=0,sn=kt.length;ln<sn;ln++){let un=kt[ln],tn=un.shadow;if(tn===void 0){console.warn("THREE.WebGLShadowMap:",un,"has no shadow.");continue}if(tn.autoUpdate===!1&&tn.needsUpdate===!1)continue;xt.copy(tn.mapSize);let vn=tn.getFrameExtents();if(xt.multiply(vn),vt.copy(tn.mapSize),xt.x>Et||xt.y>Et){if(xt.x>Et)vt.x=Math.floor(Et/vn.x),xt.x=vt.x*vn.x,tn.mapSize.x=vt.x;if(xt.y>Et)vt.y=Math.floor(Et/vn.y),xt.y=vt.y*vn.y,tn.mapSize.y=vt.y}if(tn.map===null||nn===!0||Qt===!0){let Gn=this.type!==Ji?{minFilter:R,magFilter:R}:{};if(tn.map!==null)tn.map.dispose();tn.map=new ls(xt.x,xt.y,Gn),tn.map.texture.name=un.name+".shadowMap",tn.camera.updateProjectionMatrix()}ft.setRenderTarget(tn.map),ft.clear();let En=tn.getViewportCount();for(let Gn=0;Gn<En;Gn++){let jn=tn.getViewport(Gn);yt.set(vt.x*jn.x,vt.y*jn.y,vt.x*jn.z,vt.y*jn.w),jt.viewport(yt),tn.updateMatrices(un,Gn),_t=tn.getFrustum(),Bt(Wt,Kt,tn.camera,un,this.type)}if(tn.isPointLightShadow!==!0&&this.type===Ji)Ht(tn,Kt);tn.needsUpdate=!1}Rt=this.type,wt.needsUpdate=!1,ft.setRenderTarget(Ft,Nt,Gt)};function Ht(kt,Wt){let Kt=mt.update(Dt);if(At.defines.VSM_SAMPLES!==kt.blurSamples)At.defines.VSM_SAMPLES=kt.blurSamples,Ct.defines.VSM_SAMPLES=kt.blurSamples,At.needsUpdate=!0,Ct.needsUpdate=!0;if(kt.mapPass===null)kt.mapPass=new ls(xt.x,xt.y);At.uniforms.shadow_pass.value=kt.map.texture,At.uniforms.resolution.value=kt.mapSize,At.uniforms.radius.value=kt.radius,ft.setRenderTarget(kt.mapPass),ft.clear(),ft.renderBufferDirect(Wt,null,Kt,At,Dt,null),Ct.uniforms.shadow_pass.value=kt.mapPass.texture,Ct.uniforms.resolution.value=kt.mapSize,Ct.uniforms.radius.value=kt.radius,ft.setRenderTarget(kt.map),ft.clear(),ft.renderBufferDirect(Wt,null,Kt,Ct,Dt,null)}function Ut(kt,Wt,Kt,Ft){let Nt=null,Gt=Kt.isPointLight===!0?kt.customDistanceMaterial:kt.customDepthMaterial;if(Gt!==void 0)Nt=Gt;else if(Nt=Kt.isPointLight===!0?St:Mt,ft.localClippingEnabled&&Wt.clipShadows===!0&&Array.isArray(Wt.clippingPlanes)&&Wt.clippingPlanes.length!==0||Wt.displacementMap&&Wt.displacementScale!==0||Wt.alphaMap&&Wt.alphaTest>0||Wt.map&&Wt.alphaTest>0||Wt.alphaToCoverage===!0){let jt=Nt.uuid,nn=Wt.uuid,Qt=bt[jt];if(Qt===void 0)Qt={},bt[jt]=Qt;let ln=Qt[nn];if(ln===void 0)ln=Nt.clone(),Qt[nn]=ln,Wt.addEventListener("dispose",Xt);Nt=ln}if(Nt.visible=Wt.visible,Nt.wireframe=Wt.wireframe,Ft===Ji)Nt.side=Wt.shadowSide!==null?Wt.shadowSide:Wt.side;else Nt.side=Wt.shadowSide!==null?Wt.shadowSide:Tt[Wt.side];if(Nt.alphaMap=Wt.alphaMap,Nt.alphaTest=Wt.alphaToCoverage===!0?0.5:Wt.alphaTest,Nt.map=Wt.map,Nt.clipShadows=Wt.clipShadows,Nt.clippingPlanes=Wt.clippingPlanes,Nt.clipIntersection=Wt.clipIntersection,Nt.displacementMap=Wt.displacementMap,Nt.displacementScale=Wt.displacementScale,Nt.displacementBias=Wt.displacementBias,Nt.wireframeLinewidth=Wt.wireframeLinewidth,Nt.linewidth=Wt.linewidth,Kt.isPointLight===!0&&Nt.isMeshDistanceMaterial===!0){let jt=ft.properties.get(Nt);jt.light=Kt}return Nt}function Bt(kt,Wt,Kt,Ft,Nt){if(kt.visible===!1)return;if(kt.layers.test(Wt.layers)&&(kt.isMesh||kt.isLine||kt.isPoints)){if((kt.castShadow||kt.receiveShadow&&Nt===Ji)&&(!kt.frustumCulled||_t.intersectsObject(kt))){kt.modelViewMatrix.multiplyMatrices(Kt.matrixWorldInverse,kt.matrixWorld);let nn=mt.update(kt),Qt=kt.material;if(Array.isArray(Qt)){let ln=nn.groups;for(let sn=0,un=ln.length;sn<un;sn++){let tn=ln[sn],vn=Qt[tn.materialIndex];if(vn&&vn.visible){let En=Ut(kt,vn,Ft,Nt);kt.onBeforeShadow(ft,kt,Wt,Kt,nn,En,tn),ft.renderBufferDirect(Kt,null,nn,En,kt,tn),kt.onAfterShadow(ft,kt,Wt,Kt,nn,En,tn)}}}else if(Qt.visible){let ln=Ut(kt,Qt,Ft,Nt);kt.onBeforeShadow(ft,kt,Wt,Kt,nn,ln,null),ft.renderBufferDirect(Kt,null,nn,ln,kt,null),kt.onAfterShadow(ft,kt,Wt,Kt,nn,ln,null)}}}let jt=kt.children;for(let nn=0,Qt=jt.length;nn<Qt;nn++)Bt(jt[nn],Wt,Kt,Ft,Nt)}function Xt(kt){kt.target.removeEventListener("dispose",Xt);for(let Kt in bt){let Ft=bt[Kt],Nt=kt.target.uuid;if(Nt in Ft)Ft[Nt].dispose(),delete Ft[Nt]}}}var xg={[ua]:da,[fa]:ga,[pa]:_a,[Er]:ma,[da]:ua,[ga]:fa,[_a]:pa,[ma]:Er};function vg(ft,mt){function gt(){let Vt=!1,yn=new ni,gn=null,wn=new ni(0,0,0,0);return{setMask:function(hn){if(gn!==hn&&!Vt)ft.colorMask(hn,hn,hn,hn),gn=hn},setLocked:function(hn){Vt=hn},setClear:function(hn,on,Cn,qn,ai){if(ai===!0)hn*=qn,on*=qn,Cn*=qn;if(yn.set(hn,on,Cn,qn),wn.equals(yn)===!1)ft.clearColor(hn,on,Cn,qn),wn.copy(yn)},reset:function(){Vt=!1,gn=null,wn.set(-1,0,0,0)}}}function _t(){let Vt=!1,yn=!1,gn=null,wn=null,hn=null;return{setReversed:function(on){if(yn!==on){let Cn=mt.get("EXT_clip_control");if(on)Cn.clipControlEXT(Cn.LOWER_LEFT_EXT,Cn.ZERO_TO_ONE_EXT);else Cn.clipControlEXT(Cn.LOWER_LEFT_EXT,Cn.NEGATIVE_ONE_TO_ONE_EXT);yn=on;let qn=hn;hn=null,this.setClear(qn)}},getReversed:function(){return yn},setTest:function(on){if(on)mn(ft.DEPTH_TEST);else Ln(ft.DEPTH_TEST)},setMask:function(on){if(gn!==on&&!Vt)ft.depthMask(on),gn=on},setFunc:function(on){if(yn)on=xg[on];if(wn!==on){switch(on){case ua:ft.depthFunc(ft.NEVER);break;case da:ft.depthFunc(ft.ALWAYS);break;case fa:ft.depthFunc(ft.LESS);break;case Er:ft.depthFunc(ft.LEQUAL);break;case pa:ft.depthFunc(ft.EQUAL);break;case ma:ft.depthFunc(ft.GEQUAL);break;case ga:ft.depthFunc(ft.GREATER);break;case _a:ft.depthFunc(ft.NOTEQUAL);break;default:ft.depthFunc(ft.LEQUAL)}wn=on}},setLocked:function(on){Vt=on},setClear:function(on){if(hn!==on){if(yn)on=1-on;ft.clearDepth(on),hn=on}},reset:function(){Vt=!1,gn=null,wn=null,hn=null,yn=!1}}}function xt(){let Vt=!1,yn=null,gn=null,wn=null,hn=null,on=null,Cn=null,qn=null,ai=null;return{setTest:function(si){if(!Vt)if(si)mn(ft.STENCIL_TEST);else Ln(ft.STENCIL_TEST)},setMask:function(si){if(yn!==si&&!Vt)ft.stencilMask(si),yn=si},setFunc:function(si,qi,Yi){if(gn!==si||wn!==qi||hn!==Yi)ft.stencilFunc(si,qi,Yi),gn=si,wn=qi,hn=Yi},setOp:function(si,qi,Yi){if(on!==si||Cn!==qi||qn!==Yi)ft.stencilOp(si,qi,Yi),on=si,Cn=qi,qn=Yi},setLocked:function(si){Vt=si},setClear:function(si){if(ai!==si)ft.clearStencil(si),ai=si},reset:function(){Vt=!1,yn=null,gn=null,wn=null,hn=null,on=null,Cn=null,qn=null,ai=null}}}let vt=new gt,yt=new _t,Mt=new xt,St=new WeakMap,bt=new WeakMap,Et={},Tt={},At=new WeakMap,Ct=[],Lt=null,Dt=!1,wt=null,Rt=null,Ht=null,Ut=null,Bt=null,Xt=null,kt=null,Wt=new n(0,0,0),Kt=0,Ft=!1,Nt=null,Gt=null,jt=null,nn=null,Qt=null,ln=ft.getParameter(ft.MAX_COMBINED_TEXTURE_IMAGE_UNITS),sn=!1,un=0,tn=ft.getParameter(ft.VERSION);if(tn.indexOf("WebGL")!==-1)un=parseFloat(/^WebGL (\d)/.exec(tn)[1]),sn=un>=1;else if(tn.indexOf("OpenGL ES")!==-1)un=parseFloat(/^OpenGL ES (\d)/.exec(tn)[1]),sn=un>=2;let vn=null,En={},Gn=ft.getParameter(ft.SCISSOR_BOX),jn=ft.getParameter(ft.VIEWPORT),mi=new ni().fromArray(Gn),ti=new ni().fromArray(jn);function an(Vt,yn,gn,wn){let hn=new Uint8Array(4),on=ft.createTexture();ft.bindTexture(Vt,on),ft.texParameteri(Vt,ft.TEXTURE_MIN_FILTER,ft.NEAREST),ft.texParameteri(Vt,ft.TEXTURE_MAG_FILTER,ft.NEAREST);for(let Cn=0;Cn<gn;Cn++)if(Vt===ft.TEXTURE_3D||Vt===ft.TEXTURE_2D_ARRAY)ft.texImage3D(yn,0,ft.RGBA,1,1,wn,0,ft.RGBA,ft.UNSIGNED_BYTE,hn);else ft.texImage2D(yn+Cn,0,ft.RGBA,1,1,0,ft.RGBA,ft.UNSIGNED_BYTE,hn);return on}let xn={};xn[ft.TEXTURE_2D]=an(ft.TEXTURE_2D,ft.TEXTURE_2D,1),xn[ft.TEXTURE_CUBE_MAP]=an(ft.TEXTURE_CUBE_MAP,ft.TEXTURE_CUBE_MAP_POSITIVE_X,6),xn[ft.TEXTURE_2D_ARRAY]=an(ft.TEXTURE_2D_ARRAY,ft.TEXTURE_2D_ARRAY,1,1),xn[ft.TEXTURE_3D]=an(ft.TEXTURE_3D,ft.TEXTURE_3D,1,1),vt.setClear(0,0,0,1),yt.setClear(1),Mt.setClear(0),mn(ft.DEPTH_TEST),yt.setFunc(Er),In(!1),ui(uo),mn(ft.CULL_FACE),Yn(ms);function mn(Vt){if(Et[Vt]!==!0)ft.enable(Vt),Et[Vt]=!0}function Ln(Vt){if(Et[Vt]!==!1)ft.disable(Vt),Et[Vt]=!1}function Wn(Vt,yn){if(Tt[Vt]!==yn){if(ft.bindFramebuffer(Vt,yn),Tt[Vt]=yn,Vt===ft.DRAW_FRAMEBUFFER)Tt[ft.FRAMEBUFFER]=yn;if(Vt===ft.FRAMEBUFFER)Tt[ft.DRAW_FRAMEBUFFER]=yn;return!0}return!1}function Xn(Vt,yn){let gn=Ct,wn=!1;if(Vt){if(gn=At.get(yn),gn===void 0)gn=[],At.set(yn,gn);let hn=Vt.textures;if(gn.length!==hn.length||gn[0]!==ft.COLOR_ATTACHMENT0){for(let on=0,Cn=hn.length;on<Cn;on++)gn[on]=ft.COLOR_ATTACHMENT0+on;gn.length=hn.length,wn=!0}}else if(gn[0]!==ft.BACK)gn[0]=ft.BACK,wn=!0;if(wn)ft.drawBuffers(gn)}function yi(Vt){if(Lt!==Vt)return ft.useProgram(Vt),Lt=Vt,!0;return!1}let zt={[nr]:ft.FUNC_ADD,[hc]:ft.FUNC_SUBTRACT,[uc]:ft.FUNC_REVERSE_SUBTRACT};zt[dc]=ft.MIN,zt[fc]=ft.MAX;let hi={[pc]:ft.ZERO,[mc]:ft.ONE,[gc]:ft.SRC_COLOR,[xc]:ft.SRC_ALPHA,[Ec]:ft.SRC_ALPHA_SATURATE,[Sc]:ft.DST_COLOR,[yc]:ft.DST_ALPHA,[_c]:ft.ONE_MINUS_SRC_COLOR,[vc]:ft.ONE_MINUS_SRC_ALPHA,[bc]:ft.ONE_MINUS_DST_COLOR,[Mc]:ft.ONE_MINUS_DST_ALPHA,[Tc]:ft.CONSTANT_COLOR,[Ac]:ft.ONE_MINUS_CONSTANT_COLOR,[wc]:ft.CONSTANT_ALPHA,[Rc]:ft.ONE_MINUS_CONSTANT_ALPHA};function Yn(Vt,yn,gn,wn,hn,on,Cn,qn,ai,si){if(Vt===ms){if(Dt===!0)Ln(ft.BLEND),Dt=!1;return}if(Dt===!1)mn(ft.BLEND),Dt=!0;if(Vt!==cc){if(Vt!==wt||si!==Ft){if(Rt!==nr||Bt!==nr)ft.blendEquation(ft.FUNC_ADD),Rt=nr,Bt=nr;if(si)switch(Vt){case br:ft.blendFuncSeparate(ft.ONE,ft.ONE_MINUS_SRC_ALPHA,ft.ONE,ft.ONE_MINUS_SRC_ALPHA);break;case po:ft.blendFunc(ft.ONE,ft.ONE);break;case mo:ft.blendFuncSeparate(ft.ZERO,ft.ONE_MINUS_SRC_COLOR,ft.ZERO,ft.ONE);break;case go:ft.blendFuncSeparate(ft.DST_COLOR,ft.ONE_MINUS_SRC_ALPHA,ft.ZERO,ft.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Vt);break}else switch(Vt){case br:ft.blendFuncSeparate(ft.SRC_ALPHA,ft.ONE_MINUS_SRC_ALPHA,ft.ONE,ft.ONE_MINUS_SRC_ALPHA);break;case po:ft.blendFuncSeparate(ft.SRC_ALPHA,ft.ONE,ft.ONE,ft.ONE);break;case mo:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case go:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Vt);break}Ht=null,Ut=null,Xt=null,kt=null,Wt.set(0,0,0),Kt=0,wt=Vt,Ft=si}return}if(hn=hn||yn,on=on||gn,Cn=Cn||wn,yn!==Rt||hn!==Bt)ft.blendEquationSeparate(zt[yn],zt[hn]),Rt=yn,Bt=hn;if(gn!==Ht||wn!==Ut||on!==Xt||Cn!==kt)ft.blendFuncSeparate(hi[gn],hi[wn],hi[on],hi[Cn]),Ht=gn,Ut=wn,Xt=on,kt=Cn;if(qn.equals(Wt)===!1||ai!==Kt)ft.blendColor(qn.r,qn.g,qn.b,ai),Wt.copy(qn),Kt=ai;wt=Vt,Ft=!1}function Vn(Vt,yn){Vt.side===w?Ln(ft.CULL_FACE):mn(ft.CULL_FACE);let gn=Vt.side===Ni;if(yn)gn=!gn;In(gn),Vt.blending===br&&Vt.transparent===!1?Yn(ms):Yn(Vt.blending,Vt.blendEquation,Vt.blendSrc,Vt.blendDst,Vt.blendEquationAlpha,Vt.blendSrcAlpha,Vt.blendDstAlpha,Vt.blendColor,Vt.blendAlpha,Vt.premultipliedAlpha),yt.setFunc(Vt.depthFunc),yt.setTest(Vt.depthTest),yt.setMask(Vt.depthWrite),vt.setMask(Vt.colorWrite);let wn=Vt.stencilWrite;if(Mt.setTest(wn),wn)Mt.setMask(Vt.stencilWriteMask),Mt.setFunc(Vt.stencilFunc,Vt.stencilRef,Vt.stencilFuncMask),Mt.setOp(Vt.stencilFail,Vt.stencilZFail,Vt.stencilZPass);Bn(Vt.polygonOffset,Vt.polygonOffsetFactor,Vt.polygonOffsetUnits),Vt.alphaToCoverage===!0?mn(ft.SAMPLE_ALPHA_TO_COVERAGE):Ln(ft.SAMPLE_ALPHA_TO_COVERAGE)}function In(Vt){if(Nt!==Vt){if(Vt)ft.frontFace(ft.CW);else ft.frontFace(ft.CCW);Nt=Vt}}function ui(Vt){if(Vt!==ac){if(mn(ft.CULL_FACE),Vt!==Gt)if(Vt===uo)ft.cullFace(ft.BACK);else if(Vt===oc)ft.cullFace(ft.FRONT);else ft.cullFace(ft.FRONT_AND_BACK)}else Ln(ft.CULL_FACE);Gt=Vt}function Nn(Vt){if(Vt!==jt){if(sn)ft.lineWidth(Vt);jt=Vt}}function Bn(Vt,yn,gn){if(Vt){if(mn(ft.POLYGON_OFFSET_FILL),nn!==yn||Qt!==gn)ft.polygonOffset(yn,gn),nn=yn,Qt=gn}else Ln(ft.POLYGON_OFFSET_FILL)}function bi(Vt){if(Vt)mn(ft.SCISSOR_TEST);else Ln(ft.SCISSOR_TEST)}function Mi(Vt){if(Vt===void 0)Vt=ft.TEXTURE0+ln-1;if(vn!==Vt)ft.activeTexture(Vt),vn=Vt}function gi(Vt,yn,gn){if(gn===void 0)if(vn===null)gn=ft.TEXTURE0+ln-1;else gn=vn;let wn=En[gn];if(wn===void 0)wn={type:void 0,texture:void 0},En[gn]=wn;if(wn.type!==Vt||wn.texture!==yn){if(vn!==gn)ft.activeTexture(gn),vn=gn;ft.bindTexture(Vt,yn||xn[Vt]),wn.type=Vt,wn.texture=yn}}function Ot(){let Vt=En[vn];if(Vt!==void 0&&Vt.type!==void 0)ft.bindTexture(Vt.type,null),Vt.type=void 0,Vt.texture=void 0}function It(){try{ft.compressedTexImage2D(...arguments)}catch(Vt){console.error("THREE.WebGLState:",Vt)}}function Zt(){try{ft.compressedTexImage3D(...arguments)}catch(Vt){console.error("THREE.WebGLState:",Vt)}}function rn(){try{ft.texSubImage2D(...arguments)}catch(Vt){console.error("THREE.WebGLState:",Vt)}}function cn(){try{ft.texSubImage3D(...arguments)}catch(Vt){console.error("THREE.WebGLState:",Vt)}}function en(){try{ft.compressedTexSubImage2D(...arguments)}catch(Vt){console.error("THREE.WebGLState:",Vt)}}function An(){try{ft.compressedTexSubImage3D(...arguments)}catch(Vt){console.error("THREE.WebGLState:",Vt)}}function pn(){try{ft.texStorage2D(...arguments)}catch(Vt){console.error("THREE.WebGLState:",Vt)}}function Pn(){try{ft.texStorage3D(...arguments)}catch(Vt){console.error("THREE.WebGLState:",Vt)}}function kn(){try{ft.texImage2D(...arguments)}catch(Vt){console.error("THREE.WebGLState:",Vt)}}function fn(){try{ft.texImage3D(...arguments)}catch(Vt){console.error("THREE.WebGLState:",Vt)}}function Sn(Vt){if(mi.equals(Vt)===!1)ft.scissor(Vt.x,Vt.y,Vt.z,Vt.w),mi.copy(Vt)}function Dn(Vt){if(ti.equals(Vt)===!1)ft.viewport(Vt.x,Vt.y,Vt.z,Vt.w),ti.copy(Vt)}function Un(Vt,yn){let gn=bt.get(yn);if(gn===void 0)gn=new WeakMap,bt.set(yn,gn);let wn=gn.get(Vt);if(wn===void 0)wn=ft.getUniformBlockIndex(yn,Vt.name),gn.set(Vt,wn)}function bn(Vt,yn){let wn=bt.get(yn).get(Vt);if(St.get(yn)!==wn)ft.uniformBlockBinding(yn,wn,Vt.__bindingPointIndex),St.set(yn,wn)}function $n(){ft.disable(ft.BLEND),ft.disable(ft.CULL_FACE),ft.disable(ft.DEPTH_TEST),ft.disable(ft.POLYGON_OFFSET_FILL),ft.disable(ft.SCISSOR_TEST),ft.disable(ft.STENCIL_TEST),ft.disable(ft.SAMPLE_ALPHA_TO_COVERAGE),ft.blendEquation(ft.FUNC_ADD),ft.blendFunc(ft.ONE,ft.ZERO),ft.blendFuncSeparate(ft.ONE,ft.ZERO,ft.ONE,ft.ZERO),ft.blendColor(0,0,0,0),ft.colorMask(!0,!0,!0,!0),ft.clearColor(0,0,0,0),ft.depthMask(!0),ft.depthFunc(ft.LESS),yt.setReversed(!1),ft.clearDepth(1),ft.stencilMask(4294967295),ft.stencilFunc(ft.ALWAYS,0,4294967295),ft.stencilOp(ft.KEEP,ft.KEEP,ft.KEEP),ft.clearStencil(0),ft.cullFace(ft.BACK),ft.frontFace(ft.CCW),ft.polygonOffset(0,0),ft.activeTexture(ft.TEXTURE0),ft.bindFramebuffer(ft.FRAMEBUFFER,null),ft.bindFramebuffer(ft.DRAW_FRAMEBUFFER,null),ft.bindFramebuffer(ft.READ_FRAMEBUFFER,null),ft.useProgram(null),ft.lineWidth(1),ft.scissor(0,0,ft.canvas.width,ft.canvas.height),ft.viewport(0,0,ft.canvas.width,ft.canvas.height),Et={},vn=null,En={},Tt={},At=new WeakMap,Ct=[],Lt=null,Dt=!1,wt=null,Rt=null,Ht=null,Ut=null,Bt=null,Xt=null,kt=null,Wt=new n(0,0,0),Kt=0,Ft=!1,Nt=null,Gt=null,jt=null,nn=null,Qt=null,mi.set(0,0,ft.canvas.width,ft.canvas.height),ti.set(0,0,ft.canvas.width,ft.canvas.height),vt.reset(),yt.reset(),Mt.reset()}return{buffers:{color:vt,depth:yt,stencil:Mt},enable:mn,disable:Ln,bindFramebuffer:Wn,drawBuffers:Xn,useProgram:yi,setBlending:Yn,setMaterial:Vn,setFlipSided:In,setCullFace:ui,setLineWidth:Nn,setPolygonOffset:Bn,setScissorTest:bi,activeTexture:Mi,bindTexture:gi,unbindTexture:Ot,compressedTexImage2D:It,compressedTexImage3D:Zt,texImage2D:kn,texImage3D:fn,updateUBOMapping:Un,uniformBlockBinding:bn,texStorage2D:pn,texStorage3D:Pn,texSubImage2D:rn,texSubImage3D:cn,compressedTexSubImage2D:en,compressedTexSubImage3D:An,scissor:Sn,viewport:Dn,reset:$n}}function yg(ft,mt,gt,_t,xt,vt,yt){let Mt=mt.has("WEBGL_multisampled_render_to_texture")?mt.get("WEBGL_multisampled_render_to_texture"):null,St=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),bt=new i,Et=new WeakMap,Tt,At=new WeakMap,Ct=!1;try{Ct=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(Ot){}function Lt(Ot,It){return Ct?new OffscreenCanvas(Ot,It):tr("canvas")}function Dt(Ot,It,Zt){let rn=1,cn=gi(Ot);if(cn.width>Zt||cn.height>Zt)rn=Zt/Math.max(cn.width,cn.height);if(rn<1)if(typeof HTMLImageElement<"u"&&Ot instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Ot instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Ot instanceof ImageBitmap||typeof VideoFrame<"u"&&Ot instanceof VideoFrame){let en=Math.floor(rn*cn.width),An=Math.floor(rn*cn.height);if(Tt===void 0)Tt=Lt(en,An);let pn=It?Lt(en,An):Tt;return pn.width=en,pn.height=An,pn.getContext("2d").drawImage(Ot,0,0,en,An),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+cn.width+"x"+cn.height+") to ("+en+"x"+An+")."),pn}else{if("data"in Ot)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+cn.width+"x"+cn.height+").");return Ot}return Ot}function wt(Ot){return Ot.generateMipmaps}function Rt(Ot){ft.generateMipmap(Ot)}function Ht(Ot){if(Ot.isWebGLCubeRenderTarget)return ft.TEXTURE_CUBE_MAP;if(Ot.isWebGL3DRenderTarget)return ft.TEXTURE_3D;if(Ot.isWebGLArrayRenderTarget||Ot.isCompressedArrayTexture)return ft.TEXTURE_2D_ARRAY;return ft.TEXTURE_2D}function Ut(Ot,It,Zt,rn,cn=!1){if(Ot!==null){if(ft[Ot]!==void 0)return ft[Ot];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Ot+"'")}let en=It;if(It===ft.RED){if(Zt===ft.FLOAT)en=ft.R32F;if(Zt===ft.HALF_FLOAT)en=ft.R16F;if(Zt===ft.UNSIGNED_BYTE)en=ft.R8}if(It===ft.RED_INTEGER){if(Zt===ft.UNSIGNED_BYTE)en=ft.R8UI;if(Zt===ft.UNSIGNED_SHORT)en=ft.R16UI;if(Zt===ft.UNSIGNED_INT)en=ft.R32UI;if(Zt===ft.BYTE)en=ft.R8I;if(Zt===ft.SHORT)en=ft.R16I;if(Zt===ft.INT)en=ft.R32I}if(It===ft.RG){if(Zt===ft.FLOAT)en=ft.RG32F;if(Zt===ft.HALF_FLOAT)en=ft.RG16F;if(Zt===ft.UNSIGNED_BYTE)en=ft.RG8}if(It===ft.RG_INTEGER){if(Zt===ft.UNSIGNED_BYTE)en=ft.RG8UI;if(Zt===ft.UNSIGNED_SHORT)en=ft.RG16UI;if(Zt===ft.UNSIGNED_INT)en=ft.RG32UI;if(Zt===ft.BYTE)en=ft.RG8I;if(Zt===ft.SHORT)en=ft.RG16I;if(Zt===ft.INT)en=ft.RG32I}if(It===ft.RGB_INTEGER){if(Zt===ft.UNSIGNED_BYTE)en=ft.RGB8UI;if(Zt===ft.UNSIGNED_SHORT)en=ft.RGB16UI;if(Zt===ft.UNSIGNED_INT)en=ft.RGB32UI;if(Zt===ft.BYTE)en=ft.RGB8I;if(Zt===ft.SHORT)en=ft.RGB16I;if(Zt===ft.INT)en=ft.RGB32I}if(It===ft.RGBA_INTEGER){if(Zt===ft.UNSIGNED_BYTE)en=ft.RGBA8UI;if(Zt===ft.UNSIGNED_SHORT)en=ft.RGBA16UI;if(Zt===ft.UNSIGNED_INT)en=ft.RGBA32UI;if(Zt===ft.BYTE)en=ft.RGBA8I;if(Zt===ft.SHORT)en=ft.RGBA16I;if(Zt===ft.INT)en=ft.RGBA32I}if(It===ft.RGB){if(Zt===ft.UNSIGNED_INT_5_9_9_9_REV)en=ft.RGB9_E5;if(Zt===ft.UNSIGNED_INT_10F_11F_11F_REV)en=ft.R11F_G11F_B10F}if(It===ft.RGBA){let An=cn?Oo:o.getTransfer(rn);if(Zt===ft.FLOAT)en=ft.RGBA32F;if(Zt===ft.HALF_FLOAT)en=ft.RGBA16F;if(Zt===ft.UNSIGNED_BYTE)en=An===li?ft.SRGB8_ALPHA8:ft.RGBA8;if(Zt===ft.UNSIGNED_SHORT_4_4_4_4)en=ft.RGBA4;if(Zt===ft.UNSIGNED_SHORT_5_5_5_1)en=ft.RGB5_A1}if(en===ft.R16F||en===ft.R32F||en===ft.RG16F||en===ft.RG32F||en===ft.RGBA16F||en===ft.RGBA32F)mt.get("EXT_color_buffer_float");return en}function Bt(Ot,It){let Zt;if(Ot){if(It===null||It===sr||It===rr)Zt=ft.DEPTH24_STENCIL8;else if(It===_)Zt=ft.DEPTH32F_STENCIL8;else if(It===Ar)Zt=ft.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(It===null||It===sr||It===rr)Zt=ft.DEPTH_COMPONENT24;else if(It===_)Zt=ft.DEPTH_COMPONENT32F;else if(It===Ar)Zt=ft.DEPTH_COMPONENT16;return Zt}function Xt(Ot,It){if(wt(Ot)===!0||Ot.isFramebufferTexture&&Ot.minFilter!==R&&Ot.minFilter!==b)return Math.log2(Math.max(It.width,It.height))+1;else if(Ot.mipmaps!==void 0&&Ot.mipmaps.length>0)return Ot.mipmaps.length;else if(Ot.isCompressedTexture&&Array.isArray(Ot.image))return It.mipmaps.length;else return 1}function kt(Ot){let It=Ot.target;if(It.removeEventListener("dispose",kt),Kt(It),It.isVideoTexture)Et.delete(It)}function Wt(Ot){let It=Ot.target;It.removeEventListener("dispose",Wt),Nt(It)}function Kt(Ot){let It=_t.get(Ot);if(It.__webglInit===void 0)return;let Zt=Ot.source,rn=At.get(Zt);if(rn){let cn=rn[It.__cacheKey];if(cn.usedTimes--,cn.usedTimes===0)Ft(Ot);if(Object.keys(rn).length===0)At.delete(Zt)}_t.remove(Ot)}function Ft(Ot){let It=_t.get(Ot);ft.deleteTexture(It.__webglTexture);let Zt=Ot.source,rn=At.get(Zt);delete rn[It.__cacheKey],yt.memory.textures--}function Nt(Ot){let It=_t.get(Ot);if(Ot.depthTexture)Ot.depthTexture.dispose(),_t.remove(Ot.depthTexture);if(Ot.isWebGLCubeRenderTarget)for(let rn=0;rn<6;rn++){if(Array.isArray(It.__webglFramebuffer[rn]))for(let cn=0;cn<It.__webglFramebuffer[rn].length;cn++)ft.deleteFramebuffer(It.__webglFramebuffer[rn][cn]);else ft.deleteFramebuffer(It.__webglFramebuffer[rn]);if(It.__webglDepthbuffer)ft.deleteRenderbuffer(It.__webglDepthbuffer[rn])}else{if(Array.isArray(It.__webglFramebuffer))for(let rn=0;rn<It.__webglFramebuffer.length;rn++)ft.deleteFramebuffer(It.__webglFramebuffer[rn]);else ft.deleteFramebuffer(It.__webglFramebuffer);if(It.__webglDepthbuffer)ft.deleteRenderbuffer(It.__webglDepthbuffer);if(It.__webglMultisampledFramebuffer)ft.deleteFramebuffer(It.__webglMultisampledFramebuffer);if(It.__webglColorRenderbuffer){for(let rn=0;rn<It.__webglColorRenderbuffer.length;rn++)if(It.__webglColorRenderbuffer[rn])ft.deleteRenderbuffer(It.__webglColorRenderbuffer[rn])}if(It.__webglDepthRenderbuffer)ft.deleteRenderbuffer(It.__webglDepthRenderbuffer)}let Zt=Ot.textures;for(let rn=0,cn=Zt.length;rn<cn;rn++){let en=_t.get(Zt[rn]);if(en.__webglTexture)ft.deleteTexture(en.__webglTexture),yt.memory.textures--;_t.remove(Zt[rn])}_t.remove(Ot)}let Gt=0;function jt(){Gt=0}function nn(){let Ot=Gt;if(Ot>=xt.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+Ot+" texture units while this GPU supports only "+xt.maxTextures);return Gt+=1,Ot}function Qt(Ot){let It=[];return It.push(Ot.wrapS),It.push(Ot.wrapT),It.push(Ot.wrapR||0),It.push(Ot.magFilter),It.push(Ot.minFilter),It.push(Ot.anisotropy),It.push(Ot.internalFormat),It.push(Ot.format),It.push(Ot.type),It.push(Ot.generateMipmaps),It.push(Ot.premultiplyAlpha),It.push(Ot.flipY),It.push(Ot.unpackAlignment),It.push(Ot.colorSpace),It.join()}function ln(Ot,It){let Zt=_t.get(Ot);if(Ot.isVideoTexture)bi(Ot);if(Ot.isRenderTargetTexture===!1&&Ot.isExternalTexture!==!0&&Ot.version>0&&Zt.__version!==Ot.version){let rn=Ot.image;if(rn===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rn.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{xn(Zt,Ot,It);return}}else if(Ot.isExternalTexture)Zt.__webglTexture=Ot.sourceTexture?Ot.sourceTexture:null;gt.bindTexture(ft.TEXTURE_2D,Zt.__webglTexture,ft.TEXTURE0+It)}function sn(Ot,It){let Zt=_t.get(Ot);if(Ot.isRenderTargetTexture===!1&&Ot.version>0&&Zt.__version!==Ot.version){xn(Zt,Ot,It);return}gt.bindTexture(ft.TEXTURE_2D_ARRAY,Zt.__webglTexture,ft.TEXTURE0+It)}function un(Ot,It){let Zt=_t.get(Ot);if(Ot.isRenderTargetTexture===!1&&Ot.version>0&&Zt.__version!==Ot.version){xn(Zt,Ot,It);return}gt.bindTexture(ft.TEXTURE_3D,Zt.__webglTexture,ft.TEXTURE0+It)}function tn(Ot,It){let Zt=_t.get(Ot);if(Ot.version>0&&Zt.__version!==Ot.version){mn(Zt,Ot,It);return}gt.bindTexture(ft.TEXTURE_CUBE_MAP,Zt.__webglTexture,ft.TEXTURE0+It)}let vn={[Ae]:ft.REPEAT,[Ke]:ft.CLAMP_TO_EDGE,[Xe]:ft.MIRRORED_REPEAT},En={[R]:ft.NEAREST,[re]:ft.NEAREST_MIPMAP_NEAREST,[oe]:ft.NEAREST_MIPMAP_LINEAR,[b]:ft.LINEAR,[ye]:ft.LINEAR_MIPMAP_NEAREST,[B]:ft.LINEAR_MIPMAP_LINEAR},Gn={[Wc]:ft.NEVER,[$c]:ft.ALWAYS,[Xc]:ft.LESS,[Bo]:ft.LEQUAL,[qc]:ft.EQUAL,[Jc]:ft.GEQUAL,[Yc]:ft.GREATER,[Zc]:ft.NOTEQUAL};function jn(Ot,It){if(It.type===_&&mt.has("OES_texture_float_linear")===!1&&(It.magFilter===b||It.magFilter===ye||It.magFilter===oe||It.magFilter===B||It.minFilter===b||It.minFilter===ye||It.minFilter===oe||It.minFilter===B))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(ft.texParameteri(Ot,ft.TEXTURE_WRAP_S,vn[It.wrapS]),ft.texParameteri(Ot,ft.TEXTURE_WRAP_T,vn[It.wrapT]),Ot===ft.TEXTURE_3D||Ot===ft.TEXTURE_2D_ARRAY)ft.texParameteri(Ot,ft.TEXTURE_WRAP_R,vn[It.wrapR]);if(ft.texParameteri(Ot,ft.TEXTURE_MAG_FILTER,En[It.magFilter]),ft.texParameteri(Ot,ft.TEXTURE_MIN_FILTER,En[It.minFilter]),It.compareFunction)ft.texParameteri(Ot,ft.TEXTURE_COMPARE_MODE,ft.COMPARE_REF_TO_TEXTURE),ft.texParameteri(Ot,ft.TEXTURE_COMPARE_FUNC,Gn[It.compareFunction]);if(mt.has("EXT_texture_filter_anisotropic")===!0){if(It.magFilter===R)return;if(It.minFilter!==oe&&It.minFilter!==B)return;if(It.type===_&&mt.has("OES_texture_float_linear")===!1)return;if(It.anisotropy>1||_t.get(It).__currentAnisotropy){let Zt=mt.get("EXT_texture_filter_anisotropic");ft.texParameterf(Ot,Zt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(It.anisotropy,xt.getMaxAnisotropy())),_t.get(It).__currentAnisotropy=It.anisotropy}}}function mi(Ot,It){let Zt=!1;if(Ot.__webglInit===void 0)Ot.__webglInit=!0,It.addEventListener("dispose",kt);let rn=It.source,cn=At.get(rn);if(cn===void 0)cn={},At.set(rn,cn);let en=Qt(It);if(en!==Ot.__cacheKey){if(cn[en]===void 0)cn[en]={texture:ft.createTexture(),usedTimes:0},yt.memory.textures++,Zt=!0;cn[en].usedTimes++;let An=cn[Ot.__cacheKey];if(An!==void 0){if(cn[Ot.__cacheKey].usedTimes--,An.usedTimes===0)Ft(It)}Ot.__cacheKey=en,Ot.__webglTexture=cn[en].texture}return Zt}function ti(Ot,It,Zt){return Math.floor(Math.floor(Ot/Zt)/It)}function an(Ot,It,Zt,rn){let en=Ot.updateRanges;if(en.length===0)gt.texSubImage2D(ft.TEXTURE_2D,0,0,0,It.width,It.height,Zt,rn,It.data);else{en.sort((fn,Sn)=>fn.start-Sn.start);let An=0;for(let fn=1;fn<en.length;fn++){let Sn=en[An],Dn=en[fn],Un=Sn.start+Sn.count,bn=ti(Dn.start,It.width,4),$n=ti(Sn.start,It.width,4);if(Dn.start<=Un+1&&bn===$n&&ti(Dn.start+Dn.count-1,It.width,4)===bn)Sn.count=Math.max(Sn.count,Dn.start+Dn.count-Sn.start);else++An,en[An]=Dn}en.length=An+1;let pn=ft.getParameter(ft.UNPACK_ROW_LENGTH),Pn=ft.getParameter(ft.UNPACK_SKIP_PIXELS),kn=ft.getParameter(ft.UNPACK_SKIP_ROWS);ft.pixelStorei(ft.UNPACK_ROW_LENGTH,It.width);for(let fn=0,Sn=en.length;fn<Sn;fn++){let Dn=en[fn],Un=Math.floor(Dn.start/4),bn=Math.ceil(Dn.count/4),$n=Un%It.width,Vt=Math.floor(Un/It.width),yn=bn,gn=1;ft.pixelStorei(ft.UNPACK_SKIP_PIXELS,$n),ft.pixelStorei(ft.UNPACK_SKIP_ROWS,Vt),gt.texSubImage2D(ft.TEXTURE_2D,0,$n,Vt,yn,1,Zt,rn,It.data)}Ot.clearUpdateRanges(),ft.pixelStorei(ft.UNPACK_ROW_LENGTH,pn),ft.pixelStorei(ft.UNPACK_SKIP_PIXELS,Pn),ft.pixelStorei(ft.UNPACK_SKIP_ROWS,kn)}}function xn(Ot,It,Zt){let rn=ft.TEXTURE_2D;if(It.isDataArrayTexture||It.isCompressedArrayTexture)rn=ft.TEXTURE_2D_ARRAY;if(It.isData3DTexture)rn=ft.TEXTURE_3D;let cn=mi(Ot,It),en=It.source;gt.bindTexture(rn,Ot.__webglTexture,ft.TEXTURE0+Zt);let An=_t.get(en);if(en.version!==An.__version||cn===!0){gt.activeTexture(ft.TEXTURE0+Zt);let pn=o.getPrimaries(o.workingColorSpace),Pn=It.colorSpace===O?null:o.getPrimaries(It.colorSpace),kn=It.colorSpace===O||pn===Pn?ft.NONE:ft.BROWSER_DEFAULT_WEBGL;ft.pixelStorei(ft.UNPACK_FLIP_Y_WEBGL,It.flipY),ft.pixelStorei(ft.UNPACK_PREMULTIPLY_ALPHA_WEBGL,It.premultiplyAlpha),ft.pixelStorei(ft.UNPACK_ALIGNMENT,It.unpackAlignment),ft.pixelStorei(ft.UNPACK_COLORSPACE_CONVERSION_WEBGL,kn);let fn=Dt(It.image,!1,xt.maxTextureSize);fn=Mi(It,fn);let Sn=vt.convert(It.format,It.colorSpace),Dn=vt.convert(It.type),Un=Ut(It.internalFormat,Sn,Dn,It.colorSpace,It.isVideoTexture);jn(rn,It);let bn,$n=It.mipmaps,Vt=It.isVideoTexture!==!0,yn=An.__version===void 0||cn===!0,gn=en.dataReady,wn=Xt(It,fn);if(It.isDepthTexture){if(Un=Bt(It.format===wr,It.type),yn)if(Vt)gt.texStorage2D(ft.TEXTURE_2D,1,Un,fn.width,fn.height);else gt.texImage2D(ft.TEXTURE_2D,0,Un,fn.width,fn.height,0,Sn,Dn,null)}else if(It.isDataTexture)if($n.length>0){if(Vt&&yn)gt.texStorage2D(ft.TEXTURE_2D,wn,Un,$n[0].width,$n[0].height);for(let hn=0,on=$n.length;hn<on;hn++)if(bn=$n[hn],Vt){if(gn)gt.texSubImage2D(ft.TEXTURE_2D,hn,0,0,bn.width,bn.height,Sn,Dn,bn.data)}else gt.texImage2D(ft.TEXTURE_2D,hn,Un,bn.width,bn.height,0,Sn,Dn,bn.data);It.generateMipmaps=!1}else if(Vt){if(yn)gt.texStorage2D(ft.TEXTURE_2D,wn,Un,fn.width,fn.height);if(gn)an(It,fn,Sn,Dn)}else gt.texImage2D(ft.TEXTURE_2D,0,Un,fn.width,fn.height,0,Sn,Dn,fn.data);else if(It.isCompressedTexture)if(It.isCompressedArrayTexture){if(Vt&&yn)gt.texStorage3D(ft.TEXTURE_2D_ARRAY,wn,Un,$n[0].width,$n[0].height,fn.depth);for(let hn=0,on=$n.length;hn<on;hn++)if(bn=$n[hn],It.format!==C)if(Sn!==null)if(Vt){if(gn)if(It.layerUpdates.size>0){let Cn=rl(bn.width,bn.height,It.format,It.type);for(let qn of It.layerUpdates){let ai=bn.data.subarray(qn*Cn/bn.data.BYTES_PER_ELEMENT,(qn+1)*Cn/bn.data.BYTES_PER_ELEMENT);gt.compressedTexSubImage3D(ft.TEXTURE_2D_ARRAY,hn,0,0,qn,bn.width,bn.height,1,Sn,ai)}It.clearLayerUpdates()}else gt.compressedTexSubImage3D(ft.TEXTURE_2D_ARRAY,hn,0,0,0,bn.width,bn.height,fn.depth,Sn,bn.data)}else gt.compressedTexImage3D(ft.TEXTURE_2D_ARRAY,hn,Un,bn.width,bn.height,fn.depth,0,bn.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Vt){if(gn)gt.texSubImage3D(ft.TEXTURE_2D_ARRAY,hn,0,0,0,bn.width,bn.height,fn.depth,Sn,Dn,bn.data)}else gt.texImage3D(ft.TEXTURE_2D_ARRAY,hn,Un,bn.width,bn.height,fn.depth,0,Sn,Dn,bn.data)}else{if(Vt&&yn)gt.texStorage2D(ft.TEXTURE_2D,wn,Un,$n[0].width,$n[0].height);for(let hn=0,on=$n.length;hn<on;hn++)if(bn=$n[hn],It.format!==C)if(Sn!==null)if(Vt){if(gn)gt.compressedTexSubImage2D(ft.TEXTURE_2D,hn,0,0,bn.width,bn.height,Sn,bn.data)}else gt.compressedTexImage2D(ft.TEXTURE_2D,hn,Un,bn.width,bn.height,0,bn.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Vt){if(gn)gt.texSubImage2D(ft.TEXTURE_2D,hn,0,0,bn.width,bn.height,Sn,Dn,bn.data)}else gt.texImage2D(ft.TEXTURE_2D,hn,Un,bn.width,bn.height,0,Sn,Dn,bn.data)}else if(It.isDataArrayTexture)if(Vt){if(yn)gt.texStorage3D(ft.TEXTURE_2D_ARRAY,wn,Un,fn.width,fn.height,fn.depth);if(gn)if(It.layerUpdates.size>0){let hn=rl(fn.width,fn.height,It.format,It.type);for(let on of It.layerUpdates){let Cn=fn.data.subarray(on*hn/fn.data.BYTES_PER_ELEMENT,(on+1)*hn/fn.data.BYTES_PER_ELEMENT);gt.texSubImage3D(ft.TEXTURE_2D_ARRAY,0,0,0,on,fn.width,fn.height,1,Sn,Dn,Cn)}It.clearLayerUpdates()}else gt.texSubImage3D(ft.TEXTURE_2D_ARRAY,0,0,0,0,fn.width,fn.height,fn.depth,Sn,Dn,fn.data)}else gt.texImage3D(ft.TEXTURE_2D_ARRAY,0,Un,fn.width,fn.height,fn.depth,0,Sn,Dn,fn.data);else if(It.isData3DTexture)if(Vt){if(yn)gt.texStorage3D(ft.TEXTURE_3D,wn,Un,fn.width,fn.height,fn.depth);if(gn)gt.texSubImage3D(ft.TEXTURE_3D,0,0,0,0,fn.width,fn.height,fn.depth,Sn,Dn,fn.data)}else gt.texImage3D(ft.TEXTURE_3D,0,Un,fn.width,fn.height,fn.depth,0,Sn,Dn,fn.data);else if(It.isFramebufferTexture){if(yn)if(Vt)gt.texStorage2D(ft.TEXTURE_2D,wn,Un,fn.width,fn.height);else{let hn=fn.width,on=fn.height;for(let Cn=0;Cn<wn;Cn++)gt.texImage2D(ft.TEXTURE_2D,Cn,Un,hn,on,0,Sn,Dn,null),hn>>=1,on>>=1}}else if($n.length>0){if(Vt&&yn){let hn=gi($n[0]);gt.texStorage2D(ft.TEXTURE_2D,wn,Un,hn.width,hn.height)}for(let hn=0,on=$n.length;hn<on;hn++)if(bn=$n[hn],Vt){if(gn)gt.texSubImage2D(ft.TEXTURE_2D,hn,0,0,Sn,Dn,bn)}else gt.texImage2D(ft.TEXTURE_2D,hn,Un,Sn,Dn,bn);It.generateMipmaps=!1}else if(Vt){if(yn){let hn=gi(fn);gt.texStorage2D(ft.TEXTURE_2D,wn,Un,hn.width,hn.height)}if(gn)gt.texSubImage2D(ft.TEXTURE_2D,0,0,0,Sn,Dn,fn)}else gt.texImage2D(ft.TEXTURE_2D,0,Un,Sn,Dn,fn);if(wt(It))Rt(rn);if(An.__version=en.version,It.onUpdate)It.onUpdate(It)}Ot.__version=It.version}function mn(Ot,It,Zt){if(It.image.length!==6)return;let rn=mi(Ot,It),cn=It.source;gt.bindTexture(ft.TEXTURE_CUBE_MAP,Ot.__webglTexture,ft.TEXTURE0+Zt);let en=_t.get(cn);if(cn.version!==en.__version||rn===!0){gt.activeTexture(ft.TEXTURE0+Zt);let An=o.getPrimaries(o.workingColorSpace),pn=It.colorSpace===O?null:o.getPrimaries(It.colorSpace),Pn=It.colorSpace===O||An===pn?ft.NONE:ft.BROWSER_DEFAULT_WEBGL;ft.pixelStorei(ft.UNPACK_FLIP_Y_WEBGL,It.flipY),ft.pixelStorei(ft.UNPACK_PREMULTIPLY_ALPHA_WEBGL,It.premultiplyAlpha),ft.pixelStorei(ft.UNPACK_ALIGNMENT,It.unpackAlignment),ft.pixelStorei(ft.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pn);let kn=It.isCompressedTexture||It.image[0].isCompressedTexture,fn=It.image[0]&&It.image[0].isDataTexture,Sn=[];for(let on=0;on<6;on++){if(!kn&&!fn)Sn[on]=Dt(It.image[on],!0,xt.maxCubemapSize);else Sn[on]=fn?It.image[on].image:It.image[on];Sn[on]=Mi(It,Sn[on])}let Dn=Sn[0],Un=vt.convert(It.format,It.colorSpace),bn=vt.convert(It.type),$n=Ut(It.internalFormat,Un,bn,It.colorSpace),Vt=It.isVideoTexture!==!0,yn=en.__version===void 0||rn===!0,gn=cn.dataReady,wn=Xt(It,Dn);jn(ft.TEXTURE_CUBE_MAP,It);let hn;if(kn){if(Vt&&yn)gt.texStorage2D(ft.TEXTURE_CUBE_MAP,wn,$n,Dn.width,Dn.height);for(let on=0;on<6;on++){hn=Sn[on].mipmaps;for(let Cn=0;Cn<hn.length;Cn++){let qn=hn[Cn];if(It.format!==C)if(Un!==null)if(Vt){if(gn)gt.compressedTexSubImage2D(ft.TEXTURE_CUBE_MAP_POSITIVE_X+on,Cn,0,0,qn.width,qn.height,Un,qn.data)}else gt.compressedTexImage2D(ft.TEXTURE_CUBE_MAP_POSITIVE_X+on,Cn,$n,qn.width,qn.height,0,qn.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Vt){if(gn)gt.texSubImage2D(ft.TEXTURE_CUBE_MAP_POSITIVE_X+on,Cn,0,0,qn.width,qn.height,Un,bn,qn.data)}else gt.texImage2D(ft.TEXTURE_CUBE_MAP_POSITIVE_X+on,Cn,$n,qn.width,qn.height,0,Un,bn,qn.data)}}}else{if(hn=It.mipmaps,Vt&&yn){if(hn.length>0)wn++;let on=gi(Sn[0]);gt.texStorage2D(ft.TEXTURE_CUBE_MAP,wn,$n,on.width,on.height)}for(let on=0;on<6;on++)if(fn){if(Vt){if(gn)gt.texSubImage2D(ft.TEXTURE_CUBE_MAP_POSITIVE_X+on,0,0,0,Sn[on].width,Sn[on].height,Un,bn,Sn[on].data)}else gt.texImage2D(ft.TEXTURE_CUBE_MAP_POSITIVE_X+on,0,$n,Sn[on].width,Sn[on].height,0,Un,bn,Sn[on].data);for(let Cn=0;Cn<hn.length;Cn++){let ai=hn[Cn].image[on].image;if(Vt){if(gn)gt.texSubImage2D(ft.TEXTURE_CUBE_MAP_POSITIVE_X+on,Cn+1,0,0,ai.width,ai.height,Un,bn,ai.data)}else gt.texImage2D(ft.TEXTURE_CUBE_MAP_POSITIVE_X+on,Cn+1,$n,ai.width,ai.height,0,Un,bn,ai.data)}}else{if(Vt){if(gn)gt.texSubImage2D(ft.TEXTURE_CUBE_MAP_POSITIVE_X+on,0,0,0,Un,bn,Sn[on])}else gt.texImage2D(ft.TEXTURE_CUBE_MAP_POSITIVE_X+on,0,$n,Un,bn,Sn[on]);for(let Cn=0;Cn<hn.length;Cn++){let qn=hn[Cn];if(Vt){if(gn)gt.texSubImage2D(ft.TEXTURE_CUBE_MAP_POSITIVE_X+on,Cn+1,0,0,Un,bn,qn.image[on])}else gt.texImage2D(ft.TEXTURE_CUBE_MAP_POSITIVE_X+on,Cn+1,$n,Un,bn,qn.image[on])}}}if(wt(It))Rt(ft.TEXTURE_CUBE_MAP);if(en.__version=cn.version,It.onUpdate)It.onUpdate(It)}Ot.__version=It.version}function Ln(Ot,It,Zt,rn,cn,en){let An=vt.convert(Zt.format,Zt.colorSpace),pn=vt.convert(Zt.type),Pn=Ut(Zt.internalFormat,An,pn,Zt.colorSpace),kn=_t.get(It),fn=_t.get(Zt);if(fn.__renderTarget=It,!kn.__hasExternalTextures){let Sn=Math.max(1,It.width>>en),Dn=Math.max(1,It.height>>en);if(cn===ft.TEXTURE_3D||cn===ft.TEXTURE_2D_ARRAY)gt.texImage3D(cn,en,Pn,Sn,Dn,It.depth,0,An,pn,null);else gt.texImage2D(cn,en,Pn,Sn,Dn,0,An,pn,null)}if(gt.bindFramebuffer(ft.FRAMEBUFFER,Ot),Bn(It))Mt.framebufferTexture2DMultisampleEXT(ft.FRAMEBUFFER,rn,cn,fn.__webglTexture,0,Nn(It));else if(cn===ft.TEXTURE_2D||cn>=ft.TEXTURE_CUBE_MAP_POSITIVE_X&&cn<=ft.TEXTURE_CUBE_MAP_NEGATIVE_Z)ft.framebufferTexture2D(ft.FRAMEBUFFER,rn,cn,fn.__webglTexture,en);gt.bindFramebuffer(ft.FRAMEBUFFER,null)}function Wn(Ot,It,Zt){if(ft.bindRenderbuffer(ft.RENDERBUFFER,Ot),It.depthBuffer){let rn=It.depthTexture,cn=rn&&rn.isDepthTexture?rn.type:null,en=Bt(It.stencilBuffer,cn),An=It.stencilBuffer?ft.DEPTH_STENCIL_ATTACHMENT:ft.DEPTH_ATTACHMENT,pn=Nn(It);if(Bn(It))Mt.renderbufferStorageMultisampleEXT(ft.RENDERBUFFER,pn,en,It.width,It.height);else if(Zt)ft.renderbufferStorageMultisample(ft.RENDERBUFFER,pn,en,It.width,It.height);else ft.renderbufferStorage(ft.RENDERBUFFER,en,It.width,It.height);ft.framebufferRenderbuffer(ft.FRAMEBUFFER,An,ft.RENDERBUFFER,Ot)}else{let rn=It.textures;for(let cn=0;cn<rn.length;cn++){let en=rn[cn],An=vt.convert(en.format,en.colorSpace),pn=vt.convert(en.type),Pn=Ut(en.internalFormat,An,pn,en.colorSpace),kn=Nn(It);if(Zt&&Bn(It)===!1)ft.renderbufferStorageMultisample(ft.RENDERBUFFER,kn,Pn,It.width,It.height);else if(Bn(It))Mt.renderbufferStorageMultisampleEXT(ft.RENDERBUFFER,kn,Pn,It.width,It.height);else ft.renderbufferStorage(ft.RENDERBUFFER,Pn,It.width,It.height)}}ft.bindRenderbuffer(ft.RENDERBUFFER,null)}function Xn(Ot,It){if(It&&It.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(gt.bindFramebuffer(ft.FRAMEBUFFER,Ot),!(It.depthTexture&&It.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let rn=_t.get(It.depthTexture);if(rn.__renderTarget=It,!rn.__webglTexture||It.depthTexture.image.width!==It.width||It.depthTexture.image.height!==It.height)It.depthTexture.image.width=It.width,It.depthTexture.image.height=It.height,It.depthTexture.needsUpdate=!0;ln(It.depthTexture,0);let cn=rn.__webglTexture,en=Nn(It);if(It.depthTexture.format===va)if(Bn(It))Mt.framebufferTexture2DMultisampleEXT(ft.FRAMEBUFFER,ft.DEPTH_ATTACHMENT,ft.TEXTURE_2D,cn,0,en);else ft.framebufferTexture2D(ft.FRAMEBUFFER,ft.DEPTH_ATTACHMENT,ft.TEXTURE_2D,cn,0);else if(It.depthTexture.format===wr)if(Bn(It))Mt.framebufferTexture2DMultisampleEXT(ft.FRAMEBUFFER,ft.DEPTH_STENCIL_ATTACHMENT,ft.TEXTURE_2D,cn,0,en);else ft.framebufferTexture2D(ft.FRAMEBUFFER,ft.DEPTH_STENCIL_ATTACHMENT,ft.TEXTURE_2D,cn,0);else throw Error("Unknown depthTexture format")}function yi(Ot){let It=_t.get(Ot),Zt=Ot.isWebGLCubeRenderTarget===!0;if(It.__boundDepthTexture!==Ot.depthTexture){let rn=Ot.depthTexture;if(It.__depthDisposeCallback)It.__depthDisposeCallback();if(rn){let cn=()=>{delete It.__boundDepthTexture,delete It.__depthDisposeCallback,rn.removeEventListener("dispose",cn)};rn.addEventListener("dispose",cn),It.__depthDisposeCallback=cn}It.__boundDepthTexture=rn}if(Ot.depthTexture&&!It.__autoAllocateDepthBuffer){if(Zt)throw Error("target.depthTexture not supported in Cube render targets");let rn=Ot.texture.mipmaps;if(rn&&rn.length>0)Xn(It.__webglFramebuffer[0],Ot);else Xn(It.__webglFramebuffer,Ot)}else if(Zt){It.__webglDepthbuffer=[];for(let rn=0;rn<6;rn++)if(gt.bindFramebuffer(ft.FRAMEBUFFER,It.__webglFramebuffer[rn]),It.__webglDepthbuffer[rn]===void 0)It.__webglDepthbuffer[rn]=ft.createRenderbuffer(),Wn(It.__webglDepthbuffer[rn],Ot,!1);else{let cn=Ot.stencilBuffer?ft.DEPTH_STENCIL_ATTACHMENT:ft.DEPTH_ATTACHMENT,en=It.__webglDepthbuffer[rn];ft.bindRenderbuffer(ft.RENDERBUFFER,en),ft.framebufferRenderbuffer(ft.FRAMEBUFFER,cn,ft.RENDERBUFFER,en)}}else{let rn=Ot.texture.mipmaps;if(rn&&rn.length>0)gt.bindFramebuffer(ft.FRAMEBUFFER,It.__webglFramebuffer[0]);else gt.bindFramebuffer(ft.FRAMEBUFFER,It.__webglFramebuffer);if(It.__webglDepthbuffer===void 0)It.__webglDepthbuffer=ft.createRenderbuffer(),Wn(It.__webglDepthbuffer,Ot,!1);else{let cn=Ot.stencilBuffer?ft.DEPTH_STENCIL_ATTACHMENT:ft.DEPTH_ATTACHMENT,en=It.__webglDepthbuffer;ft.bindRenderbuffer(ft.RENDERBUFFER,en),ft.framebufferRenderbuffer(ft.FRAMEBUFFER,cn,ft.RENDERBUFFER,en)}}gt.bindFramebuffer(ft.FRAMEBUFFER,null)}function zt(Ot,It,Zt){let rn=_t.get(Ot);if(It!==void 0)Ln(rn.__webglFramebuffer,Ot,Ot.texture,ft.COLOR_ATTACHMENT0,ft.TEXTURE_2D,0);if(Zt!==void 0)yi(Ot)}function hi(Ot){let It=Ot.texture,Zt=_t.get(Ot),rn=_t.get(It);Ot.addEventListener("dispose",Wt);let cn=Ot.textures,en=Ot.isWebGLCubeRenderTarget===!0,An=cn.length>1;if(!An){if(rn.__webglTexture===void 0)rn.__webglTexture=ft.createTexture();rn.__version=It.version,yt.memory.textures++}if(en){Zt.__webglFramebuffer=[];for(let pn=0;pn<6;pn++)if(It.mipmaps&&It.mipmaps.length>0){Zt.__webglFramebuffer[pn]=[];for(let Pn=0;Pn<It.mipmaps.length;Pn++)Zt.__webglFramebuffer[pn][Pn]=ft.createFramebuffer()}else Zt.__webglFramebuffer[pn]=ft.createFramebuffer()}else{if(It.mipmaps&&It.mipmaps.length>0){Zt.__webglFramebuffer=[];for(let pn=0;pn<It.mipmaps.length;pn++)Zt.__webglFramebuffer[pn]=ft.createFramebuffer()}else Zt.__webglFramebuffer=ft.createFramebuffer();if(An)for(let pn=0,Pn=cn.length;pn<Pn;pn++){let kn=_t.get(cn[pn]);if(kn.__webglTexture===void 0)kn.__webglTexture=ft.createTexture(),yt.memory.textures++}if(Ot.samples>0&&Bn(Ot)===!1){Zt.__webglMultisampledFramebuffer=ft.createFramebuffer(),Zt.__webglColorRenderbuffer=[],gt.bindFramebuffer(ft.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer);for(let pn=0;pn<cn.length;pn++){let Pn=cn[pn];Zt.__webglColorRenderbuffer[pn]=ft.createRenderbuffer(),ft.bindRenderbuffer(ft.RENDERBUFFER,Zt.__webglColorRenderbuffer[pn]);let kn=vt.convert(Pn.format,Pn.colorSpace),fn=vt.convert(Pn.type),Sn=Ut(Pn.internalFormat,kn,fn,Pn.colorSpace,Ot.isXRRenderTarget===!0),Dn=Nn(Ot);ft.renderbufferStorageMultisample(ft.RENDERBUFFER,Dn,Sn,Ot.width,Ot.height),ft.framebufferRenderbuffer(ft.FRAMEBUFFER,ft.COLOR_ATTACHMENT0+pn,ft.RENDERBUFFER,Zt.__webglColorRenderbuffer[pn])}if(ft.bindRenderbuffer(ft.RENDERBUFFER,null),Ot.depthBuffer)Zt.__webglDepthRenderbuffer=ft.createRenderbuffer(),Wn(Zt.__webglDepthRenderbuffer,Ot,!0);gt.bindFramebuffer(ft.FRAMEBUFFER,null)}}if(en){gt.bindTexture(ft.TEXTURE_CUBE_MAP,rn.__webglTexture),jn(ft.TEXTURE_CUBE_MAP,It);for(let pn=0;pn<6;pn++)if(It.mipmaps&&It.mipmaps.length>0)for(let Pn=0;Pn<It.mipmaps.length;Pn++)Ln(Zt.__webglFramebuffer[pn][Pn],Ot,It,ft.COLOR_ATTACHMENT0,ft.TEXTURE_CUBE_MAP_POSITIVE_X+pn,Pn);else Ln(Zt.__webglFramebuffer[pn],Ot,It,ft.COLOR_ATTACHMENT0,ft.TEXTURE_CUBE_MAP_POSITIVE_X+pn,0);if(wt(It))Rt(ft.TEXTURE_CUBE_MAP);gt.unbindTexture()}else if(An){for(let pn=0,Pn=cn.length;pn<Pn;pn++){let kn=cn[pn],fn=_t.get(kn),Sn=ft.TEXTURE_2D;if(Ot.isWebGL3DRenderTarget||Ot.isWebGLArrayRenderTarget)Sn=Ot.isWebGL3DRenderTarget?ft.TEXTURE_3D:ft.TEXTURE_2D_ARRAY;if(gt.bindTexture(Sn,fn.__webglTexture),jn(Sn,kn),Ln(Zt.__webglFramebuffer,Ot,kn,ft.COLOR_ATTACHMENT0+pn,Sn,0),wt(kn))Rt(Sn)}gt.unbindTexture()}else{let pn=ft.TEXTURE_2D;if(Ot.isWebGL3DRenderTarget||Ot.isWebGLArrayRenderTarget)pn=Ot.isWebGL3DRenderTarget?ft.TEXTURE_3D:ft.TEXTURE_2D_ARRAY;if(gt.bindTexture(pn,rn.__webglTexture),jn(pn,It),It.mipmaps&&It.mipmaps.length>0)for(let Pn=0;Pn<It.mipmaps.length;Pn++)Ln(Zt.__webglFramebuffer[Pn],Ot,It,ft.COLOR_ATTACHMENT0,pn,Pn);else Ln(Zt.__webglFramebuffer,Ot,It,ft.COLOR_ATTACHMENT0,pn,0);if(wt(It))Rt(pn);gt.unbindTexture()}if(Ot.depthBuffer)yi(Ot)}function Yn(Ot){let It=Ot.textures;for(let Zt=0,rn=It.length;Zt<rn;Zt++){let cn=It[Zt];if(wt(cn)){let en=Ht(Ot),An=_t.get(cn).__webglTexture;gt.bindTexture(en,An),Rt(en),gt.unbindTexture()}}}let Vn=[],In=[];function ui(Ot){if(Ot.samples>0){if(Bn(Ot)===!1){let{textures:It,width:Zt,height:rn}=Ot,cn=ft.COLOR_BUFFER_BIT,en=Ot.stencilBuffer?ft.DEPTH_STENCIL_ATTACHMENT:ft.DEPTH_ATTACHMENT,An=_t.get(Ot),pn=It.length>1;if(pn)for(let kn=0;kn<It.length;kn++)gt.bindFramebuffer(ft.FRAMEBUFFER,An.__webglMultisampledFramebuffer),ft.framebufferRenderbuffer(ft.FRAMEBUFFER,ft.COLOR_ATTACHMENT0+kn,ft.RENDERBUFFER,null),gt.bindFramebuffer(ft.FRAMEBUFFER,An.__webglFramebuffer),ft.framebufferTexture2D(ft.DRAW_FRAMEBUFFER,ft.COLOR_ATTACHMENT0+kn,ft.TEXTURE_2D,null,0);gt.bindFramebuffer(ft.READ_FRAMEBUFFER,An.__webglMultisampledFramebuffer);let Pn=Ot.texture.mipmaps;if(Pn&&Pn.length>0)gt.bindFramebuffer(ft.DRAW_FRAMEBUFFER,An.__webglFramebuffer[0]);else gt.bindFramebuffer(ft.DRAW_FRAMEBUFFER,An.__webglFramebuffer);for(let kn=0;kn<It.length;kn++){if(Ot.resolveDepthBuffer){if(Ot.depthBuffer)cn|=ft.DEPTH_BUFFER_BIT;if(Ot.stencilBuffer&&Ot.resolveStencilBuffer)cn|=ft.STENCIL_BUFFER_BIT}if(pn){ft.framebufferRenderbuffer(ft.READ_FRAMEBUFFER,ft.COLOR_ATTACHMENT0,ft.RENDERBUFFER,An.__webglColorRenderbuffer[kn]);let fn=_t.get(It[kn]).__webglTexture;ft.framebufferTexture2D(ft.DRAW_FRAMEBUFFER,ft.COLOR_ATTACHMENT0,ft.TEXTURE_2D,fn,0)}if(ft.blitFramebuffer(0,0,Zt,rn,0,0,Zt,rn,cn,ft.NEAREST),St===!0){if(Vn.length=0,In.length=0,Vn.push(ft.COLOR_ATTACHMENT0+kn),Ot.depthBuffer&&Ot.resolveDepthBuffer===!1)Vn.push(en),In.push(en),ft.invalidateFramebuffer(ft.DRAW_FRAMEBUFFER,In);ft.invalidateFramebuffer(ft.READ_FRAMEBUFFER,Vn)}}if(gt.bindFramebuffer(ft.READ_FRAMEBUFFER,null),gt.bindFramebuffer(ft.DRAW_FRAMEBUFFER,null),pn)for(let kn=0;kn<It.length;kn++){gt.bindFramebuffer(ft.FRAMEBUFFER,An.__webglMultisampledFramebuffer),ft.framebufferRenderbuffer(ft.FRAMEBUFFER,ft.COLOR_ATTACHMENT0+kn,ft.RENDERBUFFER,An.__webglColorRenderbuffer[kn]);let fn=_t.get(It[kn]).__webglTexture;gt.bindFramebuffer(ft.FRAMEBUFFER,An.__webglFramebuffer),ft.framebufferTexture2D(ft.DRAW_FRAMEBUFFER,ft.COLOR_ATTACHMENT0+kn,ft.TEXTURE_2D,fn,0)}gt.bindFramebuffer(ft.DRAW_FRAMEBUFFER,An.__webglMultisampledFramebuffer)}else if(Ot.depthBuffer&&Ot.resolveDepthBuffer===!1&&St){let It=Ot.stencilBuffer?ft.DEPTH_STENCIL_ATTACHMENT:ft.DEPTH_ATTACHMENT;ft.invalidateFramebuffer(ft.DRAW_FRAMEBUFFER,[It])}}}function Nn(Ot){return Math.min(xt.maxSamples,Ot.samples)}function Bn(Ot){let It=_t.get(Ot);return Ot.samples>0&&mt.has("WEBGL_multisampled_render_to_texture")===!0&&It.__useRenderToTexture!==!1}function bi(Ot){let It=yt.render.frame;if(Et.get(Ot)!==It)Et.set(Ot,It),Ot.update()}function Mi(Ot,It){let{colorSpace:Zt,format:rn,type:cn}=Ot;if(Ot.isCompressedTexture===!0||Ot.isVideoTexture===!0)return It;if(Zt!==E&&Zt!==O)if(o.getTransfer(Zt)===li){if(rn!==C||cn!==a)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",Zt);return It}function gi(Ot){if(typeof HTMLImageElement<"u"&&Ot instanceof HTMLImageElement)bt.width=Ot.naturalWidth||Ot.width,bt.height=Ot.naturalHeight||Ot.height;else if(typeof VideoFrame<"u"&&Ot instanceof VideoFrame)bt.width=Ot.displayWidth,bt.height=Ot.displayHeight;else bt.width=Ot.width,bt.height=Ot.height;return bt}this.allocateTextureUnit=nn,this.resetTextureUnits=jt,this.setTexture2D=ln,this.setTexture2DArray=sn,this.setTexture3D=un,this.setTextureCube=tn,this.rebindTextures=zt,this.setupRenderTarget=hi,this.updateRenderTargetMipmap=Yn,this.updateMultisampleRenderTarget=ui,this.setupDepthRenderbuffer=yi,this.setupFrameBufferTexture=Ln,this.useMultisampledRTT=Bn}function Mg(ft,mt){function gt(_t,xt=O){let vt,yt=o.getTransfer(xt);if(_t===a)return ft.UNSIGNED_BYTE;if(_t===xo)return ft.UNSIGNED_SHORT_4_4_4_4;if(_t===vo)return ft.UNSIGNED_SHORT_5_5_5_1;if(_t===De)return ft.UNSIGNED_INT_5_9_9_9_REV;if(_t===Pe)return ft.UNSIGNED_INT_10F_11F_11F_REV;if(_t===Bc)return ft.BYTE;if(_t===zc)return ft.SHORT;if(_t===Ar)return ft.UNSIGNED_SHORT;if(_t===_o)return ft.INT;if(_t===sr)return ft.UNSIGNED_INT;if(_t===_)return ft.FLOAT;if(_t===S)return ft.HALF_FLOAT;if(_t===kc)return ft.ALPHA;if(_t===be)return ft.RGB;if(_t===C)return ft.RGBA;if(_t===va)return ft.DEPTH_COMPONENT;if(_t===wr)return ft.DEPTH_STENCIL;if(_t===X)return ft.RED;if(_t===yo)return ft.RED_INTEGER;if(_t===Y)return ft.RG;if(_t===Mo)return ft.RG_INTEGER;if(_t===So)return ft.RGBA_INTEGER;if(_t===ae||_t===J||_t===le||_t===Ee)if(yt===li)if(vt=mt.get("WEBGL_compressed_texture_s3tc_srgb"),vt!==null){if(_t===ae)return vt.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(_t===J)return vt.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(_t===le)return vt.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(_t===Ee)return vt.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(vt=mt.get("WEBGL_compressed_texture_s3tc"),vt!==null){if(_t===ae)return vt.COMPRESSED_RGB_S3TC_DXT1_EXT;if(_t===J)return vt.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(_t===le)return vt.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(_t===Ee)return vt.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(_t===Le||_t===bo||_t===ce||_t===ve)if(vt=mt.get("WEBGL_compressed_texture_pvrtc"),vt!==null){if(_t===Le)return vt.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(_t===bo)return vt.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(_t===ce)return vt.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(_t===ve)return vt.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(_t===ke||_t===_e||_t===Se)if(vt=mt.get("WEBGL_compressed_texture_etc"),vt!==null){if(_t===ke||_t===_e)return yt===li?vt.COMPRESSED_SRGB8_ETC2:vt.COMPRESSED_RGB8_ETC2;if(_t===Se)return yt===li?vt.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:vt.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(_t===j||_t===Eo||_t===To||_t===Ao||_t===de||_t===wo||_t===Ro||_t===Co||_t===Io||_t===Po||_t===Lo||_t===Do||_t===Uo||_t===No)if(vt=mt.get("WEBGL_compressed_texture_astc"),vt!==null){if(_t===j)return yt===li?vt.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:vt.COMPRESSED_RGBA_ASTC_4x4_KHR;if(_t===Eo)return yt===li?vt.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:vt.COMPRESSED_RGBA_ASTC_5x4_KHR;if(_t===To)return yt===li?vt.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:vt.COMPRESSED_RGBA_ASTC_5x5_KHR;if(_t===Ao)return yt===li?vt.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:vt.COMPRESSED_RGBA_ASTC_6x5_KHR;if(_t===de)return yt===li?vt.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:vt.COMPRESSED_RGBA_ASTC_6x6_KHR;if(_t===wo)return yt===li?vt.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:vt.COMPRESSED_RGBA_ASTC_8x5_KHR;if(_t===Ro)return yt===li?vt.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:vt.COMPRESSED_RGBA_ASTC_8x6_KHR;if(_t===Co)return yt===li?vt.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:vt.COMPRESSED_RGBA_ASTC_8x8_KHR;if(_t===Io)return yt===li?vt.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:vt.COMPRESSED_RGBA_ASTC_10x5_KHR;if(_t===Po)return yt===li?vt.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:vt.COMPRESSED_RGBA_ASTC_10x6_KHR;if(_t===Lo)return yt===li?vt.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:vt.COMPRESSED_RGBA_ASTC_10x8_KHR;if(_t===Do)return yt===li?vt.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:vt.COMPRESSED_RGBA_ASTC_10x10_KHR;if(_t===Uo)return yt===li?vt.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:vt.COMPRESSED_RGBA_ASTC_12x10_KHR;if(_t===No)return yt===li?vt.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:vt.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(_t===he||_t===Fo||_t===Fe)if(vt=mt.get("EXT_texture_compression_bptc"),vt!==null){if(_t===he)return yt===li?vt.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:vt.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(_t===Fo)return vt.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(_t===Fe)return vt.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(_t===Ne||_t===Oe||_t===Ue||_t===Ge)if(vt=mt.get("EXT_texture_compression_rgtc"),vt!==null){if(_t===Ne)return vt.COMPRESSED_RED_RGTC1_EXT;if(_t===Oe)return vt.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(_t===Ue)return vt.COMPRESSED_RED_GREEN_RGTC2_EXT;if(_t===Ge)return vt.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(_t===rr)return ft.UNSIGNED_INT_24_8;return ft[_t]!==void 0?ft[_t]:null}return{convert:gt}}var Sg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bg=`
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

}`;class Gh{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(ft,mt){if(this.texture===null){let gt=new Aa(ft.texture);if(ft.depthNear!==mt.depthNear||ft.depthFar!==mt.depthFar)this.depthNear=ft.depthNear,this.depthFar=ft.depthFar;this.texture=gt}}getMesh(ft){if(this.texture!==null){if(this.mesh===null){let mt=ft.cameras[0].viewport,gt=new $i({vertexShader:Sg,fragmentShader:bg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:mt.z},depthHeight:{value:mt.w}}});this.mesh=new t(new f(20,20),gt)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Vh extends gs{constructor(ft,mt){super();let gt=this,_t=null,xt=1,vt=null,yt="local-floor",Mt=1,St=null,bt=null,Et=null,Tt=null,At=null,Ct=null,Lt=typeof XRWebGLBinding<"u",Dt=new Gh,wt={},Rt=mt.getContextAttributes(),Ht=null,Ut=null,Bt=[],Xt=[],kt=new i,Wt=null,Kt=new v;Kt.viewport=new ni;let Ft=new v;Ft.viewport=new ni;let Nt=[Kt,Ft],Gt=new nl,jt=null,nn=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(an){let xn=Bt[an];if(xn===void 0)xn=new Ir,Bt[an]=xn;return xn.getTargetRaySpace()},this.getControllerGrip=function(an){let xn=Bt[an];if(xn===void 0)xn=new Ir,Bt[an]=xn;return xn.getGripSpace()},this.getHand=function(an){let xn=Bt[an];if(xn===void 0)xn=new Ir,Bt[an]=xn;return xn.getHandSpace()};function Qt(an){let xn=Xt.indexOf(an.inputSource);if(xn===-1)return;let mn=Bt[xn];if(mn!==void 0)mn.update(an.inputSource,an.frame,St||vt),mn.dispatchEvent({type:an.type,data:an.inputSource})}function ln(){_t.removeEventListener("select",Qt),_t.removeEventListener("selectstart",Qt),_t.removeEventListener("selectend",Qt),_t.removeEventListener("squeeze",Qt),_t.removeEventListener("squeezestart",Qt),_t.removeEventListener("squeezeend",Qt),_t.removeEventListener("end",ln),_t.removeEventListener("inputsourceschange",sn);for(let an=0;an<Bt.length;an++){let xn=Xt[an];if(xn===null)continue;Xt[an]=null,Bt[an].disconnect(xn)}jt=null,nn=null,Dt.reset();for(let an in wt)delete wt[an];ft.setRenderTarget(Ht),At=null,Tt=null,Et=null,_t=null,Ut=null,ti.stop(),gt.isPresenting=!1,ft.setPixelRatio(Wt),ft.setSize(kt.width,kt.height,!1),gt.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(an){if(xt=an,gt.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(an){if(yt=an,gt.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return St||vt},this.setReferenceSpace=function(an){St=an},this.getBaseLayer=function(){return Tt!==null?Tt:At},this.getBinding=function(){if(Et===null&&Lt)Et=new XRWebGLBinding(_t,mt);return Et},this.getFrame=function(){return Ct},this.getSession=function(){return _t},this.setSession=async function(an){if(_t=an,_t!==null){if(Ht=ft.getRenderTarget(),_t.addEventListener("select",Qt),_t.addEventListener("selectstart",Qt),_t.addEventListener("selectend",Qt),_t.addEventListener("squeeze",Qt),_t.addEventListener("squeezestart",Qt),_t.addEventListener("squeezeend",Qt),_t.addEventListener("end",ln),_t.addEventListener("inputsourceschange",sn),Rt.xrCompatible!==!0)await mt.makeXRCompatible();if(Wt=ft.getPixelRatio(),ft.getSize(kt),!(Lt&&("createProjectionLayer"in XRWebGLBinding.prototype))){let mn={antialias:Rt.antialias,alpha:!0,depth:Rt.depth,stencil:Rt.stencil,framebufferScaleFactor:xt};At=new XRWebGLLayer(_t,mt,mn),_t.updateRenderState({baseLayer:At}),ft.setPixelRatio(1),ft.setSize(At.framebufferWidth,At.framebufferHeight,!1),Ut=new ls(At.framebufferWidth,At.framebufferHeight,{format:C,type:a,colorSpace:ft.outputColorSpace,stencilBuffer:Rt.stencil,resolveDepthBuffer:At.ignoreDepthValues===!1,resolveStencilBuffer:At.ignoreDepthValues===!1})}else{let mn=null,Ln=null,Wn=null;if(Rt.depth)Wn=Rt.stencil?mt.DEPTH24_STENCIL8:mt.DEPTH_COMPONENT24,mn=Rt.stencil?wr:va,Ln=Rt.stencil?rr:sr;let Xn={colorFormat:mt.RGBA8,depthFormat:Wn,scaleFactor:xt};Et=this.getBinding(),Tt=Et.createProjectionLayer(Xn),_t.updateRenderState({layers:[Tt]}),ft.setPixelRatio(1),ft.setSize(Tt.textureWidth,Tt.textureHeight,!1),Ut=new ls(Tt.textureWidth,Tt.textureHeight,{format:C,type:a,depthTexture:new Ta(Tt.textureWidth,Tt.textureHeight,Ln,void 0,void 0,void 0,void 0,void 0,void 0,mn),stencilBuffer:Rt.stencil,colorSpace:ft.outputColorSpace,samples:Rt.antialias?4:0,resolveDepthBuffer:Tt.ignoreDepthValues===!1,resolveStencilBuffer:Tt.ignoreDepthValues===!1})}Ut.isXRRenderTarget=!0,this.setFoveation(Mt),St=null,vt=await _t.requestReferenceSpace(yt),ti.setContext(_t),ti.start(),gt.isPresenting=!0,gt.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(_t!==null)return _t.environmentBlendMode},this.getDepthTexture=function(){return Dt.getDepthTexture()};function sn(an){for(let xn=0;xn<an.removed.length;xn++){let mn=an.removed[xn],Ln=Xt.indexOf(mn);if(Ln>=0)Xt[Ln]=null,Bt[Ln].disconnect(mn)}for(let xn=0;xn<an.added.length;xn++){let mn=an.added[xn],Ln=Xt.indexOf(mn);if(Ln===-1){for(let Xn=0;Xn<Bt.length;Xn++)if(Xn>=Xt.length){Xt.push(mn),Ln=Xn;break}else if(Xt[Xn]===null){Xt[Xn]=mn,Ln=Xn;break}if(Ln===-1)break}let Wn=Bt[Ln];if(Wn)Wn.connect(mn)}}let un=new e,tn=new e;function vn(an,xn,mn){un.setFromMatrixPosition(xn.matrixWorld),tn.setFromMatrixPosition(mn.matrixWorld);let Ln=un.distanceTo(tn),Wn=xn.projectionMatrix.elements,Xn=mn.projectionMatrix.elements,yi=Wn[14]/(Wn[10]-1),zt=Wn[14]/(Wn[10]+1),hi=(Wn[9]+1)/Wn[5],Yn=(Wn[9]-1)/Wn[5],Vn=(Wn[8]-1)/Wn[0],In=(Xn[8]+1)/Xn[0],ui=yi*Vn,Nn=yi*In,Bn=Ln/(-Vn+In),bi=Bn*-Vn;if(xn.matrixWorld.decompose(an.position,an.quaternion,an.scale),an.translateX(bi),an.translateZ(Bn),an.matrixWorld.compose(an.position,an.quaternion,an.scale),an.matrixWorldInverse.copy(an.matrixWorld).invert(),Wn[10]===-1)an.projectionMatrix.copy(xn.projectionMatrix),an.projectionMatrixInverse.copy(xn.projectionMatrixInverse);else{let Mi=yi+Bn,gi=zt+Bn,Ot=ui-bi,It=Nn+(Ln-bi),Zt=hi*zt/gi*Mi,rn=Yn*zt/gi*Mi;an.projectionMatrix.makePerspective(Ot,It,Zt,rn,Mi,gi),an.projectionMatrixInverse.copy(an.projectionMatrix).invert()}}function En(an,xn){if(xn===null)an.matrixWorld.copy(an.matrix);else an.matrixWorld.multiplyMatrices(xn.matrixWorld,an.matrix);an.matrixWorldInverse.copy(an.matrixWorld).invert()}this.updateCamera=function(an){if(_t===null)return;let{near:xn,far:mn}=an;if(Dt.texture!==null){if(Dt.depthNear>0)xn=Dt.depthNear;if(Dt.depthFar>0)mn=Dt.depthFar}if(Gt.near=Ft.near=Kt.near=xn,Gt.far=Ft.far=Kt.far=mn,jt!==Gt.near||nn!==Gt.far)_t.updateRenderState({depthNear:Gt.near,depthFar:Gt.far}),jt=Gt.near,nn=Gt.far;Gt.layers.mask=an.layers.mask|6,Kt.layers.mask=Gt.layers.mask&3,Ft.layers.mask=Gt.layers.mask&5;let Ln=an.parent,Wn=Gt.cameras;En(Gt,Ln);for(let Xn=0;Xn<Wn.length;Xn++)En(Wn[Xn],Ln);if(Wn.length===2)vn(Gt,Kt,Ft);else Gt.projectionMatrix.copy(Kt.projectionMatrix);Gn(an,Gt,Ln)};function Gn(an,xn,mn){if(mn===null)an.matrix.copy(xn.matrixWorld);else an.matrix.copy(mn.matrixWorld),an.matrix.invert(),an.matrix.multiply(xn.matrixWorld);if(an.matrix.decompose(an.position,an.quaternion,an.scale),an.updateMatrixWorld(!0),an.projectionMatrix.copy(xn.projectionMatrix),an.projectionMatrixInverse.copy(xn.projectionMatrixInverse),an.isPerspectiveCamera)an.fov=Ts*2*Math.atan(1/an.projectionMatrix.elements[5]),an.zoom=1}this.getCamera=function(){return Gt},this.getFoveation=function(){if(Tt===null&&At===null)return;return Mt},this.setFoveation=function(an){if(Mt=an,Tt!==null)Tt.fixedFoveation=an;if(At!==null&&At.fixedFoveation!==void 0)At.fixedFoveation=an},this.hasDepthSensing=function(){return Dt.texture!==null},this.getDepthSensingMesh=function(){return Dt.getMesh(Gt)},this.getCameraTexture=function(an){return wt[an]};let jn=null;function mi(an,xn){if(bt=xn.getViewerPose(St||vt),Ct=xn,bt!==null){let mn=bt.views;if(At!==null)ft.setRenderTargetFramebuffer(Ut,At.framebuffer),ft.setRenderTarget(Ut);let Ln=!1;if(mn.length!==Gt.cameras.length)Gt.cameras.length=0,Ln=!0;for(let zt=0;zt<mn.length;zt++){let hi=mn[zt],Yn=null;if(At!==null)Yn=At.getViewport(hi);else{let In=Et.getViewSubImage(Tt,hi);if(Yn=In.viewport,zt===0)ft.setRenderTargetTextures(Ut,In.colorTexture,In.depthStencilTexture),ft.setRenderTarget(Ut)}let Vn=Nt[zt];if(Vn===void 0)Vn=new v,Vn.layers.enable(zt),Vn.viewport=new ni,Nt[zt]=Vn;if(Vn.matrix.fromArray(hi.transform.matrix),Vn.matrix.decompose(Vn.position,Vn.quaternion,Vn.scale),Vn.projectionMatrix.fromArray(hi.projectionMatrix),Vn.projectionMatrixInverse.copy(Vn.projectionMatrix).invert(),Vn.viewport.set(Yn.x,Yn.y,Yn.width,Yn.height),zt===0)Gt.matrix.copy(Vn.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale);if(Ln===!0)Gt.cameras.push(Vn)}let Wn=_t.enabledFeatures;if(Wn&&Wn.includes("depth-sensing")&&_t.depthUsage=="gpu-optimized"&&Lt){Et=gt.getBinding();let zt=Et.getDepthInformation(mn[0]);if(zt&&zt.isValid&&zt.texture)Dt.init(zt,_t.renderState)}if(Wn&&Wn.includes("camera-access")&&Lt){ft.state.unbindTexture(),Et=gt.getBinding();for(let zt=0;zt<mn.length;zt++){let hi=mn[zt].camera;if(hi){let Yn=wt[hi];if(!Yn)Yn=new Aa,wt[hi]=Yn;let Vn=Et.getCameraImage(hi);Yn.sourceTexture=Vn}}}}for(let mn=0;mn<Bt.length;mn++){let Ln=Xt[mn],Wn=Bt[mn];if(Ln!==null&&Wn!==void 0)Wn.update(Ln,xn,St||vt)}if(jn)jn(an,xn);if(xn.detectedPlanes)gt.dispatchEvent({type:"planesdetected",data:xn});Ct=null}let ti=new Lh;ti.setAnimationLoop(mi),this.setAnimationLoop=function(an){jn=an},this.dispose=function(){}}}var Ps=new Xi,Eg=new s;function Tg(ft,mt){function gt(wt,Rt){if(wt.matrixAutoUpdate===!0)wt.updateMatrix();Rt.value.copy(wt.matrix)}function _t(wt,Rt){if(Rt.color.getRGB(wt.fogColor.value,Xo(ft)),Rt.isFog)wt.fogNear.value=Rt.near,wt.fogFar.value=Rt.far;else if(Rt.isFogExp2)wt.fogDensity.value=Rt.density}function xt(wt,Rt,Ht,Ut,Bt){if(Rt.isMeshBasicMaterial)vt(wt,Rt);else if(Rt.isMeshLambertMaterial)vt(wt,Rt);else if(Rt.isMeshToonMaterial)vt(wt,Rt),Tt(wt,Rt);else if(Rt.isMeshPhongMaterial)vt(wt,Rt),Et(wt,Rt);else if(Rt.isMeshStandardMaterial){if(vt(wt,Rt),At(wt,Rt),Rt.isMeshPhysicalMaterial)Ct(wt,Rt,Bt)}else if(Rt.isMeshMatcapMaterial)vt(wt,Rt),Lt(wt,Rt);else if(Rt.isMeshDepthMaterial)vt(wt,Rt);else if(Rt.isMeshDistanceMaterial)vt(wt,Rt),Dt(wt,Rt);else if(Rt.isMeshNormalMaterial)vt(wt,Rt);else if(Rt.isLineBasicMaterial){if(yt(wt,Rt),Rt.isLineDashedMaterial)Mt(wt,Rt)}else if(Rt.isPointsMaterial)St(wt,Rt,Ht,Ut);else if(Rt.isSpriteMaterial)bt(wt,Rt);else if(Rt.isShadowMaterial)wt.color.value.copy(Rt.color),wt.opacity.value=Rt.opacity;else if(Rt.isShaderMaterial)Rt.uniformsNeedUpdate=!1}function vt(wt,Rt){if(wt.opacity.value=Rt.opacity,Rt.color)wt.diffuse.value.copy(Rt.color);if(Rt.emissive)wt.emissive.value.copy(Rt.emissive).multiplyScalar(Rt.emissiveIntensity);if(Rt.map)wt.map.value=Rt.map,gt(Rt.map,wt.mapTransform);if(Rt.alphaMap)wt.alphaMap.value=Rt.alphaMap,gt(Rt.alphaMap,wt.alphaMapTransform);if(Rt.bumpMap){if(wt.bumpMap.value=Rt.bumpMap,gt(Rt.bumpMap,wt.bumpMapTransform),wt.bumpScale.value=Rt.bumpScale,Rt.side===Ni)wt.bumpScale.value*=-1}if(Rt.normalMap){if(wt.normalMap.value=Rt.normalMap,gt(Rt.normalMap,wt.normalMapTransform),wt.normalScale.value.copy(Rt.normalScale),Rt.side===Ni)wt.normalScale.value.negate()}if(Rt.displacementMap)wt.displacementMap.value=Rt.displacementMap,gt(Rt.displacementMap,wt.displacementMapTransform),wt.displacementScale.value=Rt.displacementScale,wt.displacementBias.value=Rt.displacementBias;if(Rt.emissiveMap)wt.emissiveMap.value=Rt.emissiveMap,gt(Rt.emissiveMap,wt.emissiveMapTransform);if(Rt.specularMap)wt.specularMap.value=Rt.specularMap,gt(Rt.specularMap,wt.specularMapTransform);if(Rt.alphaTest>0)wt.alphaTest.value=Rt.alphaTest;let Ht=mt.get(Rt),{envMap:Ut,envMapRotation:Bt}=Ht;if(Ut){if(wt.envMap.value=Ut,Ps.copy(Bt),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1)Ps.y*=-1,Ps.z*=-1;wt.envMapRotation.value.setFromMatrix4(Eg.makeRotationFromEuler(Ps)),wt.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1,wt.reflectivity.value=Rt.reflectivity,wt.ior.value=Rt.ior,wt.refractionRatio.value=Rt.refractionRatio}if(Rt.lightMap)wt.lightMap.value=Rt.lightMap,wt.lightMapIntensity.value=Rt.lightMapIntensity,gt(Rt.lightMap,wt.lightMapTransform);if(Rt.aoMap)wt.aoMap.value=Rt.aoMap,wt.aoMapIntensity.value=Rt.aoMapIntensity,gt(Rt.aoMap,wt.aoMapTransform)}function yt(wt,Rt){if(wt.diffuse.value.copy(Rt.color),wt.opacity.value=Rt.opacity,Rt.map)wt.map.value=Rt.map,gt(Rt.map,wt.mapTransform)}function Mt(wt,Rt){wt.dashSize.value=Rt.dashSize,wt.totalSize.value=Rt.dashSize+Rt.gapSize,wt.scale.value=Rt.scale}function St(wt,Rt,Ht,Ut){if(wt.diffuse.value.copy(Rt.color),wt.opacity.value=Rt.opacity,wt.size.value=Rt.size*Ht,wt.scale.value=Ut*0.5,Rt.map)wt.map.value=Rt.map,gt(Rt.map,wt.uvTransform);if(Rt.alphaMap)wt.alphaMap.value=Rt.alphaMap,gt(Rt.alphaMap,wt.alphaMapTransform);if(Rt.alphaTest>0)wt.alphaTest.value=Rt.alphaTest}function bt(wt,Rt){if(wt.diffuse.value.copy(Rt.color),wt.opacity.value=Rt.opacity,wt.rotation.value=Rt.rotation,Rt.map)wt.map.value=Rt.map,gt(Rt.map,wt.mapTransform);if(Rt.alphaMap)wt.alphaMap.value=Rt.alphaMap,gt(Rt.alphaMap,wt.alphaMapTransform);if(Rt.alphaTest>0)wt.alphaTest.value=Rt.alphaTest}function Et(wt,Rt){wt.specular.value.copy(Rt.specular),wt.shininess.value=Math.max(Rt.shininess,0.0001)}function Tt(wt,Rt){if(Rt.gradientMap)wt.gradientMap.value=Rt.gradientMap}function At(wt,Rt){if(wt.metalness.value=Rt.metalness,Rt.metalnessMap)wt.metalnessMap.value=Rt.metalnessMap,gt(Rt.metalnessMap,wt.metalnessMapTransform);if(wt.roughness.value=Rt.roughness,Rt.roughnessMap)wt.roughnessMap.value=Rt.roughnessMap,gt(Rt.roughnessMap,wt.roughnessMapTransform);if(Rt.envMap)wt.envMapIntensity.value=Rt.envMapIntensity}function Ct(wt,Rt,Ht){if(wt.ior.value=Rt.ior,Rt.sheen>0){if(wt.sheenColor.value.copy(Rt.sheenColor).multiplyScalar(Rt.sheen),wt.sheenRoughness.value=Rt.sheenRoughness,Rt.sheenColorMap)wt.sheenColorMap.value=Rt.sheenColorMap,gt(Rt.sheenColorMap,wt.sheenColorMapTransform);if(Rt.sheenRoughnessMap)wt.sheenRoughnessMap.value=Rt.sheenRoughnessMap,gt(Rt.sheenRoughnessMap,wt.sheenRoughnessMapTransform)}if(Rt.clearcoat>0){if(wt.clearcoat.value=Rt.clearcoat,wt.clearcoatRoughness.value=Rt.clearcoatRoughness,Rt.clearcoatMap)wt.clearcoatMap.value=Rt.clearcoatMap,gt(Rt.clearcoatMap,wt.clearcoatMapTransform);if(Rt.clearcoatRoughnessMap)wt.clearcoatRoughnessMap.value=Rt.clearcoatRoughnessMap,gt(Rt.clearcoatRoughnessMap,wt.clearcoatRoughnessMapTransform);if(Rt.clearcoatNormalMap){if(wt.clearcoatNormalMap.value=Rt.clearcoatNormalMap,gt(Rt.clearcoatNormalMap,wt.clearcoatNormalMapTransform),wt.clearcoatNormalScale.value.copy(Rt.clearcoatNormalScale),Rt.side===Ni)wt.clearcoatNormalScale.value.negate()}}if(Rt.dispersion>0)wt.dispersion.value=Rt.dispersion;if(Rt.iridescence>0){if(wt.iridescence.value=Rt.iridescence,wt.iridescenceIOR.value=Rt.iridescenceIOR,wt.iridescenceThicknessMinimum.value=Rt.iridescenceThicknessRange[0],wt.iridescenceThicknessMaximum.value=Rt.iridescenceThicknessRange[1],Rt.iridescenceMap)wt.iridescenceMap.value=Rt.iridescenceMap,gt(Rt.iridescenceMap,wt.iridescenceMapTransform);if(Rt.iridescenceThicknessMap)wt.iridescenceThicknessMap.value=Rt.iridescenceThicknessMap,gt(Rt.iridescenceThicknessMap,wt.iridescenceThicknessMapTransform)}if(Rt.transmission>0){if(wt.transmission.value=Rt.transmission,wt.transmissionSamplerMap.value=Ht.texture,wt.transmissionSamplerSize.value.set(Ht.width,Ht.height),Rt.transmissionMap)wt.transmissionMap.value=Rt.transmissionMap,gt(Rt.transmissionMap,wt.transmissionMapTransform);if(wt.thickness.value=Rt.thickness,Rt.thicknessMap)wt.thicknessMap.value=Rt.thicknessMap,gt(Rt.thicknessMap,wt.thicknessMapTransform);wt.attenuationDistance.value=Rt.attenuationDistance,wt.attenuationColor.value.copy(Rt.attenuationColor)}if(Rt.anisotropy>0){if(wt.anisotropyVector.value.set(Rt.anisotropy*Math.cos(Rt.anisotropyRotation),Rt.anisotropy*Math.sin(Rt.anisotropyRotation)),Rt.anisotropyMap)wt.anisotropyMap.value=Rt.anisotropyMap,gt(Rt.anisotropyMap,wt.anisotropyMapTransform)}if(wt.specularIntensity.value=Rt.specularIntensity,wt.specularColor.value.copy(Rt.specularColor),Rt.specularColorMap)wt.specularColorMap.value=Rt.specularColorMap,gt(Rt.specularColorMap,wt.specularColorMapTransform);if(Rt.specularIntensityMap)wt.specularIntensityMap.value=Rt.specularIntensityMap,gt(Rt.specularIntensityMap,wt.specularIntensityMapTransform)}function Lt(wt,Rt){if(Rt.matcap)wt.matcap.value=Rt.matcap}function Dt(wt,Rt){let Ht=mt.get(Rt).light;wt.referencePosition.value.setFromMatrixPosition(Ht.matrixWorld),wt.nearDistance.value=Ht.shadow.camera.near,wt.farDistance.value=Ht.shadow.camera.far}return{refreshFogUniforms:_t,refreshMaterialUniforms:xt}}function Ag(ft,mt,gt,_t){let xt={},vt={},yt=[],Mt=ft.getParameter(ft.MAX_UNIFORM_BUFFER_BINDINGS);function St(Ht,Ut){let Bt=Ut.program;_t.uniformBlockBinding(Ht,Bt)}function bt(Ht,Ut){let Bt=xt[Ht.id];if(Bt===void 0)Lt(Ht),Bt=Et(Ht),xt[Ht.id]=Bt,Ht.addEventListener("dispose",wt);let Xt=Ut.program;_t.updateUBOMapping(Ht,Xt);let kt=mt.render.frame;if(vt[Ht.id]!==kt)At(Ht),vt[Ht.id]=kt}function Et(Ht){let Ut=Tt();Ht.__bindingPointIndex=Ut;let Bt=ft.createBuffer(),{__size:Xt,usage:kt}=Ht;return ft.bindBuffer(ft.UNIFORM_BUFFER,Bt),ft.bufferData(ft.UNIFORM_BUFFER,Xt,kt),ft.bindBuffer(ft.UNIFORM_BUFFER,null),ft.bindBufferBase(ft.UNIFORM_BUFFER,Ut,Bt),Bt}function Tt(){for(let Ht=0;Ht<Mt;Ht++)if(yt.indexOf(Ht)===-1)return yt.push(Ht),Ht;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function At(Ht){let Ut=xt[Ht.id],{uniforms:Bt,__cache:Xt}=Ht;ft.bindBuffer(ft.UNIFORM_BUFFER,Ut);for(let kt=0,Wt=Bt.length;kt<Wt;kt++){let Kt=Array.isArray(Bt[kt])?Bt[kt]:[Bt[kt]];for(let Ft=0,Nt=Kt.length;Ft<Nt;Ft++){let Gt=Kt[Ft];if(Ct(Gt,kt,Ft,Xt)===!0){let jt=Gt.__offset,nn=Array.isArray(Gt.value)?Gt.value:[Gt.value],Qt=0;for(let ln=0;ln<nn.length;ln++){let sn=nn[ln],un=Dt(sn);if(typeof sn==="number"||typeof sn==="boolean")Gt.__data[0]=sn,ft.bufferSubData(ft.UNIFORM_BUFFER,jt+Qt,Gt.__data);else if(sn.isMatrix3)Gt.__data[0]=sn.elements[0],Gt.__data[1]=sn.elements[1],Gt.__data[2]=sn.elements[2],Gt.__data[3]=0,Gt.__data[4]=sn.elements[3],Gt.__data[5]=sn.elements[4],Gt.__data[6]=sn.elements[5],Gt.__data[7]=0,Gt.__data[8]=sn.elements[6],Gt.__data[9]=sn.elements[7],Gt.__data[10]=sn.elements[8],Gt.__data[11]=0;else sn.toArray(Gt.__data,Qt),Qt+=un.storage/Float32Array.BYTES_PER_ELEMENT}ft.bufferSubData(ft.UNIFORM_BUFFER,jt,Gt.__data)}}}ft.bindBuffer(ft.UNIFORM_BUFFER,null)}function Ct(Ht,Ut,Bt,Xt){let kt=Ht.value,Wt=Ut+"_"+Bt;if(Xt[Wt]===void 0){if(typeof kt==="number"||typeof kt==="boolean")Xt[Wt]=kt;else Xt[Wt]=kt.clone();return!0}else{let Kt=Xt[Wt];if(typeof kt==="number"||typeof kt==="boolean"){if(Kt!==kt)return Xt[Wt]=kt,!0}else if(Kt.equals(kt)===!1)return Kt.copy(kt),!0}return!1}function Lt(Ht){let Ut=Ht.uniforms,Bt=0,Xt=16;for(let Wt=0,Kt=Ut.length;Wt<Kt;Wt++){let Ft=Array.isArray(Ut[Wt])?Ut[Wt]:[Ut[Wt]];for(let Nt=0,Gt=Ft.length;Nt<Gt;Nt++){let jt=Ft[Nt],nn=Array.isArray(jt.value)?jt.value:[jt.value];for(let Qt=0,ln=nn.length;Qt<ln;Qt++){let sn=nn[Qt],un=Dt(sn),tn=Bt%Xt,vn=tn%un.boundary,En=tn+vn;if(Bt+=vn,En!==0&&Xt-En<un.storage)Bt+=Xt-En;jt.__data=new Float32Array(un.storage/Float32Array.BYTES_PER_ELEMENT),jt.__offset=Bt,Bt+=un.storage}}}let kt=Bt%Xt;if(kt>0)Bt+=Xt-kt;return Ht.__size=Bt,Ht.__cache={},this}function Dt(Ht){let Ut={boundary:0,storage:0};if(typeof Ht==="number"||typeof Ht==="boolean")Ut.boundary=4,Ut.storage=4;else if(Ht.isVector2)Ut.boundary=8,Ut.storage=8;else if(Ht.isVector3||Ht.isColor)Ut.boundary=16,Ut.storage=12;else if(Ht.isVector4)Ut.boundary=16,Ut.storage=16;else if(Ht.isMatrix3)Ut.boundary=48,Ut.storage=48;else if(Ht.isMatrix4)Ut.boundary=64,Ut.storage=64;else if(Ht.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",Ht);return Ut}function wt(Ht){let Ut=Ht.target;Ut.removeEventListener("dispose",wt);let Bt=yt.indexOf(Ut.__bindingPointIndex);yt.splice(Bt,1),ft.deleteBuffer(xt[Ut.id]),delete xt[Ut.id],delete vt[Ut.id]}function Rt(){for(let Ht in xt)ft.deleteBuffer(xt[Ht]);yt=[],xt={},vt={}}return{bind:St,update:bt,dispose:Rt}}class dt{constructor(ft={}){let{canvas:mt=Kc(),context:gt=null,depth:_t=!0,stencil:xt=!1,alpha:vt=!1,antialias:yt=!1,premultipliedAlpha:Mt=!0,preserveDrawingBuffer:St=!1,powerPreference:bt="default",failIfMajorPerformanceCaveat:Et=!1,reversedDepthBuffer:Tt=!1}=ft;this.isWebGLRenderer=!0;let At;if(gt!==null){if(typeof WebGLRenderingContext<"u"&&gt instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");At=gt.getContextAttributes().alpha}else At=vt;let Ct=new Uint32Array(4),Lt=new Int32Array(4),Dt=null,wt=null,Rt=[],Ht=[];this.domElement=mt,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=os,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let Ut=this,Bt=!1;this._outputColorSpace=d;let Xt=0,kt=0,Wt=null,Kt=-1,Ft=null,Nt=new ni,Gt=new ni,jt=null,nn=new n(0),Qt=0,{width:ln,height:sn}=mt,un=1,tn=null,vn=null,En=new ni(0,0,ln,sn),Gn=new ni(0,0,ln,sn),jn=!1,mi=new Pr,ti=!1,an=!1,xn=new s,mn=new e,Ln=new ni,Wn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xn=!1;function yi(){return Wt===null?un:1}let zt=gt;function hi(Pt,qt){return mt.getContext(Pt,qt)}try{let Pt={alpha:!0,depth:_t,stencil:xt,antialias:yt,premultipliedAlpha:Mt,preserveDrawingBuffer:St,powerPreference:bt,failIfMajorPerformanceCaveat:Et};if("setAttribute"in mt)mt.setAttribute("data-engine",`three.js r${rc}`);if(mt.addEventListener("webglcontextlost",yn,!1),mt.addEventListener("webglcontextrestored",gn,!1),mt.addEventListener("webglcontextcreationerror",wn,!1),zt===null){if(zt=hi("webgl2",Pt),zt===null)if(hi("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(Pt){throw console.error("THREE.WebGLRenderer: "+Pt.message),Pt}let Yn,Vn,In,ui,Nn,Bn,bi,Mi,gi,Ot,It,Zt,rn,cn,en,An,pn,Pn,kn,fn,Sn,Dn,Un,bn;function $n(){if(Yn=new Wp(zt),Yn.init(),Dn=new Mg(zt,Yn),Vn=new Op(zt,Yn,ft,Dn),In=new vg(zt,Yn),Vn.reversedDepthBuffer&&Tt)In.buffers.depth.setReversed(!0);ui=new Yp(zt),Nn=new ag,Bn=new yg(zt,Yn,In,Nn,Vn,Dn,ui),bi=new zp(Ut),Mi=new Vp(Ut),gi=new Qu(zt),Un=new Np(zt,gi),Ot=new Xp(zt,gi,ui,Un),It=new Jp(zt,Ot,gi,ui),kn=new Zp(zt,Vn,Bn),An=new Bp(Nn),Zt=new rg(Ut,bi,Mi,Yn,Vn,Un,An),rn=new Tg(Ut,Nn),cn=new lg,en=new pg(Yn),Pn=new Up(Ut,bi,Mi,In,It,At,Mt),pn=new _g(Ut,It,Vn),bn=new Ag(zt,ui,Vn,In),fn=new Fp(zt,Yn,ui),Sn=new qp(zt,Yn,ui),ui.programs=Zt.programs,Ut.capabilities=Vn,Ut.extensions=Yn,Ut.properties=Nn,Ut.renderLists=cn,Ut.shadowMap=pn,Ut.state=In,Ut.info=ui}$n();let Vt=new Vh(Ut,zt);this.xr=Vt,this.getContext=function(){return zt},this.getContextAttributes=function(){return zt.getContextAttributes()},this.forceContextLoss=function(){let Pt=Yn.get("WEBGL_lose_context");if(Pt)Pt.loseContext()},this.forceContextRestore=function(){let Pt=Yn.get("WEBGL_lose_context");if(Pt)Pt.restoreContext()},this.getPixelRatio=function(){return un},this.setPixelRatio=function(Pt){if(Pt===void 0)return;un=Pt,this.setSize(ln,sn,!1)},this.getSize=function(Pt){return Pt.set(ln,sn)},this.setSize=function(Pt,qt,Jt=!0){if(Vt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(ln=Pt,sn=qt,mt.width=Math.floor(Pt*un),mt.height=Math.floor(qt*un),Jt===!0)mt.style.width=Pt+"px",mt.style.height=qt+"px";this.setViewport(0,0,Pt,qt)},this.getDrawingBufferSize=function(Pt){return Pt.set(ln*un,sn*un).floor()},this.setDrawingBufferSize=function(Pt,qt,Jt){ln=Pt,sn=qt,un=Jt,mt.width=Math.floor(Pt*Jt),mt.height=Math.floor(qt*Jt),this.setViewport(0,0,Pt,qt)},this.getCurrentViewport=function(Pt){return Pt.copy(Nt)},this.getViewport=function(Pt){return Pt.copy(En)},this.setViewport=function(Pt,qt,Jt,$t){if(Pt.isVector4)En.set(Pt.x,Pt.y,Pt.z,Pt.w);else En.set(Pt,qt,Jt,$t);In.viewport(Nt.copy(En).multiplyScalar(un).round())},this.getScissor=function(Pt){return Pt.copy(Gn)},this.setScissor=function(Pt,qt,Jt,$t){if(Pt.isVector4)Gn.set(Pt.x,Pt.y,Pt.z,Pt.w);else Gn.set(Pt,qt,Jt,$t);In.scissor(Gt.copy(Gn).multiplyScalar(un).round())},this.getScissorTest=function(){return jn},this.setScissorTest=function(Pt){In.setScissorTest(jn=Pt)},this.setOpaqueSort=function(Pt){tn=Pt},this.setTransparentSort=function(Pt){vn=Pt},this.getClearColor=function(Pt){return Pt.copy(Pn.getClearColor())},this.setClearColor=function(){Pn.setClearColor(...arguments)},this.getClearAlpha=function(){return Pn.getClearAlpha()},this.setClearAlpha=function(){Pn.setClearAlpha(...arguments)},this.clear=function(Pt=!0,qt=!0,Jt=!0){let $t=0;if(Pt){let Yt=!1;if(Wt!==null){let dn=Wt.texture.format;Yt=dn===So||dn===Mo||dn===yo}if(Yt){let dn=Wt.texture.type,Mn=dn===a||dn===sr||dn===Ar||dn===rr||dn===xo||dn===vo,Rn=Pn.getClearColor(),Tn=Pn.getClearAlpha(),{r:zn,g:Hn,b:Fn}=Rn;if(Mn)Ct[0]=zn,Ct[1]=Hn,Ct[2]=Fn,Ct[3]=Tn,zt.clearBufferuiv(zt.COLOR,0,Ct);else Lt[0]=zn,Lt[1]=Hn,Lt[2]=Fn,Lt[3]=Tn,zt.clearBufferiv(zt.COLOR,0,Lt)}else $t|=zt.COLOR_BUFFER_BIT}if(qt)$t|=zt.DEPTH_BUFFER_BIT;if(Jt)$t|=zt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);zt.clear($t)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){mt.removeEventListener("webglcontextlost",yn,!1),mt.removeEventListener("webglcontextrestored",gn,!1),mt.removeEventListener("webglcontextcreationerror",wn,!1),Pn.dispose(),cn.dispose(),en.dispose(),Nn.dispose(),bi.dispose(),Mi.dispose(),It.dispose(),Un.dispose(),bn.dispose(),Zt.dispose(),Vt.dispose(),Vt.removeEventListener("sessionstart",qi),Vt.removeEventListener("sessionend",Yi),vs.stop()};function yn(Pt){Pt.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),Bt=!0}function gn(){console.log("THREE.WebGLRenderer: Context Restored."),Bt=!1;let Pt=ui.autoReset,qt=pn.enabled,Jt=pn.autoUpdate,$t=pn.needsUpdate,Yt=pn.type;$n(),ui.autoReset=Pt,pn.enabled=qt,pn.autoUpdate=Jt,pn.needsUpdate=$t,pn.type=Yt}function wn(Pt){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",Pt.statusMessage)}function hn(Pt){let qt=Pt.target;qt.removeEventListener("dispose",hn),on(qt)}function on(Pt){Cn(Pt),Nn.remove(Pt)}function Cn(Pt){let qt=Nn.get(Pt).programs;if(qt!==void 0){if(qt.forEach(function(Jt){Zt.releaseProgram(Jt)}),Pt.isShaderMaterial)Zt.releaseShaderCache(Pt)}}this.renderBufferDirect=function(Pt,qt,Jt,$t,Yt,dn){if(qt===null)qt=Wn;let Mn=Yt.isMesh&&Yt.matrixWorld.determinant()<0,Rn=Wh(Pt,qt,Jt,$t,Yt);In.setMaterial($t,Mn);let Tn=Jt.index,zn=1;if($t.wireframe===!0){if(Tn=Ot.getWireframeAttribute(Jt),Tn===void 0)return;zn=2}let Hn=Jt.drawRange,Fn=Jt.attributes.position,Qn=Hn.start*zn,ri=(Hn.start+Hn.count)*zn;if(dn!==null)Qn=Math.max(Qn,dn.start*zn),ri=Math.min(ri,(dn.start+dn.count)*zn);if(Tn!==null)Qn=Math.max(Qn,0),ri=Math.min(ri,Tn.count);else if(Fn!==void 0&&Fn!==null)Qn=Math.max(Qn,0),ri=Math.min(ri,Fn.count);let pi=ri-Qn;if(pi<0||pi===1/0)return;Un.setup(Yt,$t,Rn,Jt,Tn);let ci,oi=fn;if(Tn!==null)ci=gi.get(Tn),oi=Sn,oi.setIndex(ci);if(Yt.isMesh)if($t.wireframe===!0)In.setLineWidth($t.wireframeLinewidth*yi()),oi.setMode(zt.LINES);else oi.setMode(zt.TRIANGLES);else if(Yt.isLine){let On=$t.linewidth;if(On===void 0)On=1;if(In.setLineWidth(On*yi()),Yt.isLineSegments)oi.setMode(zt.LINES);else if(Yt.isLineLoop)oi.setMode(zt.LINE_LOOP);else oi.setMode(zt.LINE_STRIP)}else if(Yt.isPoints)oi.setMode(zt.POINTS);else if(Yt.isSprite)oi.setMode(zt.TRIANGLES);if(Yt.isBatchedMesh)if(Yt._multiDrawInstances!==null)er("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),oi.renderMultiDrawInstances(Yt._multiDrawStarts,Yt._multiDrawCounts,Yt._multiDrawCount,Yt._multiDrawInstances);else if(!Yn.get("WEBGL_multi_draw")){let{_multiDrawStarts:On,_multiDrawCounts:di,_multiDrawCount:ei}=Yt,Ii=Tn?gi.get(Tn).bytesPerElement:1,Us=Nn.get($t).currentProgram.getUniforms();for(let Pi=0;Pi<ei;Pi++)Us.setValue(zt,"_gl_DrawID",Pi),oi.render(On[Pi]/Ii,di[Pi])}else oi.renderMultiDraw(Yt._multiDrawStarts,Yt._multiDrawCounts,Yt._multiDrawCount);else if(Yt.isInstancedMesh)oi.renderInstances(Qn,pi,Yt.count);else if(Jt.isInstancedBufferGeometry){let On=Jt._maxInstanceCount!==void 0?Jt._maxInstanceCount:1/0,di=Math.min(Jt.instanceCount,On);oi.renderInstances(Qn,pi,di)}else oi.render(Qn,pi)};function qn(Pt,qt,Jt){if(Pt.transparent===!0&&Pt.side===w&&Pt.forceSinglePass===!1)Pt.side=Ni,Pt.needsUpdate=!0,Nr(Pt,qt,Jt),Pt.side=K,Pt.needsUpdate=!0,Nr(Pt,qt,Jt),Pt.side=w;else Nr(Pt,qt,Jt)}this.compile=function(Pt,qt,Jt=null){if(Jt===null)Jt=Pt;if(wt=en.get(Jt),wt.init(qt),Ht.push(wt),Jt.traverseVisible(function(Yt){if(Yt.isLight&&Yt.layers.test(qt.layers)){if(wt.pushLight(Yt),Yt.castShadow)wt.pushShadow(Yt)}}),Pt!==Jt)Pt.traverseVisible(function(Yt){if(Yt.isLight&&Yt.layers.test(qt.layers)){if(wt.pushLight(Yt),Yt.castShadow)wt.pushShadow(Yt)}});wt.setupLights();let $t=new Set;return Pt.traverse(function(Yt){if(!(Yt.isMesh||Yt.isPoints||Yt.isLine||Yt.isSprite))return;let dn=Yt.material;if(dn)if(Array.isArray(dn))for(let Mn=0;Mn<dn.length;Mn++){let Rn=dn[Mn];qn(Rn,Jt,Yt),$t.add(Rn)}else qn(dn,Jt,Yt),$t.add(dn)}),wt=Ht.pop(),$t},this.compileAsync=function(Pt,qt,Jt=null){let $t=this.compile(Pt,qt,Jt);return new Promise((Yt)=>{function dn(){if($t.forEach(function(Mn){if(Nn.get(Mn).currentProgram.isReady())$t.delete(Mn)}),$t.size===0){Yt(Pt);return}setTimeout(dn,10)}if(Yn.get("KHR_parallel_shader_compile")!==null)dn();else setTimeout(dn,10)})};let ai=null;function si(Pt){if(ai)ai(Pt)}function qi(){vs.stop()}function Yi(){vs.start()}let vs=new Lh;if(vs.setAnimationLoop(si),typeof self<"u")vs.setContext(self);this.setAnimationLoop=function(Pt){ai=Pt,Vt.setAnimationLoop(Pt),Pt===null?vs.stop():vs.start()},Vt.addEventListener("sessionstart",qi),Vt.addEventListener("sessionend",Yi),this.render=function(Pt,qt){if(qt!==void 0&&qt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Bt===!0)return;if(Pt.matrixWorldAutoUpdate===!0)Pt.updateMatrixWorld();if(qt.parent===null&&qt.matrixWorldAutoUpdate===!0)qt.updateMatrixWorld();if(Vt.enabled===!0&&Vt.isPresenting===!0){if(Vt.cameraAutoUpdate===!0)Vt.updateCamera(qt);qt=Vt.getCamera()}if(Pt.isScene===!0)Pt.onBeforeRender(Ut,Pt,qt,Wt);if(wt=en.get(Pt,Ht.length),wt.init(qt),Ht.push(wt),xn.multiplyMatrices(qt.projectionMatrix,qt.matrixWorldInverse),mi.setFromProjectionMatrix(xn,ko,qt.reversedDepth),an=this.localClippingEnabled,ti=An.init(this.clippingPlanes,an),Dt=cn.get(Pt,Rt.length),Dt.init(),Rt.push(Dt),Vt.enabled===!0&&Vt.isPresenting===!0){let dn=Ut.xr.getDepthSensingMesh();if(dn!==null)Da(dn,qt,-1/0,Ut.sortObjects)}if(Da(Pt,qt,0,Ut.sortObjects),Dt.finish(),Ut.sortObjects===!0)Dt.sort(tn,vn);if(Xn=Vt.enabled===!1||Vt.isPresenting===!1||Vt.hasDepthSensing()===!1,Xn)Pn.addToRenderList(Dt,Pt);if(this.info.render.frame++,ti===!0)An.beginShadows();let Jt=wt.state.shadowsArray;if(pn.render(Jt,Pt,qt),ti===!0)An.endShadows();if(this.info.autoReset===!0)this.info.reset();let $t=Dt.opaque,Yt=Dt.transmissive;if(wt.setupLights(),qt.isArrayCamera){let dn=qt.cameras;if(Yt.length>0)for(let Mn=0,Rn=dn.length;Mn<Rn;Mn++){let Tn=dn[Mn];ml($t,Yt,Pt,Tn)}if(Xn)Pn.render(Pt);for(let Mn=0,Rn=dn.length;Mn<Rn;Mn++){let Tn=dn[Mn];pl(Dt,Pt,Tn,Tn.viewport)}}else{if(Yt.length>0)ml($t,Yt,Pt,qt);if(Xn)Pn.render(Pt);pl(Dt,Pt,qt)}if(Wt!==null&&kt===0)Bn.updateMultisampleRenderTarget(Wt),Bn.updateRenderTargetMipmap(Wt);if(Pt.isScene===!0)Pt.onAfterRender(Ut,Pt,qt);if(Un.resetDefaultState(),Kt=-1,Ft=null,Ht.pop(),Ht.length>0){if(wt=Ht[Ht.length-1],ti===!0)An.setGlobalState(Ut.clippingPlanes,wt.state.camera)}else wt=null;if(Rt.pop(),Rt.length>0)Dt=Rt[Rt.length-1];else Dt=null};function Da(Pt,qt,Jt,$t){if(Pt.visible===!1)return;if(Pt.layers.test(qt.layers)){if(Pt.isGroup)Jt=Pt.renderOrder;else if(Pt.isLOD){if(Pt.autoUpdate===!0)Pt.update(qt)}else if(Pt.isLight){if(wt.pushLight(Pt),Pt.castShadow)wt.pushShadow(Pt)}else if(Pt.isSprite){if(!Pt.frustumCulled||mi.intersectsSprite(Pt)){if($t)Ln.setFromMatrixPosition(Pt.matrixWorld).applyMatrix4(xn);let Mn=It.update(Pt),Rn=Pt.material;if(Rn.visible)Dt.push(Pt,Mn,Rn,Jt,Ln.z,null)}}else if(Pt.isMesh||Pt.isLine||Pt.isPoints){if(!Pt.frustumCulled||mi.intersectsObject(Pt)){let Mn=It.update(Pt),Rn=Pt.material;if($t){if(Pt.boundingSphere!==void 0){if(Pt.boundingSphere===null)Pt.computeBoundingSphere();Ln.copy(Pt.boundingSphere.center)}else{if(Mn.boundingSphere===null)Mn.computeBoundingSphere();Ln.copy(Mn.boundingSphere.center)}Ln.applyMatrix4(Pt.matrixWorld).applyMatrix4(xn)}if(Array.isArray(Rn)){let Tn=Mn.groups;for(let zn=0,Hn=Tn.length;zn<Hn;zn++){let Fn=Tn[zn],Qn=Rn[Fn.materialIndex];if(Qn&&Qn.visible)Dt.push(Pt,Mn,Qn,Jt,Ln.z,Fn)}}else if(Rn.visible)Dt.push(Pt,Mn,Rn,Jt,Ln.z,null)}}}let dn=Pt.children;for(let Mn=0,Rn=dn.length;Mn<Rn;Mn++)Da(dn[Mn],qt,Jt,$t)}function pl(Pt,qt,Jt,$t){let{opaque:Yt,transmissive:dn,transparent:Mn}=Pt;if(wt.setupLightsView(Jt),ti===!0)An.setGlobalState(Ut.clippingPlanes,Jt);if($t)In.viewport(Nt.copy($t));if(Yt.length>0)Ur(Yt,qt,Jt);if(dn.length>0)Ur(dn,qt,Jt);if(Mn.length>0)Ur(Mn,qt,Jt);In.buffers.depth.setTest(!0),In.buffers.depth.setMask(!0),In.buffers.color.setMask(!0),In.setPolygonOffset(!1)}function ml(Pt,qt,Jt,$t){if((Jt.isScene===!0?Jt.overrideMaterial:null)!==null)return;if(wt.state.transmissionRenderTarget[$t.id]===void 0)wt.state.transmissionRenderTarget[$t.id]=new ls(1,1,{generateMipmaps:!0,type:Yn.has("EXT_color_buffer_half_float")||Yn.has("EXT_color_buffer_float")?S:a,minFilter:B,samples:4,stencilBuffer:xt,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:o.workingColorSpace});let dn=wt.state.transmissionRenderTarget[$t.id],Mn=$t.viewport||Nt;dn.setSize(Mn.z*Ut.transmissionResolutionScale,Mn.w*Ut.transmissionResolutionScale);let Rn=Ut.getRenderTarget(),Tn=Ut.getActiveCubeFace(),zn=Ut.getActiveMipmapLevel();if(Ut.setRenderTarget(dn),Ut.getClearColor(nn),Qt=Ut.getClearAlpha(),Qt<1)Ut.setClearColor(16777215,0.5);if(Ut.clear(),Xn)Pn.render(Jt);let Hn=Ut.toneMapping;Ut.toneMapping=os;let Fn=$t.viewport;if($t.viewport!==void 0)$t.viewport=void 0;if(wt.setupLightsView($t),ti===!0)An.setGlobalState(Ut.clippingPlanes,$t);if(Ur(Pt,Jt,$t),Bn.updateMultisampleRenderTarget(dn),Bn.updateRenderTargetMipmap(dn),Yn.has("WEBGL_multisampled_render_to_texture")===!1){let Qn=!1;for(let ri=0,pi=qt.length;ri<pi;ri++){let ci=qt[ri],{object:oi,geometry:On,material:di,group:ei}=ci;if(di.side===w&&oi.layers.test($t.layers)){let Ii=di.side;di.side=Ni,di.needsUpdate=!0,gl(oi,Jt,$t,On,di,ei),di.side=Ii,di.needsUpdate=!0,Qn=!0}}if(Qn===!0)Bn.updateMultisampleRenderTarget(dn),Bn.updateRenderTargetMipmap(dn)}if(Ut.setRenderTarget(Rn,Tn,zn),Ut.setClearColor(nn,Qt),Fn!==void 0)$t.viewport=Fn;Ut.toneMapping=Hn}function Ur(Pt,qt,Jt){let $t=qt.isScene===!0?qt.overrideMaterial:null;for(let Yt=0,dn=Pt.length;Yt<dn;Yt++){let Mn=Pt[Yt],{object:Rn,geometry:Tn,group:zn,material:Hn}=Mn;if(Hn.allowOverride===!0&&$t!==null)Hn=$t;if(Rn.layers.test(Jt.layers))gl(Rn,qt,Jt,Tn,Hn,zn)}}function gl(Pt,qt,Jt,$t,Yt,dn){if(Pt.onBeforeRender(Ut,qt,Jt,$t,Yt,dn),Pt.modelViewMatrix.multiplyMatrices(Jt.matrixWorldInverse,Pt.matrixWorld),Pt.normalMatrix.getNormalMatrix(Pt.modelViewMatrix),Yt.onBeforeRender(Ut,qt,Jt,$t,Pt,dn),Yt.transparent===!0&&Yt.side===w&&Yt.forceSinglePass===!1)Yt.side=Ni,Yt.needsUpdate=!0,Ut.renderBufferDirect(Jt,qt,$t,Yt,Pt,dn),Yt.side=K,Yt.needsUpdate=!0,Ut.renderBufferDirect(Jt,qt,$t,Yt,Pt,dn),Yt.side=w;else Ut.renderBufferDirect(Jt,qt,$t,Yt,Pt,dn);Pt.onAfterRender(Ut,qt,Jt,$t,Yt,dn)}function Nr(Pt,qt,Jt){if(qt.isScene!==!0)qt=Wn;let $t=Nn.get(Pt),Yt=wt.state.lights,dn=wt.state.shadowsArray,Mn=Yt.state.version,Rn=Zt.getParameters(Pt,Yt.state,dn,qt,Jt),Tn=Zt.getProgramCacheKey(Rn),zn=$t.programs;if($t.environment=Pt.isMeshStandardMaterial?qt.environment:null,$t.fog=qt.fog,$t.envMap=(Pt.isMeshStandardMaterial?Mi:bi).get(Pt.envMap||$t.environment),$t.envMapRotation=$t.environment!==null&&Pt.envMap===null?qt.environmentRotation:Pt.envMapRotation,zn===void 0)Pt.addEventListener("dispose",hn),zn=new Map,$t.programs=zn;let Hn=zn.get(Tn);if(Hn!==void 0){if($t.currentProgram===Hn&&$t.lightsStateVersion===Mn)return xl(Pt,Rn),Hn}else Rn.uniforms=Zt.getUniforms(Pt),Pt.onBeforeCompile(Rn,Ut),Hn=Zt.acquireProgram(Rn,Tn),zn.set(Tn,Hn),$t.uniforms=Rn.uniforms;let Fn=$t.uniforms;if(!Pt.isShaderMaterial&&!Pt.isRawShaderMaterial||Pt.clipping===!0)Fn.clippingPlanes=An.uniform;if(xl(Pt,Rn),$t.needsLights=qh(Pt),$t.lightsStateVersion=Mn,$t.needsLights)Fn.ambientLightColor.value=Yt.state.ambient,Fn.lightProbe.value=Yt.state.probe,Fn.directionalLights.value=Yt.state.directional,Fn.directionalLightShadows.value=Yt.state.directionalShadow,Fn.spotLights.value=Yt.state.spot,Fn.spotLightShadows.value=Yt.state.spotShadow,Fn.rectAreaLights.value=Yt.state.rectArea,Fn.ltc_1.value=Yt.state.rectAreaLTC1,Fn.ltc_2.value=Yt.state.rectAreaLTC2,Fn.pointLights.value=Yt.state.point,Fn.pointLightShadows.value=Yt.state.pointShadow,Fn.hemisphereLights.value=Yt.state.hemi,Fn.directionalShadowMap.value=Yt.state.directionalShadowMap,Fn.directionalShadowMatrix.value=Yt.state.directionalShadowMatrix,Fn.spotShadowMap.value=Yt.state.spotShadowMap,Fn.spotLightMatrix.value=Yt.state.spotLightMatrix,Fn.spotLightMap.value=Yt.state.spotLightMap,Fn.pointShadowMap.value=Yt.state.pointShadowMap,Fn.pointShadowMatrix.value=Yt.state.pointShadowMatrix;return $t.currentProgram=Hn,$t.uniformsList=null,Hn}function _l(Pt){if(Pt.uniformsList===null){let qt=Pt.currentProgram.getUniforms();Pt.uniformsList=Dr.seqWithValue(qt.seq,Pt.uniforms)}return Pt.uniformsList}function xl(Pt,qt){let Jt=Nn.get(Pt);Jt.outputColorSpace=qt.outputColorSpace,Jt.batching=qt.batching,Jt.batchingColor=qt.batchingColor,Jt.instancing=qt.instancing,Jt.instancingColor=qt.instancingColor,Jt.instancingMorph=qt.instancingMorph,Jt.skinning=qt.skinning,Jt.morphTargets=qt.morphTargets,Jt.morphNormals=qt.morphNormals,Jt.morphColors=qt.morphColors,Jt.morphTargetsCount=qt.morphTargetsCount,Jt.numClippingPlanes=qt.numClippingPlanes,Jt.numIntersection=qt.numClipIntersection,Jt.vertexAlphas=qt.vertexAlphas,Jt.vertexTangents=qt.vertexTangents,Jt.toneMapping=qt.toneMapping}function Wh(Pt,qt,Jt,$t,Yt){if(qt.isScene!==!0)qt=Wn;Bn.resetTextureUnits();let dn=qt.fog,Mn=$t.isMeshStandardMaterial?qt.environment:null,Rn=Wt===null?Ut.outputColorSpace:Wt.isXRRenderTarget===!0?Wt.texture.colorSpace:E,Tn=($t.isMeshStandardMaterial?Mi:bi).get($t.envMap||Mn),zn=$t.vertexColors===!0&&!!Jt.attributes.color&&Jt.attributes.color.itemSize===4,Hn=!!Jt.attributes.tangent&&(!!$t.normalMap||$t.anisotropy>0),Fn=!!Jt.morphAttributes.position,Qn=!!Jt.morphAttributes.normal,ri=!!Jt.morphAttributes.color,pi=os;if($t.toneMapped){if(Wt===null||Wt.isXRRenderTarget===!0)pi=Ut.toneMapping}let ci=Jt.morphAttributes.position||Jt.morphAttributes.normal||Jt.morphAttributes.color,oi=ci!==void 0?ci.length:0,On=Nn.get($t),di=wt.state.lights;if(ti===!0){if(an===!0||Pt!==Ft){let wi=Pt===Ft&&$t.id===Kt;An.setState($t,Pt,wi)}}let ei=!1;if($t.version===On.__version){if(On.needsLights&&On.lightsStateVersion!==di.state.version)ei=!0;else if(On.outputColorSpace!==Rn)ei=!0;else if(Yt.isBatchedMesh&&On.batching===!1)ei=!0;else if(!Yt.isBatchedMesh&&On.batching===!0)ei=!0;else if(Yt.isBatchedMesh&&On.batchingColor===!0&&Yt.colorTexture===null)ei=!0;else if(Yt.isBatchedMesh&&On.batchingColor===!1&&Yt.colorTexture!==null)ei=!0;else if(Yt.isInstancedMesh&&On.instancing===!1)ei=!0;else if(!Yt.isInstancedMesh&&On.instancing===!0)ei=!0;else if(Yt.isSkinnedMesh&&On.skinning===!1)ei=!0;else if(!Yt.isSkinnedMesh&&On.skinning===!0)ei=!0;else if(Yt.isInstancedMesh&&On.instancingColor===!0&&Yt.instanceColor===null)ei=!0;else if(Yt.isInstancedMesh&&On.instancingColor===!1&&Yt.instanceColor!==null)ei=!0;else if(Yt.isInstancedMesh&&On.instancingMorph===!0&&Yt.morphTexture===null)ei=!0;else if(Yt.isInstancedMesh&&On.instancingMorph===!1&&Yt.morphTexture!==null)ei=!0;else if(On.envMap!==Tn)ei=!0;else if($t.fog===!0&&On.fog!==dn)ei=!0;else if(On.numClippingPlanes!==void 0&&(On.numClippingPlanes!==An.numPlanes||On.numIntersection!==An.numIntersection))ei=!0;else if(On.vertexAlphas!==zn)ei=!0;else if(On.vertexTangents!==Hn)ei=!0;else if(On.morphTargets!==Fn)ei=!0;else if(On.morphNormals!==Qn)ei=!0;else if(On.morphColors!==ri)ei=!0;else if(On.toneMapping!==pi)ei=!0;else if(On.morphTargetsCount!==oi)ei=!0}else ei=!0,On.__version=$t.version;let Ii=On.currentProgram;if(ei===!0)Ii=Nr($t,qt,Yt);let Us=!1,Pi=!1,cr=!1,fi=Ii.getUniforms(),Oi=On.uniforms;if(In.useProgram(Ii.program))Us=!0,Pi=!0,cr=!0;if($t.id!==Kt)Kt=$t.id,Pi=!0;if(Us||Ft!==Pt){if(In.buffers.depth.getReversed()&&Pt.reversedDepth!==!0)Pt._reversedDepth=!0,Pt.updateProjectionMatrix();fi.setValue(zt,"projectionMatrix",Pt.projectionMatrix),fi.setValue(zt,"viewMatrix",Pt.matrixWorldInverse);let Ci=fi.map.cameraPosition;if(Ci!==void 0)Ci.setValue(zt,mn.setFromMatrixPosition(Pt.matrixWorld));if(Vn.logarithmicDepthBuffer)fi.setValue(zt,"logDepthBufFC",2/(Math.log(Pt.far+1)/Math.LN2));if($t.isMeshPhongMaterial||$t.isMeshToonMaterial||$t.isMeshLambertMaterial||$t.isMeshBasicMaterial||$t.isMeshStandardMaterial||$t.isShaderMaterial)fi.setValue(zt,"isOrthographic",Pt.isOrthographicCamera===!0);if(Ft!==Pt)Ft=Pt,Pi=!0,cr=!0}if(Yt.isSkinnedMesh){fi.setOptional(zt,Yt,"bindMatrix"),fi.setOptional(zt,Yt,"bindMatrixInverse");let wi=Yt.skeleton;if(wi){if(wi.boneTexture===null)wi.computeBoneTexture();fi.setValue(zt,"boneTexture",wi.boneTexture,Bn)}}if(Yt.isBatchedMesh){if(fi.setOptional(zt,Yt,"batchingTexture"),fi.setValue(zt,"batchingTexture",Yt._matricesTexture,Bn),fi.setOptional(zt,Yt,"batchingIdTexture"),fi.setValue(zt,"batchingIdTexture",Yt._indirectTexture,Bn),fi.setOptional(zt,Yt,"batchingColorTexture"),Yt._colorsTexture!==null)fi.setValue(zt,"batchingColorTexture",Yt._colorsTexture,Bn)}let Bi=Jt.morphAttributes;if(Bi.position!==void 0||Bi.normal!==void 0||Bi.color!==void 0)kn.update(Yt,Jt,Ii);if(Pi||On.receiveShadow!==Yt.receiveShadow)On.receiveShadow=Yt.receiveShadow,fi.setValue(zt,"receiveShadow",Yt.receiveShadow);if($t.isMeshGouraudMaterial&&$t.envMap!==null)Oi.envMap.value=Tn,Oi.flipEnvMap.value=Tn.isCubeTexture&&Tn.isRenderTargetTexture===!1?-1:1;if($t.isMeshStandardMaterial&&$t.envMap===null&&qt.environment!==null)Oi.envMapIntensity.value=qt.environmentIntensity;if(Pi){if(fi.setValue(zt,"toneMappingExposure",Ut.toneMappingExposure),On.needsLights)Xh(Oi,cr);if(dn&&$t.fog===!0)rn.refreshFogUniforms(Oi,dn);rn.refreshMaterialUniforms(Oi,$t,un,sn,wt.state.transmissionRenderTarget[Pt.id]),Dr.upload(zt,_l(On),Oi,Bn)}if($t.isShaderMaterial&&$t.uniformsNeedUpdate===!0)Dr.upload(zt,_l(On),Oi,Bn),$t.uniformsNeedUpdate=!1;if($t.isSpriteMaterial)fi.setValue(zt,"center",Yt.center);if(fi.setValue(zt,"modelViewMatrix",Yt.modelViewMatrix),fi.setValue(zt,"normalMatrix",Yt.normalMatrix),fi.setValue(zt,"modelMatrix",Yt.matrixWorld),$t.isShaderMaterial||$t.isRawShaderMaterial){let wi=$t.uniformsGroups;for(let Ci=0,Ua=wi.length;Ci<Ua;Ci++){let ys=wi[Ci];bn.update(ys,Ii),bn.bind(ys,Ii)}}return Ii}function Xh(Pt,qt){Pt.ambientLightColor.needsUpdate=qt,Pt.lightProbe.needsUpdate=qt,Pt.directionalLights.needsUpdate=qt,Pt.directionalLightShadows.needsUpdate=qt,Pt.pointLights.needsUpdate=qt,Pt.pointLightShadows.needsUpdate=qt,Pt.spotLights.needsUpdate=qt,Pt.spotLightShadows.needsUpdate=qt,Pt.rectAreaLights.needsUpdate=qt,Pt.hemisphereLights.needsUpdate=qt}function qh(Pt){return Pt.isMeshLambertMaterial||Pt.isMeshToonMaterial||Pt.isMeshPhongMaterial||Pt.isMeshStandardMaterial||Pt.isShadowMaterial||Pt.isShaderMaterial&&Pt.lights===!0}this.getActiveCubeFace=function(){return Xt},this.getActiveMipmapLevel=function(){return kt},this.getRenderTarget=function(){return Wt},this.setRenderTargetTextures=function(Pt,qt,Jt){let $t=Nn.get(Pt);if($t.__autoAllocateDepthBuffer=Pt.resolveDepthBuffer===!1,$t.__autoAllocateDepthBuffer===!1)$t.__useRenderToTexture=!1;Nn.get(Pt.texture).__webglTexture=qt,Nn.get(Pt.depthTexture).__webglTexture=$t.__autoAllocateDepthBuffer?void 0:Jt,$t.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(Pt,qt){let Jt=Nn.get(Pt);Jt.__webglFramebuffer=qt,Jt.__useDefaultFramebuffer=qt===void 0};let Yh=zt.createFramebuffer();this.setRenderTarget=function(Pt,qt=0,Jt=0){Wt=Pt,Xt=qt,kt=Jt;let $t=!0,Yt=null,dn=!1,Mn=!1;if(Pt){let Tn=Nn.get(Pt);if(Tn.__useDefaultFramebuffer!==void 0)In.bindFramebuffer(zt.FRAMEBUFFER,null),$t=!1;else if(Tn.__webglFramebuffer===void 0)Bn.setupRenderTarget(Pt);else if(Tn.__hasExternalTextures)Bn.rebindTextures(Pt,Nn.get(Pt.texture).__webglTexture,Nn.get(Pt.depthTexture).__webglTexture);else if(Pt.depthBuffer){let Fn=Pt.depthTexture;if(Tn.__boundDepthTexture!==Fn){if(Fn!==null&&Nn.has(Fn)&&(Pt.width!==Fn.image.width||Pt.height!==Fn.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Bn.setupDepthRenderbuffer(Pt)}}let zn=Pt.texture;if(zn.isData3DTexture||zn.isDataArrayTexture||zn.isCompressedArrayTexture)Mn=!0;let Hn=Nn.get(Pt).__webglFramebuffer;if(Pt.isWebGLCubeRenderTarget){if(Array.isArray(Hn[qt]))Yt=Hn[qt][Jt];else Yt=Hn[qt];dn=!0}else if(Pt.samples>0&&Bn.useMultisampledRTT(Pt)===!1)Yt=Nn.get(Pt).__webglMultisampledFramebuffer;else if(Array.isArray(Hn))Yt=Hn[Jt];else Yt=Hn;Nt.copy(Pt.viewport),Gt.copy(Pt.scissor),jt=Pt.scissorTest}else Nt.copy(En).multiplyScalar(un).floor(),Gt.copy(Gn).multiplyScalar(un).floor(),jt=jn;if(Jt!==0)Yt=Yh;if(In.bindFramebuffer(zt.FRAMEBUFFER,Yt)&&$t)In.drawBuffers(Pt,Yt);if(In.viewport(Nt),In.scissor(Gt),In.setScissorTest(jt),dn){let Tn=Nn.get(Pt.texture);zt.framebufferTexture2D(zt.FRAMEBUFFER,zt.COLOR_ATTACHMENT0,zt.TEXTURE_CUBE_MAP_POSITIVE_X+qt,Tn.__webglTexture,Jt)}else if(Mn){let Tn=qt;for(let zn=0;zn<Pt.textures.length;zn++){let Hn=Nn.get(Pt.textures[zn]);zt.framebufferTextureLayer(zt.FRAMEBUFFER,zt.COLOR_ATTACHMENT0+zn,Hn.__webglTexture,Jt,Tn)}}else if(Pt!==null&&Jt!==0){let Tn=Nn.get(Pt.texture);zt.framebufferTexture2D(zt.FRAMEBUFFER,zt.COLOR_ATTACHMENT0,zt.TEXTURE_2D,Tn.__webglTexture,Jt)}Kt=-1},this.readRenderTargetPixels=function(Pt,qt,Jt,$t,Yt,dn,Mn,Rn=0){if(!(Pt&&Pt.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tn=Nn.get(Pt).__webglFramebuffer;if(Pt.isWebGLCubeRenderTarget&&Mn!==void 0)Tn=Tn[Mn];if(Tn){In.bindFramebuffer(zt.FRAMEBUFFER,Tn);try{let zn=Pt.textures[Rn],{format:Hn,type:Fn}=zn;if(!Vn.textureFormatReadable(Hn)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vn.textureTypeReadable(Fn)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(qt>=0&&qt<=Pt.width-$t&&(Jt>=0&&Jt<=Pt.height-Yt)){if(Pt.textures.length>1)zt.readBuffer(zt.COLOR_ATTACHMENT0+Rn);zt.readPixels(qt,Jt,$t,Yt,Dn.convert(Hn),Dn.convert(Fn),dn)}}finally{let zn=Wt!==null?Nn.get(Wt).__webglFramebuffer:null;In.bindFramebuffer(zt.FRAMEBUFFER,zn)}}},this.readRenderTargetPixelsAsync=async function(Pt,qt,Jt,$t,Yt,dn,Mn,Rn=0){if(!(Pt&&Pt.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tn=Nn.get(Pt).__webglFramebuffer;if(Pt.isWebGLCubeRenderTarget&&Mn!==void 0)Tn=Tn[Mn];if(Tn)if(qt>=0&&qt<=Pt.width-$t&&(Jt>=0&&Jt<=Pt.height-Yt)){In.bindFramebuffer(zt.FRAMEBUFFER,Tn);let zn=Pt.textures[Rn],{format:Hn,type:Fn}=zn;if(!Vn.textureFormatReadable(Hn))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vn.textureTypeReadable(Fn))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qn=zt.createBuffer();if(zt.bindBuffer(zt.PIXEL_PACK_BUFFER,Qn),zt.bufferData(zt.PIXEL_PACK_BUFFER,dn.byteLength,zt.STREAM_READ),Pt.textures.length>1)zt.readBuffer(zt.COLOR_ATTACHMENT0+Rn);zt.readPixels(qt,Jt,$t,Yt,Dn.convert(Hn),Dn.convert(Fn),0);let ri=Wt!==null?Nn.get(Wt).__webglFramebuffer:null;In.bindFramebuffer(zt.FRAMEBUFFER,ri);let pi=zt.fenceSync(zt.SYNC_GPU_COMMANDS_COMPLETE,0);return zt.flush(),await Qc(zt,pi,4),zt.bindBuffer(zt.PIXEL_PACK_BUFFER,Qn),zt.getBufferSubData(zt.PIXEL_PACK_BUFFER,0,dn),zt.deleteBuffer(Qn),zt.deleteSync(pi),dn}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(Pt,qt=null,Jt=0){let $t=Math.pow(2,-Jt),Yt=Math.floor(Pt.image.width*$t),dn=Math.floor(Pt.image.height*$t),Mn=qt!==null?qt.x:0,Rn=qt!==null?qt.y:0;Bn.setTexture2D(Pt,0),zt.copyTexSubImage2D(zt.TEXTURE_2D,Jt,0,0,Mn,Rn,Yt,dn),In.unbindTexture()};let Zh=zt.createFramebuffer(),Jh=zt.createFramebuffer();if(this.copyTextureToTexture=function(Pt,qt,Jt=null,$t=null,Yt=0,dn=null){if(dn===null)if(Yt!==0)er("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),dn=Yt,Yt=0;else dn=0;let Mn,Rn,Tn,zn,Hn,Fn,Qn,ri,pi,ci=Pt.isCompressedTexture?Pt.mipmaps[dn]:Pt.image;if(Jt!==null)Mn=Jt.max.x-Jt.min.x,Rn=Jt.max.y-Jt.min.y,Tn=Jt.isBox3?Jt.max.z-Jt.min.z:1,zn=Jt.min.x,Hn=Jt.min.y,Fn=Jt.isBox3?Jt.min.z:0;else{let Bi=Math.pow(2,-Yt);if(Mn=Math.floor(ci.width*Bi),Rn=Math.floor(ci.height*Bi),Pt.isDataArrayTexture)Tn=ci.depth;else if(Pt.isData3DTexture)Tn=Math.floor(ci.depth*Bi);else Tn=1;zn=0,Hn=0,Fn=0}if($t!==null)Qn=$t.x,ri=$t.y,pi=$t.z;else Qn=0,ri=0,pi=0;let oi=Dn.convert(qt.format),On=Dn.convert(qt.type),di;if(qt.isData3DTexture)Bn.setTexture3D(qt,0),di=zt.TEXTURE_3D;else if(qt.isDataArrayTexture||qt.isCompressedArrayTexture)Bn.setTexture2DArray(qt,0),di=zt.TEXTURE_2D_ARRAY;else Bn.setTexture2D(qt,0),di=zt.TEXTURE_2D;zt.pixelStorei(zt.UNPACK_FLIP_Y_WEBGL,qt.flipY),zt.pixelStorei(zt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,qt.premultiplyAlpha),zt.pixelStorei(zt.UNPACK_ALIGNMENT,qt.unpackAlignment);let ei=zt.getParameter(zt.UNPACK_ROW_LENGTH),Ii=zt.getParameter(zt.UNPACK_IMAGE_HEIGHT),Us=zt.getParameter(zt.UNPACK_SKIP_PIXELS),Pi=zt.getParameter(zt.UNPACK_SKIP_ROWS),cr=zt.getParameter(zt.UNPACK_SKIP_IMAGES);zt.pixelStorei(zt.UNPACK_ROW_LENGTH,ci.width),zt.pixelStorei(zt.UNPACK_IMAGE_HEIGHT,ci.height),zt.pixelStorei(zt.UNPACK_SKIP_PIXELS,zn),zt.pixelStorei(zt.UNPACK_SKIP_ROWS,Hn),zt.pixelStorei(zt.UNPACK_SKIP_IMAGES,Fn);let fi=Pt.isDataArrayTexture||Pt.isData3DTexture,Oi=qt.isDataArrayTexture||qt.isData3DTexture;if(Pt.isDepthTexture){let Bi=Nn.get(Pt),wi=Nn.get(qt),Ci=Nn.get(Bi.__renderTarget),Ua=Nn.get(wi.__renderTarget);In.bindFramebuffer(zt.READ_FRAMEBUFFER,Ci.__webglFramebuffer),In.bindFramebuffer(zt.DRAW_FRAMEBUFFER,Ua.__webglFramebuffer);for(let ys=0;ys<Tn;ys++){if(fi)zt.framebufferTextureLayer(zt.READ_FRAMEBUFFER,zt.COLOR_ATTACHMENT0,Nn.get(Pt).__webglTexture,Yt,Fn+ys),zt.framebufferTextureLayer(zt.DRAW_FRAMEBUFFER,zt.COLOR_ATTACHMENT0,Nn.get(qt).__webglTexture,dn,pi+ys);zt.blitFramebuffer(zn,Hn,Mn,Rn,Qn,ri,Mn,Rn,zt.DEPTH_BUFFER_BIT,zt.NEAREST)}In.bindFramebuffer(zt.READ_FRAMEBUFFER,null),In.bindFramebuffer(zt.DRAW_FRAMEBUFFER,null)}else if(Yt!==0||Pt.isRenderTargetTexture||Nn.has(Pt)){let Bi=Nn.get(Pt),wi=Nn.get(qt);In.bindFramebuffer(zt.READ_FRAMEBUFFER,Zh),In.bindFramebuffer(zt.DRAW_FRAMEBUFFER,Jh);for(let Ci=0;Ci<Tn;Ci++){if(fi)zt.framebufferTextureLayer(zt.READ_FRAMEBUFFER,zt.COLOR_ATTACHMENT0,Bi.__webglTexture,Yt,Fn+Ci);else zt.framebufferTexture2D(zt.READ_FRAMEBUFFER,zt.COLOR_ATTACHMENT0,zt.TEXTURE_2D,Bi.__webglTexture,Yt);if(Oi)zt.framebufferTextureLayer(zt.DRAW_FRAMEBUFFER,zt.COLOR_ATTACHMENT0,wi.__webglTexture,dn,pi+Ci);else zt.framebufferTexture2D(zt.DRAW_FRAMEBUFFER,zt.COLOR_ATTACHMENT0,zt.TEXTURE_2D,wi.__webglTexture,dn);if(Yt!==0)zt.blitFramebuffer(zn,Hn,Mn,Rn,Qn,ri,Mn,Rn,zt.COLOR_BUFFER_BIT,zt.NEAREST);else if(Oi)zt.copyTexSubImage3D(di,dn,Qn,ri,pi+Ci,zn,Hn,Mn,Rn);else zt.copyTexSubImage2D(di,dn,Qn,ri,zn,Hn,Mn,Rn)}In.bindFramebuffer(zt.READ_FRAMEBUFFER,null),In.bindFramebuffer(zt.DRAW_FRAMEBUFFER,null)}else if(Oi)if(Pt.isDataTexture||Pt.isData3DTexture)zt.texSubImage3D(di,dn,Qn,ri,pi,Mn,Rn,Tn,oi,On,ci.data);else if(qt.isCompressedArrayTexture)zt.compressedTexSubImage3D(di,dn,Qn,ri,pi,Mn,Rn,Tn,oi,ci.data);else zt.texSubImage3D(di,dn,Qn,ri,pi,Mn,Rn,Tn,oi,On,ci);else if(Pt.isDataTexture)zt.texSubImage2D(zt.TEXTURE_2D,dn,Qn,ri,Mn,Rn,oi,On,ci.data);else if(Pt.isCompressedTexture)zt.compressedTexSubImage2D(zt.TEXTURE_2D,dn,Qn,ri,ci.width,ci.height,oi,ci.data);else zt.texSubImage2D(zt.TEXTURE_2D,dn,Qn,ri,Mn,Rn,oi,On,ci);if(zt.pixelStorei(zt.UNPACK_ROW_LENGTH,ei),zt.pixelStorei(zt.UNPACK_IMAGE_HEIGHT,Ii),zt.pixelStorei(zt.UNPACK_SKIP_PIXELS,Us),zt.pixelStorei(zt.UNPACK_SKIP_ROWS,Pi),zt.pixelStorei(zt.UNPACK_SKIP_IMAGES,cr),dn===0&&qt.generateMipmaps)zt.generateMipmap(di);In.unbindTexture()},this.initRenderTarget=function(Pt){if(Nn.get(Pt).__webglFramebuffer===void 0)Bn.setupRenderTarget(Pt)},this.initTexture=function(Pt){if(Pt.isCubeTexture)Bn.setTextureCube(Pt,0);else if(Pt.isData3DTexture)Bn.setTexture3D(Pt,0);else if(Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)Bn.setTexture2DArray(Pt,0);else Bn.setTexture2D(Pt,0);In.unbindTexture()},this.resetState=function(){Xt=0,kt=0,Wt=null,In.reset(),Un.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ko}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(ft){this._outputColorSpace=ft;let mt=this.getContext();mt.drawingBufferColorSpace=o._getDrawingBufferColorSpace(ft),mt.unpackColorSpace=o._getUnpackColorSpace()}}
export{K,w,Be,se,Ae,Ke,Xe,R,re,oe,b,ye,B,a,_,S,De,Pe,be,C,X,Y,ae,J,le,Ee,Le,ce,ve,ke,_e,Se,j,de,he,Fe,Ne,Oe,Ue,Ge,ht,Ye,ut,He,xe,O,d,E,pt,i,F,e,o,m,Qe,k,D,s,h,n,I,r,ue,g,u,A,t,U,v,l,we,ze,Ce,Z,Ve,Je,je,$e,pe,We,fe,Ze,qe,Me,et,tt,H,ee,me,nt,it,T,Q,y,G,f,x,M,p,P,te,z,V,W,st,L,N,rt,ge,ot,at,ne,Ie,q,lt,ie,ct,c,Te,Re,dt};
