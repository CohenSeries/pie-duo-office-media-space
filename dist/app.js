var Ch="180";var Rh=0,Vl=1,Ph=2;var $l=1,Ih=2,Hn=3,Ps=0,Tn=1,xn=2,bi=0,xr=1,Xl=2,ql=3,Yl=4,Lh=5,Is=100,Dh=101,Nh=102,Uh=103,kh=104,Fh=200,Oh=201,Bh=202,zh=203,Hh=204,Gh=205,Wh=206,Vh=207,$h=208,Xh=209,qh=210,Yh=211,Zh=212,Jh=213,Kh=214,qa=0,Ya=1,Za=2,br=3,Ja=4,Ka=5,ja=6,Qa=7,jh=0,Qh=1,eu=2,ii=0,tu=1,nu=2,iu=3,eo=4,su=5,ru=6,au=7;var Ls=301,Wi=302,Ds=303,to=304,Sr=306,ou=1000,lu=1001,cu=1002,Ns=1003,du=1004;var Mr=1005;var Vi=1006,no=1007;var Us=1008;var Si=1009,hu=1010,uu=1011,wr=1012,Zl=1013,ks=1014,Mi=1015,Er=1016,Jl=1017,Kl=1018,Fs=1020,pu=35902,fu=35899,mu=1021,gu=1022,Gn=1023,io=1026,Tr=1027,yu=1028,jl=1029,vu=1030,Ql=1031;var ec=1033,so=33776,ro=33777,ao=33778,oo=33779,tc=35840,nc=35841,ic=35842,sc=35843,rc=36196,ac=37492,oc=37496,lc=37808,cc=37809,dc=37810,hc=37811,uc=37812,pc=37813,fc=37814,mc=37815,gc=37816,yc=37817,vc=37818,_c=37819,xc=37820,bc=37821,Sc=36492,Mc=36494,wc=36495,Ec=36283,Tc=36284,Ac=36285,Cc=36286;var _u=3201;var xu=0,bu=1,$i="",wi="srgb",Ar="srgb-linear",Rc="linear",Et="srgb";var Su=512,Mu=513,wu=514,Pc=515,Eu=516,Tu=517,Au=518,Cu=519;var Ic="300 es",Lc=2000;class Ei{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yl=Math.PI/180,Xa=180/Math.PI;function Cr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(tn[e&255]+tn[e>>8&255]+tn[e>>16&255]+tn[e>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[n&63|128]+tn[n>>8&255]+"-"+tn[n>>16&255]+tn[n>>24&255]+tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]).toLowerCase()}function dt(e,t,n){return Math.max(t,Math.min(n,e))}function Nf(e,t){return(e%t+t)%t}function vl(e,t,n){return(1-n)*e+n*t}function pr(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error("Invalid component type.")}}function vn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error("Invalid component type.")}}class ot{constructor(e=0,t=0){ot.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ti{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],d=n[i+3],h=s[r+0],u=s[r+1],g=s[r+2],x=s[r+3];if(a===0){e[t+0]=o,e[t+1]=l,e[t+2]=c,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=u,e[t+2]=g,e[t+3]=x;return}if(d!==x||o!==h||l!==u||c!==g){let y=1-a,f=o*h+l*u+c*g+d*x,m=f>=0?1:-1,P=1-f*f;if(P>Number.EPSILON){let T=Math.sqrt(P),N=Math.atan2(T,f*m);y=Math.sin(y*N)/T,a=Math.sin(a*N)/T}let S=a*m;if(o=o*y+h*S,l=l*y+u*S,c=c*y+g*S,d=d*y+x*S,y===1-a){let T=1/Math.sqrt(o*o+l*l+c*c+d*d);o*=T,l*=T,c*=T,d*=T}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],d=s[r],h=s[r+1],u=s[r+2],g=s[r+3];return e[t]=a*g+c*d+o*u-l*h,e[t+1]=o*g+c*h+l*d-a*u,e[t+2]=l*g+c*u+a*h-o*d,e[t+3]=c*g-a*d-o*h-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),d=a(s/2),h=o(n/2),u=o(i/2),g=o(s/2);switch(r){case"XYZ":this._x=h*c*d+l*u*g,this._y=l*u*d-h*c*g,this._z=l*c*g+h*u*d,this._w=l*c*d-h*u*g;break;case"YXZ":this._x=h*c*d+l*u*g,this._y=l*u*d-h*c*g,this._z=l*c*g-h*u*d,this._w=l*c*d+h*u*g;break;case"ZXY":this._x=h*c*d-l*u*g,this._y=l*u*d+h*c*g,this._z=l*c*g+h*u*d,this._w=l*c*d-h*u*g;break;case"ZYX":this._x=h*c*d-l*u*g,this._y=l*u*d+h*c*g,this._z=l*c*g-h*u*d,this._w=l*c*d+h*u*g;break;case"YZX":this._x=h*c*d+l*u*g,this._y=l*u*d+h*c*g,this._z=l*c*g-h*u*d,this._w=l*c*d-h*u*g;break;case"XZY":this._x=h*c*d-l*u*g,this._y=l*u*d-h*c*g,this._z=l*c*g+h*u*d,this._w=l*c*d+h*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],d=t[10],h=n+a+d;if(h>0){let u=0.5/Math.sqrt(h+1);this._w=0.25/u,this._x=(c-o)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>a&&n>d){let u=2*Math.sqrt(1+n-a-d);this._w=(c-o)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(a>d){let u=2*Math.sqrt(1+a-n-d);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+d-n-a);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(o+c)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,r=this._w,a=r*e._w+n*e._x+i*e._y+s*e._z;if(a<0)this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a;else this.copy(e);if(a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let o=1-a*a;if(o<=Number.EPSILON){let u=1-t;return this._w=u*r+t*this._w,this._x=u*n+t*this._x,this._y=u*i+t*this._y,this._z=u*s+t*this._z,this.normalize(),this}let l=Math.sqrt(o),c=Math.atan2(l,a),d=Math.sin((1-t)*c)/l,h=Math.sin(t*c)/l;return this._w=r*d+this._w*h,this._x=n*d+this._x*h,this._y=i*d+this._y*h,this._z=s*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,t=0,n=0){F.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),d=2*(s*n-r*t);return this.x=t+o*l+r*d-a*c,this.y=n+o*c+a*l-s*d,this.z=i+o*d+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _l.copy(this).projectOnVector(e),this.sub(_l)}reflect(e){return this.sub(_l.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var _l=new F,sh=new Ti;class et{constructor(e,t,n,i,s,r,a,o,l){if(et.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],d=n[7],h=n[2],u=n[5],g=n[8],x=i[0],y=i[3],f=i[6],m=i[1],P=i[4],S=i[7],T=i[2],N=i[5],C=i[8];return s[0]=r*x+a*m+o*T,s[3]=r*y+a*P+o*N,s[6]=r*f+a*S+o*C,s[1]=l*x+c*m+d*T,s[4]=l*y+c*P+d*N,s[7]=l*f+c*S+d*C,s[2]=h*x+u*m+g*T,s[5]=h*y+u*P+g*N,s[8]=h*f+u*S+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],d=c*r-a*l,h=a*o-c*s,u=l*s-r*o,g=t*d+n*h+i*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(i*l-c*n)*x,e[2]=(a*n-i*r)*x,e[3]=h*x,e[4]=(c*t-i*o)*x,e[5]=(i*s-a*t)*x,e[6]=u*x,e[7]=(n*o-l*t)*x,e[8]=(r*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(xl.makeScale(e,t)),this}rotate(e){return this.premultiply(xl.makeRotation(-e)),this}translate(e,t){return this.premultiply(xl.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var xl=new et;function Dc(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function _r(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Ru(){let e=_r("canvas");return e.style.display="block",e}var rh={};function Rs(e){if(e in rh)return;rh[e]=!0,console.warn(e)}function Pu(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var ah=new et().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),oh=new et().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function Uf(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=ni(s.r),s.g=ni(s.g),s.b=ni(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Rs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Rs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(s,r)}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:ah,fromXYZ:oh,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:ah,fromXYZ:oh,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var ht=Uf();function ni(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Cs(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var gs;class Nc{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(gs===void 0)gs=_r("canvas");gs.width=e.width,gs.height=e.height;let i=gs.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=gs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_r("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=ni(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(ni(t[n]/255)*255);else t[n]=ni(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var kf=0;class Rr{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Cr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(t instanceof VideoFrame)e.set(t.displayHeight,t.displayWidth,0);else if(t!==null)e.set(t.width,t.height,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(bl(i[r].image));else s.push(bl(i[r]))}else s=bl(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function bl(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return Nc.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var Ff=0,Sl=new F;class rn extends Ei{constructor(e=rn.DEFAULT_IMAGE,t=rn.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=rn.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=Cr(),this.name="",this.source=new Rr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0}get width(){return this.source.getSize(Sl).x}get height(){return this.source.getSize(Sl).y}get depth(){return this.source.getSize(Sl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=300;rn.DEFAULT_ANISOTROPY=1;class _t{constructor(e=0,t=0,n=0,i=1){_t.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);if(t<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/t,this.y=e.y/t,this.z=e.z/t;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],c=o[4],d=o[8],h=o[1],u=o[5],g=o[9],x=o[2],y=o[6],f=o[10];if(Math.abs(c-h)<0.01&&Math.abs(d-x)<0.01&&Math.abs(g-y)<0.01){if(Math.abs(c+h)<0.1&&Math.abs(d+x)<0.1&&Math.abs(g+y)<0.1&&Math.abs(l+u+f-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let P=(l+1)/2,S=(u+1)/2,T=(f+1)/2,N=(c+h)/4,C=(d+x)/4,D=(g+y)/4;if(P>S&&P>T)if(P<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(P),i=N/n,s=C/n;else if(S>T)if(S<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(S),n=N/i,s=D/i;else if(T<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(T),n=C/s,i=D/s;return this.set(n,i,s,t),this}let m=Math.sqrt((y-g)*(y-g)+(d-x)*(d-x)+(h-c)*(h-c));if(Math.abs(m)<0.001)m=1;return this.x=(y-g)/m,this.y=(d-x)/m,this.z=(h-c)/m,this.w=Math.acos((l+u+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Uc extends Ei{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new rn(i);this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(e!==null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Rr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null)this.depthTexture=e.depthTexture.clone();return this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class si extends Uc{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class lo extends rn{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class kc extends rn{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xi{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Nn.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,Nn);else Nn.fromBufferAttribute(s,r);Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Ta.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Ta.copy(n.boundingBox)}Ta.applyMatrix4(e.matrixWorld),this.union(Ta)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fr),Aa.subVectors(this.max,fr),ys.subVectors(e.a,fr),vs.subVectors(e.b,fr),_s.subVectors(e.c,fr),mi.subVectors(vs,ys),gi.subVectors(_s,vs),Bi.subVectors(ys,_s);let t=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-Bi.z,Bi.y,mi.z,0,-mi.x,gi.z,0,-gi.x,Bi.z,0,-Bi.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-Bi.y,Bi.x,0];if(!Ml(t,ys,vs,_s,Aa))return!1;if(t=[1,0,0,0,1,0,0,0,1],!Ml(t,ys,vs,_s,Aa))return!1;return Ca.crossVectors(mi,gi),t=[Ca.x,Ca.y,Ca.z],Ml(t,ys,vs,_s,Aa)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(Nn).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Jn),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Jn=[new F,new F,new F,new F,new F,new F,new F,new F],Nn=new F,Ta=new Xi,ys=new F,vs=new F,_s=new F,mi=new F,gi=new F,Bi=new F,fr=new F,Aa=new F,Ca=new F,zi=new F;function Ml(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){zi.fromArray(e,r);let o=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),l=t.dot(zi),c=n.dot(zi),d=i.dot(zi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var Of=new Xi,mr=new F,wl=new F;class Os{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Of.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mr.subVectors(e,this.center);let t=mr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(mr,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else wl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mr.copy(e.center).add(wl)),this.expandByPoint(mr.copy(e.center).sub(wl));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Kn=new F,El=new F,Ra=new F,yi=new F,Tl=new F,Pa=new F,Al=new F;class Pr{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Kn.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return Kn.copy(this.origin).addScaledVector(this.direction,t),Kn.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){El.copy(e).add(t).multiplyScalar(0.5),Ra.copy(t).sub(e).normalize(),yi.copy(this.origin).sub(El);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(Ra),a=yi.dot(this.direction),o=-yi.dot(Ra),l=yi.lengthSq(),c=Math.abs(1-r*r),d,h,u,g;if(c>0)if(d=r*o-a,h=r*a-o,g=s*c,d>=0)if(h>=-g)if(h<=g){let x=1/c;d*=x,h*=x,u=d*(d+r*h+2*a)+h*(r*d+h+2*o)+l}else h=s,d=Math.max(0,-(r*h+a)),u=-d*d+h*(h+2*o)+l;else h=-s,d=Math.max(0,-(r*h+a)),u=-d*d+h*(h+2*o)+l;else if(h<=-g)d=Math.max(0,-(-r*s+a)),h=d>0?-s:Math.min(Math.max(-s,-o),s),u=-d*d+h*(h+2*o)+l;else if(h<=g)d=0,h=Math.min(Math.max(-s,-o),s),u=h*(h+2*o)+l;else d=Math.max(0,-(r*s+a)),h=d>0?s:Math.min(Math.max(-s,-o),s),u=-d*d+h*(h+2*o)+l;else h=r>0?-s:s,d=Math.max(0,-(r*h+a)),u=-d*d+h*(h+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,d);if(i)i.copy(El).addScaledVector(Ra,h);return u}intersectSphere(e,t){Kn.subVectors(e.center,this.origin);let n=Kn.dot(this.direction),i=Kn.dot(Kn)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,h=this.origin;if(l>=0)n=(e.min.x-h.x)*l,i=(e.max.x-h.x)*l;else n=(e.max.x-h.x)*l,i=(e.min.x-h.x)*l;if(c>=0)s=(e.min.y-h.y)*c,r=(e.max.y-h.y)*c;else s=(e.max.y-h.y)*c,r=(e.min.y-h.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(d>=0)a=(e.min.z-h.z)*d,o=(e.max.z-h.z)*d;else a=(e.max.z-h.z)*d,o=(e.min.z-h.z)*d;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Kn)!==null}intersectTriangle(e,t,n,i,s){Tl.subVectors(t,e),Pa.subVectors(n,e),Al.crossVectors(Tl,Pa);let r=this.direction.dot(Al),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;yi.subVectors(this.origin,e);let o=a*this.direction.dot(Pa.crossVectors(yi,Pa));if(o<0)return null;let l=a*this.direction.dot(Tl.cross(yi));if(l<0)return null;if(o+l>r)return null;let c=-a*yi.dot(Al);if(c<0)return null;return this.at(c/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ct{constructor(e,t,n,i,s,r,a,o,l,c,d,h,u,g,x,y){if(Ct.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,d,h,u,g,x,y)}set(e,t,n,i,s,r,a,o,l,c,d,h,u,g,x,y){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=s,f[5]=r,f[9]=a,f[13]=o,f[2]=l,f[6]=c,f[10]=d,f[14]=h,f[3]=u,f[7]=g,f[11]=x,f[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ct().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/xs.setFromMatrixColumn(e,0).length(),s=1/xs.setFromMatrixColumn(e,1).length(),r=1/xs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=r*c,u=r*d,g=a*c,x=a*d;t[0]=o*c,t[4]=-o*d,t[8]=l,t[1]=u+g*l,t[5]=h-x*l,t[9]=-a*o,t[2]=x-h*l,t[6]=g+u*l,t[10]=r*o}else if(e.order==="YXZ"){let h=o*c,u=o*d,g=l*c,x=l*d;t[0]=h+x*a,t[4]=g*a-u,t[8]=r*l,t[1]=r*d,t[5]=r*c,t[9]=-a,t[2]=u*a-g,t[6]=x+h*a,t[10]=r*o}else if(e.order==="ZXY"){let h=o*c,u=o*d,g=l*c,x=l*d;t[0]=h-x*a,t[4]=-r*d,t[8]=g+u*a,t[1]=u+g*a,t[5]=r*c,t[9]=x-h*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let h=r*c,u=r*d,g=a*c,x=a*d;t[0]=o*c,t[4]=g*l-u,t[8]=h*l+x,t[1]=o*d,t[5]=x*l+h,t[9]=u*l-g,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let h=r*o,u=r*l,g=a*o,x=a*l;t[0]=o*c,t[4]=x-h*d,t[8]=g*d+u,t[1]=d,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=u*d+g,t[10]=h-x*d}else if(e.order==="XZY"){let h=r*o,u=r*l,g=a*o,x=a*l;t[0]=o*c,t[4]=-d,t[8]=l*c,t[1]=h*d+x,t[5]=r*c,t[9]=u*d-g,t[2]=g*d-u,t[6]=a*c,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bf,e,zf)}lookAt(e,t,n){let i=this.elements;if(wn.subVectors(e,t),wn.lengthSq()===0)wn.z=1;if(wn.normalize(),vi.crossVectors(n,wn),vi.lengthSq()===0){if(Math.abs(n.z)===1)wn.x+=0.0001;else wn.z+=0.0001;wn.normalize(),vi.crossVectors(n,wn)}return vi.normalize(),Ia.crossVectors(wn,vi),i[0]=vi.x,i[4]=Ia.x,i[8]=wn.x,i[1]=vi.y,i[5]=Ia.y,i[9]=wn.y,i[2]=vi.z,i[6]=Ia.z,i[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],d=n[5],h=n[9],u=n[13],g=n[2],x=n[6],y=n[10],f=n[14],m=n[3],P=n[7],S=n[11],T=n[15],N=i[0],C=i[4],D=i[8],G=i[12],w=i[1],M=i[5],R=i[9],W=i[13],H=i[2],V=i[6],ne=i[10],Z=i[14],re=i[3],q=i[7],me=i[11],xe=i[15];return s[0]=r*N+a*w+o*H+l*re,s[4]=r*C+a*M+o*V+l*q,s[8]=r*D+a*R+o*ne+l*me,s[12]=r*G+a*W+o*Z+l*xe,s[1]=c*N+d*w+h*H+u*re,s[5]=c*C+d*M+h*V+u*q,s[9]=c*D+d*R+h*ne+u*me,s[13]=c*G+d*W+h*Z+u*xe,s[2]=g*N+x*w+y*H+f*re,s[6]=g*C+x*M+y*V+f*q,s[10]=g*D+x*R+y*ne+f*me,s[14]=g*G+x*W+y*Z+f*xe,s[3]=m*N+P*w+S*H+T*re,s[7]=m*C+P*M+S*V+T*q,s[11]=m*D+P*R+S*ne+T*me,s[15]=m*G+P*W+S*Z+T*xe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],d=e[6],h=e[10],u=e[14],g=e[3],x=e[7],y=e[11],f=e[15];return g*(+s*o*d-i*l*d-s*a*h+n*l*h+i*a*u-n*o*u)+x*(+t*o*u-t*l*h+s*r*h-i*r*u+i*l*c-s*o*c)+y*(+t*l*d-t*a*u-s*r*d+n*r*u+s*a*c-n*l*c)+f*(-i*a*c-t*o*d+t*a*h+i*r*d-n*r*h+n*o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],d=e[9],h=e[10],u=e[11],g=e[12],x=e[13],y=e[14],f=e[15],m=d*y*l-x*h*l+x*o*u-a*y*u-d*o*f+a*h*f,P=g*h*l-c*y*l-g*o*u+r*y*u+c*o*f-r*h*f,S=c*x*l-g*d*l+g*a*u-r*x*u-c*a*f+r*d*f,T=g*d*o-c*x*o-g*a*h+r*x*h+c*a*y-r*d*y,N=t*m+n*P+i*S+s*T;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/N;return e[0]=m*C,e[1]=(x*h*s-d*y*s-x*i*u+n*y*u+d*i*f-n*h*f)*C,e[2]=(a*y*s-x*o*s+x*i*l-n*y*l-a*i*f+n*o*f)*C,e[3]=(d*o*s-a*h*s-d*i*l+n*h*l+a*i*u-n*o*u)*C,e[4]=P*C,e[5]=(c*y*s-g*h*s+g*i*u-t*y*u-c*i*f+t*h*f)*C,e[6]=(g*o*s-r*y*s-g*i*l+t*y*l+r*i*f-t*o*f)*C,e[7]=(r*h*s-c*o*s+c*i*l-t*h*l-r*i*u+t*o*u)*C,e[8]=S*C,e[9]=(g*d*s-c*x*s-g*n*u+t*x*u+c*n*f-t*d*f)*C,e[10]=(r*x*s-g*a*s+g*n*l-t*x*l-r*n*f+t*a*f)*C,e[11]=(c*a*s-r*d*s-c*n*l+t*d*l+r*n*u-t*a*u)*C,e[12]=T*C,e[13]=(c*x*i-g*d*i+g*n*h-t*x*h-c*n*y+t*d*y)*C,e[14]=(g*a*i-r*x*i-g*n*o+t*x*o+r*n*y-t*a*y)*C,e[15]=(r*d*i-c*a*i+c*n*o-t*d*o-r*n*h+t*a*h)*C,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,d=a+a,h=s*l,u=s*c,g=s*d,x=r*c,y=r*d,f=a*d,m=o*l,P=o*c,S=o*d,{x:T,y:N,z:C}=n;return i[0]=(1-(x+f))*T,i[1]=(u+S)*T,i[2]=(g-P)*T,i[3]=0,i[4]=(u-S)*N,i[5]=(1-(h+f))*N,i[6]=(y+m)*N,i[7]=0,i[8]=(g+P)*C,i[9]=(y-m)*C,i[10]=(1-(h+x))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=xs.set(i[0],i[1],i[2]).length(),r=xs.set(i[4],i[5],i[6]).length(),a=xs.set(i[8],i[9],i[10]).length();if(this.determinant()<0)s=-s;e.x=i[12],e.y=i[13],e.z=i[14],Un.copy(this);let l=1/s,c=1/r,d=1/a;return Un.elements[0]*=l,Un.elements[1]*=l,Un.elements[2]*=l,Un.elements[4]*=c,Un.elements[5]*=c,Un.elements[6]*=c,Un.elements[8]*=d,Un.elements[9]*=d,Un.elements[10]*=d,t.setFromRotationMatrix(Un),n.x=s,n.y=r,n.z=a,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(t-e),d=2*s/(n-i),h=(t+e)/(t-e),u=(n+i)/(n-i),g,x;if(o)g=s/(r-s),x=r*s/(r-s);else if(a===2000)g=-(r+s)/(r-s),x=-2*r*s/(r-s);else if(a===2001)g=-r/(r-s),x=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(t-e),d=2/(n-i),h=-(t+e)/(t-e),u=-(n+i)/(n-i),g,x;if(o)g=1/(r-s),x=r/(r-s);else if(a===2000)g=-2/(r-s),x=-(r+s)/(r-s);else if(a===2001)g=-1/(r-s),x=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var xs=new F,Un=new Ct,Bf=new F(0,0,0),zf=new F(1,1,1),vi=new F,Ia=new F,wn=new F,lh=new Ct,ch=new Ti;class Fn{constructor(e=0,t=0,n=0,i=Fn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],d=i[2],h=i[6],u=i[10];switch(t){case"XYZ":if(this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(h,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-dt(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,u),this._z=Math.atan2(o,l);else this._y=Math.atan2(-d,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(dt(h,-1,1)),Math.abs(h)<0.9999999)this._y=Math.atan2(-d,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-dt(d,-1,1)),Math.abs(d)<0.9999999)this._x=Math.atan2(h,u),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(dt(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-d,s);else this._x=0,this._y=Math.atan2(a,u);break;case"XZY":if(this._z=Math.asin(-dt(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(h,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,u),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return lh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ch.setFromEuler(this),this.setFromQuaternion(ch,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fn.DEFAULT_ORDER="XYZ";class Ir{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Hf=0,dh=new F,bs=new Ti,jn=new Ct,La=new F,gr=new F,Gf=new F,Wf=new Ti,hh=new F(1,0,0),uh=new F(0,1,0),ph=new F(0,0,1),fh={type:"added"},Vf={type:"removed"},Ss={type:"childadded",child:null},Cl={type:"childremoved",child:null};class qt extends Ei{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=qt.DEFAULT_UP.clone();let e=new F,t=new Fn,n=new Ti,i=new F(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ct},normalMatrix:{value:new et}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=qt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.multiply(bs),this}rotateOnWorldAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.premultiply(bs),this}rotateX(e){return this.rotateOnAxis(hh,e)}rotateY(e){return this.rotateOnAxis(uh,e)}rotateZ(e){return this.rotateOnAxis(ph,e)}translateOnAxis(e,t){return dh.copy(e).applyQuaternion(this.quaternion),this.position.add(dh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hh,e)}translateY(e){return this.translateOnAxis(uh,e)}translateZ(e){return this.translateOnAxis(ph,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)La.copy(e);else La.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)jn.lookAt(gr,La,this.up);else jn.lookAt(La,gr,this.up);if(this.quaternion.setFromRotationMatrix(jn),i)jn.extractRotation(i.matrixWorld),bs.setFromRotationMatrix(jn),this.quaternion.premultiply(bs.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fh),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vf),Cl.child=e,this.dispatchEvent(Cl),Cl.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld);return e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fh),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,e,Gf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,Wf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null)n.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(t===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,this.name!=="")i.name=this.name;if(this.castShadow===!0)i.castShadow=!0;if(this.receiveShadow===!0)i.receiveShadow=!0;if(this.visible===!1)i.visible=!1;if(this.frustumCulled===!1)i.frustumCulled=!1;if(this.renderOrder!==0)i.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1)i.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let d=o[l];s(e.shapes,d)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),d=r(e.shapes),h=r(e.skeletons),u=r(e.animations),g=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(d.length>0)n.shapes=d;if(h.length>0)n.skeletons=h;if(u.length>0)n.animations=u;if(g.length>0)n.nodes=g}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}}qt.DEFAULT_UP=new F(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=new F,Qn=new F,Rl=new F,ei=new F,Ms=new F,ws=new F,mh=new F,Pl=new F,Il=new F,Ll=new F,Dl=new _t,Nl=new _t,Ul=new _t;class In{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),kn.subVectors(e,t),i.cross(kn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){kn.subVectors(i,t),Qn.subVectors(n,t),Rl.subVectors(e,t);let r=kn.dot(kn),a=kn.dot(Qn),o=kn.dot(Rl),l=Qn.dot(Qn),c=Qn.dot(Rl),d=r*l-a*a;if(d===0)return s.set(0,0,0),null;let h=1/d,u=(l*o-a*c)*h,g=(r*c-a*o)*h;return s.set(1-u-g,g,u)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,ei)===null)return!1;return ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,ei)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,ei.x),o.addScaledVector(r,ei.y),o.addScaledVector(a,ei.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return Dl.setScalar(0),Nl.setScalar(0),Ul.setScalar(0),Dl.fromBufferAttribute(e,t),Nl.fromBufferAttribute(e,n),Ul.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Dl,s.x),r.addScaledVector(Nl,s.y),r.addScaledVector(Ul,s.z),r}static isFrontFacing(e,t,n,i){return kn.subVectors(n,t),Qn.subVectors(e,t),kn.cross(Qn).dot(i)<0?!0:!1}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),kn.cross(Qn).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return In.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return In.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return In.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return In.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return In.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;Ms.subVectors(i,n),ws.subVectors(s,n),Pl.subVectors(e,n);let o=Ms.dot(Pl),l=ws.dot(Pl);if(o<=0&&l<=0)return t.copy(n);Il.subVectors(e,i);let c=Ms.dot(Il),d=ws.dot(Il);if(c>=0&&d<=c)return t.copy(i);let h=o*d-c*l;if(h<=0&&o>=0&&c<=0)return r=o/(o-c),t.copy(n).addScaledVector(Ms,r);Ll.subVectors(e,s);let u=Ms.dot(Ll),g=ws.dot(Ll);if(g>=0&&u<=g)return t.copy(s);let x=u*l-o*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(ws,a);let y=c*g-u*d;if(y<=0&&d-c>=0&&u-g>=0)return mh.subVectors(s,i),a=(d-c)/(d-c+(u-g)),t.copy(i).addScaledVector(mh,a);let f=1/(y+x+h);return r=x*f,a=h*f,t.copy(n).addScaledVector(Ms,r).addScaledVector(ws,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}var Iu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},Da={h:0,s:0,l:0};function kl(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class at{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ht.workingColorSpace){if(e=Nf(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=kl(r,s,e+0.3333333333333333),this.g=kl(r,s,e),this.b=kl(r,s,e-0.3333333333333333)}return ht.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Iu[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else console.warn("THREE.Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}copyLinearToSRGB(e){return this.r=Cs(e.r),this.g=Cs(e.g),this.b=Cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return ht.workingToColorSpace(nn.copy(this),e),Math.round(dt(nn.r*255,0,255))*65536+Math.round(dt(nn.g*255,0,255))*256+Math.round(dt(nn.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(nn.copy(this),t);let{r:n,g:i,b:s}=nn,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let d=r-a;switch(l=c<=0.5?d/(r+a):d/(2-r-a),r){case n:o=(i-s)/d+(i<s?6:0);break;case i:o=(s-n)/d+2;break;case s:o=(n-i)/d+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e="srgb"){ht.workingToColorSpace(nn.copy(this),e);let{r:t,g:n,b:i}=nn;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(_i),this.setHSL(_i.h+e,_i.s+t,_i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_i),e.getHSL(Da);let n=vl(_i.h,Da.h,t),i=vl(_i.s,Da.s,t),s=vl(_i.l,Da.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var nn=new at;at.NAMES=Iu;var $f=0;class Ai extends Ei{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Cr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!=="")n.name=this.name;if(this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)n.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.shadowSide!==null)n.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)n.blending=this.blending;if(this.side!==0)n.side=this.side;if(this.vertexColors===!0)n.vertexColors=!0;if(this.opacity<1)n.opacity=this.opacity;if(this.transparent===!0)n.transparent=!0;if(this.blendSrc!==204)n.blendSrc=this.blendSrc;if(this.blendDst!==205)n.blendDst=this.blendDst;if(this.blendEquation!==100)n.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)n.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)n.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)n.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)n.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)n.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)n.depthFunc=this.depthFunc;if(this.depthTest===!1)n.depthTest=this.depthTest;if(this.depthWrite===!1)n.depthWrite=this.depthWrite;if(this.colorWrite===!1)n.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)n.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)n.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)n.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)n.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)n.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)n.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)n.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)n.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)n.rotation=this.rotation;if(this.polygonOffset===!0)n.polygonOffset=!0;if(this.polygonOffsetFactor!==0)n.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)n.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)n.linewidth=this.linewidth;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.dithering===!0)n.dithering=!0;if(this.alphaTest>0)n.alphaTest=this.alphaTest;if(this.alphaHash===!0)n.alphaHash=!0;if(this.alphaToCoverage===!0)n.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)n.premultipliedAlpha=!0;if(this.forceSinglePass===!0)n.forceSinglePass=!0;if(this.wireframe===!0)n.wireframe=!0;if(this.wireframeLinewidth>1)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)n.flatShading=!0;if(this.visible===!1)n.visible=!1;if(this.toneMapped===!1)n.toneMapped=!1;if(this.fog===!1)n.fog=!1;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}class Rt extends Ai{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var Bt=new F,Na=new ot,Xf=0;class _n{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Na.fromBufferAttribute(this,t),Na.applyMatrix3(e),this.setXY(t,Na.x,Na.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=pr(n,this.array);return n}setComponent(e,t,n){if(this.normalized)n=vn(n,this.array);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=pr(t,this.array);return t}setX(e,t){if(this.normalized)t=vn(t,this.array);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=pr(t,this.array);return t}setY(e,t){if(this.normalized)t=vn(t,this.array);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=pr(t,this.array);return t}setZ(e,t){if(this.normalized)t=vn(t,this.array);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=pr(t,this.array);return t}setW(e,t){if(this.normalized)t=vn(t,this.array);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=vn(t,this.array),n=vn(n,this.array);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=vn(t,this.array),n=vn(n,this.array),i=vn(i,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=vn(t,this.array),n=vn(n,this.array),i=vn(i,this.array),s=vn(s,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")e.name=this.name;if(this.usage!==35044)e.usage=this.usage;return e}}class co extends _n{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ho extends _n{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class kt extends _n{constructor(e,t,n){super(new Float32Array(e),t,n)}}var qf=0,Pn=new Ct,Fl=new qt,Es=new F,En=new Xi,yr=new Xi,Xt=new F;class fn extends Ei{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((Dc(e))?ho:co)(e,1);else this.index=e;return this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new et().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,n){return Pn.makeTranslation(e,t,n),this.applyMatrix4(Pn),this}scale(e,t,n){return Pn.makeScale(e,t,n),this.applyMatrix4(Pn),this}lookAt(e){return Fl.lookAt(e),Fl.updateMatrix(),this.applyMatrix4(Fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new kt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Xi;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(En.setFromBufferAttribute(s),this.morphTargetsRelative)Xt.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Xt);else this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Os;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(yr.setFromBufferAttribute(a),this.morphTargetsRelative)Xt.addVectors(En.min,yr.min),En.expandByPoint(Xt),Xt.addVectors(En.max,yr.max),En.expandByPoint(Xt);else En.expandByPoint(yr.min),En.expandByPoint(yr.max)}En.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Xt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Xt));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(Xt.fromBufferAttribute(a,l),o)Es.fromBufferAttribute(e,l),Xt.add(Es);i=Math.max(i,n.distanceToSquared(Xt))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new _n(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],o=[];for(let D=0;D<n.count;D++)a[D]=new F,o[D]=new F;let l=new F,c=new F,d=new F,h=new ot,u=new ot,g=new ot,x=new F,y=new F;function f(D,G,w){l.fromBufferAttribute(n,D),c.fromBufferAttribute(n,G),d.fromBufferAttribute(n,w),h.fromBufferAttribute(s,D),u.fromBufferAttribute(s,G),g.fromBufferAttribute(s,w),c.sub(l),d.sub(l),u.sub(h),g.sub(h);let M=1/(u.x*g.y-g.x*u.y);if(!isFinite(M))return;x.copy(c).multiplyScalar(g.y).addScaledVector(d,-u.y).multiplyScalar(M),y.copy(d).multiplyScalar(u.x).addScaledVector(c,-g.x).multiplyScalar(M),a[D].add(x),a[G].add(x),a[w].add(x),o[D].add(y),o[G].add(y),o[w].add(y)}let m=this.groups;if(m.length===0)m=[{start:0,count:e.count}];for(let D=0,G=m.length;D<G;++D){let w=m[D],{start:M,count:R}=w;for(let W=M,H=M+R;W<H;W+=3)f(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let P=new F,S=new F,T=new F,N=new F;function C(D){T.fromBufferAttribute(i,D),N.copy(T);let G=a[D];P.copy(G),P.sub(T.multiplyScalar(T.dot(G))).normalize(),S.crossVectors(N,G);let M=S.dot(o[D])<0?-1:1;r.setXYZW(D,P.x,P.y,P.z,M)}for(let D=0,G=m.length;D<G;++D){let w=m[D],{start:M,count:R}=w;for(let W=M,H=M+R;W<H;W+=3)C(e.getX(W+0)),C(e.getX(W+1)),C(e.getX(W+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _n(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,u=n.count;h<u;h++)n.setXYZ(h,0,0,0);let i=new F,s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,d=new F;if(e)for(let h=0,u=e.count;h<u;h+=3){let g=e.getX(h+0),x=e.getX(h+1),y=e.getX(h+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,y),c.subVectors(r,s),d.subVectors(i,s),c.cross(d),a.fromBufferAttribute(n,g),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,y),a.add(c),o.add(c),l.add(c),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z)}else for(let h=0,u=t.count;h<u;h+=3)i.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),r.fromBufferAttribute(t,h+2),c.subVectors(r,s),d.subVectors(i,s),c.cross(d),n.setXYZ(h+0,c.x,c.y,c.z),n.setXYZ(h+1,c.x,c.y,c.z),n.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:d}=a,h=new l.constructor(o.length*c),u=0,g=0;for(let x=0,y=o.length;x<y;x++){if(a.isInterleavedBufferAttribute)u=o[x]*a.data.stride+a.offset;else u=o[x]*c;for(let f=0;f<c;f++)h[g++]=l[u++]}return new _n(h,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new fn,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,d=l.length;c<d;c++){let h=l[c],u=e(h,n);o.push(u)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!=="")e.name=this.name;if(Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let d=0,h=l.length;d<h;d++){let u=l[d];c.push(u.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],d=s[l];for(let h=0,u=d.length;h<u;h++)c.push(d[h].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let d=r[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var gh=new Ct,Hi=new Pr,Ua=new Os,yh=new F,ka=new F,Fa=new F,Oa=new F,Ol=new F,Ba=new F,vh=new F,za=new F;class Fe extends qt{constructor(e=new fn,t=new Rt){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){Ba.set(0,0,0);for(let o=0,l=s.length;o<l;o++){let c=a[o],d=s[o];if(c===0)continue;if(Ol.fromBufferAttribute(d,e),r)Ba.addScaledVector(Ol,c);else Ba.addScaledVector(Ol.sub(t),c)}t.add(Ba)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Ua.copy(n.boundingSphere),Ua.applyMatrix4(s),Hi.copy(e.ray).recast(e.near),Ua.containsPoint(Hi.origin)===!1){if(Hi.intersectSphere(Ua,yh)===null)return;if(Hi.origin.distanceToSquared(yh)>(e.far-e.near)**2)return}if(gh.copy(s).invert(),Hi.copy(e.ray).applyMatrix4(gh),n.boundingBox!==null){if(Hi.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,Hi)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,d=s.attributes.normal,{groups:h,drawRange:u}=s;if(a!==null)if(Array.isArray(r))for(let g=0,x=h.length;g<x;g++){let y=h[g],f=r[y.materialIndex],m=Math.max(y.start,u.start),P=Math.min(a.count,Math.min(y.start+y.count,u.start+u.count));for(let S=m,T=P;S<T;S+=3){let N=a.getX(S),C=a.getX(S+1),D=a.getX(S+2);if(i=Ha(this,f,e,n,l,c,d,N,C,D),i)i.faceIndex=Math.floor(S/3),i.face.materialIndex=y.materialIndex,t.push(i)}}else{let g=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let y=g,f=x;y<f;y+=3){let m=a.getX(y),P=a.getX(y+1),S=a.getX(y+2);if(i=Ha(this,r,e,n,l,c,d,m,P,S),i)i.faceIndex=Math.floor(y/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let g=0,x=h.length;g<x;g++){let y=h[g],f=r[y.materialIndex],m=Math.max(y.start,u.start),P=Math.min(o.count,Math.min(y.start+y.count,u.start+u.count));for(let S=m,T=P;S<T;S+=3){let N=S,C=S+1,D=S+2;if(i=Ha(this,f,e,n,l,c,d,N,C,D),i)i.faceIndex=Math.floor(S/3),i.face.materialIndex=y.materialIndex,t.push(i)}}else{let g=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let y=g,f=x;y<f;y+=3){let m=y,P=y+1,S=y+2;if(i=Ha(this,r,e,n,l,c,d,m,P,S),i)i.faceIndex=Math.floor(y/3),t.push(i)}}}}function Yf(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;za.copy(o),za.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(za);if(c<n.near||c>n.far)return null;return{distance:c,point:za.clone(),object:e}}function Ha(e,t,n,i,s,r,a,o,l,c){e.getVertexPosition(o,ka),e.getVertexPosition(l,Fa),e.getVertexPosition(c,Oa);let d=Yf(e,t,n,i,ka,Fa,Oa,vh);if(d){let h=new F;if(In.getBarycoord(vh,ka,Fa,Oa,h),s)d.uv=In.getInterpolatedAttribute(s,o,l,c,h,new ot);if(r)d.uv1=In.getInterpolatedAttribute(r,o,l,c,h,new ot);if(a){if(d.normal=In.getInterpolatedAttribute(a,o,l,c,h,new F),d.normal.dot(i.direction)>0)d.normal.multiplyScalar(-1)}let u={a:o,b:l,c,normal:new F,materialIndex:0};In.getNormal(ka,Fa,Oa,u.normal),d.face=u,d.barycoord=h}return d}class ri extends fn{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],d=[],h=0,u=0;g("z","y","x",-1,-1,n,t,e,r,s,0),g("z","y","x",1,-1,n,t,-e,r,s,1),g("x","z","y",1,1,e,n,t,i,r,2),g("x","z","y",1,-1,e,n,-t,i,r,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(d,2));function g(x,y,f,m,P,S,T,N,C,D,G){let w=S/C,M=T/D,R=S/2,W=T/2,H=N/2,V=C+1,ne=D+1,Z=0,re=0,q=new F;for(let me=0;me<ne;me++){let xe=me*M-W;for(let Ve=0;Ve<V;Ve++){let st=Ve*w-R;q[x]=st*m,q[y]=xe*P,q[f]=H,l.push(q.x,q.y,q.z),q[x]=0,q[y]=0,q[f]=N>0?1:-1,c.push(q.x,q.y,q.z),d.push(Ve/C),d.push(1-me/D),Z+=1}}for(let me=0;me<D;me++)for(let xe=0;xe<C;xe++){let Ve=h+xe+V*me,st=h+xe+V*(me+1),Lt=h+(xe+1)+V*(me+1),lt=h+(xe+1)+V*me;o.push(Ve,st,lt),o.push(st,Lt,lt),re+=6}a.addGroup(u,re,G),u+=re,h+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ri(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function qi(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion))if(s.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))t[n][i]=s.slice();else t[n][i]=s}}return t}function an(e){let t={};for(let n=0;n<e.length;n++){let i=qi(e[n]);for(let s in i)t[s]=i[s]}return t}function Zf(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Fc(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return ht.workingColorSpace}var Lu={clone:qi,merge:an},Jf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Wn extends Ai{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jf,this.fragmentShader=Kf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qi(e.uniforms),this.uniformsGroups=Zf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}}class uo extends qt{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var xi=new F,_h=new ot,xh=new ot;class sn extends uo{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=Xa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yl*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return Xa*2*Math.atan(Math.tan(yl*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xi.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(xi.x,xi.y).multiplyScalar(-e/xi.z),xi.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-e/xi.z)}getViewSize(e,t){return this.getViewBounds(e,_h,xh),t.subVectors(xh,_h)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yl*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}var Ts=-90,As=1;class Oc extends qt{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new sn(Ts,As,e,t);i.layers=this.layers,this.add(i);let s=new sn(Ts,As,e,t);s.layers=this.layers,this.add(s);let r=new sn(Ts,As,e,t);r.layers=this.layers,this.add(r);let a=new sn(Ts,As,e,t);a.layers=this.layers,this.add(a);let o=new sn(Ts,As,e,t);o.layers=this.layers,this.add(o);let l=new sn(Ts,As,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,o),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,c),e.setRenderTarget(d,h,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class po extends rn{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Bc extends si{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new po(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ri(5,5,5),s=new Wn({name:"CubemapFromEquirect",uniforms:qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let r=new Fe(i,s),a=t.minFilter;if(t.minFilter===1008)t.minFilter=1006;return new Oc(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class zt extends qt{constructor(){super();this.isGroup=!0,this.type="Group"}}var jf={type:"move"};class Lr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let x of e.hand.values()){let y=t.getJointPose(x,n),f=this._getHandJoint(l,x);if(y!==null)f.matrix.fromArray(y.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=y.radius;f.visible=y!==null}let c=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=c.position.distanceTo(d.position),u=0.02,g=0.005;if(l.inputState.pinching&&h>u+g)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&h<=u-g)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(jf)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Dr{constructor(e,t=1,n=1000){this.isFog=!0,this.name="",this.color=new at(e),this.near=t,this.far=n}clone(){return new Dr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class fo extends qt{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){if(super.copy(e,t),e.background!==null)this.background=e.background.clone();if(e.environment!==null)this.environment=e.environment.clone();if(e.fog!==null)this.fog=e.fog.clone();if(this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null)this.overrideMaterial=e.overrideMaterial.clone();return this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)t.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)t.object.backgroundIntensity=this.backgroundIntensity;if(t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)t.object.environmentIntensity=this.environmentIntensity;return t.object.environmentRotation=this.environmentRotation.toArray(),t}}var Bl=new F,Qf=new F,em=new et;class ti{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Bl.subVectors(n,t).cross(Qf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Bl),i=this.normal.dot(n);if(i===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let s=-(e.start.dot(this.normal)+this.constant)/i;if(s<0||s>1)return null;return t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||em.getNormalMatrix(e),i=this.coplanarPoint(Bl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}var Gi=new Os,tm=new ot(0.5,0.5),Ga=new F;class Nr{constructor(e=new ti,t=new ti,n=new ti,i=new ti,s=new ti,r=new ti){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],d=s[5],h=s[6],u=s[7],g=s[8],x=s[9],y=s[10],f=s[11],m=s[12],P=s[13],S=s[14],T=s[15];if(i[0].setComponents(l-r,u-c,f-g,T-m).normalize(),i[1].setComponents(l+r,u+c,f+g,T+m).normalize(),i[2].setComponents(l+a,u+d,f+x,T+P).normalize(),i[3].setComponents(l-a,u-d,f-x,T-P).normalize(),n)i[4].setComponents(o,h,y,S).normalize(),i[5].setComponents(l-o,u-h,f-y,T-S).normalize();else if(i[4].setComponents(l-o,u-h,f-y,T-S).normalize(),t===2000)i[5].setComponents(l+o,u+h,f+y,T+S).normalize();else if(t===2001)i[5].setComponents(o,h,y,S).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();Gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();Gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(e){Gi.center.set(0,0,0);let t=tm.distanceTo(e.center);return Gi.radius=0.7071067811865476+t,Gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ga.x=i.normal.x>0?e.max.x:e.min.x,Ga.y=i.normal.y>0?e.max.y:e.min.y,Ga.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ga)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ur extends Ai{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new at(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var bh=new Ct,Gl=new Pr,Wa=new Os,Va=new F;class mo extends qt{constructor(e=new fn,t=new Ur){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Wa.copy(n.boundingSphere),Wa.applyMatrix4(i),Wa.radius+=s,e.ray.intersectsSphere(Wa)===!1)return;bh.copy(i).invert(),Gl.copy(e.ray).applyMatrix4(bh);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,l=n.index,d=n.attributes.position;if(l!==null){let h=Math.max(0,r.start),u=Math.min(l.count,r.start+r.count);for(let g=h,x=u;g<x;g++){let y=l.getX(g);Va.fromBufferAttribute(d,y),Sh(Va,y,o,i,e,t,this)}}else{let h=Math.max(0,r.start),u=Math.min(d.count,r.start+r.count);for(let g=h,x=u;g<x;g++)Va.fromBufferAttribute(d,g),Sh(Va,g,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Sh(e,t,n,i,s,r,a){let o=Gl.distanceSqToPoint(e);if(o<n){let l=new F;Gl.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Ci extends rn{constructor(e,t,n,i,s,r,a,o,l){super(e,t,n,i,s,r,a,o,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class go extends rn{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,d=1){if(c!==1026&&c!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);if(this.compareFunction!==null)t.compareFunction=this.compareFunction;return t}}class yo extends rn{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Bs extends fn{constructor(e=1,t=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],a=[],o=[],l=new F,c=new ot;r.push(0,0,0),a.push(0,0,1),o.push(0.5,0.5);for(let d=0,h=3;d<=t;d++,h+=3){let u=n+d/t*i;l.x=e*Math.cos(u),l.y=e*Math.sin(u),r.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(r[h]/e+1)/2,c.y=(r[h+1]/e+1)/2,o.push(c.x,c.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new kt(r,3)),this.setAttribute("normal",new kt(a,3)),this.setAttribute("uv",new kt(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bs(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Yt extends fn{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],d=[],h=[],u=[],g=0,x=[],y=n/2,f=0;if(m(),r===!1){if(e>0)P(!0);if(t>0)P(!1)}this.setIndex(c),this.setAttribute("position",new kt(d,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(u,2));function m(){let S=new F,T=new F,N=0,C=(t-e)/n;for(let D=0;D<=s;D++){let G=[],w=D/s,M=w*(t-e)+e;for(let R=0;R<=i;R++){let W=R/i,H=W*o+a,V=Math.sin(H),ne=Math.cos(H);T.x=M*V,T.y=-w*n+y,T.z=M*ne,d.push(T.x,T.y,T.z),S.set(V,C,ne).normalize(),h.push(S.x,S.y,S.z),u.push(W,1-w),G.push(g++)}x.push(G)}for(let D=0;D<i;D++)for(let G=0;G<s;G++){let w=x[G][D],M=x[G+1][D],R=x[G+1][D+1],W=x[G][D+1];if(e>0||G!==0)c.push(w,M,W),N+=3;if(t>0||G!==s-1)c.push(M,R,W),N+=3}l.addGroup(f,N,0),f+=N}function P(S){let T=g,N=new ot,C=new F,D=0,G=S===!0?e:t,w=S===!0?1:-1;for(let R=1;R<=i;R++)d.push(0,y*w,0),h.push(0,w,0),u.push(0.5,0.5),g++;let M=g;for(let R=0;R<=i;R++){let H=R/i*o+a,V=Math.cos(H),ne=Math.sin(H);C.x=G*ne,C.y=y*w,C.z=G*V,d.push(C.x,C.y,C.z),h.push(0,w,0),N.x=V*0.5+0.5,N.y=ne*0.5*w+0.5,u.push(N.x,N.y),g++}for(let R=0;R<i;R++){let W=T+R,H=M+R;if(S===!0)c.push(H,H+1,W);else c.push(H+1,H,W);D+=3}l.addGroup(f,D,S===!0?1:2),f+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Yi extends Yt{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a);this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new Yi(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class mn extends fn{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,d=e/a,h=t/o,u=[],g=[],x=[],y=[];for(let f=0;f<c;f++){let m=f*h-r;for(let P=0;P<l;P++){let S=P*d-s;g.push(S,-m,0),x.push(0,0,1),y.push(P/a),y.push(1-f/o)}}for(let f=0;f<o;f++)for(let m=0;m<a;m++){let P=m+l*f,S=m+l*(f+1),T=m+1+l*(f+1),N=m+1+l*f;u.push(P,S,N),u.push(S,T,N)}this.setIndex(u),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(x,3)),this.setAttribute("uv",new kt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ri extends fn{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],d=new F,h=new F,u=[],g=[],x=[],y=[];for(let f=0;f<=n;f++){let m=[],P=f/n,S=0;if(f===0&&r===0)S=0.5/t;else if(f===n&&o===Math.PI)S=-0.5/t;for(let T=0;T<=t;T++){let N=T/t;d.x=-e*Math.cos(i+N*s)*Math.sin(r+P*a),d.y=e*Math.cos(r+P*a),d.z=e*Math.sin(i+N*s)*Math.sin(r+P*a),g.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),y.push(N+S,1-P),m.push(l++)}c.push(m)}for(let f=0;f<n;f++)for(let m=0;m<t;m++){let P=c[f][m+1],S=c[f][m],T=c[f+1][m],N=c[f+1][m+1];if(f!==0||r>0)u.push(P,S,N);if(f!==n-1||o<Math.PI)u.push(S,T,N)}this.setIndex(u),this.setAttribute("position",new kt(g,3)),this.setAttribute("normal",new kt(x,3)),this.setAttribute("uv",new kt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ri(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class An extends fn{constructor(e=1,t=0.4,n=12,i=48,s=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let r=[],a=[],o=[],l=[],c=new F,d=new F,h=new F;for(let u=0;u<=n;u++)for(let g=0;g<=i;g++){let x=g/i*s,y=u/n*Math.PI*2;d.x=(e+t*Math.cos(y))*Math.cos(x),d.y=(e+t*Math.cos(y))*Math.sin(x),d.z=t*Math.sin(y),a.push(d.x,d.y,d.z),c.x=e*Math.cos(x),c.y=e*Math.sin(x),h.subVectors(d,c).normalize(),o.push(h.x,h.y,h.z),l.push(g/i),l.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=i;g++){let x=(i+1)*u+g-1,y=(i+1)*(u-1)+g-1,f=(i+1)*(u-1)+g,m=(i+1)*u+g;r.push(x,y,m),r.push(y,f,m)}this.setIndex(r),this.setAttribute("position",new kt(a,3)),this.setAttribute("normal",new kt(o,3)),this.setAttribute("uv",new kt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new An(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ai extends Ai{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new at(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new at(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class zc extends Ai{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Hc extends Ai{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function $a(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function nm(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}class zs{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class Gc extends zs{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,u=this._weightNext,g=(n-t)/(i-t),x=g*g,y=x*g,f=-h*y+2*h*x-h*g,m=(1+h)*y+(-1.5-2*h)*x+(-0.5+h)*g+1,P=(-1-u)*y+(1.5+u)*x+0.5*g,S=u*y-u*x;for(let T=0;T!==a;++T)s[T]=f*r[c+T]+m*r[l+T]+P*r[o+T]+S*r[d+T];return s}}class Wc extends zs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),d=1-c;for(let h=0;h!==a;++h)s[h]=r[l+h]*d+r[o+h]*c;return s}}class Vc extends zs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Ln{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$a(t,this.TimeBufferType),this.values=$a(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$a(e.times,Array),values:$a(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(nm(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let d=a*n,h=d-n,u=d+n;for(let g=0;g!==n;++g){let x=t[d+g];if(x!==t[h+g]||x!==t[u+g]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let d=a*n,h=r*n;for(let u=0;u!==n;++u)t[h+u]=t[d+u]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=2301;class Zi extends Ln{constructor(e,t,n){super(e,t,n)}}Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=2300;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;class $c extends Ln{constructor(e,t,n,i){super(e,t,n,i)}}$c.prototype.ValueTypeName="color";class Xc extends Ln{constructor(e,t,n,i){super(e,t,n,i)}}Xc.prototype.ValueTypeName="number";class qc extends zs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)Ti.slerpFlat(s,0,r,l-a,r,l,o);return s}}class vo extends Ln{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new qc(this.times,this.values,this.getValueSize(),e)}}vo.prototype.ValueTypeName="quaternion";vo.prototype.InterpolantFactoryMethodSmooth=void 0;class Ji extends Ln{constructor(e,t,n){super(e,t,n)}}Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=2300;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;class Yc extends Ln{constructor(e,t,n,i){super(e,t,n,i)}}Yc.prototype.ValueTypeName="vector";class Zc{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,d){return l.push(c,d),this},this.removeHandler=function(c){let d=l.indexOf(c);if(d!==-1)l.splice(d,2);return this},this.getHandler=function(c){for(let d=0,h=l.length;d<h;d+=2){let u=l[d],g=l[d+1];if(u.global)u.lastIndex=0;if(u.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}var Du=new Zc;class Jc{constructor(e){this.manager=e!==void 0?e:Du,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Jc.DEFAULT_MATERIAL_NAME="__DEFAULT";class kr extends qt{constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new at(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);if(t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0)t.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)t.object.distance=this.distance;if(this.angle!==void 0)t.object.angle=this.angle;if(this.decay!==void 0)t.object.decay=this.decay;if(this.penumbra!==void 0)t.object.penumbra=this.penumbra;if(this.shadow!==void 0)t.object.shadow=this.shadow.toJSON();if(this.target!==void 0)t.object.target=this.target.uuid;return t}}var zl=new Ct,Mh=new F,wh=new F;class Kc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nr,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;if(Mh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mh),wh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wh),t.updateMatrixWorld(),zl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zl,t.coordinateSystem,t.reversedDepth),t.reversedDepth)n.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,1,0,0,0,0,1);else n.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1);n.multiply(zl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};if(this.intensity!==1)e.intensity=this.intensity;if(this.bias!==0)e.bias=this.bias;if(this.normalBias!==0)e.normalBias=this.normalBias;if(this.radius!==1)e.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)e.mapSize=this.mapSize.toArray();return e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var Eh=new Ct,vr=new F,Hl=new F;class Nu extends Kc{constructor(){super(new sn(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new _t(2,1,1,1),new _t(0,1,1,1),new _t(3,1,1,1),new _t(1,1,1,1),new _t(3,0,1,1),new _t(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;if(s!==n.far)n.far=s,n.updateProjectionMatrix();vr.setFromMatrixPosition(e.matrixWorld),n.position.copy(vr),Hl.copy(n.position),Hl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Hl),n.updateMatrixWorld(),i.makeTranslation(-vr.x,-vr.y,-vr.z),Eh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eh,n.coordinateSystem,n.reversedDepth)}}class Fr extends kr{constructor(e,t,n=0,i=2){super(e,t);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Nu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class _o extends uo{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class Uu extends Kc{constructor(){super(new _o(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Or extends kr{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new Uu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class xo extends kr{constructor(e,t){super(e,t);this.isAmbientLight=!0,this.type="AmbientLight"}}class jc extends sn{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}var Qc="\\[\\]\\.:\\/",im=new RegExp("["+Qc+"]","g"),ed="[^"+Qc+"]",sm="[^"+Qc.replace("\\.","")+"]",rm=/((?:WC+[\/:])*)/.source.replace("WC",ed),am=/(WCOD+)?/.source.replace("WCOD",sm),om=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ed),lm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ed),cm=new RegExp("^"+rm+am+om+lm+"$"),dm=["material","materials","bones","map"];class ku{constructor(e,t,n){let i=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class vt{constructor(e,t,n){this.path=t,this.parsedPath=n||vt.parseTrackName(t),this.node=vt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new vt(e,t,n);else return new vt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(im,"")}static parseTrackName(e){let t=cm.exec(e);if(t===null)throw Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(dm.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=vt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}vt.Composite=ku;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var u_=new Float32Array(1);var Th=new Ct;class bo{constructor(e,t,n=0,i=1/0){this.ray=new Pr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ir,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){if(t.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,0.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t;else if(t.isOrthographicCamera)this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t;else console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Th.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Th),this}intersectObject(e,t=!0,n=[]){return Wl(e,this,n,t),n.sort(Ah),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Wl(e[i],this,n,t);return n.sort(Ah),n}}function Ah(e,t){return e.distance-t.distance}function Wl(e,t,n,i){let s=!0;if(e.layers.test(t.layers)){if(e.raycast(t,n)===!1)s=!1}if(s===!0&&i===!0){let r=e.children;for(let a=0,o=r.length;a<o;a++)Wl(r[a],t,n,!0)}}function td(e,t,n,i){let s=hm(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function hm(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="180";function ap(){let e=null,t=!1,n=null,i=null;function s(r,a){n(r,a),i=e.requestAnimationFrame(s)}return{start:function(){if(t===!0)return;if(n===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function um(e){let t=new WeakMap;function n(o,l){let{array:c,usage:d}=o,h=c.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,c,d),o.onUploadCallback();let g;if(c instanceof Float32Array)g=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=e.HALF_FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute)g=e.HALF_FLOAT;else g=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=e.SHORT;else if(c instanceof Uint32Array)g=e.UNSIGNED_INT;else if(c instanceof Int32Array)g=e.INT;else if(c instanceof Int8Array)g=e.BYTE;else if(c instanceof Uint8Array)g=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let{array:d,updateRanges:h}=l;if(e.bindBuffer(c,o),h.length===0)e.bufferSubData(c,0,d);else{h.sort((g,x)=>g.start-x.start);let u=0;for(let g=1;g<h.length;g++){let x=h[u],y=h[g];if(y.start<=x.start+x.count+1)x.count=Math.max(x.count,y.start+y.count-x.start);else++u,h[u]=y}h.length=u+1;for(let g=0,x=h.length;g<x;g++){let y=h[g];e.bufferSubData(c,y.start*d.BYTES_PER_ELEMENT,d,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){if(o.isInterleavedBufferAttribute)o=o.data;return t.get(o)}function r(o){if(o.isInterleavedBufferAttribute)o=o.data;let l=t.get(o);if(l)e.deleteBuffer(l.buffer),t.delete(o)}function a(o,l){if(o.isInterleavedBufferAttribute)o=o.data;if(o.isGLBufferAttribute){let d=t.get(o);if(!d||d.version<o.version)t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fm=`#ifdef USE_ALPHAHASH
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
#endif`,mm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ym=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_m=`#ifdef USE_AOMAP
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
#endif`,xm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bm=`#ifdef USE_BATCHING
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
#endif`,Sm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Em=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tm=`#ifdef USE_IRIDESCENCE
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
#endif`,Am=`#ifdef USE_BUMPMAP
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Um=`#if defined( USE_COLOR_ALPHA )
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
#endif`,km=`#define PI 3.141592653589793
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
} // validated`,Fm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Om=`vec3 transformedNormal = objectNormal;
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
#endif`,Bm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$m=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,eg=`#ifdef USE_GRADIENTMAP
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
}`,tg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ng=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sg=`uniform bool receiveShadow;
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
#endif`,rg=`#ifdef USE_ENVMAP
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
#endif`,ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dg=`PhysicalMaterial material;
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
#endif`,hg=`struct PhysicalMaterial {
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
}`,ug=`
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
#endif`,pg=`#if defined( RE_IndirectDiffuse )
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
#endif`,fg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_g=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sg=`#if defined( USE_POINTS_UV )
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
#endif`,Mg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Eg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ag=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cg=`#ifdef USE_MORPHTARGETS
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
#endif`,Rg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ig=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ng=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ug=`#ifdef USE_NORMALMAP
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
#endif`,kg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Og=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$g=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kg=`float getShadowMask() {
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
}`,jg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qg=`#ifdef USE_SKINNING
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
#endif`,e0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,t0=`#ifdef USE_SKINNING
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
#endif`,n0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,i0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,s0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,a0=`#ifdef USE_TRANSMISSION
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
#endif`,o0=`#ifdef USE_TRANSMISSION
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
#endif`,l0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,u0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p0=`uniform sampler2D t2D;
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
}`,f0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v0=`#include <common>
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
}`,_0=`#if DEPTH_PACKING == 3200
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
}`,x0=`#define DISTANCE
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
}`,b0=`#define DISTANCE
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
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,M0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`uniform float scale;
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
}`,E0=`uniform vec3 diffuse;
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
}`,T0=`#include <common>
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
}`,A0=`uniform vec3 diffuse;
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
}`,C0=`#define LAMBERT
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
}`;var R0=`#define LAMBERT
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
}`,P0=`#define MATCAP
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
}`,I0=`#define MATCAP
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
}`,L0=`#define NORMAL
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
}`,D0=`#define NORMAL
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
}`,N0=`#define PHONG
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
}`,U0=`#define PHONG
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
}`,k0=`#define STANDARD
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
}`,F0=`#define STANDARD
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
}`,O0=`#define TOON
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
}`,B0=`#define TOON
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
}`,z0=`uniform float size;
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
}`,H0=`uniform vec3 diffuse;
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
}`,G0=`#include <common>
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
}`,W0=`uniform vec3 color;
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
}`,V0=`uniform float rotation;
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
}`,$0=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:pm,alphahash_pars_fragment:fm,alphamap_fragment:mm,alphamap_pars_fragment:gm,alphatest_fragment:ym,alphatest_pars_fragment:vm,aomap_fragment:_m,aomap_pars_fragment:xm,batching_pars_vertex:bm,batching_vertex:Sm,begin_vertex:Mm,beginnormal_vertex:wm,bsdfs:Em,iridescence_fragment:Tm,bumpmap_pars_fragment:Am,clipping_planes_fragment:Cm,clipping_planes_pars_fragment:Rm,clipping_planes_pars_vertex:Pm,clipping_planes_vertex:Im,color_fragment:Lm,color_pars_fragment:Dm,color_pars_vertex:Nm,color_vertex:Um,common:km,cube_uv_reflection_fragment:Fm,defaultnormal_vertex:Om,displacementmap_pars_vertex:Bm,displacementmap_vertex:zm,emissivemap_fragment:Hm,emissivemap_pars_fragment:Gm,colorspace_fragment:Wm,colorspace_pars_fragment:Vm,envmap_fragment:$m,envmap_common_pars_fragment:Xm,envmap_pars_fragment:qm,envmap_pars_vertex:Ym,envmap_physical_pars_fragment:rg,envmap_vertex:Zm,fog_vertex:Jm,fog_pars_vertex:Km,fog_fragment:jm,fog_pars_fragment:Qm,gradientmap_pars_fragment:eg,lightmap_pars_fragment:tg,lights_lambert_fragment:ng,lights_lambert_pars_fragment:ig,lights_pars_begin:sg,lights_toon_fragment:ag,lights_toon_pars_fragment:og,lights_phong_fragment:lg,lights_phong_pars_fragment:cg,lights_physical_fragment:dg,lights_physical_pars_fragment:hg,lights_fragment_begin:ug,lights_fragment_maps:pg,lights_fragment_end:fg,logdepthbuf_fragment:mg,logdepthbuf_pars_fragment:gg,logdepthbuf_pars_vertex:yg,logdepthbuf_vertex:vg,map_fragment:_g,map_pars_fragment:xg,map_particle_fragment:bg,map_particle_pars_fragment:Sg,metalnessmap_fragment:Mg,metalnessmap_pars_fragment:wg,morphinstance_vertex:Eg,morphcolor_vertex:Tg,morphnormal_vertex:Ag,morphtarget_pars_vertex:Cg,morphtarget_vertex:Rg,normal_fragment_begin:Pg,normal_fragment_maps:Ig,normal_pars_fragment:Lg,normal_pars_vertex:Dg,normal_vertex:Ng,normalmap_pars_fragment:Ug,clearcoat_normal_fragment_begin:kg,clearcoat_normal_fragment_maps:Fg,clearcoat_pars_fragment:Og,iridescence_pars_fragment:Bg,opaque_fragment:zg,packing:Hg,premultiplied_alpha_fragment:Gg,project_vertex:Wg,dithering_fragment:Vg,dithering_pars_fragment:$g,roughnessmap_fragment:Xg,roughnessmap_pars_fragment:qg,shadowmap_pars_fragment:Yg,shadowmap_pars_vertex:Zg,shadowmap_vertex:Jg,shadowmask_pars_fragment:Kg,skinbase_vertex:jg,skinning_pars_vertex:Qg,skinning_vertex:e0,skinnormal_vertex:t0,specularmap_fragment:n0,specularmap_pars_fragment:i0,tonemapping_fragment:s0,tonemapping_pars_fragment:r0,transmission_fragment:a0,transmission_pars_fragment:o0,uv_pars_fragment:l0,uv_pars_vertex:c0,uv_vertex:d0,worldpos_vertex:h0,background_vert:u0,background_frag:p0,backgroundCube_vert:f0,backgroundCube_frag:m0,cube_vert:g0,cube_frag:y0,depth_vert:v0,depth_frag:_0,distanceRGBA_vert:x0,distanceRGBA_frag:b0,equirect_vert:S0,equirect_frag:M0,linedashed_vert:w0,linedashed_frag:E0,meshbasic_vert:T0,meshbasic_frag:A0,meshlambert_vert:C0,meshlambert_frag:R0,meshmatcap_vert:P0,meshmatcap_frag:I0,meshnormal_vert:L0,meshnormal_frag:D0,meshphong_vert:N0,meshphong_frag:U0,meshphysical_vert:k0,meshphysical_frag:F0,meshtoon_vert:O0,meshtoon_frag:B0,points_vert:z0,points_frag:H0,shadow_vert:G0,shadow_frag:W0,sprite_vert:V0,sprite_frag:$0},ye={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new ot(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Vn={basic:{uniforms:an([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:an([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new at(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:an([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:an([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:an([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new at(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:an([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:an([ye.points,ye.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:an([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:an([ye.common,ye.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:an([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:an([ye.sprite,ye.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:an([ye.common,ye.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:an([ye.lights,ye.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Vn.physical={uniforms:an([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var So={r:0,b:0,g:0},Ki=new Fn,X0=new Ct;function q0(e,t,n,i,s,r,a){let o=new at(0),l=r===!0?0:1,c,d,h=null,u=0,g=null;function x(S){let T=S.isScene===!0?S.background:null;if(T&&T.isTexture)T=(S.backgroundBlurriness>0?n:t).get(T);return T}function y(S){let T=!1,N=x(S);if(N===null)m(o,l);else if(N&&N.isColor)m(N,1),T=!0;let C=e.xr.getEnvironmentBlendMode();if(C==="additive")i.buffers.color.setClear(0,0,0,1,a);else if(C==="alpha-blend")i.buffers.color.setClear(0,0,0,0,a);if(e.autoClear||T)i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function f(S,T){let N=x(T);if(N&&(N.isCubeTexture||N.mapping===Sr)){if(d===void 0)d=new Fe(new ri(1,1,1),new Wn({name:"BackgroundCubeMaterial",uniforms:qi(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(C,D,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d);if(Ki.copy(T.backgroundRotation),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1)Ki.y*=-1,Ki.z*=-1;if(d.material.uniforms.envMap.value=N,d.material.uniforms.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(X0.makeRotationFromEuler(Ki)),d.material.toneMapped=ht.getTransfer(N.colorSpace)!==Et,h!==N||u!==N.version||g!==e.toneMapping)d.material.needsUpdate=!0,h=N,u=N.version,g=e.toneMapping;d.layers.enableAll(),S.unshift(d,d.geometry,d.material,0,0,null)}else if(N&&N.isTexture){if(c===void 0)c=new Fe(new mn(2,2),new Wn({name:"BackgroundMaterial",uniforms:qi(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:Ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c);if(c.material.uniforms.t2D.value=N,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=ht.getTransfer(N.colorSpace)!==Et,N.matrixAutoUpdate===!0)N.updateMatrix();if(c.material.uniforms.uvTransform.value.copy(N.matrix),h!==N||u!==N.version||g!==e.toneMapping)c.material.needsUpdate=!0,h=N,u=N.version,g=e.toneMapping;c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)}}function m(S,T){S.getRGB(So,Fc(e)),i.buffers.color.setClear(So.r,So.g,So.b,T,a)}function P(){if(d!==void 0)d.geometry.dispose(),d.material.dispose(),d=void 0;if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0}return{getClearColor:function(){return o},setClearColor:function(S,T=1){o.set(S),l=T,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,m(o,l)},render:y,addToRenderList:f,dispose:P}}function Y0(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(M,R,W,H,V){let ne=!1,Z=h(H,W,R);if(r!==Z)r=Z,c(r.object);if(ne=g(M,H,W,V),ne)x(M,H,W,V);if(V!==null)t.update(V,e.ELEMENT_ARRAY_BUFFER);if(ne||a){if(a=!1,T(M,R,W,H),V!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(V).buffer)}}function l(){return e.createVertexArray()}function c(M){return e.bindVertexArray(M)}function d(M){return e.deleteVertexArray(M)}function h(M,R,W){let H=W.wireframe===!0,V=i[M.id];if(V===void 0)V={},i[M.id]=V;let ne=V[R.id];if(ne===void 0)ne={},V[R.id]=ne;let Z=ne[H];if(Z===void 0)Z=u(l()),ne[H]=Z;return Z}function u(M){let R=[],W=[],H=[];for(let V=0;V<n;V++)R[V]=0,W[V]=0,H[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:W,attributeDivisors:H,object:M,attributes:{},index:null}}function g(M,R,W,H){let V=r.attributes,ne=R.attributes,Z=0,re=W.getAttributes();for(let q in re)if(re[q].location>=0){let xe=V[q],Ve=ne[q];if(Ve===void 0){if(q==="instanceMatrix"&&M.instanceMatrix)Ve=M.instanceMatrix;if(q==="instanceColor"&&M.instanceColor)Ve=M.instanceColor}if(xe===void 0)return!0;if(xe.attribute!==Ve)return!0;if(Ve&&xe.data!==Ve.data)return!0;Z++}if(r.attributesNum!==Z)return!0;if(r.index!==H)return!0;return!1}function x(M,R,W,H){let V={},ne=R.attributes,Z=0,re=W.getAttributes();for(let q in re)if(re[q].location>=0){let xe=ne[q];if(xe===void 0){if(q==="instanceMatrix"&&M.instanceMatrix)xe=M.instanceMatrix;if(q==="instanceColor"&&M.instanceColor)xe=M.instanceColor}let Ve={};if(Ve.attribute=xe,xe&&xe.data)Ve.data=xe.data;V[q]=Ve,Z++}r.attributes=V,r.attributesNum=Z,r.index=H}function y(){let M=r.newAttributes;for(let R=0,W=M.length;R<W;R++)M[R]=0}function f(M){m(M,0)}function m(M,R){let W=r.newAttributes,H=r.enabledAttributes,V=r.attributeDivisors;if(W[M]=1,H[M]===0)e.enableVertexAttribArray(M),H[M]=1;if(V[M]!==R)e.vertexAttribDivisor(M,R),V[M]=R}function P(){let M=r.newAttributes,R=r.enabledAttributes;for(let W=0,H=R.length;W<H;W++)if(R[W]!==M[W])e.disableVertexAttribArray(W),R[W]=0}function S(M,R,W,H,V,ne,Z){if(Z===!0)e.vertexAttribIPointer(M,R,W,V,ne);else e.vertexAttribPointer(M,R,W,H,V,ne)}function T(M,R,W,H){y();let V=H.attributes,ne=W.getAttributes(),Z=R.defaultAttributeValues;for(let re in ne){let q=ne[re];if(q.location>=0){let me=V[re];if(me===void 0){if(re==="instanceMatrix"&&M.instanceMatrix)me=M.instanceMatrix;if(re==="instanceColor"&&M.instanceColor)me=M.instanceColor}if(me!==void 0){let xe=me.normalized,Ve=me.itemSize,st=t.get(me);if(st===void 0)continue;let{buffer:Lt,type:lt,bytesPerElement:j}=st,ue=lt===e.INT||lt===e.UNSIGNED_INT||me.gpuType===Zl;if(me.isInterleavedBufferAttribute){let he=me.data,Le=he.stride,qe=me.offset;if(he.isInstancedInterleavedBuffer){for(let Ye=0;Ye<q.locationSize;Ye++)m(q.location+Ye,he.meshPerAttribute);if(M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0)H._maxInstanceCount=he.meshPerAttribute*he.count}else for(let Ye=0;Ye<q.locationSize;Ye++)f(q.location+Ye);e.bindBuffer(e.ARRAY_BUFFER,Lt);for(let Ye=0;Ye<q.locationSize;Ye++)S(q.location+Ye,Ve/q.locationSize,lt,xe,Le*j,(qe+Ve/q.locationSize*Ye)*j,ue)}else{if(me.isInstancedBufferAttribute){for(let he=0;he<q.locationSize;he++)m(q.location+he,me.meshPerAttribute);if(M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0)H._maxInstanceCount=me.meshPerAttribute*me.count}else for(let he=0;he<q.locationSize;he++)f(q.location+he);e.bindBuffer(e.ARRAY_BUFFER,Lt);for(let he=0;he<q.locationSize;he++)S(q.location+he,Ve/q.locationSize,lt,xe,Ve*j,Ve/q.locationSize*he*j,ue)}}else if(Z!==void 0){let xe=Z[re];if(xe!==void 0)switch(xe.length){case 2:e.vertexAttrib2fv(q.location,xe);break;case 3:e.vertexAttrib3fv(q.location,xe);break;case 4:e.vertexAttrib4fv(q.location,xe);break;default:e.vertexAttrib1fv(q.location,xe)}}}}P()}function N(){G();for(let M in i){let R=i[M];for(let W in R){let H=R[W];for(let V in H)d(H[V].object),delete H[V];delete R[W]}delete i[M]}}function C(M){if(i[M.id]===void 0)return;let R=i[M.id];for(let W in R){let H=R[W];for(let V in H)d(H[V].object),delete H[V];delete R[W]}delete i[M.id]}function D(M){for(let R in i){let W=i[R];if(W[M.id]===void 0)continue;let H=W[M.id];for(let V in H)d(H[V].object),delete H[V];delete W[M.id]}}function G(){if(w(),a=!0,r===s)return;r=s,c(r.object)}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:G,resetDefaultState:w,dispose:N,releaseStatesOfGeometry:C,releaseStatesOfProgram:D,initAttributes:y,enableAttribute:f,disableUnusedAttributes:P}}function Z0(e,t,n){let i;function s(c){i=c}function r(c,d){e.drawArrays(i,c,d),n.update(d,i,1)}function a(c,d,h){if(h===0)return;e.drawArraysInstanced(i,c,d,h),n.update(d,i,h)}function o(c,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,h);let g=0;for(let x=0;x<h;x++)g+=d[x];n.update(g,i,1)}function l(c,d,h,u){if(h===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let x=0;x<c.length;x++)a(c[x],d[x],u[x]);else{g.multiDrawArraysInstancedWEBGL(i,c,0,d,0,u,0,h);let x=0;for(let y=0;y<h;y++)x+=d[y]*u[y];n.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function J0(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let D=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(D){if(D!==Gn&&i.convert(D)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(D){let G=D===Er&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(D!==Si&&i.convert(D)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==Mi&&!G)return!1;return!0}function l(D){if(D==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";D="mediump"}if(D==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",d=l(c);if(d!==c)console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d;let h=n.logarithmicDepthBuffer===!0,u=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),g=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),P=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),S=e.getParameter(e.MAX_VARYING_VECTORS),T=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),N=x>0,C=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:g,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:P,maxVaryings:S,maxFragmentUniforms:T,vertexTextures:N,maxSamples:C}}function K0(e){let t=this,n=null,i=0,s=!1,r=!1,a=new ti,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let g=h.length!==0||u||i!==0||s;return s=u,i=h.length,g},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){n=d(h,u,0)},this.setState=function(h,u,g){let{clippingPlanes:x,clipIntersection:y,clipShadows:f}=h,m=e.get(h);if(!s||x===null||x.length===0||r&&!f)if(r)d(null);else c();else{let P=r?0:i,S=P*4,T=m.clippingState||null;l.value=T,T=d(x,u,S,g);for(let N=0;N!==S;++N)T[N]=n[N];m.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=P}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function d(h,u,g,x){let y=h!==null?h.length:0,f=null;if(y!==0){if(f=l.value,x!==!0||f===null){let m=g+y*4,P=u.matrixWorldInverse;if(o.getNormalMatrix(P),f===null||f.length<m)f=new Float32Array(m);for(let S=0,T=g;S!==y;++S,T+=4)a.copy(h[S]).applyMatrix4(P,o),a.normal.toArray(f,T),f[T+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,f}}function j0(e){let t=new WeakMap;function n(a,o){if(o===Ds)a.mapping=Ls;else if(o===to)a.mapping=Wi;return a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ds||o===to)if(t.has(a)){let l=t.get(a).texture;return n(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Bc(l.height);return c.fromEquirectangularTexture(e,a),t.set(a,c),a.addEventListener("dispose",s),n(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);if(l!==void 0)t.delete(o),l.dispose()}function r(){t=new WeakMap}return{get:i,dispose:r}}var Gs=4,Fu=[0.125,0.215,0.35,0.446,0.526,0.582],es=20,nd=new _o,Ou=new at,id=null,sd=0,rd=0,ad=!1,Qi=(1+Math.sqrt(5))/2,Hs=1/Qi,Bu=[new F(-Qi,Hs,0),new F(Qi,Hs,0),new F(-Hs,0,Qi),new F(Hs,0,Qi),new F(0,Qi,-Hs),new F(0,Qi,Hs),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Q0=new F;class Hr{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=Q0}=s;id=this._renderer.getRenderTarget(),sd=this._renderer.getActiveCubeFace(),rd=this._renderer.getActiveMipmapLevel(),ad=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let o=this._allocateTargets();if(o.depthBuffer=!0,this._sceneToCubeUV(e,n,i,o,a),t>0)this._blur(o,0,0,t);return this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Gu(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Hu(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(id,sd,rd),this._renderer.xr.enabled=ad,e.scissorTest=!1,Mo(e,0,0,e.width,e.height)}_fromTexture(e,t){if(e.mapping===Ls||e.mapping===Wi)this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);id=this._renderer.getRenderTarget(),sd=this._renderer.getActiveCubeFace(),rd=this._renderer.getActiveMipmapLevel(),ad=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Vi,minFilter:Vi,generateMipmaps:!1,type:Er,format:Gn,colorSpace:Ar,depthBuffer:!1},i=zu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=zu(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ey(s)),this._blurMaterial=ty(s,e,t)}return i}_compileMaterial(e){let t=new Fe(this._lodPlanes[0],e);this._renderer.compile(t,nd)}_sceneToCubeUV(e,t,n,i,s){let o=new sn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,{autoClear:h,toneMapping:u}=d;if(d.getClearColor(Ou),d.toneMapping=ii,d.autoClear=!1,d.state.buffers.depth.getReversed())d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null);let x=new Rt({name:"PMREM.Background",side:Tn,depthWrite:!1,depthTest:!1}),y=new Fe(new ri,x),f=!1,m=e.background;if(m){if(m.isColor)x.color.copy(m),e.background=null,f=!0}else x.color.copy(Ou),f=!0;for(let P=0;P<6;P++){let S=P%3;if(S===0)o.up.set(0,l[P],0),o.position.set(s.x,s.y,s.z),o.lookAt(s.x+c[P],s.y,s.z);else if(S===1)o.up.set(0,0,l[P]),o.position.set(s.x,s.y,s.z),o.lookAt(s.x,s.y+c[P],s.z);else o.up.set(0,l[P],0),o.position.set(s.x,s.y,s.z),o.lookAt(s.x,s.y,s.z+c[P]);let T=this._cubeSize;if(Mo(i,S*T,P>2?T:0,T,T),d.setRenderTarget(i),f)d.render(y,o);d.render(e,o)}y.geometry.dispose(),y.material.dispose(),d.toneMapping=u,d.autoClear=h,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Ls||e.mapping===Wi;if(i){if(this._cubemapMaterial===null)this._cubemapMaterial=Gu();this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=Hu();let s=i?this._cubemapMaterial:this._equirectMaterial,r=new Fe(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let o=this._cubeSize;Mo(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(r,nd)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Bu[(i-s-1)%Bu.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,i,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",s),this._halfBlur(r,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,r,a){let o=this._renderer,l=this._blurMaterial;if(r!=="latitudinal"&&r!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let c=3,d=new Fe(this._lodPlanes[i],l),h=l.uniforms,u=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*es-1),x=s/g,y=isFinite(s)?1+Math.floor(c*x):es;if(y>es)console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${es}`);let f=[],m=0;for(let C=0;C<es;++C){let D=C/x,G=Math.exp(-D*D/2);if(f.push(G),C===0)m+=G;else if(C<y)m+=2*G}for(let C=0;C<f.length;C++)f[C]=f[C]/m;if(h.envMap.value=e.texture,h.samples.value=y,h.weights.value=f,h.latitudinal.value=r==="latitudinal",a)h.poleAxis.value=a;let{_lodMax:P}=this;h.dTheta.value=g,h.mipInt.value=P-n;let S=this._sizeLods[i],T=3*S*(i>P-Gs?i-P+Gs:0),N=4*(this._cubeSize-S);Mo(t,T,N,3*S,2*S),o.setRenderTarget(t),o.render(d,nd)}}function ey(e){let t=[],n=[],i=[],s=e,r=e-Gs+1+Fu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);n.push(o);let l=1/o;if(a>e-Gs)l=Fu[a-e+Gs-1];else if(a===0)l=0;i.push(l);let c=1/(o-2),d=-c,h=1+c,u=[d,d,h,d,h,h,d,d,h,h,d,h],g=6,x=6,y=3,f=2,m=1,P=new Float32Array(y*x*g),S=new Float32Array(f*x*g),T=new Float32Array(m*x*g);for(let C=0;C<g;C++){let D=C%3*2/3-1,G=C>2?0:-1,w=[D,G,0,D+0.6666666666666666,G,0,D+0.6666666666666666,G+1,0,D,G,0,D+0.6666666666666666,G+1,0,D,G+1,0];P.set(w,y*x*C),S.set(u,f*x*C);let M=[C,C,C,C,C,C];T.set(M,m*x*C)}let N=new fn;if(N.setAttribute("position",new _n(P,y)),N.setAttribute("uv",new _n(S,f)),N.setAttribute("faceIndex",new _n(T,m)),t.push(N),s>Gs)s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function zu(e,t,n){let i=new si(e,t,n);return i.texture.mapping=Sr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Mo(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function ty(e,t,n){let i=new Float32Array(es),s=new F(0,1,0);return new Wn({name:"SphericalGaussianBlur",defines:{n:es,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:cd(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Hu(){return new Wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cd(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Gu(){return new Wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function cd(){return`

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
	`}function ny(e){let t=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ds||l===to,d=l===Ls||l===Wi;if(c||d){let h=t.get(o),u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u){if(n===null)n=new Hr(e);return h=c?n.fromEquirectangular(o,h):n.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture}else if(h!==void 0)return h.texture;else{let g=o.image;if(c&&g&&g.height>0||d&&g&&s(g)){if(n===null)n=new Hr(e);return h=c?n.fromEquirectangular(o):n.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",r),h.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let d=0;d<c;d++)if(o[d]!==void 0)l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);if(c!==void 0)t.delete(l),c.dispose()}function a(){if(t=new WeakMap,n!==null)n.dispose(),n=null}return{get:i,dispose:a}}function iy(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Rs("THREE.WebGLRenderer: "+i+" extension not supported.");return s}}}function sy(e,t,n,i){let s={},r=new WeakMap;function a(h){let u=h.target;if(u.index!==null)t.remove(u.index);for(let x in u.attributes)t.remove(u.attributes[x]);u.removeEventListener("dispose",a),delete s[u.id];let g=r.get(u);if(g)t.remove(g),r.delete(u);if(i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0)delete u._maxInstanceCount;n.memory.geometries--}function o(h,u){if(s[u.id]===!0)return u;return u.addEventListener("dispose",a),s[u.id]=!0,n.memory.geometries++,u}function l(h){let u=h.attributes;for(let g in u)t.update(u[g],e.ARRAY_BUFFER)}function c(h){let u=[],g=h.index,x=h.attributes.position,y=0;if(g!==null){let P=g.array;y=g.version;for(let S=0,T=P.length;S<T;S+=3){let N=P[S+0],C=P[S+1],D=P[S+2];u.push(N,C,C,D,D,N)}}else if(x!==void 0){let P=x.array;y=x.version;for(let S=0,T=P.length/3-1;S<T;S+=3){let N=S+0,C=S+1,D=S+2;u.push(N,C,C,D,D,N)}}else return;let f=new((Dc(u))?ho:co)(u,1);f.version=y;let m=r.get(h);if(m)t.remove(m);r.set(h,f)}function d(h){let u=r.get(h);if(u){let g=h.index;if(g!==null){if(u.version<g.version)c(h)}}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:d}}function ry(e,t,n){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,g){e.drawElements(i,g,r,u*a),n.update(g,i,1)}function c(u,g,x){if(x===0)return;e.drawElementsInstanced(i,g,r,u*a,x),n.update(g,i,x)}function d(u,g,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,r,u,0,x);let f=0;for(let m=0;m<x;m++)f+=g[m];n.update(f,i,1)}function h(u,g,x,y){if(x===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<u.length;m++)c(u[m]/a,g[m],y[m]);else{f.multiDrawElementsInstancedWEBGL(i,g,0,r,u,0,y,0,x);let m=0;for(let P=0;P<x;P++)m+=g[P]*y[P];n.update(m,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function ay(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function oy(e,t,n){let i=new WeakMap,s=new _t;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0,u=i.get(o);if(u===void 0||u.count!==h){let w=function(){D.dispose(),i.delete(o),o.removeEventListener("dispose",w)};if(u!==void 0)u.texture.dispose();let g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],P=o.morphAttributes.color||[],S=0;if(g===!0)S=1;if(x===!0)S=2;if(y===!0)S=3;let T=o.attributes.position.count*S,N=1;if(T>t.maxTextureSize)N=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize;let C=new Float32Array(T*N*4*h),D=new lo(C,T,N,h);D.type=Mi,D.needsUpdate=!0;let G=S*4;for(let M=0;M<h;M++){let R=f[M],W=m[M],H=P[M],V=T*N*4*M;for(let ne=0;ne<R.count;ne++){let Z=ne*G;if(g===!0)s.fromBufferAttribute(R,ne),C[V+Z+0]=s.x,C[V+Z+1]=s.y,C[V+Z+2]=s.z,C[V+Z+3]=0;if(x===!0)s.fromBufferAttribute(W,ne),C[V+Z+4]=s.x,C[V+Z+5]=s.y,C[V+Z+6]=s.z,C[V+Z+7]=0;if(y===!0)s.fromBufferAttribute(H,ne),C[V+Z+8]=s.x,C[V+Z+9]=s.y,C[V+Z+10]=s.z,C[V+Z+11]=H.itemSize===4?s.w:1}}u={count:h,texture:D,size:new ot(T,N)},i.set(o,u),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let g=0;for(let y=0;y<c.length;y++)g+=c[y];let x=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(e,"morphTargetBaseInfluence",x),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function ly(e,t,n,i){let s=new WeakMap;function r(l){let c=i.render.frame,d=l.geometry,h=t.get(l,d);if(s.get(h)!==c)t.update(h),s.set(h,c);if(l.isInstancedMesh){if(l.hasEventListener("dispose",o)===!1)l.addEventListener("dispose",o);if(s.get(l)!==c){if(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null)n.update(l.instanceColor,e.ARRAY_BUFFER);s.set(l,c)}}if(l.isSkinnedMesh){let u=l.skeleton;if(s.get(u)!==c)u.update(),s.set(u,c)}return h}function a(){s=new WeakMap}function o(l){let c=l.target;if(c.removeEventListener("dispose",o),n.remove(c.instanceMatrix),c.instanceColor!==null)n.remove(c.instanceColor)}return{update:r,dispose:a}}var op=new rn,Wu=new go(1,1),lp=new lo,cp=new kc,dp=new po,Vu=[],$u=[],Xu=new Float32Array(16),qu=new Float32Array(9),Yu=new Float32Array(4);function Ws(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Vu[s];if(r===void 0)r=new Float32Array(s),Vu[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function Gt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Wt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Eo(e,t){let n=$u[t];if(n===void 0)n=new Int32Array(t),$u[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function cy(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function dy(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Gt(n,t))return;e.uniform2fv(this.addr,t),Wt(n,t)}}function hy(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Gt(n,t))return;e.uniform3fv(this.addr,t),Wt(n,t)}}function uy(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Gt(n,t))return;e.uniform4fv(this.addr,t),Wt(n,t)}}function py(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Gt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Wt(n,t)}else{if(Gt(n,i))return;Yu.set(i),e.uniformMatrix2fv(this.addr,!1,Yu),Wt(n,i)}}function fy(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Gt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Wt(n,t)}else{if(Gt(n,i))return;qu.set(i),e.uniformMatrix3fv(this.addr,!1,qu),Wt(n,i)}}function my(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Gt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Wt(n,t)}else{if(Gt(n,i))return;Xu.set(i),e.uniformMatrix4fv(this.addr,!1,Xu),Wt(n,i)}}function gy(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function yy(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Gt(n,t))return;e.uniform2iv(this.addr,t),Wt(n,t)}}function vy(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Gt(n,t))return;e.uniform3iv(this.addr,t),Wt(n,t)}}function _y(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Gt(n,t))return;e.uniform4iv(this.addr,t),Wt(n,t)}}function xy(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function by(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Gt(n,t))return;e.uniform2uiv(this.addr,t),Wt(n,t)}}function Sy(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Gt(n,t))return;e.uniform3uiv(this.addr,t),Wt(n,t)}}function My(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Gt(n,t))return;e.uniform4uiv(this.addr,t),Wt(n,t)}}function wy(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)Wu.compareFunction=Pc,r=Wu;else r=op;n.setTexture2D(t||r,s)}function Ey(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||cp,s)}function Ty(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTextureCube(t||dp,s)}function Ay(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||lp,s)}function Cy(e){switch(e){case 5126:return cy;case 35664:return dy;case 35665:return hy;case 35666:return uy;case 35674:return py;case 35675:return fy;case 35676:return my;case 5124:case 35670:return gy;case 35667:case 35671:return yy;case 35668:case 35672:return vy;case 35669:case 35673:return _y;case 5125:return xy;case 36294:return by;case 36295:return Sy;case 36296:return My;case 35678:case 36198:case 36298:case 36306:case 35682:return wy;case 35679:case 36299:case 36307:return Ey;case 35680:case 36300:case 36308:case 36293:return Ty;case 36289:case 36303:case 36311:case 36292:return Ay}}function Ry(e,t){e.uniform1fv(this.addr,t)}function Py(e,t){let n=Ws(t,this.size,2);e.uniform2fv(this.addr,n)}function Iy(e,t){let n=Ws(t,this.size,3);e.uniform3fv(this.addr,n)}function Ly(e,t){let n=Ws(t,this.size,4);e.uniform4fv(this.addr,n)}function Dy(e,t){let n=Ws(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Ny(e,t){let n=Ws(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Uy(e,t){let n=Ws(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ky(e,t){e.uniform1iv(this.addr,t)}function Fy(e,t){e.uniform2iv(this.addr,t)}function Oy(e,t){e.uniform3iv(this.addr,t)}function By(e,t){e.uniform4iv(this.addr,t)}function zy(e,t){e.uniform1uiv(this.addr,t)}function Hy(e,t){e.uniform2uiv(this.addr,t)}function Gy(e,t){e.uniform3uiv(this.addr,t)}function Wy(e,t){e.uniform4uiv(this.addr,t)}function Vy(e,t,n){let i=this.cache,s=t.length,r=Eo(n,s);if(!Gt(i,r))e.uniform1iv(this.addr,r),Wt(i,r);for(let a=0;a!==s;++a)n.setTexture2D(t[a]||op,r[a])}function $y(e,t,n){let i=this.cache,s=t.length,r=Eo(n,s);if(!Gt(i,r))e.uniform1iv(this.addr,r),Wt(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||cp,r[a])}function Xy(e,t,n){let i=this.cache,s=t.length,r=Eo(n,s);if(!Gt(i,r))e.uniform1iv(this.addr,r),Wt(i,r);for(let a=0;a!==s;++a)n.setTextureCube(t[a]||dp,r[a])}function qy(e,t,n){let i=this.cache,s=t.length,r=Eo(n,s);if(!Gt(i,r))e.uniform1iv(this.addr,r),Wt(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||lp,r[a])}function Yy(e){switch(e){case 5126:return Ry;case 35664:return Py;case 35665:return Iy;case 35666:return Ly;case 35674:return Dy;case 35675:return Ny;case 35676:return Uy;case 5124:case 35670:return ky;case 35667:case 35671:return Fy;case 35668:case 35672:return Oy;case 35669:case 35673:return By;case 5125:return zy;case 36294:return Hy;case 36295:return Gy;case 36296:return Wy;case 35678:case 36198:case 36298:case 36306:case 35682:return Vy;case 35679:case 36299:case 36307:return $y;case 35680:case 36300:case 36308:case 36293:return Xy;case 36289:case 36303:case 36311:case 36292:return qy}}class hp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Cy(t.type)}}class up{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yy(t.type)}}class pp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var od=/(\w+)(\])?(\[|\.)?/g;function Zu(e,t){e.seq.push(t),e.map[t.id]=t}function Zy(e,t,n){let i=e.name,s=i.length;od.lastIndex=0;while(!0){let r=od.exec(i),a=od.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){Zu(n,c===void 0?new hp(o,e,t):new up(o,e,t));break}else{let h=n.map[o];if(h===void 0)h=new pp(o),Zu(n,h);n=h}}}class zr{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),r=e.getUniformLocation(t,s.name);Zy(s,r,this)}}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function Ju(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Jy=37297,Ky=0;function jy(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var Ku=new et;function Qy(e){ht._getMatrix(Ku,ht.workingColorSpace,e);let t=`mat3( ${Ku.elements.map((n)=>n.toFixed(4))} )`;switch(ht.getTransfer(e)){case Rc:return[t,"LinearTransferOETF"];case Et:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function ju(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+jy(e.getShaderSource(t),o)}else return r}function ev(e,t){let n=Qy(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function tv(e,t){let n;switch(t){case tu:n="Linear";break;case nu:n="Reinhard";break;case iu:n="Cineon";break;case eo:n="ACESFilmic";break;case ru:n="AgX";break;case au:n="Neutral";break;case su:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var wo=new F;function nv(){ht.getLuminanceCoefficients(wo);let e=wo.x.toFixed(4),t=wo.y.toFixed(4),n=wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function iv(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Br).join(`
`)}function sv(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function rv(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Br(e){return e!==""}function Qu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ep(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var av=/^[ \t]*#include +<([\w\d./]+)>/gm;function ld(e){return e.replace(av,lv)}var ov=new Map;function lv(e,t){let n=nt[t];if(n===void 0){let i=ov.get(t);if(i!==void 0)n=nt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw Error("Can not resolve #include <"+t+">")}return ld(n)}var cv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tp(e){return e.replace(cv,dv)}function dv(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function np(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}function hv(e){let t="SHADOWMAP_TYPE_BASIC";if(e.shadowMapType===$l)t="SHADOWMAP_TYPE_PCF";else if(e.shadowMapType===Ih)t="SHADOWMAP_TYPE_PCF_SOFT";else if(e.shadowMapType===Hn)t="SHADOWMAP_TYPE_VSM";return t}function uv(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Ls:case Wi:t="ENVMAP_TYPE_CUBE";break;case Sr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function pv(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case Wi:t="ENVMAP_MODE_REFRACTION";break}return t}function fv(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case jh:t="ENVMAP_BLENDING_MULTIPLY";break;case Qh:t="ENVMAP_BLENDING_MIX";break;case eu:t="ENVMAP_BLENDING_ADD";break}return t}function mv(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function gv(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=hv(n),c=uv(n),d=pv(n),h=fv(n),u=mv(n),g=iv(n),x=sv(r),y=s.createProgram(),f,m,P=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(Br).join(`
`),f.length>0)f+=`
`;if(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(Br).join(`
`),m.length>0)m+=`
`}else f=[np(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Br).join(`
`),m=[np(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+d:"",n.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ii?"#define TONE_MAPPING":"",n.toneMapping!==ii?nt.tonemapping_pars_fragment:"",n.toneMapping!==ii?tv("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,ev("linearToOutputTexel",n.outputColorSpace),nv(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Br).join(`
`);if(a=ld(a),a=Qu(a,n),a=ep(a,n),o=ld(o),o=Qu(o,n),o=ep(o,n),a=tp(a),o=tp(o),n.isRawShaderMaterial!==!0)P=`#version 300 es
`,f=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",n.glslVersion===Ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m;let S=P+f+a,T=P+m+o,N=Ju(s,s.VERTEX_SHADER,S),C=Ju(s,s.FRAGMENT_SHADER,T);if(s.attachShader(y,N),s.attachShader(y,C),n.index0AttributeName!==void 0)s.bindAttribLocation(y,0,n.index0AttributeName);else if(n.morphTargets===!0)s.bindAttribLocation(y,0,"position");s.linkProgram(y);function D(R){if(e.debug.checkShaderErrors){let W=s.getProgramInfoLog(y)||"",H=s.getShaderInfoLog(N)||"",V=s.getShaderInfoLog(C)||"",ne=W.trim(),Z=H.trim(),re=V.trim(),q=!0,me=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(q=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,y,N,C);else{let xe=ju(s,N,"vertex"),Ve=ju(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+ne+`
`+xe+`
`+Ve)}else if(ne!=="")console.warn("THREE.WebGLProgram: Program Info Log:",ne);else if(Z===""||re==="")me=!1;if(me)R.diagnostics={runnable:q,programLog:ne,vertexShader:{log:Z,prefix:f},fragmentShader:{log:re,prefix:m}}}s.deleteShader(N),s.deleteShader(C),G=new zr(s,y),w=rv(s,y)}let G;this.getUniforms=function(){if(G===void 0)D(this);return G};let w;this.getAttributes=function(){if(w===void 0)D(this);return w};let M=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(M===!1)M=s.getProgramParameter(y,Jy);return M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Ky++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=N,this.fragmentShader=C,this}var yv=0;class fp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let{vertexShader:t,fragmentShader:n}=e,i=this._getShaderStage(t),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);if(r.has(i)===!1)r.add(i),i.usedTimes++;if(r.has(s)===!1)r.add(s),s.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new mp(e),t.set(e,n);return n}}class mp{constructor(e){this.id=yv++,this.code=e,this.usedTimes=0}}function vv(e,t,n,i,s,r,a){let o=new Ir,l=new fp,c=new Set,d=[],{logarithmicDepthBuffer:h,vertexTextures:u,precision:g}=s,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){if(c.add(w),w===0)return"uv";return`uv${w}`}function f(w,M,R,W,H){let V=W.fog,ne=H.geometry,Z=w.isMeshStandardMaterial?W.environment:null,re=(w.isMeshStandardMaterial?n:t).get(w.envMap||Z),q=!!re&&re.mapping===Sr?re.image.height:null,me=x[w.type];if(w.precision!==null){if(g=s.getMaxPrecision(w.precision),g!==w.precision)console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",g,"instead.")}let xe=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Ve=xe!==void 0?xe.length:0,st=0;if(ne.morphAttributes.position!==void 0)st=1;if(ne.morphAttributes.normal!==void 0)st=2;if(ne.morphAttributes.color!==void 0)st=3;let Lt,lt,j,ue;if(me){let ft=Vn[me];Lt=ft.vertexShader,lt=ft.fragmentShader}else Lt=w.vertexShader,lt=w.fragmentShader,l.update(w),j=l.getVertexShaderID(w),ue=l.getFragmentShaderID(w);let he=e.getRenderTarget(),Le=e.state.buffers.depth.getReversed(),qe=H.isInstancedMesh===!0,Ye=H.isBatchedMesh===!0,Nt=!!w.map,A=!!w.matcap,Mt=!!re,Je=!!w.aoMap,ze=!!w.lightMap,Ce=!!w.bumpMap,bt=!!w.normalMap,Ie=!!w.displacementMap,Oe=!!w.emissiveMap,Ft=!!w.metalnessMap,Ut=!!w.roughnessMap,Pt=w.anisotropy>0,E=w.clearcoat>0,v=w.dispersion>0,O=w.iridescence>0,J=w.sheen>0,ie=w.transmission>0,Y=Pt&&!!w.anisotropyMap,Ee=E&&!!w.clearcoatMap,ce=E&&!!w.clearcoatNormalMap,Re=E&&!!w.clearcoatRoughnessMap,We=O&&!!w.iridescenceMap,oe=O&&!!w.iridescenceThicknessMap,ve=J&&!!w.sheenColorMap,Pe=J&&!!w.sheenRoughnessMap,De=!!w.specularMap,_e=!!w.specularColorMap,Ke=!!w.specularIntensityMap,I=ie&&!!w.transmissionMap,fe=ie&&!!w.thicknessMap,de=!!w.gradientMap,be=!!w.alphaMap,se=w.alphaTest>0,Q=!!w.alphaHash,Te=!!w.extensions,Xe=ii;if(w.toneMapped){if(he===null||he.isXRRenderTarget===!0)Xe=e.toneMapping}let rt={shaderID:me,shaderType:w.type,shaderName:w.name,vertexShader:Lt,fragmentShader:lt,defines:w.defines,customVertexShaderID:j,customFragmentShaderID:ue,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:g,batching:Ye,batchingColor:Ye&&H._colorsTexture!==null,instancing:qe,instancingColor:qe&&H.instanceColor!==null,instancingMorph:qe&&H.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:he===null?e.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Ar,alphaToCoverage:!!w.alphaToCoverage,map:Nt,matcap:A,envMap:Mt,envMapMode:Mt&&re.mapping,envMapCubeUVHeight:q,aoMap:Je,lightMap:ze,bumpMap:Ce,normalMap:bt,displacementMap:u&&Ie,emissiveMap:Oe,normalMapObjectSpace:bt&&w.normalMapType===bu,normalMapTangentSpace:bt&&w.normalMapType===xu,metalnessMap:Ft,roughnessMap:Ut,anisotropy:Pt,anisotropyMap:Y,clearcoat:E,clearcoatMap:Ee,clearcoatNormalMap:ce,clearcoatRoughnessMap:Re,dispersion:v,iridescence:O,iridescenceMap:We,iridescenceThicknessMap:oe,sheen:J,sheenColorMap:ve,sheenRoughnessMap:Pe,specularMap:De,specularColorMap:_e,specularIntensityMap:Ke,transmission:ie,transmissionMap:I,thicknessMap:fe,gradientMap:de,opaque:w.transparent===!1&&w.blending===xr&&w.alphaToCoverage===!1,alphaMap:be,alphaTest:se,alphaHash:Q,combine:w.combine,mapUv:Nt&&y(w.map.channel),aoMapUv:Je&&y(w.aoMap.channel),lightMapUv:ze&&y(w.lightMap.channel),bumpMapUv:Ce&&y(w.bumpMap.channel),normalMapUv:bt&&y(w.normalMap.channel),displacementMapUv:Ie&&y(w.displacementMap.channel),emissiveMapUv:Oe&&y(w.emissiveMap.channel),metalnessMapUv:Ft&&y(w.metalnessMap.channel),roughnessMapUv:Ut&&y(w.roughnessMap.channel),anisotropyMapUv:Y&&y(w.anisotropyMap.channel),clearcoatMapUv:Ee&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:ce&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&y(w.clearcoatRoughnessMap.channel),iridescenceMapUv:We&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&y(w.sheenRoughnessMap.channel),specularMapUv:De&&y(w.specularMap.channel),specularColorMapUv:_e&&y(w.specularColorMap.channel),specularIntensityMapUv:Ke&&y(w.specularIntensityMap.channel),transmissionMapUv:I&&y(w.transmissionMap.channel),thicknessMapUv:fe&&y(w.thicknessMap.channel),alphaMapUv:be&&y(w.alphaMap.channel),vertexTangents:!!ne.attributes.tangent&&(bt||Pt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!ne.attributes.uv&&(Nt||be),fog:!!V,useFog:w.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Le,skinning:H.isSkinnedMesh===!0,morphTargets:ne.morphAttributes.position!==void 0,morphNormals:ne.morphAttributes.normal!==void 0,morphColors:ne.morphAttributes.color!==void 0,morphTargetsCount:Ve,morphTextureStride:st,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:Xe,decodeVideoTexture:Nt&&w.map.isVideoTexture===!0&&ht.getTransfer(w.map.colorSpace)===Et,decodeVideoTextureEmissive:Oe&&w.emissiveMap.isVideoTexture===!0&&ht.getTransfer(w.emissiveMap.colorSpace)===Et,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===xn,flipSided:w.side===Tn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Te&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&w.extensions.multiDraw===!0||Ye)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return rt.vertexUv1s=c.has(1),rt.vertexUv2s=c.has(2),rt.vertexUv3s=c.has(3),c.clear(),rt}function m(w){let M=[];if(w.shaderID)M.push(w.shaderID);else M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID);if(w.defines!==void 0)for(let R in w.defines)M.push(R),M.push(w.defines[R]);if(w.isRawShaderMaterial===!1)P(M,w),S(M,w),M.push(e.outputColorSpace);return M.push(w.customProgramCacheKey),M.join()}function P(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function S(w,M){if(o.disableAll(),M.supportsVertexTextures)o.enable(0);if(M.instancing)o.enable(1);if(M.instancingColor)o.enable(2);if(M.instancingMorph)o.enable(3);if(M.matcap)o.enable(4);if(M.envMap)o.enable(5);if(M.normalMapObjectSpace)o.enable(6);if(M.normalMapTangentSpace)o.enable(7);if(M.clearcoat)o.enable(8);if(M.iridescence)o.enable(9);if(M.alphaTest)o.enable(10);if(M.vertexColors)o.enable(11);if(M.vertexAlphas)o.enable(12);if(M.vertexUv1s)o.enable(13);if(M.vertexUv2s)o.enable(14);if(M.vertexUv3s)o.enable(15);if(M.vertexTangents)o.enable(16);if(M.anisotropy)o.enable(17);if(M.alphaHash)o.enable(18);if(M.batching)o.enable(19);if(M.dispersion)o.enable(20);if(M.batchingColor)o.enable(21);if(M.gradientMap)o.enable(22);if(w.push(o.mask),o.disableAll(),M.fog)o.enable(0);if(M.useFog)o.enable(1);if(M.flatShading)o.enable(2);if(M.logarithmicDepthBuffer)o.enable(3);if(M.reversedDepthBuffer)o.enable(4);if(M.skinning)o.enable(5);if(M.morphTargets)o.enable(6);if(M.morphNormals)o.enable(7);if(M.morphColors)o.enable(8);if(M.premultipliedAlpha)o.enable(9);if(M.shadowMapEnabled)o.enable(10);if(M.doubleSided)o.enable(11);if(M.flipSided)o.enable(12);if(M.useDepthPacking)o.enable(13);if(M.dithering)o.enable(14);if(M.transmission)o.enable(15);if(M.sheen)o.enable(16);if(M.opaque)o.enable(17);if(M.pointsUvs)o.enable(18);if(M.decodeVideoTexture)o.enable(19);if(M.decodeVideoTextureEmissive)o.enable(20);if(M.alphaToCoverage)o.enable(21);w.push(o.mask)}function T(w){let M=x[w.type],R;if(M){let W=Vn[M];R=Lu.clone(W.uniforms)}else R=w.uniforms;return R}function N(w,M){let R;for(let W=0,H=d.length;W<H;W++){let V=d[W];if(V.cacheKey===M){R=V,++R.usedTimes;break}}if(R===void 0)R=new gv(e,M,w,r),d.push(R);return R}function C(w){if(--w.usedTimes===0){let M=d.indexOf(w);d[M]=d[d.length-1],d.pop(),w.destroy()}}function D(w){l.remove(w)}function G(){l.dispose()}return{getParameters:f,getProgramCacheKey:m,getUniforms:T,acquireProgram:N,releaseProgram:C,releaseShaderCache:D,programs:d,dispose:G}}function _v(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function xv(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function ip(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function sp(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(h,u,g,x,y,f){let m=e[t];if(m===void 0)m={id:h.id,object:h,geometry:u,material:g,groupOrder:x,renderOrder:h.renderOrder,z:y,group:f},e[t]=m;else m.id=h.id,m.object=h,m.geometry=u,m.material=g,m.groupOrder=x,m.renderOrder=h.renderOrder,m.z=y,m.group=f;return t++,m}function o(h,u,g,x,y,f){let m=a(h,u,g,x,y,f);if(g.transmission>0)i.push(m);else if(g.transparent===!0)s.push(m);else n.push(m)}function l(h,u,g,x,y,f){let m=a(h,u,g,x,y,f);if(g.transmission>0)i.unshift(m);else if(g.transparent===!0)s.unshift(m);else n.unshift(m)}function c(h,u){if(n.length>1)n.sort(h||xv);if(i.length>1)i.sort(u||ip);if(s.length>1)s.sort(u||ip)}function d(){for(let h=t,u=e.length;h<u;h++){let g=e[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:d,sort:c}}function bv(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new sp,e.set(i,[a]);else if(s>=r.length)a=new sp,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function Sv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new F,color:new at};break;case"SpotLight":n={position:new F,direction:new F,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new F,color:new at,distance:0,decay:0};break;case"HemisphereLight":n={direction:new F,skyColor:new at,groundColor:new at};break;case"RectAreaLight":n={color:new at,position:new F,halfWidth:new F,halfHeight:new F};break}return e[t.id]=n,n}}}function Mv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var wv=0;function Ev(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Tv(e){let t=new Sv,n=Mv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let s=new F,r=new Ct,a=new Ct;function o(c){let d=0,h=0,u=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let g=0,x=0,y=0,f=0,m=0,P=0,S=0,T=0,N=0,C=0,D=0;c.sort(Ev);for(let w=0,M=c.length;w<M;w++){let R=c[w],{color:W,intensity:H,distance:V}=R,ne=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)d+=W.r*H,h+=W.g*H,u+=W.b*H;else if(R.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(R.sh.coefficients[Z],H);D++}else if(R.isDirectionalLight){let Z=t.get(R);if(Z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let re=R.shadow,q=n.get(R);q.shadowIntensity=re.intensity,q.shadowBias=re.bias,q.shadowNormalBias=re.normalBias,q.shadowRadius=re.radius,q.shadowMapSize=re.mapSize,i.directionalShadow[g]=q,i.directionalShadowMap[g]=ne,i.directionalShadowMatrix[g]=R.shadow.matrix,P++}i.directional[g]=Z,g++}else if(R.isSpotLight){let Z=t.get(R);Z.position.setFromMatrixPosition(R.matrixWorld),Z.color.copy(W).multiplyScalar(H),Z.distance=V,Z.coneCos=Math.cos(R.angle),Z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),Z.decay=R.decay,i.spot[y]=Z;let re=R.shadow;if(R.map){if(i.spotLightMap[N]=R.map,N++,re.updateMatrices(R),R.castShadow)C++}if(i.spotLightMatrix[y]=re.matrix,R.castShadow){let q=n.get(R);q.shadowIntensity=re.intensity,q.shadowBias=re.bias,q.shadowNormalBias=re.normalBias,q.shadowRadius=re.radius,q.shadowMapSize=re.mapSize,i.spotShadow[y]=q,i.spotShadowMap[y]=ne,T++}y++}else if(R.isRectAreaLight){let Z=t.get(R);Z.color.copy(W).multiplyScalar(H),Z.halfWidth.set(R.width*0.5,0,0),Z.halfHeight.set(0,R.height*0.5,0),i.rectArea[f]=Z,f++}else if(R.isPointLight){let Z=t.get(R);if(Z.color.copy(R.color).multiplyScalar(R.intensity),Z.distance=R.distance,Z.decay=R.decay,R.castShadow){let re=R.shadow,q=n.get(R);q.shadowIntensity=re.intensity,q.shadowBias=re.bias,q.shadowNormalBias=re.normalBias,q.shadowRadius=re.radius,q.shadowMapSize=re.mapSize,q.shadowCameraNear=re.camera.near,q.shadowCameraFar=re.camera.far,i.pointShadow[x]=q,i.pointShadowMap[x]=ne,i.pointShadowMatrix[x]=R.shadow.matrix,S++}i.point[x]=Z,x++}else if(R.isHemisphereLight){let Z=t.get(R);Z.skyColor.copy(R.color).multiplyScalar(H),Z.groundColor.copy(R.groundColor).multiplyScalar(H),i.hemi[m]=Z,m++}}if(f>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2;else i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2;i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=u;let G=i.hash;if(G.directionalLength!==g||G.pointLength!==x||G.spotLength!==y||G.rectAreaLength!==f||G.hemiLength!==m||G.numDirectionalShadows!==P||G.numPointShadows!==S||G.numSpotShadows!==T||G.numSpotMaps!==N||G.numLightProbes!==D)i.directional.length=g,i.spot.length=y,i.rectArea.length=f,i.point.length=x,i.hemi.length=m,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=P,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=T+N-C,i.spotLightMap.length=N,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=D,G.directionalLength=g,G.pointLength=x,G.spotLength=y,G.rectAreaLength=f,G.hemiLength=m,G.numDirectionalShadows=P,G.numPointShadows=S,G.numSpotShadows=T,G.numSpotMaps=N,G.numLightProbes=D,i.version=wv++}function l(c,d){let h=0,u=0,g=0,x=0,y=0,f=d.matrixWorldInverse;for(let m=0,P=c.length;m<P;m++){let S=c[m];if(S.isDirectionalLight){let T=i.directional[h];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),h++}else if(S.isSpotLight){let T=i.spot[g];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),g++}else if(S.isRectAreaLight){let T=i.rectArea[x];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(f),a.identity(),r.copy(S.matrixWorld),r.premultiply(f),a.extractRotation(r),T.halfWidth.set(S.width*0.5,0,0),T.halfHeight.set(0,S.height*0.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let T=i.point[u];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(f),u++}else if(S.isHemisphereLight){let T=i.hemi[y];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(f),y++}}}return{setup:o,setupView:l,state:i}}function rp(e){let t=new Tv(e),n=[],i=[];function s(d){c.camera=d,n.length=0,i.length=0}function r(d){n.push(d)}function a(d){i.push(d)}function o(){t.setup(n)}function l(d){t.setupView(n,d)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Av(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new rp(e),t.set(s,[o]);else if(r>=a.length)o=new rp(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var Cv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rv=`uniform sampler2D shadow_pass;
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
}`;function Pv(e,t,n){let i=new Nr,s=new ot,r=new ot,a=new _t,o=new zc({depthPacking:_u}),l=new Hc,c={},d=n.maxTextureSize,h={[Ps]:Tn,[Tn]:Ps,[xn]:xn},u=new Wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:Cv,fragmentShader:Rv}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let x=new fn;x.setAttribute("position",new _n(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let y=new Fe(x,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$l;let m=this.type;this.render=function(C,D,G){if(f.enabled===!1)return;if(f.autoUpdate===!1&&f.needsUpdate===!1)return;if(C.length===0)return;let w=e.getRenderTarget(),M=e.getActiveCubeFace(),R=e.getActiveMipmapLevel(),W=e.state;if(W.setBlending(bi),W.buffers.depth.getReversed()===!0)W.buffers.color.setClear(0,0,0,0);else W.buffers.color.setClear(1,1,1,1);W.buffers.depth.setTest(!0),W.setScissorTest(!1);let H=m!==Hn&&this.type===Hn,V=m===Hn&&this.type!==Hn;for(let ne=0,Z=C.length;ne<Z;ne++){let re=C[ne],q=re.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",re,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let me=q.getFrameExtents();if(s.multiply(me),r.copy(q.mapSize),s.x>d||s.y>d){if(s.x>d)r.x=Math.floor(d/me.x),s.x=r.x*me.x,q.mapSize.x=r.x;if(s.y>d)r.y=Math.floor(d/me.y),s.y=r.y*me.y,q.mapSize.y=r.y}if(q.map===null||H===!0||V===!0){let Ve=this.type!==Hn?{minFilter:Ns,magFilter:Ns}:{};if(q.map!==null)q.map.dispose();q.map=new si(s.x,s.y,Ve),q.map.texture.name=re.name+".shadowMap",q.camera.updateProjectionMatrix()}e.setRenderTarget(q.map),e.clear();let xe=q.getViewportCount();for(let Ve=0;Ve<xe;Ve++){let st=q.getViewport(Ve);a.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),W.viewport(a),q.updateMatrices(re,Ve),i=q.getFrustum(),T(D,G,q.camera,re,this.type)}if(q.isPointLightShadow!==!0&&this.type===Hn)P(q,G);q.needsUpdate=!1}m=this.type,f.needsUpdate=!1,e.setRenderTarget(w,M,R)};function P(C,D){let G=t.update(y);if(u.defines.VSM_SAMPLES!==C.blurSamples)u.defines.VSM_SAMPLES=C.blurSamples,g.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0;if(C.mapPass===null)C.mapPass=new si(s.x,s.y);u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,e.setRenderTarget(C.mapPass),e.clear(),e.renderBufferDirect(D,null,G,u,y,null),g.uniforms.shadow_pass.value=C.mapPass.texture,g.uniforms.resolution.value=C.mapSize,g.uniforms.radius.value=C.radius,e.setRenderTarget(C.map),e.clear(),e.renderBufferDirect(D,null,G,g,y,null)}function S(C,D,G,w){let M=null,R=G.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(R!==void 0)M=R;else if(M=G.isPointLight===!0?l:o,e.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let W=M.uuid,H=D.uuid,V=c[W];if(V===void 0)V={},c[W]=V;let ne=V[H];if(ne===void 0)ne=M.clone(),V[H]=ne,D.addEventListener("dispose",N);M=ne}if(M.visible=D.visible,M.wireframe=D.wireframe,w===Hn)M.side=D.shadowSide!==null?D.shadowSide:D.side;else M.side=D.shadowSide!==null?D.shadowSide:h[D.side];if(M.alphaMap=D.alphaMap,M.alphaTest=D.alphaToCoverage===!0?0.5:D.alphaTest,M.map=D.map,M.clipShadows=D.clipShadows,M.clippingPlanes=D.clippingPlanes,M.clipIntersection=D.clipIntersection,M.displacementMap=D.displacementMap,M.displacementScale=D.displacementScale,M.displacementBias=D.displacementBias,M.wireframeLinewidth=D.wireframeLinewidth,M.linewidth=D.linewidth,G.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let W=e.properties.get(M);W.light=G}return M}function T(C,D,G,w,M){if(C.visible===!1)return;if(C.layers.test(D.layers)&&(C.isMesh||C.isLine||C.isPoints)){if((C.castShadow||C.receiveShadow&&M===Hn)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,C.matrixWorld);let H=t.update(C),V=C.material;if(Array.isArray(V)){let ne=H.groups;for(let Z=0,re=ne.length;Z<re;Z++){let q=ne[Z],me=V[q.materialIndex];if(me&&me.visible){let xe=S(C,me,w,M);C.onBeforeShadow(e,C,D,G,H,xe,q),e.renderBufferDirect(G,null,H,xe,C,q),C.onAfterShadow(e,C,D,G,H,xe,q)}}}else if(V.visible){let ne=S(C,V,w,M);C.onBeforeShadow(e,C,D,G,H,ne,null),e.renderBufferDirect(G,null,H,ne,C,null),C.onAfterShadow(e,C,D,G,H,ne,null)}}}let W=C.children;for(let H=0,V=W.length;H<V;H++)T(W[H],D,G,w,M)}function N(C){C.target.removeEventListener("dispose",N);for(let G in c){let w=c[G],M=C.target.uuid;if(M in w)w[M].dispose(),delete w[M]}}}var Iv={[qa]:Ya,[Za]:ja,[Ja]:Qa,[br]:Ka,[Ya]:qa,[ja]:Za,[Qa]:Ja,[Ka]:br};function Lv(e,t){function n(){let I=!1,fe=new _t,de=null,be=new _t(0,0,0,0);return{setMask:function(se){if(de!==se&&!I)e.colorMask(se,se,se,se),de=se},setLocked:function(se){I=se},setClear:function(se,Q,Te,Xe,rt){if(rt===!0)se*=Xe,Q*=Xe,Te*=Xe;if(fe.set(se,Q,Te,Xe),be.equals(fe)===!1)e.clearColor(se,Q,Te,Xe),be.copy(fe)},reset:function(){I=!1,de=null,be.set(-1,0,0,0)}}}function i(){let I=!1,fe=!1,de=null,be=null,se=null;return{setReversed:function(Q){if(fe!==Q){let Te=t.get("EXT_clip_control");if(Q)Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT);else Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT);fe=Q;let Xe=se;se=null,this.setClear(Xe)}},getReversed:function(){return fe},setTest:function(Q){if(Q)he(e.DEPTH_TEST);else Le(e.DEPTH_TEST)},setMask:function(Q){if(de!==Q&&!I)e.depthMask(Q),de=Q},setFunc:function(Q){if(fe)Q=Iv[Q];if(be!==Q){switch(Q){case qa:e.depthFunc(e.NEVER);break;case Ya:e.depthFunc(e.ALWAYS);break;case Za:e.depthFunc(e.LESS);break;case br:e.depthFunc(e.LEQUAL);break;case Ja:e.depthFunc(e.EQUAL);break;case Ka:e.depthFunc(e.GEQUAL);break;case ja:e.depthFunc(e.GREATER);break;case Qa:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}be=Q}},setLocked:function(Q){I=Q},setClear:function(Q){if(se!==Q){if(fe)Q=1-Q;e.clearDepth(Q),se=Q}},reset:function(){I=!1,de=null,be=null,se=null,fe=!1}}}function s(){let I=!1,fe=null,de=null,be=null,se=null,Q=null,Te=null,Xe=null,rt=null;return{setTest:function(ft){if(!I)if(ft)he(e.STENCIL_TEST);else Le(e.STENCIL_TEST)},setMask:function(ft){if(fe!==ft&&!I)e.stencilMask(ft),fe=ft},setFunc:function(ft,jt,hn){if(de!==ft||be!==jt||se!==hn)e.stencilFunc(ft,jt,hn),de=ft,be=jt,se=hn},setOp:function(ft,jt,hn){if(Q!==ft||Te!==jt||Xe!==hn)e.stencilOp(ft,jt,hn),Q=ft,Te=jt,Xe=hn},setLocked:function(ft){I=ft},setClear:function(ft){if(rt!==ft)e.clearStencil(ft),rt=ft},reset:function(){I=!1,fe=null,de=null,be=null,se=null,Q=null,Te=null,Xe=null,rt=null}}}let r=new n,a=new i,o=new s,l=new WeakMap,c=new WeakMap,d={},h={},u=new WeakMap,g=[],x=null,y=!1,f=null,m=null,P=null,S=null,T=null,N=null,C=null,D=new at(0,0,0),G=0,w=!1,M=null,R=null,W=null,H=null,V=null,ne=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,re=0,q=e.getParameter(e.VERSION);if(q.indexOf("WebGL")!==-1)re=parseFloat(/^WebGL (\d)/.exec(q)[1]),Z=re>=1;else if(q.indexOf("OpenGL ES")!==-1)re=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),Z=re>=2;let me=null,xe={},Ve=e.getParameter(e.SCISSOR_BOX),st=e.getParameter(e.VIEWPORT),Lt=new _t().fromArray(Ve),lt=new _t().fromArray(st);function j(I,fe,de,be){let se=new Uint8Array(4),Q=e.createTexture();e.bindTexture(I,Q),e.texParameteri(I,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(I,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Te=0;Te<de;Te++)if(I===e.TEXTURE_3D||I===e.TEXTURE_2D_ARRAY)e.texImage3D(fe,0,e.RGBA,1,1,be,0,e.RGBA,e.UNSIGNED_BYTE,se);else e.texImage2D(fe+Te,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,se);return Q}let ue={};ue[e.TEXTURE_2D]=j(e.TEXTURE_2D,e.TEXTURE_2D,1),ue[e.TEXTURE_CUBE_MAP]=j(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[e.TEXTURE_2D_ARRAY]=j(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ue[e.TEXTURE_3D]=j(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(e.DEPTH_TEST),a.setFunc(br),Ce(!1),bt(Vl),he(e.CULL_FACE),Je(bi);function he(I){if(d[I]!==!0)e.enable(I),d[I]=!0}function Le(I){if(d[I]!==!1)e.disable(I),d[I]=!1}function qe(I,fe){if(h[I]!==fe){if(e.bindFramebuffer(I,fe),h[I]=fe,I===e.DRAW_FRAMEBUFFER)h[e.FRAMEBUFFER]=fe;if(I===e.FRAMEBUFFER)h[e.DRAW_FRAMEBUFFER]=fe;return!0}return!1}function Ye(I,fe){let de=g,be=!1;if(I){if(de=u.get(fe),de===void 0)de=[],u.set(fe,de);let se=I.textures;if(de.length!==se.length||de[0]!==e.COLOR_ATTACHMENT0){for(let Q=0,Te=se.length;Q<Te;Q++)de[Q]=e.COLOR_ATTACHMENT0+Q;de.length=se.length,be=!0}}else if(de[0]!==e.BACK)de[0]=e.BACK,be=!0;if(be)e.drawBuffers(de)}function Nt(I){if(x!==I)return e.useProgram(I),x=I,!0;return!1}let A={[Is]:e.FUNC_ADD,[Dh]:e.FUNC_SUBTRACT,[Nh]:e.FUNC_REVERSE_SUBTRACT};A[Uh]=e.MIN,A[kh]=e.MAX;let Mt={[Fh]:e.ZERO,[Oh]:e.ONE,[Bh]:e.SRC_COLOR,[Hh]:e.SRC_ALPHA,[qh]:e.SRC_ALPHA_SATURATE,[$h]:e.DST_COLOR,[Wh]:e.DST_ALPHA,[zh]:e.ONE_MINUS_SRC_COLOR,[Gh]:e.ONE_MINUS_SRC_ALPHA,[Xh]:e.ONE_MINUS_DST_COLOR,[Vh]:e.ONE_MINUS_DST_ALPHA,[Yh]:e.CONSTANT_COLOR,[Zh]:e.ONE_MINUS_CONSTANT_COLOR,[Jh]:e.CONSTANT_ALPHA,[Kh]:e.ONE_MINUS_CONSTANT_ALPHA};function Je(I,fe,de,be,se,Q,Te,Xe,rt,ft){if(I===bi){if(y===!0)Le(e.BLEND),y=!1;return}if(y===!1)he(e.BLEND),y=!0;if(I!==Lh){if(I!==f||ft!==w){if(m!==Is||T!==Is)e.blendEquation(e.FUNC_ADD),m=Is,T=Is;if(ft)switch(I){case xr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Xl:e.blendFunc(e.ONE,e.ONE);break;case ql:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Yl:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case xr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Xl:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case ql:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}P=null,S=null,N=null,C=null,D.set(0,0,0),G=0,f=I,w=ft}return}if(se=se||fe,Q=Q||de,Te=Te||be,fe!==m||se!==T)e.blendEquationSeparate(A[fe],A[se]),m=fe,T=se;if(de!==P||be!==S||Q!==N||Te!==C)e.blendFuncSeparate(Mt[de],Mt[be],Mt[Q],Mt[Te]),P=de,S=be,N=Q,C=Te;if(Xe.equals(D)===!1||rt!==G)e.blendColor(Xe.r,Xe.g,Xe.b,rt),D.copy(Xe),G=rt;f=I,w=!1}function ze(I,fe){I.side===xn?Le(e.CULL_FACE):he(e.CULL_FACE);let de=I.side===Tn;if(fe)de=!de;Ce(de),I.blending===xr&&I.transparent===!1?Je(bi):Je(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let be=I.stencilWrite;if(o.setTest(be),be)o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass);Oe(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?he(e.SAMPLE_ALPHA_TO_COVERAGE):Le(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(I){if(M!==I){if(I)e.frontFace(e.CW);else e.frontFace(e.CCW);M=I}}function bt(I){if(I!==Rh){if(he(e.CULL_FACE),I!==R)if(I===Vl)e.cullFace(e.BACK);else if(I===Ph)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else Le(e.CULL_FACE);R=I}function Ie(I){if(I!==W){if(Z)e.lineWidth(I);W=I}}function Oe(I,fe,de){if(I){if(he(e.POLYGON_OFFSET_FILL),H!==fe||V!==de)e.polygonOffset(fe,de),H=fe,V=de}else Le(e.POLYGON_OFFSET_FILL)}function Ft(I){if(I)he(e.SCISSOR_TEST);else Le(e.SCISSOR_TEST)}function Ut(I){if(I===void 0)I=e.TEXTURE0+ne-1;if(me!==I)e.activeTexture(I),me=I}function Pt(I,fe,de){if(de===void 0)if(me===null)de=e.TEXTURE0+ne-1;else de=me;let be=xe[de];if(be===void 0)be={type:void 0,texture:void 0},xe[de]=be;if(be.type!==I||be.texture!==fe){if(me!==de)e.activeTexture(de),me=de;e.bindTexture(I,fe||ue[I]),be.type=I,be.texture=fe}}function E(){let I=xe[me];if(I!==void 0&&I.type!==void 0)e.bindTexture(I.type,null),I.type=void 0,I.texture=void 0}function v(){try{e.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function O(){try{e.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function J(){try{e.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ie(){try{e.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Y(){try{e.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ee(){try{e.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ce(){try{e.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Re(){try{e.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function We(){try{e.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function oe(){try{e.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ve(I){if(Lt.equals(I)===!1)e.scissor(I.x,I.y,I.z,I.w),Lt.copy(I)}function Pe(I){if(lt.equals(I)===!1)e.viewport(I.x,I.y,I.z,I.w),lt.copy(I)}function De(I,fe){let de=c.get(fe);if(de===void 0)de=new WeakMap,c.set(fe,de);let be=de.get(I);if(be===void 0)be=e.getUniformBlockIndex(fe,I.name),de.set(I,be)}function _e(I,fe){let be=c.get(fe).get(I);if(l.get(fe)!==be)e.uniformBlockBinding(fe,be,I.__bindingPointIndex),l.set(fe,be)}function Ke(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),d={},me=null,xe={},h={},u=new WeakMap,g=[],x=null,y=!1,f=null,m=null,P=null,S=null,T=null,N=null,C=null,D=new at(0,0,0),G=0,w=!1,M=null,R=null,W=null,H=null,V=null,Lt.set(0,0,e.canvas.width,e.canvas.height),lt.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:Le,bindFramebuffer:qe,drawBuffers:Ye,useProgram:Nt,setBlending:Je,setMaterial:ze,setFlipSided:Ce,setCullFace:bt,setLineWidth:Ie,setPolygonOffset:Oe,setScissorTest:Ft,activeTexture:Ut,bindTexture:Pt,unbindTexture:E,compressedTexImage2D:v,compressedTexImage3D:O,texImage2D:We,texImage3D:oe,updateUBOMapping:De,uniformBlockBinding:_e,texStorage2D:ce,texStorage3D:Re,texSubImage2D:J,texSubImage3D:ie,compressedTexSubImage2D:Y,compressedTexSubImage3D:Ee,scissor:ve,viewport:Pe,reset:Ke}}function Dv(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,d=new WeakMap,h,u=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(E){}function x(E,v){return g?new OffscreenCanvas(E,v):_r("canvas")}function y(E,v,O){let J=1,ie=Pt(E);if(ie.width>O||ie.height>O)J=O/Math.max(ie.width,ie.height);if(J<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Y=Math.floor(J*ie.width),Ee=Math.floor(J*ie.height);if(h===void 0)h=x(Y,Ee);let ce=v?x(Y,Ee):h;return ce.width=Y,ce.height=Ee,ce.getContext("2d").drawImage(E,0,0,Y,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+Y+"x"+Ee+")."),ce}else{if("data"in E)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+").");return E}return E}function f(E){return E.generateMipmaps}function m(E){e.generateMipmap(E)}function P(E){if(E.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(E.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function S(E,v,O,J,ie=!1){if(E!==null){if(e[E]!==void 0)return e[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Y=v;if(v===e.RED){if(O===e.FLOAT)Y=e.R32F;if(O===e.HALF_FLOAT)Y=e.R16F;if(O===e.UNSIGNED_BYTE)Y=e.R8}if(v===e.RED_INTEGER){if(O===e.UNSIGNED_BYTE)Y=e.R8UI;if(O===e.UNSIGNED_SHORT)Y=e.R16UI;if(O===e.UNSIGNED_INT)Y=e.R32UI;if(O===e.BYTE)Y=e.R8I;if(O===e.SHORT)Y=e.R16I;if(O===e.INT)Y=e.R32I}if(v===e.RG){if(O===e.FLOAT)Y=e.RG32F;if(O===e.HALF_FLOAT)Y=e.RG16F;if(O===e.UNSIGNED_BYTE)Y=e.RG8}if(v===e.RG_INTEGER){if(O===e.UNSIGNED_BYTE)Y=e.RG8UI;if(O===e.UNSIGNED_SHORT)Y=e.RG16UI;if(O===e.UNSIGNED_INT)Y=e.RG32UI;if(O===e.BYTE)Y=e.RG8I;if(O===e.SHORT)Y=e.RG16I;if(O===e.INT)Y=e.RG32I}if(v===e.RGB_INTEGER){if(O===e.UNSIGNED_BYTE)Y=e.RGB8UI;if(O===e.UNSIGNED_SHORT)Y=e.RGB16UI;if(O===e.UNSIGNED_INT)Y=e.RGB32UI;if(O===e.BYTE)Y=e.RGB8I;if(O===e.SHORT)Y=e.RGB16I;if(O===e.INT)Y=e.RGB32I}if(v===e.RGBA_INTEGER){if(O===e.UNSIGNED_BYTE)Y=e.RGBA8UI;if(O===e.UNSIGNED_SHORT)Y=e.RGBA16UI;if(O===e.UNSIGNED_INT)Y=e.RGBA32UI;if(O===e.BYTE)Y=e.RGBA8I;if(O===e.SHORT)Y=e.RGBA16I;if(O===e.INT)Y=e.RGBA32I}if(v===e.RGB){if(O===e.UNSIGNED_INT_5_9_9_9_REV)Y=e.RGB9_E5;if(O===e.UNSIGNED_INT_10F_11F_11F_REV)Y=e.R11F_G11F_B10F}if(v===e.RGBA){let Ee=ie?Rc:ht.getTransfer(J);if(O===e.FLOAT)Y=e.RGBA32F;if(O===e.HALF_FLOAT)Y=e.RGBA16F;if(O===e.UNSIGNED_BYTE)Y=Ee===Et?e.SRGB8_ALPHA8:e.RGBA8;if(O===e.UNSIGNED_SHORT_4_4_4_4)Y=e.RGBA4;if(O===e.UNSIGNED_SHORT_5_5_5_1)Y=e.RGB5_A1}if(Y===e.R16F||Y===e.R32F||Y===e.RG16F||Y===e.RG32F||Y===e.RGBA16F||Y===e.RGBA32F)t.get("EXT_color_buffer_float");return Y}function T(E,v){let O;if(E){if(v===null||v===ks||v===Fs)O=e.DEPTH24_STENCIL8;else if(v===Mi)O=e.DEPTH32F_STENCIL8;else if(v===wr)O=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(v===null||v===ks||v===Fs)O=e.DEPTH_COMPONENT24;else if(v===Mi)O=e.DEPTH_COMPONENT32F;else if(v===wr)O=e.DEPTH_COMPONENT16;return O}function N(E,v){if(f(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ns&&E.minFilter!==Vi)return Math.log2(Math.max(v.width,v.height))+1;else if(E.mipmaps!==void 0&&E.mipmaps.length>0)return E.mipmaps.length;else if(E.isCompressedTexture&&Array.isArray(E.image))return v.mipmaps.length;else return 1}function C(E){let v=E.target;if(v.removeEventListener("dispose",C),G(v),v.isVideoTexture)d.delete(v)}function D(E){let v=E.target;v.removeEventListener("dispose",D),M(v)}function G(E){let v=i.get(E);if(v.__webglInit===void 0)return;let O=E.source,J=u.get(O);if(J){let ie=J[v.__cacheKey];if(ie.usedTimes--,ie.usedTimes===0)w(E);if(Object.keys(J).length===0)u.delete(O)}i.remove(E)}function w(E){let v=i.get(E);e.deleteTexture(v.__webglTexture);let O=E.source,J=u.get(O);delete J[v.__cacheKey],a.memory.textures--}function M(E){let v=i.get(E);if(E.depthTexture)E.depthTexture.dispose(),i.remove(E.depthTexture);if(E.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(v.__webglFramebuffer[J]))for(let ie=0;ie<v.__webglFramebuffer[J].length;ie++)e.deleteFramebuffer(v.__webglFramebuffer[J][ie]);else e.deleteFramebuffer(v.__webglFramebuffer[J]);if(v.__webglDepthbuffer)e.deleteRenderbuffer(v.__webglDepthbuffer[J])}else{if(Array.isArray(v.__webglFramebuffer))for(let J=0;J<v.__webglFramebuffer.length;J++)e.deleteFramebuffer(v.__webglFramebuffer[J]);else e.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer)e.deleteRenderbuffer(v.__webglDepthbuffer);if(v.__webglMultisampledFramebuffer)e.deleteFramebuffer(v.__webglMultisampledFramebuffer);if(v.__webglColorRenderbuffer){for(let J=0;J<v.__webglColorRenderbuffer.length;J++)if(v.__webglColorRenderbuffer[J])e.deleteRenderbuffer(v.__webglColorRenderbuffer[J])}if(v.__webglDepthRenderbuffer)e.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let O=E.textures;for(let J=0,ie=O.length;J<ie;J++){let Y=i.get(O[J]);if(Y.__webglTexture)e.deleteTexture(Y.__webglTexture),a.memory.textures--;i.remove(O[J])}i.remove(E)}let R=0;function W(){R=0}function H(){let E=R;if(E>=s.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures);return R+=1,E}function V(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function ne(E,v){let O=i.get(E);if(E.isVideoTexture)Ft(E);if(E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&O.__version!==E.version){let J=E.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ue(O,E,v);return}}else if(E.isExternalTexture)O.__webglTexture=E.sourceTexture?E.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,O.__webglTexture,e.TEXTURE0+v)}function Z(E,v){let O=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){ue(O,E,v);return}n.bindTexture(e.TEXTURE_2D_ARRAY,O.__webglTexture,e.TEXTURE0+v)}function re(E,v){let O=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){ue(O,E,v);return}n.bindTexture(e.TEXTURE_3D,O.__webglTexture,e.TEXTURE0+v)}function q(E,v){let O=i.get(E);if(E.version>0&&O.__version!==E.version){he(O,E,v);return}n.bindTexture(e.TEXTURE_CUBE_MAP,O.__webglTexture,e.TEXTURE0+v)}let me={[ou]:e.REPEAT,[lu]:e.CLAMP_TO_EDGE,[cu]:e.MIRRORED_REPEAT},xe={[Ns]:e.NEAREST,[du]:e.NEAREST_MIPMAP_NEAREST,[Mr]:e.NEAREST_MIPMAP_LINEAR,[Vi]:e.LINEAR,[no]:e.LINEAR_MIPMAP_NEAREST,[Us]:e.LINEAR_MIPMAP_LINEAR},Ve={[Su]:e.NEVER,[Cu]:e.ALWAYS,[Mu]:e.LESS,[Pc]:e.LEQUAL,[wu]:e.EQUAL,[Au]:e.GEQUAL,[Eu]:e.GREATER,[Tu]:e.NOTEQUAL};function st(E,v){if(v.type===Mi&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Vi||v.magFilter===no||v.magFilter===Mr||v.magFilter===Us||v.minFilter===Vi||v.minFilter===no||v.minFilter===Mr||v.minFilter===Us))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(e.texParameteri(E,e.TEXTURE_WRAP_S,me[v.wrapS]),e.texParameteri(E,e.TEXTURE_WRAP_T,me[v.wrapT]),E===e.TEXTURE_3D||E===e.TEXTURE_2D_ARRAY)e.texParameteri(E,e.TEXTURE_WRAP_R,me[v.wrapR]);if(e.texParameteri(E,e.TEXTURE_MAG_FILTER,xe[v.magFilter]),e.texParameteri(E,e.TEXTURE_MIN_FILTER,xe[v.minFilter]),v.compareFunction)e.texParameteri(E,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(E,e.TEXTURE_COMPARE_FUNC,Ve[v.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ns)return;if(v.minFilter!==Mr&&v.minFilter!==Us)return;if(v.type===Mi&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");e.texParameterf(E,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Lt(E,v){let O=!1;if(E.__webglInit===void 0)E.__webglInit=!0,v.addEventListener("dispose",C);let J=v.source,ie=u.get(J);if(ie===void 0)ie={},u.set(J,ie);let Y=V(v);if(Y!==E.__cacheKey){if(ie[Y]===void 0)ie[Y]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,O=!0;ie[Y].usedTimes++;let Ee=ie[E.__cacheKey];if(Ee!==void 0){if(ie[E.__cacheKey].usedTimes--,Ee.usedTimes===0)w(v)}E.__cacheKey=Y,E.__webglTexture=ie[Y].texture}return O}function lt(E,v,O){return Math.floor(Math.floor(E/O)/v)}function j(E,v,O,J){let Y=E.updateRanges;if(Y.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,v.width,v.height,O,J,v.data);else{Y.sort((oe,ve)=>oe.start-ve.start);let Ee=0;for(let oe=1;oe<Y.length;oe++){let ve=Y[Ee],Pe=Y[oe],De=ve.start+ve.count,_e=lt(Pe.start,v.width,4),Ke=lt(ve.start,v.width,4);if(Pe.start<=De+1&&_e===Ke&&lt(Pe.start+Pe.count-1,v.width,4)===_e)ve.count=Math.max(ve.count,Pe.start+Pe.count-ve.start);else++Ee,Y[Ee]=Pe}Y.length=Ee+1;let ce=e.getParameter(e.UNPACK_ROW_LENGTH),Re=e.getParameter(e.UNPACK_SKIP_PIXELS),We=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,v.width);for(let oe=0,ve=Y.length;oe<ve;oe++){let Pe=Y[oe],De=Math.floor(Pe.start/4),_e=Math.ceil(Pe.count/4),Ke=De%v.width,I=Math.floor(De/v.width),fe=_e,de=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ke),e.pixelStorei(e.UNPACK_SKIP_ROWS,I),n.texSubImage2D(e.TEXTURE_2D,0,Ke,I,fe,1,O,J,v.data)}E.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ce),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Re),e.pixelStorei(e.UNPACK_SKIP_ROWS,We)}}function ue(E,v,O){let J=e.TEXTURE_2D;if(v.isDataArrayTexture||v.isCompressedArrayTexture)J=e.TEXTURE_2D_ARRAY;if(v.isData3DTexture)J=e.TEXTURE_3D;let ie=Lt(E,v),Y=v.source;n.bindTexture(J,E.__webglTexture,e.TEXTURE0+O);let Ee=i.get(Y);if(Y.version!==Ee.__version||ie===!0){n.activeTexture(e.TEXTURE0+O);let ce=ht.getPrimaries(ht.workingColorSpace),Re=v.colorSpace===$i?null:ht.getPrimaries(v.colorSpace),We=v.colorSpace===$i||ce===Re?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let oe=y(v.image,!1,s.maxTextureSize);oe=Ut(v,oe);let ve=r.convert(v.format,v.colorSpace),Pe=r.convert(v.type),De=S(v.internalFormat,ve,Pe,v.colorSpace,v.isVideoTexture);st(J,v);let _e,Ke=v.mipmaps,I=v.isVideoTexture!==!0,fe=Ee.__version===void 0||ie===!0,de=Y.dataReady,be=N(v,oe);if(v.isDepthTexture){if(De=T(v.format===Tr,v.type),fe)if(I)n.texStorage2D(e.TEXTURE_2D,1,De,oe.width,oe.height);else n.texImage2D(e.TEXTURE_2D,0,De,oe.width,oe.height,0,ve,Pe,null)}else if(v.isDataTexture)if(Ke.length>0){if(I&&fe)n.texStorage2D(e.TEXTURE_2D,be,De,Ke[0].width,Ke[0].height);for(let se=0,Q=Ke.length;se<Q;se++)if(_e=Ke[se],I){if(de)n.texSubImage2D(e.TEXTURE_2D,se,0,0,_e.width,_e.height,ve,Pe,_e.data)}else n.texImage2D(e.TEXTURE_2D,se,De,_e.width,_e.height,0,ve,Pe,_e.data);v.generateMipmaps=!1}else if(I){if(fe)n.texStorage2D(e.TEXTURE_2D,be,De,oe.width,oe.height);if(de)j(v,oe,ve,Pe)}else n.texImage2D(e.TEXTURE_2D,0,De,oe.width,oe.height,0,ve,Pe,oe.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){if(I&&fe)n.texStorage3D(e.TEXTURE_2D_ARRAY,be,De,Ke[0].width,Ke[0].height,oe.depth);for(let se=0,Q=Ke.length;se<Q;se++)if(_e=Ke[se],v.format!==Gn)if(ve!==null)if(I){if(de)if(v.layerUpdates.size>0){let Te=td(_e.width,_e.height,v.format,v.type);for(let Xe of v.layerUpdates){let rt=_e.data.subarray(Xe*Te/_e.data.BYTES_PER_ELEMENT,(Xe+1)*Te/_e.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,se,0,0,Xe,_e.width,_e.height,1,ve,rt)}v.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,se,0,0,0,_e.width,_e.height,oe.depth,ve,_e.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,se,De,_e.width,_e.height,oe.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(I){if(de)n.texSubImage3D(e.TEXTURE_2D_ARRAY,se,0,0,0,_e.width,_e.height,oe.depth,ve,Pe,_e.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,se,De,_e.width,_e.height,oe.depth,0,ve,Pe,_e.data)}else{if(I&&fe)n.texStorage2D(e.TEXTURE_2D,be,De,Ke[0].width,Ke[0].height);for(let se=0,Q=Ke.length;se<Q;se++)if(_e=Ke[se],v.format!==Gn)if(ve!==null)if(I){if(de)n.compressedTexSubImage2D(e.TEXTURE_2D,se,0,0,_e.width,_e.height,ve,_e.data)}else n.compressedTexImage2D(e.TEXTURE_2D,se,De,_e.width,_e.height,0,_e.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(I){if(de)n.texSubImage2D(e.TEXTURE_2D,se,0,0,_e.width,_e.height,ve,Pe,_e.data)}else n.texImage2D(e.TEXTURE_2D,se,De,_e.width,_e.height,0,ve,Pe,_e.data)}else if(v.isDataArrayTexture)if(I){if(fe)n.texStorage3D(e.TEXTURE_2D_ARRAY,be,De,oe.width,oe.height,oe.depth);if(de)if(v.layerUpdates.size>0){let se=td(oe.width,oe.height,v.format,v.type);for(let Q of v.layerUpdates){let Te=oe.data.subarray(Q*se/oe.data.BYTES_PER_ELEMENT,(Q+1)*se/oe.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Q,oe.width,oe.height,1,ve,Pe,Te)}v.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,ve,Pe,oe.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,De,oe.width,oe.height,oe.depth,0,ve,Pe,oe.data);else if(v.isData3DTexture)if(I){if(fe)n.texStorage3D(e.TEXTURE_3D,be,De,oe.width,oe.height,oe.depth);if(de)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,ve,Pe,oe.data)}else n.texImage3D(e.TEXTURE_3D,0,De,oe.width,oe.height,oe.depth,0,ve,Pe,oe.data);else if(v.isFramebufferTexture){if(fe)if(I)n.texStorage2D(e.TEXTURE_2D,be,De,oe.width,oe.height);else{let se=oe.width,Q=oe.height;for(let Te=0;Te<be;Te++)n.texImage2D(e.TEXTURE_2D,Te,De,se,Q,0,ve,Pe,null),se>>=1,Q>>=1}}else if(Ke.length>0){if(I&&fe){let se=Pt(Ke[0]);n.texStorage2D(e.TEXTURE_2D,be,De,se.width,se.height)}for(let se=0,Q=Ke.length;se<Q;se++)if(_e=Ke[se],I){if(de)n.texSubImage2D(e.TEXTURE_2D,se,0,0,ve,Pe,_e)}else n.texImage2D(e.TEXTURE_2D,se,De,ve,Pe,_e);v.generateMipmaps=!1}else if(I){if(fe){let se=Pt(oe);n.texStorage2D(e.TEXTURE_2D,be,De,se.width,se.height)}if(de)n.texSubImage2D(e.TEXTURE_2D,0,0,0,ve,Pe,oe)}else n.texImage2D(e.TEXTURE_2D,0,De,ve,Pe,oe);if(f(v))m(J);if(Ee.__version=Y.version,v.onUpdate)v.onUpdate(v)}E.__version=v.version}function he(E,v,O){if(v.image.length!==6)return;let J=Lt(E,v),ie=v.source;n.bindTexture(e.TEXTURE_CUBE_MAP,E.__webglTexture,e.TEXTURE0+O);let Y=i.get(ie);if(ie.version!==Y.__version||J===!0){n.activeTexture(e.TEXTURE0+O);let Ee=ht.getPrimaries(ht.workingColorSpace),ce=v.colorSpace===$i?null:ht.getPrimaries(v.colorSpace),Re=v.colorSpace===$i||Ee===ce?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let We=v.isCompressedTexture||v.image[0].isCompressedTexture,oe=v.image[0]&&v.image[0].isDataTexture,ve=[];for(let Q=0;Q<6;Q++){if(!We&&!oe)ve[Q]=y(v.image[Q],!0,s.maxCubemapSize);else ve[Q]=oe?v.image[Q].image:v.image[Q];ve[Q]=Ut(v,ve[Q])}let Pe=ve[0],De=r.convert(v.format,v.colorSpace),_e=r.convert(v.type),Ke=S(v.internalFormat,De,_e,v.colorSpace),I=v.isVideoTexture!==!0,fe=Y.__version===void 0||J===!0,de=ie.dataReady,be=N(v,Pe);st(e.TEXTURE_CUBE_MAP,v);let se;if(We){if(I&&fe)n.texStorage2D(e.TEXTURE_CUBE_MAP,be,Ke,Pe.width,Pe.height);for(let Q=0;Q<6;Q++){se=ve[Q].mipmaps;for(let Te=0;Te<se.length;Te++){let Xe=se[Te];if(v.format!==Gn)if(De!==null)if(I){if(de)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te,0,0,Xe.width,Xe.height,De,Xe.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te,Ke,Xe.width,Xe.height,0,Xe.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(I){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te,0,0,Xe.width,Xe.height,De,_e,Xe.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te,Ke,Xe.width,Xe.height,0,De,_e,Xe.data)}}}else{if(se=v.mipmaps,I&&fe){if(se.length>0)be++;let Q=Pt(ve[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,be,Ke,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(oe){if(I){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ve[Q].width,ve[Q].height,De,_e,ve[Q].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ke,ve[Q].width,ve[Q].height,0,De,_e,ve[Q].data);for(let Te=0;Te<se.length;Te++){let rt=se[Te].image[Q].image;if(I){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te+1,0,0,rt.width,rt.height,De,_e,rt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te+1,Ke,rt.width,rt.height,0,De,_e,rt.data)}}else{if(I){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,De,_e,ve[Q])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ke,De,_e,ve[Q]);for(let Te=0;Te<se.length;Te++){let Xe=se[Te];if(I){if(de)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te+1,0,0,De,_e,Xe.image[Q])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Te+1,Ke,De,_e,Xe.image[Q])}}}if(f(v))m(e.TEXTURE_CUBE_MAP);if(Y.__version=ie.version,v.onUpdate)v.onUpdate(v)}E.__version=v.version}function Le(E,v,O,J,ie,Y){let Ee=r.convert(O.format,O.colorSpace),ce=r.convert(O.type),Re=S(O.internalFormat,Ee,ce,O.colorSpace),We=i.get(v),oe=i.get(O);if(oe.__renderTarget=v,!We.__hasExternalTextures){let ve=Math.max(1,v.width>>Y),Pe=Math.max(1,v.height>>Y);if(ie===e.TEXTURE_3D||ie===e.TEXTURE_2D_ARRAY)n.texImage3D(ie,Y,Re,ve,Pe,v.depth,0,Ee,ce,null);else n.texImage2D(ie,Y,Re,ve,Pe,0,Ee,ce,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,E),Oe(v))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,J,ie,oe.__webglTexture,0,Ie(v));else if(ie===e.TEXTURE_2D||ie>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,J,ie,oe.__webglTexture,Y);n.bindFramebuffer(e.FRAMEBUFFER,null)}function qe(E,v,O){if(e.bindRenderbuffer(e.RENDERBUFFER,E),v.depthBuffer){let J=v.depthTexture,ie=J&&J.isDepthTexture?J.type:null,Y=T(v.stencilBuffer,ie),Ee=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ce=Ie(v);if(Oe(v))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ce,Y,v.width,v.height);else if(O)e.renderbufferStorageMultisample(e.RENDERBUFFER,ce,Y,v.width,v.height);else e.renderbufferStorage(e.RENDERBUFFER,Y,v.width,v.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,Ee,e.RENDERBUFFER,E)}else{let J=v.textures;for(let ie=0;ie<J.length;ie++){let Y=J[ie],Ee=r.convert(Y.format,Y.colorSpace),ce=r.convert(Y.type),Re=S(Y.internalFormat,Ee,ce,Y.colorSpace),We=Ie(v);if(O&&Oe(v)===!1)e.renderbufferStorageMultisample(e.RENDERBUFFER,We,Re,v.width,v.height);else if(Oe(v))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,We,Re,v.width,v.height);else e.renderbufferStorage(e.RENDERBUFFER,Re,v.width,v.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ye(E,v){if(v&&v.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(v.depthTexture);if(J.__renderTarget=v,!J.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0;ne(v.depthTexture,0);let ie=J.__webglTexture,Y=Ie(v);if(v.depthTexture.format===io)if(Oe(v))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ie,0,Y);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ie,0);else if(v.depthTexture.format===Tr)if(Oe(v))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ie,0,Y);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ie,0);else throw Error("Unknown depthTexture format")}function Nt(E){let v=i.get(E),O=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let J=E.depthTexture;if(v.__depthDisposeCallback)v.__depthDisposeCallback();if(J){let ie=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,J.removeEventListener("dispose",ie)};J.addEventListener("dispose",ie),v.__depthDisposeCallback=ie}v.__boundDepthTexture=J}if(E.depthTexture&&!v.__autoAllocateDepthBuffer){if(O)throw Error("target.depthTexture not supported in Cube render targets");let J=E.texture.mipmaps;if(J&&J.length>0)Ye(v.__webglFramebuffer[0],E);else Ye(v.__webglFramebuffer,E)}else if(O){v.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[J]),v.__webglDepthbuffer[J]===void 0)v.__webglDepthbuffer[J]=e.createRenderbuffer(),qe(v.__webglDepthbuffer[J],E,!1);else{let ie=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Y=v.__webglDepthbuffer[J];e.bindRenderbuffer(e.RENDERBUFFER,Y),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,Y)}}else{let J=E.texture.mipmaps;if(J&&J.length>0)n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer);if(v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=e.createRenderbuffer(),qe(v.__webglDepthbuffer,E,!1);else{let ie=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Y=v.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Y),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,Y)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function A(E,v,O){let J=i.get(E);if(v!==void 0)Le(J.__webglFramebuffer,E,E.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(O!==void 0)Nt(E)}function Mt(E){let v=E.texture,O=i.get(E),J=i.get(v);E.addEventListener("dispose",D);let ie=E.textures,Y=E.isWebGLCubeRenderTarget===!0,Ee=ie.length>1;if(!Ee){if(J.__webglTexture===void 0)J.__webglTexture=e.createTexture();J.__version=v.version,a.memory.textures++}if(Y){O.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer[ce]=[];for(let Re=0;Re<v.mipmaps.length;Re++)O.__webglFramebuffer[ce][Re]=e.createFramebuffer()}else O.__webglFramebuffer[ce]=e.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer=[];for(let ce=0;ce<v.mipmaps.length;ce++)O.__webglFramebuffer[ce]=e.createFramebuffer()}else O.__webglFramebuffer=e.createFramebuffer();if(Ee)for(let ce=0,Re=ie.length;ce<Re;ce++){let We=i.get(ie[ce]);if(We.__webglTexture===void 0)We.__webglTexture=e.createTexture(),a.memory.textures++}if(E.samples>0&&Oe(E)===!1){O.__webglMultisampledFramebuffer=e.createFramebuffer(),O.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ce=0;ce<ie.length;ce++){let Re=ie[ce];O.__webglColorRenderbuffer[ce]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,O.__webglColorRenderbuffer[ce]);let We=r.convert(Re.format,Re.colorSpace),oe=r.convert(Re.type),ve=S(Re.internalFormat,We,oe,Re.colorSpace,E.isXRRenderTarget===!0),Pe=Ie(E);e.renderbufferStorageMultisample(e.RENDERBUFFER,Pe,ve,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.RENDERBUFFER,O.__webglColorRenderbuffer[ce])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),E.depthBuffer)O.__webglDepthRenderbuffer=e.createRenderbuffer(),qe(O.__webglDepthRenderbuffer,E,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Y){n.bindTexture(e.TEXTURE_CUBE_MAP,J.__webglTexture),st(e.TEXTURE_CUBE_MAP,v);for(let ce=0;ce<6;ce++)if(v.mipmaps&&v.mipmaps.length>0)for(let Re=0;Re<v.mipmaps.length;Re++)Le(O.__webglFramebuffer[ce][Re],E,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re);else Le(O.__webglFramebuffer[ce],E,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);if(f(v))m(e.TEXTURE_CUBE_MAP);n.unbindTexture()}else if(Ee){for(let ce=0,Re=ie.length;ce<Re;ce++){let We=ie[ce],oe=i.get(We),ve=e.TEXTURE_2D;if(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)ve=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(ve,oe.__webglTexture),st(ve,We),Le(O.__webglFramebuffer,E,We,e.COLOR_ATTACHMENT0+ce,ve,0),f(We))m(ve)}n.unbindTexture()}else{let ce=e.TEXTURE_2D;if(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)ce=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(ce,J.__webglTexture),st(ce,v),v.mipmaps&&v.mipmaps.length>0)for(let Re=0;Re<v.mipmaps.length;Re++)Le(O.__webglFramebuffer[Re],E,v,e.COLOR_ATTACHMENT0,ce,Re);else Le(O.__webglFramebuffer,E,v,e.COLOR_ATTACHMENT0,ce,0);if(f(v))m(ce);n.unbindTexture()}if(E.depthBuffer)Nt(E)}function Je(E){let v=E.textures;for(let O=0,J=v.length;O<J;O++){let ie=v[O];if(f(ie)){let Y=P(E),Ee=i.get(ie).__webglTexture;n.bindTexture(Y,Ee),m(Y),n.unbindTexture()}}}let ze=[],Ce=[];function bt(E){if(E.samples>0){if(Oe(E)===!1){let{textures:v,width:O,height:J}=E,ie=e.COLOR_BUFFER_BIT,Y=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ee=i.get(E),ce=v.length>1;if(ce)for(let We=0;We<v.length;We++)n.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+We,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+We,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer);let Re=E.texture.mipmaps;if(Re&&Re.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let We=0;We<v.length;We++){if(E.resolveDepthBuffer){if(E.depthBuffer)ie|=e.DEPTH_BUFFER_BIT;if(E.stencilBuffer&&E.resolveStencilBuffer)ie|=e.STENCIL_BUFFER_BIT}if(ce){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Ee.__webglColorRenderbuffer[We]);let oe=i.get(v[We]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,oe,0)}if(e.blitFramebuffer(0,0,O,J,0,0,O,J,ie,e.NEAREST),l===!0){if(ze.length=0,Ce.length=0,ze.push(e.COLOR_ATTACHMENT0+We),E.depthBuffer&&E.resolveDepthBuffer===!1)ze.push(Y),Ce.push(Y),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ce);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ze)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ce)for(let We=0;We<v.length;We++){n.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+We,e.RENDERBUFFER,Ee.__webglColorRenderbuffer[We]);let oe=i.get(v[We]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+We,e.TEXTURE_2D,oe,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let v=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[v])}}}function Ie(E){return Math.min(s.maxSamples,E.samples)}function Oe(E){let v=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ft(E){let v=a.render.frame;if(d.get(E)!==v)d.set(E,v),E.update()}function Ut(E,v){let{colorSpace:O,format:J,type:ie}=E;if(E.isCompressedTexture===!0||E.isVideoTexture===!0)return v;if(O!==Ar&&O!==$i)if(ht.getTransfer(O)===Et){if(J!==Gn||ie!==Si)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",O);return v}function Pt(E){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement)c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height;else if(typeof VideoFrame<"u"&&E instanceof VideoFrame)c.width=E.displayWidth,c.height=E.displayHeight;else c.width=E.width,c.height=E.height;return c}this.allocateTextureUnit=H,this.resetTextureUnits=W,this.setTexture2D=ne,this.setTexture2DArray=Z,this.setTexture3D=re,this.setTextureCube=q,this.rebindTextures=A,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=Je,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=Oe}function Nv(e,t){function n(i,s=$i){let r,a=ht.getTransfer(s);if(i===Si)return e.UNSIGNED_BYTE;if(i===Jl)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Kl)return e.UNSIGNED_SHORT_5_5_5_1;if(i===pu)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===fu)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===hu)return e.BYTE;if(i===uu)return e.SHORT;if(i===wr)return e.UNSIGNED_SHORT;if(i===Zl)return e.INT;if(i===ks)return e.UNSIGNED_INT;if(i===Mi)return e.FLOAT;if(i===Er)return e.HALF_FLOAT;if(i===mu)return e.ALPHA;if(i===gu)return e.RGB;if(i===Gn)return e.RGBA;if(i===io)return e.DEPTH_COMPONENT;if(i===Tr)return e.DEPTH_STENCIL;if(i===yu)return e.RED;if(i===jl)return e.RED_INTEGER;if(i===vu)return e.RG;if(i===Ql)return e.RG_INTEGER;if(i===ec)return e.RGBA_INTEGER;if(i===so||i===ro||i===ao||i===oo)if(a===Et)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===so)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===so)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===tc||i===nc||i===ic||i===sc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===rc||i===ac||i===oc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===rc||i===ac)return a===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===oc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===lc||i===cc||i===dc||i===hc||i===uc||i===pc||i===fc||i===mc||i===gc||i===yc||i===vc||i===_c||i===xc||i===bc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===lc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===cc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===dc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===uc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===pc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===mc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_c)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Sc||i===Mc||i===wc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Sc)return a===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ec||i===Tc||i===Ac||i===Cc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ec)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ac)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Fs)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var Uv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kv=`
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

}`;class gp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new yo(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new Wn({vertexShader:Uv,fragmentShader:kv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Fe(new mn(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class yp extends Ei{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,d=null,h=null,u=null,g=null,x=typeof XRWebGLBinding<"u",y=new gp,f={},m=t.getContextAttributes(),P=null,S=null,T=[],N=[],C=new ot,D=null,G=new sn;G.viewport=new _t;let w=new sn;w.viewport=new _t;let M=[G,w],R=new jc,W=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ue=T[j];if(ue===void 0)ue=new Lr,T[j]=ue;return ue.getTargetRaySpace()},this.getControllerGrip=function(j){let ue=T[j];if(ue===void 0)ue=new Lr,T[j]=ue;return ue.getGripSpace()},this.getHand=function(j){let ue=T[j];if(ue===void 0)ue=new Lr,T[j]=ue;return ue.getHandSpace()};function V(j){let ue=N.indexOf(j.inputSource);if(ue===-1)return;let he=T[ue];if(he!==void 0)he.update(j.inputSource,j.frame,l||r),he.dispatchEvent({type:j.type,data:j.inputSource})}function ne(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",ne),i.removeEventListener("inputsourceschange",Z);for(let j=0;j<T.length;j++){let ue=N[j];if(ue===null)continue;N[j]=null,T[j].disconnect(ue)}W=null,H=null,y.reset();for(let j in f)delete f[j];e.setRenderTarget(P),u=null,h=null,d=null,i=null,S=null,lt.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){if(s=j,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){if(a=j,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){if(d===null&&x)d=new XRWebGLBinding(i,t);return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(P=e.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",ne),i.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0)await t.makeXRCompatible();if(D=e.getPixelRatio(),e.getSize(C),!(x&&("createProjectionLayer"in XRWebGLBinding.prototype))){let he={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,he),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new si(u.framebufferWidth,u.framebufferHeight,{format:Gn,type:Si,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let he=null,Le=null,qe=null;if(m.depth)qe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=m.stencil?Tr:io,Le=m.stencil?Fs:ks;let Ye={colorFormat:t.RGBA8,depthFormat:qe,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(Ye),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new si(h.textureWidth,h.textureHeight,{format:Gn,type:Si,depthTexture:new go(h.textureWidth,h.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),lt.setContext(i),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function Z(j){for(let ue=0;ue<j.removed.length;ue++){let he=j.removed[ue],Le=N.indexOf(he);if(Le>=0)N[Le]=null,T[Le].disconnect(he)}for(let ue=0;ue<j.added.length;ue++){let he=j.added[ue],Le=N.indexOf(he);if(Le===-1){for(let Ye=0;Ye<T.length;Ye++)if(Ye>=N.length){N.push(he),Le=Ye;break}else if(N[Ye]===null){N[Ye]=he,Le=Ye;break}if(Le===-1)break}let qe=T[Le];if(qe)qe.connect(he)}}let re=new F,q=new F;function me(j,ue,he){re.setFromMatrixPosition(ue.matrixWorld),q.setFromMatrixPosition(he.matrixWorld);let Le=re.distanceTo(q),qe=ue.projectionMatrix.elements,Ye=he.projectionMatrix.elements,Nt=qe[14]/(qe[10]-1),A=qe[14]/(qe[10]+1),Mt=(qe[9]+1)/qe[5],Je=(qe[9]-1)/qe[5],ze=(qe[8]-1)/qe[0],Ce=(Ye[8]+1)/Ye[0],bt=Nt*ze,Ie=Nt*Ce,Oe=Le/(-ze+Ce),Ft=Oe*-ze;if(ue.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ft),j.translateZ(Oe),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),qe[10]===-1)j.projectionMatrix.copy(ue.projectionMatrix),j.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{let Ut=Nt+Oe,Pt=A+Oe,E=bt-Ft,v=Ie+(Le-Ft),O=Mt*A/Pt*Ut,J=Je*A/Pt*Ut;j.projectionMatrix.makePerspective(E,v,O,J,Ut,Pt),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function xe(j,ue){if(ue===null)j.matrixWorld.copy(j.matrix);else j.matrixWorld.multiplyMatrices(ue.matrixWorld,j.matrix);j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let{near:ue,far:he}=j;if(y.texture!==null){if(y.depthNear>0)ue=y.depthNear;if(y.depthFar>0)he=y.depthFar}if(R.near=w.near=G.near=ue,R.far=w.far=G.far=he,W!==R.near||H!==R.far)i.updateRenderState({depthNear:R.near,depthFar:R.far}),W=R.near,H=R.far;R.layers.mask=j.layers.mask|6,G.layers.mask=R.layers.mask&3,w.layers.mask=R.layers.mask&5;let Le=j.parent,qe=R.cameras;xe(R,Le);for(let Ye=0;Ye<qe.length;Ye++)xe(qe[Ye],Le);if(qe.length===2)me(R,G,w);else R.projectionMatrix.copy(G.projectionMatrix);Ve(j,R,Le)};function Ve(j,ue,he){if(he===null)j.matrix.copy(ue.matrixWorld);else j.matrix.copy(he.matrixWorld),j.matrix.invert(),j.matrix.multiply(ue.matrixWorld);if(j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ue.projectionMatrix),j.projectionMatrixInverse.copy(ue.projectionMatrixInverse),j.isPerspectiveCamera)j.fov=Xa*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1}this.getCamera=function(){return R},this.getFoveation=function(){if(h===null&&u===null)return;return o},this.setFoveation=function(j){if(o=j,h!==null)h.fixedFoveation=j;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=j},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(R)},this.getCameraTexture=function(j){return f[j]};let st=null;function Lt(j,ue){if(c=ue.getViewerPose(l||r),g=ue,c!==null){let he=c.views;if(u!==null)e.setRenderTargetFramebuffer(S,u.framebuffer),e.setRenderTarget(S);let Le=!1;if(he.length!==R.cameras.length)R.cameras.length=0,Le=!0;for(let A=0;A<he.length;A++){let Mt=he[A],Je=null;if(u!==null)Je=u.getViewport(Mt);else{let Ce=d.getViewSubImage(h,Mt);if(Je=Ce.viewport,A===0)e.setRenderTargetTextures(S,Ce.colorTexture,Ce.depthStencilTexture),e.setRenderTarget(S)}let ze=M[A];if(ze===void 0)ze=new sn,ze.layers.enable(A),ze.viewport=new _t,M[A]=ze;if(ze.matrix.fromArray(Mt.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(Mt.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(Je.x,Je.y,Je.width,Je.height),A===0)R.matrix.copy(ze.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale);if(Le===!0)R.cameras.push(ze)}let qe=i.enabledFeatures;if(qe&&qe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let A=d.getDepthInformation(he[0]);if(A&&A.isValid&&A.texture)y.init(A,i.renderState)}if(qe&&qe.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let A=0;A<he.length;A++){let Mt=he[A].camera;if(Mt){let Je=f[Mt];if(!Je)Je=new yo,f[Mt]=Je;let ze=d.getCameraImage(Mt);Je.sourceTexture=ze}}}}for(let he=0;he<T.length;he++){let Le=N[he],qe=T[he];if(Le!==null&&qe!==void 0)qe.update(Le,ue,l||r)}if(st)st(j,ue);if(ue.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:ue});g=null}let lt=new ap;lt.setAnimationLoop(Lt),this.setAnimationLoop=function(j){st=j},this.dispose=function(){}}}var ji=new Fn,Fv=new Ct;function Ov(e,t){function n(f,m){if(f.matrixAutoUpdate===!0)f.updateMatrix();m.value.copy(f.matrix)}function i(f,m){if(m.color.getRGB(f.fogColor.value,Fc(e)),m.isFog)f.fogNear.value=m.near,f.fogFar.value=m.far;else if(m.isFogExp2)f.fogDensity.value=m.density}function s(f,m,P,S,T){if(m.isMeshBasicMaterial)r(f,m);else if(m.isMeshLambertMaterial)r(f,m);else if(m.isMeshToonMaterial)r(f,m),h(f,m);else if(m.isMeshPhongMaterial)r(f,m),d(f,m);else if(m.isMeshStandardMaterial){if(r(f,m),u(f,m),m.isMeshPhysicalMaterial)g(f,m,T)}else if(m.isMeshMatcapMaterial)r(f,m),x(f,m);else if(m.isMeshDepthMaterial)r(f,m);else if(m.isMeshDistanceMaterial)r(f,m),y(f,m);else if(m.isMeshNormalMaterial)r(f,m);else if(m.isLineBasicMaterial){if(a(f,m),m.isLineDashedMaterial)o(f,m)}else if(m.isPointsMaterial)l(f,m,P,S);else if(m.isSpriteMaterial)c(f,m);else if(m.isShadowMaterial)f.color.value.copy(m.color),f.opacity.value=m.opacity;else if(m.isShaderMaterial)m.uniformsNeedUpdate=!1}function r(f,m){if(f.opacity.value=m.opacity,m.color)f.diffuse.value.copy(m.color);if(m.emissive)f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity);if(m.map)f.map.value=m.map,n(m.map,f.mapTransform);if(m.alphaMap)f.alphaMap.value=m.alphaMap,n(m.alphaMap,f.alphaMapTransform);if(m.bumpMap){if(f.bumpMap.value=m.bumpMap,n(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Tn)f.bumpScale.value*=-1}if(m.normalMap){if(f.normalMap.value=m.normalMap,n(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Tn)f.normalScale.value.negate()}if(m.displacementMap)f.displacementMap.value=m.displacementMap,n(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias;if(m.emissiveMap)f.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,f.emissiveMapTransform);if(m.specularMap)f.specularMap.value=m.specularMap,n(m.specularMap,f.specularMapTransform);if(m.alphaTest>0)f.alphaTest.value=m.alphaTest;let P=t.get(m),{envMap:S,envMapRotation:T}=P;if(S){if(f.envMap.value=S,ji.copy(T),ji.x*=-1,ji.y*=-1,ji.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1)ji.y*=-1,ji.z*=-1;f.envMapRotation.value.setFromMatrix4(Fv.makeRotationFromEuler(ji)),f.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio}if(m.lightMap)f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,f.lightMapTransform);if(m.aoMap)f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,f.aoMapTransform)}function a(f,m){if(f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map)f.map.value=m.map,n(m.map,f.mapTransform)}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,P,S){if(f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*P,f.scale.value=S*0.5,m.map)f.map.value=m.map,n(m.map,f.uvTransform);if(m.alphaMap)f.alphaMap.value=m.alphaMap,n(m.alphaMap,f.alphaMapTransform);if(m.alphaTest>0)f.alphaTest.value=m.alphaTest}function c(f,m){if(f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map)f.map.value=m.map,n(m.map,f.mapTransform);if(m.alphaMap)f.alphaMap.value=m.alphaMap,n(m.alphaMap,f.alphaMapTransform);if(m.alphaTest>0)f.alphaTest.value=m.alphaTest}function d(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,0.0001)}function h(f,m){if(m.gradientMap)f.gradientMap.value=m.gradientMap}function u(f,m){if(f.metalness.value=m.metalness,m.metalnessMap)f.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,f.metalnessMapTransform);if(f.roughness.value=m.roughness,m.roughnessMap)f.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,f.roughnessMapTransform);if(m.envMap)f.envMapIntensity.value=m.envMapIntensity}function g(f,m,P){if(f.ior.value=m.ior,m.sheen>0){if(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap)f.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,f.sheenColorMapTransform);if(m.sheenRoughnessMap)f.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,f.sheenRoughnessMapTransform)}if(m.clearcoat>0){if(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap)f.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,f.clearcoatMapTransform);if(m.clearcoatRoughnessMap)f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform);if(m.clearcoatNormalMap){if(f.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Tn)f.clearcoatNormalScale.value.negate()}}if(m.dispersion>0)f.dispersion.value=m.dispersion;if(m.iridescence>0){if(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap)f.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,f.iridescenceMapTransform);if(m.iridescenceThicknessMap)f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform)}if(m.transmission>0){if(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=P.texture,f.transmissionSamplerSize.value.set(P.width,P.height),m.transmissionMap)f.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,f.transmissionMapTransform);if(f.thickness.value=m.thickness,m.thicknessMap)f.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,f.thicknessMapTransform);f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)}if(m.anisotropy>0){if(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap)f.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,f.anisotropyMapTransform)}if(f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap)f.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,f.specularColorMapTransform);if(m.specularIntensityMap)f.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,f.specularIntensityMapTransform)}function x(f,m){if(m.matcap)f.matcap.value=m.matcap}function y(f,m){let P=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(P.matrixWorld),f.nearDistance.value=P.shadow.camera.near,f.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Bv(e,t,n,i){let s={},r={},a=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(P,S){let T=S.program;i.uniformBlockBinding(P,T)}function c(P,S){let T=s[P.id];if(T===void 0)x(P),T=d(P),s[P.id]=T,P.addEventListener("dispose",f);let N=S.program;i.updateUBOMapping(P,N);let C=t.render.frame;if(r[P.id]!==C)u(P),r[P.id]=C}function d(P){let S=h();P.__bindingPointIndex=S;let T=e.createBuffer(),{__size:N,usage:C}=P;return e.bindBuffer(e.UNIFORM_BUFFER,T),e.bufferData(e.UNIFORM_BUFFER,N,C),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,S,T),T}function h(){for(let P=0;P<o;P++)if(a.indexOf(P)===-1)return a.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(P){let S=s[P.id],{uniforms:T,__cache:N}=P;e.bindBuffer(e.UNIFORM_BUFFER,S);for(let C=0,D=T.length;C<D;C++){let G=Array.isArray(T[C])?T[C]:[T[C]];for(let w=0,M=G.length;w<M;w++){let R=G[w];if(g(R,C,w,N)===!0){let W=R.__offset,H=Array.isArray(R.value)?R.value:[R.value],V=0;for(let ne=0;ne<H.length;ne++){let Z=H[ne],re=y(Z);if(typeof Z==="number"||typeof Z==="boolean")R.__data[0]=Z,e.bufferSubData(e.UNIFORM_BUFFER,W+V,R.__data);else if(Z.isMatrix3)R.__data[0]=Z.elements[0],R.__data[1]=Z.elements[1],R.__data[2]=Z.elements[2],R.__data[3]=0,R.__data[4]=Z.elements[3],R.__data[5]=Z.elements[4],R.__data[6]=Z.elements[5],R.__data[7]=0,R.__data[8]=Z.elements[6],R.__data[9]=Z.elements[7],R.__data[10]=Z.elements[8],R.__data[11]=0;else Z.toArray(R.__data,V),V+=re.storage/Float32Array.BYTES_PER_ELEMENT}e.bufferSubData(e.UNIFORM_BUFFER,W,R.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function g(P,S,T,N){let C=P.value,D=S+"_"+T;if(N[D]===void 0){if(typeof C==="number"||typeof C==="boolean")N[D]=C;else N[D]=C.clone();return!0}else{let G=N[D];if(typeof C==="number"||typeof C==="boolean"){if(G!==C)return N[D]=C,!0}else if(G.equals(C)===!1)return G.copy(C),!0}return!1}function x(P){let S=P.uniforms,T=0,N=16;for(let D=0,G=S.length;D<G;D++){let w=Array.isArray(S[D])?S[D]:[S[D]];for(let M=0,R=w.length;M<R;M++){let W=w[M],H=Array.isArray(W.value)?W.value:[W.value];for(let V=0,ne=H.length;V<ne;V++){let Z=H[V],re=y(Z),q=T%N,me=q%re.boundary,xe=q+me;if(T+=me,xe!==0&&N-xe<re.storage)T+=N-xe;W.__data=new Float32Array(re.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=T,T+=re.storage}}}let C=T%N;if(C>0)T+=N-C;return P.__size=T,P.__cache={},this}function y(P){let S={boundary:0,storage:0};if(typeof P==="number"||typeof P==="boolean")S.boundary=4,S.storage=4;else if(P.isVector2)S.boundary=8,S.storage=8;else if(P.isVector3||P.isColor)S.boundary=16,S.storage=12;else if(P.isVector4)S.boundary=16,S.storage=16;else if(P.isMatrix3)S.boundary=48,S.storage=48;else if(P.isMatrix4)S.boundary=64,S.storage=64;else if(P.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P);return S}function f(P){let S=P.target;S.removeEventListener("dispose",f);let T=a.indexOf(S.__bindingPointIndex);a.splice(T,1),e.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let P in s)e.deleteBuffer(s[P]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}class dd{constructor(e={}){let{canvas:t=Ru(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;let g=new Uint32Array(4),x=new Int32Array(4),y=null,f=null,m=[],P=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,T=!1;this._outputColorSpace=wi;let N=0,C=0,D=null,G=-1,w=null,M=new _t,R=new _t,W=null,H=new at(0),V=0,{width:ne,height:Z}=t,re=1,q=null,me=null,xe=new _t(0,0,ne,Z),Ve=new _t(0,0,ne,Z),st=!1,Lt=new Nr,lt=!1,j=!1,ue=new Ct,he=new F,Le=new _t,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ye=!1;function Nt(){return D===null?re:1}let A=n;function Mt(b,k){return t.getContext(b,k)}try{let b={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${Ch}`);if(t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",be,!1),A===null){if(A=Mt("webgl2",b),A===null)if(Mt("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Je,ze,Ce,bt,Ie,Oe,Ft,Ut,Pt,E,v,O,J,ie,Y,Ee,ce,Re,We,oe,ve,Pe,De,_e;function Ke(){if(Je=new iy(A),Je.init(),Pe=new Nv(A,Je),ze=new J0(A,Je,e,Pe),Ce=new Lv(A,Je),ze.reversedDepthBuffer&&h)Ce.buffers.depth.setReversed(!0);bt=new ay(A),Ie=new _v,Oe=new Dv(A,Je,Ce,Ie,ze,Pe,bt),Ft=new j0(S),Ut=new ny(S),Pt=new um(A),De=new Y0(A,Pt),E=new sy(A,Pt,bt,De),v=new ly(A,E,Pt,bt),We=new oy(A,ze,Oe),Ee=new K0(Ie),O=new vv(S,Ft,Ut,Je,ze,De,Ee),J=new Ov(S,Ie),ie=new bv,Y=new Av(Je),Re=new q0(S,Ft,Ut,Ce,v,u,o),ce=new Pv(S,v,ze),_e=new Bv(A,bt,ze,Ce),oe=new Z0(A,Je,bt),ve=new ry(A,Je,bt),bt.programs=O.programs,S.capabilities=ze,S.extensions=Je,S.properties=Ie,S.renderLists=ie,S.shadowMap=ce,S.state=Ce,S.info=bt}Ke();let I=new yp(S,A);this.xr=I,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let b=Je.get("WEBGL_lose_context");if(b)b.loseContext()},this.forceContextRestore=function(){let b=Je.get("WEBGL_lose_context");if(b)b.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(b){if(b===void 0)return;re=b,this.setSize(ne,Z,!1)},this.getSize=function(b){return b.set(ne,Z)},this.setSize=function(b,k,B=!0){if(I.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(ne=b,Z=k,t.width=Math.floor(b*re),t.height=Math.floor(k*re),B===!0)t.style.width=b+"px",t.style.height=k+"px";this.setViewport(0,0,b,k)},this.getDrawingBufferSize=function(b){return b.set(ne*re,Z*re).floor()},this.setDrawingBufferSize=function(b,k,B){ne=b,Z=k,re=B,t.width=Math.floor(b*B),t.height=Math.floor(k*B),this.setViewport(0,0,b,k)},this.getCurrentViewport=function(b){return b.copy(M)},this.getViewport=function(b){return b.copy(xe)},this.setViewport=function(b,k,B,z){if(b.isVector4)xe.set(b.x,b.y,b.z,b.w);else xe.set(b,k,B,z);Ce.viewport(M.copy(xe).multiplyScalar(re).round())},this.getScissor=function(b){return b.copy(Ve)},this.setScissor=function(b,k,B,z){if(b.isVector4)Ve.set(b.x,b.y,b.z,b.w);else Ve.set(b,k,B,z);Ce.scissor(R.copy(Ve).multiplyScalar(re).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(b){Ce.setScissorTest(st=b)},this.setOpaqueSort=function(b){q=b},this.setTransparentSort=function(b){me=b},this.getClearColor=function(b){return b.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(b=!0,k=!0,B=!0){let z=0;if(b){let U=!1;if(D!==null){let ae=D.texture.format;U=ae===ec||ae===Ql||ae===jl}if(U){let ae=D.texture.type,pe=ae===Si||ae===ks||ae===wr||ae===Fs||ae===Jl||ae===Kl,Ae=Re.getClearColor(),ge=Re.getClearAlpha(),{r:Ue,g:Be,b:Ne}=Ae;if(pe)g[0]=Ue,g[1]=Be,g[2]=Ne,g[3]=ge,A.clearBufferuiv(A.COLOR,0,g);else x[0]=Ue,x[1]=Be,x[2]=Ne,x[3]=ge,A.clearBufferiv(A.COLOR,0,x)}else z|=A.COLOR_BUFFER_BIT}if(k)z|=A.DEPTH_BUFFER_BIT;if(B)z|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);A.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Re.dispose(),ie.dispose(),Y.dispose(),Ie.dispose(),Ft.dispose(),Ut.dispose(),v.dispose(),De.dispose(),_e.dispose(),O.dispose(),I.dispose(),I.removeEventListener("sessionstart",jt),I.removeEventListener("sessionend",hn),un.stop()};function fe(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let b=bt.autoReset,k=ce.enabled,B=ce.autoUpdate,z=ce.needsUpdate,U=ce.type;Ke(),bt.autoReset=b,ce.enabled=k,ce.autoUpdate=B,ce.needsUpdate=z,ce.type=U}function be(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function se(b){let k=b.target;k.removeEventListener("dispose",se),Q(k)}function Q(b){Te(b),Ie.remove(b)}function Te(b){let k=Ie.get(b).programs;if(k!==void 0){if(k.forEach(function(B){O.releaseProgram(B)}),b.isShaderMaterial)O.releaseShaderCache(b)}}this.renderBufferDirect=function(b,k,B,z,U,ae){if(k===null)k=qe;let pe=U.isMesh&&U.matrixWorld.determinant()<0,Ae=ur(b,k,B,z,U);Ce.setMaterial(z,pe);let ge=B.index,Ue=1;if(z.wireframe===!0){if(ge=E.getWireframeAttribute(B),ge===void 0)return;Ue=2}let Be=B.drawRange,Ne=B.attributes.position,tt=Be.start*Ue,pt=(Be.start+Be.count)*Ue;if(ae!==null)tt=Math.max(tt,ae.start*Ue),pt=Math.min(pt,(ae.start+ae.count)*Ue);if(ge!==null)tt=Math.max(tt,0),pt=Math.min(pt,ge.count);else if(Ne!==void 0&&Ne!==null)tt=Math.max(tt,0),pt=Math.min(pt,Ne.count);let Tt=pt-tt;if(Tt<0||Tt===1/0)return;De.setup(U,z,Ae,B,ge);let yt,mt=oe;if(ge!==null)yt=Pt.get(ge),mt=ve,mt.setIndex(yt);if(U.isMesh)if(z.wireframe===!0)Ce.setLineWidth(z.wireframeLinewidth*Nt()),mt.setMode(A.LINES);else mt.setMode(A.TRIANGLES);else if(U.isLine){let ke=z.linewidth;if(ke===void 0)ke=1;if(Ce.setLineWidth(ke*Nt()),U.isLineSegments)mt.setMode(A.LINES);else if(U.isLineLoop)mt.setMode(A.LINE_LOOP);else mt.setMode(A.LINE_STRIP)}else if(U.isPoints)mt.setMode(A.POINTS);else if(U.isSprite)mt.setMode(A.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Rs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(!Je.get("WEBGL_multi_draw")){let{_multiDrawStarts:ke,_multiDrawCounts:wt,_multiDrawCount:ct}=U,Dt=ge?Pt.get(ge).bytesPerElement:1,Yn=Ie.get(z).currentProgram.getUniforms();for(let $t=0;$t<ct;$t++)Yn.setValue(A,"_gl_DrawID",$t),mt.render(ke[$t]/Dt,wt[$t])}else mt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else if(U.isInstancedMesh)mt.renderInstances(tt,Tt,U.count);else if(B.isInstancedBufferGeometry){let ke=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,wt=Math.min(B.instanceCount,ke);mt.renderInstances(tt,Tt,wt)}else mt.render(tt,Tt)};function Xe(b,k,B){if(b.transparent===!0&&b.side===xn&&b.forceSinglePass===!1)b.side=Tn,b.needsUpdate=!0,Oi(b,k,B),b.side=Ps,b.needsUpdate=!0,Oi(b,k,B),b.side=xn;else Oi(b,k,B)}this.compile=function(b,k,B=null){if(B===null)B=b;if(f=Y.get(B),f.init(k),P.push(f),B.traverseVisible(function(U){if(U.isLight&&U.layers.test(k.layers)){if(f.pushLight(U),U.castShadow)f.pushShadow(U)}}),b!==B)b.traverseVisible(function(U){if(U.isLight&&U.layers.test(k.layers)){if(f.pushLight(U),U.castShadow)f.pushShadow(U)}});f.setupLights();let z=new Set;return b.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let ae=U.material;if(ae)if(Array.isArray(ae))for(let pe=0;pe<ae.length;pe++){let Ae=ae[pe];Xe(Ae,B,U),z.add(Ae)}else Xe(ae,B,U),z.add(ae)}),f=P.pop(),z},this.compileAsync=function(b,k,B=null){let z=this.compile(b,k,B);return new Promise((U)=>{function ae(){if(z.forEach(function(pe){if(Ie.get(pe).currentProgram.isReady())z.delete(pe)}),z.size===0){U(b);return}setTimeout(ae,10)}if(Je.get("KHR_parallel_shader_compile")!==null)ae();else setTimeout(ae,10)})};let rt=null;function ft(b){if(rt)rt(b)}function jt(){un.stop()}function hn(){un.start()}let un=new ap;if(un.setAnimationLoop(ft),typeof self<"u")un.setContext(self);this.setAnimationLoop=function(b){rt=b,I.setAnimationLoop(b),b===null?un.stop():un.start()},I.addEventListener("sessionstart",jt),I.addEventListener("sessionend",hn),this.render=function(b,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(b.matrixWorldAutoUpdate===!0)b.updateMatrixWorld();if(k.parent===null&&k.matrixWorldAutoUpdate===!0)k.updateMatrixWorld();if(I.enabled===!0&&I.isPresenting===!0){if(I.cameraAutoUpdate===!0)I.updateCamera(k);k=I.getCamera()}if(b.isScene===!0)b.onBeforeRender(S,b,k,D);if(f=Y.get(b,P.length),f.init(k),P.push(f),ue.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Lt.setFromProjectionMatrix(ue,Lc,k.reversedDepth),j=this.localClippingEnabled,lt=Ee.init(this.clippingPlanes,j),y=ie.get(b,m.length),y.init(),m.push(y),I.enabled===!0&&I.isPresenting===!0){let ae=S.xr.getDepthSensingMesh();if(ae!==null)ps(ae,k,-1/0,S.sortObjects)}if(ps(b,k,0,S.sortObjects),y.finish(),S.sortObjects===!0)y.sort(q,me);if(Ye=I.enabled===!1||I.isPresenting===!1||I.hasDepthSensing()===!1,Ye)Re.addToRenderList(y,b);if(this.info.render.frame++,lt===!0)Ee.beginShadows();let B=f.state.shadowsArray;if(ce.render(B,b,k),lt===!0)Ee.endShadows();if(this.info.autoReset===!0)this.info.reset();let z=y.opaque,U=y.transmissive;if(f.setupLights(),k.isArrayCamera){let ae=k.cameras;if(U.length>0)for(let pe=0,Ae=ae.length;pe<Ae;pe++){let ge=ae[pe];Cn(z,U,b,ge)}if(Ye)Re.render(b);for(let pe=0,Ae=ae.length;pe<Ae;pe++){let ge=ae[pe];fi(y,b,ge,ge.viewport)}}else{if(U.length>0)Cn(z,U,b,k);if(Ye)Re.render(b);fi(y,b,k)}if(D!==null&&C===0)Oe.updateMultisampleRenderTarget(D),Oe.updateRenderTargetMipmap(D);if(b.isScene===!0)b.onAfterRender(S,b,k);if(De.resetDefaultState(),G=-1,w=null,P.pop(),P.length>0){if(f=P[P.length-1],lt===!0)Ee.setGlobalState(S.clippingPlanes,f.state.camera)}else f=null;if(m.pop(),m.length>0)y=m[m.length-1];else y=null};function ps(b,k,B,z){if(b.visible===!1)return;if(b.layers.test(k.layers)){if(b.isGroup)B=b.renderOrder;else if(b.isLOD){if(b.autoUpdate===!0)b.update(k)}else if(b.isLight){if(f.pushLight(b),b.castShadow)f.pushShadow(b)}else if(b.isSprite){if(!b.frustumCulled||Lt.intersectsSprite(b)){if(z)Le.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ue);let pe=v.update(b),Ae=b.material;if(Ae.visible)y.push(b,pe,Ae,B,Le.z,null)}}else if(b.isMesh||b.isLine||b.isPoints){if(!b.frustumCulled||Lt.intersectsObject(b)){let pe=v.update(b),Ae=b.material;if(z){if(b.boundingSphere!==void 0){if(b.boundingSphere===null)b.computeBoundingSphere();Le.copy(b.boundingSphere.center)}else{if(pe.boundingSphere===null)pe.computeBoundingSphere();Le.copy(pe.boundingSphere.center)}Le.applyMatrix4(b.matrixWorld).applyMatrix4(ue)}if(Array.isArray(Ae)){let ge=pe.groups;for(let Ue=0,Be=ge.length;Ue<Be;Ue++){let Ne=ge[Ue],tt=Ae[Ne.materialIndex];if(tt&&tt.visible)y.push(b,pe,tt,B,Le.z,Ne)}}else if(Ae.visible)y.push(b,pe,Ae,B,Le.z,null)}}}let ae=b.children;for(let pe=0,Ae=ae.length;pe<Ae;pe++)ps(ae[pe],k,B,z)}function fi(b,k,B,z){let{opaque:U,transmissive:ae,transparent:pe}=b;if(f.setupLightsView(B),lt===!0)Ee.setGlobalState(S.clippingPlanes,B);if(z)Ce.viewport(M.copy(z));if(U.length>0)fs(U,k,B);if(ae.length>0)fs(ae,k,B);if(pe.length>0)fs(pe,k,B);Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function Cn(b,k,B,z){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;if(f.state.transmissionRenderTarget[z.id]===void 0)f.state.transmissionRenderTarget[z.id]=new si(1,1,{generateMipmaps:!0,type:Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float")?Er:Si,minFilter:Us,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace});let ae=f.state.transmissionRenderTarget[z.id],pe=z.viewport||M;ae.setSize(pe.z*S.transmissionResolutionScale,pe.w*S.transmissionResolutionScale);let Ae=S.getRenderTarget(),ge=S.getActiveCubeFace(),Ue=S.getActiveMipmapLevel();if(S.setRenderTarget(ae),S.getClearColor(H),V=S.getClearAlpha(),V<1)S.setClearColor(16777215,0.5);if(S.clear(),Ye)Re.render(B);let Be=S.toneMapping;S.toneMapping=ii;let Ne=z.viewport;if(z.viewport!==void 0)z.viewport=void 0;if(f.setupLightsView(z),lt===!0)Ee.setGlobalState(S.clippingPlanes,z);if(fs(b,B,z),Oe.updateMultisampleRenderTarget(ae),Oe.updateRenderTargetMipmap(ae),Je.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let pt=0,Tt=k.length;pt<Tt;pt++){let yt=k[pt],{object:mt,geometry:ke,material:wt,group:ct}=yt;if(wt.side===xn&&mt.layers.test(z.layers)){let Dt=wt.side;wt.side=Tn,wt.needsUpdate=!0,Sa(mt,B,z,ke,wt,ct),wt.side=Dt,wt.needsUpdate=!0,tt=!0}}if(tt===!0)Oe.updateMultisampleRenderTarget(ae),Oe.updateRenderTargetMipmap(ae)}if(S.setRenderTarget(Ae,ge,Ue),S.setClearColor(H,V),Ne!==void 0)z.viewport=Ne;S.toneMapping=Be}function fs(b,k,B){let z=k.isScene===!0?k.overrideMaterial:null;for(let U=0,ae=b.length;U<ae;U++){let pe=b[U],{object:Ae,geometry:ge,group:Ue,material:Be}=pe;if(Be.allowOverride===!0&&z!==null)Be=z;if(Ae.layers.test(B.layers))Sa(Ae,k,B,ge,Be,Ue)}}function Sa(b,k,B,z,U,ae){if(b.onBeforeRender(S,k,B,z,U,ae),b.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),U.onBeforeRender(S,k,B,z,b,ae),U.transparent===!0&&U.side===xn&&U.forceSinglePass===!1)U.side=Tn,U.needsUpdate=!0,S.renderBufferDirect(B,k,z,U,b,ae),U.side=Ps,U.needsUpdate=!0,S.renderBufferDirect(B,k,z,U,b,ae),U.side=xn;else S.renderBufferDirect(B,k,z,U,b,ae);b.onAfterRender(S,k,B,z,U,ae)}function Oi(b,k,B){if(k.isScene!==!0)k=qe;let z=Ie.get(b),U=f.state.lights,ae=f.state.shadowsArray,pe=U.state.version,Ae=O.getParameters(b,U.state,ae,k,B),ge=O.getProgramCacheKey(Ae),Ue=z.programs;if(z.environment=b.isMeshStandardMaterial?k.environment:null,z.fog=k.fog,z.envMap=(b.isMeshStandardMaterial?Ut:Ft).get(b.envMap||z.environment),z.envMapRotation=z.environment!==null&&b.envMap===null?k.environmentRotation:b.envMapRotation,Ue===void 0)b.addEventListener("dispose",se),Ue=new Map,z.programs=Ue;let Be=Ue.get(ge);if(Be!==void 0){if(z.currentProgram===Be&&z.lightsStateVersion===pe)return ms(b,Ae),Be}else Ae.uniforms=O.getUniforms(b),b.onBeforeCompile(Ae,S),Be=O.acquireProgram(Ae,ge),Ue.set(ge,Be),z.uniforms=Ae.uniforms;let Ne=z.uniforms;if(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)Ne.clippingPlanes=Ee.uniform;if(ms(b,Ae),z.needsLights=pl(b),z.lightsStateVersion=pe,z.needsLights)Ne.ambientLightColor.value=U.state.ambient,Ne.lightProbe.value=U.state.probe,Ne.directionalLights.value=U.state.directional,Ne.directionalLightShadows.value=U.state.directionalShadow,Ne.spotLights.value=U.state.spot,Ne.spotLightShadows.value=U.state.spotShadow,Ne.rectAreaLights.value=U.state.rectArea,Ne.ltc_1.value=U.state.rectAreaLTC1,Ne.ltc_2.value=U.state.rectAreaLTC2,Ne.pointLights.value=U.state.point,Ne.pointLightShadows.value=U.state.pointShadow,Ne.hemisphereLights.value=U.state.hemi,Ne.directionalShadowMap.value=U.state.directionalShadowMap,Ne.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Ne.spotShadowMap.value=U.state.spotShadowMap,Ne.spotLightMatrix.value=U.state.spotLightMatrix,Ne.spotLightMap.value=U.state.spotLightMap,Ne.pointShadowMap.value=U.state.pointShadowMap,Ne.pointShadowMatrix.value=U.state.pointShadowMatrix;return z.currentProgram=Be,z.uniformsList=null,Be}function Ma(b){if(b.uniformsList===null){let k=b.currentProgram.getUniforms();b.uniformsList=zr.seqWithValue(k.seq,b.uniforms)}return b.uniformsList}function ms(b,k){let B=Ie.get(b);B.outputColorSpace=k.outputColorSpace,B.batching=k.batching,B.batchingColor=k.batchingColor,B.instancing=k.instancing,B.instancingColor=k.instancingColor,B.instancingMorph=k.instancingMorph,B.skinning=k.skinning,B.morphTargets=k.morphTargets,B.morphNormals=k.morphNormals,B.morphColors=k.morphColors,B.morphTargetsCount=k.morphTargetsCount,B.numClippingPlanes=k.numClippingPlanes,B.numIntersection=k.numClipIntersection,B.vertexAlphas=k.vertexAlphas,B.vertexTangents=k.vertexTangents,B.toneMapping=k.toneMapping}function ur(b,k,B,z,U){if(k.isScene!==!0)k=qe;Oe.resetTextureUnits();let ae=k.fog,pe=z.isMeshStandardMaterial?k.environment:null,Ae=D===null?S.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Ar,ge=(z.isMeshStandardMaterial?Ut:Ft).get(z.envMap||pe),Ue=z.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Be=!!B.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ne=!!B.morphAttributes.position,tt=!!B.morphAttributes.normal,pt=!!B.morphAttributes.color,Tt=ii;if(z.toneMapped){if(D===null||D.isXRRenderTarget===!0)Tt=S.toneMapping}let yt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,mt=yt!==void 0?yt.length:0,ke=Ie.get(z),wt=f.state.lights;if(lt===!0){if(j===!0||b!==w){let L=b===w&&z.id===G;Ee.setState(z,b,L)}}let ct=!1;if(z.version===ke.__version){if(ke.needsLights&&ke.lightsStateVersion!==wt.state.version)ct=!0;else if(ke.outputColorSpace!==Ae)ct=!0;else if(U.isBatchedMesh&&ke.batching===!1)ct=!0;else if(!U.isBatchedMesh&&ke.batching===!0)ct=!0;else if(U.isBatchedMesh&&ke.batchingColor===!0&&U.colorTexture===null)ct=!0;else if(U.isBatchedMesh&&ke.batchingColor===!1&&U.colorTexture!==null)ct=!0;else if(U.isInstancedMesh&&ke.instancing===!1)ct=!0;else if(!U.isInstancedMesh&&ke.instancing===!0)ct=!0;else if(U.isSkinnedMesh&&ke.skinning===!1)ct=!0;else if(!U.isSkinnedMesh&&ke.skinning===!0)ct=!0;else if(U.isInstancedMesh&&ke.instancingColor===!0&&U.instanceColor===null)ct=!0;else if(U.isInstancedMesh&&ke.instancingColor===!1&&U.instanceColor!==null)ct=!0;else if(U.isInstancedMesh&&ke.instancingMorph===!0&&U.morphTexture===null)ct=!0;else if(U.isInstancedMesh&&ke.instancingMorph===!1&&U.morphTexture!==null)ct=!0;else if(ke.envMap!==ge)ct=!0;else if(z.fog===!0&&ke.fog!==ae)ct=!0;else if(ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==Ee.numPlanes||ke.numIntersection!==Ee.numIntersection))ct=!0;else if(ke.vertexAlphas!==Ue)ct=!0;else if(ke.vertexTangents!==Be)ct=!0;else if(ke.morphTargets!==Ne)ct=!0;else if(ke.morphNormals!==tt)ct=!0;else if(ke.morphColors!==pt)ct=!0;else if(ke.toneMapping!==Tt)ct=!0;else if(ke.morphTargetsCount!==mt)ct=!0}else ct=!0,ke.__version=z.version;let Dt=ke.currentProgram;if(ct===!0)Dt=Oi(z,k,U);let Yn=!1,$t=!1,Rn=!1,St=Dt.getUniforms(),pn=ke.uniforms;if(Ce.useProgram(Dt.program))Yn=!0,$t=!0,Rn=!0;if(z.id!==G)G=z.id,$t=!0;if(Yn||w!==b){if(Ce.buffers.depth.getReversed()&&b.reversedDepth!==!0)b._reversedDepth=!0,b.updateProjectionMatrix();St.setValue(A,"projectionMatrix",b.projectionMatrix),St.setValue(A,"viewMatrix",b.matrixWorldInverse);let X=St.map.cameraPosition;if(X!==void 0)X.setValue(A,he.setFromMatrixPosition(b.matrixWorld));if(ze.logarithmicDepthBuffer)St.setValue(A,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2));if(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)St.setValue(A,"isOrthographic",b.isOrthographicCamera===!0);if(w!==b)w=b,$t=!0,Rn=!0}if(U.isSkinnedMesh){St.setOptional(A,U,"bindMatrix"),St.setOptional(A,U,"bindMatrixInverse");let L=U.skeleton;if(L){if(L.boneTexture===null)L.computeBoneTexture();St.setValue(A,"boneTexture",L.boneTexture,Oe)}}if(U.isBatchedMesh){if(St.setOptional(A,U,"batchingTexture"),St.setValue(A,"batchingTexture",U._matricesTexture,Oe),St.setOptional(A,U,"batchingIdTexture"),St.setValue(A,"batchingIdTexture",U._indirectTexture,Oe),St.setOptional(A,U,"batchingColorTexture"),U._colorsTexture!==null)St.setValue(A,"batchingColorTexture",U._colorsTexture,Oe)}let _=B.morphAttributes;if(_.position!==void 0||_.normal!==void 0||_.color!==void 0)We.update(U,B,Dt);if($t||ke.receiveShadow!==U.receiveShadow)ke.receiveShadow=U.receiveShadow,St.setValue(A,"receiveShadow",U.receiveShadow);if(z.isMeshGouraudMaterial&&z.envMap!==null)pn.envMap.value=ge,pn.flipEnvMap.value=ge.isCubeTexture&&ge.isRenderTargetTexture===!1?-1:1;if(z.isMeshStandardMaterial&&z.envMap===null&&k.environment!==null)pn.envMapIntensity.value=k.environmentIntensity;if($t){if(St.setValue(A,"toneMappingExposure",S.toneMappingExposure),ke.needsLights)ul(pn,Rn);if(ae&&z.fog===!0)J.refreshFogUniforms(pn,ae);J.refreshMaterialUniforms(pn,z,re,Z,f.state.transmissionRenderTarget[b.id]),zr.upload(A,Ma(ke),pn,Oe)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0)zr.upload(A,Ma(ke),pn,Oe),z.uniformsNeedUpdate=!1;if(z.isSpriteMaterial)St.setValue(A,"center",U.center);if(St.setValue(A,"modelViewMatrix",U.modelViewMatrix),St.setValue(A,"normalMatrix",U.normalMatrix),St.setValue(A,"modelMatrix",U.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let L=z.uniformsGroups;for(let X=0,ee=L.length;X<ee;X++){let Se=L[X];_e.update(Se,Dt),_e.bind(Se,Dt)}}return Dt}function ul(b,k){b.ambientLightColor.needsUpdate=k,b.lightProbe.needsUpdate=k,b.directionalLights.needsUpdate=k,b.directionalLightShadows.needsUpdate=k,b.pointLights.needsUpdate=k,b.pointLightShadows.needsUpdate=k,b.spotLights.needsUpdate=k,b.spotLightShadows.needsUpdate=k,b.rectAreaLights.needsUpdate=k,b.hemisphereLights.needsUpdate=k}function pl(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(b,k,B){let z=Ie.get(b);if(z.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1)z.__useRenderToTexture=!1;Ie.get(b.texture).__webglTexture=k,Ie.get(b.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:B,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,k){let B=Ie.get(b);B.__webglFramebuffer=k,B.__useDefaultFramebuffer=k===void 0};let fl=A.createFramebuffer();this.setRenderTarget=function(b,k=0,B=0){D=b,N=k,C=B;let z=!0,U=null,ae=!1,pe=!1;if(b){let ge=Ie.get(b);if(ge.__useDefaultFramebuffer!==void 0)Ce.bindFramebuffer(A.FRAMEBUFFER,null),z=!1;else if(ge.__webglFramebuffer===void 0)Oe.setupRenderTarget(b);else if(ge.__hasExternalTextures)Oe.rebindTextures(b,Ie.get(b.texture).__webglTexture,Ie.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ne=b.depthTexture;if(ge.__boundDepthTexture!==Ne){if(Ne!==null&&Ie.has(Ne)&&(b.width!==Ne.image.width||b.height!==Ne.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(b)}}let Ue=b.texture;if(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)pe=!0;let Be=Ie.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget){if(Array.isArray(Be[k]))U=Be[k][B];else U=Be[k];ae=!0}else if(b.samples>0&&Oe.useMultisampledRTT(b)===!1)U=Ie.get(b).__webglMultisampledFramebuffer;else if(Array.isArray(Be))U=Be[B];else U=Be;M.copy(b.viewport),R.copy(b.scissor),W=b.scissorTest}else M.copy(xe).multiplyScalar(re).floor(),R.copy(Ve).multiplyScalar(re).floor(),W=st;if(B!==0)U=fl;if(Ce.bindFramebuffer(A.FRAMEBUFFER,U)&&z)Ce.drawBuffers(b,U);if(Ce.viewport(M),Ce.scissor(R),Ce.setScissorTest(W),ae){let ge=Ie.get(b.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+k,ge.__webglTexture,B)}else if(pe){let ge=k;for(let Ue=0;Ue<b.textures.length;Ue++){let Be=Ie.get(b.textures[Ue]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Ue,Be.__webglTexture,B,ge)}}else if(b!==null&&B!==0){let ge=Ie.get(b.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,ge.__webglTexture,B)}G=-1},this.readRenderTargetPixels=function(b,k,B,z,U,ae,pe,Ae=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Ie.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&pe!==void 0)ge=ge[pe];if(ge){Ce.bindFramebuffer(A.FRAMEBUFFER,ge);try{let Ue=b.textures[Ae],{format:Be,type:Ne}=Ue;if(!ze.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ze.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(k>=0&&k<=b.width-z&&(B>=0&&B<=b.height-U)){if(b.textures.length>1)A.readBuffer(A.COLOR_ATTACHMENT0+Ae);A.readPixels(k,B,z,U,Pe.convert(Be),Pe.convert(Ne),ae)}}finally{let Ue=D!==null?Ie.get(D).__webglFramebuffer:null;Ce.bindFramebuffer(A.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(b,k,B,z,U,ae,pe,Ae=0){if(!(b&&b.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Ie.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&pe!==void 0)ge=ge[pe];if(ge)if(k>=0&&k<=b.width-z&&(B>=0&&B<=b.height-U)){Ce.bindFramebuffer(A.FRAMEBUFFER,ge);let Ue=b.textures[Ae],{format:Be,type:Ne}=Ue;if(!ze.textureFormatReadable(Be))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ze.textureTypeReadable(Ne))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=A.createBuffer();if(A.bindBuffer(A.PIXEL_PACK_BUFFER,tt),A.bufferData(A.PIXEL_PACK_BUFFER,ae.byteLength,A.STREAM_READ),b.textures.length>1)A.readBuffer(A.COLOR_ATTACHMENT0+Ae);A.readPixels(k,B,z,U,Pe.convert(Be),Pe.convert(Ne),0);let pt=D!==null?Ie.get(D).__webglFramebuffer:null;Ce.bindFramebuffer(A.FRAMEBUFFER,pt);let Tt=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Pu(A,Tt,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,tt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,ae),A.deleteBuffer(tt),A.deleteSync(Tt),ae}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,k=null,B=0){let z=Math.pow(2,-B),U=Math.floor(b.image.width*z),ae=Math.floor(b.image.height*z),pe=k!==null?k.x:0,Ae=k!==null?k.y:0;Oe.setTexture2D(b,0),A.copyTexSubImage2D(A.TEXTURE_2D,B,0,0,pe,Ae,U,ae),Ce.unbindTexture()};let ml=A.createFramebuffer(),gl=A.createFramebuffer();if(this.copyTextureToTexture=function(b,k,B=null,z=null,U=0,ae=null){if(ae===null)if(U!==0)Rs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=U,U=0;else ae=0;let pe,Ae,ge,Ue,Be,Ne,tt,pt,Tt,yt=b.isCompressedTexture?b.mipmaps[ae]:b.image;if(B!==null)pe=B.max.x-B.min.x,Ae=B.max.y-B.min.y,ge=B.isBox3?B.max.z-B.min.z:1,Ue=B.min.x,Be=B.min.y,Ne=B.isBox3?B.min.z:0;else{let _=Math.pow(2,-U);if(pe=Math.floor(yt.width*_),Ae=Math.floor(yt.height*_),b.isDataArrayTexture)ge=yt.depth;else if(b.isData3DTexture)ge=Math.floor(yt.depth*_);else ge=1;Ue=0,Be=0,Ne=0}if(z!==null)tt=z.x,pt=z.y,Tt=z.z;else tt=0,pt=0,Tt=0;let mt=Pe.convert(k.format),ke=Pe.convert(k.type),wt;if(k.isData3DTexture)Oe.setTexture3D(k,0),wt=A.TEXTURE_3D;else if(k.isDataArrayTexture||k.isCompressedArrayTexture)Oe.setTexture2DArray(k,0),wt=A.TEXTURE_2D_ARRAY;else Oe.setTexture2D(k,0),wt=A.TEXTURE_2D;A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,k.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,k.unpackAlignment);let ct=A.getParameter(A.UNPACK_ROW_LENGTH),Dt=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Yn=A.getParameter(A.UNPACK_SKIP_PIXELS),$t=A.getParameter(A.UNPACK_SKIP_ROWS),Rn=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,yt.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,yt.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Ue),A.pixelStorei(A.UNPACK_SKIP_ROWS,Be),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Ne);let St=b.isDataArrayTexture||b.isData3DTexture,pn=k.isDataArrayTexture||k.isData3DTexture;if(b.isDepthTexture){let _=Ie.get(b),L=Ie.get(k),X=Ie.get(_.__renderTarget),ee=Ie.get(L.__renderTarget);Ce.bindFramebuffer(A.READ_FRAMEBUFFER,X.__webglFramebuffer),Ce.bindFramebuffer(A.DRAW_FRAMEBUFFER,ee.__webglFramebuffer);for(let Se=0;Se<ge;Se++){if(St)A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ie.get(b).__webglTexture,U,Ne+Se),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ie.get(k).__webglTexture,ae,Tt+Se);A.blitFramebuffer(Ue,Be,pe,Ae,tt,pt,pe,Ae,A.DEPTH_BUFFER_BIT,A.NEAREST)}Ce.bindFramebuffer(A.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(U!==0||b.isRenderTargetTexture||Ie.has(b)){let _=Ie.get(b),L=Ie.get(k);Ce.bindFramebuffer(A.READ_FRAMEBUFFER,ml),Ce.bindFramebuffer(A.DRAW_FRAMEBUFFER,gl);for(let X=0;X<ge;X++){if(St)A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,_.__webglTexture,U,Ne+X);else A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,_.__webglTexture,U);if(pn)A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,L.__webglTexture,ae,Tt+X);else A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,L.__webglTexture,ae);if(U!==0)A.blitFramebuffer(Ue,Be,pe,Ae,tt,pt,pe,Ae,A.COLOR_BUFFER_BIT,A.NEAREST);else if(pn)A.copyTexSubImage3D(wt,ae,tt,pt,Tt+X,Ue,Be,pe,Ae);else A.copyTexSubImage2D(wt,ae,tt,pt,Ue,Be,pe,Ae)}Ce.bindFramebuffer(A.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(pn)if(b.isDataTexture||b.isData3DTexture)A.texSubImage3D(wt,ae,tt,pt,Tt,pe,Ae,ge,mt,ke,yt.data);else if(k.isCompressedArrayTexture)A.compressedTexSubImage3D(wt,ae,tt,pt,Tt,pe,Ae,ge,mt,yt.data);else A.texSubImage3D(wt,ae,tt,pt,Tt,pe,Ae,ge,mt,ke,yt);else if(b.isDataTexture)A.texSubImage2D(A.TEXTURE_2D,ae,tt,pt,pe,Ae,mt,ke,yt.data);else if(b.isCompressedTexture)A.compressedTexSubImage2D(A.TEXTURE_2D,ae,tt,pt,yt.width,yt.height,mt,yt.data);else A.texSubImage2D(A.TEXTURE_2D,ae,tt,pt,pe,Ae,mt,ke,yt);if(A.pixelStorei(A.UNPACK_ROW_LENGTH,ct),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Dt),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Yn),A.pixelStorei(A.UNPACK_SKIP_ROWS,$t),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Rn),ae===0&&k.generateMipmaps)A.generateMipmap(wt);Ce.unbindTexture()},this.initRenderTarget=function(b){if(Ie.get(b).__webglFramebuffer===void 0)Oe.setupRenderTarget(b)},this.initTexture=function(b){if(b.isCubeTexture)Oe.setTextureCube(b,0);else if(b.isData3DTexture)Oe.setTexture3D(b,0);else if(b.isDataArrayTexture||b.isCompressedArrayTexture)Oe.setTexture2DArray(b,0);else Oe.setTexture2D(b,0);Ce.unbindTexture()},this.resetState=function(){N=0,C=0,D=null,Ce.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Lc}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}}var Bo="pie-duo-office-media-v01",Ao=[{id:"crystal-gold",name:"Crystal Gold",plain:"Clear glass, gold light — Cohen reference",glassBg:"rgba(20,25,40,0.45)",glassBorder:"rgba(255,233,168,0.55)",accent:"#f2c94c",glow:"#38bdf8"},{id:"electric-cobalt",name:"Electric Cobalt",plain:"Gemini glass — deep blue light",glassBg:"rgba(10,20,60,0.48)",glassBorder:"rgba(125,211,252,0.6)",accent:"#38bdf8",glow:"#2563eb"},{id:"magenta-sunset",name:"Magenta Sunset",plain:"Gemini glass — pink and violet dusk",glassBg:"rgba(50,12,45,0.48)",glassBorder:"rgba(249,168,212,0.6)",accent:"#f472b6",glow:"#a855f7"},{id:"emerald-abyss",name:"Emerald Abyss",plain:"Gemini glass — deep green water",glassBg:"rgba(4,40,34,0.48)",glassBorder:"rgba(110,231,183,0.6)",accent:"#2dd4bf",glow:"#059669"},{id:"amber-neon",name:"Amber Neon",plain:"Gemini glass — warm amber glow",glassBg:"rgba(45,28,4,0.48)",glassBorder:"rgba(252,211,77,0.62)",accent:"#fbbf24",glow:"#f97316"}];function hd(e){return Ao.find((t)=>t.id===e)??Ao[0]}var Vr=[{id:"crystal-clear",name:"Crystal Clear",hex:"#e8f4ff",opacity:0.34},{id:"dawn-desert-gold",name:"Dawn Desert Gold",hex:"#f2c94c",opacity:0.42},{id:"earth-brown",name:"Earth Brown",hex:"#a9744f",opacity:0.46},{id:"stone-gray",name:"Stone Gray",hex:"#9aa7b4",opacity:0.44},{id:"river-teal",name:"River Teal",hex:"#14b8a6",opacity:0.44},{id:"sky-blue",name:"Sky Blue",hex:"#38bdf8",opacity:0.42},{id:"ember-red",name:"Ember Red",hex:"#ef4444",opacity:0.44},{id:"crown-amethyst-violet",name:"Crown Amethyst Violet",hex:"#a855f7",opacity:0.44}];function is(e){return Vr.find((t)=>t.id===e)??Vr[0]}var Vs=[{id:"library",name:"Library",plain:"Bookcases — translucent colour-coded spines, gold crosses",bg:"#2a1f16",panel:"#4a3421",accent:"#f2c94c",pattern:"shelves"},{id:"gallery",name:"Gallery",plain:"Journey panels and Christian art in gold frames",bg:"#1c2745",panel:"#2c3d6b",accent:"#ffe9a8",pattern:"frames"},{id:"academy",name:"Academy Board",plain:"Hebrew letters board — Alef to Tav, living allies",bg:"#12362e",panel:"#1c5548",accent:"#a7f3d0",pattern:"letters"},{id:"storehouse",name:"Storehouse Shelf",plain:"Cards and clear cartridges on shelves — enquiries only",bg:"#33241a",panel:"#5a4030",accent:"#fbbf24",pattern:"shelf-cards"},{id:"garden",name:"Garden Window",plain:"Window to green hills and morning light",bg:"#173a2e",panel:"#7dd3a8",accent:"#fef3c7",pattern:"window"},{id:"starfield",name:"Starfield Glass",plain:"Translucent glass to the stars — Gemini sky",bg:"#070d24",panel:"#16265c",accent:"#7dd3fc",pattern:"stars"},{id:"quiet",name:"Quiet Plain",plain:"Calm plain wall, one gold cross — nothing shouting",bg:"#232c42",panel:"#2e3a58",accent:"#f2c94c",pattern:"cross"},{id:"zen-calm",name:"Zen Calm",plain:"Quiet garden wall — bamboo, stones, still water, gold cross light",bg:"#10241f",panel:"#1d3d33",accent:"#f2c94c",pattern:"zen"},{id:"jerusalem-sunset",name:"Jerusalem Sunset",plain:"Stone city at sunset, golden dome, lit windows — reference backdrop",bg:"#2a1c3e",panel:"#6b4a3a",accent:"#f2c94c",pattern:"city"}];function ud(e){return Vs.find((t)=>t.id===e)??Vs[0]}var zo={id:"zen-calm",name:"Zen Calm",plain:"Quiet 3D garden around Pie Duo — bamboo, stone lanterns, still pond, raked rings, slow breathing gold light. Be a light. Be saved.",garden:["bamboo","stone lanterns","still pond","raked gravel rings","smooth stones","soft mist","breathing gold light"],breathMs:8000};function xp(e,t){if(t||!Number.isFinite(e))return 0.5;return 0.5+0.5*Math.sin(e/zo.breathMs*Math.PI*2)}function ss(e){let t=typeof e==="number"&&Number.isFinite(e)?e:174;return Math.max(0,Math.min(180,t))+0}function bp(e){return Math.round(Math.max(0,Math.min(44,(180-ss(e))*0.28))*10)/10}function Kr(e){let t=e&&typeof e==="object"?e:{},n=t.gestureFix032!==!0||t.gestureFix041!==!0,i=Xn.some((s)=>s.id===t.cartLoaded)?String(t.cartLoaded):null;return{saveVersion:13,glass:hd(t.glass).id,shell:is(t.shell).id,labels:t.labels!==!1,sound:t.sound===!0,starfield:t.starfield!==!1,hingeDeg:n?174:ss(t.hingeDeg),wallNorth:Vs.some((s)=>s.id===t.wallNorth)?String(t.wallNorth):"library",wallEntry:Vs.some((s)=>s.id===t.wallEntry)?String(t.wallEntry):"gallery",zenCalm:t.zenCalm===!0,gestureMode:n?"fun":t.gestureMode==="custom"?"custom":$r(t.gestureMode).id,gestures:n?Gr(null,"fun"):t.gestureMode==="custom"?Gr(t.gestures,"custom"):Gr(null,$r(t.gestureMode).id),deviceYaw:n?0:Xr(t.deviceYaw),devicePitch:n?0:qr(t.devicePitch),gestureFix032:!0,gestureFix041:!0,idleStyle:Vo(t.idleStyle).id,screenSize:t.fillScreen06===!0?Qr(t.screenSize).id:"fill",screenWide051:!0,fillScreen06:!0,cartLoaded:i,cartAdded:To([...To(t.cartAdded),...i?[i]:[]]),cartStamps:To([...To(t.cartStamps),...i?[i]:[]]),profileName:typeof t.profileName==="string"&&t.profileName.trim()?t.profileName.trim().slice(0,24):"Player 1",avatar:Zr.some((s)=>s.id===t.avatar)?String(t.avatar):"cross",lastApp:$n.some((s)=>s.id===t.lastApp)?String(t.lastApp):"home",quizRight:Vt(t.quizRight,99999),quizBest:Vt(t.quizRight,99999)>0?Math.min(Vt(t.quizBest,999),Vt(t.quizRight,99999)):Vt(t.quizBest,999),duelPlayed:Vt(t.duelPlayed,99999),duelWins:Vt(t.duelPlayed,99999)>0?Math.min(Vt(t.duelWins,99999),Vt(t.duelPlayed,99999)):Vt(t.duelWins,99999),shekels:Vt(t.shekels,999999),gemsSeen:on(t.gemsSeen,It.map((s)=>s.name)),bibleAt:ln(t.bibleAt,Ii.length),bibleMarks:Gv(t.bibleMarks,Ii.length),movieAt:ln(t.movieAt,bd.length),galleryAt:ln(t.galleryAt,Sd.length),achievementsSeen:on(t.achievementsSeen,qo.map((s)=>s.id)),favourites:on(t.favourites,$n.map((s)=>s.id)),recents:on(t.recents,$n.map((s)=>s.id)).slice(0,6),notices:Array.isArray(t.notices)?t.notices.filter((s)=>typeof s==="string"&&!s.startsWith("kind:")).map((s)=>s.slice(0,140)).slice(0,20):[],bibleNote:typeof t.bibleNote==="string"?t.bibleNote.slice(0,500):"",charityDone:on(t.charityDone,Wr.map((s)=>s.id)),charityPaid:on([...on(t.charityPaid,Wr.map((s)=>s.id)),...Array.isArray(t.notices)?t.notices.filter((s)=>typeof s==="string"&&s.startsWith("kind:")).map((s)=>s.slice(5)):[]],Wr.map((s)=>s.id)),textSize:[100,112,125].includes(t.textSize)?t.textSize:100,enquiry:on(t.enquiry,na.map((s)=>s.name)),bookId:qs(t.bookId).id,bookSpread:On(t.bookSpread,qs(t.bookId)),bookMarks:Wv(t.bookMarks),bookTurns:Vt(t.bookTurns,99999),bookLargeText:t.bookLargeText===!0,bookPlaces:Vv(t.bookPlaces),observanceCards:Array.isArray(t.observanceCards)?on(t.observanceCards,Xs.map((s)=>s.id)):Xs.map((s)=>s.id),arMode:js(t.arMode).id,arDistance:sa(t.arDistance),arScale:Zo(t.arScale),designTab:Cd(t.designTab).id,cadView:Rd(t.cadView).id,cadExploded:t.cadExploded===!0,posterPalette:Pd(t.posterPalette).id,posterLayout:Id(t.posterLayout).id,gameSetup:Jo(t.gameSetup).id,roomPieces:on(t.roomPieces,oi.map((s)=>s.id)),roomStepsDone:on(t.roomStepsDone,oi.map((s)=>s.id)),designLetter:ln(t.designLetter,It.length),levelTiles:Ld(t.levelTiles),levelTool:Jr.some((s)=>s.id===t.levelTool)?String(t.levelTool):"path",spaceAt:gd(t.spaceAt)?.id??"space-cohenseries",lookView:pd.some((s)=>s.id===t.lookView)?t.lookView:"home",deviceScale:_d(t.deviceScale),displayOrientation:Li(t.displayOrientation).id,fullscreenPref:t.fullscreenPref===!0,screenFocus:t.screenFocus===!0,universeMode:Hv(t.universeMode).id,universeX:Lo(t.universeX,18),universeY:Lo(t.universeY,72),universeGlyphs:on(t.universeGlyphs,Yr.map((s)=>s.id)),universeScore:Vt(t.universeScore,999999),universeObjective:Vt(t.universeObjective,ts.length-1),universeLoops:Vt(t.universeLoops,99999),officeStyle:$o(t.officeStyle).id}}var Sp=[{id:"closed",label:"Closed",deg:0},{id:"laptop",label:"Laptop",deg:105},{id:"book",label:"Book",deg:135},{id:"flat",label:"Flat",deg:180}],Mp=[{id:"game",label:"Game",icon:"\uD83C\uDFAE",plain:"Quick four-battle Cluster Dual here — full Four-Card Reserve and Shalom Town in Pie Duo",live:!0},{id:"movies",label:"Movies",icon:"\uD83C\uDFAC",plain:"Giant Pie Cinema Wall panel player here — not a finished feature",live:!0},{id:"music",label:"Music",icon:"\uD83C\uDFB5",plain:"Shalom Sound Pie — your own music files, on this device, nothing uploaded",live:!0},{id:"cartridges",label:"Cartridges",icon:"\uD83D\uDC8E",plain:"Clear digital cartridges — slide one inside the Pie Duo. Physical concept only",live:!0}],pd=[{id:"screen",label:"Look at screen",plain:"Zoom to both Pie OS screens"},{id:"desk",label:"Look at desk",plain:"See the whole office / media space"},{id:"office",label:"Office side",plain:"Turn to the office — desk, monitor, lamp, skyline"},{id:"cinema",label:"Cinema side",plain:"Turn to the IMAX-type giant Pie Cinema Wall"},{id:"walls",label:"Other walls",plain:"Turn around — north and entry walls, your choices"},{id:"zen",label:"Zen Calm",plain:"Quiet 3D garden around Pie Duo — bamboo, lanterns, still pond"},{id:"home",label:"Home view",plain:"Reset — screens to you, Pie OS live"}],Co=[{id:"front",label:"Front",plain:"Both screens, gold hinge, cross emblem"},{id:"side",label:"Side",plain:"Hinge fold, thin translucent shell"},{id:"top",label:"Top",plain:"Cartridge slot and gold spine"}];function wp(e){return Co.find((t)=>t.id===e)??Co[0]}var Ep={name:"Office / Media Space",plain:"Office on one side, IMAX-type giant Pie Cinema Wall on the other, options for the other walls — Pie Duo centre, Pie OS on its screens.",motto:"Be a light. Be saved.",office:["matte walnut and veined stone desk","cartridge tray","charging ring stand","monitor","desk lamp","books","plant","skyline window","glass depth","clean architectural framing","floor lamp"],cinema:["IMAX-type giant Pie Cinema Wall (original, not IMAX)","gold curtains","cinema seats","projector beam","speakers"],walls:["north wall — your choice","entry wall — your choice","Library","Gallery","Academy Board","Storehouse Shelf","Garden Window","Starfield Glass","Quiet Plain","Zen Calm"],zen:["3D Zen Calm quiet garden","bamboo","stone lanterns","still pond","raked rings","breathing gold light"],glass:["translucent glass panels","live glass colour themes","starfield","SVG blueprint views"],media:["Game, Movies, Music doors","clear cartridges on the desk","speakers"],credit:"Assists: Claude's working office concept and Gemini's glass study, consulted at Cohen's direction. Original Cohen code and geometry here — no code or assets copied, downloads not captured, Gemini preview blank and unproven."};function Ho(e,t,n){return Math.max(t,Math.min(n,Number.isFinite(e)?e:0))}var jr=[{id:"pinch",name:"Pinch Pie Duo",plain:"Two fingers anywhere on the Pie Duo or the space around it: spread to make the Pie Duo bigger, pinch together to make it smaller. Open and close with the gold hinge or buttons. You will see the size change as you move."},{id:"twist",name:"Twist rotate",plain:"Two fingers anywhere twist to turn the Pie Duo left or right, up to 42° each way — not all the way around. The screens stay facing you and Pie OS stays live the whole time."},{id:"hingeSwipe",name:"Drag Pie Duo",plain:"Hold the gold ✋ Drag Pie Duo handle at the bottom and move your finger: sideways turns it, up or down tilts it. Swipe the gold hinge up to open, down to close, sideways to rotate. Tapping the hinge never closes it by accident."},{id:"roomFlick",name:"Room flick",plain:"Drag the space around the Pie Duo — or swipe clearly sideways on the screens — to look left or right, and flick to let it glide. Views turn you to the office, cinema and other walls."},{id:"tapCart3d",name:"Tap 3D cartridges",plain:"Tap a clear digital cartridge on the shelf and watch it slide inside the Pie Duo bay at the top; tap the bay to open it, Eject slides it back out. In the 3D space, Look at desk and tap one there too. The cartridge shelf on the right screen always works too. Physical cartridges are a concept only, not made or sold."}],$s=[{id:"gentle",name:"Gentle",plain:"Calm start: pinch, hinge swipe, tap cartridges. No twist, no room flick.",on:["pinch","hingeSwipe","tapCart3d"]},{id:"fun",name:"Fun for people",plain:"Everything on: pinch, twist, hinge swipe, room flick, tap cartridges.",on:["pinch","twist","hingeSwipe","roomFlick","tapCart3d"]},{id:"pro",name:"Pro hands",plain:"Everything on, faster twist, fold, hinge and room for confident hands.",on:["pinch","twist","hingeSwipe","roomFlick","tapCart3d"]},{id:"buttons",name:"Buttons only",plain:"Gesture switches off. Open, close, rotate, tilt, zoom, look and load all have buttons or sliders.",on:[]}],Ys={title:"✝️ Pie Duo Gestures — plain words",motto:"Be a light. Be saved.",intro:"Pick up the Pie Duo and use Pie OS at the same time. One fun unity — no button outside the Duo, no double click. Easiest: the gold dock at the bottom of the Duo — ◐ Open/Close, ✋ Drag, ⟳ Turn, ↻ Flip — always there. Flip shows the clear back with the cross emblem; tap ↻ Flip again for the screens. When untouched, Pie Duo idles gently — float or glow, your colour — and stops the moment you touch; still under Reduced Motion. Or hold the gold ✋ Drag Pie Duo handle and move. Taps and typing belong to Pie OS. One finger up or down scrolls; clearly sideways looks around the room.",gesturesTitle:"The five gestures",modesTitle:"Choose your hands — right here in Customize",closing:"Each gesture can also be switched on or off by itself below. Choosing a mode resets those switches to that mode. Screen size, idle style and shell and glass colours are in Customize too. Open, close, rotate, flip — your way, for everybody."};function $r(e){return $s.find((t)=>t.id===e)??$s[1]}function Gr(e,t){let n=e&&typeof e==="object"?e:null,i=$r(t).on,s={};for(let r of jr)s[r.id]=n&&typeof n[r.id]==="boolean"?Boolean(n[r.id]):i.includes(r.id);return s}function Xr(e){let t=typeof e==="number"&&Number.isFinite(e)?e:0;return Math.max(-42,Math.min(42,t))+0}function qr(e){let t=typeof e==="number"&&Number.isFinite(e)?e:0;return Math.max(-18,Math.min(18,t))+0}function Tp(e,t){if(!Number.isFinite(e)||!Number.isFinite(t))return 0;let n=t-e;while(n>180)n-=360;while(n<-180)n+=360;return Math.max(-24,Math.min(24,n))}function Ap(e,t,n=10){if(!Number.isFinite(e)||!Number.isFinite(t)||Math.hypot(e,t)<n)return null;return Math.abs(e)>28&&Math.abs(e)>Math.abs(t)*2?"room":"scroll"}function Cp(e,t,n,i){let s=Number.isFinite(n)?n:0,r=Number.isFinite(i)?i:0,a=(o)=>Math.round(o*100)/100;return{yaw:a(Xr(Xr(e)+s*0.28)),pitch:a(qr(qr(t)+r*0.14))}}function fd(e,t){let n=Number.isFinite(e)&&e>0?e:1,i=Number.isFinite(t)&&t>0?t:1;return Math.max(0.55,Math.min(1.15,n*i))}function md(e,t,n){if(!n||!Number.isFinite(e)||!Number.isFinite(t)||t<=0)return 0;let i=e/t*0.012;return Math.abs(i)<0.002?0:Math.max(-0.035,Math.min(0.035,i))}var Rp=[{id:"left",label:"◀ Rotate left",yaw:-24,pitch:0},{id:"front",label:"Front",yaw:0,pitch:0},{id:"right",label:"Rotate right ▶",yaw:24,pitch:0},{id:"tilt",label:"Tilt up",yaw:0,pitch:-10},{id:"desk",label:"Desk tilt",yaw:-14,pitch:10}],Xn=[{id:"book",name:"Book Pie",letter:"ס",color:"#14b8a6",icon:"\uD83D\uDCDA",plain:"Digital 3D book — games, learning, community, gallery. Placed in Storehouse first",door:"books",place:"walls",integration:"Storehouse shelf light answers; glass 3D book opens, two pages side by side"},{id:"game",name:"Cohen Laban Universe Pie",letter:"א",color:"#38bdf8",icon:"\uD83C\uDF0D",plain:"Cohen Laban Universe native inside Pie Duo — Shalom Town hoverboard slice on both screens",door:"game",place:"office",integration:"Universe opens native on both Pie Duo screens; Alef light and room answer"},{id:"movie",name:"Movie Pie",letter:"ת",color:"#f472b6",icon:"\uD83C\uDFAC",plain:"COHEN LABAN journey panels here — not a finished feature, original not IMAX",door:"movies",place:"cinema",integration:"Giant Pie Cinema Wall and projector answer; view turns to cinema"},{id:"music",name:"Shalom Sound Pie",letter:"ש",color:"#2dd4bf",icon:"\uD83C\uDFB5",plain:"Your own music files, on this device only",door:"music",place:"cinema",integration:"Speakers and screens open your music picker; nothing uploaded"},{id:"bible",name:"Cohen Academy Translucent Bible Pie",letter:"ב",color:"#f5b841",icon:"\uD83D\uDCD6",plain:"Cohen Academy and translucent Bible study — opened and studied, never a weapon",door:"bible",place:"office",integration:"Monitor and north light warm gold; study panel opens"},{id:"hebrew",name:"Hebrew Pie",letter:"ל",color:"#a3e635",icon:"\uD83C\uDF93",plain:"Learn letters with Ren — sound, meaning, one word",door:"learn",place:"office",integration:"Letter gems light up; Academy panel opens"},{id:"duel",name:"Alef-Bet Dual Cluster War Pie",letter:"ז",color:"#ef4444",icon:"⚔️",plain:"Alef-Bet Dual Cluster War — 22 living letter allies, never attacked",door:"game",place:"cinema",integration:"Cinema wall shows the duel arena colours; Zayin inside Pie Duo"},{id:"gallery",name:"Gallery Pie",letter:"ה",color:"#a855f7",icon:"\uD83D\uDDBC️",plain:"Journey panels and Christian art",door:"gallery",place:"walls",integration:"Other walls turn to you; gallery light in the room"},{id:"store",name:"Storehouse Pie",letter:"מ",color:"#fbbf24",icon:"\uD83D\uDED2",plain:"Cards and clear designs — enquiries only, no fake checkout",door:"store",place:"walls",integration:"Storehouse panel opens; Mem water light in the bay inside Pie Duo"},{id:"zen",name:"Zen Calm Pie",letter:"ו",color:"#34d399",icon:"\uD83C\uDF3F",plain:"Quiet 3D garden — bamboo, pond, breathing light",door:"zen",place:"zen",integration:"Zen Calm garden grows around Pie Duo"},{id:"community",name:"Community Pie",letter:"ח",color:"#60a5fa",icon:"\uD83D\uDC65",plain:"Community pass and play — crew consulted while building, no AI chat here, nothing faked",door:"community",place:"desk",integration:"Whole space view; community panel opens"},{id:"space-cohenseries",name:"Cohen Series Space Pie",letter:"ג",color:"#f2c94c",icon:"\uD83E\uDDE9",plain:"Meta Muse Space cartridge — Cohen Series unified app preview here, open the real Space in Muse",door:"spaces",place:"desk",integration:"Gimel journey light in the bay; Cohen Series Space preview opens on the screens",spaceSlug:"cohenseries"},{id:"space-biblical-hebrew",name:"Biblical Hebrew Space Pie",letter:"ד",color:"#22c55e",icon:"\uD83D\uDCDC",plain:"Meta Muse Space cartridge — Biblical Hebrew learning preview here, open the real Space in Muse",door:"spaces",place:"office",integration:"Dalet door light in the bay; Biblical Hebrew Space preview opens on the screens",spaceSlug:"biblical-hebrew"},{id:"space-biblical-hearts-rpg",name:"Biblical Hearts Space Pie",letter:"צ",color:"#e879f9",icon:"❤️",plain:"Meta Muse Space cartridge — Biblical Hearts RPG preview here, open the real Space in Muse",door:"spaces",place:"cinema",integration:"Tsadi righteous light in the bay; Biblical Hearts RPG Space preview opens on the screens",spaceSlug:"biblical-hearts-rpg"},{id:"space-shalom-town-3d",name:"Shalom Town Space Pie",letter:"י",color:"#facc15",icon:"\uD83C\uDFF0",plain:"Meta Muse Space cartridge — Shalom Town 3D preview here, open the real Space in Muse",door:"spaces",place:"desk",integration:"Yod hand light in the bay; Shalom Town 3D Space preview opens on the screens",spaceSlug:"shalom-town-3d"},{id:"space-cohenimlabanim-youtube-study",name:"COHEN LABAN Study Space Pie",letter:"ק",color:"#f97316",icon:"\uD83C\uDF9E️",plain:"Meta Muse Space cartridge — COHEN LABAN YouTube study preview here, open the real Space in Muse",door:"spaces",place:"cinema",integration:"Qof voice light in the bay; COHEN LABAN study Space preview opens on the screens",spaceSlug:"cohenimlabanim-youtube-study"},{id:"space-cohen-series-manufacturing-study",name:"Manufacturing Study Space Pie",letter:"ר",color:"#fb7185",icon:"\uD83C\uDFED",plain:"Meta Muse Space cartridge — Cohen Series manufacturing study preview here, open the real Space in Muse",door:"spaces",place:"walls",integration:"Resh head light in the bay; manufacturing study Space preview opens on the screens",spaceSlug:"cohen-series-manufacturing-study"}],Zs=Xn.filter((e)=>e.door==="spaces"&&e.spaceSlug);function gd(e){return Zs.find((t)=>t.id===e||t.spaceSlug===e)??null}function cn(e){return Xn.find((t)=>t.id===e)??null}function To(e){if(!Array.isArray(e))return[];return[...new Set(e.filter((t)=>typeof t==="string"&&Xn.some((n)=>n.id===t)))]}function Pp(e,t){let n=yd(e,t);if(n==="refuse")return[];if(n==="already")return["inside"];if(n==="swap")return["ejecting","inserting","inside"];return["inserting","inside"]}function Ip(e){let t=cn(e);return t?`${t.icon} ${t.name} inside Pie Duo — tap bay to open`:"Cartridge bay empty — tap a clear cartridge to place it inside Pie Duo"}function yd(e,t){if(!cn(t))return"refuse";if(!e)return"load";return e===t?"already":"swap"}var rs={name:"Fun for people",plain:"Spin Pie Duo, tap letter gems to learn, collect a stamp for every cartridge you load — Space cartridges too — sparkles when a cartridge clicks in. Pass and play — no losing, nothing punished.",stampsTotal:Xn.length};function Js(e){let t=ss(e);return t<20?"closed":t<70?"ajar":"open"}function Lp(e,t=0){let n=ss(e),i=[0,105,135,180],s=Number.isFinite(t)?t:0;if(s>0.45)return i.find((a)=>a>n+4)??180;if(s<-0.45)return[...i].reverse().find((a)=>a<n-4)??0;let r=i.reduce((a,o)=>Math.abs(o-n)<Math.abs(a-n)?o:a);if(Math.abs(r-n)<=12)return r;return n<90?0:174}var Ro=[{id:"fill",name:"Fill",plain:"Wide screens fill your whole screen edge to edge — office, cinema and Zen are one View away"},{id:"cozy",name:"Cozy",plain:"Taller use pose, more office and cinema space around Pie Duo"},{id:"wide",name:"Wide",plain:"Two wide screens, similar look to Cohen's reference image — screen shape only, not hardware specs. Apps open taller so taps stay real; turn phone sideways for widest screens"},{id:"large",name:"Large",plain:"Taller larger Pie Duo screens"},{id:"max",name:"Max",plain:"Biggest taller screens, space peeks around the edges"}];function Qr(e){return Ro.find((t)=>t.id===e)??Ro[0]}function Dp(e,t,n){let i=typeof t==="number"&&Number.isFinite(t)&&t>0?t:390,s=typeof n==="number"&&Number.isFinite(n)&&n>0?n:844,r=Qr(e).id;if(r==="fill"){let d=Math.max(120,s-54),h=Math.round((i-26)/2/Math.max(1,d-8)*100)/100;return{width:i,height:s,bodyHeight:d,eachAspect:h}}if(r==="wide"){let d=Math.round(Math.min(i*0.98,1180,Math.max(280,(s-92)*2.667))),h=Math.round(d/2.667),u=Math.round((d-28)/2/Math.max(1,h-10)*100)/100;return{width:d,height:h+59,bodyHeight:h,eachAspect:u}}let a=r==="cozy"?[0.9,0.82,820,700]:r==="max"?[0.985,0.94,1240,880]:[0.96,0.88,980,820],o=Math.round(Math.min(i*a[0],a[2])),l=Math.round(Math.min(s*a[1],a[3])),c=Math.round((o-42)/2/Math.max(1,l-70)*100)/100;return{width:o,height:l,bodyHeight:l-54,eachAspect:c}}function Go(e){return typeof e==="number"&&Number.isFinite(e)&&e>=100&&e<=110}var Wo=[{id:"closed",name:"Closed",plain:"Closed 0 degrees — inspect translucent shell, gold hinge and cartridge bay",hingeDeg:0,screenSize:"fill",pitch:0},{id:"fill-wide",name:"Fill Wide",plain:"Both wide screens fill your screen, side by side",hingeDeg:174,screenSize:"fill",pitch:0},{id:"laptop",name:"Laptop",plain:"Wide screens tilted up on the deck, hinge 105 degrees",hingeDeg:105,screenSize:"wide",pitch:-9},{id:"book",name:"Book",plain:"Book angle for reading and study, hinge 135 degrees",hingeDeg:135,screenSize:"fill",pitch:0},{id:"flat",name:"Flat",plain:"Fully flat 180 degrees, both screens one wide surface",hingeDeg:180,screenSize:"fill",pitch:0}];function Np(e,t){let n=ss(e),i=Qr(t).id;if(n<=8)return"closed";if(Go(n))return"laptop";if(i!=="fill")return null;if(n>=176)return"flat";if(n>=128&&n<=142)return"book";if(n>=160)return"fill-wide";return null}var Po=[{id:"float",name:"Float",plain:"Gentle 3D float and sway when untouched — stops on touch"},{id:"glow",name:"Glow",plain:"No move — shell colour light breathes softly"},{id:"still",name:"Still",plain:"Idle off — Pie Duo rests exactly where you left it"}];function Vo(e){return Po.find((t)=>t.id===e)??Po[0]}function vd(e,t,n){let i=Vo(t).id;if(n||i==="still"||!Number.isFinite(e))return{y:0,yaw:0,pitch:0,glow:0.5};let s=e/1000,r=0.5+0.5*Math.sin(s*(Math.PI*2/6));if(i==="glow")return{y:0,yaw:0,pitch:0,glow:r};return{y:Math.round(Math.sin(s*(Math.PI*2/7))*5*100)/100,yaw:Math.round(Math.sin(s*(Math.PI*2/11))*2.4*100)/100,pitch:Math.round(Math.sin(s*(Math.PI*2/9)+1.2)*1.1*100)/100,glow:r}}var vp=[{id:"auto",name:"Auto layout",plain:"Follow your phone or window shape"},{id:"landscape",name:"Landscape",plain:"Rotate layout wide — both screens side by side, widest world"},{id:"portrait",name:"Portrait",plain:"Rotate layout tall — both screens still side by side, easier one-hand reach"}];function Li(e){return vp.find((t)=>t.id===e)??vp[0]}function Up(e){let t=Li(e).id;return t==="auto"?"landscape":t==="landscape"?"portrait":"auto"}function _d(e){let t=typeof e==="number"&&Number.isFinite(e)?e:1;return Math.round(Math.max(0.55,Math.min(1.15,t))*1000)/1000}var _p=[{id:"walnut-stone",name:"Walnut Stone Studio",plain:"Matte walnut, veined stone, glass depth, cartridge tray and charging ring"},{id:"quiet-glass",name:"Quiet Glass Studio",plain:"Clean glass panels, soft key light, Pie Duo hero"}];function $o(e){return _p.find((t)=>t.id===e)??_p[0]}var Io=[{id:"split",name:"Split screens",plain:"Left map HUD controls, right Shalom Town world"},{id:"span",name:"Span both",plain:"World spans both displays, compact HUD stays left"}];function Hv(e){return Io.find((t)=>t.id===e)??Io[0]}var ea=[{id:"plaza",name:"Shalom Plaza",icon:"✝️",x:18,y:72},{id:"chapel",name:"Bethel Chapel",icon:"⛪",x:34,y:38},{id:"school",name:"Lamed Letter School",icon:"\uD83C\uDF93",x:56,y:30},{id:"storehouse",name:"Storehouse",icon:"\uD83D\uDED2",x:76,y:44},{id:"hangar",name:"Dalet Hangar",icon:"\uD83D\uDEAA",x:86,y:74},{id:"cafe",name:"Manna Café",icon:"☕",x:48,y:78}],Yr=[{id:"alef",glyph:"א",name:"Alef",x:28,y:58},{id:"bet",glyph:"ב",name:"Bet",x:44,y:46},{id:"lamed",glyph:"ל",name:"Lamed",x:62,y:52},{id:"mem",glyph:"מ",name:"Mem",x:72,y:66},{id:"tav",glyph:"ת",name:"Tav",x:90,y:34}],ts=["Ride the hoverboard loop and meet Alef","Visit Bethel Chapel, then Lamed Letter School","Collect letter glyphs — allies, never attacked","Reach Dalet Hangar and complete the loop","Free ride Shalom Town — be a light"];function Lo(e,t){let n=typeof e==="number"&&Number.isFinite(e)?e:t;return Math.round(Math.max(4,Math.min(96,n))*10)/10}function xd(e,t,n){let i=typeof t==="number"&&Number.isFinite(t)?Math.max(-12,Math.min(12,t)):0,s=typeof n==="number"&&Number.isFinite(n)?Math.max(-12,Math.min(12,n)):0,r=Lo(e.x+i,18),a=Lo(e.y+s,72),o=on(e.glyphs,Yr.map((x)=>x.id)),l=Yr.find((x)=>!o.includes(x.id)&&Math.hypot(x.x-r,x.y-a)<=9)??null;if(l)o.push(l.id);let c=[...ea].sort((x,y)=>Math.hypot(x.x-r,x.y-a)-Math.hypot(y.x-r,y.y-a))[0],d=Math.hypot(86-r,74-a)<=10,h=Math.hypot(r-e.x,a-e.y)>0.1,u=Vt(e.loops,99999)+(h&&d&&o.length>=3&&e.objective===3?1:0),g=Math.min(ts.length-1,Math.max(Vt(e.objective,ts.length-1),o.length>=5?4:o.length>=3?3:o.length>=1?2:Math.hypot(34-r,38-a)<=12?1:0));return{x:r,y:a,glyphs:o,score:Vt(e.score,999999)+(l?25:h?2:0),objective:g,loops:u,found:l?`${l.glyph} ${l.name}`:null,place:c.name}}var $n=[{id:"home",label:"Home",icon:"⌂",plain:"Pie OS home — continue, profile, both screens yours"},{id:"game",label:"Cohen Laban Universe",icon:"\uD83C\uDF0D",plain:"Games — Cohen Laban Universe native inside Pie Duo, Shalom Town hoverboard, glyphs, Cluster Dual"},{id:"learn",label:"Academy",icon:"\uD83C\uDF93",plain:"Hebrew Learning quiz with Ren — letters, sounds, one word"},{id:"bible",label:"Bible",icon:"\uD83D\uDCD6",plain:"Bible study reader — opened and studied, never a weapon"},{id:"movies",label:"Movies",icon:"\uD83C\uDFAC",plain:"Giant Pie Cinema Wall panel player — not a finished feature"},{id:"music",label:"Music",icon:"\uD83C\uDFB5",plain:"Your own music files, on this device, nothing uploaded"},{id:"gallery",label:"Gallery",icon:"\uD83D\uDDBC️",plain:"Journey panels viewer — Christian art scenes"},{id:"achievements",label:"Achievements",icon:"\uD83C\uDFC6",plain:"Collection — observance cards, Christmas Eve Nun ner lamp card Psalm 119:105, stamps, trophies and progress"},{id:"library",label:"Library",icon:"\uD83D\uDC8E",plain:"Digital cartridges, observance card shelf, added apps and quick resume"},{id:"books",label:"3D Books",icon:"\uD83D\uDCDA",plain:"Book cartridge — digital 3D book games learning community gallery, two glass pages side by side"},{id:"ar",label:"AR Glasses",icon:"\uD83E\uDD7D",plain:"AR glasses specs concept targets and AR Pie Duo 3D — Anchor Follow Cinema Study, camera only with permission, WebXR where supported"},{id:"design",label:"Design Studio",icon:"\uD83D\uDCD0",plain:"CAD design graphic designer gaming design flat-pack room planner — translucent 3D Pie Duo colour options, blueprint parts, poster palettes, gaming setups, room pieces and assembly steps"},{id:"spaces",label:"Muse Spaces",icon:"\uD83E\uDDE9",plain:"Meta Muse Space cartridges — clear cartridges for your Spaces cohenseries biblical-hebrew biblical-hearts-rpg shalom-town-3d cohenimlabanim-youtube-study cohen-series-manufacturing-study, preview here, open the real Space in Muse"},{id:"store",label:"Store",icon:"\uD83D\uDED2",plain:"Storehouse designs — enquiries only, no fake checkout"},{id:"community",label:"Community",icon:"\uD83D\uDC65",plain:"Pass and play — crew consulted while building, no AI chat here, nothing faked"},{id:"sync",label:"Cloud Sync",icon:"☁️",plain:"Save export and import — no account cloud yet, honest"},{id:"charity",label:"Charity",icon:"❤️",plain:"Give with a pure heart — enquiries only, no fake donation"},{id:"settings",label:"Settings",icon:"⚙️",plain:"Customize Pie Duo — gestures, walls, glass, shell, views"},{id:"cartridges",label:"Cartridges",icon:"\uD83D\uDC8E",plain:"Clear digital 3D cartridges — place inside the Pie Duo, open, eject, swap"},{id:"zen",label:"Zen Calm",icon:"\uD83C\uDF3F",plain:"Quiet 3D garden around Pie Duo"},{id:"walls",label:"Other walls",icon:"\uD83E\uDDF1",plain:"North and entry wall options"}];function ta(e){return $n.find((t)=>t.id===e)??$n[0]}function Xo(e){let t=typeof e==="string"?e.trim().toLowerCase():"";if(!t)return[...$n];let n=t.split(/\s+/).filter(Boolean);return $n.map((s,r)=>{let a=s.label.toLowerCase(),o=`${a} ${s.plain.toLowerCase()} ${s.id}`;if(!n.every((c)=>o.includes(c)))return null;let l=r/100;if(a===t)l-=100;else if(a.startsWith(t))l-=50;else if(a.includes(t))l-=25;for(let c of n){if(a===c)l-=10;else if(a.startsWith(c))l-=6;else if(a.includes(c))l-=3;if(new RegExp(`\\b${c.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}\\b`).test(o))l-=40}return{a:s,score:l}}).filter((s)=>s!==null).sort((s,r)=>s.score-r.score).map((s)=>s.a)}var Zr=[{id:"cross",icon:"✝️",name:"Gold Cross"},{id:"alef",icon:"א",name:"Alef Ally"},{id:"tav",icon:"ת",name:"Tav Gate"},{id:"lamp",icon:"\uD83E\uDE94",name:"Lamp"},{id:"earth",icon:"\uD83C\uDF0D",name:"Earth"},{id:"dove",icon:"\uD83D\uDD4A️",name:"Dove"}];function kp(e){return Zr.find((t)=>t.id===e)??Zr[0]}function Vt(e,t){let n=typeof e==="number"&&Number.isFinite(e)?Math.floor(e):0;return Math.max(0,Math.min(t,n))}function ln(e,t){if(!t)return 0;return((typeof e==="number"&&Number.isFinite(e)?Math.floor(e):0)%t+t)%t}function on(e,t){if(!Array.isArray(e))return[];return[...new Set(e.filter((n)=>typeof n==="string"&&t.includes(n)))]}function Gv(e,t){if(!Array.isArray(e))return[];return[...new Set(e.filter((n)=>typeof n==="number"&&Number.isInteger(n)&&n>=0&&n<t))]}var It=[{glyph:"א",name:"Alef",sound:"silent",meaning:"ox, beginning",value:1,word:"אָב",translit:"av",gloss:"father",color:"#e8edf2"},{glyph:"ב",name:"Bet",sound:"b",meaning:"house",value:2,word:"בַּיִת",translit:"bayit",gloss:"house",color:"#a9744f"},{glyph:"ג",name:"Gimel",sound:"g",meaning:"camel",value:3,word:"גָּמָל",translit:"gamal",gloss:"camel",color:"#a9744f"},{glyph:"ד",name:"Dalet",sound:"d",meaning:"door",value:4,word:"דֶּלֶת",translit:"delet",gloss:"door",color:"#22c55e"},{glyph:"ה",name:"He",sound:"h",meaning:"window, behold",value:5,word:"הַר",translit:"har",gloss:"mountain",color:"#22c55e"},{glyph:"ו",name:"Vav",sound:"v",meaning:"hook, and",value:6,word:"וָו",translit:"vav",gloss:"hook",color:"#22c55e"},{glyph:"ז",name:"Zayin",sound:"z",meaning:"sword",value:7,word:"זָהָב",translit:"zahav",gloss:"gold",color:"#ef4444"},{glyph:"ח",name:"Chet",sound:"ch",meaning:"fence, wall",value:8,word:"חַיִּים",translit:"chayyim",gloss:"life",color:"#ef4444"},{glyph:"ט",name:"Tet",sound:"t",meaning:"good",value:9,word:"טוֹב",translit:"tov",gloss:"good",color:"#ef4444"},{glyph:"י",name:"Yod",sound:"y",meaning:"hand",value:10,word:"יָד",translit:"yad",gloss:"hand",color:"#facc15"},{glyph:"כ",name:"Kaf",sound:"k",meaning:"palm",value:20,word:"כַּף",translit:"kaf",gloss:"palm",color:"#facc15"},{glyph:"ל",name:"Lamed",sound:"l",meaning:"goad, learn",value:30,word:"לָמַד",translit:"lamad",gloss:"he learned",color:"#facc15"},{glyph:"מ",name:"Mem",sound:"m",meaning:"water",value:40,word:"מַיִם",translit:"mayim",gloss:"water",color:"#14b8a6"},{glyph:"נ",name:"Nun",sound:"n",meaning:"fish",value:50,word:"נֵר",translit:"ner",gloss:"lamp",color:"#14b8a6"},{glyph:"ס",name:"Samekh",sound:"s",meaning:"support",value:60,word:"סֵפֶר",translit:"sefer",gloss:"book, scroll",color:"#14b8a6"},{glyph:"ע",name:"Ayin",sound:"ʿ (deep throat)",meaning:"spring, fountain",value:70,word:"עַיִן",translit:"ayin",gloss:"spring, fountain",color:"#a855f7"},{glyph:"פ",name:"Pe",sound:"p",meaning:"mouth",value:80,word:"פֶּה",translit:"peh",gloss:"mouth",color:"#a855f7"},{glyph:"צ",name:"Tsadi",sound:"ts",meaning:"righteous",value:90,word:"צַדִּיק",translit:"tzaddik",gloss:"righteous one",color:"#a855f7"},{glyph:"ק",name:"Qof",sound:"q",meaning:"back of the head",value:100,word:"קוֹל",translit:"qol",gloss:"voice",color:"#f97316"},{glyph:"ר",name:"Resh",sound:"r",meaning:"head",value:200,word:"רֹאשׁ",translit:"rosh",gloss:"head",color:"#f97316"},{glyph:"ש",name:"Shin",sound:"sh",meaning:"tooth, fire",value:300,word:"שָׁלוֹם",translit:"shalom",gloss:"peace",color:"#f97316"},{glyph:"ת",name:"Tav",sound:"t",meaning:"mark, final gate",value:400,word:"תּוֹרָה",translit:"Torah",gloss:"teaching",color:"#e8edf2"}];function Fp(e,t){let n=ln(e,It.length),i=[n,(n+5)%22,(n+11)%22,(n+17)%22],s=ln(t,4),r=[...i.slice(s),...i.slice(0,s)];return{letter:It[n],choices:r.map((a)=>It[a]),answer:r.indexOf(n)}}function Op(e,t){if(e.name==="Alef"&&t.name==="Tav"||e.name==="Tav"&&t.name==="Alef")return"draw";return e.value>t.value?"win":e.value<t.value?"lose":"draw"}var Ii=[{ref:"Genesis 1:1",theme:"In the beginning — God creates"},{ref:"Psalm 119:105",theme:"A lamp and a light for the path"},{ref:"Joshua 1:9",theme:"Be strong and of good courage"},{ref:"Proverbs 3:5",theme:"Trust in the LORD with all thine heart"},{ref:"Isaiah 40:31",theme:"Wait upon the LORD, renew strength"},{ref:"Matthew 5:14",theme:"Ye are the light of the world"},{ref:"John 1:1",theme:"In the beginning was the Word"},{ref:"John 8:12",theme:"I am the light of the world"}],bd=[{title:"The Journey Begins",icon:"\uD83C\uDF05",plain:"Young Cohen, Bible and backpack, morning light — claymation panel, honestly a panel player here, not a finished feature."},{title:"Letters Come Alive",icon:"א",plain:"Alef to Tav, living allies of light — never attacked, always helping."},{title:"Shalom Town",icon:"\uD83C\uDFF0",plain:"Plaza, fountain, Bethel Chapel and neighbours learning together."},{title:"Be a light. Be saved.",icon:"✝️",plain:"The motto over the stone city at sunset. Full film in the making, stepwise."}],Sd=[{title:"Earth and Stone City",icon:"\uD83C\uDF0D",plain:"Reference home — Earth, stone city, gold light, Pie Duo centre."},{title:"Clear Cartridges",icon:"\uD83D\uDC8E",plain:"Translucent colour-coded digital cartridges, gold letters."},{title:"Zen Calm Garden",icon:"\uD83C\uDF3F",plain:"Bamboo, stone lanterns, still pond, raked gravel rings."},{title:"Holy Water Capsule",icon:"\uD83D\uDCA7",plain:"Shores of Sharon and Jordan holy water — never Jerusalem sand."}],na=[{name:"Book Cartridge — Digital 3D Book",plain:"Placed in Storehouse first. Clear Samekh cartridge, glass book with games, learning, community and gallery pages. Digital here; physical concept only, not made or sold. Enquiry only."},{name:"Letter Cards — clusters of three",plain:"63×88 translucent gold-lettered, one Zero Card introduces the colour code. Enquiry only."},{name:"Tav Gate Card — standalone",plain:"Bought on its own, never in a cluster, with one clear Zero Card. Enquiry only."},{name:"White Moccasins",plain:"White ankle moccasins, gold and blue beads. Enquiry only."},{name:"Translucent Notebook",plain:"Colour-coded EDC notebook with achievement slots. Enquiry only."}],Xs=[{id:"christmas-eve-nun-2026",icon:"✝️",name:"Christmas Eve — Nun, Lamp",observance:"Christmas Eve",dateLabel:"December 24, 2026",dateISO:"2026-12-24",greeting:"Merry Christmas Eve, Cohen",glyph:"נ",letter:"Nun",sound:"n",meaning:"fish",value:50,word:"נֵר",translit:"ner",gloss:"lamp",ref:"Psalm 119:105",quote:"Thy word is a lamp unto my feet, and a light unto my path.",motto:"Be a light. Be saved.",plain:"Observance card for your collection — Nun, ner, lamp. Kept on this device."}];var qo=[{id:"first-light",icon:"✝️",name:"First Light",plain:"Open Pie Duo home"},{id:"cart-1",icon:"\uD83D\uDC8E",name:"Cartridge Click",plain:"Load your first digital cartridge"},{id:"cart-10",icon:"\uD83C\uDFC6",name:"Ten Stamps",plain:"Collect 10 cartridge stamps"},{id:"cart-11",icon:"\uD83C\uDFC6",name:"Eleven Stamps",plain:"Collect 11 cartridge stamps"},{id:"cart-full",icon:"\uD83D\uDC51",name:"Full Shelf",plain:"Collect all 17 cartridge stamps — Space cartridges too"},{id:"book-1",icon:"\uD83D\uDCDA",name:"First Pages",plain:"Turn a page in the digital 3D book"},{id:"quiz-5",icon:"\uD83C\uDF93",name:"Ren's Student",plain:"Answer 5 Hebrew quiz questions right"},{id:"quiz-best-5",icon:"\uD83D\uDD25",name:"Letter Streak",plain:"Best quiz streak of 5"},{id:"duel-1",icon:"⚔️",name:"Cluster Dual Win",plain:"Win a Cluster Dual quick match — bots go home righteous"},{id:"duel-5",icon:"\uD83D\uDC51",name:"Dual Champion",plain:"Win 5 Cluster Dual quick matches"},{id:"gems-8",icon:"א",name:"Letter Friends",plain:"Meet 8 letter gems"},{id:"bible-mark",icon:"\uD83D\uDCD6",name:"Lamp Bookmark",plain:"Bookmark a Bible verse"},{id:"zen",icon:"\uD83C\uDF3F",name:"Zen Calm",plain:"Rest in the quiet garden"}];function Md(e){let t=["first-light"];if(e.cartStamps.length>=1)t.push("cart-1");if(e.cartStamps.length>=10)t.push("cart-10");if(e.cartStamps.length>=11)t.push("cart-11");if(e.cartStamps.length>=Xn.length)t.push("cart-full");if(e.quizRight>=5)t.push("quiz-5");if(e.quizBest>=5)t.push("quiz-best-5");if(e.duelWins>=1)t.push("duel-1");if(e.duelWins>=5)t.push("duel-5");if(e.gemsSeen.length>=8)t.push("gems-8");if(e.bibleMarks.length>=1)t.push("bible-mark");if(e.zenCalm)t.push("zen");if((e.bookTurns??0)>=1)t.push("book-1");return t}function Bp(e){return e.cartStamps.length*20+e.quizRight*10+e.duelWins*25+e.gemsSeen.length*5+e.bibleMarks.length*10+Math.min(e.bookTurns??0,50)*2}function zp(e){let t=Vt(e,999999),n=Math.floor(Math.sqrt(t/50))+1,i=(n-1)*(n-1)*50,s=n*n*50;return{level:n,into:t-i,need:s-i}}var Wr=[{id:"pray",name:"Pray for someone today"},{id:"kind-word",name:"Speak a kind word"},{id:"share",name:"Share food or help a neighbour"},{id:"learn",name:"Learn a Hebrew letter and teach it"},{id:"light",name:"Be a light — one good work"}];function Hp(e,t){if(!$n.some((n)=>n.id===t))return e.slice(0,6);return[t,...e.filter((n)=>n!==t)].slice(0,6)}function as(e,t){return e.includes(t)?e.filter((n)=>n!==t):[...e,t]}function Gp(e,t){return[t.slice(0,140),...e.filter((n)=>!n.startsWith("kind:"))].slice(0,20)}function Ks(e){if(e==="spaces")return"Preview here";if(["game","learn","movies","gallery","achievements","library","books","ar","design","cartridges","zen","home","settings","walls"].includes(e))return"Play here";if(["music","sync","bible","community"].includes(e))return"On this device";return"Enquiries only"}function Wp(e){if(e[0])return"activate";if(e[1])return"back";if(e[4])return"prev";if(e[5])return"next";if(e[9])return"settings";if(e[12])return"up";if(e[13])return"down";if(e[14])return"left";if(e[15])return"right";return null}var ns=[{id:"letters-of-light",title:"Letters of Light",category:"Learning",icon:"א",color:"#facc15",plain:"Meet the Hebrew letters, living allies — sound, meaning, number, one word. Full quiz in Academy.",pages:[{icon:"✝️",heading:"Letters of Light",body:"Be a light. Be saved. Twenty-two letters walk with you — allies, never enemies. Say each sound out loud, then turn the page."},{icon:"א",heading:"Alef א · Bet ב",body:"Alef — silent, ox and beginning, number 1, אָב av, father. Bet — b, house, number 2, בַּיִת bayit, house. The beginning makes a home."},{icon:"ג",heading:"Gimel ג · Dalet ד",body:"Gimel — g, camel, number 3. Dalet — d, door, number 4, דֶּלֶת delet, door. Walk through the door and learn."},{icon:"ל",heading:"Lamed ל learns",body:"Lamed — l, goad and learn, number 30. לָמַד lamad — he learned. Ren quizzes you in Academy; this book keeps the letters near."},{icon:"מ",heading:"Mem מ · Nun נ",body:"Mem — m, water, number 40, מַיִם mayim, water. Nun — n, fish, number 50, נֵר ner, lamp. Water and lamp-light for the path."},{icon:"ס",heading:"Samekh ס — sefer",body:"Samekh — s, support, number 60. סֵפֶר sefer — book, scroll. This Book Pie cartridge carries Samekh, the letter that holds the book up."},{icon:"ש",heading:"Shin ש · Tav ת",body:"Shin — sh, fire, number 300, שָׁלוֹם shalom, peace. Tav — t, mark and final gate, number 400. Alef to Tav, beginning to gate."},{icon:"\uD83C\uDFC6",heading:"Your turn",body:"Open Academy and answer Ren out loud. Collect letter gems, earn stamps, and teach one letter to a friend today."}]},{id:"shalom-town-tales",title:"Shalom Town Tales",category:"Games",icon:"\uD83C\uDF0D",color:"#38bdf8",plain:"A gentle game story — plaza, fountain, chapel, neighbours learning together.",pages:[{icon:"\uD83C\uDF05",heading:"Shalom Town Tales",body:"Morning light over the plaza. The fountain sparkles, neighbours wave, and your letter companions are ready to walk with you."},{icon:"⛲",heading:"The healing fountain",body:"Rest here and be refreshed. In Pie Duo the town is yours to explore — labels appear when you are near, nothing blocks your play."},{icon:"⛪",heading:"Bethel Chapel",body:"A quiet place to pray and study. The Bible is opened and studied here, never used as a weapon."},{icon:"\uD83C\uDF93",heading:"Lamed Letter School",body:"Each level frees a letter character and teaches its sound, shape, meaning and a real Hebrew word. Twenty-three levels, Alef to Tav."},{icon:"⚔️",heading:"Cluster Dual",body:"Your letter cards deliver verse light. Bad bots are sent home to become righteous — nobody is killed, letters are never attacked."},{icon:"\uD83C\uDFC6",heading:"Achievement card",body:"Finish a level, earn its card. Your favourite card shines on Home, in your collection, and in Cluster Dual."},{icon:"\uD83D\uDED2",heading:"The Storehouse",body:"Clear cards, capsules and designs with honest labels. Enquiries only — confirmed outside the app, nothing fake."},{icon:"✝️",heading:"Be a light",body:"Play, learn, collect, interact — then go and be a light in your own town today. Be a light. Be saved."}]},{id:"cluster-dual-guide",title:"Cluster Dual Guide",category:"Games",icon:"⚔️",color:"#ef4444",plain:"How Cluster Dual works — four-card reserve, higher value, Alef meets Tav.",pages:[{icon:"⚔️",heading:"Cluster Dual Guide",body:"A duel of letter cards. Letters deliver the blows but are never targeted — they are your allies, always safe."},{icon:"\uD83C\uDCCF",heading:"Four-Card Reserve",body:"Draw four cards, reserve three, reveal the fourth. Refill one, then the final three one by one — twenty-two battles in the full duel."},{icon:"\uD83D\uDD22",heading:"Higher value wins",body:"Alef is 1, Tav is 400. The higher letter value wins the battle. A tie scores no point for either side."},{icon:"א",heading:"Alef meets Tav",body:"Beginning meets final gate: Alef against Tav is a draw, and the round is replayed. That is the canon — it never changes."},{icon:"\uD83D\uDC65",heading:"Pass and play",body:"Two players, one Pie Duo, taking turns with kindness. Community here is same-device — no chat, nothing faked."},{icon:"\uD83E\uDE99",heading:"Pure Shekels",body:"Win shekels in the game to replay and collect. Pure Shekels are in-game only — never real money, never dollars."},{icon:"\uD83C\uDFAE",heading:"Play it here",body:"Games on Pie OS deals a quick four-battle match right now. The full twenty-two-card duel lives in Pie Duo."},{icon:"✝️",heading:"Good game",body:"Win or learn — no losing is punished here. Shake hands, thank your letters, and play again."}]},{id:"community-of-light",title:"Community of Light",category:"Community",icon:"\uD83D\uDC65",color:"#60a5fa",plain:"Learning together — family, friends, pass and play, kind words.",pages:[{icon:"\uD83D\uDC65",heading:"Community of Light",body:"Cohen Series is about community learning. Clean, clear, consistent, orderly — honest labels and progress saved."},{icon:"\uD83C\uDFE0",heading:"Learn at home",body:"Read a page together, say the Hebrew word out loud, and let the youngest reader turn the page. Easy for everybody."},{icon:"\uD83E\uDD1D",heading:"Pass and play",body:"Hand the Pie Duo over. Player one, player two — the scoreboard in Community keeps it friendly."},{icon:"\uD83D\uDCAC",heading:"Kind words",body:"Speak a kind word today. Charity on Pie OS turns kind acts into a daily habit, one small light at a time."},{icon:"\uD83C\uDF93",heading:"Teach one letter",body:"Learn a letter, teach a letter. That is how the community grows — each one, teach one, with patience."},{icon:"✉️",heading:"Enquiries, honestly",body:"Storehouse and charity are enquiries by email, awaiting confirmation. No fake checkout, no donation taken in the app."},{icon:"\uD83D\uDD4A️",heading:"Safe and simple",body:"No open chat, no accounts faked. Families can trust what the labels say — what is here is really here."},{icon:"✝️",heading:"Be a light together",body:"A community of light is built page by page, letter by letter, friend by friend. Be a light. Be saved."}]},{id:"gallery-of-the-journey",title:"Gallery of the Journey",category:"Gallery",icon:"\uD83D\uDDBC️",color:"#a855f7",plain:"Journey panels — Earth and stone city, clear cartridges, Zen garden, holy water.",pages:[{icon:"\uD83D\uDDBC️",heading:"Gallery of the Journey",body:"Panels from the Cohen Laban journey — handcrafted scenes of faith, Hebrew, church, questions, music and discovery."},{icon:"\uD83C\uDF0D",heading:"Earth and stone city",body:"The reference home: Earth rising, stone city at sunset, gold light, and Pie Duo centre with both screens alive."},{icon:"\uD83D\uDC8E",heading:"Clear cartridges",body:"Translucent colour-coded digital cartridges with gold letters — games, movies, music, books and more, placed inside Pie Duo."},{icon:"\uD83C\uDF3F",heading:"Zen Calm garden",body:"Bamboo, stone lanterns, a still pond and raked gravel rings. Quiet rest around the Duo, breathing gold light."},{icon:"\uD83D\uDCA7",heading:"Holy water capsule",body:"Every capsule holds Shores of Sharon and Jordan holy water, with no label text on the capsule itself."},{icon:"\uD83C\uDFAC",heading:"The Journey Begins",body:"Young Cohen, Bible and backpack, morning light. The film and comic grow stepwise — Cohen shows, not tells."},{icon:"\uD83C\uDFF0",heading:"Shalom Town",body:"Plaza, fountain, chapel and neighbours. The town in the gallery is the town you play in Pie Duo."},{icon:"✝️",heading:"Motto over the city",body:"Be a light. Be saved. — over the stone city at sunset, on both screens, every day."}]},{id:"bible-study-companion",title:"Bible Study Companion",category:"Bible study",icon:"\uD83D\uDCD6",color:"#f5b841",plain:"Study references and themes — open your Bible; full interlinear reader in Pie Duo.",pages:[{icon:"\uD83D\uDCD6",heading:"Bible Study Companion",body:"Opened and studied, never a weapon. This book gives references and themes — open your Bible and read the words there."},{icon:"\uD83C\uDF05",heading:"Genesis 1:1",body:"In the beginning — God creates. Study theme: beginnings, light, and the God who speaks worlds into being."},{icon:"\uD83E\uDE94",heading:"Psalm 119:105",body:"A lamp and a light for the path. Study theme: God's word guiding each step, Nun's lamp נֵר ner."},{icon:"\uD83D\uDCAA",heading:"Joshua 1:9",body:"Be strong and of good courage. Study theme: courage for the journey, God with you wherever you go."},{icon:"❤️",heading:"Proverbs 3:5",body:"Trust in the LORD with all thine heart. Study theme: trust over leaning on your own understanding."},{icon:"\uD83E\uDD85",heading:"Isaiah 40:31",body:"Wait upon the LORD, renew strength. Study theme: waiting, wings, running and not growing weary."},{icon:"\uD83D\uDCA1",heading:"Matthew 5:14 · John 8:12",body:"Ye are the light of the world; I am the light of the world. Study theme: the motto — Be a light. Be saved."},{icon:"\uD83D\uDD16",heading:"Your journal",body:"Bookmark a reference in Bible on Pie OS and write what you learned. The full interlinear KJV reader lives in Pie Duo."}]},{id:"storehouse-catalogue",title:"Storehouse Catalogue",category:"Storehouse",icon:"\uD83D\uDED2",color:"#fbbf24",plain:"What the Storehouse holds — real designs, honest labels, enquiries only.",pages:[{icon:"\uD83D\uDED2",heading:"Storehouse Catalogue",body:"Placed in Storehouse first: the Book Cartridge itself. Real designs, honest labels, enquiries only — no invented prices."},{icon:"\uD83D\uDCDA",heading:"Book Cartridge",body:"Clear Samekh cartridge with this glass 3D book inside — games, learning, community, gallery. Digital here; physical concept only."},{icon:"\uD83C\uDCCF",heading:"Letter cards",body:"Clusters of three, 63×88 translucent and gold-lettered, one Zero Card introducing the colour code in each cluster."},{icon:"\uD83D\uDC51",heading:"Tav Gate Card",body:"Standalone, bought on its own, never in a cluster — its purchase includes one clear Zero Card."},{icon:"\uD83D\uDCA7",heading:"Capsules",body:"Eight capsules, blue Alef-Bet-Gimel through black and gold Tav, each holding Shores of Sharon and Jordan holy water."},{icon:"\uD83D\uDC5F",heading:"White moccasins",body:"White ankle moccasins with gold and blue beads — a real design with real making specs, enquiry only."},{icon:"\uD83D\uDCD3",heading:"Translucent notebook",body:"Colour-coded notebook with achievement slots — your letters, stamps and study notes in one place."},{icon:"✉️",heading:"How enquiries work",body:"Add to your enquiry, send the email, and wait for confirmation outside the app. Nothing is charged here, ever."}]}];function qs(e){return ns.find((t)=>t.id===e)??ns[0]}function ia(e){return Math.max(1,Math.ceil(e.pages.length/2))}function On(e,t){let n=typeof e==="number"&&Number.isFinite(e)?Math.floor(e):0;return Math.max(0,Math.min(ia(t)-1,n))}function Vp(e,t){let n=On(t,e),i=e.pages[n*2]??e.pages[0],s=e.pages[n*2+1]??{icon:"✝️",heading:"Be a light. Be saved.",body:"The end of this book — and the beginning of doing it. Turn back and read again, or pick another book."};return[i,s]}function $p(e,t,n){return On(On(t,e)+n,e)}function wd(e,t){return`${e}:${t}`}function Wv(e){if(!Array.isArray(e))return[];let t=new Set(ns.flatMap((n)=>Array.from({length:ia(n)},(i,s)=>wd(n.id,s))));return[...new Set(e.filter((n)=>typeof n==="string"&&t.has(n)))].slice(0,60)}function Yo(e,t){return Math.round((On(t,e)+1)/ia(e)*100)}function Vv(e){let t=e&&typeof e==="object"?e:{},n={};for(let i of ns)if(i.id in t)n[i.id]=On(t[i.id],i);return n}var Ed={name:"Pie Duo AR Glasses — concept",plain:"Concept target — not made, not sold, not measured, no price, no preorder. Targets to explore, not simultaneously achieved. AR Pie Duo 3D runs here on your phone; WebXR only where browser and headset support it.",motto:"Be a light. Be saved."},Xp=[{id:"display",name:"Display target",value:"Dual micro-OLED · 1920 × 1200 per eye",plain:"Two wide Pie OS screens, one per eye — Bible pages side by side, never stacked."},{id:"fov",name:"Field of view target",value:"52–58° diagonal",plain:"Wide enough for both screens and the room around them; comfort before size."},{id:"refresh",name:"Refresh target",value:"90–120 Hz",plain:"Smooth page turns, duel light and gentle idle; still under Reduced Motion."},{id:"brightness",name:"Brightness target",value:"1,000+ nits perceived · electrochromic dimming",plain:"Readable indoors and shade; dimming protects eyes and battery."},{id:"tracking",name:"Tracking target",value:"6DoF inside-out · 3DoF fallback",plain:"Anchor the Duo to a desk, or Follow gently; no room scan uploaded."},{id:"weight",name:"Weight target",value:"Under 90 g target, glasses only",plain:"Excludes cable and phone/puck. Targets to explore together — not measured, not simultaneously achieved."},{id:"compute",name:"Compute target",value:"Phone / USB-C puck · Pie OS companion",plain:"Pie Duo stays parent; glasses are a window, never a second OS."},{id:"audio",name:"Audio target",value:"Open-ear speakers · 4-mic array",plain:"Hear the room and Ren; microphones off unless Cohen turns them on."},{id:"fit",name:"Fit target",value:"IPD adjustment · prescription inserts · myopia dial option",plain:"Clear for more eyes; no medical claim, optician inserts stay separate."},{id:"privacy",name:"Privacy rule",value:"Camera/mic off by default · on-device only",plain:"No recording, no upload, no open chat for children; parent gate for settings."},{id:"shell",name:"Shell target",value:"Translucent colour-coded · gold cross emblem",plain:"Crystal Clear and Cohen colours; cross/logo only, never an eye button."},{id:"battery",name:"Battery target",value:"2–4 hours glasses · puck extends",plain:"Honest session target, not a promise; USB-C charging in case."}],Do=[{id:"anchor",name:"Anchor",icon:"⚓",plain:"Pie Duo stays in one place in your room — desk, table, pedestal."},{id:"follow",name:"Follow",icon:"\uD83E\uDDED",plain:"Pie Duo follows gently, always in reach, never spinning."},{id:"cinema",name:"Cinema",icon:"\uD83C\uDFAC",plain:"Wide screens big and calm — movies, gallery, Universe."},{id:"study",name:"Study",icon:"\uD83D\uDCD6",plain:"Bible and Hebrew close and clear — two pages side by side."}];function js(e){return Do.find((t)=>t.id===e)??Do[0]}function sa(e){let t=typeof e==="number"&&Number.isFinite(e)?e:1.6;return Math.round(Math.max(0.8,Math.min(4,t))*10)/10}function Zo(e){let t=typeof e==="number"&&Number.isFinite(e)?e:1;return Math.round(Math.max(0.6,Math.min(1.8,t))*100)/100}function Td(e,t=52){let n=sa(e),i=Math.max(20,Math.min(80,Number.isFinite(t)?t:52));return Math.round(2*n*Math.tan(i*Math.PI/180/2)*100)/100}function Ad(e,t,n){let i=js(e),s=sa(t),r=Zo(n),a={anchor:[0,0,-s],follow:[0,0.08,-Math.min(s,1.8)],cinema:[0,0.12,-Math.max(s,2.4)],study:[0,-0.05,-Math.min(s,1.2)]}[i.id],o=r*(i.id==="cinema"?1.35:i.id==="study"?0.9:1);return{mode:i.id,x:a[0],y:a[1],z:a[2],scale:Math.round(o*100)/100,widthM:Td(s)}}var No=[{id:"cad",name:"CAD",icon:"\uD83D\uDCD0",plain:"Blueprint bench — translucent Pie Duo, parts, hinge, cartridge bay"},{id:"graphic",name:"Graphic",icon:"\uD83C\uDFA8",plain:"Poster bench — Cohen Series palettes and layouts, motto first"},{id:"gaming",name:"Gaming",icon:"\uD83C\uDFAE",plain:"Gaming design bench — setups for play, duel, cinema, study"},{id:"room",name:"Flat-pack Room",icon:"\uD83E\uDE91",plain:"Room planner — pick pieces, see footprint, assembly steps"}];function Cd(e){return No.find((t)=>t.id===e)??No[0]}var Uo=[{id:"front",name:"Front",plain:"Both wide screens, gold hinge spine, deck"},{id:"side",name:"Side",plain:"Hinge fold profile, thin translucent shell"},{id:"top",name:"Top",plain:"Cartridge bay in the top spine, deck footprint"},{id:"exploded",name:"Exploded",plain:"Parts pulled apart — shell, screens, hinge, bay, deck"}];function Rd(e){return Uo.find((t)=>t.id===e)??Uo[0]}var qp=[{id:"shell",name:"Translucent shell",size:"2 × wide panels · concept 16.8 × 9.6 × 0.6 Pie units each",plain:"Colour-coded clear shell — Crystal Clear and Cohen colours, never opaque"},{id:"screens",name:"Wide screens",size:"2 × concept 15.2 × 8.2 Pie units active",plain:"Pie OS live on both, side by side, never stacked"},{id:"hinge",name:"Gold hinge spine",size:"0–180° · detents Closed/Laptop/Book/Flat",plain:"Open close rotate flip — the spine is the book spine too"},{id:"bay",name:"Cartridge bay",size:"Concept 5.4 × 0.8 Pie units slot in top spine",plain:"Clear digital cartridges slide inside the Pie Duo"},{id:"deck",name:"Deck",size:"Concept 34 × 2.8 × 1 Pie units",plain:"Attached base carrying the gold dock — part of the Duo, no outside button"},{id:"emblem",name:"Cross emblem",size:"Gold cross + open book",plain:"Cross/logo only — no menorah, no Star, no eye button"}],ko=[{id:"crystal-gold",name:"Crystal Gold",bg:"#0a1936",accent:"#f2c94c",glow:"#38bdf8",plain:"Reference look — deep blue, gold light, crystal"},{id:"river-teal",name:"River Teal",bg:"#04231f",accent:"#2dd4bf",glow:"#f2c94c",plain:"Jordan water teal with gold"},{id:"ember",name:"Ember Red",bg:"#2a0a12",accent:"#f87171",glow:"#fbbf24",plain:"Warm ember glow, gold trim"},{id:"amethyst",name:"Crown Amethyst",bg:"#1e1038",accent:"#c084fc",glow:"#f2c94c",plain:"Violet crown night, gold cross"},{id:"dawn",name:"Dawn Desert",bg:"#2a1c08",accent:"#fbbf24",glow:"#7dd3fc",plain:"Desert dawn gold, sky edge"}];function Pd(e){return ko.find((t)=>t.id===e)??ko[0]}var Fo=[{id:"hero",name:"Hero Duo",plain:"Pie Duo centre, motto under, tiles below"},{id:"split",name:"Two Screens",plain:"Left menu, right Universe — like the reference"},{id:"letter",name:"Letter Light",plain:"One Hebrew letter ally big, Cohen 5 under"},{id:"book",name:"Open Book",plain:"Two pages side by side, gold spine centre"}];function Id(e){return Fo.find((t)=>t.id===e)??Fo[0]}var Oo=[{id:"desk-play",name:"Desk Play",plain:"Laptop angle on deck, controller near, cartridges in drawer",needs:["desk","drawer","lamp"]},{id:"cinema-duel",name:"Cinema Duel",plain:"Flat wide screens, bench seating, cinema wall behind",needs:["bench","shelf"]},{id:"study-quest",name:"Study Quest",plain:"Book angle, Bible + Hebrew close, quiet lamp light",needs:["desk","shelf","lamp"]},{id:"zen-coop",name:"Zen Co-op",plain:"Garden corner, pass-and-play, calm breathing light",needs:["zen","bench"]}];function Jo(e){return Oo.find((t)=>t.id===e)??Oo[0]}var oi=[{id:"desk",name:"Pie Desk",icon:"\uD83D\uDDA5️",footprint:1.44,plain:"Desk for the Duo on its deck, monitor and lamp space",steps:["Lay two side panels flat","Slot the top panel in","Gold cross caps on the corners"]},{id:"shelf",name:"Cartridge Shelf",icon:"\uD83D\uDC8E",footprint:0.72,plain:"Clear shelves for cartridges, cards and books",steps:["Stand the two uprights","Slide three clear shelves in","Letter gems along the top"]},{id:"pedestal",name:"Duo Pedestal",icon:"\uD83E\uDD67",footprint:0.64,plain:"Lit round pedestal — Pie Duo centre, like the reference",steps:["Join the ring halves","Set the light disc inside","Place the Duo, gold trim up"]},{id:"bench",name:"Cinema Bench",icon:"\uD83C\uDFAC",footprint:1.8,plain:"Two-seat bench facing the giant cinema wall",steps:["Slot legs into the base","Lay the cushion panels","Armrests with cartridge slots"]},{id:"drawer",name:"Library Drawer",icon:"\uD83D\uDDC4️",footprint:0.54,plain:"Second drawer for added apps and book cartridges",steps:["Fold the drawer box","Slide it into the frame","Gold pull with cross"]},{id:"lamp",name:"Lamp of the Word",icon:"\uD83E\uDE94",footprint:0.16,plain:"Warm lamp — ner, a lamp unto my feet",steps:["Stand the stem","Fit the glass shade","Warm light, never harsh"]},{id:"zen",name:"Zen Corner",icon:"\uD83C\uDF3F",footprint:1.2,plain:"Bamboo, stones, raked gravel rings only",steps:["Lay the gravel tray","Place stones and bamboo","Rake the rings calm"]},{id:"wall",name:"Wall Panels",icon:"\uD83E\uDDF1",footprint:0.3,plain:"Other-wall panels — library, gallery, academy, garden",steps:["Hang the rail level","Clip panels on","Swap any time, no tools"]}];function Qs(e){return oi.find((t)=>t.id===e)}function Yp(e){let t=on(e,oi.map((n)=>n.id));return Math.round(t.reduce((n,i)=>n+(Qs(i)?.footprint??0),0)*100)/100}function Zp(e){return on(e,oi.map((n)=>n.id)).flatMap((n)=>{let i=Qs(n);return i?i.steps.map((s)=>`${i.name}: ${s}`):[]})}function Jp(e,t){let n=Jo(e).needs,i=on(t,oi.map((s)=>s.id));return{ready:n.filter((s)=>i.includes(s)),missing:n.filter((s)=>!i.includes(s))}}var Pi=8,Kp=6,$v="S..o..g..##.o#....g.o.T..#.##.....o..b...g..o...",Jr=[{id:"path",name:"Path",icon:"\uD83D\uDEE4️",tile:"o"},{id:"wall",name:"Wall / tree",icon:"\uD83C\uDF33",tile:"#"},{id:"gem",name:"Letter gem",icon:"\uD83D\uDC8E",tile:"g"},{id:"start",name:"Player start",icon:"✝️",tile:"S"},{id:"gate",name:"Tav gate",icon:"ת",tile:"T"},{id:"bot",name:"Bad-bot start",icon:"\uD83E\uDD16",tile:"b"},{id:"erase",name:"Erase",icon:"\uD83E\uDDFD",tile:"."}];function Ld(e){let t=typeof e==="string"?e.replace(/[^.#ogSTb]/g,""):"";return t.length===Pi*Kp?t:$v}function jp(e,t,n){let i=Ld(e).split(""),s=typeof t==="number"&&Number.isInteger(t)?t:-1,r=Jr.find((a)=>a.id===n)??Jr[0];if(s<0||s>=i.length)return i.join("");if(r.tile==="S"||r.tile==="T"){let a=i.indexOf(r.tile);if(a>=0)i[a]="."}return i[s]=r.tile,i.join("")}function Qp(e){let t=Ld(e),n=[...t].filter((o)=>o==="g").length,i=t.indexOf("S"),s=t.indexOf("T");if(i<0)return{ok:!1,gems:n,plain:"No player start yet — paint ✝️ Player start."};if(s<0)return{ok:!1,gems:n,plain:"No Tav gate yet — paint ת Tav gate."};let r=new Set([i]),a=[i];while(a.length){let o=a.shift(),l=o%Pi,c=Math.floor(o/Pi);for(let[d,h]of[[1,0],[-1,0],[0,1],[0,-1]]){let u=l+d,g=c+h,x=g*Pi+u;if(u<0||g<0||u>=Pi||g>=Kp||r.has(x)||t[x]==="#")continue;r.add(x),a.push(x)}}return r.has(s)?{ok:!0,gems:n,plain:`✓ Path to the Tav gate is open · ${n} letter gem${n===1?"":"s"} to collect. Playtest here; full Universe in Pie Duo.`}:{ok:!1,gems:n,plain:"No path to the gate yet — open one tile or move a wall."}}var K=(e)=>document.getElementById(e),Xv=K("status"),qd=K("info-title"),Yd=K("info-body"),ef=K("info-extra"),p=Kr(null);try{p=Kr(JSON.parse(window.localStorage.getItem(Bo)??"null"))}catch{}var tf=0,nf=!1,we=()=>{window.clearTimeout(tf),tf=window.setTimeout(()=>{try{window.localStorage.setItem(Bo,JSON.stringify(p))}catch{if(!nf)nf=!0,le("Save could not write on this device — progress may not keep. Export a save in Cloud Sync.")}},180)},le=(e)=>{Xv.textContent=e},sf=0;function ut(e){let t=document.getElementById("gesture-toast");if(!t)return;t.textContent=e,t.classList.add("show"),window.clearTimeout(sf),sf=window.setTimeout(()=>t.classList.remove("show"),1100)}var Fd=null,Od=null,Bd=null,ar=null,rl=null,mf=null,ha=null,ua=null,pa=null,fa=null,zd=null,el=null,ir=[],tl=null;function al(){ir.forEach(({el:e,url:t})=>{e.pause(),e.remove(),URL.revokeObjectURL(t)}),ir.length=0,tl=null}var er=null;function Kt(){if(!p.sound)return;try{er??=new AudioContext,er.resume().catch(()=>{});let e=er.createOscillator(),t=er.createGain(),n=er.currentTime;e.type="sine",e.frequency.value=659.25,t.gain.setValueAtTime(0,n),t.gain.linearRampToValueAtTime(0.1,n+0.03),t.gain.exponentialRampToValueAtTime(0.001,n+0.5),e.connect(t).connect(er.destination),e.start(n),e.stop(n+0.55)}catch{}}function $e(e=12){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;try{navigator.vibrate?.(e)}catch{}}var qv=[["⌂","Home","Pie OS home — continue and profile","home","Home"],["\uD83C\uDF0D","Cohen Laban Universe","Play Cluster Dual here","game","Universe"],["\uD83C\uDF93","Academy","Hebrew Learning quiz with Ren","learn","Academy"],["\uD83D\uDDBC️","Gallery","Journey panels viewer","gallery","Gallery"],["\uD83D\uDED2","Store","Storehouse — enquiries only","store","Store"],["⚙️","Settings","Customize Pie Duo your way","settings","Settings"]],Yv=[["\uD83D\uDCD6","Bible","Study","bible","Bible"],["א","Hebrew Learning","Quiz","learn","Hebrew"],["\uD83C\uDFAE","Games","Play here","game","Games"],["\uD83C\uDFAC","Movies","Panel player","movies","Movies"],["\uD83C\uDFC6","Achievements","Collection","achievements","Awards"],["\uD83D\uDC65","Community","Pass and play","community","People"],["☁️","Cloud Sync","Save backup","sync","Cloud"],["❤️","Charity","Kind acts","charity","Charity"]],ol=!1,Dn=!1,gf=!1,ci=null,yf=!1;function Mn(){let e=document.getElementById("device");if(!e)return;let t=document.getElementById("customize"),n=Dn||p.screenSize==="wide"&&Zt==="home"&&(!t||t.hidden)&&!ol;e.dataset.layout=p.screenSize==="fill"&&!Dn?"fill":n?"wide":"use",e.dataset.pose=Dn?"laptop":"";let i=Dp(p.screenSize,window.innerWidth,window.innerHeight);e.dataset.eachAspect=String(i.eachAspect);let s=document.getElementById("rotate-hint");if(s)s.hidden=!(n&&!gf&&window.matchMedia("(max-width: 640px) and (orientation: portrait)").matches)}var lr={home:["Pie OS Home","Office on one side, giant cinema on the other, your choice on the other walls. Both screens are yours — continue where you left off."],game:["\uD83C\uDF0D Cohen Laban Universe — native inside Pie Duo","Shalom Town hoverboard slice runs on Pie Duo screens: left map HUD controls, right world, or span both. Collect letter glyph allies, complete the loop, then Alef-Bet Dual Cluster War below. Progress saves on this device."],movies:["\uD83C\uDFAC Movies — Giant Pie Cinema Wall","IMAX-type giant screen (original Pie design, not IMAX). Panel player here — COHEN LABAN journey panels, honestly not a finished feature film."],music:["\uD83C\uDFB5 Music — Shalom Sound Pie","Pick your own music files and listen here on this device, with pause and stop. Nothing is uploaded, no streaming claimed."],cartridges:["\uD83D\uDC8E Cartridges — inside Pie Duo","Tap a clear cartridge on the shelf and it slides inside the Pie Duo bay at the top, futuristic handheld style. Screens, cinema wall, monitor and room light all answer. Tap the bay to open, Eject slides it back out. Physical cartridges are a concept only, not made or sold, no price."],learn:["\uD83C\uDF93 Academy — Hebrew Learning","Ren quizzes you: say the answer out loud, then Ren teaches it. 22 letters, living allies — sound, meaning, number, one word."],bible:["\uD83D\uDCD6 Bible — Study Reader","Opened and studied, never a weapon. References with short KJV theme phrases here and your journal on this device; the full interlinear KJV reader lives in Pie Duo. No verse text is generated here — the one exact KJV quote is on your Christmas Eve observance card in Collection."],store:["\uD83D\uDED2 Store — Storehouse","Book Cartridge placed here first. Real designs, honest labels, enquiries only — no fake checkout, no invented prices, no payment taken here."],books:["\uD83D\uDCDA 3D Books — Book Cartridge","A digital 3D book on the Pie Duo: two glass pages side by side, smooth page turn. Games, learning, community, gallery, Bible study and Storehouse books. Placed in Storehouse first; digital here, physical concept only."],community:["\uD83D\uDC65 Community — Pass and Play","Same-device pass and play. Crew consulted while building; no AI chat in this space, no accounts, nothing faked."],achievements:["\uD83C\uDFC6 Achievements — Collection","Your observance cards, stamps and trophies, kept on this device. Pure Shekels are in-game only, never real money."],library:["\uD83D\uDC8E Library","Your digital cartridges, observance card shelf, favourite apps, recents and quick resume — on this device."],sync:["☁️ Cloud Sync — Save Backup","Honest: no account cloud yet. Export your save file here and import it on another device — your progress travels with you."],charity:["❤️ Charity — Be a Light","Kind acts and prayer journal on this device. No donation is taken here — enquiries only."],settings:["⚙️ Settings","Customize opens inside the screens: screen size, idle, gestures, views, walls, colour options, labels, sound, Zen Calm, blueprint."],gallery:["\uD83D\uDDBC️ Gallery","Journey panels viewer — Earth and stone city, clear cartridges, Zen garden, holy water capsule."],walls:["\uD83E\uDDF1 Other walls","Office stays one side, giant cinema stays the other. North and entry walls are yours — pick in Customize."],ar:["\uD83E\uDD7D AR Glasses — Pie Duo 3D","Concept target specs, honest: no glasses made, sold or priced. AR Pie Duo 3D runs here — Anchor, Follow, Cinema, Study. Camera AR only after you tap and allow; nothing recorded or uploaded. WebXR only where browser and headset support it."],design:["\uD83D\uDCD0 Design Studio — CAD · Graphic · Gaming · Flat-pack Room","Design the Pie Duo here: CAD blueprint with translucent colour options, graphic poster bench, gaming setups, and a flat-pack room planner. Digital concept design — nothing made, sold or priced; dimensions are model targets, not manufacturing specs. Original Cohen Series design."],spaces:["\uD83E\uDDE9 Muse Spaces — Space Cartridges","Clear cartridges for your Meta Muse Spaces, placed inside the Pie Duo like every cartridge. Preview and place are kept here on the screens — this page cannot load, embed or sign into a Space, and no Space link is invented. Open the real Space in Muse, then come back to your cartridge."],zen:["\uD83C\uDF3F Zen Calm","Quiet 3D garden around Pie Duo — bamboo, stone lanterns, still pond, raked gravel rings and slow breathing gold light. Be a light. Be saved."]};function Zd(){return{cartStamps:p.cartStamps,quizRight:p.quizRight,quizBest:p.quizBest,duelWins:p.duelWins,gemsSeen:p.gemsSeen,bibleMarks:p.bibleMarks,zenCalm:p.zenCalm,bookTurns:p.bookTurns}}function hs(e){p.notices=Gp(p.notices,e),we(),ut(e)}function Ui(){let e=Md(Zd());for(let t of e)if(!p.achievementsSeen.includes(t)){p.achievementsSeen.push(t);let n=qo.find((i)=>i.id===t);if(n&&t!=="first-light")hs(`\uD83C\uDFC6 Achievement — ${n.name}`)}we(),di()}var Hd=(e)=>e.replace(/[&<>"']/g,(t)=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function di(){let e=Bp(Zd()),t=zp(e),n=document.getElementById("profile-bar");if(n)n.innerHTML=`<span class="avatar">${kp(p.avatar).icon}</span><span><strong>${Hd(p.profileName)}</strong><small>Level ${t.level} · ${e} XP · \uD83E\uDE99 ${p.shekels} Pure Shekels (in-game)</small></span><span class="xpbar"><span style="width:${Math.round(t.into/Math.max(1,t.need)*100)}%"></span></span>`;let i=document.getElementById("btn-continue");if(i)i.textContent=`▶ Continue — ${ta(p.lastApp).label}${p.cartLoaded?` · ${cn(p.cartLoaded)?.name??""} inside`:""}`}var Dd=(e,t,n,i,s)=>{let r=s;e.font=`${i} ${r}px system-ui,sans-serif`;while(r>9&&e.measureText(t).width>n)r-=2,e.font=`${i} ${r}px system-ui,sans-serif`;return r},te=(e,t,n="")=>{let i=document.createElement("button");return i.type="button",i.className=n,i.textContent=e,i.addEventListener("click",t),i},Me=(e,t="")=>{let n=document.createElement("p");return n.className=t,n.textContent=e,n},Qe=(...e)=>{let t=document.createElement("div");return t.className="app-row",t.append(...e),t},oa=0;function vf(){if(oa)cancelAnimationFrame(oa);oa=0}function _f(){return{x:p.universeX,y:p.universeY,glyphs:p.universeGlyphs,score:p.universeScore,objective:p.universeObjective,loops:p.universeLoops}}function rf(e,t=0){let n=e.getContext("2d");if(!n)return;let{width:i,height:s}=e,r=(d)=>d/100*i,a=(d)=>d/100*s,o=n.createLinearGradient(0,0,0,s);o.addColorStop(0,"#123a8f"),o.addColorStop(0.55,"#38bdf8"),o.addColorStop(1,"#f2c94c"),n.fillStyle=o,n.fillRect(0,0,i,s),n.fillStyle="rgba(255,233,168,.9)",n.beginPath(),n.arc(i*0.84,s*0.16,24,0,Math.PI*2),n.fill(),n.fillStyle="#0e7490",n.fillRect(0,s*0.68,i,s*0.32),n.strokeStyle="rgba(255,255,255,.65)",n.lineWidth=3;for(let d=0;d<5;d++)n.beginPath(),n.moveTo(0,s*(0.73+d*0.05)),n.bezierCurveTo(i*0.3,s*(0.7+d*0.05),i*0.65,s*(0.76+d*0.05),i,s*(0.72+d*0.05)),n.stroke();[[0.04,0.34,0.09,"#d6c7a8"],[0.15,0.25,0.08,"#9db8d2"],[0.27,0.4,0.1,"#e7d8b7"],[0.42,0.28,0.09,"#b8c7dd"],[0.55,0.36,0.11,"#e2cf9f"],[0.7,0.24,0.08,"#a9c6de"],[0.82,0.38,0.1,"#dcc79d"]].forEach(([d,h,u,g],x)=>{n.fillStyle=g,n.fillRect(i*d,s*(0.68-h),i*u,s*h),n.fillStyle=x%2?"#f2c94c":"#1646b8",n.beginPath(),n.moveTo(i*d,s*(0.68-h)),n.lineTo(i*(d+u/2),s*(0.6-h)),n.lineTo(i*(d+u),s*(0.68-h)),n.fill(),n.fillStyle="rgba(255,243,196,.95)";for(let y=0;y<4;y++)for(let f=0;f<3;f++)n.fillRect(i*(d+0.015+f*u/3),s*(0.7-h+y*0.07),5,7)}),n.strokeStyle="#f2c94c",n.lineWidth=7,n.beginPath(),n.moveTo(0,s*0.7),n.quadraticCurveTo(i*0.5,s*0.56,i,s*0.7),n.stroke(),n.lineWidth=2;for(let d=1;d<8;d++){let h=i*d/8;n.beginPath(),n.moveTo(h,s*0.7-Math.sin(d/8*Math.PI)*s*0.065),n.lineTo(h,s*0.82),n.stroke()}n.strokeStyle="rgba(255,255,255,.85)",n.setLineDash([8,7]),n.lineWidth=3,n.beginPath(),ea.forEach((d,h)=>h?n.lineTo(r(d.x),a(d.y)):n.moveTo(r(d.x),a(d.y))),n.closePath(),n.stroke(),n.setLineDash([]),n.textAlign="center",ea.forEach((d)=>{n.font="24px system-ui",n.fillText(d.icon,r(d.x),a(d.y)-8),n.font="800 11px system-ui",n.fillStyle="#071224",n.fillText(d.name,r(d.x),a(d.y)+16)}),Yr.forEach((d)=>{let h=p.universeGlyphs.includes(d.id);n.globalAlpha=h?0.35:1,n.fillStyle=h?"#94a3b8":"#fff3c4",n.beginPath(),n.arc(r(d.x),a(d.y),17,0,Math.PI*2),n.fill(),n.strokeStyle="#f2c94c",n.lineWidth=3,n.stroke(),n.fillStyle="#7c2d12",n.font="900 22px system-ui",n.fillText(d.glyph,r(d.x),a(d.y)+8),n.globalAlpha=1});let c=window.matchMedia("(prefers-reduced-motion: reduce)").matches?0:Math.sin(t/280)*3;n.save(),n.translate(r(p.universeX),a(p.universeY)+c),n.fillStyle="rgba(56,189,248,.45)",n.beginPath(),n.ellipse(0,16,30,8,0,0,Math.PI*2),n.fill(),n.fillStyle="#f2c94c",n.beginPath(),n.ellipse(0,12,28,7,0,0,Math.PI*2),n.fill(),n.font="30px system-ui",n.fillText("\uD83E\uDDD1\uD83C\uDFFD‍\uD83E\uDDB1",0,8),n.font="18px system-ui",n.fillText("✝",16,-18),n.restore(),n.fillStyle="rgba(4,20,50,.78)",n.fillRect(10,10,Math.min(i-20,330),42),n.fillStyle="#ffe9a8",n.textAlign="left",n.font="900 15px system-ui",n.fillText(`Shalom Town · Score ${p.universeScore} · Glyphs ${p.universeGlyphs.length}/5`,20,36)}function Zv(e){vf();let t=document.getElementById("universe-left"),n=ts[p.universeObjective],i=document.createElement("div");i.className="universe-hud",i.innerHTML=`<h2>\uD83C\uDF0D Universe HUD</h2><p><strong>Objective:</strong> ${n}</p>
    <p>Score <strong>${p.universeScore}</strong> · Glyphs <strong>${p.universeGlyphs.length}/5</strong> · Loops <strong>${p.universeLoops}</strong></p>
    <p class="universe-map" aria-label="Shalom Town map">${ea.map((c)=>`<span style="left:${c.x}%;top:${c.y}%" title="${c.name}">${c.icon}</span>`).join("")}<b style="left:${p.universeX}%;top:${p.universeY}%">\uD83D\uDEF9</b></p>
    <p>Left: map, HUD, controls. Right: world. Span keeps compact HUD left. Saved on this device.</p>`;let s=(c,d,h)=>{let u=xd(_f(),c,d);if(p.universeX=u.x,p.universeY=u.y,p.universeGlyphs=u.glyphs,p.universeScore=u.score,p.universeObjective=u.objective,p.universeLoops=u.loops,u.found)p.shekels+=5,hs(`✨ ${u.found} ally joined — +5 Pure Shekels`),Kt(),xa();we(),le(`\uD83D\uDEF9 ${h} — near ${u.place}. ${ts[p.universeObjective]}.`),Ge("game")},r=document.createElement("div");if(r.className="universe-pad",r.setAttribute("aria-label","Hoverboard controls"),r.append(te("⬆",()=>s(0,-9,"North")),te("⬅",()=>s(-9,0,"West")),te("✝",()=>s(0,0,"Be a light")),te("➡",()=>s(9,0,"East")),te("⬇",()=>s(0,9,"South"))),i.append(r,Qe(...Io.map((c)=>te(`${p.universeMode===c.id?"✓ ":""}${c.name}`,()=>{p.universeMode=c.id,we(),Ge("game"),le(`${c.name} — ${c.plain}.`)})))),t)t.hidden=!1,t.innerHTML="",t.append(i);let a=document.createElement("div");a.className=`universe-world ${p.universeMode}`;let o=document.createElement("canvas");o.width=720,o.height=460,o.className="universe-canvas",o.setAttribute("aria-label","Shalom Town hoverboard world inside Pie Duo — use left-screen controls or arrow keys"),a.append(o,Me(p.universeMode==="span"?"Span both displays: world wide across Pie Duo, compact HUD left. Native here, not a detached page.":"Right screen world: futuristic Shalom Town waterfront, hoverboard loop, letter glyph allies.","teach")),e.append(a);let l=window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(rf(o),!l){let c=(d)=>{if(Zt!=="game")return;rf(o,d),oa=requestAnimationFrame(c)};oa=requestAnimationFrame(c)}}var Zt="home",Gd=[0,0],Ko=0,jo=0,af=1,Wd=new Set,tr=[],Bn=[0,0],ra=0,os=!1,nl="",sr=0,Di="",of=0,xf=(e)=>Math.floor(Math.random()*e);function Jv(){let e=[...It],t=[];while(t.length<4)t.push(e.splice(xf(e.length),1)[0]);return t}function Kv(e){e.append(Me(`✝️ Observance cards — ${p.observanceCards.length}/${Xs.length} in your collection`,"ach-on")),Xs.forEach((t)=>{let n=p.observanceCards.includes(t.id),i=document.createElement("article");i.className=`observance-card${n?"":" observance-locked"}`,i.setAttribute("aria-label",`${t.name} observance card — ${n?"in your collection":"not in your collection yet"}`);let s=Me("✝","observance-cross");s.setAttribute("aria-hidden","true");let r=Me(t.glyph,"observance-glyph");r.setAttribute("aria-hidden","true"),r.lang="he",r.dir="rtl";let a=document.createElement("h3");a.className="observance-greeting",a.textContent=t.greeting;let o=Me("","observance-word"),l=document.createElement("span");l.lang="he",l.dir="rtl",l.textContent=t.word,o.append(`${t.letter} · `,l,` · ${t.translit} — ${t.gloss}`);let c=document.createElement("blockquote");c.className="observance-quote",c.textContent=`“${t.quote}”`;let d=document.createElement("cite");d.className="observance-ref",d.textContent=t.ref;let h=Me("","observance-date"),u=document.createElement("time");if(u.dateTime=t.dateISO,u.textContent=t.dateLabel,h.append(`${t.observance} · `,u," · Cohen Series"),i.append(s,a,r,o,Me(`Letter ${t.glyph} ${t.letter} · sound ${t.sound} · meaning ${t.meaning} · number ${t.value} · picture-word ${t.word} ${t.translit}, ${t.gloss}`,"observance-five"),c,d,Me(t.motto,"observance-motto"),h,Me(n?"✓ In your collection — kept on this device":"Not in your collection yet","observance-held")),!n)i.append(te("✝️ Add card to collection",()=>{p.observanceCards=[...p.observanceCards,t.id],we(),Ui(),Kt(),$e([10,40,10]),hs(`✝️ ${t.name} — added to your collection`),Ge(Zt)},"observance-add"));e.append(i)})}var il=null,us=!1,la=null;function ls(){let e=Ad(p.arMode,p.arDistance,p.arScale);return document.documentElement.style.setProperty("--ar-scale",String(e.scale)),document.body.dataset.arMode=e.mode,el?.(),e}function ki(e=!0){il?.getTracks().forEach((i)=>i.stop()),il=null;let t=document.getElementById("ar-camera");if(t)t.pause(),t.srcObject=null,t.hidden=!0;if(la)window.removeEventListener("deviceorientation",la),la=null;us=!1,document.body.classList.remove("ar-live");let n=document.getElementById("ar-stop");if(n)n.hidden=!0;if(document.documentElement.style.setProperty("--ar-x","0px"),document.documentElement.style.setProperty("--ar-y","0px"),e)le("AR off — camera stopped, nothing recorded or uploaded. Pie Duo is home.");if(Zt==="ar")Ge("ar")}document.addEventListener("visibilitychange",()=>{if(document.hidden&&us)ki(!1)});window.addEventListener("pagehide",()=>{if(us)ki(!1)});async function jv(){if(!navigator.mediaDevices?.getUserMedia){le("Camera AR is not available in this browser — Pie Duo 3D room still works. Try Chrome on Android over HTTPS."),ut("\uD83E\uDD7D Camera AR not available here");return}try{le("Asking camera permission — AR only, no recording, no upload, no microphone."),il=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"},width:{ideal:1280},height:{ideal:720}},audio:!1});let e=document.getElementById("ar-camera");e.srcObject=il,e.hidden=!1,await e.play(),us=!0,document.body.classList.add("ar-live"),ls();let t=document.getElementById("ar-stop");if(t)t.hidden=!1;let n=window.DeviceOrientationEvent;if(n?.requestPermission)try{await n.requestPermission()}catch{}if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){let i=null,s=null;la=(r)=>{if(r.gamma===null||r.beta===null)return;i??=r.gamma,s??=r.beta;let a=Math.max(-26,Math.min(26,(r.gamma-i)*1.1)),o=Math.max(-18,Math.min(18,(r.beta-s)*0.8));document.documentElement.style.setProperty("--ar-x",`${a}px`),document.documentElement.style.setProperty("--ar-y",`${o}px`)},window.addEventListener("deviceorientation",la)}$e([10,40,10]),Kt(),le(`\uD83E\uDD7D Camera view — Pie Duo floats over your room (not anchored tracking) — ${js(p.arMode).name}, ${p.arDistance.toFixed(1)} m, screens about ${Td(p.arDistance)} m wide. Camera on this device only; tap Stop AR to end.`),Ge("ar")}catch{ki(!1),le("Camera permission was not given — AR stayed off, nothing recorded. Pie Duo 3D room still works."),ut("\uD83E\uDD7D Camera off — permission needed")}}async function Qv(){let e=navigator.xr;if(!e?.isSessionSupported||!e.requestSession||!zd){le("WebXR AR is not supported in this browser/headset — use Camera AR here, honest fallback."),ut("\uD83E\uDD7D WebXR not supported here");return}try{if(!await e.isSessionSupported("immersive-ar")){le("This device does not offer immersive-ar WebXR — use Camera AR here, honest fallback."),ut("\uD83E\uDD7D WebXR AR not offered here");return}let t=await e.requestSession("immersive-ar",{optionalFeatures:["local-floor","dom-overlay"],domOverlay:{root:document.getElementById("device")}});await zd(t),le("\uD83E\uDD7D WebXR AR live — translucent Pie Duo 3D in your space. Exit AR in the headset to return.")}catch{le("WebXR AR could not start — nothing changed. Camera AR still works here."),ut("\uD83E\uDD7D WebXR could not start")}}function Ge(e){if(Zt=e,document.getElementById("device").dataset.app=e,e!=="books"){let i=document.getElementById("book-left");if(i)i.hidden=!0,i.innerHTML=""}if(e!=="game"){let i=document.getElementById("universe-left");if(i)i.hidden=!0,i.innerHTML="";vf()}let t=ef,n=t.contains(document.activeElement)?document.activeElement.textContent:null;if(t.innerHTML="",Di!==e)window.clearInterval(sr),Di="";if(e==="home"){let i=document.createElement("input");if(i.value=p.profileName,i.maxLength=24,i.setAttribute("aria-label","Your player name on this device"),i.addEventListener("input",()=>{p.profileName=i.value.trim().slice(0,24)||"Player 1",we(),di(),le(`Player name saved on this device — ${p.profileName}.`)}),t.append(Me("Your profile lives on this device — no account."),i),t.append(Qe(...Zr.map((s)=>te(`${s.icon} ${s.name}`,()=>{p.avatar=s.id,we(),di(),Ge("home")})))),p.recents.length)t.append(Me("Recent — tap to resume:"),Qe(...p.recents.map((s)=>te(`▶ ${ta(s).label}`,()=>Ze(s)))));if(p.notices.length)t.append(Me("\uD83D\uDD14 "+p.notices.slice(0,3).join(" · ")));t.append(Qe(te("▶ Continue",()=>Ze(p.lastApp)),te("\uD83D\uDC8E Library",()=>Ze("library")),te("\uD83C\uDFC6 Collection",()=>Ze("achievements")),te("\uD83E\uDD7D AR Glasses",()=>Ze("ar")),te("\uD83D\uDCD0 Design Studio",()=>Ze("design")),te("\uD83E\uDDE9 Muse Spaces",()=>Ze("spaces"))))}if(e==="learn"){let i=Fp(Ko,af);t.append(Me(`Ren asks: ${i.letter.glyph} ${i.letter.name} — what sound and meaning? Say it out loud first. Streak ${jo} · best ${p.quizBest}`));let s=Me("","teach"),r=!1;i.choices.forEach((a,o)=>t.append(te(`${a.sound} — ${a.meaning}`,()=>{if(r)return;if(r=!0,t.querySelectorAll(".choice").forEach((l)=>{l.disabled=!0}),o===i.answer){let l=!Wd.has(i.letter.name);if(l)Wd.add(i.letter.name),jo++,p.quizRight++,p.quizBest=Math.max(p.quizBest,jo),p.shekels+=2;s.textContent=`✓ Ken! ${i.letter.glyph} ${i.letter.name} — sound ${i.letter.sound}, ${i.letter.meaning}, number ${i.letter.value}. One word: ${i.letter.word} (${i.letter.translit}) — ${i.letter.gloss}.${l?" +2 Pure Shekels.":" Practice — already earned this letter this visit."}`,Kt(),$e([10,40,10])}else jo=0,s.textContent=`Ren teaches: ${i.letter.glyph} ${i.letter.name} — sound ${i.letter.sound}, ${i.letter.meaning}, number ${i.letter.value}. One word: ${i.letter.word} (${i.letter.translit}) — ${i.letter.gloss}. Try the next one, you can do it.`,$e();we(),Ui()},"choice"))),t.append(s,Qe(te("Next letter ▶",()=>{Ko=(Ko+1)%22,af++,Ge("learn")}),te("↻ Alef again",()=>{Ko=0,Ge("learn")})))}if(e==="game"){if(Zv(t),t.append(Me("⚔️ Alef-Bet Dual Cluster War — quick match below. Letters are allies; verse light sends bad bots home righteous.","teach")),!tr.length)tr=Jv(),Bn=[0,0],ra=0;t.append(Me(`Cluster Dual quick match — battle ${Math.min(ra+1,4)} of 4 · You ${Bn[0]} — ${Bn[1]} Computer · \uD83E\uDE99 ${p.shekels} Pure Shekels (in-game only)`));let i=Me(nl||"Pick a letter card — your ally delivers verse light. Higher value wins; Alef vs Tav draws and replays.","teach"),s=Qe(...tr.map((r,a)=>te(`${r.glyph} ${r.name} · ${r.value}`,()=>{if(os)return;os=!0;let o=It[xf(22)],l=Op(r,o);if(l==="draw"&&(r.name==="Alef"&&o.name==="Tav"||r.name==="Tav"&&o.name==="Alef")){i.textContent=`${r.glyph} ${r.name} vs ${o.glyph} ${o.name} — beginning meets final gate: a draw! Round replayed, pick again.`,os=!1,$e();return}if(tr.splice(a,1),ra++,l==="win")Bn[0]++,i.textContent=`${r.glyph} ${r.name} ${r.value} beats ${o.glyph} ${o.name} ${o.value} — verse light sends the bad bot home righteous. ✝️`,Kt();else if(l==="lose")Bn[1]++,i.textContent=`${o.glyph} ${o.name} ${o.value} beats ${r.glyph} ${r.name} ${r.value} — your ally is safe, letters are never attacked. Next battle.`;else i.textContent=`${r.glyph} ${r.name} vs ${o.glyph} ${o.name} — tie, no point.`;if(ra>=4){if(p.duelPlayed++,Bn[0]>Bn[1])p.duelWins++,p.shekels+=10,i.textContent+=` Match won ${Bn[0]}–${Bn[1]}! +10 Pure Shekels. \uD83C\uDFC6`,xa();else i.textContent+=` Match ${Bn[0]}–${Bn[1]} — good game, play again. No losing punished.`;we(),Ui(),t.append(te("▶ New match",()=>{tr=[],nl="",os=!1,Ge("game")})),os=!1}nl=i.textContent??"",we(),s.querySelectorAll("button").forEach((c)=>{c.disabled=!0}),window.setTimeout(()=>{if(os=!1,ra<4&&Zt==="game")Ge("game")},1600)},"card-btn")));t.append(s,i)}if(e==="bible"){let i=Ii[ln(p.bibleAt,Ii.length)],s=p.bibleMarks.includes(p.bibleAt);t.append(Me(`\uD83D\uDCD6 ${i.ref} — ${i.theme}. Open your Bible and study it there; full interlinear reader in Pie Duo.`,"teach")),t.append(Qe(te("◀ Prev",()=>{p.bibleAt=ln(p.bibleAt-1,Ii.length),we(),Ge("bible")}),te(s?"\uD83D\uDD16 Bookmarked":"\uD83D\uDD16 Bookmark",()=>{p.bibleMarks=s?p.bibleMarks.filter((a)=>a!==p.bibleAt):[...p.bibleMarks,p.bibleAt],we(),Ui(),Ge("bible")}),te("Next ▶",()=>{p.bibleAt=ln(p.bibleAt+1,Ii.length),we(),Ge("bible")})));let r=document.createElement("textarea");if(r.value=p.bibleNote,r.maxLength=500,r.placeholder="Study journal — what did you learn? (on this device)",r.setAttribute("aria-label","Bible study journal on this device"),r.addEventListener("input",()=>{p.bibleNote=r.value.slice(0,500),we(),le("Study journal saved on this device.")}),t.append(r),p.bibleMarks.length)t.append(Me("Bookmarks: "+p.bibleMarks.map((a)=>Ii[a].ref).join(" · ")))}if(e==="movies"||e==="gallery"){let i=e==="movies"?bd:Sd,s=e==="movies"?p.movieAt:p.galleryAt,r=i[ln(s,i.length)],a=Me(`${r.icon} ${r.title} — ${r.plain}`,"teach"),o=(c)=>{if(e==="movies")p.movieAt=ln(c,i.length);else p.galleryAt=ln(c,i.length);we(),Ge(e)},l=te(Di===e?"⏸ Pause":"▶ Play panels",()=>{if(Di===e){Di="",window.clearInterval(sr),Ge(e);return}if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){le("Reduced Motion — panels stay still, tap Next when ready.");return}Di=e,window.clearInterval(sr),sr=window.setInterval(()=>{if(Zt===e)o((e==="movies"?p.movieAt:p.galleryAt)+1)},3200),Ge(e)});t.append(a,Me(`Panel ${ln(s,i.length)+1} of ${i.length}`),Qe(te("◀ Prev",()=>o(s-1)),l,te("Next ▶",()=>o(s+1)),...e==="movies"?[te("\uD83C\uDFAC Cinema side",()=>Jt("cinema"))]:[]))}if(e==="music"){let i=document.createElement("label");i.innerHTML="<span>Pick music files from this device</span>";let s=document.createElement("input");s.type="file",s.accept="audio/*",s.multiple=!0,s.setAttribute("aria-label","Pick music files from this device");let r=document.createElement("div"),a=()=>{r.innerHTML="",ir.forEach((o)=>r.append(Qe(te(`▶ ${o.name}`,()=>{ir.forEach((l)=>l.el.pause()),tl=o.el,o.el.play().catch(()=>le("That music file could not play here — try another.")),le(`Playing ${o.name} — on this device only.`)}))))};a(),s.addEventListener("change",()=>{if([...s.files??[]].forEach((o)=>{let l=URL.createObjectURL(o),c=new Audio(l);document.body.append(c),c.hidden=!0,ir.push({el:c,url:l,name:o.name.replace(/\.[a-z0-9]+$/i,"")})}),a(),s.files?.length)le("Your music stays on this device — nothing uploaded.");s.value=""}),i.append(s),t.append(i,r,Qe(te("⏸ Pause",()=>{ir.forEach((o)=>o.el.pause()),le("Music paused.")}),te("▶ Resume",()=>{if(tl)tl.play().catch(()=>{});else le("Pick music files first — then Resume works.")}),te("⏹ Stop",()=>{al(),r.innerHTML="",le("Music stopped, files released.")})))}if(e==="achievements"){Kv(t);let i=Md(Zd());qo.forEach((s)=>t.append(Me(`${i.includes(s.id)?s.icon:"\uD83D\uDD12"} ${s.name} — ${s.plain}${i.includes(s.id)?" ✓":""}`,i.includes(s.id)?"ach-on":"ach-off"))),t.append(Me(`Cartridge stamps ${p.cartStamps.length}/${rs.stampsTotal} · Quiz right ${p.quizRight} · Duel wins ${p.duelWins}/${p.duelPlayed} · \uD83E\uDE99 ${p.shekels} Pure Shekels (in-game only)`))}if(e==="library"||e==="cartridges"){if(e==="library")t.append(Qe(te(p.observanceCards.includes(Xs[0].id)?"✝️ Christmas Eve Nun card — in your collection":"✝️ Christmas Eve Nun card — add to collection",()=>Ze("achievements"))));if(t.append(Me(`Inside Pie Duo: ${cn(p.cartLoaded)?.name??"empty"} · Cartridges placed inside: ${p.cartAdded.length} · Stamps ${p.cartStamps.length}/${rs.stampsTotal}`)),p.cartLoaded)t.append(Qe(te("▶ Open cartridge inside",()=>ya()),te("⏏ Eject",()=>{Xd(),Ge(Zt)})));t.append(Qe(...Xn.map((i)=>te(`${i.icon} ${i.name}`,()=>li(i.id)))));{let i=qs(p.bookId);t.append(Qe(te(`\uD83D\uDCDA Continue reading — ${i.title} · ${Yo(i,p.bookSpread)}%`,()=>Ze("books"))))}if(t.append(Me("Favourite apps — tap ★ to keep near:")),t.append(Qe(...$n.filter((i)=>["game","learn","bible","books","movies","music","gallery","spaces"].includes(i.id)).map((i)=>te(`${p.favourites.includes(i.id)?"★":"☆"} ${i.label}`,()=>{p.favourites=as(p.favourites,i.id),we(),Ge(Zt)})))),p.favourites.length)t.append(Qe(...p.favourites.map((i)=>te(`▶ ${ta(i).label}`,()=>Ze(i)))))}if(e==="spaces"){let i=gd(p.spaceAt)??Zs[0],s=p.cartLoaded===i.id,r=document.createElement("article");r.className="space-preview",r.style.setProperty("--cart",i.color);let a=document.createElement("h3");a.textContent=`${i.icon} ${i.name.replace(" Pie","")} ${i.letter}`;let o=Me(`Muse Space: ${i.spaceSlug} · ${s?"inside Pie Duo ✓":"on the Space shelf"} · Stamps ${p.cartStamps.length}/${rs.stampsTotal}`,"space-slug"),l=Me(`${i.plain}. ${i.integration}.`,"teach"),c=Me("Preview here — this page cannot load, embed or sign into your Meta Muse Space, and no Space link is invented. Open the real Space in Muse; your cartridge and place stay kept here. Digital cartridge here, physical concept only, not made or sold, no price.");r.append(a,o,l,c),t.append(r),t.append(Qe(s?te("⏏ Eject Space cartridge",()=>{Xd(),Ge("spaces")}):te(`\uD83D\uDC8E Place ${i.name.replace(" Pie","")} inside Pie Duo`,()=>li(i.id)),te("⧉ Copy Space slug",()=>{let h=()=>le(`Copied Space slug “${i.spaceSlug}” — open that Space in Muse.`);if(navigator.clipboard?.writeText)navigator.clipboard.writeText(i.spaceSlug??i.id).then(h).catch(()=>le(`Space slug: ${i.spaceSlug} — open that Space in Muse.`));else le(`Space slug: ${i.spaceSlug} — open that Space in Muse.`)}))),t.append(Me("\uD83E\uDDE9 Space shelf — tap a clear Space cartridge to preview, place it inside, stamp collected:"));let d=document.createElement("div");d.className="space-shelf",d.setAttribute("role","group"),d.setAttribute("aria-label","Meta Muse Space cartridge shelf"),Zs.forEach((h)=>{let u=te(`${h.icon} ${h.name.replace(" Pie","")} ${h.letter}${p.cartLoaded===h.id?" ✓ inside":""}`,()=>{if(p.spaceAt=h.id,we(),$e(),p.cartLoaded===h.id)Ge("spaces");else li(h.id);if(Zt!=="spaces")Ze("spaces");else Ge("spaces")},"space-cart");u.style.setProperty("--cart",h.color),u.setAttribute("aria-pressed",String(h.id===i.id)),u.setAttribute("aria-label",`${h.name} — ${h.plain}`),d.append(u)}),t.append(d)}if(e==="books"){let i=qs(p.bookId);p.bookSpread=On(p.bookSpread,i);let[s,r]=Vp(i,p.bookSpread),a=ia(i),o=wd(i.id,p.bookSpread),l=p.bookMarks.includes(o);t.append(Me(`${i.icon} ${i.title} — ${i.category}. ${i.plain}`,"teach"));let c=document.createElement("div");c.className="book-shelf",c.setAttribute("role","group"),c.setAttribute("aria-label","Book shelf — games, learning, community, gallery, Bible study, Storehouse"),ns.forEach((y)=>{let f=te(`${y.icon} ${y.title}`,()=>{if(y.id===p.bookId){le(`\uD83D\uDCDA ${y.title} is open — your place is kept.`);return}p.bookPlaces[p.bookId]=p.bookSpread,p.bookId=y.id,p.bookSpread=On(p.bookPlaces[y.id]??0,y),we(),$e(),Ge("books"),le(`\uD83D\uDCDA ${y.title} — ${y.category}. Two glass pages side by side, tap Next page to turn.`)},"book-spine");f.style.setProperty("--book",y.color),f.setAttribute("aria-pressed",String(y.id===i.id)),f.setAttribute("aria-label",`${y.title} — ${y.category}. ${y.plain}`),c.append(f)});let d=document.createElement("div");d.className=`book-3d${p.bookLargeText?" book-large":""}`,d.style.setProperty("--book",i.color),d.setAttribute("role","group"),d.setAttribute("aria-label",`${i.title}, pages ${p.bookSpread*2+1} and ${p.bookSpread*2+2} of ${i.pages.length}, side by side`);let h=(y,f,m)=>{let P=document.createElement("article");P.className=`book-page book-page-${f}`;let S=document.createElement("span");S.className="book-page-icon",S.textContent=y.icon,S.setAttribute("aria-hidden","true");let T=document.createElement("h3");T.textContent=y.heading;let N=document.createElement("p");N.textContent=y.body;let C=document.createElement("small");return C.className="book-page-num",C.textContent=`Page ${m}`,P.append(S,T,N,C),P},u=document.createElement("span");u.className="book-leaf",u.setAttribute("aria-hidden","true"),d.append(u,h(r,"right",p.bookSpread*2+2)),t.append(d);let g=document.getElementById("book-left");if(g){g.hidden=!1,g.innerHTML="",g.style.setProperty("--book",i.color),g.className=p.bookLargeText?"book-large":"";let y=Me(`${i.icon} ${i.title} — ${i.category} · left page`,"book-left-head");g.append(y,h(s,"left",p.bookSpread*2+1),Me("Be a light. Be saved. ✝","book-left-foot"))}let x=(y)=>{if(performance.now()<of)return;let f=$p(i,p.bookSpread,y);if(f===p.bookSpread){le(y>0?"\uD83D\uDCDA Last pages — pick another book above, or turn back.":"\uD83D\uDCDA First pages — the book opens here."),$e();return}if(p.bookSpread=f,p.bookPlaces[i.id]=f,p.bookTurns++,!window.matchMedia("(prefers-reduced-motion: reduce)").matches)of=performance.now()+520;we(),Ui(),$e([8,24,8]),Kt(),Ge("books");let m=ef.querySelector(".book-3d");if(m&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches)m.classList.add(y>0?"turn-next":"turn-prev"),window.setTimeout(()=>m.classList.remove("turn-next","turn-prev"),520);le(`\uD83D\uDCDA ${i.title} — pages ${f*2+1}–${f*2+2}, ${Yo(i,f)}% through. Place kept on this device.`)};if(t.append(Me(`Spread ${p.bookSpread+1} of ${a} · ${Yo(i,p.bookSpread)}% · ${l?"\uD83D\uDD16 Bookmarked":"Tap Bookmark to keep this place"}`)),t.append(Qe(te("⌂ Home",()=>Ze("home")),te("\uD83D\uDCDA Contents",()=>{c.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}),le("Contents — seven Cohen Series books, your place in each is kept.")}),te("◀ Prev page",()=>x(-1)),te(l?"\uD83D\uDD16 Bookmarked":"\uD83D\uDD16 Bookmark",()=>{p.bookMarks=l?p.bookMarks.filter((y)=>y!==o):[...p.bookMarks,o],we(),Ge("books")}),te("Next page ▶",()=>x(1)))),t.append(Qe(te(p.bookLargeText?"Aa Bigger text ✓":"Aa Bigger text",()=>{p.bookLargeText=!p.bookLargeText,we(),Ge("books")}),te(p.cartLoaded==="book"?"\uD83D\uDCDA Book Pie inside ✓":"\uD83D\uDC8E Place Book Pie inside",()=>li("book")),te("\uD83D\uDED2 Storehouse first",()=>Ze("store")))),t.append(Me("Contents — tap a book, your place is kept:"),c),p.bookMarks.length)t.append(Me("Your bookmarks — tap to return:")),t.append(Qe(...p.bookMarks.map((y)=>{let[f,m]=y.split(":"),P=qs(f);return te(`\uD83D\uDD16 ${P.title} · pages ${Number(m)*2+1}–${Number(m)*2+2}`,()=>{p.bookPlaces[p.bookId]=p.bookSpread,p.bookId=P.id,p.bookSpread=On(Number(m),P),p.bookPlaces[P.id]=p.bookSpread,we(),Ge("books")})})))}if(e==="store"){let i=document.createElement("div");i.className="store-featured",i.append(Me("\uD83D\uDCDA Placed here first — Book Cartridge · Digital 3D Book ס","teach"),Me("Clear Samekh cartridge with a glass 3D book inside: games, learning, community, gallery, Bible study and Storehouse pages, two pages side by side. Digital here; physical concept only, not made or sold. Enquiry only, no price.")),i.append(Me("Enquiry does not unlock anything — the digital book reads here now. Physical cartridge is a concept only, awaiting confirmation, no payment."));let s=document.createElement("div");if(s.className="book-shelf",s.setAttribute("role","group"),s.setAttribute("aria-label","Book categories — tap to open that book"),ns.forEach((r)=>{let a=te(`${r.icon} ${r.title} · ${r.category}`,()=>{if(performance.now()<cr){le("Cartridge sliding inside — one moment, nothing lost.");return}if(p.bookPlaces[p.bookId]=p.bookSpread,p.bookId=r.id,p.bookSpread=On(p.bookPlaces[r.id]??0,r),we(),p.cartLoaded!=="book")li("book");Ze("books")},"book-spine");a.style.setProperty("--book",r.color),s.append(a)}),i.append(s),i.append(Qe(te(p.cartLoaded==="book"?"\uD83D\uDCDA Book Pie inside ✓ — open book":"\uD83D\uDC8E Place inside Pie Duo",()=>{if(performance.now()<cr){le("Cartridge sliding inside — one moment, nothing lost.");return}if(p.cartLoaded!=="book")li("book");Ze("books")}),te("\uD83D\uDCD6 Open 3D book",()=>Ze("books")),te(p.enquiry.includes(na[0].name)?"✓ In enquiry — tap to remove":"Add to enquiry",()=>{p.enquiry=as(p.enquiry,na[0].name),we(),Ge("store")}))),t.append(i),na.slice(1).forEach((r)=>{let a=p.enquiry.includes(r.name);t.append(Me(`${r.name} — ${r.plain}`),te(a?"✓ In enquiry — tap to remove":"Add to enquiry",()=>{p.enquiry=as(p.enquiry,r.name),we(),Ge("store")}))}),p.enquiry.length){let r=encodeURIComponent(`Shalom, Cohen Series. Enquiry (awaiting confirmation, no payment here):
- ${p.enquiry.join(`
- `)}`),a=document.createElement("a");a.className="app-link",a.href=`mailto:cohenseries@gmail.com?subject=Storehouse%20enquiry&body=${r}`,a.textContent="✉️ Send enquiry email — awaiting confirmation",t.append(a)}}if(e==="community"){let[i,s]=Gd,r=Me("Pass and play scoreboard — same device, take turns. Player 1: 0 · Player 2: 0","teach"),a=()=>{Gd=[i,s],r.textContent=`Pass and play — Player 1: ${i} · Player 2: ${s}. Hand the Pie Duo over, be kind.`};t.append(r,Qe(te("Player 1 +1",()=>{i++,a(),Kt()}),te("Player 2 +1",()=>{s++,a(),Kt()}),te("↻ Reset",()=>{i=0,s=0,a()}),te("⚔️ Duel together",()=>Ze("game")))),a()}if(e==="sync"){t.append(Me("No account cloud yet — honest. Export your save, keep the file, import it anywhere Pie Duo opens.")),t.append(Qe(te("⬇ Export save",()=>{let r=new Blob([JSON.stringify(p,null,2)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(r),a.download="pie-duo-save.json",a.click(),window.setTimeout(()=>URL.revokeObjectURL(a.href),4000),hs("☁️ Save exported — keep it safe")})));let i=document.createElement("label");i.innerHTML="<span>Import a Pie Duo save file</span>";let s=document.createElement("input");s.type="file",s.accept="application/json,.json",s.setAttribute("aria-label","Import a Pie Duo save file"),s.addEventListener("change",()=>{let r=s.files?.[0];if(!r)return;if(r.size>262144){le("That save file is too big — nothing changed.");return}r.text().then((a)=>{try{let o=JSON.parse(a);if(!o||typeof o!=="object"||["gestureMode","cartStamps","profileName","screenSize","hingeDeg"].filter((c)=>(c in o)).length<4||typeof o.saveVersion==="number"&&o.saveVersion>13)throw Error("not a save");if(!window.confirm("Import this Pie Duo save? It replaces progress on this device."))return;p=Kr(o),uf(),hs("☁️ Save imported — progress restored"),Ze("home")}catch{le("That file is not a Pie Duo save — nothing changed.")}})}),i.append(s),t.append(i),t.append(te("\uD83D\uDDD1 Reset progress on this device",()=>{if(window.confirm("Reset Pie Duo progress on this device? Cartridges, stamps and scores clear. Your observance card stays in your collection."))p=Kr(null),uf(),Ze("home")}))}if(e==="charity"){Wr.forEach((s)=>{let r=p.charityDone.includes(s.id);t.append(te(`${r?"✓":"○"} ${s.name}`,()=>{if(p.charityDone=as(p.charityDone,s.id),!r&&!p.charityPaid.includes(s.id))p.shekels+=1,p.charityPaid.push(s.id);we(),di(),Ge("charity")},"choice"))});let i=document.createElement("a");i.className="app-link",i.href="mailto:cohenseries@gmail.com?subject=Charity%20enquiry",i.textContent="✉️ Charity enquiry email — no donation taken here",t.append(i)}if(e==="ar"){let i=ls();t.append(Me(`\uD83E\uDD7D ${Ed.name} — ${Ed.plain}`,"teach")),t.append(Me(`Now: ${js(p.arMode).icon} ${js(p.arMode).name} · ${p.arDistance.toFixed(1)} m away · screens about ${i.widthM} m wide · size ${Math.round(p.arScale*100)}%${us?" · \uD83D\uDCF7 Camera AR live on this device":""}`)),t.append(Qe(us?te("⏹ Stop AR — camera off",()=>ki()):te("\uD83D\uDCF7 Camera view — allow camera",()=>{jv()}),te("\uD83E\uDD7D Start WebXR AR",()=>{Qv()}),te("\uD83C\uDF0D 3D room",()=>{ki(!1),Jt("desk")}))),t.append(Me("AR mode — how Pie Duo sits in your space:")),t.append(Qe(...Do.map((c)=>{let d=te(`${c.icon} ${c.name}`,()=>{p.arMode=c.id,we(),ls(),$e(),Ge("ar"),le(`\uD83E\uDD7D ${c.name} — ${c.plain}`)});return d.setAttribute("aria-pressed",String(p.arMode===c.id)),d.title=c.plain,d})));let s=document.createElement("input");s.type="range",s.min="0.8",s.max="4",s.step="0.1",s.value=String(p.arDistance),s.setAttribute("aria-label","AR distance in metres"),s.addEventListener("input",()=>{p.arDistance=sa(Number(s.value)),we(),ls()}),s.addEventListener("change",()=>Ge("ar"));let r=document.createElement("label");r.append(`Distance ${p.arDistance.toFixed(1)} m`,s);let a=document.createElement("input");a.type="range",a.min="0.6",a.max="1.8",a.step="0.05",a.value=String(p.arScale),a.setAttribute("aria-label","AR Pie Duo size"),a.addEventListener("input",()=>{p.arScale=Zo(Number(a.value)),we(),ls()}),a.addEventListener("change",()=>Ge("ar"));let o=document.createElement("label");o.append(`Size ${Math.round(p.arScale*100)}%`,a),t.append(r,o),t.append(Me("\uD83D\uDC53 AR glasses specs — concept targets, not hardware for sale:"));let l=document.createElement("div");l.className="ar-specs",Xp.forEach((c)=>{let d=document.createElement("article");d.className="ar-spec";let h=document.createElement("h3");h.textContent=c.name,d.append(h,Me(c.value,"ar-spec-value"),Me(c.plain)),l.append(d)}),t.append(l),t.append(Me("Before camera: it shows your room behind Pie Duo. Nothing is recorded, saved or sent; no microphone. Ask people nearby first. Camera uses battery.")),t.append(Me("Safety: sit down, clear space, grown-up nearby for children; not tested on children. Sit or stand still, clear space around you, take breaks, stop if dizzy. Camera/mic off by default; no recording or upload; children with a parent. Be a light. Be saved. ✝️")),t.append(Qe(te("\uD83D\uDCD6 Study in AR",()=>{p.arMode="study",we(),ls(),Ze("bible")}),te("\uD83C\uDFAE Play in AR",()=>{p.arMode="anchor",we(),ls(),Ze("game")}),te("\uD83D\uDED2 Storehouse enquiry",()=>Ze("store"))))}if(e==="design"){let i=Cd(p.designTab);if(t.append(Me("\uD83D\uDCD0 Design Studio — CAD · graphic · gaming · flat-pack room. Digital concept design on the Pie Duo screens; nothing made, sold or priced here.","teach")),t.append(Qe(...No.map((s)=>{let r=te(`${s.icon} ${s.name}`,()=>{p.designTab=s.id,we(),$e(),Ge("design"),le(`${s.icon} ${s.name} — ${s.plain}`)});return r.setAttribute("aria-pressed",String(i.id===s.id)),r.title=s.plain,r}))),i.id==="cad"){let s=Rd(p.cadView),r=is(p.shell);t.append(Me(`CAD bench — ${s.name}: ${s.plain}. Shell now ${r.name} (translucent). Concept model dimensions only, not manufacturing specs; no hardware made or sold.`)),t.append(Qe(...Uo.map((l)=>{let c=te(l.name,()=>{p.cadView=l.id,p.cadExploded=l.id==="exploded",we(),$e(),Ge("design")});return c.setAttribute("aria-pressed",String(s.id===l.id)),c.title=l.plain,c})));let a=document.createElement("figure");a.className="cad-fig",a.innerHTML=Lf(s.id==="exploded"?"front":s.id)+`<figcaption>${s.name} — translucent ${Hd(r.name)} shell, gold hinge, cross emblem${s.id==="exploded"?" · parts: shell / screens / hinge / bay / deck pulled apart in the parts list":""}</figcaption>`,t.append(a),t.append(Me("Translucent colour options — tap to dress the 3D Pie Duo:")),t.append(Qe(...Vr.map((l)=>{let c=te(`${p.shell===l.id?"✓ ":""}${l.name}`,()=>{p.shell=l.id,we(),hl(l.id),$e(),Ge("design"),le(`\uD83E\uDD67 Shell — ${l.name}, translucent. The 3D Pie Duo wears it now.`)});return c.setAttribute("aria-pressed",String(p.shell===l.id)),c})));let o=document.createElement("div");o.className="ar-specs",qp.forEach((l)=>{let c=document.createElement("article");c.className="ar-spec";let d=document.createElement("h3");d.textContent=l.name,c.append(d,Me(l.size,"ar-spec-value"),Me(l.plain)),o.append(c)}),t.append(o),t.append(Qe(te("\uD83E\uDD7D See it in AR 3D",()=>Ze("ar")),te("\uD83C\uDF0D 3D room",()=>Jt("desk")),te("\uD83C\uDFA8 Customize colours",()=>yn(!0))))}if(i.id==="graphic"){let s=Pd(p.posterPalette),r=Id(p.posterLayout);t.append(Me(`Graphic bench — ${s.name} palette, ${r.name} layout. Original Cohen Series poster design; cross/logo only.`));let a=document.createElement("div");a.className="design-poster",a.style.background=`radial-gradient(320px 200px at 50% 30%, ${s.glow}55, transparent 65%), linear-gradient(180deg, ${s.bg}, #050b1e)`,a.style.borderColor=s.accent,a.innerHTML=`<div class="poster-cross" style="color:${s.accent}">✝</div>`+`<strong>Pie Duo</strong><small>Cohen Laban Series · ${Hd(r.name)}</small><span>${r.id==="letter"?`${It[p.designLetter].glyph} ${It[p.designLetter].name} — ${It[p.designLetter].meaning}, ${It[p.designLetter].value} · ${It[p.designLetter].word} ${It[p.designLetter].translit}`:r.id==="book"?"\uD83D\uDCD6 Two pages side by side":r.id==="split"?"Home · Universe · Academy | Bible · Hebrew · Games":"\uD83E\uDD67 Two wide screens, one fun unity"}</span><em style="color:${s.accent}">Be a light. Be saved.</em>`,t.append(a),t.append(Me("Palette:")),t.append(Qe(...ko.map((o)=>{let l=te(`${p.posterPalette===o.id?"✓ ":""}${o.name}`,()=>{p.posterPalette=o.id,we(),$e(),Ge("design")});return l.setAttribute("aria-pressed",String(s.id===o.id)),l.title=o.plain,l}))),t.append(Me("Layout:")),t.append(Qe(...Fo.map((o)=>{let l=te(`${p.posterLayout===o.id?"✓ ":""}${o.name}`,()=>{p.posterLayout=o.id,we(),$e(),Ge("design")});return l.setAttribute("aria-pressed",String(r.id===o.id)),l.title=o.plain,l}))),t.append(Me(`Letter ally for the card: ${It[p.designLetter].glyph} ${It[p.designLetter].name} — sound ${It[p.designLetter].sound}, ${It[p.designLetter].meaning}, number ${It[p.designLetter].value}, ${It[p.designLetter].word} (${It[p.designLetter].translit}, ${It[p.designLetter].gloss}). Letters are allies, never attacked.`)),t.append(Qe(te("◀ Prev letter",()=>{p.designLetter=ln(p.designLetter-1,It.length),we(),Ge("design")}),te("Next letter ▶",()=>{p.designLetter=ln(p.designLetter+1,It.length),we(),Ge("design")}),te("\uD83C\uDF93 Academy quiz",()=>Ze("learn")))),t.append(Qe(te("\uD83D\uDDBC️ Gallery panels",()=>Ze("gallery")),te("\uD83C\uDFC6 Collection card",()=>Ze("achievements"))))}if(i.id==="gaming"){let s=Jo(p.gameSetup),r=Jp(s.id,p.roomPieces);t.append(Me(`Gaming bench — ${s.name}: ${s.plain}. Original setup design; play here now, full Universe in Pie Duo.`)),t.append(Qe(...Oo.map((c)=>{let d=te(`${p.gameSetup===c.id?"✓ ":""}\uD83C\uDFAE ${c.name}`,()=>{p.gameSetup=c.id,we(),$e(),Ge("design")});return d.setAttribute("aria-pressed",String(s.id===c.id)),d.title=c.plain,d}))),t.append(Me(r.missing.length?`Room fit: ready ${r.ready.map((c)=>Qs(c)?.name).join(", ")||"none yet"} · still to add in Flat-pack Room: ${r.missing.map((c)=>Qs(c)?.name).join(", ")}.`:`Room fit: ✓ every piece for ${s.name} is in your room plan.`));let a=Qp(p.levelTiles);t.append(Me(`Level sketch — tap a tool, tap a tile. ${a.plain}`)),t.append(Qe(...Jr.map((c)=>{let d=te(`${c.icon} ${c.name}`,()=>{p.levelTool=c.id,we(),Ge("design")});return d.setAttribute("aria-pressed",String(p.levelTool===c.id)),d})));let o=document.createElement("div");o.className="level-grid",o.setAttribute("role","group"),o.setAttribute("aria-label","Level sketch grid, 8 by 6");let l={".":"·","#":"\uD83C\uDF33",o:"\uD83D\uDEE4️",g:"\uD83D\uDC8E",S:"✝️",T:"ת",b:"\uD83E\uDD16"};[...p.levelTiles].forEach((c,d)=>{let h=te(l[c]??"·",()=>{p.levelTiles=jp(p.levelTiles,d,p.levelTool),we(),$e(8),Ge("design")},"level-cell");h.setAttribute("aria-label",`Row ${Math.floor(d/Pi)+1}, column ${d%Pi+1}, ${c==="."?"empty":c} — tap to paint ${p.levelTool}`),o.append(h)}),t.append(o),t.append(Me("Green bad bots are sent home righteous, never killed. Letters deliver light and are never attacked.")),t.append(Qe(te("\uD83C\uDFAE Play Cluster Dual",()=>Ze("game")),te("\uD83E\uDE91 Plan the room",()=>{p.designTab="room",we(),Ge("design")}),te("\uD83C\uDFAC Cinema wall",()=>Ze("movies"))))}if(i.id==="room"){let s=Zp(p.roomPieces);if(t.append(Me(`Flat-pack room planner — original Cohen Series concept pieces, flat-pack inspiration only, no copied store branding, nothing sold or priced. Pieces ${p.roomPieces.length}/${oi.length} · footprint ${Yp(p.roomPieces)} m² of floor.`)),t.append(Qe(...oi.map((r)=>{let a=p.roomPieces.includes(r.id),o=te(`${a?"✓":"+"} ${r.icon} ${r.name}`,()=>{if(p.roomPieces=as(p.roomPieces,r.id),!p.roomPieces.includes(r.id))p.roomStepsDone=p.roomStepsDone.filter((l)=>l!==r.id);we(),$e(),Ge("design"),le(a?`${r.icon} ${r.name} taken out of the room plan.`:`${r.icon} ${r.name} added — ${r.plain}`)});return o.setAttribute("aria-pressed",String(a)),o.title=`${r.plain} · ${r.footprint} m²`,o}))),p.roomPieces.length)t.append(Me("Assembly steps — tap a piece when it is built in your plan:")),t.append(Qe(...p.roomPieces.map((r)=>{let a=Qs(r),o=p.roomStepsDone.includes(r);return te(`${o?"✓ Built":"○ Build"} ${a.icon} ${a.name}`,()=>{p.roomStepsDone=as(p.roomStepsDone,r),we(),$e(),Ge("design")})}))),s.forEach((r,a)=>t.append(Me(`${a+1}. ${r}`))),t.append(Me(p.roomStepsDone.length>=p.roomPieces.length?"✓ Room plan built — Pie Duo centre, Pie OS on both screens. Be a light. Be saved. ✝️":`Built ${p.roomStepsDone.length} of ${p.roomPieces.length} pieces in the plan.`));else t.append(Me("Tap pieces above to plan the room around Pie Duo — desk, pedestal, shelf, bench, zen corner."));t.append(Qe(te("\uD83C\uDF0D See the 3D room",()=>Jt("desk")),te("\uD83E\uDDF1 Other walls",()=>Ze("walls")),te("\uD83D\uDED2 Storehouse enquiry",()=>Ze("store"))))}}if(e==="settings")t.append(Qe(te("⚙️ Open Settings / Customize",()=>yn(!0)),te("✋ Gestures guide",()=>yn(!0,"gesture-guide")),te("\uD83C\uDFAE Controller",()=>le(Jd)),te("\uD83E\uDD7D AR Glasses",()=>Ze("ar")),te("\uD83D\uDCD0 Design Studio",()=>Ze("design")),te("\uD83E\uDDE9 Muse Spaces",()=>Ze("spaces"))));if(e==="zen")t.append(Qe(te("\uD83C\uDF3F Zen Calm on",()=>{ui(!0),Jt("zen")}),te("Zen off",()=>ui(!1))));if(e==="walls")t.append(Qe(te("\uD83E\uDDF1 Pick other walls",()=>yn(!0)),te("\uD83E\uDDF1 Look at other walls",()=>Jt("walls"))));if(n){let i=(r)=>(r??"").replace(/^[✓○★☆]\s*/,"").replace(/\s*✓$/,"").replace("Bookmarked","Bookmark").replace("In enquiry — tap to remove","Add to enquiry"),s=[...t.querySelectorAll("button")];(s.find((r)=>i(r.textContent)===i(n)&&!r.disabled)??s.find((r)=>/Next/.test(r.textContent??"")&&!r.disabled))?.focus()}}var Jd="No controller connected — connect a gamepad, or use touch and keyboard. D-pad moves, A opens, B back, LB/RB move focus, Start Settings.";function Ze(e){let t=ta(e);if(us&&t.id!=="ar")ki(!1);let n=document.getElementById("search");if(n&&n.value)n.value="",document.querySelectorAll("#menu button, #tiles button, #media-doors button").forEach((o)=>{o.style.display=""});if(t.id==="home"||t.id==="books"){if(typeof hi<"u")hi=1,pi();if(ci!==null){let o=ci;if(ci=null,p.zenCalm!==o)ui(o,!1)}if(typeof bn<"u"&&bn!=="home")bn="home"}let[i,s]=lr[t.id]??lr.home;if(qd.textContent=i,Yd.textContent=s,t.id!=="home")p.lastApp=t.id;if(p.recents=Hp(p.recents,t.id),we(),di(),t.id!=="home")Dn=!1;if(ol=!1,Ge(t.id),Mn(),le(`${i} — ${Ks(t.id)}. On the Pie Duo screens.`),document.querySelectorAll("[data-app]").forEach((o)=>{if(o.dataset.app===t.id)o.setAttribute("aria-current","page");else o.removeAttribute("aria-current")}),t.id==="home")document.querySelectorAll(".screen").forEach((o)=>o.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}));let r=document.getElementById("info-panel"),a=r?.closest(".screen");if(t.id==="books")document.querySelectorAll(".screen").forEach((o)=>o.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}));else if(t.id!=="home"&&r&&a)a.scrollTo({top:Math.max(0,r.offsetTop-12),behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});Kt(),$e()}var e_=K("menu");qv.forEach(([e,t,n,i,s])=>{let r=document.createElement("button");r.type="button",r.innerHTML=`<span aria-hidden="true">${e}</span><strong class="lbl-full">${t}</strong><strong class="lbl-short">${s}</strong><small>${n} · ${Ks(i)}</small>`,r.dataset.app=i,r.setAttribute("aria-label",`${t} — ${n}. ${Ks(i)}`),r.addEventListener("click",()=>Ze(i)),e_.append(r)});var t_=K("tiles");Yv.forEach(([e,t,n,i,s])=>{let r=document.createElement("button");r.type="button",r.innerHTML=`<span class="ic" aria-hidden="true">${e}</span><strong class="lbl-full">${t}</strong><strong class="lbl-short">${s}</strong><small>${n}</small><small class="badge">${Ks(i)}</small>`,r.dataset.app=i,r.setAttribute("aria-label",`${t} — ${n}. ${Ks(i)}`),r.addEventListener("click",()=>Ze(i)),t_.append(r)});var n_=K("media-doors");Mp.forEach((e)=>{let t=document.createElement("button");t.type="button",t.innerHTML=`<span aria-hidden="true">${e.icon}</span> ${e.label}<small>${e.plain} · ${e.live?"Play here":"Info"}</small>`,t.dataset.app=e.id,t.setAttribute("aria-label",`${e.label} — ${e.plain}`),t.addEventListener("click",()=>Ze(e.id)),n_.append(t)});document.querySelectorAll("[data-door]").forEach((e)=>{e.dataset.app=e.dataset.door??"home",e.addEventListener("click",()=>Ze(e.dataset.door??"home"))});K("hero").addEventListener("click",()=>Ze("game"));K("btn-continue").addEventListener("click",()=>Ze(p.lastApp));K("btn-blueprint-dock").addEventListener("click",()=>yn(!0,"blueprint"));var i_=[["א","Alef","#e8edf2"],["ב","Bet","#f5b841"],["ג","Gimel","#d97706"],["ד","Dalet","#cbd5e1"],["ה","He","#14b8a6"],["ו","Vav","#2563eb"],["ז","Zayin","#dc2626"],["ת","Tav \uD83D\uDC51","#7c3aed"]],Nd={Alef:"Alef א — silent letter, number 1, ox / beginning. A living ally.",Bet:"Bet ב — sound b, number 2, house. A living ally.",Gimel:"Gimel ג — sound g, number 3, camel. A living ally.",Dalet:"Dalet ד — sound d, number 4, door. A living ally.",He:"He ה — sound h, number 5, window / behold. A living ally.",Vav:"Vav ו — sound v, number 6, hook / and. A living ally.",Zayin:"Zayin ז — sound z, number 7, sword — verse light, never against letters. A living ally.","Tav \uD83D\uDC51":"Tav ת — sound t, number 400, mark / final gate. A living ally, standalone Gate Card when buying."};i_.forEach(([e,t,n])=>{let i=document.createElement("button");i.type="button",i.className="gem",i.style.setProperty("--gem",n),i.title=`${t} — living ally, tap to learn`,i.setAttribute("aria-label",Nd[t]),i.innerHTML=`<strong lang="he">${e}</strong><small>${t}</small>`,i.addEventListener("click",()=>{let s=t.replace(" \uD83D\uDC51","");if(!p.gemsSeen.includes(s))p.gemsSeen.push(s),we(),Ui();Di="",window.clearInterval(sr),Ze("learn"),qd.textContent=`${e} ${t} — living ally`,Yd.textContent=Nd[t],le(Nd[t]),Kt(),$e()}),K("gems").append(i)});function bf(){let e=new Date;K("clock-time").textContent=e.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"}),K("clock-date").textContent=e.toLocaleDateString([],{weekday:"long",month:"long",day:"numeric",year:"numeric"})}bf();window.setInterval(bf,20000);K("search").addEventListener("input",(e)=>{let t=e.target.value.trim().toLowerCase(),n=t?new Set(Xo(t).map((i)=>i.id)):null;if(document.querySelectorAll("#menu button, #tiles button, #media-doors button").forEach((i)=>{i.style.display=!n||n.has(i.dataset.app)?"":"none"}),!t)le("Pie OS home — tap a tile, or type to search.");if(t){let i=Xo(t);le(i.length?`Found ${i.map((s)=>s.label).join(", ")} — press Enter to open ${i[0].label}.`:`No Pie OS place matches “${t}” — try bible, games, music, settings.`)}});K("search").addEventListener("keydown",(e)=>{if(e.key!=="Enter")return;let t=e.target,n=Xo(t.value);if(t.value="",document.querySelectorAll("#menu button, #tiles button, #media-doors button").forEach((i)=>{i.style.display=""}),t.blur(),n.length)Ze(n[0].id)});K("search").addEventListener("blur",()=>{ol=!1,Mn()});window.addEventListener("resize",Mn);window.visualViewport?.addEventListener("resize",Mn);K("search").addEventListener("focus",(e)=>{ol=!0,Mn();let t=e.target,n=t.closest(".screen");if(n)n.scrollTo({top:Math.max(0,t.offsetTop-70),behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})});try{navigator.getBattery?.().then((t)=>{let n=()=>{let i=document.getElementById("battery");if(i)i.textContent=`\uD83D\uDD0B ${Math.round(t.level*100)}%${t.charging?" ⚡":""}`};n(),t.addEventListener("levelchange",n),t.addEventListener("chargingchange",n)}).catch(()=>{})}catch{}function s_(){return[...document.querySelectorAll("#device button, #device a[href], #device input, #device summary")].filter((e)=>!e.disabled&&e.getClientRects().length>0&&!e.closest("[hidden]")&&!e.closest("[inert]"))}function ca(e){let t=s_();if(!t.length)return;let n=t.indexOf(document.activeElement);t[(n+e+t.length)%t.length].focus()}var lf=[],sl=0,cf=0,Ud=0;function r_(){let e=[...navigator.getGamepads?.()??[]].find(Boolean);if(!e){window.clearInterval(sl),sl=0;return}let t=document.activeElement?.closest?.("input, textarea, select"),n=e.buttons.map((o)=>o.pressed),i=n.map((o,l)=>o&&!lf[l]);lf=n;let s=Wp(i);if(t){if(s==="back")document.activeElement.blur();return}let r=e.axes[0]??0,a=e.axes[1]??0;if(s==="activate")document.activeElement?.click?.();else if(s==="back")if(!K("customize").hidden)yn(!1);else Ze("home");else if(s==="settings")yn(!0);else if(s==="next"||s==="right"||s==="down")ca(1);else if(s==="prev"||s==="left"||s==="up")ca(-1);else if(Math.abs(r)>0.7||Math.abs(a)>0.7){let o=Math.abs(r)>=Math.abs(a)?Math.sign(r):Math.sign(a),l=performance.now();if(o!==Ud||l-cf>350)Ud=o,cf=l,ca(o)}else Ud=0}window.addEventListener("gamepadconnected",(e)=>{if(Jd=`\uD83C\uDFAE Controller connected: ${e.gamepad.id.slice(0,48)} — D-pad moves, A opens, B back, LB/RB move, Start Settings.`,hs("\uD83C\uDFAE Controller connected"),!sl)sl=window.setInterval(r_,120)});window.addEventListener("gamepaddisconnected",()=>{Jd="Controller disconnected — touch and keyboard still work.",hs("\uD83C\uDFAE Controller disconnected")});document.addEventListener("keydown",(e)=>{let t=e.target;if(t.closest("input, textarea, select"))return;if(Zt==="game"&&e.key.startsWith("Arrow")){e.preventDefault();let n={ArrowUp:[0,-9],ArrowDown:[0,9],ArrowLeft:[-9,0],ArrowRight:[9,0]},i=xd(_f(),n[e.key][0],n[e.key][1]);if(Object.assign(p,{universeX:i.x,universeY:i.y,universeGlyphs:i.glyphs,universeScore:i.score,universeObjective:i.objective,universeLoops:i.loops}),i.found)p.shekels+=5;we(),le(`\uD83D\uDEF9 Near ${i.place}. ${ts[p.universeObjective]}.`),Ge("game");return}if(e.key==="ArrowDown"||e.key==="ArrowRight"){if(t.tagName==="BUTTON")e.preventDefault(),ca(1)}if(e.key==="ArrowUp"||e.key==="ArrowLeft"){if(t.tagName==="BUTTON")e.preventDefault(),ca(-1)}});var it=K("device"),da=K("closed"),Vd=K("back");function cs(){let e=!K("customize").hidden,t=!da.hidden||gn||e;document.querySelectorAll(".screen, #hinge").forEach((s)=>{s.inert=t});let n=document.getElementById("cart-bay");if(n)n.inert=t;let i=document.getElementById("duo-deck");if(i)i.inert=e;da.inert=gn||da.hidden,Vd.inert=!gn,Vd.setAttribute("aria-hidden",String(!gn))}var gt=p.hingeDeg;function en(e,t=!0){gt=ss(e),p.hingeDeg=gt,we(),it.dataset.hinge=String(Math.round(gt)),it.dataset.state=Js(gt);let n=bp(gt);if(document.documentElement.style.setProperty("--fold",`${n}deg`),!Go(gt))Dn=!1;K("hinge-deg").textContent=`${Math.round(gt)}°`;let i=document.getElementById("btn-laptop");if(i)i.setAttribute("aria-pressed",String(Go(gt)));K("hinge-slider").value=String(gt),document.querySelectorAll("#hinge-presets button").forEach((a)=>a.setAttribute("aria-pressed",String(Number(a.dataset.deg)===gt)));let s=Js(gt),r=s!=="closed";if(da.hidden=r,!r)dr(!1,!1),K("customize").hidden=!0,K("btn-customize").setAttribute("aria-expanded","false");if(cs(),K("btn-fold").textContent=r?"Close":"◐ Open",K("dock-fold").textContent=gt>=70?"● Close":"◐ Open",K("dock-fold").setAttribute("aria-expanded",String(r)),t&&!r)K("btn-unfold").focus();if(K("btn-fold").setAttribute("aria-expanded",String(r)),th(),t)le(s==="open"?`Hinge ${Math.round(gt)}° — Pie Duo open, Pie OS on the screens. Rotate it, it stays yours.`:s==="ajar"?`Hinge ${Math.round(gt)}° — ajar, peek inside. Keep opening, Pie OS is waking.`:"Pie Duo closed — translucent shell, Pie OS rests inside. Open any time.")}var Sf=()=>{if(gn){ut("↻ Flip back first — gold dock"),le("Pie Duo is flipped — tap ↻ Flip in the gold dock, then open or close.");return}$e([10,30,10]),en(gt>=70?0:174),ut(gt>=70?`\uD83E\uDD67 Pie Duo open ${Math.round(gt)}°`:"\uD83E\uDD67 Pie Duo closed — tap ◐ Open")};K("btn-fold").addEventListener("click",Sf);K("dock-fold").addEventListener("click",Sf);K("btn-unfold").addEventListener("click",()=>en(174));var gn=!1,df=0;function dr(e,t=!0){if(e&&Js(gt)==="closed"){le("Pie Duo is closed — open it first, then flip.");return}if(e&&!K("customize").hidden)K("customize").hidden=!0,K("btn-customize").setAttribute("aria-expanded","false");let n=!!document.activeElement?.closest?.(".screen, #back");gn=e,it.classList.toggle("flipped",e),it.classList.add("flipping"),it.dataset.flipped=String(e),window.clearTimeout(df);let i=window.matchMedia("(prefers-reduced-motion: reduce)").matches;Vd.hidden=!1,cs(),Mn(),df=window.setTimeout(()=>{if(it.classList.remove("flipping"),cs(),n)if(gn)K("btn-flip-back").focus();else K("dock-flip").focus()},i||!t?0:660),K("dock-flip").setAttribute("aria-pressed",String(e)),K("btn-flip").setAttribute("aria-pressed",String(e));let s=is(p.shell);if(K("back-color").textContent=`${s.name} translucent shell · Pie OS rests on the other side`,cs(),t)$e([10,30,10]),ut(e?"↻ Flipped — clear back, cross emblem":"↻ Screens to you — Pie OS live"),le(e?`Pie Duo flipped over — ${s.name} translucent back, gold cross emblem. Tap ↻ Flip in the gold dock for the screens.`:"Screens to you — Pie OS live on both screens.")}var Kd=()=>dr(!gn);K("btn-flip").addEventListener("click",Kd);K("dock-flip").addEventListener("click",Kd);K("btn-flip-back").addEventListener("click",()=>dr(!1));var Fi=0;it.addEventListener("click",(e)=>{if(e.detail>0&&performance.now()<Fi)e.preventDefault(),e.stopPropagation()},!0);var hf=(e)=>e instanceof HTMLElement&&Boolean(e.closest("input, textarea, select")),qn=K("hinge"),xt=null;qn.addEventListener("pointerdown",(e)=>{if(xt)return;xt={id:e.pointerId,x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY,lastT:performance.now(),velY:0,deg:gt,yaw:p.deviceYaw,moved:0,axis:null};try{qn.setPointerCapture(e.pointerId)}catch{}});qn.addEventListener("pointermove",(e)=>{if(!xt||e.pointerId!==xt.id)return;let t=e.clientX-xt.x,n=e.clientY-xt.y;xt.moved=Math.max(xt.moved,Math.hypot(t,n));let i=performance.now(),s=Math.max(1,i-xt.lastT);if(xt.velY=(e.clientY-xt.lastY)/s,xt.lastX=e.clientX,xt.lastY=e.clientY,xt.lastT=i,!p.gestures.hingeSwipe||xt.moved<=6)return;if(xt.moved<14&&!xt.axis)return;xt.axis??=Math.abs(t)>Math.abs(n)*1.4?"rotate":"fold",Fi=i+400,it.classList.add("gesturing");let r=p.gestureMode==="pro";if(xt.axis==="rotate")Ht(xt.yaw+t*(r?0.34:0.26),p.devicePitch,!1),ut(`⟳ Turning ${Math.round(p.deviceYaw)}°`);else en(xt.deg-n*(r?1.15:0.9),!1),ut(`\uD83E\uDD67 Hinge ${Math.round(gt)}°`)});var a_=(e)=>{if(e&&xt&&e.pointerId!==xt.id)return;if(it.classList.remove("gesturing"),!xt)return;let t=xt;if(xt=null,t.moved<=6){if(gt<70)en(174);else ut("✋ Tap ● Close in the gold dock, or drag hinge down"),le("Pie Duo stays open — tap ● Close in the gold dock at the bottom, or drag the gold hinge down to close, up to open, sideways to rotate.");return}if(!p.gestures.hingeSwipe)return;if($e(),t.axis==="rotate")Ht(p.deviceYaw,p.devicePitch);else en(Lp(gt,performance.now()-t.lastT>80?0:-t.velY));ut(`\uD83E\uDD67 Hinge ${Math.round(gt)}° · turned ${Math.round(p.deviceYaw)}°`)};qn.addEventListener("pointerup",a_);qn.addEventListener("pointercancel",()=>{xt=null,it.classList.remove("gesturing")});qn.addEventListener("lostpointercapture",()=>{xt=null,it.classList.remove("gesturing")});qn.addEventListener("click",(e)=>{if(e.detail===0)en(gt>=70?0:174)});qn.addEventListener("keydown",(e)=>{if(e.stopPropagation(),e.key==="ArrowUp")e.preventDefault(),en(gt+17);if(e.key==="ArrowDown")e.preventDefault(),en(gt-17);if(e.key==="ArrowLeft")e.preventDefault(),Ht(p.deviceYaw-8,p.devicePitch);if(e.key==="ArrowRight")e.preventDefault(),Ht(p.deviceYaw+8,p.devicePitch)});var Sn=new Map,or=0,$d=0,dn=1,hi=1,ds=!1,rr=0,pi=()=>{dn=_d(dn),p.deviceScale=dn,document.documentElement.style.setProperty("--device-scale",String(hi*dn)),it.dataset.scale=String(Math.round(dn*100))},Mf=()=>{let[e,t]=[...Sn.values()];or=Math.hypot(e.x-t.x,e.y-t.y),$d=Math.atan2(t.y-e.y,t.x-e.x)*180/Math.PI};window.addEventListener("pointerdown",(e)=>{let t=e.target;if(t===qn||t.closest("#closed, #back, #grab-handle, #control-dock, .universe-pad, .universe-canvas"))return;let n=t.closest(".screen, #customize");Sn.set(e.pointerId,{x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,lastX:e.clientX,lastY:e.clientY,lastT:performance.now(),velX:0,axis:null,scroller:n,form:hf(t)});let[i]=[...Sn.values()];if(Sn.size===2&&!t.closest("#customize")&&!hf(t)&&!i.form&&(p.gestures.pinch||p.gestures.twist))ds=!0,rr=0,Mf(),it.classList.add("gesturing"),Fi=performance.now()+600,ut("\uD83E\uDD0F Pinch bigger/smaller · twist to turn")});window.addEventListener("pointermove",(e)=>{let t=Sn.get(e.pointerId);if(!t)return;let n=performance.now(),i=Math.max(1,n-t.lastT),s=e.clientX-t.x,r=e.clientY-t.y;if(t.velX=s/i,t.x=e.clientX,t.y=e.clientY,t.lastX=e.clientX,t.lastY=e.clientY,t.lastT=n,ds&&Sn.size===2){let[l,c]=[...Sn.values()],d=Math.hypot(l.x-c.x,l.y-c.y),h=Math.atan2(c.y-l.y,c.x-l.x)*180/Math.PI;if(or>0){let u=p.gestureMode==="pro";if(p.gestures.twist){if(rr+=Tp($d,h),Math.abs(rr)>0.3)Ht(p.deviceYaw+rr*(u?1.6:1.15),p.devicePitch,!1),rr=0,ut(`⟳ Turning ${Math.round(p.deviceYaw)}°`)}if(p.gestures.pinch&&d>0)dn=fd(dn,d/or),pi(),ut(`\uD83E\uDD0F Pie Duo ${Math.round(dn*100)}%`)}or=d,$d=h,Fi=n+600;return}if(Sn.size!==1||t.form||!t.scroller)return;let a=t.scroller?.id==="customize",o=t.axis!==null;if(t.axis??=a?Math.hypot(e.clientX-t.startX,e.clientY-t.startY)>=10?"scroll":null:Ap(e.clientX-t.startX,e.clientY-t.startY),!t.axis)return;if(Fi=n+140,t.axis==="scroll"){if(t.scroller)t.scroller.scrollTop-=o?r:e.clientY-t.startY}else if(p.gestures.roomFlick)fa?.(o?s:e.clientX-t.startX,0,0),ut("\uD83E\uDDED Looking around the space")});var wf=(e)=>{let t=Sn.get(e.pointerId);if(Sn.delete(e.pointerId),ds&&Sn.size===2){Mf(),rr=0;return}if(ds&&Sn.size<2){if(ds=!1,or=0,it.classList.remove("gesturing"),Fi=performance.now()+400,p.gestures.pinch||p.gestures.twist)$e(),le(`Pinch/twist done — Pie Duo ${Math.round(dn*100)}% size, hinge ${Math.round(gt)}°, rotated ${Math.round(p.deviceYaw)}°. Pie OS live on both screens.`);Sn.forEach((n)=>{n.startX=n.x,n.startY=n.y,n.axis=null});return}if(t?.axis)Fi=performance.now()+350;if(t?.axis==="room"&&p.gestures.roomFlick&&fa){let n=performance.now()-t.lastT>80?0:md(t.velX*16,16,!0);if(n!==0)fa?.(0,0,n),$e(),le("Room flick — the space glides. Drag again or use Views any time.")}};window.addEventListener("pointerup",wf);window.addEventListener("pointercancel",wf);var jd=()=>{Sn.clear(),ds=!1,or=0,xt=null,it.classList.remove("gesturing")};window.addEventListener("blur",jd);window.addEventListener("pagehide",()=>{jd();try{window.localStorage.setItem(Bo,JSON.stringify(p))}catch{}});window.addEventListener("pageshow",jd);function Ht(e,t,n=!0){p.deviceYaw=Xr(e),p.devicePitch=qr(t),we(),it.dataset.yaw=String(Math.round(p.deviceYaw)),it.dataset.pitch=String(Math.round(p.devicePitch));let i=document.documentElement.style;if(i.setProperty("--device-yaw",`${p.deviceYaw}deg`),i.setProperty("--device-pitch",`${p.devicePitch}deg`),K("rotate-deg").textContent=`${Math.round(p.deviceYaw)}°`,K("tilt-deg").textContent=`${Math.round(p.devicePitch)}°`,K("rotate-slider").value=String(p.deviceYaw),K("tilt-slider").value=String(p.devicePitch),document.querySelectorAll("#rotate-presets button").forEach((s)=>s.setAttribute("aria-pressed",String(Number(s.dataset.yaw)===p.deviceYaw&&Number(s.dataset.pitch)===p.devicePitch))),n)le(p.deviceYaw===0&&p.devicePitch===0?"Pie Duo front — both screens to you, Pie OS live.":`Pie Duo rotated ${Math.round(p.deviceYaw)}°, tilt ${Math.round(p.devicePitch)}° — pick it up, OS stays on its screens.`)}function o_(){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){Ht(0,0),le("Fun spin rests under Reduced Motion — Pie Duo front, calm.");return}it.classList.add("spinning"),document.documentElement.style.setProperty("--device-yaw",`${p.deviceYaw+360}deg`),$e([10,40,10,40,18]),Kt(),xa(),le("⟳ Fun spin — Pie Duo turns in your hands and lands back with Pie OS live."),window.setTimeout(()=>{it.classList.remove("spinning"),Ht(p.deviceYaw,p.devicePitch,!1)},1150)}var ma=()=>{let t=[-24,0,24].find((n)=>n>p.deviceYaw+1)??-24;$e(),Ht(t,p.devicePitch),ut(`⟳ Turning ${Math.round(p.deviceYaw)}° — hold ✋ Drag to turn your way`)};K("btn-rotate").addEventListener("click",ma);K("dock-rotate").addEventListener("click",ma);{let e=K("grab-handle"),t=null;e.addEventListener("pointerdown",(i)=>{if(t)return;t={id:i.pointerId,x:i.clientX,y:i.clientY,yaw:p.deviceYaw,pitch:p.devicePitch,moved:0};try{e.setPointerCapture(i.pointerId)}catch{}ut("✋ Move your finger — Pie Duo turns")}),e.addEventListener("pointermove",(i)=>{if(!t||i.pointerId!==t.id)return;let s=i.clientX-t.x,r=i.clientY-t.y;if(t.moved=Math.max(t.moved,Math.hypot(s,r)),t.moved<=5)return;if(!p.gestures.hingeSwipe){ut("Drag is off — Customize → Gesture options");return}Fi=performance.now()+300,it.classList.add("gesturing");let a=Cp(t.yaw,t.pitch,s,r);Ht(a.yaw,a.pitch,!1),ut(`✋ Turning ${Math.round(p.deviceYaw)}° · tilt ${Math.round(p.devicePitch)}°`)});let n=(i)=>{if(i&&t&&i.pointerId!==t.id)return;if(it.classList.remove("gesturing"),!t)return;let s=t.moved;if(t=null,s<=5)$e(),ma(),ut(`⟳ Turning ${Math.round(p.deviceYaw)}° — hold and drag to turn your way`);else $e(),Ht(p.deviceYaw,p.devicePitch)};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",()=>{t=null,it.classList.remove("gesturing")}),e.addEventListener("lostpointercapture",()=>{t=null,it.classList.remove("gesturing")}),it.addEventListener("contextmenu",(i)=>i.preventDefault()),qn.addEventListener("contextmenu",(i)=>i.preventDefault()),e.addEventListener("click",(i)=>{if(i.detail===0)$e(),ma()})}K("btn-open").addEventListener("click",()=>{$e([10,30,10]),en(174),yn(!1)});K("btn-close").addEventListener("click",()=>{$e([10,30,10]),en(0)});K("btn-spin").addEventListener("click",o_);function Ef(){if(gn)dr(!1,!1);if(K("customize").hidden=!0,K("btn-customize").setAttribute("aria-expanded","false"),p.screenSize!=="wide")ba("wide",!1);Dn=!0,en(105,!1),Dn=!0,Ht(0,-9,!1),hi=1,pi(),Mn(),cs(),$e([10,30,10]),Kt(),ut("\uD83D\uDCBB Laptop mode — wide screens on the deck"),le("Laptop mode — hinge 105°, wide Pie OS screens tilted up on the Pie Duo deck. Both screens live. Home or Flat returns.")}K("btn-laptop").addEventListener("click",Ef);K("rotate-hint").addEventListener("click",()=>{gf=!0,Mn()});var Tf=(e)=>{dn=fd(dn,e),pi(),$e(),ut(`\uD83E\uDD0F Pie Duo ${Math.round(dn*100)}%`),le(`Pie Duo ${Math.round(dn*100)}% size — pinch does this too, buttons always work.`)};K("btn-zoom-in").addEventListener("click",()=>Tf(1.14));K("btn-zoom-out").addEventListener("click",()=>Tf(0.88));Rp.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=e.label,t.dataset.yaw=String(e.yaw),t.dataset.pitch=String(e.pitch),t.setAttribute("aria-label",`${e.label} — rotate ${e.yaw} degrees, tilt ${e.pitch} degrees`),t.addEventListener("click",()=>{$e(),Ht(e.yaw,e.pitch)}),K("rotate-presets").append(t)});K("rotate-slider").addEventListener("input",(e)=>{it.classList.add("gesturing"),Ht(Number(e.target.value),p.devicePitch,!1)});K("rotate-slider").addEventListener("change",()=>it.classList.remove("gesturing"));K("tilt-slider").addEventListener("input",(e)=>{it.classList.add("gesturing"),Ht(p.deviceYaw,Number(e.target.value),!1)});K("tilt-slider").addEventListener("change",()=>it.classList.remove("gesturing"));function l_(e,t=!0){let n=$r(e);if(p.gestureMode=n.id,p.gestures=Gr(null,n.id),we(),ll(),t)le(`${n.name} gestures — ${n.plain}. Screen taps always belong to Pie OS.`)}function ll(){document.querySelectorAll("#gesture-modes button").forEach((i)=>i.setAttribute("aria-pressed",String(i.dataset.mode===p.gestureMode))),document.querySelectorAll("#gesture-toggles button").forEach((i)=>i.setAttribute("aria-pressed",String(p.gestures[i.dataset.gesture]))),document.querySelectorAll("[data-guide-gesture]").forEach((i)=>{let s=jr.find((o)=>o.id===i.dataset.guideGesture);if(!s)return;let r=p.gestures[s.id],a=i.querySelector(".guide-state");if(a)a.textContent=r?"On":"Off";i.classList.toggle("guide-off",!r)}),document.querySelectorAll("[data-guide-mode]").forEach((i)=>{let s=$s.find((o)=>o.id===i.dataset.guideMode);if(!s)return;let r=p.gestureMode===s.id,a=i.querySelector(".guide-state");if(a)a.textContent=r?"Your hands now":"";i.classList.toggle("guide-current",r)});let e=document.querySelector("[data-guide-custom]");if(e){let i=p.gestureMode==="custom",s=e.querySelector(".guide-state");if(s)s.textContent=i?"Your hands now":"";e.classList.toggle("guide-current",i)}let t=p.gestures,n=["Tap to use"];if(t.pinch)n.push("pinch anywhere bigger/smaller");if(t.twist)n.push("twist to rotate");if(t.hingeSwipe)n.push("hold gold ✋ handle to turn");if(t.roomFlick)n.push("flick sideways for the room");if(t.tapCart3d)n.push("tap a 3D cartridge (Look at desk)");if(n.length===1)n.push("buttons do every move");K("gesture-hint").textContent=`${n.join(" · ")}. Guide + switches: Customize.`}function c_(){let e=K("gesture-guide-body"),t=(l,c,d)=>{let h=document.createElement(l);if(h.textContent=c,d)h.className=d;return e.append(h),h};t("p",Ys.motto,"guide-motto"),t("p",Ys.intro,"guide-intro"),t("h3",Ys.gesturesTitle,"guide-h");let n=document.createElement("ul");n.className="guide-list",e.append(n),jr.forEach((l)=>{let c=document.createElement("li");c.dataset.guideGesture=l.id;let d=document.createElement("strong");d.textContent=l.name;let h=document.createElement("span");h.textContent=` — ${l.plain}`;let u=document.createElement("span");u.className="guide-state",c.append(d,h,u),n.append(c)}),t("h3",Ys.modesTitle,"guide-h");let i=document.createElement("ul");i.className="guide-list",e.append(i),$s.forEach((l)=>{let c=document.createElement("li");c.dataset.guideMode=l.id;let d=document.createElement("strong");d.textContent=l.name;let h=document.createElement("span");h.textContent=` — ${l.plain}`;let u=document.createElement("span");u.className="guide-state",c.append(d,h,u),i.append(c)});let s=document.createElement("li");s.dataset.guideCustom="true";let r=document.createElement("strong");r.textContent="Custom";let a=document.createElement("span");a.textContent=" — your own mix from the switches below.";let o=document.createElement("span");o.className="guide-state",s.append(r,a,o),i.append(s),t("p",Ys.closing,"guide-closing")}c_();$s.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=e.name,t.dataset.mode=e.id,t.title=e.plain,t.setAttribute("aria-label",`${e.name} gesture mode — ${e.plain}`),t.addEventListener("click",()=>{$e(),l_(e.id),yn(!1),ut("✋ Try it now — hold the gold handle and move")}),K("gesture-modes").append(t)});jr.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=e.name,t.dataset.gesture=e.id,t.title=e.plain,t.setAttribute("aria-label",`${e.name} — ${e.plain}`),t.addEventListener("click",()=>{p.gestures[e.id]=!p.gestures[e.id],p.gestureMode="custom",we(),ll(),$e(),le(`${e.name} ${p.gestures[e.id]?"on":"off"} — ${e.plain}. Close Customize to try it.`)}),K("gesture-toggles").append(t)});document.addEventListener("keydown",(e)=>{let t=e.target;if(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||e.metaKey||e.ctrlKey||e.altKey)return;if(e.key.toLowerCase()==="o")en(gt>=70?0:174);else if(e.key.toLowerCase()==="r")ma();else if(e.key.toLowerCase()==="f")Kd();else if(e.key==="ArrowLeft"&&t===document.body)Ht(p.deviceYaw-8,p.devicePitch);else if(e.key==="ArrowRight"&&t===document.body)Ht(p.deviceYaw+8,p.devicePitch)});function uf(){ki(!1),al(),Di="",window.clearInterval(sr),tr=[],nl="",os=!1,Wd.clear(),Gd=[0,0],hi=1,dn=p.deviceScale,pi(),ci=null,we(),di(),ga(),ll(),Ht(p.deviceYaw,p.devicePitch,!1),en(p.hingeDeg,!1),Mn(),cs();let e=cn(p.cartLoaded);ha?.(e),ua?.(e),pa?.(e),eh(p.glass),hl(p.shell),_a("north",p.wallNorth,!1),_a("entry",p.wallEntry,!1),ui(p.zenCalm,!1),hr(),ba(p.screenSize,!1),nh(p.idleStyle,!1),Qd(!1),dl(!1),Jt(p.lookView),dr(!1,!1)}function xa(){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=it.getBoundingClientRect();for(let t=0;t<10;t++){let n=document.createElement("span");n.className="sparkle",n.textContent=t%3?"✦":"✝",n.style.left=`${e.left+e.width*(0.2+t%5*0.15)}px`,n.style.top=`${e.top+e.height*0.72}px`,n.style.color=cn(p.cartLoaded)?.color??"#ffe9a8",document.body.append(n),window.setTimeout(()=>n.remove(),950)}}function ga(){let e=cn(p.cartLoaded),t=K("cart-slot");if(t.classList.toggle("loaded",Boolean(e)),e)t.style.setProperty("--cart",e.color);else t.style.removeProperty("--cart");t.innerHTML=e?`<span class="slot-cart" lang="he">${e.letter}</span><span><strong>${e.icon} ${e.name} — inside Pie Duo</strong><small>${e.integration}</small></span>`:'<span class="slot-cart">\uD83D\uDC8E</span><span><strong>Cartridge bay empty</strong><small>Tap a clear cartridge below — it slides inside the Pie Duo, nothing lost.</small></span>',document.querySelectorAll("#cart-shelf button").forEach((s)=>s.setAttribute("aria-pressed",String(s.dataset.cart===p.cartLoaded))),K("cart-drawer").textContent=p.cartAdded.length?`✝ Cartridges placed inside: ${p.cartAdded.map((s)=>cn(s)?.name).filter(Boolean).join(" · ")}`:"✝ Cartridges placed inside: load one and its app joins here — progress always kept.",K("cart-stamps").textContent=`\uD83C\uDFC6 Stamps ${p.cartStamps.length}/${rs.stampsTotal} — ${rs.plain}`,K("btn-cart-open").disabled=!e,K("btn-cart-unload").disabled=!e;let n=document.getElementById("cart-bay"),i=document.getElementById("bay-cart");if(n&&i){if(n.dataset.phase=e?"inside":"empty",n.setAttribute("aria-label",Ip(p.cartLoaded)),i.hidden=!e,e)i.style.setProperty("--cart",e.color),i.innerHTML=`<span lang="he">${e.letter}</span> ${e.icon}`;let s=document.getElementById("bay-label");if(s)s.textContent=e?`${e.icon} ${e.name} inside Pie Duo — tap bay to open`:"\uD83D\uDC8E Cartridge bay — place a cartridge inside Pie Duo"}it.dataset.cart=p.cartLoaded??""}var cr=0,nr=0;function li(e,t=!0){if(t&&performance.now()<cr){le("Cartridge sliding inside — one moment, nothing lost.");return}let n=yd(p.cartLoaded,e),i=cn(e);if(!i||n==="refuse"){le("That cartridge is not in this space yet — nothing loaded, nothing lost.");return}if(n==="already"){if(t)ya();else{let r=cn(e);ha?.(r),ua?.(r),pa?.(r),ga()}return}if(p.cartLoaded==="music"&&i.id!=="music")al();if(p.cartLoaded=i.id,i.spaceSlug)p.spaceAt=i.id;if(!p.cartAdded.includes(i.id))p.cartAdded.push(i.id);let s=!p.cartStamps.includes(i.id);if(s)p.cartStamps.push(i.id);if(we(),ga(),ha?.(i),ua?.(i),pa?.(i),di(),Ui(),t){cr=performance.now()+(n==="swap"?640:400);let r=document.getElementById("cart-bay"),a=Pp(n==="swap"?"swap":null,i.id);if(r&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){let o=++nr;r.dataset.phase=a[0]??"inserting",window.setTimeout(()=>{if(o===nr)r.dataset.phase="inserting"},n==="swap"?260:0),window.setTimeout(()=>{if(o===nr)r.dataset.phase="inside"},n==="swap"?620:380)}if($e([14,35,14,35,22]),Kt(),xa(),le(`${n==="swap"?"Swapped":"Loaded"} ${i.icon} ${i.name} ${i.letter} — ${i.integration}.${s?` Stamp ${p.cartStamps.length}/${rs.stampsTotal}!`:""} Tap the bay or Open cartridge.`),ut(`\uD83D\uDC8E ${i.name} inside Pie Duo`),["home","cartridges","library","books","store","spaces"].includes(Zt))Ge(Zt);if(["game","duel","bible","hebrew"].includes(i.id)){let o=nr;window.setTimeout(()=>{if(o===nr&&p.cartLoaded===i.id)ya()},n==="swap"?660:420)}}}function Xd(){if(performance.now()<cr){le("Cartridge sliding — one moment, nothing lost.");return}nr++;let e=cn(p.cartLoaded);if(!e)return;if(e.id==="music")al();let t=document.getElementById("cart-bay");if(t&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches)t.dataset.phase="ejecting";if(p.cartLoaded=null,we(),window.setTimeout(ga,t&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches?300:0),ha?.(null),ua?.(null),pa?.(null),$e([18,30,10]),di(),le(`Ejected ${e.name} — back on the shelf, stamp kept. Nothing lost.`),Zt==="spaces"&&e.door==="spaces")Ge("spaces");else if(Zt===e.door)Ze("home");else if(["cartridges","library"].includes(Zt))Ge(Zt)}function ya(){let e=cn(p.cartLoaded);if(!e){le("Cartridge bay empty — tap a clear cartridge to place it inside Pie Duo first.");return}if($e(),Kt(),xa(),e.spaceSlug)p.spaceAt=e.id,we();if(["book","game","duel","bible","hebrew"].includes(e.id)||e.spaceSlug)Jt("home");else if(e.id==="zen")ui(!0,!1),Jt("zen");else if(e.place==="cinema")Jt("cinema");else if(e.place==="office")Jt("office");else if(e.place==="walls")Jt("walls");else if(e.place==="desk")Jt("desk");Ze(e.door),le(`▶ ${e.name} open — ${e.integration}.`)}Xn.forEach((e)=>{if(e.id===Zs[0].id){let n=document.createElement("span");n.className="cart-divider",n.textContent="\uD83E\uDDE9 Space cartridges — Meta Muse Spaces",K("cart-shelf").append(n)}let t=document.createElement("button");t.type="button",t.dataset.cart=e.id,t.style.setProperty("--cart",e.color),t.setAttribute("aria-label",`Place ${e.name} cartridge inside Pie Duo — ${e.plain}`),t.title=`${e.name} — ${e.plain}`,t.innerHTML=`<span class="cart-letter" lang="he">${e.letter}</span><small>${e.icon} ${e.name.replace(" Pie","")}</small>`,t.addEventListener("click",()=>li(e.id)),K("cart-shelf").append(t)});document.getElementById("cart-bay")?.addEventListener("click",()=>{if(performance.now()<cr){le("Cartridge sliding inside — one moment.");return}if(p.cartLoaded)ya();else Ze("cartridges"),le("Cartridge bay empty — tap a clear cartridge on the shelf and it slides inside Pie Duo.")});var kd=["home","desk","office","cinema","zen"];document.getElementById("dock-space")?.addEventListener("click",()=>{let e=kd[(kd.indexOf(bn)+1)%kd.length];Jt(e),ut(e==="home"?"\uD83E\uDD67 Fill your screen":`\uD83C\uDF0D Space peek — ${e}`)});K("btn-cart-open").addEventListener("click",ya);K("btn-cart-unload").addEventListener("click",Xd);function cl(){document.body.dataset.displayOrientation=p.displayOrientation,document.body.classList.toggle("screen-focus",p.screenFocus);let e=document.getElementById("btn-fullscreen"),t=document.getElementById("btn-screen-focus"),n=document.getElementById("dock-fullscreen"),i=document.getElementById("btn-rotate-layout");if(e)e.textContent=document.fullscreenElement?"⛶ Exit full screen":"⛶ Full screen",e.setAttribute("aria-pressed",String(Boolean(document.fullscreenElement)));if(n)n.setAttribute("aria-pressed",String(Boolean(document.fullscreenElement)||p.screenFocus));if(t)t.setAttribute("aria-pressed",String(p.screenFocus));if(i)i.textContent=`↻ Rotate layout — ${Li(p.displayOrientation).name}`}function Qd(e=!0){if(p.displayOrientation=Li(p.displayOrientation).id,we(),cl(),Mn(),e)le(`${Li(p.displayOrientation).name} — ${Li(p.displayOrientation).plain}. Both screens side by side.`)}function dl(e=!0){if(we(),cl(),Mn(),e)le(p.screenFocus?"Screen-focus on — desk hidden, Pie Duo screens fill your view. Tap Full in dock to exit.":"Screen-focus off — office and cinema space back.")}async function Af(){try{if(document.fullscreenElement)await document.exitFullscreen(),p.fullscreenPref=!1;else await document.documentElement.requestFullscreen(),p.fullscreenPref=!0;we(),cl(),le(document.fullscreenElement?"Full screen on — Pie Duo fills the display.":"Full screen off — preference saved.")}catch{p.screenFocus=!0,dl(!1),le("Browser would not allow true full screen here — screen-focus is on instead, Pie Duo fills your view.")}}document.addEventListener("fullscreenchange",cl);document.getElementById("dock-fullscreen")?.addEventListener("click",()=>{Af()});document.getElementById("btn-fullscreen")?.addEventListener("click",()=>{Af()});document.getElementById("btn-screen-focus")?.addEventListener("click",()=>{p.screenFocus=!p.screenFocus,dl()});document.getElementById("btn-rotate-layout")?.addEventListener("click",()=>{p.displayOrientation=Up(p.displayOrientation),Qd(),ut(`↻ ${Li(p.displayOrientation).name} layout`)});document.getElementById("btn-office-style")?.addEventListener("click",()=>{p.officeStyle=p.officeStyle==="walnut-stone"?"quiet-glass":"walnut-stone",we(),document.body.dataset.officeStyle=p.officeStyle,rl?.(),le(`${$o(p.officeStyle).name} — ${$o(p.officeStyle).plain}. Pie Duo stays hero.`)});var va=K("customize"),yn=(e,t)=>{if(e&&(gn||Js(gt)==="closed")){ut(gn?"↻ Flip back first — gold dock":"◐ Open Pie Duo first — gold dock"),le(gn?"Pie Duo is flipped — tap ↻ Flip in the gold dock, then Customize.":"Pie Duo is closed — tap ◐ Open in the gold dock, then Customize.");return}if(va.hidden=!e,e)Dn=!1,hi=1,dn=p.deviceScale,pi(),Ht(0,0,!1);if(cs(),Mn(),K("btn-customize").setAttribute("aria-expanded",String(e)),e){let n=t?document.getElementById(t):null;if(n)va.scrollTo({top:Math.max(0,n.offsetTop-64)});K("btn-customize-close").focus()}else if(document.activeElement?.closest?.("#customize"))K("btn-customize").focus()};document.addEventListener("keydown",(e)=>{if(e.key==="Escape"&&!va.hidden)yn(!1)});K("btn-customize").addEventListener("click",()=>yn(va.hidden));K("btn-ar-customize").addEventListener("click",()=>{yn(!1),Ze("ar")});document.getElementById("ar-stop")?.addEventListener("click",()=>ki());K("btn-customize-close").addEventListener("click",()=>yn(!1));var bn="home",Ni=0,aa=0,d_={screen:0,desk:0,office:0.52,cinema:-0.52,walls:Math.PI,zen:0,home:0};function Jt(e){if(bn=e,p.lookView=e,we(),e==="zen"){if(ci===null)ci=p.zenCalm;ui(!0,!1)}else if(ci!==null&&e==="home"){let s=ci;if(ci=null,p.zenCalm!==s)ui(s,!1)}let t=d_[e]-Ni;while(t>Math.PI)t-=Math.PI*2;while(t<-Math.PI)t+=Math.PI*2;aa=Ni+t;let n=it.dataset.layout==="wide",i=it.dataset.layout==="fill";if(hi=e==="screen"||e==="home"?1:i?e==="office"||e==="cinema"?0.72:0.62:n?e==="office"||e==="cinema"?0.92:0.88:e==="desk"||e==="walls"||e==="zen"?0.68:e==="office"||e==="cinema"?0.8:1,pi(),document.querySelectorAll("#views button").forEach((s)=>s.setAttribute("aria-pressed",String(s.dataset.view===e))),le(e==="screen"?"Look at screen — both Pie OS screens, gold hinge crease.":e==="desk"?"Look at desk — office one side, giant cinema the other, Pie Duo centre.":e==="office"?"Office side — desk, monitor, lamp, books, plant, skyline window.":e==="cinema"?"Cinema side — IMAX-type giant Pie Cinema Wall (original, not IMAX), curtains, seats, projector beam.":e==="walls"?"Other walls — entry wall behind you, your choice. North wall is behind Pie Duo at Home view.":e==="zen"?"\uD83C\uDF3F Zen Calm — quiet garden around Pie Duo. Bamboo, lanterns, still pond. Be a light. Be saved.":"Home view — screens to you, Pie OS live, office left and cinema right."),e!=="zen")$e(),Kt()}pd.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=e.label,t.dataset.view=e.id,t.title=e.plain,t.setAttribute("aria-pressed",String(e.id==="home")),t.addEventListener("click",()=>{Jt(e.id),yn(!1)}),K("views").append(t)});function _a(e,t,n=!0){let i=ud(t);if(e==="north")p.wallNorth=i.id,Fd?.(i.id);else p.wallEntry=i.id,Od?.(i.id);if(we(),document.querySelectorAll(`#wall-${e} button`).forEach((s)=>s.setAttribute("aria-pressed",String(s.dataset.wall===i.id))),n)le((e==="north"?Fd:Od)?`${e==="north"?"North wall":"Entry wall"}: ${i.name} — ${i.plain}. Office and cinema sides stay.`:`${i.name} chosen — 3D room paused on this device, Pie OS on the screens still works.`)}["north","entry"].forEach((e)=>{Vs.forEach((t)=>{let n=document.createElement("button");n.type="button",n.textContent=t.name,n.dataset.wall=t.id,n.title=t.plain,n.setAttribute("aria-label",`${e==="north"?"North wall":"Entry wall"} — ${t.name}: ${t.plain}`),n.addEventListener("click",()=>{$e(),_a(e,t.id),Kt()}),K(`wall-${e}`).append(n)})});Sp.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=`${e.label} ${e.deg}°`,t.dataset.deg=String(e.deg),t.setAttribute("aria-label",`Hinge ${e.label} ${e.deg} degrees`),t.addEventListener("click",()=>{if(e.id==="laptop")Ef();else $e(),en(e.deg)}),K("hinge-presets").append(t)});K("hinge-slider").addEventListener("input",(e)=>{it.classList.add("gesturing"),en(Number(e.target.value),!1),ut(`\uD83E\uDD67 Hinge ${Math.round(gt)}°`)});K("hinge-slider").addEventListener("change",()=>it.classList.remove("gesturing"));function eh(e){let t=hd(e);p.glass=t.id,we();let n=document.documentElement.style;n.setProperty("--glass-bg",t.glassBg),n.setProperty("--glass-border",t.glassBorder),n.setProperty("--accent",t.accent),n.setProperty("--glow",t.glow),document.querySelectorAll("#glass-themes button").forEach((i)=>i.setAttribute("aria-pressed",String(i.dataset.glass===t.id))),rl?.(),le(`${t.name} glass — ${t.plain}. Shell colour stays yours.`)}Ao.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=e.name,t.dataset.glass=e.id,t.title=e.plain,t.addEventListener("click",()=>{$e(),eh(e.id)}),K("glass-themes").append(t)});function hl(e){let t=is(e);if(p.shell=t.id,we(),document.documentElement.style.setProperty("--shell",t.hex),document.documentElement.style.setProperty("--shell-glow",t.hex),K("shell-name").textContent=`${t.name} — clear translucent shell, gold trim. Idle glow follows this colour.`,gn)K("back-color").textContent=`${t.name} translucent shell · Pie OS rests on the other side`;if(ar)ar.color.set(t.hex),ar.opacity=t.opacity;document.querySelectorAll("#shell-colors button").forEach((n)=>n.setAttribute("aria-pressed",String(n.dataset.shell===t.id))),rl?.(),le(`${t.name} — clear translucent shell frame and cartridges with gold trim.`)}Vr.forEach((e)=>{let t=document.createElement("button");t.type="button",t.className="swatch",t.dataset.shell=e.id,t.title=e.name,t.setAttribute("aria-label",`${e.name} translucent shell`),t.style.setProperty("--sw",e.hex),t.addEventListener("click",()=>{$e(),hl(e.id)}),K("shell-colors").append(t)});function ba(e,t=!0){let n=Qr(e);if(p.screenSize=n.id,we(),it.dataset.screenSize=n.id,document.querySelectorAll("#screen-sizes button").forEach((i)=>i.setAttribute("aria-pressed",String(i.dataset.size===n.id))),Mn(),th(),t)$e(),ut(`\uD83E\uDD67 Screens ${n.name}`),le(`Pie Duo screens ${n.name} — ${n.plain}.${n.id==="wide"&&Zt!=="home"?" Home shows the wide band.":""}`)}Ro.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=`\uD83E\uDD67 ${e.name}`,t.dataset.size=e.id,t.title=e.plain,t.setAttribute("aria-label",`Screen size ${e.name} — ${e.plain}`),t.addEventListener("click",()=>ba(e.id)),K("screen-sizes").append(t)});function th(){let e=Np(gt,p.screenSize);document.querySelectorAll("#orientations button").forEach((t)=>t.setAttribute("aria-pressed",String(t.dataset.orientation===e)))}function h_(e){let t=Wo.find((n)=>n.id===e)??Wo[0];if(gn)dr(!1,!1);Dn=t.id==="laptop",ba(t.screenSize,!1),en(t.hingeDeg,!1),Dn=t.id==="laptop",Ht(p.deviceYaw,t.pitch,!1),hi=1,pi(),Mn(),th(),yn(!1),$e([10,30,10]),Kt(),ut(`\uD83E\uDD67 ${t.name} orientation`),le(`${t.name} orientation — ${t.plain}. Both Pie OS screens live, one unity.`)}Wo.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=`\uD83E\uDDED ${e.name}`,t.dataset.orientation=e.id,t.title=e.plain,t.setAttribute("aria-label",`Orientation ${e.name} — ${e.plain}`),t.addEventListener("click",()=>h_(e.id)),K("orientations").append(t)});function nh(e,t=!0){let n=Vo(e);if(p.idleStyle=n.id,we(),it.dataset.idle=n.id,document.querySelectorAll("#idle-styles button").forEach((i)=>i.setAttribute("aria-pressed",String(i.dataset.idle===n.id))),Pf(),t)$e(),le(`Idle ${n.name} — ${n.plain}. Still under Reduced Motion.`)}Po.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=e.id==="float"?"\uD83D\uDD4A️ Float":e.id==="glow"?"✨ Glow":"⏸ Still",t.dataset.idle=e.id,t.title=e.plain,t.setAttribute("aria-label",`Idle style ${e.name} — ${e.plain}`),t.addEventListener("click",()=>nh(e.id)),K("idle-styles").append(t)});var Cf=performance.now(),Rf=0,pf=0,ff="";function Pf(){Cf=performance.now()}["pointerdown","keydown","wheel","touchstart"].forEach((e)=>window.addEventListener(e,Pf,{passive:!0}));function If(e){if(Rf=requestAnimationFrame(If),e-pf<50)return;pf=e;let t=window.matchMedia("(prefers-reduced-motion: reduce)").matches,n=document.hidden||!va.hidden||!da.hidden||gn||Dn||it.classList.contains("gesturing")||it.classList.contains("spinning")||e-Cf<2600,i=n?vd(0,"still",!0):vd(e,p.idleStyle,t),s=p.screenSize==="fill"&&!Dn?{...i,y:0,yaw:0,pitch:0}:i,r=`${s.y}|${s.yaw}|${s.pitch}|${Math.round(s.glow*100)}`;if(r===ff)return;ff=r,it.classList.toggle("idle-on",!n&&p.idleStyle!=="still"&&!t);let a=document.documentElement.style;a.setProperty("--idle-y",`${s.y}px`),a.setProperty("--idle-yaw",`${s.yaw}deg`),a.setProperty("--idle-pitch",`${s.pitch}deg`),a.setProperty("--idle-glow",String(Math.round(s.glow*100)/100))}Rf=requestAnimationFrame(If);function ui(e,t=!0){if(p.zenCalm=e,we(),document.body.classList.toggle("zen-calm",e),K("opt-zen").setAttribute("aria-pressed",String(e)),Bd?.(e),!e&&bn==="zen")Jt("home");if(t)le(e?Bd?`\uD83C\uDF3F ${zo.name} on — ${zo.plain}`:"\uD83C\uDF3F Zen Calm on — screens softened; 3D garden paused on this device.":"Zen Calm off — office and cinema light back.")}function hr(){document.body.classList.toggle("no-labels",!p.labels),K("opt-labels").setAttribute("aria-pressed",String(p.labels)),K("opt-sound").setAttribute("aria-pressed",String(p.sound)),K("opt-starfield").setAttribute("aria-pressed",String(p.starfield)),K("starfield").style.display=p.starfield?"":"none",document.documentElement.style.fontSize=`${p.textSize}%`;let e=document.getElementById("opt-text");if(e)e.textContent=`Aa Text ${p.textSize}%`;we()}K("opt-labels").addEventListener("click",()=>{p.labels=!p.labels,hr(),le(p.labels?"Labels on — plain words everywhere.":"Labels off — clean screens.")});K("opt-sound").addEventListener("click",()=>{p.sound=!p.sound,hr(),Kt(),le(p.sound?"Sound on — gentle chimes.":"Sound off.")});K("opt-starfield").addEventListener("click",()=>{p.starfield=!p.starfield,hr(),mf?.(p.starfield),le(p.starfield?"Starfield on — Gemini glass sky.":"Starfield off.")});K("opt-text").addEventListener("click",()=>{if(p.textSize=p.textSize>=125?100:p.textSize+12,![100,112,125].includes(p.textSize))p.textSize=125;hr(),K("opt-text").textContent=`Aa Text ${p.textSize}%`,le(`Text size ${p.textSize}% — bigger words, same Pie Duo.`)});K("opt-zen").addEventListener("click",()=>{let e=!p.zenCalm;if(ui(e),e)Jt("zen")});function Lf(e){if(e==="side")return`<svg viewBox="0 0 320 180" role="img" aria-label="Side blueprint — hinge fold"><path d="M60 150 L160 60 L260 150" fill="none" stroke="${"var(--glow)"}" stroke-width="10" stroke-linecap="round"/><circle cx="160" cy="60" r="12" fill="${"var(--accent)"}"/><path d="M30 160 H290" stroke="${"var(--accent)"}" stroke-width="3" stroke-dasharray="8 6"/><text x="160" y="40" fill="#fff" text-anchor="middle" font-size="13">gold hinge 0–180°</text></svg>`;if(e==="top")return`<svg viewBox="0 0 320 180" role="img" aria-label="Top blueprint — cartridge slot"><rect x="40" y="45" width="240" height="90" rx="24" fill="none" stroke="${"var(--glow)"}" stroke-width="5"/><rect x="150" y="45" width="20" height="90" fill="${"var(--accent)"}"/><rect x="205" y="70" width="52" height="14" rx="7" fill="none" stroke="${"var(--accent)"}" stroke-width="4"/><text x="160" y="160" fill="#fff" text-anchor="middle" font-size="13">cartridge slot · gold spine</text></svg>`;return`<svg viewBox="0 0 320 180" role="img" aria-label="Front blueprint — two wide screens on deck"><rect x="18" y="42" width="136" height="104" rx="16" fill="none" stroke="${"var(--glow)"}" stroke-width="5"/><rect x="166" y="42" width="136" height="104" rx="16" fill="none" stroke="${"var(--glow)"}" stroke-width="5"/><rect x="154" y="42" width="12" height="104" fill="${"var(--accent)"}"/><rect x="28" y="150" width="264" height="14" rx="7" fill="${"var(--accent)"}"/><text x="160" y="100" fill="${"var(--accent)"}" text-anchor="middle" font-size="26">✝</text><text x="160" y="178" fill="#fff" text-anchor="middle" font-size="13">two wide screens · deck · Pie OS live</text></svg>`}function Df(e){let t=wp(e);K("blueprint").innerHTML=`${Lf(t.id)}<figcaption>${t.label} — ${t.plain}</figcaption>`,document.querySelectorAll("#blueprint-btns button").forEach((n)=>n.setAttribute("aria-pressed",String(n.dataset.bp===t.id)))}Co.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=e.label,t.dataset.bp=e.id,t.title=e.plain,t.addEventListener("click",()=>Df(e.id)),K("blueprint-btns").append(t)});K("credit").textContent=Ep.credit;try{let e=K("starfield"),t=e.getContext("2d");if(t){let n=()=>{e.width=window.innerWidth,e.height=window.innerHeight,t.clearRect(0,0,e.width,e.height);for(let i=0;i<220;i++)t.fillStyle=`rgba(255,255,255,${0.25+i%5*0.14})`,t.beginPath(),t.arc(i*137%e.width,i*89%e.height,i%7===0?1.8:1,0,Math.PI*2),t.fill()};n(),window.addEventListener("resize",n)}}catch{}function Qo(e,t,n){let i=document.createElement("canvas");i.width=e,i.height=t,n(i.getContext("2d"));let s=new Ci(i);return s.colorSpace=wi,s.anisotropy=8,s}try{let P=function(_,L){let X=ud(L);if(_.fillStyle=X.bg,_.fillRect(0,0,1024,512),_.fillStyle=X.panel,_.fillRect(36,36,952,440),_.strokeStyle=X.accent,_.lineWidth=6,_.strokeRect(36,36,952,440),_.textAlign="center",X.pattern==="shelves"){let ee=["#38bdf8","#f2c94c","#a9744f","#14b8a6","#ef4444","#a855f7","#e8f4ff"];for(let Se=0;Se<3;Se++){let He=120+Se*130;for(let je=0;je<34;je++)_.fillStyle=ee[(je+Se)%ee.length],_.globalAlpha=0.82,_.fillRect(80+je*26,He-78-je%3*8,18,78+je%3*8),_.globalAlpha=1;_.fillStyle="#f2c94c",_.fillRect(64,He,896,10)}_.fillStyle="#ffe9a8",_.font="900 44px system-ui,sans-serif",_.fillText("✝ Library",512,84)}else if(X.pattern==="frames")[["\uD83C\uDFF0","The Journey"],["✝","Be a light"],["\uD83C\uDF0D","Universe"],["א","Alef to Tav"]].forEach(([ee,Se],He)=>{let je=110+He*215;_.strokeStyle="#f2c94c",_.lineWidth=8,_.strokeRect(je,110,180,240),_.fillStyle="#0a1c3f",_.fillRect(je+10,120,160,220),_.font="84px system-ui,sans-serif",_.fillText(ee,je+90,240),_.fillStyle="#fff",_.font="800 26px system-ui,sans-serif",_.fillText(Se,je+90,315)}),_.fillStyle="#ffe9a8",_.font="900 44px system-ui,sans-serif",_.fillText("Gallery",512,84);else if(X.pattern==="letters"){let ee="אבגדהוזחטיכלמנסעפצקרשת".split("");_.font="900 62px system-ui,sans-serif",ee.forEach((Se,He)=>{_.fillStyle=He===21?"#f2c94c":"#ecfdf5",_.fillText(Se,130+He%11*78,190+Math.floor(He/11)*130)}),_.fillStyle="#a7f3d0",_.font="900 44px system-ui,sans-serif",_.fillText("Cohen Academy — letters are allies",512,96),_.font="800 30px system-ui,sans-serif",_.fillText("Learn · Play · Collect · Interact",512,440)}else if(X.pattern==="shelf-cards"){let ee=["#38bdf8","#f472b6","#2dd4bf","#fbbf24","#a855f7","#ef4444"];for(let Se=0;Se<2;Se++){let He=250+Se*170;for(let je=0;je<6;je++){let Ot=110+je*140;_.strokeStyle=ee[je],_.lineWidth=6,_.strokeRect(Ot,He-130,96,130),_.fillStyle="rgba(232,244,255,.28)",_.fillRect(Ot,He-130,96,130),_.fillStyle="#f2c94c",_.font="900 54px system-ui,sans-serif",_.fillText("אבגדהו"[je],Ot+48,He-48)}_.fillStyle="#f2c94c",_.fillRect(80,He+8,864,10)}_.fillStyle="#ffe9a8",_.font="900 44px system-ui,sans-serif",_.fillText("Storehouse — enquiries only",512,92)}else if(X.pattern==="window"){let ee=_.createLinearGradient(0,60,0,460);ee.addColorStop(0,"#bae6fd"),ee.addColorStop(0.55,"#fef3c7"),ee.addColorStop(1,"#86efac"),_.fillStyle=ee,_.fillRect(90,70,844,380),_.fillStyle="#fde68a",_.beginPath(),_.arc(790,150,52,0,Math.PI*2),_.fill(),_.fillStyle="#2e6b3e",_.beginPath(),_.moveTo(90,450),_.quadraticCurveTo(360,270,620,450),_.fill(),_.beginPath(),_.moveTo(430,450),_.quadraticCurveTo(700,300,934,450),_.fill(),_.strokeStyle="#3a2a18",_.lineWidth=14,_.strokeRect(90,70,844,380),_.beginPath(),_.moveTo(512,70),_.lineTo(512,450),_.moveTo(90,260),_.lineTo(934,260),_.stroke()}else if(X.pattern==="stars"){for(let ee=0;ee<260;ee++)_.fillStyle=`rgba(255,255,255,${0.3+ee%5*0.14})`,_.beginPath(),_.arc(60+ee*137%900,60+ee*89%390,ee%9===0?3:1.6,0,Math.PI*2),_.fill();_.fillStyle="#7dd3fc",_.font="900 120px system-ui,sans-serif",_.fillText("✝",512,290),_.fillStyle="#fff",_.font="900 40px system-ui,sans-serif",_.fillText("Be a light. Be saved.",512,380)}else if(X.pattern==="zen"){_.fillStyle="#dff5e6";for(let ee=0;ee<9;ee++){let Se=110+ee*100;_.fillStyle=ee%2?"#2e7d5b":"#3f9d72",_.fillRect(Se,70,22,300),_.fillStyle="#f2c94c",[150,230,310].forEach((He)=>_.fillRect(Se-3,He,28,7)),_.fillStyle="#57b47e",_.beginPath(),_.ellipse(Se+34,110+ee%3*34,42,13,-0.5,0,Math.PI*2),_.fill()}_.fillStyle="#e8e0c8",_.beginPath(),_.ellipse(512,430,400,52,0,0,Math.PI*2),_.fill(),_.strokeStyle="#b8a888",_.lineWidth=4,[330,255,180].forEach((ee)=>{_.beginPath(),_.ellipse(512,430,ee,ee*0.13,0,0,Math.PI*2),_.stroke()}),_.fillStyle="#7dd3fc",_.beginPath(),_.ellipse(512,428,120,22,0,0,Math.PI*2),_.fill(),_.fillStyle="#8a94a6",[[330,408,46],[690,412,56],[512,398,34]].forEach(([ee,Se,He])=>{_.beginPath(),_.ellipse(ee,Se,He,He*0.55,0,0,Math.PI*2),_.fill()}),_.fillStyle="#f2c94c",_.font="900 110px system-ui,sans-serif",_.fillText("✝",512,250),_.fillStyle="#ecfdf5",_.font="900 40px system-ui,sans-serif",_.fillText("Zen Calm — Be a light. Be saved.",512,345)}else if(X.pattern==="city"){let ee=_.createLinearGradient(0,0,0,512);ee.addColorStop(0,"#1b2a6b"),ee.addColorStop(0.55,"#7c4a6e"),ee.addColorStop(1,"#e8a04c"),_.fillStyle=ee,_.fillRect(0,0,1024,512),_.fillStyle="#fff3c4",_.beginPath(),_.arc(512,300,54,0,Math.PI*2),_.fill(),_.fillStyle="#8a6f52",[40,170,300,640,770,890].forEach((Se,He)=>_.fillRect(Se,250+He%3*36,120,262)),_.fillStyle="#a8895f",_.fillRect(420,320,190,192),_.fillStyle="#f2c94c",_.beginPath(),_.arc(515,322,72,Math.PI,0),_.fill(),_.fillRect(510,218,10,42),_.font="900 44px system-ui,sans-serif",_.fillText("✝",515,215),_.fillStyle="#ffe9a8";for(let Se=0;Se<60;Se++)_.fillRect(60+Se*149%900,300+Se*67%180,10,14);_.fillStyle="#fff",_.font="900 40px Georgia,serif",_.fillText("Be a light. Be saved.",512,478)}else _.fillStyle="#f2c94c",_.font="900 150px system-ui,sans-serif",_.fillText("✝",512,300),_.fillStyle="#fff",_.font="900 42px system-ui,sans-serif",_.fillText("Be a light. Be saved.",512,400)},S=function(_,L){let X=document.createElement("canvas");X.width=1024,X.height=512;let ee=new Ci(X);ee.colorSpace=wi,ee.anisotropy=n;let Se=new Rt({map:ee,toneMapped:!1});return a.push(Se),{mesh:new Fe(new mn(_,L),Se),paint:(Ot)=>{P(X.getContext("2d"),Ot),ee.needsUpdate=!0,x=!0}}},e=K("stage"),t=new dd({antialias:!0,alpha:!0,powerPreference:"low-power"});t.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));let n=Math.min(8,t.capabilities.getMaxAnisotropy());t.outputColorSpace=wi,t.toneMapping=eo,t.toneMappingExposure=1.15,e.append(t.domElement);let i=new fo;i.fog=new Dr(662591,17,34);try{let _=document.createElement("canvas");_.width=256,_.height=128;let L=_.getContext("2d"),X=L.createLinearGradient(0,0,0,128);X.addColorStop(0,"#0b1e5c"),X.addColorStop(0.38,"#7c4a6e"),X.addColorStop(0.58,"#f2c94c"),X.addColorStop(0.78,"#1646b8"),X.addColorStop(1,"#050a1c"),L.fillStyle=X,L.fillRect(0,0,256,128),L.fillStyle="#ffffff",L.fillRect(30,18,46,10),L.fillRect(170,14,56,10),L.fillStyle="rgba(255,233,168,.9)",L.fillRect(96,44,64,7),L.fillRect(8,62,34,6),L.fillRect(214,58,34,6),L.fillStyle="rgba(125,211,252,.85)",L.fillRect(58,88,52,6),L.fillRect(150,96,60,6);let ee=new Ci(_);ee.mapping=Ds;let Se=new Hr(t);i.environment=Se.fromEquirectangular(ee).texture}catch{}let s=new sn(38,1,0.1,60),r=new xo(14412542,1.7);i.add(r);let a=[],o=new Or(16777215,3.2);o.position.set(4,7,6),i.add(o);let l=new Fr(16761963,18,14);l.position.set(-3.4,1.2,2),i.add(l);let c=new Or(8246268,1.5);c.position.set(-6,4,-5),i.add(c);let d=new Fr(11032055,7,16);d.position.set(5.5,-1,3.5),i.add(d);let h=(_,L=0.5,X=0.15,ee=1)=>new ai({color:_,roughness:L,metalness:X,transparent:ee<1,opacity:ee,envMapIntensity:1.45}),u=h("#f2c94c",0.26,0.9);u.emissive=new at(7032320),u.emissiveIntensity=0.4;let g=new zt;i.add(g);let x=!0,y=(_,L=0,X=0,ee=0)=>(_.position.set(L,X,ee),g.add(_),_),f=(_,L,X,ee)=>new Fe(new ri(_,L,X),ee),m=new zt;m.visible=!1,i.add(m);{let _=h(is(p.shell).hex,0.18,0.25,0.42),L=(Qt,Zn)=>Qo(512,640,(At)=>{let zn=At.createLinearGradient(0,0,0,640);zn.addColorStop(0,"#0b1e5c"),zn.addColorStop(0.6,"#123a8a"),zn.addColorStop(1,"#1d1040"),At.fillStyle=zn,At.fillRect(0,0,512,640),At.fillStyle="#f2c94c",At.font="900 92px system-ui,sans-serif",At.textAlign="center",At.fillText("✝",256,130),At.fillStyle="#fff",At.font="900 44px Georgia,serif",At.fillText(Qt,256,205),At.font="800 30px system-ui,sans-serif",At.fillStyle="#bae6fd",Zn.forEach((wa,Ea)=>At.fillText(wa,256,290+Ea*62)),At.fillStyle="#ffe9a8",At.font="900 30px Georgia,serif",At.fillText("Be a light. Be saved.",256,580)}),X=(Qt,Zn,At)=>{let zn=f(1.05,1.32,0.07,_);zn.position.set(Qt,0,0),m.add(zn);let wa=new Fe(new mn(0.94,1.2),new Rt({map:L(Zn,At),toneMapped:!1}));wa.position.set(Qt,0,0.045),m.add(wa);let Ea=f(1.09,0.05,0.09,u);Ea.position.set(Qt,0.685,0),m.add(Ea);let ih=f(1.09,0.05,0.09,u);ih.position.set(Qt,-0.685,0),m.add(ih)};X(-0.56,"Pie Duo",["Home · Universe","Academy · Gallery","Store · Settings"]),X(0.56,"Pie OS",["Bible · Hebrew","Games · Movies","Achievements · Charity"]);let ee=new Fe(new Yt(0.045,0.045,1.36,20),u);m.add(ee);let Se=new Fe(new Yt(0.018,0.018,1.38,12),new Rt({color:8246268,toneMapped:!1}));Se.position.z=0.055,m.add(Se),[-0.72,0.72].forEach((Qt)=>{let Zn=f(0.22,0.045,0.03,u);Zn.position.set(Qt,-0.72,0.06),m.add(Zn);for(let At=0;At<5;At++){let zn=f(0.025,0.025,0.02,u);zn.position.set(Qt-0.28+At*0.07,-0.6,0.06),m.add(zn)}});let He=f(2.3,0.09,0.42,h("#141c38",0.35,0.6,0.92));He.position.set(0,-0.78,0.1),m.add(He);let je=f(0.34,0.42,0.05,h("#e8f4ff",0.15,0.2,0.5));je.position.set(0.72,0.82,0),m.add(je);let Ot=new Fe(new An(1.35,0.025,10,72),new Rt({color:15911244,transparent:!0,opacity:0.75}));Ot.rotation.x=Math.PI/2,Ot.position.y=-0.92,m.add(Ot)}el=()=>{let _=Ad(p.arMode,p.arDistance,p.arScale);m.position.set(_.x,1.25+_.y,_.z),m.scale.setScalar(0.62*_.scale),x=!0},el(),t.xr.enabled=!0,zd=async(_)=>{g.visible=!1,m.visible=!0,el?.(),_.addEventListener?.("end",()=>{g.visible=!0,m.visible=!1,x=!0,le("WebXR AR ended — Pie Duo home, progress kept. Full Pie OS on your screens.")}),await t.xr.setSession(_)};let T=S(17,9.5);y(T.mesh,0,1.5,-5.35),Fd=T.paint,T.paint(p.wallNorth);let N=S(17,9.5);N.mesh.rotation.y=Math.PI,y(N.mesh,0,1.5,7.6),Od=N.paint,N.paint(p.wallEntry);let C=new Fe(new mn(13,9.5),h("#2b3350",0.9,0.02));C.rotation.y=Math.PI/2.6,y(C,-8.6,1.5,0.6);let D=new Fe(new mn(13,9.5),h("#1d1430",0.9,0.02));D.rotation.y=-Math.PI/2.6,y(D,8.6,1.5,0.6);let G=Qo(512,320,(_)=>{let L=_.createLinearGradient(0,0,0,320);L.addColorStop(0,"#1b2a6b"),L.addColorStop(0.6,"#7c3aed"),L.addColorStop(1,"#f59e0b"),_.fillStyle=L,_.fillRect(0,0,512,320);for(let X=0;X<26;X++){let ee=26+X%4*10,Se=90+X*53%150,He=X*20;_.fillStyle="#0b1226",_.fillRect(He,320-Se,ee,Se),_.fillStyle="#fde68a";for(let je=0;je<8;je++)if((X+je)%3)_.fillRect(He+4+je%3*8,330-Se+Math.floor(je/3)*18,4,6)}});y(f(5.6,4.4,0.14,h("#141a2a",0.4,0.6)),-4.7,2.9,-5.15);let w=new Rt({map:G,toneMapped:!1});a.push(w),y(new Fe(new mn(5.25,4.05),w),-4.7,2.9,-5.05),[-6,-4.7,-3.4].forEach((_)=>y(f(0.09,4.05,0.05,h("#141a2a",0.4,0.6)),_,2.9,-4.98));let M=document.createElement("canvas");M.width=1024,M.height=640;let R=(_)=>{let L=M.getContext("2d"),X=L.createLinearGradient(0,0,0,640);X.addColorStop(0,"#0b1e5c"),X.addColorStop(0.55,"#1646b8"),X.addColorStop(1,"#7c3aed"),L.fillStyle=X,L.fillRect(0,0,1024,640);for(let ee=0;ee<180;ee++)L.fillStyle=`rgba(255,255,255,${0.3+ee%5*0.14})`,L.beginPath(),L.arc(ee*137%1024,ee*89%430,ee%9===0?3:1.7,0,Math.PI*2),L.fill();if(L.fillStyle="#7dd3fc",L.beginPath(),L.arc(512,300,150,0,Math.PI*2),L.fill(),L.fillStyle="#22c55e",L.beginPath(),L.ellipse(460,260,95,58,-0.5,0,Math.PI*2),L.fill(),L.beginPath(),L.ellipse(585,350,80,48,0.4,0,Math.PI*2),L.fill(),L.strokeStyle="#ffe9a8",L.lineWidth=7,L.beginPath(),L.ellipse(512,300,205,62,-0.22,0,Math.PI*2),L.stroke(),L.textAlign="center",L.fillStyle="#ffe9a8",L.font="900 92px system-ui,sans-serif",L.fillText("✝",512,150),L.fillStyle="#fff",L.font="900 74px system-ui,sans-serif",L.fillText("COHEN LABAN",512,540),L.font="800 38px system-ui,sans-serif",L.fillStyle="#ffe9a8",L.fillText("The Journey Continues · Giant Pie Cinema",512,595),_){L.fillStyle="rgba(4,16,44,.88)",L.fillRect(112,452,800,92),L.strokeStyle=_.color,L.lineWidth=6,L.strokeRect(112,452,800,92),L.fillStyle=_.color;let ee=`${_.letter}  ${_.name} — inside Pie Duo`;Dd(L,ee,760,900,54),L.fillText(ee,512,514)}};R(cn(p.cartLoaded));let W=new Ci(M);W.colorSpace=wi,W.anisotropy=n,ua=(_)=>{R(_),W.needsUpdate=!0,x=!0};let H=new zt;H.position.set(4.65,2.15,-4.15),H.rotation.y=-0.3,g.add(H);let V=f(5.9,3.95,0.16,h("#0b1226",0.35,0.5));H.add(V);let ne=f(6.02,0.12,0.2,u);ne.position.y=2.02,H.add(ne);let Z=f(6.02,0.12,0.2,u);Z.position.y=-2.02,H.add(Z);let re=new Rt({map:W,toneMapped:!1});a.push(re);let q=new Fe(new mn(5.55,3.6),re);q.position.z=0.1,H.add(q);let me=h("#8a1f2d",0.85,0.05);[-3.18,3.18].forEach((_)=>{for(let X=0;X<4;X++){let ee=new Fe(new Yt(0.13,0.16,4.3,10),me);ee.position.set(_+(X-1.5)*0.17,0,0.16),H.add(ee)}let L=f(0.62,0.14,0.3,u);L.position.set(_,-0.7,0.2),H.add(L)});let xe=f(6.9,0.55,0.24,me);xe.position.set(0,2.32,0.14),H.add(xe);let Ve=f(6.9,0.1,0.26,u);Ve.position.set(0,2.06,0.14),H.add(Ve),[-3.85,3.85].forEach((_)=>{let L=f(0.62,2.3,0.55,h("#111827",0.5,0.3));L.position.set(_,-0.7,0.1),H.add(L),[0.05,-0.65,-1.25].forEach((X,ee)=>{let Se=new Fe(new Yt(0.2-ee*0.035,0.2-ee*0.035,0.08,20),u);Se.rotation.x=Math.PI/2,Se.position.set(_,X,0.42),H.add(Se)})});let st=h("#5b21b6",0.8,0.05);for(let _=0;_<2;_++)for(let L=0;L<4;L++){let X=new zt;X.position.set(2.75+L*1.18,-2.75+_*0.28,0.9+_*1.55),X.rotation.y=-0.3,g.add(X);let ee=f(0.92,1.15,0.22,st);ee.position.y=0.55,X.add(ee);let Se=f(0.92,0.2,0.8,st);Se.position.set(0,0.05,-0.32),X.add(Se);let He=f(0.6,0.28,0.16,u);He.position.set(0,1.22,0.02),X.add(He),[-0.52,0.52].forEach((je)=>{let Ot=f(0.14,0.5,0.75,h("#2a1a4a",0.7,0.1));Ot.position.set(je,0.32,-0.25),X.add(Ot)})}let Lt=f(0.55,0.34,0.7,h("#111827",0.4,0.5));y(Lt,1.7,5.55,1.9);let lt=new Fe(new Yt(0.11,0.13,0.16,16),new Rt({color:16774084,toneMapped:!1}));lt.rotation.x=Math.PI/2,y(lt,1.85,5.5,1.5);let j=new F(1.85,5.5,1.45),ue=new F(4.65,2.3,-4),he=j.distanceTo(ue),Le=new Fe(new Yt(0.09,1.55,he,20,1,!0),new Rt({color:16774084,transparent:!0,opacity:0.13,side:xn,depthWrite:!1}));Le.position.copy(j).add(ue).multiplyScalar(0.5),Le.quaternion.setFromUnitVectors(new F(0,1,0),j.clone().sub(ue).normalize()),g.add(Le);let qe=Qo(512,256,(_)=>{_.fillStyle="#6b4632",_.fillRect(0,0,512,256),_.strokeStyle="rgba(232,226,214,.65)",_.lineWidth=2;for(let L=0;L<14;L++)_.beginPath(),_.moveTo(L*67%512,0),_.bezierCurveTo(L*91%512,80,L*43%512,170,L*113%512,256),_.stroke()});y(new Fe(new ri(8.2,0.32,6.6),new ai({map:qe,roughness:0.42,metalness:0.05})),-3.6,-2.35,0.8),y(f(8.2,0.07,0.07,u),-3.6,-2.2,4.05);let Ye=f(7.6,0.24,7.2,h("#241040",0.9,0.02));y(Ye,4.3,-3.05,0.6),y(f(7.6,0.06,0.06,u),4.3,-2.92,4.15);let Nt=new Fe(new Bs(4.6,40),h("#1d3a6e",0.9,0));Nt.rotation.x=-Math.PI/2,Nt.scale.set(1.35,0.55,1),y(Nt,-3.6,-3.15,2.6);let A=new Fe(new An(4.2,0.05,6,64),new Rt({color:15911244,transparent:!0,opacity:0.8}));A.rotation.x=Math.PI/2,A.scale.set(1.35,0.55,1),y(A,-3.6,-3.12,2.6),y(f(2.4,2.6,0.35,h("#2a3350",0.8,0.05)),-3.6,-3.4,4.6),y(f(2.6,0.18,0.4,u),-3.6,-2.15,4.6),y(f(5.8,0.08,2.2,h("#e8e2d6",0.28,0.04)),-3.6,-2.16,0.4);let Mt=f(2.5,0.14,0.85,h("#2a211c",0.55,0.15));y(Mt,-5.7,-2.05,2.7);for(let _=0;_<5;_++)y(f(0.08,0.28,0.78,u),-6.75+_*0.52,-1.9,2.7);let Je=new Fe(new An(0.72,0.06,10,56),new Rt({color:3718648,transparent:!0,opacity:0.85}));Je.rotation.x=Math.PI/2,y(Je,-1.4,-2.08,2.7),y(f(0.18,0.5,0.18,u),-1.4,-1.85,2.7);let ze=document.createElement("canvas");ze.width=384,ze.height=256;let Ce=(_)=>{let L=ze.getContext("2d"),X=L.createLinearGradient(0,0,384,256);if(X.addColorStop(0,"#1646b8"),X.addColorStop(1,"#7c3aed"),L.fillStyle=X,L.fillRect(0,0,384,256),L.fillStyle="#ffe9a8",L.font="900 64px system-ui,sans-serif",L.textAlign="center",L.fillText("✝",192,110),L.fillStyle="#fff",L.font="800 30px system-ui,sans-serif",L.fillText("Pie Duo",192,165),L.font="700 20px system-ui,sans-serif",L.fillText("Be a light. Be saved.",192,205),_){L.fillStyle="rgba(4,16,44,.9)",L.fillRect(22,196,340,46),L.strokeStyle=_.color,L.lineWidth=4,L.strokeRect(22,196,340,46),L.fillStyle=_.color;let ee=`${_.letter} ${_.name}`;Dd(L,ee,320,900,26),L.fillText(ee,192,228)}};Ce(cn(p.cartLoaded));let bt=new Ci(ze);bt.colorSpace=wi,pa=(_)=>{Ce(_),bt.needsUpdate=!0,x=!0};let Ie=new zt;Ie.position.set(-4.9,-0.4,-1.6),Ie.rotation.y=0.35,g.add(Ie),Ie.add(f(2.7,1.8,0.1,h("#111827",0.4,0.5)));let Oe=new Rt({map:bt,toneMapped:!1});a.push(Oe);let Ft=new Fe(new mn(2.5,1.6),Oe);Ft.position.z=0.06,Ie.add(Ft);let Ut=f(0.16,1.1,0.16,u);Ut.position.y=-1.4,Ie.add(Ut);let Pt=f(1.1,0.08,0.6,u);Pt.position.y=-1.95,Ie.add(Pt);let E=new zt;E.position.set(-6.9,-2.2,-0.4),g.add(E);let v=new Fe(new Yt(0.42,0.5,0.12,20),u);E.add(v);let O=new Fe(new Yt(0.05,0.05,4.4,10),u);O.position.y=2.2,E.add(O);let J=new Fe(new Yi(0.75,0.9,24,1,!0),new ai({color:16180148,roughness:0.6,side:xn,emissive:16761963,emissiveIntensity:0.7}));J.position.y=4.6,E.add(J);let ie=new Fe(new Yt(0.3,0.38,0.12,20),u);y(ie,-3.6,-2.12,1.4);let Y=new Fe(new Yt(0.045,0.045,1.7,10),u);Y.rotation.z=0.22,y(Y,-3.6,-1.25,1.4);let Ee=new Fe(new Yi(0.52,0.62,24,1,!0),new ai({color:16180148,roughness:0.6,side:xn,emissive:16761963,emissiveIntensity:0.65}));y(Ee,-3.4,-0.35,1.4);let ce=new Fe(new Yt(0.34,0.26,0.55,16),h("#8a5a33",0.8,0.02));y(ce,-0.6,-1.9,1.2),[[0,0.75,0],[-0.3,0.5,0.12],[0.3,0.55,-0.1]].forEach(([_,L,X])=>{let ee=new Fe(new Ri(0.42,12,10),h("#2e6b3e",0.85,0));ee.scale.y=1.25,y(ee,-0.6+_,-1.6+L,1.2+X)}),[[-1.9,"#1d4e89",-0.35],[-1.75,"#7c2d12",-0.2]].forEach(([_,L,X],ee)=>{let Se=f(1.15,0.15,0.85,h(L,0.55,0.1));Se.rotation.y=X,y(Se,_,-2.1+ee*0.16,2.5);let He=f(1.17,0.05,0.2,u);He.rotation.y=X,y(He,_,-2.03+ee*0.16,2.5)});let Re=[];[-7.5,7.5].forEach((_)=>{let L=h("#38bdf8",0.08,0.1,0.3);Re.push(L);let X=f(1.1,6.4,0.09,L);X.rotation.y=_<0?0.3:-0.3,y(X,_,1.2,-3.4)});let We=is(p.shell);ar=h(We.hex,0.08,0.18,We.opacity);let oe=[],ve=(_)=>Qo(128,176,(L)=>{L.clearRect(0,0,128,176),L.strokeStyle=_.color,L.lineWidth=7,L.strokeRect(6,6,116,164),L.fillStyle=_.color,L.globalAlpha=0.22,L.fillRect(6,6,116,164),L.globalAlpha=1,L.fillStyle="#f2c94c",L.font="900 68px system-ui,sans-serif",L.textAlign="center",L.fillText(_.letter,64,100),L.font="800 20px system-ui,sans-serif",L.fillText("✝ Pie",64,140);let X=_.name.replace(" Pie","");Dd(L,X,112,700,15),L.fillText(X,64,163)}),Pe=new zt;g.add(Pe);let De=f(6.5,0.12,0.55,u);De.position.set(0,-3.98,4.6),Pe.add(De);let _e=f(3.9,0.12,0.55,u);_e.position.set(0,-3.14,4.12),Pe.add(_e),Xn.forEach((_,L)=>{let X=Boolean(_.spaceSlug),ee=X?Zs.indexOf(_):L,Se=X?-1.4+ee*0.56:-2.8+L*0.56,He=new zt;He.position.set(Se,X?-2.68:-3.52,X?4.12:4.6),He.rotation.y=0.04,Pe.add(He);let je=f(0.42,0.78,0.09,ar);je.userData.cartId=_.id,He.add(je);let Ot=new Fe(new mn(0.42,0.72),new Rt({map:ve(_),transparent:!0,toneMapped:!1}));Ot.position.z=0.055,Ot.userData.cartId=_.id,He.add(Ot);let Qt=f(0.48,0.9,0.34,new Rt({transparent:!0,opacity:0,depthWrite:!1}));Qt.userData.cartId=_.id,He.add(Qt),oe.push(Qt,je,Ot)});let Ke=new zt;Ke.position.set(0,-4.35,1.2),g.add(Ke);let I=new Fe(new Yt(3.4,3.7,0.28,56),h("#141a2a",0.3,0.75));Ke.add(I);let fe=new Fe(new An(3.45,0.07,10,72),new Rt({color:15911244,transparent:!0,opacity:0.9}));fe.rotation.x=Math.PI/2,fe.position.y=0.16,Ke.add(fe);let de=new Fe(new An(2.7,0.05,8,64),new Rt({color:3718648,transparent:!0,opacity:0.55}));de.rotation.x=Math.PI/2,de.position.y=0.17,Ke.add(de);let be=new zt;be.position.set(0,-3.05,3.35),g.add(be);let se=f(1.25,0.22,0.7,h("#141a2a",0.35,0.6));se.position.y=0.1,be.add(se);let Q=f(1.3,0.07,0.74,u);Q.position.y=0.24,be.add(Q);let Te=new Rt({color:15911244,transparent:!0,opacity:0.35}),Xe=new Fe(new An(0.72,0.045,8,48),Te);Xe.rotation.x=Math.PI/2,Xe.position.y=0.3,be.add(Xe);let rt=new zt;be.add(rt);let ft=f(0.72,1.18,0.13,ar);rt.add(ft);let jt=null,hn=-0.75,un=-0.75,ps=(_)=>{if(jt)jt.map?.dispose(),jt.dispose(),jt=null;if(rt.children.filter((L)=>L!==ft).forEach((L)=>rt.remove(L)),hn=_?0.92:-0.75,Te.color.set(_?.color??"#f2c94c"),Te.opacity=_?0.9:0.35,l.color.set(_?.color??"#ffc46b"),_){jt=new Rt({map:ve(_),transparent:!0,toneMapped:!1});let L=new Fe(new mn(0.66,1.1),jt);L.position.z=0.075,rt.add(L);let X=new Fe(new An(0.62,0.03,8,48),new Rt({color:new at(_.color),transparent:!0,opacity:0.85}));X.position.z=0.02,rt.add(X)}x=!0};ha=ps,rt.position.y=un,ps(cn(p.cartLoaded)),un=hn,rt.position.y=un;let fi=new zt;fi.visible=p.zenCalm,g.add(fi);let Cn=(_,L=0,X=0,ee=0)=>(_.position.set(L,X,ee),fi.add(_),_),fs=f(4.9,0.22,2,h("#e8e0c8",0.95,0));Cn(fs,0,-3.18,4.55);let Sa=f(4.9,0.07,0.07,u);Cn(Sa,0,-3.08,5.52);let Oi=new Rt({color:15911244,transparent:!0,opacity:0.55}),Ma=h("#b8a888",0.9,0);[1.55,1.12,0.72].forEach((_,L)=>{let X=new Fe(new An(_,0.032,6,64),L===0?Oi:Ma);X.rotation.x=Math.PI/2,X.scale.set(1.25,0.55,1),Cn(X,-0.95,-3.05+L*0.012,4.55)});let ms=new Fe(new Bs(0.78,36),new ai({color:2785192,roughness:0.15,metalness:0.25,transparent:!0,opacity:0.9}));ms.rotation.x=-Math.PI/2,ms.scale.set(1.25,0.62,1),Cn(ms,1.35,-3.04,4.55);let ur=new Fe(new An(0.78,0.055,6,48),h("#8a94a6",0.9,0));ur.rotation.x=Math.PI/2,ur.scale.set(1.25,0.62,1),Cn(ur,1.35,-3.03,4.55);let ul=h("#8a94a6",0.85,0.02);[[-0.95,4.5,0.3],[0.25,4.95,0.24],[1.95,4.15,0.28],[-2,4.9,0.22]].forEach(([_,L,X])=>{let ee=new Fe(new Ri(X,16,10),ul);ee.scale.y=0.55,Cn(ee,_,-3.06+X*0.4,L)});let pl=h("#3f9d72",0.7,0.02),fl=h("#57b47e",0.85,0),ml=new Yt(0.075,0.095,1,8),gl=new Ri(0.4,10,8);[-1.9,1.9].forEach((_)=>{for(let L=0;L<4;L++){let X=_+(L-1.5)*0.26,ee=7.4+L%3*0.7,Se=0.7+L%2*0.8,He=new Fe(ml,pl);He.scale.y=ee,Cn(He,X,-3.2+ee/2,Se);let je=new Fe(gl,fl);je.scale.set(1.6,0.3,0.55),je.rotation.z=_<0?0.45:-0.45,Cn(je,X+(_<0?-0.3:0.3),-3.2+ee-0.35,Se)}});let b=[];[-2.15,2.15].forEach((_)=>{let L=new zt;L.position.set(_,-3.07,4.45),L.scale.setScalar(0.82),fi.add(L);let X=h("#7c8698",0.9,0.02),ee=f(0.72,0.22,0.72,X);ee.position.y=0.11,L.add(ee);let Se=f(0.3,1.05,0.3,X);Se.position.y=0.74,L.add(Se);let He=new ai({color:16774084,emissive:16761963,emissiveIntensity:1.1,roughness:0.4});b.push(He);let je=f(0.62,0.55,0.62,He);je.position.y=1.55,L.add(je);let Ot=f(0.7,0.1,0.7,X);Ot.position.y=1.28,L.add(Ot);let Qt=new Fe(new Yi(0.72,0.5,4),X);Qt.rotation.y=Math.PI/4,Qt.position.y=2.08,L.add(Qt);let Zn=f(0.09,0.42,0.09,u);Zn.position.y=2.52,L.add(Zn);let At=f(0.3,0.09,0.09,u);At.position.y=2.58,L.add(At)});let k=new Rt({color:15269874,transparent:!0,opacity:0.1,depthWrite:!1});[[-1.4,4.8],[1.4,4.8]].forEach(([_,L])=>{let X=new Fe(new Ri(1.15,14,8),k);X.scale.set(1.5,0.2,0.55),Cn(X,_,-2.78,L)});let B=new fn,z=new Float32Array(1080);for(let _=0;_<360;_++)z[_*3]=_*137%170/10-8.5,z[_*3+1]=_*89%110/10-2.5,z[_*3+2]=-4.6-_%4*0.3;B.setAttribute("position",new _n(z,3));let U=new mo(B,new Ur({color:13625855,size:0.045,transparent:!0,opacity:0.9}));g.add(U);let ae=(_)=>{fi.visible=_,Pe.visible=!_,a.forEach((L)=>L.color.setScalar(_?0.48:1)),Le.visible=!_,U.visible=!_,r.intensity=_?1.05:1.7,o.intensity=_?1.7:3.2,x=!0};Bd=ae,ae(p.zenCalm),rl=()=>{x=!0},mf=(_)=>{U.visible=_&&!p.zenCalm,x=!0},U.visible=p.starfield&&!p.zenCalm;let pe=0,Ae=0,ge=0,Ue=!1,Be=-1,Ne=0,tt=0,pt=0,Tt=0,yt=0,mt=0;fa=(_,L,X)=>{if(X!==0){ge=X,x=!0;return}pe=Ho(pe+_*(p.gestureMode==="pro"?0.008:0.006),-0.65,0.65),Ae=Ho(Ae+L*0.003,-0.16,0.2),x=!0},e.addEventListener("pointerdown",(_)=>{if(Ue)return;Ue=!0,Be=_.pointerId,Ne=pt=_.clientX,tt=Tt=_.clientY,yt=performance.now(),mt=0;try{e.setPointerCapture(_.pointerId)}catch{}}),e.addEventListener("pointermove",(_)=>{if(!Ue||_.pointerId!==Be||ds)return;let L=performance.now(),X=Math.max(1,L-yt);if(mt=(_.clientX-Ne)/X,yt=L,p.gestures.roomFlick){if(fa?.(_.clientX-Ne,_.clientY-tt,0),Math.abs(_.clientX-pt)>18)ut("\uD83E\uDDED Looking around the space")}Ne=_.clientX,tt=_.clientY}),e.addEventListener("pointerup",(_)=>{if(_.pointerId!==Be)return;if(Ue=!1,Be=-1,Math.hypot(_.clientX-pt,_.clientY-Tt)<=14){if(!p.gestures.tapCart3d||p.zenCalm||!Pe.visible)return;let ee=new ot(_.clientX/window.innerWidth*2-1,-(_.clientY/window.innerHeight)*2+1),Se=new bo;Se.setFromCamera(ee,s);let je=Se.intersectObjects(oe,!1)[0]?.object.userData.cartId;if(je)li(je);return}let X=performance.now()-yt>80?0:md(mt*16,16,p.gestures.roomFlick);if(X!==0)ge=X,x=!0}),e.addEventListener("pointercancel",()=>{Ue=!1,Be=-1,ge=0}),t.domElement.addEventListener("webglcontextlost",(_)=>{_.preventDefault(),le("3D room paused to protect memory — Pie OS on the screens still works.")}),t.domElement.addEventListener("webglcontextrestored",()=>{x=!0,le("3D room back — office one side, giant cinema the other.")});let ke=1,wt=()=>{t.setSize(window.innerWidth,window.innerHeight),s.aspect=window.innerWidth/window.innerHeight,s.fov=s.aspect<0.8?57:s.aspect<1.1?47:38,ke=s.aspect<0.8?1.32:s.aspect<1.1?1.14:1,s.updateProjectionMatrix(),x=!0};wt(),window.addEventListener("resize",wt);let ct=window.matchMedia("(prefers-reduced-motion: reduce)"),Dt=ct.matches;ct.addEventListener?.("change",(_)=>{Dt=_.matches,x=!0});let Yn=performance.now(),$t=0,Rn=11.5,St=(_)=>{if(!t.xr.isPresenting)requestAnimationFrame(St);let L=Math.min(0.05,(_-Yn)/1000);if(Yn=_,document.hidden)return;if(!Ue&&ge!==0){if(pe=Ho(pe+ge*L*60,-0.65,0.65),ge*=Dt?0:0.82,Math.abs(ge)<0.0004)ge=0;x=!0}if(Math.abs(aa-Ni)>0.001)Ni+=(aa-Ni)*Math.min(1,L*(Dt?12:2.6)),x=!0;else if(Ni!==aa)Ni=aa,x=!0;let X=(bn==="desk"||bn==="walls"||bn==="zen"?13.5:bn==="screen"?9.5:bn==="office"||bn==="cinema"?12.2:11.5)*ke;if(Math.abs(X-Rn)>0.01)Rn+=(X-Rn)*Math.min(1,L*(Dt?12:2.6)),x=!0;else Rn=X;let ee=it.dataset.layout==="fill"&&hi>=0.99&&(bn==="home"||bn==="screen");if(p.zenCalm&&!ee){let He=xp(_,Dt);if(Oi.opacity=0.32+He*0.42,b.forEach((je)=>{je.emissiveIntensity=0.75+He*0.85}),l.intensity=13+He*8,!Dt&&_-$t>66)$t=_,x=!0}else if(l.intensity!==18)l.intensity=18,x=!0;if(Math.abs(hn-un)>0.005)un+=(hn-un)*Math.min(1,L*(Dt?14:5)),rt.position.y=un,x=!0;if(p.cartLoaded&&!Dt&&!p.zenCalm&&!ee){if(rt.rotation.y=Math.sin(_/900)*0.16,Te.opacity=0.72+Math.sin(_/500)*0.2,_-$t>66)$t=_,x=!0}if(t.xr.isPresenting){if(!Dt)m.rotation.y=Math.sin(_/2400)*0.08;t.render(i,s);return}let Se=pe+Ni;if(s.position.set(Math.sin(Se)*Rn,0.6+Ae*8,Math.cos(Se)*Rn),s.lookAt(0,0.4,0),!x&&ge===0)return;x=!1,t.render(i,s)};requestAnimationFrame(St),t.setAnimationLoop((_)=>{if(t.xr.isPresenting)St(_)});let pn="";window.setInterval(()=>{let _=getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();if(_===pn)return;pn=_,Re.forEach((L)=>L.color.set(_||"#38bdf8")),x=!0},600)}catch{yf=!0,le("3D room could not start on this device — Pie OS on the screens still works.")}eh(p.glass);hl(p.shell);hr();ba(p.screenSize,!1);nh(p.idleStyle,!1);Df("front");_a("north",p.wallNorth,!1);_a("entry",p.wallEntry,!1);ui(p.zenCalm,!1);Ht(p.deviceYaw,p.devicePitch,!1);ll();ga();di();Ui();document.body.dataset.officeStyle=p.officeStyle;Qd(!1);dl(!1);dn=p.deviceScale;pi();Ge(p.lastApp);qd.textContent=(lr[p.lastApp]??lr.home)[0];Yd.textContent=(lr[p.lastApp]??lr.home)[1];if(p.cartLoaded)li(p.cartLoaded,!1);Jt(p.zenCalm&&p.lookView==="home"?"zen":p.lookView);en(p.hingeDeg,!1);le(Js(p.hingeDeg)==="closed"?"Pie Duo closed — translucent shell, Pie OS rests inside. Open any time.":p.zenCalm?"\uD83C\uDF3F Zen Calm — quiet garden around Pie Duo. Be a light. Be saved.":"Pie Duo v1.3 \uD83C\uDF0D Cohen Laban Universe native inside Pie Duo — persistent mode, fullscreen, orientations, upgraded office. Be a light. Be saved."+(p.fullscreenPref&&!document.fullscreenElement?" Fullscreen preference kept — tap ⛶ Full to enter (browser needs a tap).":"")+(yf?" 3D room paused on this device — Pie OS on the screens still works.":""));
