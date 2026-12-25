var Hh="180";var Gh=0,gl=1,Wh=2;var yl=1,Vh=2,Un=3,ms=0,yn=1,cn=2,hi=0,rr=1,_l=2,vl=3,xl=4,Xh=5,gs=100,$h=101,qh=102,Yh=103,Zh=104,Jh=200,Kh=201,Qh=202,jh=203,ed=204,td=205,nd=206,id=207,sd=208,rd=209,ad=210,od=211,ld=212,cd=213,hd=214,Ra=0,Pa=1,Ia=2,ar=3,La=4,Da=5,Na=6,Ua=7,dd=0,ud=1,fd=2,Yn=0,pd=1,md=2,gd=3,Fa=4,yd=5,_d=6,vd=7;var ys=301,Li=302,_s=303,ka=304,or=306,xd=1000,bd=1001,Sd=1002,vs=1003,Md=1004;var lr=1005;var Di=1006,Oa=1007;var xs=1008;var di=1009,wd=1010,Ed=1011,cr=1012,bl=1013,bs=1014,ui=1015,hr=1016,Sl=1017,Ml=1018,Ss=1020,Td=35902,Ad=35899,Cd=1021,Rd=1022,Fn=1023,Ba=1026,dr=1027,Pd=1028,wl=1029,Id=1030,El=1031;var Tl=1033,za=33776,Ha=33777,Ga=33778,Wa=33779,Al=35840,Cl=35841,Rl=35842,Pl=35843,Il=36196,Ll=37492,Dl=37496,Nl=37808,Ul=37809,Fl=37810,kl=37811,Ol=37812,Bl=37813,zl=37814,Hl=37815,Gl=37816,Wl=37817,Vl=37818,Xl=37819,$l=37820,ql=37821,Yl=36492,Zl=36494,Jl=36495,Kl=36283,Ql=36284,jl=36285,ec=36286;var Ld=3201;var Dd=0,Nd=1,Ni="",fi="srgb",ur="srgb-linear",tc="linear",Et="srgb";var Ud=512,Fd=513,kd=514,nc=515,Od=516,Bd=517,zd=518,Hd=519;var ic="300 es",sc=2000;class pi{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wo=Math.PI/180,Ca=180/Math.PI;function fr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Jt[e&255]+Jt[e>>8&255]+Jt[e>>16&255]+Jt[e>>24&255]+"-"+Jt[t&255]+Jt[t>>8&255]+"-"+Jt[t>>16&15|64]+Jt[t>>24&255]+"-"+Jt[n&63|128]+Jt[n>>8&255]+"-"+Jt[n>>16&255]+Jt[n>>24&255]+Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]).toLowerCase()}function ot(e,t,n){return Math.max(t,Math.min(n,e))}function kf(e,t){return(e%t+t)%t}function Vo(e,t,n){return(1-n)*e+n*t}function Qs(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error("Invalid component type.")}}function on(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error("Invalid component type.")}}class st{constructor(e=0,t=0){st.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class mi{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],d=n[i+3],h=s[r+0],f=s[r+1],m=s[r+2],b=s[r+3];if(a===0){e[t+0]=o,e[t+1]=l,e[t+2]=c,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=f,e[t+2]=m,e[t+3]=b;return}if(d!==b||o!==h||l!==f||c!==m){let _=1-a,u=o*h+l*f+c*m+d*b,p=u>=0?1:-1,P=1-u*u;if(P>Number.EPSILON){let T=Math.sqrt(P),N=Math.atan2(T,u*p);_=Math.sin(_*N)/T,a=Math.sin(a*N)/T}let S=a*p;if(o=o*_+h*S,l=l*_+f*S,c=c*_+m*S,d=d*_+b*S,_===1-a){let T=1/Math.sqrt(o*o+l*l+c*c+d*d);o*=T,l*=T,c*=T,d*=T}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],d=s[r],h=s[r+1],f=s[r+2],m=s[r+3];return e[t]=a*m+c*d+o*f-l*h,e[t+1]=o*m+c*h+l*d-a*f,e[t+2]=l*m+c*f+a*h-o*d,e[t+3]=c*m-a*d-o*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),d=a(s/2),h=o(n/2),f=o(i/2),m=o(s/2);switch(r){case"XYZ":this._x=h*c*d+l*f*m,this._y=l*f*d-h*c*m,this._z=l*c*m+h*f*d,this._w=l*c*d-h*f*m;break;case"YXZ":this._x=h*c*d+l*f*m,this._y=l*f*d-h*c*m,this._z=l*c*m-h*f*d,this._w=l*c*d+h*f*m;break;case"ZXY":this._x=h*c*d-l*f*m,this._y=l*f*d+h*c*m,this._z=l*c*m+h*f*d,this._w=l*c*d-h*f*m;break;case"ZYX":this._x=h*c*d-l*f*m,this._y=l*f*d+h*c*m,this._z=l*c*m-h*f*d,this._w=l*c*d+h*f*m;break;case"YZX":this._x=h*c*d+l*f*m,this._y=l*f*d+h*c*m,this._z=l*c*m-h*f*d,this._w=l*c*d-h*f*m;break;case"XZY":this._x=h*c*d-l*f*m,this._y=l*f*d-h*c*m,this._z=l*c*m+h*f*d,this._w=l*c*d+h*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],d=t[10],h=n+a+d;if(h>0){let f=0.5/Math.sqrt(h+1);this._w=0.25/f,this._x=(c-o)*f,this._y=(s-l)*f,this._z=(r-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(c-o)/f,this._x=0.25*f,this._y=(i+r)/f,this._z=(s+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(s-l)/f,this._x=(i+r)/f,this._y=0.25*f,this._z=(o+c)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(r-i)/f,this._x=(s+l)/f,this._y=(o+c)/f,this._z=0.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,r=this._w,a=r*e._w+n*e._x+i*e._y+s*e._z;if(a<0)this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a;else this.copy(e);if(a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let o=1-a*a;if(o<=Number.EPSILON){let f=1-t;return this._w=f*r+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let l=Math.sqrt(o),c=Math.atan2(l,a),d=Math.sin((1-t)*c)/l,h=Math.sin(t*c)/l;return this._w=r*d+this._w*h,this._x=n*d+this._x*h,this._y=i*d+this._y*h,this._z=s*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(e=0,t=0,n=0){k.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),d=2*(s*n-r*t);return this.x=t+o*l+r*d-a*c,this.y=n+o*c+a*l-s*d,this.z=i+o*d+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xo.copy(this).projectOnVector(e),this.sub(Xo)}reflect(e){return this.sub(Xo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Xo=new k,yh=new mi;class Je{constructor(e,t,n,i,s,r,a,o,l){if(Je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],d=n[7],h=n[2],f=n[5],m=n[8],b=i[0],_=i[3],u=i[6],p=i[1],P=i[4],S=i[7],T=i[2],N=i[5],C=i[8];return s[0]=r*b+a*p+o*T,s[3]=r*_+a*P+o*N,s[6]=r*u+a*S+o*C,s[1]=l*b+c*p+d*T,s[4]=l*_+c*P+d*N,s[7]=l*u+c*S+d*C,s[2]=h*b+f*p+m*T,s[5]=h*_+f*P+m*N,s[8]=h*u+f*S+m*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],d=c*r-a*l,h=a*o-c*s,f=l*s-r*o,m=t*d+n*h+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/m;return e[0]=d*b,e[1]=(i*l-c*n)*b,e[2]=(a*n-i*r)*b,e[3]=h*b,e[4]=(c*t-i*o)*b,e[5]=(i*s-a*t)*b,e[6]=f*b,e[7]=(n*o-l*t)*b,e[8]=(r*t-n*s)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply($o.makeScale(e,t)),this}rotate(e){return this.premultiply($o.makeRotation(-e)),this}translate(e,t){return this.premultiply($o.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var $o=new Je;function rc(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function sr(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Gd(){let e=sr("canvas");return e.style.display="block",e}var _h={};function ps(e){if(e in _h)return;_h[e]=!0,console.warn(e)}function Wd(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var vh=new Je().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),xh=new Je().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function Of(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=qn(s.r),s.g=qn(s.g),s.b=qn(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ps("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ps("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(s,r)}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:vh,fromXYZ:xh,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:vh,fromXYZ:xh,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var lt=Of();function qn(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function fs(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var ts;class ac{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(ts===void 0)ts=sr("canvas");ts.width=e.width,ts.height=e.height;let i=ts.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=ts}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=qn(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(qn(t[n]/255)*255);else t[n]=qn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var Bf=0;class pr{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=fr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(t instanceof VideoFrame)e.set(t.displayHeight,t.displayWidth,0);else if(t!==null)e.set(t.width,t.height,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(qo(i[r].image));else s.push(qo(i[r]))}else s=qo(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function qo(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return ac.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var zf=0,Yo=new k;class jt extends pi{constructor(e=jt.DEFAULT_IMAGE,t=jt.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=jt.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=fr(),this.name="",this.source=new pr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0}get width(){return this.source.getSize(Yo).x}get height(){return this.source.getSize(Yo).y}get depth(){return this.source.getSize(Yo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=300;jt.DEFAULT_ANISOTROPY=1;class _t{constructor(e=0,t=0,n=0,i=1){_t.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);if(t<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/t,this.y=e.y/t,this.z=e.z/t;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],c=o[4],d=o[8],h=o[1],f=o[5],m=o[9],b=o[2],_=o[6],u=o[10];if(Math.abs(c-h)<0.01&&Math.abs(d-b)<0.01&&Math.abs(m-_)<0.01){if(Math.abs(c+h)<0.1&&Math.abs(d+b)<0.1&&Math.abs(m+_)<0.1&&Math.abs(l+f+u-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let P=(l+1)/2,S=(f+1)/2,T=(u+1)/2,N=(c+h)/4,C=(d+b)/4,D=(m+_)/4;if(P>S&&P>T)if(P<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(P),i=N/n,s=C/n;else if(S>T)if(S<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(S),n=N/i,s=D/i;else if(T<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(T),n=C/s,i=D/s;return this.set(n,i,s,t),this}let p=Math.sqrt((_-m)*(_-m)+(d-b)*(d-b)+(h-c)*(h-c));if(Math.abs(p)<0.001)p=1;return this.x=(_-m)/p,this.y=(d-b)/p,this.z=(h-c)/p,this.w=Math.acos((l+f+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class oc extends pi{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new jt(i);this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(e!==null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new pr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null)this.depthTexture=e.depthTexture.clone();return this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zn extends oc{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class Va extends jt{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class lc extends jt{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ui{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=An.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,An);else An.fromBufferAttribute(s,r);An.applyMatrix4(e.matrixWorld),this.expandByPoint(An)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();la.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();la.copy(n.boundingBox)}la.applyMatrix4(e.matrixWorld),this.union(la)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(js),ca.subVectors(this.max,js),ns.subVectors(e.a,js),is.subVectors(e.b,js),ss.subVectors(e.c,js),si.subVectors(is,ns),ri.subVectors(ss,is),Ci.subVectors(ns,ss);let t=[0,-si.z,si.y,0,-ri.z,ri.y,0,-Ci.z,Ci.y,si.z,0,-si.x,ri.z,0,-ri.x,Ci.z,0,-Ci.x,-si.y,si.x,0,-ri.y,ri.x,0,-Ci.y,Ci.x,0];if(!Zo(t,ns,is,ss,ca))return!1;if(t=[1,0,0,0,1,0,0,0,1],!Zo(t,ns,is,ss,ca))return!1;return ha.crossVectors(si,ri),t=[ha.x,ha.y,ha.z],Zo(t,ns,is,ss,ca)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(An).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hn),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Hn=[new k,new k,new k,new k,new k,new k,new k,new k],An=new k,la=new Ui,ns=new k,is=new k,ss=new k,si=new k,ri=new k,Ci=new k,js=new k,ca=new k,ha=new k,Ri=new k;function Zo(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){Ri.fromArray(e,r);let o=s.x*Math.abs(Ri.x)+s.y*Math.abs(Ri.y)+s.z*Math.abs(Ri.z),l=t.dot(Ri),c=n.dot(Ri),d=i.dot(Ri);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var Hf=new Ui,er=new k,Jo=new k;class Ms{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Hf.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;er.subVectors(e,this.center);let t=er.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(er,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else Jo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(er.copy(e.center).add(Jo)),this.expandByPoint(er.copy(e.center).sub(Jo));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Gn=new k,Ko=new k,da=new k,ai=new k,Qo=new k,ua=new k,jo=new k;class mr{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gn.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return Gn.copy(this.origin).addScaledVector(this.direction,t),Gn.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Ko.copy(e).add(t).multiplyScalar(0.5),da.copy(t).sub(e).normalize(),ai.copy(this.origin).sub(Ko);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(da),a=ai.dot(this.direction),o=-ai.dot(da),l=ai.lengthSq(),c=Math.abs(1-r*r),d,h,f,m;if(c>0)if(d=r*o-a,h=r*a-o,m=s*c,d>=0)if(h>=-m)if(h<=m){let b=1/c;d*=b,h*=b,f=d*(d+r*h+2*a)+h*(r*d+h+2*o)+l}else h=s,d=Math.max(0,-(r*h+a)),f=-d*d+h*(h+2*o)+l;else h=-s,d=Math.max(0,-(r*h+a)),f=-d*d+h*(h+2*o)+l;else if(h<=-m)d=Math.max(0,-(-r*s+a)),h=d>0?-s:Math.min(Math.max(-s,-o),s),f=-d*d+h*(h+2*o)+l;else if(h<=m)d=0,h=Math.min(Math.max(-s,-o),s),f=h*(h+2*o)+l;else d=Math.max(0,-(r*s+a)),h=d>0?s:Math.min(Math.max(-s,-o),s),f=-d*d+h*(h+2*o)+l;else h=r>0?-s:s,d=Math.max(0,-(r*h+a)),f=-d*d+h*(h+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,d);if(i)i.copy(Ko).addScaledVector(da,h);return f}intersectSphere(e,t){Gn.subVectors(e.center,this.origin);let n=Gn.dot(this.direction),i=Gn.dot(Gn)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,h=this.origin;if(l>=0)n=(e.min.x-h.x)*l,i=(e.max.x-h.x)*l;else n=(e.max.x-h.x)*l,i=(e.min.x-h.x)*l;if(c>=0)s=(e.min.y-h.y)*c,r=(e.max.y-h.y)*c;else s=(e.max.y-h.y)*c,r=(e.min.y-h.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(d>=0)a=(e.min.z-h.z)*d,o=(e.max.z-h.z)*d;else a=(e.max.z-h.z)*d,o=(e.min.z-h.z)*d;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Gn)!==null}intersectTriangle(e,t,n,i,s){Qo.subVectors(t,e),ua.subVectors(n,e),jo.crossVectors(Qo,ua);let r=this.direction.dot(jo),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;ai.subVectors(this.origin,e);let o=a*this.direction.dot(ua.crossVectors(ai,ua));if(o<0)return null;let l=a*this.direction.dot(Qo.cross(ai));if(l<0)return null;if(o+l>r)return null;let c=-a*ai.dot(jo);if(c<0)return null;return this.at(c/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class At{constructor(e,t,n,i,s,r,a,o,l,c,d,h,f,m,b,_){if(At.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,d,h,f,m,b,_)}set(e,t,n,i,s,r,a,o,l,c,d,h,f,m,b,_){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=i,u[1]=s,u[5]=r,u[9]=a,u[13]=o,u[2]=l,u[6]=c,u[10]=d,u[14]=h,u[3]=f,u[7]=m,u[11]=b,u[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new At().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/rs.setFromMatrixColumn(e,0).length(),s=1/rs.setFromMatrixColumn(e,1).length(),r=1/rs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=r*c,f=r*d,m=a*c,b=a*d;t[0]=o*c,t[4]=-o*d,t[8]=l,t[1]=f+m*l,t[5]=h-b*l,t[9]=-a*o,t[2]=b-h*l,t[6]=m+f*l,t[10]=r*o}else if(e.order==="YXZ"){let h=o*c,f=o*d,m=l*c,b=l*d;t[0]=h+b*a,t[4]=m*a-f,t[8]=r*l,t[1]=r*d,t[5]=r*c,t[9]=-a,t[2]=f*a-m,t[6]=b+h*a,t[10]=r*o}else if(e.order==="ZXY"){let h=o*c,f=o*d,m=l*c,b=l*d;t[0]=h-b*a,t[4]=-r*d,t[8]=m+f*a,t[1]=f+m*a,t[5]=r*c,t[9]=b-h*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let h=r*c,f=r*d,m=a*c,b=a*d;t[0]=o*c,t[4]=m*l-f,t[8]=h*l+b,t[1]=o*d,t[5]=b*l+h,t[9]=f*l-m,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let h=r*o,f=r*l,m=a*o,b=a*l;t[0]=o*c,t[4]=b-h*d,t[8]=m*d+f,t[1]=d,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=f*d+m,t[10]=h-b*d}else if(e.order==="XZY"){let h=r*o,f=r*l,m=a*o,b=a*l;t[0]=o*c,t[4]=-d,t[8]=l*c,t[1]=h*d+b,t[5]=r*c,t[9]=f*d-m,t[2]=m*d-f,t[6]=a*c,t[10]=b*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gf,e,Wf)}lookAt(e,t,n){let i=this.elements;if(mn.subVectors(e,t),mn.lengthSq()===0)mn.z=1;if(mn.normalize(),oi.crossVectors(n,mn),oi.lengthSq()===0){if(Math.abs(n.z)===1)mn.x+=0.0001;else mn.z+=0.0001;mn.normalize(),oi.crossVectors(n,mn)}return oi.normalize(),fa.crossVectors(mn,oi),i[0]=oi.x,i[4]=fa.x,i[8]=mn.x,i[1]=oi.y,i[5]=fa.y,i[9]=mn.y,i[2]=oi.z,i[6]=fa.z,i[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],d=n[5],h=n[9],f=n[13],m=n[2],b=n[6],_=n[10],u=n[14],p=n[3],P=n[7],S=n[11],T=n[15],N=i[0],C=i[4],D=i[8],G=i[12],w=i[1],M=i[5],R=i[9],W=i[13],H=i[2],V=i[6],te=i[10],Z=i[14],ae=i[3],X=i[7],fe=i[11],ve=i[15];return s[0]=r*N+a*w+o*H+l*ae,s[4]=r*C+a*M+o*V+l*X,s[8]=r*D+a*R+o*te+l*fe,s[12]=r*G+a*W+o*Z+l*ve,s[1]=c*N+d*w+h*H+f*ae,s[5]=c*C+d*M+h*V+f*X,s[9]=c*D+d*R+h*te+f*fe,s[13]=c*G+d*W+h*Z+f*ve,s[2]=m*N+b*w+_*H+u*ae,s[6]=m*C+b*M+_*V+u*X,s[10]=m*D+b*R+_*te+u*fe,s[14]=m*G+b*W+_*Z+u*ve,s[3]=p*N+P*w+S*H+T*ae,s[7]=p*C+P*M+S*V+T*X,s[11]=p*D+P*R+S*te+T*fe,s[15]=p*G+P*W+S*Z+T*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],d=e[6],h=e[10],f=e[14],m=e[3],b=e[7],_=e[11],u=e[15];return m*(+s*o*d-i*l*d-s*a*h+n*l*h+i*a*f-n*o*f)+b*(+t*o*f-t*l*h+s*r*h-i*r*f+i*l*c-s*o*c)+_*(+t*l*d-t*a*f-s*r*d+n*r*f+s*a*c-n*l*c)+u*(-i*a*c-t*o*d+t*a*h+i*r*d-n*r*h+n*o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],d=e[9],h=e[10],f=e[11],m=e[12],b=e[13],_=e[14],u=e[15],p=d*_*l-b*h*l+b*o*f-a*_*f-d*o*u+a*h*u,P=m*h*l-c*_*l-m*o*f+r*_*f+c*o*u-r*h*u,S=c*b*l-m*d*l+m*a*f-r*b*f-c*a*u+r*d*u,T=m*d*o-c*b*o-m*a*h+r*b*h+c*a*_-r*d*_,N=t*p+n*P+i*S+s*T;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/N;return e[0]=p*C,e[1]=(b*h*s-d*_*s-b*i*f+n*_*f+d*i*u-n*h*u)*C,e[2]=(a*_*s-b*o*s+b*i*l-n*_*l-a*i*u+n*o*u)*C,e[3]=(d*o*s-a*h*s-d*i*l+n*h*l+a*i*f-n*o*f)*C,e[4]=P*C,e[5]=(c*_*s-m*h*s+m*i*f-t*_*f-c*i*u+t*h*u)*C,e[6]=(m*o*s-r*_*s-m*i*l+t*_*l+r*i*u-t*o*u)*C,e[7]=(r*h*s-c*o*s+c*i*l-t*h*l-r*i*f+t*o*f)*C,e[8]=S*C,e[9]=(m*d*s-c*b*s-m*n*f+t*b*f+c*n*u-t*d*u)*C,e[10]=(r*b*s-m*a*s+m*n*l-t*b*l-r*n*u+t*a*u)*C,e[11]=(c*a*s-r*d*s-c*n*l+t*d*l+r*n*f-t*a*f)*C,e[12]=T*C,e[13]=(c*b*i-m*d*i+m*n*h-t*b*h-c*n*_+t*d*_)*C,e[14]=(m*a*i-r*b*i-m*n*o+t*b*o+r*n*_-t*a*_)*C,e[15]=(r*d*i-c*a*i+c*n*o-t*d*o-r*n*h+t*a*h)*C,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,d=a+a,h=s*l,f=s*c,m=s*d,b=r*c,_=r*d,u=a*d,p=o*l,P=o*c,S=o*d,{x:T,y:N,z:C}=n;return i[0]=(1-(b+u))*T,i[1]=(f+S)*T,i[2]=(m-P)*T,i[3]=0,i[4]=(f-S)*N,i[5]=(1-(h+u))*N,i[6]=(_+p)*N,i[7]=0,i[8]=(m+P)*C,i[9]=(_-p)*C,i[10]=(1-(h+b))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=rs.set(i[0],i[1],i[2]).length(),r=rs.set(i[4],i[5],i[6]).length(),a=rs.set(i[8],i[9],i[10]).length();if(this.determinant()<0)s=-s;e.x=i[12],e.y=i[13],e.z=i[14],Cn.copy(this);let l=1/s,c=1/r,d=1/a;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=c,Cn.elements[5]*=c,Cn.elements[6]*=c,Cn.elements[8]*=d,Cn.elements[9]*=d,Cn.elements[10]*=d,t.setFromRotationMatrix(Cn),n.x=s,n.y=r,n.z=a,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(t-e),d=2*s/(n-i),h=(t+e)/(t-e),f=(n+i)/(n-i),m,b;if(o)m=s/(r-s),b=r*s/(r-s);else if(a===2000)m=-(r+s)/(r-s),b=-2*r*s/(r-s);else if(a===2001)m=-r/(r-s),b=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(t-e),d=2/(n-i),h=-(t+e)/(t-e),f=-(n+i)/(n-i),m,b;if(o)m=1/(r-s),b=r/(r-s);else if(a===2000)m=-2/(r-s),b=-(r+s)/(r-s);else if(a===2001)m=-1/(r-s),b=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var rs=new k,Cn=new At,Gf=new k(0,0,0),Wf=new k(1,1,1),oi=new k,fa=new k,mn=new k,bh=new At,Sh=new mi;class Pn{constructor(e=0,t=0,n=0,i=Pn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],d=i[2],h=i[6],f=i[10];switch(t){case"XYZ":if(this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,f),this._z=Math.atan2(-r,s);else this._x=Math.atan2(h,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-ot(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,f),this._z=Math.atan2(o,l);else this._y=Math.atan2(-d,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(ot(h,-1,1)),Math.abs(h)<0.9999999)this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-ot(d,-1,1)),Math.abs(d)<0.9999999)this._x=Math.atan2(h,f),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(ot(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-d,s);else this._x=0,this._y=Math.atan2(a,f);break;case"XZY":if(this._z=Math.asin(-ot(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(h,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,f),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return bh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sh.setFromEuler(this),this.setFromQuaternion(Sh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pn.DEFAULT_ORDER="XYZ";class gr{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Vf=0,Mh=new k,as=new mi,Wn=new At,pa=new k,tr=new k,Xf=new k,$f=new mi,wh=new k(1,0,0),Eh=new k(0,1,0),Th=new k(0,0,1),Ah={type:"added"},qf={type:"removed"},os={type:"childadded",child:null},el={type:"childremoved",child:null};class Wt extends pi{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Wt.DEFAULT_UP.clone();let e=new k,t=new Pn,n=new mi,i=new k(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new At},normalMatrix:{value:new Je}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=Wt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.multiply(as),this}rotateOnWorldAxis(e,t){return as.setFromAxisAngle(e,t),this.quaternion.premultiply(as),this}rotateX(e){return this.rotateOnAxis(wh,e)}rotateY(e){return this.rotateOnAxis(Eh,e)}rotateZ(e){return this.rotateOnAxis(Th,e)}translateOnAxis(e,t){return Mh.copy(e).applyQuaternion(this.quaternion),this.position.add(Mh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wh,e)}translateY(e){return this.translateOnAxis(Eh,e)}translateZ(e){return this.translateOnAxis(Th,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)pa.copy(e);else pa.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Wn.lookAt(tr,pa,this.up);else Wn.lookAt(pa,tr,this.up);if(this.quaternion.setFromRotationMatrix(Wn),i)Wn.extractRotation(i.matrixWorld),as.setFromRotationMatrix(Wn),this.quaternion.premultiply(as.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ah),os.child=e,this.dispatchEvent(os),os.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(qf),el.child=e,this.dispatchEvent(el),el.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Wn.multiply(e.parent.matrixWorld);return e.applyMatrix4(Wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ah),os.child=e,this.dispatchEvent(os),os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,e,Xf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,$f,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null)n.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(t===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,this.name!=="")i.name=this.name;if(this.castShadow===!0)i.castShadow=!0;if(this.receiveShadow===!0)i.receiveShadow=!0;if(this.visible===!1)i.visible=!1;if(this.frustumCulled===!1)i.frustumCulled=!1;if(this.renderOrder!==0)i.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1)i.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let d=o[l];s(e.shapes,d)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),d=r(e.shapes),h=r(e.skeletons),f=r(e.animations),m=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(d.length>0)n.shapes=d;if(h.length>0)n.skeletons=h;if(f.length>0)n.animations=f;if(m.length>0)n.nodes=m}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}}Wt.DEFAULT_UP=new k(0,1,0);Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new k,Vn=new k,tl=new k,Xn=new k,ls=new k,cs=new k,Ch=new k,nl=new k,il=new k,sl=new k,rl=new _t,al=new _t,ol=new _t;class bn{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Rn.subVectors(e,t),i.cross(Rn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Rn.subVectors(i,t),Vn.subVectors(n,t),tl.subVectors(e,t);let r=Rn.dot(Rn),a=Rn.dot(Vn),o=Rn.dot(tl),l=Vn.dot(Vn),c=Vn.dot(tl),d=r*l-a*a;if(d===0)return s.set(0,0,0),null;let h=1/d,f=(l*o-a*c)*h,m=(r*c-a*o)*h;return s.set(1-f-m,m,f)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Xn)===null)return!1;return Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,Xn)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Xn.x),o.addScaledVector(r,Xn.y),o.addScaledVector(a,Xn.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return rl.setScalar(0),al.setScalar(0),ol.setScalar(0),rl.fromBufferAttribute(e,t),al.fromBufferAttribute(e,n),ol.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(rl,s.x),r.addScaledVector(al,s.y),r.addScaledVector(ol,s.z),r}static isFrontFacing(e,t,n,i){return Rn.subVectors(n,t),Vn.subVectors(e,t),Rn.cross(Vn).dot(i)<0?!0:!1}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),Rn.cross(Vn).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return bn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return bn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;ls.subVectors(i,n),cs.subVectors(s,n),nl.subVectors(e,n);let o=ls.dot(nl),l=cs.dot(nl);if(o<=0&&l<=0)return t.copy(n);il.subVectors(e,i);let c=ls.dot(il),d=cs.dot(il);if(c>=0&&d<=c)return t.copy(i);let h=o*d-c*l;if(h<=0&&o>=0&&c<=0)return r=o/(o-c),t.copy(n).addScaledVector(ls,r);sl.subVectors(e,s);let f=ls.dot(sl),m=cs.dot(sl);if(m>=0&&f<=m)return t.copy(s);let b=f*l-o*m;if(b<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(cs,a);let _=c*m-f*d;if(_<=0&&d-c>=0&&f-m>=0)return Ch.subVectors(s,i),a=(d-c)/(d-c+(f-m)),t.copy(i).addScaledVector(Ch,a);let u=1/(_+b+h);return r=b*u,a=h*u,t.copy(n).addScaledVector(ls,r).addScaledVector(cs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}var Vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},ma={h:0,s:0,l:0};function ll(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class nt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=lt.workingColorSpace){if(e=kf(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=ll(r,s,e+0.3333333333333333),this.g=ll(r,s,e),this.b=ll(r,s,e-0.3333333333333333)}return lt.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Vd[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else console.warn("THREE.Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qn(e.r),this.g=qn(e.g),this.b=qn(e.b),this}copyLinearToSRGB(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return lt.workingToColorSpace(Kt.copy(this),e),Math.round(ot(Kt.r*255,0,255))*65536+Math.round(ot(Kt.g*255,0,255))*256+Math.round(ot(Kt.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(Kt.copy(this),t);let{r:n,g:i,b:s}=Kt,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let d=r-a;switch(l=c<=0.5?d/(r+a):d/(2-r-a),r){case n:o=(i-s)/d+(i<s?6:0);break;case i:o=(s-n)/d+2;break;case s:o=(n-i)/d+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e="srgb"){lt.workingToColorSpace(Kt.copy(this),e);let{r:t,g:n,b:i}=Kt;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(li),this.setHSL(li.h+e,li.s+t,li.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(li),e.getHSL(ma);let n=Vo(li.h,ma.h,t),i=Vo(li.s,ma.s,t),s=Vo(li.l,ma.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Kt=new nt;nt.NAMES=Vd;var Yf=0;class gi extends pi{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=fr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!=="")n.name=this.name;if(this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)n.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.shadowSide!==null)n.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)n.blending=this.blending;if(this.side!==0)n.side=this.side;if(this.vertexColors===!0)n.vertexColors=!0;if(this.opacity<1)n.opacity=this.opacity;if(this.transparent===!0)n.transparent=!0;if(this.blendSrc!==204)n.blendSrc=this.blendSrc;if(this.blendDst!==205)n.blendDst=this.blendDst;if(this.blendEquation!==100)n.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)n.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)n.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)n.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)n.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)n.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)n.depthFunc=this.depthFunc;if(this.depthTest===!1)n.depthTest=this.depthTest;if(this.depthWrite===!1)n.depthWrite=this.depthWrite;if(this.colorWrite===!1)n.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)n.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)n.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)n.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)n.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)n.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)n.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)n.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)n.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)n.rotation=this.rotation;if(this.polygonOffset===!0)n.polygonOffset=!0;if(this.polygonOffsetFactor!==0)n.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)n.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)n.linewidth=this.linewidth;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.dithering===!0)n.dithering=!0;if(this.alphaTest>0)n.alphaTest=this.alphaTest;if(this.alphaHash===!0)n.alphaHash=!0;if(this.alphaToCoverage===!0)n.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)n.premultipliedAlpha=!0;if(this.forceSinglePass===!0)n.forceSinglePass=!0;if(this.wireframe===!0)n.wireframe=!0;if(this.wireframeLinewidth>1)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)n.flatShading=!0;if(this.visible===!1)n.visible=!1;if(this.toneMapped===!1)n.toneMapped=!1;if(this.fog===!1)n.fog=!1;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}class It extends gi{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var kt=new k,ga=new st,Zf=0;class ln{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ga.fromBufferAttribute(this,t),ga.applyMatrix3(e),this.setXY(t,ga.x,ga.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=Qs(n,this.array);return n}setComponent(e,t,n){if(this.normalized)n=on(n,this.array);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=Qs(t,this.array);return t}setX(e,t){if(this.normalized)t=on(t,this.array);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=Qs(t,this.array);return t}setY(e,t){if(this.normalized)t=on(t,this.array);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=Qs(t,this.array);return t}setZ(e,t){if(this.normalized)t=on(t,this.array);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=Qs(t,this.array);return t}setW(e,t){if(this.normalized)t=on(t,this.array);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=on(t,this.array),n=on(n,this.array);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=on(t,this.array),n=on(n,this.array),i=on(i,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=on(t,this.array),n=on(n,this.array),i=on(i,this.array),s=on(s,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")e.name=this.name;if(this.usage!==35044)e.usage=this.usage;return e}}class Xa extends ln{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class $a extends ln{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Nt extends ln{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Jf=0,xn=new At,cl=new Wt,hs=new k,gn=new Ui,nr=new Ui,Gt=new k;class nn extends pi{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((rc(e))?$a:Xa)(e,1);else this.index=e;return this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,n){return xn.makeTranslation(e,t,n),this.applyMatrix4(xn),this}scale(e,t,n){return xn.makeScale(e,t,n),this.applyMatrix4(xn),this}lookAt(e){return cl.lookAt(e),cl.updateMatrix(),this.applyMatrix4(cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Nt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Ui;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(gn.setFromBufferAttribute(s),this.morphTargetsRelative)Gt.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Gt);else this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Ms;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(nr.setFromBufferAttribute(a),this.morphTargetsRelative)Gt.addVectors(gn.min,nr.min),gn.expandByPoint(Gt),Gt.addVectors(gn.max,nr.max),gn.expandByPoint(Gt);else gn.expandByPoint(nr.min),gn.expandByPoint(nr.max)}gn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Gt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Gt));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(Gt.fromBufferAttribute(a,l),o)hs.fromBufferAttribute(e,l),Gt.add(hs);i=Math.max(i,n.distanceToSquared(Gt))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new ln(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],o=[];for(let D=0;D<n.count;D++)a[D]=new k,o[D]=new k;let l=new k,c=new k,d=new k,h=new st,f=new st,m=new st,b=new k,_=new k;function u(D,G,w){l.fromBufferAttribute(n,D),c.fromBufferAttribute(n,G),d.fromBufferAttribute(n,w),h.fromBufferAttribute(s,D),f.fromBufferAttribute(s,G),m.fromBufferAttribute(s,w),c.sub(l),d.sub(l),f.sub(h),m.sub(h);let M=1/(f.x*m.y-m.x*f.y);if(!isFinite(M))return;b.copy(c).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(M),_.copy(d).multiplyScalar(f.x).addScaledVector(c,-m.x).multiplyScalar(M),a[D].add(b),a[G].add(b),a[w].add(b),o[D].add(_),o[G].add(_),o[w].add(_)}let p=this.groups;if(p.length===0)p=[{start:0,count:e.count}];for(let D=0,G=p.length;D<G;++D){let w=p[D],{start:M,count:R}=w;for(let W=M,H=M+R;W<H;W+=3)u(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let P=new k,S=new k,T=new k,N=new k;function C(D){T.fromBufferAttribute(i,D),N.copy(T);let G=a[D];P.copy(G),P.sub(T.multiplyScalar(T.dot(G))).normalize(),S.crossVectors(N,G);let M=S.dot(o[D])<0?-1:1;r.setXYZW(D,P.x,P.y,P.z,M)}for(let D=0,G=p.length;D<G;++D){let w=p[D],{start:M,count:R}=w;for(let W=M,H=M+R;W<H;W+=3)C(e.getX(W+0)),C(e.getX(W+1)),C(e.getX(W+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ln(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new k,s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,d=new k;if(e)for(let h=0,f=e.count;h<f;h+=3){let m=e.getX(h+0),b=e.getX(h+1),_=e.getX(h+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,b),r.fromBufferAttribute(t,_),c.subVectors(r,s),d.subVectors(i,s),c.cross(d),a.fromBufferAttribute(n,m),o.fromBufferAttribute(n,b),l.fromBufferAttribute(n,_),a.add(c),o.add(c),l.add(c),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(b,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)i.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),r.fromBufferAttribute(t,h+2),c.subVectors(r,s),d.subVectors(i,s),c.cross(d),n.setXYZ(h+0,c.x,c.y,c.z),n.setXYZ(h+1,c.x,c.y,c.z),n.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:d}=a,h=new l.constructor(o.length*c),f=0,m=0;for(let b=0,_=o.length;b<_;b++){if(a.isInterleavedBufferAttribute)f=o[b]*a.data.stride+a.offset;else f=o[b]*c;for(let u=0;u<c;u++)h[m++]=l[f++]}return new ln(h,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new nn,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,d=l.length;c<d;c++){let h=l[c],f=e(h,n);o.push(f)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!=="")e.name=this.name;if(Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let d=0,h=l.length;d<h;d++){let f=l[d];c.push(f.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],d=s[l];for(let h=0,f=d.length;h<f;h++)c.push(d[h].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let d=r[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Rh=new At,Pi=new mr,ya=new Ms,Ph=new k,_a=new k,va=new k,xa=new k,hl=new k,ba=new k,Ih=new k,Sa=new k;class ke extends Wt{constructor(e=new nn,t=new It){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){ba.set(0,0,0);for(let o=0,l=s.length;o<l;o++){let c=a[o],d=s[o];if(c===0)continue;if(hl.fromBufferAttribute(d,e),r)ba.addScaledVector(hl,c);else ba.addScaledVector(hl.sub(t),c)}t.add(ba)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(ya.copy(n.boundingSphere),ya.applyMatrix4(s),Pi.copy(e.ray).recast(e.near),ya.containsPoint(Pi.origin)===!1){if(Pi.intersectSphere(ya,Ph)===null)return;if(Pi.origin.distanceToSquared(Ph)>(e.far-e.near)**2)return}if(Rh.copy(s).invert(),Pi.copy(e.ray).applyMatrix4(Rh),n.boundingBox!==null){if(Pi.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,Pi)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,d=s.attributes.normal,{groups:h,drawRange:f}=s;if(a!==null)if(Array.isArray(r))for(let m=0,b=h.length;m<b;m++){let _=h[m],u=r[_.materialIndex],p=Math.max(_.start,f.start),P=Math.min(a.count,Math.min(_.start+_.count,f.start+f.count));for(let S=p,T=P;S<T;S+=3){let N=a.getX(S),C=a.getX(S+1),D=a.getX(S+2);if(i=Ma(this,u,e,n,l,c,d,N,C,D),i)i.faceIndex=Math.floor(S/3),i.face.materialIndex=_.materialIndex,t.push(i)}}else{let m=Math.max(0,f.start),b=Math.min(a.count,f.start+f.count);for(let _=m,u=b;_<u;_+=3){let p=a.getX(_),P=a.getX(_+1),S=a.getX(_+2);if(i=Ma(this,r,e,n,l,c,d,p,P,S),i)i.faceIndex=Math.floor(_/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let m=0,b=h.length;m<b;m++){let _=h[m],u=r[_.materialIndex],p=Math.max(_.start,f.start),P=Math.min(o.count,Math.min(_.start+_.count,f.start+f.count));for(let S=p,T=P;S<T;S+=3){let N=S,C=S+1,D=S+2;if(i=Ma(this,u,e,n,l,c,d,N,C,D),i)i.faceIndex=Math.floor(S/3),i.face.materialIndex=_.materialIndex,t.push(i)}}else{let m=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let _=m,u=b;_<u;_+=3){let p=_,P=_+1,S=_+2;if(i=Ma(this,r,e,n,l,c,d,p,P,S),i)i.faceIndex=Math.floor(_/3),t.push(i)}}}}function Kf(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;Sa.copy(o),Sa.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Sa);if(c<n.near||c>n.far)return null;return{distance:c,point:Sa.clone(),object:e}}function Ma(e,t,n,i,s,r,a,o,l,c){e.getVertexPosition(o,_a),e.getVertexPosition(l,va),e.getVertexPosition(c,xa);let d=Kf(e,t,n,i,_a,va,xa,Ih);if(d){let h=new k;if(bn.getBarycoord(Ih,_a,va,xa,h),s)d.uv=bn.getInterpolatedAttribute(s,o,l,c,h,new st);if(r)d.uv1=bn.getInterpolatedAttribute(r,o,l,c,h,new st);if(a){if(d.normal=bn.getInterpolatedAttribute(a,o,l,c,h,new k),d.normal.dot(i.direction)>0)d.normal.multiplyScalar(-1)}let f={a:o,b:l,c,normal:new k,materialIndex:0};bn.getNormal(_a,va,xa,f.normal),d.face=f,d.barycoord=h}return d}class Jn extends nn{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],d=[],h=0,f=0;m("z","y","x",-1,-1,n,t,e,r,s,0),m("z","y","x",1,-1,n,t,-e,r,s,1),m("x","z","y",1,1,e,n,t,i,r,2),m("x","z","y",1,-1,e,n,-t,i,r,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new Nt(l,3)),this.setAttribute("normal",new Nt(c,3)),this.setAttribute("uv",new Nt(d,2));function m(b,_,u,p,P,S,T,N,C,D,G){let w=S/C,M=T/D,R=S/2,W=T/2,H=N/2,V=C+1,te=D+1,Z=0,ae=0,X=new k;for(let fe=0;fe<te;fe++){let ve=fe*M-W;for(let We=0;We<V;We++){let tt=We*w-R;X[b]=tt*p,X[_]=ve*P,X[u]=H,l.push(X.x,X.y,X.z),X[b]=0,X[_]=0,X[u]=N>0?1:-1,c.push(X.x,X.y,X.z),d.push(We/C),d.push(1-fe/D),Z+=1}}for(let fe=0;fe<D;fe++)for(let ve=0;ve<C;ve++){let We=h+ve+V*fe,tt=h+ve+V*(fe+1),Rt=h+(ve+1)+V*(fe+1),at=h+(ve+1)+V*fe;o.push(We,tt,at),o.push(tt,Rt,at),ae+=6}a.addGroup(f,ae,G),f+=ae,h+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Fi(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion))if(s.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))t[n][i]=s.slice();else t[n][i]=s}}return t}function en(e){let t={};for(let n=0;n<e.length;n++){let i=Fi(e[n]);for(let s in i)t[s]=i[s]}return t}function Qf(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function cc(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return lt.workingColorSpace}var Xd={clone:Fi,merge:en},jf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kn extends gi{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jf,this.fragmentShader=ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fi(e.uniforms),this.uniformsGroups=Qf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}}class qa extends Wt{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var ci=new k,Lh=new st,Dh=new st;class Qt extends qa{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=Ca*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wo*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return Ca*2*Math.atan(Math.tan(Wo*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ci.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(ci.x,ci.y).multiplyScalar(-e/ci.z),ci.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(ci.x,ci.y).multiplyScalar(-e/ci.z)}getViewSize(e,t){return this.getViewBounds(e,Lh,Dh),t.subVectors(Dh,Lh)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wo*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}var ds=-90,us=1;class hc extends Wt{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Qt(ds,us,e,t);i.layers=this.layers,this.add(i);let s=new Qt(ds,us,e,t);s.layers=this.layers,this.add(s);let r=new Qt(ds,us,e,t);r.layers=this.layers,this.add(r);let a=new Qt(ds,us,e,t);a.layers=this.layers,this.add(a);let o=new Qt(ds,us,e,t);o.layers=this.layers,this.add(o);let l=new Qt(ds,us,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,o),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,i),e.render(t,c),e.setRenderTarget(d,h,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Ya extends jt{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class dc extends Zn{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ya(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Jn(5,5,5),s=new kn({name:"CubemapFromEquirect",uniforms:Fi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let r=new ke(i,s),a=t.minFilter;if(t.minFilter===1008)t.minFilter=1006;return new hc(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class Ot extends Wt{constructor(){super();this.isGroup=!0,this.type="Group"}}var tp={type:"move"};class yr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let b of e.hand.values()){let _=t.getJointPose(b,n),u=this._getHandJoint(l,b);if(_!==null)u.matrix.fromArray(_.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=_.radius;u.visible=_!==null}let c=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=c.position.distanceTo(d.position),f=0.02,m=0.005;if(l.inputState.pinching&&h>f+m)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&h<=f-m)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(tp)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class _r{constructor(e,t=1,n=1000){this.isFog=!0,this.name="",this.color=new nt(e),this.near=t,this.far=n}clone(){return new _r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Za extends Wt{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){if(super.copy(e,t),e.background!==null)this.background=e.background.clone();if(e.environment!==null)this.environment=e.environment.clone();if(e.fog!==null)this.fog=e.fog.clone();if(this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null)this.overrideMaterial=e.overrideMaterial.clone();return this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)t.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)t.object.backgroundIntensity=this.backgroundIntensity;if(t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)t.object.environmentIntensity=this.environmentIntensity;return t.object.environmentRotation=this.environmentRotation.toArray(),t}}var dl=new k,np=new k,ip=new Je;class $n{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=dl.subVectors(n,t).cross(np.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(dl),i=this.normal.dot(n);if(i===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let s=-(e.start.dot(this.normal)+this.constant)/i;if(s<0||s>1)return null;return t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ip.getNormalMatrix(e),i=this.coplanarPoint(dl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}var Ii=new Ms,sp=new st(0.5,0.5),wa=new k;class vr{constructor(e=new $n,t=new $n,n=new $n,i=new $n,s=new $n,r=new $n){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],d=s[5],h=s[6],f=s[7],m=s[8],b=s[9],_=s[10],u=s[11],p=s[12],P=s[13],S=s[14],T=s[15];if(i[0].setComponents(l-r,f-c,u-m,T-p).normalize(),i[1].setComponents(l+r,f+c,u+m,T+p).normalize(),i[2].setComponents(l+a,f+d,u+b,T+P).normalize(),i[3].setComponents(l-a,f-d,u-b,T-P).normalize(),n)i[4].setComponents(o,h,_,S).normalize(),i[5].setComponents(l-o,f-h,u-_,T-S).normalize();else if(i[4].setComponents(l-o,f-h,u-_,T-S).normalize(),t===2000)i[5].setComponents(l+o,f+h,u+_,T+S).normalize();else if(t===2001)i[5].setComponents(o,h,_,S).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();Ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();Ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(e){Ii.center.set(0,0,0);let t=sp.distanceTo(e.center);return Ii.radius=0.7071067811865476+t,Ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(wa.x=i.normal.x>0?e.max.x:e.min.x,wa.y=i.normal.y>0?e.max.y:e.min.y,wa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(wa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class xr extends gi{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var Nh=new At,pl=new mr,Ea=new Ms,Ta=new k;class Ja extends Wt{constructor(e=new nn,t=new xr){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Ea.copy(n.boundingSphere),Ea.applyMatrix4(i),Ea.radius+=s,e.ray.intersectsSphere(Ea)===!1)return;Nh.copy(i).invert(),pl.copy(e.ray).applyMatrix4(Nh);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,l=n.index,d=n.attributes.position;if(l!==null){let h=Math.max(0,r.start),f=Math.min(l.count,r.start+r.count);for(let m=h,b=f;m<b;m++){let _=l.getX(m);Ta.fromBufferAttribute(d,_),Uh(Ta,_,o,i,e,t,this)}}else{let h=Math.max(0,r.start),f=Math.min(d.count,r.start+r.count);for(let m=h,b=f;m<b;m++)Ta.fromBufferAttribute(d,m),Uh(Ta,m,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Uh(e,t,n,i,s,r,a){let o=pl.distanceSqToPoint(e);if(o<n){let l=new k;pl.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class yi extends jt{constructor(e,t,n,i,s,r,a,o,l){super(e,t,n,i,s,r,a,o,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ka extends jt{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,d=1){if(c!==1026&&c!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);if(this.compareFunction!==null)t.compareFunction=this.compareFunction;return t}}class Qa extends jt{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ws extends nn{constructor(e=1,t=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],a=[],o=[],l=new k,c=new st;r.push(0,0,0),a.push(0,0,1),o.push(0.5,0.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*i;l.x=e*Math.cos(f),l.y=e*Math.sin(f),r.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(r[h]/e+1)/2,c.y=(r[h+1]/e+1)/2,o.push(c.x,c.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Nt(r,3)),this.setAttribute("normal",new Nt(a,3)),this.setAttribute("uv",new Nt(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ws(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Xt extends nn{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],d=[],h=[],f=[],m=0,b=[],_=n/2,u=0;if(p(),r===!1){if(e>0)P(!0);if(t>0)P(!1)}this.setIndex(c),this.setAttribute("position",new Nt(d,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(f,2));function p(){let S=new k,T=new k,N=0,C=(t-e)/n;for(let D=0;D<=s;D++){let G=[],w=D/s,M=w*(t-e)+e;for(let R=0;R<=i;R++){let W=R/i,H=W*o+a,V=Math.sin(H),te=Math.cos(H);T.x=M*V,T.y=-w*n+_,T.z=M*te,d.push(T.x,T.y,T.z),S.set(V,C,te).normalize(),h.push(S.x,S.y,S.z),f.push(W,1-w),G.push(m++)}b.push(G)}for(let D=0;D<i;D++)for(let G=0;G<s;G++){let w=b[G][D],M=b[G+1][D],R=b[G+1][D+1],W=b[G][D+1];if(e>0||G!==0)c.push(w,M,W),N+=3;if(t>0||G!==s-1)c.push(M,R,W),N+=3}l.addGroup(u,N,0),u+=N}function P(S){let T=m,N=new st,C=new k,D=0,G=S===!0?e:t,w=S===!0?1:-1;for(let R=1;R<=i;R++)d.push(0,_*w,0),h.push(0,w,0),f.push(0.5,0.5),m++;let M=m;for(let R=0;R<=i;R++){let H=R/i*o+a,V=Math.cos(H),te=Math.sin(H);C.x=G*te,C.y=_*w,C.z=G*V,d.push(C.x,C.y,C.z),h.push(0,w,0),N.x=V*0.5+0.5,N.y=te*0.5*w+0.5,f.push(N.x,N.y),m++}for(let R=0;R<i;R++){let W=T+R,H=M+R;if(S===!0)c.push(H,H+1,W);else c.push(H+1,H,W);D+=3}l.addGroup(u,D,S===!0?1:2),u+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ki extends Xt{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a);this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new ki(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class sn extends nn{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,d=e/a,h=t/o,f=[],m=[],b=[],_=[];for(let u=0;u<c;u++){let p=u*h-r;for(let P=0;P<l;P++){let S=P*d-s;m.push(S,-p,0),b.push(0,0,1),_.push(P/a),_.push(1-u/o)}}for(let u=0;u<o;u++)for(let p=0;p<a;p++){let P=p+l*u,S=p+l*(u+1),T=p+1+l*(u+1),N=p+1+l*u;f.push(P,S,N),f.push(S,T,N)}this.setIndex(f),this.setAttribute("position",new Nt(m,3)),this.setAttribute("normal",new Nt(b,3)),this.setAttribute("uv",new Nt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sn(e.width,e.height,e.widthSegments,e.heightSegments)}}class _i extends nn{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],d=new k,h=new k,f=[],m=[],b=[],_=[];for(let u=0;u<=n;u++){let p=[],P=u/n,S=0;if(u===0&&r===0)S=0.5/t;else if(u===n&&o===Math.PI)S=-0.5/t;for(let T=0;T<=t;T++){let N=T/t;d.x=-e*Math.cos(i+N*s)*Math.sin(r+P*a),d.y=e*Math.cos(r+P*a),d.z=e*Math.sin(i+N*s)*Math.sin(r+P*a),m.push(d.x,d.y,d.z),h.copy(d).normalize(),b.push(h.x,h.y,h.z),_.push(N+S,1-P),p.push(l++)}c.push(p)}for(let u=0;u<n;u++)for(let p=0;p<t;p++){let P=c[u][p+1],S=c[u][p],T=c[u+1][p],N=c[u+1][p+1];if(u!==0||r>0)f.push(P,S,N);if(u!==n-1||o<Math.PI)f.push(S,T,N)}this.setIndex(f),this.setAttribute("position",new Nt(m,3)),this.setAttribute("normal",new Nt(b,3)),this.setAttribute("uv",new Nt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Sn extends nn{constructor(e=1,t=0.4,n=12,i=48,s=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let r=[],a=[],o=[],l=[],c=new k,d=new k,h=new k;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){let b=m/i*s,_=f/n*Math.PI*2;d.x=(e+t*Math.cos(_))*Math.cos(b),d.y=(e+t*Math.cos(_))*Math.sin(b),d.z=t*Math.sin(_),a.push(d.x,d.y,d.z),c.x=e*Math.cos(b),c.y=e*Math.sin(b),h.subVectors(d,c).normalize(),o.push(h.x,h.y,h.z),l.push(m/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){let b=(i+1)*f+m-1,_=(i+1)*(f-1)+m-1,u=(i+1)*(f-1)+m,p=(i+1)*f+m;r.push(b,_,p),r.push(_,u,p)}this.setIndex(r),this.setAttribute("position",new Nt(a,3)),this.setAttribute("normal",new Nt(o,3)),this.setAttribute("uv",new Nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Kn extends gi{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class uc extends gi{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class fc extends gi{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Aa(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function rp(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}class Es{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class pc extends Es{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),b=m*m,_=b*m,u=-h*_+2*h*b-h*m,p=(1+h)*_+(-1.5-2*h)*b+(-0.5+h)*m+1,P=(-1-f)*_+(1.5+f)*b+0.5*m,S=f*_-f*b;for(let T=0;T!==a;++T)s[T]=u*r[c+T]+p*r[l+T]+P*r[o+T]+S*r[d+T];return s}}class mc extends Es{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),d=1-c;for(let h=0;h!==a;++h)s[h]=r[l+h]*d+r[o+h]*c;return s}}class gc extends Es{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Mn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Aa(t,this.TimeBufferType),this.values=Aa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Aa(e.times,Array),values:Aa(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(rp(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let d=a*n,h=d-n,f=d+n;for(let m=0;m!==n;++m){let b=t[d+m];if(b!==t[h+m]||b!==t[f+m]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let d=a*n,h=r*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=2301;class Oi extends Mn{constructor(e,t,n){super(e,t,n)}}Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=2300;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;class yc extends Mn{constructor(e,t,n,i){super(e,t,n,i)}}yc.prototype.ValueTypeName="color";class _c extends Mn{constructor(e,t,n,i){super(e,t,n,i)}}_c.prototype.ValueTypeName="number";class vc extends Es{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)mi.slerpFlat(s,0,r,l-a,r,l,o);return s}}class ja extends Mn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new vc(this.times,this.values,this.getValueSize(),e)}}ja.prototype.ValueTypeName="quaternion";ja.prototype.InterpolantFactoryMethodSmooth=void 0;class Bi extends Mn{constructor(e,t,n){super(e,t,n)}}Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=2300;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;class xc extends Mn{constructor(e,t,n,i){super(e,t,n,i)}}xc.prototype.ValueTypeName="vector";class bc{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,d){return l.push(c,d),this},this.removeHandler=function(c){let d=l.indexOf(c);if(d!==-1)l.splice(d,2);return this},this.getHandler=function(c){for(let d=0,h=l.length;d<h;d+=2){let f=l[d],m=l[d+1];if(f.global)f.lastIndex=0;if(f.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}var $d=new bc;class Sc{constructor(e){this.manager=e!==void 0?e:$d,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Sc.DEFAULT_MATERIAL_NAME="__DEFAULT";class br extends Wt{constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);if(t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0)t.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)t.object.distance=this.distance;if(this.angle!==void 0)t.object.angle=this.angle;if(this.decay!==void 0)t.object.decay=this.decay;if(this.penumbra!==void 0)t.object.penumbra=this.penumbra;if(this.shadow!==void 0)t.object.shadow=this.shadow.toJSON();if(this.target!==void 0)t.object.target=this.target.uuid;return t}}var ul=new At,Fh=new k,kh=new k;class Mc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vr,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;if(Fh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fh),kh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kh),t.updateMatrixWorld(),ul.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ul,t.coordinateSystem,t.reversedDepth),t.reversedDepth)n.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,1,0,0,0,0,1);else n.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1);n.multiply(ul)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};if(this.intensity!==1)e.intensity=this.intensity;if(this.bias!==0)e.bias=this.bias;if(this.normalBias!==0)e.normalBias=this.normalBias;if(this.radius!==1)e.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)e.mapSize=this.mapSize.toArray();return e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var Oh=new At,ir=new k,fl=new k;class qd extends Mc{constructor(){super(new Qt(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new st(4,2),this._viewportCount=6,this._viewports=[new _t(2,1,1,1),new _t(0,1,1,1),new _t(3,1,1,1),new _t(1,1,1,1),new _t(3,0,1,1),new _t(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;if(s!==n.far)n.far=s,n.updateProjectionMatrix();ir.setFromMatrixPosition(e.matrixWorld),n.position.copy(ir),fl.copy(n.position),fl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(fl),n.updateMatrixWorld(),i.makeTranslation(-ir.x,-ir.y,-ir.z),Oh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oh,n.coordinateSystem,n.reversedDepth)}}class Sr extends br{constructor(e,t,n=0,i=2){super(e,t);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new qd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class eo extends qa{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class Yd extends Mc{constructor(){super(new eo(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Mr extends br{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new Yd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class to extends br{constructor(e,t){super(e,t);this.isAmbientLight=!0,this.type="AmbientLight"}}class wc extends Qt{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}var Ec="\\[\\]\\.:\\/",ap=new RegExp("["+Ec+"]","g"),Tc="[^"+Ec+"]",op="[^"+Ec.replace("\\.","")+"]",lp=/((?:WC+[\/:])*)/.source.replace("WC",Tc),cp=/(WCOD+)?/.source.replace("WCOD",op),hp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tc),dp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tc),up=new RegExp("^"+lp+cp+hp+dp+"$"),fp=["material","materials","bones","map"];class Zd{constructor(e,t,n){let i=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class yt{constructor(e,t,n){this.path=t,this.parsedPath=n||yt.parseTrackName(t),this.node=yt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new yt(e,t,n);else return new yt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ap,"")}static parseTrackName(e){let t=up.exec(e);if(t===null)throw Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(fp.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=yt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}yt.Composite=Zd;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var p_=new Float32Array(1);var Bh=new At;class no{constructor(e,t,n=0,i=1/0){this.ray=new mr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){if(t.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,0.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t;else if(t.isOrthographicCamera)this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t;else console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Bh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bh),this}intersectObject(e,t=!0,n=[]){return ml(e,this,n,t),n.sort(zh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)ml(e[i],this,n,t);return n.sort(zh),n}}function zh(e,t){return e.distance-t.distance}function ml(e,t,n,i){let s=!0;if(e.layers.test(t.layers)){if(e.raycast(t,n)===!1)s=!1}if(s===!0&&i===!0){let r=e.children;for(let a=0,o=r.length;a<o;a++)ml(r[a],t,n,!0)}}function Ac(e,t,n,i){let s=pp(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function pp(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="180";function vu(){let e=null,t=!1,n=null,i=null;function s(r,a){n(r,a),i=e.requestAnimationFrame(s)}return{start:function(){if(t===!0)return;if(n===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function mp(e){let t=new WeakMap;function n(o,l){let{array:c,usage:d}=o,h=c.byteLength,f=e.createBuffer();e.bindBuffer(l,f),e.bufferData(l,c,d),o.onUploadCallback();let m;if(c instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=e.HALF_FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute)m=e.HALF_FLOAT;else m=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=e.SHORT;else if(c instanceof Uint32Array)m=e.UNSIGNED_INT;else if(c instanceof Int32Array)m=e.INT;else if(c instanceof Int8Array)m=e.BYTE;else if(c instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let{array:d,updateRanges:h}=l;if(e.bindBuffer(c,o),h.length===0)e.bufferSubData(c,0,d);else{h.sort((m,b)=>m.start-b.start);let f=0;for(let m=1;m<h.length;m++){let b=h[f],_=h[m];if(_.start<=b.start+b.count+1)b.count=Math.max(b.count,_.start+_.count-b.start);else++f,h[f]=_}h.length=f+1;for(let m=0,b=h.length;m<b;m++){let _=h[m];e.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){if(o.isInterleavedBufferAttribute)o=o.data;return t.get(o)}function r(o){if(o.isInterleavedBufferAttribute)o=o.data;let l=t.get(o);if(l)e.deleteBuffer(l.buffer),t.delete(o)}function a(o,l){if(o.isInterleavedBufferAttribute)o=o.data;if(o.isGLBufferAttribute){let d=t.get(o);if(!d||d.version<o.version)t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yp=`#ifdef USE_ALPHAHASH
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
#endif`,_p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sp=`#ifdef USE_AOMAP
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
#endif`,Mp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wp=`#ifdef USE_BATCHING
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
#endif`,Ep=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ap=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rp=`#ifdef USE_IRIDESCENCE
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
#endif`,Pp=`#ifdef USE_BUMPMAP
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
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Bp=`#define PI 3.141592653589793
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
} // validated`,zp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hp=`vec3 transformedNormal = objectNormal;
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
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$p="gl_FragColor = linearToOutputTexel( gl_FragColor );",qp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,im=`#ifdef USE_GRADIENTMAP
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
}`,sm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,om=`uniform bool receiveShadow;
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
#endif`,lm=`#ifdef USE_ENVMAP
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
#endif`,cm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fm=`PhysicalMaterial material;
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
#endif`,pm=`struct PhysicalMaterial {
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
}`,mm=`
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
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
#endif`,ym=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Em=`#if defined( USE_POINTS_UV )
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
#endif`,Tm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Am=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Im=`#ifdef USE_MORPHTARGETS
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
#endif`,Lm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,km=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Om=`#ifdef USE_NORMALMAP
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
#endif`,Bm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,eg=`float getShadowMask() {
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
}`,tg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ng=`#ifdef USE_SKINNING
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
#endif`,ig=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sg=`#ifdef USE_SKINNING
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
#endif`,rg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ag=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,og=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cg=`#ifdef USE_TRANSMISSION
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
#endif`,hg=`#ifdef USE_TRANSMISSION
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gg=`uniform sampler2D t2D;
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`#include <common>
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
}`,Sg=`#if DEPTH_PACKING == 3200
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
}`,Mg=`#define DISTANCE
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
}`,wg=`#define DISTANCE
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ag=`uniform float scale;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Rg=`#include <common>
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Ig=`#define LAMBERT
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
}`;var Lg=`#define LAMBERT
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
}`,Dg=`#define MATCAP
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
}`,Ng=`#define MATCAP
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
}`,Ug=`#define NORMAL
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
}`,Fg=`#define NORMAL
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
}`,kg=`#define PHONG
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
}`,Og=`#define PHONG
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
}`,Bg=`#define STANDARD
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
}`,zg=`#define STANDARD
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
}`,Hg=`#define TOON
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
}`,Gg=`#define TOON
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
}`,Wg=`uniform float size;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Xg=`#include <common>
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
}`,$g=`uniform vec3 color;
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
}`,qg=`uniform float rotation;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:gp,alphahash_pars_fragment:yp,alphamap_fragment:_p,alphamap_pars_fragment:vp,alphatest_fragment:xp,alphatest_pars_fragment:bp,aomap_fragment:Sp,aomap_pars_fragment:Mp,batching_pars_vertex:wp,batching_vertex:Ep,begin_vertex:Tp,beginnormal_vertex:Ap,bsdfs:Cp,iridescence_fragment:Rp,bumpmap_pars_fragment:Pp,clipping_planes_fragment:Ip,clipping_planes_pars_fragment:Lp,clipping_planes_pars_vertex:Dp,clipping_planes_vertex:Np,color_fragment:Up,color_pars_fragment:Fp,color_pars_vertex:kp,color_vertex:Op,common:Bp,cube_uv_reflection_fragment:zp,defaultnormal_vertex:Hp,displacementmap_pars_vertex:Gp,displacementmap_vertex:Wp,emissivemap_fragment:Vp,emissivemap_pars_fragment:Xp,colorspace_fragment:$p,colorspace_pars_fragment:qp,envmap_fragment:Yp,envmap_common_pars_fragment:Zp,envmap_pars_fragment:Jp,envmap_pars_vertex:Kp,envmap_physical_pars_fragment:lm,envmap_vertex:Qp,fog_vertex:jp,fog_pars_vertex:em,fog_fragment:tm,fog_pars_fragment:nm,gradientmap_pars_fragment:im,lightmap_pars_fragment:sm,lights_lambert_fragment:rm,lights_lambert_pars_fragment:am,lights_pars_begin:om,lights_toon_fragment:cm,lights_toon_pars_fragment:hm,lights_phong_fragment:dm,lights_phong_pars_fragment:um,lights_physical_fragment:fm,lights_physical_pars_fragment:pm,lights_fragment_begin:mm,lights_fragment_maps:gm,lights_fragment_end:ym,logdepthbuf_fragment:_m,logdepthbuf_pars_fragment:vm,logdepthbuf_pars_vertex:xm,logdepthbuf_vertex:bm,map_fragment:Sm,map_pars_fragment:Mm,map_particle_fragment:wm,map_particle_pars_fragment:Em,metalnessmap_fragment:Tm,metalnessmap_pars_fragment:Am,morphinstance_vertex:Cm,morphcolor_vertex:Rm,morphnormal_vertex:Pm,morphtarget_pars_vertex:Im,morphtarget_vertex:Lm,normal_fragment_begin:Dm,normal_fragment_maps:Nm,normal_pars_fragment:Um,normal_pars_vertex:Fm,normal_vertex:km,normalmap_pars_fragment:Om,clearcoat_normal_fragment_begin:Bm,clearcoat_normal_fragment_maps:zm,clearcoat_pars_fragment:Hm,iridescence_pars_fragment:Gm,opaque_fragment:Wm,packing:Vm,premultiplied_alpha_fragment:Xm,project_vertex:$m,dithering_fragment:qm,dithering_pars_fragment:Ym,roughnessmap_fragment:Zm,roughnessmap_pars_fragment:Jm,shadowmap_pars_fragment:Km,shadowmap_pars_vertex:Qm,shadowmap_vertex:jm,shadowmask_pars_fragment:eg,skinbase_vertex:tg,skinning_pars_vertex:ng,skinning_vertex:ig,skinnormal_vertex:sg,specularmap_fragment:rg,specularmap_pars_fragment:ag,tonemapping_fragment:og,tonemapping_pars_fragment:lg,transmission_fragment:cg,transmission_pars_fragment:hg,uv_pars_fragment:dg,uv_pars_vertex:ug,uv_vertex:fg,worldpos_vertex:pg,background_vert:mg,background_frag:gg,backgroundCube_vert:yg,backgroundCube_frag:_g,cube_vert:vg,cube_frag:xg,depth_vert:bg,depth_frag:Sg,distanceRGBA_vert:Mg,distanceRGBA_frag:wg,equirect_vert:Eg,equirect_frag:Tg,linedashed_vert:Ag,linedashed_frag:Cg,meshbasic_vert:Rg,meshbasic_frag:Pg,meshlambert_vert:Ig,meshlambert_frag:Lg,meshmatcap_vert:Dg,meshmatcap_frag:Ng,meshnormal_vert:Ug,meshnormal_frag:Fg,meshphong_vert:kg,meshphong_frag:Og,meshphysical_vert:Bg,meshphysical_frag:zg,meshtoon_vert:Hg,meshtoon_frag:Gg,points_vert:Wg,points_frag:Vg,shadow_vert:Xg,shadow_frag:$g,sprite_vert:qg,sprite_frag:Yg},me={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new st(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},On={basic:{uniforms:en([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:en([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new nt(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:en([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:en([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:en([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new nt(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:en([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:en([me.points,me.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:en([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:en([me.common,me.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:en([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:en([me.sprite,me.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:en([me.common,me.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:en([me.lights,me.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};On.physical={uniforms:en([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var io={r:0,b:0,g:0},zi=new Pn,Zg=new At;function Jg(e,t,n,i,s,r,a){let o=new nt(0),l=r===!0?0:1,c,d,h=null,f=0,m=null;function b(S){let T=S.isScene===!0?S.background:null;if(T&&T.isTexture)T=(S.backgroundBlurriness>0?n:t).get(T);return T}function _(S){let T=!1,N=b(S);if(N===null)p(o,l);else if(N&&N.isColor)p(N,1),T=!0;let C=e.xr.getEnvironmentBlendMode();if(C==="additive")i.buffers.color.setClear(0,0,0,1,a);else if(C==="alpha-blend")i.buffers.color.setClear(0,0,0,0,a);if(e.autoClear||T)i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function u(S,T){let N=b(T);if(N&&(N.isCubeTexture||N.mapping===or)){if(d===void 0)d=new ke(new Jn(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:Fi(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(C,D,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d);if(zi.copy(T.backgroundRotation),zi.x*=-1,zi.y*=-1,zi.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1)zi.y*=-1,zi.z*=-1;if(d.material.uniforms.envMap.value=N,d.material.uniforms.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(zi)),d.material.toneMapped=lt.getTransfer(N.colorSpace)!==Et,h!==N||f!==N.version||m!==e.toneMapping)d.material.needsUpdate=!0,h=N,f=N.version,m=e.toneMapping;d.layers.enableAll(),S.unshift(d,d.geometry,d.material,0,0,null)}else if(N&&N.isTexture){if(c===void 0)c=new ke(new sn(2,2),new kn({name:"BackgroundMaterial",uniforms:Fi(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c);if(c.material.uniforms.t2D.value=N,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=lt.getTransfer(N.colorSpace)!==Et,N.matrixAutoUpdate===!0)N.updateMatrix();if(c.material.uniforms.uvTransform.value.copy(N.matrix),h!==N||f!==N.version||m!==e.toneMapping)c.material.needsUpdate=!0,h=N,f=N.version,m=e.toneMapping;c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)}}function p(S,T){S.getRGB(io,cc(e)),i.buffers.color.setClear(io.r,io.g,io.b,T,a)}function P(){if(d!==void 0)d.geometry.dispose(),d.material.dispose(),d=void 0;if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0}return{getClearColor:function(){return o},setClearColor:function(S,T=1){o.set(S),l=T,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(o,l)},render:_,addToRenderList:u,dispose:P}}function Kg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(M,R,W,H,V){let te=!1,Z=h(H,W,R);if(r!==Z)r=Z,c(r.object);if(te=m(M,H,W,V),te)b(M,H,W,V);if(V!==null)t.update(V,e.ELEMENT_ARRAY_BUFFER);if(te||a){if(a=!1,T(M,R,W,H),V!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(V).buffer)}}function l(){return e.createVertexArray()}function c(M){return e.bindVertexArray(M)}function d(M){return e.deleteVertexArray(M)}function h(M,R,W){let H=W.wireframe===!0,V=i[M.id];if(V===void 0)V={},i[M.id]=V;let te=V[R.id];if(te===void 0)te={},V[R.id]=te;let Z=te[H];if(Z===void 0)Z=f(l()),te[H]=Z;return Z}function f(M){let R=[],W=[],H=[];for(let V=0;V<n;V++)R[V]=0,W[V]=0,H[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:W,attributeDivisors:H,object:M,attributes:{},index:null}}function m(M,R,W,H){let V=r.attributes,te=R.attributes,Z=0,ae=W.getAttributes();for(let X in ae)if(ae[X].location>=0){let ve=V[X],We=te[X];if(We===void 0){if(X==="instanceMatrix"&&M.instanceMatrix)We=M.instanceMatrix;if(X==="instanceColor"&&M.instanceColor)We=M.instanceColor}if(ve===void 0)return!0;if(ve.attribute!==We)return!0;if(We&&ve.data!==We.data)return!0;Z++}if(r.attributesNum!==Z)return!0;if(r.index!==H)return!0;return!1}function b(M,R,W,H){let V={},te=R.attributes,Z=0,ae=W.getAttributes();for(let X in ae)if(ae[X].location>=0){let ve=te[X];if(ve===void 0){if(X==="instanceMatrix"&&M.instanceMatrix)ve=M.instanceMatrix;if(X==="instanceColor"&&M.instanceColor)ve=M.instanceColor}let We={};if(We.attribute=ve,ve&&ve.data)We.data=ve.data;V[X]=We,Z++}r.attributes=V,r.attributesNum=Z,r.index=H}function _(){let M=r.newAttributes;for(let R=0,W=M.length;R<W;R++)M[R]=0}function u(M){p(M,0)}function p(M,R){let W=r.newAttributes,H=r.enabledAttributes,V=r.attributeDivisors;if(W[M]=1,H[M]===0)e.enableVertexAttribArray(M),H[M]=1;if(V[M]!==R)e.vertexAttribDivisor(M,R),V[M]=R}function P(){let M=r.newAttributes,R=r.enabledAttributes;for(let W=0,H=R.length;W<H;W++)if(R[W]!==M[W])e.disableVertexAttribArray(W),R[W]=0}function S(M,R,W,H,V,te,Z){if(Z===!0)e.vertexAttribIPointer(M,R,W,V,te);else e.vertexAttribPointer(M,R,W,H,V,te)}function T(M,R,W,H){_();let V=H.attributes,te=W.getAttributes(),Z=R.defaultAttributeValues;for(let ae in te){let X=te[ae];if(X.location>=0){let fe=V[ae];if(fe===void 0){if(ae==="instanceMatrix"&&M.instanceMatrix)fe=M.instanceMatrix;if(ae==="instanceColor"&&M.instanceColor)fe=M.instanceColor}if(fe!==void 0){let ve=fe.normalized,We=fe.itemSize,tt=t.get(fe);if(tt===void 0)continue;let{buffer:Rt,type:at,bytesPerElement:Q}=tt,ue=at===e.INT||at===e.UNSIGNED_INT||fe.gpuType===bl;if(fe.isInterleavedBufferAttribute){let ce=fe.data,Ie=ce.stride,Ve=fe.offset;if(ce.isInstancedInterleavedBuffer){for(let Xe=0;Xe<X.locationSize;Xe++)p(X.location+Xe,ce.meshPerAttribute);if(M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0)H._maxInstanceCount=ce.meshPerAttribute*ce.count}else for(let Xe=0;Xe<X.locationSize;Xe++)u(X.location+Xe);e.bindBuffer(e.ARRAY_BUFFER,Rt);for(let Xe=0;Xe<X.locationSize;Xe++)S(X.location+Xe,We/X.locationSize,at,ve,Ie*Q,(Ve+We/X.locationSize*Xe)*Q,ue)}else{if(fe.isInstancedBufferAttribute){for(let ce=0;ce<X.locationSize;ce++)p(X.location+ce,fe.meshPerAttribute);if(M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0)H._maxInstanceCount=fe.meshPerAttribute*fe.count}else for(let ce=0;ce<X.locationSize;ce++)u(X.location+ce);e.bindBuffer(e.ARRAY_BUFFER,Rt);for(let ce=0;ce<X.locationSize;ce++)S(X.location+ce,We/X.locationSize,at,ve,We*Q,We/X.locationSize*ce*Q,ue)}}else if(Z!==void 0){let ve=Z[ae];if(ve!==void 0)switch(ve.length){case 2:e.vertexAttrib2fv(X.location,ve);break;case 3:e.vertexAttrib3fv(X.location,ve);break;case 4:e.vertexAttrib4fv(X.location,ve);break;default:e.vertexAttrib1fv(X.location,ve)}}}}P()}function N(){G();for(let M in i){let R=i[M];for(let W in R){let H=R[W];for(let V in H)d(H[V].object),delete H[V];delete R[W]}delete i[M]}}function C(M){if(i[M.id]===void 0)return;let R=i[M.id];for(let W in R){let H=R[W];for(let V in H)d(H[V].object),delete H[V];delete R[W]}delete i[M.id]}function D(M){for(let R in i){let W=i[R];if(W[M.id]===void 0)continue;let H=W[M.id];for(let V in H)d(H[V].object),delete H[V];delete W[M.id]}}function G(){if(w(),a=!0,r===s)return;r=s,c(r.object)}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:G,resetDefaultState:w,dispose:N,releaseStatesOfGeometry:C,releaseStatesOfProgram:D,initAttributes:_,enableAttribute:u,disableUnusedAttributes:P}}function Qg(e,t,n){let i;function s(c){i=c}function r(c,d){e.drawArrays(i,c,d),n.update(d,i,1)}function a(c,d,h){if(h===0)return;e.drawArraysInstanced(i,c,d,h),n.update(d,i,h)}function o(c,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,h);let m=0;for(let b=0;b<h;b++)m+=d[b];n.update(m,i,1)}function l(c,d,h,f){if(h===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let b=0;b<c.length;b++)a(c[b],d[b],f[b]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,d,0,f,0,h);let b=0;for(let _=0;_<h;_++)b+=d[_]*f[_];n.update(b,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function jg(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let D=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(D){if(D!==Fn&&i.convert(D)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(D){let G=D===hr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(D!==di&&i.convert(D)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==ui&&!G)return!1;return!0}function l(D){if(D==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";D="mediump"}if(D==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",d=l(c);if(d!==c)console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d;let h=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),b=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),u=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),P=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),S=e.getParameter(e.MAX_VARYING_VECTORS),T=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),N=b>0,C=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:b,maxTextureSize:_,maxCubemapSize:u,maxAttributes:p,maxVertexUniforms:P,maxVaryings:S,maxFragmentUniforms:T,vertexTextures:N,maxSamples:C}}function e0(e){let t=this,n=null,i=0,s=!1,r=!1,a=new $n,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let m=h.length!==0||f||i!==0||s;return s=f,i=h.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){n=d(h,f,0)},this.setState=function(h,f,m){let{clippingPlanes:b,clipIntersection:_,clipShadows:u}=h,p=e.get(h);if(!s||b===null||b.length===0||r&&!u)if(r)d(null);else c();else{let P=r?0:i,S=P*4,T=p.clippingState||null;l.value=T,T=d(b,f,S,m);for(let N=0;N!==S;++N)T[N]=n[N];p.clippingState=T,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=P}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function d(h,f,m,b){let _=h!==null?h.length:0,u=null;if(_!==0){if(u=l.value,b!==!0||u===null){let p=m+_*4,P=f.matrixWorldInverse;if(o.getNormalMatrix(P),u===null||u.length<p)u=new Float32Array(p);for(let S=0,T=m;S!==_;++S,T+=4)a.copy(h[S]).applyMatrix4(P,o),a.normal.toArray(u,T),u[T+3]=a.constant}l.value=u,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,u}}function t0(e){let t=new WeakMap;function n(a,o){if(o===_s)a.mapping=ys;else if(o===ka)a.mapping=Li;return a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===_s||o===ka)if(t.has(a)){let l=t.get(a).texture;return n(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new dc(l.height);return c.fromEquirectangularTexture(e,a),t.set(a,c),a.addEventListener("dispose",s),n(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);if(l!==void 0)t.delete(o),l.dispose()}function r(){t=new WeakMap}return{get:i,dispose:r}}var As=4,Jd=[0.125,0.215,0.35,0.446,0.526,0.582],Wi=20,Cc=new eo,Kd=new nt,Rc=null,Pc=0,Ic=0,Lc=!1,Gi=(1+Math.sqrt(5))/2,Ts=1/Gi,Qd=[new k(-Gi,Ts,0),new k(Gi,Ts,0),new k(-Ts,0,Gi),new k(Ts,0,Gi),new k(0,Gi,-Ts),new k(0,Gi,Ts),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],n0=new k;class Tr{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=n0}=s;Rc=this._renderer.getRenderTarget(),Pc=this._renderer.getActiveCubeFace(),Ic=this._renderer.getActiveMipmapLevel(),Lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let o=this._allocateTargets();if(o.depthBuffer=!0,this._sceneToCubeUV(e,n,i,o,a),t>0)this._blur(o,0,0,t);return this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=tu(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=eu(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Rc,Pc,Ic),this._renderer.xr.enabled=Lc,e.scissorTest=!1,so(e,0,0,e.width,e.height)}_fromTexture(e,t){if(e.mapping===ys||e.mapping===Li)this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);Rc=this._renderer.getRenderTarget(),Pc=this._renderer.getActiveCubeFace(),Ic=this._renderer.getActiveMipmapLevel(),Lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Di,minFilter:Di,generateMipmaps:!1,type:hr,format:Fn,colorSpace:ur,depthBuffer:!1},i=jd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=jd(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=i0(s)),this._blurMaterial=s0(s,e,t)}return i}_compileMaterial(e){let t=new ke(this._lodPlanes[0],e);this._renderer.compile(t,Cc)}_sceneToCubeUV(e,t,n,i,s){let o=new Qt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,{autoClear:h,toneMapping:f}=d;if(d.getClearColor(Kd),d.toneMapping=Yn,d.autoClear=!1,d.state.buffers.depth.getReversed())d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null);let b=new It({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),_=new ke(new Jn,b),u=!1,p=e.background;if(p){if(p.isColor)b.color.copy(p),e.background=null,u=!0}else b.color.copy(Kd),u=!0;for(let P=0;P<6;P++){let S=P%3;if(S===0)o.up.set(0,l[P],0),o.position.set(s.x,s.y,s.z),o.lookAt(s.x+c[P],s.y,s.z);else if(S===1)o.up.set(0,0,l[P]),o.position.set(s.x,s.y,s.z),o.lookAt(s.x,s.y+c[P],s.z);else o.up.set(0,l[P],0),o.position.set(s.x,s.y,s.z),o.lookAt(s.x,s.y,s.z+c[P]);let T=this._cubeSize;if(so(i,S*T,P>2?T:0,T,T),d.setRenderTarget(i),u)d.render(_,o);d.render(e,o)}_.geometry.dispose(),_.material.dispose(),d.toneMapping=f,d.autoClear=h,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ys||e.mapping===Li;if(i){if(this._cubemapMaterial===null)this._cubemapMaterial=tu();this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=eu();let s=i?this._cubemapMaterial:this._equirectMaterial,r=new ke(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let o=this._cubeSize;so(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(r,Cc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Qd[(i-s-1)%Qd.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,i,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",s),this._halfBlur(r,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,r,a){let o=this._renderer,l=this._blurMaterial;if(r!=="latitudinal"&&r!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let c=3,d=new ke(this._lodPlanes[i],l),h=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Wi-1),b=s/m,_=isFinite(s)?1+Math.floor(c*b):Wi;if(_>Wi)console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${Wi}`);let u=[],p=0;for(let C=0;C<Wi;++C){let D=C/b,G=Math.exp(-D*D/2);if(u.push(G),C===0)p+=G;else if(C<_)p+=2*G}for(let C=0;C<u.length;C++)u[C]=u[C]/p;if(h.envMap.value=e.texture,h.samples.value=_,h.weights.value=u,h.latitudinal.value=r==="latitudinal",a)h.poleAxis.value=a;let{_lodMax:P}=this;h.dTheta.value=m,h.mipInt.value=P-n;let S=this._sizeLods[i],T=3*S*(i>P-As?i-P+As:0),N=4*(this._cubeSize-S);so(t,T,N,3*S,2*S),o.setRenderTarget(t),o.render(d,Cc)}}function i0(e){let t=[],n=[],i=[],s=e,r=e-As+1+Jd.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);n.push(o);let l=1/o;if(a>e-As)l=Jd[a-e+As-1];else if(a===0)l=0;i.push(l);let c=1/(o-2),d=-c,h=1+c,f=[d,d,h,d,h,h,d,d,h,h,d,h],m=6,b=6,_=3,u=2,p=1,P=new Float32Array(_*b*m),S=new Float32Array(u*b*m),T=new Float32Array(p*b*m);for(let C=0;C<m;C++){let D=C%3*2/3-1,G=C>2?0:-1,w=[D,G,0,D+0.6666666666666666,G,0,D+0.6666666666666666,G+1,0,D,G,0,D+0.6666666666666666,G+1,0,D,G+1,0];P.set(w,_*b*C),S.set(f,u*b*C);let M=[C,C,C,C,C,C];T.set(M,p*b*C)}let N=new nn;if(N.setAttribute("position",new ln(P,_)),N.setAttribute("uv",new ln(S,u)),N.setAttribute("faceIndex",new ln(T,p)),t.push(N),s>As)s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function jd(e,t,n){let i=new Zn(e,t,n);return i.texture.mapping=or,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function so(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function s0(e,t,n){let i=new Float32Array(Wi),s=new k(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:Wi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Uc(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function eu(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uc(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function tu(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Uc(){return`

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
	`}function r0(e){let t=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===_s||l===ka,d=l===ys||l===Li;if(c||d){let h=t.get(o),f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f){if(n===null)n=new Tr(e);return h=c?n.fromEquirectangular(o,h):n.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture}else if(h!==void 0)return h.texture;else{let m=o.image;if(c&&m&&m.height>0||d&&m&&s(m)){if(n===null)n=new Tr(e);return h=c?n.fromEquirectangular(o):n.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",r),h.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let d=0;d<c;d++)if(o[d]!==void 0)l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);if(c!==void 0)t.delete(l),c.dispose()}function a(){if(t=new WeakMap,n!==null)n.dispose(),n=null}return{get:i,dispose:a}}function a0(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)ps("THREE.WebGLRenderer: "+i+" extension not supported.");return s}}}function o0(e,t,n,i){let s={},r=new WeakMap;function a(h){let f=h.target;if(f.index!==null)t.remove(f.index);for(let b in f.attributes)t.remove(f.attributes[b]);f.removeEventListener("dispose",a),delete s[f.id];let m=r.get(f);if(m)t.remove(m),r.delete(f);if(i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0)delete f._maxInstanceCount;n.memory.geometries--}function o(h,f){if(s[f.id]===!0)return f;return f.addEventListener("dispose",a),s[f.id]=!0,n.memory.geometries++,f}function l(h){let f=h.attributes;for(let m in f)t.update(f[m],e.ARRAY_BUFFER)}function c(h){let f=[],m=h.index,b=h.attributes.position,_=0;if(m!==null){let P=m.array;_=m.version;for(let S=0,T=P.length;S<T;S+=3){let N=P[S+0],C=P[S+1],D=P[S+2];f.push(N,C,C,D,D,N)}}else if(b!==void 0){let P=b.array;_=b.version;for(let S=0,T=P.length/3-1;S<T;S+=3){let N=S+0,C=S+1,D=S+2;f.push(N,C,C,D,D,N)}}else return;let u=new((rc(f))?$a:Xa)(f,1);u.version=_;let p=r.get(h);if(p)t.remove(p);r.set(h,u)}function d(h){let f=r.get(h);if(f){let m=h.index;if(m!==null){if(f.version<m.version)c(h)}}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:d}}function l0(e,t,n){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,m){e.drawElements(i,m,r,f*a),n.update(m,i,1)}function c(f,m,b){if(b===0)return;e.drawElementsInstanced(i,m,r,f*a,b),n.update(m,i,b)}function d(f,m,b){if(b===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,f,0,b);let u=0;for(let p=0;p<b;p++)u+=m[p];n.update(u,i,1)}function h(f,m,b,_){if(b===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<f.length;p++)c(f[p]/a,m[p],_[p]);else{u.multiDrawElementsInstancedWEBGL(i,m,0,r,f,0,_,0,b);let p=0;for(let P=0;P<b;P++)p+=m[P]*_[P];n.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function c0(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function h0(e,t,n){let i=new WeakMap,s=new _t;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0,f=i.get(o);if(f===void 0||f.count!==h){let w=function(){D.dispose(),i.delete(o),o.removeEventListener("dispose",w)};if(f!==void 0)f.texture.dispose();let m=o.morphAttributes.position!==void 0,b=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],P=o.morphAttributes.color||[],S=0;if(m===!0)S=1;if(b===!0)S=2;if(_===!0)S=3;let T=o.attributes.position.count*S,N=1;if(T>t.maxTextureSize)N=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize;let C=new Float32Array(T*N*4*h),D=new Va(C,T,N,h);D.type=ui,D.needsUpdate=!0;let G=S*4;for(let M=0;M<h;M++){let R=u[M],W=p[M],H=P[M],V=T*N*4*M;for(let te=0;te<R.count;te++){let Z=te*G;if(m===!0)s.fromBufferAttribute(R,te),C[V+Z+0]=s.x,C[V+Z+1]=s.y,C[V+Z+2]=s.z,C[V+Z+3]=0;if(b===!0)s.fromBufferAttribute(W,te),C[V+Z+4]=s.x,C[V+Z+5]=s.y,C[V+Z+6]=s.z,C[V+Z+7]=0;if(_===!0)s.fromBufferAttribute(H,te),C[V+Z+8]=s.x,C[V+Z+9]=s.y,C[V+Z+10]=s.z,C[V+Z+11]=H.itemSize===4?s.w:1}}f={count:h,texture:D,size:new st(T,N)},i.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];let b=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(e,"morphTargetBaseInfluence",b),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",f.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",f.size)}return{update:r}}function d0(e,t,n,i){let s=new WeakMap;function r(l){let c=i.render.frame,d=l.geometry,h=t.get(l,d);if(s.get(h)!==c)t.update(h),s.set(h,c);if(l.isInstancedMesh){if(l.hasEventListener("dispose",o)===!1)l.addEventListener("dispose",o);if(s.get(l)!==c){if(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null)n.update(l.instanceColor,e.ARRAY_BUFFER);s.set(l,c)}}if(l.isSkinnedMesh){let f=l.skeleton;if(s.get(f)!==c)f.update(),s.set(f,c)}return h}function a(){s=new WeakMap}function o(l){let c=l.target;if(c.removeEventListener("dispose",o),n.remove(c.instanceMatrix),c.instanceColor!==null)n.remove(c.instanceColor)}return{update:r,dispose:a}}var xu=new jt,nu=new Ka(1,1),bu=new Va,Su=new lc,Mu=new Ya,iu=[],su=[],ru=new Float32Array(16),au=new Float32Array(9),ou=new Float32Array(4);function Cs(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=iu[s];if(r===void 0)r=new Float32Array(s),iu[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function zt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Ht(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function ao(e,t){let n=su[t];if(n===void 0)n=new Int32Array(t),su[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function u0(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function f0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(zt(n,t))return;e.uniform2fv(this.addr,t),Ht(n,t)}}function p0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(zt(n,t))return;e.uniform3fv(this.addr,t),Ht(n,t)}}function m0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(zt(n,t))return;e.uniform4fv(this.addr,t),Ht(n,t)}}function g0(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(zt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ht(n,t)}else{if(zt(n,i))return;ou.set(i),e.uniformMatrix2fv(this.addr,!1,ou),Ht(n,i)}}function y0(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(zt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ht(n,t)}else{if(zt(n,i))return;au.set(i),e.uniformMatrix3fv(this.addr,!1,au),Ht(n,i)}}function _0(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(zt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ht(n,t)}else{if(zt(n,i))return;ru.set(i),e.uniformMatrix4fv(this.addr,!1,ru),Ht(n,i)}}function v0(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function x0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(zt(n,t))return;e.uniform2iv(this.addr,t),Ht(n,t)}}function b0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(zt(n,t))return;e.uniform3iv(this.addr,t),Ht(n,t)}}function S0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(zt(n,t))return;e.uniform4iv(this.addr,t),Ht(n,t)}}function M0(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function w0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(zt(n,t))return;e.uniform2uiv(this.addr,t),Ht(n,t)}}function E0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(zt(n,t))return;e.uniform3uiv(this.addr,t),Ht(n,t)}}function T0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(zt(n,t))return;e.uniform4uiv(this.addr,t),Ht(n,t)}}function A0(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)nu.compareFunction=nc,r=nu;else r=xu;n.setTexture2D(t||r,s)}function C0(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||Su,s)}function R0(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTextureCube(t||Mu,s)}function P0(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||bu,s)}function I0(e){switch(e){case 5126:return u0;case 35664:return f0;case 35665:return p0;case 35666:return m0;case 35674:return g0;case 35675:return y0;case 35676:return _0;case 5124:case 35670:return v0;case 35667:case 35671:return x0;case 35668:case 35672:return b0;case 35669:case 35673:return S0;case 5125:return M0;case 36294:return w0;case 36295:return E0;case 36296:return T0;case 35678:case 36198:case 36298:case 36306:case 35682:return A0;case 35679:case 36299:case 36307:return C0;case 35680:case 36300:case 36308:case 36293:return R0;case 36289:case 36303:case 36311:case 36292:return P0}}function L0(e,t){e.uniform1fv(this.addr,t)}function D0(e,t){let n=Cs(t,this.size,2);e.uniform2fv(this.addr,n)}function N0(e,t){let n=Cs(t,this.size,3);e.uniform3fv(this.addr,n)}function U0(e,t){let n=Cs(t,this.size,4);e.uniform4fv(this.addr,n)}function F0(e,t){let n=Cs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function k0(e,t){let n=Cs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function O0(e,t){let n=Cs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function B0(e,t){e.uniform1iv(this.addr,t)}function z0(e,t){e.uniform2iv(this.addr,t)}function H0(e,t){e.uniform3iv(this.addr,t)}function G0(e,t){e.uniform4iv(this.addr,t)}function W0(e,t){e.uniform1uiv(this.addr,t)}function V0(e,t){e.uniform2uiv(this.addr,t)}function X0(e,t){e.uniform3uiv(this.addr,t)}function $0(e,t){e.uniform4uiv(this.addr,t)}function q0(e,t,n){let i=this.cache,s=t.length,r=ao(n,s);if(!zt(i,r))e.uniform1iv(this.addr,r),Ht(i,r);for(let a=0;a!==s;++a)n.setTexture2D(t[a]||xu,r[a])}function Y0(e,t,n){let i=this.cache,s=t.length,r=ao(n,s);if(!zt(i,r))e.uniform1iv(this.addr,r),Ht(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||Su,r[a])}function Z0(e,t,n){let i=this.cache,s=t.length,r=ao(n,s);if(!zt(i,r))e.uniform1iv(this.addr,r),Ht(i,r);for(let a=0;a!==s;++a)n.setTextureCube(t[a]||Mu,r[a])}function J0(e,t,n){let i=this.cache,s=t.length,r=ao(n,s);if(!zt(i,r))e.uniform1iv(this.addr,r),Ht(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||bu,r[a])}function K0(e){switch(e){case 5126:return L0;case 35664:return D0;case 35665:return N0;case 35666:return U0;case 35674:return F0;case 35675:return k0;case 35676:return O0;case 5124:case 35670:return B0;case 35667:case 35671:return z0;case 35668:case 35672:return H0;case 35669:case 35673:return G0;case 5125:return W0;case 36294:return V0;case 36295:return X0;case 36296:return $0;case 35678:case 36198:case 36298:case 36306:case 35682:return q0;case 35679:case 36299:case 36307:return Y0;case 35680:case 36300:case 36308:case 36293:return Z0;case 36289:case 36303:case 36311:case 36292:return J0}}class wu{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=I0(t.type)}}class Eu{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=K0(t.type)}}class Tu{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var Dc=/(\w+)(\])?(\[|\.)?/g;function lu(e,t){e.seq.push(t),e.map[t.id]=t}function Q0(e,t,n){let i=e.name,s=i.length;Dc.lastIndex=0;while(!0){let r=Dc.exec(i),a=Dc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){lu(n,c===void 0?new wu(o,e,t):new Eu(o,e,t));break}else{let h=n.map[o];if(h===void 0)h=new Tu(o),lu(n,h);n=h}}}class Er{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),r=e.getUniformLocation(t,s.name);Q0(s,r,this)}}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function cu(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var j0=37297,ey=0;function ty(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var hu=new Je;function ny(e){lt._getMatrix(hu,lt.workingColorSpace,e);let t=`mat3( ${hu.elements.map((n)=>n.toFixed(4))} )`;switch(lt.getTransfer(e)){case tc:return[t,"LinearTransferOETF"];case Et:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function du(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+ty(e.getShaderSource(t),o)}else return r}function iy(e,t){let n=ny(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function sy(e,t){let n;switch(t){case pd:n="Linear";break;case md:n="Reinhard";break;case gd:n="Cineon";break;case Fa:n="ACESFilmic";break;case _d:n="AgX";break;case vd:n="Neutral";break;case yd:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var ro=new k;function ry(){lt.getLuminanceCoefficients(ro);let e=ro.x.toFixed(4),t=ro.y.toFixed(4),n=ro.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function ay(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wr).join(`
`)}function oy(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function ly(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function wr(e){return e!==""}function uu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function fu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nc(e){return e.replace(cy,dy)}var hy=new Map;function dy(e,t){let n=Qe[t];if(n===void 0){let i=hy.get(t);if(i!==void 0)n=Qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw Error("Can not resolve #include <"+t+">")}return Nc(n)}var uy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pu(e){return e.replace(uy,fy)}function fy(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mu(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}function py(e){let t="SHADOWMAP_TYPE_BASIC";if(e.shadowMapType===yl)t="SHADOWMAP_TYPE_PCF";else if(e.shadowMapType===Vh)t="SHADOWMAP_TYPE_PCF_SOFT";else if(e.shadowMapType===Un)t="SHADOWMAP_TYPE_VSM";return t}function my(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case ys:case Li:t="ENVMAP_TYPE_CUBE";break;case or:t="ENVMAP_TYPE_CUBE_UV";break}return t}function gy(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case Li:t="ENVMAP_MODE_REFRACTION";break}return t}function yy(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case dd:t="ENVMAP_BLENDING_MULTIPLY";break;case ud:t="ENVMAP_BLENDING_MIX";break;case fd:t="ENVMAP_BLENDING_ADD";break}return t}function _y(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function vy(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=py(n),c=my(n),d=gy(n),h=yy(n),f=_y(n),m=ay(n),b=oy(r),_=s.createProgram(),u,p,P=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(u=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b].filter(wr).join(`
`),u.length>0)u+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b].filter(wr).join(`
`),p.length>0)p+=`
`}else u=[mu(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(wr).join(`
`),p=[mu(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+d:"",n.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Yn?"#define TONE_MAPPING":"",n.toneMapping!==Yn?Qe.tonemapping_pars_fragment:"",n.toneMapping!==Yn?sy("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,iy("linearToOutputTexel",n.outputColorSpace),ry(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(wr).join(`
`);if(a=Nc(a),a=uu(a,n),a=fu(a,n),o=Nc(o),o=uu(o,n),o=fu(o,n),a=pu(a),o=pu(o),n.isRawShaderMaterial!==!0)P=`#version 300 es
`,u=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,p=["#define varying in",n.glslVersion===ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let S=P+u+a,T=P+p+o,N=cu(s,s.VERTEX_SHADER,S),C=cu(s,s.FRAGMENT_SHADER,T);if(s.attachShader(_,N),s.attachShader(_,C),n.index0AttributeName!==void 0)s.bindAttribLocation(_,0,n.index0AttributeName);else if(n.morphTargets===!0)s.bindAttribLocation(_,0,"position");s.linkProgram(_);function D(R){if(e.debug.checkShaderErrors){let W=s.getProgramInfoLog(_)||"",H=s.getShaderInfoLog(N)||"",V=s.getShaderInfoLog(C)||"",te=W.trim(),Z=H.trim(),ae=V.trim(),X=!0,fe=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(X=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,_,N,C);else{let ve=du(s,N,"vertex"),We=du(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+te+`
`+ve+`
`+We)}else if(te!=="")console.warn("THREE.WebGLProgram: Program Info Log:",te);else if(Z===""||ae==="")fe=!1;if(fe)R.diagnostics={runnable:X,programLog:te,vertexShader:{log:Z,prefix:u},fragmentShader:{log:ae,prefix:p}}}s.deleteShader(N),s.deleteShader(C),G=new Er(s,_),w=ly(s,_)}let G;this.getUniforms=function(){if(G===void 0)D(this);return G};let w;this.getAttributes=function(){if(w===void 0)D(this);return w};let M=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(M===!1)M=s.getProgramParameter(_,j0);return M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ey++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=N,this.fragmentShader=C,this}var xy=0;class Au{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let{vertexShader:t,fragmentShader:n}=e,i=this._getShaderStage(t),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);if(r.has(i)===!1)r.add(i),i.usedTimes++;if(r.has(s)===!1)r.add(s),s.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new Cu(e),t.set(e,n);return n}}class Cu{constructor(e){this.id=xy++,this.code=e,this.usedTimes=0}}function by(e,t,n,i,s,r,a){let o=new gr,l=new Au,c=new Set,d=[],{logarithmicDepthBuffer:h,vertexTextures:f,precision:m}=s,b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){if(c.add(w),w===0)return"uv";return`uv${w}`}function u(w,M,R,W,H){let V=W.fog,te=H.geometry,Z=w.isMeshStandardMaterial?W.environment:null,ae=(w.isMeshStandardMaterial?n:t).get(w.envMap||Z),X=!!ae&&ae.mapping===or?ae.image.height:null,fe=b[w.type];if(w.precision!==null){if(m=s.getMaxPrecision(w.precision),m!==w.precision)console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",m,"instead.")}let ve=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,We=ve!==void 0?ve.length:0,tt=0;if(te.morphAttributes.position!==void 0)tt=1;if(te.morphAttributes.normal!==void 0)tt=2;if(te.morphAttributes.color!==void 0)tt=3;let Rt,at,Q,ue;if(fe){let rt=On[fe];Rt=rt.vertexShader,at=rt.fragmentShader}else Rt=w.vertexShader,at=w.fragmentShader,l.update(w),Q=l.getVertexShaderID(w),ue=l.getFragmentShaderID(w);let ce=e.getRenderTarget(),Ie=e.state.buffers.depth.getReversed(),Ve=H.isInstancedMesh===!0,Xe=H.isBatchedMesh===!0,Lt=!!w.map,A=!!w.matcap,gt=!!ae,$e=!!w.aoMap,ze=!!w.lightMap,Me=!!w.bumpMap,bt=!!w.normalMap,De=!!w.displacementMap,Ue=!!w.emissiveMap,Ut=!!w.metalnessMap,Ct=!!w.roughnessMap,Pt=w.anisotropy>0,E=w.clearcoat>0,y=w.dispersion>0,O=w.iridescence>0,K=w.sheen>0,ie=w.transmission>0,q=Pt&&!!w.anisotropyMap,we=E&&!!w.clearcoatMap,oe=E&&!!w.clearcoatNormalMap,Ce=E&&!!w.clearcoatRoughnessMap,He=O&&!!w.iridescenceMap,re=O&&!!w.iridescenceThicknessMap,ye=K&&!!w.sheenColorMap,Re=K&&!!w.sheenRoughnessMap,Le=!!w.specularMap,_e=!!w.specularColorMap,Ye=!!w.specularIntensityMap,I=ie&&!!w.transmissionMap,pe=ie&&!!w.thicknessMap,le=!!w.gradientMap,be=!!w.alphaMap,se=w.alphaTest>0,J=!!w.alphaHash,Ae=!!w.extensions,Oe=Yn;if(w.toneMapped){if(ce===null||ce.isXRRenderTarget===!0)Oe=e.toneMapping}let ht={shaderID:fe,shaderType:w.type,shaderName:w.name,vertexShader:Rt,fragmentShader:at,defines:w.defines,customVertexShaderID:Q,customFragmentShaderID:ue,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:m,batching:Xe,batchingColor:Xe&&H._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&H.instanceColor!==null,instancingMorph:Ve&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ce===null?e.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:ur,alphaToCoverage:!!w.alphaToCoverage,map:Lt,matcap:A,envMap:gt,envMapMode:gt&&ae.mapping,envMapCubeUVHeight:X,aoMap:$e,lightMap:ze,bumpMap:Me,normalMap:bt,displacementMap:f&&De,emissiveMap:Ue,normalMapObjectSpace:bt&&w.normalMapType===Nd,normalMapTangentSpace:bt&&w.normalMapType===Dd,metalnessMap:Ut,roughnessMap:Ct,anisotropy:Pt,anisotropyMap:q,clearcoat:E,clearcoatMap:we,clearcoatNormalMap:oe,clearcoatRoughnessMap:Ce,dispersion:y,iridescence:O,iridescenceMap:He,iridescenceThicknessMap:re,sheen:K,sheenColorMap:ye,sheenRoughnessMap:Re,specularMap:Le,specularColorMap:_e,specularIntensityMap:Ye,transmission:ie,transmissionMap:I,thicknessMap:pe,gradientMap:le,opaque:w.transparent===!1&&w.blending===rr&&w.alphaToCoverage===!1,alphaMap:be,alphaTest:se,alphaHash:J,combine:w.combine,mapUv:Lt&&_(w.map.channel),aoMapUv:$e&&_(w.aoMap.channel),lightMapUv:ze&&_(w.lightMap.channel),bumpMapUv:Me&&_(w.bumpMap.channel),normalMapUv:bt&&_(w.normalMap.channel),displacementMapUv:De&&_(w.displacementMap.channel),emissiveMapUv:Ue&&_(w.emissiveMap.channel),metalnessMapUv:Ut&&_(w.metalnessMap.channel),roughnessMapUv:Ct&&_(w.roughnessMap.channel),anisotropyMapUv:q&&_(w.anisotropyMap.channel),clearcoatMapUv:we&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:oe&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:He&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:re&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:Re&&_(w.sheenRoughnessMap.channel),specularMapUv:Le&&_(w.specularMap.channel),specularColorMapUv:_e&&_(w.specularColorMap.channel),specularIntensityMapUv:Ye&&_(w.specularIntensityMap.channel),transmissionMapUv:I&&_(w.transmissionMap.channel),thicknessMapUv:pe&&_(w.thicknessMap.channel),alphaMapUv:be&&_(w.alphaMap.channel),vertexTangents:!!te.attributes.tangent&&(bt||Pt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!te.attributes.uv&&(Lt||be),fog:!!V,useFog:w.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Ie,skinning:H.isSkinnedMesh===!0,morphTargets:te.morphAttributes.position!==void 0,morphNormals:te.morphAttributes.normal!==void 0,morphColors:te.morphAttributes.color!==void 0,morphTargetsCount:We,morphTextureStride:tt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:Oe,decodeVideoTexture:Lt&&w.map.isVideoTexture===!0&&lt.getTransfer(w.map.colorSpace)===Et,decodeVideoTextureEmissive:Ue&&w.emissiveMap.isVideoTexture===!0&&lt.getTransfer(w.emissiveMap.colorSpace)===Et,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===cn,flipSided:w.side===yn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ae&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&w.extensions.multiDraw===!0||Xe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ht.vertexUv1s=c.has(1),ht.vertexUv2s=c.has(2),ht.vertexUv3s=c.has(3),c.clear(),ht}function p(w){let M=[];if(w.shaderID)M.push(w.shaderID);else M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID);if(w.defines!==void 0)for(let R in w.defines)M.push(R),M.push(w.defines[R]);if(w.isRawShaderMaterial===!1)P(M,w),S(M,w),M.push(e.outputColorSpace);return M.push(w.customProgramCacheKey),M.join()}function P(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function S(w,M){if(o.disableAll(),M.supportsVertexTextures)o.enable(0);if(M.instancing)o.enable(1);if(M.instancingColor)o.enable(2);if(M.instancingMorph)o.enable(3);if(M.matcap)o.enable(4);if(M.envMap)o.enable(5);if(M.normalMapObjectSpace)o.enable(6);if(M.normalMapTangentSpace)o.enable(7);if(M.clearcoat)o.enable(8);if(M.iridescence)o.enable(9);if(M.alphaTest)o.enable(10);if(M.vertexColors)o.enable(11);if(M.vertexAlphas)o.enable(12);if(M.vertexUv1s)o.enable(13);if(M.vertexUv2s)o.enable(14);if(M.vertexUv3s)o.enable(15);if(M.vertexTangents)o.enable(16);if(M.anisotropy)o.enable(17);if(M.alphaHash)o.enable(18);if(M.batching)o.enable(19);if(M.dispersion)o.enable(20);if(M.batchingColor)o.enable(21);if(M.gradientMap)o.enable(22);if(w.push(o.mask),o.disableAll(),M.fog)o.enable(0);if(M.useFog)o.enable(1);if(M.flatShading)o.enable(2);if(M.logarithmicDepthBuffer)o.enable(3);if(M.reversedDepthBuffer)o.enable(4);if(M.skinning)o.enable(5);if(M.morphTargets)o.enable(6);if(M.morphNormals)o.enable(7);if(M.morphColors)o.enable(8);if(M.premultipliedAlpha)o.enable(9);if(M.shadowMapEnabled)o.enable(10);if(M.doubleSided)o.enable(11);if(M.flipSided)o.enable(12);if(M.useDepthPacking)o.enable(13);if(M.dithering)o.enable(14);if(M.transmission)o.enable(15);if(M.sheen)o.enable(16);if(M.opaque)o.enable(17);if(M.pointsUvs)o.enable(18);if(M.decodeVideoTexture)o.enable(19);if(M.decodeVideoTextureEmissive)o.enable(20);if(M.alphaToCoverage)o.enable(21);w.push(o.mask)}function T(w){let M=b[w.type],R;if(M){let W=On[M];R=Xd.clone(W.uniforms)}else R=w.uniforms;return R}function N(w,M){let R;for(let W=0,H=d.length;W<H;W++){let V=d[W];if(V.cacheKey===M){R=V,++R.usedTimes;break}}if(R===void 0)R=new vy(e,M,w,r),d.push(R);return R}function C(w){if(--w.usedTimes===0){let M=d.indexOf(w);d[M]=d[d.length-1],d.pop(),w.destroy()}}function D(w){l.remove(w)}function G(){l.dispose()}return{getParameters:u,getProgramCacheKey:p,getUniforms:T,acquireProgram:N,releaseProgram:C,releaseShaderCache:D,programs:d,dispose:G}}function Sy(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function My(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function gu(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function yu(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(h,f,m,b,_,u){let p=e[t];if(p===void 0)p={id:h.id,object:h,geometry:f,material:m,groupOrder:b,renderOrder:h.renderOrder,z:_,group:u},e[t]=p;else p.id=h.id,p.object=h,p.geometry=f,p.material=m,p.groupOrder=b,p.renderOrder=h.renderOrder,p.z=_,p.group=u;return t++,p}function o(h,f,m,b,_,u){let p=a(h,f,m,b,_,u);if(m.transmission>0)i.push(p);else if(m.transparent===!0)s.push(p);else n.push(p)}function l(h,f,m,b,_,u){let p=a(h,f,m,b,_,u);if(m.transmission>0)i.unshift(p);else if(m.transparent===!0)s.unshift(p);else n.unshift(p)}function c(h,f){if(n.length>1)n.sort(h||My);if(i.length>1)i.sort(f||gu);if(s.length>1)s.sort(f||gu)}function d(){for(let h=t,f=e.length;h<f;h++){let m=e[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:d,sort:c}}function wy(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new yu,e.set(i,[a]);else if(s>=r.length)a=new yu,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function Ey(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new k,color:new nt};break;case"SpotLight":n={position:new k,direction:new k,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new k,color:new nt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new k,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":n={color:new nt,position:new k,halfWidth:new k,halfHeight:new k};break}return e[t.id]=n,n}}}function Ty(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var Ay=0;function Cy(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Ry(e){let t=new Ey,n=Ty(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);let s=new k,r=new At,a=new At;function o(c){let d=0,h=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let m=0,b=0,_=0,u=0,p=0,P=0,S=0,T=0,N=0,C=0,D=0;c.sort(Cy);for(let w=0,M=c.length;w<M;w++){let R=c[w],{color:W,intensity:H,distance:V}=R,te=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)d+=W.r*H,h+=W.g*H,f+=W.b*H;else if(R.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(R.sh.coefficients[Z],H);D++}else if(R.isDirectionalLight){let Z=t.get(R);if(Z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ae=R.shadow,X=n.get(R);X.shadowIntensity=ae.intensity,X.shadowBias=ae.bias,X.shadowNormalBias=ae.normalBias,X.shadowRadius=ae.radius,X.shadowMapSize=ae.mapSize,i.directionalShadow[m]=X,i.directionalShadowMap[m]=te,i.directionalShadowMatrix[m]=R.shadow.matrix,P++}i.directional[m]=Z,m++}else if(R.isSpotLight){let Z=t.get(R);Z.position.setFromMatrixPosition(R.matrixWorld),Z.color.copy(W).multiplyScalar(H),Z.distance=V,Z.coneCos=Math.cos(R.angle),Z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),Z.decay=R.decay,i.spot[_]=Z;let ae=R.shadow;if(R.map){if(i.spotLightMap[N]=R.map,N++,ae.updateMatrices(R),R.castShadow)C++}if(i.spotLightMatrix[_]=ae.matrix,R.castShadow){let X=n.get(R);X.shadowIntensity=ae.intensity,X.shadowBias=ae.bias,X.shadowNormalBias=ae.normalBias,X.shadowRadius=ae.radius,X.shadowMapSize=ae.mapSize,i.spotShadow[_]=X,i.spotShadowMap[_]=te,T++}_++}else if(R.isRectAreaLight){let Z=t.get(R);Z.color.copy(W).multiplyScalar(H),Z.halfWidth.set(R.width*0.5,0,0),Z.halfHeight.set(0,R.height*0.5,0),i.rectArea[u]=Z,u++}else if(R.isPointLight){let Z=t.get(R);if(Z.color.copy(R.color).multiplyScalar(R.intensity),Z.distance=R.distance,Z.decay=R.decay,R.castShadow){let ae=R.shadow,X=n.get(R);X.shadowIntensity=ae.intensity,X.shadowBias=ae.bias,X.shadowNormalBias=ae.normalBias,X.shadowRadius=ae.radius,X.shadowMapSize=ae.mapSize,X.shadowCameraNear=ae.camera.near,X.shadowCameraFar=ae.camera.far,i.pointShadow[b]=X,i.pointShadowMap[b]=te,i.pointShadowMatrix[b]=R.shadow.matrix,S++}i.point[b]=Z,b++}else if(R.isHemisphereLight){let Z=t.get(R);Z.skyColor.copy(R.color).multiplyScalar(H),Z.groundColor.copy(R.groundColor).multiplyScalar(H),i.hemi[p]=Z,p++}}if(u>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=me.LTC_FLOAT_1,i.rectAreaLTC2=me.LTC_FLOAT_2;else i.rectAreaLTC1=me.LTC_HALF_1,i.rectAreaLTC2=me.LTC_HALF_2;i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=f;let G=i.hash;if(G.directionalLength!==m||G.pointLength!==b||G.spotLength!==_||G.rectAreaLength!==u||G.hemiLength!==p||G.numDirectionalShadows!==P||G.numPointShadows!==S||G.numSpotShadows!==T||G.numSpotMaps!==N||G.numLightProbes!==D)i.directional.length=m,i.spot.length=_,i.rectArea.length=u,i.point.length=b,i.hemi.length=p,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=P,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=T+N-C,i.spotLightMap.length=N,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=D,G.directionalLength=m,G.pointLength=b,G.spotLength=_,G.rectAreaLength=u,G.hemiLength=p,G.numDirectionalShadows=P,G.numPointShadows=S,G.numSpotShadows=T,G.numSpotMaps=N,G.numLightProbes=D,i.version=Ay++}function l(c,d){let h=0,f=0,m=0,b=0,_=0,u=d.matrixWorldInverse;for(let p=0,P=c.length;p<P;p++){let S=c[p];if(S.isDirectionalLight){let T=i.directional[h];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(u),h++}else if(S.isSpotLight){let T=i.spot[m];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(u),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(u),m++}else if(S.isRectAreaLight){let T=i.rectArea[b];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(u),a.identity(),r.copy(S.matrixWorld),r.premultiply(u),a.extractRotation(r),T.halfWidth.set(S.width*0.5,0,0),T.halfHeight.set(0,S.height*0.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),b++}else if(S.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(u),f++}else if(S.isHemisphereLight){let T=i.hemi[_];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(u),_++}}}return{setup:o,setupView:l,state:i}}function _u(e){let t=new Ry(e),n=[],i=[];function s(d){c.camera=d,n.length=0,i.length=0}function r(d){n.push(d)}function a(d){i.push(d)}function o(){t.setup(n)}function l(d){t.setupView(n,d)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Py(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new _u(e),t.set(s,[o]);else if(r>=a.length)o=new _u(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var Iy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ly=`uniform sampler2D shadow_pass;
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
}`;function Dy(e,t,n){let i=new vr,s=new st,r=new st,a=new _t,o=new uc({depthPacking:Ld}),l=new fc,c={},d=n.maxTextureSize,h={[ms]:yn,[yn]:ms,[cn]:cn},f=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:Iy,fragmentShader:Ly}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let b=new nn;b.setAttribute("position",new ln(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let _=new ke(b,f),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yl;let p=this.type;this.render=function(C,D,G){if(u.enabled===!1)return;if(u.autoUpdate===!1&&u.needsUpdate===!1)return;if(C.length===0)return;let w=e.getRenderTarget(),M=e.getActiveCubeFace(),R=e.getActiveMipmapLevel(),W=e.state;if(W.setBlending(hi),W.buffers.depth.getReversed()===!0)W.buffers.color.setClear(0,0,0,0);else W.buffers.color.setClear(1,1,1,1);W.buffers.depth.setTest(!0),W.setScissorTest(!1);let H=p!==Un&&this.type===Un,V=p===Un&&this.type!==Un;for(let te=0,Z=C.length;te<Z;te++){let ae=C[te],X=ae.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",ae,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let fe=X.getFrameExtents();if(s.multiply(fe),r.copy(X.mapSize),s.x>d||s.y>d){if(s.x>d)r.x=Math.floor(d/fe.x),s.x=r.x*fe.x,X.mapSize.x=r.x;if(s.y>d)r.y=Math.floor(d/fe.y),s.y=r.y*fe.y,X.mapSize.y=r.y}if(X.map===null||H===!0||V===!0){let We=this.type!==Un?{minFilter:vs,magFilter:vs}:{};if(X.map!==null)X.map.dispose();X.map=new Zn(s.x,s.y,We),X.map.texture.name=ae.name+".shadowMap",X.camera.updateProjectionMatrix()}e.setRenderTarget(X.map),e.clear();let ve=X.getViewportCount();for(let We=0;We<ve;We++){let tt=X.getViewport(We);a.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),W.viewport(a),X.updateMatrices(ae,We),i=X.getFrustum(),T(D,G,X.camera,ae,this.type)}if(X.isPointLightShadow!==!0&&this.type===Un)P(X,G);X.needsUpdate=!1}p=this.type,u.needsUpdate=!1,e.setRenderTarget(w,M,R)};function P(C,D){let G=t.update(_);if(f.defines.VSM_SAMPLES!==C.blurSamples)f.defines.VSM_SAMPLES=C.blurSamples,m.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0;if(C.mapPass===null)C.mapPass=new Zn(s.x,s.y);f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,e.setRenderTarget(C.mapPass),e.clear(),e.renderBufferDirect(D,null,G,f,_,null),m.uniforms.shadow_pass.value=C.mapPass.texture,m.uniforms.resolution.value=C.mapSize,m.uniforms.radius.value=C.radius,e.setRenderTarget(C.map),e.clear(),e.renderBufferDirect(D,null,G,m,_,null)}function S(C,D,G,w){let M=null,R=G.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(R!==void 0)M=R;else if(M=G.isPointLight===!0?l:o,e.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let W=M.uuid,H=D.uuid,V=c[W];if(V===void 0)V={},c[W]=V;let te=V[H];if(te===void 0)te=M.clone(),V[H]=te,D.addEventListener("dispose",N);M=te}if(M.visible=D.visible,M.wireframe=D.wireframe,w===Un)M.side=D.shadowSide!==null?D.shadowSide:D.side;else M.side=D.shadowSide!==null?D.shadowSide:h[D.side];if(M.alphaMap=D.alphaMap,M.alphaTest=D.alphaToCoverage===!0?0.5:D.alphaTest,M.map=D.map,M.clipShadows=D.clipShadows,M.clippingPlanes=D.clippingPlanes,M.clipIntersection=D.clipIntersection,M.displacementMap=D.displacementMap,M.displacementScale=D.displacementScale,M.displacementBias=D.displacementBias,M.wireframeLinewidth=D.wireframeLinewidth,M.linewidth=D.linewidth,G.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let W=e.properties.get(M);W.light=G}return M}function T(C,D,G,w,M){if(C.visible===!1)return;if(C.layers.test(D.layers)&&(C.isMesh||C.isLine||C.isPoints)){if((C.castShadow||C.receiveShadow&&M===Un)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,C.matrixWorld);let H=t.update(C),V=C.material;if(Array.isArray(V)){let te=H.groups;for(let Z=0,ae=te.length;Z<ae;Z++){let X=te[Z],fe=V[X.materialIndex];if(fe&&fe.visible){let ve=S(C,fe,w,M);C.onBeforeShadow(e,C,D,G,H,ve,X),e.renderBufferDirect(G,null,H,ve,C,X),C.onAfterShadow(e,C,D,G,H,ve,X)}}}else if(V.visible){let te=S(C,V,w,M);C.onBeforeShadow(e,C,D,G,H,te,null),e.renderBufferDirect(G,null,H,te,C,null),C.onAfterShadow(e,C,D,G,H,te,null)}}}let W=C.children;for(let H=0,V=W.length;H<V;H++)T(W[H],D,G,w,M)}function N(C){C.target.removeEventListener("dispose",N);for(let G in c){let w=c[G],M=C.target.uuid;if(M in w)w[M].dispose(),delete w[M]}}}var Ny={[Ra]:Pa,[Ia]:Na,[La]:Ua,[ar]:Da,[Pa]:Ra,[Na]:Ia,[Ua]:La,[Da]:ar};function Uy(e,t){function n(){let I=!1,pe=new _t,le=null,be=new _t(0,0,0,0);return{setMask:function(se){if(le!==se&&!I)e.colorMask(se,se,se,se),le=se},setLocked:function(se){I=se},setClear:function(se,J,Ae,Oe,ht){if(ht===!0)se*=Oe,J*=Oe,Ae*=Oe;if(pe.set(se,J,Ae,Oe),be.equals(pe)===!1)e.clearColor(se,J,Ae,Oe),be.copy(pe)},reset:function(){I=!1,le=null,be.set(-1,0,0,0)}}}function i(){let I=!1,pe=!1,le=null,be=null,se=null;return{setReversed:function(J){if(pe!==J){let Ae=t.get("EXT_clip_control");if(J)Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT);else Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT);pe=J;let Oe=se;se=null,this.setClear(Oe)}},getReversed:function(){return pe},setTest:function(J){if(J)ce(e.DEPTH_TEST);else Ie(e.DEPTH_TEST)},setMask:function(J){if(le!==J&&!I)e.depthMask(J),le=J},setFunc:function(J){if(pe)J=Ny[J];if(be!==J){switch(J){case Ra:e.depthFunc(e.NEVER);break;case Pa:e.depthFunc(e.ALWAYS);break;case Ia:e.depthFunc(e.LESS);break;case ar:e.depthFunc(e.LEQUAL);break;case La:e.depthFunc(e.EQUAL);break;case Da:e.depthFunc(e.GEQUAL);break;case Na:e.depthFunc(e.GREATER);break;case Ua:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}be=J}},setLocked:function(J){I=J},setClear:function(J){if(se!==J){if(pe)J=1-J;e.clearDepth(J),se=J}},reset:function(){I=!1,le=null,be=null,se=null,pe=!1}}}function s(){let I=!1,pe=null,le=null,be=null,se=null,J=null,Ae=null,Oe=null,ht=null;return{setTest:function(rt){if(!I)if(rt)ce(e.STENCIL_TEST);else Ie(e.STENCIL_TEST)},setMask:function(rt){if(pe!==rt&&!I)e.stencilMask(rt),pe=rt},setFunc:function(rt,pn,Yt){if(le!==rt||be!==pn||se!==Yt)e.stencilFunc(rt,pn,Yt),le=rt,be=pn,se=Yt},setOp:function(rt,pn,Yt){if(J!==rt||Ae!==pn||Oe!==Yt)e.stencilOp(rt,pn,Yt),J=rt,Ae=pn,Oe=Yt},setLocked:function(rt){I=rt},setClear:function(rt){if(ht!==rt)e.clearStencil(rt),ht=rt},reset:function(){I=!1,pe=null,le=null,be=null,se=null,J=null,Ae=null,Oe=null,ht=null}}}let r=new n,a=new i,o=new s,l=new WeakMap,c=new WeakMap,d={},h={},f=new WeakMap,m=[],b=null,_=!1,u=null,p=null,P=null,S=null,T=null,N=null,C=null,D=new nt(0,0,0),G=0,w=!1,M=null,R=null,W=null,H=null,V=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,ae=0,X=e.getParameter(e.VERSION);if(X.indexOf("WebGL")!==-1)ae=parseFloat(/^WebGL (\d)/.exec(X)[1]),Z=ae>=1;else if(X.indexOf("OpenGL ES")!==-1)ae=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),Z=ae>=2;let fe=null,ve={},We=e.getParameter(e.SCISSOR_BOX),tt=e.getParameter(e.VIEWPORT),Rt=new _t().fromArray(We),at=new _t().fromArray(tt);function Q(I,pe,le,be){let se=new Uint8Array(4),J=e.createTexture();e.bindTexture(I,J),e.texParameteri(I,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(I,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ae=0;Ae<le;Ae++)if(I===e.TEXTURE_3D||I===e.TEXTURE_2D_ARRAY)e.texImage3D(pe,0,e.RGBA,1,1,be,0,e.RGBA,e.UNSIGNED_BYTE,se);else e.texImage2D(pe+Ae,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,se);return J}let ue={};ue[e.TEXTURE_2D]=Q(e.TEXTURE_2D,e.TEXTURE_2D,1),ue[e.TEXTURE_CUBE_MAP]=Q(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[e.TEXTURE_2D_ARRAY]=Q(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ue[e.TEXTURE_3D]=Q(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(e.DEPTH_TEST),a.setFunc(ar),Me(!1),bt(gl),ce(e.CULL_FACE),$e(hi);function ce(I){if(d[I]!==!0)e.enable(I),d[I]=!0}function Ie(I){if(d[I]!==!1)e.disable(I),d[I]=!1}function Ve(I,pe){if(h[I]!==pe){if(e.bindFramebuffer(I,pe),h[I]=pe,I===e.DRAW_FRAMEBUFFER)h[e.FRAMEBUFFER]=pe;if(I===e.FRAMEBUFFER)h[e.DRAW_FRAMEBUFFER]=pe;return!0}return!1}function Xe(I,pe){let le=m,be=!1;if(I){if(le=f.get(pe),le===void 0)le=[],f.set(pe,le);let se=I.textures;if(le.length!==se.length||le[0]!==e.COLOR_ATTACHMENT0){for(let J=0,Ae=se.length;J<Ae;J++)le[J]=e.COLOR_ATTACHMENT0+J;le.length=se.length,be=!0}}else if(le[0]!==e.BACK)le[0]=e.BACK,be=!0;if(be)e.drawBuffers(le)}function Lt(I){if(b!==I)return e.useProgram(I),b=I,!0;return!1}let A={[gs]:e.FUNC_ADD,[$h]:e.FUNC_SUBTRACT,[qh]:e.FUNC_REVERSE_SUBTRACT};A[Yh]=e.MIN,A[Zh]=e.MAX;let gt={[Jh]:e.ZERO,[Kh]:e.ONE,[Qh]:e.SRC_COLOR,[ed]:e.SRC_ALPHA,[ad]:e.SRC_ALPHA_SATURATE,[sd]:e.DST_COLOR,[nd]:e.DST_ALPHA,[jh]:e.ONE_MINUS_SRC_COLOR,[td]:e.ONE_MINUS_SRC_ALPHA,[rd]:e.ONE_MINUS_DST_COLOR,[id]:e.ONE_MINUS_DST_ALPHA,[od]:e.CONSTANT_COLOR,[ld]:e.ONE_MINUS_CONSTANT_COLOR,[cd]:e.CONSTANT_ALPHA,[hd]:e.ONE_MINUS_CONSTANT_ALPHA};function $e(I,pe,le,be,se,J,Ae,Oe,ht,rt){if(I===hi){if(_===!0)Ie(e.BLEND),_=!1;return}if(_===!1)ce(e.BLEND),_=!0;if(I!==Xh){if(I!==u||rt!==w){if(p!==gs||T!==gs)e.blendEquation(e.FUNC_ADD),p=gs,T=gs;if(rt)switch(I){case rr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case _l:e.blendFunc(e.ONE,e.ONE);break;case vl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case xl:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case rr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case _l:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case vl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}P=null,S=null,N=null,C=null,D.set(0,0,0),G=0,u=I,w=rt}return}if(se=se||pe,J=J||le,Ae=Ae||be,pe!==p||se!==T)e.blendEquationSeparate(A[pe],A[se]),p=pe,T=se;if(le!==P||be!==S||J!==N||Ae!==C)e.blendFuncSeparate(gt[le],gt[be],gt[J],gt[Ae]),P=le,S=be,N=J,C=Ae;if(Oe.equals(D)===!1||ht!==G)e.blendColor(Oe.r,Oe.g,Oe.b,ht),D.copy(Oe),G=ht;u=I,w=!1}function ze(I,pe){I.side===cn?Ie(e.CULL_FACE):ce(e.CULL_FACE);let le=I.side===yn;if(pe)le=!le;Me(le),I.blending===rr&&I.transparent===!1?$e(hi):$e(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let be=I.stencilWrite;if(o.setTest(be),be)o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass);Ue(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):Ie(e.SAMPLE_ALPHA_TO_COVERAGE)}function Me(I){if(M!==I){if(I)e.frontFace(e.CW);else e.frontFace(e.CCW);M=I}}function bt(I){if(I!==Gh){if(ce(e.CULL_FACE),I!==R)if(I===gl)e.cullFace(e.BACK);else if(I===Wh)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else Ie(e.CULL_FACE);R=I}function De(I){if(I!==W){if(Z)e.lineWidth(I);W=I}}function Ue(I,pe,le){if(I){if(ce(e.POLYGON_OFFSET_FILL),H!==pe||V!==le)e.polygonOffset(pe,le),H=pe,V=le}else Ie(e.POLYGON_OFFSET_FILL)}function Ut(I){if(I)ce(e.SCISSOR_TEST);else Ie(e.SCISSOR_TEST)}function Ct(I){if(I===void 0)I=e.TEXTURE0+te-1;if(fe!==I)e.activeTexture(I),fe=I}function Pt(I,pe,le){if(le===void 0)if(fe===null)le=e.TEXTURE0+te-1;else le=fe;let be=ve[le];if(be===void 0)be={type:void 0,texture:void 0},ve[le]=be;if(be.type!==I||be.texture!==pe){if(fe!==le)e.activeTexture(le),fe=le;e.bindTexture(I,pe||ue[I]),be.type=I,be.texture=pe}}function E(){let I=ve[fe];if(I!==void 0&&I.type!==void 0)e.bindTexture(I.type,null),I.type=void 0,I.texture=void 0}function y(){try{e.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function O(){try{e.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function K(){try{e.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ie(){try{e.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function q(){try{e.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function we(){try{e.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function oe(){try{e.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ce(){try{e.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function He(){try{e.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function re(){try{e.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ye(I){if(Rt.equals(I)===!1)e.scissor(I.x,I.y,I.z,I.w),Rt.copy(I)}function Re(I){if(at.equals(I)===!1)e.viewport(I.x,I.y,I.z,I.w),at.copy(I)}function Le(I,pe){let le=c.get(pe);if(le===void 0)le=new WeakMap,c.set(pe,le);let be=le.get(I);if(be===void 0)be=e.getUniformBlockIndex(pe,I.name),le.set(I,be)}function _e(I,pe){let be=c.get(pe).get(I);if(l.get(pe)!==be)e.uniformBlockBinding(pe,be,I.__bindingPointIndex),l.set(pe,be)}function Ye(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),d={},fe=null,ve={},h={},f=new WeakMap,m=[],b=null,_=!1,u=null,p=null,P=null,S=null,T=null,N=null,C=null,D=new nt(0,0,0),G=0,w=!1,M=null,R=null,W=null,H=null,V=null,Rt.set(0,0,e.canvas.width,e.canvas.height),at.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:Ie,bindFramebuffer:Ve,drawBuffers:Xe,useProgram:Lt,setBlending:$e,setMaterial:ze,setFlipSided:Me,setCullFace:bt,setLineWidth:De,setPolygonOffset:Ue,setScissorTest:Ut,activeTexture:Ct,bindTexture:Pt,unbindTexture:E,compressedTexImage2D:y,compressedTexImage3D:O,texImage2D:He,texImage3D:re,updateUBOMapping:Le,uniformBlockBinding:_e,texStorage2D:oe,texStorage3D:Ce,texSubImage2D:K,texSubImage3D:ie,compressedTexSubImage2D:q,compressedTexSubImage3D:we,scissor:ye,viewport:Re,reset:Ye}}function Fy(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,d=new WeakMap,h,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(E){}function b(E,y){return m?new OffscreenCanvas(E,y):sr("canvas")}function _(E,y,O){let K=1,ie=Pt(E);if(ie.width>O||ie.height>O)K=O/Math.max(ie.width,ie.height);if(K<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let q=Math.floor(K*ie.width),we=Math.floor(K*ie.height);if(h===void 0)h=b(q,we);let oe=y?b(q,we):h;return oe.width=q,oe.height=we,oe.getContext("2d").drawImage(E,0,0,q,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+q+"x"+we+")."),oe}else{if("data"in E)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+").");return E}return E}function u(E){return E.generateMipmaps}function p(E){e.generateMipmap(E)}function P(E){if(E.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(E.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function S(E,y,O,K,ie=!1){if(E!==null){if(e[E]!==void 0)return e[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let q=y;if(y===e.RED){if(O===e.FLOAT)q=e.R32F;if(O===e.HALF_FLOAT)q=e.R16F;if(O===e.UNSIGNED_BYTE)q=e.R8}if(y===e.RED_INTEGER){if(O===e.UNSIGNED_BYTE)q=e.R8UI;if(O===e.UNSIGNED_SHORT)q=e.R16UI;if(O===e.UNSIGNED_INT)q=e.R32UI;if(O===e.BYTE)q=e.R8I;if(O===e.SHORT)q=e.R16I;if(O===e.INT)q=e.R32I}if(y===e.RG){if(O===e.FLOAT)q=e.RG32F;if(O===e.HALF_FLOAT)q=e.RG16F;if(O===e.UNSIGNED_BYTE)q=e.RG8}if(y===e.RG_INTEGER){if(O===e.UNSIGNED_BYTE)q=e.RG8UI;if(O===e.UNSIGNED_SHORT)q=e.RG16UI;if(O===e.UNSIGNED_INT)q=e.RG32UI;if(O===e.BYTE)q=e.RG8I;if(O===e.SHORT)q=e.RG16I;if(O===e.INT)q=e.RG32I}if(y===e.RGB_INTEGER){if(O===e.UNSIGNED_BYTE)q=e.RGB8UI;if(O===e.UNSIGNED_SHORT)q=e.RGB16UI;if(O===e.UNSIGNED_INT)q=e.RGB32UI;if(O===e.BYTE)q=e.RGB8I;if(O===e.SHORT)q=e.RGB16I;if(O===e.INT)q=e.RGB32I}if(y===e.RGBA_INTEGER){if(O===e.UNSIGNED_BYTE)q=e.RGBA8UI;if(O===e.UNSIGNED_SHORT)q=e.RGBA16UI;if(O===e.UNSIGNED_INT)q=e.RGBA32UI;if(O===e.BYTE)q=e.RGBA8I;if(O===e.SHORT)q=e.RGBA16I;if(O===e.INT)q=e.RGBA32I}if(y===e.RGB){if(O===e.UNSIGNED_INT_5_9_9_9_REV)q=e.RGB9_E5;if(O===e.UNSIGNED_INT_10F_11F_11F_REV)q=e.R11F_G11F_B10F}if(y===e.RGBA){let we=ie?tc:lt.getTransfer(K);if(O===e.FLOAT)q=e.RGBA32F;if(O===e.HALF_FLOAT)q=e.RGBA16F;if(O===e.UNSIGNED_BYTE)q=we===Et?e.SRGB8_ALPHA8:e.RGBA8;if(O===e.UNSIGNED_SHORT_4_4_4_4)q=e.RGBA4;if(O===e.UNSIGNED_SHORT_5_5_5_1)q=e.RGB5_A1}if(q===e.R16F||q===e.R32F||q===e.RG16F||q===e.RG32F||q===e.RGBA16F||q===e.RGBA32F)t.get("EXT_color_buffer_float");return q}function T(E,y){let O;if(E){if(y===null||y===bs||y===Ss)O=e.DEPTH24_STENCIL8;else if(y===ui)O=e.DEPTH32F_STENCIL8;else if(y===cr)O=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(y===null||y===bs||y===Ss)O=e.DEPTH_COMPONENT24;else if(y===ui)O=e.DEPTH_COMPONENT32F;else if(y===cr)O=e.DEPTH_COMPONENT16;return O}function N(E,y){if(u(E)===!0||E.isFramebufferTexture&&E.minFilter!==vs&&E.minFilter!==Di)return Math.log2(Math.max(y.width,y.height))+1;else if(E.mipmaps!==void 0&&E.mipmaps.length>0)return E.mipmaps.length;else if(E.isCompressedTexture&&Array.isArray(E.image))return y.mipmaps.length;else return 1}function C(E){let y=E.target;if(y.removeEventListener("dispose",C),G(y),y.isVideoTexture)d.delete(y)}function D(E){let y=E.target;y.removeEventListener("dispose",D),M(y)}function G(E){let y=i.get(E);if(y.__webglInit===void 0)return;let O=E.source,K=f.get(O);if(K){let ie=K[y.__cacheKey];if(ie.usedTimes--,ie.usedTimes===0)w(E);if(Object.keys(K).length===0)f.delete(O)}i.remove(E)}function w(E){let y=i.get(E);e.deleteTexture(y.__webglTexture);let O=E.source,K=f.get(O);delete K[y.__cacheKey],a.memory.textures--}function M(E){let y=i.get(E);if(E.depthTexture)E.depthTexture.dispose(),i.remove(E.depthTexture);if(E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(y.__webglFramebuffer[K]))for(let ie=0;ie<y.__webglFramebuffer[K].length;ie++)e.deleteFramebuffer(y.__webglFramebuffer[K][ie]);else e.deleteFramebuffer(y.__webglFramebuffer[K]);if(y.__webglDepthbuffer)e.deleteRenderbuffer(y.__webglDepthbuffer[K])}else{if(Array.isArray(y.__webglFramebuffer))for(let K=0;K<y.__webglFramebuffer.length;K++)e.deleteFramebuffer(y.__webglFramebuffer[K]);else e.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer)e.deleteRenderbuffer(y.__webglDepthbuffer);if(y.__webglMultisampledFramebuffer)e.deleteFramebuffer(y.__webglMultisampledFramebuffer);if(y.__webglColorRenderbuffer){for(let K=0;K<y.__webglColorRenderbuffer.length;K++)if(y.__webglColorRenderbuffer[K])e.deleteRenderbuffer(y.__webglColorRenderbuffer[K])}if(y.__webglDepthRenderbuffer)e.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let O=E.textures;for(let K=0,ie=O.length;K<ie;K++){let q=i.get(O[K]);if(q.__webglTexture)e.deleteTexture(q.__webglTexture),a.memory.textures--;i.remove(O[K])}i.remove(E)}let R=0;function W(){R=0}function H(){let E=R;if(E>=s.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures);return R+=1,E}function V(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function te(E,y){let O=i.get(E);if(E.isVideoTexture)Ut(E);if(E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&O.__version!==E.version){let K=E.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ue(O,E,y);return}}else if(E.isExternalTexture)O.__webglTexture=E.sourceTexture?E.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,O.__webglTexture,e.TEXTURE0+y)}function Z(E,y){let O=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){ue(O,E,y);return}n.bindTexture(e.TEXTURE_2D_ARRAY,O.__webglTexture,e.TEXTURE0+y)}function ae(E,y){let O=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){ue(O,E,y);return}n.bindTexture(e.TEXTURE_3D,O.__webglTexture,e.TEXTURE0+y)}function X(E,y){let O=i.get(E);if(E.version>0&&O.__version!==E.version){ce(O,E,y);return}n.bindTexture(e.TEXTURE_CUBE_MAP,O.__webglTexture,e.TEXTURE0+y)}let fe={[xd]:e.REPEAT,[bd]:e.CLAMP_TO_EDGE,[Sd]:e.MIRRORED_REPEAT},ve={[vs]:e.NEAREST,[Md]:e.NEAREST_MIPMAP_NEAREST,[lr]:e.NEAREST_MIPMAP_LINEAR,[Di]:e.LINEAR,[Oa]:e.LINEAR_MIPMAP_NEAREST,[xs]:e.LINEAR_MIPMAP_LINEAR},We={[Ud]:e.NEVER,[Hd]:e.ALWAYS,[Fd]:e.LESS,[nc]:e.LEQUAL,[kd]:e.EQUAL,[zd]:e.GEQUAL,[Od]:e.GREATER,[Bd]:e.NOTEQUAL};function tt(E,y){if(y.type===ui&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Di||y.magFilter===Oa||y.magFilter===lr||y.magFilter===xs||y.minFilter===Di||y.minFilter===Oa||y.minFilter===lr||y.minFilter===xs))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(e.texParameteri(E,e.TEXTURE_WRAP_S,fe[y.wrapS]),e.texParameteri(E,e.TEXTURE_WRAP_T,fe[y.wrapT]),E===e.TEXTURE_3D||E===e.TEXTURE_2D_ARRAY)e.texParameteri(E,e.TEXTURE_WRAP_R,fe[y.wrapR]);if(e.texParameteri(E,e.TEXTURE_MAG_FILTER,ve[y.magFilter]),e.texParameteri(E,e.TEXTURE_MIN_FILTER,ve[y.minFilter]),y.compareFunction)e.texParameteri(E,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(E,e.TEXTURE_COMPARE_FUNC,We[y.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===vs)return;if(y.minFilter!==lr&&y.minFilter!==xs)return;if(y.type===ui&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");e.texParameterf(E,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Rt(E,y){let O=!1;if(E.__webglInit===void 0)E.__webglInit=!0,y.addEventListener("dispose",C);let K=y.source,ie=f.get(K);if(ie===void 0)ie={},f.set(K,ie);let q=V(y);if(q!==E.__cacheKey){if(ie[q]===void 0)ie[q]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,O=!0;ie[q].usedTimes++;let we=ie[E.__cacheKey];if(we!==void 0){if(ie[E.__cacheKey].usedTimes--,we.usedTimes===0)w(y)}E.__cacheKey=q,E.__webglTexture=ie[q].texture}return O}function at(E,y,O){return Math.floor(Math.floor(E/O)/y)}function Q(E,y,O,K){let q=E.updateRanges;if(q.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,y.width,y.height,O,K,y.data);else{q.sort((re,ye)=>re.start-ye.start);let we=0;for(let re=1;re<q.length;re++){let ye=q[we],Re=q[re],Le=ye.start+ye.count,_e=at(Re.start,y.width,4),Ye=at(ye.start,y.width,4);if(Re.start<=Le+1&&_e===Ye&&at(Re.start+Re.count-1,y.width,4)===_e)ye.count=Math.max(ye.count,Re.start+Re.count-ye.start);else++we,q[we]=Re}q.length=we+1;let oe=e.getParameter(e.UNPACK_ROW_LENGTH),Ce=e.getParameter(e.UNPACK_SKIP_PIXELS),He=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,y.width);for(let re=0,ye=q.length;re<ye;re++){let Re=q[re],Le=Math.floor(Re.start/4),_e=Math.ceil(Re.count/4),Ye=Le%y.width,I=Math.floor(Le/y.width),pe=_e,le=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ye),e.pixelStorei(e.UNPACK_SKIP_ROWS,I),n.texSubImage2D(e.TEXTURE_2D,0,Ye,I,pe,1,O,K,y.data)}E.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,oe),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ce),e.pixelStorei(e.UNPACK_SKIP_ROWS,He)}}function ue(E,y,O){let K=e.TEXTURE_2D;if(y.isDataArrayTexture||y.isCompressedArrayTexture)K=e.TEXTURE_2D_ARRAY;if(y.isData3DTexture)K=e.TEXTURE_3D;let ie=Rt(E,y),q=y.source;n.bindTexture(K,E.__webglTexture,e.TEXTURE0+O);let we=i.get(q);if(q.version!==we.__version||ie===!0){n.activeTexture(e.TEXTURE0+O);let oe=lt.getPrimaries(lt.workingColorSpace),Ce=y.colorSpace===Ni?null:lt.getPrimaries(y.colorSpace),He=y.colorSpace===Ni||oe===Ce?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,He);let re=_(y.image,!1,s.maxTextureSize);re=Ct(y,re);let ye=r.convert(y.format,y.colorSpace),Re=r.convert(y.type),Le=S(y.internalFormat,ye,Re,y.colorSpace,y.isVideoTexture);tt(K,y);let _e,Ye=y.mipmaps,I=y.isVideoTexture!==!0,pe=we.__version===void 0||ie===!0,le=q.dataReady,be=N(y,re);if(y.isDepthTexture){if(Le=T(y.format===dr,y.type),pe)if(I)n.texStorage2D(e.TEXTURE_2D,1,Le,re.width,re.height);else n.texImage2D(e.TEXTURE_2D,0,Le,re.width,re.height,0,ye,Re,null)}else if(y.isDataTexture)if(Ye.length>0){if(I&&pe)n.texStorage2D(e.TEXTURE_2D,be,Le,Ye[0].width,Ye[0].height);for(let se=0,J=Ye.length;se<J;se++)if(_e=Ye[se],I){if(le)n.texSubImage2D(e.TEXTURE_2D,se,0,0,_e.width,_e.height,ye,Re,_e.data)}else n.texImage2D(e.TEXTURE_2D,se,Le,_e.width,_e.height,0,ye,Re,_e.data);y.generateMipmaps=!1}else if(I){if(pe)n.texStorage2D(e.TEXTURE_2D,be,Le,re.width,re.height);if(le)Q(y,re,ye,Re)}else n.texImage2D(e.TEXTURE_2D,0,Le,re.width,re.height,0,ye,Re,re.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){if(I&&pe)n.texStorage3D(e.TEXTURE_2D_ARRAY,be,Le,Ye[0].width,Ye[0].height,re.depth);for(let se=0,J=Ye.length;se<J;se++)if(_e=Ye[se],y.format!==Fn)if(ye!==null)if(I){if(le)if(y.layerUpdates.size>0){let Ae=Ac(_e.width,_e.height,y.format,y.type);for(let Oe of y.layerUpdates){let ht=_e.data.subarray(Oe*Ae/_e.data.BYTES_PER_ELEMENT,(Oe+1)*Ae/_e.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,se,0,0,Oe,_e.width,_e.height,1,ye,ht)}y.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,se,0,0,0,_e.width,_e.height,re.depth,ye,_e.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,se,Le,_e.width,_e.height,re.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(I){if(le)n.texSubImage3D(e.TEXTURE_2D_ARRAY,se,0,0,0,_e.width,_e.height,re.depth,ye,Re,_e.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,se,Le,_e.width,_e.height,re.depth,0,ye,Re,_e.data)}else{if(I&&pe)n.texStorage2D(e.TEXTURE_2D,be,Le,Ye[0].width,Ye[0].height);for(let se=0,J=Ye.length;se<J;se++)if(_e=Ye[se],y.format!==Fn)if(ye!==null)if(I){if(le)n.compressedTexSubImage2D(e.TEXTURE_2D,se,0,0,_e.width,_e.height,ye,_e.data)}else n.compressedTexImage2D(e.TEXTURE_2D,se,Le,_e.width,_e.height,0,_e.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(I){if(le)n.texSubImage2D(e.TEXTURE_2D,se,0,0,_e.width,_e.height,ye,Re,_e.data)}else n.texImage2D(e.TEXTURE_2D,se,Le,_e.width,_e.height,0,ye,Re,_e.data)}else if(y.isDataArrayTexture)if(I){if(pe)n.texStorage3D(e.TEXTURE_2D_ARRAY,be,Le,re.width,re.height,re.depth);if(le)if(y.layerUpdates.size>0){let se=Ac(re.width,re.height,y.format,y.type);for(let J of y.layerUpdates){let Ae=re.data.subarray(J*se/re.data.BYTES_PER_ELEMENT,(J+1)*se/re.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,J,re.width,re.height,1,ye,Re,Ae)}y.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ye,Re,re.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Le,re.width,re.height,re.depth,0,ye,Re,re.data);else if(y.isData3DTexture)if(I){if(pe)n.texStorage3D(e.TEXTURE_3D,be,Le,re.width,re.height,re.depth);if(le)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ye,Re,re.data)}else n.texImage3D(e.TEXTURE_3D,0,Le,re.width,re.height,re.depth,0,ye,Re,re.data);else if(y.isFramebufferTexture){if(pe)if(I)n.texStorage2D(e.TEXTURE_2D,be,Le,re.width,re.height);else{let se=re.width,J=re.height;for(let Ae=0;Ae<be;Ae++)n.texImage2D(e.TEXTURE_2D,Ae,Le,se,J,0,ye,Re,null),se>>=1,J>>=1}}else if(Ye.length>0){if(I&&pe){let se=Pt(Ye[0]);n.texStorage2D(e.TEXTURE_2D,be,Le,se.width,se.height)}for(let se=0,J=Ye.length;se<J;se++)if(_e=Ye[se],I){if(le)n.texSubImage2D(e.TEXTURE_2D,se,0,0,ye,Re,_e)}else n.texImage2D(e.TEXTURE_2D,se,Le,ye,Re,_e);y.generateMipmaps=!1}else if(I){if(pe){let se=Pt(re);n.texStorage2D(e.TEXTURE_2D,be,Le,se.width,se.height)}if(le)n.texSubImage2D(e.TEXTURE_2D,0,0,0,ye,Re,re)}else n.texImage2D(e.TEXTURE_2D,0,Le,ye,Re,re);if(u(y))p(K);if(we.__version=q.version,y.onUpdate)y.onUpdate(y)}E.__version=y.version}function ce(E,y,O){if(y.image.length!==6)return;let K=Rt(E,y),ie=y.source;n.bindTexture(e.TEXTURE_CUBE_MAP,E.__webglTexture,e.TEXTURE0+O);let q=i.get(ie);if(ie.version!==q.__version||K===!0){n.activeTexture(e.TEXTURE0+O);let we=lt.getPrimaries(lt.workingColorSpace),oe=y.colorSpace===Ni?null:lt.getPrimaries(y.colorSpace),Ce=y.colorSpace===Ni||we===oe?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let He=y.isCompressedTexture||y.image[0].isCompressedTexture,re=y.image[0]&&y.image[0].isDataTexture,ye=[];for(let J=0;J<6;J++){if(!He&&!re)ye[J]=_(y.image[J],!0,s.maxCubemapSize);else ye[J]=re?y.image[J].image:y.image[J];ye[J]=Ct(y,ye[J])}let Re=ye[0],Le=r.convert(y.format,y.colorSpace),_e=r.convert(y.type),Ye=S(y.internalFormat,Le,_e,y.colorSpace),I=y.isVideoTexture!==!0,pe=q.__version===void 0||K===!0,le=ie.dataReady,be=N(y,Re);tt(e.TEXTURE_CUBE_MAP,y);let se;if(He){if(I&&pe)n.texStorage2D(e.TEXTURE_CUBE_MAP,be,Ye,Re.width,Re.height);for(let J=0;J<6;J++){se=ye[J].mipmaps;for(let Ae=0;Ae<se.length;Ae++){let Oe=se[Ae];if(y.format!==Fn)if(Le!==null)if(I){if(le)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ae,0,0,Oe.width,Oe.height,Le,Oe.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ae,Ye,Oe.width,Oe.height,0,Oe.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(I){if(le)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ae,0,0,Oe.width,Oe.height,Le,_e,Oe.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ae,Ye,Oe.width,Oe.height,0,Le,_e,Oe.data)}}}else{if(se=y.mipmaps,I&&pe){if(se.length>0)be++;let J=Pt(ye[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,be,Ye,J.width,J.height)}for(let J=0;J<6;J++)if(re){if(I){if(le)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ye[J].width,ye[J].height,Le,_e,ye[J].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ye,ye[J].width,ye[J].height,0,Le,_e,ye[J].data);for(let Ae=0;Ae<se.length;Ae++){let ht=se[Ae].image[J].image;if(I){if(le)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ae+1,0,0,ht.width,ht.height,Le,_e,ht.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ae+1,Ye,ht.width,ht.height,0,Le,_e,ht.data)}}else{if(I){if(le)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Le,_e,ye[J])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ye,Le,_e,ye[J]);for(let Ae=0;Ae<se.length;Ae++){let Oe=se[Ae];if(I){if(le)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ae+1,0,0,Le,_e,Oe.image[J])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ae+1,Ye,Le,_e,Oe.image[J])}}}if(u(y))p(e.TEXTURE_CUBE_MAP);if(q.__version=ie.version,y.onUpdate)y.onUpdate(y)}E.__version=y.version}function Ie(E,y,O,K,ie,q){let we=r.convert(O.format,O.colorSpace),oe=r.convert(O.type),Ce=S(O.internalFormat,we,oe,O.colorSpace),He=i.get(y),re=i.get(O);if(re.__renderTarget=y,!He.__hasExternalTextures){let ye=Math.max(1,y.width>>q),Re=Math.max(1,y.height>>q);if(ie===e.TEXTURE_3D||ie===e.TEXTURE_2D_ARRAY)n.texImage3D(ie,q,Ce,ye,Re,y.depth,0,we,oe,null);else n.texImage2D(ie,q,Ce,ye,Re,0,we,oe,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,E),Ue(y))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,K,ie,re.__webglTexture,0,De(y));else if(ie===e.TEXTURE_2D||ie>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,K,ie,re.__webglTexture,q);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ve(E,y,O){if(e.bindRenderbuffer(e.RENDERBUFFER,E),y.depthBuffer){let K=y.depthTexture,ie=K&&K.isDepthTexture?K.type:null,q=T(y.stencilBuffer,ie),we=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,oe=De(y);if(Ue(y))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,oe,q,y.width,y.height);else if(O)e.renderbufferStorageMultisample(e.RENDERBUFFER,oe,q,y.width,y.height);else e.renderbufferStorage(e.RENDERBUFFER,q,y.width,y.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,we,e.RENDERBUFFER,E)}else{let K=y.textures;for(let ie=0;ie<K.length;ie++){let q=K[ie],we=r.convert(q.format,q.colorSpace),oe=r.convert(q.type),Ce=S(q.internalFormat,we,oe,q.colorSpace),He=De(y);if(O&&Ue(y)===!1)e.renderbufferStorageMultisample(e.RENDERBUFFER,He,Ce,y.width,y.height);else if(Ue(y))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,He,Ce,y.width,y.height);else e.renderbufferStorage(e.RENDERBUFFER,Ce,y.width,y.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Xe(E,y){if(y&&y.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(y.depthTexture);if(K.__renderTarget=y,!K.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0;te(y.depthTexture,0);let ie=K.__webglTexture,q=De(y);if(y.depthTexture.format===Ba)if(Ue(y))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ie,0,q);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ie,0);else if(y.depthTexture.format===dr)if(Ue(y))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ie,0,q);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ie,0);else throw Error("Unknown depthTexture format")}function Lt(E){let y=i.get(E),O=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let K=E.depthTexture;if(y.__depthDisposeCallback)y.__depthDisposeCallback();if(K){let ie=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,K.removeEventListener("dispose",ie)};K.addEventListener("dispose",ie),y.__depthDisposeCallback=ie}y.__boundDepthTexture=K}if(E.depthTexture&&!y.__autoAllocateDepthBuffer){if(O)throw Error("target.depthTexture not supported in Cube render targets");let K=E.texture.mipmaps;if(K&&K.length>0)Xe(y.__webglFramebuffer[0],E);else Xe(y.__webglFramebuffer,E)}else if(O){y.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[K]),y.__webglDepthbuffer[K]===void 0)y.__webglDepthbuffer[K]=e.createRenderbuffer(),Ve(y.__webglDepthbuffer[K],E,!1);else{let ie=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,q=y.__webglDepthbuffer[K];e.bindRenderbuffer(e.RENDERBUFFER,q),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,q)}}else{let K=E.texture.mipmaps;if(K&&K.length>0)n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer);if(y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=e.createRenderbuffer(),Ve(y.__webglDepthbuffer,E,!1);else{let ie=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,q=y.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,q),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,q)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function A(E,y,O){let K=i.get(E);if(y!==void 0)Ie(K.__webglFramebuffer,E,E.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(O!==void 0)Lt(E)}function gt(E){let y=E.texture,O=i.get(E),K=i.get(y);E.addEventListener("dispose",D);let ie=E.textures,q=E.isWebGLCubeRenderTarget===!0,we=ie.length>1;if(!we){if(K.__webglTexture===void 0)K.__webglTexture=e.createTexture();K.__version=y.version,a.memory.textures++}if(q){O.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer[oe]=[];for(let Ce=0;Ce<y.mipmaps.length;Ce++)O.__webglFramebuffer[oe][Ce]=e.createFramebuffer()}else O.__webglFramebuffer[oe]=e.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer=[];for(let oe=0;oe<y.mipmaps.length;oe++)O.__webglFramebuffer[oe]=e.createFramebuffer()}else O.__webglFramebuffer=e.createFramebuffer();if(we)for(let oe=0,Ce=ie.length;oe<Ce;oe++){let He=i.get(ie[oe]);if(He.__webglTexture===void 0)He.__webglTexture=e.createTexture(),a.memory.textures++}if(E.samples>0&&Ue(E)===!1){O.__webglMultisampledFramebuffer=e.createFramebuffer(),O.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let oe=0;oe<ie.length;oe++){let Ce=ie[oe];O.__webglColorRenderbuffer[oe]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,O.__webglColorRenderbuffer[oe]);let He=r.convert(Ce.format,Ce.colorSpace),re=r.convert(Ce.type),ye=S(Ce.internalFormat,He,re,Ce.colorSpace,E.isXRRenderTarget===!0),Re=De(E);e.renderbufferStorageMultisample(e.RENDERBUFFER,Re,ye,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+oe,e.RENDERBUFFER,O.__webglColorRenderbuffer[oe])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),E.depthBuffer)O.__webglDepthRenderbuffer=e.createRenderbuffer(),Ve(O.__webglDepthRenderbuffer,E,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(q){n.bindTexture(e.TEXTURE_CUBE_MAP,K.__webglTexture),tt(e.TEXTURE_CUBE_MAP,y);for(let oe=0;oe<6;oe++)if(y.mipmaps&&y.mipmaps.length>0)for(let Ce=0;Ce<y.mipmaps.length;Ce++)Ie(O.__webglFramebuffer[oe][Ce],E,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ce);else Ie(O.__webglFramebuffer[oe],E,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);if(u(y))p(e.TEXTURE_CUBE_MAP);n.unbindTexture()}else if(we){for(let oe=0,Ce=ie.length;oe<Ce;oe++){let He=ie[oe],re=i.get(He),ye=e.TEXTURE_2D;if(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)ye=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(ye,re.__webglTexture),tt(ye,He),Ie(O.__webglFramebuffer,E,He,e.COLOR_ATTACHMENT0+oe,ye,0),u(He))p(ye)}n.unbindTexture()}else{let oe=e.TEXTURE_2D;if(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)oe=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(oe,K.__webglTexture),tt(oe,y),y.mipmaps&&y.mipmaps.length>0)for(let Ce=0;Ce<y.mipmaps.length;Ce++)Ie(O.__webglFramebuffer[Ce],E,y,e.COLOR_ATTACHMENT0,oe,Ce);else Ie(O.__webglFramebuffer,E,y,e.COLOR_ATTACHMENT0,oe,0);if(u(y))p(oe);n.unbindTexture()}if(E.depthBuffer)Lt(E)}function $e(E){let y=E.textures;for(let O=0,K=y.length;O<K;O++){let ie=y[O];if(u(ie)){let q=P(E),we=i.get(ie).__webglTexture;n.bindTexture(q,we),p(q),n.unbindTexture()}}}let ze=[],Me=[];function bt(E){if(E.samples>0){if(Ue(E)===!1){let{textures:y,width:O,height:K}=E,ie=e.COLOR_BUFFER_BIT,q=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,we=i.get(E),oe=y.length>1;if(oe)for(let He=0;He<y.length;He++)n.bindFramebuffer(e.FRAMEBUFFER,we.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+He,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,we.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+He,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer);let Ce=E.texture.mipmaps;if(Ce&&Ce.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let He=0;He<y.length;He++){if(E.resolveDepthBuffer){if(E.depthBuffer)ie|=e.DEPTH_BUFFER_BIT;if(E.stencilBuffer&&E.resolveStencilBuffer)ie|=e.STENCIL_BUFFER_BIT}if(oe){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,we.__webglColorRenderbuffer[He]);let re=i.get(y[He]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,re,0)}if(e.blitFramebuffer(0,0,O,K,0,0,O,K,ie,e.NEAREST),l===!0){if(ze.length=0,Me.length=0,ze.push(e.COLOR_ATTACHMENT0+He),E.depthBuffer&&E.resolveDepthBuffer===!1)ze.push(q),Me.push(q),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Me);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ze)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),oe)for(let He=0;He<y.length;He++){n.bindFramebuffer(e.FRAMEBUFFER,we.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+He,e.RENDERBUFFER,we.__webglColorRenderbuffer[He]);let re=i.get(y[He]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,we.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+He,e.TEXTURE_2D,re,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let y=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[y])}}}function De(E){return Math.min(s.maxSamples,E.samples)}function Ue(E){let y=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ut(E){let y=a.render.frame;if(d.get(E)!==y)d.set(E,y),E.update()}function Ct(E,y){let{colorSpace:O,format:K,type:ie}=E;if(E.isCompressedTexture===!0||E.isVideoTexture===!0)return y;if(O!==ur&&O!==Ni)if(lt.getTransfer(O)===Et){if(K!==Fn||ie!==di)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",O);return y}function Pt(E){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement)c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height;else if(typeof VideoFrame<"u"&&E instanceof VideoFrame)c.width=E.displayWidth,c.height=E.displayHeight;else c.width=E.width,c.height=E.height;return c}this.allocateTextureUnit=H,this.resetTextureUnits=W,this.setTexture2D=te,this.setTexture2DArray=Z,this.setTexture3D=ae,this.setTextureCube=X,this.rebindTextures=A,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=$e,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=Ue}function ky(e,t){function n(i,s=Ni){let r,a=lt.getTransfer(s);if(i===di)return e.UNSIGNED_BYTE;if(i===Sl)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Ml)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Td)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Ad)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===wd)return e.BYTE;if(i===Ed)return e.SHORT;if(i===cr)return e.UNSIGNED_SHORT;if(i===bl)return e.INT;if(i===bs)return e.UNSIGNED_INT;if(i===ui)return e.FLOAT;if(i===hr)return e.HALF_FLOAT;if(i===Cd)return e.ALPHA;if(i===Rd)return e.RGB;if(i===Fn)return e.RGBA;if(i===Ba)return e.DEPTH_COMPONENT;if(i===dr)return e.DEPTH_STENCIL;if(i===Pd)return e.RED;if(i===wl)return e.RED_INTEGER;if(i===Id)return e.RG;if(i===El)return e.RG_INTEGER;if(i===Tl)return e.RGBA_INTEGER;if(i===za||i===Ha||i===Ga||i===Wa)if(a===Et)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Al||i===Cl||i===Rl||i===Pl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Il||i===Ll||i===Dl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Il||i===Ll)return a===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Dl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Nl||i===Ul||i===Fl||i===kl||i===Ol||i===Bl||i===zl||i===Hl||i===Gl||i===Wl||i===Vl||i===Xl||i===$l||i===ql)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Nl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ul)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===kl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ol)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Hl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Gl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$l)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ql)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yl||i===Zl||i===Jl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Yl)return a===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kl||i===Ql||i===jl||i===ec)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Kl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===jl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Ss)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var Oy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,By=`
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

}`;class Ru{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Qa(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new kn({vertexShader:Oy,fragmentShader:By,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ke(new sn(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Pu extends pi{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,d=null,h=null,f=null,m=null,b=typeof XRWebGLBinding<"u",_=new Ru,u={},p=t.getContextAttributes(),P=null,S=null,T=[],N=[],C=new st,D=null,G=new Qt;G.viewport=new _t;let w=new Qt;w.viewport=new _t;let M=[G,w],R=new wc,W=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ue=T[Q];if(ue===void 0)ue=new yr,T[Q]=ue;return ue.getTargetRaySpace()},this.getControllerGrip=function(Q){let ue=T[Q];if(ue===void 0)ue=new yr,T[Q]=ue;return ue.getGripSpace()},this.getHand=function(Q){let ue=T[Q];if(ue===void 0)ue=new yr,T[Q]=ue;return ue.getHandSpace()};function V(Q){let ue=N.indexOf(Q.inputSource);if(ue===-1)return;let ce=T[ue];if(ce!==void 0)ce.update(Q.inputSource,Q.frame,l||r),ce.dispatchEvent({type:Q.type,data:Q.inputSource})}function te(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",te),i.removeEventListener("inputsourceschange",Z);for(let Q=0;Q<T.length;Q++){let ue=N[Q];if(ue===null)continue;N[Q]=null,T[Q].disconnect(ue)}W=null,H=null,_.reset();for(let Q in u)delete u[Q];e.setRenderTarget(P),f=null,h=null,d=null,i=null,S=null,at.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){if(s=Q,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){if(a=Q,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){if(d===null&&b)d=new XRWebGLBinding(i,t);return d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(P=e.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",te),i.addEventListener("inputsourceschange",Z),p.xrCompatible!==!0)await t.makeXRCompatible();if(D=e.getPixelRatio(),e.getSize(C),!(b&&("createProjectionLayer"in XRWebGLBinding.prototype))){let ce={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,ce),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Zn(f.framebufferWidth,f.framebufferHeight,{format:Fn,type:di,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ce=null,Ie=null,Ve=null;if(p.depth)Ve=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=p.stencil?dr:Ba,Ie=p.stencil?Ss:bs;let Xe={colorFormat:t.RGBA8,depthFormat:Ve,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(Xe),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new Zn(h.textureWidth,h.textureHeight,{format:Fn,type:di,depthTexture:new Ka(h.textureWidth,h.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),at.setContext(i),at.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Z(Q){for(let ue=0;ue<Q.removed.length;ue++){let ce=Q.removed[ue],Ie=N.indexOf(ce);if(Ie>=0)N[Ie]=null,T[Ie].disconnect(ce)}for(let ue=0;ue<Q.added.length;ue++){let ce=Q.added[ue],Ie=N.indexOf(ce);if(Ie===-1){for(let Xe=0;Xe<T.length;Xe++)if(Xe>=N.length){N.push(ce),Ie=Xe;break}else if(N[Xe]===null){N[Xe]=ce,Ie=Xe;break}if(Ie===-1)break}let Ve=T[Ie];if(Ve)Ve.connect(ce)}}let ae=new k,X=new k;function fe(Q,ue,ce){ae.setFromMatrixPosition(ue.matrixWorld),X.setFromMatrixPosition(ce.matrixWorld);let Ie=ae.distanceTo(X),Ve=ue.projectionMatrix.elements,Xe=ce.projectionMatrix.elements,Lt=Ve[14]/(Ve[10]-1),A=Ve[14]/(Ve[10]+1),gt=(Ve[9]+1)/Ve[5],$e=(Ve[9]-1)/Ve[5],ze=(Ve[8]-1)/Ve[0],Me=(Xe[8]+1)/Xe[0],bt=Lt*ze,De=Lt*Me,Ue=Ie/(-ze+Me),Ut=Ue*-ze;if(ue.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Ut),Q.translateZ(Ue),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Ve[10]===-1)Q.projectionMatrix.copy(ue.projectionMatrix),Q.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{let Ct=Lt+Ue,Pt=A+Ue,E=bt-Ut,y=De+(Ie-Ut),O=gt*A/Pt*Ct,K=$e*A/Pt*Ct;Q.projectionMatrix.makePerspective(E,y,O,K,Ct,Pt),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function ve(Q,ue){if(ue===null)Q.matrixWorld.copy(Q.matrix);else Q.matrixWorld.multiplyMatrices(ue.matrixWorld,Q.matrix);Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let{near:ue,far:ce}=Q;if(_.texture!==null){if(_.depthNear>0)ue=_.depthNear;if(_.depthFar>0)ce=_.depthFar}if(R.near=w.near=G.near=ue,R.far=w.far=G.far=ce,W!==R.near||H!==R.far)i.updateRenderState({depthNear:R.near,depthFar:R.far}),W=R.near,H=R.far;R.layers.mask=Q.layers.mask|6,G.layers.mask=R.layers.mask&3,w.layers.mask=R.layers.mask&5;let Ie=Q.parent,Ve=R.cameras;ve(R,Ie);for(let Xe=0;Xe<Ve.length;Xe++)ve(Ve[Xe],Ie);if(Ve.length===2)fe(R,G,w);else R.projectionMatrix.copy(G.projectionMatrix);We(Q,R,Ie)};function We(Q,ue,ce){if(ce===null)Q.matrix.copy(ue.matrixWorld);else Q.matrix.copy(ce.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ue.matrixWorld);if(Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ue.projectionMatrix),Q.projectionMatrixInverse.copy(ue.projectionMatrixInverse),Q.isPerspectiveCamera)Q.fov=Ca*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1}this.getCamera=function(){return R},this.getFoveation=function(){if(h===null&&f===null)return;return o},this.setFoveation=function(Q){if(o=Q,h!==null)h.fixedFoveation=Q;if(f!==null&&f.fixedFoveation!==void 0)f.fixedFoveation=Q},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(R)},this.getCameraTexture=function(Q){return u[Q]};let tt=null;function Rt(Q,ue){if(c=ue.getViewerPose(l||r),m=ue,c!==null){let ce=c.views;if(f!==null)e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S);let Ie=!1;if(ce.length!==R.cameras.length)R.cameras.length=0,Ie=!0;for(let A=0;A<ce.length;A++){let gt=ce[A],$e=null;if(f!==null)$e=f.getViewport(gt);else{let Me=d.getViewSubImage(h,gt);if($e=Me.viewport,A===0)e.setRenderTargetTextures(S,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(S)}let ze=M[A];if(ze===void 0)ze=new Qt,ze.layers.enable(A),ze.viewport=new _t,M[A]=ze;if(ze.matrix.fromArray(gt.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(gt.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set($e.x,$e.y,$e.width,$e.height),A===0)R.matrix.copy(ze.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale);if(Ie===!0)R.cameras.push(ze)}let Ve=i.enabledFeatures;if(Ve&&Ve.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&b){d=n.getBinding();let A=d.getDepthInformation(ce[0]);if(A&&A.isValid&&A.texture)_.init(A,i.renderState)}if(Ve&&Ve.includes("camera-access")&&b){e.state.unbindTexture(),d=n.getBinding();for(let A=0;A<ce.length;A++){let gt=ce[A].camera;if(gt){let $e=u[gt];if(!$e)$e=new Qa,u[gt]=$e;let ze=d.getCameraImage(gt);$e.sourceTexture=ze}}}}for(let ce=0;ce<T.length;ce++){let Ie=N[ce],Ve=T[ce];if(Ie!==null&&Ve!==void 0)Ve.update(Ie,ue,l||r)}if(tt)tt(Q,ue);if(ue.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:ue});m=null}let at=new vu;at.setAnimationLoop(Rt),this.setAnimationLoop=function(Q){tt=Q},this.dispose=function(){}}}var Hi=new Pn,zy=new At;function Hy(e,t){function n(u,p){if(u.matrixAutoUpdate===!0)u.updateMatrix();p.value.copy(u.matrix)}function i(u,p){if(p.color.getRGB(u.fogColor.value,cc(e)),p.isFog)u.fogNear.value=p.near,u.fogFar.value=p.far;else if(p.isFogExp2)u.fogDensity.value=p.density}function s(u,p,P,S,T){if(p.isMeshBasicMaterial)r(u,p);else if(p.isMeshLambertMaterial)r(u,p);else if(p.isMeshToonMaterial)r(u,p),h(u,p);else if(p.isMeshPhongMaterial)r(u,p),d(u,p);else if(p.isMeshStandardMaterial){if(r(u,p),f(u,p),p.isMeshPhysicalMaterial)m(u,p,T)}else if(p.isMeshMatcapMaterial)r(u,p),b(u,p);else if(p.isMeshDepthMaterial)r(u,p);else if(p.isMeshDistanceMaterial)r(u,p),_(u,p);else if(p.isMeshNormalMaterial)r(u,p);else if(p.isLineBasicMaterial){if(a(u,p),p.isLineDashedMaterial)o(u,p)}else if(p.isPointsMaterial)l(u,p,P,S);else if(p.isSpriteMaterial)c(u,p);else if(p.isShadowMaterial)u.color.value.copy(p.color),u.opacity.value=p.opacity;else if(p.isShaderMaterial)p.uniformsNeedUpdate=!1}function r(u,p){if(u.opacity.value=p.opacity,p.color)u.diffuse.value.copy(p.color);if(p.emissive)u.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity);if(p.map)u.map.value=p.map,n(p.map,u.mapTransform);if(p.alphaMap)u.alphaMap.value=p.alphaMap,n(p.alphaMap,u.alphaMapTransform);if(p.bumpMap){if(u.bumpMap.value=p.bumpMap,n(p.bumpMap,u.bumpMapTransform),u.bumpScale.value=p.bumpScale,p.side===yn)u.bumpScale.value*=-1}if(p.normalMap){if(u.normalMap.value=p.normalMap,n(p.normalMap,u.normalMapTransform),u.normalScale.value.copy(p.normalScale),p.side===yn)u.normalScale.value.negate()}if(p.displacementMap)u.displacementMap.value=p.displacementMap,n(p.displacementMap,u.displacementMapTransform),u.displacementScale.value=p.displacementScale,u.displacementBias.value=p.displacementBias;if(p.emissiveMap)u.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,u.emissiveMapTransform);if(p.specularMap)u.specularMap.value=p.specularMap,n(p.specularMap,u.specularMapTransform);if(p.alphaTest>0)u.alphaTest.value=p.alphaTest;let P=t.get(p),{envMap:S,envMapRotation:T}=P;if(S){if(u.envMap.value=S,Hi.copy(T),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1)Hi.y*=-1,Hi.z*=-1;u.envMapRotation.value.setFromMatrix4(zy.makeRotationFromEuler(Hi)),u.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.reflectivity.value=p.reflectivity,u.ior.value=p.ior,u.refractionRatio.value=p.refractionRatio}if(p.lightMap)u.lightMap.value=p.lightMap,u.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,u.lightMapTransform);if(p.aoMap)u.aoMap.value=p.aoMap,u.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,u.aoMapTransform)}function a(u,p){if(u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,p.map)u.map.value=p.map,n(p.map,u.mapTransform)}function o(u,p){u.dashSize.value=p.dashSize,u.totalSize.value=p.dashSize+p.gapSize,u.scale.value=p.scale}function l(u,p,P,S){if(u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,u.size.value=p.size*P,u.scale.value=S*0.5,p.map)u.map.value=p.map,n(p.map,u.uvTransform);if(p.alphaMap)u.alphaMap.value=p.alphaMap,n(p.alphaMap,u.alphaMapTransform);if(p.alphaTest>0)u.alphaTest.value=p.alphaTest}function c(u,p){if(u.diffuse.value.copy(p.color),u.opacity.value=p.opacity,u.rotation.value=p.rotation,p.map)u.map.value=p.map,n(p.map,u.mapTransform);if(p.alphaMap)u.alphaMap.value=p.alphaMap,n(p.alphaMap,u.alphaMapTransform);if(p.alphaTest>0)u.alphaTest.value=p.alphaTest}function d(u,p){u.specular.value.copy(p.specular),u.shininess.value=Math.max(p.shininess,0.0001)}function h(u,p){if(p.gradientMap)u.gradientMap.value=p.gradientMap}function f(u,p){if(u.metalness.value=p.metalness,p.metalnessMap)u.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,u.metalnessMapTransform);if(u.roughness.value=p.roughness,p.roughnessMap)u.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,u.roughnessMapTransform);if(p.envMap)u.envMapIntensity.value=p.envMapIntensity}function m(u,p,P){if(u.ior.value=p.ior,p.sheen>0){if(u.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),u.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap)u.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,u.sheenColorMapTransform);if(p.sheenRoughnessMap)u.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,u.sheenRoughnessMapTransform)}if(p.clearcoat>0){if(u.clearcoat.value=p.clearcoat,u.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap)u.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,u.clearcoatMapTransform);if(p.clearcoatRoughnessMap)u.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform);if(p.clearcoatNormalMap){if(u.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yn)u.clearcoatNormalScale.value.negate()}}if(p.dispersion>0)u.dispersion.value=p.dispersion;if(p.iridescence>0){if(u.iridescence.value=p.iridescence,u.iridescenceIOR.value=p.iridescenceIOR,u.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],u.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap)u.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,u.iridescenceMapTransform);if(p.iridescenceThicknessMap)u.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,u.iridescenceThicknessMapTransform)}if(p.transmission>0){if(u.transmission.value=p.transmission,u.transmissionSamplerMap.value=P.texture,u.transmissionSamplerSize.value.set(P.width,P.height),p.transmissionMap)u.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,u.transmissionMapTransform);if(u.thickness.value=p.thickness,p.thicknessMap)u.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,u.thicknessMapTransform);u.attenuationDistance.value=p.attenuationDistance,u.attenuationColor.value.copy(p.attenuationColor)}if(p.anisotropy>0){if(u.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap)u.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,u.anisotropyMapTransform)}if(u.specularIntensity.value=p.specularIntensity,u.specularColor.value.copy(p.specularColor),p.specularColorMap)u.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,u.specularColorMapTransform);if(p.specularIntensityMap)u.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,u.specularIntensityMapTransform)}function b(u,p){if(p.matcap)u.matcap.value=p.matcap}function _(u,p){let P=t.get(p).light;u.referencePosition.value.setFromMatrixPosition(P.matrixWorld),u.nearDistance.value=P.shadow.camera.near,u.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Gy(e,t,n,i){let s={},r={},a=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(P,S){let T=S.program;i.uniformBlockBinding(P,T)}function c(P,S){let T=s[P.id];if(T===void 0)b(P),T=d(P),s[P.id]=T,P.addEventListener("dispose",u);let N=S.program;i.updateUBOMapping(P,N);let C=t.render.frame;if(r[P.id]!==C)f(P),r[P.id]=C}function d(P){let S=h();P.__bindingPointIndex=S;let T=e.createBuffer(),{__size:N,usage:C}=P;return e.bindBuffer(e.UNIFORM_BUFFER,T),e.bufferData(e.UNIFORM_BUFFER,N,C),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,S,T),T}function h(){for(let P=0;P<o;P++)if(a.indexOf(P)===-1)return a.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(P){let S=s[P.id],{uniforms:T,__cache:N}=P;e.bindBuffer(e.UNIFORM_BUFFER,S);for(let C=0,D=T.length;C<D;C++){let G=Array.isArray(T[C])?T[C]:[T[C]];for(let w=0,M=G.length;w<M;w++){let R=G[w];if(m(R,C,w,N)===!0){let W=R.__offset,H=Array.isArray(R.value)?R.value:[R.value],V=0;for(let te=0;te<H.length;te++){let Z=H[te],ae=_(Z);if(typeof Z==="number"||typeof Z==="boolean")R.__data[0]=Z,e.bufferSubData(e.UNIFORM_BUFFER,W+V,R.__data);else if(Z.isMatrix3)R.__data[0]=Z.elements[0],R.__data[1]=Z.elements[1],R.__data[2]=Z.elements[2],R.__data[3]=0,R.__data[4]=Z.elements[3],R.__data[5]=Z.elements[4],R.__data[6]=Z.elements[5],R.__data[7]=0,R.__data[8]=Z.elements[6],R.__data[9]=Z.elements[7],R.__data[10]=Z.elements[8],R.__data[11]=0;else Z.toArray(R.__data,V),V+=ae.storage/Float32Array.BYTES_PER_ELEMENT}e.bufferSubData(e.UNIFORM_BUFFER,W,R.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(P,S,T,N){let C=P.value,D=S+"_"+T;if(N[D]===void 0){if(typeof C==="number"||typeof C==="boolean")N[D]=C;else N[D]=C.clone();return!0}else{let G=N[D];if(typeof C==="number"||typeof C==="boolean"){if(G!==C)return N[D]=C,!0}else if(G.equals(C)===!1)return G.copy(C),!0}return!1}function b(P){let S=P.uniforms,T=0,N=16;for(let D=0,G=S.length;D<G;D++){let w=Array.isArray(S[D])?S[D]:[S[D]];for(let M=0,R=w.length;M<R;M++){let W=w[M],H=Array.isArray(W.value)?W.value:[W.value];for(let V=0,te=H.length;V<te;V++){let Z=H[V],ae=_(Z),X=T%N,fe=X%ae.boundary,ve=X+fe;if(T+=fe,ve!==0&&N-ve<ae.storage)T+=N-ve;W.__data=new Float32Array(ae.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=T,T+=ae.storage}}}let C=T%N;if(C>0)T+=N-C;return P.__size=T,P.__cache={},this}function _(P){let S={boundary:0,storage:0};if(typeof P==="number"||typeof P==="boolean")S.boundary=4,S.storage=4;else if(P.isVector2)S.boundary=8,S.storage=8;else if(P.isVector3||P.isColor)S.boundary=16,S.storage=12;else if(P.isVector4)S.boundary=16,S.storage=16;else if(P.isMatrix3)S.boundary=48,S.storage=48;else if(P.isMatrix4)S.boundary=64,S.storage=64;else if(P.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P);return S}function u(P){let S=P.target;S.removeEventListener("dispose",u);let T=a.indexOf(S.__bindingPointIndex);a.splice(T,1),e.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let P in s)e.deleteBuffer(s[P]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class Fc{constructor(e={}){let{canvas:t=Gd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;let m=new Uint32Array(4),b=new Int32Array(4),_=null,u=null,p=[],P=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,T=!1;this._outputColorSpace=fi;let N=0,C=0,D=null,G=-1,w=null,M=new _t,R=new _t,W=null,H=new nt(0),V=0,{width:te,height:Z}=t,ae=1,X=null,fe=null,ve=new _t(0,0,te,Z),We=new _t(0,0,te,Z),tt=!1,Rt=new vr,at=!1,Q=!1,ue=new At,ce=new k,Ie=new _t,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function Lt(){return D===null?ae:1}let A=n;function gt(v,U){return t.getContext(v,U)}try{let v={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${Hh}`);if(t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",le,!1),t.addEventListener("webglcontextcreationerror",be,!1),A===null){if(A=gt("webgl2",v),A===null)if(gt("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let $e,ze,Me,bt,De,Ue,Ut,Ct,Pt,E,y,O,K,ie,q,we,oe,Ce,He,re,ye,Re,Le,_e;function Ye(){if($e=new a0(A),$e.init(),Re=new ky(A,$e),ze=new jg(A,$e,e,Re),Me=new Uy(A,$e),ze.reversedDepthBuffer&&h)Me.buffers.depth.setReversed(!0);bt=new c0(A),De=new Sy,Ue=new Fy(A,$e,Me,De,ze,Re,bt),Ut=new t0(S),Ct=new r0(S),Pt=new mp(A),Le=new Kg(A,Pt),E=new o0(A,Pt,bt,Le),y=new d0(A,E,Pt,bt),He=new h0(A,ze,Ue),we=new e0(De),O=new by(S,Ut,Ct,$e,ze,Le,we),K=new Hy(S,De),ie=new wy,q=new Py($e),Ce=new Jg(S,Ut,Ct,Me,y,f,o),oe=new Dy(S,y,ze),_e=new Gy(A,bt,ze,Me),re=new Qg(A,$e,bt),ye=new l0(A,$e,bt),bt.programs=O.programs,S.capabilities=ze,S.extensions=$e,S.properties=De,S.renderLists=ie,S.shadowMap=oe,S.state=Me,S.info=bt}Ye();let I=new Pu(S,A);this.xr=I,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let v=$e.get("WEBGL_lose_context");if(v)v.loseContext()},this.forceContextRestore=function(){let v=$e.get("WEBGL_lose_context");if(v)v.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(v){if(v===void 0)return;ae=v,this.setSize(te,Z,!1)},this.getSize=function(v){return v.set(te,Z)},this.setSize=function(v,U,z=!0){if(I.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(te=v,Z=U,t.width=Math.floor(v*ae),t.height=Math.floor(U*ae),z===!0)t.style.width=v+"px",t.style.height=U+"px";this.setViewport(0,0,v,U)},this.getDrawingBufferSize=function(v){return v.set(te*ae,Z*ae).floor()},this.setDrawingBufferSize=function(v,U,z){te=v,Z=U,ae=z,t.width=Math.floor(v*z),t.height=Math.floor(U*z),this.setViewport(0,0,v,U)},this.getCurrentViewport=function(v){return v.copy(M)},this.getViewport=function(v){return v.copy(ve)},this.setViewport=function(v,U,z,B){if(v.isVector4)ve.set(v.x,v.y,v.z,v.w);else ve.set(v,U,z,B);Me.viewport(M.copy(ve).multiplyScalar(ae).round())},this.getScissor=function(v){return v.copy(We)},this.setScissor=function(v,U,z,B){if(v.isVector4)We.set(v.x,v.y,v.z,v.w);else We.set(v,U,z,B);Me.scissor(R.copy(We).multiplyScalar(ae).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(v){Me.setScissorTest(tt=v)},this.setOpaqueSort=function(v){X=v},this.setTransparentSort=function(v){fe=v},this.getClearColor=function(v){return v.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(v=!0,U=!0,z=!0){let B=0;if(v){let F=!1;if(D!==null){let ne=D.texture.format;F=ne===Tl||ne===El||ne===wl}if(F){let ne=D.texture.type,he=ne===di||ne===bs||ne===cr||ne===Ss||ne===Sl||ne===Ml,Ee=Ce.getClearColor(),xe=Ce.getClearAlpha(),{r:Fe,g:Be,b:Ne}=Ee;if(he)m[0]=Fe,m[1]=Be,m[2]=Ne,m[3]=xe,A.clearBufferuiv(A.COLOR,0,m);else b[0]=Fe,b[1]=Be,b[2]=Ne,b[3]=xe,A.clearBufferiv(A.COLOR,0,b)}else B|=A.COLOR_BUFFER_BIT}if(U)B|=A.DEPTH_BUFFER_BIT;if(z)B|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);A.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",le,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Ce.dispose(),ie.dispose(),q.dispose(),De.dispose(),Ut.dispose(),Ct.dispose(),y.dispose(),Le.dispose(),_e.dispose(),O.dispose(),I.dispose(),I.removeEventListener("sessionstart",pn),I.removeEventListener("sessionend",Yt),Vt.stop()};function pe(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function le(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let v=bt.autoReset,U=oe.enabled,z=oe.autoUpdate,B=oe.needsUpdate,F=oe.type;Ye(),bt.autoReset=v,oe.enabled=U,oe.autoUpdate=z,oe.needsUpdate=B,oe.type=F}function be(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function se(v){let U=v.target;U.removeEventListener("dispose",se),J(U)}function J(v){Ae(v),De.remove(v)}function Ae(v){let U=De.get(v).programs;if(U!==void 0){if(U.forEach(function(z){O.releaseProgram(z)}),v.isShaderMaterial)O.releaseShaderCache(v)}}this.renderBufferDirect=function(v,U,z,B,F,ne){if(U===null)U=Ve;let he=F.isMesh&&F.matrixWorld.determinant()<0,Ee=Bo(v,U,z,B,F);Me.setMaterial(B,he);let xe=z.index,Fe=1;if(B.wireframe===!0){if(xe=E.getWireframeAttribute(z),xe===void 0)return;Fe=2}let Be=z.drawRange,Ne=z.attributes.position,Ke=Be.start*Fe,dt=(Be.start+Be.count)*Fe;if(ne!==null)Ke=Math.max(Ke,ne.start*Fe),dt=Math.min(dt,(ne.start+ne.count)*Fe);if(xe!==null)Ke=Math.max(Ke,0),dt=Math.min(dt,xe.count);else if(Ne!==void 0&&Ne!==null)Ke=Math.max(Ke,0),dt=Math.min(dt,Ne.count);let Tt=dt-Ke;if(Tt<0||Tt===1/0)return;Le.setup(F,B,Ee,z,xe);let xt,mt=re;if(xe!==null)xt=Pt.get(xe),mt=ye,mt.setIndex(xt);if(F.isMesh)if(B.wireframe===!0)Me.setLineWidth(B.wireframeLinewidth*Lt()),mt.setMode(A.LINES);else mt.setMode(A.TRIANGLES);else if(F.isLine){let Pe=B.linewidth;if(Pe===void 0)Pe=1;if(Me.setLineWidth(Pe*Lt()),F.isLineSegments)mt.setMode(A.LINES);else if(F.isLineLoop)mt.setMode(A.LINE_LOOP);else mt.setMode(A.LINE_STRIP)}else if(F.isPoints)mt.setMode(A.POINTS);else if(F.isSprite)mt.setMode(A.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ps("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(!$e.get("WEBGL_multi_draw")){let{_multiDrawStarts:Pe,_multiDrawCounts:Mt,_multiDrawCount:it}=F,Ft=xe?Pt.get(xe).bytesPerElement:1,Dn=De.get(B).currentProgram.getUniforms();for(let Zt=0;Zt<it;Zt++)Dn.setValue(A,"_gl_DrawID",Zt),mt.render(Pe[Zt]/Ft,Mt[Zt])}else mt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else if(F.isInstancedMesh)mt.renderInstances(Ke,Tt,F.count);else if(z.isInstancedBufferGeometry){let Pe=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Mt=Math.min(z.instanceCount,Pe);mt.renderInstances(Ke,Tt,Mt)}else mt.render(Ke,Tt)};function Oe(v,U,z){if(v.transparent===!0&&v.side===cn&&v.forceSinglePass===!1)v.side=yn,v.needsUpdate=!0,ii(v,U,z),v.side=ms,v.needsUpdate=!0,ii(v,U,z),v.side=cn;else ii(v,U,z)}this.compile=function(v,U,z=null){if(z===null)z=v;if(u=q.get(z),u.init(U),P.push(u),z.traverseVisible(function(F){if(F.isLight&&F.layers.test(U.layers)){if(u.pushLight(F),F.castShadow)u.pushShadow(F)}}),v!==z)v.traverseVisible(function(F){if(F.isLight&&F.layers.test(U.layers)){if(u.pushLight(F),F.castShadow)u.pushShadow(F)}});u.setupLights();let B=new Set;return v.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ne=F.material;if(ne)if(Array.isArray(ne))for(let he=0;he<ne.length;he++){let Ee=ne[he];Oe(Ee,z,F),B.add(Ee)}else Oe(ne,z,F),B.add(ne)}),u=P.pop(),B},this.compileAsync=function(v,U,z=null){let B=this.compile(v,U,z);return new Promise((F)=>{function ne(){if(B.forEach(function(he){if(De.get(he).currentProgram.isReady())B.delete(he)}),B.size===0){F(v);return}setTimeout(ne,10)}if($e.get("KHR_parallel_shader_compile")!==null)ne();else setTimeout(ne,10)})};let ht=null;function rt(v){if(ht)ht(v)}function pn(){Vt.stop()}function Yt(){Vt.start()}let Vt=new vu;if(Vt.setAnimationLoop(rt),typeof self<"u")Vt.setContext(self);this.setAnimationLoop=function(v){ht=v,I.setAnimationLoop(v),v===null?Vt.stop():Vt.start()},I.addEventListener("sessionstart",pn),I.addEventListener("sessionend",Yt),this.render=function(v,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(v.matrixWorldAutoUpdate===!0)v.updateMatrixWorld();if(U.parent===null&&U.matrixWorldAutoUpdate===!0)U.updateMatrixWorld();if(I.enabled===!0&&I.isPresenting===!0){if(I.cameraAutoUpdate===!0)I.updateCamera(U);U=I.getCamera()}if(v.isScene===!0)v.onBeforeRender(S,v,U,D);if(u=q.get(v,P.length),u.init(U),P.push(u),ue.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Rt.setFromProjectionMatrix(ue,sc,U.reversedDepth),Q=this.localClippingEnabled,at=we.init(this.clippingPlanes,Q),_=ie.get(v,p.length),_.init(),p.push(_),I.enabled===!0&&I.isPresenting===!0){let ne=S.xr.getDepthSensingMesh();if(ne!==null)Js(ne,U,-1/0,S.sortObjects)}if(Js(v,U,0,S.sortObjects),_.finish(),S.sortObjects===!0)_.sort(X,fe);if(Xe=I.enabled===!1||I.isPresenting===!1||I.hasDepthSensing()===!1,Xe)Ce.addToRenderList(_,v);if(this.info.render.frame++,at===!0)we.beginShadows();let z=u.state.shadowsArray;if(oe.render(z,v,U),at===!0)we.endShadows();if(this.info.autoReset===!0)this.info.reset();let B=_.opaque,F=_.transmissive;if(u.setupLights(),U.isArrayCamera){let ne=U.cameras;if(F.length>0)for(let he=0,Ee=ne.length;he<Ee;he++){let xe=ne[he];Ks(B,F,v,xe)}if(Xe)Ce.render(v);for(let he=0,Ee=ne.length;he<Ee;he++){let xe=ne[he];ta(_,v,xe,xe.viewport)}}else{if(F.length>0)Ks(B,F,v,U);if(Xe)Ce.render(v);ta(_,v,U)}if(D!==null&&C===0)Ue.updateMultisampleRenderTarget(D),Ue.updateRenderTargetMipmap(D);if(v.isScene===!0)v.onAfterRender(S,v,U);if(Le.resetDefaultState(),G=-1,w=null,P.pop(),P.length>0){if(u=P[P.length-1],at===!0)we.setGlobalState(S.clippingPlanes,u.state.camera)}else u=null;if(p.pop(),p.length>0)_=p[p.length-1];else _=null};function Js(v,U,z,B){if(v.visible===!1)return;if(v.layers.test(U.layers)){if(v.isGroup)z=v.renderOrder;else if(v.isLOD){if(v.autoUpdate===!0)v.update(U)}else if(v.isLight){if(u.pushLight(v),v.castShadow)u.pushShadow(v)}else if(v.isSprite){if(!v.frustumCulled||Rt.intersectsSprite(v)){if(B)Ie.setFromMatrixPosition(v.matrixWorld).applyMatrix4(ue);let he=y.update(v),Ee=v.material;if(Ee.visible)_.push(v,he,Ee,z,Ie.z,null)}}else if(v.isMesh||v.isLine||v.isPoints){if(!v.frustumCulled||Rt.intersectsObject(v)){let he=y.update(v),Ee=v.material;if(B){if(v.boundingSphere!==void 0){if(v.boundingSphere===null)v.computeBoundingSphere();Ie.copy(v.boundingSphere.center)}else{if(he.boundingSphere===null)he.computeBoundingSphere();Ie.copy(he.boundingSphere.center)}Ie.applyMatrix4(v.matrixWorld).applyMatrix4(ue)}if(Array.isArray(Ee)){let xe=he.groups;for(let Fe=0,Be=xe.length;Fe<Be;Fe++){let Ne=xe[Fe],Ke=Ee[Ne.materialIndex];if(Ke&&Ke.visible)_.push(v,he,Ke,z,Ie.z,Ne)}}else if(Ee.visible)_.push(v,he,Ee,z,Ie.z,null)}}}let ne=v.children;for(let he=0,Ee=ne.length;he<Ee;he++)Js(ne[he],U,z,B)}function ta(v,U,z,B){let{opaque:F,transmissive:ne,transparent:he}=v;if(u.setupLightsView(z),at===!0)we.setGlobalState(S.clippingPlanes,z);if(B)Me.viewport(M.copy(B));if(F.length>0)ji(F,U,z);if(ne.length>0)ji(ne,U,z);if(he.length>0)ji(he,U,z);Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Ks(v,U,z,B){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;if(u.state.transmissionRenderTarget[B.id]===void 0)u.state.transmissionRenderTarget[B.id]=new Zn(1,1,{generateMipmaps:!0,type:$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float")?hr:di,minFilter:xs,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace});let ne=u.state.transmissionRenderTarget[B.id],he=B.viewport||M;ne.setSize(he.z*S.transmissionResolutionScale,he.w*S.transmissionResolutionScale);let Ee=S.getRenderTarget(),xe=S.getActiveCubeFace(),Fe=S.getActiveMipmapLevel();if(S.setRenderTarget(ne),S.getClearColor(H),V=S.getClearAlpha(),V<1)S.setClearColor(16777215,0.5);if(S.clear(),Xe)Ce.render(z);let Be=S.toneMapping;S.toneMapping=Yn;let Ne=B.viewport;if(B.viewport!==void 0)B.viewport=void 0;if(u.setupLightsView(B),at===!0)we.setGlobalState(S.clippingPlanes,B);if(ji(v,z,B),Ue.updateMultisampleRenderTarget(ne),Ue.updateRenderTargetMipmap(ne),$e.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let dt=0,Tt=U.length;dt<Tt;dt++){let xt=U[dt],{object:mt,geometry:Pe,material:Mt,group:it}=xt;if(Mt.side===cn&&mt.layers.test(B.layers)){let Ft=Mt.side;Mt.side=yn,Mt.needsUpdate=!0,es(mt,z,B,Pe,Mt,it),Mt.side=Ft,Mt.needsUpdate=!0,Ke=!0}}if(Ke===!0)Ue.updateMultisampleRenderTarget(ne),Ue.updateRenderTargetMipmap(ne)}if(S.setRenderTarget(Ee,xe,Fe),S.setClearColor(H,V),Ne!==void 0)B.viewport=Ne;S.toneMapping=Be}function ji(v,U,z){let B=U.isScene===!0?U.overrideMaterial:null;for(let F=0,ne=v.length;F<ne;F++){let he=v[F],{object:Ee,geometry:xe,group:Fe,material:Be}=he;if(Be.allowOverride===!0&&B!==null)Be=B;if(Ee.layers.test(z.layers))es(Ee,U,z,xe,Be,Fe)}}function es(v,U,z,B,F,ne){if(v.onBeforeRender(S,U,z,B,F,ne),v.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),F.onBeforeRender(S,U,z,B,v,ne),F.transparent===!0&&F.side===cn&&F.forceSinglePass===!1)F.side=yn,F.needsUpdate=!0,S.renderBufferDirect(z,U,B,F,v,ne),F.side=ms,F.needsUpdate=!0,S.renderBufferDirect(z,U,B,F,v,ne),F.side=cn;else S.renderBufferDirect(z,U,B,F,v,ne);v.onAfterRender(S,U,z,B,F,ne)}function ii(v,U,z){if(U.isScene!==!0)U=Ve;let B=De.get(v),F=u.state.lights,ne=u.state.shadowsArray,he=F.state.version,Ee=O.getParameters(v,F.state,ne,U,z),xe=O.getProgramCacheKey(Ee),Fe=B.programs;if(B.environment=v.isMeshStandardMaterial?U.environment:null,B.fog=U.fog,B.envMap=(v.isMeshStandardMaterial?Ct:Ut).get(v.envMap||B.environment),B.envMapRotation=B.environment!==null&&v.envMap===null?U.environmentRotation:v.envMapRotation,Fe===void 0)v.addEventListener("dispose",se),Fe=new Map,B.programs=Fe;let Be=Fe.get(xe);if(Be!==void 0){if(B.currentProgram===Be&&B.lightsStateVersion===he)return ia(v,Ee),Be}else Ee.uniforms=O.getUniforms(v),v.onBeforeCompile(Ee,S),Be=O.acquireProgram(Ee,xe),Fe.set(xe,Be),B.uniforms=Ee.uniforms;let Ne=B.uniforms;if(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)Ne.clippingPlanes=we.uniform;if(ia(v,Ee),B.needsLights=Ho(v),B.lightsStateVersion=he,B.needsLights)Ne.ambientLightColor.value=F.state.ambient,Ne.lightProbe.value=F.state.probe,Ne.directionalLights.value=F.state.directional,Ne.directionalLightShadows.value=F.state.directionalShadow,Ne.spotLights.value=F.state.spot,Ne.spotLightShadows.value=F.state.spotShadow,Ne.rectAreaLights.value=F.state.rectArea,Ne.ltc_1.value=F.state.rectAreaLTC1,Ne.ltc_2.value=F.state.rectAreaLTC2,Ne.pointLights.value=F.state.point,Ne.pointLightShadows.value=F.state.pointShadow,Ne.hemisphereLights.value=F.state.hemi,Ne.directionalShadowMap.value=F.state.directionalShadowMap,Ne.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ne.spotShadowMap.value=F.state.spotShadowMap,Ne.spotLightMatrix.value=F.state.spotLightMatrix,Ne.spotLightMap.value=F.state.spotLightMap,Ne.pointShadowMap.value=F.state.pointShadowMap,Ne.pointShadowMatrix.value=F.state.pointShadowMatrix;return B.currentProgram=Be,B.uniformsList=null,Be}function na(v){if(v.uniformsList===null){let U=v.currentProgram.getUniforms();v.uniformsList=Er.seqWithValue(U.seq,v.uniforms)}return v.uniformsList}function ia(v,U){let z=De.get(v);z.outputColorSpace=U.outputColorSpace,z.batching=U.batching,z.batchingColor=U.batchingColor,z.instancing=U.instancing,z.instancingColor=U.instancingColor,z.instancingMorph=U.instancingMorph,z.skinning=U.skinning,z.morphTargets=U.morphTargets,z.morphNormals=U.morphNormals,z.morphColors=U.morphColors,z.morphTargetsCount=U.morphTargetsCount,z.numClippingPlanes=U.numClippingPlanes,z.numIntersection=U.numClipIntersection,z.vertexAlphas=U.vertexAlphas,z.vertexTangents=U.vertexTangents,z.toneMapping=U.toneMapping}function Bo(v,U,z,B,F){if(U.isScene!==!0)U=Ve;Ue.resetTextureUnits();let ne=U.fog,he=B.isMeshStandardMaterial?U.environment:null,Ee=D===null?S.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:ur,xe=(B.isMeshStandardMaterial?Ct:Ut).get(B.envMap||he),Fe=B.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Be=!!z.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ne=!!z.morphAttributes.position,Ke=!!z.morphAttributes.normal,dt=!!z.morphAttributes.color,Tt=Yn;if(B.toneMapped){if(D===null||D.isXRRenderTarget===!0)Tt=S.toneMapping}let xt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,mt=xt!==void 0?xt.length:0,Pe=De.get(B),Mt=u.state.lights;if(at===!0){if(Q===!0||v!==w){let de=v===w&&B.id===G;we.setState(B,v,de)}}let it=!1;if(B.version===Pe.__version){if(Pe.needsLights&&Pe.lightsStateVersion!==Mt.state.version)it=!0;else if(Pe.outputColorSpace!==Ee)it=!0;else if(F.isBatchedMesh&&Pe.batching===!1)it=!0;else if(!F.isBatchedMesh&&Pe.batching===!0)it=!0;else if(F.isBatchedMesh&&Pe.batchingColor===!0&&F.colorTexture===null)it=!0;else if(F.isBatchedMesh&&Pe.batchingColor===!1&&F.colorTexture!==null)it=!0;else if(F.isInstancedMesh&&Pe.instancing===!1)it=!0;else if(!F.isInstancedMesh&&Pe.instancing===!0)it=!0;else if(F.isSkinnedMesh&&Pe.skinning===!1)it=!0;else if(!F.isSkinnedMesh&&Pe.skinning===!0)it=!0;else if(F.isInstancedMesh&&Pe.instancingColor===!0&&F.instanceColor===null)it=!0;else if(F.isInstancedMesh&&Pe.instancingColor===!1&&F.instanceColor!==null)it=!0;else if(F.isInstancedMesh&&Pe.instancingMorph===!0&&F.morphTexture===null)it=!0;else if(F.isInstancedMesh&&Pe.instancingMorph===!1&&F.morphTexture!==null)it=!0;else if(Pe.envMap!==xe)it=!0;else if(B.fog===!0&&Pe.fog!==ne)it=!0;else if(Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==we.numPlanes||Pe.numIntersection!==we.numIntersection))it=!0;else if(Pe.vertexAlphas!==Fe)it=!0;else if(Pe.vertexTangents!==Be)it=!0;else if(Pe.morphTargets!==Ne)it=!0;else if(Pe.morphNormals!==Ke)it=!0;else if(Pe.morphColors!==dt)it=!0;else if(Pe.toneMapping!==Tt)it=!0;else if(Pe.morphTargetsCount!==mt)it=!0}else it=!0,Pe.__version=B.version;let Ft=Pe.currentProgram;if(it===!0)Ft=ii(B,U,F);let Dn=!1,Zt=!1,x=!1,L=Ft.getUniforms(),Y=Pe.uniforms;if(Me.useProgram(Ft.program))Dn=!0,Zt=!0,x=!0;if(B.id!==G)G=B.id,Zt=!0;if(Dn||w!==v){if(Me.buffers.depth.getReversed()&&v.reversedDepth!==!0)v._reversedDepth=!0,v.updateProjectionMatrix();L.setValue(A,"projectionMatrix",v.projectionMatrix),L.setValue(A,"viewMatrix",v.matrixWorldInverse);let Te=L.map.cameraPosition;if(Te!==void 0)Te.setValue(A,ce.setFromMatrixPosition(v.matrixWorld));if(ze.logarithmicDepthBuffer)L.setValue(A,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2));if(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)L.setValue(A,"isOrthographic",v.isOrthographicCamera===!0);if(w!==v)w=v,Zt=!0,x=!0}if(F.isSkinnedMesh){L.setOptional(A,F,"bindMatrix"),L.setOptional(A,F,"bindMatrixInverse");let de=F.skeleton;if(de){if(de.boneTexture===null)de.computeBoneTexture();L.setValue(A,"boneTexture",de.boneTexture,Ue)}}if(F.isBatchedMesh){if(L.setOptional(A,F,"batchingTexture"),L.setValue(A,"batchingTexture",F._matricesTexture,Ue),L.setOptional(A,F,"batchingIdTexture"),L.setValue(A,"batchingIdTexture",F._indirectTexture,Ue),L.setOptional(A,F,"batchingColorTexture"),F._colorsTexture!==null)L.setValue(A,"batchingColorTexture",F._colorsTexture,Ue)}let j=z.morphAttributes;if(j.position!==void 0||j.normal!==void 0||j.color!==void 0)He.update(F,z,Ft);if(Zt||Pe.receiveShadow!==F.receiveShadow)Pe.receiveShadow=F.receiveShadow,L.setValue(A,"receiveShadow",F.receiveShadow);if(B.isMeshGouraudMaterial&&B.envMap!==null)Y.envMap.value=xe,Y.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1;if(B.isMeshStandardMaterial&&B.envMap===null&&U.environment!==null)Y.envMapIntensity.value=U.environmentIntensity;if(Zt){if(L.setValue(A,"toneMappingExposure",S.toneMappingExposure),Pe.needsLights)zo(Y,x);if(ne&&B.fog===!0)K.refreshFogUniforms(Y,ne);K.refreshMaterialUniforms(Y,B,ae,Z,u.state.transmissionRenderTarget[v.id]),Er.upload(A,na(Pe),Y,Ue)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0)Er.upload(A,na(Pe),Y,Ue),B.uniformsNeedUpdate=!1;if(B.isSpriteMaterial)L.setValue(A,"center",F.center);if(L.setValue(A,"modelViewMatrix",F.modelViewMatrix),L.setValue(A,"normalMatrix",F.normalMatrix),L.setValue(A,"modelMatrix",F.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){let de=B.uniformsGroups;for(let Te=0,Ge=de.length;Te<Ge;Te++){let wt=de[Te];_e.update(wt,Ft),_e.bind(wt,Ft)}}return Ft}function zo(v,U){v.ambientLightColor.needsUpdate=U,v.lightProbe.needsUpdate=U,v.directionalLights.needsUpdate=U,v.directionalLightShadows.needsUpdate=U,v.pointLights.needsUpdate=U,v.pointLightShadows.needsUpdate=U,v.spotLights.needsUpdate=U,v.spotLightShadows.needsUpdate=U,v.rectAreaLights.needsUpdate=U,v.hemisphereLights.needsUpdate=U}function Ho(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(v,U,z){let B=De.get(v);if(B.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1)B.__useRenderToTexture=!1;De.get(v.texture).__webglTexture=U,De.get(v.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:z,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,U){let z=De.get(v);z.__webglFramebuffer=U,z.__useDefaultFramebuffer=U===void 0};let sa=A.createFramebuffer();this.setRenderTarget=function(v,U=0,z=0){D=v,N=U,C=z;let B=!0,F=null,ne=!1,he=!1;if(v){let xe=De.get(v);if(xe.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(A.FRAMEBUFFER,null),B=!1;else if(xe.__webglFramebuffer===void 0)Ue.setupRenderTarget(v);else if(xe.__hasExternalTextures)Ue.rebindTextures(v,De.get(v.texture).__webglTexture,De.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Ne=v.depthTexture;if(xe.__boundDepthTexture!==Ne){if(Ne!==null&&De.has(Ne)&&(v.width!==Ne.image.width||v.height!==Ne.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(v)}}let Fe=v.texture;if(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)he=!0;let Be=De.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget){if(Array.isArray(Be[U]))F=Be[U][z];else F=Be[U];ne=!0}else if(v.samples>0&&Ue.useMultisampledRTT(v)===!1)F=De.get(v).__webglMultisampledFramebuffer;else if(Array.isArray(Be))F=Be[z];else F=Be;M.copy(v.viewport),R.copy(v.scissor),W=v.scissorTest}else M.copy(ve).multiplyScalar(ae).floor(),R.copy(We).multiplyScalar(ae).floor(),W=tt;if(z!==0)F=sa;if(Me.bindFramebuffer(A.FRAMEBUFFER,F)&&B)Me.drawBuffers(v,F);if(Me.viewport(M),Me.scissor(R),Me.setScissorTest(W),ne){let xe=De.get(v.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+U,xe.__webglTexture,z)}else if(he){let xe=U;for(let Fe=0;Fe<v.textures.length;Fe++){let Be=De.get(v.textures[Fe]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Fe,Be.__webglTexture,z,xe)}}else if(v!==null&&z!==0){let xe=De.get(v.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,xe.__webglTexture,z)}G=-1},this.readRenderTargetPixels=function(v,U,z,B,F,ne,he,Ee=0){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=De.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&he!==void 0)xe=xe[he];if(xe){Me.bindFramebuffer(A.FRAMEBUFFER,xe);try{let Fe=v.textures[Ee],{format:Be,type:Ne}=Fe;if(!ze.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ze.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(U>=0&&U<=v.width-B&&(z>=0&&z<=v.height-F)){if(v.textures.length>1)A.readBuffer(A.COLOR_ATTACHMENT0+Ee);A.readPixels(U,z,B,F,Re.convert(Be),Re.convert(Ne),ne)}}finally{let Fe=D!==null?De.get(D).__webglFramebuffer:null;Me.bindFramebuffer(A.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(v,U,z,B,F,ne,he,Ee=0){if(!(v&&v.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=De.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&he!==void 0)xe=xe[he];if(xe)if(U>=0&&U<=v.width-B&&(z>=0&&z<=v.height-F)){Me.bindFramebuffer(A.FRAMEBUFFER,xe);let Fe=v.textures[Ee],{format:Be,type:Ne}=Fe;if(!ze.textureFormatReadable(Be))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ze.textureTypeReadable(Ne))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=A.createBuffer();if(A.bindBuffer(A.PIXEL_PACK_BUFFER,Ke),A.bufferData(A.PIXEL_PACK_BUFFER,ne.byteLength,A.STREAM_READ),v.textures.length>1)A.readBuffer(A.COLOR_ATTACHMENT0+Ee);A.readPixels(U,z,B,F,Re.convert(Be),Re.convert(Ne),0);let dt=D!==null?De.get(D).__webglFramebuffer:null;Me.bindFramebuffer(A.FRAMEBUFFER,dt);let Tt=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Wd(A,Tt,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Ke),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,ne),A.deleteBuffer(Ke),A.deleteSync(Tt),ne}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,U=null,z=0){let B=Math.pow(2,-z),F=Math.floor(v.image.width*B),ne=Math.floor(v.image.height*B),he=U!==null?U.x:0,Ee=U!==null?U.y:0;Ue.setTexture2D(v,0),A.copyTexSubImage2D(A.TEXTURE_2D,z,0,0,he,Ee,F,ne),Me.unbindTexture()};let Go=A.createFramebuffer(),ra=A.createFramebuffer();if(this.copyTextureToTexture=function(v,U,z=null,B=null,F=0,ne=null){if(ne===null)if(F!==0)ps("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ne=F,F=0;else ne=0;let he,Ee,xe,Fe,Be,Ne,Ke,dt,Tt,xt=v.isCompressedTexture?v.mipmaps[ne]:v.image;if(z!==null)he=z.max.x-z.min.x,Ee=z.max.y-z.min.y,xe=z.isBox3?z.max.z-z.min.z:1,Fe=z.min.x,Be=z.min.y,Ne=z.isBox3?z.min.z:0;else{let j=Math.pow(2,-F);if(he=Math.floor(xt.width*j),Ee=Math.floor(xt.height*j),v.isDataArrayTexture)xe=xt.depth;else if(v.isData3DTexture)xe=Math.floor(xt.depth*j);else xe=1;Fe=0,Be=0,Ne=0}if(B!==null)Ke=B.x,dt=B.y,Tt=B.z;else Ke=0,dt=0,Tt=0;let mt=Re.convert(U.format),Pe=Re.convert(U.type),Mt;if(U.isData3DTexture)Ue.setTexture3D(U,0),Mt=A.TEXTURE_3D;else if(U.isDataArrayTexture||U.isCompressedArrayTexture)Ue.setTexture2DArray(U,0),Mt=A.TEXTURE_2D_ARRAY;else Ue.setTexture2D(U,0),Mt=A.TEXTURE_2D;A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,U.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,U.unpackAlignment);let it=A.getParameter(A.UNPACK_ROW_LENGTH),Ft=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Dn=A.getParameter(A.UNPACK_SKIP_PIXELS),Zt=A.getParameter(A.UNPACK_SKIP_ROWS),x=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,xt.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,xt.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Fe),A.pixelStorei(A.UNPACK_SKIP_ROWS,Be),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Ne);let L=v.isDataArrayTexture||v.isData3DTexture,Y=U.isDataArrayTexture||U.isData3DTexture;if(v.isDepthTexture){let j=De.get(v),de=De.get(U),Te=De.get(j.__renderTarget),Ge=De.get(de.__renderTarget);Me.bindFramebuffer(A.READ_FRAMEBUFFER,Te.__webglFramebuffer),Me.bindFramebuffer(A.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let wt=0;wt<xe;wt++){if(L)A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,De.get(v).__webglTexture,F,Ne+wt),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,De.get(U).__webglTexture,ne,Tt+wt);A.blitFramebuffer(Fe,Be,he,Ee,Ke,dt,he,Ee,A.DEPTH_BUFFER_BIT,A.NEAREST)}Me.bindFramebuffer(A.READ_FRAMEBUFFER,null),Me.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(F!==0||v.isRenderTargetTexture||De.has(v)){let j=De.get(v),de=De.get(U);Me.bindFramebuffer(A.READ_FRAMEBUFFER,Go),Me.bindFramebuffer(A.DRAW_FRAMEBUFFER,ra);for(let Te=0;Te<xe;Te++){if(L)A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,j.__webglTexture,F,Ne+Te);else A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,j.__webglTexture,F);if(Y)A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,de.__webglTexture,ne,Tt+Te);else A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,de.__webglTexture,ne);if(F!==0)A.blitFramebuffer(Fe,Be,he,Ee,Ke,dt,he,Ee,A.COLOR_BUFFER_BIT,A.NEAREST);else if(Y)A.copyTexSubImage3D(Mt,ne,Ke,dt,Tt+Te,Fe,Be,he,Ee);else A.copyTexSubImage2D(Mt,ne,Ke,dt,Fe,Be,he,Ee)}Me.bindFramebuffer(A.READ_FRAMEBUFFER,null),Me.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(Y)if(v.isDataTexture||v.isData3DTexture)A.texSubImage3D(Mt,ne,Ke,dt,Tt,he,Ee,xe,mt,Pe,xt.data);else if(U.isCompressedArrayTexture)A.compressedTexSubImage3D(Mt,ne,Ke,dt,Tt,he,Ee,xe,mt,xt.data);else A.texSubImage3D(Mt,ne,Ke,dt,Tt,he,Ee,xe,mt,Pe,xt);else if(v.isDataTexture)A.texSubImage2D(A.TEXTURE_2D,ne,Ke,dt,he,Ee,mt,Pe,xt.data);else if(v.isCompressedTexture)A.compressedTexSubImage2D(A.TEXTURE_2D,ne,Ke,dt,xt.width,xt.height,mt,xt.data);else A.texSubImage2D(A.TEXTURE_2D,ne,Ke,dt,he,Ee,mt,Pe,xt);if(A.pixelStorei(A.UNPACK_ROW_LENGTH,it),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Ft),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Dn),A.pixelStorei(A.UNPACK_SKIP_ROWS,Zt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,x),ne===0&&U.generateMipmaps)A.generateMipmap(Mt);Me.unbindTexture()},this.initRenderTarget=function(v){if(De.get(v).__webglFramebuffer===void 0)Ue.setupRenderTarget(v)},this.initTexture=function(v){if(v.isCubeTexture)Ue.setTextureCube(v,0);else if(v.isData3DTexture)Ue.setTexture3D(v,0);else if(v.isDataArrayTexture||v.isCompressedArrayTexture)Ue.setTexture2DArray(v,0);else Ue.setTexture2D(v,0);Me.unbindTexture()},this.resetState=function(){N=0,C=0,D=null,Me.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sc}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}}var mo="pie-duo-office-media-v01",lo=[{id:"crystal-gold",name:"Crystal Gold",plain:"Clear glass, gold light — Cohen reference",glassBg:"rgba(20,25,40,0.45)",glassBorder:"rgba(255,233,168,0.55)",accent:"#f2c94c",glow:"#38bdf8"},{id:"electric-cobalt",name:"Electric Cobalt",plain:"Gemini glass — deep blue light",glassBg:"rgba(10,20,60,0.48)",glassBorder:"rgba(125,211,252,0.6)",accent:"#38bdf8",glow:"#2563eb"},{id:"magenta-sunset",name:"Magenta Sunset",plain:"Gemini glass — pink and violet dusk",glassBg:"rgba(50,12,45,0.48)",glassBorder:"rgba(249,168,212,0.6)",accent:"#f472b6",glow:"#a855f7"},{id:"emerald-abyss",name:"Emerald Abyss",plain:"Gemini glass — deep green water",glassBg:"rgba(4,40,34,0.48)",glassBorder:"rgba(110,231,183,0.6)",accent:"#2dd4bf",glow:"#059669"},{id:"amber-neon",name:"Amber Neon",plain:"Gemini glass — warm amber glow",glassBg:"rgba(45,28,4,0.48)",glassBorder:"rgba(252,211,77,0.62)",accent:"#fbbf24",glow:"#f97316"}];function kc(e){return lo.find((t)=>t.id===e)??lo[0]}var co=[{id:"crystal-clear",name:"Crystal Clear",hex:"#e8f4ff",opacity:0.34},{id:"dawn-desert-gold",name:"Dawn Desert Gold",hex:"#f2c94c",opacity:0.42},{id:"earth-brown",name:"Earth Brown",hex:"#a9744f",opacity:0.46},{id:"stone-gray",name:"Stone Gray",hex:"#9aa7b4",opacity:0.44},{id:"river-teal",name:"River Teal",hex:"#14b8a6",opacity:0.44},{id:"sky-blue",name:"Sky Blue",hex:"#38bdf8",opacity:0.42},{id:"ember-red",name:"Ember Red",hex:"#ef4444",opacity:0.44},{id:"crown-amethyst-violet",name:"Crown Amethyst Violet",hex:"#a855f7",opacity:0.44}];function Ds(e){return co.find((t)=>t.id===e)??co[0]}var Rs=[{id:"library",name:"Library",plain:"Bookcases — translucent colour-coded spines, gold crosses",bg:"#2a1f16",panel:"#4a3421",accent:"#f2c94c",pattern:"shelves"},{id:"gallery",name:"Gallery",plain:"Journey panels and Christian art in gold frames",bg:"#1c2745",panel:"#2c3d6b",accent:"#ffe9a8",pattern:"frames"},{id:"academy",name:"Academy Board",plain:"Hebrew letters board — Alef to Tav, living allies",bg:"#12362e",panel:"#1c5548",accent:"#a7f3d0",pattern:"letters"},{id:"storehouse",name:"Storehouse Shelf",plain:"Cards and clear cartridges on shelves — enquiries only",bg:"#33241a",panel:"#5a4030",accent:"#fbbf24",pattern:"shelf-cards"},{id:"garden",name:"Garden Window",plain:"Window to green hills and morning light",bg:"#173a2e",panel:"#7dd3a8",accent:"#fef3c7",pattern:"window"},{id:"starfield",name:"Starfield Glass",plain:"Translucent glass to the stars — Gemini sky",bg:"#070d24",panel:"#16265c",accent:"#7dd3fc",pattern:"stars"},{id:"quiet",name:"Quiet Plain",plain:"Calm plain wall, one gold cross — nothing shouting",bg:"#232c42",panel:"#2e3a58",accent:"#f2c94c",pattern:"cross"},{id:"zen-calm",name:"Zen Calm",plain:"Quiet garden wall — bamboo, stones, still water, gold cross light",bg:"#10241f",panel:"#1d3d33",accent:"#f2c94c",pattern:"zen"},{id:"jerusalem-sunset",name:"Jerusalem Sunset",plain:"Stone city at sunset, golden dome, lit windows — reference backdrop",bg:"#2a1c3e",panel:"#6b4a3a",accent:"#f2c94c",pattern:"city"}];function Oc(e){return Rs.find((t)=>t.id===e)??Rs[0]}var go={id:"zen-calm",name:"Zen Calm",plain:"Quiet 3D garden around Pie Duo — bamboo, stone lanterns, still pond, raked rings, slow breathing gold light. Be a light. Be saved.",garden:["bamboo","stone lanterns","still pond","raked gravel rings","smooth stones","soft mist","breathing gold light"],breathMs:8000};function Iu(e,t){if(t||!Number.isFinite(e))return 0.5;return 0.5+0.5*Math.sin(e/go.breathMs*Math.PI*2)}function $i(e){let t=typeof e==="number"&&Number.isFinite(e)?e:174;return Math.max(0,Math.min(180,t))+0}function Lu(e){return Math.round(Math.max(0,Math.min(44,(180-$i(e))*0.28))*10)/10}function Dr(e){let t=e&&typeof e==="object"?e:{},n=t.gestureFix032!==!0||t.gestureFix041!==!0,i=xi.some((s)=>s.id===t.cartLoaded)?String(t.cartLoaded):null;return{saveVersion:10,glass:kc(t.glass).id,shell:Ds(t.shell).id,labels:t.labels!==!1,sound:t.sound===!0,starfield:t.starfield!==!1,hingeDeg:n?174:$i(t.hingeDeg),wallNorth:Rs.some((s)=>s.id===t.wallNorth)?String(t.wallNorth):"library",wallEntry:Rs.some((s)=>s.id===t.wallEntry)?String(t.wallEntry):"gallery",zenCalm:t.zenCalm===!0,gestureMode:n?"fun":t.gestureMode==="custom"?"custom":Rr(t.gestureMode).id,gestures:n?Ar(null,"fun"):t.gestureMode==="custom"?Ar(t.gestures,"custom"):Ar(null,Rr(t.gestureMode).id),deviceYaw:n?0:Pr(t.deviceYaw),devicePitch:n?0:Ir(t.devicePitch),gestureFix032:!0,gestureFix041:!0,idleStyle:xo(t.idleStyle).id,screenSize:t.fillScreen06===!0?Ur(t.screenSize).id:"fill",screenWide051:!0,fillScreen06:!0,cartLoaded:i,cartAdded:oo([...oo(t.cartAdded),...i?[i]:[]]),cartStamps:oo([...oo(t.cartStamps),...i?[i]:[]]),profileName:typeof t.profileName==="string"&&t.profileName.trim()?t.profileName.trim().slice(0,24):"Player 1",avatar:Lr.some((s)=>s.id===t.avatar)?String(t.avatar):"cross",lastApp:Bn.some((s)=>s.id===t.lastApp)?String(t.lastApp):"home",quizRight:_n(t.quizRight,99999),quizBest:_n(t.quizRight,99999)>0?Math.min(_n(t.quizBest,999),_n(t.quizRight,99999)):_n(t.quizBest,999),duelPlayed:_n(t.duelPlayed,99999),duelWins:_n(t.duelPlayed,99999)>0?Math.min(_n(t.duelWins,99999),_n(t.duelPlayed,99999)):_n(t.duelWins,99999),shekels:_n(t.shekels,999999),gemsSeen:Qn(t.gemsSeen,Vi.map((s)=>s.name)),bibleAt:vn(t.bibleAt,vi.length),bibleMarks:Vy(t.bibleMarks,vi.length),movieAt:vn(t.movieAt,Wc.length),galleryAt:vn(t.galleryAt,Vc.length),achievementsSeen:Qn(t.achievementsSeen,So.map((s)=>s.id)),favourites:Qn(t.favourites,Bn.map((s)=>s.id)),recents:Qn(t.recents,Bn.map((s)=>s.id)).slice(0,6),notices:Array.isArray(t.notices)?t.notices.filter((s)=>typeof s==="string"&&!s.startsWith("kind:")).map((s)=>s.slice(0,140)).slice(0,20):[],bibleNote:typeof t.bibleNote==="string"?t.bibleNote.slice(0,500):"",charityDone:Qn(t.charityDone,Cr.map((s)=>s.id)),charityPaid:Qn([...Qn(t.charityPaid,Cr.map((s)=>s.id)),...Array.isArray(t.notices)?t.notices.filter((s)=>typeof s==="string"&&s.startsWith("kind:")).map((s)=>s.slice(5)):[]],Cr.map((s)=>s.id)),textSize:[100,112,125].includes(t.textSize)?t.textSize:100,enquiry:Qn(t.enquiry,kr.map((s)=>s.name)),bookId:Ls(t.bookId).id,bookSpread:In(t.bookSpread,Ls(t.bookId)),bookMarks:Xy(t.bookMarks),bookTurns:_n(t.bookTurns,99999),bookLargeText:t.bookLargeText===!0,bookPlaces:$y(t.bookPlaces),observanceCards:Array.isArray(t.observanceCards)?Qn(t.observanceCards,Is.map((s)=>s.id)):Is.map((s)=>s.id),arMode:Os(t.arMode).id,arDistance:zr(t.arDistance),arScale:wo(t.arScale)}}var Du=[{id:"closed",label:"Closed",deg:0},{id:"laptop",label:"Laptop",deg:105},{id:"book",label:"Book",deg:135},{id:"flat",label:"Flat",deg:180}],Nu=[{id:"game",label:"Game",icon:"\uD83C\uDFAE",plain:"Quick four-battle Cluster Dual here — full Four-Card Reserve and Shalom Town in Pie Duo",live:!0},{id:"movies",label:"Movies",icon:"\uD83C\uDFAC",plain:"Giant Pie Cinema Wall panel player here — not a finished feature",live:!0},{id:"music",label:"Music",icon:"\uD83C\uDFB5",plain:"Shalom Sound Pie — your own music files, on this device, nothing uploaded",live:!0},{id:"cartridges",label:"Cartridges",icon:"\uD83D\uDC8E",plain:"Clear digital cartridges — slide one inside the Pie Duo. Physical concept only",live:!0}],Uu=[{id:"screen",label:"Look at screen",plain:"Zoom to both Pie OS screens"},{id:"desk",label:"Look at desk",plain:"See the whole office / media space"},{id:"office",label:"Office side",plain:"Turn to the office — desk, monitor, lamp, skyline"},{id:"cinema",label:"Cinema side",plain:"Turn to the IMAX-type giant Pie Cinema Wall"},{id:"walls",label:"Other walls",plain:"Turn around — north and entry walls, your choices"},{id:"zen",label:"Zen Calm",plain:"Quiet 3D garden around Pie Duo — bamboo, lanterns, still pond"},{id:"home",label:"Home view",plain:"Reset — screens to you, Pie OS live"}],ho=[{id:"front",label:"Front",plain:"Both screens, gold hinge, cross emblem"},{id:"side",label:"Side",plain:"Hinge fold, thin translucent shell"},{id:"top",label:"Top",plain:"Cartridge slot and gold spine"}];function Fu(e){return ho.find((t)=>t.id===e)??ho[0]}var ku={name:"Office / Media Space",plain:"Office on one side, IMAX-type giant Pie Cinema Wall on the other, options for the other walls — Pie Duo centre, Pie OS on its screens.",motto:"Be a light. Be saved.",office:["marble desk","monitor","desk lamp","books","plant","skyline window","chair","rug","floor lamp"],cinema:["IMAX-type giant Pie Cinema Wall (original, not IMAX)","gold curtains","cinema seats","projector beam","speakers"],walls:["north wall — your choice","entry wall — your choice","Library","Gallery","Academy Board","Storehouse Shelf","Garden Window","Starfield Glass","Quiet Plain","Zen Calm"],zen:["3D Zen Calm quiet garden","bamboo","stone lanterns","still pond","raked rings","breathing gold light"],glass:["translucent glass panels","live glass colour themes","starfield","SVG blueprint views"],media:["Game, Movies, Music doors","clear cartridges on the desk","speakers"],credit:"Assists: Claude's working office concept and Gemini's glass study, consulted at Cohen's direction. Original Cohen code and geometry here — no code or assets copied, downloads not captured, Gemini preview blank and unproven."};function yo(e,t,n){return Math.max(t,Math.min(n,Number.isFinite(e)?e:0))}var Nr=[{id:"pinch",name:"Pinch Pie Duo",plain:"Two fingers anywhere on the Pie Duo or the space around it: spread to make the Pie Duo bigger, pinch together to make it smaller. Open and close with the gold hinge or buttons. You will see the size change as you move."},{id:"twist",name:"Twist rotate",plain:"Two fingers anywhere twist to turn the Pie Duo left or right, up to 42° each way — not all the way around. The screens stay facing you and Pie OS stays live the whole time."},{id:"hingeSwipe",name:"Drag Pie Duo",plain:"Hold the gold ✋ Drag Pie Duo handle at the bottom and move your finger: sideways turns it, up or down tilts it. Swipe the gold hinge up to open, down to close, sideways to rotate. Tapping the hinge never closes it by accident."},{id:"roomFlick",name:"Room flick",plain:"Drag the space around the Pie Duo — or swipe clearly sideways on the screens — to look left or right, and flick to let it glide. Views turn you to the office, cinema and other walls."},{id:"tapCart3d",name:"Tap 3D cartridges",plain:"Tap a clear digital cartridge on the shelf and watch it slide inside the Pie Duo bay at the top; tap the bay to open it, Eject slides it back out. In the 3D space, Look at desk and tap one there too. The cartridge shelf on the right screen always works too. Physical cartridges are a concept only, not made or sold."}],Ps=[{id:"gentle",name:"Gentle",plain:"Calm start: pinch, hinge swipe, tap cartridges. No twist, no room flick.",on:["pinch","hingeSwipe","tapCart3d"]},{id:"fun",name:"Fun for people",plain:"Everything on: pinch, twist, hinge swipe, room flick, tap cartridges.",on:["pinch","twist","hingeSwipe","roomFlick","tapCart3d"]},{id:"pro",name:"Pro hands",plain:"Everything on, faster twist, fold, hinge and room for confident hands.",on:["pinch","twist","hingeSwipe","roomFlick","tapCart3d"]},{id:"buttons",name:"Buttons only",plain:"Gesture switches off. Open, close, rotate, tilt, zoom, look and load all have buttons or sliders.",on:[]}],Ns={title:"✝️ Pie Duo Gestures — plain words",motto:"Be a light. Be saved.",intro:"Pick up the Pie Duo and use Pie OS at the same time. One fun unity — no button outside the Duo, no double click. Easiest: the gold dock at the bottom of the Duo — ◐ Open/Close, ✋ Drag, ⟳ Turn, ↻ Flip — always there. Flip shows the clear back with the cross emblem; tap ↻ Flip again for the screens. When untouched, Pie Duo idles gently — float or glow, your colour — and stops the moment you touch; still under Reduced Motion. Or hold the gold ✋ Drag Pie Duo handle and move. Taps and typing belong to Pie OS. One finger up or down scrolls; clearly sideways looks around the room.",gesturesTitle:"The five gestures",modesTitle:"Choose your hands — right here in Customize",closing:"Each gesture can also be switched on or off by itself below. Choosing a mode resets those switches to that mode. Screen size, idle style and shell and glass colours are in Customize too. Open, close, rotate, flip — your way, for everybody."};function Rr(e){return Ps.find((t)=>t.id===e)??Ps[1]}function Ar(e,t){let n=e&&typeof e==="object"?e:null,i=Rr(t).on,s={};for(let r of Nr)s[r.id]=n&&typeof n[r.id]==="boolean"?Boolean(n[r.id]):i.includes(r.id);return s}function Pr(e){let t=typeof e==="number"&&Number.isFinite(e)?e:0;return Math.max(-42,Math.min(42,t))+0}function Ir(e){let t=typeof e==="number"&&Number.isFinite(e)?e:0;return Math.max(-18,Math.min(18,t))+0}function Ou(e,t){if(!Number.isFinite(e)||!Number.isFinite(t))return 0;let n=t-e;while(n>180)n-=360;while(n<-180)n+=360;return Math.max(-24,Math.min(24,n))}function Bu(e,t,n=10){if(!Number.isFinite(e)||!Number.isFinite(t)||Math.hypot(e,t)<n)return null;return Math.abs(e)>28&&Math.abs(e)>Math.abs(t)*2?"room":"scroll"}function zu(e,t,n,i){let s=Number.isFinite(n)?n:0,r=Number.isFinite(i)?i:0,a=(o)=>Math.round(o*100)/100;return{yaw:a(Pr(Pr(e)+s*0.28)),pitch:a(Ir(Ir(t)+r*0.14))}}function Bc(e,t){let n=Number.isFinite(e)&&e>0?e:1,i=Number.isFinite(t)&&t>0?t:1;return Math.max(0.55,Math.min(1.15,n*i))}function zc(e,t,n){if(!n||!Number.isFinite(e)||!Number.isFinite(t)||t<=0)return 0;let i=e/t*0.012;return Math.abs(i)<0.002?0:Math.max(-0.035,Math.min(0.035,i))}var Hu=[{id:"left",label:"◀ Rotate left",yaw:-24,pitch:0},{id:"front",label:"Front",yaw:0,pitch:0},{id:"right",label:"Rotate right ▶",yaw:24,pitch:0},{id:"tilt",label:"Tilt up",yaw:0,pitch:-10},{id:"desk",label:"Desk tilt",yaw:-14,pitch:10}],xi=[{id:"book",name:"Book Pie",letter:"ס",color:"#14b8a6",icon:"\uD83D\uDCDA",plain:"Digital 3D book — games, learning, community, gallery. Placed in Storehouse first",door:"books",place:"walls",integration:"Storehouse shelf light answers; glass 3D book opens, two pages side by side"},{id:"game",name:"Game Pie",letter:"א",color:"#38bdf8",icon:"\uD83C\uDFAE",plain:"Cohen Laban Universe — info here, full 23-level game in Pie Duo",door:"game",place:"office",integration:"Office monitor and screens show the Universe; Alef light in the bay inside Pie Duo"},{id:"movie",name:"Movie Pie",letter:"ת",color:"#f472b6",icon:"\uD83C\uDFAC",plain:"COHEN LABAN journey panels here — not a finished feature, original not IMAX",door:"movies",place:"cinema",integration:"Giant Pie Cinema Wall and projector answer; view turns to cinema"},{id:"music",name:"Shalom Sound Pie",letter:"ש",color:"#2dd4bf",icon:"\uD83C\uDFB5",plain:"Your own music files, on this device only",door:"music",place:"cinema",integration:"Speakers and screens open your music picker; nothing uploaded"},{id:"bible",name:"Bible Pie",letter:"ב",color:"#f5b841",icon:"\uD83D\uDCD6",plain:"Bible opened and studied — interlinear reader in Pie Duo",door:"bible",place:"office",integration:"Monitor and north light warm gold; study panel opens"},{id:"hebrew",name:"Hebrew Pie",letter:"ל",color:"#a3e635",icon:"\uD83C\uDF93",plain:"Learn letters with Ren — sound, meaning, one word",door:"learn",place:"office",integration:"Letter gems light up; Academy panel opens"},{id:"duel",name:"Cluster Dual Pie",letter:"ז",color:"#ef4444",icon:"⚔️",plain:"Cluster Dual info here — letters are allies, never attacked",door:"game",place:"cinema",integration:"Cinema wall shows the duel arena colours; Zayin inside Pie Duo"},{id:"gallery",name:"Gallery Pie",letter:"ה",color:"#a855f7",icon:"\uD83D\uDDBC️",plain:"Journey panels and Christian art",door:"gallery",place:"walls",integration:"Other walls turn to you; gallery light in the room"},{id:"store",name:"Storehouse Pie",letter:"מ",color:"#fbbf24",icon:"\uD83D\uDED2",plain:"Cards and clear designs — enquiries only, no fake checkout",door:"store",place:"walls",integration:"Storehouse panel opens; Mem water light in the bay inside Pie Duo"},{id:"zen",name:"Zen Calm Pie",letter:"ו",color:"#34d399",icon:"\uD83C\uDF3F",plain:"Quiet 3D garden — bamboo, pond, breathing light",door:"zen",place:"zen",integration:"Zen Calm garden grows around Pie Duo"},{id:"community",name:"Community Pie",letter:"ח",color:"#60a5fa",icon:"\uD83D\uDC65",plain:"Community pass and play — crew consulted while building, no AI chat here, nothing faked",door:"community",place:"desk",integration:"Whole space view; community panel opens"}];function tn(e){return xi.find((t)=>t.id===e)??null}function oo(e){if(!Array.isArray(e))return[];return[...new Set(e.filter((t)=>typeof t==="string"&&xi.some((n)=>n.id===t)))]}function Gu(e,t){let n=Hc(e,t);if(n==="refuse")return[];if(n==="already")return["inside"];if(n==="swap")return["ejecting","inserting","inside"];return["inserting","inside"]}function Wu(e){let t=tn(e);return t?`${t.icon} ${t.name} inside Pie Duo — tap bay to open`:"Cartridge bay empty — tap a clear cartridge to place it inside Pie Duo"}function Hc(e,t){if(!tn(t))return"refuse";if(!e)return"load";return e===t?"already":"swap"}var Us={name:"Fun for people",plain:"Spin Pie Duo, tap letter gems to learn, collect a stamp for every cartridge you load, sparkles when a cartridge clicks in. Pass and play — no losing, nothing punished.",stampsTotal:xi.length};function Fs(e){let t=$i(e);return t<20?"closed":t<70?"ajar":"open"}function Vu(e,t=0){let n=$i(e),i=[0,105,135,180],s=Number.isFinite(t)?t:0;if(s>0.45)return i.find((a)=>a>n+4)??180;if(s<-0.45)return[...i].reverse().find((a)=>a<n-4)??0;let r=i.reduce((a,o)=>Math.abs(o-n)<Math.abs(a-n)?o:a);if(Math.abs(r-n)<=12)return r;return n<90?0:174}var uo=[{id:"fill",name:"Fill",plain:"Wide screens fill your whole screen edge to edge — office, cinema and Zen are one View away"},{id:"cozy",name:"Cozy",plain:"Taller use pose, more office and cinema space around Pie Duo"},{id:"wide",name:"Wide",plain:"Two wide screens, similar look to Cohen's reference image — screen shape only, not hardware specs. Apps open taller so taps stay real; turn phone sideways for widest screens"},{id:"large",name:"Large",plain:"Taller larger Pie Duo screens"},{id:"max",name:"Max",plain:"Biggest taller screens, space peeks around the edges"}];function Ur(e){return uo.find((t)=>t.id===e)??uo[0]}function Xu(e,t,n){let i=typeof t==="number"&&Number.isFinite(t)&&t>0?t:390,s=typeof n==="number"&&Number.isFinite(n)&&n>0?n:844,r=Ur(e).id;if(r==="fill"){let d=Math.max(120,s-54),h=Math.round((i-26)/2/Math.max(1,d-8)*100)/100;return{width:i,height:s,bodyHeight:d,eachAspect:h}}if(r==="wide"){let d=Math.round(Math.min(i*0.98,1180,Math.max(280,(s-92)*2.667))),h=Math.round(d/2.667),f=Math.round((d-28)/2/Math.max(1,h-10)*100)/100;return{width:d,height:h+59,bodyHeight:h,eachAspect:f}}let a=r==="cozy"?[0.9,0.82,820,700]:r==="max"?[0.985,0.94,1240,880]:[0.96,0.88,980,820],o=Math.round(Math.min(i*a[0],a[2])),l=Math.round(Math.min(s*a[1],a[3])),c=Math.round((o-42)/2/Math.max(1,l-70)*100)/100;return{width:o,height:l,bodyHeight:l-54,eachAspect:c}}function _o(e){return typeof e==="number"&&Number.isFinite(e)&&e>=100&&e<=110}var vo=[{id:"fill-wide",name:"Fill Wide",plain:"Both wide screens fill your screen, side by side",hingeDeg:174,screenSize:"fill",pitch:0},{id:"laptop",name:"Laptop",plain:"Wide screens tilted up on the deck, hinge 105 degrees",hingeDeg:105,screenSize:"wide",pitch:-9},{id:"book",name:"Book",plain:"Book angle for reading and study, hinge 135 degrees",hingeDeg:135,screenSize:"fill",pitch:0},{id:"flat",name:"Flat",plain:"Fully flat 180 degrees, both screens one wide surface",hingeDeg:180,screenSize:"fill",pitch:0}];function $u(e,t){let n=$i(e),i=Ur(t).id;if(_o(n))return"laptop";if(i!=="fill")return null;if(n>=176)return"flat";if(n>=128&&n<=142)return"book";if(n>=160)return"fill-wide";return null}var fo=[{id:"float",name:"Float",plain:"Gentle 3D float and sway when untouched — stops on touch"},{id:"glow",name:"Glow",plain:"No move — shell colour light breathes softly"},{id:"still",name:"Still",plain:"Idle off — Pie Duo rests exactly where you left it"}];function xo(e){return fo.find((t)=>t.id===e)??fo[0]}function Gc(e,t,n){let i=xo(t).id;if(n||i==="still"||!Number.isFinite(e))return{y:0,yaw:0,pitch:0,glow:0.5};let s=e/1000,r=0.5+0.5*Math.sin(s*(Math.PI*2/6));if(i==="glow")return{y:0,yaw:0,pitch:0,glow:r};return{y:Math.round(Math.sin(s*(Math.PI*2/7))*5*100)/100,yaw:Math.round(Math.sin(s*(Math.PI*2/11))*2.4*100)/100,pitch:Math.round(Math.sin(s*(Math.PI*2/9)+1.2)*1.1*100)/100,glow:r}}var Bn=[{id:"home",label:"Home",icon:"⌂",plain:"Pie OS home — continue, profile, both screens yours"},{id:"game",label:"Cohen Laban Universe",icon:"\uD83C\uDF0D",plain:"Games — quick Cluster Dual here, full Shalom Town game in Pie Duo"},{id:"learn",label:"Academy",icon:"\uD83C\uDF93",plain:"Hebrew Learning quiz with Ren — letters, sounds, one word"},{id:"bible",label:"Bible",icon:"\uD83D\uDCD6",plain:"Bible study reader — opened and studied, never a weapon"},{id:"movies",label:"Movies",icon:"\uD83C\uDFAC",plain:"Giant Pie Cinema Wall panel player — not a finished feature"},{id:"music",label:"Music",icon:"\uD83C\uDFB5",plain:"Your own music files, on this device, nothing uploaded"},{id:"gallery",label:"Gallery",icon:"\uD83D\uDDBC️",plain:"Journey panels viewer — Christian art scenes"},{id:"achievements",label:"Achievements",icon:"\uD83C\uDFC6",plain:"Collection — observance cards, Christmas Eve Nun ner lamp card Psalm 119:105, stamps, trophies and progress"},{id:"library",label:"Library",icon:"\uD83D\uDC8E",plain:"Digital cartridges, observance card shelf, added apps and quick resume"},{id:"books",label:"3D Books",icon:"\uD83D\uDCDA",plain:"Book cartridge — digital 3D book games learning community gallery, two glass pages side by side"},{id:"ar",label:"AR Glasses",icon:"\uD83E\uDD7D",plain:"AR glasses specs concept targets and AR Pie Duo 3D — Anchor Follow Cinema Study, camera only with permission, WebXR where supported"},{id:"store",label:"Store",icon:"\uD83D\uDED2",plain:"Storehouse designs — enquiries only, no fake checkout"},{id:"community",label:"Community",icon:"\uD83D\uDC65",plain:"Pass and play — crew consulted while building, no AI chat here, nothing faked"},{id:"sync",label:"Cloud Sync",icon:"☁️",plain:"Save export and import — no account cloud yet, honest"},{id:"charity",label:"Charity",icon:"❤️",plain:"Give with a pure heart — enquiries only, no fake donation"},{id:"settings",label:"Settings",icon:"⚙️",plain:"Customize Pie Duo — gestures, walls, glass, shell, views"},{id:"cartridges",label:"Cartridges",icon:"\uD83D\uDC8E",plain:"Clear digital 3D cartridges — place inside the Pie Duo, open, eject, swap"},{id:"zen",label:"Zen Calm",icon:"\uD83C\uDF3F",plain:"Quiet 3D garden around Pie Duo"},{id:"walls",label:"Other walls",icon:"\uD83E\uDDF1",plain:"North and entry wall options"}];function Fr(e){return Bn.find((t)=>t.id===e)??Bn[0]}function bo(e){let t=typeof e==="string"?e.trim().toLowerCase():"";if(!t)return[...Bn];let n=t.split(/\s+/).filter(Boolean);return Bn.map((s,r)=>{let a=s.label.toLowerCase(),o=`${a} ${s.plain.toLowerCase()} ${s.id}`;if(!n.every((c)=>o.includes(c)))return null;let l=r/100;if(a===t)l-=100;else if(a.startsWith(t))l-=50;else if(a.includes(t))l-=25;for(let c of n)if(a===c)l-=10;else if(a.startsWith(c))l-=6;else if(a.includes(c))l-=3;return{a:s,score:l}}).filter((s)=>s!==null).sort((s,r)=>s.score-r.score).map((s)=>s.a)}var Lr=[{id:"cross",icon:"✝️",name:"Gold Cross"},{id:"alef",icon:"א",name:"Alef Ally"},{id:"tav",icon:"ת",name:"Tav Gate"},{id:"lamp",icon:"\uD83E\uDE94",name:"Lamp"},{id:"earth",icon:"\uD83C\uDF0D",name:"Earth"},{id:"dove",icon:"\uD83D\uDD4A️",name:"Dove"}];function qu(e){return Lr.find((t)=>t.id===e)??Lr[0]}function _n(e,t){let n=typeof e==="number"&&Number.isFinite(e)?Math.floor(e):0;return Math.max(0,Math.min(t,n))}function vn(e,t){if(!t)return 0;return((typeof e==="number"&&Number.isFinite(e)?Math.floor(e):0)%t+t)%t}function Qn(e,t){if(!Array.isArray(e))return[];return[...new Set(e.filter((n)=>typeof n==="string"&&t.includes(n)))]}function Vy(e,t){if(!Array.isArray(e))return[];return[...new Set(e.filter((n)=>typeof n==="number"&&Number.isInteger(n)&&n>=0&&n<t))]}var Vi=[{glyph:"א",name:"Alef",sound:"silent",meaning:"ox, beginning",value:1,word:"אָב",translit:"av",gloss:"father",color:"#e8edf2"},{glyph:"ב",name:"Bet",sound:"b",meaning:"house",value:2,word:"בַּיִת",translit:"bayit",gloss:"house",color:"#a9744f"},{glyph:"ג",name:"Gimel",sound:"g",meaning:"camel",value:3,word:"גָּמָל",translit:"gamal",gloss:"camel",color:"#a9744f"},{glyph:"ד",name:"Dalet",sound:"d",meaning:"door",value:4,word:"דֶּלֶת",translit:"delet",gloss:"door",color:"#22c55e"},{glyph:"ה",name:"He",sound:"h",meaning:"window, behold",value:5,word:"הַר",translit:"har",gloss:"mountain",color:"#22c55e"},{glyph:"ו",name:"Vav",sound:"v",meaning:"hook, and",value:6,word:"וָו",translit:"vav",gloss:"hook",color:"#22c55e"},{glyph:"ז",name:"Zayin",sound:"z",meaning:"sword",value:7,word:"זָהָב",translit:"zahav",gloss:"gold",color:"#ef4444"},{glyph:"ח",name:"Chet",sound:"ch",meaning:"fence, wall",value:8,word:"חַיִּים",translit:"chayyim",gloss:"life",color:"#ef4444"},{glyph:"ט",name:"Tet",sound:"t",meaning:"good",value:9,word:"טוֹב",translit:"tov",gloss:"good",color:"#ef4444"},{glyph:"י",name:"Yod",sound:"y",meaning:"hand",value:10,word:"יָד",translit:"yad",gloss:"hand",color:"#facc15"},{glyph:"כ",name:"Kaf",sound:"k",meaning:"palm",value:20,word:"כַּף",translit:"kaf",gloss:"palm",color:"#facc15"},{glyph:"ל",name:"Lamed",sound:"l",meaning:"goad, learn",value:30,word:"לָמַד",translit:"lamad",gloss:"he learned",color:"#facc15"},{glyph:"מ",name:"Mem",sound:"m",meaning:"water",value:40,word:"מַיִם",translit:"mayim",gloss:"water",color:"#14b8a6"},{glyph:"נ",name:"Nun",sound:"n",meaning:"fish",value:50,word:"נֵר",translit:"ner",gloss:"lamp",color:"#14b8a6"},{glyph:"ס",name:"Samekh",sound:"s",meaning:"support",value:60,word:"סֵפֶר",translit:"sefer",gloss:"book, scroll",color:"#14b8a6"},{glyph:"ע",name:"Ayin",sound:"ʿ (deep throat)",meaning:"spring, fountain",value:70,word:"עַיִן",translit:"ayin",gloss:"spring, fountain",color:"#a855f7"},{glyph:"פ",name:"Pe",sound:"p",meaning:"mouth",value:80,word:"פֶּה",translit:"peh",gloss:"mouth",color:"#a855f7"},{glyph:"צ",name:"Tsadi",sound:"ts",meaning:"righteous",value:90,word:"צַדִּיק",translit:"tzaddik",gloss:"righteous one",color:"#a855f7"},{glyph:"ק",name:"Qof",sound:"q",meaning:"back of the head",value:100,word:"קוֹל",translit:"qol",gloss:"voice",color:"#f97316"},{glyph:"ר",name:"Resh",sound:"r",meaning:"head",value:200,word:"רֹאשׁ",translit:"rosh",gloss:"head",color:"#f97316"},{glyph:"ש",name:"Shin",sound:"sh",meaning:"tooth, fire",value:300,word:"שָׁלוֹם",translit:"shalom",gloss:"peace",color:"#f97316"},{glyph:"ת",name:"Tav",sound:"t",meaning:"mark, final gate",value:400,word:"תּוֹרָה",translit:"Torah",gloss:"teaching",color:"#e8edf2"}];function Yu(e,t){let n=vn(e,Vi.length),i=[n,(n+5)%22,(n+11)%22,(n+17)%22],s=vn(t,4),r=[...i.slice(s),...i.slice(0,s)];return{letter:Vi[n],choices:r.map((a)=>Vi[a]),answer:r.indexOf(n)}}function Zu(e,t){if(e.name==="Alef"&&t.name==="Tav"||e.name==="Tav"&&t.name==="Alef")return"draw";return e.value>t.value?"win":e.value<t.value?"lose":"draw"}var vi=[{ref:"Genesis 1:1",theme:"In the beginning — God creates"},{ref:"Psalm 119:105",theme:"A lamp and a light for the path"},{ref:"Joshua 1:9",theme:"Be strong and of good courage"},{ref:"Proverbs 3:5",theme:"Trust in the LORD with all thine heart"},{ref:"Isaiah 40:31",theme:"Wait upon the LORD, renew strength"},{ref:"Matthew 5:14",theme:"Ye are the light of the world"},{ref:"John 1:1",theme:"In the beginning was the Word"},{ref:"John 8:12",theme:"I am the light of the world"}],Wc=[{title:"The Journey Begins",icon:"\uD83C\uDF05",plain:"Young Cohen, Bible and backpack, morning light — claymation panel, honestly a panel player here, not a finished feature."},{title:"Letters Come Alive",icon:"א",plain:"Alef to Tav, living allies of light — never attacked, always helping."},{title:"Shalom Town",icon:"\uD83C\uDFF0",plain:"Plaza, fountain, Bethel Chapel and neighbours learning together."},{title:"Be a light. Be saved.",icon:"✝️",plain:"The motto over the stone city at sunset. Full film in the making, stepwise."}],Vc=[{title:"Earth and Stone City",icon:"\uD83C\uDF0D",plain:"Reference home — Earth, stone city, gold light, Pie Duo centre."},{title:"Clear Cartridges",icon:"\uD83D\uDC8E",plain:"Translucent colour-coded digital cartridges, gold letters."},{title:"Zen Calm Garden",icon:"\uD83C\uDF3F",plain:"Bamboo, stone lanterns, still pond, raked gravel rings."},{title:"Holy Water Capsule",icon:"\uD83D\uDCA7",plain:"Shores of Sharon and Jordan holy water — never Jerusalem sand."}],kr=[{name:"Book Cartridge — Digital 3D Book",plain:"Placed in Storehouse first. Clear Samekh cartridge, glass book with games, learning, community and gallery pages. Digital here; physical concept only, not made or sold. Enquiry only."},{name:"Letter Cards — clusters of three",plain:"63×88 translucent gold-lettered, one Zero Card introduces the colour code. Enquiry only."},{name:"Tav Gate Card — standalone",plain:"Bought on its own, never in a cluster, with one clear Zero Card. Enquiry only."},{name:"White Moccasins",plain:"White ankle moccasins, gold and blue beads. Enquiry only."},{name:"Translucent Notebook",plain:"Colour-coded EDC notebook with achievement slots. Enquiry only."}],Is=[{id:"christmas-eve-nun-2026",icon:"✝️",name:"Christmas Eve — Nun, Lamp",observance:"Christmas Eve",dateLabel:"December 24, 2026",dateISO:"2026-12-24",greeting:"Merry Christmas Eve, Cohen",glyph:"נ",letter:"Nun",sound:"n",meaning:"fish",value:50,word:"נֵר",translit:"ner",gloss:"lamp",ref:"Psalm 119:105",quote:"Thy word is a lamp unto my feet, and a light unto my path.",motto:"Be a light. Be saved.",plain:"Observance card for your collection — Nun, ner, lamp. Kept on this device."}];var So=[{id:"first-light",icon:"✝️",name:"First Light",plain:"Open Pie Duo home"},{id:"cart-1",icon:"\uD83D\uDC8E",name:"Cartridge Click",plain:"Load your first digital cartridge"},{id:"cart-10",icon:"\uD83C\uDFC6",name:"Ten Stamps",plain:"Collect 10 cartridge stamps"},{id:"cart-11",icon:"\uD83D\uDC51",name:"Full Shelf",plain:"Collect all 11 cartridge stamps"},{id:"book-1",icon:"\uD83D\uDCDA",name:"First Pages",plain:"Turn a page in the digital 3D book"},{id:"quiz-5",icon:"\uD83C\uDF93",name:"Ren's Student",plain:"Answer 5 Hebrew quiz questions right"},{id:"quiz-best-5",icon:"\uD83D\uDD25",name:"Letter Streak",plain:"Best quiz streak of 5"},{id:"duel-1",icon:"⚔️",name:"Cluster Dual Win",plain:"Win a Cluster Dual quick match — bots go home righteous"},{id:"duel-5",icon:"\uD83D\uDC51",name:"Dual Champion",plain:"Win 5 Cluster Dual quick matches"},{id:"gems-8",icon:"א",name:"Letter Friends",plain:"Meet 8 letter gems"},{id:"bible-mark",icon:"\uD83D\uDCD6",name:"Lamp Bookmark",plain:"Bookmark a Bible verse"},{id:"zen",icon:"\uD83C\uDF3F",name:"Zen Calm",plain:"Rest in the quiet garden"}];function Xc(e){let t=["first-light"];if(e.cartStamps.length>=1)t.push("cart-1");if(e.cartStamps.length>=10)t.push("cart-10");if(e.cartStamps.length>=11)t.push("cart-11");if(e.quizRight>=5)t.push("quiz-5");if(e.quizBest>=5)t.push("quiz-best-5");if(e.duelWins>=1)t.push("duel-1");if(e.duelWins>=5)t.push("duel-5");if(e.gemsSeen.length>=8)t.push("gems-8");if(e.bibleMarks.length>=1)t.push("bible-mark");if(e.zenCalm)t.push("zen");if((e.bookTurns??0)>=1)t.push("book-1");return t}function Ju(e){return e.cartStamps.length*20+e.quizRight*10+e.duelWins*25+e.gemsSeen.length*5+e.bibleMarks.length*10+Math.min(e.bookTurns??0,50)*2}function Ku(e){let t=_n(e,999999),n=Math.floor(Math.sqrt(t/50))+1,i=(n-1)*(n-1)*50,s=n*n*50;return{level:n,into:t-i,need:s-i}}var Cr=[{id:"pray",name:"Pray for someone today"},{id:"kind-word",name:"Speak a kind word"},{id:"share",name:"Share food or help a neighbour"},{id:"learn",name:"Learn a Hebrew letter and teach it"},{id:"light",name:"Be a light — one good work"}];function Qu(e,t){if(!Bn.some((n)=>n.id===t))return e.slice(0,6);return[t,...e.filter((n)=>n!==t)].slice(0,6)}function Or(e,t){return e.includes(t)?e.filter((n)=>n!==t):[...e,t]}function ju(e,t){return[t.slice(0,140),...e.filter((n)=>!n.startsWith("kind:"))].slice(0,20)}function ks(e){if(["game","learn","movies","gallery","achievements","library","books","ar","cartridges","zen","home","settings","walls"].includes(e))return"Play here";if(["music","sync","bible","community"].includes(e))return"On this device";return"Enquiries only"}function ef(e){if(e[0])return"activate";if(e[1])return"back";if(e[4])return"prev";if(e[5])return"next";if(e[9])return"settings";if(e[12])return"up";if(e[13])return"down";if(e[14])return"left";if(e[15])return"right";return null}var Xi=[{id:"letters-of-light",title:"Letters of Light",category:"Learning",icon:"א",color:"#facc15",plain:"Meet the Hebrew letters, living allies — sound, meaning, number, one word. Full quiz in Academy.",pages:[{icon:"✝️",heading:"Letters of Light",body:"Be a light. Be saved. Twenty-two letters walk with you — allies, never enemies. Say each sound out loud, then turn the page."},{icon:"א",heading:"Alef א · Bet ב",body:"Alef — silent, ox and beginning, number 1, אָב av, father. Bet — b, house, number 2, בַּיִת bayit, house. The beginning makes a home."},{icon:"ג",heading:"Gimel ג · Dalet ד",body:"Gimel — g, camel, number 3. Dalet — d, door, number 4, דֶּלֶת delet, door. Walk through the door and learn."},{icon:"ל",heading:"Lamed ל learns",body:"Lamed — l, goad and learn, number 30. לָמַד lamad — he learned. Ren quizzes you in Academy; this book keeps the letters near."},{icon:"מ",heading:"Mem מ · Nun נ",body:"Mem — m, water, number 40, מַיִם mayim, water. Nun — n, fish, number 50, נֵר ner, lamp. Water and lamp-light for the path."},{icon:"ס",heading:"Samekh ס — sefer",body:"Samekh — s, support, number 60. סֵפֶר sefer — book, scroll. This Book Pie cartridge carries Samekh, the letter that holds the book up."},{icon:"ש",heading:"Shin ש · Tav ת",body:"Shin — sh, fire, number 300, שָׁלוֹם shalom, peace. Tav — t, mark and final gate, number 400. Alef to Tav, beginning to gate."},{icon:"\uD83C\uDFC6",heading:"Your turn",body:"Open Academy and answer Ren out loud. Collect letter gems, earn stamps, and teach one letter to a friend today."}]},{id:"shalom-town-tales",title:"Shalom Town Tales",category:"Games",icon:"\uD83C\uDF0D",color:"#38bdf8",plain:"A gentle game story — plaza, fountain, chapel, neighbours learning together.",pages:[{icon:"\uD83C\uDF05",heading:"Shalom Town Tales",body:"Morning light over the plaza. The fountain sparkles, neighbours wave, and your letter companions are ready to walk with you."},{icon:"⛲",heading:"The healing fountain",body:"Rest here and be refreshed. In Pie Duo the town is yours to explore — labels appear when you are near, nothing blocks your play."},{icon:"⛪",heading:"Bethel Chapel",body:"A quiet place to pray and study. The Bible is opened and studied here, never used as a weapon."},{icon:"\uD83C\uDF93",heading:"Lamed Letter School",body:"Each level frees a letter character and teaches its sound, shape, meaning and a real Hebrew word. Twenty-three levels, Alef to Tav."},{icon:"⚔️",heading:"Cluster Dual",body:"Your letter cards deliver verse light. Bad bots are sent home to become righteous — nobody is killed, letters are never attacked."},{icon:"\uD83C\uDFC6",heading:"Achievement card",body:"Finish a level, earn its card. Your favourite card shines on Home, in your collection, and in Cluster Dual."},{icon:"\uD83D\uDED2",heading:"The Storehouse",body:"Clear cards, capsules and designs with honest labels. Enquiries only — confirmed outside the app, nothing fake."},{icon:"✝️",heading:"Be a light",body:"Play, learn, collect, interact — then go and be a light in your own town today. Be a light. Be saved."}]},{id:"cluster-dual-guide",title:"Cluster Dual Guide",category:"Games",icon:"⚔️",color:"#ef4444",plain:"How Cluster Dual works — four-card reserve, higher value, Alef meets Tav.",pages:[{icon:"⚔️",heading:"Cluster Dual Guide",body:"A duel of letter cards. Letters deliver the blows but are never targeted — they are your allies, always safe."},{icon:"\uD83C\uDCCF",heading:"Four-Card Reserve",body:"Draw four cards, reserve three, reveal the fourth. Refill one, then the final three one by one — twenty-two battles in the full duel."},{icon:"\uD83D\uDD22",heading:"Higher value wins",body:"Alef is 1, Tav is 400. The higher letter value wins the battle. A tie scores no point for either side."},{icon:"א",heading:"Alef meets Tav",body:"Beginning meets final gate: Alef against Tav is a draw, and the round is replayed. That is the canon — it never changes."},{icon:"\uD83D\uDC65",heading:"Pass and play",body:"Two players, one Pie Duo, taking turns with kindness. Community here is same-device — no chat, nothing faked."},{icon:"\uD83E\uDE99",heading:"Pure Shekels",body:"Win shekels in the game to replay and collect. Pure Shekels are in-game only — never real money, never dollars."},{icon:"\uD83C\uDFAE",heading:"Play it here",body:"Games on Pie OS deals a quick four-battle match right now. The full twenty-two-card duel lives in Pie Duo."},{icon:"✝️",heading:"Good game",body:"Win or learn — no losing is punished here. Shake hands, thank your letters, and play again."}]},{id:"community-of-light",title:"Community of Light",category:"Community",icon:"\uD83D\uDC65",color:"#60a5fa",plain:"Learning together — family, friends, pass and play, kind words.",pages:[{icon:"\uD83D\uDC65",heading:"Community of Light",body:"Cohen Series is about community learning. Clean, clear, consistent, orderly — honest labels and progress saved."},{icon:"\uD83C\uDFE0",heading:"Learn at home",body:"Read a page together, say the Hebrew word out loud, and let the youngest reader turn the page. Easy for everybody."},{icon:"\uD83E\uDD1D",heading:"Pass and play",body:"Hand the Pie Duo over. Player one, player two — the scoreboard in Community keeps it friendly."},{icon:"\uD83D\uDCAC",heading:"Kind words",body:"Speak a kind word today. Charity on Pie OS turns kind acts into a daily habit, one small light at a time."},{icon:"\uD83C\uDF93",heading:"Teach one letter",body:"Learn a letter, teach a letter. That is how the community grows — each one, teach one, with patience."},{icon:"✉️",heading:"Enquiries, honestly",body:"Storehouse and charity are enquiries by email, awaiting confirmation. No fake checkout, no donation taken in the app."},{icon:"\uD83D\uDD4A️",heading:"Safe and simple",body:"No open chat, no accounts faked. Families can trust what the labels say — what is here is really here."},{icon:"✝️",heading:"Be a light together",body:"A community of light is built page by page, letter by letter, friend by friend. Be a light. Be saved."}]},{id:"gallery-of-the-journey",title:"Gallery of the Journey",category:"Gallery",icon:"\uD83D\uDDBC️",color:"#a855f7",plain:"Journey panels — Earth and stone city, clear cartridges, Zen garden, holy water.",pages:[{icon:"\uD83D\uDDBC️",heading:"Gallery of the Journey",body:"Panels from the Cohen Laban journey — handcrafted scenes of faith, Hebrew, church, questions, music and discovery."},{icon:"\uD83C\uDF0D",heading:"Earth and stone city",body:"The reference home: Earth rising, stone city at sunset, gold light, and Pie Duo centre with both screens alive."},{icon:"\uD83D\uDC8E",heading:"Clear cartridges",body:"Translucent colour-coded digital cartridges with gold letters — games, movies, music, books and more, placed inside Pie Duo."},{icon:"\uD83C\uDF3F",heading:"Zen Calm garden",body:"Bamboo, stone lanterns, a still pond and raked gravel rings. Quiet rest around the Duo, breathing gold light."},{icon:"\uD83D\uDCA7",heading:"Holy water capsule",body:"Every capsule holds Shores of Sharon and Jordan holy water, with no label text on the capsule itself."},{icon:"\uD83C\uDFAC",heading:"The Journey Begins",body:"Young Cohen, Bible and backpack, morning light. The film and comic grow stepwise — Cohen shows, not tells."},{icon:"\uD83C\uDFF0",heading:"Shalom Town",body:"Plaza, fountain, chapel and neighbours. The town in the gallery is the town you play in Pie Duo."},{icon:"✝️",heading:"Motto over the city",body:"Be a light. Be saved. — over the stone city at sunset, on both screens, every day."}]},{id:"bible-study-companion",title:"Bible Study Companion",category:"Bible study",icon:"\uD83D\uDCD6",color:"#f5b841",plain:"Study references and themes — open your Bible; full interlinear reader in Pie Duo.",pages:[{icon:"\uD83D\uDCD6",heading:"Bible Study Companion",body:"Opened and studied, never a weapon. This book gives references and themes — open your Bible and read the words there."},{icon:"\uD83C\uDF05",heading:"Genesis 1:1",body:"In the beginning — God creates. Study theme: beginnings, light, and the God who speaks worlds into being."},{icon:"\uD83E\uDE94",heading:"Psalm 119:105",body:"A lamp and a light for the path. Study theme: God's word guiding each step, Nun's lamp נֵר ner."},{icon:"\uD83D\uDCAA",heading:"Joshua 1:9",body:"Be strong and of good courage. Study theme: courage for the journey, God with you wherever you go."},{icon:"❤️",heading:"Proverbs 3:5",body:"Trust in the LORD with all thine heart. Study theme: trust over leaning on your own understanding."},{icon:"\uD83E\uDD85",heading:"Isaiah 40:31",body:"Wait upon the LORD, renew strength. Study theme: waiting, wings, running and not growing weary."},{icon:"\uD83D\uDCA1",heading:"Matthew 5:14 · John 8:12",body:"Ye are the light of the world; I am the light of the world. Study theme: the motto — Be a light. Be saved."},{icon:"\uD83D\uDD16",heading:"Your journal",body:"Bookmark a reference in Bible on Pie OS and write what you learned. The full interlinear KJV reader lives in Pie Duo."}]},{id:"storehouse-catalogue",title:"Storehouse Catalogue",category:"Storehouse",icon:"\uD83D\uDED2",color:"#fbbf24",plain:"What the Storehouse holds — real designs, honest labels, enquiries only.",pages:[{icon:"\uD83D\uDED2",heading:"Storehouse Catalogue",body:"Placed in Storehouse first: the Book Cartridge itself. Real designs, honest labels, enquiries only — no invented prices."},{icon:"\uD83D\uDCDA",heading:"Book Cartridge",body:"Clear Samekh cartridge with this glass 3D book inside — games, learning, community, gallery. Digital here; physical concept only."},{icon:"\uD83C\uDCCF",heading:"Letter cards",body:"Clusters of three, 63×88 translucent and gold-lettered, one Zero Card introducing the colour code in each cluster."},{icon:"\uD83D\uDC51",heading:"Tav Gate Card",body:"Standalone, bought on its own, never in a cluster — its purchase includes one clear Zero Card."},{icon:"\uD83D\uDCA7",heading:"Capsules",body:"Eight capsules, blue Alef-Bet-Gimel through black and gold Tav, each holding Shores of Sharon and Jordan holy water."},{icon:"\uD83D\uDC5F",heading:"White moccasins",body:"White ankle moccasins with gold and blue beads — a real design with real making specs, enquiry only."},{icon:"\uD83D\uDCD3",heading:"Translucent notebook",body:"Colour-coded notebook with achievement slots — your letters, stamps and study notes in one place."},{icon:"✉️",heading:"How enquiries work",body:"Add to your enquiry, send the email, and wait for confirmation outside the app. Nothing is charged here, ever."}]}];function Ls(e){return Xi.find((t)=>t.id===e)??Xi[0]}function Br(e){return Math.max(1,Math.ceil(e.pages.length/2))}function In(e,t){let n=typeof e==="number"&&Number.isFinite(e)?Math.floor(e):0;return Math.max(0,Math.min(Br(t)-1,n))}function tf(e,t){let n=In(t,e),i=e.pages[n*2]??e.pages[0],s=e.pages[n*2+1]??{icon:"✝️",heading:"Be a light. Be saved.",body:"The end of this book — and the beginning of doing it. Turn back and read again, or pick another book."};return[i,s]}function nf(e,t,n){return In(In(t,e)+n,e)}function $c(e,t){return`${e}:${t}`}function Xy(e){if(!Array.isArray(e))return[];let t=new Set(Xi.flatMap((n)=>Array.from({length:Br(n)},(i,s)=>$c(n.id,s))));return[...new Set(e.filter((n)=>typeof n==="string"&&t.has(n)))].slice(0,60)}function Mo(e,t){return Math.round((In(t,e)+1)/Br(e)*100)}function $y(e){let t=e&&typeof e==="object"?e:{},n={};for(let i of Xi)if(i.id in t)n[i.id]=In(t[i.id],i);return n}var qc={name:"Pie Duo AR Glasses — concept",plain:"Concept target — not made, not sold, not measured, no price, no preorder. Targets to explore, not simultaneously achieved. AR Pie Duo 3D runs here on your phone; WebXR only where browser and headset support it.",motto:"Be a light. Be saved."},sf=[{id:"display",name:"Display target",value:"Dual micro-OLED · 1920 × 1200 per eye",plain:"Two wide Pie OS screens, one per eye — Bible pages side by side, never stacked."},{id:"fov",name:"Field of view target",value:"52–58° diagonal",plain:"Wide enough for both screens and the room around them; comfort before size."},{id:"refresh",name:"Refresh target",value:"90–120 Hz",plain:"Smooth page turns, duel light and gentle idle; still under Reduced Motion."},{id:"brightness",name:"Brightness target",value:"1,000+ nits perceived · electrochromic dimming",plain:"Readable indoors and shade; dimming protects eyes and battery."},{id:"tracking",name:"Tracking target",value:"6DoF inside-out · 3DoF fallback",plain:"Anchor the Duo to a desk, or Follow gently; no room scan uploaded."},{id:"weight",name:"Weight target",value:"Under 90 g target, glasses only",plain:"Excludes cable and phone/puck. Targets to explore together — not measured, not simultaneously achieved."},{id:"compute",name:"Compute target",value:"Phone / USB-C puck · Pie OS companion",plain:"Pie Duo stays parent; glasses are a window, never a second OS."},{id:"audio",name:"Audio target",value:"Open-ear speakers · 4-mic array",plain:"Hear the room and Ren; microphones off unless Cohen turns them on."},{id:"fit",name:"Fit target",value:"IPD adjustment · prescription inserts · myopia dial option",plain:"Clear for more eyes; no medical claim, optician inserts stay separate."},{id:"privacy",name:"Privacy rule",value:"Camera/mic off by default · on-device only",plain:"No recording, no upload, no open chat for children; parent gate for settings."},{id:"shell",name:"Shell target",value:"Translucent colour-coded · gold cross emblem",plain:"Crystal Clear and Cohen colours; cross/logo only, never an eye button."},{id:"battery",name:"Battery target",value:"2–4 hours glasses · puck extends",plain:"Honest session target, not a promise; USB-C charging in case."}],po=[{id:"anchor",name:"Anchor",icon:"⚓",plain:"Pie Duo stays in one place in your room — desk, table, pedestal."},{id:"follow",name:"Follow",icon:"\uD83E\uDDED",plain:"Pie Duo follows gently, always in reach, never spinning."},{id:"cinema",name:"Cinema",icon:"\uD83C\uDFAC",plain:"Wide screens big and calm — movies, gallery, Universe."},{id:"study",name:"Study",icon:"\uD83D\uDCD6",plain:"Bible and Hebrew close and clear — two pages side by side."}];function Os(e){return po.find((t)=>t.id===e)??po[0]}function zr(e){let t=typeof e==="number"&&Number.isFinite(e)?e:1.6;return Math.round(Math.max(0.8,Math.min(4,t))*10)/10}function wo(e){let t=typeof e==="number"&&Number.isFinite(e)?e:1;return Math.round(Math.max(0.6,Math.min(1.8,t))*100)/100}function Yc(e,t=52){let n=zr(e),i=Math.max(20,Math.min(80,Number.isFinite(t)?t:52));return Math.round(2*n*Math.tan(i*Math.PI/180/2)*100)/100}function Zc(e,t,n){let i=Os(e),s=zr(t),r=wo(n),a={anchor:[0,0,-s],follow:[0,0.08,-Math.min(s,1.8)],cinema:[0,0.12,-Math.max(s,2.4)],study:[0,-0.05,-Math.min(s,1.2)]}[i.id],o=r*(i.id==="cinema"?1.35:i.id==="study"?0.9:1);return{mode:i.id,x:a[0],y:a[1],z:a[2],scale:Math.round(o*100)/100,widthM:Yc(s)}}var ee=(e)=>document.getElementById(e),qy=ee("status"),vf=ee("info-title"),xf=ee("info-body"),rf=ee("info-extra"),g=Dr(null);try{g=Dr(JSON.parse(window.localStorage.getItem(mo)??"null"))}catch{}var af=0,of=!1,qe=()=>{window.clearTimeout(af),af=window.setTimeout(()=>{try{window.localStorage.setItem(mo,JSON.stringify(g))}catch{if(!of)of=!0,ge("Save could not write on this device — progress may not keep. Export a save in Cloud Sync.")}},180)},ge=(e)=>{qy.textContent=e},lf=0;function ut(e){let t=document.getElementById("gesture-toast");if(!t)return;t.textContent=e,t.classList.add("show"),window.clearTimeout(lf),lf=window.setTimeout(()=>t.classList.remove("show"),1100)}var jc=null,eh=null,th=null,Vs=null,oh=null,bf=null,$r=null,qr=null,Yr=null,Zr=null,nh=null,Co=null,Hs=[],Ro=null;function No(){Hs.forEach(({el:e,url:t})=>{e.pause(),e.remove(),URL.revokeObjectURL(t)}),Hs.length=0,Ro=null}var Bs=null;function $t(){if(!g.sound)return;try{Bs??=new AudioContext,Bs.resume().catch(()=>{});let e=Bs.createOscillator(),t=Bs.createGain(),n=Bs.currentTime;e.type="sine",e.frequency.value=659.25,t.gain.setValueAtTime(0,n),t.gain.linearRampToValueAtTime(0.1,n+0.03),t.gain.exponentialRampToValueAtTime(0.001,n+0.5),e.connect(t).connect(Bs.destination),e.start(n),e.stop(n+0.55)}catch{}}function et(e=12){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;try{navigator.vibrate?.(e)}catch{}}var Yy=[["⌂","Home","Pie OS home — continue and profile","home","Home"],["\uD83C\uDF0D","Cohen Laban Universe","Play Cluster Dual here","game","Universe"],["\uD83C\uDF93","Academy","Hebrew Learning quiz with Ren","learn","Academy"],["\uD83D\uDDBC️","Gallery","Journey panels viewer","gallery","Gallery"],["\uD83D\uDED2","Store","Storehouse — enquiries only","store","Store"],["⚙️","Settings","Customize Pie Duo your way","settings","Settings"]],Zy=[["\uD83D\uDCD6","Bible","Study","bible","Bible"],["א","Hebrew Learning","Quiz","learn","Hebrew"],["\uD83C\uDFAE","Games","Play here","game","Games"],["\uD83C\uDFAC","Movies","Panel player","movies","Movies"],["\uD83C\uDFC6","Achievements","Collection","achievements","Awards"],["\uD83D\uDC65","Community","Pass and play","community","People"],["☁️","Cloud Sync","Save backup","sync","Cloud"],["❤️","Charity","Kind acts","charity","Charity"]],Uo=!1,En=!1,Sf=!1,jn=null,Mf=!1;function Tn(){let e=document.getElementById("device");if(!e)return;let t=document.getElementById("customize"),n=En||g.screenSize==="wide"&&dn==="home"&&(!t||t.hidden)&&!Uo;e.dataset.layout=g.screenSize==="fill"&&!En?"fill":n?"wide":"use",e.dataset.pose=En?"laptop":"";let i=Xu(g.screenSize,window.innerWidth,window.innerHeight);e.dataset.eachAspect=String(i.eachAspect);let s=document.getElementById("rotate-hint");if(s)s.hidden=!(n&&!Sf&&window.matchMedia("(max-width: 640px) and (orientation: portrait)").matches)}var cf={home:["Pie OS Home","Office on one side, giant cinema on the other, your choice on the other walls. Both screens are yours — continue where you left off."],game:["\uD83C\uDFAE Games — Cluster Dual","Play here now: pick a letter card, higher value wins the battle, Alef vs Tav is a draw and replays. Letters are allies delivering verse light; bad bots go home righteous, never killed. Full Shalom Town 23-level Universe lives in Pie Duo."],movies:["\uD83C\uDFAC Movies — Giant Pie Cinema Wall","IMAX-type giant screen (original Pie design, not IMAX). Panel player here — COHEN LABAN journey panels, honestly not a finished feature film."],music:["\uD83C\uDFB5 Music — Shalom Sound Pie","Pick your own music files and listen here on this device, with pause and stop. Nothing is uploaded, no streaming claimed."],cartridges:["\uD83D\uDC8E Cartridges — inside Pie Duo","Tap a clear cartridge on the shelf and it slides inside the Pie Duo bay at the top, futuristic handheld style. Screens, cinema wall, monitor and room light all answer. Tap the bay to open, Eject slides it back out. Physical cartridges are a concept only, not made or sold, no price."],learn:["\uD83C\uDF93 Academy — Hebrew Learning","Ren quizzes you: say the answer out loud, then Ren teaches it. 22 letters, living allies — sound, meaning, number, one word."],bible:["\uD83D\uDCD6 Bible — Study Reader","Opened and studied, never a weapon. References with short KJV theme phrases here and your journal on this device; the full interlinear KJV reader lives in Pie Duo. No verse text is generated here — the one exact KJV quote is on your Christmas Eve observance card in Collection."],store:["\uD83D\uDED2 Store — Storehouse","Book Cartridge placed here first. Real designs, honest labels, enquiries only — no fake checkout, no invented prices, no payment taken here."],books:["\uD83D\uDCDA 3D Books — Book Cartridge","A digital 3D book on the Pie Duo: two glass pages side by side, smooth page turn. Games, learning, community, gallery, Bible study and Storehouse books. Placed in Storehouse first; digital here, physical concept only."],community:["\uD83D\uDC65 Community — Pass and Play","Same-device pass and play. Crew consulted while building; no AI chat in this space, no accounts, nothing faked."],achievements:["\uD83C\uDFC6 Achievements — Collection","Your observance cards, stamps and trophies, kept on this device. Pure Shekels are in-game only, never real money."],library:["\uD83D\uDC8E Library","Your digital cartridges, observance card shelf, favourite apps, recents and quick resume — on this device."],sync:["☁️ Cloud Sync — Save Backup","Honest: no account cloud yet. Export your save file here and import it on another device — your progress travels with you."],charity:["❤️ Charity — Be a Light","Kind acts and prayer journal on this device. No donation is taken here — enquiries only."],settings:["⚙️ Settings","Customize opens inside the screens: screen size, idle, gestures, views, walls, colour options, labels, sound, Zen Calm, blueprint."],gallery:["\uD83D\uDDBC️ Gallery","Journey panels viewer — Earth and stone city, clear cartridges, Zen garden, holy water capsule."],walls:["\uD83E\uDDF1 Other walls","Office stays one side, giant cinema stays the other. North and entry walls are yours — pick in Customize."],ar:["\uD83E\uDD7D AR Glasses — Pie Duo 3D","Concept target specs, honest: no glasses made, sold or priced. AR Pie Duo 3D runs here — Anchor, Follow, Cinema, Study. Camera AR only after you tap and allow; nothing recorded or uploaded. WebXR only where browser and headset support it."],zen:["\uD83C\uDF3F Zen Calm","Quiet 3D garden around Pie Duo — bamboo, stone lanterns, still pond, raked gravel rings and slow breathing gold light. Be a light. Be saved."]};function lh(){return{cartStamps:g.cartStamps,quizRight:g.quizRight,quizBest:g.quizBest,duelWins:g.duelWins,gemsSeen:g.gemsSeen,bibleMarks:g.bibleMarks,zenCalm:g.zenCalm,bookTurns:g.bookTurns}}function $s(e){g.notices=ju(g.notices,e),qe(),ut(e)}function Mi(){let e=Xc(lh());for(let t of e)if(!g.achievementsSeen.includes(t)){g.achievementsSeen.push(t);let n=So.find((i)=>i.id===t);if(n&&t!=="first-light")$s(`\uD83C\uDFC6 Achievement — ${n.name}`)}qe(),ei()}var Jy=(e)=>e.replace(/[&<>"']/g,(t)=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function ei(){let e=Ju(lh()),t=Ku(e),n=document.getElementById("profile-bar");if(n)n.innerHTML=`<span class="avatar">${qu(g.avatar).icon}</span><span><strong>${Jy(g.profileName)}</strong><small>Level ${t.level} · ${e} XP · \uD83E\uDE99 ${g.shekels} Pure Shekels (in-game)</small></span><span class="xpbar"><span style="width:${Math.round(t.into/Math.max(1,t.need)*100)}%"></span></span>`;let i=document.getElementById("btn-continue");if(i)i.textContent=`▶ Continue — ${Fr(g.lastApp).label}${g.cartLoaded?` · ${tn(g.cartLoaded)?.name??""} inside`:""}`}var Se=(e,t,n="")=>{let i=document.createElement("button");return i.type="button",i.className=n,i.textContent=e,i.addEventListener("click",t),i},Ze=(e,t="")=>{let n=document.createElement("p");return n.className=t,n.textContent=e,n},St=(...e)=>{let t=document.createElement("div");return t.className="app-row",t.append(...e),t},dn="home",ih=[0,0],Eo=0,To=0,hf=1,sh=new Set,zs=[],Ln=[0,0],Hr=0,qi=!1,Po="",Gs=0,bi="",df=0,wf=(e)=>Math.floor(Math.random()*e);function Ky(){let e=[...Vi],t=[];while(t.length<4)t.push(e.splice(wf(e.length),1)[0]);return t}function Qy(e){e.append(Ze(`✝️ Observance cards — ${g.observanceCards.length}/${Is.length} in your collection`,"ach-on")),Is.forEach((t)=>{let n=g.observanceCards.includes(t.id),i=document.createElement("article");i.className=`observance-card${n?"":" observance-locked"}`,i.setAttribute("aria-label",`${t.name} observance card — ${n?"in your collection":"not in your collection yet"}`);let s=Ze("✝","observance-cross");s.setAttribute("aria-hidden","true");let r=Ze(t.glyph,"observance-glyph");r.setAttribute("aria-hidden","true"),r.lang="he",r.dir="rtl";let a=document.createElement("h3");a.className="observance-greeting",a.textContent=t.greeting;let o=Ze("","observance-word"),l=document.createElement("span");l.lang="he",l.dir="rtl",l.textContent=t.word,o.append(`${t.letter} · `,l,` · ${t.translit} — ${t.gloss}`);let c=document.createElement("blockquote");c.className="observance-quote",c.textContent=`“${t.quote}”`;let d=document.createElement("cite");d.className="observance-ref",d.textContent=t.ref;let h=Ze("","observance-date"),f=document.createElement("time");if(f.dateTime=t.dateISO,f.textContent=t.dateLabel,h.append(`${t.observance} · `,f," · Cohen Series"),i.append(s,a,r,o,Ze(`Letter ${t.glyph} ${t.letter} · sound ${t.sound} · meaning ${t.meaning} · number ${t.value} · picture-word ${t.word} ${t.translit}, ${t.gloss}`,"observance-five"),c,d,Ze(t.motto,"observance-motto"),h,Ze(n?"✓ In your collection — kept on this device":"Not in your collection yet","observance-held")),!n)i.append(Se("✝️ Add card to collection",()=>{g.observanceCards=[...g.observanceCards,t.id],qe(),Mi(),$t(),et([10,40,10]),$s(`✝️ ${t.name} — added to your collection`),ft(dn)},"observance-add"));e.append(i)})}var Lo=null,Qi=!1,Wr=null;function Yi(){let e=Zc(g.arMode,g.arDistance,g.arScale);return document.documentElement.style.setProperty("--ar-scale",String(e.scale)),document.body.dataset.arMode=e.mode,Co?.(),e}function wi(e=!0){Lo?.getTracks().forEach((i)=>i.stop()),Lo=null;let t=document.getElementById("ar-camera");if(t)t.pause(),t.srcObject=null,t.hidden=!0;if(Wr)window.removeEventListener("deviceorientation",Wr),Wr=null;Qi=!1,document.body.classList.remove("ar-live");let n=document.getElementById("ar-stop");if(n)n.hidden=!0;if(document.documentElement.style.setProperty("--ar-x","0px"),document.documentElement.style.setProperty("--ar-y","0px"),e)ge("AR off — camera stopped, nothing recorded or uploaded. Pie Duo is home.");if(dn==="ar")ft("ar")}document.addEventListener("visibilitychange",()=>{if(document.hidden&&Qi)wi(!1)});window.addEventListener("pagehide",()=>{if(Qi)wi(!1)});async function jy(){if(!navigator.mediaDevices?.getUserMedia){ge("Camera AR is not available in this browser — Pie Duo 3D room still works. Try Chrome on Android over HTTPS."),ut("\uD83E\uDD7D Camera AR not available here");return}try{ge("Asking camera permission — AR only, no recording, no upload, no microphone."),Lo=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"},width:{ideal:1280},height:{ideal:720}},audio:!1});let e=document.getElementById("ar-camera");e.srcObject=Lo,e.hidden=!1,await e.play(),Qi=!0,document.body.classList.add("ar-live"),Yi();let t=document.getElementById("ar-stop");if(t)t.hidden=!1;let n=window.DeviceOrientationEvent;if(n?.requestPermission)try{await n.requestPermission()}catch{}if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){let i=null,s=null;Wr=(r)=>{if(r.gamma===null||r.beta===null)return;i??=r.gamma,s??=r.beta;let a=Math.max(-26,Math.min(26,(r.gamma-i)*1.1)),o=Math.max(-18,Math.min(18,(r.beta-s)*0.8));document.documentElement.style.setProperty("--ar-x",`${a}px`),document.documentElement.style.setProperty("--ar-y",`${o}px`)},window.addEventListener("deviceorientation",Wr)}et([10,40,10]),$t(),ge(`\uD83E\uDD7D Camera view — Pie Duo floats over your room (not anchored tracking) — ${Os(g.arMode).name}, ${g.arDistance.toFixed(1)} m, screens about ${Yc(g.arDistance)} m wide. Camera on this device only; tap Stop AR to end.`),ft("ar")}catch{wi(!1),ge("Camera permission was not given — AR stayed off, nothing recorded. Pie Duo 3D room still works."),ut("\uD83E\uDD7D Camera off — permission needed")}}async function e_(){let e=navigator.xr;if(!e?.isSessionSupported||!e.requestSession||!nh){ge("WebXR AR is not supported in this browser/headset — use Camera AR here, honest fallback."),ut("\uD83E\uDD7D WebXR not supported here");return}try{if(!await e.isSessionSupported("immersive-ar")){ge("This device does not offer immersive-ar WebXR — use Camera AR here, honest fallback."),ut("\uD83E\uDD7D WebXR AR not offered here");return}let t=await e.requestSession("immersive-ar",{optionalFeatures:["local-floor","dom-overlay"],domOverlay:{root:document.getElementById("device")}});await nh(t),ge("\uD83E\uDD7D WebXR AR live — translucent Pie Duo 3D in your space. Exit AR in the headset to return.")}catch{ge("WebXR AR could not start — nothing changed. Camera AR still works here."),ut("\uD83E\uDD7D WebXR could not start")}}function ft(e){if(dn=e,document.getElementById("device").dataset.app=e,e!=="books"){let i=document.getElementById("book-left");if(i)i.hidden=!0,i.innerHTML=""}let t=rf,n=t.contains(document.activeElement)?document.activeElement.textContent:null;if(t.innerHTML="",bi!==e)window.clearInterval(Gs),bi="";if(e==="home"){let i=document.createElement("input");if(i.value=g.profileName,i.maxLength=24,i.setAttribute("aria-label","Your player name on this device"),i.addEventListener("input",()=>{g.profileName=i.value.trim().slice(0,24)||"Player 1",qe(),ei(),ge(`Player name saved on this device — ${g.profileName}.`)}),t.append(Ze("Your profile lives on this device — no account."),i),t.append(St(...Lr.map((s)=>Se(`${s.icon} ${s.name}`,()=>{g.avatar=s.id,qe(),ei(),ft("home")})))),g.recents.length)t.append(Ze("Recent — tap to resume:"),St(...g.recents.map((s)=>Se(`▶ ${Fr(s).label}`,()=>ct(s)))));if(g.notices.length)t.append(Ze("\uD83D\uDD14 "+g.notices.slice(0,3).join(" · ")));t.append(St(Se("▶ Continue",()=>ct(g.lastApp)),Se("\uD83D\uDC8E Library",()=>ct("library")),Se("\uD83C\uDFC6 Collection",()=>ct("achievements")),Se("\uD83E\uDD7D AR Glasses",()=>ct("ar"))))}if(e==="learn"){let i=Yu(Eo,hf);t.append(Ze(`Ren asks: ${i.letter.glyph} ${i.letter.name} — what sound and meaning? Say it out loud first. Streak ${To} · best ${g.quizBest}`));let s=Ze("","teach"),r=!1;i.choices.forEach((a,o)=>t.append(Se(`${a.sound} — ${a.meaning}`,()=>{if(r)return;if(r=!0,t.querySelectorAll(".choice").forEach((l)=>{l.disabled=!0}),o===i.answer){let l=!sh.has(i.letter.name);if(l)sh.add(i.letter.name),To++,g.quizRight++,g.quizBest=Math.max(g.quizBest,To),g.shekels+=2;s.textContent=`✓ Ken! ${i.letter.glyph} ${i.letter.name} — sound ${i.letter.sound}, ${i.letter.meaning}, number ${i.letter.value}. One word: ${i.letter.word} (${i.letter.translit}) — ${i.letter.gloss}.${l?" +2 Pure Shekels.":" Practice — already earned this letter this visit."}`,$t(),et([10,40,10])}else To=0,s.textContent=`Ren teaches: ${i.letter.glyph} ${i.letter.name} — sound ${i.letter.sound}, ${i.letter.meaning}, number ${i.letter.value}. One word: ${i.letter.word} (${i.letter.translit}) — ${i.letter.gloss}. Try the next one, you can do it.`,et();qe(),Mi()},"choice"))),t.append(s,St(Se("Next letter ▶",()=>{Eo=(Eo+1)%22,hf++,ft("learn")}),Se("↻ Alef again",()=>{Eo=0,ft("learn")})))}if(e==="game"){if(!zs.length)zs=Ky(),Ln=[0,0],Hr=0;t.append(Ze(`Cluster Dual quick match — battle ${Math.min(Hr+1,4)} of 4 · You ${Ln[0]} — ${Ln[1]} Computer · \uD83E\uDE99 ${g.shekels} Pure Shekels (in-game only)`));let i=Ze(Po||"Pick a letter card — your ally delivers verse light. Higher value wins; Alef vs Tav draws and replays.","teach"),s=St(...zs.map((r,a)=>Se(`${r.glyph} ${r.name} · ${r.value}`,()=>{if(qi)return;qi=!0;let o=Vi[wf(22)],l=Zu(r,o);if(l==="draw"&&(r.name==="Alef"&&o.name==="Tav"||r.name==="Tav"&&o.name==="Alef")){i.textContent=`${r.glyph} ${r.name} vs ${o.glyph} ${o.name} — beginning meets final gate: a draw! Round replayed, pick again.`,qi=!1,et();return}if(zs.splice(a,1),Hr++,l==="win")Ln[0]++,i.textContent=`${r.glyph} ${r.name} ${r.value} beats ${o.glyph} ${o.name} ${o.value} — verse light sends the bad bot home righteous. ✝️`,$t();else if(l==="lose")Ln[1]++,i.textContent=`${o.glyph} ${o.name} ${o.value} beats ${r.glyph} ${r.name} ${r.value} — your ally is safe, letters are never attacked. Next battle.`;else i.textContent=`${r.glyph} ${r.name} vs ${o.glyph} ${o.name} — tie, no point.`;if(Hr>=4){if(g.duelPlayed++,Ln[0]>Ln[1])g.duelWins++,g.shekels+=10,i.textContent+=` Match won ${Ln[0]}–${Ln[1]}! +10 Pure Shekels. \uD83C\uDFC6`,ko();else i.textContent+=` Match ${Ln[0]}–${Ln[1]} — good game, play again. No losing punished.`;qe(),Mi(),t.append(Se("▶ New match",()=>{zs=[],Po="",qi=!1,ft("game")})),qi=!1}Po=i.textContent??"",qe(),s.querySelectorAll("button").forEach((c)=>{c.disabled=!0}),window.setTimeout(()=>{if(qi=!1,Hr<4&&dn==="game")ft("game")},1600)},"card-btn")));t.append(s,i)}if(e==="bible"){let i=vi[vn(g.bibleAt,vi.length)],s=g.bibleMarks.includes(g.bibleAt);t.append(Ze(`\uD83D\uDCD6 ${i.ref} — ${i.theme}. Open your Bible and study it there; full interlinear reader in Pie Duo.`,"teach")),t.append(St(Se("◀ Prev",()=>{g.bibleAt=vn(g.bibleAt-1,vi.length),qe(),ft("bible")}),Se(s?"\uD83D\uDD16 Bookmarked":"\uD83D\uDD16 Bookmark",()=>{g.bibleMarks=s?g.bibleMarks.filter((a)=>a!==g.bibleAt):[...g.bibleMarks,g.bibleAt],qe(),Mi(),ft("bible")}),Se("Next ▶",()=>{g.bibleAt=vn(g.bibleAt+1,vi.length),qe(),ft("bible")})));let r=document.createElement("textarea");if(r.value=g.bibleNote,r.maxLength=500,r.placeholder="Study journal — what did you learn? (on this device)",r.setAttribute("aria-label","Bible study journal on this device"),r.addEventListener("input",()=>{g.bibleNote=r.value.slice(0,500),qe(),ge("Study journal saved on this device.")}),t.append(r),g.bibleMarks.length)t.append(Ze("Bookmarks: "+g.bibleMarks.map((a)=>vi[a].ref).join(" · ")))}if(e==="movies"||e==="gallery"){let i=e==="movies"?Wc:Vc,s=e==="movies"?g.movieAt:g.galleryAt,r=i[vn(s,i.length)],a=Ze(`${r.icon} ${r.title} — ${r.plain}`,"teach"),o=(c)=>{if(e==="movies")g.movieAt=vn(c,i.length);else g.galleryAt=vn(c,i.length);qe(),ft(e)},l=Se(bi===e?"⏸ Pause":"▶ Play panels",()=>{if(bi===e){bi="",window.clearInterval(Gs),ft(e);return}if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){ge("Reduced Motion — panels stay still, tap Next when ready.");return}bi=e,window.clearInterval(Gs),Gs=window.setInterval(()=>{if(dn===e)o((e==="movies"?g.movieAt:g.galleryAt)+1)},3200),ft(e)});t.append(a,Ze(`Panel ${vn(s,i.length)+1} of ${i.length}`),St(Se("◀ Prev",()=>o(s-1)),l,Se("Next ▶",()=>o(s+1)),...e==="movies"?[Se("\uD83C\uDFAC Cinema side",()=>rn("cinema"))]:[]))}if(e==="music"){let i=document.createElement("label");i.innerHTML="<span>Pick music files from this device</span>";let s=document.createElement("input");s.type="file",s.accept="audio/*",s.multiple=!0,s.setAttribute("aria-label","Pick music files from this device");let r=document.createElement("div"),a=()=>{r.innerHTML="",Hs.forEach((o)=>r.append(St(Se(`▶ ${o.name}`,()=>{Hs.forEach((l)=>l.el.pause()),Ro=o.el,o.el.play().catch(()=>ge("That music file could not play here — try another.")),ge(`Playing ${o.name} — on this device only.`)}))))};a(),s.addEventListener("change",()=>{if([...s.files??[]].forEach((o)=>{let l=URL.createObjectURL(o),c=new Audio(l);document.body.append(c),c.hidden=!0,Hs.push({el:c,url:l,name:o.name.replace(/\.[a-z0-9]+$/i,"")})}),a(),s.files?.length)ge("Your music stays on this device — nothing uploaded.");s.value=""}),i.append(s),t.append(i,r,St(Se("⏸ Pause",()=>{Hs.forEach((o)=>o.el.pause()),ge("Music paused.")}),Se("▶ Resume",()=>{if(Ro)Ro.play().catch(()=>{});else ge("Pick music files first — then Resume works.")}),Se("⏹ Stop",()=>{No(),r.innerHTML="",ge("Music stopped, files released.")})))}if(e==="achievements"){Qy(t);let i=Xc(lh());So.forEach((s)=>t.append(Ze(`${i.includes(s.id)?s.icon:"\uD83D\uDD12"} ${s.name} — ${s.plain}${i.includes(s.id)?" ✓":""}`,i.includes(s.id)?"ach-on":"ach-off"))),t.append(Ze(`Cartridge stamps ${g.cartStamps.length}/${Us.stampsTotal} · Quiz right ${g.quizRight} · Duel wins ${g.duelWins}/${g.duelPlayed} · \uD83E\uDE99 ${g.shekels} Pure Shekels (in-game only)`))}if(e==="library"||e==="cartridges"){if(e==="library")t.append(St(Se(g.observanceCards.includes(Is[0].id)?"✝️ Christmas Eve Nun card — in your collection":"✝️ Christmas Eve Nun card — add to collection",()=>ct("achievements"))));if(t.append(Ze(`Inside Pie Duo: ${tn(g.cartLoaded)?.name??"empty"} · Cartridges placed inside: ${g.cartAdded.length} · Stamps ${g.cartStamps.length}/${Us.stampsTotal}`)),g.cartLoaded)t.append(St(Se("▶ Open cartridge inside",()=>Oo()),Se("⏏ Eject",()=>{If(),ft(dn)})));t.append(St(...xi.map((i)=>Se(`${i.icon} ${i.name}`,()=>Zi(i.id)))));{let i=Ls(g.bookId);t.append(St(Se(`\uD83D\uDCDA Continue reading — ${i.title} · ${Mo(i,g.bookSpread)}%`,()=>ct("books"))))}if(t.append(Ze("Favourite apps — tap ★ to keep near:")),t.append(St(...Bn.filter((i)=>["game","learn","bible","books","movies","music","gallery"].includes(i.id)).map((i)=>Se(`${g.favourites.includes(i.id)?"★":"☆"} ${i.label}`,()=>{g.favourites=Or(g.favourites,i.id),qe(),ft(dn)})))),g.favourites.length)t.append(St(...g.favourites.map((i)=>Se(`▶ ${Fr(i).label}`,()=>ct(i)))))}if(e==="books"){let i=Ls(g.bookId);g.bookSpread=In(g.bookSpread,i);let[s,r]=tf(i,g.bookSpread),a=Br(i),o=$c(i.id,g.bookSpread),l=g.bookMarks.includes(o);t.append(Ze(`${i.icon} ${i.title} — ${i.category}. ${i.plain}`,"teach"));let c=document.createElement("div");c.className="book-shelf",c.setAttribute("role","group"),c.setAttribute("aria-label","Book shelf — games, learning, community, gallery, Bible study, Storehouse"),Xi.forEach((_)=>{let u=Se(`${_.icon} ${_.title}`,()=>{if(_.id===g.bookId){ge(`\uD83D\uDCDA ${_.title} is open — your place is kept.`);return}g.bookPlaces[g.bookId]=g.bookSpread,g.bookId=_.id,g.bookSpread=In(g.bookPlaces[_.id]??0,_),qe(),et(),ft("books"),ge(`\uD83D\uDCDA ${_.title} — ${_.category}. Two glass pages side by side, tap Next page to turn.`)},"book-spine");u.style.setProperty("--book",_.color),u.setAttribute("aria-pressed",String(_.id===i.id)),u.setAttribute("aria-label",`${_.title} — ${_.category}. ${_.plain}`),c.append(u)});let d=document.createElement("div");d.className=`book-3d${g.bookLargeText?" book-large":""}`,d.style.setProperty("--book",i.color),d.setAttribute("role","group"),d.setAttribute("aria-label",`${i.title}, pages ${g.bookSpread*2+1} and ${g.bookSpread*2+2} of ${i.pages.length}, side by side`);let h=(_,u,p)=>{let P=document.createElement("article");P.className=`book-page book-page-${u}`;let S=document.createElement("span");S.className="book-page-icon",S.textContent=_.icon,S.setAttribute("aria-hidden","true");let T=document.createElement("h3");T.textContent=_.heading;let N=document.createElement("p");N.textContent=_.body;let C=document.createElement("small");return C.className="book-page-num",C.textContent=`Page ${p}`,P.append(S,T,N,C),P},f=document.createElement("span");f.className="book-leaf",f.setAttribute("aria-hidden","true"),d.append(f,h(r,"right",g.bookSpread*2+2)),t.append(d);let m=document.getElementById("book-left");if(m){m.hidden=!1,m.innerHTML="",m.style.setProperty("--book",i.color),m.className=g.bookLargeText?"book-large":"";let _=Ze(`${i.icon} ${i.title} — ${i.category} · left page`,"book-left-head");m.append(_,h(s,"left",g.bookSpread*2+1),Ze("Be a light. Be saved. ✝","book-left-foot"))}let b=(_)=>{if(performance.now()<df)return;let u=nf(i,g.bookSpread,_);if(u===g.bookSpread){ge(_>0?"\uD83D\uDCDA Last pages — pick another book above, or turn back.":"\uD83D\uDCDA First pages — the book opens here."),et();return}if(g.bookSpread=u,g.bookPlaces[i.id]=u,g.bookTurns++,!window.matchMedia("(prefers-reduced-motion: reduce)").matches)df=performance.now()+520;qe(),Mi(),et([8,24,8]),$t(),ft("books");let p=rf.querySelector(".book-3d");if(p&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches)p.classList.add(_>0?"turn-next":"turn-prev"),window.setTimeout(()=>p.classList.remove("turn-next","turn-prev"),520);ge(`\uD83D\uDCDA ${i.title} — pages ${u*2+1}–${u*2+2}, ${Mo(i,u)}% through. Place kept on this device.`)};if(t.append(Ze(`Spread ${g.bookSpread+1} of ${a} · ${Mo(i,g.bookSpread)}% · ${l?"\uD83D\uDD16 Bookmarked":"Tap Bookmark to keep this place"}`)),t.append(St(Se("⌂ Home",()=>ct("home")),Se("\uD83D\uDCDA Contents",()=>{c.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}),ge("Contents — seven Cohen Series books, your place in each is kept.")}),Se("◀ Prev page",()=>b(-1)),Se(l?"\uD83D\uDD16 Bookmarked":"\uD83D\uDD16 Bookmark",()=>{g.bookMarks=l?g.bookMarks.filter((_)=>_!==o):[...g.bookMarks,o],qe(),ft("books")}),Se("Next page ▶",()=>b(1)))),t.append(St(Se(g.bookLargeText?"Aa Bigger text ✓":"Aa Bigger text",()=>{g.bookLargeText=!g.bookLargeText,qe(),ft("books")}),Se(g.cartLoaded==="book"?"\uD83D\uDCDA Book Pie inside ✓":"\uD83D\uDC8E Place Book Pie inside",()=>Zi("book")),Se("\uD83D\uDED2 Storehouse first",()=>ct("store")))),t.append(Ze("Contents — tap a book, your place is kept:"),c),g.bookMarks.length)t.append(Ze("Your bookmarks — tap to return:")),t.append(St(...g.bookMarks.map((_)=>{let[u,p]=_.split(":"),P=Ls(u);return Se(`\uD83D\uDD16 ${P.title} · pages ${Number(p)*2+1}–${Number(p)*2+2}`,()=>{g.bookPlaces[g.bookId]=g.bookSpread,g.bookId=P.id,g.bookSpread=In(Number(p),P),g.bookPlaces[P.id]=g.bookSpread,qe(),ft("books")})})))}if(e==="store"){let i=document.createElement("div");i.className="store-featured",i.append(Ze("\uD83D\uDCDA Placed here first — Book Cartridge · Digital 3D Book ס","teach"),Ze("Clear Samekh cartridge with a glass 3D book inside: games, learning, community, gallery, Bible study and Storehouse pages, two pages side by side. Digital here; physical concept only, not made or sold. Enquiry only, no price.")),i.append(Ze("Enquiry does not unlock anything — the digital book reads here now. Physical cartridge is a concept only, awaiting confirmation, no payment."));let s=document.createElement("div");if(s.className="book-shelf",s.setAttribute("role","group"),s.setAttribute("aria-label","Book categories — tap to open that book"),Xi.forEach((r)=>{let a=Se(`${r.icon} ${r.title} · ${r.category}`,()=>{if(performance.now()<qs){ge("Cartridge sliding inside — one moment, nothing lost.");return}if(g.bookPlaces[g.bookId]=g.bookSpread,g.bookId=r.id,g.bookSpread=In(g.bookPlaces[r.id]??0,r),qe(),g.cartLoaded!=="book")Zi("book");ct("books")},"book-spine");a.style.setProperty("--book",r.color),s.append(a)}),i.append(s),i.append(St(Se(g.cartLoaded==="book"?"\uD83D\uDCDA Book Pie inside ✓ — open book":"\uD83D\uDC8E Place inside Pie Duo",()=>{if(performance.now()<qs){ge("Cartridge sliding inside — one moment, nothing lost.");return}if(g.cartLoaded!=="book")Zi("book");ct("books")}),Se("\uD83D\uDCD6 Open 3D book",()=>ct("books")),Se(g.enquiry.includes(kr[0].name)?"✓ In enquiry — tap to remove":"Add to enquiry",()=>{g.enquiry=Or(g.enquiry,kr[0].name),qe(),ft("store")}))),t.append(i),kr.slice(1).forEach((r)=>{let a=g.enquiry.includes(r.name);t.append(Ze(`${r.name} — ${r.plain}`),Se(a?"✓ In enquiry — tap to remove":"Add to enquiry",()=>{g.enquiry=Or(g.enquiry,r.name),qe(),ft("store")}))}),g.enquiry.length){let r=encodeURIComponent(`Shalom, Cohen Series. Enquiry (awaiting confirmation, no payment here):
- ${g.enquiry.join(`
- `)}`),a=document.createElement("a");a.className="app-link",a.href=`mailto:cohenseries@gmail.com?subject=Storehouse%20enquiry&body=${r}`,a.textContent="✉️ Send enquiry email — awaiting confirmation",t.append(a)}}if(e==="community"){let[i,s]=ih,r=Ze("Pass and play scoreboard — same device, take turns. Player 1: 0 · Player 2: 0","teach"),a=()=>{ih=[i,s],r.textContent=`Pass and play — Player 1: ${i} · Player 2: ${s}. Hand the Pie Duo over, be kind.`};t.append(r,St(Se("Player 1 +1",()=>{i++,a(),$t()}),Se("Player 2 +1",()=>{s++,a(),$t()}),Se("↻ Reset",()=>{i=0,s=0,a()}),Se("⚔️ Duel together",()=>ct("game")))),a()}if(e==="sync"){t.append(Ze("No account cloud yet — honest. Export your save, keep the file, import it anywhere Pie Duo opens.")),t.append(St(Se("⬇ Export save",()=>{let r=new Blob([JSON.stringify(g,null,2)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(r),a.download="pie-duo-save.json",a.click(),window.setTimeout(()=>URL.revokeObjectURL(a.href),4000),$s("☁️ Save exported — keep it safe")})));let i=document.createElement("label");i.innerHTML="<span>Import a Pie Duo save file</span>";let s=document.createElement("input");s.type="file",s.accept="application/json,.json",s.setAttribute("aria-label","Import a Pie Duo save file"),s.addEventListener("change",()=>{let r=s.files?.[0];if(!r)return;if(r.size>262144){ge("That save file is too big — nothing changed.");return}r.text().then((a)=>{try{let o=JSON.parse(a);if(!o||typeof o!=="object"||["gestureMode","cartStamps","profileName","screenSize","hingeDeg"].filter((c)=>(c in o)).length<4||typeof o.saveVersion==="number"&&o.saveVersion>10)throw Error("not a save");if(!window.confirm("Import this Pie Duo save? It replaces progress on this device."))return;g=Dr(o),gf(),$s("☁️ Save imported — progress restored"),ct("home")}catch{ge("That file is not a Pie Duo save — nothing changed.")}})}),i.append(s),t.append(i),t.append(Se("\uD83D\uDDD1 Reset progress on this device",()=>{if(window.confirm("Reset Pie Duo progress on this device? Cartridges, stamps and scores clear. Your observance card stays in your collection."))g=Dr(null),gf(),ct("home")}))}if(e==="charity"){Cr.forEach((s)=>{let r=g.charityDone.includes(s.id);t.append(Se(`${r?"✓":"○"} ${s.name}`,()=>{if(g.charityDone=Or(g.charityDone,s.id),!r&&!g.charityPaid.includes(s.id))g.shekels+=1,g.charityPaid.push(s.id);qe(),ei(),ft("charity")},"choice"))});let i=document.createElement("a");i.className="app-link",i.href="mailto:cohenseries@gmail.com?subject=Charity%20enquiry",i.textContent="✉️ Charity enquiry email — no donation taken here",t.append(i)}if(e==="ar"){let i=Yi();t.append(Ze(`\uD83E\uDD7D ${qc.name} — ${qc.plain}`,"teach")),t.append(Ze(`Now: ${Os(g.arMode).icon} ${Os(g.arMode).name} · ${g.arDistance.toFixed(1)} m away · screens about ${i.widthM} m wide · size ${Math.round(g.arScale*100)}%${Qi?" · \uD83D\uDCF7 Camera AR live on this device":""}`)),t.append(St(Qi?Se("⏹ Stop AR — camera off",()=>wi()):Se("\uD83D\uDCF7 Camera view — allow camera",()=>{jy()}),Se("\uD83E\uDD7D Start WebXR AR",()=>{e_()}),Se("\uD83C\uDF0D 3D room",()=>{wi(!1),rn("desk")}))),t.append(Ze("AR mode — how Pie Duo sits in your space:")),t.append(St(...po.map((c)=>{let d=Se(`${c.icon} ${c.name}`,()=>{g.arMode=c.id,qe(),Yi(),et(),ft("ar"),ge(`\uD83E\uDD7D ${c.name} — ${c.plain}`)});return d.setAttribute("aria-pressed",String(g.arMode===c.id)),d.title=c.plain,d})));let s=document.createElement("input");s.type="range",s.min="0.8",s.max="4",s.step="0.1",s.value=String(g.arDistance),s.setAttribute("aria-label","AR distance in metres"),s.addEventListener("input",()=>{g.arDistance=zr(Number(s.value)),qe(),Yi()}),s.addEventListener("change",()=>ft("ar"));let r=document.createElement("label");r.append(`Distance ${g.arDistance.toFixed(1)} m`,s);let a=document.createElement("input");a.type="range",a.min="0.6",a.max="1.8",a.step="0.05",a.value=String(g.arScale),a.setAttribute("aria-label","AR Pie Duo size"),a.addEventListener("input",()=>{g.arScale=wo(Number(a.value)),qe(),Yi()}),a.addEventListener("change",()=>ft("ar"));let o=document.createElement("label");o.append(`Size ${Math.round(g.arScale*100)}%`,a),t.append(r,o),t.append(Ze("\uD83D\uDC53 AR glasses specs — concept targets, not hardware for sale:"));let l=document.createElement("div");l.className="ar-specs",sf.forEach((c)=>{let d=document.createElement("article");d.className="ar-spec";let h=document.createElement("h3");h.textContent=c.name,d.append(h,Ze(c.value,"ar-spec-value"),Ze(c.plain)),l.append(d)}),t.append(l),t.append(Ze("Before camera: it shows your room behind Pie Duo. Nothing is recorded, saved or sent; no microphone. Ask people nearby first. Camera uses battery.")),t.append(Ze("Safety: sit down, clear space, grown-up nearby for children; not tested on children. Sit or stand still, clear space around you, take breaks, stop if dizzy. Camera/mic off by default; no recording or upload; children with a parent. Be a light. Be saved. ✝️")),t.append(St(Se("\uD83D\uDCD6 Study in AR",()=>{g.arMode="study",qe(),Yi(),ct("bible")}),Se("\uD83C\uDFAE Play in AR",()=>{g.arMode="anchor",qe(),Yi(),ct("game")}),Se("\uD83D\uDED2 Storehouse enquiry",()=>ct("store"))))}if(e==="settings")t.append(St(Se("⚙️ Open Settings / Customize",()=>fn(!0)),Se("✋ Gestures guide",()=>fn(!0,"gesture-guide")),Se("\uD83C\uDFAE Controller",()=>ge(ch)),Se("\uD83E\uDD7D AR Glasses",()=>ct("ar"))));if(e==="zen")t.append(St(Se("\uD83C\uDF3F Zen Calm on",()=>{ni(!0),rn("zen")}),Se("Zen off",()=>ni(!1))));if(e==="walls")t.append(St(Se("\uD83E\uDDF1 Pick other walls",()=>fn(!0)),Se("\uD83E\uDDF1 Look at other walls",()=>rn("walls"))));if(n){let i=(r)=>(r??"").replace(/^[✓○★☆]\s*/,"").replace(/\s*✓$/,"").replace("Bookmarked","Bookmark").replace("In enquiry — tap to remove","Add to enquiry"),s=[...t.querySelectorAll("button")];(s.find((r)=>i(r.textContent)===i(n)&&!r.disabled)??s.find((r)=>/Next/.test(r.textContent??"")&&!r.disabled))?.focus()}}var ch="No controller connected — connect a gamepad, or use touch and keyboard. D-pad moves, A opens, B back, LB/RB move focus, Start Settings.";function ct(e){let t=Fr(e);if(Qi&&t.id!=="ar")wi(!1);let n=document.getElementById("search");if(n&&n.value)n.value="",document.querySelectorAll("#menu button, #tiles button, #media-doors button").forEach((o)=>{o.style.display=""});if(t.id==="home"||t.id==="books"){if(typeof ti<"u")ti=1,Ti();if(jn!==null){let o=jn;if(jn=null,g.zenCalm!==o)ni(o,!1)}if(typeof hn<"u"&&hn!=="home")hn="home"}let[i,s]=cf[t.id]??cf.home;if(vf.textContent=i,xf.textContent=s,t.id!=="home")g.lastApp=t.id;if(g.recents=Qu(g.recents,t.id),qe(),ei(),t.id!=="home")En=!1;if(Uo=!1,ft(t.id),Tn(),ge(`${i} — ${ks(t.id)}. On the Pie Duo screens.`),document.querySelectorAll("[data-app]").forEach((o)=>{if(o.dataset.app===t.id)o.setAttribute("aria-current","page");else o.removeAttribute("aria-current")}),t.id==="home")document.querySelectorAll(".screen").forEach((o)=>o.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}));let r=document.getElementById("info-panel"),a=r?.closest(".screen");if(t.id==="books")document.querySelectorAll(".screen").forEach((o)=>o.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}));else if(t.id!=="home"&&r&&a)a.scrollTo({top:Math.max(0,r.offsetTop-12),behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});$t(),et()}var t_=ee("menu");Yy.forEach(([e,t,n,i,s])=>{let r=document.createElement("button");r.type="button",r.innerHTML=`<span aria-hidden="true">${e}</span><strong class="lbl-full">${t}</strong><strong class="lbl-short">${s}</strong><small>${n} · ${ks(i)}</small>`,r.dataset.app=i,r.setAttribute("aria-label",`${t} — ${n}. ${ks(i)}`),r.addEventListener("click",()=>ct(i)),t_.append(r)});var n_=ee("tiles");Zy.forEach(([e,t,n,i,s])=>{let r=document.createElement("button");r.type="button",r.innerHTML=`<span class="ic" aria-hidden="true">${e}</span><strong class="lbl-full">${t}</strong><strong class="lbl-short">${s}</strong><small>${n}</small><small class="badge">${ks(i)}</small>`,r.dataset.app=i,r.setAttribute("aria-label",`${t} — ${n}. ${ks(i)}`),r.addEventListener("click",()=>ct(i)),n_.append(r)});var i_=ee("media-doors");Nu.forEach((e)=>{let t=document.createElement("button");t.type="button",t.innerHTML=`<span aria-hidden="true">${e.icon}</span> ${e.label}<small>${e.plain} · ${e.live?"Play here":"Info"}</small>`,t.dataset.app=e.id,t.setAttribute("aria-label",`${e.label} — ${e.plain}`),t.addEventListener("click",()=>ct(e.id)),i_.append(t)});document.querySelectorAll("[data-door]").forEach((e)=>{e.dataset.app=e.dataset.door??"home",e.addEventListener("click",()=>ct(e.dataset.door??"home"))});ee("hero").addEventListener("click",()=>ct("game"));ee("btn-continue").addEventListener("click",()=>ct(g.lastApp));ee("btn-blueprint-dock").addEventListener("click",()=>fn(!0,"blueprint"));var s_=[["א","Alef","#e8edf2"],["ב","Bet","#f5b841"],["ג","Gimel","#d97706"],["ד","Dalet","#cbd5e1"],["ה","He","#14b8a6"],["ו","Vav","#2563eb"],["ז","Zayin","#dc2626"],["ת","Tav \uD83D\uDC51","#7c3aed"]],Jc={Alef:"Alef א — silent letter, number 1, ox / beginning. A living ally.",Bet:"Bet ב — sound b, number 2, house. A living ally.",Gimel:"Gimel ג — sound g, number 3, camel. A living ally.",Dalet:"Dalet ד — sound d, number 4, door. A living ally.",He:"He ה — sound h, number 5, window / behold. A living ally.",Vav:"Vav ו — sound v, number 6, hook / and. A living ally.",Zayin:"Zayin ז — sound z, number 7, sword — verse light, never against letters. A living ally.","Tav \uD83D\uDC51":"Tav ת — sound t, number 400, mark / final gate. A living ally, standalone Gate Card when buying."};s_.forEach(([e,t,n])=>{let i=document.createElement("button");i.type="button",i.className="gem",i.style.setProperty("--gem",n),i.title=`${t} — living ally, tap to learn`,i.setAttribute("aria-label",Jc[t]),i.innerHTML=`<strong lang="he">${e}</strong><small>${t}</small>`,i.addEventListener("click",()=>{let s=t.replace(" \uD83D\uDC51","");if(!g.gemsSeen.includes(s))g.gemsSeen.push(s),qe(),Mi();bi="",window.clearInterval(Gs),ct("learn"),vf.textContent=`${e} ${t} — living ally`,xf.textContent=Jc[t],ge(Jc[t]),$t(),et()}),ee("gems").append(i)});function Ef(){let e=new Date;ee("clock-time").textContent=e.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"}),ee("clock-date").textContent=e.toLocaleDateString([],{weekday:"long",month:"long",day:"numeric",year:"numeric"})}Ef();window.setInterval(Ef,20000);ee("search").addEventListener("input",(e)=>{let t=e.target.value.trim().toLowerCase(),n=t?new Set(bo(t).map((i)=>i.id)):null;if(document.querySelectorAll("#menu button, #tiles button, #media-doors button").forEach((i)=>{i.style.display=!n||n.has(i.dataset.app)?"":"none"}),!t)ge("Pie OS home — tap a tile, or type to search.");if(t){let i=bo(t);ge(i.length?`Found ${i.map((s)=>s.label).join(", ")} — press Enter to open ${i[0].label}.`:`No Pie OS place matches “${t}” — try bible, games, music, settings.`)}});ee("search").addEventListener("keydown",(e)=>{if(e.key!=="Enter")return;let t=e.target,n=bo(t.value);if(t.value="",document.querySelectorAll("#menu button, #tiles button, #media-doors button").forEach((i)=>{i.style.display=""}),t.blur(),n.length)ct(n[0].id)});ee("search").addEventListener("blur",()=>{Uo=!1,Tn()});window.addEventListener("resize",Tn);window.visualViewport?.addEventListener("resize",Tn);ee("search").addEventListener("focus",(e)=>{Uo=!0,Tn();let t=e.target,n=t.closest(".screen");if(n)n.scrollTo({top:Math.max(0,t.offsetTop-70),behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})});try{navigator.getBattery?.().then((t)=>{let n=()=>{let i=document.getElementById("battery");if(i)i.textContent=`\uD83D\uDD0B ${Math.round(t.level*100)}%${t.charging?" ⚡":""}`};n(),t.addEventListener("levelchange",n),t.addEventListener("chargingchange",n)}).catch(()=>{})}catch{}function r_(){return[...document.querySelectorAll("#device button, #device a[href], #device input, #device summary")].filter((e)=>!e.disabled&&e.getClientRects().length>0&&!e.closest("[hidden]")&&!e.closest("[inert]"))}function Vr(e){let t=r_();if(!t.length)return;let n=t.indexOf(document.activeElement);t[(n+e+t.length)%t.length].focus()}var uf=[],Do=0,ff=0,Kc=0;function a_(){let e=[...navigator.getGamepads?.()??[]].find(Boolean);if(!e){window.clearInterval(Do),Do=0;return}let t=document.activeElement?.closest?.("input, textarea, select"),n=e.buttons.map((o)=>o.pressed),i=n.map((o,l)=>o&&!uf[l]);uf=n;let s=ef(i);if(t){if(s==="back")document.activeElement.blur();return}let r=e.axes[0]??0,a=e.axes[1]??0;if(s==="activate")document.activeElement?.click?.();else if(s==="back")if(!ee("customize").hidden)fn(!1);else ct("home");else if(s==="settings")fn(!0);else if(s==="next"||s==="right"||s==="down")Vr(1);else if(s==="prev"||s==="left"||s==="up")Vr(-1);else if(Math.abs(r)>0.7||Math.abs(a)>0.7){let o=Math.abs(r)>=Math.abs(a)?Math.sign(r):Math.sign(a),l=performance.now();if(o!==Kc||l-ff>350)Kc=o,ff=l,Vr(o)}else Kc=0}window.addEventListener("gamepadconnected",(e)=>{if(ch=`\uD83C\uDFAE Controller connected: ${e.gamepad.id.slice(0,48)} — D-pad moves, A opens, B back, LB/RB move, Start Settings.`,$s("\uD83C\uDFAE Controller connected"),!Do)Do=window.setInterval(a_,120)});window.addEventListener("gamepaddisconnected",()=>{ch="Controller disconnected — touch and keyboard still work.",$s("\uD83C\uDFAE Controller disconnected")});document.addEventListener("keydown",(e)=>{let t=e.target;if(t.closest("input, textarea, select"))return;if(e.key==="ArrowDown"||e.key==="ArrowRight"){if(t.tagName==="BUTTON")e.preventDefault(),Vr(1)}if(e.key==="ArrowUp"||e.key==="ArrowLeft"){if(t.tagName==="BUTTON")e.preventDefault(),Vr(-1)}});var je=ee("device"),Xr=ee("closed"),rh=ee("back");function Ji(){let e=!ee("customize").hidden,t=!Xr.hidden||an||e;document.querySelectorAll(".screen, #hinge").forEach((s)=>{s.inert=t});let n=document.getElementById("cart-bay");if(n)n.inert=t;let i=document.getElementById("duo-deck");if(i)i.inert=e;Xr.inert=an||Xr.hidden,rh.inert=!an,rh.setAttribute("aria-hidden",String(!an))}var pt=g.hingeDeg;function qt(e,t=!0){pt=$i(e),g.hingeDeg=pt,qe(),je.dataset.hinge=String(Math.round(pt)),je.dataset.state=Fs(pt);let n=Lu(pt);if(document.documentElement.style.setProperty("--fold",`${n}deg`),!_o(pt))En=!1;ee("hinge-deg").textContent=`${Math.round(pt)}°`;let i=document.getElementById("btn-laptop");if(i)i.setAttribute("aria-pressed",String(_o(pt)));ee("hinge-slider").value=String(pt),document.querySelectorAll("#hinge-presets button").forEach((a)=>a.setAttribute("aria-pressed",String(Number(a.dataset.deg)===pt)));let s=Fs(pt),r=s!=="closed";if(Xr.hidden=r,!r)Ys(!1,!1),ee("customize").hidden=!0,ee("btn-customize").setAttribute("aria-expanded","false");if(Ji(),ee("btn-fold").textContent=r?"Close":"◐ Open",ee("dock-fold").textContent=pt>=70?"● Close":"◐ Open",ee("dock-fold").setAttribute("aria-expanded",String(r)),t&&!r)ee("btn-unfold").focus();if(ee("btn-fold").setAttribute("aria-expanded",String(r)),ph(),t)ge(s==="open"?`Hinge ${Math.round(pt)}° — Pie Duo open, Pie OS on the screens. Rotate it, it stays yours.`:s==="ajar"?`Hinge ${Math.round(pt)}° — ajar, peek inside. Keep opening, Pie OS is waking.`:"Pie Duo closed — translucent shell, Pie OS rests inside. Open any time.")}var Tf=()=>{if(an){ut("↻ Flip back first — gold dock"),ge("Pie Duo is flipped — tap ↻ Flip in the gold dock, then open or close.");return}et([10,30,10]),qt(pt>=70?0:174),ut(pt>=70?`\uD83E\uDD67 Pie Duo open ${Math.round(pt)}°`:"\uD83E\uDD67 Pie Duo closed — tap ◐ Open")};ee("btn-fold").addEventListener("click",Tf);ee("dock-fold").addEventListener("click",Tf);ee("btn-unfold").addEventListener("click",()=>qt(174));var an=!1,pf=0;function Ys(e,t=!0){if(e&&Fs(pt)==="closed"){ge("Pie Duo is closed — open it first, then flip.");return}if(e&&!ee("customize").hidden)ee("customize").hidden=!0,ee("btn-customize").setAttribute("aria-expanded","false");let n=!!document.activeElement?.closest?.(".screen, #back");an=e,je.classList.toggle("flipped",e),je.classList.add("flipping"),je.dataset.flipped=String(e),window.clearTimeout(pf);let i=window.matchMedia("(prefers-reduced-motion: reduce)").matches;rh.hidden=!1,Ji(),Tn(),pf=window.setTimeout(()=>{if(je.classList.remove("flipping"),Ji(),n)if(an)ee("btn-flip-back").focus();else ee("dock-flip").focus()},i||!t?0:660),ee("dock-flip").setAttribute("aria-pressed",String(e)),ee("btn-flip").setAttribute("aria-pressed",String(e));let s=Ds(g.shell);if(ee("back-color").textContent=`${s.name} translucent shell · Pie OS rests on the other side`,Ji(),t)et([10,30,10]),ut(e?"↻ Flipped — clear back, cross emblem":"↻ Screens to you — Pie OS live"),ge(e?`Pie Duo flipped over — ${s.name} translucent back, gold cross emblem. Tap ↻ Flip in the gold dock for the screens.`:"Screens to you — Pie OS live on both screens.")}var hh=()=>Ys(!an);ee("btn-flip").addEventListener("click",hh);ee("dock-flip").addEventListener("click",hh);ee("btn-flip-back").addEventListener("click",()=>Ys(!1));var Ei=0;je.addEventListener("click",(e)=>{if(e.detail>0&&performance.now()<Ei)e.preventDefault(),e.stopPropagation()},!0);var mf=(e)=>e instanceof HTMLElement&&Boolean(e.closest("input, textarea, select")),zn=ee("hinge"),vt=null;zn.addEventListener("pointerdown",(e)=>{if(vt)return;vt={id:e.pointerId,x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY,lastT:performance.now(),velY:0,deg:pt,yaw:g.deviceYaw,moved:0,axis:null};try{zn.setPointerCapture(e.pointerId)}catch{}});zn.addEventListener("pointermove",(e)=>{if(!vt||e.pointerId!==vt.id)return;let t=e.clientX-vt.x,n=e.clientY-vt.y;vt.moved=Math.max(vt.moved,Math.hypot(t,n));let i=performance.now(),s=Math.max(1,i-vt.lastT);if(vt.velY=(e.clientY-vt.lastY)/s,vt.lastX=e.clientX,vt.lastY=e.clientY,vt.lastT=i,!g.gestures.hingeSwipe||vt.moved<=6)return;if(vt.moved<14&&!vt.axis)return;vt.axis??=Math.abs(t)>Math.abs(n)*1.4?"rotate":"fold",Ei=i+400,je.classList.add("gesturing");let r=g.gestureMode==="pro";if(vt.axis==="rotate")Bt(vt.yaw+t*(r?0.34:0.26),g.devicePitch,!1),ut(`⟳ Turning ${Math.round(g.deviceYaw)}°`);else qt(vt.deg-n*(r?1.15:0.9),!1),ut(`\uD83E\uDD67 Hinge ${Math.round(pt)}°`)});var o_=(e)=>{if(e&&vt&&e.pointerId!==vt.id)return;if(je.classList.remove("gesturing"),!vt)return;let t=vt;if(vt=null,t.moved<=6){if(pt<70)qt(174);else ut("✋ Tap ● Close in the gold dock, or drag hinge down"),ge("Pie Duo stays open — tap ● Close in the gold dock at the bottom, or drag the gold hinge down to close, up to open, sideways to rotate.");return}if(!g.gestures.hingeSwipe)return;if(et(),t.axis==="rotate")Bt(g.deviceYaw,g.devicePitch);else qt(Vu(pt,performance.now()-t.lastT>80?0:-t.velY));ut(`\uD83E\uDD67 Hinge ${Math.round(pt)}° · turned ${Math.round(g.deviceYaw)}°`)};zn.addEventListener("pointerup",o_);zn.addEventListener("pointercancel",()=>{vt=null,je.classList.remove("gesturing")});zn.addEventListener("lostpointercapture",()=>{vt=null,je.classList.remove("gesturing")});zn.addEventListener("click",(e)=>{if(e.detail===0)qt(pt>=70?0:174)});zn.addEventListener("keydown",(e)=>{if(e.stopPropagation(),e.key==="ArrowUp")e.preventDefault(),qt(pt+17);if(e.key==="ArrowDown")e.preventDefault(),qt(pt-17);if(e.key==="ArrowLeft")e.preventDefault(),Bt(g.deviceYaw-8,g.devicePitch);if(e.key==="ArrowRight")e.preventDefault(),Bt(g.deviceYaw+8,g.devicePitch)});var un=new Map,Xs=0,ah=0,wn=1,ti=1,Ki=!1,Ws=0,Ti=()=>{document.documentElement.style.setProperty("--device-scale",String(ti*wn)),je.dataset.scale=String(Math.round(wn*100))},Af=()=>{let[e,t]=[...un.values()];Xs=Math.hypot(e.x-t.x,e.y-t.y),ah=Math.atan2(t.y-e.y,t.x-e.x)*180/Math.PI};window.addEventListener("pointerdown",(e)=>{let t=e.target;if(t===zn||t.closest("#closed, #back, #grab-handle, #control-dock"))return;let n=t.closest(".screen, #customize");un.set(e.pointerId,{x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,lastX:e.clientX,lastY:e.clientY,lastT:performance.now(),velX:0,axis:null,scroller:n,form:mf(t)});let[i]=[...un.values()];if(un.size===2&&!t.closest("#customize")&&!mf(t)&&!i.form&&(g.gestures.pinch||g.gestures.twist))Ki=!0,Ws=0,Af(),je.classList.add("gesturing"),Ei=performance.now()+600,ut("\uD83E\uDD0F Pinch bigger/smaller · twist to turn")});window.addEventListener("pointermove",(e)=>{let t=un.get(e.pointerId);if(!t)return;let n=performance.now(),i=Math.max(1,n-t.lastT),s=e.clientX-t.x,r=e.clientY-t.y;if(t.velX=s/i,t.x=e.clientX,t.y=e.clientY,t.lastX=e.clientX,t.lastY=e.clientY,t.lastT=n,Ki&&un.size===2){let[l,c]=[...un.values()],d=Math.hypot(l.x-c.x,l.y-c.y),h=Math.atan2(c.y-l.y,c.x-l.x)*180/Math.PI;if(Xs>0){let f=g.gestureMode==="pro";if(g.gestures.twist){if(Ws+=Ou(ah,h),Math.abs(Ws)>0.3)Bt(g.deviceYaw+Ws*(f?1.6:1.15),g.devicePitch,!1),Ws=0,ut(`⟳ Turning ${Math.round(g.deviceYaw)}°`)}if(g.gestures.pinch&&d>0)wn=Bc(wn,d/Xs),Ti(),ut(`\uD83E\uDD0F Pie Duo ${Math.round(wn*100)}%`)}Xs=d,ah=h,Ei=n+600;return}if(un.size!==1||t.form||!t.scroller)return;let a=t.scroller?.id==="customize",o=t.axis!==null;if(t.axis??=a?Math.hypot(e.clientX-t.startX,e.clientY-t.startY)>=10?"scroll":null:Bu(e.clientX-t.startX,e.clientY-t.startY),!t.axis)return;if(Ei=n+140,t.axis==="scroll"){if(t.scroller)t.scroller.scrollTop-=o?r:e.clientY-t.startY}else if(g.gestures.roomFlick)Zr?.(o?s:e.clientX-t.startX,0,0),ut("\uD83E\uDDED Looking around the space")});var Cf=(e)=>{let t=un.get(e.pointerId);if(un.delete(e.pointerId),Ki&&un.size===2){Af(),Ws=0;return}if(Ki&&un.size<2){if(Ki=!1,Xs=0,je.classList.remove("gesturing"),Ei=performance.now()+400,g.gestures.pinch||g.gestures.twist)et(),ge(`Pinch/twist done — Pie Duo ${Math.round(wn*100)}% size, hinge ${Math.round(pt)}°, rotated ${Math.round(g.deviceYaw)}°. Pie OS live on both screens.`);un.forEach((n)=>{n.startX=n.x,n.startY=n.y,n.axis=null});return}if(t?.axis)Ei=performance.now()+350;if(t?.axis==="room"&&g.gestures.roomFlick&&Zr){let n=performance.now()-t.lastT>80?0:zc(t.velX*16,16,!0);if(n!==0)Zr?.(0,0,n),et(),ge("Room flick — the space glides. Drag again or use Views any time.")}};window.addEventListener("pointerup",Cf);window.addEventListener("pointercancel",Cf);var dh=()=>{un.clear(),Ki=!1,Xs=0,vt=null,je.classList.remove("gesturing")};window.addEventListener("blur",dh);window.addEventListener("pagehide",()=>{dh();try{window.localStorage.setItem(mo,JSON.stringify(g))}catch{}});window.addEventListener("pageshow",dh);function Bt(e,t,n=!0){g.deviceYaw=Pr(e),g.devicePitch=Ir(t),qe(),je.dataset.yaw=String(Math.round(g.deviceYaw)),je.dataset.pitch=String(Math.round(g.devicePitch));let i=document.documentElement.style;if(i.setProperty("--device-yaw",`${g.deviceYaw}deg`),i.setProperty("--device-pitch",`${g.devicePitch}deg`),ee("rotate-deg").textContent=`${Math.round(g.deviceYaw)}°`,ee("tilt-deg").textContent=`${Math.round(g.devicePitch)}°`,ee("rotate-slider").value=String(g.deviceYaw),ee("tilt-slider").value=String(g.devicePitch),document.querySelectorAll("#rotate-presets button").forEach((s)=>s.setAttribute("aria-pressed",String(Number(s.dataset.yaw)===g.deviceYaw&&Number(s.dataset.pitch)===g.devicePitch))),n)ge(g.deviceYaw===0&&g.devicePitch===0?"Pie Duo front — both screens to you, Pie OS live.":`Pie Duo rotated ${Math.round(g.deviceYaw)}°, tilt ${Math.round(g.devicePitch)}° — pick it up, OS stays on its screens.`)}function l_(){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){Bt(0,0),ge("Fun spin rests under Reduced Motion — Pie Duo front, calm.");return}je.classList.add("spinning"),document.documentElement.style.setProperty("--device-yaw",`${g.deviceYaw+360}deg`),et([10,40,10,40,18]),$t(),ko(),ge("⟳ Fun spin — Pie Duo turns in your hands and lands back with Pie OS live."),window.setTimeout(()=>{je.classList.remove("spinning"),Bt(g.deviceYaw,g.devicePitch,!1)},1150)}var Jr=()=>{let t=[-24,0,24].find((n)=>n>g.deviceYaw+1)??-24;et(),Bt(t,g.devicePitch),ut(`⟳ Turning ${Math.round(g.deviceYaw)}° — hold ✋ Drag to turn your way`)};ee("btn-rotate").addEventListener("click",Jr);ee("dock-rotate").addEventListener("click",Jr);{let e=ee("grab-handle"),t=null;e.addEventListener("pointerdown",(i)=>{if(t)return;t={id:i.pointerId,x:i.clientX,y:i.clientY,yaw:g.deviceYaw,pitch:g.devicePitch,moved:0};try{e.setPointerCapture(i.pointerId)}catch{}ut("✋ Move your finger — Pie Duo turns")}),e.addEventListener("pointermove",(i)=>{if(!t||i.pointerId!==t.id)return;let s=i.clientX-t.x,r=i.clientY-t.y;if(t.moved=Math.max(t.moved,Math.hypot(s,r)),t.moved<=5)return;if(!g.gestures.hingeSwipe){ut("Drag is off — Customize → Gesture options");return}Ei=performance.now()+300,je.classList.add("gesturing");let a=zu(t.yaw,t.pitch,s,r);Bt(a.yaw,a.pitch,!1),ut(`✋ Turning ${Math.round(g.deviceYaw)}° · tilt ${Math.round(g.devicePitch)}°`)});let n=(i)=>{if(i&&t&&i.pointerId!==t.id)return;if(je.classList.remove("gesturing"),!t)return;let s=t.moved;if(t=null,s<=5)et(),Jr(),ut(`⟳ Turning ${Math.round(g.deviceYaw)}° — hold and drag to turn your way`);else et(),Bt(g.deviceYaw,g.devicePitch)};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",()=>{t=null,je.classList.remove("gesturing")}),e.addEventListener("lostpointercapture",()=>{t=null,je.classList.remove("gesturing")}),je.addEventListener("contextmenu",(i)=>i.preventDefault()),zn.addEventListener("contextmenu",(i)=>i.preventDefault()),e.addEventListener("click",(i)=>{if(i.detail===0)et(),Jr()})}ee("btn-open").addEventListener("click",()=>{et([10,30,10]),qt(174),fn(!1)});ee("btn-close").addEventListener("click",()=>{et([10,30,10]),qt(0)});ee("btn-spin").addEventListener("click",l_);function Rf(){if(an)Ys(!1,!1);if(ee("customize").hidden=!0,ee("btn-customize").setAttribute("aria-expanded","false"),g.screenSize!=="wide")ea("wide",!1);En=!0,qt(105,!1),En=!0,Bt(0,-9,!1),ti=1,Ti(),Tn(),Ji(),et([10,30,10]),$t(),ut("\uD83D\uDCBB Laptop mode — wide screens on the deck"),ge("Laptop mode — hinge 105°, wide Pie OS screens tilted up on the Pie Duo deck. Both screens live. Home or Flat returns.")}ee("btn-laptop").addEventListener("click",Rf);ee("rotate-hint").addEventListener("click",()=>{Sf=!0,Tn()});var Pf=(e)=>{wn=Bc(wn,e),Ti(),et(),ut(`\uD83E\uDD0F Pie Duo ${Math.round(wn*100)}%`),ge(`Pie Duo ${Math.round(wn*100)}% size — pinch does this too, buttons always work.`)};ee("btn-zoom-in").addEventListener("click",()=>Pf(1.14));ee("btn-zoom-out").addEventListener("click",()=>Pf(0.88));Hu.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=e.label,t.dataset.yaw=String(e.yaw),t.dataset.pitch=String(e.pitch),t.setAttribute("aria-label",`${e.label} — rotate ${e.yaw} degrees, tilt ${e.pitch} degrees`),t.addEventListener("click",()=>{et(),Bt(e.yaw,e.pitch)}),ee("rotate-presets").append(t)});ee("rotate-slider").addEventListener("input",(e)=>{je.classList.add("gesturing"),Bt(Number(e.target.value),g.devicePitch,!1)});ee("rotate-slider").addEventListener("change",()=>je.classList.remove("gesturing"));ee("tilt-slider").addEventListener("input",(e)=>{je.classList.add("gesturing"),Bt(g.deviceYaw,Number(e.target.value),!1)});ee("tilt-slider").addEventListener("change",()=>je.classList.remove("gesturing"));function c_(e,t=!0){let n=Rr(e);if(g.gestureMode=n.id,g.gestures=Ar(null,n.id),qe(),Fo(),t)ge(`${n.name} gestures — ${n.plain}. Screen taps always belong to Pie OS.`)}function Fo(){document.querySelectorAll("#gesture-modes button").forEach((i)=>i.setAttribute("aria-pressed",String(i.dataset.mode===g.gestureMode))),document.querySelectorAll("#gesture-toggles button").forEach((i)=>i.setAttribute("aria-pressed",String(g.gestures[i.dataset.gesture]))),document.querySelectorAll("[data-guide-gesture]").forEach((i)=>{let s=Nr.find((o)=>o.id===i.dataset.guideGesture);if(!s)return;let r=g.gestures[s.id],a=i.querySelector(".guide-state");if(a)a.textContent=r?"On":"Off";i.classList.toggle("guide-off",!r)}),document.querySelectorAll("[data-guide-mode]").forEach((i)=>{let s=Ps.find((o)=>o.id===i.dataset.guideMode);if(!s)return;let r=g.gestureMode===s.id,a=i.querySelector(".guide-state");if(a)a.textContent=r?"Your hands now":"";i.classList.toggle("guide-current",r)});let e=document.querySelector("[data-guide-custom]");if(e){let i=g.gestureMode==="custom",s=e.querySelector(".guide-state");if(s)s.textContent=i?"Your hands now":"";e.classList.toggle("guide-current",i)}let t=g.gestures,n=["Tap to use"];if(t.pinch)n.push("pinch anywhere bigger/smaller");if(t.twist)n.push("twist to rotate");if(t.hingeSwipe)n.push("hold gold ✋ handle to turn");if(t.roomFlick)n.push("flick sideways for the room");if(t.tapCart3d)n.push("tap a 3D cartridge (Look at desk)");if(n.length===1)n.push("buttons do every move");ee("gesture-hint").textContent=`${n.join(" · ")}. Guide + switches: Customize.`}function h_(){let e=ee("gesture-guide-body"),t=(l,c,d)=>{let h=document.createElement(l);if(h.textContent=c,d)h.className=d;return e.append(h),h};t("p",Ns.motto,"guide-motto"),t("p",Ns.intro,"guide-intro"),t("h3",Ns.gesturesTitle,"guide-h");let n=document.createElement("ul");n.className="guide-list",e.append(n),Nr.forEach((l)=>{let c=document.createElement("li");c.dataset.guideGesture=l.id;let d=document.createElement("strong");d.textContent=l.name;let h=document.createElement("span");h.textContent=` — ${l.plain}`;let f=document.createElement("span");f.className="guide-state",c.append(d,h,f),n.append(c)}),t("h3",Ns.modesTitle,"guide-h");let i=document.createElement("ul");i.className="guide-list",e.append(i),Ps.forEach((l)=>{let c=document.createElement("li");c.dataset.guideMode=l.id;let d=document.createElement("strong");d.textContent=l.name;let h=document.createElement("span");h.textContent=` — ${l.plain}`;let f=document.createElement("span");f.className="guide-state",c.append(d,h,f),i.append(c)});let s=document.createElement("li");s.dataset.guideCustom="true";let r=document.createElement("strong");r.textContent="Custom";let a=document.createElement("span");a.textContent=" — your own mix from the switches below.";let o=document.createElement("span");o.className="guide-state",s.append(r,a,o),i.append(s),t("p",Ns.closing,"guide-closing")}h_();Ps.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=e.name,t.dataset.mode=e.id,t.title=e.plain,t.setAttribute("aria-label",`${e.name} gesture mode — ${e.plain}`),t.addEventListener("click",()=>{et(),c_(e.id),fn(!1),ut("✋ Try it now — hold the gold handle and move")}),ee("gesture-modes").append(t)});Nr.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=e.name,t.dataset.gesture=e.id,t.title=e.plain,t.setAttribute("aria-label",`${e.name} — ${e.plain}`),t.addEventListener("click",()=>{g.gestures[e.id]=!g.gestures[e.id],g.gestureMode="custom",qe(),Fo(),et(),ge(`${e.name} ${g.gestures[e.id]?"on":"off"} — ${e.plain}. Close Customize to try it.`)}),ee("gesture-toggles").append(t)});document.addEventListener("keydown",(e)=>{let t=e.target;if(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||e.metaKey||e.ctrlKey||e.altKey)return;if(e.key.toLowerCase()==="o")qt(pt>=70?0:174);else if(e.key.toLowerCase()==="r")Jr();else if(e.key.toLowerCase()==="f")hh();else if(e.key==="ArrowLeft"&&t===document.body)Bt(g.deviceYaw-8,g.devicePitch);else if(e.key==="ArrowRight"&&t===document.body)Bt(g.deviceYaw+8,g.devicePitch)});function gf(){wi(!1),No(),bi="",window.clearInterval(Gs),zs=[],Po="",qi=!1,sh.clear(),ih=[0,0],ti=1,wn=1,Ti(),jn=null,qe(),ei(),Kr(),Fo(),Bt(g.deviceYaw,g.devicePitch,!1),qt(g.hingeDeg,!1),Tn(),Ji();let e=tn(g.cartLoaded);$r?.(e),qr?.(e),Yr?.(e),uh(g.glass),fh(g.shell),jr("north",g.wallNorth,!1),jr("entry",g.wallEntry,!1),ni(g.zenCalm,!1),Zs(),ea(g.screenSize,!1),mh(g.idleStyle,!1),Ys(!1,!1)}function ko(){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=je.getBoundingClientRect();for(let t=0;t<10;t++){let n=document.createElement("span");n.className="sparkle",n.textContent=t%3?"✦":"✝",n.style.left=`${e.left+e.width*(0.2+t%5*0.15)}px`,n.style.top=`${e.top+e.height*0.72}px`,n.style.color=tn(g.cartLoaded)?.color??"#ffe9a8",document.body.append(n),window.setTimeout(()=>n.remove(),950)}}function Kr(){let e=tn(g.cartLoaded),t=ee("cart-slot");if(t.classList.toggle("loaded",Boolean(e)),e)t.style.setProperty("--cart",e.color);else t.style.removeProperty("--cart");t.innerHTML=e?`<span class="slot-cart" lang="he">${e.letter}</span><span><strong>${e.icon} ${e.name} — inside Pie Duo</strong><small>${e.integration}</small></span>`:'<span class="slot-cart">\uD83D\uDC8E</span><span><strong>Cartridge bay empty</strong><small>Tap a clear cartridge below — it slides inside the Pie Duo, nothing lost.</small></span>',document.querySelectorAll("#cart-shelf button").forEach((s)=>s.setAttribute("aria-pressed",String(s.dataset.cart===g.cartLoaded))),ee("cart-drawer").textContent=g.cartAdded.length?`✝ Cartridges placed inside: ${g.cartAdded.map((s)=>tn(s)?.name).filter(Boolean).join(" · ")}`:"✝ Cartridges placed inside: load one and its app joins here — progress always kept.",ee("cart-stamps").textContent=`\uD83C\uDFC6 Stamps ${g.cartStamps.length}/${Us.stampsTotal} — ${Us.plain}`,ee("btn-cart-open").disabled=!e,ee("btn-cart-unload").disabled=!e;let n=document.getElementById("cart-bay"),i=document.getElementById("bay-cart");if(n&&i){if(n.dataset.phase=e?"inside":"empty",n.setAttribute("aria-label",Wu(g.cartLoaded)),i.hidden=!e,e)i.style.setProperty("--cart",e.color),i.innerHTML=`<span lang="he">${e.letter}</span> ${e.icon}`;let s=document.getElementById("bay-label");if(s)s.textContent=e?`${e.icon} ${e.name} inside Pie Duo — tap bay to open`:"\uD83D\uDC8E Cartridge bay — place a cartridge inside Pie Duo"}je.dataset.cart=g.cartLoaded??""}var qs=0,Io=0;function Zi(e,t=!0){if(t&&performance.now()<qs){ge("Cartridge sliding inside — one moment, nothing lost.");return}let n=Hc(g.cartLoaded,e),i=tn(e);if(!i||n==="refuse"){ge("That cartridge is not in this space yet — nothing loaded, nothing lost.");return}if(n==="already"){if(t)Oo();else{let r=tn(e);$r?.(r),qr?.(r),Yr?.(r),Kr()}return}if(g.cartLoaded==="music"&&i.id!=="music")No();if(g.cartLoaded=i.id,!g.cartAdded.includes(i.id))g.cartAdded.push(i.id);let s=!g.cartStamps.includes(i.id);if(s)g.cartStamps.push(i.id);if(qe(),Kr(),$r?.(i),qr?.(i),Yr?.(i),ei(),Mi(),t){qs=performance.now()+(n==="swap"?640:400);let r=document.getElementById("cart-bay"),a=Gu(n==="swap"?"swap":null,i.id);if(r&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){let o=++Io;r.dataset.phase=a[0]??"inserting",window.setTimeout(()=>{if(o===Io)r.dataset.phase="inserting"},n==="swap"?260:0),window.setTimeout(()=>{if(o===Io)r.dataset.phase="inside"},n==="swap"?620:380)}if(et([14,35,14,35,22]),$t(),ko(),ge(`${n==="swap"?"Swapped":"Loaded"} ${i.icon} ${i.name} ${i.letter} — ${i.integration}.${s?` Stamp ${g.cartStamps.length}/${Us.stampsTotal}!`:""} Tap the bay or Open cartridge.`),ut(`\uD83D\uDC8E ${i.name} inside Pie Duo`),["home","cartridges","library","books","store"].includes(dn))ft(dn)}}function If(){if(performance.now()<qs){ge("Cartridge sliding — one moment, nothing lost.");return}Io++;let e=tn(g.cartLoaded);if(!e)return;if(e.id==="music")No();let t=document.getElementById("cart-bay");if(t&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches)t.dataset.phase="ejecting";if(g.cartLoaded=null,qe(),window.setTimeout(Kr,t&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches?300:0),$r?.(null),qr?.(null),Yr?.(null),et([18,30,10]),ei(),ge(`Ejected ${e.name} — back on the shelf, stamp kept. Nothing lost.`),dn===e.door)ct("home");else if(["cartridges","library"].includes(dn))ft(dn)}function Oo(){let e=tn(g.cartLoaded);if(!e){ge("Cartridge bay empty — tap a clear cartridge to place it inside Pie Duo first.");return}if(et(),$t(),ko(),e.id==="book")rn("home");else if(e.id==="zen")ni(!0,!1),rn("zen");else if(e.place==="cinema")rn("cinema");else if(e.place==="office")rn("office");else if(e.place==="walls")rn("walls");else if(e.place==="desk")rn("desk");ct(e.door),ge(`▶ ${e.name} open — ${e.integration}.`)}xi.forEach((e)=>{let t=document.createElement("button");t.type="button",t.dataset.cart=e.id,t.style.setProperty("--cart",e.color),t.setAttribute("aria-label",`Place ${e.name} cartridge inside Pie Duo — ${e.plain}`),t.title=`${e.name} — ${e.plain}`,t.innerHTML=`<span class="cart-letter" lang="he">${e.letter}</span><small>${e.icon} ${e.name.replace(" Pie","")}</small>`,t.addEventListener("click",()=>Zi(e.id)),ee("cart-shelf").append(t)});document.getElementById("cart-bay")?.addEventListener("click",()=>{if(performance.now()<qs){ge("Cartridge sliding inside — one moment.");return}if(g.cartLoaded)Oo();else ct("cartridges"),ge("Cartridge bay empty — tap a clear cartridge on the shelf and it slides inside Pie Duo.")});var Qc=["home","desk","office","cinema","zen"];document.getElementById("dock-space")?.addEventListener("click",()=>{let e=Qc[(Qc.indexOf(hn)+1)%Qc.length];rn(e),ut(e==="home"?"\uD83E\uDD67 Fill your screen":`\uD83C\uDF0D Space peek — ${e}`)});ee("btn-cart-open").addEventListener("click",Oo);ee("btn-cart-unload").addEventListener("click",If);var Qr=ee("customize"),fn=(e,t)=>{if(e&&(an||Fs(pt)==="closed")){ut(an?"↻ Flip back first — gold dock":"◐ Open Pie Duo first — gold dock"),ge(an?"Pie Duo is flipped — tap ↻ Flip in the gold dock, then Customize.":"Pie Duo is closed — tap ◐ Open in the gold dock, then Customize.");return}if(Qr.hidden=!e,e)En=!1,ti=1,wn=1,Ti(),Bt(0,0,!1);if(Ji(),Tn(),ee("btn-customize").setAttribute("aria-expanded",String(e)),e){let n=t?document.getElementById(t):null;if(n)Qr.scrollTo({top:Math.max(0,n.offsetTop-64)});ee("btn-customize-close").focus()}else if(document.activeElement?.closest?.("#customize"))ee("btn-customize").focus()};document.addEventListener("keydown",(e)=>{if(e.key==="Escape"&&!Qr.hidden)fn(!1)});ee("btn-customize").addEventListener("click",()=>fn(Qr.hidden));ee("btn-ar-customize").addEventListener("click",()=>{fn(!1),ct("ar")});document.getElementById("ar-stop")?.addEventListener("click",()=>wi());ee("btn-customize-close").addEventListener("click",()=>fn(!1));var hn="home",Si=0,Gr=0,d_={screen:0,desk:0,office:0.52,cinema:-0.52,walls:Math.PI,zen:0,home:0};function rn(e){if(hn=e,e==="zen"){if(jn===null)jn=g.zenCalm;ni(!0,!1)}else if(jn!==null&&e==="home"){let s=jn;if(jn=null,g.zenCalm!==s)ni(s,!1)}let t=d_[e]-Si;while(t>Math.PI)t-=Math.PI*2;while(t<-Math.PI)t+=Math.PI*2;Gr=Si+t;let n=je.dataset.layout==="wide",i=je.dataset.layout==="fill";if(ti=e==="screen"||e==="home"?1:i?e==="office"||e==="cinema"?0.72:0.62:n?e==="office"||e==="cinema"?0.92:0.88:e==="desk"||e==="walls"||e==="zen"?0.68:e==="office"||e==="cinema"?0.8:1,Ti(),document.querySelectorAll("#views button").forEach((s)=>s.setAttribute("aria-pressed",String(s.dataset.view===e))),ge(e==="screen"?"Look at screen — both Pie OS screens, gold hinge crease.":e==="desk"?"Look at desk — office one side, giant cinema the other, Pie Duo centre.":e==="office"?"Office side — desk, monitor, lamp, books, plant, skyline window.":e==="cinema"?"Cinema side — IMAX-type giant Pie Cinema Wall (original, not IMAX), curtains, seats, projector beam.":e==="walls"?"Other walls — entry wall behind you, your choice. North wall is behind Pie Duo at Home view.":e==="zen"?"\uD83C\uDF3F Zen Calm — quiet garden around Pie Duo. Bamboo, lanterns, still pond. Be a light. Be saved.":"Home view — screens to you, Pie OS live, office left and cinema right."),e!=="zen")et(),$t()}Uu.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=e.label,t.dataset.view=e.id,t.title=e.plain,t.setAttribute("aria-pressed",String(e.id==="home")),t.addEventListener("click",()=>{rn(e.id),fn(!1)}),ee("views").append(t)});function jr(e,t,n=!0){let i=Oc(t);if(e==="north")g.wallNorth=i.id,jc?.(i.id);else g.wallEntry=i.id,eh?.(i.id);if(qe(),document.querySelectorAll(`#wall-${e} button`).forEach((s)=>s.setAttribute("aria-pressed",String(s.dataset.wall===i.id))),n)ge((e==="north"?jc:eh)?`${e==="north"?"North wall":"Entry wall"}: ${i.name} — ${i.plain}. Office and cinema sides stay.`:`${i.name} chosen — 3D room paused on this device, Pie OS on the screens still works.`)}["north","entry"].forEach((e)=>{Rs.forEach((t)=>{let n=document.createElement("button");n.type="button",n.textContent=t.name,n.dataset.wall=t.id,n.title=t.plain,n.setAttribute("aria-label",`${e==="north"?"North wall":"Entry wall"} — ${t.name}: ${t.plain}`),n.addEventListener("click",()=>{et(),jr(e,t.id),$t()}),ee(`wall-${e}`).append(n)})});Du.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=`${e.label} ${e.deg}°`,t.dataset.deg=String(e.deg),t.setAttribute("aria-label",`Hinge ${e.label} ${e.deg} degrees`),t.addEventListener("click",()=>{if(e.id==="laptop")Rf();else et(),qt(e.deg)}),ee("hinge-presets").append(t)});ee("hinge-slider").addEventListener("input",(e)=>{je.classList.add("gesturing"),qt(Number(e.target.value),!1),ut(`\uD83E\uDD67 Hinge ${Math.round(pt)}°`)});ee("hinge-slider").addEventListener("change",()=>je.classList.remove("gesturing"));function uh(e){let t=kc(e);g.glass=t.id,qe();let n=document.documentElement.style;n.setProperty("--glass-bg",t.glassBg),n.setProperty("--glass-border",t.glassBorder),n.setProperty("--accent",t.accent),n.setProperty("--glow",t.glow),document.querySelectorAll("#glass-themes button").forEach((i)=>i.setAttribute("aria-pressed",String(i.dataset.glass===t.id))),oh?.(),ge(`${t.name} glass — ${t.plain}. Shell colour stays yours.`)}lo.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=e.name,t.dataset.glass=e.id,t.title=e.plain,t.addEventListener("click",()=>{et(),uh(e.id)}),ee("glass-themes").append(t)});function fh(e){let t=Ds(e);if(g.shell=t.id,qe(),document.documentElement.style.setProperty("--shell",t.hex),document.documentElement.style.setProperty("--shell-glow",t.hex),ee("shell-name").textContent=`${t.name} — clear translucent shell, gold trim. Idle glow follows this colour.`,an)ee("back-color").textContent=`${t.name} translucent shell · Pie OS rests on the other side`;if(Vs)Vs.color.set(t.hex),Vs.opacity=t.opacity;document.querySelectorAll("#shell-colors button").forEach((n)=>n.setAttribute("aria-pressed",String(n.dataset.shell===t.id))),oh?.(),ge(`${t.name} — clear translucent shell frame and cartridges with gold trim.`)}co.forEach((e)=>{let t=document.createElement("button");t.type="button",t.className="swatch",t.dataset.shell=e.id,t.title=e.name,t.setAttribute("aria-label",`${e.name} translucent shell`),t.style.setProperty("--sw",e.hex),t.addEventListener("click",()=>{et(),fh(e.id)}),ee("shell-colors").append(t)});function ea(e,t=!0){let n=Ur(e);if(g.screenSize=n.id,qe(),je.dataset.screenSize=n.id,document.querySelectorAll("#screen-sizes button").forEach((i)=>i.setAttribute("aria-pressed",String(i.dataset.size===n.id))),Tn(),ph(),t)et(),ut(`\uD83E\uDD67 Screens ${n.name}`),ge(`Pie Duo screens ${n.name} — ${n.plain}.${n.id==="wide"&&dn!=="home"?" Home shows the wide band.":""}`)}uo.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=`\uD83E\uDD67 ${e.name}`,t.dataset.size=e.id,t.title=e.plain,t.setAttribute("aria-label",`Screen size ${e.name} — ${e.plain}`),t.addEventListener("click",()=>ea(e.id)),ee("screen-sizes").append(t)});function ph(){let e=$u(pt,g.screenSize);document.querySelectorAll("#orientations button").forEach((t)=>t.setAttribute("aria-pressed",String(t.dataset.orientation===e)))}function u_(e){let t=vo.find((n)=>n.id===e)??vo[0];if(an)Ys(!1,!1);En=t.id==="laptop",ea(t.screenSize,!1),qt(t.hingeDeg,!1),En=t.id==="laptop",Bt(g.deviceYaw,t.pitch,!1),ti=1,Ti(),Tn(),ph(),fn(!1),et([10,30,10]),$t(),ut(`\uD83E\uDD67 ${t.name} orientation`),ge(`${t.name} orientation — ${t.plain}. Both Pie OS screens live, one unity.`)}vo.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=`\uD83E\uDDED ${e.name}`,t.dataset.orientation=e.id,t.title=e.plain,t.setAttribute("aria-label",`Orientation ${e.name} — ${e.plain}`),t.addEventListener("click",()=>u_(e.id)),ee("orientations").append(t)});function mh(e,t=!0){let n=xo(e);if(g.idleStyle=n.id,qe(),je.dataset.idle=n.id,document.querySelectorAll("#idle-styles button").forEach((i)=>i.setAttribute("aria-pressed",String(i.dataset.idle===n.id))),Nf(),t)et(),ge(`Idle ${n.name} — ${n.plain}. Still under Reduced Motion.`)}fo.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=e.id==="float"?"\uD83D\uDD4A️ Float":e.id==="glow"?"✨ Glow":"⏸ Still",t.dataset.idle=e.id,t.title=e.plain,t.setAttribute("aria-label",`Idle style ${e.name} — ${e.plain}`),t.addEventListener("click",()=>mh(e.id)),ee("idle-styles").append(t)});var Lf=performance.now(),Df=0,yf=0,_f="";function Nf(){Lf=performance.now()}["pointerdown","keydown","wheel","touchstart"].forEach((e)=>window.addEventListener(e,Nf,{passive:!0}));function Uf(e){if(Df=requestAnimationFrame(Uf),e-yf<50)return;yf=e;let t=window.matchMedia("(prefers-reduced-motion: reduce)").matches,n=document.hidden||!Qr.hidden||!Xr.hidden||an||En||je.classList.contains("gesturing")||je.classList.contains("spinning")||e-Lf<2600,i=n?Gc(0,"still",!0):Gc(e,g.idleStyle,t),s=g.screenSize==="fill"&&!En?{...i,y:0,yaw:0,pitch:0}:i,r=`${s.y}|${s.yaw}|${s.pitch}|${Math.round(s.glow*100)}`;if(r===_f)return;_f=r,je.classList.toggle("idle-on",!n&&g.idleStyle!=="still"&&!t);let a=document.documentElement.style;a.setProperty("--idle-y",`${s.y}px`),a.setProperty("--idle-yaw",`${s.yaw}deg`),a.setProperty("--idle-pitch",`${s.pitch}deg`),a.setProperty("--idle-glow",String(Math.round(s.glow*100)/100))}Df=requestAnimationFrame(Uf);function ni(e,t=!0){if(g.zenCalm=e,qe(),document.body.classList.toggle("zen-calm",e),ee("opt-zen").setAttribute("aria-pressed",String(e)),th?.(e),!e&&hn==="zen")rn("home");if(t)ge(e?th?`\uD83C\uDF3F ${go.name} on — ${go.plain}`:"\uD83C\uDF3F Zen Calm on — screens softened; 3D garden paused on this device.":"Zen Calm off — office and cinema light back.")}function Zs(){document.body.classList.toggle("no-labels",!g.labels),ee("opt-labels").setAttribute("aria-pressed",String(g.labels)),ee("opt-sound").setAttribute("aria-pressed",String(g.sound)),ee("opt-starfield").setAttribute("aria-pressed",String(g.starfield)),ee("starfield").style.display=g.starfield?"":"none",document.documentElement.style.fontSize=`${g.textSize}%`;let e=document.getElementById("opt-text");if(e)e.textContent=`Aa Text ${g.textSize}%`;qe()}ee("opt-labels").addEventListener("click",()=>{g.labels=!g.labels,Zs(),ge(g.labels?"Labels on — plain words everywhere.":"Labels off — clean screens.")});ee("opt-sound").addEventListener("click",()=>{g.sound=!g.sound,Zs(),$t(),ge(g.sound?"Sound on — gentle chimes.":"Sound off.")});ee("opt-starfield").addEventListener("click",()=>{g.starfield=!g.starfield,Zs(),bf?.(g.starfield),ge(g.starfield?"Starfield on — Gemini glass sky.":"Starfield off.")});ee("opt-text").addEventListener("click",()=>{if(g.textSize=g.textSize>=125?100:g.textSize+12,![100,112,125].includes(g.textSize))g.textSize=125;Zs(),ee("opt-text").textContent=`Aa Text ${g.textSize}%`,ge(`Text size ${g.textSize}% — bigger words, same Pie Duo.`)});ee("opt-zen").addEventListener("click",()=>{let e=!g.zenCalm;if(ni(e),e)rn("zen")});function f_(e){if(e==="side")return`<svg viewBox="0 0 320 180" role="img" aria-label="Side blueprint — hinge fold"><path d="M60 150 L160 60 L260 150" fill="none" stroke="${"var(--glow)"}" stroke-width="10" stroke-linecap="round"/><circle cx="160" cy="60" r="12" fill="${"var(--accent)"}"/><path d="M30 160 H290" stroke="${"var(--accent)"}" stroke-width="3" stroke-dasharray="8 6"/><text x="160" y="40" fill="#fff" text-anchor="middle" font-size="13">gold hinge 0–180°</text></svg>`;if(e==="top")return`<svg viewBox="0 0 320 180" role="img" aria-label="Top blueprint — cartridge slot"><rect x="40" y="45" width="240" height="90" rx="24" fill="none" stroke="${"var(--glow)"}" stroke-width="5"/><rect x="150" y="45" width="20" height="90" fill="${"var(--accent)"}"/><rect x="205" y="70" width="52" height="14" rx="7" fill="none" stroke="${"var(--accent)"}" stroke-width="4"/><text x="160" y="160" fill="#fff" text-anchor="middle" font-size="13">cartridge slot · gold spine</text></svg>`;return`<svg viewBox="0 0 320 180" role="img" aria-label="Front blueprint — two wide screens on deck"><rect x="18" y="42" width="136" height="104" rx="16" fill="none" stroke="${"var(--glow)"}" stroke-width="5"/><rect x="166" y="42" width="136" height="104" rx="16" fill="none" stroke="${"var(--glow)"}" stroke-width="5"/><rect x="154" y="42" width="12" height="104" fill="${"var(--accent)"}"/><rect x="28" y="150" width="264" height="14" rx="7" fill="${"var(--accent)"}"/><text x="160" y="100" fill="${"var(--accent)"}" text-anchor="middle" font-size="26">✝</text><text x="160" y="178" fill="#fff" text-anchor="middle" font-size="13">two wide screens · deck · Pie OS live</text></svg>`}function Ff(e){let t=Fu(e);ee("blueprint").innerHTML=`${f_(t.id)}<figcaption>${t.label} — ${t.plain}</figcaption>`,document.querySelectorAll("#blueprint-btns button").forEach((n)=>n.setAttribute("aria-pressed",String(n.dataset.bp===t.id)))}ho.forEach((e)=>{let t=document.createElement("button");t.type="button",t.textContent=e.label,t.dataset.bp=e.id,t.title=e.plain,t.addEventListener("click",()=>Ff(e.id)),ee("blueprint-btns").append(t)});ee("credit").textContent=ku.credit;try{let e=ee("starfield"),t=e.getContext("2d");if(t){let n=()=>{e.width=window.innerWidth,e.height=window.innerHeight,t.clearRect(0,0,e.width,e.height);for(let i=0;i<220;i++)t.fillStyle=`rgba(255,255,255,${0.25+i%5*0.14})`,t.beginPath(),t.arc(i*137%e.width,i*89%e.height,i%7===0?1.8:1,0,Math.PI*2),t.fill()};n(),window.addEventListener("resize",n)}}catch{}function Ao(e,t,n){let i=document.createElement("canvas");i.width=e,i.height=t,n(i.getContext("2d"));let s=new yi(i);return s.colorSpace=fi,s.anisotropy=8,s}try{let P=function(x,L){let Y=Oc(L);if(x.fillStyle=Y.bg,x.fillRect(0,0,1024,512),x.fillStyle=Y.panel,x.fillRect(36,36,952,440),x.strokeStyle=Y.accent,x.lineWidth=6,x.strokeRect(36,36,952,440),x.textAlign="center",Y.pattern==="shelves"){let j=["#38bdf8","#f2c94c","#a9744f","#14b8a6","#ef4444","#a855f7","#e8f4ff"];for(let de=0;de<3;de++){let Te=120+de*130;for(let Ge=0;Ge<34;Ge++)x.fillStyle=j[(Ge+de)%j.length],x.globalAlpha=0.82,x.fillRect(80+Ge*26,Te-78-Ge%3*8,18,78+Ge%3*8),x.globalAlpha=1;x.fillStyle="#f2c94c",x.fillRect(64,Te,896,10)}x.fillStyle="#ffe9a8",x.font="900 44px system-ui,sans-serif",x.fillText("✝ Library",512,84)}else if(Y.pattern==="frames")[["\uD83C\uDFF0","The Journey"],["✝","Be a light"],["\uD83C\uDF0D","Universe"],["א","Alef to Tav"]].forEach(([j,de],Te)=>{let Ge=110+Te*215;x.strokeStyle="#f2c94c",x.lineWidth=8,x.strokeRect(Ge,110,180,240),x.fillStyle="#0a1c3f",x.fillRect(Ge+10,120,160,220),x.font="84px system-ui,sans-serif",x.fillText(j,Ge+90,240),x.fillStyle="#fff",x.font="800 26px system-ui,sans-serif",x.fillText(de,Ge+90,315)}),x.fillStyle="#ffe9a8",x.font="900 44px system-ui,sans-serif",x.fillText("Gallery",512,84);else if(Y.pattern==="letters"){let j="אבגדהוזחטיכלמנסעפצקרשת".split("");x.font="900 62px system-ui,sans-serif",j.forEach((de,Te)=>{x.fillStyle=Te===21?"#f2c94c":"#ecfdf5",x.fillText(de,130+Te%11*78,190+Math.floor(Te/11)*130)}),x.fillStyle="#a7f3d0",x.font="900 44px system-ui,sans-serif",x.fillText("Cohen Academy — letters are allies",512,96),x.font="800 30px system-ui,sans-serif",x.fillText("Learn · Play · Collect · Interact",512,440)}else if(Y.pattern==="shelf-cards"){let j=["#38bdf8","#f472b6","#2dd4bf","#fbbf24","#a855f7","#ef4444"];for(let de=0;de<2;de++){let Te=250+de*170;for(let Ge=0;Ge<6;Ge++){let wt=110+Ge*140;x.strokeStyle=j[Ge],x.lineWidth=6,x.strokeRect(wt,Te-130,96,130),x.fillStyle="rgba(232,244,255,.28)",x.fillRect(wt,Te-130,96,130),x.fillStyle="#f2c94c",x.font="900 54px system-ui,sans-serif",x.fillText("אבגדהו"[Ge],wt+48,Te-48)}x.fillStyle="#f2c94c",x.fillRect(80,Te+8,864,10)}x.fillStyle="#ffe9a8",x.font="900 44px system-ui,sans-serif",x.fillText("Storehouse — enquiries only",512,92)}else if(Y.pattern==="window"){let j=x.createLinearGradient(0,60,0,460);j.addColorStop(0,"#bae6fd"),j.addColorStop(0.55,"#fef3c7"),j.addColorStop(1,"#86efac"),x.fillStyle=j,x.fillRect(90,70,844,380),x.fillStyle="#fde68a",x.beginPath(),x.arc(790,150,52,0,Math.PI*2),x.fill(),x.fillStyle="#2e6b3e",x.beginPath(),x.moveTo(90,450),x.quadraticCurveTo(360,270,620,450),x.fill(),x.beginPath(),x.moveTo(430,450),x.quadraticCurveTo(700,300,934,450),x.fill(),x.strokeStyle="#3a2a18",x.lineWidth=14,x.strokeRect(90,70,844,380),x.beginPath(),x.moveTo(512,70),x.lineTo(512,450),x.moveTo(90,260),x.lineTo(934,260),x.stroke()}else if(Y.pattern==="stars"){for(let j=0;j<260;j++)x.fillStyle=`rgba(255,255,255,${0.3+j%5*0.14})`,x.beginPath(),x.arc(60+j*137%900,60+j*89%390,j%9===0?3:1.6,0,Math.PI*2),x.fill();x.fillStyle="#7dd3fc",x.font="900 120px system-ui,sans-serif",x.fillText("✝",512,290),x.fillStyle="#fff",x.font="900 40px system-ui,sans-serif",x.fillText("Be a light. Be saved.",512,380)}else if(Y.pattern==="zen"){x.fillStyle="#dff5e6";for(let j=0;j<9;j++){let de=110+j*100;x.fillStyle=j%2?"#2e7d5b":"#3f9d72",x.fillRect(de,70,22,300),x.fillStyle="#f2c94c",[150,230,310].forEach((Te)=>x.fillRect(de-3,Te,28,7)),x.fillStyle="#57b47e",x.beginPath(),x.ellipse(de+34,110+j%3*34,42,13,-0.5,0,Math.PI*2),x.fill()}x.fillStyle="#e8e0c8",x.beginPath(),x.ellipse(512,430,400,52,0,0,Math.PI*2),x.fill(),x.strokeStyle="#b8a888",x.lineWidth=4,[330,255,180].forEach((j)=>{x.beginPath(),x.ellipse(512,430,j,j*0.13,0,0,Math.PI*2),x.stroke()}),x.fillStyle="#7dd3fc",x.beginPath(),x.ellipse(512,428,120,22,0,0,Math.PI*2),x.fill(),x.fillStyle="#8a94a6",[[330,408,46],[690,412,56],[512,398,34]].forEach(([j,de,Te])=>{x.beginPath(),x.ellipse(j,de,Te,Te*0.55,0,0,Math.PI*2),x.fill()}),x.fillStyle="#f2c94c",x.font="900 110px system-ui,sans-serif",x.fillText("✝",512,250),x.fillStyle="#ecfdf5",x.font="900 40px system-ui,sans-serif",x.fillText("Zen Calm — Be a light. Be saved.",512,345)}else if(Y.pattern==="city"){let j=x.createLinearGradient(0,0,0,512);j.addColorStop(0,"#1b2a6b"),j.addColorStop(0.55,"#7c4a6e"),j.addColorStop(1,"#e8a04c"),x.fillStyle=j,x.fillRect(0,0,1024,512),x.fillStyle="#fff3c4",x.beginPath(),x.arc(512,300,54,0,Math.PI*2),x.fill(),x.fillStyle="#8a6f52",[40,170,300,640,770,890].forEach((de,Te)=>x.fillRect(de,250+Te%3*36,120,262)),x.fillStyle="#a8895f",x.fillRect(420,320,190,192),x.fillStyle="#f2c94c",x.beginPath(),x.arc(515,322,72,Math.PI,0),x.fill(),x.fillRect(510,218,10,42),x.font="900 44px system-ui,sans-serif",x.fillText("✝",515,215),x.fillStyle="#ffe9a8";for(let de=0;de<60;de++)x.fillRect(60+de*149%900,300+de*67%180,10,14);x.fillStyle="#fff",x.font="900 40px Georgia,serif",x.fillText("Be a light. Be saved.",512,478)}else x.fillStyle="#f2c94c",x.font="900 150px system-ui,sans-serif",x.fillText("✝",512,300),x.fillStyle="#fff",x.font="900 42px system-ui,sans-serif",x.fillText("Be a light. Be saved.",512,400)},S=function(x,L){let Y=document.createElement("canvas");Y.width=1024,Y.height=512;let j=new yi(Y);j.colorSpace=fi,j.anisotropy=n;let de=new It({map:j,toneMapped:!1});return a.push(de),{mesh:new ke(new sn(x,L),de),paint:(wt)=>{P(Y.getContext("2d"),wt),j.needsUpdate=!0,b=!0}}},e=ee("stage"),t=new Fc({antialias:!0,alpha:!0,powerPreference:"low-power"});t.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));let n=Math.min(8,t.capabilities.getMaxAnisotropy());t.outputColorSpace=fi,t.toneMapping=Fa,t.toneMappingExposure=1.15,e.append(t.domElement);let i=new Za;i.fog=new _r(662591,17,34);try{let x=document.createElement("canvas");x.width=256,x.height=128;let L=x.getContext("2d"),Y=L.createLinearGradient(0,0,0,128);Y.addColorStop(0,"#0b1e5c"),Y.addColorStop(0.38,"#7c4a6e"),Y.addColorStop(0.58,"#f2c94c"),Y.addColorStop(0.78,"#1646b8"),Y.addColorStop(1,"#050a1c"),L.fillStyle=Y,L.fillRect(0,0,256,128),L.fillStyle="#ffffff",L.fillRect(30,18,46,10),L.fillRect(170,14,56,10),L.fillStyle="rgba(255,233,168,.9)",L.fillRect(96,44,64,7),L.fillRect(8,62,34,6),L.fillRect(214,58,34,6),L.fillStyle="rgba(125,211,252,.85)",L.fillRect(58,88,52,6),L.fillRect(150,96,60,6);let j=new yi(x);j.mapping=_s;let de=new Tr(t);i.environment=de.fromEquirectangular(j).texture}catch{}let s=new Qt(38,1,0.1,60),r=new to(14412542,1.7);i.add(r);let a=[],o=new Mr(16777215,3.2);o.position.set(4,7,6),i.add(o);let l=new Sr(16761963,18,14);l.position.set(-3.4,1.2,2),i.add(l);let c=new Mr(8246268,1.5);c.position.set(-6,4,-5),i.add(c);let d=new Sr(11032055,7,16);d.position.set(5.5,-1,3.5),i.add(d);let h=(x,L=0.5,Y=0.15,j=1)=>new Kn({color:x,roughness:L,metalness:Y,transparent:j<1,opacity:j,envMapIntensity:1.45}),f=h("#f2c94c",0.26,0.9);f.emissive=new nt(7032320),f.emissiveIntensity=0.4;let m=new Ot;i.add(m);let b=!0,_=(x,L=0,Y=0,j=0)=>(x.position.set(L,Y,j),m.add(x),x),u=(x,L,Y,j)=>new ke(new Jn(x,L,Y),j),p=new Ot;p.visible=!1,i.add(p);{let x=h(Ds(g.shell).hex,0.18,0.25,0.42),L=(wt,Ai)=>Ao(512,640,(Dt)=>{let Nn=Dt.createLinearGradient(0,0,0,640);Nn.addColorStop(0,"#0b1e5c"),Nn.addColorStop(0.6,"#123a8a"),Nn.addColorStop(1,"#1d1040"),Dt.fillStyle=Nn,Dt.fillRect(0,0,512,640),Dt.fillStyle="#f2c94c",Dt.font="900 92px system-ui,sans-serif",Dt.textAlign="center",Dt.fillText("✝",256,130),Dt.fillStyle="#fff",Dt.font="900 44px Georgia,serif",Dt.fillText(wt,256,205),Dt.font="800 30px system-ui,sans-serif",Dt.fillStyle="#bae6fd",Ai.forEach((aa,oa)=>Dt.fillText(aa,256,290+oa*62)),Dt.fillStyle="#ffe9a8",Dt.font="900 30px Georgia,serif",Dt.fillText("Be a light. Be saved.",256,580)}),Y=(wt,Ai,Dt)=>{let Nn=u(1.05,1.32,0.07,x);Nn.position.set(wt,0,0),p.add(Nn);let aa=new ke(new sn(0.94,1.2),new It({map:L(Ai,Dt),toneMapped:!1}));aa.position.set(wt,0,0.045),p.add(aa);let oa=u(1.09,0.05,0.09,f);oa.position.set(wt,0.685,0),p.add(oa);let gh=u(1.09,0.05,0.09,f);gh.position.set(wt,-0.685,0),p.add(gh)};Y(-0.56,"Pie Duo",["Home · Universe","Academy · Gallery","Store · Settings"]),Y(0.56,"Pie OS",["Bible · Hebrew","Games · Movies","Achievements · Charity"]);let j=new ke(new Xt(0.045,0.045,1.36,20),f);p.add(j);let de=u(2.3,0.09,0.42,h("#141c38",0.35,0.6,0.92));de.position.set(0,-0.78,0.1),p.add(de);let Te=u(0.34,0.42,0.05,h("#e8f4ff",0.15,0.2,0.5));Te.position.set(0.72,0.82,0),p.add(Te);let Ge=new ke(new Sn(1.35,0.025,10,72),new It({color:15911244,transparent:!0,opacity:0.75}));Ge.rotation.x=Math.PI/2,Ge.position.y=-0.92,p.add(Ge)}Co=()=>{let x=Zc(g.arMode,g.arDistance,g.arScale);p.position.set(x.x,1.25+x.y,x.z),p.scale.setScalar(0.62*x.scale),b=!0},Co(),t.xr.enabled=!0,nh=async(x)=>{m.visible=!1,p.visible=!0,Co?.(),x.addEventListener?.("end",()=>{m.visible=!0,p.visible=!1,b=!0,ge("WebXR AR ended — Pie Duo home, progress kept. Full Pie OS on your screens.")}),await t.xr.setSession(x)};let T=S(17,9.5);_(T.mesh,0,1.5,-5.35),jc=T.paint,T.paint(g.wallNorth);let N=S(17,9.5);N.mesh.rotation.y=Math.PI,_(N.mesh,0,1.5,7.6),eh=N.paint,N.paint(g.wallEntry);let C=new ke(new sn(13,9.5),h("#2b3350",0.9,0.02));C.rotation.y=Math.PI/2.6,_(C,-8.6,1.5,0.6);let D=new ke(new sn(13,9.5),h("#1d1430",0.9,0.02));D.rotation.y=-Math.PI/2.6,_(D,8.6,1.5,0.6);let G=Ao(512,320,(x)=>{let L=x.createLinearGradient(0,0,0,320);L.addColorStop(0,"#1b2a6b"),L.addColorStop(0.6,"#7c3aed"),L.addColorStop(1,"#f59e0b"),x.fillStyle=L,x.fillRect(0,0,512,320);for(let Y=0;Y<26;Y++){let j=26+Y%4*10,de=90+Y*53%150,Te=Y*20;x.fillStyle="#0b1226",x.fillRect(Te,320-de,j,de),x.fillStyle="#fde68a";for(let Ge=0;Ge<8;Ge++)if((Y+Ge)%3)x.fillRect(Te+4+Ge%3*8,330-de+Math.floor(Ge/3)*18,4,6)}});_(u(5.6,4.4,0.14,h("#141a2a",0.4,0.6)),-4.7,2.9,-5.15);let w=new It({map:G,toneMapped:!1});a.push(w),_(new ke(new sn(5.25,4.05),w),-4.7,2.9,-5.05),[-6,-4.7,-3.4].forEach((x)=>_(u(0.09,4.05,0.05,h("#141a2a",0.4,0.6)),x,2.9,-4.98));let M=document.createElement("canvas");M.width=1024,M.height=640;let R=(x)=>{let L=M.getContext("2d"),Y=L.createLinearGradient(0,0,0,640);Y.addColorStop(0,"#0b1e5c"),Y.addColorStop(0.55,"#1646b8"),Y.addColorStop(1,"#7c3aed"),L.fillStyle=Y,L.fillRect(0,0,1024,640);for(let j=0;j<180;j++)L.fillStyle=`rgba(255,255,255,${0.3+j%5*0.14})`,L.beginPath(),L.arc(j*137%1024,j*89%430,j%9===0?3:1.7,0,Math.PI*2),L.fill();if(L.fillStyle="#7dd3fc",L.beginPath(),L.arc(512,300,150,0,Math.PI*2),L.fill(),L.fillStyle="#22c55e",L.beginPath(),L.ellipse(460,260,95,58,-0.5,0,Math.PI*2),L.fill(),L.beginPath(),L.ellipse(585,350,80,48,0.4,0,Math.PI*2),L.fill(),L.strokeStyle="#ffe9a8",L.lineWidth=7,L.beginPath(),L.ellipse(512,300,205,62,-0.22,0,Math.PI*2),L.stroke(),L.textAlign="center",L.fillStyle="#ffe9a8",L.font="900 92px system-ui,sans-serif",L.fillText("✝",512,150),L.fillStyle="#fff",L.font="900 74px system-ui,sans-serif",L.fillText("COHEN LABAN",512,540),L.font="800 38px system-ui,sans-serif",L.fillStyle="#ffe9a8",L.fillText("The Journey Continues · Giant Pie Cinema",512,595),x)L.fillStyle="rgba(4,16,44,.88)",L.fillRect(112,452,800,92),L.strokeStyle=x.color,L.lineWidth=6,L.strokeRect(112,452,800,92),L.fillStyle=x.color,L.font="900 54px system-ui,sans-serif",L.fillText(`${x.letter}  ${x.name} — inside Pie Duo`,512,514)};R(tn(g.cartLoaded));let W=new yi(M);W.colorSpace=fi,W.anisotropy=n,qr=(x)=>{R(x),W.needsUpdate=!0,b=!0};let H=new Ot;H.position.set(4.65,2.15,-4.15),H.rotation.y=-0.3,m.add(H);let V=u(5.9,3.95,0.16,h("#0b1226",0.35,0.5));H.add(V);let te=u(6.02,0.12,0.2,f);te.position.y=2.02,H.add(te);let Z=u(6.02,0.12,0.2,f);Z.position.y=-2.02,H.add(Z);let ae=new It({map:W,toneMapped:!1});a.push(ae);let X=new ke(new sn(5.55,3.6),ae);X.position.z=0.1,H.add(X);let fe=h("#8a1f2d",0.85,0.05);[-3.18,3.18].forEach((x)=>{for(let Y=0;Y<4;Y++){let j=new ke(new Xt(0.13,0.16,4.3,10),fe);j.position.set(x+(Y-1.5)*0.17,0,0.16),H.add(j)}let L=u(0.62,0.14,0.3,f);L.position.set(x,-0.7,0.2),H.add(L)});let ve=u(6.9,0.55,0.24,fe);ve.position.set(0,2.32,0.14),H.add(ve);let We=u(6.9,0.1,0.26,f);We.position.set(0,2.06,0.14),H.add(We),[-3.85,3.85].forEach((x)=>{let L=u(0.62,2.3,0.55,h("#111827",0.5,0.3));L.position.set(x,-0.7,0.1),H.add(L),[0.05,-0.65,-1.25].forEach((Y,j)=>{let de=new ke(new Xt(0.2-j*0.035,0.2-j*0.035,0.08,20),f);de.rotation.x=Math.PI/2,de.position.set(x,Y,0.42),H.add(de)})});let tt=h("#5b21b6",0.8,0.05);for(let x=0;x<2;x++)for(let L=0;L<4;L++){let Y=new Ot;Y.position.set(2.75+L*1.18,-2.75+x*0.28,0.9+x*1.55),Y.rotation.y=-0.3,m.add(Y);let j=u(0.92,1.15,0.22,tt);j.position.y=0.55,Y.add(j);let de=u(0.92,0.2,0.8,tt);de.position.set(0,0.05,-0.32),Y.add(de);let Te=u(0.6,0.28,0.16,f);Te.position.set(0,1.22,0.02),Y.add(Te),[-0.52,0.52].forEach((Ge)=>{let wt=u(0.14,0.5,0.75,h("#2a1a4a",0.7,0.1));wt.position.set(Ge,0.32,-0.25),Y.add(wt)})}let Rt=u(0.55,0.34,0.7,h("#111827",0.4,0.5));_(Rt,1.7,5.55,1.9);let at=new ke(new Xt(0.11,0.13,0.16,16),new It({color:16774084,toneMapped:!1}));at.rotation.x=Math.PI/2,_(at,1.85,5.5,1.5);let Q=new k(1.85,5.5,1.45),ue=new k(4.65,2.3,-4),ce=Q.distanceTo(ue),Ie=new ke(new Xt(0.09,1.55,ce,20,1,!0),new It({color:16774084,transparent:!0,opacity:0.13,side:cn,depthWrite:!1}));Ie.position.copy(Q).add(ue).multiplyScalar(0.5),Ie.quaternion.setFromUnitVectors(new k(0,1,0),Q.clone().sub(ue).normalize()),m.add(Ie);let Ve=Ao(512,256,(x)=>{x.fillStyle="#e8e2d6",x.fillRect(0,0,512,256),x.strokeStyle="rgba(150,140,120,.55)",x.lineWidth=2;for(let L=0;L<14;L++)x.beginPath(),x.moveTo(L*67%512,0),x.bezierCurveTo(L*91%512,80,L*43%512,170,L*113%512,256),x.stroke()});_(new ke(new Jn(8.2,0.32,6.6),new Kn({map:Ve,roughness:0.24,metalness:0.08})),-3.6,-2.35,0.8),_(u(8.2,0.07,0.07,f),-3.6,-2.2,4.05);let Xe=u(7.6,0.24,7.2,h("#241040",0.9,0.02));_(Xe,4.3,-3.05,0.6),_(u(7.6,0.06,0.06,f),4.3,-2.92,4.15);let Lt=new ke(new ws(4.6,40),h("#1d3a6e",0.9,0));Lt.rotation.x=-Math.PI/2,Lt.scale.set(1.35,0.55,1),_(Lt,-3.6,-3.15,2.6);let A=new ke(new Sn(4.2,0.05,6,64),new It({color:15911244,transparent:!0,opacity:0.8}));A.rotation.x=Math.PI/2,A.scale.set(1.35,0.55,1),_(A,-3.6,-3.12,2.6),_(u(2.4,2.6,0.35,h("#2a3350",0.8,0.05)),-3.6,-3.4,4.6),_(u(2.6,0.18,0.4,f),-3.6,-2.15,4.6);let gt=document.createElement("canvas");gt.width=384,gt.height=256;let $e=(x)=>{let L=gt.getContext("2d"),Y=L.createLinearGradient(0,0,384,256);if(Y.addColorStop(0,"#1646b8"),Y.addColorStop(1,"#7c3aed"),L.fillStyle=Y,L.fillRect(0,0,384,256),L.fillStyle="#ffe9a8",L.font="900 64px system-ui,sans-serif",L.textAlign="center",L.fillText("✝",192,110),L.fillStyle="#fff",L.font="800 30px system-ui,sans-serif",L.fillText("Pie Duo",192,165),L.font="700 20px system-ui,sans-serif",L.fillText("Be a light. Be saved.",192,205),x)L.fillStyle="rgba(4,16,44,.9)",L.fillRect(22,196,340,46),L.strokeStyle=x.color,L.lineWidth=4,L.strokeRect(22,196,340,46),L.fillStyle=x.color,L.font="900 26px system-ui,sans-serif",L.fillText(`${x.letter} ${x.name}`,192,228)};$e(tn(g.cartLoaded));let ze=new yi(gt);ze.colorSpace=fi,Yr=(x)=>{$e(x),ze.needsUpdate=!0,b=!0};let Me=new Ot;Me.position.set(-4.9,-0.4,-1.6),Me.rotation.y=0.35,m.add(Me),Me.add(u(2.7,1.8,0.1,h("#111827",0.4,0.5)));let bt=new It({map:ze,toneMapped:!1});a.push(bt);let De=new ke(new sn(2.5,1.6),bt);De.position.z=0.06,Me.add(De);let Ue=u(0.16,1.1,0.16,f);Ue.position.y=-1.4,Me.add(Ue);let Ut=u(1.1,0.08,0.6,f);Ut.position.y=-1.95,Me.add(Ut);let Ct=new Ot;Ct.position.set(-6.9,-2.2,-0.4),m.add(Ct);let Pt=new ke(new Xt(0.42,0.5,0.12,20),f);Ct.add(Pt);let E=new ke(new Xt(0.05,0.05,4.4,10),f);E.position.y=2.2,Ct.add(E);let y=new ke(new ki(0.75,0.9,24,1,!0),new Kn({color:16180148,roughness:0.6,side:cn,emissive:16761963,emissiveIntensity:0.7}));y.position.y=4.6,Ct.add(y);let O=new ke(new Xt(0.3,0.38,0.12,20),f);_(O,-3.6,-2.12,1.4);let K=new ke(new Xt(0.045,0.045,1.7,10),f);K.rotation.z=0.22,_(K,-3.6,-1.25,1.4);let ie=new ke(new ki(0.52,0.62,24,1,!0),new Kn({color:16180148,roughness:0.6,side:cn,emissive:16761963,emissiveIntensity:0.65}));_(ie,-3.4,-0.35,1.4);let q=new ke(new Xt(0.34,0.26,0.55,16),h("#8a5a33",0.8,0.02));_(q,-0.6,-1.9,1.2),[[0,0.75,0],[-0.3,0.5,0.12],[0.3,0.55,-0.1]].forEach(([x,L,Y])=>{let j=new ke(new _i(0.42,12,10),h("#2e6b3e",0.85,0));j.scale.y=1.25,_(j,-0.6+x,-1.6+L,1.2+Y)}),[[-1.9,"#1d4e89",-0.35],[-1.75,"#7c2d12",-0.2]].forEach(([x,L,Y],j)=>{let de=u(1.15,0.15,0.85,h(L,0.55,0.1));de.rotation.y=Y,_(de,x,-2.1+j*0.16,2.5);let Te=u(1.17,0.05,0.2,f);Te.rotation.y=Y,_(Te,x,-2.03+j*0.16,2.5)});let we=[];[-7.5,7.5].forEach((x)=>{let L=h("#38bdf8",0.08,0.1,0.3);we.push(L);let Y=u(1.1,6.4,0.09,L);Y.rotation.y=x<0?0.3:-0.3,_(Y,x,1.2,-3.4)});let oe=Ds(g.shell);Vs=h(oe.hex,0.08,0.18,oe.opacity);let Ce=[],He=(x)=>Ao(128,176,(L)=>{L.clearRect(0,0,128,176),L.strokeStyle=x.color,L.lineWidth=7,L.strokeRect(6,6,116,164),L.fillStyle=x.color,L.globalAlpha=0.22,L.fillRect(6,6,116,164),L.globalAlpha=1,L.fillStyle="#f2c94c",L.font="900 68px system-ui,sans-serif",L.textAlign="center",L.fillText(x.letter,64,100),L.font="800 20px system-ui,sans-serif",L.fillText("✝ Pie",64,140),L.font="700 15px system-ui,sans-serif",L.fillText(x.name.replace(" Pie",""),64,163)}),re=new Ot;m.add(re);let ye=u(6.5,0.12,0.55,f);ye.position.set(0,-3.98,4.6),re.add(ye),xi.forEach((x,L)=>{let Y=-2.8+L*0.56,j=new Ot;j.position.set(Y,-3.52,4.6),j.rotation.y=0.04,re.add(j);let de=u(0.42,0.78,0.09,Vs);de.userData.cartId=x.id,j.add(de);let Te=new ke(new sn(0.42,0.72),new It({map:He(x),transparent:!0,toneMapped:!1}));Te.position.z=0.055,Te.userData.cartId=x.id,j.add(Te);let Ge=u(0.48,1.05,0.34,new It({transparent:!0,opacity:0,depthWrite:!1}));Ge.userData.cartId=x.id,j.add(Ge),Ce.push(Ge,de,Te)});let Re=new Ot;Re.position.set(0,-4.35,1.2),m.add(Re);let Le=new ke(new Xt(3.4,3.7,0.28,56),h("#141a2a",0.3,0.75));Re.add(Le);let _e=new ke(new Sn(3.45,0.07,10,72),new It({color:15911244,transparent:!0,opacity:0.9}));_e.rotation.x=Math.PI/2,_e.position.y=0.16,Re.add(_e);let Ye=new ke(new Sn(2.7,0.05,8,64),new It({color:3718648,transparent:!0,opacity:0.55}));Ye.rotation.x=Math.PI/2,Ye.position.y=0.17,Re.add(Ye);let I=new Ot;I.position.set(0,-3.05,3.35),m.add(I);let pe=u(1.25,0.22,0.7,h("#141a2a",0.35,0.6));pe.position.y=0.1,I.add(pe);let le=u(1.3,0.07,0.74,f);le.position.y=0.24,I.add(le);let be=new It({color:15911244,transparent:!0,opacity:0.35}),se=new ke(new Sn(0.72,0.045,8,48),be);se.rotation.x=Math.PI/2,se.position.y=0.3,I.add(se);let J=new Ot;I.add(J);let Ae=u(0.72,1.18,0.13,Vs);J.add(Ae);let Oe=null,ht=-0.75,rt=-0.75,pn=(x)=>{if(Oe)Oe.map?.dispose(),Oe.dispose(),Oe=null;if(J.children.filter((L)=>L!==Ae).forEach((L)=>J.remove(L)),ht=x?0.92:-0.75,be.color.set(x?.color??"#f2c94c"),be.opacity=x?0.9:0.35,l.color.set(x?.color??"#ffc46b"),x){Oe=new It({map:He(x),transparent:!0,toneMapped:!1});let L=new ke(new sn(0.66,1.1),Oe);L.position.z=0.075,J.add(L);let Y=new ke(new Sn(0.62,0.03,8,48),new It({color:new nt(x.color),transparent:!0,opacity:0.85}));Y.position.z=0.02,J.add(Y)}b=!0};$r=pn,J.position.y=rt,pn(tn(g.cartLoaded)),rt=ht,J.position.y=rt;let Yt=new Ot;Yt.visible=g.zenCalm,m.add(Yt);let Vt=(x,L=0,Y=0,j=0)=>(x.position.set(L,Y,j),Yt.add(x),x),Js=u(4.9,0.22,2,h("#e8e0c8",0.95,0));Vt(Js,0,-3.18,4.55);let ta=u(4.9,0.07,0.07,f);Vt(ta,0,-3.08,5.52);let Ks=new It({color:15911244,transparent:!0,opacity:0.55}),ji=h("#b8a888",0.9,0);[1.55,1.12,0.72].forEach((x,L)=>{let Y=new ke(new Sn(x,0.032,6,64),L===0?Ks:ji);Y.rotation.x=Math.PI/2,Y.scale.set(1.25,0.55,1),Vt(Y,-0.95,-3.05+L*0.012,4.55)});let es=new ke(new ws(0.78,36),new Kn({color:2785192,roughness:0.15,metalness:0.25,transparent:!0,opacity:0.9}));es.rotation.x=-Math.PI/2,es.scale.set(1.25,0.62,1),Vt(es,1.35,-3.04,4.55);let ii=new ke(new Sn(0.78,0.055,6,48),h("#8a94a6",0.9,0));ii.rotation.x=Math.PI/2,ii.scale.set(1.25,0.62,1),Vt(ii,1.35,-3.03,4.55);let na=h("#8a94a6",0.85,0.02);[[-0.95,4.5,0.3],[0.25,4.95,0.24],[1.95,4.15,0.28],[-2,4.9,0.22]].forEach(([x,L,Y])=>{let j=new ke(new _i(Y,16,10),na);j.scale.y=0.55,Vt(j,x,-3.06+Y*0.4,L)});let ia=h("#3f9d72",0.7,0.02),Bo=h("#57b47e",0.85,0),zo=new Xt(0.075,0.095,1,8),Ho=new _i(0.4,10,8);[-1.9,1.9].forEach((x)=>{for(let L=0;L<4;L++){let Y=x+(L-1.5)*0.26,j=7.4+L%3*0.7,de=0.7+L%2*0.8,Te=new ke(zo,ia);Te.scale.y=j,Vt(Te,Y,-3.2+j/2,de);let Ge=new ke(Ho,Bo);Ge.scale.set(1.6,0.3,0.55),Ge.rotation.z=x<0?0.45:-0.45,Vt(Ge,Y+(x<0?-0.3:0.3),-3.2+j-0.35,de)}});let sa=[];[-2.15,2.15].forEach((x)=>{let L=new Ot;L.position.set(x,-3.07,4.45),L.scale.setScalar(0.82),Yt.add(L);let Y=h("#7c8698",0.9,0.02),j=u(0.72,0.22,0.72,Y);j.position.y=0.11,L.add(j);let de=u(0.3,1.05,0.3,Y);de.position.y=0.74,L.add(de);let Te=new Kn({color:16774084,emissive:16761963,emissiveIntensity:1.1,roughness:0.4});sa.push(Te);let Ge=u(0.62,0.55,0.62,Te);Ge.position.y=1.55,L.add(Ge);let wt=u(0.7,0.1,0.7,Y);wt.position.y=1.28,L.add(wt);let Ai=new ke(new ki(0.72,0.5,4),Y);Ai.rotation.y=Math.PI/4,Ai.position.y=2.08,L.add(Ai);let Dt=u(0.09,0.42,0.09,f);Dt.position.y=2.52,L.add(Dt);let Nn=u(0.3,0.09,0.09,f);Nn.position.y=2.58,L.add(Nn)});let Go=new It({color:15269874,transparent:!0,opacity:0.1,depthWrite:!1});[[-1.4,4.8],[1.4,4.8]].forEach(([x,L])=>{let Y=new ke(new _i(1.15,14,8),Go);Y.scale.set(1.5,0.2,0.55),Vt(Y,x,-2.78,L)});let ra=new nn,v=new Float32Array(1080);for(let x=0;x<360;x++)v[x*3]=x*137%170/10-8.5,v[x*3+1]=x*89%110/10-2.5,v[x*3+2]=-4.6-x%4*0.3;ra.setAttribute("position",new ln(v,3));let U=new Ja(ra,new xr({color:13625855,size:0.045,transparent:!0,opacity:0.9}));m.add(U);let z=(x)=>{Yt.visible=x,re.visible=!x,a.forEach((L)=>L.color.setScalar(x?0.48:1)),Ie.visible=!x,U.visible=!x,r.intensity=x?1.05:1.7,o.intensity=x?1.7:3.2,b=!0};th=z,z(g.zenCalm),oh=()=>{b=!0},bf=(x)=>{U.visible=x&&!g.zenCalm,b=!0},U.visible=g.starfield&&!g.zenCalm;let B=0,F=0,ne=0,he=!1,Ee=-1,xe=0,Fe=0,Be=0,Ne=0,Ke=0,dt=0;Zr=(x,L,Y)=>{if(Y!==0){ne=Y,b=!0;return}B=yo(B+x*(g.gestureMode==="pro"?0.008:0.006),-0.65,0.65),F=yo(F+L*0.003,-0.16,0.2),b=!0},e.addEventListener("pointerdown",(x)=>{if(he)return;he=!0,Ee=x.pointerId,xe=Be=x.clientX,Fe=Ne=x.clientY,Ke=performance.now(),dt=0;try{e.setPointerCapture(x.pointerId)}catch{}}),e.addEventListener("pointermove",(x)=>{if(!he||x.pointerId!==Ee||Ki)return;let L=performance.now(),Y=Math.max(1,L-Ke);if(dt=(x.clientX-xe)/Y,Ke=L,g.gestures.roomFlick){if(Zr?.(x.clientX-xe,x.clientY-Fe,0),Math.abs(x.clientX-Be)>18)ut("\uD83E\uDDED Looking around the space")}xe=x.clientX,Fe=x.clientY}),e.addEventListener("pointerup",(x)=>{if(x.pointerId!==Ee)return;if(he=!1,Ee=-1,Math.hypot(x.clientX-Be,x.clientY-Ne)<=14){if(!g.gestures.tapCart3d||g.zenCalm||!re.visible)return;let j=new st(x.clientX/window.innerWidth*2-1,-(x.clientY/window.innerHeight)*2+1),de=new no;de.setFromCamera(j,s);let Ge=de.intersectObjects(Ce,!1)[0]?.object.userData.cartId;if(Ge)Zi(Ge);return}let Y=performance.now()-Ke>80?0:zc(dt*16,16,g.gestures.roomFlick);if(Y!==0)ne=Y,b=!0}),e.addEventListener("pointercancel",()=>{he=!1,Ee=-1,ne=0}),t.domElement.addEventListener("webglcontextlost",(x)=>{x.preventDefault(),ge("3D room paused to protect memory — Pie OS on the screens still works.")}),t.domElement.addEventListener("webglcontextrestored",()=>{b=!0,ge("3D room back — office one side, giant cinema the other.")});let Tt=1,xt=()=>{t.setSize(window.innerWidth,window.innerHeight),s.aspect=window.innerWidth/window.innerHeight,s.fov=s.aspect<0.8?57:s.aspect<1.1?47:38,Tt=s.aspect<0.8?1.32:s.aspect<1.1?1.14:1,s.updateProjectionMatrix(),b=!0};xt(),window.addEventListener("resize",xt);let mt=window.matchMedia("(prefers-reduced-motion: reduce)"),Pe=mt.matches;mt.addEventListener?.("change",(x)=>{Pe=x.matches,b=!0});let Mt=performance.now(),it=0,Ft=11.5,Dn=(x)=>{if(!t.xr.isPresenting)requestAnimationFrame(Dn);let L=Math.min(0.05,(x-Mt)/1000);if(Mt=x,document.hidden)return;if(!he&&ne!==0){if(B=yo(B+ne*L*60,-0.65,0.65),ne*=Pe?0:0.82,Math.abs(ne)<0.0004)ne=0;b=!0}if(Math.abs(Gr-Si)>0.001)Si+=(Gr-Si)*Math.min(1,L*(Pe?12:2.6)),b=!0;else if(Si!==Gr)Si=Gr,b=!0;let Y=(hn==="desk"||hn==="walls"||hn==="zen"?13.5:hn==="screen"?9.5:hn==="office"||hn==="cinema"?12.2:11.5)*Tt;if(Math.abs(Y-Ft)>0.01)Ft+=(Y-Ft)*Math.min(1,L*(Pe?12:2.6)),b=!0;else Ft=Y;let j=je.dataset.layout==="fill"&&ti>=0.99&&(hn==="home"||hn==="screen");if(g.zenCalm&&!j){let Te=Iu(x,Pe);if(Ks.opacity=0.32+Te*0.42,sa.forEach((Ge)=>{Ge.emissiveIntensity=0.75+Te*0.85}),l.intensity=13+Te*8,!Pe&&x-it>66)it=x,b=!0}else if(l.intensity!==18)l.intensity=18,b=!0;if(Math.abs(ht-rt)>0.005)rt+=(ht-rt)*Math.min(1,L*(Pe?14:5)),J.position.y=rt,b=!0;if(g.cartLoaded&&!Pe&&!g.zenCalm&&!j){if(J.rotation.y=Math.sin(x/900)*0.16,be.opacity=0.72+Math.sin(x/500)*0.2,x-it>66)it=x,b=!0}if(t.xr.isPresenting){if(!Pe)p.rotation.y=Math.sin(x/2400)*0.08;t.render(i,s);return}let de=B+Si;if(s.position.set(Math.sin(de)*Ft,0.6+F*8,Math.cos(de)*Ft),s.lookAt(0,0.4,0),!b&&ne===0)return;b=!1,t.render(i,s)};requestAnimationFrame(Dn),t.setAnimationLoop((x)=>{if(t.xr.isPresenting)Dn(x)});let Zt="";window.setInterval(()=>{let x=getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();if(x===Zt)return;Zt=x,we.forEach((L)=>L.color.set(x||"#38bdf8")),b=!0},600)}catch{Mf=!0,ge("3D room could not start on this device — Pie OS on the screens still works.")}uh(g.glass);fh(g.shell);Zs();ea(g.screenSize,!1);mh(g.idleStyle,!1);Ff("front");jr("north",g.wallNorth,!1);jr("entry",g.wallEntry,!1);ni(g.zenCalm,!1);Bt(g.deviceYaw,g.devicePitch,!1);Fo();Kr();ei();Mi();ft("home");if(g.cartLoaded)Zi(g.cartLoaded,!1);if(g.zenCalm)rn("zen");qt(g.hingeDeg,!1);ge(Fs(g.hingeDeg)==="closed"?"Pie Duo closed — translucent shell, Pie OS rests inside. Open any time.":g.zenCalm?"\uD83C\uDF3F Zen Calm — quiet garden around Pie Duo. Be a light. Be saved.":"Pie Duo v1.0 \uD83E\uDD7D AR Glasses specs + AR Pie Duo 3D — search ar, or tap AR Glasses. Camera only with permission, WebXR where supported. Christmas Eve Nun card in Collection. Be a light. Be saved."+(Mf?" 3D room paused on this device — Pie OS on the screens still works.":""));
