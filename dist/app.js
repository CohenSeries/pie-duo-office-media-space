var nh="180";var ih=0,Po=1,sh=2;var Io=1,rh=2,bn=3,Zi=0,ln=1,tn=2,Kn=0,Ds=1,Lo=2,Do=3,No=4,ah=5,Ji=100,oh=101,lh=102,ch=103,hh=104,uh=200,dh=201,fh=202,ph=203,mh=204,gh=205,_h=206,yh=207,xh=208,vh=209,Sh=210,Mh=211,bh=212,Eh=213,wh=214,Jr=0,Kr=1,Qr=2,Ns=3,jr=4,ea=5,ta=6,na=7,Th=0,Ah=1,Ch=2,kn=0,Rh=1,Ph=2,Ih=3,ia=4,Lh=5,Dh=6,Nh=7;var Ki=301,_i=302,Qi=303,sa=304,Us=306,Uh=1000,Fh=1001,Oh=1002,ji=1003,Bh=1004;var Fs=1005;var yi=1006,ra=1007;var es=1008;var Qn=1009,kh=1010,zh=1011,Os=1012,Uo=1013,ts=1014,jn=1015,Bs=1016,Fo=1017,Oo=1018,ns=1020,Hh=35902,Gh=35899,Wh=1021,Vh=1022,En=1023,aa=1026,ks=1027,Xh=1028,Bo=1029,qh=1030,ko=1031;var zo=1033,oa=33776,la=33777,ca=33778,ha=33779,Ho=35840,Go=35841,Wo=35842,Vo=35843,Xo=36196,qo=37492,$o=37496,Yo=37808,Zo=37809,Jo=37810,Ko=37811,Qo=37812,jo=37813,el=37814,tl=37815,nl=37816,il=37817,sl=37818,rl=37819,al=37820,ol=37821,ll=36492,cl=36494,hl=36495,ul=36283,dl=36284,fl=36285,pl=36286;var $h=3201;var Yh=0,Zh=1,xi="",ei="srgb",zs="srgb-linear",ml="linear",yt="srgb";var Jh=512,Kh=513,Qh=514,gl=515,jh=516,eu=517,tu=518,nu=519;var _l="300 es",yl=2000;class ti{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var no=Math.PI/180,Zr=180/Math.PI;function Hs(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Vt[e&255]+Vt[e>>8&255]+Vt[e>>16&255]+Vt[e>>24&255]+"-"+Vt[t&255]+Vt[t>>8&255]+"-"+Vt[t>>16&15|64]+Vt[t>>24&255]+"-"+Vt[n&63|128]+Vt[n>>8&255]+"-"+Vt[n>>16&255]+Vt[n>>24&255]+Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]).toLowerCase()}function st(e,t,n){return Math.max(t,Math.min(n,e))}function Bd(e,t){return(e%t+t)%t}function io(e,t,n){return(1-n)*e+n*t}function Ts(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error("Invalid component type.")}}function jt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error("Invalid component type.")}}class et{constructor(e=0,t=0){et.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ni{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],u=n[i+3],h=s[r+0],d=s[r+1],m=s[r+2],v=s[r+3];if(a===0){e[t+0]=o,e[t+1]=l,e[t+2]=c,e[t+3]=u;return}if(a===1){e[t+0]=h,e[t+1]=d,e[t+2]=m,e[t+3]=v;return}if(u!==v||o!==h||l!==d||c!==m){let x=1-a,f=o*h+l*d+c*m+u*v,p=f>=0?1:-1,I=1-f*f;if(I>Number.EPSILON){let T=Math.sqrt(I),U=Math.atan2(T,f*p);x=Math.sin(x*U)/T,a=Math.sin(a*U)/T}let M=a*p;if(o=o*x+h*M,l=l*x+d*M,c=c*x+m*M,u=u*x+v*M,x===1-a){let T=1/Math.sqrt(o*o+l*l+c*c+u*u);o*=T,l*=T,c*=T,u*=T}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],u=s[r],h=s[r+1],d=s[r+2],m=s[r+3];return e[t]=a*m+c*u+o*d-l*h,e[t+1]=o*m+c*h+l*u-a*d,e[t+2]=l*m+c*d+a*h-o*u,e[t+3]=c*m-a*u-o*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),u=a(s/2),h=o(n/2),d=o(i/2),m=o(s/2);switch(r){case"XYZ":this._x=h*c*u+l*d*m,this._y=l*d*u-h*c*m,this._z=l*c*m+h*d*u,this._w=l*c*u-h*d*m;break;case"YXZ":this._x=h*c*u+l*d*m,this._y=l*d*u-h*c*m,this._z=l*c*m-h*d*u,this._w=l*c*u+h*d*m;break;case"ZXY":this._x=h*c*u-l*d*m,this._y=l*d*u+h*c*m,this._z=l*c*m+h*d*u,this._w=l*c*u-h*d*m;break;case"ZYX":this._x=h*c*u-l*d*m,this._y=l*d*u+h*c*m,this._z=l*c*m-h*d*u,this._w=l*c*u+h*d*m;break;case"YZX":this._x=h*c*u+l*d*m,this._y=l*d*u+h*c*m,this._z=l*c*m-h*d*u,this._w=l*c*u-h*d*m;break;case"XZY":this._x=h*c*u-l*d*m,this._y=l*d*u-h*c*m,this._z=l*c*m+h*d*u,this._w=l*c*u+h*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10],h=n+a+u;if(h>0){let d=0.5/Math.sqrt(h+1);this._w=0.25/d,this._x=(c-o)*d,this._y=(s-l)*d,this._z=(r-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(c-o)/d,this._x=0.25*d,this._y=(i+r)/d,this._z=(s+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-l)/d,this._x=(i+r)/d,this._y=0.25*d,this._z=(o+c)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(r-i)/d,this._x=(s+l)/d,this._y=(o+c)/d,this._z=0.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,r=this._w,a=r*e._w+n*e._x+i*e._y+s*e._z;if(a<0)this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a;else this.copy(e);if(a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let o=1-a*a;if(o<=Number.EPSILON){let d=1-t;return this._w=d*r+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(o),c=Math.atan2(l,a),u=Math.sin((1-t)*c)/l,h=Math.sin(t*c)/l;return this._w=r*u+this._w*h,this._x=n*u+this._x*h,this._y=i*u+this._y*h,this._z=s*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(e=0,t=0,n=0){O.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),u=2*(s*n-r*t);return this.x=t+o*l+r*u-a*c,this.y=n+o*c+a*l-s*u,this.z=i+o*u+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return so.copy(this).projectOnVector(e),this.sub(so)}reflect(e){return this.sub(so.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var so=new O,Lc=new ni;class $e{constructor(e,t,n,i,s,r,a,o,l){if($e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],u=n[7],h=n[2],d=n[5],m=n[8],v=i[0],x=i[3],f=i[6],p=i[1],I=i[4],M=i[7],T=i[2],U=i[5],C=i[8];return s[0]=r*v+a*p+o*T,s[3]=r*x+a*I+o*U,s[6]=r*f+a*M+o*C,s[1]=l*v+c*p+u*T,s[4]=l*x+c*I+u*U,s[7]=l*f+c*M+u*C,s[2]=h*v+d*p+m*T,s[5]=h*x+d*I+m*U,s[8]=h*f+d*M+m*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],u=c*r-a*l,h=a*o-c*s,d=l*s-r*o,m=t*u+n*h+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(i*l-c*n)*v,e[2]=(a*n-i*r)*v,e[3]=h*v,e[4]=(c*t-i*o)*v,e[5]=(i*s-a*t)*v,e[6]=d*v,e[7]=(n*o-l*t)*v,e[8]=(r*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ro.makeScale(e,t)),this}rotate(e){return this.premultiply(ro.makeRotation(-e)),this}translate(e,t){return this.premultiply(ro.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var ro=new $e;function xl(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ls(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function iu(){let e=Ls("canvas");return e.style.display="block",e}var Dc={};function Yi(e){if(e in Dc)return;Dc[e]=!0,console.warn(e)}function su(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Nc=new $e().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Uc=new $e().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function kd(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=Bn(s.r),s.g=Bn(s.g),s.b=Bn(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Yi("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Yi("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(s,r)}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:Nc,fromXYZ:Uc,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:Nc,fromXYZ:Uc,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var rt=kd();function Bn(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function $i(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var Ui;class vl{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Ui===void 0)Ui=Ls("canvas");Ui.width=e.width,Ui.height=e.height;let i=Ui.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Ui}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ls("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Bn(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(Bn(t[n]/255)*255);else t[n]=Bn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var zd=0;class Gs{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Hs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(t instanceof VideoFrame)e.set(t.displayHeight,t.displayWidth,0);else if(t!==null)e.set(t.width,t.height,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(ao(i[r].image));else s.push(ao(i[r]))}else s=ao(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function ao(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return vl.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var Hd=0,oo=new O;class $t extends ti{constructor(e=$t.DEFAULT_IMAGE,t=$t.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=$t.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Hs(),this.name="",this.source=new Gs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0}get width(){return this.source.getSize(oo).x}get height(){return this.source.getSize(oo).y}get depth(){return this.source.getSize(oo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=300;$t.DEFAULT_ANISOTROPY=1;class dt{constructor(e=0,t=0,n=0,i=1){dt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);if(t<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/t,this.y=e.y/t,this.z=e.z/t;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],c=o[4],u=o[8],h=o[1],d=o[5],m=o[9],v=o[2],x=o[6],f=o[10];if(Math.abs(c-h)<0.01&&Math.abs(u-v)<0.01&&Math.abs(m-x)<0.01){if(Math.abs(c+h)<0.1&&Math.abs(u+v)<0.1&&Math.abs(m+x)<0.1&&Math.abs(l+d+f-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(l+1)/2,M=(d+1)/2,T=(f+1)/2,U=(c+h)/4,C=(u+v)/4,L=(m+x)/4;if(I>M&&I>T)if(I<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(I),i=U/n,s=C/n;else if(M>T)if(M<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(M),n=U/i,s=L/i;else if(T<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(T),n=C/s,i=L/s;return this.set(n,i,s,t),this}let p=Math.sqrt((x-m)*(x-m)+(u-v)*(u-v)+(h-c)*(h-c));if(Math.abs(p)<0.001)p=1;return this.x=(x-m)/p,this.y=(u-v)/p,this.z=(h-c)/p,this.w=Math.acos((l+d+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Sl extends ti{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new $t(i);this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(e!==null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Gs(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null)this.depthTexture=e.depthTexture.clone();return this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zn extends Sl{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class ua extends $t{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ml extends $t{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vi{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_n.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,_n);else _n.fromBufferAttribute(s,r);_n.applyMatrix4(e.matrixWorld),this.expandByPoint(_n)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Rr.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Rr.copy(n.boundingBox)}Rr.applyMatrix4(e.matrixWorld),this.union(Rr)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_n),_n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(As),Pr.subVectors(this.max,As),Fi.subVectors(e.a,As),Oi.subVectors(e.b,As),Bi.subVectors(e.c,As),Xn.subVectors(Oi,Fi),qn.subVectors(Bi,Oi),fi.subVectors(Fi,Bi);let t=[0,-Xn.z,Xn.y,0,-qn.z,qn.y,0,-fi.z,fi.y,Xn.z,0,-Xn.x,qn.z,0,-qn.x,fi.z,0,-fi.x,-Xn.y,Xn.x,0,-qn.y,qn.x,0,-fi.y,fi.x,0];if(!lo(t,Fi,Oi,Bi,Pr))return!1;if(t=[1,0,0,0,1,0,0,0,1],!lo(t,Fi,Oi,Bi,Pr))return!1;return Ir.crossVectors(Xn,qn),t=[Ir.x,Ir.y,Ir.z],lo(t,Fi,Oi,Bi,Pr)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_n).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(_n).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ln),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Ln=[new O,new O,new O,new O,new O,new O,new O,new O],_n=new O,Rr=new vi,Fi=new O,Oi=new O,Bi=new O,Xn=new O,qn=new O,fi=new O,As=new O,Pr=new O,Ir=new O,pi=new O;function lo(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){pi.fromArray(e,r);let o=s.x*Math.abs(pi.x)+s.y*Math.abs(pi.y)+s.z*Math.abs(pi.z),l=t.dot(pi),c=n.dot(pi),u=i.dot(pi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Gd=new vi,Cs=new O,co=new O;class is{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Gd.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cs.subVectors(e,this.center);let t=Cs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(Cs,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else co.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cs.copy(e.center).add(co)),this.expandByPoint(Cs.copy(e.center).sub(co));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Dn=new O,ho=new O,Lr=new O,$n=new O,uo=new O,Dr=new O,fo=new O;class Ws{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Dn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Dn.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return Dn.copy(this.origin).addScaledVector(this.direction,t),Dn.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){ho.copy(e).add(t).multiplyScalar(0.5),Lr.copy(t).sub(e).normalize(),$n.copy(this.origin).sub(ho);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(Lr),a=$n.dot(this.direction),o=-$n.dot(Lr),l=$n.lengthSq(),c=Math.abs(1-r*r),u,h,d,m;if(c>0)if(u=r*o-a,h=r*a-o,m=s*c,u>=0)if(h>=-m)if(h<=m){let v=1/c;u*=v,h*=v,d=u*(u+r*h+2*a)+h*(r*u+h+2*o)+l}else h=s,u=Math.max(0,-(r*h+a)),d=-u*u+h*(h+2*o)+l;else h=-s,u=Math.max(0,-(r*h+a)),d=-u*u+h*(h+2*o)+l;else if(h<=-m)u=Math.max(0,-(-r*s+a)),h=u>0?-s:Math.min(Math.max(-s,-o),s),d=-u*u+h*(h+2*o)+l;else if(h<=m)u=0,h=Math.min(Math.max(-s,-o),s),d=h*(h+2*o)+l;else u=Math.max(0,-(r*s+a)),h=u>0?s:Math.min(Math.max(-s,-o),s),d=-u*u+h*(h+2*o)+l;else h=r>0?-s:s,u=Math.max(0,-(r*h+a)),d=-u*u+h*(h+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,u);if(i)i.copy(ho).addScaledVector(Lr,h);return d}intersectSphere(e,t){Dn.subVectors(e.center,this.origin);let n=Dn.dot(this.direction),i=Dn.dot(Dn)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,h=this.origin;if(l>=0)n=(e.min.x-h.x)*l,i=(e.max.x-h.x)*l;else n=(e.max.x-h.x)*l,i=(e.min.x-h.x)*l;if(c>=0)s=(e.min.y-h.y)*c,r=(e.max.y-h.y)*c;else s=(e.max.y-h.y)*c,r=(e.min.y-h.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(u>=0)a=(e.min.z-h.z)*u,o=(e.max.z-h.z)*u;else a=(e.max.z-h.z)*u,o=(e.min.z-h.z)*u;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Dn)!==null}intersectTriangle(e,t,n,i,s){uo.subVectors(t,e),Dr.subVectors(n,e),fo.crossVectors(uo,Dr);let r=this.direction.dot(fo),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;$n.subVectors(this.origin,e);let o=a*this.direction.dot(Dr.crossVectors($n,Dr));if(o<0)return null;let l=a*this.direction.dot(uo.cross($n));if(l<0)return null;if(o+l>r)return null;let c=-a*$n.dot(fo);if(c<0)return null;return this.at(c/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class St{constructor(e,t,n,i,s,r,a,o,l,c,u,h,d,m,v,x){if(St.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,u,h,d,m,v,x)}set(e,t,n,i,s,r,a,o,l,c,u,h,d,m,v,x){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=s,f[5]=r,f[9]=a,f[13]=o,f[2]=l,f[6]=c,f[10]=u,f[14]=h,f[3]=d,f[7]=m,f[11]=v,f[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new St().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/ki.setFromMatrixColumn(e,0).length(),s=1/ki.setFromMatrixColumn(e,1).length(),r=1/ki.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let h=r*c,d=r*u,m=a*c,v=a*u;t[0]=o*c,t[4]=-o*u,t[8]=l,t[1]=d+m*l,t[5]=h-v*l,t[9]=-a*o,t[2]=v-h*l,t[6]=m+d*l,t[10]=r*o}else if(e.order==="YXZ"){let h=o*c,d=o*u,m=l*c,v=l*u;t[0]=h+v*a,t[4]=m*a-d,t[8]=r*l,t[1]=r*u,t[5]=r*c,t[9]=-a,t[2]=d*a-m,t[6]=v+h*a,t[10]=r*o}else if(e.order==="ZXY"){let h=o*c,d=o*u,m=l*c,v=l*u;t[0]=h-v*a,t[4]=-r*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=r*c,t[9]=v-h*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let h=r*c,d=r*u,m=a*c,v=a*u;t[0]=o*c,t[4]=m*l-d,t[8]=h*l+v,t[1]=o*u,t[5]=v*l+h,t[9]=d*l-m,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let h=r*o,d=r*l,m=a*o,v=a*l;t[0]=o*c,t[4]=v-h*u,t[8]=m*u+d,t[1]=u,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=d*u+m,t[10]=h-v*u}else if(e.order==="XZY"){let h=r*o,d=r*l,m=a*o,v=a*l;t[0]=o*c,t[4]=-u,t[8]=l*c,t[1]=h*u+v,t[5]=r*c,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*c,t[10]=v*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wd,e,Vd)}lookAt(e,t,n){let i=this.elements;if(an.subVectors(e,t),an.lengthSq()===0)an.z=1;if(an.normalize(),Yn.crossVectors(n,an),Yn.lengthSq()===0){if(Math.abs(n.z)===1)an.x+=0.0001;else an.z+=0.0001;an.normalize(),Yn.crossVectors(n,an)}return Yn.normalize(),Nr.crossVectors(an,Yn),i[0]=Yn.x,i[4]=Nr.x,i[8]=an.x,i[1]=Yn.y,i[5]=Nr.y,i[9]=an.y,i[2]=Yn.z,i[6]=Nr.z,i[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],u=n[5],h=n[9],d=n[13],m=n[2],v=n[6],x=n[10],f=n[14],p=n[3],I=n[7],M=n[11],T=n[15],U=i[0],C=i[4],L=i[8],G=i[12],b=i[1],S=i[5],R=i[9],H=i[13],Y=i[2],W=i[6],ee=i[10],Z=i[14],re=i[3],X=i[7],fe=i[11],ye=i[15];return s[0]=r*U+a*b+o*Y+l*re,s[4]=r*C+a*S+o*W+l*X,s[8]=r*L+a*R+o*ee+l*fe,s[12]=r*G+a*H+o*Z+l*ye,s[1]=c*U+u*b+h*Y+d*re,s[5]=c*C+u*S+h*W+d*X,s[9]=c*L+u*R+h*ee+d*fe,s[13]=c*G+u*H+h*Z+d*ye,s[2]=m*U+v*b+x*Y+f*re,s[6]=m*C+v*S+x*W+f*X,s[10]=m*L+v*R+x*ee+f*fe,s[14]=m*G+v*H+x*Z+f*ye,s[3]=p*U+I*b+M*Y+T*re,s[7]=p*C+I*S+M*W+T*X,s[11]=p*L+I*R+M*ee+T*fe,s[15]=p*G+I*H+M*Z+T*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],u=e[6],h=e[10],d=e[14],m=e[3],v=e[7],x=e[11],f=e[15];return m*(+s*o*u-i*l*u-s*a*h+n*l*h+i*a*d-n*o*d)+v*(+t*o*d-t*l*h+s*r*h-i*r*d+i*l*c-s*o*c)+x*(+t*l*u-t*a*d-s*r*u+n*r*d+s*a*c-n*l*c)+f*(-i*a*c-t*o*u+t*a*h+i*r*u-n*r*h+n*o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],u=e[9],h=e[10],d=e[11],m=e[12],v=e[13],x=e[14],f=e[15],p=u*x*l-v*h*l+v*o*d-a*x*d-u*o*f+a*h*f,I=m*h*l-c*x*l-m*o*d+r*x*d+c*o*f-r*h*f,M=c*v*l-m*u*l+m*a*d-r*v*d-c*a*f+r*u*f,T=m*u*o-c*v*o-m*a*h+r*v*h+c*a*x-r*u*x,U=t*p+n*I+i*M+s*T;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/U;return e[0]=p*C,e[1]=(v*h*s-u*x*s-v*i*d+n*x*d+u*i*f-n*h*f)*C,e[2]=(a*x*s-v*o*s+v*i*l-n*x*l-a*i*f+n*o*f)*C,e[3]=(u*o*s-a*h*s-u*i*l+n*h*l+a*i*d-n*o*d)*C,e[4]=I*C,e[5]=(c*x*s-m*h*s+m*i*d-t*x*d-c*i*f+t*h*f)*C,e[6]=(m*o*s-r*x*s-m*i*l+t*x*l+r*i*f-t*o*f)*C,e[7]=(r*h*s-c*o*s+c*i*l-t*h*l-r*i*d+t*o*d)*C,e[8]=M*C,e[9]=(m*u*s-c*v*s-m*n*d+t*v*d+c*n*f-t*u*f)*C,e[10]=(r*v*s-m*a*s+m*n*l-t*v*l-r*n*f+t*a*f)*C,e[11]=(c*a*s-r*u*s-c*n*l+t*u*l+r*n*d-t*a*d)*C,e[12]=T*C,e[13]=(c*v*i-m*u*i+m*n*h-t*v*h-c*n*x+t*u*x)*C,e[14]=(m*a*i-r*v*i-m*n*o+t*v*o+r*n*x-t*a*x)*C,e[15]=(r*u*i-c*a*i+c*n*o-t*u*o-r*n*h+t*a*h)*C,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,u=a+a,h=s*l,d=s*c,m=s*u,v=r*c,x=r*u,f=a*u,p=o*l,I=o*c,M=o*u,{x:T,y:U,z:C}=n;return i[0]=(1-(v+f))*T,i[1]=(d+M)*T,i[2]=(m-I)*T,i[3]=0,i[4]=(d-M)*U,i[5]=(1-(h+f))*U,i[6]=(x+p)*U,i[7]=0,i[8]=(m+I)*C,i[9]=(x-p)*C,i[10]=(1-(h+v))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=ki.set(i[0],i[1],i[2]).length(),r=ki.set(i[4],i[5],i[6]).length(),a=ki.set(i[8],i[9],i[10]).length();if(this.determinant()<0)s=-s;e.x=i[12],e.y=i[13],e.z=i[14],yn.copy(this);let l=1/s,c=1/r,u=1/a;return yn.elements[0]*=l,yn.elements[1]*=l,yn.elements[2]*=l,yn.elements[4]*=c,yn.elements[5]*=c,yn.elements[6]*=c,yn.elements[8]*=u,yn.elements[9]*=u,yn.elements[10]*=u,t.setFromRotationMatrix(yn),n.x=s,n.y=r,n.z=a,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(t-e),u=2*s/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i),m,v;if(o)m=s/(r-s),v=r*s/(r-s);else if(a===2000)m=-(r+s)/(r-s),v=-2*r*s/(r-s);else if(a===2001)m=-r/(r-s),v=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(t-e),u=2/(n-i),h=-(t+e)/(t-e),d=-(n+i)/(n-i),m,v;if(o)m=1/(r-s),v=r/(r-s);else if(a===2000)m=-2/(r-s),v=-(r+s)/(r-s);else if(a===2001)m=-1/(r-s),v=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var ki=new O,yn=new St,Wd=new O(0,0,0),Vd=new O(1,1,1),Yn=new O,Nr=new O,an=new O,Fc=new St,Oc=new ni;class vn{constructor(e=0,t=0,n=0,i=vn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],u=i[2],h=i[6],d=i[10];switch(t){case"XYZ":if(this._y=Math.asin(st(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,s);else this._x=Math.atan2(h,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-st(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,d),this._z=Math.atan2(o,l);else this._y=Math.atan2(-u,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(st(h,-1,1)),Math.abs(h)<0.9999999)this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<0.9999999)this._x=Math.atan2(h,d),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(st(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,s);else this._x=0,this._y=Math.atan2(a,d);break;case"XZY":if(this._z=Math.asin(-st(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(h,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,d),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return Fc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Oc.setFromEuler(this),this.setFromQuaternion(Oc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vn.DEFAULT_ORDER="XYZ";class Vs{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Xd=0,Bc=new O,zi=new ni,Nn=new St,Ur=new O,Rs=new O,qd=new O,$d=new ni,kc=new O(1,0,0),zc=new O(0,1,0),Hc=new O(0,0,1),Gc={type:"added"},Yd={type:"removed"},Hi={type:"childadded",child:null},po={type:"childremoved",child:null};class Ot extends ti{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ot.DEFAULT_UP.clone();let e=new O,t=new vn,n=new ni,i=new O(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new St},normalMatrix:{value:new $e}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=Ot.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zi.setFromAxisAngle(e,t),this.quaternion.multiply(zi),this}rotateOnWorldAxis(e,t){return zi.setFromAxisAngle(e,t),this.quaternion.premultiply(zi),this}rotateX(e){return this.rotateOnAxis(kc,e)}rotateY(e){return this.rotateOnAxis(zc,e)}rotateZ(e){return this.rotateOnAxis(Hc,e)}translateOnAxis(e,t){return Bc.copy(e).applyQuaternion(this.quaternion),this.position.add(Bc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kc,e)}translateY(e){return this.translateOnAxis(zc,e)}translateZ(e){return this.translateOnAxis(Hc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)Ur.copy(e);else Ur.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Nn.lookAt(Rs,Ur,this.up);else Nn.lookAt(Ur,Rs,this.up);if(this.quaternion.setFromRotationMatrix(Nn),i)Nn.extractRotation(i.matrixWorld),zi.setFromRotationMatrix(Nn),this.quaternion.premultiply(zi.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gc),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yd),po.child=e,this.dispatchEvent(po),po.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Nn.multiply(e.parent.matrixWorld);return e.applyMatrix4(Nn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gc),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,e,qd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,$d,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null)n.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(t===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,this.name!=="")i.name=this.name;if(this.castShadow===!0)i.castShadow=!0;if(this.receiveShadow===!0)i.receiveShadow=!0;if(this.visible===!1)i.visible=!1;if(this.frustumCulled===!1)i.frustumCulled=!1;if(this.renderOrder!==0)i.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1)i.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let u=o[l];s(e.shapes,u)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),u=r(e.shapes),h=r(e.skeletons),d=r(e.animations),m=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(u.length>0)n.shapes=u;if(h.length>0)n.skeletons=h;if(d.length>0)n.animations=d;if(m.length>0)n.nodes=m}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}}Ot.DEFAULT_UP=new O(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xn=new O,Un=new O,mo=new O,Fn=new O,Gi=new O,Wi=new O,Wc=new O,go=new O,_o=new O,yo=new O,xo=new dt,vo=new dt,So=new dt;class un{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),xn.subVectors(e,t),i.cross(xn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){xn.subVectors(i,t),Un.subVectors(n,t),mo.subVectors(e,t);let r=xn.dot(xn),a=xn.dot(Un),o=xn.dot(mo),l=Un.dot(Un),c=Un.dot(mo),u=r*l-a*a;if(u===0)return s.set(0,0,0),null;let h=1/u,d=(l*o-a*c)*h,m=(r*c-a*o)*h;return s.set(1-d-m,m,d)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Fn)===null)return!1;return Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,Fn)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Fn.x),o.addScaledVector(r,Fn.y),o.addScaledVector(a,Fn.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return xo.setScalar(0),vo.setScalar(0),So.setScalar(0),xo.fromBufferAttribute(e,t),vo.fromBufferAttribute(e,n),So.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(xo,s.x),r.addScaledVector(vo,s.y),r.addScaledVector(So,s.z),r}static isFrontFacing(e,t,n,i){return xn.subVectors(n,t),Un.subVectors(e,t),xn.cross(Un).dot(i)<0?!0:!1}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),xn.cross(Un).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return un.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return un.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return un.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return un.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return un.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;Gi.subVectors(i,n),Wi.subVectors(s,n),go.subVectors(e,n);let o=Gi.dot(go),l=Wi.dot(go);if(o<=0&&l<=0)return t.copy(n);_o.subVectors(e,i);let c=Gi.dot(_o),u=Wi.dot(_o);if(c>=0&&u<=c)return t.copy(i);let h=o*u-c*l;if(h<=0&&o>=0&&c<=0)return r=o/(o-c),t.copy(n).addScaledVector(Gi,r);yo.subVectors(e,s);let d=Gi.dot(yo),m=Wi.dot(yo);if(m>=0&&d<=m)return t.copy(s);let v=d*l-o*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Wi,a);let x=c*m-d*u;if(x<=0&&u-c>=0&&d-m>=0)return Wc.subVectors(s,i),a=(u-c)/(u-c+(d-m)),t.copy(i).addScaledVector(Wc,a);let f=1/(x+v+h);return r=v*f,a=h*f,t.copy(n).addScaledVector(Gi,r).addScaledVector(Wi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}var ru={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},Fr={h:0,s:0,l:0};function Mo(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class Qe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=rt.workingColorSpace){if(e=Bd(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Mo(r,s,e+0.3333333333333333),this.g=Mo(r,s,e),this.b=Mo(r,s,e-0.3333333333333333)}return rt.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=ru[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else console.warn("THREE.Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bn(e.r),this.g=Bn(e.g),this.b=Bn(e.b),this}copyLinearToSRGB(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return rt.workingToColorSpace(Xt.copy(this),e),Math.round(st(Xt.r*255,0,255))*65536+Math.round(st(Xt.g*255,0,255))*256+Math.round(st(Xt.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(Xt.copy(this),t);let{r:n,g:i,b:s}=Xt,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let u=r-a;switch(l=c<=0.5?u/(r+a):u/(2-r-a),r){case n:o=(i-s)/u+(i<s?6:0);break;case i:o=(s-n)/u+2;break;case s:o=(n-i)/u+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e="srgb"){rt.workingToColorSpace(Xt.copy(this),e);let{r:t,g:n,b:i}=Xt;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Zn),this.setHSL(Zn.h+e,Zn.s+t,Zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zn),e.getHSL(Fr);let n=io(Zn.h,Fr.h,t),i=io(Zn.s,Fr.s,t),s=io(Zn.l,Fr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Xt=new Qe;Qe.NAMES=ru;var Zd=0;class ii extends ti{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Hs(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!=="")n.name=this.name;if(this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)n.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.shadowSide!==null)n.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)n.blending=this.blending;if(this.side!==0)n.side=this.side;if(this.vertexColors===!0)n.vertexColors=!0;if(this.opacity<1)n.opacity=this.opacity;if(this.transparent===!0)n.transparent=!0;if(this.blendSrc!==204)n.blendSrc=this.blendSrc;if(this.blendDst!==205)n.blendDst=this.blendDst;if(this.blendEquation!==100)n.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)n.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)n.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)n.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)n.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)n.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)n.depthFunc=this.depthFunc;if(this.depthTest===!1)n.depthTest=this.depthTest;if(this.depthWrite===!1)n.depthWrite=this.depthWrite;if(this.colorWrite===!1)n.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)n.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)n.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)n.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)n.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)n.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)n.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)n.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)n.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)n.rotation=this.rotation;if(this.polygonOffset===!0)n.polygonOffset=!0;if(this.polygonOffsetFactor!==0)n.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)n.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)n.linewidth=this.linewidth;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.dithering===!0)n.dithering=!0;if(this.alphaTest>0)n.alphaTest=this.alphaTest;if(this.alphaHash===!0)n.alphaHash=!0;if(this.alphaToCoverage===!0)n.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)n.premultipliedAlpha=!0;if(this.forceSinglePass===!0)n.forceSinglePass=!0;if(this.wireframe===!0)n.wireframe=!0;if(this.wireframeLinewidth>1)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)n.flatShading=!0;if(this.visible===!1)n.visible=!1;if(this.toneMapped===!1)n.toneMapped=!1;if(this.fog===!1)n.fog=!1;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}class Ct extends ii{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var Lt=new O,Or=new et,Jd=0;class en{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Or.fromBufferAttribute(this,t),Or.applyMatrix3(e),this.setXY(t,Or.x,Or.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=Ts(n,this.array);return n}setComponent(e,t,n){if(this.normalized)n=jt(n,this.array);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=Ts(t,this.array);return t}setX(e,t){if(this.normalized)t=jt(t,this.array);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=Ts(t,this.array);return t}setY(e,t){if(this.normalized)t=jt(t,this.array);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=Ts(t,this.array);return t}setZ(e,t){if(this.normalized)t=jt(t,this.array);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=Ts(t,this.array);return t}setW(e,t){if(this.normalized)t=jt(t,this.array);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=jt(t,this.array),n=jt(n,this.array);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=jt(t,this.array),n=jt(n,this.array),i=jt(i,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=jt(t,this.array),n=jt(n,this.array),i=jt(i,this.array),s=jt(s,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")e.name=this.name;if(this.usage!==35044)e.usage=this.usage;return e}}class da extends en{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class fa extends en{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class At extends en{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Kd=0,hn=new St,bo=new Ot,Vi=new O,on=new vi,Ps=new vi,Ft=new O;class Qt extends ti{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((xl(e))?fa:da)(e,1);else this.index=e;return this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new $e().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(e){return hn.makeRotationFromQuaternion(e),this.applyMatrix4(hn),this}rotateX(e){return hn.makeRotationX(e),this.applyMatrix4(hn),this}rotateY(e){return hn.makeRotationY(e),this.applyMatrix4(hn),this}rotateZ(e){return hn.makeRotationZ(e),this.applyMatrix4(hn),this}translate(e,t,n){return hn.makeTranslation(e,t,n),this.applyMatrix4(hn),this}scale(e,t,n){return hn.makeScale(e,t,n),this.applyMatrix4(hn),this}lookAt(e){return bo.lookAt(e),bo.updateMatrix(),this.applyMatrix4(bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new At(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new vi;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(on.setFromBufferAttribute(s),this.morphTargetsRelative)Ft.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Ft);else this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new is;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(on.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(Ps.setFromBufferAttribute(a),this.morphTargetsRelative)Ft.addVectors(on.min,Ps.min),on.expandByPoint(Ft),Ft.addVectors(on.max,Ps.max),on.expandByPoint(Ft);else on.expandByPoint(Ps.min),on.expandByPoint(Ps.max)}on.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Ft.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Ft));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(Ft.fromBufferAttribute(a,l),o)Vi.fromBufferAttribute(e,l),Ft.add(Vi);i=Math.max(i,n.distanceToSquared(Ft))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new en(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],o=[];for(let L=0;L<n.count;L++)a[L]=new O,o[L]=new O;let l=new O,c=new O,u=new O,h=new et,d=new et,m=new et,v=new O,x=new O;function f(L,G,b){l.fromBufferAttribute(n,L),c.fromBufferAttribute(n,G),u.fromBufferAttribute(n,b),h.fromBufferAttribute(s,L),d.fromBufferAttribute(s,G),m.fromBufferAttribute(s,b),c.sub(l),u.sub(l),d.sub(h),m.sub(h);let S=1/(d.x*m.y-m.x*d.y);if(!isFinite(S))return;v.copy(c).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(S),x.copy(u).multiplyScalar(d.x).addScaledVector(c,-m.x).multiplyScalar(S),a[L].add(v),a[G].add(v),a[b].add(v),o[L].add(x),o[G].add(x),o[b].add(x)}let p=this.groups;if(p.length===0)p=[{start:0,count:e.count}];for(let L=0,G=p.length;L<G;++L){let b=p[L],{start:S,count:R}=b;for(let H=S,Y=S+R;H<Y;H+=3)f(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let I=new O,M=new O,T=new O,U=new O;function C(L){T.fromBufferAttribute(i,L),U.copy(T);let G=a[L];I.copy(G),I.sub(T.multiplyScalar(T.dot(G))).normalize(),M.crossVectors(U,G);let S=M.dot(o[L])<0?-1:1;r.setXYZW(L,I.x,I.y,I.z,S)}for(let L=0,G=p.length;L<G;++L){let b=p[L],{start:S,count:R}=b;for(let H=S,Y=S+R;H<Y;H+=3)C(e.getX(H+0)),C(e.getX(H+1)),C(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new en(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let i=new O,s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,u=new O;if(e)for(let h=0,d=e.count;h<d;h+=3){let m=e.getX(h+0),v=e.getX(h+1),x=e.getX(h+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,x),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),a.fromBufferAttribute(n,m),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,x),a.add(c),o.add(c),l.add(c),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)i.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),r.fromBufferAttribute(t,h+2),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),n.setXYZ(h+0,c.x,c.y,c.z),n.setXYZ(h+1,c.x,c.y,c.z),n.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:u}=a,h=new l.constructor(o.length*c),d=0,m=0;for(let v=0,x=o.length;v<x;v++){if(a.isInterleavedBufferAttribute)d=o[v]*a.data.stride+a.offset;else d=o[v]*c;for(let f=0;f<c;f++)h[m++]=l[d++]}return new en(h,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new Qt,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,u=l.length;c<u;c++){let h=l[c],d=e(h,n);o.push(d)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!=="")e.name=this.name;if(Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let u=0,h=l.length;u<h;u++){let d=l[u];c.push(d.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],u=s[l];for(let h=0,d=u.length;h<d;h++)c.push(u[h].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Vc=new St,mi=new Ws,Br=new is,Xc=new O,kr=new O,zr=new O,Hr=new O,Eo=new O,Gr=new O,qc=new O,Wr=new O;class Ge extends Ot{constructor(e=new Qt,t=new Ct){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){Gr.set(0,0,0);for(let o=0,l=s.length;o<l;o++){let c=a[o],u=s[o];if(c===0)continue;if(Eo.fromBufferAttribute(u,e),r)Gr.addScaledVector(Eo,c);else Gr.addScaledVector(Eo.sub(t),c)}t.add(Gr)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Br.copy(n.boundingSphere),Br.applyMatrix4(s),mi.copy(e.ray).recast(e.near),Br.containsPoint(mi.origin)===!1){if(mi.intersectSphere(Br,Xc)===null)return;if(mi.origin.distanceToSquared(Xc)>(e.far-e.near)**2)return}if(Vc.copy(s).invert(),mi.copy(e.ray).applyMatrix4(Vc),n.boundingBox!==null){if(mi.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,mi)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,{groups:h,drawRange:d}=s;if(a!==null)if(Array.isArray(r))for(let m=0,v=h.length;m<v;m++){let x=h[m],f=r[x.materialIndex],p=Math.max(x.start,d.start),I=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let M=p,T=I;M<T;M+=3){let U=a.getX(M),C=a.getX(M+1),L=a.getX(M+2);if(i=Vr(this,f,e,n,l,c,u,U,C,L),i)i.faceIndex=Math.floor(M/3),i.face.materialIndex=x.materialIndex,t.push(i)}}else{let m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let x=m,f=v;x<f;x+=3){let p=a.getX(x),I=a.getX(x+1),M=a.getX(x+2);if(i=Vr(this,r,e,n,l,c,u,p,I,M),i)i.faceIndex=Math.floor(x/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let m=0,v=h.length;m<v;m++){let x=h[m],f=r[x.materialIndex],p=Math.max(x.start,d.start),I=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let M=p,T=I;M<T;M+=3){let U=M,C=M+1,L=M+2;if(i=Vr(this,f,e,n,l,c,u,U,C,L),i)i.faceIndex=Math.floor(M/3),i.face.materialIndex=x.materialIndex,t.push(i)}}else{let m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let x=m,f=v;x<f;x+=3){let p=x,I=x+1,M=x+2;if(i=Vr(this,r,e,n,l,c,u,p,I,M),i)i.faceIndex=Math.floor(x/3),t.push(i)}}}}function Qd(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;Wr.copy(o),Wr.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Wr);if(c<n.near||c>n.far)return null;return{distance:c,point:Wr.clone(),object:e}}function Vr(e,t,n,i,s,r,a,o,l,c){e.getVertexPosition(o,kr),e.getVertexPosition(l,zr),e.getVertexPosition(c,Hr);let u=Qd(e,t,n,i,kr,zr,Hr,qc);if(u){let h=new O;if(un.getBarycoord(qc,kr,zr,Hr,h),s)u.uv=un.getInterpolatedAttribute(s,o,l,c,h,new et);if(r)u.uv1=un.getInterpolatedAttribute(r,o,l,c,h,new et);if(a){if(u.normal=un.getInterpolatedAttribute(a,o,l,c,h,new O),u.normal.dot(i.direction)>0)u.normal.multiplyScalar(-1)}let d={a:o,b:l,c,normal:new O,materialIndex:0};un.getNormal(kr,zr,Hr,d.normal),u.face=d,u.barycoord=h}return u}class Hn extends Qt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],u=[],h=0,d=0;m("z","y","x",-1,-1,n,t,e,r,s,0),m("z","y","x",1,-1,n,t,-e,r,s,1),m("x","z","y",1,1,e,n,t,i,r,2),m("x","z","y",1,-1,e,n,-t,i,r,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new At(l,3)),this.setAttribute("normal",new At(c,3)),this.setAttribute("uv",new At(u,2));function m(v,x,f,p,I,M,T,U,C,L,G){let b=M/C,S=T/L,R=M/2,H=T/2,Y=U/2,W=C+1,ee=L+1,Z=0,re=0,X=new O;for(let fe=0;fe<ee;fe++){let ye=fe*S-H;for(let ke=0;ke<W;ke++){let je=ke*b-R;X[v]=je*p,X[x]=ye*I,X[f]=Y,l.push(X.x,X.y,X.z),X[v]=0,X[x]=0,X[f]=U>0?1:-1,c.push(X.x,X.y,X.z),u.push(ke/C),u.push(1-fe/L),Z+=1}}for(let fe=0;fe<L;fe++)for(let ye=0;ye<C;ye++){let ke=h+ye+W*fe,je=h+ye+W*(fe+1),Mt=h+(ye+1)+W*(fe+1),tt=h+(ye+1)+W*fe;o.push(ke,je,tt),o.push(je,Mt,tt),re+=6}a.addGroup(d,re,G),d+=re,h+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Si(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion))if(s.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))t[n][i]=s.slice();else t[n][i]=s}}return t}function Yt(e){let t={};for(let n=0;n<e.length;n++){let i=Si(e[n]);for(let s in i)t[s]=i[s]}return t}function jd(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function bl(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return rt.workingColorSpace}var au={clone:Si,merge:Yt},ef=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class wn extends ii{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ef,this.fragmentShader=tf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Si(e.uniforms),this.uniformsGroups=jd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}}class pa extends Ot{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var Jn=new O,$c=new et,Yc=new et;class qt extends pa{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=Zr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(no*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return Zr*2*Math.atan(Math.tan(no*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Jn.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z),Jn.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z)}getViewSize(e,t){return this.getViewBounds(e,$c,Yc),t.subVectors(Yc,$c)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(no*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}var Xi=-90,qi=1;class El extends Ot{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new qt(Xi,qi,e,t);i.layers=this.layers,this.add(i);let s=new qt(Xi,qi,e,t);s.layers=this.layers,this.add(s);let r=new qt(Xi,qi,e,t);r.layers=this.layers,this.add(r);let a=new qt(Xi,qi,e,t);a.layers=this.layers,this.add(a);let o=new qt(Xi,qi,e,t);o.layers=this.layers,this.add(o);let l=new qt(Xi,qi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,o),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,c),e.setRenderTarget(u,h,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class ma extends $t{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class wl extends zn{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ma(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Hn(5,5,5),s=new wn({name:"CubemapFromEquirect",uniforms:Si(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let r=new Ge(i,s),a=t.minFilter;if(t.minFilter===1008)t.minFilter=1006;return new El(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class Dt extends Ot{constructor(){super();this.isGroup=!0,this.type="Group"}}var nf={type:"move"};class Xs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let v of e.hand.values()){let x=t.getJointPose(v,n),f=this._getHandJoint(l,v);if(x!==null)f.matrix.fromArray(x.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=x.radius;f.visible=x!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=c.position.distanceTo(u.position),d=0.02,m=0.005;if(l.inputState.pinching&&h>d+m)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&h<=d-m)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(nf)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class qs{constructor(e,t=1,n=1000){this.isFog=!0,this.name="",this.color=new Qe(e),this.near=t,this.far=n}clone(){return new qs(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ga extends Ot{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){if(super.copy(e,t),e.background!==null)this.background=e.background.clone();if(e.environment!==null)this.environment=e.environment.clone();if(e.fog!==null)this.fog=e.fog.clone();if(this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null)this.overrideMaterial=e.overrideMaterial.clone();return this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)t.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)t.object.backgroundIntensity=this.backgroundIntensity;if(t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)t.object.environmentIntensity=this.environmentIntensity;return t.object.environmentRotation=this.environmentRotation.toArray(),t}}var wo=new O,sf=new O,rf=new $e;class On{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=wo.subVectors(n,t).cross(sf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(wo),i=this.normal.dot(n);if(i===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let s=-(e.start.dot(this.normal)+this.constant)/i;if(s<0||s>1)return null;return t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||rf.getNormalMatrix(e),i=this.coplanarPoint(wo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}var gi=new is,af=new et(0.5,0.5),Xr=new O;class $s{constructor(e=new On,t=new On,n=new On,i=new On,s=new On,r=new On){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],m=s[8],v=s[9],x=s[10],f=s[11],p=s[12],I=s[13],M=s[14],T=s[15];if(i[0].setComponents(l-r,d-c,f-m,T-p).normalize(),i[1].setComponents(l+r,d+c,f+m,T+p).normalize(),i[2].setComponents(l+a,d+u,f+v,T+I).normalize(),i[3].setComponents(l-a,d-u,f-v,T-I).normalize(),n)i[4].setComponents(o,h,x,M).normalize(),i[5].setComponents(l-o,d-h,f-x,T-M).normalize();else if(i[4].setComponents(l-o,d-h,f-x,T-M).normalize(),t===2000)i[5].setComponents(l+o,d+h,f+x,T+M).normalize();else if(t===2001)i[5].setComponents(o,h,x,M).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(e){gi.center.set(0,0,0);let t=af.distanceTo(e.center);return gi.radius=0.7071067811865476+t,gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Xr.x=i.normal.x>0?e.max.x:e.min.x,Xr.y=i.normal.y>0?e.max.y:e.min.y,Xr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Xr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ys extends ii{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var Zc=new St,Co=new Ws,qr=new is,$r=new O;class _a extends Ot{constructor(e=new Qt,t=new Ys){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(qr.copy(n.boundingSphere),qr.applyMatrix4(i),qr.radius+=s,e.ray.intersectsSphere(qr)===!1)return;Zc.copy(i).invert(),Co.copy(e.ray).applyMatrix4(Zc);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,l=n.index,u=n.attributes.position;if(l!==null){let h=Math.max(0,r.start),d=Math.min(l.count,r.start+r.count);for(let m=h,v=d;m<v;m++){let x=l.getX(m);$r.fromBufferAttribute(u,x),Jc($r,x,o,i,e,t,this)}}else{let h=Math.max(0,r.start),d=Math.min(u.count,r.start+r.count);for(let m=h,v=d;m<v;m++)$r.fromBufferAttribute(u,m),Jc($r,m,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Jc(e,t,n,i,s,r,a){let o=Co.distanceSqToPoint(e);if(o<n){let l=new O;Co.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class si extends $t{constructor(e,t,n,i,s,r,a,o,l){super(e,t,n,i,s,r,a,o,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class ya extends $t{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,u=1){if(c!==1026&&c!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);if(this.compareFunction!==null)t.compareFunction=this.compareFunction;return t}}class xa extends $t{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ss extends Qt{constructor(e=1,t=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],a=[],o=[],l=new O,c=new et;r.push(0,0,0),a.push(0,0,1),o.push(0.5,0.5);for(let u=0,h=3;u<=t;u++,h+=3){let d=n+u/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),r.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(r[h]/e+1)/2,c.y=(r[h+1]/e+1)/2,o.push(c.x,c.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new At(r,3)),this.setAttribute("normal",new At(a,3)),this.setAttribute("uv",new At(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ss(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Zt extends Qt{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],u=[],h=[],d=[],m=0,v=[],x=n/2,f=0;if(p(),r===!1){if(e>0)I(!0);if(t>0)I(!1)}this.setIndex(c),this.setAttribute("position",new At(u,3)),this.setAttribute("normal",new At(h,3)),this.setAttribute("uv",new At(d,2));function p(){let M=new O,T=new O,U=0,C=(t-e)/n;for(let L=0;L<=s;L++){let G=[],b=L/s,S=b*(t-e)+e;for(let R=0;R<=i;R++){let H=R/i,Y=H*o+a,W=Math.sin(Y),ee=Math.cos(Y);T.x=S*W,T.y=-b*n+x,T.z=S*ee,u.push(T.x,T.y,T.z),M.set(W,C,ee).normalize(),h.push(M.x,M.y,M.z),d.push(H,1-b),G.push(m++)}v.push(G)}for(let L=0;L<i;L++)for(let G=0;G<s;G++){let b=v[G][L],S=v[G+1][L],R=v[G+1][L+1],H=v[G][L+1];if(e>0||G!==0)c.push(b,S,H),U+=3;if(t>0||G!==s-1)c.push(S,R,H),U+=3}l.addGroup(f,U,0),f+=U}function I(M){let T=m,U=new et,C=new O,L=0,G=M===!0?e:t,b=M===!0?1:-1;for(let R=1;R<=i;R++)u.push(0,x*b,0),h.push(0,b,0),d.push(0.5,0.5),m++;let S=m;for(let R=0;R<=i;R++){let Y=R/i*o+a,W=Math.cos(Y),ee=Math.sin(Y);C.x=G*ee,C.y=x*b,C.z=G*W,u.push(C.x,C.y,C.z),h.push(0,b,0),U.x=W*0.5+0.5,U.y=ee*0.5*b+0.5,d.push(U.x,U.y),m++}for(let R=0;R<i;R++){let H=T+R,Y=S+R;if(M===!0)c.push(Y,Y+1,H);else c.push(Y+1,Y,H);L+=3}l.addGroup(f,L,M===!0?1:2),f+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Mi extends Zt{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a);this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new Mi(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class nn extends Qt{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,u=e/a,h=t/o,d=[],m=[],v=[],x=[];for(let f=0;f<c;f++){let p=f*h-r;for(let I=0;I<l;I++){let M=I*u-s;m.push(M,-p,0),v.push(0,0,1),x.push(I/a),x.push(1-f/o)}}for(let f=0;f<o;f++)for(let p=0;p<a;p++){let I=p+l*f,M=p+l*(f+1),T=p+1+l*(f+1),U=p+1+l*f;d.push(I,M,U),d.push(M,T,U)}this.setIndex(d),this.setAttribute("position",new At(m,3)),this.setAttribute("normal",new At(v,3)),this.setAttribute("uv",new At(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nn(e.width,e.height,e.widthSegments,e.heightSegments)}}class ri extends Qt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],u=new O,h=new O,d=[],m=[],v=[],x=[];for(let f=0;f<=n;f++){let p=[],I=f/n,M=0;if(f===0&&r===0)M=0.5/t;else if(f===n&&o===Math.PI)M=-0.5/t;for(let T=0;T<=t;T++){let U=T/t;u.x=-e*Math.cos(i+U*s)*Math.sin(r+I*a),u.y=e*Math.cos(r+I*a),u.z=e*Math.sin(i+U*s)*Math.sin(r+I*a),m.push(u.x,u.y,u.z),h.copy(u).normalize(),v.push(h.x,h.y,h.z),x.push(U+M,1-I),p.push(l++)}c.push(p)}for(let f=0;f<n;f++)for(let p=0;p<t;p++){let I=c[f][p+1],M=c[f][p],T=c[f+1][p],U=c[f+1][p+1];if(f!==0||r>0)d.push(I,M,U);if(f!==n-1||o<Math.PI)d.push(M,T,U)}this.setIndex(d),this.setAttribute("position",new At(m,3)),this.setAttribute("normal",new At(v,3)),this.setAttribute("uv",new At(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ri(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Sn extends Qt{constructor(e=1,t=0.4,n=12,i=48,s=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let r=[],a=[],o=[],l=[],c=new O,u=new O,h=new O;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){let v=m/i*s,x=d/n*Math.PI*2;u.x=(e+t*Math.cos(x))*Math.cos(v),u.y=(e+t*Math.cos(x))*Math.sin(v),u.z=t*Math.sin(x),a.push(u.x,u.y,u.z),c.x=e*Math.cos(v),c.y=e*Math.sin(v),h.subVectors(u,c).normalize(),o.push(h.x,h.y,h.z),l.push(m/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){let v=(i+1)*d+m-1,x=(i+1)*(d-1)+m-1,f=(i+1)*(d-1)+m,p=(i+1)*d+m;r.push(v,x,p),r.push(x,f,p)}this.setIndex(r),this.setAttribute("position",new At(a,3)),this.setAttribute("normal",new At(o,3)),this.setAttribute("uv",new At(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Gn extends ii{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Tl extends ii{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Al extends ii{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Yr(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function of(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}class rs{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class Cl extends rs{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),v=m*m,x=v*m,f=-h*x+2*h*v-h*m,p=(1+h)*x+(-1.5-2*h)*v+(-0.5+h)*m+1,I=(-1-d)*x+(1.5+d)*v+0.5*m,M=d*x-d*v;for(let T=0;T!==a;++T)s[T]=f*r[c+T]+p*r[l+T]+I*r[o+T]+M*r[u+T];return s}}class Rl extends rs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),u=1-c;for(let h=0;h!==a;++h)s[h]=r[l+h]*u+r[o+h]*c;return s}}class Pl extends rs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class dn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Yr(t,this.TimeBufferType),this.values=Yr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Yr(e.times,Array),values:Yr(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(of(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let u=a*n,h=u-n,d=u+n;for(let m=0;m!==n;++m){let v=t[u+m];if(v!==t[h+m]||v!==t[d+m]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let u=a*n,h=r*n;for(let d=0;d!==n;++d)t[h+d]=t[u+d]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=2301;class bi extends dn{constructor(e,t,n){super(e,t,n)}}bi.prototype.ValueTypeName="bool";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=2300;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;class Il extends dn{constructor(e,t,n,i){super(e,t,n,i)}}Il.prototype.ValueTypeName="color";class Ll extends dn{constructor(e,t,n,i){super(e,t,n,i)}}Ll.prototype.ValueTypeName="number";class Dl extends rs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)ni.slerpFlat(s,0,r,l-a,r,l,o);return s}}class va extends dn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Dl(this.times,this.values,this.getValueSize(),e)}}va.prototype.ValueTypeName="quaternion";va.prototype.InterpolantFactoryMethodSmooth=void 0;class Ei extends dn{constructor(e,t,n){super(e,t,n)}}Ei.prototype.ValueTypeName="string";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=2300;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;class Nl extends dn{constructor(e,t,n,i){super(e,t,n,i)}}Nl.prototype.ValueTypeName="vector";class Ul{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);if(u!==-1)l.splice(u,2);return this},this.getHandler=function(c){for(let u=0,h=l.length;u<h;u+=2){let d=l[u],m=l[u+1];if(d.global)d.lastIndex=0;if(d.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}var ou=new Ul;class Fl{constructor(e){this.manager=e!==void 0?e:ou,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Fl.DEFAULT_MATERIAL_NAME="__DEFAULT";class Zs extends Ot{constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);if(t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0)t.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)t.object.distance=this.distance;if(this.angle!==void 0)t.object.angle=this.angle;if(this.decay!==void 0)t.object.decay=this.decay;if(this.penumbra!==void 0)t.object.penumbra=this.penumbra;if(this.shadow!==void 0)t.object.shadow=this.shadow.toJSON();if(this.target!==void 0)t.object.target=this.target.uuid;return t}}var To=new St,Kc=new O,Qc=new O;class Ol{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $s,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;if(Kc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Kc),Qc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qc),t.updateMatrixWorld(),To.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(To,t.coordinateSystem,t.reversedDepth),t.reversedDepth)n.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,1,0,0,0,0,1);else n.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1);n.multiply(To)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};if(this.intensity!==1)e.intensity=this.intensity;if(this.bias!==0)e.bias=this.bias;if(this.normalBias!==0)e.normalBias=this.normalBias;if(this.radius!==1)e.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)e.mapSize=this.mapSize.toArray();return e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var jc=new St,Is=new O,Ao=new O;class lu extends Ol{constructor(){super(new qt(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new et(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;if(s!==n.far)n.far=s,n.updateProjectionMatrix();Is.setFromMatrixPosition(e.matrixWorld),n.position.copy(Is),Ao.copy(n.position),Ao.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ao),n.updateMatrixWorld(),i.makeTranslation(-Is.x,-Is.y,-Is.z),jc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jc,n.coordinateSystem,n.reversedDepth)}}class Js extends Zs{constructor(e,t,n=0,i=2){super(e,t);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new lu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Sa extends pa{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class cu extends Ol{constructor(){super(new Sa(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Ks extends Zs{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new cu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ma extends Zs{constructor(e,t){super(e,t);this.isAmbientLight=!0,this.type="AmbientLight"}}class Bl extends qt{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}var kl="\\[\\]\\.:\\/",lf=new RegExp("["+kl+"]","g"),zl="[^"+kl+"]",cf="[^"+kl.replace("\\.","")+"]",hf=/((?:WC+[\/:])*)/.source.replace("WC",zl),uf=/(WCOD+)?/.source.replace("WCOD",cf),df=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zl),ff=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zl),pf=new RegExp("^"+hf+uf+df+ff+"$"),mf=["material","materials","bones","map"];class hu{constructor(e,t,n){let i=n||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ut{constructor(e,t,n){this.path=t,this.parsedPath=n||ut.parseTrackName(t),this.node=ut.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new ut(e,t,n);else return new ut.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lf,"")}static parseTrackName(e){let t=pf.exec(e);if(t===null)throw Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(mf.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=ut.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ut.Composite=hu;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var c_=new Float32Array(1);var eh=new St;class ba{constructor(e,t,n=0,i=1/0){this.ray=new Ws(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Vs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){if(t.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,0.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t;else if(t.isOrthographicCamera)this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t;else console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return eh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(eh),this}intersectObject(e,t=!0,n=[]){return Ro(e,this,n,t),n.sort(th),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Ro(e[i],this,n,t);return n.sort(th),n}}function th(e,t){return e.distance-t.distance}function Ro(e,t,n,i){let s=!0;if(e.layers.test(t.layers)){if(e.raycast(t,n)===!1)s=!1}if(s===!0&&i===!0){let r=e.children;for(let a=0,o=r.length;a<o;a++)Ro(r[a],t,n,!0)}}function Hl(e,t,n,i){let s=gf(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function gf(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="180";function Nu(){let e=null,t=!1,n=null,i=null;function s(r,a){n(r,a),i=e.requestAnimationFrame(s)}return{start:function(){if(t===!0)return;if(n===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function _f(e){let t=new WeakMap;function n(o,l){let{array:c,usage:u}=o,h=c.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,c,u),o.onUploadCallback();let m;if(c instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=e.HALF_FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute)m=e.HALF_FLOAT;else m=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=e.SHORT;else if(c instanceof Uint32Array)m=e.UNSIGNED_INT;else if(c instanceof Int32Array)m=e.INT;else if(c instanceof Int8Array)m=e.BYTE;else if(c instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let{array:u,updateRanges:h}=l;if(e.bindBuffer(c,o),h.length===0)e.bufferSubData(c,0,u);else{h.sort((m,v)=>m.start-v.start);let d=0;for(let m=1;m<h.length;m++){let v=h[d],x=h[m];if(x.start<=v.start+v.count+1)v.count=Math.max(v.count,x.start+x.count-v.start);else++d,h[d]=x}h.length=d+1;for(let m=0,v=h.length;m<v;m++){let x=h[m];e.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){if(o.isInterleavedBufferAttribute)o=o.data;return t.get(o)}function r(o){if(o.isInterleavedBufferAttribute)o=o.data;let l=t.get(o);if(l)e.deleteBuffer(l.buffer),t.delete(o)}function a(o,l){if(o.isInterleavedBufferAttribute)o=o.data;if(o.isGLBufferAttribute){let u=t.get(o);if(!u||u.version<o.version)t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var yf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xf=`#ifdef USE_ALPHAHASH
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
#endif`,vf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ef=`#ifdef USE_AOMAP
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
#endif`,wf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tf=`#ifdef USE_BATCHING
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
#endif`,Af=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,If=`#ifdef USE_IRIDESCENCE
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
#endif`,Lf=`#ifdef USE_BUMPMAP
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
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Of=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hf=`#define PI 3.141592653589793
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
} // validated`,Gf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wf=`vec3 transformedNormal = objectNormal;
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
#endif`,Vf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$f=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jf=`#ifdef USE_ENVMAP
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
#endif`,Kf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qf=`#ifdef USE_ENVMAP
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
#endif`,jf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ep=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,np=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ip=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rp=`#ifdef USE_GRADIENTMAP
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
}`,ap=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,op=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cp=`uniform bool receiveShadow;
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
#endif`,hp=`#ifdef USE_ENVMAP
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
#endif`,up=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mp=`PhysicalMaterial material;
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
#endif`,gp=`struct PhysicalMaterial {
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
}`,_p=`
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
#endif`,yp=`#if defined( RE_IndirectDiffuse )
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
#endif`,xp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ep=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ap=`#if defined( USE_POINTS_UV )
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
#endif`,Cp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ip=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dp=`#ifdef USE_MORPHTARGETS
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
#endif`,Np=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Up=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zp=`#ifdef USE_NORMALMAP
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
#endif`,Hp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$p=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nm=`float getShadowMask() {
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
}`,im=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sm=`#ifdef USE_SKINNING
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
#endif`,rm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,am=`#ifdef USE_SKINNING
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
#endif`,om=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,um=`#ifdef USE_TRANSMISSION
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
#endif`,dm=`#ifdef USE_TRANSMISSION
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
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_m=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ym=`uniform sampler2D t2D;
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
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bm=`#include <common>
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
}`,Em=`#if DEPTH_PACKING == 3200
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
}`,wm=`#define DISTANCE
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
}`,Tm=`#define DISTANCE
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rm=`uniform float scale;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Im=`#include <common>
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Dm=`#define LAMBERT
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
}`;var Nm=`#define LAMBERT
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
}`,Um=`#define MATCAP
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
}`,Fm=`#define MATCAP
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
}`,Om=`#define NORMAL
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
}`,Bm=`#define NORMAL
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
}`,km=`#define PHONG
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
}`,zm=`#define PHONG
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
}`,Hm=`#define STANDARD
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
}`,Gm=`#define STANDARD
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
}`,Wm=`#define TOON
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
}`,Vm=`#define TOON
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
}`,Xm=`uniform float size;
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
}`,qm=`uniform vec3 diffuse;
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
}`,$m=`#include <common>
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
}`,Ym=`uniform vec3 color;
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
}`,Zm=`uniform float rotation;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:yf,alphahash_pars_fragment:xf,alphamap_fragment:vf,alphamap_pars_fragment:Sf,alphatest_fragment:Mf,alphatest_pars_fragment:bf,aomap_fragment:Ef,aomap_pars_fragment:wf,batching_pars_vertex:Tf,batching_vertex:Af,begin_vertex:Cf,beginnormal_vertex:Rf,bsdfs:Pf,iridescence_fragment:If,bumpmap_pars_fragment:Lf,clipping_planes_fragment:Df,clipping_planes_pars_fragment:Nf,clipping_planes_pars_vertex:Uf,clipping_planes_vertex:Ff,color_fragment:Of,color_pars_fragment:Bf,color_pars_vertex:kf,color_vertex:zf,common:Hf,cube_uv_reflection_fragment:Gf,defaultnormal_vertex:Wf,displacementmap_pars_vertex:Vf,displacementmap_vertex:Xf,emissivemap_fragment:qf,emissivemap_pars_fragment:$f,colorspace_fragment:Yf,colorspace_pars_fragment:Zf,envmap_fragment:Jf,envmap_common_pars_fragment:Kf,envmap_pars_fragment:Qf,envmap_pars_vertex:jf,envmap_physical_pars_fragment:hp,envmap_vertex:ep,fog_vertex:tp,fog_pars_vertex:np,fog_fragment:ip,fog_pars_fragment:sp,gradientmap_pars_fragment:rp,lightmap_pars_fragment:ap,lights_lambert_fragment:op,lights_lambert_pars_fragment:lp,lights_pars_begin:cp,lights_toon_fragment:up,lights_toon_pars_fragment:dp,lights_phong_fragment:fp,lights_phong_pars_fragment:pp,lights_physical_fragment:mp,lights_physical_pars_fragment:gp,lights_fragment_begin:_p,lights_fragment_maps:yp,lights_fragment_end:xp,logdepthbuf_fragment:vp,logdepthbuf_pars_fragment:Sp,logdepthbuf_pars_vertex:Mp,logdepthbuf_vertex:bp,map_fragment:Ep,map_pars_fragment:wp,map_particle_fragment:Tp,map_particle_pars_fragment:Ap,metalnessmap_fragment:Cp,metalnessmap_pars_fragment:Rp,morphinstance_vertex:Pp,morphcolor_vertex:Ip,morphnormal_vertex:Lp,morphtarget_pars_vertex:Dp,morphtarget_vertex:Np,normal_fragment_begin:Up,normal_fragment_maps:Fp,normal_pars_fragment:Op,normal_pars_vertex:Bp,normal_vertex:kp,normalmap_pars_fragment:zp,clearcoat_normal_fragment_begin:Hp,clearcoat_normal_fragment_maps:Gp,clearcoat_pars_fragment:Wp,iridescence_pars_fragment:Vp,opaque_fragment:Xp,packing:qp,premultiplied_alpha_fragment:$p,project_vertex:Yp,dithering_fragment:Zp,dithering_pars_fragment:Jp,roughnessmap_fragment:Kp,roughnessmap_pars_fragment:Qp,shadowmap_pars_fragment:jp,shadowmap_pars_vertex:em,shadowmap_vertex:tm,shadowmask_pars_fragment:nm,skinbase_vertex:im,skinning_pars_vertex:sm,skinning_vertex:rm,skinnormal_vertex:am,specularmap_fragment:om,specularmap_pars_fragment:lm,tonemapping_fragment:cm,tonemapping_pars_fragment:hm,transmission_fragment:um,transmission_pars_fragment:dm,uv_pars_fragment:fm,uv_pars_vertex:pm,uv_vertex:mm,worldpos_vertex:gm,background_vert:_m,background_frag:ym,backgroundCube_vert:xm,backgroundCube_frag:vm,cube_vert:Sm,cube_frag:Mm,depth_vert:bm,depth_frag:Em,distanceRGBA_vert:wm,distanceRGBA_frag:Tm,equirect_vert:Am,equirect_frag:Cm,linedashed_vert:Rm,linedashed_frag:Pm,meshbasic_vert:Im,meshbasic_frag:Lm,meshlambert_vert:Dm,meshlambert_frag:Nm,meshmatcap_vert:Um,meshmatcap_frag:Fm,meshnormal_vert:Om,meshnormal_frag:Bm,meshphong_vert:km,meshphong_frag:zm,meshphysical_vert:Hm,meshphysical_frag:Gm,meshtoon_vert:Wm,meshtoon_frag:Vm,points_vert:Xm,points_frag:qm,shadow_vert:$m,shadow_frag:Ym,sprite_vert:Zm,sprite_frag:Jm},me={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new et(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Tn={basic:{uniforms:Yt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Yt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Yt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Yt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Yt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Yt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Yt([me.points,me.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Yt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Yt([me.common,me.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Yt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Yt([me.sprite,me.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:Yt([me.common,me.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:Yt([me.lights,me.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Tn.physical={uniforms:Yt([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Ea={r:0,b:0,g:0},wi=new vn,Km=new St;function Qm(e,t,n,i,s,r,a){let o=new Qe(0),l=r===!0?0:1,c,u,h=null,d=0,m=null;function v(M){let T=M.isScene===!0?M.background:null;if(T&&T.isTexture)T=(M.backgroundBlurriness>0?n:t).get(T);return T}function x(M){let T=!1,U=v(M);if(U===null)p(o,l);else if(U&&U.isColor)p(U,1),T=!0;let C=e.xr.getEnvironmentBlendMode();if(C==="additive")i.buffers.color.setClear(0,0,0,1,a);else if(C==="alpha-blend")i.buffers.color.setClear(0,0,0,0,a);if(e.autoClear||T)i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function f(M,T){let U=v(T);if(U&&(U.isCubeTexture||U.mapping===Us)){if(u===void 0)u=new Ge(new Hn(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:Si(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,L,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u);if(wi.copy(T.backgroundRotation),wi.x*=-1,wi.y*=-1,wi.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1)wi.y*=-1,wi.z*=-1;if(u.material.uniforms.envMap.value=U,u.material.uniforms.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Km.makeRotationFromEuler(wi)),u.material.toneMapped=rt.getTransfer(U.colorSpace)!==yt,h!==U||d!==U.version||m!==e.toneMapping)u.material.needsUpdate=!0,h=U,d=U.version,m=e.toneMapping;u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)}else if(U&&U.isTexture){if(c===void 0)c=new Ge(new nn(2,2),new wn({name:"BackgroundMaterial",uniforms:Si(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c);if(c.material.uniforms.t2D.value=U,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=rt.getTransfer(U.colorSpace)!==yt,U.matrixAutoUpdate===!0)U.updateMatrix();if(c.material.uniforms.uvTransform.value.copy(U.matrix),h!==U||d!==U.version||m!==e.toneMapping)c.material.needsUpdate=!0,h=U,d=U.version,m=e.toneMapping;c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)}}function p(M,T){M.getRGB(Ea,bl(e)),i.buffers.color.setClear(Ea.r,Ea.g,Ea.b,T,a)}function I(){if(u!==void 0)u.geometry.dispose(),u.material.dispose(),u=void 0;if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0}return{getClearColor:function(){return o},setClearColor:function(M,T=1){o.set(M),l=T,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:x,addToRenderList:f,dispose:I}}function jm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(S,R,H,Y,W){let ee=!1,Z=h(Y,H,R);if(r!==Z)r=Z,c(r.object);if(ee=m(S,Y,H,W),ee)v(S,Y,H,W);if(W!==null)t.update(W,e.ELEMENT_ARRAY_BUFFER);if(ee||a){if(a=!1,T(S,R,H,Y),W!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(W).buffer)}}function l(){return e.createVertexArray()}function c(S){return e.bindVertexArray(S)}function u(S){return e.deleteVertexArray(S)}function h(S,R,H){let Y=H.wireframe===!0,W=i[S.id];if(W===void 0)W={},i[S.id]=W;let ee=W[R.id];if(ee===void 0)ee={},W[R.id]=ee;let Z=ee[Y];if(Z===void 0)Z=d(l()),ee[Y]=Z;return Z}function d(S){let R=[],H=[],Y=[];for(let W=0;W<n;W++)R[W]=0,H[W]=0,Y[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:H,attributeDivisors:Y,object:S,attributes:{},index:null}}function m(S,R,H,Y){let W=r.attributes,ee=R.attributes,Z=0,re=H.getAttributes();for(let X in re)if(re[X].location>=0){let ye=W[X],ke=ee[X];if(ke===void 0){if(X==="instanceMatrix"&&S.instanceMatrix)ke=S.instanceMatrix;if(X==="instanceColor"&&S.instanceColor)ke=S.instanceColor}if(ye===void 0)return!0;if(ye.attribute!==ke)return!0;if(ke&&ye.data!==ke.data)return!0;Z++}if(r.attributesNum!==Z)return!0;if(r.index!==Y)return!0;return!1}function v(S,R,H,Y){let W={},ee=R.attributes,Z=0,re=H.getAttributes();for(let X in re)if(re[X].location>=0){let ye=ee[X];if(ye===void 0){if(X==="instanceMatrix"&&S.instanceMatrix)ye=S.instanceMatrix;if(X==="instanceColor"&&S.instanceColor)ye=S.instanceColor}let ke={};if(ke.attribute=ye,ye&&ye.data)ke.data=ye.data;W[X]=ke,Z++}r.attributes=W,r.attributesNum=Z,r.index=Y}function x(){let S=r.newAttributes;for(let R=0,H=S.length;R<H;R++)S[R]=0}function f(S){p(S,0)}function p(S,R){let H=r.newAttributes,Y=r.enabledAttributes,W=r.attributeDivisors;if(H[S]=1,Y[S]===0)e.enableVertexAttribArray(S),Y[S]=1;if(W[S]!==R)e.vertexAttribDivisor(S,R),W[S]=R}function I(){let S=r.newAttributes,R=r.enabledAttributes;for(let H=0,Y=R.length;H<Y;H++)if(R[H]!==S[H])e.disableVertexAttribArray(H),R[H]=0}function M(S,R,H,Y,W,ee,Z){if(Z===!0)e.vertexAttribIPointer(S,R,H,W,ee);else e.vertexAttribPointer(S,R,H,Y,W,ee)}function T(S,R,H,Y){x();let W=Y.attributes,ee=H.getAttributes(),Z=R.defaultAttributeValues;for(let re in ee){let X=ee[re];if(X.location>=0){let fe=W[re];if(fe===void 0){if(re==="instanceMatrix"&&S.instanceMatrix)fe=S.instanceMatrix;if(re==="instanceColor"&&S.instanceColor)fe=S.instanceColor}if(fe!==void 0){let ye=fe.normalized,ke=fe.itemSize,je=t.get(fe);if(je===void 0)continue;let{buffer:Mt,type:tt,bytesPerElement:J}=je,de=tt===e.INT||tt===e.UNSIGNED_INT||fe.gpuType===Uo;if(fe.isInterleavedBufferAttribute){let le=fe.data,Re=le.stride,We=fe.offset;if(le.isInstancedInterleavedBuffer){for(let ze=0;ze<X.locationSize;ze++)p(X.location+ze,le.meshPerAttribute);if(S.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0)Y._maxInstanceCount=le.meshPerAttribute*le.count}else for(let ze=0;ze<X.locationSize;ze++)f(X.location+ze);e.bindBuffer(e.ARRAY_BUFFER,Mt);for(let ze=0;ze<X.locationSize;ze++)M(X.location+ze,ke/X.locationSize,tt,ye,Re*J,(We+ke/X.locationSize*ze)*J,de)}else{if(fe.isInstancedBufferAttribute){for(let le=0;le<X.locationSize;le++)p(X.location+le,fe.meshPerAttribute);if(S.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0)Y._maxInstanceCount=fe.meshPerAttribute*fe.count}else for(let le=0;le<X.locationSize;le++)f(X.location+le);e.bindBuffer(e.ARRAY_BUFFER,Mt);for(let le=0;le<X.locationSize;le++)M(X.location+le,ke/X.locationSize,tt,ye,ke*J,ke/X.locationSize*le*J,de)}}else if(Z!==void 0){let ye=Z[re];if(ye!==void 0)switch(ye.length){case 2:e.vertexAttrib2fv(X.location,ye);break;case 3:e.vertexAttrib3fv(X.location,ye);break;case 4:e.vertexAttrib4fv(X.location,ye);break;default:e.vertexAttrib1fv(X.location,ye)}}}}I()}function U(){G();for(let S in i){let R=i[S];for(let H in R){let Y=R[H];for(let W in Y)u(Y[W].object),delete Y[W];delete R[H]}delete i[S]}}function C(S){if(i[S.id]===void 0)return;let R=i[S.id];for(let H in R){let Y=R[H];for(let W in Y)u(Y[W].object),delete Y[W];delete R[H]}delete i[S.id]}function L(S){for(let R in i){let H=i[R];if(H[S.id]===void 0)continue;let Y=H[S.id];for(let W in Y)u(Y[W].object),delete Y[W];delete H[S.id]}}function G(){if(b(),a=!0,r===s)return;r=s,c(r.object)}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:G,resetDefaultState:b,dispose:U,releaseStatesOfGeometry:C,releaseStatesOfProgram:L,initAttributes:x,enableAttribute:f,disableUnusedAttributes:I}}function eg(e,t,n){let i;function s(c){i=c}function r(c,u){e.drawArrays(i,c,u),n.update(u,i,1)}function a(c,u,h){if(h===0)return;e.drawArraysInstanced(i,c,u,h),n.update(u,i,h)}function o(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let m=0;for(let v=0;v<h;v++)m+=u[v];n.update(m,i,1)}function l(c,u,h,d){if(h===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<c.length;v++)a(c[v],u[v],d[v]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,h);let v=0;for(let x=0;x<h;x++)v+=u[x]*d[x];n.update(v,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function tg(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(L){if(L!==En&&i.convert(L)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(L){let G=L===Bs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(L!==Qn&&i.convert(L)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==jn&&!G)return!1;return!0}function l(L){if(L==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";L="mediump"}if(L==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=l(c);if(u!==c)console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u;let h=n.logarithmicDepthBuffer===!0,d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),I=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),M=e.getParameter(e.MAX_VARYING_VECTORS),T=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),U=v>0,C=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:I,maxVaryings:M,maxFragmentUniforms:T,vertexTextures:U,maxSamples:C}}function ng(e){let t=this,n=null,i=0,s=!1,r=!1,a=new On,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let m=h.length!==0||d||i!==0||s;return s=d,i=h.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){n=u(h,d,0)},this.setState=function(h,d,m){let{clippingPlanes:v,clipIntersection:x,clipShadows:f}=h,p=e.get(h);if(!s||v===null||v.length===0||r&&!f)if(r)u(null);else c();else{let I=r?0:i,M=I*4,T=p.clippingState||null;l.value=T,T=u(v,d,M,m);for(let U=0;U!==M;++U)T[U]=n[U];p.clippingState=T,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=I}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function u(h,d,m,v){let x=h!==null?h.length:0,f=null;if(x!==0){if(f=l.value,v!==!0||f===null){let p=m+x*4,I=d.matrixWorldInverse;if(o.getNormalMatrix(I),f===null||f.length<p)f=new Float32Array(p);for(let M=0,T=m;M!==x;++M,T+=4)a.copy(h[M]).applyMatrix4(I,o),a.normal.toArray(f,T),f[T+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}function ig(e){let t=new WeakMap;function n(a,o){if(o===Qi)a.mapping=Ki;else if(o===sa)a.mapping=_i;return a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Qi||o===sa)if(t.has(a)){let l=t.get(a).texture;return n(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new wl(l.height);return c.fromEquirectangularTexture(e,a),t.set(a,c),a.addEventListener("dispose",s),n(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);if(l!==void 0)t.delete(o),l.dispose()}function r(){t=new WeakMap}return{get:i,dispose:r}}var os=4,uu=[0.125,0.215,0.35,0.446,0.526,0.582],Ci=20,Gl=new Sa,du=new Qe,Wl=null,Vl=0,Xl=0,ql=!1,Ai=(1+Math.sqrt(5))/2,as=1/Ai,fu=[new O(-Ai,as,0),new O(Ai,as,0),new O(-as,0,Ai),new O(as,0,Ai),new O(0,Ai,-as),new O(0,Ai,as),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],sg=new O;class er{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=sg}=s;Wl=this._renderer.getRenderTarget(),Vl=this._renderer.getActiveCubeFace(),Xl=this._renderer.getActiveMipmapLevel(),ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let o=this._allocateTargets();if(o.depthBuffer=!0,this._sceneToCubeUV(e,n,i,o,a),t>0)this._blur(o,0,0,t);return this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=gu(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=mu(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Wl,Vl,Xl),this._renderer.xr.enabled=ql,e.scissorTest=!1,wa(e,0,0,e.width,e.height)}_fromTexture(e,t){if(e.mapping===Ki||e.mapping===_i)this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);Wl=this._renderer.getRenderTarget(),Vl=this._renderer.getActiveCubeFace(),Xl=this._renderer.getActiveMipmapLevel(),ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:yi,minFilter:yi,generateMipmaps:!1,type:Bs,format:En,colorSpace:zs,depthBuffer:!1},i=pu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=pu(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rg(s)),this._blurMaterial=ag(s,e,t)}return i}_compileMaterial(e){let t=new Ge(this._lodPlanes[0],e);this._renderer.compile(t,Gl)}_sceneToCubeUV(e,t,n,i,s){let o=new qt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,{autoClear:h,toneMapping:d}=u;if(u.getClearColor(du),u.toneMapping=kn,u.autoClear=!1,u.state.buffers.depth.getReversed())u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null);let v=new Ct({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),x=new Ge(new Hn,v),f=!1,p=e.background;if(p){if(p.isColor)v.color.copy(p),e.background=null,f=!0}else v.color.copy(du),f=!0;for(let I=0;I<6;I++){let M=I%3;if(M===0)o.up.set(0,l[I],0),o.position.set(s.x,s.y,s.z),o.lookAt(s.x+c[I],s.y,s.z);else if(M===1)o.up.set(0,0,l[I]),o.position.set(s.x,s.y,s.z),o.lookAt(s.x,s.y+c[I],s.z);else o.up.set(0,l[I],0),o.position.set(s.x,s.y,s.z),o.lookAt(s.x,s.y,s.z+c[I]);let T=this._cubeSize;if(wa(i,M*T,I>2?T:0,T,T),u.setRenderTarget(i),f)u.render(x,o);u.render(e,o)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Ki||e.mapping===_i;if(i){if(this._cubemapMaterial===null)this._cubemapMaterial=gu();this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=mu();let s=i?this._cubemapMaterial:this._equirectMaterial,r=new Ge(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let o=this._cubeSize;wa(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(r,Gl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=fu[(i-s-1)%fu.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,i,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",s),this._halfBlur(r,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,r,a){let o=this._renderer,l=this._blurMaterial;if(r!=="latitudinal"&&r!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new Ge(this._lodPlanes[i],l),h=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Ci-1),v=s/m,x=isFinite(s)?1+Math.floor(c*v):Ci;if(x>Ci)console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Ci}`);let f=[],p=0;for(let C=0;C<Ci;++C){let L=C/v,G=Math.exp(-L*L/2);if(f.push(G),C===0)p+=G;else if(C<x)p+=2*G}for(let C=0;C<f.length;C++)f[C]=f[C]/p;if(h.envMap.value=e.texture,h.samples.value=x,h.weights.value=f,h.latitudinal.value=r==="latitudinal",a)h.poleAxis.value=a;let{_lodMax:I}=this;h.dTheta.value=m,h.mipInt.value=I-n;let M=this._sizeLods[i],T=3*M*(i>I-os?i-I+os:0),U=4*(this._cubeSize-M);wa(t,T,U,3*M,2*M),o.setRenderTarget(t),o.render(u,Gl)}}function rg(e){let t=[],n=[],i=[],s=e,r=e-os+1+uu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);n.push(o);let l=1/o;if(a>e-os)l=uu[a-e+os-1];else if(a===0)l=0;i.push(l);let c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,v=6,x=3,f=2,p=1,I=new Float32Array(x*v*m),M=new Float32Array(f*v*m),T=new Float32Array(p*v*m);for(let C=0;C<m;C++){let L=C%3*2/3-1,G=C>2?0:-1,b=[L,G,0,L+0.6666666666666666,G,0,L+0.6666666666666666,G+1,0,L,G,0,L+0.6666666666666666,G+1,0,L,G+1,0];I.set(b,x*v*C),M.set(d,f*v*C);let S=[C,C,C,C,C,C];T.set(S,p*v*C)}let U=new Qt;if(U.setAttribute("position",new en(I,x)),U.setAttribute("uv",new en(M,f)),U.setAttribute("faceIndex",new en(T,p)),t.push(U),s>os)s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function pu(e,t,n){let i=new zn(e,t,n);return i.texture.mapping=Us,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function wa(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function ag(e,t,n){let i=new Float32Array(Ci),s=new O(0,1,0);return new wn({name:"SphericalGaussianBlur",defines:{n:Ci,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zl(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function mu(){return new wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zl(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function gu(){return new wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Zl(){return`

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
	`}function og(e){let t=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Qi||l===sa,u=l===Ki||l===_i;if(c||u){let h=t.get(o),d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d){if(n===null)n=new er(e);return h=c?n.fromEquirectangular(o,h):n.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture}else if(h!==void 0)return h.texture;else{let m=o.image;if(c&&m&&m.height>0||u&&m&&s(m)){if(n===null)n=new er(e);return h=c?n.fromEquirectangular(o):n.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",r),h.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)if(o[u]!==void 0)l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);if(c!==void 0)t.delete(l),c.dispose()}function a(){if(t=new WeakMap,n!==null)n.dispose(),n=null}return{get:i,dispose:a}}function lg(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Yi("THREE.WebGLRenderer: "+i+" extension not supported.");return s}}}function cg(e,t,n,i){let s={},r=new WeakMap;function a(h){let d=h.target;if(d.index!==null)t.remove(d.index);for(let v in d.attributes)t.remove(d.attributes[v]);d.removeEventListener("dispose",a),delete s[d.id];let m=r.get(d);if(m)t.remove(m),r.delete(d);if(i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0)delete d._maxInstanceCount;n.memory.geometries--}function o(h,d){if(s[d.id]===!0)return d;return d.addEventListener("dispose",a),s[d.id]=!0,n.memory.geometries++,d}function l(h){let d=h.attributes;for(let m in d)t.update(d[m],e.ARRAY_BUFFER)}function c(h){let d=[],m=h.index,v=h.attributes.position,x=0;if(m!==null){let I=m.array;x=m.version;for(let M=0,T=I.length;M<T;M+=3){let U=I[M+0],C=I[M+1],L=I[M+2];d.push(U,C,C,L,L,U)}}else if(v!==void 0){let I=v.array;x=v.version;for(let M=0,T=I.length/3-1;M<T;M+=3){let U=M+0,C=M+1,L=M+2;d.push(U,C,C,L,L,U)}}else return;let f=new((xl(d))?fa:da)(d,1);f.version=x;let p=r.get(h);if(p)t.remove(p);r.set(h,f)}function u(h){let d=r.get(h);if(d){let m=h.index;if(m!==null){if(d.version<m.version)c(h)}}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function hg(e,t,n){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,m){e.drawElements(i,m,r,d*a),n.update(m,i,1)}function c(d,m,v){if(v===0)return;e.drawElementsInstanced(i,m,r,d*a,v),n.update(m,i,v)}function u(d,m,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,d,0,v);let f=0;for(let p=0;p<v;p++)f+=m[p];n.update(f,i,1)}function h(d,m,v,x){if(v===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<d.length;p++)c(d[p]/a,m[p],x[p]);else{f.multiDrawElementsInstancedWEBGL(i,m,0,r,d,0,x,0,v);let p=0;for(let I=0;I<v;I++)p+=m[I]*x[I];n.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function ug(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function dg(e,t,n){let i=new WeakMap,s=new dt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==h){let b=function(){L.dispose(),i.delete(o),o.removeEventListener("dispose",b)};if(d!==void 0)d.texture.dispose();let m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],I=o.morphAttributes.color||[],M=0;if(m===!0)M=1;if(v===!0)M=2;if(x===!0)M=3;let T=o.attributes.position.count*M,U=1;if(T>t.maxTextureSize)U=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize;let C=new Float32Array(T*U*4*h),L=new ua(C,T,U,h);L.type=jn,L.needsUpdate=!0;let G=M*4;for(let S=0;S<h;S++){let R=f[S],H=p[S],Y=I[S],W=T*U*4*S;for(let ee=0;ee<R.count;ee++){let Z=ee*G;if(m===!0)s.fromBufferAttribute(R,ee),C[W+Z+0]=s.x,C[W+Z+1]=s.y,C[W+Z+2]=s.z,C[W+Z+3]=0;if(v===!0)s.fromBufferAttribute(H,ee),C[W+Z+4]=s.x,C[W+Z+5]=s.y,C[W+Z+6]=s.z,C[W+Z+7]=0;if(x===!0)s.fromBufferAttribute(Y,ee),C[W+Z+8]=s.x,C[W+Z+9]=s.y,C[W+Z+10]=s.z,C[W+Z+11]=Y.itemSize===4?s.w:1}}d={count:h,texture:L,size:new et(T,U)},i.set(o,d),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function fg(e,t,n,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c)t.update(h),s.set(h,c);if(l.isInstancedMesh){if(l.hasEventListener("dispose",o)===!1)l.addEventListener("dispose",o);if(s.get(l)!==c){if(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null)n.update(l.instanceColor,e.ARRAY_BUFFER);s.set(l,c)}}if(l.isSkinnedMesh){let d=l.skeleton;if(s.get(d)!==c)d.update(),s.set(d,c)}return h}function a(){s=new WeakMap}function o(l){let c=l.target;if(c.removeEventListener("dispose",o),n.remove(c.instanceMatrix),c.instanceColor!==null)n.remove(c.instanceColor)}return{update:r,dispose:a}}var Uu=new $t,_u=new ya(1,1),Fu=new ua,Ou=new Ml,Bu=new ma,yu=[],xu=[],vu=new Float32Array(16),Su=new Float32Array(9),Mu=new Float32Array(4);function ls(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=yu[s];if(r===void 0)r=new Float32Array(s),yu[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function Nt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Ut(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Aa(e,t){let n=xu[t];if(n===void 0)n=new Int32Array(t),xu[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function pg(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function mg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Nt(n,t))return;e.uniform2fv(this.addr,t),Ut(n,t)}}function gg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Nt(n,t))return;e.uniform3fv(this.addr,t),Ut(n,t)}}function _g(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Nt(n,t))return;e.uniform4fv(this.addr,t),Ut(n,t)}}function yg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Nt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ut(n,t)}else{if(Nt(n,i))return;Mu.set(i),e.uniformMatrix2fv(this.addr,!1,Mu),Ut(n,i)}}function xg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Nt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ut(n,t)}else{if(Nt(n,i))return;Su.set(i),e.uniformMatrix3fv(this.addr,!1,Su),Ut(n,i)}}function vg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Nt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ut(n,t)}else{if(Nt(n,i))return;vu.set(i),e.uniformMatrix4fv(this.addr,!1,vu),Ut(n,i)}}function Sg(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function Mg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Nt(n,t))return;e.uniform2iv(this.addr,t),Ut(n,t)}}function bg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Nt(n,t))return;e.uniform3iv(this.addr,t),Ut(n,t)}}function Eg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Nt(n,t))return;e.uniform4iv(this.addr,t),Ut(n,t)}}function wg(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function Tg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Nt(n,t))return;e.uniform2uiv(this.addr,t),Ut(n,t)}}function Ag(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Nt(n,t))return;e.uniform3uiv(this.addr,t),Ut(n,t)}}function Cg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Nt(n,t))return;e.uniform4uiv(this.addr,t),Ut(n,t)}}function Rg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)_u.compareFunction=gl,r=_u;else r=Uu;n.setTexture2D(t||r,s)}function Pg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||Ou,s)}function Ig(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTextureCube(t||Bu,s)}function Lg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||Fu,s)}function Dg(e){switch(e){case 5126:return pg;case 35664:return mg;case 35665:return gg;case 35666:return _g;case 35674:return yg;case 35675:return xg;case 35676:return vg;case 5124:case 35670:return Sg;case 35667:case 35671:return Mg;case 35668:case 35672:return bg;case 35669:case 35673:return Eg;case 5125:return wg;case 36294:return Tg;case 36295:return Ag;case 36296:return Cg;case 35678:case 36198:case 36298:case 36306:case 35682:return Rg;case 35679:case 36299:case 36307:return Pg;case 35680:case 36300:case 36308:case 36293:return Ig;case 36289:case 36303:case 36311:case 36292:return Lg}}function Ng(e,t){e.uniform1fv(this.addr,t)}function Ug(e,t){let n=ls(t,this.size,2);e.uniform2fv(this.addr,n)}function Fg(e,t){let n=ls(t,this.size,3);e.uniform3fv(this.addr,n)}function Og(e,t){let n=ls(t,this.size,4);e.uniform4fv(this.addr,n)}function Bg(e,t){let n=ls(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function kg(e,t){let n=ls(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function zg(e,t){let n=ls(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Hg(e,t){e.uniform1iv(this.addr,t)}function Gg(e,t){e.uniform2iv(this.addr,t)}function Wg(e,t){e.uniform3iv(this.addr,t)}function Vg(e,t){e.uniform4iv(this.addr,t)}function Xg(e,t){e.uniform1uiv(this.addr,t)}function qg(e,t){e.uniform2uiv(this.addr,t)}function $g(e,t){e.uniform3uiv(this.addr,t)}function Yg(e,t){e.uniform4uiv(this.addr,t)}function Zg(e,t,n){let i=this.cache,s=t.length,r=Aa(n,s);if(!Nt(i,r))e.uniform1iv(this.addr,r),Ut(i,r);for(let a=0;a!==s;++a)n.setTexture2D(t[a]||Uu,r[a])}function Jg(e,t,n){let i=this.cache,s=t.length,r=Aa(n,s);if(!Nt(i,r))e.uniform1iv(this.addr,r),Ut(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||Ou,r[a])}function Kg(e,t,n){let i=this.cache,s=t.length,r=Aa(n,s);if(!Nt(i,r))e.uniform1iv(this.addr,r),Ut(i,r);for(let a=0;a!==s;++a)n.setTextureCube(t[a]||Bu,r[a])}function Qg(e,t,n){let i=this.cache,s=t.length,r=Aa(n,s);if(!Nt(i,r))e.uniform1iv(this.addr,r),Ut(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||Fu,r[a])}function jg(e){switch(e){case 5126:return Ng;case 35664:return Ug;case 35665:return Fg;case 35666:return Og;case 35674:return Bg;case 35675:return kg;case 35676:return zg;case 5124:case 35670:return Hg;case 35667:case 35671:return Gg;case 35668:case 35672:return Wg;case 35669:case 35673:return Vg;case 5125:return Xg;case 36294:return qg;case 36295:return $g;case 36296:return Yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Zg;case 35679:case 36299:case 36307:return Jg;case 35680:case 36300:case 36308:case 36293:return Kg;case 36289:case 36303:case 36311:case 36292:return Qg}}class ku{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Dg(t.type)}}class zu{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jg(t.type)}}class Hu{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var $l=/(\w+)(\])?(\[|\.)?/g;function bu(e,t){e.seq.push(t),e.map[t.id]=t}function e0(e,t,n){let i=e.name,s=i.length;$l.lastIndex=0;while(!0){let r=$l.exec(i),a=$l.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){bu(n,c===void 0?new ku(o,e,t):new zu(o,e,t));break}else{let h=n.map[o];if(h===void 0)h=new Hu(o),bu(n,h);n=h}}}class js{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),r=e.getUniformLocation(t,s.name);e0(s,r,this)}}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function Eu(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var t0=37297,n0=0;function i0(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var wu=new $e;function s0(e){rt._getMatrix(wu,rt.workingColorSpace,e);let t=`mat3( ${wu.elements.map((n)=>n.toFixed(4))} )`;switch(rt.getTransfer(e)){case ml:return[t,"LinearTransferOETF"];case yt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Tu(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+i0(e.getShaderSource(t),o)}else return r}function r0(e,t){let n=s0(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function a0(e,t){let n;switch(t){case Rh:n="Linear";break;case Ph:n="Reinhard";break;case Ih:n="Cineon";break;case ia:n="ACESFilmic";break;case Dh:n="AgX";break;case Nh:n="Neutral";break;case Lh:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Ta=new O;function o0(){rt.getLuminanceCoefficients(Ta);let e=Ta.x.toFixed(4),t=Ta.y.toFixed(4),n=Ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function l0(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qs).join(`
`)}function c0(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function h0(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Qs(e){return e!==""}function Au(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var u0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yl(e){return e.replace(u0,f0)}var d0=new Map;function f0(e,t){let n=Je[t];if(n===void 0){let i=d0.get(t);if(i!==void 0)n=Je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw Error("Can not resolve #include <"+t+">")}return Yl(n)}var p0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ru(e){return e.replace(p0,m0)}function m0(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;if(e.precision==="highp")t+=`
#define HIGH_PRECISION`;else if(e.precision==="mediump")t+=`
#define MEDIUM_PRECISION`;else if(e.precision==="lowp")t+=`
#define LOW_PRECISION`;return t}function g0(e){let t="SHADOWMAP_TYPE_BASIC";if(e.shadowMapType===Io)t="SHADOWMAP_TYPE_PCF";else if(e.shadowMapType===rh)t="SHADOWMAP_TYPE_PCF_SOFT";else if(e.shadowMapType===bn)t="SHADOWMAP_TYPE_VSM";return t}function _0(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Ki:case _i:t="ENVMAP_TYPE_CUBE";break;case Us:t="ENVMAP_TYPE_CUBE_UV";break}return t}function y0(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case _i:t="ENVMAP_MODE_REFRACTION";break}return t}function x0(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Th:t="ENVMAP_BLENDING_MULTIPLY";break;case Ah:t="ENVMAP_BLENDING_MIX";break;case Ch:t="ENVMAP_BLENDING_ADD";break}return t}function v0(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function S0(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=g0(n),c=_0(n),u=y0(n),h=x0(n),d=v0(n),m=l0(n),v=c0(r),x=s.createProgram(),f,p,I=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(Qs).join(`
`),f.length>0)f+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(Qs).join(`
`),p.length>0)p+=`
`}else f=[Pu(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Qs).join(`
`),p=[Pu(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==kn?"#define TONE_MAPPING":"",n.toneMapping!==kn?Je.tonemapping_pars_fragment:"",n.toneMapping!==kn?a0("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,r0("linearToOutputTexel",n.outputColorSpace),o0(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Qs).join(`
`);if(a=Yl(a),a=Au(a,n),a=Cu(a,n),o=Yl(o),o=Au(o,n),o=Cu(o,n),a=Ru(a),o=Ru(o),n.isRawShaderMaterial!==!0)I=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,p=["#define varying in",n.glslVersion===_l?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===_l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let M=I+f+a,T=I+p+o,U=Eu(s,s.VERTEX_SHADER,M),C=Eu(s,s.FRAGMENT_SHADER,T);if(s.attachShader(x,U),s.attachShader(x,C),n.index0AttributeName!==void 0)s.bindAttribLocation(x,0,n.index0AttributeName);else if(n.morphTargets===!0)s.bindAttribLocation(x,0,"position");s.linkProgram(x);function L(R){if(e.debug.checkShaderErrors){let H=s.getProgramInfoLog(x)||"",Y=s.getShaderInfoLog(U)||"",W=s.getShaderInfoLog(C)||"",ee=H.trim(),Z=Y.trim(),re=W.trim(),X=!0,fe=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,x,U,C);else{let ye=Tu(s,U,"vertex"),ke=Tu(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+ee+`
`+ye+`
`+ke)}else if(ee!=="")console.warn("THREE.WebGLProgram: Program Info Log:",ee);else if(Z===""||re==="")fe=!1;if(fe)R.diagnostics={runnable:X,programLog:ee,vertexShader:{log:Z,prefix:f},fragmentShader:{log:re,prefix:p}}}s.deleteShader(U),s.deleteShader(C),G=new js(s,x),b=h0(s,x)}let G;this.getUniforms=function(){if(G===void 0)L(this);return G};let b;this.getAttributes=function(){if(b===void 0)L(this);return b};let S=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(S===!1)S=s.getProgramParameter(x,t0);return S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=n0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=U,this.fragmentShader=C,this}var M0=0;class Gu{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let{vertexShader:t,fragmentShader:n}=e,i=this._getShaderStage(t),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);if(r.has(i)===!1)r.add(i),i.usedTimes++;if(r.has(s)===!1)r.add(s),s.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new Wu(e),t.set(e,n);return n}}class Wu{constructor(e){this.id=M0++,this.code=e,this.usedTimes=0}}function b0(e,t,n,i,s,r,a){let o=new Vs,l=new Gu,c=new Set,u=[],{logarithmicDepthBuffer:h,vertexTextures:d,precision:m}=s,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){if(c.add(b),b===0)return"uv";return`uv${b}`}function f(b,S,R,H,Y){let W=H.fog,ee=Y.geometry,Z=b.isMeshStandardMaterial?H.environment:null,re=(b.isMeshStandardMaterial?n:t).get(b.envMap||Z),X=!!re&&re.mapping===Us?re.image.height:null,fe=v[b.type];if(b.precision!==null){if(m=s.getMaxPrecision(b.precision),m!==b.precision)console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead.")}let ye=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,ke=ye!==void 0?ye.length:0,je=0;if(ee.morphAttributes.position!==void 0)je=1;if(ee.morphAttributes.normal!==void 0)je=2;if(ee.morphAttributes.color!==void 0)je=3;let Mt,tt,J,de;if(fe){let ot=Tn[fe];Mt=ot.vertexShader,tt=ot.fragmentShader}else Mt=b.vertexShader,tt=b.fragmentShader,l.update(b),J=l.getVertexShaderID(b),de=l.getFragmentShaderID(b);let le=e.getRenderTarget(),Re=e.state.buffers.depth.getReversed(),We=Y.isInstancedMesh===!0,ze=Y.isBatchedMesh===!0,wt=!!b.map,A=!!b.matcap,gt=!!re,Ve=!!b.aoMap,De=!!b.lightMap,Ee=!!b.bumpMap,_t=!!b.normalMap,Ie=!!b.displacementMap,Ue=!!b.emissiveMap,Et=!!b.metalnessMap,Pt=!!b.roughnessMap,bt=b.anisotropy>0,w=b.clearcoat>0,g=b.dispersion>0,B=b.iridescence>0,K=b.sheen>0,ie=b.transmission>0,q=bt&&!!b.anisotropyMap,ve=w&&!!b.clearcoatMap,oe=w&&!!b.clearcoatNormalMap,we=w&&!!b.clearcoatRoughnessMap,Oe=B&&!!b.iridescenceMap,ae=B&&!!b.iridescenceThicknessMap,ue=K&&!!b.sheenColorMap,Pe=K&&!!b.sheenRoughnessMap,Ae=!!b.specularMap,ge=!!b.specularColorMap,Xe=!!b.specularIntensityMap,P=ie&&!!b.transmissionMap,pe=ie&&!!b.thicknessMap,ce=!!b.gradientMap,Se=!!b.alphaMap,te=b.alphaTest>0,j=!!b.alphaHash,Me=!!b.extensions,He=kn;if(b.toneMapped){if(le===null||le.isXRRenderTarget===!0)He=e.toneMapping}let it={shaderID:fe,shaderType:b.type,shaderName:b.name,vertexShader:Mt,fragmentShader:tt,defines:b.defines,customVertexShaderID:J,customFragmentShaderID:de,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:ze,batchingColor:ze&&Y._colorsTexture!==null,instancing:We,instancingColor:We&&Y.instanceColor!==null,instancingMorph:We&&Y.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:le===null?e.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:zs,alphaToCoverage:!!b.alphaToCoverage,map:wt,matcap:A,envMap:gt,envMapMode:gt&&re.mapping,envMapCubeUVHeight:X,aoMap:Ve,lightMap:De,bumpMap:Ee,normalMap:_t,displacementMap:d&&Ie,emissiveMap:Ue,normalMapObjectSpace:_t&&b.normalMapType===Zh,normalMapTangentSpace:_t&&b.normalMapType===Yh,metalnessMap:Et,roughnessMap:Pt,anisotropy:bt,anisotropyMap:q,clearcoat:w,clearcoatMap:ve,clearcoatNormalMap:oe,clearcoatRoughnessMap:we,dispersion:g,iridescence:B,iridescenceMap:Oe,iridescenceThicknessMap:ae,sheen:K,sheenColorMap:ue,sheenRoughnessMap:Pe,specularMap:Ae,specularColorMap:ge,specularIntensityMap:Xe,transmission:ie,transmissionMap:P,thicknessMap:pe,gradientMap:ce,opaque:b.transparent===!1&&b.blending===Ds&&b.alphaToCoverage===!1,alphaMap:Se,alphaTest:te,alphaHash:j,combine:b.combine,mapUv:wt&&x(b.map.channel),aoMapUv:Ve&&x(b.aoMap.channel),lightMapUv:De&&x(b.lightMap.channel),bumpMapUv:Ee&&x(b.bumpMap.channel),normalMapUv:_t&&x(b.normalMap.channel),displacementMapUv:Ie&&x(b.displacementMap.channel),emissiveMapUv:Ue&&x(b.emissiveMap.channel),metalnessMapUv:Et&&x(b.metalnessMap.channel),roughnessMapUv:Pt&&x(b.roughnessMap.channel),anisotropyMapUv:q&&x(b.anisotropyMap.channel),clearcoatMapUv:ve&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:oe&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&x(b.sheenRoughnessMap.channel),specularMapUv:Ae&&x(b.specularMap.channel),specularColorMapUv:ge&&x(b.specularColorMap.channel),specularIntensityMapUv:Xe&&x(b.specularIntensityMap.channel),transmissionMapUv:P&&x(b.transmissionMap.channel),thicknessMapUv:pe&&x(b.thicknessMap.channel),alphaMapUv:Se&&x(b.alphaMap.channel),vertexTangents:!!ee.attributes.tangent&&(_t||bt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!ee.attributes.uv&&(wt||Se),fog:!!W,useFog:b.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Re,skinning:Y.isSkinnedMesh===!0,morphTargets:ee.morphAttributes.position!==void 0,morphNormals:ee.morphAttributes.normal!==void 0,morphColors:ee.morphAttributes.color!==void 0,morphTargetsCount:ke,morphTextureStride:je,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:He,decodeVideoTexture:wt&&b.map.isVideoTexture===!0&&rt.getTransfer(b.map.colorSpace)===yt,decodeVideoTextureEmissive:Ue&&b.emissiveMap.isVideoTexture===!0&&rt.getTransfer(b.emissiveMap.colorSpace)===yt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===tn,flipSided:b.side===ln,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Me&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&b.extensions.multiDraw===!0||ze)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return it.vertexUv1s=c.has(1),it.vertexUv2s=c.has(2),it.vertexUv3s=c.has(3),c.clear(),it}function p(b){let S=[];if(b.shaderID)S.push(b.shaderID);else S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID);if(b.defines!==void 0)for(let R in b.defines)S.push(R),S.push(b.defines[R]);if(b.isRawShaderMaterial===!1)I(S,b),M(S,b),S.push(e.outputColorSpace);return S.push(b.customProgramCacheKey),S.join()}function I(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function M(b,S){if(o.disableAll(),S.supportsVertexTextures)o.enable(0);if(S.instancing)o.enable(1);if(S.instancingColor)o.enable(2);if(S.instancingMorph)o.enable(3);if(S.matcap)o.enable(4);if(S.envMap)o.enable(5);if(S.normalMapObjectSpace)o.enable(6);if(S.normalMapTangentSpace)o.enable(7);if(S.clearcoat)o.enable(8);if(S.iridescence)o.enable(9);if(S.alphaTest)o.enable(10);if(S.vertexColors)o.enable(11);if(S.vertexAlphas)o.enable(12);if(S.vertexUv1s)o.enable(13);if(S.vertexUv2s)o.enable(14);if(S.vertexUv3s)o.enable(15);if(S.vertexTangents)o.enable(16);if(S.anisotropy)o.enable(17);if(S.alphaHash)o.enable(18);if(S.batching)o.enable(19);if(S.dispersion)o.enable(20);if(S.batchingColor)o.enable(21);if(S.gradientMap)o.enable(22);if(b.push(o.mask),o.disableAll(),S.fog)o.enable(0);if(S.useFog)o.enable(1);if(S.flatShading)o.enable(2);if(S.logarithmicDepthBuffer)o.enable(3);if(S.reversedDepthBuffer)o.enable(4);if(S.skinning)o.enable(5);if(S.morphTargets)o.enable(6);if(S.morphNormals)o.enable(7);if(S.morphColors)o.enable(8);if(S.premultipliedAlpha)o.enable(9);if(S.shadowMapEnabled)o.enable(10);if(S.doubleSided)o.enable(11);if(S.flipSided)o.enable(12);if(S.useDepthPacking)o.enable(13);if(S.dithering)o.enable(14);if(S.transmission)o.enable(15);if(S.sheen)o.enable(16);if(S.opaque)o.enable(17);if(S.pointsUvs)o.enable(18);if(S.decodeVideoTexture)o.enable(19);if(S.decodeVideoTextureEmissive)o.enable(20);if(S.alphaToCoverage)o.enable(21);b.push(o.mask)}function T(b){let S=v[b.type],R;if(S){let H=Tn[S];R=au.clone(H.uniforms)}else R=b.uniforms;return R}function U(b,S){let R;for(let H=0,Y=u.length;H<Y;H++){let W=u[H];if(W.cacheKey===S){R=W,++R.usedTimes;break}}if(R===void 0)R=new S0(e,S,b,r),u.push(R);return R}function C(b){if(--b.usedTimes===0){let S=u.indexOf(b);u[S]=u[u.length-1],u.pop(),b.destroy()}}function L(b){l.remove(b)}function G(){l.dispose()}return{getParameters:f,getProgramCacheKey:p,getUniforms:T,acquireProgram:U,releaseProgram:C,releaseShaderCache:L,programs:u,dispose:G}}function E0(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function w0(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function Iu(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function Lu(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(h,d,m,v,x,f){let p=e[t];if(p===void 0)p={id:h.id,object:h,geometry:d,material:m,groupOrder:v,renderOrder:h.renderOrder,z:x,group:f},e[t]=p;else p.id=h.id,p.object=h,p.geometry=d,p.material=m,p.groupOrder=v,p.renderOrder=h.renderOrder,p.z=x,p.group=f;return t++,p}function o(h,d,m,v,x,f){let p=a(h,d,m,v,x,f);if(m.transmission>0)i.push(p);else if(m.transparent===!0)s.push(p);else n.push(p)}function l(h,d,m,v,x,f){let p=a(h,d,m,v,x,f);if(m.transmission>0)i.unshift(p);else if(m.transparent===!0)s.unshift(p);else n.unshift(p)}function c(h,d){if(n.length>1)n.sort(h||w0);if(i.length>1)i.sort(d||Iu);if(s.length>1)s.sort(d||Iu)}function u(){for(let h=t,d=e.length;h<d;h++){let m=e[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function T0(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new Lu,e.set(i,[a]);else if(s>=r.length)a=new Lu,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function A0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new O,color:new Qe};break;case"SpotLight":n={position:new O,direction:new O,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new O,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new O,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":n={color:new Qe,position:new O,halfWidth:new O,halfHeight:new O};break}return e[t.id]=n,n}}}function C0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var R0=0;function P0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function I0(e){let t=new A0,n=C0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);let s=new O,r=new St,a=new St;function o(c){let u=0,h=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let m=0,v=0,x=0,f=0,p=0,I=0,M=0,T=0,U=0,C=0,L=0;c.sort(P0);for(let b=0,S=c.length;b<S;b++){let R=c[b],{color:H,intensity:Y,distance:W}=R,ee=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=H.r*Y,h+=H.g*Y,d+=H.b*Y;else if(R.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(R.sh.coefficients[Z],Y);L++}else if(R.isDirectionalLight){let Z=t.get(R);if(Z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let re=R.shadow,X=n.get(R);X.shadowIntensity=re.intensity,X.shadowBias=re.bias,X.shadowNormalBias=re.normalBias,X.shadowRadius=re.radius,X.shadowMapSize=re.mapSize,i.directionalShadow[m]=X,i.directionalShadowMap[m]=ee,i.directionalShadowMatrix[m]=R.shadow.matrix,I++}i.directional[m]=Z,m++}else if(R.isSpotLight){let Z=t.get(R);Z.position.setFromMatrixPosition(R.matrixWorld),Z.color.copy(H).multiplyScalar(Y),Z.distance=W,Z.coneCos=Math.cos(R.angle),Z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),Z.decay=R.decay,i.spot[x]=Z;let re=R.shadow;if(R.map){if(i.spotLightMap[U]=R.map,U++,re.updateMatrices(R),R.castShadow)C++}if(i.spotLightMatrix[x]=re.matrix,R.castShadow){let X=n.get(R);X.shadowIntensity=re.intensity,X.shadowBias=re.bias,X.shadowNormalBias=re.normalBias,X.shadowRadius=re.radius,X.shadowMapSize=re.mapSize,i.spotShadow[x]=X,i.spotShadowMap[x]=ee,T++}x++}else if(R.isRectAreaLight){let Z=t.get(R);Z.color.copy(H).multiplyScalar(Y),Z.halfWidth.set(R.width*0.5,0,0),Z.halfHeight.set(0,R.height*0.5,0),i.rectArea[f]=Z,f++}else if(R.isPointLight){let Z=t.get(R);if(Z.color.copy(R.color).multiplyScalar(R.intensity),Z.distance=R.distance,Z.decay=R.decay,R.castShadow){let re=R.shadow,X=n.get(R);X.shadowIntensity=re.intensity,X.shadowBias=re.bias,X.shadowNormalBias=re.normalBias,X.shadowRadius=re.radius,X.shadowMapSize=re.mapSize,X.shadowCameraNear=re.camera.near,X.shadowCameraFar=re.camera.far,i.pointShadow[v]=X,i.pointShadowMap[v]=ee,i.pointShadowMatrix[v]=R.shadow.matrix,M++}i.point[v]=Z,v++}else if(R.isHemisphereLight){let Z=t.get(R);Z.skyColor.copy(R.color).multiplyScalar(Y),Z.groundColor.copy(R.groundColor).multiplyScalar(Y),i.hemi[p]=Z,p++}}if(f>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=me.LTC_FLOAT_1,i.rectAreaLTC2=me.LTC_FLOAT_2;else i.rectAreaLTC1=me.LTC_HALF_1,i.rectAreaLTC2=me.LTC_HALF_2;i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let G=i.hash;if(G.directionalLength!==m||G.pointLength!==v||G.spotLength!==x||G.rectAreaLength!==f||G.hemiLength!==p||G.numDirectionalShadows!==I||G.numPointShadows!==M||G.numSpotShadows!==T||G.numSpotMaps!==U||G.numLightProbes!==L)i.directional.length=m,i.spot.length=x,i.rectArea.length=f,i.point.length=v,i.hemi.length=p,i.directionalShadow.length=I,i.directionalShadowMap.length=I,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=I,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=T+U-C,i.spotLightMap.length=U,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=L,G.directionalLength=m,G.pointLength=v,G.spotLength=x,G.rectAreaLength=f,G.hemiLength=p,G.numDirectionalShadows=I,G.numPointShadows=M,G.numSpotShadows=T,G.numSpotMaps=U,G.numLightProbes=L,i.version=R0++}function l(c,u){let h=0,d=0,m=0,v=0,x=0,f=u.matrixWorldInverse;for(let p=0,I=c.length;p<I;p++){let M=c[p];if(M.isDirectionalLight){let T=i.directional[h];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),h++}else if(M.isSpotLight){let T=i.spot[m];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),m++}else if(M.isRectAreaLight){let T=i.rectArea[v];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(f),a.identity(),r.copy(M.matrixWorld),r.premultiply(f),a.extractRotation(r),T.halfWidth.set(M.width*0.5,0,0),T.halfHeight.set(0,M.height*0.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let T=i.point[d];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(f),d++}else if(M.isHemisphereLight){let T=i.hemi[x];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(f),x++}}}return{setup:o,setupView:l,state:i}}function Du(e){let t=new I0(e),n=[],i=[];function s(u){c.camera=u,n.length=0,i.length=0}function r(u){n.push(u)}function a(u){i.push(u)}function o(){t.setup(n)}function l(u){t.setupView(n,u)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function L0(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new Du(e),t.set(s,[o]);else if(r>=a.length)o=new Du(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var D0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N0=`uniform sampler2D shadow_pass;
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
}`;function U0(e,t,n){let i=new $s,s=new et,r=new et,a=new dt,o=new Tl({depthPacking:$h}),l=new Al,c={},u=n.maxTextureSize,h={[Zi]:ln,[ln]:Zi,[tn]:tn},d=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:D0,fragmentShader:N0}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let v=new Qt;v.setAttribute("position",new en(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let x=new Ge(v,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Io;let p=this.type;this.render=function(C,L,G){if(f.enabled===!1)return;if(f.autoUpdate===!1&&f.needsUpdate===!1)return;if(C.length===0)return;let b=e.getRenderTarget(),S=e.getActiveCubeFace(),R=e.getActiveMipmapLevel(),H=e.state;if(H.setBlending(Kn),H.buffers.depth.getReversed()===!0)H.buffers.color.setClear(0,0,0,0);else H.buffers.color.setClear(1,1,1,1);H.buffers.depth.setTest(!0),H.setScissorTest(!1);let Y=p!==bn&&this.type===bn,W=p===bn&&this.type!==bn;for(let ee=0,Z=C.length;ee<Z;ee++){let re=C[ee],X=re.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",re,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let fe=X.getFrameExtents();if(s.multiply(fe),r.copy(X.mapSize),s.x>u||s.y>u){if(s.x>u)r.x=Math.floor(u/fe.x),s.x=r.x*fe.x,X.mapSize.x=r.x;if(s.y>u)r.y=Math.floor(u/fe.y),s.y=r.y*fe.y,X.mapSize.y=r.y}if(X.map===null||Y===!0||W===!0){let ke=this.type!==bn?{minFilter:ji,magFilter:ji}:{};if(X.map!==null)X.map.dispose();X.map=new zn(s.x,s.y,ke),X.map.texture.name=re.name+".shadowMap",X.camera.updateProjectionMatrix()}e.setRenderTarget(X.map),e.clear();let ye=X.getViewportCount();for(let ke=0;ke<ye;ke++){let je=X.getViewport(ke);a.set(r.x*je.x,r.y*je.y,r.x*je.z,r.y*je.w),H.viewport(a),X.updateMatrices(re,ke),i=X.getFrustum(),T(L,G,X.camera,re,this.type)}if(X.isPointLightShadow!==!0&&this.type===bn)I(X,G);X.needsUpdate=!1}p=this.type,f.needsUpdate=!1,e.setRenderTarget(b,S,R)};function I(C,L){let G=t.update(x);if(d.defines.VSM_SAMPLES!==C.blurSamples)d.defines.VSM_SAMPLES=C.blurSamples,m.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0;if(C.mapPass===null)C.mapPass=new zn(s.x,s.y);d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,e.setRenderTarget(C.mapPass),e.clear(),e.renderBufferDirect(L,null,G,d,x,null),m.uniforms.shadow_pass.value=C.mapPass.texture,m.uniforms.resolution.value=C.mapSize,m.uniforms.radius.value=C.radius,e.setRenderTarget(C.map),e.clear(),e.renderBufferDirect(L,null,G,m,x,null)}function M(C,L,G,b){let S=null,R=G.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(R!==void 0)S=R;else if(S=G.isPointLight===!0?l:o,e.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let H=S.uuid,Y=L.uuid,W=c[H];if(W===void 0)W={},c[H]=W;let ee=W[Y];if(ee===void 0)ee=S.clone(),W[Y]=ee,L.addEventListener("dispose",U);S=ee}if(S.visible=L.visible,S.wireframe=L.wireframe,b===bn)S.side=L.shadowSide!==null?L.shadowSide:L.side;else S.side=L.shadowSide!==null?L.shadowSide:h[L.side];if(S.alphaMap=L.alphaMap,S.alphaTest=L.alphaToCoverage===!0?0.5:L.alphaTest,S.map=L.map,S.clipShadows=L.clipShadows,S.clippingPlanes=L.clippingPlanes,S.clipIntersection=L.clipIntersection,S.displacementMap=L.displacementMap,S.displacementScale=L.displacementScale,S.displacementBias=L.displacementBias,S.wireframeLinewidth=L.wireframeLinewidth,S.linewidth=L.linewidth,G.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let H=e.properties.get(S);H.light=G}return S}function T(C,L,G,b,S){if(C.visible===!1)return;if(C.layers.test(L.layers)&&(C.isMesh||C.isLine||C.isPoints)){if((C.castShadow||C.receiveShadow&&S===bn)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,C.matrixWorld);let Y=t.update(C),W=C.material;if(Array.isArray(W)){let ee=Y.groups;for(let Z=0,re=ee.length;Z<re;Z++){let X=ee[Z],fe=W[X.materialIndex];if(fe&&fe.visible){let ye=M(C,fe,b,S);C.onBeforeShadow(e,C,L,G,Y,ye,X),e.renderBufferDirect(G,null,Y,ye,C,X),C.onAfterShadow(e,C,L,G,Y,ye,X)}}}else if(W.visible){let ee=M(C,W,b,S);C.onBeforeShadow(e,C,L,G,Y,ee,null),e.renderBufferDirect(G,null,Y,ee,C,null),C.onAfterShadow(e,C,L,G,Y,ee,null)}}}let H=C.children;for(let Y=0,W=H.length;Y<W;Y++)T(H[Y],L,G,b,S)}function U(C){C.target.removeEventListener("dispose",U);for(let G in c){let b=c[G],S=C.target.uuid;if(S in b)b[S].dispose(),delete b[S]}}}var F0={[Jr]:Kr,[Qr]:ta,[jr]:na,[Ns]:ea,[Kr]:Jr,[ta]:Qr,[na]:jr,[ea]:Ns};function O0(e,t){function n(){let P=!1,pe=new dt,ce=null,Se=new dt(0,0,0,0);return{setMask:function(te){if(ce!==te&&!P)e.colorMask(te,te,te,te),ce=te},setLocked:function(te){P=te},setClear:function(te,j,Me,He,it){if(it===!0)te*=He,j*=He,Me*=He;if(pe.set(te,j,Me,He),Se.equals(pe)===!1)e.clearColor(te,j,Me,He),Se.copy(pe)},reset:function(){P=!1,ce=null,Se.set(-1,0,0,0)}}}function i(){let P=!1,pe=!1,ce=null,Se=null,te=null;return{setReversed:function(j){if(pe!==j){let Me=t.get("EXT_clip_control");if(j)Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT);else Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT);pe=j;let He=te;te=null,this.setClear(He)}},getReversed:function(){return pe},setTest:function(j){if(j)le(e.DEPTH_TEST);else Re(e.DEPTH_TEST)},setMask:function(j){if(ce!==j&&!P)e.depthMask(j),ce=j},setFunc:function(j){if(pe)j=F0[j];if(Se!==j){switch(j){case Jr:e.depthFunc(e.NEVER);break;case Kr:e.depthFunc(e.ALWAYS);break;case Qr:e.depthFunc(e.LESS);break;case Ns:e.depthFunc(e.LEQUAL);break;case jr:e.depthFunc(e.EQUAL);break;case ea:e.depthFunc(e.GEQUAL);break;case ta:e.depthFunc(e.GREATER);break;case na:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Se=j}},setLocked:function(j){P=j},setClear:function(j){if(te!==j){if(pe)j=1-j;e.clearDepth(j),te=j}},reset:function(){P=!1,ce=null,Se=null,te=null,pe=!1}}}function s(){let P=!1,pe=null,ce=null,Se=null,te=null,j=null,Me=null,He=null,it=null;return{setTest:function(ot){if(!P)if(ot)le(e.STENCIL_TEST);else Re(e.STENCIL_TEST)},setMask:function(ot){if(pe!==ot&&!P)e.stencilMask(ot),pe=ot},setFunc:function(ot,Gt,It){if(ce!==ot||Se!==Gt||te!==It)e.stencilFunc(ot,Gt,It),ce=ot,Se=Gt,te=It},setOp:function(ot,Gt,It){if(j!==ot||Me!==Gt||He!==It)e.stencilOp(ot,Gt,It),j=ot,Me=Gt,He=It},setLocked:function(ot){P=ot},setClear:function(ot){if(it!==ot)e.clearStencil(ot),it=ot},reset:function(){P=!1,pe=null,ce=null,Se=null,te=null,j=null,Me=null,He=null,it=null}}}let r=new n,a=new i,o=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,m=[],v=null,x=!1,f=null,p=null,I=null,M=null,T=null,U=null,C=null,L=new Qe(0,0,0),G=0,b=!1,S=null,R=null,H=null,Y=null,W=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,re=0,X=e.getParameter(e.VERSION);if(X.indexOf("WebGL")!==-1)re=parseFloat(/^WebGL (\d)/.exec(X)[1]),Z=re>=1;else if(X.indexOf("OpenGL ES")!==-1)re=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),Z=re>=2;let fe=null,ye={},ke=e.getParameter(e.SCISSOR_BOX),je=e.getParameter(e.VIEWPORT),Mt=new dt().fromArray(ke),tt=new dt().fromArray(je);function J(P,pe,ce,Se){let te=new Uint8Array(4),j=e.createTexture();e.bindTexture(P,j),e.texParameteri(P,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(P,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Me=0;Me<ce;Me++)if(P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY)e.texImage3D(pe,0,e.RGBA,1,1,Se,0,e.RGBA,e.UNSIGNED_BYTE,te);else e.texImage2D(pe+Me,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,te);return j}let de={};de[e.TEXTURE_2D]=J(e.TEXTURE_2D,e.TEXTURE_2D,1),de[e.TEXTURE_CUBE_MAP]=J(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[e.TEXTURE_2D_ARRAY]=J(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),de[e.TEXTURE_3D]=J(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(e.DEPTH_TEST),a.setFunc(Ns),Ee(!1),_t(Po),le(e.CULL_FACE),Ve(Kn);function le(P){if(u[P]!==!0)e.enable(P),u[P]=!0}function Re(P){if(u[P]!==!1)e.disable(P),u[P]=!1}function We(P,pe){if(h[P]!==pe){if(e.bindFramebuffer(P,pe),h[P]=pe,P===e.DRAW_FRAMEBUFFER)h[e.FRAMEBUFFER]=pe;if(P===e.FRAMEBUFFER)h[e.DRAW_FRAMEBUFFER]=pe;return!0}return!1}function ze(P,pe){let ce=m,Se=!1;if(P){if(ce=d.get(pe),ce===void 0)ce=[],d.set(pe,ce);let te=P.textures;if(ce.length!==te.length||ce[0]!==e.COLOR_ATTACHMENT0){for(let j=0,Me=te.length;j<Me;j++)ce[j]=e.COLOR_ATTACHMENT0+j;ce.length=te.length,Se=!0}}else if(ce[0]!==e.BACK)ce[0]=e.BACK,Se=!0;if(Se)e.drawBuffers(ce)}function wt(P){if(v!==P)return e.useProgram(P),v=P,!0;return!1}let A={[Ji]:e.FUNC_ADD,[oh]:e.FUNC_SUBTRACT,[lh]:e.FUNC_REVERSE_SUBTRACT};A[ch]=e.MIN,A[hh]=e.MAX;let gt={[uh]:e.ZERO,[dh]:e.ONE,[fh]:e.SRC_COLOR,[mh]:e.SRC_ALPHA,[Sh]:e.SRC_ALPHA_SATURATE,[xh]:e.DST_COLOR,[_h]:e.DST_ALPHA,[ph]:e.ONE_MINUS_SRC_COLOR,[gh]:e.ONE_MINUS_SRC_ALPHA,[vh]:e.ONE_MINUS_DST_COLOR,[yh]:e.ONE_MINUS_DST_ALPHA,[Mh]:e.CONSTANT_COLOR,[bh]:e.ONE_MINUS_CONSTANT_COLOR,[Eh]:e.CONSTANT_ALPHA,[wh]:e.ONE_MINUS_CONSTANT_ALPHA};function Ve(P,pe,ce,Se,te,j,Me,He,it,ot){if(P===Kn){if(x===!0)Re(e.BLEND),x=!1;return}if(x===!1)le(e.BLEND),x=!0;if(P!==ah){if(P!==f||ot!==b){if(p!==Ji||T!==Ji)e.blendEquation(e.FUNC_ADD),p=Ji,T=Ji;if(ot)switch(P){case Ds:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Lo:e.blendFunc(e.ONE,e.ONE);break;case Do:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case No:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Ds:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Lo:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Do:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case No:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}I=null,M=null,U=null,C=null,L.set(0,0,0),G=0,f=P,b=ot}return}if(te=te||pe,j=j||ce,Me=Me||Se,pe!==p||te!==T)e.blendEquationSeparate(A[pe],A[te]),p=pe,T=te;if(ce!==I||Se!==M||j!==U||Me!==C)e.blendFuncSeparate(gt[ce],gt[Se],gt[j],gt[Me]),I=ce,M=Se,U=j,C=Me;if(He.equals(L)===!1||it!==G)e.blendColor(He.r,He.g,He.b,it),L.copy(He),G=it;f=P,b=!1}function De(P,pe){P.side===tn?Re(e.CULL_FACE):le(e.CULL_FACE);let ce=P.side===ln;if(pe)ce=!ce;Ee(ce),P.blending===Ds&&P.transparent===!1?Ve(Kn):Ve(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let Se=P.stencilWrite;if(o.setTest(Se),Se)o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass);Ue(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):Re(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(P){if(S!==P){if(P)e.frontFace(e.CW);else e.frontFace(e.CCW);S=P}}function _t(P){if(P!==ih){if(le(e.CULL_FACE),P!==R)if(P===Po)e.cullFace(e.BACK);else if(P===sh)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else Re(e.CULL_FACE);R=P}function Ie(P){if(P!==H){if(Z)e.lineWidth(P);H=P}}function Ue(P,pe,ce){if(P){if(le(e.POLYGON_OFFSET_FILL),Y!==pe||W!==ce)e.polygonOffset(pe,ce),Y=pe,W=ce}else Re(e.POLYGON_OFFSET_FILL)}function Et(P){if(P)le(e.SCISSOR_TEST);else Re(e.SCISSOR_TEST)}function Pt(P){if(P===void 0)P=e.TEXTURE0+ee-1;if(fe!==P)e.activeTexture(P),fe=P}function bt(P,pe,ce){if(ce===void 0)if(fe===null)ce=e.TEXTURE0+ee-1;else ce=fe;let Se=ye[ce];if(Se===void 0)Se={type:void 0,texture:void 0},ye[ce]=Se;if(Se.type!==P||Se.texture!==pe){if(fe!==ce)e.activeTexture(ce),fe=ce;e.bindTexture(P,pe||de[P]),Se.type=P,Se.texture=pe}}function w(){let P=ye[fe];if(P!==void 0&&P.type!==void 0)e.bindTexture(P.type,null),P.type=void 0,P.texture=void 0}function g(){try{e.compressedTexImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function B(){try{e.compressedTexImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function K(){try{e.texSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ie(){try{e.texSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function q(){try{e.compressedTexSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ve(){try{e.compressedTexSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function oe(){try{e.texStorage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function we(){try{e.texStorage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Oe(){try{e.texImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ae(){try{e.texImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ue(P){if(Mt.equals(P)===!1)e.scissor(P.x,P.y,P.z,P.w),Mt.copy(P)}function Pe(P){if(tt.equals(P)===!1)e.viewport(P.x,P.y,P.z,P.w),tt.copy(P)}function Ae(P,pe){let ce=c.get(pe);if(ce===void 0)ce=new WeakMap,c.set(pe,ce);let Se=ce.get(P);if(Se===void 0)Se=e.getUniformBlockIndex(pe,P.name),ce.set(P,Se)}function ge(P,pe){let Se=c.get(pe).get(P);if(l.get(pe)!==Se)e.uniformBlockBinding(pe,Se,P.__bindingPointIndex),l.set(pe,Se)}function Xe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),u={},fe=null,ye={},h={},d=new WeakMap,m=[],v=null,x=!1,f=null,p=null,I=null,M=null,T=null,U=null,C=null,L=new Qe(0,0,0),G=0,b=!1,S=null,R=null,H=null,Y=null,W=null,Mt.set(0,0,e.canvas.width,e.canvas.height),tt.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:le,disable:Re,bindFramebuffer:We,drawBuffers:ze,useProgram:wt,setBlending:Ve,setMaterial:De,setFlipSided:Ee,setCullFace:_t,setLineWidth:Ie,setPolygonOffset:Ue,setScissorTest:Et,activeTexture:Pt,bindTexture:bt,unbindTexture:w,compressedTexImage2D:g,compressedTexImage3D:B,texImage2D:Oe,texImage3D:ae,updateUBOMapping:Ae,uniformBlockBinding:ge,texStorage2D:oe,texStorage3D:we,texSubImage2D:K,texSubImage3D:ie,compressedTexSubImage2D:q,compressedTexSubImage3D:ve,scissor:ue,viewport:Pe,reset:Xe}}function B0(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new et,u=new WeakMap,h,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(w){}function v(w,g){return m?new OffscreenCanvas(w,g):Ls("canvas")}function x(w,g,B){let K=1,ie=bt(w);if(ie.width>B||ie.height>B)K=B/Math.max(ie.width,ie.height);if(K<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let q=Math.floor(K*ie.width),ve=Math.floor(K*ie.height);if(h===void 0)h=v(q,ve);let oe=g?v(q,ve):h;return oe.width=q,oe.height=ve,oe.getContext("2d").drawImage(w,0,0,q,ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+q+"x"+ve+")."),oe}else{if("data"in w)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+").");return w}return w}function f(w){return w.generateMipmaps}function p(w){e.generateMipmap(w)}function I(w){if(w.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(w.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function M(w,g,B,K,ie=!1){if(w!==null){if(e[w]!==void 0)return e[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let q=g;if(g===e.RED){if(B===e.FLOAT)q=e.R32F;if(B===e.HALF_FLOAT)q=e.R16F;if(B===e.UNSIGNED_BYTE)q=e.R8}if(g===e.RED_INTEGER){if(B===e.UNSIGNED_BYTE)q=e.R8UI;if(B===e.UNSIGNED_SHORT)q=e.R16UI;if(B===e.UNSIGNED_INT)q=e.R32UI;if(B===e.BYTE)q=e.R8I;if(B===e.SHORT)q=e.R16I;if(B===e.INT)q=e.R32I}if(g===e.RG){if(B===e.FLOAT)q=e.RG32F;if(B===e.HALF_FLOAT)q=e.RG16F;if(B===e.UNSIGNED_BYTE)q=e.RG8}if(g===e.RG_INTEGER){if(B===e.UNSIGNED_BYTE)q=e.RG8UI;if(B===e.UNSIGNED_SHORT)q=e.RG16UI;if(B===e.UNSIGNED_INT)q=e.RG32UI;if(B===e.BYTE)q=e.RG8I;if(B===e.SHORT)q=e.RG16I;if(B===e.INT)q=e.RG32I}if(g===e.RGB_INTEGER){if(B===e.UNSIGNED_BYTE)q=e.RGB8UI;if(B===e.UNSIGNED_SHORT)q=e.RGB16UI;if(B===e.UNSIGNED_INT)q=e.RGB32UI;if(B===e.BYTE)q=e.RGB8I;if(B===e.SHORT)q=e.RGB16I;if(B===e.INT)q=e.RGB32I}if(g===e.RGBA_INTEGER){if(B===e.UNSIGNED_BYTE)q=e.RGBA8UI;if(B===e.UNSIGNED_SHORT)q=e.RGBA16UI;if(B===e.UNSIGNED_INT)q=e.RGBA32UI;if(B===e.BYTE)q=e.RGBA8I;if(B===e.SHORT)q=e.RGBA16I;if(B===e.INT)q=e.RGBA32I}if(g===e.RGB){if(B===e.UNSIGNED_INT_5_9_9_9_REV)q=e.RGB9_E5;if(B===e.UNSIGNED_INT_10F_11F_11F_REV)q=e.R11F_G11F_B10F}if(g===e.RGBA){let ve=ie?ml:rt.getTransfer(K);if(B===e.FLOAT)q=e.RGBA32F;if(B===e.HALF_FLOAT)q=e.RGBA16F;if(B===e.UNSIGNED_BYTE)q=ve===yt?e.SRGB8_ALPHA8:e.RGBA8;if(B===e.UNSIGNED_SHORT_4_4_4_4)q=e.RGBA4;if(B===e.UNSIGNED_SHORT_5_5_5_1)q=e.RGB5_A1}if(q===e.R16F||q===e.R32F||q===e.RG16F||q===e.RG32F||q===e.RGBA16F||q===e.RGBA32F)t.get("EXT_color_buffer_float");return q}function T(w,g){let B;if(w){if(g===null||g===ts||g===ns)B=e.DEPTH24_STENCIL8;else if(g===jn)B=e.DEPTH32F_STENCIL8;else if(g===Os)B=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(g===null||g===ts||g===ns)B=e.DEPTH_COMPONENT24;else if(g===jn)B=e.DEPTH_COMPONENT32F;else if(g===Os)B=e.DEPTH_COMPONENT16;return B}function U(w,g){if(f(w)===!0||w.isFramebufferTexture&&w.minFilter!==ji&&w.minFilter!==yi)return Math.log2(Math.max(g.width,g.height))+1;else if(w.mipmaps!==void 0&&w.mipmaps.length>0)return w.mipmaps.length;else if(w.isCompressedTexture&&Array.isArray(w.image))return g.mipmaps.length;else return 1}function C(w){let g=w.target;if(g.removeEventListener("dispose",C),G(g),g.isVideoTexture)u.delete(g)}function L(w){let g=w.target;g.removeEventListener("dispose",L),S(g)}function G(w){let g=i.get(w);if(g.__webglInit===void 0)return;let B=w.source,K=d.get(B);if(K){let ie=K[g.__cacheKey];if(ie.usedTimes--,ie.usedTimes===0)b(w);if(Object.keys(K).length===0)d.delete(B)}i.remove(w)}function b(w){let g=i.get(w);e.deleteTexture(g.__webglTexture);let B=w.source,K=d.get(B);delete K[g.__cacheKey],a.memory.textures--}function S(w){let g=i.get(w);if(w.depthTexture)w.depthTexture.dispose(),i.remove(w.depthTexture);if(w.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(g.__webglFramebuffer[K]))for(let ie=0;ie<g.__webglFramebuffer[K].length;ie++)e.deleteFramebuffer(g.__webglFramebuffer[K][ie]);else e.deleteFramebuffer(g.__webglFramebuffer[K]);if(g.__webglDepthbuffer)e.deleteRenderbuffer(g.__webglDepthbuffer[K])}else{if(Array.isArray(g.__webglFramebuffer))for(let K=0;K<g.__webglFramebuffer.length;K++)e.deleteFramebuffer(g.__webglFramebuffer[K]);else e.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer)e.deleteRenderbuffer(g.__webglDepthbuffer);if(g.__webglMultisampledFramebuffer)e.deleteFramebuffer(g.__webglMultisampledFramebuffer);if(g.__webglColorRenderbuffer){for(let K=0;K<g.__webglColorRenderbuffer.length;K++)if(g.__webglColorRenderbuffer[K])e.deleteRenderbuffer(g.__webglColorRenderbuffer[K])}if(g.__webglDepthRenderbuffer)e.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let B=w.textures;for(let K=0,ie=B.length;K<ie;K++){let q=i.get(B[K]);if(q.__webglTexture)e.deleteTexture(q.__webglTexture),a.memory.textures--;i.remove(B[K])}i.remove(w)}let R=0;function H(){R=0}function Y(){let w=R;if(w>=s.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures);return R+=1,w}function W(w){let g=[];return g.push(w.wrapS),g.push(w.wrapT),g.push(w.wrapR||0),g.push(w.magFilter),g.push(w.minFilter),g.push(w.anisotropy),g.push(w.internalFormat),g.push(w.format),g.push(w.type),g.push(w.generateMipmaps),g.push(w.premultiplyAlpha),g.push(w.flipY),g.push(w.unpackAlignment),g.push(w.colorSpace),g.join()}function ee(w,g){let B=i.get(w);if(w.isVideoTexture)Et(w);if(w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&B.__version!==w.version){let K=w.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{de(B,w,g);return}}else if(w.isExternalTexture)B.__webglTexture=w.sourceTexture?w.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,B.__webglTexture,e.TEXTURE0+g)}function Z(w,g){let B=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){de(B,w,g);return}n.bindTexture(e.TEXTURE_2D_ARRAY,B.__webglTexture,e.TEXTURE0+g)}function re(w,g){let B=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){de(B,w,g);return}n.bindTexture(e.TEXTURE_3D,B.__webglTexture,e.TEXTURE0+g)}function X(w,g){let B=i.get(w);if(w.version>0&&B.__version!==w.version){le(B,w,g);return}n.bindTexture(e.TEXTURE_CUBE_MAP,B.__webglTexture,e.TEXTURE0+g)}let fe={[Uh]:e.REPEAT,[Fh]:e.CLAMP_TO_EDGE,[Oh]:e.MIRRORED_REPEAT},ye={[ji]:e.NEAREST,[Bh]:e.NEAREST_MIPMAP_NEAREST,[Fs]:e.NEAREST_MIPMAP_LINEAR,[yi]:e.LINEAR,[ra]:e.LINEAR_MIPMAP_NEAREST,[es]:e.LINEAR_MIPMAP_LINEAR},ke={[Jh]:e.NEVER,[nu]:e.ALWAYS,[Kh]:e.LESS,[gl]:e.LEQUAL,[Qh]:e.EQUAL,[tu]:e.GEQUAL,[jh]:e.GREATER,[eu]:e.NOTEQUAL};function je(w,g){if(g.type===jn&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===yi||g.magFilter===ra||g.magFilter===Fs||g.magFilter===es||g.minFilter===yi||g.minFilter===ra||g.minFilter===Fs||g.minFilter===es))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(e.texParameteri(w,e.TEXTURE_WRAP_S,fe[g.wrapS]),e.texParameteri(w,e.TEXTURE_WRAP_T,fe[g.wrapT]),w===e.TEXTURE_3D||w===e.TEXTURE_2D_ARRAY)e.texParameteri(w,e.TEXTURE_WRAP_R,fe[g.wrapR]);if(e.texParameteri(w,e.TEXTURE_MAG_FILTER,ye[g.magFilter]),e.texParameteri(w,e.TEXTURE_MIN_FILTER,ye[g.minFilter]),g.compareFunction)e.texParameteri(w,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(w,e.TEXTURE_COMPARE_FUNC,ke[g.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===ji)return;if(g.minFilter!==Fs&&g.minFilter!==es)return;if(g.type===jn&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||i.get(g).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");e.texParameterf(w,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),i.get(g).__currentAnisotropy=g.anisotropy}}}function Mt(w,g){let B=!1;if(w.__webglInit===void 0)w.__webglInit=!0,g.addEventListener("dispose",C);let K=g.source,ie=d.get(K);if(ie===void 0)ie={},d.set(K,ie);let q=W(g);if(q!==w.__cacheKey){if(ie[q]===void 0)ie[q]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,B=!0;ie[q].usedTimes++;let ve=ie[w.__cacheKey];if(ve!==void 0){if(ie[w.__cacheKey].usedTimes--,ve.usedTimes===0)b(g)}w.__cacheKey=q,w.__webglTexture=ie[q].texture}return B}function tt(w,g,B){return Math.floor(Math.floor(w/B)/g)}function J(w,g,B,K){let q=w.updateRanges;if(q.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,g.width,g.height,B,K,g.data);else{q.sort((ae,ue)=>ae.start-ue.start);let ve=0;for(let ae=1;ae<q.length;ae++){let ue=q[ve],Pe=q[ae],Ae=ue.start+ue.count,ge=tt(Pe.start,g.width,4),Xe=tt(ue.start,g.width,4);if(Pe.start<=Ae+1&&ge===Xe&&tt(Pe.start+Pe.count-1,g.width,4)===ge)ue.count=Math.max(ue.count,Pe.start+Pe.count-ue.start);else++ve,q[ve]=Pe}q.length=ve+1;let oe=e.getParameter(e.UNPACK_ROW_LENGTH),we=e.getParameter(e.UNPACK_SKIP_PIXELS),Oe=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,g.width);for(let ae=0,ue=q.length;ae<ue;ae++){let Pe=q[ae],Ae=Math.floor(Pe.start/4),ge=Math.ceil(Pe.count/4),Xe=Ae%g.width,P=Math.floor(Ae/g.width),pe=ge,ce=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Xe),e.pixelStorei(e.UNPACK_SKIP_ROWS,P),n.texSubImage2D(e.TEXTURE_2D,0,Xe,P,pe,1,B,K,g.data)}w.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,oe),e.pixelStorei(e.UNPACK_SKIP_PIXELS,we),e.pixelStorei(e.UNPACK_SKIP_ROWS,Oe)}}function de(w,g,B){let K=e.TEXTURE_2D;if(g.isDataArrayTexture||g.isCompressedArrayTexture)K=e.TEXTURE_2D_ARRAY;if(g.isData3DTexture)K=e.TEXTURE_3D;let ie=Mt(w,g),q=g.source;n.bindTexture(K,w.__webglTexture,e.TEXTURE0+B);let ve=i.get(q);if(q.version!==ve.__version||ie===!0){n.activeTexture(e.TEXTURE0+B);let oe=rt.getPrimaries(rt.workingColorSpace),we=g.colorSpace===xi?null:rt.getPrimaries(g.colorSpace),Oe=g.colorSpace===xi||oe===we?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let ae=x(g.image,!1,s.maxTextureSize);ae=Pt(g,ae);let ue=r.convert(g.format,g.colorSpace),Pe=r.convert(g.type),Ae=M(g.internalFormat,ue,Pe,g.colorSpace,g.isVideoTexture);je(K,g);let ge,Xe=g.mipmaps,P=g.isVideoTexture!==!0,pe=ve.__version===void 0||ie===!0,ce=q.dataReady,Se=U(g,ae);if(g.isDepthTexture){if(Ae=T(g.format===ks,g.type),pe)if(P)n.texStorage2D(e.TEXTURE_2D,1,Ae,ae.width,ae.height);else n.texImage2D(e.TEXTURE_2D,0,Ae,ae.width,ae.height,0,ue,Pe,null)}else if(g.isDataTexture)if(Xe.length>0){if(P&&pe)n.texStorage2D(e.TEXTURE_2D,Se,Ae,Xe[0].width,Xe[0].height);for(let te=0,j=Xe.length;te<j;te++)if(ge=Xe[te],P){if(ce)n.texSubImage2D(e.TEXTURE_2D,te,0,0,ge.width,ge.height,ue,Pe,ge.data)}else n.texImage2D(e.TEXTURE_2D,te,Ae,ge.width,ge.height,0,ue,Pe,ge.data);g.generateMipmaps=!1}else if(P){if(pe)n.texStorage2D(e.TEXTURE_2D,Se,Ae,ae.width,ae.height);if(ce)J(g,ae,ue,Pe)}else n.texImage2D(e.TEXTURE_2D,0,Ae,ae.width,ae.height,0,ue,Pe,ae.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){if(P&&pe)n.texStorage3D(e.TEXTURE_2D_ARRAY,Se,Ae,Xe[0].width,Xe[0].height,ae.depth);for(let te=0,j=Xe.length;te<j;te++)if(ge=Xe[te],g.format!==En)if(ue!==null)if(P){if(ce)if(g.layerUpdates.size>0){let Me=Hl(ge.width,ge.height,g.format,g.type);for(let He of g.layerUpdates){let it=ge.data.subarray(He*Me/ge.data.BYTES_PER_ELEMENT,(He+1)*Me/ge.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,te,0,0,He,ge.width,ge.height,1,ue,it)}g.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,te,0,0,0,ge.width,ge.height,ae.depth,ue,ge.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,te,Ae,ge.width,ge.height,ae.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(P){if(ce)n.texSubImage3D(e.TEXTURE_2D_ARRAY,te,0,0,0,ge.width,ge.height,ae.depth,ue,Pe,ge.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,te,Ae,ge.width,ge.height,ae.depth,0,ue,Pe,ge.data)}else{if(P&&pe)n.texStorage2D(e.TEXTURE_2D,Se,Ae,Xe[0].width,Xe[0].height);for(let te=0,j=Xe.length;te<j;te++)if(ge=Xe[te],g.format!==En)if(ue!==null)if(P){if(ce)n.compressedTexSubImage2D(e.TEXTURE_2D,te,0,0,ge.width,ge.height,ue,ge.data)}else n.compressedTexImage2D(e.TEXTURE_2D,te,Ae,ge.width,ge.height,0,ge.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(P){if(ce)n.texSubImage2D(e.TEXTURE_2D,te,0,0,ge.width,ge.height,ue,Pe,ge.data)}else n.texImage2D(e.TEXTURE_2D,te,Ae,ge.width,ge.height,0,ue,Pe,ge.data)}else if(g.isDataArrayTexture)if(P){if(pe)n.texStorage3D(e.TEXTURE_2D_ARRAY,Se,Ae,ae.width,ae.height,ae.depth);if(ce)if(g.layerUpdates.size>0){let te=Hl(ae.width,ae.height,g.format,g.type);for(let j of g.layerUpdates){let Me=ae.data.subarray(j*te/ae.data.BYTES_PER_ELEMENT,(j+1)*te/ae.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,j,ae.width,ae.height,1,ue,Pe,Me)}g.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,ue,Pe,ae.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Ae,ae.width,ae.height,ae.depth,0,ue,Pe,ae.data);else if(g.isData3DTexture)if(P){if(pe)n.texStorage3D(e.TEXTURE_3D,Se,Ae,ae.width,ae.height,ae.depth);if(ce)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,ue,Pe,ae.data)}else n.texImage3D(e.TEXTURE_3D,0,Ae,ae.width,ae.height,ae.depth,0,ue,Pe,ae.data);else if(g.isFramebufferTexture){if(pe)if(P)n.texStorage2D(e.TEXTURE_2D,Se,Ae,ae.width,ae.height);else{let te=ae.width,j=ae.height;for(let Me=0;Me<Se;Me++)n.texImage2D(e.TEXTURE_2D,Me,Ae,te,j,0,ue,Pe,null),te>>=1,j>>=1}}else if(Xe.length>0){if(P&&pe){let te=bt(Xe[0]);n.texStorage2D(e.TEXTURE_2D,Se,Ae,te.width,te.height)}for(let te=0,j=Xe.length;te<j;te++)if(ge=Xe[te],P){if(ce)n.texSubImage2D(e.TEXTURE_2D,te,0,0,ue,Pe,ge)}else n.texImage2D(e.TEXTURE_2D,te,Ae,ue,Pe,ge);g.generateMipmaps=!1}else if(P){if(pe){let te=bt(ae);n.texStorage2D(e.TEXTURE_2D,Se,Ae,te.width,te.height)}if(ce)n.texSubImage2D(e.TEXTURE_2D,0,0,0,ue,Pe,ae)}else n.texImage2D(e.TEXTURE_2D,0,Ae,ue,Pe,ae);if(f(g))p(K);if(ve.__version=q.version,g.onUpdate)g.onUpdate(g)}w.__version=g.version}function le(w,g,B){if(g.image.length!==6)return;let K=Mt(w,g),ie=g.source;n.bindTexture(e.TEXTURE_CUBE_MAP,w.__webglTexture,e.TEXTURE0+B);let q=i.get(ie);if(ie.version!==q.__version||K===!0){n.activeTexture(e.TEXTURE0+B);let ve=rt.getPrimaries(rt.workingColorSpace),oe=g.colorSpace===xi?null:rt.getPrimaries(g.colorSpace),we=g.colorSpace===xi||ve===oe?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let Oe=g.isCompressedTexture||g.image[0].isCompressedTexture,ae=g.image[0]&&g.image[0].isDataTexture,ue=[];for(let j=0;j<6;j++){if(!Oe&&!ae)ue[j]=x(g.image[j],!0,s.maxCubemapSize);else ue[j]=ae?g.image[j].image:g.image[j];ue[j]=Pt(g,ue[j])}let Pe=ue[0],Ae=r.convert(g.format,g.colorSpace),ge=r.convert(g.type),Xe=M(g.internalFormat,Ae,ge,g.colorSpace),P=g.isVideoTexture!==!0,pe=q.__version===void 0||K===!0,ce=ie.dataReady,Se=U(g,Pe);je(e.TEXTURE_CUBE_MAP,g);let te;if(Oe){if(P&&pe)n.texStorage2D(e.TEXTURE_CUBE_MAP,Se,Xe,Pe.width,Pe.height);for(let j=0;j<6;j++){te=ue[j].mipmaps;for(let Me=0;Me<te.length;Me++){let He=te[Me];if(g.format!==En)if(Ae!==null)if(P){if(ce)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,Me,0,0,He.width,He.height,Ae,He.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,Me,Xe,He.width,He.height,0,He.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(P){if(ce)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,Me,0,0,He.width,He.height,Ae,ge,He.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,Me,Xe,He.width,He.height,0,Ae,ge,He.data)}}}else{if(te=g.mipmaps,P&&pe){if(te.length>0)Se++;let j=bt(ue[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Se,Xe,j.width,j.height)}for(let j=0;j<6;j++)if(ae){if(P){if(ce)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ue[j].width,ue[j].height,Ae,ge,ue[j].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Xe,ue[j].width,ue[j].height,0,Ae,ge,ue[j].data);for(let Me=0;Me<te.length;Me++){let it=te[Me].image[j].image;if(P){if(ce)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,Me+1,0,0,it.width,it.height,Ae,ge,it.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,Me+1,Xe,it.width,it.height,0,Ae,ge,it.data)}}else{if(P){if(ce)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ae,ge,ue[j])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Xe,Ae,ge,ue[j]);for(let Me=0;Me<te.length;Me++){let He=te[Me];if(P){if(ce)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,Me+1,0,0,Ae,ge,He.image[j])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+j,Me+1,Xe,Ae,ge,He.image[j])}}}if(f(g))p(e.TEXTURE_CUBE_MAP);if(q.__version=ie.version,g.onUpdate)g.onUpdate(g)}w.__version=g.version}function Re(w,g,B,K,ie,q){let ve=r.convert(B.format,B.colorSpace),oe=r.convert(B.type),we=M(B.internalFormat,ve,oe,B.colorSpace),Oe=i.get(g),ae=i.get(B);if(ae.__renderTarget=g,!Oe.__hasExternalTextures){let ue=Math.max(1,g.width>>q),Pe=Math.max(1,g.height>>q);if(ie===e.TEXTURE_3D||ie===e.TEXTURE_2D_ARRAY)n.texImage3D(ie,q,we,ue,Pe,g.depth,0,ve,oe,null);else n.texImage2D(ie,q,we,ue,Pe,0,ve,oe,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,w),Ue(g))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,K,ie,ae.__webglTexture,0,Ie(g));else if(ie===e.TEXTURE_2D||ie>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,K,ie,ae.__webglTexture,q);n.bindFramebuffer(e.FRAMEBUFFER,null)}function We(w,g,B){if(e.bindRenderbuffer(e.RENDERBUFFER,w),g.depthBuffer){let K=g.depthTexture,ie=K&&K.isDepthTexture?K.type:null,q=T(g.stencilBuffer,ie),ve=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,oe=Ie(g);if(Ue(g))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,oe,q,g.width,g.height);else if(B)e.renderbufferStorageMultisample(e.RENDERBUFFER,oe,q,g.width,g.height);else e.renderbufferStorage(e.RENDERBUFFER,q,g.width,g.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,ve,e.RENDERBUFFER,w)}else{let K=g.textures;for(let ie=0;ie<K.length;ie++){let q=K[ie],ve=r.convert(q.format,q.colorSpace),oe=r.convert(q.type),we=M(q.internalFormat,ve,oe,q.colorSpace),Oe=Ie(g);if(B&&Ue(g)===!1)e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe,we,g.width,g.height);else if(Ue(g))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe,we,g.width,g.height);else e.renderbufferStorage(e.RENDERBUFFER,we,g.width,g.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ze(w,g){if(g&&g.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,w),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(g.depthTexture);if(K.__renderTarget=g,!K.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0;ee(g.depthTexture,0);let ie=K.__webglTexture,q=Ie(g);if(g.depthTexture.format===aa)if(Ue(g))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ie,0,q);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ie,0);else if(g.depthTexture.format===ks)if(Ue(g))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ie,0,q);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ie,0);else throw Error("Unknown depthTexture format")}function wt(w){let g=i.get(w),B=w.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==w.depthTexture){let K=w.depthTexture;if(g.__depthDisposeCallback)g.__depthDisposeCallback();if(K){let ie=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,K.removeEventListener("dispose",ie)};K.addEventListener("dispose",ie),g.__depthDisposeCallback=ie}g.__boundDepthTexture=K}if(w.depthTexture&&!g.__autoAllocateDepthBuffer){if(B)throw Error("target.depthTexture not supported in Cube render targets");let K=w.texture.mipmaps;if(K&&K.length>0)ze(g.__webglFramebuffer[0],w);else ze(g.__webglFramebuffer,w)}else if(B){g.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[K]),g.__webglDepthbuffer[K]===void 0)g.__webglDepthbuffer[K]=e.createRenderbuffer(),We(g.__webglDepthbuffer[K],w,!1);else{let ie=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,q=g.__webglDepthbuffer[K];e.bindRenderbuffer(e.RENDERBUFFER,q),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,q)}}else{let K=w.texture.mipmaps;if(K&&K.length>0)n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer);if(g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=e.createRenderbuffer(),We(g.__webglDepthbuffer,w,!1);else{let ie=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,q=g.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,q),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,q)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function A(w,g,B){let K=i.get(w);if(g!==void 0)Re(K.__webglFramebuffer,w,w.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(B!==void 0)wt(w)}function gt(w){let g=w.texture,B=i.get(w),K=i.get(g);w.addEventListener("dispose",L);let ie=w.textures,q=w.isWebGLCubeRenderTarget===!0,ve=ie.length>1;if(!ve){if(K.__webglTexture===void 0)K.__webglTexture=e.createTexture();K.__version=g.version,a.memory.textures++}if(q){B.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(g.mipmaps&&g.mipmaps.length>0){B.__webglFramebuffer[oe]=[];for(let we=0;we<g.mipmaps.length;we++)B.__webglFramebuffer[oe][we]=e.createFramebuffer()}else B.__webglFramebuffer[oe]=e.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){B.__webglFramebuffer=[];for(let oe=0;oe<g.mipmaps.length;oe++)B.__webglFramebuffer[oe]=e.createFramebuffer()}else B.__webglFramebuffer=e.createFramebuffer();if(ve)for(let oe=0,we=ie.length;oe<we;oe++){let Oe=i.get(ie[oe]);if(Oe.__webglTexture===void 0)Oe.__webglTexture=e.createTexture(),a.memory.textures++}if(w.samples>0&&Ue(w)===!1){B.__webglMultisampledFramebuffer=e.createFramebuffer(),B.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let oe=0;oe<ie.length;oe++){let we=ie[oe];B.__webglColorRenderbuffer[oe]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,B.__webglColorRenderbuffer[oe]);let Oe=r.convert(we.format,we.colorSpace),ae=r.convert(we.type),ue=M(we.internalFormat,Oe,ae,we.colorSpace,w.isXRRenderTarget===!0),Pe=Ie(w);e.renderbufferStorageMultisample(e.RENDERBUFFER,Pe,ue,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+oe,e.RENDERBUFFER,B.__webglColorRenderbuffer[oe])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),w.depthBuffer)B.__webglDepthRenderbuffer=e.createRenderbuffer(),We(B.__webglDepthRenderbuffer,w,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(q){n.bindTexture(e.TEXTURE_CUBE_MAP,K.__webglTexture),je(e.TEXTURE_CUBE_MAP,g);for(let oe=0;oe<6;oe++)if(g.mipmaps&&g.mipmaps.length>0)for(let we=0;we<g.mipmaps.length;we++)Re(B.__webglFramebuffer[oe][we],w,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,we);else Re(B.__webglFramebuffer[oe],w,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);if(f(g))p(e.TEXTURE_CUBE_MAP);n.unbindTexture()}else if(ve){for(let oe=0,we=ie.length;oe<we;oe++){let Oe=ie[oe],ae=i.get(Oe),ue=e.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)ue=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(ue,ae.__webglTexture),je(ue,Oe),Re(B.__webglFramebuffer,w,Oe,e.COLOR_ATTACHMENT0+oe,ue,0),f(Oe))p(ue)}n.unbindTexture()}else{let oe=e.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)oe=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(oe,K.__webglTexture),je(oe,g),g.mipmaps&&g.mipmaps.length>0)for(let we=0;we<g.mipmaps.length;we++)Re(B.__webglFramebuffer[we],w,g,e.COLOR_ATTACHMENT0,oe,we);else Re(B.__webglFramebuffer,w,g,e.COLOR_ATTACHMENT0,oe,0);if(f(g))p(oe);n.unbindTexture()}if(w.depthBuffer)wt(w)}function Ve(w){let g=w.textures;for(let B=0,K=g.length;B<K;B++){let ie=g[B];if(f(ie)){let q=I(w),ve=i.get(ie).__webglTexture;n.bindTexture(q,ve),p(q),n.unbindTexture()}}}let De=[],Ee=[];function _t(w){if(w.samples>0){if(Ue(w)===!1){let{textures:g,width:B,height:K}=w,ie=e.COLOR_BUFFER_BIT,q=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ve=i.get(w),oe=g.length>1;if(oe)for(let Oe=0;Oe<g.length;Oe++)n.bindFramebuffer(e.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Oe,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ve.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Oe,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);let we=w.texture.mipmaps;if(we&&we.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Oe=0;Oe<g.length;Oe++){if(w.resolveDepthBuffer){if(w.depthBuffer)ie|=e.DEPTH_BUFFER_BIT;if(w.stencilBuffer&&w.resolveStencilBuffer)ie|=e.STENCIL_BUFFER_BIT}if(oe){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ve.__webglColorRenderbuffer[Oe]);let ae=i.get(g[Oe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ae,0)}if(e.blitFramebuffer(0,0,B,K,0,0,B,K,ie,e.NEAREST),l===!0){if(De.length=0,Ee.length=0,De.push(e.COLOR_ATTACHMENT0+Oe),w.depthBuffer&&w.resolveDepthBuffer===!1)De.push(q),Ee.push(q),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ee);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,De)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),oe)for(let Oe=0;Oe<g.length;Oe++){n.bindFramebuffer(e.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Oe,e.RENDERBUFFER,ve.__webglColorRenderbuffer[Oe]);let ae=i.get(g[Oe]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ve.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Oe,e.TEXTURE_2D,ae,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let g=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[g])}}}function Ie(w){return Math.min(s.maxSamples,w.samples)}function Ue(w){let g=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function Et(w){let g=a.render.frame;if(u.get(w)!==g)u.set(w,g),w.update()}function Pt(w,g){let{colorSpace:B,format:K,type:ie}=w;if(w.isCompressedTexture===!0||w.isVideoTexture===!0)return g;if(B!==zs&&B!==xi)if(rt.getTransfer(B)===yt){if(K!==En||ie!==Qn)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",B);return g}function bt(w){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement)c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height;else if(typeof VideoFrame<"u"&&w instanceof VideoFrame)c.width=w.displayWidth,c.height=w.displayHeight;else c.width=w.width,c.height=w.height;return c}this.allocateTextureUnit=Y,this.resetTextureUnits=H,this.setTexture2D=ee,this.setTexture2DArray=Z,this.setTexture3D=re,this.setTextureCube=X,this.rebindTextures=A,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=Ve,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=Ue}function k0(e,t){function n(i,s=xi){let r,a=rt.getTransfer(s);if(i===Qn)return e.UNSIGNED_BYTE;if(i===Fo)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Oo)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Hh)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Gh)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===kh)return e.BYTE;if(i===zh)return e.SHORT;if(i===Os)return e.UNSIGNED_SHORT;if(i===Uo)return e.INT;if(i===ts)return e.UNSIGNED_INT;if(i===jn)return e.FLOAT;if(i===Bs)return e.HALF_FLOAT;if(i===Wh)return e.ALPHA;if(i===Vh)return e.RGB;if(i===En)return e.RGBA;if(i===aa)return e.DEPTH_COMPONENT;if(i===ks)return e.DEPTH_STENCIL;if(i===Xh)return e.RED;if(i===Bo)return e.RED_INTEGER;if(i===qh)return e.RG;if(i===ko)return e.RG_INTEGER;if(i===zo)return e.RGBA_INTEGER;if(i===oa||i===la||i===ca||i===ha)if(a===yt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===la)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ho||i===Go||i===Wo||i===Vo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ho)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Go)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xo||i===qo||i===$o)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Xo||i===qo)return a===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===$o)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Yo||i===Zo||i===Jo||i===Ko||i===Qo||i===jo||i===el||i===tl||i===nl||i===il||i===sl||i===rl||i===al||i===ol)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Yo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Zo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Jo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ko)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Qo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===jo)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===el)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===tl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===il)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===al)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ol)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ll||i===cl||i===hl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ll)return a===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ul||i===dl||i===fl||i===pl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ul)return r.COMPRESSED_RED_RGTC1_EXT;if(i===dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===ns)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var z0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H0=`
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

}`;class Vu{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xa(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new wn({vertexShader:z0,fragmentShader:H0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ge(new nn(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Xu extends ti{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,u=null,h=null,d=null,m=null,v=typeof XRWebGLBinding<"u",x=new Vu,f={},p=t.getContextAttributes(),I=null,M=null,T=[],U=[],C=new et,L=null,G=new qt;G.viewport=new dt;let b=new qt;b.viewport=new dt;let S=[G,b],R=new Bl,H=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let de=T[J];if(de===void 0)de=new Xs,T[J]=de;return de.getTargetRaySpace()},this.getControllerGrip=function(J){let de=T[J];if(de===void 0)de=new Xs,T[J]=de;return de.getGripSpace()},this.getHand=function(J){let de=T[J];if(de===void 0)de=new Xs,T[J]=de;return de.getHandSpace()};function W(J){let de=U.indexOf(J.inputSource);if(de===-1)return;let le=T[de];if(le!==void 0)le.update(J.inputSource,J.frame,l||r),le.dispatchEvent({type:J.type,data:J.inputSource})}function ee(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",ee),i.removeEventListener("inputsourceschange",Z);for(let J=0;J<T.length;J++){let de=U[J];if(de===null)continue;U[J]=null,T[J].disconnect(de)}H=null,Y=null,x.reset();for(let J in f)delete f[J];e.setRenderTarget(I),d=null,h=null,u=null,i=null,M=null,tt.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){if(s=J,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){if(a=J,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){if(u===null&&v)u=new XRWebGLBinding(i,t);return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(I=e.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",ee),i.addEventListener("inputsourceschange",Z),p.xrCompatible!==!0)await t.makeXRCompatible();if(L=e.getPixelRatio(),e.getSize(C),!(v&&("createProjectionLayer"in XRWebGLBinding.prototype))){let le={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,le),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new zn(d.framebufferWidth,d.framebufferHeight,{format:En,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let le=null,Re=null,We=null;if(p.depth)We=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=p.stencil?ks:aa,Re=p.stencil?ns:ts;let ze={colorFormat:t.RGBA8,depthFormat:We,scaleFactor:s};u=this.getBinding(),h=u.createProjectionLayer(ze),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new zn(h.textureWidth,h.textureHeight,{format:En,type:Qn,depthTexture:new ya(h.textureWidth,h.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),tt.setContext(i),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Z(J){for(let de=0;de<J.removed.length;de++){let le=J.removed[de],Re=U.indexOf(le);if(Re>=0)U[Re]=null,T[Re].disconnect(le)}for(let de=0;de<J.added.length;de++){let le=J.added[de],Re=U.indexOf(le);if(Re===-1){for(let ze=0;ze<T.length;ze++)if(ze>=U.length){U.push(le),Re=ze;break}else if(U[ze]===null){U[ze]=le,Re=ze;break}if(Re===-1)break}let We=T[Re];if(We)We.connect(le)}}let re=new O,X=new O;function fe(J,de,le){re.setFromMatrixPosition(de.matrixWorld),X.setFromMatrixPosition(le.matrixWorld);let Re=re.distanceTo(X),We=de.projectionMatrix.elements,ze=le.projectionMatrix.elements,wt=We[14]/(We[10]-1),A=We[14]/(We[10]+1),gt=(We[9]+1)/We[5],Ve=(We[9]-1)/We[5],De=(We[8]-1)/We[0],Ee=(ze[8]+1)/ze[0],_t=wt*De,Ie=wt*Ee,Ue=Re/(-De+Ee),Et=Ue*-De;if(de.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Et),J.translateZ(Ue),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),We[10]===-1)J.projectionMatrix.copy(de.projectionMatrix),J.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{let Pt=wt+Ue,bt=A+Ue,w=_t-Et,g=Ie+(Re-Et),B=gt*A/bt*Pt,K=Ve*A/bt*Pt;J.projectionMatrix.makePerspective(w,g,B,K,Pt,bt),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ye(J,de){if(de===null)J.matrixWorld.copy(J.matrix);else J.matrixWorld.multiplyMatrices(de.matrixWorld,J.matrix);J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let{near:de,far:le}=J;if(x.texture!==null){if(x.depthNear>0)de=x.depthNear;if(x.depthFar>0)le=x.depthFar}if(R.near=b.near=G.near=de,R.far=b.far=G.far=le,H!==R.near||Y!==R.far)i.updateRenderState({depthNear:R.near,depthFar:R.far}),H=R.near,Y=R.far;R.layers.mask=J.layers.mask|6,G.layers.mask=R.layers.mask&3,b.layers.mask=R.layers.mask&5;let Re=J.parent,We=R.cameras;ye(R,Re);for(let ze=0;ze<We.length;ze++)ye(We[ze],Re);if(We.length===2)fe(R,G,b);else R.projectionMatrix.copy(G.projectionMatrix);ke(J,R,Re)};function ke(J,de,le){if(le===null)J.matrix.copy(de.matrixWorld);else J.matrix.copy(le.matrixWorld),J.matrix.invert(),J.matrix.multiply(de.matrixWorld);if(J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(de.projectionMatrix),J.projectionMatrixInverse.copy(de.projectionMatrixInverse),J.isPerspectiveCamera)J.fov=Zr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1}this.getCamera=function(){return R},this.getFoveation=function(){if(h===null&&d===null)return;return o},this.setFoveation=function(J){if(o=J,h!==null)h.fixedFoveation=J;if(d!==null&&d.fixedFoveation!==void 0)d.fixedFoveation=J},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(R)},this.getCameraTexture=function(J){return f[J]};let je=null;function Mt(J,de){if(c=de.getViewerPose(l||r),m=de,c!==null){let le=c.views;if(d!==null)e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M);let Re=!1;if(le.length!==R.cameras.length)R.cameras.length=0,Re=!0;for(let A=0;A<le.length;A++){let gt=le[A],Ve=null;if(d!==null)Ve=d.getViewport(gt);else{let Ee=u.getViewSubImage(h,gt);if(Ve=Ee.viewport,A===0)e.setRenderTargetTextures(M,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(M)}let De=S[A];if(De===void 0)De=new qt,De.layers.enable(A),De.viewport=new dt,S[A]=De;if(De.matrix.fromArray(gt.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(gt.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),A===0)R.matrix.copy(De.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale);if(Re===!0)R.cameras.push(De)}let We=i.enabledFeatures;if(We&&We.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let A=u.getDepthInformation(le[0]);if(A&&A.isValid&&A.texture)x.init(A,i.renderState)}if(We&&We.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let A=0;A<le.length;A++){let gt=le[A].camera;if(gt){let Ve=f[gt];if(!Ve)Ve=new xa,f[gt]=Ve;let De=u.getCameraImage(gt);Ve.sourceTexture=De}}}}for(let le=0;le<T.length;le++){let Re=U[le],We=T[le];if(Re!==null&&We!==void 0)We.update(Re,de,l||r)}if(je)je(J,de);if(de.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:de});m=null}let tt=new Nu;tt.setAnimationLoop(Mt),this.setAnimationLoop=function(J){je=J},this.dispose=function(){}}}var Ti=new vn,G0=new St;function W0(e,t){function n(f,p){if(f.matrixAutoUpdate===!0)f.updateMatrix();p.value.copy(f.matrix)}function i(f,p){if(p.color.getRGB(f.fogColor.value,bl(e)),p.isFog)f.fogNear.value=p.near,f.fogFar.value=p.far;else if(p.isFogExp2)f.fogDensity.value=p.density}function s(f,p,I,M,T){if(p.isMeshBasicMaterial)r(f,p);else if(p.isMeshLambertMaterial)r(f,p);else if(p.isMeshToonMaterial)r(f,p),h(f,p);else if(p.isMeshPhongMaterial)r(f,p),u(f,p);else if(p.isMeshStandardMaterial){if(r(f,p),d(f,p),p.isMeshPhysicalMaterial)m(f,p,T)}else if(p.isMeshMatcapMaterial)r(f,p),v(f,p);else if(p.isMeshDepthMaterial)r(f,p);else if(p.isMeshDistanceMaterial)r(f,p),x(f,p);else if(p.isMeshNormalMaterial)r(f,p);else if(p.isLineBasicMaterial){if(a(f,p),p.isLineDashedMaterial)o(f,p)}else if(p.isPointsMaterial)l(f,p,I,M);else if(p.isSpriteMaterial)c(f,p);else if(p.isShadowMaterial)f.color.value.copy(p.color),f.opacity.value=p.opacity;else if(p.isShaderMaterial)p.uniformsNeedUpdate=!1}function r(f,p){if(f.opacity.value=p.opacity,p.color)f.diffuse.value.copy(p.color);if(p.emissive)f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity);if(p.map)f.map.value=p.map,n(p.map,f.mapTransform);if(p.alphaMap)f.alphaMap.value=p.alphaMap,n(p.alphaMap,f.alphaMapTransform);if(p.bumpMap){if(f.bumpMap.value=p.bumpMap,n(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===ln)f.bumpScale.value*=-1}if(p.normalMap){if(f.normalMap.value=p.normalMap,n(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===ln)f.normalScale.value.negate()}if(p.displacementMap)f.displacementMap.value=p.displacementMap,n(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias;if(p.emissiveMap)f.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,f.emissiveMapTransform);if(p.specularMap)f.specularMap.value=p.specularMap,n(p.specularMap,f.specularMapTransform);if(p.alphaTest>0)f.alphaTest.value=p.alphaTest;let I=t.get(p),{envMap:M,envMapRotation:T}=I;if(M){if(f.envMap.value=M,Ti.copy(T),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1)Ti.y*=-1,Ti.z*=-1;f.envMapRotation.value.setFromMatrix4(G0.makeRotationFromEuler(Ti)),f.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio}if(p.lightMap)f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,f.lightMapTransform);if(p.aoMap)f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,f.aoMapTransform)}function a(f,p){if(f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map)f.map.value=p.map,n(p.map,f.mapTransform)}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,I,M){if(f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*I,f.scale.value=M*0.5,p.map)f.map.value=p.map,n(p.map,f.uvTransform);if(p.alphaMap)f.alphaMap.value=p.alphaMap,n(p.alphaMap,f.alphaMapTransform);if(p.alphaTest>0)f.alphaTest.value=p.alphaTest}function c(f,p){if(f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map)f.map.value=p.map,n(p.map,f.mapTransform);if(p.alphaMap)f.alphaMap.value=p.alphaMap,n(p.alphaMap,f.alphaMapTransform);if(p.alphaTest>0)f.alphaTest.value=p.alphaTest}function u(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,0.0001)}function h(f,p){if(p.gradientMap)f.gradientMap.value=p.gradientMap}function d(f,p){if(f.metalness.value=p.metalness,p.metalnessMap)f.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,f.metalnessMapTransform);if(f.roughness.value=p.roughness,p.roughnessMap)f.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,f.roughnessMapTransform);if(p.envMap)f.envMapIntensity.value=p.envMapIntensity}function m(f,p,I){if(f.ior.value=p.ior,p.sheen>0){if(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap)f.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,f.sheenColorMapTransform);if(p.sheenRoughnessMap)f.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,f.sheenRoughnessMapTransform)}if(p.clearcoat>0){if(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap)f.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,f.clearcoatMapTransform);if(p.clearcoatRoughnessMap)f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform);if(p.clearcoatNormalMap){if(f.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ln)f.clearcoatNormalScale.value.negate()}}if(p.dispersion>0)f.dispersion.value=p.dispersion;if(p.iridescence>0){if(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap)f.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,f.iridescenceMapTransform);if(p.iridescenceThicknessMap)f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform)}if(p.transmission>0){if(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=I.texture,f.transmissionSamplerSize.value.set(I.width,I.height),p.transmissionMap)f.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,f.transmissionMapTransform);if(f.thickness.value=p.thickness,p.thicknessMap)f.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,f.thicknessMapTransform);f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)}if(p.anisotropy>0){if(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap)f.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,f.anisotropyMapTransform)}if(f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap)f.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,f.specularColorMapTransform);if(p.specularIntensityMap)f.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,f.specularIntensityMapTransform)}function v(f,p){if(p.matcap)f.matcap.value=p.matcap}function x(f,p){let I=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(I.matrixWorld),f.nearDistance.value=I.shadow.camera.near,f.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function V0(e,t,n,i){let s={},r={},a=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(I,M){let T=M.program;i.uniformBlockBinding(I,T)}function c(I,M){let T=s[I.id];if(T===void 0)v(I),T=u(I),s[I.id]=T,I.addEventListener("dispose",f);let U=M.program;i.updateUBOMapping(I,U);let C=t.render.frame;if(r[I.id]!==C)d(I),r[I.id]=C}function u(I){let M=h();I.__bindingPointIndex=M;let T=e.createBuffer(),{__size:U,usage:C}=I;return e.bindBuffer(e.UNIFORM_BUFFER,T),e.bufferData(e.UNIFORM_BUFFER,U,C),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,M,T),T}function h(){for(let I=0;I<o;I++)if(a.indexOf(I)===-1)return a.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(I){let M=s[I.id],{uniforms:T,__cache:U}=I;e.bindBuffer(e.UNIFORM_BUFFER,M);for(let C=0,L=T.length;C<L;C++){let G=Array.isArray(T[C])?T[C]:[T[C]];for(let b=0,S=G.length;b<S;b++){let R=G[b];if(m(R,C,b,U)===!0){let H=R.__offset,Y=Array.isArray(R.value)?R.value:[R.value],W=0;for(let ee=0;ee<Y.length;ee++){let Z=Y[ee],re=x(Z);if(typeof Z==="number"||typeof Z==="boolean")R.__data[0]=Z,e.bufferSubData(e.UNIFORM_BUFFER,H+W,R.__data);else if(Z.isMatrix3)R.__data[0]=Z.elements[0],R.__data[1]=Z.elements[1],R.__data[2]=Z.elements[2],R.__data[3]=0,R.__data[4]=Z.elements[3],R.__data[5]=Z.elements[4],R.__data[6]=Z.elements[5],R.__data[7]=0,R.__data[8]=Z.elements[6],R.__data[9]=Z.elements[7],R.__data[10]=Z.elements[8],R.__data[11]=0;else Z.toArray(R.__data,W),W+=re.storage/Float32Array.BYTES_PER_ELEMENT}e.bufferSubData(e.UNIFORM_BUFFER,H,R.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(I,M,T,U){let C=I.value,L=M+"_"+T;if(U[L]===void 0){if(typeof C==="number"||typeof C==="boolean")U[L]=C;else U[L]=C.clone();return!0}else{let G=U[L];if(typeof C==="number"||typeof C==="boolean"){if(G!==C)return U[L]=C,!0}else if(G.equals(C)===!1)return G.copy(C),!0}return!1}function v(I){let M=I.uniforms,T=0,U=16;for(let L=0,G=M.length;L<G;L++){let b=Array.isArray(M[L])?M[L]:[M[L]];for(let S=0,R=b.length;S<R;S++){let H=b[S],Y=Array.isArray(H.value)?H.value:[H.value];for(let W=0,ee=Y.length;W<ee;W++){let Z=Y[W],re=x(Z),X=T%U,fe=X%re.boundary,ye=X+fe;if(T+=fe,ye!==0&&U-ye<re.storage)T+=U-ye;H.__data=new Float32Array(re.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=T,T+=re.storage}}}let C=T%U;if(C>0)T+=U-C;return I.__size=T,I.__cache={},this}function x(I){let M={boundary:0,storage:0};if(typeof I==="number"||typeof I==="boolean")M.boundary=4,M.storage=4;else if(I.isVector2)M.boundary=8,M.storage=8;else if(I.isVector3||I.isColor)M.boundary=16,M.storage=12;else if(I.isVector4)M.boundary=16,M.storage=16;else if(I.isMatrix3)M.boundary=48,M.storage=48;else if(I.isMatrix4)M.boundary=64,M.storage=64;else if(I.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I);return M}function f(I){let M=I.target;M.removeEventListener("dispose",f);let T=a.indexOf(M.__bindingPointIndex);a.splice(T,1),e.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let I in s)e.deleteBuffer(s[I]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class Jl{constructor(e={}){let{canvas:t=iu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=r;let m=new Uint32Array(4),v=new Int32Array(4),x=null,f=null,p=[],I=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,T=!1;this._outputColorSpace=ei;let U=0,C=0,L=null,G=-1,b=null,S=new dt,R=new dt,H=null,Y=new Qe(0),W=0,{width:ee,height:Z}=t,re=1,X=null,fe=null,ye=new dt(0,0,ee,Z),ke=new dt(0,0,ee,Z),je=!1,Mt=new $s,tt=!1,J=!1,de=new St,le=new O,Re=new dt,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ze=!1;function wt(){return L===null?re:1}let A=n;function gt(_,F){return t.getContext(_,F)}try{let _={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${nh}`);if(t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",ce,!1),t.addEventListener("webglcontextcreationerror",Se,!1),A===null){if(A=gt("webgl2",_),A===null)if(gt("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let Ve,De,Ee,_t,Ie,Ue,Et,Pt,bt,w,g,B,K,ie,q,ve,oe,we,Oe,ae,ue,Pe,Ae,ge;function Xe(){if(Ve=new lg(A),Ve.init(),Pe=new k0(A,Ve),De=new tg(A,Ve,e,Pe),Ee=new O0(A,Ve),De.reversedDepthBuffer&&h)Ee.buffers.depth.setReversed(!0);_t=new ug(A),Ie=new E0,Ue=new B0(A,Ve,Ee,Ie,De,Pe,_t),Et=new ig(M),Pt=new og(M),bt=new _f(A),Ae=new jm(A,bt),w=new cg(A,bt,_t,Ae),g=new fg(A,w,bt,_t),Oe=new dg(A,De,Ue),ve=new ng(Ie),B=new b0(M,Et,Pt,Ve,De,Ae,ve),K=new W0(M,Ie),ie=new T0,q=new L0(Ve),we=new Qm(M,Et,Pt,Ee,g,d,o),oe=new U0(M,g,De),ge=new V0(A,_t,De,Ee),ae=new eg(A,Ve,_t),ue=new hg(A,Ve,_t),_t.programs=B.programs,M.capabilities=De,M.extensions=Ve,M.properties=Ie,M.renderLists=ie,M.shadowMap=oe,M.state=Ee,M.info=_t}Xe();let P=new Xu(M,A);this.xr=P,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let _=Ve.get("WEBGL_lose_context");if(_)_.loseContext()},this.forceContextRestore=function(){let _=Ve.get("WEBGL_lose_context");if(_)_.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(_){if(_===void 0)return;re=_,this.setSize(ee,Z,!1)},this.getSize=function(_){return _.set(ee,Z)},this.setSize=function(_,F,k=!0){if(P.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(ee=_,Z=F,t.width=Math.floor(_*re),t.height=Math.floor(F*re),k===!0)t.style.width=_+"px",t.style.height=F+"px";this.setViewport(0,0,_,F)},this.getDrawingBufferSize=function(_){return _.set(ee*re,Z*re).floor()},this.setDrawingBufferSize=function(_,F,k){ee=_,Z=F,re=k,t.width=Math.floor(_*k),t.height=Math.floor(F*k),this.setViewport(0,0,_,F)},this.getCurrentViewport=function(_){return _.copy(S)},this.getViewport=function(_){return _.copy(ye)},this.setViewport=function(_,F,k,z){if(_.isVector4)ye.set(_.x,_.y,_.z,_.w);else ye.set(_,F,k,z);Ee.viewport(S.copy(ye).multiplyScalar(re).round())},this.getScissor=function(_){return _.copy(ke)},this.setScissor=function(_,F,k,z){if(_.isVector4)ke.set(_.x,_.y,_.z,_.w);else ke.set(_,F,k,z);Ee.scissor(R.copy(ke).multiplyScalar(re).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(_){Ee.setScissorTest(je=_)},this.setOpaqueSort=function(_){X=_},this.setTransparentSort=function(_){fe=_},this.getClearColor=function(_){return _.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(_=!0,F=!0,k=!0){let z=0;if(_){let N=!1;if(L!==null){let se=L.texture.format;N=se===zo||se===ko||se===Bo}if(N){let se=L.texture.type,he=se===Qn||se===ts||se===Os||se===ns||se===Fo||se===Oo,be=we.getClearColor(),xe=we.getClearAlpha(),{r:Fe,g:Be,b:Ce}=be;if(he)m[0]=Fe,m[1]=Be,m[2]=Ce,m[3]=xe,A.clearBufferuiv(A.COLOR,0,m);else v[0]=Fe,v[1]=Be,v[2]=Ce,v[3]=xe,A.clearBufferiv(A.COLOR,0,v)}else z|=A.COLOR_BUFFER_BIT}if(F)z|=A.DEPTH_BUFFER_BIT;if(k)z|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);A.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),we.dispose(),ie.dispose(),q.dispose(),Ie.dispose(),Et.dispose(),Pt.dispose(),g.dispose(),Ae.dispose(),ge.dispose(),B.dispose(),P.dispose(),P.removeEventListener("sessionstart",Gt),P.removeEventListener("sessionend",It),Pn.stop()};function pe(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ce(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let _=_t.autoReset,F=oe.enabled,k=oe.autoUpdate,z=oe.needsUpdate,N=oe.type;Xe(),_t.autoReset=_,oe.enabled=F,oe.autoUpdate=k,oe.needsUpdate=z,oe.type=N}function Se(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function te(_){let F=_.target;F.removeEventListener("dispose",te),j(F)}function j(_){Me(_),Ie.remove(_)}function Me(_){let F=Ie.get(_).programs;if(F!==void 0){if(F.forEach(function(k){B.releaseProgram(k)}),_.isShaderMaterial)B.releaseShaderCache(_)}}this.renderBufferDirect=function(_,F,k,z,N,se){if(F===null)F=We;let he=N.isMesh&&N.matrixWorld.determinant()<0,be=ja(_,F,k,z,N);Ee.setMaterial(z,he);let xe=k.index,Fe=1;if(z.wireframe===!0){if(xe=w.getWireframeAttribute(k),xe===void 0)return;Fe=2}let Be=k.drawRange,Ce=k.attributes.position,Ze=Be.start*Fe,lt=(Be.start+Be.count)*Fe;if(se!==null)Ze=Math.max(Ze,se.start*Fe),lt=Math.min(lt,(se.start+se.count)*Fe);if(xe!==null)Ze=Math.max(Ze,0),lt=Math.min(lt,xe.count);else if(Ce!==void 0&&Ce!==null)Ze=Math.max(Ze,0),lt=Math.min(lt,Ce.count);let vt=lt-Ze;if(vt<0||vt===1/0)return;Ae.setup(N,z,be,k,xe);let ft,nt=ae;if(xe!==null)ft=bt.get(xe),nt=ue,nt.setIndex(ft);if(N.isMesh)if(z.wireframe===!0)Ee.setLineWidth(z.wireframeLinewidth*wt()),nt.setMode(A.LINES);else nt.setMode(A.TRIANGLES);else if(N.isLine){let Ne=z.linewidth;if(Ne===void 0)Ne=1;if(Ee.setLineWidth(Ne*wt()),N.isLineSegments)nt.setMode(A.LINES);else if(N.isLineLoop)nt.setMode(A.LINE_LOOP);else nt.setMode(A.LINE_STRIP)}else if(N.isPoints)nt.setMode(A.POINTS);else if(N.isSprite)nt.setMode(A.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Yi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),nt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(!Ve.get("WEBGL_multi_draw")){let{_multiDrawStarts:Ne,_multiDrawCounts:pt,_multiDrawCount:Ke}=N,Wt=xe?bt.get(xe).bytesPerElement:1,In=Ie.get(z).currentProgram.getUniforms();for(let y=0;y<Ke;y++)In.setValue(A,"_gl_DrawID",y),nt.render(Ne[y]/Wt,pt[y])}else nt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else if(N.isInstancedMesh)nt.renderInstances(Ze,vt,N.count);else if(k.isInstancedBufferGeometry){let Ne=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,pt=Math.min(k.instanceCount,Ne);nt.renderInstances(Ze,vt,pt)}else nt.render(Ze,vt)};function He(_,F,k){if(_.transparent===!0&&_.side===tn&&_.forceSinglePass===!1)_.side=ln,_.needsUpdate=!0,Di(_,F,k),_.side=Zi,_.needsUpdate=!0,Di(_,F,k),_.side=tn;else Di(_,F,k)}this.compile=function(_,F,k=null){if(k===null)k=_;if(f=q.get(k),f.init(F),I.push(f),k.traverseVisible(function(N){if(N.isLight&&N.layers.test(F.layers)){if(f.pushLight(N),N.castShadow)f.pushShadow(N)}}),_!==k)_.traverseVisible(function(N){if(N.isLight&&N.layers.test(F.layers)){if(f.pushLight(N),N.castShadow)f.pushShadow(N)}});f.setupLights();let z=new Set;return _.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let se=N.material;if(se)if(Array.isArray(se))for(let he=0;he<se.length;he++){let be=se[he];He(be,k,N),z.add(be)}else He(se,k,N),z.add(se)}),f=I.pop(),z},this.compileAsync=function(_,F,k=null){let z=this.compile(_,F,k);return new Promise((N)=>{function se(){if(z.forEach(function(he){if(Ie.get(he).currentProgram.isReady())z.delete(he)}),z.size===0){N(_);return}setTimeout(se,10)}if(Ve.get("KHR_parallel_shader_compile")!==null)se();else setTimeout(se,10)})};let it=null;function ot(_){if(it)it(_)}function Gt(){Pn.stop()}function It(){Pn.start()}let Pn=new Nu;if(Pn.setAnimationLoop(ot),typeof self<"u")Pn.setContext(self);this.setAnimationLoop=function(_){it=_,P.setAnimationLoop(_),_===null?Pn.stop():Pn.start()},P.addEventListener("sessionstart",Gt),P.addEventListener("sessionend",It),this.render=function(_,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(_.matrixWorldAutoUpdate===!0)_.updateMatrixWorld();if(F.parent===null&&F.matrixWorldAutoUpdate===!0)F.updateMatrixWorld();if(P.enabled===!0&&P.isPresenting===!0){if(P.cameraAutoUpdate===!0)P.updateCamera(F);F=P.getCamera()}if(_.isScene===!0)_.onBeforeRender(M,_,F,L);if(f=q.get(_,I.length),f.init(F),I.push(f),de.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Mt.setFromProjectionMatrix(de,yl,F.reversedDepth),J=this.localClippingEnabled,tt=ve.init(this.clippingPlanes,J),x=ie.get(_,p.length),x.init(),p.push(x),P.enabled===!0&&P.isPresenting===!0){let se=M.xr.getDepthSensingMesh();if(se!==null)Es(se,F,-1/0,M.sortObjects)}if(Es(_,F,0,M.sortObjects),x.finish(),M.sortObjects===!0)x.sort(X,fe);if(ze=P.enabled===!1||P.isPresenting===!1||P.hasDepthSensing()===!1,ze)we.addToRenderList(x,_);if(this.info.render.frame++,tt===!0)ve.beginShadows();let k=f.state.shadowsArray;if(oe.render(k,_,F),tt===!0)ve.endShadows();if(this.info.autoReset===!0)this.info.reset();let z=x.opaque,N=x.transmissive;if(f.setupLights(),F.isArrayCamera){let se=F.cameras;if(N.length>0)for(let he=0,be=se.length;he<be;he++){let xe=se[he];Er(z,N,_,xe)}if(ze)we.render(_);for(let he=0,be=se.length;he<be;he++){let xe=se[he];ws(x,_,xe,xe.viewport)}}else{if(N.length>0)Er(z,N,_,F);if(ze)we.render(_);ws(x,_,F)}if(L!==null&&C===0)Ue.updateMultisampleRenderTarget(L),Ue.updateRenderTargetMipmap(L);if(_.isScene===!0)_.onAfterRender(M,_,F);if(Ae.resetDefaultState(),G=-1,b=null,I.pop(),I.length>0){if(f=I[I.length-1],tt===!0)ve.setGlobalState(M.clippingPlanes,f.state.camera)}else f=null;if(p.pop(),p.length>0)x=p[p.length-1];else x=null};function Es(_,F,k,z){if(_.visible===!1)return;if(_.layers.test(F.layers)){if(_.isGroup)k=_.renderOrder;else if(_.isLOD){if(_.autoUpdate===!0)_.update(F)}else if(_.isLight){if(f.pushLight(_),_.castShadow)f.pushShadow(_)}else if(_.isSprite){if(!_.frustumCulled||Mt.intersectsSprite(_)){if(z)Re.setFromMatrixPosition(_.matrixWorld).applyMatrix4(de);let he=g.update(_),be=_.material;if(be.visible)x.push(_,he,be,k,Re.z,null)}}else if(_.isMesh||_.isLine||_.isPoints){if(!_.frustumCulled||Mt.intersectsObject(_)){let he=g.update(_),be=_.material;if(z){if(_.boundingSphere!==void 0){if(_.boundingSphere===null)_.computeBoundingSphere();Re.copy(_.boundingSphere.center)}else{if(he.boundingSphere===null)he.computeBoundingSphere();Re.copy(he.boundingSphere.center)}Re.applyMatrix4(_.matrixWorld).applyMatrix4(de)}if(Array.isArray(be)){let xe=he.groups;for(let Fe=0,Be=xe.length;Fe<Be;Fe++){let Ce=xe[Fe],Ze=be[Ce.materialIndex];if(Ze&&Ze.visible)x.push(_,he,Ze,k,Re.z,Ce)}}else if(be.visible)x.push(_,he,be,k,Re.z,null)}}}let se=_.children;for(let he=0,be=se.length;he<be;he++)Es(se[he],F,k,z)}function ws(_,F,k,z){let{opaque:N,transmissive:se,transparent:he}=_;if(f.setupLightsView(k),tt===!0)ve.setGlobalState(M.clippingPlanes,k);if(z)Ee.viewport(S.copy(z));if(N.length>0)Vn(N,F,k);if(se.length>0)Vn(se,F,k);if(he.length>0)Vn(he,F,k);Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Er(_,F,k,z){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(f.state.transmissionRenderTarget[z.id]===void 0)f.state.transmissionRenderTarget[z.id]=new zn(1,1,{generateMipmaps:!0,type:Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float")?Bs:Qn,minFilter:es,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace});let se=f.state.transmissionRenderTarget[z.id],he=z.viewport||S;se.setSize(he.z*M.transmissionResolutionScale,he.w*M.transmissionResolutionScale);let be=M.getRenderTarget(),xe=M.getActiveCubeFace(),Fe=M.getActiveMipmapLevel();if(M.setRenderTarget(se),M.getClearColor(Y),W=M.getClearAlpha(),W<1)M.setClearColor(16777215,0.5);if(M.clear(),ze)we.render(k);let Be=M.toneMapping;M.toneMapping=kn;let Ce=z.viewport;if(z.viewport!==void 0)z.viewport=void 0;if(f.setupLightsView(z),tt===!0)ve.setGlobalState(M.clippingPlanes,z);if(Vn(_,k,z),Ue.updateMultisampleRenderTarget(se),Ue.updateRenderTargetMipmap(se),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let lt=0,vt=F.length;lt<vt;lt++){let ft=F[lt],{object:nt,geometry:Ne,material:pt,group:Ke}=ft;if(pt.side===tn&&nt.layers.test(z.layers)){let Wt=pt.side;pt.side=ln,pt.needsUpdate=!0,Li(nt,k,z,Ne,pt,Ke),pt.side=Wt,pt.needsUpdate=!0,Ze=!0}}if(Ze===!0)Ue.updateMultisampleRenderTarget(se),Ue.updateRenderTargetMipmap(se)}if(M.setRenderTarget(be,xe,Fe),M.setClearColor(Y,W),Ce!==void 0)z.viewport=Ce;M.toneMapping=Be}function Vn(_,F,k){let z=F.isScene===!0?F.overrideMaterial:null;for(let N=0,se=_.length;N<se;N++){let he=_[N],{object:be,geometry:xe,group:Fe,material:Be}=he;if(Be.allowOverride===!0&&z!==null)Be=z;if(be.layers.test(k.layers))Li(be,F,k,xe,Be,Fe)}}function Li(_,F,k,z,N,se){if(_.onBeforeRender(M,F,k,z,N,se),_.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),N.onBeforeRender(M,F,k,z,_,se),N.transparent===!0&&N.side===tn&&N.forceSinglePass===!1)N.side=ln,N.needsUpdate=!0,M.renderBufferDirect(k,F,z,N,_,se),N.side=Zi,N.needsUpdate=!0,M.renderBufferDirect(k,F,z,N,_,se),N.side=tn;else M.renderBufferDirect(k,F,z,N,_,se);_.onAfterRender(M,F,k,z,N,se)}function Di(_,F,k){if(F.isScene!==!0)F=We;let z=Ie.get(_),N=f.state.lights,se=f.state.shadowsArray,he=N.state.version,be=B.getParameters(_,N.state,se,F,k),xe=B.getProgramCacheKey(be),Fe=z.programs;if(z.environment=_.isMeshStandardMaterial?F.environment:null,z.fog=F.fog,z.envMap=(_.isMeshStandardMaterial?Pt:Et).get(_.envMap||z.environment),z.envMapRotation=z.environment!==null&&_.envMap===null?F.environmentRotation:_.envMapRotation,Fe===void 0)_.addEventListener("dispose",te),Fe=new Map,z.programs=Fe;let Be=Fe.get(xe);if(Be!==void 0){if(z.currentProgram===Be&&z.lightsStateVersion===he)return Tr(_,be),Be}else be.uniforms=B.getUniforms(_),_.onBeforeCompile(be,M),Be=B.acquireProgram(be,xe),Fe.set(xe,Be),z.uniforms=be.uniforms;let Ce=z.uniforms;if(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)Ce.clippingPlanes=ve.uniform;if(Tr(_,be),z.needsLights=Ar(_),z.lightsStateVersion=he,z.needsLights)Ce.ambientLightColor.value=N.state.ambient,Ce.lightProbe.value=N.state.probe,Ce.directionalLights.value=N.state.directional,Ce.directionalLightShadows.value=N.state.directionalShadow,Ce.spotLights.value=N.state.spot,Ce.spotLightShadows.value=N.state.spotShadow,Ce.rectAreaLights.value=N.state.rectArea,Ce.ltc_1.value=N.state.rectAreaLTC1,Ce.ltc_2.value=N.state.rectAreaLTC2,Ce.pointLights.value=N.state.point,Ce.pointLightShadows.value=N.state.pointShadow,Ce.hemisphereLights.value=N.state.hemi,Ce.directionalShadowMap.value=N.state.directionalShadowMap,Ce.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ce.spotShadowMap.value=N.state.spotShadowMap,Ce.spotLightMatrix.value=N.state.spotLightMatrix,Ce.spotLightMap.value=N.state.spotLightMap,Ce.pointShadowMap.value=N.state.pointShadowMap,Ce.pointShadowMatrix.value=N.state.pointShadowMatrix;return z.currentProgram=Be,z.uniformsList=null,Be}function wr(_){if(_.uniformsList===null){let F=_.currentProgram.getUniforms();_.uniformsList=js.seqWithValue(F.seq,_.uniforms)}return _.uniformsList}function Tr(_,F){let k=Ie.get(_);k.outputColorSpace=F.outputColorSpace,k.batching=F.batching,k.batchingColor=F.batchingColor,k.instancing=F.instancing,k.instancingColor=F.instancingColor,k.instancingMorph=F.instancingMorph,k.skinning=F.skinning,k.morphTargets=F.morphTargets,k.morphNormals=F.morphNormals,k.morphColors=F.morphColors,k.morphTargetsCount=F.morphTargetsCount,k.numClippingPlanes=F.numClippingPlanes,k.numIntersection=F.numClipIntersection,k.vertexAlphas=F.vertexAlphas,k.vertexTangents=F.vertexTangents,k.toneMapping=F.toneMapping}function ja(_,F,k,z,N){if(F.isScene!==!0)F=We;Ue.resetTextureUnits();let se=F.fog,he=z.isMeshStandardMaterial?F.environment:null,be=L===null?M.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:zs,xe=(z.isMeshStandardMaterial?Pt:Et).get(z.envMap||he),Fe=z.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Be=!!k.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ce=!!k.morphAttributes.position,Ze=!!k.morphAttributes.normal,lt=!!k.morphAttributes.color,vt=kn;if(z.toneMapped){if(L===null||L.isXRRenderTarget===!0)vt=M.toneMapping}let ft=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,nt=ft!==void 0?ft.length:0,Ne=Ie.get(z),pt=f.state.lights;if(tt===!0){if(J===!0||_!==b){let Te=_===b&&z.id===G;ve.setState(z,_,Te)}}let Ke=!1;if(z.version===Ne.__version){if(Ne.needsLights&&Ne.lightsStateVersion!==pt.state.version)Ke=!0;else if(Ne.outputColorSpace!==be)Ke=!0;else if(N.isBatchedMesh&&Ne.batching===!1)Ke=!0;else if(!N.isBatchedMesh&&Ne.batching===!0)Ke=!0;else if(N.isBatchedMesh&&Ne.batchingColor===!0&&N.colorTexture===null)Ke=!0;else if(N.isBatchedMesh&&Ne.batchingColor===!1&&N.colorTexture!==null)Ke=!0;else if(N.isInstancedMesh&&Ne.instancing===!1)Ke=!0;else if(!N.isInstancedMesh&&Ne.instancing===!0)Ke=!0;else if(N.isSkinnedMesh&&Ne.skinning===!1)Ke=!0;else if(!N.isSkinnedMesh&&Ne.skinning===!0)Ke=!0;else if(N.isInstancedMesh&&Ne.instancingColor===!0&&N.instanceColor===null)Ke=!0;else if(N.isInstancedMesh&&Ne.instancingColor===!1&&N.instanceColor!==null)Ke=!0;else if(N.isInstancedMesh&&Ne.instancingMorph===!0&&N.morphTexture===null)Ke=!0;else if(N.isInstancedMesh&&Ne.instancingMorph===!1&&N.morphTexture!==null)Ke=!0;else if(Ne.envMap!==xe)Ke=!0;else if(z.fog===!0&&Ne.fog!==se)Ke=!0;else if(Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ve.numPlanes||Ne.numIntersection!==ve.numIntersection))Ke=!0;else if(Ne.vertexAlphas!==Fe)Ke=!0;else if(Ne.vertexTangents!==Be)Ke=!0;else if(Ne.morphTargets!==Ce)Ke=!0;else if(Ne.morphNormals!==Ze)Ke=!0;else if(Ne.morphColors!==lt)Ke=!0;else if(Ne.toneMapping!==vt)Ke=!0;else if(Ne.morphTargetsCount!==nt)Ke=!0}else Ke=!0,Ne.__version=z.version;let Wt=Ne.currentProgram;if(Ke===!0)Wt=Di(z,F,N);let In=!1,y=!1,D=!1,V=Wt.getUniforms(),Q=Ne.uniforms;if(Ee.useProgram(Wt.program))In=!0,y=!0,D=!0;if(z.id!==G)G=z.id,y=!0;if(In||b!==_){if(Ee.buffers.depth.getReversed()&&_.reversedDepth!==!0)_._reversedDepth=!0,_.updateProjectionMatrix();V.setValue(A,"projectionMatrix",_.projectionMatrix),V.setValue(A,"viewMatrix",_.matrixWorldInverse);let Le=V.map.cameraPosition;if(Le!==void 0)Le.setValue(A,le.setFromMatrixPosition(_.matrixWorld));if(De.logarithmicDepthBuffer)V.setValue(A,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2));if(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)V.setValue(A,"isOrthographic",_.isOrthographicCamera===!0);if(b!==_)b=_,y=!0,D=!0}if(N.isSkinnedMesh){V.setOptional(A,N,"bindMatrix"),V.setOptional(A,N,"bindMatrixInverse");let Te=N.skeleton;if(Te){if(Te.boneTexture===null)Te.computeBoneTexture();V.setValue(A,"boneTexture",Te.boneTexture,Ue)}}if(N.isBatchedMesh){if(V.setOptional(A,N,"batchingTexture"),V.setValue(A,"batchingTexture",N._matricesTexture,Ue),V.setOptional(A,N,"batchingIdTexture"),V.setValue(A,"batchingIdTexture",N._indirectTexture,Ue),V.setOptional(A,N,"batchingColorTexture"),N._colorsTexture!==null)V.setValue(A,"batchingColorTexture",N._colorsTexture,Ue)}let _e=k.morphAttributes;if(_e.position!==void 0||_e.normal!==void 0||_e.color!==void 0)Oe.update(N,k,Wt);if(y||Ne.receiveShadow!==N.receiveShadow)Ne.receiveShadow=N.receiveShadow,V.setValue(A,"receiveShadow",N.receiveShadow);if(z.isMeshGouraudMaterial&&z.envMap!==null)Q.envMap.value=xe,Q.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1;if(z.isMeshStandardMaterial&&z.envMap===null&&F.environment!==null)Q.envMapIntensity.value=F.environmentIntensity;if(y){if(V.setValue(A,"toneMappingExposure",M.toneMappingExposure),Ne.needsLights)eo(Q,D);if(se&&z.fog===!0)K.refreshFogUniforms(Q,se);K.refreshMaterialUniforms(Q,z,re,Z,f.state.transmissionRenderTarget[_.id]),js.upload(A,wr(Ne),Q,Ue)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0)js.upload(A,wr(Ne),Q,Ue),z.uniformsNeedUpdate=!1;if(z.isSpriteMaterial)V.setValue(A,"center",N.center);if(V.setValue(A,"modelViewMatrix",N.modelViewMatrix),V.setValue(A,"normalMatrix",N.normalMatrix),V.setValue(A,"modelMatrix",N.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let Te=z.uniformsGroups;for(let Le=0,Kt=Te.length;Le<Kt;Le++){let gn=Te[Le];ge.update(gn,Wt),ge.bind(gn,Wt)}}return Wt}function eo(_,F){_.ambientLightColor.needsUpdate=F,_.lightProbe.needsUpdate=F,_.directionalLights.needsUpdate=F,_.directionalLightShadows.needsUpdate=F,_.pointLights.needsUpdate=F,_.pointLightShadows.needsUpdate=F,_.spotLights.needsUpdate=F,_.spotLightShadows.needsUpdate=F,_.rectAreaLights.needsUpdate=F,_.hemisphereLights.needsUpdate=F}function Ar(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(_,F,k){let z=Ie.get(_);if(z.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1)z.__useRenderToTexture=!1;Ie.get(_.texture).__webglTexture=F,Ie.get(_.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:k,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,F){let k=Ie.get(_);k.__webglFramebuffer=F,k.__useDefaultFramebuffer=F===void 0};let to=A.createFramebuffer();this.setRenderTarget=function(_,F=0,k=0){L=_,U=F,C=k;let z=!0,N=null,se=!1,he=!1;if(_){let xe=Ie.get(_);if(xe.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(A.FRAMEBUFFER,null),z=!1;else if(xe.__webglFramebuffer===void 0)Ue.setupRenderTarget(_);else if(xe.__hasExternalTextures)Ue.rebindTextures(_,Ie.get(_.texture).__webglTexture,Ie.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Ce=_.depthTexture;if(xe.__boundDepthTexture!==Ce){if(Ce!==null&&Ie.has(Ce)&&(_.width!==Ce.image.width||_.height!==Ce.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(_)}}let Fe=_.texture;if(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)he=!0;let Be=Ie.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget){if(Array.isArray(Be[F]))N=Be[F][k];else N=Be[F];se=!0}else if(_.samples>0&&Ue.useMultisampledRTT(_)===!1)N=Ie.get(_).__webglMultisampledFramebuffer;else if(Array.isArray(Be))N=Be[k];else N=Be;S.copy(_.viewport),R.copy(_.scissor),H=_.scissorTest}else S.copy(ye).multiplyScalar(re).floor(),R.copy(ke).multiplyScalar(re).floor(),H=je;if(k!==0)N=to;if(Ee.bindFramebuffer(A.FRAMEBUFFER,N)&&z)Ee.drawBuffers(_,N);if(Ee.viewport(S),Ee.scissor(R),Ee.setScissorTest(H),se){let xe=Ie.get(_.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+F,xe.__webglTexture,k)}else if(he){let xe=F;for(let Fe=0;Fe<_.textures.length;Fe++){let Be=Ie.get(_.textures[Fe]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Fe,Be.__webglTexture,k,xe)}}else if(_!==null&&k!==0){let xe=Ie.get(_.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,xe.__webglTexture,k)}G=-1},this.readRenderTargetPixels=function(_,F,k,z,N,se,he,be=0){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Ie.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&he!==void 0)xe=xe[he];if(xe){Ee.bindFramebuffer(A.FRAMEBUFFER,xe);try{let Fe=_.textures[be],{format:Be,type:Ce}=Fe;if(!De.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(F>=0&&F<=_.width-z&&(k>=0&&k<=_.height-N)){if(_.textures.length>1)A.readBuffer(A.COLOR_ATTACHMENT0+be);A.readPixels(F,k,z,N,Pe.convert(Be),Pe.convert(Ce),se)}}finally{let Fe=L!==null?Ie.get(L).__webglFramebuffer:null;Ee.bindFramebuffer(A.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(_,F,k,z,N,se,he,be=0){if(!(_&&_.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Ie.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&he!==void 0)xe=xe[he];if(xe)if(F>=0&&F<=_.width-z&&(k>=0&&k<=_.height-N)){Ee.bindFramebuffer(A.FRAMEBUFFER,xe);let Fe=_.textures[be],{format:Be,type:Ce}=Fe;if(!De.textureFormatReadable(Be))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(Ce))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=A.createBuffer();if(A.bindBuffer(A.PIXEL_PACK_BUFFER,Ze),A.bufferData(A.PIXEL_PACK_BUFFER,se.byteLength,A.STREAM_READ),_.textures.length>1)A.readBuffer(A.COLOR_ATTACHMENT0+be);A.readPixels(F,k,z,N,Pe.convert(Be),Pe.convert(Ce),0);let lt=L!==null?Ie.get(L).__webglFramebuffer:null;Ee.bindFramebuffer(A.FRAMEBUFFER,lt);let vt=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await su(A,vt,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Ze),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,se),A.deleteBuffer(Ze),A.deleteSync(vt),se}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,F=null,k=0){let z=Math.pow(2,-k),N=Math.floor(_.image.width*z),se=Math.floor(_.image.height*z),he=F!==null?F.x:0,be=F!==null?F.y:0;Ue.setTexture2D(_,0),A.copyTexSubImage2D(A.TEXTURE_2D,k,0,0,he,be,N,se),Ee.unbindTexture()};let Cr=A.createFramebuffer(),Ni=A.createFramebuffer();if(this.copyTextureToTexture=function(_,F,k=null,z=null,N=0,se=null){if(se===null)if(N!==0)Yi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),se=N,N=0;else se=0;let he,be,xe,Fe,Be,Ce,Ze,lt,vt,ft=_.isCompressedTexture?_.mipmaps[se]:_.image;if(k!==null)he=k.max.x-k.min.x,be=k.max.y-k.min.y,xe=k.isBox3?k.max.z-k.min.z:1,Fe=k.min.x,Be=k.min.y,Ce=k.isBox3?k.min.z:0;else{let _e=Math.pow(2,-N);if(he=Math.floor(ft.width*_e),be=Math.floor(ft.height*_e),_.isDataArrayTexture)xe=ft.depth;else if(_.isData3DTexture)xe=Math.floor(ft.depth*_e);else xe=1;Fe=0,Be=0,Ce=0}if(z!==null)Ze=z.x,lt=z.y,vt=z.z;else Ze=0,lt=0,vt=0;let nt=Pe.convert(F.format),Ne=Pe.convert(F.type),pt;if(F.isData3DTexture)Ue.setTexture3D(F,0),pt=A.TEXTURE_3D;else if(F.isDataArrayTexture||F.isCompressedArrayTexture)Ue.setTexture2DArray(F,0),pt=A.TEXTURE_2D_ARRAY;else Ue.setTexture2D(F,0),pt=A.TEXTURE_2D;A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,F.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,F.unpackAlignment);let Ke=A.getParameter(A.UNPACK_ROW_LENGTH),Wt=A.getParameter(A.UNPACK_IMAGE_HEIGHT),In=A.getParameter(A.UNPACK_SKIP_PIXELS),y=A.getParameter(A.UNPACK_SKIP_ROWS),D=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,ft.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,ft.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Fe),A.pixelStorei(A.UNPACK_SKIP_ROWS,Be),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Ce);let V=_.isDataArrayTexture||_.isData3DTexture,Q=F.isDataArrayTexture||F.isData3DTexture;if(_.isDepthTexture){let _e=Ie.get(_),Te=Ie.get(F),Le=Ie.get(_e.__renderTarget),Kt=Ie.get(Te.__renderTarget);Ee.bindFramebuffer(A.READ_FRAMEBUFFER,Le.__webglFramebuffer),Ee.bindFramebuffer(A.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let gn=0;gn<xe;gn++){if(V)A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ie.get(_).__webglTexture,N,Ce+gn),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ie.get(F).__webglTexture,se,vt+gn);A.blitFramebuffer(Fe,Be,he,be,Ze,lt,he,be,A.DEPTH_BUFFER_BIT,A.NEAREST)}Ee.bindFramebuffer(A.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(N!==0||_.isRenderTargetTexture||Ie.has(_)){let _e=Ie.get(_),Te=Ie.get(F);Ee.bindFramebuffer(A.READ_FRAMEBUFFER,Cr),Ee.bindFramebuffer(A.DRAW_FRAMEBUFFER,Ni);for(let Le=0;Le<xe;Le++){if(V)A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,_e.__webglTexture,N,Ce+Le);else A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,_e.__webglTexture,N);if(Q)A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Te.__webglTexture,se,vt+Le);else A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Te.__webglTexture,se);if(N!==0)A.blitFramebuffer(Fe,Be,he,be,Ze,lt,he,be,A.COLOR_BUFFER_BIT,A.NEAREST);else if(Q)A.copyTexSubImage3D(pt,se,Ze,lt,vt+Le,Fe,Be,he,be);else A.copyTexSubImage2D(pt,se,Ze,lt,Fe,Be,he,be)}Ee.bindFramebuffer(A.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(Q)if(_.isDataTexture||_.isData3DTexture)A.texSubImage3D(pt,se,Ze,lt,vt,he,be,xe,nt,Ne,ft.data);else if(F.isCompressedArrayTexture)A.compressedTexSubImage3D(pt,se,Ze,lt,vt,he,be,xe,nt,ft.data);else A.texSubImage3D(pt,se,Ze,lt,vt,he,be,xe,nt,Ne,ft);else if(_.isDataTexture)A.texSubImage2D(A.TEXTURE_2D,se,Ze,lt,he,be,nt,Ne,ft.data);else if(_.isCompressedTexture)A.compressedTexSubImage2D(A.TEXTURE_2D,se,Ze,lt,ft.width,ft.height,nt,ft.data);else A.texSubImage2D(A.TEXTURE_2D,se,Ze,lt,he,be,nt,Ne,ft);if(A.pixelStorei(A.UNPACK_ROW_LENGTH,Ke),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Wt),A.pixelStorei(A.UNPACK_SKIP_PIXELS,In),A.pixelStorei(A.UNPACK_SKIP_ROWS,y),A.pixelStorei(A.UNPACK_SKIP_IMAGES,D),se===0&&F.generateMipmaps)A.generateMipmap(pt);Ee.unbindTexture()},this.initRenderTarget=function(_){if(Ie.get(_).__webglFramebuffer===void 0)Ue.setupRenderTarget(_)},this.initTexture=function(_){if(_.isCubeTexture)Ue.setTextureCube(_,0);else if(_.isData3DTexture)Ue.setTexture3D(_,0);else if(_.isDataArrayTexture||_.isCompressedArrayTexture)Ue.setTexture2DArray(_,0);else Ue.setTexture2D(_,0);Ee.unbindTexture()},this.resetState=function(){U=0,C=0,L=null,Ee.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yl}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}}var Da="pie-duo-office-media-v01",Ca=[{id:"crystal-gold",name:"Crystal Gold",plain:"Clear glass, gold light — Cohen reference",glassBg:"rgba(20,25,40,0.45)",glassBorder:"rgba(255,233,168,0.55)",accent:"#f2c94c",glow:"#38bdf8"},{id:"electric-cobalt",name:"Electric Cobalt",plain:"Gemini glass — deep blue light",glassBg:"rgba(10,20,60,0.48)",glassBorder:"rgba(125,211,252,0.6)",accent:"#38bdf8",glow:"#2563eb"},{id:"magenta-sunset",name:"Magenta Sunset",plain:"Gemini glass — pink and violet dusk",glassBg:"rgba(50,12,45,0.48)",glassBorder:"rgba(249,168,212,0.6)",accent:"#f472b6",glow:"#a855f7"},{id:"emerald-abyss",name:"Emerald Abyss",plain:"Gemini glass — deep green water",glassBg:"rgba(4,40,34,0.48)",glassBorder:"rgba(110,231,183,0.6)",accent:"#2dd4bf",glow:"#059669"},{id:"amber-neon",name:"Amber Neon",plain:"Gemini glass — warm amber glow",glassBg:"rgba(45,28,4,0.48)",glassBorder:"rgba(252,211,77,0.62)",accent:"#fbbf24",glow:"#f97316"}];function Kl(e){return Ca.find((t)=>t.id===e)??Ca[0]}var Ra=[{id:"crystal-clear",name:"Crystal Clear",hex:"#e8f4ff",opacity:0.34},{id:"dawn-desert-gold",name:"Dawn Desert Gold",hex:"#f2c94c",opacity:0.42},{id:"earth-brown",name:"Earth Brown",hex:"#a9744f",opacity:0.46},{id:"stone-gray",name:"Stone Gray",hex:"#9aa7b4",opacity:0.44},{id:"river-teal",name:"River Teal",hex:"#14b8a6",opacity:0.44},{id:"sky-blue",name:"Sky Blue",hex:"#38bdf8",opacity:0.42},{id:"ember-red",name:"Ember Red",hex:"#ef4444",opacity:0.44},{id:"crown-amethyst-violet",name:"Crown Amethyst Violet",hex:"#a855f7",opacity:0.44}];function ar(e){return Ra.find((t)=>t.id===e)??Ra[0]}var us=[{id:"library",name:"Library",plain:"Bookcases — translucent colour-coded spines, gold crosses",bg:"#2a1f16",panel:"#4a3421",accent:"#f2c94c",pattern:"shelves"},{id:"gallery",name:"Gallery",plain:"Journey panels and Christian art in gold frames",bg:"#1c2745",panel:"#2c3d6b",accent:"#ffe9a8",pattern:"frames"},{id:"academy",name:"Academy Board",plain:"Hebrew letters board — Alef to Tav, living allies",bg:"#12362e",panel:"#1c5548",accent:"#a7f3d0",pattern:"letters"},{id:"storehouse",name:"Storehouse Shelf",plain:"Cards and clear cartridges on shelves — enquiries only",bg:"#33241a",panel:"#5a4030",accent:"#fbbf24",pattern:"shelf-cards"},{id:"garden",name:"Garden Window",plain:"Window to green hills and morning light",bg:"#173a2e",panel:"#7dd3a8",accent:"#fef3c7",pattern:"window"},{id:"starfield",name:"Starfield Glass",plain:"Translucent glass to the stars — Gemini sky",bg:"#070d24",panel:"#16265c",accent:"#7dd3fc",pattern:"stars"},{id:"quiet",name:"Quiet Plain",plain:"Calm plain wall, one gold cross — nothing shouting",bg:"#232c42",panel:"#2e3a58",accent:"#f2c94c",pattern:"cross"},{id:"zen-calm",name:"Zen Calm",plain:"Quiet garden wall — bamboo, stones, still water, gold cross light",bg:"#10241f",panel:"#1d3d33",accent:"#f2c94c",pattern:"zen"},{id:"jerusalem-sunset",name:"Jerusalem Sunset",plain:"Stone city at sunset, golden dome, lit windows — reference backdrop",bg:"#2a1c3e",panel:"#6b4a3a",accent:"#f2c94c",pattern:"city"}];function Ql(e){return us.find((t)=>t.id===e)??us[0]}var Na={id:"zen-calm",name:"Zen Calm",plain:"Quiet 3D garden around Pie Duo — bamboo, stone lanterns, still pond, raked rings, slow breathing gold light. Be a light. Be saved.",garden:["bamboo","stone lanterns","still pond","raked gravel rings","smooth stones","soft mist","breathing gold light"],breathMs:8000};function $u(e,t){if(t||!Number.isFinite(e))return 0.5;return 0.5+0.5*Math.sin(e/Na.breathMs*Math.PI*2)}function fs(e){let t=typeof e==="number"&&Number.isFinite(e)?e:174;return Math.max(0,Math.min(180,t))+0}function Yu(e){return Math.round(Math.max(0,Math.min(44,(180-fs(e))*0.28))*10)/10}function or(e){let t=e&&typeof e==="object"?e:{},n=t.gestureFix032!==!0||t.gestureFix041!==!0;return{glass:Kl(t.glass).id,shell:ar(t.shell).id,labels:t.labels!==!1,sound:t.sound===!0,starfield:t.starfield!==!1,hingeDeg:n?174:fs(t.hingeDeg),wallNorth:us.some((i)=>i.id===t.wallNorth)?String(t.wallNorth):"library",wallEntry:us.some((i)=>i.id===t.wallEntry)?String(t.wallEntry):"gallery",zenCalm:t.zenCalm===!0,gestureMode:n?"fun":t.gestureMode==="custom"?"custom":nr(t.gestureMode).id,gestures:n?tr(null,"fun"):t.gestureMode==="custom"?tr(t.gestures,"custom"):tr(null,nr(t.gestureMode).id),deviceYaw:n?0:ir(t.deviceYaw),devicePitch:n?0:sr(t.devicePitch),gestureFix032:!0,gestureFix041:!0,idleStyle:Oa(t.idleStyle).id,screenSize:tc(t.screenSize).id,cartLoaded:oi.some((i)=>i.id===t.cartLoaded)?String(t.cartLoaded):null,cartAdded:qu(t.cartAdded),cartStamps:qu(t.cartStamps),profileName:typeof t.profileName==="string"&&t.profileName.trim()?t.profileName.trim().slice(0,24):"Player 1",avatar:rr.some((i)=>i.id===t.avatar)?String(t.avatar):"cross",lastApp:An.some((i)=>i.id===t.lastApp)?String(t.lastApp):"home",quizBest:hs(t.quizBest,999),quizRight:hs(t.quizRight,99999),duelWins:hs(t.duelWins,99999),duelPlayed:hs(t.duelPlayed,99999),shekels:hs(t.shekels,999999),gemsSeen:cs(t.gemsSeen,Ri.map((i)=>i.name)),bibleAt:cn(t.bibleAt,ai.length),bibleMarks:q0(t.bibleMarks,ai.length),movieAt:cn(t.movieAt,sc.length),galleryAt:cn(t.galleryAt,rc.length),achievementsSeen:cs(t.achievementsSeen,Ba.map((i)=>i.id)),favourites:cs(t.favourites,An.map((i)=>i.id)),recents:cs(t.recents,An.map((i)=>i.id)).slice(0,6),notices:Array.isArray(t.notices)?t.notices.filter((i)=>typeof i==="string").slice(0,20):[],bibleNote:typeof t.bibleNote==="string"?t.bibleNote.slice(0,500):"",charityDone:cs(t.charityDone,lc.map((i)=>i.id)),enquiry:cs(t.enquiry,ac.map((i)=>i.name))}}var Zu=[{id:"closed",label:"Closed",deg:0},{id:"laptop",label:"Laptop",deg:105},{id:"book",label:"Book",deg:135},{id:"flat",label:"Flat",deg:180}],Ju=[{id:"game",label:"Game",icon:"\uD83C\uDFAE",plain:"Play Cluster Dual here now — full Shalom Town 23 levels in Pie Duo",live:!0},{id:"movies",label:"Movies",icon:"\uD83C\uDFAC",plain:"Giant Pie Cinema Wall panel player here — not a finished feature",live:!0},{id:"music",label:"Music",icon:"\uD83C\uDFB5",plain:"Shalom Sound Pie — your own music files, on this device, nothing uploaded",live:!0},{id:"cartridges",label:"Cartridges",icon:"\uD83D\uDC8E",plain:"Clear digital cartridges — load and open here. Physical concept only",live:!0}],Ku=[{id:"screen",label:"Look at screen",plain:"Zoom to both Pie OS screens"},{id:"desk",label:"Look at desk",plain:"See the whole office / media space"},{id:"office",label:"Office side",plain:"Turn to the office — desk, monitor, lamp, skyline"},{id:"cinema",label:"Cinema side",plain:"Turn to the IMAX-type giant Pie Cinema Wall"},{id:"walls",label:"Other walls",plain:"Turn around — north and entry walls, your choices"},{id:"zen",label:"Zen Calm",plain:"Quiet 3D garden around Pie Duo — bamboo, lanterns, still pond"},{id:"home",label:"Home view",plain:"Reset — screens to you, Pie OS live"}],Pa=[{id:"front",label:"Front",plain:"Both screens, gold hinge, cross emblem"},{id:"side",label:"Side",plain:"Hinge fold, thin translucent shell"},{id:"top",label:"Top",plain:"Cartridge slot and gold spine"}];function Qu(e){return Pa.find((t)=>t.id===e)??Pa[0]}var ju={name:"Office / Media Space",plain:"Office on one side, IMAX-type giant Pie Cinema Wall on the other, options for the other walls — Pie Duo centre, Pie OS on its screens.",motto:"Be a light. Be saved.",office:["marble desk","monitor","desk lamp","books","plant","skyline window","chair","rug","floor lamp"],cinema:["IMAX-type giant Pie Cinema Wall (original, not IMAX)","gold curtains","cinema seats","projector beam","speakers"],walls:["north wall — your choice","entry wall — your choice","Library","Gallery","Academy Board","Storehouse Shelf","Garden Window","Starfield Glass","Quiet Plain","Zen Calm"],zen:["3D Zen Calm quiet garden","bamboo","stone lanterns","still pond","raked rings","breathing gold light"],glass:["translucent glass panels","live glass colour themes","starfield","SVG blueprint views"],media:["Game, Movies, Music doors","clear cartridges on the desk","speakers"],credit:"Assists: Claude's working office concept and Gemini's glass study, consulted at Cohen's direction. Original Cohen code and geometry here — no code or assets copied, downloads not captured, Gemini preview blank and unproven."};function Ua(e,t,n){return Math.max(t,Math.min(n,Number.isFinite(e)?e:0))}var lr=[{id:"pinch",name:"Pinch Pie Duo",plain:"Two fingers anywhere on the Pie Duo or the space around it: spread to make the Pie Duo bigger, pinch together to make it smaller. Open and close with the gold hinge or buttons. You will see the size change as you move."},{id:"twist",name:"Twist rotate",plain:"Two fingers anywhere twist to turn the Pie Duo left or right, up to 42° each way — not all the way around. The screens stay facing you and Pie OS stays live the whole time."},{id:"hingeSwipe",name:"Drag Pie Duo",plain:"Hold the gold ✋ Drag Pie Duo handle at the bottom and move your finger: sideways turns it, up or down tilts it. Swipe the gold hinge up to open, down to close, sideways to rotate. Tapping the hinge never closes it by accident."},{id:"roomFlick",name:"Room flick",plain:"Drag the space around the Pie Duo — or swipe clearly sideways on the screens — to look left or right, and flick to let it glide. Views turn you to the office, cinema and other walls."},{id:"tapCart3d",name:"Tap 3D cartridges",plain:"Look at desk, then tap a clear digital cartridge below the Duo in the 3D space to load or swap it; tap the loaded one to open it. The cartridge shelf on the right screen always works too. Physical cartridges are a concept only, not made or sold."}],ds=[{id:"gentle",name:"Gentle",plain:"Calm start: pinch, hinge swipe, tap cartridges. No twist, no room flick.",on:["pinch","hingeSwipe","tapCart3d"]},{id:"fun",name:"Fun for people",plain:"Everything on: pinch, twist, hinge swipe, room flick, tap cartridges.",on:["pinch","twist","hingeSwipe","roomFlick","tapCart3d"]},{id:"pro",name:"Pro hands",plain:"Everything on, faster twist, fold, hinge and room for confident hands.",on:["pinch","twist","hingeSwipe","roomFlick","tapCart3d"]},{id:"buttons",name:"Buttons only",plain:"Gesture switches off. Open, close, rotate, tilt, zoom, look and load all have buttons or sliders.",on:[]}],ps={title:"✝️ Pie Duo Gestures — plain words",motto:"Be a light. Be saved.",intro:"Pick up the Pie Duo and use Pie OS at the same time. One fun unity — no button outside the Duo, no double click. Easiest: the gold dock at the bottom of the Duo — ◐ Open/Close, ✋ Drag, ⟳ Turn, ↻ Flip — always there. Flip shows the clear back with the cross emblem; tap ↻ Flip again for the screens. When untouched, Pie Duo idles gently — float or glow, your colour — and stops the moment you touch; still under Reduced Motion. Or hold the gold ✋ Drag Pie Duo handle and move. Taps and typing belong to Pie OS. One finger up or down scrolls; clearly sideways looks around the room.",gesturesTitle:"The five gestures",modesTitle:"Choose your hands — right here in Customize",closing:"Each gesture can also be switched on or off by itself below. Choosing a mode resets those switches to that mode. Screen size, idle style and shell and glass colours are in Customize too. Open, close, rotate, flip — your way, for everybody."};function nr(e){return ds.find((t)=>t.id===e)??ds[1]}function tr(e,t){let n=e&&typeof e==="object"?e:null,i=nr(t).on,s={};for(let r of lr)s[r.id]=n&&typeof n[r.id]==="boolean"?Boolean(n[r.id]):i.includes(r.id);return s}function ir(e){let t=typeof e==="number"&&Number.isFinite(e)?e:0;return Math.max(-42,Math.min(42,t))+0}function sr(e){let t=typeof e==="number"&&Number.isFinite(e)?e:0;return Math.max(-18,Math.min(18,t))+0}function ed(e,t){if(!Number.isFinite(e)||!Number.isFinite(t))return 0;let n=t-e;while(n>180)n-=360;while(n<-180)n+=360;return Math.max(-24,Math.min(24,n))}function td(e,t,n=10){if(!Number.isFinite(e)||!Number.isFinite(t)||Math.hypot(e,t)<n)return null;return Math.abs(e)>28&&Math.abs(e)>Math.abs(t)*2?"room":"scroll"}function nd(e,t,n,i){let s=Number.isFinite(n)?n:0,r=Number.isFinite(i)?i:0,a=(o)=>Math.round(o*100)/100;return{yaw:a(ir(ir(e)+s*0.28)),pitch:a(sr(sr(t)+r*0.14))}}function jl(e,t){let n=Number.isFinite(e)&&e>0?e:1,i=Number.isFinite(t)&&t>0?t:1;return Math.max(0.55,Math.min(1.15,n*i))}function ec(e,t,n){if(!n||!Number.isFinite(e)||!Number.isFinite(t)||t<=0)return 0;let i=e/t*0.012;return Math.abs(i)<0.002?0:Math.max(-0.035,Math.min(0.035,i))}var id=[{id:"left",label:"◀ Rotate left",yaw:-24,pitch:0},{id:"front",label:"Front",yaw:0,pitch:0},{id:"right",label:"Rotate right ▶",yaw:24,pitch:0},{id:"tilt",label:"Tilt up",yaw:0,pitch:-10},{id:"desk",label:"Desk tilt",yaw:-14,pitch:10}],oi=[{id:"game",name:"Game Pie",letter:"א",color:"#38bdf8",icon:"\uD83C\uDFAE",plain:"Cohen Laban Universe — info here, full 23-level game in Pie Duo",door:"game",place:"office",integration:"Office monitor and screens show the Universe; Alef light in the slot"},{id:"movie",name:"Movie Pie",letter:"ת",color:"#f472b6",icon:"\uD83C\uDFAC",plain:"COHEN LABAN journey panels here — not a finished feature, original not IMAX",door:"movies",place:"cinema",integration:"Giant Pie Cinema Wall and projector answer; view turns to cinema"},{id:"music",name:"Shalom Sound Pie",letter:"ש",color:"#2dd4bf",icon:"\uD83C\uDFB5",plain:"Your own music files, on this device only",door:"music",place:"cinema",integration:"Speakers and screens open your music picker; nothing uploaded"},{id:"bible",name:"Bible Pie",letter:"ב",color:"#f5b841",icon:"\uD83D\uDCD6",plain:"Bible opened and studied — interlinear reader in Pie Duo",door:"bible",place:"office",integration:"Monitor and north light warm gold; study panel opens"},{id:"hebrew",name:"Hebrew Pie",letter:"ל",color:"#a3e635",icon:"\uD83C\uDF93",plain:"Learn letters with Ren — sound, meaning, one word",door:"learn",place:"office",integration:"Letter gems light up; Academy panel opens"},{id:"duel",name:"Cluster Dual Pie",letter:"ז",color:"#ef4444",icon:"⚔️",plain:"Cluster Dual info here — letters are allies, never attacked",door:"game",place:"cinema",integration:"Cinema wall shows the duel arena colours; Zayin in the slot"},{id:"gallery",name:"Gallery Pie",letter:"ה",color:"#a855f7",icon:"\uD83D\uDDBC️",plain:"Journey panels and Christian art",door:"movies",place:"walls",integration:"Other walls turn to you; gallery light in the room"},{id:"store",name:"Storehouse Pie",letter:"מ",color:"#fbbf24",icon:"\uD83D\uDED2",plain:"Cards and clear designs — enquiries only, no fake checkout",door:"store",place:"walls",integration:"Storehouse panel opens; Mem water light in the slot"},{id:"zen",name:"Zen Calm Pie",letter:"ו",color:"#34d399",icon:"\uD83C\uDF3F",plain:"Quiet 3D garden — bamboo, pond, breathing light",door:"zen",place:"zen",integration:"Zen Calm garden grows around Pie Duo"},{id:"community",name:"Community Pie",letter:"ח",color:"#60a5fa",icon:"\uD83D\uDC65",plain:"AI helpers and community — no chat yet, nothing faked",door:"community",place:"desk",integration:"Whole space view; community panel opens"}];function sn(e){return oi.find((t)=>t.id===e)??null}function qu(e){if(!Array.isArray(e))return[];return[...new Set(e.filter((t)=>typeof t==="string"&&oi.some((n)=>n.id===t)))]}function sd(e,t){if(!sn(t))return"refuse";if(!e)return"load";return e===t?"already":"swap"}var Fa={name:"Fun for people",plain:"Spin Pie Duo, tap letter gems to learn, collect a stamp for every cartridge you load, sparkles when a cartridge clicks in. Pass and play — no losing, nothing punished.",stampsTotal:oi.length};function cr(e){let t=fs(e);return t<20?"closed":t<70?"ajar":"open"}function rd(e,t=0){let n=fs(e),i=[0,105,135,180],s=Number.isFinite(t)?t:0;if(s>0.45)return i.find((a)=>a>n+4)??180;if(s<-0.45)return[...i].reverse().find((a)=>a<n-4)??0;let r=i.reduce((a,o)=>Math.abs(o-n)<Math.abs(a-n)?o:a);if(Math.abs(r-n)<=12)return r;return n<90?0:174}var Ia=[{id:"cozy",name:"Cozy",plain:"More office and cinema space around Pie Duo"},{id:"large",name:"Large",plain:"Larger Pie Duo screens — Cohen default"},{id:"max",name:"Max",plain:"Biggest screens, space peeks around the edges"}];function tc(e){return Ia.find((t)=>t.id===e)??Ia[1]}var La=[{id:"float",name:"Float",plain:"Gentle 3D float and sway when untouched — stops on touch"},{id:"glow",name:"Glow",plain:"No move — shell colour light breathes softly"},{id:"still",name:"Still",plain:"Idle off — Pie Duo rests exactly where you left it"}];function Oa(e){return La.find((t)=>t.id===e)??La[0]}function nc(e,t,n){let i=Oa(t).id;if(n||i==="still"||!Number.isFinite(e))return{y:0,yaw:0,pitch:0,glow:0.5};let s=e/1000,r=0.5+0.5*Math.sin(s*(Math.PI*2/6));if(i==="glow")return{y:0,yaw:0,pitch:0,glow:r};return{y:Math.round(Math.sin(s*(Math.PI*2/7))*5*100)/100,yaw:Math.round(Math.sin(s*(Math.PI*2/11))*2.4*100)/100,pitch:Math.round(Math.sin(s*(Math.PI*2/9)+1.2)*1.1*100)/100,glow:r}}var An=[{id:"home",label:"Home",icon:"⌂",plain:"Pie OS home — continue, profile, both screens yours"},{id:"game",label:"Cohen Laban Universe",icon:"\uD83C\uDF0D",plain:"Play Cluster Dual here — full Shalom Town game in Pie Duo"},{id:"learn",label:"Academy",icon:"\uD83C\uDF93",plain:"Hebrew Learning quiz with Ren — letters, sounds, one word"},{id:"bible",label:"Bible",icon:"\uD83D\uDCD6",plain:"Bible study reader — opened and studied, never a weapon"},{id:"movies",label:"Movies",icon:"\uD83C\uDFAC",plain:"Giant Pie Cinema Wall panel player — not a finished feature"},{id:"music",label:"Music",icon:"\uD83C\uDFB5",plain:"Your own music files, on this device, nothing uploaded"},{id:"gallery",label:"Gallery",icon:"\uD83D\uDDBC️",plain:"Journey panels viewer — Christian art scenes"},{id:"achievements",label:"Achievements",icon:"\uD83C\uDFC6",plain:"Stamps, trophies and progress — earned by playing"},{id:"library",label:"Library",icon:"\uD83D\uDC8E",plain:"Digital cartridges, added apps and quick resume"},{id:"store",label:"Store",icon:"\uD83D\uDED2",plain:"Storehouse designs — enquiries only, no fake checkout"},{id:"community",label:"Community",icon:"\uD83D\uDC65",plain:"Pass and play, AI helpers — no chat yet, nothing faked"},{id:"sync",label:"Cloud Sync",icon:"☁️",plain:"Save export and import — no account cloud yet, honest"},{id:"charity",label:"Charity",icon:"❤️",plain:"Give with a pure heart — enquiries only, no fake donation"},{id:"settings",label:"Settings",icon:"⚙️",plain:"Customize Pie Duo — gestures, walls, glass, shell, views"},{id:"cartridges",label:"Cartridges",icon:"\uD83D\uDC8E",plain:"Clear digital 3D cartridges — load, open, swap"},{id:"zen",label:"Zen Calm",icon:"\uD83C\uDF3F",plain:"Quiet 3D garden around Pie Duo"},{id:"walls",label:"Other walls",icon:"\uD83E\uDDF1",plain:"North and entry wall options"}];function hr(e){return An.find((t)=>t.id===e)??An[0]}function ic(e){let t=typeof e==="string"?e.trim().toLowerCase():"";if(!t)return[...An];return An.filter((n)=>`${n.label} ${n.plain}`.toLowerCase().includes(t))}var rr=[{id:"cross",icon:"✝️",name:"Gold Cross"},{id:"alef",icon:"א",name:"Alef Ally"},{id:"tav",icon:"ת",name:"Tav Gate"},{id:"lamp",icon:"\uD83E\uDE94",name:"Lamp"},{id:"earth",icon:"\uD83C\uDF0D",name:"Earth"},{id:"dove",icon:"\uD83D\uDD4A️",name:"Dove"}];function ad(e){return rr.find((t)=>t.id===e)??rr[0]}function hs(e,t){let n=typeof e==="number"&&Number.isFinite(e)?Math.floor(e):0;return Math.max(0,Math.min(t,n))}function cn(e,t){if(!t)return 0;return((typeof e==="number"&&Number.isFinite(e)?Math.floor(e):0)%t+t)%t}function cs(e,t){if(!Array.isArray(e))return[];return[...new Set(e.filter((n)=>typeof n==="string"&&t.includes(n)))]}function q0(e,t){if(!Array.isArray(e))return[];return[...new Set(e.filter((n)=>typeof n==="number"&&Number.isInteger(n)&&n>=0&&n<t))]}var Ri=[{glyph:"א",name:"Alef",sound:"silent",meaning:"ox, beginning",value:1,word:"אָב",translit:"av",gloss:"father",color:"#e8edf2"},{glyph:"ב",name:"Bet",sound:"b",meaning:"house",value:2,word:"בַּיִת",translit:"bayit",gloss:"house",color:"#a9744f"},{glyph:"ג",name:"Gimel",sound:"g",meaning:"camel",value:3,word:"גָּמָל",translit:"gamal",gloss:"camel",color:"#a9744f"},{glyph:"ד",name:"Dalet",sound:"d",meaning:"door",value:4,word:"דֶּלֶת",translit:"delet",gloss:"door",color:"#22c55e"},{glyph:"ה",name:"He",sound:"h",meaning:"window, behold",value:5,word:"הַר",translit:"har",gloss:"mountain",color:"#22c55e"},{glyph:"ו",name:"Vav",sound:"v",meaning:"hook, and",value:6,word:"וָו",translit:"vav",gloss:"hook",color:"#22c55e"},{glyph:"ז",name:"Zayin",sound:"z",meaning:"sword",value:7,word:"זָהָב",translit:"zahav",gloss:"gold",color:"#ef4444"},{glyph:"ח",name:"Chet",sound:"ch",meaning:"fence, wall",value:8,word:"חַיִּים",translit:"chayyim",gloss:"life",color:"#ef4444"},{glyph:"ט",name:"Tet",sound:"t",meaning:"good",value:9,word:"טוֹב",translit:"tov",gloss:"good",color:"#ef4444"},{glyph:"י",name:"Yod",sound:"y",meaning:"hand",value:10,word:"יָד",translit:"yad",gloss:"hand",color:"#facc15"},{glyph:"כ",name:"Kaf",sound:"k",meaning:"palm",value:20,word:"כַּף",translit:"kaf",gloss:"palm",color:"#facc15"},{glyph:"ל",name:"Lamed",sound:"l",meaning:"goad, learn",value:30,word:"לָמַד",translit:"lamad",gloss:"he learned",color:"#facc15"},{glyph:"מ",name:"Mem",sound:"m",meaning:"water",value:40,word:"מַיִם",translit:"mayim",gloss:"water",color:"#14b8a6"},{glyph:"נ",name:"Nun",sound:"n",meaning:"fish",value:50,word:"נֵר",translit:"ner",gloss:"lamp",color:"#14b8a6"},{glyph:"ס",name:"Samekh",sound:"s",meaning:"support",value:60,word:"סֵפֶר",translit:"sefer",gloss:"book, scroll",color:"#14b8a6"},{glyph:"ע",name:"Ayin",sound:"ʿ (deep throat)",meaning:"spring, fountain",value:70,word:"עַיִן",translit:"ayin",gloss:"spring, fountain",color:"#a855f7"},{glyph:"פ",name:"Pe",sound:"p",meaning:"mouth",value:80,word:"פֶּה",translit:"peh",gloss:"mouth",color:"#a855f7"},{glyph:"צ",name:"Tsadi",sound:"ts",meaning:"righteous",value:90,word:"צַדִּיק",translit:"tzaddik",gloss:"righteous one",color:"#a855f7"},{glyph:"ק",name:"Qof",sound:"q",meaning:"back of the head",value:100,word:"קוֹל",translit:"qol",gloss:"voice",color:"#f97316"},{glyph:"ר",name:"Resh",sound:"r",meaning:"head",value:200,word:"רֹאשׁ",translit:"rosh",gloss:"head",color:"#f97316"},{glyph:"ש",name:"Shin",sound:"sh",meaning:"tooth, fire",value:300,word:"שָׁלוֹם",translit:"shalom",gloss:"peace",color:"#f97316"},{glyph:"ת",name:"Tav",sound:"t",meaning:"mark, final gate",value:400,word:"תּוֹרָה",translit:"Torah",gloss:"teaching",color:"#e8edf2"}];function od(e,t){let n=cn(e,Ri.length),i=[n,(n+5)%22,(n+11)%22,(n+17)%22],s=cn(t,4),r=[...i.slice(s),...i.slice(0,s)];return{letter:Ri[n],choices:r.map((a)=>Ri[a]),answer:r.indexOf(n)}}function ld(e,t){if(e.name==="Alef"&&t.name==="Tav"||e.name==="Tav"&&t.name==="Alef")return"draw";return e.value>t.value?"win":e.value<t.value?"lose":"draw"}var ai=[{ref:"Genesis 1:1",theme:"In the beginning — God creates"},{ref:"Psalm 119:105",theme:"A lamp and a light for the path"},{ref:"Joshua 1:9",theme:"Be strong and of good courage"},{ref:"Proverbs 3:5",theme:"Trust in the LORD with all thine heart"},{ref:"Isaiah 40:31",theme:"Wait upon the LORD, renew strength"},{ref:"Matthew 5:14",theme:"Ye are the light of the world"},{ref:"John 1:1",theme:"In the beginning was the Word"},{ref:"John 8:12",theme:"I am the light of the world"}],sc=[{title:"The Journey Begins",icon:"\uD83C\uDF05",plain:"Young Cohen, Bible and backpack, morning light — claymation panel, honestly a panel player here, not a finished feature."},{title:"Letters Come Alive",icon:"א",plain:"Alef to Tav, living allies of light — never attacked, always helping."},{title:"Shalom Town",icon:"\uD83C\uDFF0",plain:"Plaza, fountain, Bethel Chapel and neighbours learning together."},{title:"Be a light. Be saved.",icon:"✝️",plain:"The motto over the stone city at sunset. Full film in the making, stepwise."}],rc=[{title:"Earth and Stone City",icon:"\uD83C\uDF0D",plain:"Reference home — Earth, stone city, gold light, Pie Duo centre."},{title:"Clear Cartridges",icon:"\uD83D\uDC8E",plain:"Translucent colour-coded digital cartridges, gold letters."},{title:"Zen Calm Garden",icon:"\uD83C\uDF3F",plain:"Bamboo, stone lanterns, still pond, raked gravel rings."},{title:"Holy Water Capsule",icon:"\uD83D\uDCA7",plain:"Shores of Sharon and Jordan holy water — never Jerusalem sand."}],ac=[{name:"Letter Cards — clusters of three",plain:"63×88 translucent gold-lettered, one Zero Card introduces the colour code. Enquiry only."},{name:"Tav Gate Card — standalone",plain:"Bought on its own, never in a cluster, with one clear Zero Card. Enquiry only."},{name:"White Moccasins",plain:"White ankle moccasins, gold and blue beads. Enquiry only."},{name:"Translucent Notebook",plain:"Colour-coded EDC notebook with achievement slots. Enquiry only."}],Ba=[{id:"first-light",icon:"✝️",name:"First Light",plain:"Open Pie Duo home"},{id:"cart-1",icon:"\uD83D\uDC8E",name:"Cartridge Click",plain:"Load your first digital cartridge"},{id:"cart-10",icon:"\uD83C\uDFC6",name:"Full Shelf",plain:"Collect all 10 cartridge stamps"},{id:"quiz-5",icon:"\uD83C\uDF93",name:"Ren's Student",plain:"Answer 5 Hebrew quiz questions right"},{id:"quiz-best-5",icon:"\uD83D\uDD25",name:"Letter Streak",plain:"Best quiz streak of 5"},{id:"duel-1",icon:"⚔️",name:"Cluster Dual Win",plain:"Win a Cluster Dual round — bots go home righteous"},{id:"duel-5",icon:"\uD83D\uDC51",name:"Dual Champion",plain:"Win 5 Cluster Dual rounds"},{id:"gems-8",icon:"א",name:"Letter Friends",plain:"Meet 8 letter gems"},{id:"bible-mark",icon:"\uD83D\uDCD6",name:"Lamp Bookmark",plain:"Bookmark a Bible verse"},{id:"zen",icon:"\uD83C\uDF3F",name:"Zen Calm",plain:"Rest in the quiet garden"}];function oc(e){let t=["first-light"];if(e.cartStamps.length>=1)t.push("cart-1");if(e.cartStamps.length>=10)t.push("cart-10");if(e.quizRight>=5)t.push("quiz-5");if(e.quizBest>=5)t.push("quiz-best-5");if(e.duelWins>=1)t.push("duel-1");if(e.duelWins>=5)t.push("duel-5");if(e.gemsSeen.length>=8)t.push("gems-8");if(e.bibleMarks.length>=1)t.push("bible-mark");if(e.zenCalm)t.push("zen");return t}function cd(e){return e.cartStamps.length*20+e.quizRight*10+e.duelWins*25+e.gemsSeen.length*5+e.bibleMarks.length*10}function hd(e){let t=hs(e,999999),n=Math.floor(Math.sqrt(t/50))+1,i=(n-1)*(n-1)*50,s=n*n*50;return{level:n,into:t-i,need:s-i}}var lc=[{id:"pray",name:"Pray for someone today"},{id:"kind-word",name:"Speak a kind word"},{id:"share",name:"Share food or help a neighbour"},{id:"learn",name:"Learn a Hebrew letter and teach it"},{id:"light",name:"Be a light — one good work"}];function ud(e,t){if(!An.some((n)=>n.id===t))return e.slice(0,6);return[t,...e.filter((n)=>n!==t)].slice(0,6)}function ka(e,t){return e.includes(t)?e.filter((n)=>n!==t):[...e,t]}function cc(e,t){return[t.slice(0,140),...e].slice(0,20)}function ms(e){if(["game","learn","movies","gallery","achievements","library","cartridges","zen","home","settings","walls"].includes(e))return"Play here";if(["music","sync","bible","community"].includes(e))return"On this device";return"Enquiries only"}function dd(e){if(e[0])return"activate";if(e[1])return"back";if(e[4])return"prev";if(e[5])return"next";if(e[9])return"settings";if(e[12])return"up";if(e[13])return"down";if(e[14])return"left";if(e[15])return"right";return null}var ne=(e)=>document.getElementById(e),$0=ne("status"),yc=ne("info-title"),xc=ne("info-body"),vc=ne("info-extra"),E=or(null);try{E=or(JSON.parse(window.localStorage.getItem(Da)??"null"))}catch{}var fd=0,at=()=>{window.clearTimeout(fd),fd=window.setTimeout(()=>{try{window.localStorage.setItem(Da,JSON.stringify(E))}catch{}},180)},qe=(e)=>{$0.textContent=e},pd=0;function Tt(e){let t=document.getElementById("gesture-toast");if(!t)return;t.textContent=e,t.classList.add("show"),window.clearTimeout(pd),pd=window.setTimeout(()=>t.classList.remove("show"),1100)}var fc=null,pc=null,mc=null,vs=null,Sc=null,Md=null,Ga=null,Wa=null,Va=null,xr=null,gr=[];function Mc(){gr.forEach(({el:e,url:t})=>{e.pause(),e.remove(),URL.revokeObjectURL(t)}),gr.length=0}var ur=null;function pn(){if(!E.sound)return;try{ur??=new AudioContext;let e=ur.createOscillator(),t=ur.createGain(),n=ur.currentTime;e.type="sine",e.frequency.value=659.25,t.gain.setValueAtTime(0,n),t.gain.linearRampToValueAtTime(0.1,n+0.03),t.gain.exponentialRampToValueAtTime(0.001,n+0.5),e.connect(t).connect(ur.destination),e.start(n),e.stop(n+0.55)}catch{}}function ct(e=12){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;try{navigator.vibrate?.(e)}catch{}}var Y0=[["⌂","Home","Pie OS home — continue and profile","home"],["\uD83C\uDF0D","Cohen Laban Universe","Play Cluster Dual here","game"],["\uD83C\uDF93","Academy","Hebrew Learning quiz with Ren","learn"],["\uD83D\uDDBC️","Gallery","Journey panels viewer","gallery"],["\uD83D\uDED2","Store","Storehouse — enquiries only","store"],["⚙️","Settings","Customize Pie Duo your way","settings"]],Z0=[["\uD83D\uDCD6","Bible","Study","bible"],["א","Hebrew Learning","Quiz","learn"],["\uD83C\uDFAE","Games","Play here","game"],["\uD83C\uDFAC","Movies","Panel player","movies"],["\uD83C\uDFC6","Achievements","Stamps","achievements"],["\uD83D\uDC65","Community","Pass and play","community"],["☁️","Cloud Sync","Save backup","sync"],["❤️","Charity","Kind acts","charity"]],md={home:["Pie OS Home","Office on one side, giant cinema on the other, your choice on the other walls. Both screens are yours — continue where you left off."],game:["\uD83C\uDFAE Games — Cluster Dual","Play here now: pick a letter card, higher value wins the battle, Alef vs Tav is a draw and replays. Letters are allies delivering verse light; bad bots go home righteous, never killed. Full Shalom Town 23-level Universe lives in Pie Duo."],movies:["\uD83C\uDFAC Movies — Giant Pie Cinema Wall","IMAX-type giant screen (original Pie design, not IMAX). Panel player here — COHEN LABAN journey panels, honestly not a finished feature film."],music:["\uD83C\uDFB5 Music — Shalom Sound Pie","Pick your own music files and listen here on this device, with pause and stop. Nothing is uploaded, no streaming claimed."],cartridges:["\uD83D\uDC8E Digital 3D cartridges","Tap a clear cartridge on the shelf below to load it — 3D cartridge, screens, cinema wall, monitor and room light all answer. Physical cartridges are a concept only, not made or sold, no price."],learn:["\uD83C\uDF93 Academy — Hebrew Learning","Ren quizzes you: say the answer out loud, then Ren teaches it. 22 letters, living allies — sound, meaning, number, one word."],bible:["\uD83D\uDCD6 Bible — Study Reader","Opened and studied, never a weapon. References and study themes here with your journal on this device; the full interlinear KJV reader lives in Pie Duo. No verse text is generated here."],store:["\uD83D\uDED2 Store — Storehouse","Real designs, honest labels, enquiries only — no fake checkout, no invented prices, no payment taken here."],community:["\uD83D\uDC65 Community — Pass and Play","Same-device pass and play and AI helpers consulted at Cohen's direction. No chat yet, no accounts, nothing faked."],achievements:["\uD83C\uDFC6 Achievements","Stamps and trophies earned by real play here. Pure Shekels are in-game only, never real money."],library:["\uD83D\uDC8E Library","Your digital cartridges, favourite apps, recents and quick resume — on this device."],sync:["☁️ Cloud Sync — Save Backup","Honest: no account cloud yet. Export your save file here and import it on another device — your progress travels with you."],charity:["❤️ Charity — Be a Light","Kind acts and prayer journal on this device. No donation is taken here — enquiries only."],settings:["⚙️ Settings","Customize opens inside the screens: screen size, idle, gestures, views, walls, colour options, labels, sound, Zen Calm, blueprint."],gallery:["\uD83D\uDDBC️ Gallery","Journey panels viewer — Earth and stone city, clear cartridges, Zen garden, holy water capsule."],walls:["\uD83E\uDDF1 Other walls","Office stays one side, giant cinema stays the other. North and entry walls are yours — pick in Customize."],zen:["\uD83C\uDF3F Zen Calm","Quiet 3D garden around Pie Duo — bamboo, stone lanterns, still pond, raked gravel rings and slow breathing gold light. Be a light. Be saved."]};function bc(){return{cartStamps:E.cartStamps,quizRight:E.quizRight,quizBest:E.quizBest,duelWins:E.duelWins,gemsSeen:E.gemsSeen,bibleMarks:E.bibleMarks,zenCalm:E.zenCalm}}function vr(e){E.notices=cc(E.notices,e),at(),Tt(e)}function _r(){let e=oc(bc());for(let t of e)if(!E.achievementsSeen.includes(t)){E.achievementsSeen.push(t);let n=Ba.find((i)=>i.id===t);if(n&&t!=="first-light")vr(`\uD83C\uDFC6 Achievement — ${n.name}`)}at(),hi()}var J0=(e)=>e.replace(/[&<>"']/g,(t)=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function hi(){let e=cd(bc()),t=hd(e),n=document.getElementById("profile-bar");if(n)n.innerHTML=`<span class="avatar">${ad(E.avatar).icon}</span><span><strong>${J0(E.profileName)}</strong><small>Level ${t.level} · ${e} XP · \uD83E\uDE99 ${E.shekels} Pure Shekels (in-game)</small></span><span class="xpbar"><span style="width:${Math.round(t.into/Math.max(1,t.need)*100)}%"></span></span>`;let i=document.getElementById("btn-continue");if(i)i.textContent=`▶ Continue — ${hr(E.lastApp).label}${E.cartLoaded?` · ${sn(E.cartLoaded)?.name??""} in slot`:""}`}var Ye=(e,t,n="")=>{let i=document.createElement("button");return i.type="button",i.className=n,i.textContent=e,i.addEventListener("click",t),i},Bt=(e,t="")=>{let n=document.createElement("p");return n.className=t,n.textContent=e,n},kt=(...e)=>{let t=document.createElement("div");return t.className="app-row",t.append(...e),t},ys="home",gd=[0,0],za=0,Ha=0,_d=1,dr=[],Mn=[0,0],fr=0,gs=!1,hc="",pr=0,_s="",bd=(e)=>Math.floor(Math.random()*e);function K0(){let e=[...Ri],t=[];while(t.length<4)t.push(e.splice(bd(e.length),1)[0]);return t}function zt(e){ys=e;let t=vc,n=t.contains(document.activeElement)?document.activeElement.textContent:null;if(t.innerHTML="",_s!==e)window.clearInterval(pr),_s="";if(e==="home"){let i=document.createElement("input");if(i.value=E.profileName,i.maxLength=24,i.setAttribute("aria-label","Your player name on this device"),i.addEventListener("change",()=>{E.profileName=i.value.trim().slice(0,24)||"Player 1",at(),hi(),qe(`Player name saved on this device — ${E.profileName}.`)}),t.append(Bt("Your profile lives on this device — no account."),i),t.append(kt(...rr.map((s)=>Ye(`${s.icon} ${s.name}`,()=>{E.avatar=s.id,at(),hi(),zt("home")})))),E.recents.length)t.append(Bt("Recent — tap to resume:"),kt(...E.recents.map((s)=>Ye(`▶ ${hr(s).label}`,()=>Ht(s)))));if(E.notices.length)t.append(Bt("\uD83D\uDD14 "+E.notices.slice(0,3).join(" · ")));t.append(kt(Ye("▶ Continue",()=>Ht(E.lastApp)),Ye("\uD83D\uDC8E Library",()=>Ht("library")),Ye("\uD83C\uDFC6 Achievements",()=>Ht("achievements"))))}if(e==="learn"){let i=od(za,_d);t.append(Bt(`Ren asks: ${i.letter.glyph} ${i.letter.name} — what sound and meaning? Say it out loud first. Streak ${Ha} · best ${E.quizBest}`));let s=Bt("","teach"),r=!1;i.choices.forEach((a,o)=>t.append(Ye(`${a.sound} — ${a.meaning}`,()=>{if(r)return;if(r=!0,t.querySelectorAll(".choice").forEach((l)=>{l.disabled=!0}),o===i.answer)Ha++,E.quizRight++,E.quizBest=Math.max(E.quizBest,Ha),E.shekels+=2,s.textContent=`✓ Ken! ${i.letter.glyph} ${i.letter.name} — sound ${i.letter.sound}, ${i.letter.meaning}, number ${i.letter.value}. One word: ${i.letter.word} (${i.letter.translit}) — ${i.letter.gloss}. +2 Pure Shekels.`,pn(),ct([10,40,10]);else Ha=0,s.textContent=`Ren teaches: ${i.letter.glyph} ${i.letter.name} — sound ${i.letter.sound}, ${i.letter.meaning}, number ${i.letter.value}. One word: ${i.letter.word} (${i.letter.translit}) — ${i.letter.gloss}. Try the next one, you can do it.`,ct();at(),_r()},"choice"))),t.append(s,kt(Ye("Next letter ▶",()=>{za=(za+1)%22,_d++,zt("learn")}),Ye("↻ Alef again",()=>{za=0,zt("learn")})))}if(e==="game"){if(!dr.length)dr=K0(),Mn=[0,0],fr=0;t.append(Bt(`Cluster Dual quick match — battle ${Math.min(fr+1,4)} of 4 · You ${Mn[0]} — ${Mn[1]} Computer · \uD83E\uDE99 ${E.shekels} Pure Shekels (in-game only)`));let i=Bt(hc||"Pick a letter card — your ally delivers verse light. Higher value wins; Alef vs Tav draws and replays.","teach"),s=kt(...dr.map((r,a)=>Ye(`${r.glyph} ${r.name} · ${r.value}`,()=>{if(gs)return;gs=!0;let o=Ri[bd(22)],l=ld(r,o);if(l==="draw"&&(r.name==="Alef"&&o.name==="Tav"||r.name==="Tav"&&o.name==="Alef")){i.textContent=`${r.glyph} ${r.name} vs ${o.glyph} ${o.name} — beginning meets final gate: a draw! Round replayed, pick again.`,gs=!1,ct();return}if(dr.splice(a,1),fr++,l==="win")Mn[0]++,i.textContent=`${r.glyph} ${r.name} ${r.value} beats ${o.glyph} ${o.name} ${o.value} — verse light sends the bad bot home righteous. ✝️`,pn();else if(l==="lose")Mn[1]++,i.textContent=`${o.glyph} ${o.name} ${o.value} beats ${r.glyph} ${r.name} ${r.value} — your ally is safe, letters are never attacked. Next battle.`;else i.textContent=`${r.glyph} ${r.name} vs ${o.glyph} ${o.name} — tie, no point.`;if(fr>=4){if(E.duelPlayed++,Mn[0]>Mn[1])E.duelWins++,E.shekels+=10,i.textContent+=` Match won ${Mn[0]}–${Mn[1]}! +10 Pure Shekels. \uD83C\uDFC6`,Ka();else i.textContent+=` Match ${Mn[0]}–${Mn[1]} — good game, play again. No losing punished.`;at(),_r(),t.append(Ye("▶ New match",()=>{dr=[],hc="",gs=!1,zt("game")})),gs=!1}hc=i.textContent??"",at(),s.querySelectorAll("button").forEach((c)=>{c.disabled=!0}),window.setTimeout(()=>{if(gs=!1,fr<4&&ys==="game")zt("game")},1600)},"card-btn")));t.append(s,i)}if(e==="bible"){let i=ai[cn(E.bibleAt,ai.length)],s=E.bibleMarks.includes(E.bibleAt);t.append(Bt(`\uD83D\uDCD6 ${i.ref} — ${i.theme}. Open your Bible and study it there; full interlinear reader in Pie Duo.`,"teach")),t.append(kt(Ye("◀ Prev",()=>{E.bibleAt=cn(E.bibleAt-1,ai.length),at(),zt("bible")}),Ye(s?"\uD83D\uDD16 Bookmarked":"\uD83D\uDD16 Bookmark",()=>{E.bibleMarks=s?E.bibleMarks.filter((a)=>a!==E.bibleAt):[...E.bibleMarks,E.bibleAt],at(),_r(),zt("bible")}),Ye("Next ▶",()=>{E.bibleAt=cn(E.bibleAt+1,ai.length),at(),zt("bible")})));let r=document.createElement("textarea");if(r.value=E.bibleNote,r.maxLength=500,r.placeholder="Study journal — what did you learn? (on this device)",r.setAttribute("aria-label","Bible study journal on this device"),r.addEventListener("change",()=>{E.bibleNote=r.value.slice(0,500),at(),qe("Study journal saved on this device.")}),t.append(r),E.bibleMarks.length)t.append(Bt("Bookmarks: "+E.bibleMarks.map((a)=>ai[a].ref).join(" · ")))}if(e==="movies"||e==="gallery"){let i=e==="movies"?sc:rc,s=e==="movies"?E.movieAt:E.galleryAt,r=i[cn(s,i.length)],a=Bt(`${r.icon} ${r.title} — ${r.plain}`,"teach"),o=(c)=>{if(e==="movies")E.movieAt=cn(c,i.length);else E.galleryAt=cn(c,i.length);at(),zt(e)},l=Ye(_s===e?"⏸ Pause":"▶ Play panels",()=>{if(_s===e){_s="",window.clearInterval(pr),zt(e);return}_s=e,window.clearInterval(pr),pr=window.setInterval(()=>{if(ys===e)o((e==="movies"?E.movieAt:E.galleryAt)+1)},3200),zt(e)});t.append(a,Bt(`Panel ${cn(s,i.length)+1} of ${i.length}`),kt(Ye("◀ Prev",()=>o(s-1)),l,Ye("Next ▶",()=>o(s+1)),...e==="movies"?[Ye("\uD83C\uDFAC Cinema side",()=>fn("cinema"))]:[]))}if(e==="music"){let i=document.createElement("label");i.innerHTML="<span>Pick music files from this device</span>";let s=document.createElement("input");s.type="file",s.accept="audio/*",s.multiple=!0,s.setAttribute("aria-label","Pick music files from this device");let r=document.createElement("div"),a=null;s.addEventListener("change",()=>{if(r.innerHTML="",[...s.files??[]].forEach((o)=>{let l=URL.createObjectURL(o),c=new Audio(l);gr.push({el:c,url:l});let u=kt(Ye(`▶ ${o.name.replace(/\.[a-z0-9]+$/i,"")}`,()=>{gr.forEach((h)=>h.el.pause()),a=c,c.dataset.keep="1",document.body.append(c),c.hidden=!0,c.play().catch(()=>qe("That music file could not play here — try another.")),qe(`Playing ${o.name} — on this device only.`)}));r.append(u)}),s.files?.length)qe("Your music stays on this device — nothing uploaded.");s.value=""}),i.append(s),t.append(i,r,kt(Ye("⏸ Pause",()=>{gr.forEach((o)=>o.el.pause()),qe("Music paused.")}),Ye("▶ Resume",()=>{if(a)a.play().catch(()=>{});else qe("Pick music files first — then Resume works.")}),Ye("⏹ Stop",()=>{Mc(),a=null,r.innerHTML="",qe("Music stopped, files released.")})))}if(e==="achievements"){let i=oc(bc());Ba.forEach((s)=>t.append(Bt(`${i.includes(s.id)?s.icon:"\uD83D\uDD12"} ${s.name} — ${s.plain}${i.includes(s.id)?" ✓":""}`,i.includes(s.id)?"ach-on":"ach-off"))),t.append(Bt(`Cartridge stamps ${E.cartStamps.length}/10 · Quiz right ${E.quizRight} · Duel wins ${E.duelWins}/${E.duelPlayed} · \uD83E\uDE99 ${E.shekels} Pure Shekels (in-game only)`))}if(e==="library"||e==="cartridges"){if(t.append(Bt(`In the slot: ${sn(E.cartLoaded)?.name??"empty"} · Added by cartridge: ${E.cartAdded.length} · Stamps ${E.cartStamps.length}/10`)),E.cartLoaded)t.append(kt(Ye("▶ Open cartridge in slot",()=>Rc()),Ye("⏏ Unload",()=>{Ld(),zt(ys)})));if(t.append(kt(...oi.map((i)=>Ye(`${i.icon} ${i.name}`,()=>Qa(i.id))))),t.append(Bt("Favourite apps — tap ★ to keep near:")),t.append(kt(...An.filter((i)=>["game","learn","bible","movies","music","gallery"].includes(i.id)).map((i)=>Ye(`${E.favourites.includes(i.id)?"★":"☆"} ${i.label}`,()=>{E.favourites=ka(E.favourites,i.id),at(),zt(ys)})))),E.favourites.length)t.append(kt(...E.favourites.map((i)=>Ye(`▶ ${hr(i).label}`,()=>Ht(i)))))}if(e==="store"){if(ac.forEach((i)=>{let s=E.enquiry.includes(i.name);t.append(Bt(`${i.name} — ${i.plain}`),Ye(s?"✓ In enquiry — tap to remove":"Add to enquiry",()=>{E.enquiry=ka(E.enquiry,i.name),at(),zt("store")}))}),E.enquiry.length){let i=encodeURIComponent(`Shalom, Cohen Series. Enquiry (awaiting confirmation, no payment here):
- ${E.enquiry.join(`
- `)}`),s=document.createElement("a");s.className="app-link",s.href=`mailto:cohenseries@gmail.com?subject=Storehouse%20enquiry&body=${i}`,s.textContent="✉️ Send enquiry email — awaiting confirmation",t.append(s)}}if(e==="community"){let[i,s]=gd,r=Bt("Pass and play scoreboard — same device, take turns. Player 1: 0 · Player 2: 0","teach"),a=()=>{gd=[i,s],r.textContent=`Pass and play — Player 1: ${i} · Player 2: ${s}. Hand the Pie Duo over, be kind.`};t.append(r,kt(Ye("Player 1 +1",()=>{i++,a(),pn()}),Ye("Player 2 +1",()=>{s++,a(),pn()}),Ye("↻ Reset",()=>{i=0,s=0,a()}),Ye("⚔️ Duel together",()=>Ht("game"))))}if(e==="sync"){t.append(Bt("No account cloud yet — honest. Export your save, keep the file, import it anywhere Pie Duo opens.")),t.append(kt(Ye("⬇ Export save",()=>{let r=new Blob([JSON.stringify(E,null,2)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(r),a.download="pie-duo-save.json",a.click(),window.setTimeout(()=>URL.revokeObjectURL(a.href),4000),vr("☁️ Save exported — keep it safe")})));let i=document.createElement("label");i.innerHTML="<span>Import a Pie Duo save file</span>";let s=document.createElement("input");s.type="file",s.accept="application/json,.json",s.setAttribute("aria-label","Import a Pie Duo save file"),s.addEventListener("change",()=>{let r=s.files?.[0];if(!r)return;r.text().then((a)=>{try{let o=JSON.parse(a);if(!o||typeof o!=="object"||!("gestureMode"in o))throw Error("not a save");E=or(o),at(),hi(),Ms(),Mr(),Rt(E.deviceYaw,E.devicePitch,!1),Jt(E.hingeDeg,!1),$a(E.glass),Ya(E.shell),Pi("north",E.wallNorth,!1),Pi("entry",E.wallEntry,!1),ui(E.zenCalm,!1),bs(),Za(E.screenSize,!1),Ja(E.idleStyle,!1),Sr(!1,!1),vr("☁️ Save imported — progress restored"),Ht("home")}catch{qe("That file is not a Pie Duo save — nothing changed.")}})}),i.append(s),t.append(i),t.append(Ye("\uD83D\uDDD1 Reset progress on this device",()=>{if(window.confirm("Reset Pie Duo progress on this device? Cartridges, stamps and scores clear."))E=or(null),at(),hi(),Ms(),Mr(),Rt(E.deviceYaw,E.devicePitch,!1),Jt(E.hingeDeg,!1),$a(E.glass),Ya(E.shell),Pi("north",E.wallNorth,!1),Pi("entry",E.wallEntry,!1),ui(E.zenCalm,!1),bs(),Za(E.screenSize,!1),Ja(E.idleStyle,!1),Sr(!1,!1),Ht("home")}))}if(e==="charity"){lc.forEach((s)=>{let r=E.charityDone.includes(s.id);t.append(Ye(`${r?"✓":"○"} ${s.name}`,()=>{if(E.charityDone=ka(E.charityDone,s.id),!r&&!E.notices.includes(`kind:${s.id}`))E.shekels+=1,E.notices=cc(E.notices,`kind:${s.id}`);at(),hi(),zt("charity")},"choice"))});let i=document.createElement("a");i.className="app-link",i.href="mailto:cohenseries@gmail.com?subject=Charity%20enquiry",i.textContent="✉️ Charity enquiry email — no donation taken here",t.append(i)}if(e==="settings")t.append(kt(Ye("⚙️ Open Settings / Customize",()=>mn(!0)),Ye("✋ Gestures guide",()=>mn(!0,"gesture-guide")),Ye("\uD83C\uDFAE Controller",()=>qe(Ec))));if(e==="zen")t.append(kt(Ye("\uD83C\uDF3F Zen Calm on",()=>{ui(!0),fn("zen")}),Ye("Zen off",()=>ui(!1))));if(e==="walls")t.append(kt(Ye("\uD83E\uDDF1 Pick other walls",()=>mn(!0)),Ye("\uD83D\uDC40 Look at other walls",()=>fn("walls"))));if(n)[...t.querySelectorAll("button")].find((i)=>i.textContent===n&&!i.disabled)?.focus()}var Ec="No controller connected — connect a gamepad, or use touch and keyboard. D-pad moves, A opens, B back, LB/RB move focus, Start Settings.";function Ht(e){let t=hr(e),[n,i]=md[t.id]??md.home;if(yc.textContent=n,xc.textContent=i,t.id!=="home")E.lastApp=t.id;E.recents=ud(E.recents,t.id),at(),hi(),zt(t.id),qe(`${n} — ${ms(t.id)}. On the Pie Duo screens.`),document.querySelectorAll("[data-app]").forEach((a)=>{if(a.dataset.app===t.id)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});let s=document.getElementById("info-panel"),r=s?.closest(".screen");if(s&&r)r.scrollTo({top:Math.max(0,s.offsetTop-12),behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});pn(),ct()}var Q0=ne("menu");Y0.forEach(([e,t,n,i])=>{let s=document.createElement("button");s.type="button",s.innerHTML=`<span aria-hidden="true">${e}</span> ${t}<small>${n} · ${ms(i)}</small>`,s.dataset.app=i,s.setAttribute("aria-label",`${t} — ${n}. ${ms(i)}`),s.addEventListener("click",()=>Ht(i)),Q0.append(s)});var j0=ne("tiles");Z0.forEach(([e,t,n,i])=>{let s=document.createElement("button");s.type="button",s.innerHTML=`<span class="ic" aria-hidden="true">${e}</span><strong>${t}</strong><small>${n}</small><small class="badge">${ms(i)}</small>`,s.dataset.app=i,s.setAttribute("aria-label",`${t} — ${n}. ${ms(i)}`),s.addEventListener("click",()=>Ht(i)),j0.append(s)});var e_=ne("media-doors");Ju.forEach((e)=>{let t=document.createElement("button");t.type="button",t.innerHTML=`<span aria-hidden="true">${e.icon}</span> ${e.label}<small>${e.plain} · ${e.live?"Play here":"Info"}</small>`,t.dataset.app=e.id,t.setAttribute("aria-label",`${e.label} — ${e.plain}`),t.addEventListener("click",()=>Ht(e.id)),e_.append(t)});document.querySelectorAll("[data-door]").forEach((e)=>{e.dataset.app=e.dataset.door??"home",e.addEventListener("click",()=>Ht(e.dataset.door??"home"))});ne("hero").addEventListener("click",()=>Ht("game"));ne("btn-continue").addEventListener("click",()=>Ht(E.lastApp));ne("btn-blueprint-dock").addEventListener("click",()=>mn(!0,"blueprint"));var t_=[["א","Alef","#e8edf2"],["ב","Bet","#f5b841"],["ג","Gimel","#d97706"],["ד","Dalet","#cbd5e1"],["ה","He","#14b8a6"],["ו","Vav","#2563eb"],["ז","Zayin","#dc2626"],["ת","Tav \uD83D\uDC51","#7c3aed"]],uc={Alef:"Alef א — silent letter, number 1, ox / beginning. A living ally.",Bet:"Bet ב — sound b, number 2, house. A living ally.",Gimel:"Gimel ג — sound g, number 3, camel. A living ally.",Dalet:"Dalet ד — sound d, number 4, door. A living ally.",He:"He ה — sound h, number 5, window / behold. A living ally.",Vav:"Vav ו — sound v, number 6, hook / and. A living ally.",Zayin:"Zayin ז — sound z, number 7, sword — verse light, never against letters. A living ally.","Tav \uD83D\uDC51":"Tav ת — sound t, number 400, mark / final gate. A living ally, standalone Gate Card when buying."};t_.forEach(([e,t,n])=>{let i=document.createElement("button");i.type="button",i.className="gem",i.style.setProperty("--gem",n),i.title=`${t} — living ally, tap to learn`,i.setAttribute("aria-label",uc[t]),i.innerHTML=`<strong lang="he">${e}</strong><small>${t}</small>`,i.addEventListener("click",()=>{let s=t.replace(" \uD83D\uDC51","");if(!E.gemsSeen.includes(s))E.gemsSeen.push(s),at(),_r();window.clearInterval(pr),ys="learn",yc.textContent=`${e} ${t} — living ally`,xc.textContent=uc[t],vc.innerHTML="",qe(uc[t]),pn(),ct()}),ne("gems").append(i)});function Ed(){let e=new Date;ne("clock-time").textContent=e.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"}),ne("clock-date").textContent=e.toLocaleDateString([],{weekday:"long",month:"long",day:"numeric",year:"numeric"})}Ed();window.setInterval(Ed,20000);ne("search").addEventListener("input",(e)=>{let t=e.target.value.trim().toLowerCase();if(document.querySelectorAll("#menu button, #tiles button, #media-doors button").forEach((n)=>{n.style.display=!t||(n.textContent??"").toLowerCase().includes(t)?"":"none"}),!t)qe("Pie OS home — tap a tile, or type to search.");if(t){let n=ic(t);qe(n.length?`Found ${n.map((i)=>i.label).join(", ")} — press Enter to open ${n[0].label}.`:`No Pie OS place matches “${t}” — try bible, games, music, settings.`)}});ne("search").addEventListener("keydown",(e)=>{if(e.key!=="Enter")return;let t=e.target,n=ic(t.value);if(t.value="",document.querySelectorAll("#menu button, #tiles button, #media-doors button").forEach((i)=>{i.style.display=""}),t.blur(),n.length)Ht(n[0].id)});ne("search").addEventListener("focus",(e)=>{let t=e.target,n=t.closest(".screen");if(n)n.scrollTo({top:Math.max(0,t.offsetTop-70),behavior:"smooth"})});try{navigator.getBattery?.().then((t)=>{let n=()=>{let i=document.getElementById("battery");if(i)i.textContent=`\uD83D\uDD0B ${Math.round(t.level*100)}%${t.charging?" ⚡":""}`};n(),t.addEventListener("levelchange",n),t.addEventListener("chargingchange",n)}).catch(()=>{})}catch{}function n_(){return[...document.querySelectorAll("#device button")].filter((e)=>!e.disabled&&e.getClientRects().length>0&&!e.closest("[hidden]")&&!e.closest(".screen, #hinge")?.inert)}function yr(e){let t=n_();if(!t.length)return;let n=t.indexOf(document.activeElement);t[(n+e+t.length)%t.length].focus()}var yd=[],Xa=0;function i_(){let e=[...navigator.getGamepads?.()??[]].find(Boolean);if(!e){window.clearInterval(Xa),Xa=0;return}let t=e.buttons.map((a)=>a.pressed),n=t.map((a,o)=>a&&!yd[o]);yd=t;let i=dd(n),s=e.axes[0]??0,r=e.axes[1]??0;if(i==="activate")document.activeElement?.click?.();else if(i==="back")if(!ne("customize").hidden)mn(!1);else Ht("home");else if(i==="settings")mn(!0);else if(i==="next"||i==="right"||i==="down")yr(1);else if(i==="prev"||i==="left"||i==="up")yr(-1);else if(Math.abs(s)>0.7||Math.abs(r)>0.7)yr(s+r>0?1:-1)}window.addEventListener("gamepadconnected",(e)=>{if(Ec=`\uD83C\uDFAE Controller connected: ${e.gamepad.id.slice(0,48)} — D-pad moves, A opens, B back, LB/RB move, Start Settings.`,vr("\uD83C\uDFAE Controller connected"),!Xa)Xa=window.setInterval(i_,120)});window.addEventListener("gamepaddisconnected",()=>{Ec="Controller disconnected — touch and keyboard still work.",vr("\uD83C\uDFAE Controller disconnected")});document.addEventListener("keydown",(e)=>{let t=e.target;if(t.closest("input, textarea, select"))return;if(e.key==="ArrowDown"||e.key==="ArrowRight"){if(t.tagName==="BUTTON")e.preventDefault(),yr(1)}if(e.key==="ArrowUp"||e.key==="ArrowLeft"){if(t.tagName==="BUTTON")e.preventDefault(),yr(-1)}});var ht=ne("device"),wc=ne("closed"),gc=ne("back");function qa(){let e=!wc.hidden||!gc.hidden||!ne("customize").hidden;document.querySelectorAll(".screen, #hinge").forEach((t)=>{t.inert=e})}var xt=E.hingeDeg;function Jt(e,t=!0){xt=fs(e),E.hingeDeg=xt,at(),ht.dataset.hinge=String(Math.round(xt)),ht.dataset.state=cr(xt);let n=Yu(xt);document.documentElement.style.setProperty("--fold",`${n}deg`),ne("hinge-deg").textContent=`${Math.round(xt)}°`,ne("hinge-slider").value=String(xt),document.querySelectorAll("#hinge-presets button").forEach((r)=>r.setAttribute("aria-pressed",String(Number(r.dataset.deg)===xt)));let i=cr(xt),s=i!=="closed";if(wc.hidden=s,!s)Sr(!1,!1),ne("customize").hidden=!0,ne("btn-customize").setAttribute("aria-expanded","false");if(qa(),ne("btn-fold").textContent=s?"Close":"◐ Open",ne("dock-fold").textContent=s?"● Close":"◐ Open",ne("dock-fold").setAttribute("aria-expanded",String(s)),t&&!s)ne("btn-unfold").focus();if(ne("btn-fold").setAttribute("aria-expanded",String(s)),t)qe(i==="open"?`Hinge ${Math.round(xt)}° — Pie Duo open, Pie OS on the screens. Rotate it, it stays yours.`:i==="ajar"?`Hinge ${Math.round(xt)}° — ajar, peek inside. Keep opening, Pie OS is waking.`:"Pie Duo closed — translucent shell, Pie OS rests inside. Open any time.")}var wd=()=>{ct([10,30,10]),Jt(xt>=70?0:174),Tt(xt>=70?`\uD83E\uDD67 Pie Duo open ${Math.round(xt)}°`:"\uD83E\uDD67 Pie Duo closed — tap ◐ Open")};ne("btn-fold").addEventListener("click",wd);ne("dock-fold").addEventListener("click",wd);ne("btn-unfold").addEventListener("click",()=>Jt(174));var Wn=!1,xd=0;function Sr(e,t=!0){if(Wn=e,ht.classList.toggle("flipped",e),ht.dataset.flipped=String(e),window.clearTimeout(xd),window.matchMedia("(prefers-reduced-motion: reduce)").matches||!t)gc.hidden=!e;else xd=window.setTimeout(()=>{if(gc.hidden=!Wn,qa(),Wn)ne("btn-flip-back").focus();else ne("dock-flip").focus()},340);ne("dock-flip").setAttribute("aria-pressed",String(e)),ne("btn-flip").setAttribute("aria-pressed",String(e));let i=ar(E.shell);if(ne("back-color").textContent=`${i.name} translucent shell · Pie OS rests on the other side`,qa(),t)ct([10,30,10]),Tt(e?"↻ Flipped — clear back, cross emblem":"↻ Screens to you — Pie OS live"),qe(e?`Pie Duo flipped over — ${i.name} translucent back, gold cross emblem. Tap ↻ Flip in the gold dock for the screens.`:"Screens to you — Pie OS live on both screens.")}var Tc=()=>Sr(!Wn);ne("btn-flip").addEventListener("click",Tc);ne("dock-flip").addEventListener("click",Tc);ne("btn-flip-back").addEventListener("click",()=>Sr(!1));var di=0;ht.addEventListener("click",(e)=>{if(e.detail>0&&performance.now()<di)e.preventDefault(),e.stopPropagation()},!0);var vd=(e)=>e instanceof HTMLElement&&Boolean(e.closest("input, textarea, select")),Rn=ne("hinge"),mt=null;Rn.addEventListener("pointerdown",(e)=>{if(mt)return;mt={id:e.pointerId,x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY,lastT:performance.now(),velY:0,deg:xt,yaw:E.deviceYaw,moved:0,axis:null};try{Rn.setPointerCapture(e.pointerId)}catch{}});Rn.addEventListener("pointermove",(e)=>{if(!mt||e.pointerId!==mt.id)return;let t=e.clientX-mt.x,n=e.clientY-mt.y;mt.moved=Math.max(mt.moved,Math.hypot(t,n));let i=performance.now(),s=Math.max(1,i-mt.lastT);if(mt.velY=(e.clientY-mt.lastY)/s,mt.lastX=e.clientX,mt.lastY=e.clientY,mt.lastT=i,!E.gestures.hingeSwipe||mt.moved<=6)return;if(mt.moved<14&&!mt.axis)return;mt.axis??=Math.abs(t)>Math.abs(n)*1.4?"rotate":"fold",di=i+400,ht.classList.add("gesturing");let r=E.gestureMode==="pro";if(mt.axis==="rotate")Rt(mt.yaw+t*(r?0.34:0.26),E.devicePitch,!1),Tt(`⟳ Turning ${Math.round(E.deviceYaw)}°`);else Jt(mt.deg-n*(r?1.15:0.9),!1),Tt(`\uD83E\uDD67 Hinge ${Math.round(xt)}°`)});var Td=(e)=>{if(e&&mt&&e.pointerId!==mt.id)return;if(ht.classList.remove("gesturing"),!mt)return;let t=mt;if(mt=null,t.moved<=6){if(xt<70)Jt(174);else Tt("✋ Tap ● Close in the gold dock, or drag hinge down"),qe("Pie Duo stays open — tap ● Close in the gold dock at the bottom, or drag the gold hinge down to close, up to open, sideways to rotate.");return}if(!E.gestures.hingeSwipe)return;if(ct(),t.axis==="rotate")Rt(E.deviceYaw,E.devicePitch);else Jt(rd(xt,performance.now()-t.lastT>80?0:-t.velY));Tt(`\uD83E\uDD67 Hinge ${Math.round(xt)}° · turned ${Math.round(E.deviceYaw)}°`)};Rn.addEventListener("pointerup",Td);Rn.addEventListener("pointercancel",Td);Rn.addEventListener("lostpointercapture",()=>{mt=null,ht.classList.remove("gesturing")});Rn.addEventListener("click",(e)=>{if(e.detail===0)Jt(xt>=70?0:174)});Rn.addEventListener("keydown",(e)=>{if(e.stopPropagation(),e.key==="ArrowUp")e.preventDefault(),Jt(xt+17);if(e.key==="ArrowDown")e.preventDefault(),Jt(xt-17);if(e.key==="ArrowLeft")e.preventDefault(),Rt(E.deviceYaw-8,E.devicePitch);if(e.key==="ArrowRight")e.preventDefault(),Rt(E.deviceYaw+8,E.devicePitch)});var rn=new Map,Ss=0,_c=0,Cn=1,Ad=1,Ii=!1,xs=0,Ac=()=>{document.documentElement.style.setProperty("--device-scale",String(Ad*Cn)),ht.dataset.scale=String(Math.round(Cn*100))},Cd=()=>{let[e,t]=[...rn.values()];Ss=Math.hypot(e.x-t.x,e.y-t.y),_c=Math.atan2(t.y-e.y,t.x-e.x)*180/Math.PI};window.addEventListener("pointerdown",(e)=>{let t=e.target;if(t===Rn||t.closest("#closed, #back, #grab-handle, #control-dock"))return;let n=t.closest(".screen, #customize");rn.set(e.pointerId,{x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,lastX:e.clientX,lastY:e.clientY,lastT:performance.now(),velX:0,axis:null,scroller:n,form:vd(t)});let[i]=[...rn.values()];if(rn.size===2&&!t.closest("#customize")&&!vd(t)&&!i.form&&(E.gestures.pinch||E.gestures.twist))Ii=!0,xs=0,Cd(),ht.classList.add("gesturing"),di=performance.now()+600,Tt("\uD83E\uDD0F Pinch bigger/smaller · twist to turn")});window.addEventListener("pointermove",(e)=>{let t=rn.get(e.pointerId);if(!t)return;let n=performance.now(),i=Math.max(1,n-t.lastT),s=e.clientX-t.x,r=e.clientY-t.y;if(t.velX=s/i,t.x=e.clientX,t.y=e.clientY,t.lastX=e.clientX,t.lastY=e.clientY,t.lastT=n,Ii&&rn.size===2){let[l,c]=[...rn.values()],u=Math.hypot(l.x-c.x,l.y-c.y),h=Math.atan2(c.y-l.y,c.x-l.x)*180/Math.PI;if(Ss>0){let d=E.gestureMode==="pro";if(E.gestures.twist){if(xs+=ed(_c,h),Math.abs(xs)>0.3)Rt(E.deviceYaw+xs*(d?1.6:1.15),E.devicePitch,!1),xs=0,Tt(`⟳ Turning ${Math.round(E.deviceYaw)}°`)}if(E.gestures.pinch&&u>0)Cn=jl(Cn,u/Ss),Ac(),Tt(`\uD83E\uDD0F Pie Duo ${Math.round(Cn*100)}%`)}Ss=u,_c=h,di=n+600;return}if(rn.size!==1||t.form||!t.scroller)return;let a=t.scroller?.id==="customize",o=t.axis!==null;if(t.axis??=a?Math.hypot(e.clientX-t.startX,e.clientY-t.startY)>=10?"scroll":null:td(e.clientX-t.startX,e.clientY-t.startY),!t.axis)return;if(di=n+140,t.axis==="scroll"){if(t.scroller)t.scroller.scrollTop-=o?r:e.clientY-t.startY}else if(E.gestures.roomFlick)xr?.(o?s:e.clientX-t.startX,0,0),Tt("\uD83D\uDC40 Looking around the space")});var Rd=(e)=>{let t=rn.get(e.pointerId);if(rn.delete(e.pointerId),Ii&&rn.size===2){Cd(),xs=0;return}if(Ii&&rn.size<2){if(Ii=!1,Ss=0,ht.classList.remove("gesturing"),di=performance.now()+400,E.gestures.pinch||E.gestures.twist)ct(),qe(`Pinch/twist done — Pie Duo ${Math.round(Cn*100)}% size, hinge ${Math.round(xt)}°, rotated ${Math.round(E.deviceYaw)}°. Pie OS live on both screens.`);rn.forEach((n)=>{n.startX=n.x,n.startY=n.y,n.axis=null});return}if(t?.axis)di=performance.now()+350;if(t?.axis==="room"&&E.gestures.roomFlick&&xr){let n=performance.now()-t.lastT>80?0:ec(t.velX*16,16,!0);if(n!==0)xr?.(0,0,n),ct(),qe("Room flick — the space glides. Drag again or use Views any time.")}};window.addEventListener("pointerup",Rd);window.addEventListener("pointercancel",Rd);var Cc=()=>{rn.clear(),Ii=!1,Ss=0,mt=null,ht.classList.remove("gesturing")};window.addEventListener("blur",Cc);window.addEventListener("pagehide",()=>{Cc();try{window.localStorage.setItem(Da,JSON.stringify(E))}catch{}});window.addEventListener("pageshow",Cc);function Rt(e,t,n=!0){E.deviceYaw=ir(e),E.devicePitch=sr(t),at(),ht.dataset.yaw=String(Math.round(E.deviceYaw)),ht.dataset.pitch=String(Math.round(E.devicePitch));let i=document.documentElement.style;if(i.setProperty("--device-yaw",`${E.deviceYaw}deg`),i.setProperty("--device-pitch",`${E.devicePitch}deg`),ne("rotate-deg").textContent=`${Math.round(E.deviceYaw)}°`,ne("tilt-deg").textContent=`${Math.round(E.devicePitch)}°`,ne("rotate-slider").value=String(E.deviceYaw),ne("tilt-slider").value=String(E.devicePitch),document.querySelectorAll("#rotate-presets button").forEach((s)=>s.setAttribute("aria-pressed",String(Number(s.dataset.yaw)===E.deviceYaw&&Number(s.dataset.pitch)===E.devicePitch))),n)qe(E.deviceYaw===0&&E.devicePitch===0?"Pie Duo front — both screens to you, Pie OS live.":`Pie Duo rotated ${Math.round(E.deviceYaw)}°, tilt ${Math.round(E.devicePitch)}° — pick it up, OS stays on its screens.`)}function s_(){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){Rt(0,0),qe("Fun spin rests under Reduced Motion — Pie Duo front, calm.");return}ht.classList.add("spinning"),document.documentElement.style.setProperty("--device-yaw",`${E.deviceYaw+360}deg`),ct([10,40,10,40,18]),pn(),Ka(),qe("⟳ Fun spin — Pie Duo turns in your hands and lands back with Pie OS live."),window.setTimeout(()=>{ht.classList.remove("spinning"),Rt(E.deviceYaw,E.devicePitch,!1)},1150)}var Pd=()=>{let e=E.deviceYaw>=24?-24:E.deviceYaw+24;ct(),Rt(e,E.devicePitch),Tt(`⟳ Turning ${Math.round(E.deviceYaw)}° — hold ✋ Drag to turn your way`)};ne("btn-rotate").addEventListener("click",Pd);ne("dock-rotate").addEventListener("click",Pd);{let e=ne("grab-handle"),t=null;e.addEventListener("pointerdown",(i)=>{if(t)return;t={id:i.pointerId,x:i.clientX,y:i.clientY,yaw:E.deviceYaw,pitch:E.devicePitch,moved:0};try{e.setPointerCapture(i.pointerId)}catch{}Tt("✋ Move your finger — Pie Duo turns")}),e.addEventListener("pointermove",(i)=>{if(!t||i.pointerId!==t.id)return;let s=i.clientX-t.x,r=i.clientY-t.y;if(t.moved=Math.max(t.moved,Math.hypot(s,r)),t.moved<=5)return;if(!E.gestures.hingeSwipe){Tt("Drag is off — Customize → Gesture options");return}di=performance.now()+300,ht.classList.add("gesturing");let a=nd(t.yaw,t.pitch,s,r);Rt(a.yaw,a.pitch,!1),Tt(`✋ Turning ${Math.round(E.deviceYaw)}° · tilt ${Math.round(E.devicePitch)}°`)});let n=(i)=>{if(i&&t&&i.pointerId!==t.id)return;if(ht.classList.remove("gesturing"),!t)return;let s=t.moved;if(t=null,s<=5)ct(),Rt(E.deviceYaw>=24?-24:E.deviceYaw+24,E.devicePitch),Tt(`⟳ Turning ${Math.round(E.deviceYaw)}° — hold and drag to turn your way`);else ct(),Rt(E.deviceYaw,E.devicePitch)};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),e.addEventListener("lostpointercapture",()=>{t=null,ht.classList.remove("gesturing")}),e.addEventListener("contextmenu",(i)=>i.preventDefault()),Rn.addEventListener("contextmenu",(i)=>i.preventDefault()),e.addEventListener("click",(i)=>{if(i.detail===0)ct(),Rt(E.deviceYaw>=24?-24:E.deviceYaw+24,E.devicePitch)})}ne("btn-open").addEventListener("click",()=>{ct([10,30,10]),Jt(174),mn(!1)});ne("btn-close").addEventListener("click",()=>{ct([10,30,10]),Jt(0)});ne("btn-spin").addEventListener("click",s_);var Id=(e)=>{Cn=jl(Cn,e),Ac(),ct(),Tt(`\uD83E\uDD0F Pie Duo ${Math.round(Cn*100)}%`),qe(`Pie Duo ${Math.round(Cn*100)}% size — pinch does this too, buttons always work.`)};ne("btn-zoom-in").addEventListener("click",()=>Id(1.14));ne("btn-zoom-out").addEventListener("click",()=>Id(0.88));id.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=e.label,t.dataset.yaw=String(e.yaw),t.dataset.pitch=String(e.pitch),t.setAttribute("aria-label",`${e.label} — rotate ${e.yaw} degrees, tilt ${e.pitch} degrees`),t.addEventListener("click",()=>{ct(),Rt(e.yaw,e.pitch)}),ne("rotate-presets").append(t)});ne("rotate-slider").addEventListener("input",(e)=>{ht.classList.add("gesturing"),Rt(Number(e.target.value),E.devicePitch,!1)});ne("rotate-slider").addEventListener("change",()=>ht.classList.remove("gesturing"));ne("tilt-slider").addEventListener("input",(e)=>{ht.classList.add("gesturing"),Rt(E.deviceYaw,Number(e.target.value),!1)});ne("tilt-slider").addEventListener("change",()=>ht.classList.remove("gesturing"));function r_(e,t=!0){let n=nr(e);if(E.gestureMode=n.id,E.gestures=tr(null,n.id),at(),Mr(),t)qe(`${n.name} gestures — ${n.plain}. Screen taps always belong to Pie OS.`)}function Mr(){document.querySelectorAll("#gesture-modes button").forEach((i)=>i.setAttribute("aria-pressed",String(i.dataset.mode===E.gestureMode))),document.querySelectorAll("#gesture-toggles button").forEach((i)=>i.setAttribute("aria-pressed",String(E.gestures[i.dataset.gesture]))),document.querySelectorAll("[data-guide-gesture]").forEach((i)=>{let s=lr.find((o)=>o.id===i.dataset.guideGesture);if(!s)return;let r=E.gestures[s.id],a=i.querySelector(".guide-state");if(a)a.textContent=r?"On":"Off";i.classList.toggle("guide-off",!r)}),document.querySelectorAll("[data-guide-mode]").forEach((i)=>{let s=ds.find((o)=>o.id===i.dataset.guideMode);if(!s)return;let r=E.gestureMode===s.id,a=i.querySelector(".guide-state");if(a)a.textContent=r?"Your hands now":"";i.classList.toggle("guide-current",r)});let e=document.querySelector("[data-guide-custom]");if(e){let i=E.gestureMode==="custom",s=e.querySelector(".guide-state");if(s)s.textContent=i?"Your hands now":"";e.classList.toggle("guide-current",i)}let t=E.gestures,n=["Tap to use"];if(t.pinch)n.push("pinch anywhere bigger/smaller");if(t.twist)n.push("twist to rotate");if(t.hingeSwipe)n.push("hold gold ✋ handle to turn");if(t.roomFlick)n.push("flick sideways for the room");if(t.tapCart3d)n.push("tap a 3D cartridge (Look at desk)");if(n.length===1)n.push("buttons do every move");ne("gesture-hint").textContent=`${n.join(" · ")}. Guide + switches: Customize.`}function a_(){let e=ne("gesture-guide-body"),t=(l,c,u)=>{let h=document.createElement(l);if(h.textContent=c,u)h.className=u;return e.append(h),h};t("p",ps.motto,"guide-motto"),t("p",ps.intro,"guide-intro"),t("h3",ps.gesturesTitle,"guide-h");let n=document.createElement("ul");n.className="guide-list",e.append(n),lr.forEach((l)=>{let c=document.createElement("li");c.dataset.guideGesture=l.id;let u=document.createElement("strong");u.textContent=l.name;let h=document.createElement("span");h.textContent=` — ${l.plain}`;let d=document.createElement("span");d.className="guide-state",c.append(u,h,d),n.append(c)}),t("h3",ps.modesTitle,"guide-h");let i=document.createElement("ul");i.className="guide-list",e.append(i),ds.forEach((l)=>{let c=document.createElement("li");c.dataset.guideMode=l.id;let u=document.createElement("strong");u.textContent=l.name;let h=document.createElement("span");h.textContent=` — ${l.plain}`;let d=document.createElement("span");d.className="guide-state",c.append(u,h,d),i.append(c)});let s=document.createElement("li");s.dataset.guideCustom="true";let r=document.createElement("strong");r.textContent="Custom";let a=document.createElement("span");a.textContent=" — your own mix from the switches below.";let o=document.createElement("span");o.className="guide-state",s.append(r,a,o),i.append(s),t("p",ps.closing,"guide-closing")}a_();ds.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=e.name,t.dataset.mode=e.id,t.title=e.plain,t.setAttribute("aria-label",`${e.name} gesture mode — ${e.plain}`),t.addEventListener("click",()=>{ct(),r_(e.id),mn(!1),Tt("✋ Try it now — hold the gold handle and move")}),ne("gesture-modes").append(t)});lr.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=e.name,t.dataset.gesture=e.id,t.title=e.plain,t.setAttribute("aria-label",`${e.name} — ${e.plain}`),t.addEventListener("click",()=>{E.gestures[e.id]=!E.gestures[e.id],E.gestureMode="custom",at(),Mr(),ct(),qe(`${e.name} ${E.gestures[e.id]?"on":"off"} — ${e.plain}. Close Customize to try it.`)}),ne("gesture-toggles").append(t)});document.addEventListener("keydown",(e)=>{let t=e.target;if(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||e.metaKey||e.ctrlKey||e.altKey)return;if(e.key.toLowerCase()==="o")Jt(xt>=70?0:174);else if(e.key.toLowerCase()==="r")Rt(E.deviceYaw>=24?-24:E.deviceYaw+24,E.devicePitch);else if(e.key.toLowerCase()==="f")Tc();else if(e.key==="ArrowLeft"&&t===document.body)Rt(E.deviceYaw-8,E.devicePitch);else if(e.key==="ArrowRight"&&t===document.body)Rt(E.deviceYaw+8,E.devicePitch)});function Ka(){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=ht.getBoundingClientRect();for(let t=0;t<10;t++){let n=document.createElement("span");n.className="sparkle",n.textContent=t%3?"✦":"✝",n.style.left=`${e.left+e.width*(0.2+t%5*0.15)}px`,n.style.top=`${e.top+e.height*0.72}px`,n.style.color=sn(E.cartLoaded)?.color??"#ffe9a8",document.body.append(n),window.setTimeout(()=>n.remove(),950)}}function Ms(){let e=sn(E.cartLoaded),t=ne("cart-slot");if(t.classList.toggle("loaded",Boolean(e)),e)t.style.setProperty("--cart",e.color);else t.style.removeProperty("--cart");t.innerHTML=e?`<span class="slot-cart" lang="he">${e.letter}</span><span><strong>${e.icon} ${e.name} — in the slot</strong><small>${e.integration}</small></span>`:'<span class="slot-cart">\uD83D\uDC8E</span><span><strong>Cartridge slot empty</strong><small>Tap a clear cartridge below — it loads in 3D, nothing lost.</small></span>',document.querySelectorAll("#cart-shelf button").forEach((n)=>n.setAttribute("aria-pressed",String(n.dataset.cart===E.cartLoaded))),ne("cart-drawer").textContent=E.cartAdded.length?`✝ Added by cartridge: ${E.cartAdded.map((n)=>sn(n)?.name).filter(Boolean).join(" · ")}`:"✝ Added by cartridge: load one and its app joins here — progress always kept.",ne("cart-stamps").textContent=`\uD83C\uDFC6 Stamps ${E.cartStamps.length}/${Fa.stampsTotal} — ${Fa.plain}`,ne("btn-cart-open").disabled=!e,ne("btn-cart-unload").disabled=!e}function Qa(e,t=!0){let n=sd(E.cartLoaded,e),i=sn(e);if(!i||n==="refuse"){qe("That cartridge is not in this space yet — nothing loaded, nothing lost.");return}if(n==="already"){if(t)Rc();else{let r=sn(e);Ga?.(r),Wa?.(r),Va?.(r),Ms()}return}if(E.cartLoaded==="music"&&i.id!=="music")Mc();if(E.cartLoaded=i.id,!E.cartAdded.includes(i.id))E.cartAdded.push(i.id);let s=!E.cartStamps.includes(i.id);if(s)E.cartStamps.push(i.id);if(at(),Ms(),Ga?.(i),Wa?.(i),Va?.(i),t)ct([14,35,14,35,22]),pn(),Ka(),qe(`${n==="swap"?"Swapped":"Loaded"} ${i.icon} ${i.name} ${i.letter} — ${i.integration}.${s?` Stamp ${E.cartStamps.length}/${Fa.stampsTotal}!`:""} Tap Open cartridge.`),yc.textContent=`${i.icon} ${i.name} — in the slot`,xc.textContent=`${i.plain}. ${i.integration}. Digital cartridge here; physical is concept only, not made or sold.`,vc.innerHTML=""}function Ld(){let e=sn(E.cartLoaded);if(!e)return;if(e.id==="music")Mc();E.cartLoaded=null,at(),Ms(),Ga?.(null),Wa?.(null),Va?.(null),ct([18,30,10]),qe(`Unloaded ${e.name} — back on the shelf, app and stamp kept. Nothing lost.`)}function Rc(){let e=sn(E.cartLoaded);if(!e){qe("Slot empty — tap a clear cartridge to load it first.");return}if(ct(),pn(),Ka(),e.id==="zen")ui(!0,!1),fn("zen");else if(e.place==="cinema")fn("cinema");else if(e.place==="office")fn("office");else if(e.place==="walls")fn("walls");else if(e.place==="desk")fn("desk");Ht(e.door),qe(`▶ ${e.name} open — ${e.integration}.`)}oi.forEach((e)=>{let t=document.createElement("button");t.type="button",t.dataset.cart=e.id,t.style.setProperty("--cart",e.color),t.setAttribute("aria-label",`Load ${e.name} cartridge — ${e.plain}`),t.title=`${e.name} — ${e.plain}`,t.innerHTML=`<span class="cart-letter" lang="he">${e.letter}</span><small>${e.icon} ${e.name.replace(" Pie","")}</small>`,t.addEventListener("click",()=>Qa(e.id)),ne("cart-shelf").append(t)});ne("btn-cart-open").addEventListener("click",Rc);ne("btn-cart-unload").addEventListener("click",Ld);var br=ne("customize"),mn=(e,t)=>{if(e&&(Wn||cr(xt)==="closed")){Tt(Wn?"↻ Flip back first — gold dock":"◐ Open Pie Duo first — gold dock"),qe(Wn?"Pie Duo is flipped — tap ↻ Flip in the gold dock, then Customize.":"Pie Duo is closed — tap ◐ Open in the gold dock, then Customize.");return}if(br.hidden=!e,qa(),ne("btn-customize").setAttribute("aria-expanded",String(e)),e){let n=t?document.getElementById(t):null;if(n)br.scrollTo({top:Math.max(0,n.offsetTop-64)});ne("btn-customize-close").focus()}else ne("btn-customize").focus()};document.addEventListener("keydown",(e)=>{if(e.key==="Escape"&&!br.hidden)mn(!1)});ne("btn-customize").addEventListener("click",()=>mn(br.hidden));ne("btn-customize-close").addEventListener("click",()=>mn(!1));var li="home",ci=0,mr=0,o_={screen:0,desk:0,office:0.52,cinema:-0.52,walls:Math.PI,zen:0,home:0};function fn(e){if(li=e,e==="zen")ui(!0,!1);let t=o_[e]-ci;while(t>Math.PI)t-=Math.PI*2;while(t<-Math.PI)t+=Math.PI*2;if(mr=ci+t,Ad=e==="screen"?1:e==="desk"||e==="walls"||e==="zen"?0.68:e==="office"||e==="cinema"?0.8:1,Ac(),document.querySelectorAll("#views button").forEach((n)=>n.setAttribute("aria-pressed",String(n.dataset.view===e))),qe(e==="screen"?"Look at screen — both Pie OS screens, gold hinge crease.":e==="desk"?"Look at desk — office one side, giant cinema the other, Pie Duo centre.":e==="office"?"Office side — desk, monitor, lamp, books, plant, skyline window.":e==="cinema"?"Cinema side — IMAX-type giant Pie Cinema Wall (original, not IMAX), curtains, seats, projector beam.":e==="walls"?"Other walls — entry wall behind you, your choice. North wall is behind Pie Duo at Home view.":e==="zen"?"\uD83C\uDF3F Zen Calm — quiet garden around Pie Duo. Bamboo, lanterns, still pond. Be a light. Be saved.":"Home view — screens to you, Pie OS live, office left and cinema right."),e!=="zen")ct(),pn()}Ku.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=e.label,t.dataset.view=e.id,t.title=e.plain,t.setAttribute("aria-pressed",String(e.id==="home")),t.addEventListener("click",()=>{fn(e.id),mn(!1)}),ne("views").append(t)});function Pi(e,t,n=!0){let i=Ql(t);if(e==="north")E.wallNorth=i.id,fc?.(i.id);else E.wallEntry=i.id,pc?.(i.id);if(at(),document.querySelectorAll(`#wall-${e} button`).forEach((s)=>s.setAttribute("aria-pressed",String(s.dataset.wall===i.id))),n)qe((e==="north"?fc:pc)?`${e==="north"?"North wall":"Entry wall"}: ${i.name} — ${i.plain}. Office and cinema sides stay.`:`${i.name} chosen — 3D room paused on this device, Pie OS on the screens still works.`)}["north","entry"].forEach((e)=>{us.forEach((t)=>{let n=document.createElement("button");n.type="button",n.textContent=t.name,n.dataset.wall=t.id,n.title=t.plain,n.setAttribute("aria-label",`${e==="north"?"North wall":"Entry wall"} — ${t.name}: ${t.plain}`),n.addEventListener("click",()=>{ct(),Pi(e,t.id),pn()}),ne(`wall-${e}`).append(n)})});Zu.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=`${e.label} ${e.deg}°`,t.dataset.deg=String(e.deg),t.setAttribute("aria-label",`Hinge ${e.label} ${e.deg} degrees`),t.addEventListener("click",()=>{ct(),Jt(e.deg)}),ne("hinge-presets").append(t)});ne("hinge-slider").addEventListener("input",(e)=>{ht.classList.add("gesturing"),Jt(Number(e.target.value),!1),Tt(`\uD83E\uDD67 Hinge ${Math.round(xt)}°`)});ne("hinge-slider").addEventListener("change",()=>ht.classList.remove("gesturing"));function $a(e){let t=Kl(e);E.glass=t.id,at();let n=document.documentElement.style;n.setProperty("--glass-bg",t.glassBg),n.setProperty("--glass-border",t.glassBorder),n.setProperty("--accent",t.accent),n.setProperty("--glow",t.glow),document.querySelectorAll("#glass-themes button").forEach((i)=>i.setAttribute("aria-pressed",String(i.dataset.glass===t.id))),Sc?.(),qe(`${t.name} glass — ${t.plain}. Shell colour stays yours.`)}Ca.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=e.name,t.dataset.glass=e.id,t.title=e.plain,t.addEventListener("click",()=>{ct(),$a(e.id)}),ne("glass-themes").append(t)});function Ya(e){let t=ar(e);if(E.shell=t.id,at(),document.documentElement.style.setProperty("--shell",t.hex),document.documentElement.style.setProperty("--shell-glow",t.hex),ne("shell-name").textContent=`${t.name} — clear translucent shell, gold trim. Idle glow follows this colour.`,Wn)ne("back-color").textContent=`${t.name} translucent shell · Pie OS rests on the other side`;if(vs)vs.color.set(t.hex),vs.opacity=t.opacity;document.querySelectorAll("#shell-colors button").forEach((n)=>n.setAttribute("aria-pressed",String(n.dataset.shell===t.id))),Sc?.(),qe(`${t.name} — clear translucent shell frame and cartridges with gold trim.`)}Ra.forEach((e)=>{let t=document.createElement("button");t.type="button",t.className="swatch",t.dataset.shell=e.id,t.title=e.name,t.setAttribute("aria-label",`${e.name} translucent shell`),t.style.setProperty("--sw",e.hex),t.addEventListener("click",()=>{ct(),Ya(e.id)}),ne("shell-colors").append(t)});function Za(e,t=!0){let n=tc(e);if(E.screenSize=n.id,at(),ht.dataset.screenSize=n.id,document.querySelectorAll("#screen-sizes button").forEach((i)=>i.setAttribute("aria-pressed",String(i.dataset.size===n.id))),t)ct(),Tt(`\uD83E\uDD67 Screens ${n.name}`),qe(`Pie Duo screens ${n.name} — ${n.plain}.`)}Ia.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=`\uD83E\uDD67 ${e.name}`,t.dataset.size=e.id,t.title=e.plain,t.setAttribute("aria-label",`Screen size ${e.name} — ${e.plain}`),t.addEventListener("click",()=>Za(e.id)),ne("screen-sizes").append(t)});function Ja(e,t=!0){let n=Oa(e);if(E.idleStyle=n.id,at(),ht.dataset.idle=n.id,document.querySelectorAll("#idle-styles button").forEach((i)=>i.setAttribute("aria-pressed",String(i.dataset.idle===n.id))),Ud(),t)ct(),qe(`Idle ${n.name} — ${n.plain}. Still under Reduced Motion.`)}La.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=e.id==="float"?"\uD83D\uDD4A️ Float":e.id==="glow"?"✨ Glow":"⏸ Still",t.dataset.idle=e.id,t.title=e.plain,t.setAttribute("aria-label",`Idle style ${e.name} — ${e.plain}`),t.addEventListener("click",()=>Ja(e.id)),ne("idle-styles").append(t)});var Dd=performance.now(),Nd=0,Sd=0;function Ud(){Dd=performance.now()}["pointerdown","keydown","wheel","touchstart"].forEach((e)=>window.addEventListener(e,Ud,{passive:!0}));function Fd(e){if(Nd=requestAnimationFrame(Fd),e-Sd<50)return;Sd=e;let t=window.matchMedia("(prefers-reduced-motion: reduce)").matches,n=document.hidden||!br.hidden||!wc.hidden||Wn||ht.classList.contains("gesturing")||ht.classList.contains("spinning")||e-Dd<2600,i=n?nc(0,"still",!0):nc(e,E.idleStyle,t);ht.classList.toggle("idle-on",!n&&E.idleStyle!=="still"&&!t);let s=document.documentElement.style;s.setProperty("--idle-y",`${i.y}px`),s.setProperty("--idle-yaw",`${i.yaw}deg`),s.setProperty("--idle-pitch",`${i.pitch}deg`),s.setProperty("--idle-glow",String(Math.round(i.glow*100)/100))}Nd=requestAnimationFrame(Fd);function ui(e,t=!0){if(E.zenCalm=e,at(),document.body.classList.toggle("zen-calm",e),ne("opt-zen").setAttribute("aria-pressed",String(e)),mc?.(e),!e&&li==="zen")fn("home");if(t)qe(e?mc?`\uD83C\uDF3F ${Na.name} on — ${Na.plain}`:"\uD83C\uDF3F Zen Calm on — screens softened; 3D garden paused on this device.":"Zen Calm off — office and cinema light back.")}function bs(){document.body.classList.toggle("no-labels",!E.labels),ne("opt-labels").setAttribute("aria-pressed",String(E.labels)),ne("opt-sound").setAttribute("aria-pressed",String(E.sound)),ne("opt-starfield").setAttribute("aria-pressed",String(E.starfield)),ne("starfield").style.display=E.starfield?"":"none",at()}ne("opt-labels").addEventListener("click",()=>{E.labels=!E.labels,bs(),qe(E.labels?"Labels on — plain words everywhere.":"Labels off — clean screens.")});ne("opt-sound").addEventListener("click",()=>{E.sound=!E.sound,bs(),pn(),qe(E.sound?"Sound on — gentle chimes.":"Sound off.")});ne("opt-starfield").addEventListener("click",()=>{E.starfield=!E.starfield,bs(),Md?.(E.starfield),qe(E.starfield?"Starfield on — Gemini glass sky.":"Starfield off.")});ne("opt-zen").addEventListener("click",()=>{let e=!E.zenCalm;if(ui(e),e)fn("zen")});function l_(e){if(e==="side")return`<svg viewBox="0 0 320 180" role="img" aria-label="Side blueprint — hinge fold"><path d="M60 150 L160 60 L260 150" fill="none" stroke="${"var(--glow)"}" stroke-width="10" stroke-linecap="round"/><circle cx="160" cy="60" r="12" fill="${"var(--accent)"}"/><path d="M30 160 H290" stroke="${"var(--accent)"}" stroke-width="3" stroke-dasharray="8 6"/><text x="160" y="40" fill="#fff" text-anchor="middle" font-size="13">gold hinge 0–180°</text></svg>`;if(e==="top")return`<svg viewBox="0 0 320 180" role="img" aria-label="Top blueprint — cartridge slot"><rect x="40" y="45" width="240" height="90" rx="24" fill="none" stroke="${"var(--glow)"}" stroke-width="5"/><rect x="150" y="45" width="20" height="90" fill="${"var(--accent)"}"/><rect x="205" y="70" width="52" height="14" rx="7" fill="none" stroke="${"var(--accent)"}" stroke-width="4"/><text x="160" y="160" fill="#fff" text-anchor="middle" font-size="13">cartridge slot · gold spine</text></svg>`;return`<svg viewBox="0 0 320 180" role="img" aria-label="Front blueprint — both screens"><rect x="35" y="25" width="118" height="130" rx="16" fill="none" stroke="${"var(--glow)"}" stroke-width="5"/><rect x="167" y="25" width="118" height="130" rx="16" fill="none" stroke="${"var(--glow)"}" stroke-width="5"/><rect x="153" y="25" width="14" height="130" fill="${"var(--accent)"}"/><text x="160" y="95" fill="${"var(--accent)"}" text-anchor="middle" font-size="26">✝</text><text x="160" y="175" fill="#fff" text-anchor="middle" font-size="13">both screens · Pie OS live</text></svg>`}function Od(e){let t=Qu(e);ne("blueprint").innerHTML=`${l_(t.id)}<figcaption>${t.label} — ${t.plain}</figcaption>`,document.querySelectorAll("#blueprint-btns button").forEach((n)=>n.setAttribute("aria-pressed",String(n.dataset.bp===t.id)))}Pa.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=e.label,t.dataset.bp=e.id,t.title=e.plain,t.addEventListener("click",()=>Od(e.id)),ne("blueprint-btns").append(t)});ne("credit").textContent=ju.credit;try{let e=ne("starfield"),t=e.getContext("2d");if(t){let n=()=>{e.width=window.innerWidth,e.height=window.innerHeight,t.clearRect(0,0,e.width,e.height);for(let i=0;i<220;i++)t.fillStyle=`rgba(255,255,255,${0.25+i%5*0.14})`,t.beginPath(),t.arc(i*137%e.width,i*89%e.height,i%7===0?1.8:1,0,Math.PI*2),t.fill()};n(),window.addEventListener("resize",n)}}catch{}function dc(e,t,n){let i=document.createElement("canvas");i.width=e,i.height=t,n(i.getContext("2d"));let s=new si(i);return s.colorSpace=ei,s.anisotropy=8,s}try{let p=function(y,D){let V=Ql(D);if(y.fillStyle=V.bg,y.fillRect(0,0,1024,512),y.fillStyle=V.panel,y.fillRect(36,36,952,440),y.strokeStyle=V.accent,y.lineWidth=6,y.strokeRect(36,36,952,440),y.textAlign="center",V.pattern==="shelves"){let Q=["#38bdf8","#f2c94c","#a9744f","#14b8a6","#ef4444","#a855f7","#e8f4ff"];for(let _e=0;_e<3;_e++){let Te=120+_e*130;for(let Le=0;Le<34;Le++)y.fillStyle=Q[(Le+_e)%Q.length],y.globalAlpha=0.82,y.fillRect(80+Le*26,Te-78-Le%3*8,18,78+Le%3*8),y.globalAlpha=1;y.fillStyle="#f2c94c",y.fillRect(64,Te,896,10)}y.fillStyle="#ffe9a8",y.font="900 44px system-ui,sans-serif",y.fillText("✝ Library",512,84)}else if(V.pattern==="frames")[["\uD83C\uDFF0","The Journey"],["✝","Be a light"],["\uD83C\uDF0D","Universe"],["א","Alef to Tav"]].forEach(([Q,_e],Te)=>{let Le=110+Te*215;y.strokeStyle="#f2c94c",y.lineWidth=8,y.strokeRect(Le,110,180,240),y.fillStyle="#0a1c3f",y.fillRect(Le+10,120,160,220),y.font="84px system-ui,sans-serif",y.fillText(Q,Le+90,240),y.fillStyle="#fff",y.font="800 26px system-ui,sans-serif",y.fillText(_e,Le+90,315)}),y.fillStyle="#ffe9a8",y.font="900 44px system-ui,sans-serif",y.fillText("Gallery",512,84);else if(V.pattern==="letters"){let Q="אבגדהוזחטיכלמנסעפצקרשת".split("");y.font="900 62px system-ui,sans-serif",Q.forEach((_e,Te)=>{y.fillStyle=Te===21?"#f2c94c":"#ecfdf5",y.fillText(_e,130+Te%11*78,190+Math.floor(Te/11)*130)}),y.fillStyle="#a7f3d0",y.font="900 44px system-ui,sans-serif",y.fillText("Cohen Academy — letters are allies",512,96),y.font="800 30px system-ui,sans-serif",y.fillText("Learn · Play · Collect · Interact",512,440)}else if(V.pattern==="shelf-cards"){let Q=["#38bdf8","#f472b6","#2dd4bf","#fbbf24","#a855f7","#ef4444"];for(let _e=0;_e<2;_e++){let Te=250+_e*170;for(let Le=0;Le<6;Le++){let Kt=110+Le*140;y.strokeStyle=Q[Le],y.lineWidth=6,y.strokeRect(Kt,Te-130,96,130),y.fillStyle="rgba(232,244,255,.28)",y.fillRect(Kt,Te-130,96,130),y.fillStyle="#f2c94c",y.font="900 54px system-ui,sans-serif",y.fillText("אבגדהו"[Le],Kt+48,Te-48)}y.fillStyle="#f2c94c",y.fillRect(80,Te+8,864,10)}y.fillStyle="#ffe9a8",y.font="900 44px system-ui,sans-serif",y.fillText("Storehouse — enquiries only",512,92)}else if(V.pattern==="window"){let Q=y.createLinearGradient(0,60,0,460);Q.addColorStop(0,"#bae6fd"),Q.addColorStop(0.55,"#fef3c7"),Q.addColorStop(1,"#86efac"),y.fillStyle=Q,y.fillRect(90,70,844,380),y.fillStyle="#fde68a",y.beginPath(),y.arc(790,150,52,0,Math.PI*2),y.fill(),y.fillStyle="#2e6b3e",y.beginPath(),y.moveTo(90,450),y.quadraticCurveTo(360,270,620,450),y.fill(),y.beginPath(),y.moveTo(430,450),y.quadraticCurveTo(700,300,934,450),y.fill(),y.strokeStyle="#3a2a18",y.lineWidth=14,y.strokeRect(90,70,844,380),y.beginPath(),y.moveTo(512,70),y.lineTo(512,450),y.moveTo(90,260),y.lineTo(934,260),y.stroke()}else if(V.pattern==="stars"){for(let Q=0;Q<260;Q++)y.fillStyle=`rgba(255,255,255,${0.3+Q%5*0.14})`,y.beginPath(),y.arc(60+Q*137%900,60+Q*89%390,Q%9===0?3:1.6,0,Math.PI*2),y.fill();y.fillStyle="#7dd3fc",y.font="900 120px system-ui,sans-serif",y.fillText("✝",512,290),y.fillStyle="#fff",y.font="900 40px system-ui,sans-serif",y.fillText("Be a light. Be saved.",512,380)}else if(V.pattern==="zen"){y.fillStyle="#dff5e6";for(let Q=0;Q<9;Q++){let _e=110+Q*100;y.fillStyle=Q%2?"#2e7d5b":"#3f9d72",y.fillRect(_e,70,22,300),y.fillStyle="#f2c94c",[150,230,310].forEach((Te)=>y.fillRect(_e-3,Te,28,7)),y.fillStyle="#57b47e",y.beginPath(),y.ellipse(_e+34,110+Q%3*34,42,13,-0.5,0,Math.PI*2),y.fill()}y.fillStyle="#e8e0c8",y.beginPath(),y.ellipse(512,430,400,52,0,0,Math.PI*2),y.fill(),y.strokeStyle="#b8a888",y.lineWidth=4,[330,255,180].forEach((Q)=>{y.beginPath(),y.ellipse(512,430,Q,Q*0.13,0,0,Math.PI*2),y.stroke()}),y.fillStyle="#7dd3fc",y.beginPath(),y.ellipse(512,428,120,22,0,0,Math.PI*2),y.fill(),y.fillStyle="#8a94a6",[[330,408,46],[690,412,56],[512,398,34]].forEach(([Q,_e,Te])=>{y.beginPath(),y.ellipse(Q,_e,Te,Te*0.55,0,0,Math.PI*2),y.fill()}),y.fillStyle="#f2c94c",y.font="900 110px system-ui,sans-serif",y.fillText("✝",512,250),y.fillStyle="#ecfdf5",y.font="900 40px system-ui,sans-serif",y.fillText("Zen Calm — Be a light. Be saved.",512,345)}else if(V.pattern==="city"){let Q=y.createLinearGradient(0,0,0,512);Q.addColorStop(0,"#1b2a6b"),Q.addColorStop(0.55,"#7c4a6e"),Q.addColorStop(1,"#e8a04c"),y.fillStyle=Q,y.fillRect(0,0,1024,512),y.fillStyle="#fff3c4",y.beginPath(),y.arc(512,300,54,0,Math.PI*2),y.fill(),y.fillStyle="#8a6f52",[40,170,300,640,770,890].forEach((_e,Te)=>y.fillRect(_e,250+Te%3*36,120,262)),y.fillStyle="#a8895f",y.fillRect(420,320,190,192),y.fillStyle="#f2c94c",y.beginPath(),y.arc(515,322,72,Math.PI,0),y.fill(),y.fillRect(510,218,10,42),y.font="900 44px system-ui,sans-serif",y.fillText("✝",515,215),y.fillStyle="#ffe9a8";for(let _e=0;_e<60;_e++)y.fillRect(60+_e*149%900,300+_e*67%180,10,14);y.fillStyle="#fff",y.font="900 40px Georgia,serif",y.fillText("Be a light. Be saved.",512,478)}else y.fillStyle="#f2c94c",y.font="900 150px system-ui,sans-serif",y.fillText("✝",512,300),y.fillStyle="#fff",y.font="900 42px system-ui,sans-serif",y.fillText("Be a light. Be saved.",512,400)},I=function(y,D){let V=document.createElement("canvas");V.width=1024,V.height=512;let Q=new si(V);Q.colorSpace=ei,Q.anisotropy=n;let _e=new Ct({map:Q,toneMapped:!1});return a.push(_e),{mesh:new Ge(new nn(y,D),_e),paint:(Kt)=>{p(V.getContext("2d"),Kt),Q.needsUpdate=!0,v=!0}}},e=ne("stage"),t=new Jl({antialias:!0,alpha:!0,powerPreference:"low-power"});t.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));let n=Math.min(8,t.capabilities.getMaxAnisotropy());t.outputColorSpace=ei,t.toneMapping=ia,t.toneMappingExposure=1.15,e.append(t.domElement);let i=new ga;i.fog=new qs(662591,17,34);try{let y=document.createElement("canvas");y.width=256,y.height=128;let D=y.getContext("2d"),V=D.createLinearGradient(0,0,0,128);V.addColorStop(0,"#0b1e5c"),V.addColorStop(0.38,"#7c4a6e"),V.addColorStop(0.58,"#f2c94c"),V.addColorStop(0.78,"#1646b8"),V.addColorStop(1,"#050a1c"),D.fillStyle=V,D.fillRect(0,0,256,128),D.fillStyle="#ffffff",D.fillRect(30,18,46,10),D.fillRect(170,14,56,10),D.fillStyle="rgba(255,233,168,.9)",D.fillRect(96,44,64,7),D.fillRect(8,62,34,6),D.fillRect(214,58,34,6),D.fillStyle="rgba(125,211,252,.85)",D.fillRect(58,88,52,6),D.fillRect(150,96,60,6);let Q=new si(y);Q.mapping=Qi;let _e=new er(t);i.environment=_e.fromEquirectangular(Q).texture}catch{}let s=new qt(38,1,0.1,60),r=new Ma(14412542,1.7);i.add(r);let a=[],o=new Ks(16777215,3.2);o.position.set(4,7,6),i.add(o);let l=new Js(16761963,18,14);l.position.set(-3.4,1.2,2),i.add(l);let c=new Ks(8246268,1.5);c.position.set(-6,4,-5),i.add(c);let u=new Js(11032055,7,16);u.position.set(5.5,-1,3.5),i.add(u);let h=(y,D=0.5,V=0.15,Q=1)=>new Gn({color:y,roughness:D,metalness:V,transparent:Q<1,opacity:Q,envMapIntensity:1.45}),d=h("#f2c94c",0.26,0.9);d.emissive=new Qe(7032320),d.emissiveIntensity=0.4;let m=new Dt;i.add(m);let v=!0,x=(y,D=0,V=0,Q=0)=>(y.position.set(D,V,Q),m.add(y),y),f=(y,D,V,Q)=>new Ge(new Hn(y,D,V),Q),M=I(17,9.5);x(M.mesh,0,1.5,-5.35),fc=M.paint,M.paint(E.wallNorth);let T=I(17,9.5);T.mesh.rotation.y=Math.PI,x(T.mesh,0,1.5,7.6),pc=T.paint,T.paint(E.wallEntry);let U=new Ge(new nn(13,9.5),h("#2b3350",0.9,0.02));U.rotation.y=Math.PI/2.6,x(U,-8.6,1.5,0.6);let C=new Ge(new nn(13,9.5),h("#1d1430",0.9,0.02));C.rotation.y=-Math.PI/2.6,x(C,8.6,1.5,0.6);let L=dc(512,320,(y)=>{let D=y.createLinearGradient(0,0,0,320);D.addColorStop(0,"#1b2a6b"),D.addColorStop(0.6,"#7c3aed"),D.addColorStop(1,"#f59e0b"),y.fillStyle=D,y.fillRect(0,0,512,320);for(let V=0;V<26;V++){let Q=26+V%4*10,_e=90+V*53%150,Te=V*20;y.fillStyle="#0b1226",y.fillRect(Te,320-_e,Q,_e),y.fillStyle="#fde68a";for(let Le=0;Le<8;Le++)if((V+Le)%3)y.fillRect(Te+4+Le%3*8,330-_e+Math.floor(Le/3)*18,4,6)}});x(f(5.6,4.4,0.14,h("#141a2a",0.4,0.6)),-4.7,2.9,-5.15);let G=new Ct({map:L,toneMapped:!1});a.push(G),x(new Ge(new nn(5.25,4.05),G),-4.7,2.9,-5.05),[-6,-4.7,-3.4].forEach((y)=>x(f(0.09,4.05,0.05,h("#141a2a",0.4,0.6)),y,2.9,-4.98));let b=document.createElement("canvas");b.width=1024,b.height=640;let S=(y)=>{let D=b.getContext("2d"),V=D.createLinearGradient(0,0,0,640);V.addColorStop(0,"#0b1e5c"),V.addColorStop(0.55,"#1646b8"),V.addColorStop(1,"#7c3aed"),D.fillStyle=V,D.fillRect(0,0,1024,640);for(let Q=0;Q<180;Q++)D.fillStyle=`rgba(255,255,255,${0.3+Q%5*0.14})`,D.beginPath(),D.arc(Q*137%1024,Q*89%430,Q%9===0?3:1.7,0,Math.PI*2),D.fill();if(D.fillStyle="#7dd3fc",D.beginPath(),D.arc(512,300,150,0,Math.PI*2),D.fill(),D.fillStyle="#22c55e",D.beginPath(),D.ellipse(460,260,95,58,-0.5,0,Math.PI*2),D.fill(),D.beginPath(),D.ellipse(585,350,80,48,0.4,0,Math.PI*2),D.fill(),D.strokeStyle="#ffe9a8",D.lineWidth=7,D.beginPath(),D.ellipse(512,300,205,62,-0.22,0,Math.PI*2),D.stroke(),D.textAlign="center",D.fillStyle="#ffe9a8",D.font="900 92px system-ui,sans-serif",D.fillText("✝",512,150),D.fillStyle="#fff",D.font="900 74px system-ui,sans-serif",D.fillText("COHEN LABAN",512,540),D.font="800 38px system-ui,sans-serif",D.fillStyle="#ffe9a8",D.fillText("The Journey Continues · Giant Pie Cinema",512,595),y)D.fillStyle="rgba(4,16,44,.88)",D.fillRect(112,452,800,92),D.strokeStyle=y.color,D.lineWidth=6,D.strokeRect(112,452,800,92),D.fillStyle=y.color,D.font="900 54px system-ui,sans-serif",D.fillText(`${y.letter}  ${y.name} — in the slot`,512,514)};S(sn(E.cartLoaded));let R=new si(b);R.colorSpace=ei,R.anisotropy=n,Wa=(y)=>{S(y),R.needsUpdate=!0,v=!0};let H=new Dt;H.position.set(4.65,2.15,-4.15),H.rotation.y=-0.3,m.add(H);let Y=f(5.9,3.95,0.16,h("#0b1226",0.35,0.5));H.add(Y);let W=f(6.02,0.12,0.2,d);W.position.y=2.02,H.add(W);let ee=f(6.02,0.12,0.2,d);ee.position.y=-2.02,H.add(ee);let Z=new Ct({map:R,toneMapped:!1});a.push(Z);let re=new Ge(new nn(5.55,3.6),Z);re.position.z=0.1,H.add(re);let X=h("#8a1f2d",0.85,0.05);[-3.18,3.18].forEach((y)=>{for(let V=0;V<4;V++){let Q=new Ge(new Zt(0.13,0.16,4.3,10),X);Q.position.set(y+(V-1.5)*0.17,0,0.16),H.add(Q)}let D=f(0.62,0.14,0.3,d);D.position.set(y,-0.7,0.2),H.add(D)});let fe=f(6.9,0.55,0.24,X);fe.position.set(0,2.32,0.14),H.add(fe);let ye=f(6.9,0.1,0.26,d);ye.position.set(0,2.06,0.14),H.add(ye),[-3.85,3.85].forEach((y)=>{let D=f(0.62,2.3,0.55,h("#111827",0.5,0.3));D.position.set(y,-0.7,0.1),H.add(D),[0.05,-0.65,-1.25].forEach((V,Q)=>{let _e=new Ge(new Zt(0.2-Q*0.035,0.2-Q*0.035,0.08,20),d);_e.rotation.x=Math.PI/2,_e.position.set(y,V,0.42),H.add(_e)})});let ke=h("#5b21b6",0.8,0.05);for(let y=0;y<2;y++)for(let D=0;D<4;D++){let V=new Dt;V.position.set(2.75+D*1.18,-2.75+y*0.28,0.9+y*1.55),V.rotation.y=-0.3,m.add(V);let Q=f(0.92,1.15,0.22,ke);Q.position.y=0.55,V.add(Q);let _e=f(0.92,0.2,0.8,ke);_e.position.set(0,0.05,-0.32),V.add(_e);let Te=f(0.6,0.28,0.16,d);Te.position.set(0,1.22,0.02),V.add(Te),[-0.52,0.52].forEach((Le)=>{let Kt=f(0.14,0.5,0.75,h("#2a1a4a",0.7,0.1));Kt.position.set(Le,0.32,-0.25),V.add(Kt)})}let je=f(0.55,0.34,0.7,h("#111827",0.4,0.5));x(je,1.7,5.55,1.9);let Mt=new Ge(new Zt(0.11,0.13,0.16,16),new Ct({color:16774084,toneMapped:!1}));Mt.rotation.x=Math.PI/2,x(Mt,1.85,5.5,1.5);let tt=new O(1.85,5.5,1.45),J=new O(4.65,2.3,-4),de=tt.distanceTo(J),le=new Ge(new Zt(0.09,1.55,de,20,1,!0),new Ct({color:16774084,transparent:!0,opacity:0.13,side:tn,depthWrite:!1}));le.position.copy(tt).add(J).multiplyScalar(0.5),le.quaternion.setFromUnitVectors(new O(0,1,0),tt.clone().sub(J).normalize()),m.add(le);let Re=dc(512,256,(y)=>{y.fillStyle="#e8e2d6",y.fillRect(0,0,512,256),y.strokeStyle="rgba(150,140,120,.55)",y.lineWidth=2;for(let D=0;D<14;D++)y.beginPath(),y.moveTo(D*67%512,0),y.bezierCurveTo(D*91%512,80,D*43%512,170,D*113%512,256),y.stroke()});x(new Ge(new Hn(8.2,0.32,6.6),new Gn({map:Re,roughness:0.24,metalness:0.08})),-3.6,-2.35,0.8),x(f(8.2,0.07,0.07,d),-3.6,-2.2,4.05);let We=f(7.6,0.24,7.2,h("#241040",0.9,0.02));x(We,4.3,-3.05,0.6),x(f(7.6,0.06,0.06,d),4.3,-2.92,4.15);let ze=new Ge(new ss(4.6,40),h("#1d3a6e",0.9,0));ze.rotation.x=-Math.PI/2,ze.scale.set(1.35,0.55,1),x(ze,-3.6,-3.15,2.6);let wt=new Ge(new Sn(4.2,0.05,6,64),new Ct({color:15911244,transparent:!0,opacity:0.8}));wt.rotation.x=Math.PI/2,wt.scale.set(1.35,0.55,1),x(wt,-3.6,-3.12,2.6),x(f(2.4,2.6,0.35,h("#2a3350",0.8,0.05)),-3.6,-3.4,4.6),x(f(2.6,0.18,0.4,d),-3.6,-2.15,4.6);let A=document.createElement("canvas");A.width=384,A.height=256;let gt=(y)=>{let D=A.getContext("2d"),V=D.createLinearGradient(0,0,384,256);if(V.addColorStop(0,"#1646b8"),V.addColorStop(1,"#7c3aed"),D.fillStyle=V,D.fillRect(0,0,384,256),D.fillStyle="#ffe9a8",D.font="900 64px system-ui,sans-serif",D.textAlign="center",D.fillText("✝",192,110),D.fillStyle="#fff",D.font="800 30px system-ui,sans-serif",D.fillText("Pie Duo",192,165),D.font="700 20px system-ui,sans-serif",D.fillText("Be a light. Be saved.",192,205),y)D.fillStyle="rgba(4,16,44,.9)",D.fillRect(22,196,340,46),D.strokeStyle=y.color,D.lineWidth=4,D.strokeRect(22,196,340,46),D.fillStyle=y.color,D.font="900 26px system-ui,sans-serif",D.fillText(`${y.letter} ${y.name}`,192,228)};gt(sn(E.cartLoaded));let Ve=new si(A);Ve.colorSpace=ei,Va=(y)=>{gt(y),Ve.needsUpdate=!0,v=!0};let De=new Dt;De.position.set(-4.9,-0.4,-1.6),De.rotation.y=0.35,m.add(De),De.add(f(2.7,1.8,0.1,h("#111827",0.4,0.5)));let Ee=new Ct({map:Ve,toneMapped:!1});a.push(Ee);let _t=new Ge(new nn(2.5,1.6),Ee);_t.position.z=0.06,De.add(_t);let Ie=f(0.16,1.1,0.16,d);Ie.position.y=-1.4,De.add(Ie);let Ue=f(1.1,0.08,0.6,d);Ue.position.y=-1.95,De.add(Ue);let Et=new Dt;Et.position.set(-6.9,-2.2,-0.4),m.add(Et);let Pt=new Ge(new Zt(0.42,0.5,0.12,20),d);Et.add(Pt);let bt=new Ge(new Zt(0.05,0.05,4.4,10),d);bt.position.y=2.2,Et.add(bt);let w=new Ge(new Mi(0.75,0.9,24,1,!0),new Gn({color:16180148,roughness:0.6,side:tn,emissive:16761963,emissiveIntensity:0.7}));w.position.y=4.6,Et.add(w);let g=new Ge(new Zt(0.3,0.38,0.12,20),d);x(g,-3.6,-2.12,1.4);let B=new Ge(new Zt(0.045,0.045,1.7,10),d);B.rotation.z=0.22,x(B,-3.6,-1.25,1.4);let K=new Ge(new Mi(0.52,0.62,24,1,!0),new Gn({color:16180148,roughness:0.6,side:tn,emissive:16761963,emissiveIntensity:0.65}));x(K,-3.4,-0.35,1.4);let ie=new Ge(new Zt(0.34,0.26,0.55,16),h("#8a5a33",0.8,0.02));x(ie,-0.6,-1.9,1.2),[[0,0.75,0],[-0.3,0.5,0.12],[0.3,0.55,-0.1]].forEach(([y,D,V])=>{let Q=new Ge(new ri(0.42,12,10),h("#2e6b3e",0.85,0));Q.scale.y=1.25,x(Q,-0.6+y,-1.6+D,1.2+V)}),[[-1.9,"#1d4e89",-0.35],[-1.75,"#7c2d12",-0.2]].forEach(([y,D,V],Q)=>{let _e=f(1.15,0.15,0.85,h(D,0.55,0.1));_e.rotation.y=V,x(_e,y,-2.1+Q*0.16,2.5);let Te=f(1.17,0.05,0.2,d);Te.rotation.y=V,x(Te,y,-2.03+Q*0.16,2.5)});let q=[];[-7.5,7.5].forEach((y)=>{let D=h("#38bdf8",0.08,0.1,0.3);q.push(D);let V=f(1.1,6.4,0.09,D);V.rotation.y=y<0?0.3:-0.3,x(V,y,1.2,-3.4)});let ve=ar(E.shell);vs=h(ve.hex,0.08,0.18,ve.opacity);let oe=[],we=(y)=>dc(128,176,(D)=>{D.clearRect(0,0,128,176),D.strokeStyle=y.color,D.lineWidth=7,D.strokeRect(6,6,116,164),D.fillStyle=y.color,D.globalAlpha=0.22,D.fillRect(6,6,116,164),D.globalAlpha=1,D.fillStyle="#f2c94c",D.font="900 68px system-ui,sans-serif",D.textAlign="center",D.fillText(y.letter,64,100),D.font="800 20px system-ui,sans-serif",D.fillText("✝ Pie",64,140),D.font="700 15px system-ui,sans-serif",D.fillText(y.name.replace(" Pie",""),64,163)}),Oe=new Dt;m.add(Oe);let ae=f(5.9,0.12,0.55,d);ae.position.set(0,-3.98,4.6),Oe.add(ae),oi.forEach((y,D)=>{let V=-2.52+D*0.56,Q=new Dt;Q.position.set(V,-3.52,4.6),Q.rotation.y=0.04,Oe.add(Q);let _e=f(0.46,0.78,0.09,vs);_e.userData.cartId=y.id,Q.add(_e);let Te=new Ge(new nn(0.42,0.72),new Ct({map:we(y),transparent:!0,toneMapped:!1}));Te.position.z=0.055,Te.userData.cartId=y.id,Q.add(Te);let Le=f(0.56,1.05,0.34,new Ct({transparent:!0,opacity:0,depthWrite:!1}));Le.userData.cartId=y.id,Q.add(Le),oe.push(Le,_e,Te)});let ue=new Dt;ue.position.set(0,-4.35,1.2),m.add(ue);let Pe=new Ge(new Zt(3.4,3.7,0.28,56),h("#141a2a",0.3,0.75));ue.add(Pe);let Ae=new Ge(new Sn(3.45,0.07,10,72),new Ct({color:15911244,transparent:!0,opacity:0.9}));Ae.rotation.x=Math.PI/2,Ae.position.y=0.16,ue.add(Ae);let ge=new Ge(new Sn(2.7,0.05,8,64),new Ct({color:3718648,transparent:!0,opacity:0.55}));ge.rotation.x=Math.PI/2,ge.position.y=0.17,ue.add(ge);let Xe=new Dt;Xe.position.set(0,-3.05,3.35),m.add(Xe);let P=f(1.25,0.22,0.7,h("#141a2a",0.35,0.6));P.position.y=0.1,Xe.add(P);let pe=f(1.3,0.07,0.74,d);pe.position.y=0.24,Xe.add(pe);let ce=new Ct({color:15911244,transparent:!0,opacity:0.35}),Se=new Ge(new Sn(0.72,0.045,8,48),ce);Se.rotation.x=Math.PI/2,Se.position.y=0.3,Xe.add(Se);let te=new Dt;Xe.add(te);let j=f(0.72,1.18,0.13,vs);te.add(j);let Me=null,He=-0.75,it=-0.75,ot=(y)=>{if(Me)Me.map?.dispose(),Me.dispose(),Me=null;if(te.children.filter((D)=>D!==j).forEach((D)=>te.remove(D)),He=y?0.92:-0.75,ce.color.set(y?.color??"#f2c94c"),ce.opacity=y?0.9:0.35,l.color.set(y?.color??"#ffc46b"),y){Me=new Ct({map:we(y),transparent:!0,toneMapped:!1});let D=new Ge(new nn(0.66,1.1),Me);D.position.z=0.075,te.add(D);let V=new Ge(new Sn(0.62,0.03,8,48),new Ct({color:new Qe(y.color),transparent:!0,opacity:0.85}));V.position.z=0.02,te.add(V)}v=!0};Ga=ot,te.position.y=it,ot(sn(E.cartLoaded)),it=He,te.position.y=it;let Gt=new Dt;Gt.visible=E.zenCalm,m.add(Gt);let It=(y,D=0,V=0,Q=0)=>(y.position.set(D,V,Q),Gt.add(y),y),Pn=f(4.9,0.22,2,h("#e8e0c8",0.95,0));It(Pn,0,-3.18,4.55);let Es=f(4.9,0.07,0.07,d);It(Es,0,-3.08,5.52);let ws=new Ct({color:15911244,transparent:!0,opacity:0.55}),Er=h("#b8a888",0.9,0);[1.55,1.12,0.72].forEach((y,D)=>{let V=new Ge(new Sn(y,0.032,6,64),D===0?ws:Er);V.rotation.x=Math.PI/2,V.scale.set(1.25,0.55,1),It(V,-0.95,-3.05+D*0.012,4.55)});let Vn=new Ge(new ss(0.78,36),new Gn({color:2785192,roughness:0.15,metalness:0.25,transparent:!0,opacity:0.9}));Vn.rotation.x=-Math.PI/2,Vn.scale.set(1.25,0.62,1),It(Vn,1.35,-3.04,4.55);let Li=new Ge(new Sn(0.78,0.055,6,48),h("#8a94a6",0.9,0));Li.rotation.x=Math.PI/2,Li.scale.set(1.25,0.62,1),It(Li,1.35,-3.03,4.55);let Di=h("#8a94a6",0.85,0.02);[[-0.95,4.5,0.3],[0.25,4.95,0.24],[1.95,4.15,0.28],[-2,4.9,0.22]].forEach(([y,D,V])=>{let Q=new Ge(new ri(V,16,10),Di);Q.scale.y=0.55,It(Q,y,-3.06+V*0.4,D)});let wr=h("#3f9d72",0.7,0.02),Tr=h("#57b47e",0.85,0),ja=new Zt(0.075,0.095,1,8),eo=new ri(0.4,10,8);[-1.9,1.9].forEach((y)=>{for(let D=0;D<4;D++){let V=y+(D-1.5)*0.26,Q=7.4+D%3*0.7,_e=0.7+D%2*0.8,Te=new Ge(ja,wr);Te.scale.y=Q,It(Te,V,-3.2+Q/2,_e);let Le=new Ge(eo,Tr);Le.scale.set(1.6,0.3,0.55),Le.rotation.z=y<0?0.45:-0.45,It(Le,V+(y<0?-0.3:0.3),-3.2+Q-0.35,_e)}});let Ar=[];[-2.15,2.15].forEach((y)=>{let D=new Dt;D.position.set(y,-3.07,4.45),D.scale.setScalar(0.82),Gt.add(D);let V=h("#7c8698",0.9,0.02),Q=f(0.72,0.22,0.72,V);Q.position.y=0.11,D.add(Q);let _e=f(0.3,1.05,0.3,V);_e.position.y=0.74,D.add(_e);let Te=new Gn({color:16774084,emissive:16761963,emissiveIntensity:1.1,roughness:0.4});Ar.push(Te);let Le=f(0.62,0.55,0.62,Te);Le.position.y=1.55,D.add(Le);let Kt=f(0.7,0.1,0.7,V);Kt.position.y=1.28,D.add(Kt);let gn=new Ge(new Mi(0.72,0.5,4),V);gn.rotation.y=Math.PI/4,gn.position.y=2.08,D.add(gn);let Pc=f(0.09,0.42,0.09,d);Pc.position.y=2.52,D.add(Pc);let Ic=f(0.3,0.09,0.09,d);Ic.position.y=2.58,D.add(Ic)});let to=new Ct({color:15269874,transparent:!0,opacity:0.1,depthWrite:!1});[[-1.4,4.8],[1.4,4.8]].forEach(([y,D])=>{let V=new Ge(new ri(1.15,14,8),to);V.scale.set(1.5,0.2,0.55),It(V,y,-2.78,D)});let Cr=new Qt,Ni=new Float32Array(1080);for(let y=0;y<360;y++)Ni[y*3]=y*137%170/10-8.5,Ni[y*3+1]=y*89%110/10-2.5,Ni[y*3+2]=-4.6-y%4*0.3;Cr.setAttribute("position",new en(Ni,3));let _=new _a(Cr,new Ys({color:13625855,size:0.045,transparent:!0,opacity:0.9}));m.add(_);let F=(y)=>{Gt.visible=y,Oe.visible=!y,a.forEach((D)=>D.color.setScalar(y?0.48:1)),le.visible=!y,_.visible=!y,r.intensity=y?1.05:1.7,o.intensity=y?1.7:3.2,v=!0};mc=F,F(E.zenCalm),Sc=()=>{v=!0},Md=(y)=>{_.visible=y&&!E.zenCalm,v=!0},_.visible=E.starfield&&!E.zenCalm;let k=0,z=0,N=0,se=!1,he=-1,be=0,xe=0,Fe=0,Be=0,Ce=0,Ze=0;xr=(y,D,V)=>{if(V!==0){N=V,v=!0;return}k=Ua(k+y*(E.gestureMode==="pro"?0.008:0.006),-0.65,0.65),z=Ua(z+D*0.003,-0.16,0.2),v=!0},e.addEventListener("pointerdown",(y)=>{if(se)return;se=!0,he=y.pointerId,be=Fe=y.clientX,xe=Be=y.clientY,Ce=performance.now(),Ze=0;try{e.setPointerCapture(y.pointerId)}catch{}}),e.addEventListener("pointermove",(y)=>{if(!se||y.pointerId!==he||Ii)return;let D=performance.now(),V=Math.max(1,D-Ce);if(Ze=(y.clientX-be)/V,Ce=D,E.gestures.roomFlick){if(xr?.(y.clientX-be,y.clientY-xe,0),Math.abs(y.clientX-Fe)>18)Tt("\uD83D\uDC40 Looking around the space")}be=y.clientX,xe=y.clientY}),e.addEventListener("pointerup",(y)=>{if(y.pointerId!==he)return;if(se=!1,he=-1,Math.hypot(y.clientX-Fe,y.clientY-Be)<=14){if(!E.gestures.tapCart3d)return;let Q=new et(y.clientX/window.innerWidth*2-1,-(y.clientY/window.innerHeight)*2+1),_e=new ba;_e.setFromCamera(Q,s);let Le=_e.intersectObjects(oe,!1)[0]?.object.userData.cartId;if(Le)Qa(Le);return}let V=performance.now()-Ce>80?0:ec(Ze*16,16,E.gestures.roomFlick);if(V!==0)N=V,v=!0}),e.addEventListener("pointercancel",()=>{se=!1,he=-1,N=0}),t.domElement.addEventListener("webglcontextlost",(y)=>{y.preventDefault(),qe("3D room paused to protect memory — Pie OS on the screens still works.")}),t.domElement.addEventListener("webglcontextrestored",()=>{v=!0,qe("3D room back — office one side, giant cinema the other.")});let lt=1,vt=()=>{t.setSize(window.innerWidth,window.innerHeight),s.aspect=window.innerWidth/window.innerHeight,s.fov=s.aspect<0.8?57:s.aspect<1.1?47:38,lt=s.aspect<0.8?1.32:s.aspect<1.1?1.14:1,s.updateProjectionMatrix(),v=!0};vt(),window.addEventListener("resize",vt);let ft=window.matchMedia("(prefers-reduced-motion: reduce)"),nt=ft.matches;ft.addEventListener?.("change",(y)=>{nt=y.matches,v=!0});let Ne=performance.now(),pt=0,Ke=11.5,Wt=(y)=>{requestAnimationFrame(Wt);let D=Math.min(0.05,(y-Ne)/1000);if(Ne=y,document.hidden)return;if(!se&&N!==0){if(k=Ua(k+N*D*60,-0.65,0.65),N*=nt?0:0.82,Math.abs(N)<0.0004)N=0;v=!0}if(Math.abs(mr-ci)>0.001)ci+=(mr-ci)*Math.min(1,D*(nt?12:2.6)),v=!0;else if(ci!==mr)ci=mr,v=!0;let V=(li==="desk"||li==="walls"||li==="zen"?13.5:li==="screen"?9.5:li==="office"||li==="cinema"?12.2:11.5)*lt;if(Math.abs(V-Ke)>0.01)Ke+=(V-Ke)*Math.min(1,D*(nt?12:2.6)),v=!0;else Ke=V;if(E.zenCalm){let _e=$u(y,nt);if(ws.opacity=0.32+_e*0.42,Ar.forEach((Te)=>{Te.emissiveIntensity=0.75+_e*0.85}),l.intensity=13+_e*8,!nt&&y-pt>66)pt=y,v=!0}else if(l.intensity!==18)l.intensity=18,v=!0;if(Math.abs(He-it)>0.005)it+=(He-it)*Math.min(1,D*(nt?14:5)),te.position.y=it,v=!0;if(E.cartLoaded&&!nt&&!E.zenCalm){if(te.rotation.y=Math.sin(y/900)*0.16,ce.opacity=0.72+Math.sin(y/500)*0.2,y-pt>66)pt=y,v=!0}let Q=k+ci;if(s.position.set(Math.sin(Q)*Ke,0.6+z*8,Math.cos(Q)*Ke),s.lookAt(0,0.4,0),!v&&N===0)return;v=!1,t.render(i,s)};requestAnimationFrame(Wt);let In="";window.setInterval(()=>{let y=getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();if(y===In)return;In=y,q.forEach((D)=>D.color.set(y||"#38bdf8")),v=!0},600)}catch{qe("3D room could not start on this device — Pie OS on the screens still works.")}$a(E.glass);Ya(E.shell);bs();Za(E.screenSize,!1);Ja(E.idleStyle,!1);Od("front");Pi("north",E.wallNorth,!1);Pi("entry",E.wallEntry,!1);ui(E.zenCalm,!1);Rt(E.deviceYaw,E.devicePitch,!1);Mr();Ms();hi();_r();zt("home");if(E.cartLoaded)Qa(E.cartLoaded,!1);if(E.zenCalm)fn("zen");Jt(E.hingeDeg,!1);qe(cr(E.hingeDeg)==="closed"?"Pie Duo closed — translucent shell, Pie OS rests inside. Open any time.":E.zenCalm?"\uD83C\uDF3F Zen Calm — quiet garden around Pie Duo. Be a light. Be saved.":"Pie Duo v0.5 ✝️ Larger screens, gentle idle, colour options, open close rotate flip — gold dock at the bottom. Every tile opens a real app. Hold the gold ✋ handle and move, pinch anywhere, twist, drag the space. Be a light. Be saved.");
